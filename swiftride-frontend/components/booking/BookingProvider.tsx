"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { City, Trip } from "@/lib/trips";
import { findTrips, isoDate } from "@/lib/trips";

const HOLD_SECONDS = 9 * 60 + 42;
const STORAGE_KEY = "swiftride-booking-demo-v1";
export type Passenger = {
  firstName: string;
  lastName: string;
  dob: string;
  gender: "Prefer not to say" | "Female" | "Male";
  email: string;
  phone: string;
  requests: string;
  updates: boolean;
};
export type Search = { from: City; to: City; date: string };
export type ConfirmedBooking = { id: string; trip: Trip; seat: string; passenger: Passenger };
type StoredState = {
  search: Search;
  trip: Omit<Trip, "bookedSeats"> & { bookedSeats: string[] } | null;
  seat: string | null;
  passenger: Passenger;
  deadline: number;
  expired: boolean;
  booking: (Omit<ConfirmedBooking, "trip"> & { trip: Omit<Trip, "bookedSeats"> & { bookedSeats: string[] } }) | null;
};
type BookingContextValue = {
  ready: boolean;
  search: Search;
  trip: Trip | null;
  seat: string | null;
  passenger: Passenger;
  deadline: number;
  expired: boolean;
  booking: ConfirmedBooking | null;
  chooseTrip: (trip: Trip) => void;
  selectSeat: (seat: string) => void;
  setSearch: (search: Search) => void;
  setPassenger: (passenger: Passenger) => void;
  confirm: () => ConfirmedBooking | null;
  restart: () => void;
};

const samplePassenger: Passenger = {
  firstName: "Alex",
  lastName: "Morgan",
  dob: "May 12, 1994",
  gender: "Prefer not to say",
  email: "alex.morgan@email.com",
  phone: "+1 (212) 555-0148",
  requests: "",
  updates: true,
};
const defaultSearch: Search = { from: "New York", to: "Boston", date: "" };
const BookingContext = createContext<BookingContextValue | null>(null);

function withSeatSet(trip: StoredState["trip"]): Trip | null {
  return trip ? { ...trip, bookedSeats: new Set(trip.bookedSeats) } : null;
}

function serializeTrip(trip: Trip | null): StoredState["trip"] {
  return trip ? { ...trip, bookedSeats: [...trip.bookedSeats] } : null;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [search, setSearchState] = useState(defaultSearch);
  const [trip, setTrip] = useState<Trip | null>(null);
  const [seat, setSeat] = useState<string | null>(null);
  const [passenger, setPassenger] = useState(samplePassenger);
  const [deadline, setDeadline] = useState(0);
  const [expired, setExpired] = useState(false);
  const [booking, setBooking] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = window.sessionStorage.getItem(STORAGE_KEY);
        if (raw) {
          const stored = JSON.parse(raw) as StoredState;
          const restoredTrip = withSeatSet(stored.trip);
          const restoredBooking = stored.booking
            ? { ...stored.booking, trip: withSeatSet(stored.booking.trip)! }
            : null;
          const holdExpired = Boolean(stored.seat && !restoredBooking && stored.deadline <= Date.now());
          setSearchState(stored.search);
          setTrip(restoredTrip);
          setSeat(holdExpired ? null : stored.seat);
          setPassenger({ ...samplePassenger, ...stored.passenger });
          setDeadline(stored.deadline);
          setExpired(stored.expired || holdExpired);
          setBooking(restoredBooking);
        } else {
          setSearchState({ ...defaultSearch, date: isoDate(1) });
        }
      } catch {
        window.sessionStorage.removeItem(STORAGE_KEY);
      } finally {
        setReady(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!ready) return;
    const stored: StoredState = {
      search,
      trip: serializeTrip(trip),
      seat,
      passenger,
      deadline,
      expired,
      booking: booking ? { ...booking, trip: serializeTrip(booking.trip)! } : null,
    };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  }, [ready, search, trip, seat, passenger, deadline, expired, booking]);

  useEffect(() => {
    if (!ready || !seat || booking) return;
    const timer = window.setInterval(() => {
      if (Date.now() < deadline) return;
      setSeat(null);
      setExpired(true);
    }, 250);
    return () => window.clearInterval(timer);
  }, [ready, seat, deadline, booking]);

  const chooseTrip = useCallback((next: Trip) => {
    setTrip(next);
    setSeat(null);
    setExpired(false);
    setPassenger(samplePassenger);
    setBooking(null);
  }, []);

  const selectSeat = useCallback((nextSeat: string) => {
    setSeat(nextSeat);
    setExpired(false);
    setDeadline(Date.now() + HOLD_SECONDS * 1000);
  }, []);

  const setSearch = useCallback((nextSearch: Search) => setSearchState(nextSearch), []);

  const confirm = useCallback((): ConfirmedBooking | null => {
    if (!trip || !seat || !passenger.firstName.trim() || !passenger.lastName.trim() || !passenger.email || !passenger.phone || Date.now() >= deadline) {
      if (seat && Date.now() >= deadline) {
        setSeat(null);
        setExpired(true);
      }
      return null;
    }
    const confirmed: ConfirmedBooking = {
      id: `SWR-${trip.date.replaceAll("-", "").slice(2)}-${String(Math.floor(Math.random() * 10000)).padStart(4, "0")}`,
      trip,
      seat,
      passenger,
    };
    setBooking(confirmed);
    return confirmed;
  }, [deadline, passenger, seat, trip]);

  const restart = useCallback(() => {
    setTrip(null);
    setSeat(null);
    setPassenger(samplePassenger);
    setDeadline(0);
    setExpired(false);
    setBooking(null);
  }, []);

  const value = useMemo(
    () => ({ ready, search, trip, seat, passenger, deadline, expired, booking, chooseTrip, selectSeat, setSearch, setPassenger, confirm, restart }),
    [ready, search, trip, seat, passenger, deadline, expired, booking, chooseTrip, selectSeat, setSearch, confirm, restart],
  );
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingContextValue {
  const value = useContext(BookingContext);
  if (!value) throw new Error("useBooking must be used inside BookingProvider");
  return value;
}

export function tripsFor(search: Search, today: string): Trip[] {
  return search.date >= today ? findTrips(search.from, search.to, search.date) : [];
}
