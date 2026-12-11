#!/usr/bin/env bash

set -uo pipefail

ROOT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

BACKEND_PID=""
FRONTEND_PID=""
DB_STARTED=0

cleanup() {
    echo ""
    echo "Stopping SwiftRide..."

    if [[ -n "$BACKEND_PID" ]]; then
        kill "$BACKEND_PID" 2>/dev/null || true
    fi

    if [[ -n "$FRONTEND_PID" ]]; then
        kill "$FRONTEND_PID" 2>/dev/null || true
    fi

    [[ -n "$BACKEND_PID" ]] && wait "$BACKEND_PID" 2>/dev/null || true
    [[ -n "$FRONTEND_PID" ]] && wait "$FRONTEND_PID" 2>/dev/null || true

    if [[ "$DB_STARTED" -eq 1 ]]; then
        docker compose down
    fi

    echo "SwiftRide stopped. Database data is preserved."
}

trap cleanup EXIT
trap 'exit 130' INT TERM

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
    echo "Could not start PostgreSQL. Check Docker and your configured port."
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
(cd "$ROOT_DIR/swiftride-backend" && exec ./mvnw spring-boot:run) &
BACKEND_PID=$!

echo "Starting Next.js..."
(cd "$ROOT_DIR/swiftride-frontend" && exec npm run dev) &
FRONTEND_PID=$!

echo ""
echo "SwiftRide is starting!"
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:8081"
echo "Database: localhost:${POSTGRES_PORT}"
echo ""
echo "Press Ctrl+C to stop everything."

wait -n "$BACKEND_PID" "$FRONTEND_PID"
