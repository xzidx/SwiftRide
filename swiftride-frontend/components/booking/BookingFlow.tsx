"use client";

import { Inter } from "next/font/google";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from "react";
import { CITIES, formatDate, isoDate, money, seatPosition, type City } from "@/lib/trips";
import { tripsFor, useBooking, type Passenger } from "@/components/booking/BookingProvider";
import SeatMap from "@/components/booking/SeatMap";

const inter = Inter({ subsets: ["latin"], display: "swap" });
type BookingStep = "trips" | "seats" | "passengers" | "confirmation";
type PassengerTextField = Exclude<keyof Passenger, "updates">;
const passengerCard = "rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-7";
const passengerBox = "block h-[76px] rounded-lg border border-line px-3.5 pt-3 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand";
const passengerCaption = "block text-[11px] uppercase text-muted";
const passengerControl = "mt-1 block w-full bg-transparent text-sm outline-none placeholder:text-ink";
const checkboxClass = "size-3.5 accent-slate-600";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string };
function Field({ label, className = "", ...input }: FieldProps) {
  return <label className={`${passengerBox} ${className}`}><span className={passengerCaption}>{label}</span><input className={passengerControl} {...input} /></label>;
}
const steps: { label: string; href: string }[] = [
  { label: "Choose trip", href: "/customer/trips" },
  { label: "Select seat", href: "" },
  { label: "Passenger details", href: "" },
  { label: "Confirmation", href: "" },
];

function Header({ kicker, title, children }: { kicker: string; title: string; children: React.ReactNode }) {
  return <header><p className="mt-7 text-[11px] font-bold text-brand">{kicker}</p><h1 className="mt-7 text-3xl font-bold tracking-tight">{title}</h1><div className="mt-8 text-[15px] text-muted">{children}</div></header>;
}

function Progress({ current, basePath }: { current: number; basePath: string }) {
  const routes = ["/customer/trips", `${basePath}/seats`, `${basePath}/passengers`, ""];
  return <nav aria-label="Booking progress"><ol className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium">
    {steps.map(({ label }, index) => <li key={label} aria-current={index === current ? "step" : undefined} className={index < current ? "text-success" : index === current ? "font-bold text-brand" : "text-muted"}>
      {index < current ? <Link className="hover:underline" href={routes[index]}>{index + 1} {label}</Link> : <span>{index + 1} {label}</span>}
    </li>)}
  </ol></nav>;
}

function PageFrame({ current, tripId, children }: { current: number; tripId?: string; children: React.ReactNode }) {
  const basePath = tripId ? `/customer/trips/${encodeURIComponent(tripId)}` : "/customer/trips";
  return <div className="w-full"><main data-booking-flow className={`${inter.className} mx-auto max-w-[1437px] px-4 py-10 font-sans text-ink antialiased sm:px-14`}>
    <Progress current={current} basePath={basePath} />{children}
  </main></div>;
}

function JourneySummary({ trip, seat, action }: { trip: NonNullable<ReturnType<typeof tripsFor>[number]>; seat: string | null; action?: { label: string; onClick?: () => void; disabled?: boolean; submit?: boolean; form?: string } }) {
  const total = seat ? trip.fare + trip.serviceFee : 0;
  return <aside className="rounded-2xl border border-line bg-white p-6 shadow-sm lg:sticky lg:top-6">
    <h2 className="text-xl font-bold">Your journey</h2>
    <p className="mt-5 inline-block rounded-md bg-success-soft px-2.5 py-1.5 text-sm font-semibold text-success">{trip.operator}</p>
    <p className="mt-5 text-[19px] font-bold">{trip.from} → {trip.to}</p>
    <p className="mt-4 text-[13px] text-muted">{formatDate(trip.date, true)} <span className="mx-1.5">•</span> One way</p>
    <dl className="mt-5 grid grid-cols-2">{[["DEPARTURE", trip.departure], ["ARRIVAL", trip.arrival]].map(([label, time]) => <div key={label}><dt className="text-[11px] text-muted">{label}</dt><dd className="mt-1 text-[15px] font-bold">{time}</dd></div>)}</dl>
    <p className="mt-5 text-xs text-muted">{trip.fromStation} → {trip.toStation}</p>
    <p className="mt-5 text-[13px] font-medium">{seat ? `Seat ${seat}` : "No seat selected"} <span className="mx-1.5">•</span> 1 adult <span className="mx-1.5">•</span> Standard</p>
    <dl className="mt-4 space-y-4 text-sm"><div className="flex justify-between"><dt className="text-muted">Ticket</dt><dd>{money(seat ? trip.fare : 0)}</dd></div><div className="flex justify-between"><dt className="text-muted">Service fee</dt><dd>{money(seat ? trip.serviceFee : 0)}</dd></div><div className="flex items-center justify-between"><dt className="font-semibold">Total in USD</dt><dd className="text-[28px] font-bold">{money(total)}</dd></div></dl>
    <p className="mt-5 text-xs text-muted">Free cancellation up to 24 hours before departure.</p>
    {action && <button type={action.submit ? "submit" : "button"} form={action.form} disabled={action.disabled} onClick={action.onClick} className="mt-5 w-full rounded-lg bg-brand px-5 py-3 text-left text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50">{action.label} →</button>}
  </aside>;
}

