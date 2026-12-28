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
const STATES: Record<City, string> = {
  "New York": "NY",
  Boston: "MA",
  Philadelphia: "PA",
  "Washington DC": "DC",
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

type Bus = {
  code: string;
  start: number;
  extra: number;
  fare: number;
  seats: number;
  badge: string;
  free?: string[];
  legroom?: boolean;
};
const BUSES: Bus[] = [
  {
    code: "SR-204",
    start: 8 * 60,
    extra: 0,
    fare: 32,
    seats: 12,
    badge: "Recommended",
    free: ["A1", "B1", "C1", "D1", "A2", "B2", "C2", "D2", "A3", "A4", "B4", "C4"],
  },
  { code: "SR-310", start: 9 * 60 + 30, extra: 15, fare: 28, seats: 8, badge: "Best value" },
  { code: "SR-418", start: 11 * 60, extra: -10, fare: 36, seats: 18, badge: "Fastest ride", legroom: true },
  { code: "SR-512", start: 13 * 60, extra: 10, fare: 30, seats: 6, badge: "Standard" },
  { code: "SR-620", start: 15 * 60 + 30, extra: 0, fare: 34, seats: 14, badge: "Standard", legroom: true },
  { code: "SR-734", start: 18 * 60, extra: -5, fare: 29, seats: 9, badge: "Evening saver" },
];

function sampleSeats(count: number): string[] {
  return Array.from({ length: count }, (_, index) => ALL_SEATS[(index * 7 + 2) % ALL_SEATS.length]);
}

export function cityLabel(city: City): string {
  return city === "Washington DC" ? "Washington, DC" : `${city}, ${STATES[city]}`;
}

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
  start: number;
  minutes: number;
  badge: string;
  legroom: boolean;
  fromLabel: string;
  toLabel: string;
  fare: number;
  serviceFee: number;
  bookedSeats: Set<string>;
};

function time(minutes: number): string {
  const hour = Math.floor(minutes / 60) % 24;
  return `${String(hour % 12 || 12).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

export function findTrips(from: City, to: City, date: string): Trip[] {
  const baseMinutes = MINUTES[[from, to].sort().join("|")] ?? DEFAULT_MINUTES;
  return BUSES.map((bus) => {
    const minutes = baseMinutes + bus.extra;
    const free = bus.free ?? sampleSeats(bus.seats);
    return {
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
      arrival: time(bus.start + minutes),
      start: bus.start,
      minutes,
      duration: `${Math.floor(minutes / 60)}h ${minutes % 60}m`,
      badge: bus.badge,
      legroom: Boolean(bus.legroom),
      fromLabel: `${STATIONS[from]}, ${STATES[from]}`,
      toLabel: `${STATIONS[to]}, ${STATES[to]}`,
      fare: bus.fare,
      serviceFee: 2,
      bookedSeats: new Set(ALL_SEATS.filter((seat) => !free.includes(seat))),
    };
  });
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
