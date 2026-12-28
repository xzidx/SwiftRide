export const CITIES = ["New York", "Boston", "Philadelphia", "Washington DC"] as const;
export type City = (typeof CITIES)[number];

const TERMINALS: Record<City, string> = {
  "New York": "Port Authority Bus Terminal",
  Boston: "Boston South Station",
  Philadelphia: "30th Street Station",
  "Washington DC": "Washington Union Station",
};

const STATIONS: Record<City, string> = {
  "New York": "Port Authority",
  Boston: "South Station",
  Philadelphia: "30th Street Station",
  "Washington DC": "Union Station",
};

const MINUTES: Record<string, number> = {
  "Boston|New York": 270,
  "New York|Philadelphia": 120,
  "New York|Washington DC": 255,
  "Philadelphia|Washington DC": 165,
};
const DEFAULT_MINUTES = 390;
export const ROWS = 10;
export const LEFT = ["A", "B"] as const;
export const RIGHT = ["C", "D"] as const;
export const ALL_SEATS = Array.from({ length: ROWS }, (_, index) => index + 1).flatMap((row) =>
  [...LEFT, ...RIGHT].map((column) => `${column}${row}`),
);

type Bus = { code: string; start: number; fare: number; free: string[] };
const BUSES: Bus[] = [
  {
    code: "SR-204",
    start: 8 * 60,
    fare: 32,
    free: ["A1", "B1", "C1", "D1", "A2", "B2", "C2", "D2", "A3", "A4", "B4", "C4"],
  },
  { code: "SR-310", start: 11 * 60 + 30, fare: 28, free: ALL_SEATS.filter((_, index) => index % 3 === 0) },
  { code: "SR-418", start: 16 * 60, fare: 36, free: ALL_SEATS.filter((_, index) => index % 2 === 1) },
];

export type Trip = {
  id: string;
  operator: string;
  code: string;
  from: City;
  to: City;
  fromStation: string;
  toStation: string;
  boardAt: string;
  arriveAt: string;
  date: string;
  departure: string;
  arrival: string;
  duration: string;
  fare: number;
  serviceFee: number;
  bookedSeats: Set<string>;
};

function time(minutes: number): string {
  const hour = Math.floor(minutes / 60) % 24;
  return `${String(hour % 12 || 12).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

export function findTrips(from: City, to: City, date: string): Trip[] {
  const duration = MINUTES[[from, to].sort().join("|")] ?? DEFAULT_MINUTES;
  return BUSES.map((bus) => ({
    id: `${bus.code}-${from.replaceAll(" ", "-")}-${to.replaceAll(" ", "-")}-${date}`,
    operator: "SwiftRide Express",
    code: bus.code,
    from,
    to,
    fromStation: STATIONS[from],
    toStation: STATIONS[to],
    boardAt: TERMINALS[from],
    arriveAt: TERMINALS[to],
    date,
    departure: time(bus.start),
    arrival: time(bus.start + duration),
    duration: `${Math.floor(duration / 60)}h ${duration % 60}m`,
    fare: bus.fare,
    serviceFee: 2,
    bookedSeats: new Set(ALL_SEATS.filter((seat) => !bus.free.includes(seat))),
  }));
}

export function isoDate(daysFromToday = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDate(iso: string, withYear = false): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    ...(withYear ? { year: "numeric" } : {}),
  });
}

export function seatPosition(id: string): "Window" | "Aisle" {
  return id.startsWith("A") || id.startsWith("D") ? "Window" : "Aisle";
}

export function money(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}
