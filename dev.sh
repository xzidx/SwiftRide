
#!/usr/bin/env bash

set -uo pipefail

ROOT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

BACKEND_PID=""
FRONTEND_PID=""
DB_STARTED=0
CLEANING_UP=0

cleanup() {
    if [[ "$CLEANING_UP" -eq 1 ]]; then
        return
    fi
    CLEANING_UP=1

    echo ""
    echo "Stopping SwiftRide..."

    # Stop entire process groups, including child processes.
    for pid in "$FRONTEND_PID" "$BACKEND_PID"; do
        if [[ -n "$pid" ]] && kill -0 "$pid" 2>/dev/null; then
            kill -TERM -- "-$pid" 2>/dev/null || true
        fi
    done

    # Wait for services to finish.
    [[ -n "$FRONTEND_PID" ]] && wait "$FRONTEND_PID" 2>/dev/null || true
    [[ -n "$BACKEND_PID" ]] && wait "$BACKEND_PID" 2>/dev/null || true

    if [[ "$DB_STARTED" -eq 1 ]]; then
        docker compose down
    fi

    echo "SwiftRide stopped. Database data is preserved."
}

trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
trap 'exit 129' HUP

if ! command -v setsid >/dev/null 2>&1; then
    echo "Error: setsid is required. Install util-linux."
    exit 1
fi

if [[ ! -f .env ]]; then
    echo "Missing .env file."
    echo "Run: cp .env.example .env"
    exit 1
fi

set -a
source .env
set +a

: "${POSTGRES_PORT:=5433}"
: "${POSTGRES_DB:=swiftride_db}"
: "${POSTGRES_USER:=postgres}"

if [[ -z "${POSTGRES_PASSWORD:-}" || "$POSTGRES_PASSWORD" == "change_this_password" ]]; then
    echo "Please set a real POSTGRES_PASSWORD in .env"
    exit 1
fi

export DB_URL="jdbc:postgresql://localhost:${POSTGRES_PORT}/${POSTGRES_DB}"
export DB_USERNAME="$POSTGRES_USER"
export DB_PASSWORD="$POSTGRES_PASSWORD"

echo "Starting PostgreSQL with Docker..."

if ! docker compose up -d --wait postgres; then
    echo "Could not start PostgreSQL."
    exit 1
fi

DB_STARTED=1

if [[ ! -d "$ROOT_DIR/swiftride-frontend/node_modules" ]]; then
    echo "Installing frontend dependencies..."
    if ! (cd "$ROOT_DIR/swiftride-frontend" && npm ci); then
        exit 1
    fi
fi

echo ""
echo "Starting Spring Boot..."

setsid bash -c '
    cd "$1/swiftride-backend" || exit 1
    exec ./mvnw spring-boot:run
' _ "$ROOT_DIR" &
BACKEND_PID=$!

echo "Starting Next.js..."

setsid bash -c '
    cd "$1/swiftride-frontend" || exit 1
    exec npm run dev
' _ "$ROOT_DIR" &
FRONTEND_PID=$!

echo ""
echo "SwiftRide is starting!"
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:8081"
echo "Database: localhost:${POSTGRES_PORT}"
echo ""
echo "Press Ctrl+C to stop everything."
echo "Closing this terminal will also stop everything."

wait -n "$BACKEND_PID" "$FRONTEND_PID"