function ChooseTripPage() {
  const { ready, search, setSearch, chooseTrip } = useBooking();
  const router = useRouter();
  const [today, setToday] = useState("");
  useEffect(() => {
    queueMicrotask(() => setToday(isoDate()));
  }, []);
  const trips = useMemo(() => tripsFor(search, today), [search, today]);
  if (!ready) return null;
  const setCity = (key: "from" | "to", other: "from" | "to", value: City) => setSearch({ ...search, [key]: value, ...(search[other] === value ? { [other]: search[key] } : {}) });
  return <PageFrame current={0}><Header kicker="WHERE TO NEXT?" title="Choose your trip">Pick your route and date, then select a bus.</Header>
    <div className="mt-6 grid gap-4 rounded-2xl border border-line p-5 sm:grid-cols-3">
      {([["from", "to", "From"], ["to", "from", "To"]] as const).map(([key, other, label]) => <label key={key} className="text-xs font-semibold text-muted">{label}<select className="mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink focus:outline-2 focus:outline-brand" value={search[key]} onChange={(event) => setCity(key, other, event.target.value as City)}>{CITIES.map((city) => <option key={city}>{city}</option>)}</select></label>)}
      <label className="text-xs font-semibold text-muted">Date<input type="date" className="mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink focus:outline-2 focus:outline-brand" min={today} value={search.date} onChange={(event) => setSearch({ ...search, date: event.target.value })} /></label>
    </div>
    {trips.length === 0 && <p className="mt-6 text-sm">Choose today or a later date.</p>}
    <ul className="mt-6 space-y-4">{trips.map((trip) => <li key={trip.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line p-5"><div><p className="font-bold">{trip.departure} → {trip.arrival}</p><p className="mt-1.5 text-[13px] text-muted">{trip.operator} · {trip.code} · {trip.duration} · {formatDate(trip.date)}</p><p className="mt-1 text-xs text-muted">{trip.fromStation} → {trip.toStation}</p></div><div className="flex items-center gap-5"><div className="text-right"><p className="text-xl font-bold">{money(trip.fare)}</p><p className="text-xs text-muted">{40 - trip.bookedSeats.size} seats left</p></div><button type="button" onClick={() => { chooseTrip(trip); router.push(`/customer/trips/${encodeURIComponent(trip.id)}/seats`); }} className="rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Select seat →</button></div></li>)}</ul>
  </PageFrame>;
}

function clock(deadline: number): string {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function SeatPage({ tripId }: { tripId: string }) {
  const { ready, trip, seat, deadline, expired, selectSeat } = useBooking();
  const router = useRouter();
  const [holdText, setHoldText] = useState("09:42");
  useEffect(() => { if (!ready) return; if (!trip || trip.id !== tripId) router.replace("/customer/trips"); }, [ready, trip, tripId, router]);
  useEffect(() => { if (!seat) return; const update = () => setHoldText(clock(deadline)); update(); const timer = window.setInterval(update, 500); return () => window.clearInterval(timer); }, [seat, deadline]);
  if (!ready || !trip || trip.id !== tripId) return null;
  return <PageFrame current={1} tripId={tripId}><Header kicker="MAKE YOURSELF COMFORTABLE" title="Choose your seat">{trip.from} → {trip.to} <span className="mx-1.5">•</span> {formatDate(trip.date)} <span className="mx-1.5">•</span> {trip.departure} – {trip.arrival}</Header>
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_339px]"><section className="rounded-2xl border border-line bg-white px-4 py-7 sm:px-7"><div className="flex items-center justify-between gap-4"><h2 className="text-xl font-bold">{trip.operator} · {trip.code}</h2><span className="text-[13px] text-muted">40 seats</span></div>
      <ul className="my-5 flex gap-5 text-xs text-muted">{[["Available", "border-slate-300 bg-white"], ["Selected", "border-orange-500 bg-brand"], ["Booked", "border-transparent bg-booked"]].map(([label, style]) => <li key={label} className="flex items-center gap-2"><span className={`size-[22px] rounded-lg border ${style}`} />{label}</li>)}</ul>
      <SeatMap selected={seat} bookedSeats={trip.bookedSeats} onSelect={selectSeat} />
      <p className="mt-5 text-sm font-semibold" aria-live="polite">{seat ? `Your selected seat: ${seat} · ${seatPosition(seat)} · ${money(trip.fare)}` : expired ? "Your seat hold expired. Please choose a seat again." : "Choose an available seat."}</p>
      <p className="mt-4 text-xs text-muted">Gray seats are already booked.{seat && ` Your selection is held for ${holdText}.`}</p>
    </section><JourneySummary trip={trip} seat={seat} action={{ label: "Continue to passengers", disabled: !seat, onClick: () => router.push(`/customer/trips/${encodeURIComponent(tripId)}/passengers`) }} /></div>
  </PageFrame>;
}

function PassengerPage({ tripId }: { tripId: string }) {
  const { ready, trip, seat, deadline, passenger, setPassenger, confirm } = useBooking();
  const router = useRouter();
  const [holdText, setHoldText] = useState("09:42");
  const [method, setMethod] = useState<"card" | "paypal">("card");
  const [agreed, setAgreed] = useState(true);
  useEffect(() => { if (!ready) return; if (!trip || trip.id !== tripId || !seat) router.replace(seat ? "/customer/trips" : `/customer/trips/${encodeURIComponent(tripId)}/seats`); }, [ready, trip, tripId, seat, router]);
  useEffect(() => { if (!seat) return; const update = () => setHoldText(clock(deadline)); update(); const timer = window.setInterval(update, 500); return () => window.clearInterval(timer); }, [seat, deadline]);
  if (!ready || !trip || trip.id !== tripId || !seat) return null;
  const bind = (name: PassengerTextField) => ({
    value: passenger[name],
    onChange: (event: ChangeEvent<HTMLInputElement>) => setPassenger({ ...passenger, [name]: event.currentTarget.value } as Passenger),
  });
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const booking = confirm(); if (booking) router.push(`/customer/bookings/${encodeURIComponent(booking.id)}`); }
  return <PageFrame current={2} tripId={tripId}>
    <Header kicker="ALMOST THERE" title="Passenger information">Add your details exactly as they appear on your photo ID.</Header>
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_339px]">
      <form id="passenger-form" onSubmit={submit} className="space-y-5">
        <section className={passengerCard}>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold">Passenger 1</h2>
            <span className="rounded-md bg-success-soft px-2.5 py-1.5 text-sm font-semibold text-success">Adult · Seat {seat}</span>
          </div>
          <div className="mt-5 grid gap-x-4 gap-y-5 sm:grid-cols-2">
            <Field label="First name" autoComplete="given-name" required {...bind("firstName")} />
            <Field label="Last name" autoComplete="family-name" required {...bind("lastName")} />
            <Field label="Date of birth" autoComplete="bday" required {...bind("dob")} />
            <label className={passengerBox}>
              <span className={passengerCaption}>Gender</span>
              <span className="relative mt-1 inline-block">
                <select className="appearance-none bg-transparent pr-4 text-sm outline-none" value={passenger.gender} onChange={(event) => setPassenger({ ...passenger, gender: event.currentTarget.value as Passenger["gender"] })}>
                  {["Prefer not to say", "Female", "Male"].map((gender) => <option key={gender}>{gender}</option>)}
                </select>
                <span aria-hidden="true" className="pointer-events-none absolute right-0 text-xs">▾</span>
              </span>
            </label>
          </div>
          <h3 className="mt-6 text-lg font-bold">Contact details</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Email address" type="email" autoComplete="email" required {...bind("email")} />
            <Field label="Mobile number" type="tel" autoComplete="tel" pattern="[+0-9 ()\\-]{8,}" required {...bind("phone")} />
          </div>
          <p className="mt-5 text-xs text-muted">Your ticket and travel updates will be sent to these details.</p>
        </section>
        <section className={passengerCard}>
          <h2 className="text-xl font-bold">Travel preferences</h2>
          <Field label="Accessibility or special requests" className="mt-5" placeholder="Let us know how we can help (optional)" value={passenger.requests} onChange={(event) => setPassenger({ ...passenger, requests: event.currentTarget.value })} />
          <label className="mt-4 flex items-center gap-2 text-[13px]">
            <input type="checkbox" className={checkboxClass} checked={passenger.updates} onChange={(event) => setPassenger({ ...passenger, updates: event.currentTarget.checked })} />
            Send me important trip updates by email and SMS.
          </label>
        </section>
        <section className={passengerCard}>
          <h2 className="text-xl font-bold">Payment method</h2>
          <div className="my-5 flex gap-8 text-sm">
            {([["card", "Credit or debit card"], ["paypal", "PayPal"]] as const).map(([value, label]) => <label key={value} className="flex items-center gap-2"><input type="radio" name="method" className="accent-ink" checked={method === value} onChange={() => setMethod(value)} />{label}</label>)}
          </div>
          {method === "card" ? <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Card number" className="sm:col-span-2" value="4242  4242  4242  4242" readOnly />
            <Field label="Expiry" value="06 / 29" readOnly />
            <Field label="CVC" value="•••" readOnly />
          </div> : <p className="text-sm text-muted">PayPal is not connected in this demo.</p>}
          <label className="mt-4 flex items-center gap-2 text-xs text-muted">
            <input type="checkbox" className={checkboxClass} required checked={agreed} onChange={(event) => setAgreed(event.currentTarget.checked)} />
            I agree to the Terms of Service and Cancellation Policy.
          </label>
        </section>
        <p className="text-xs text-muted">Demo: no payment is taken. Your seat is held for {holdText}.</p>
      </form>
      <JourneySummary trip={trip} seat={seat} action={{ label: `Pay ${money(trip.fare + trip.serviceFee)} & confirm`, submit: true, form: "passenger-form" }} />
    </div>
  </PageFrame>;
}

function ConfirmationPage({ bookingId }: { bookingId: string }) {
  const { ready, booking, restart } = useBooking();
  const router = useRouter();
  useEffect(() => { if (ready && (!booking || booking.id !== bookingId)) router.replace("/customer/trips"); }, [ready, booking, bookingId, router]);
  if (!ready || !booking || booking.id !== bookingId) return null;
  const { trip, seat, passenger } = booking;
  const details = [
    [`${formatDate(trip.date)} · Departure`, trip.departure],
    ["Arrival", trip.arrival],
    ["Board at", trip.boardAt],
    ["Arrive at", trip.arriveAt],
    ["Passenger", `${passenger.firstName} ${passenger.lastName}`],
    ["Bus / Seat", `${trip.code} / ${seat}`],
  ];
  const tips = [
    "Arrive at Gate 12 at least 20 minutes before departure.",
    "Bring your e-ticket and a valid government-issued photo ID.",
    "One carry-on and one checked bag are included.",
  ];
  const card = "rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-7";
  return <PageFrame current={3}>
    <section className="mt-7 rounded-2xl border border-line bg-success-soft/80 p-6 sm:p-8">
      <p className="text-xs font-bold text-success">✓ YOU’RE ALL SET</p>
      <h1 className="mt-4 text-[32px] font-bold leading-tight tracking-tight">{trip.to}, here you come.</h1>
      <p className="mt-4 text-[15px]">Your booking is confirmed. We’ve sent your e-ticket to {passenger.email}.</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2"><span className="text-[13px] text-muted">Booking reference</span><strong className="text-xl">{booking.id}</strong></div>
    </section>
    <p className="mt-2 text-xs text-muted print:hidden">Demo: no payment was taken and no email was sent. <button type="button" onClick={() => { restart(); router.push("/customer/trips"); }} className="cursor-pointer underline">Book another trip</button></p>
    <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1fr_339px]">
      <div className="space-y-6">
        <section className={card}>
          <div className="flex items-center justify-between gap-4"><h2 className="text-[22px] font-bold">Your SwiftRide e-ticket</h2><span className="rounded-md bg-success-soft px-2.5 py-1.5 text-sm font-semibold text-success">Confirmed</span></div>
          <p className="mt-6 text-[28px] font-bold">{trip.from} → {trip.to}</p>
          <dl className="mt-5 grid gap-x-4 gap-y-6 sm:grid-cols-2">{details.map(([label, value]) => <div key={label}><dt className="text-[11px] uppercase text-muted">{label}</dt><dd className="mt-1 text-[15px] font-semibold">{value}</dd></div>)}</dl>
          <div className="mt-7 flex flex-wrap gap-4 print:hidden">
            <button type="button" onClick={() => window.print()} className="h-11 cursor-pointer rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark">Download ticket ↓</button>
            <Link href="/customer/bookings" className="flex h-11 items-center rounded-lg border border-line px-5 text-sm font-semibold hover:border-brand">My bookings</Link>
          </div>
        </section>
        <section className={`${card} print:hidden`}>
          <h2 className="text-lg font-bold">A smooth start to your journey</h2>
          <ol className="mt-4 space-y-3 text-sm text-muted">{tips.map((tip, index) => <li key={tip} className="flex gap-3"><span>0{index + 1}</span>{tip}</li>)}</ol>
        </section>
      </div>
      <JourneySummary trip={trip} seat={seat} />
    </div>
  </PageFrame>;
}

export default function BookingFlow({ step, tripId, bookingId }: { step: BookingStep; tripId?: string; bookingId?: string }) {
  if (step === "trips") return <ChooseTripPage />;
  if (step === "seats") return <SeatPage tripId={tripId ?? ""} />;
  if (step === "passengers") return <PassengerPage tripId={tripId ?? ""} />;
  return <ConfirmationPage bookingId={bookingId ?? ""} />;
}
