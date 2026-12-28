"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CITIES, cityLabel, findTrips, isoDate, money, type City, type Trip } from "@/lib/trips";
import { useBooking, type Search } from "@/components/booking/BookingProvider";

const PERIODS = [
  { id: "early", label: "Early morning (5–9 AM)", from: 5, to: 9 },
  { id: "morning", label: "Morning (9 AM–12 PM)", from: 9, to: 12 },
  { id: "afternoon", label: "Afternoon (12–6 PM)", from: 12, to: 18 },
  { id: "evening", label: "Evening (6 PM+)", from: 18, to: 24 },
] as const;
type PeriodId = (typeof PERIODS)[number]["id"];
const AMENITIES = [
  { id: "wifi", label: "Wi-Fi", has: () => true },
  { id: "power", label: "Power outlets", has: () => true },
  { id: "legroom", label: "Extra legroom", has: (trip: Trip) => trip.legroom },
] as const;
type AmenityId = (typeof AMENITIES)[number]["id"];
type SortOption = "Recommended" | "Lowest price" | "Earliest departure" | "Shortest trip";
type Filters = { periods: PeriodId[]; maxPrice: number; amenities: AmenityId[] };
const SORTS: Record<SortOption, (a: Trip, b: Trip) => number> = {
  Recommended: () => 0,
  "Lowest price": (a, b) => a.fare - b.fare,
  "Earliest departure": (a, b) => a.start - b.start,
  "Shortest trip": (a, b) => a.minutes - b.minutes,
};
const DEFAULT_FILTERS: Filters = { periods: [], maxPrice: 39, amenities: ["wifi"] };
const card = "rounded-2xl border border-line bg-white shadow-sm";
const box = "block h-[76px] rounded-lg border border-line px-3.5 pt-3 focus-within:border-brand focus-within:ring-1 focus-within:ring-brand";
const caption = "block text-[11px] uppercase text-muted";
const control = "mt-1 block w-full appearance-none bg-transparent text-sm outline-none";
const heading = "text-[11px] font-bold uppercase text-muted";
const primary = "cursor-pointer rounded-lg bg-brand text-sm font-semibold text-white hover:bg-brand-dark";

function longDate(iso: string): string {
  if (!iso) return "";
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function SearchBar({ search, onSearch, today }: { search: Search; onSearch: (next: Search) => void; today: string }) {
  const [draft, setDraft] = useState(search);
  const setCity = (key: "from" | "to", other: "from" | "to", value: City) => {
    setDraft({ ...draft, [key]: value, ...(draft[other] === value ? { [other]: draft[key] } : {}) });
  };
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(draft);
  }
  return <form onSubmit={submit} className={`${card} mt-6 grid items-start gap-3.5 p-6 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_auto]`}>
    {([["from", "to", "From"], ["to", "from", "To"]] as const).map(([key, other, label]) => <label key={key} className={box}><span className={caption}>{label}</span><select className={control} value={draft[key]} onChange={(event) => setCity(key, other, event.currentTarget.value as City)}>{CITIES.map((city) => <option key={city} value={city}>{cityLabel(city)}</option>)}</select></label>)}
    <label className={box}><span className={caption}>Departure</span><input type="date" required className={control} min={today} value={draft.date} onChange={(event) => setDraft({ ...draft, date: event.currentTarget.value })} /></label>
    <div className={box}><span className={caption}>Passengers</span><span className="mt-1 block text-sm">1 adult</span></div>
    <button type="submit" className={`${primary} h-11 px-6`}>Update</button>
  </form>;
}

export default function ChooseTrip() {
  const { ready, search, setSearch, chooseTrip } = useBooking();
  const router = useRouter();
  const [today, setToday] = useState("");
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortOption>("Recommended");
  useEffect(() => {
    queueMicrotask(() => setToday(isoDate()));
  }, []);
  const trips = useMemo(() => {
    if (!today || search.date < today) return [];
    return findTrips(search.from, search.to, search.date).filter((trip) => {
      const hour = trip.start / 60;
      return (
        (filters.periods.length === 0 || PERIODS.some((period) => filters.periods.includes(period.id) && hour >= period.from && hour < period.to)) &&
        trip.fare <= filters.maxPrice &&
        AMENITIES.every((amenity) => !filters.amenities.includes(amenity.id) || amenity.has(trip))
      );
    }).sort(SORTS[sort]);
  }, [filters, search, sort, today]);
  if (!ready) return null;

  function togglePeriod(id: PeriodId) {
    setFilters((current) => ({ ...current, periods: current.periods.includes(id) ? current.periods.filter((period) => period !== id) : [...current.periods, id] }));
  }
  function toggleAmenity(id: AmenityId) {
    setFilters((current) => ({ ...current, amenities: current.amenities.includes(id) ? current.amenities.filter((amenity) => amenity !== id) : [...current.amenities, id] }));
  }
  const periodCheck = (id: PeriodId, label: string) => <label key={id} className="flex cursor-pointer items-center gap-2 text-[13px]"><input type="checkbox" className="size-3 accent-slate-600" checked={filters.periods.includes(id)} onChange={() => togglePeriod(id)} />{label}</label>;
  const amenityCheck = (id: AmenityId, label: string) => <label key={id} className="flex cursor-pointer items-center gap-2 text-[13px]"><input type="checkbox" className="size-3 accent-slate-600" checked={filters.amenities.includes(id)} onChange={() => toggleAmenity(id)} />{label}</label>;

  return <>
    <p className="text-[11px] font-bold text-brand">FIND YOUR RIDE</p>
    <h1 className="mt-7 text-3xl font-bold tracking-tight">{search.from} → {search.to}</h1>
    <p className="mt-7 text-[15px] text-muted">{longDate(search.date)} <span className="mx-1.5">•</span> 1 adult <span className="mx-1.5">•</span> One way</p>
    <SearchBar search={search} onSearch={setSearch} today={today} />

    <div className="mt-7 grid items-start gap-6 lg:grid-cols-[247px_1fr]">
      <aside className={`${card} p-5`}>
        <h2 className="text-lg font-bold">Refine your ride</h2>
        <fieldset className="mt-4"><legend className={heading}>Departure time</legend><div className="mt-5 space-y-4">{PERIODS.map((period) => periodCheck(period.id, period.label))}</div></fieldset>
        <div className="mt-6 flex items-center justify-between"><p className={heading}>Price range</p><span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">Up to ${filters.maxPrice}</span></div>
        <div className="mt-3 flex items-center gap-3 text-xs font-medium text-muted"><span>$18</span><input type="range" min="18" max="60" aria-label="Maximum price" title={`Up to $${filters.maxPrice}`} value={filters.maxPrice} onChange={(event) => setFilters({ ...filters, maxPrice: Number(event.currentTarget.value) })} className="h-6 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-brand [&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-line [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-line [&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:shadow" /><span>$60</span></div>
        <fieldset className="mt-6"><legend className={heading}>Amenities</legend><div className="mt-5 space-y-4">{AMENITIES.map((amenity) => amenityCheck(amenity.id, amenity.label))}</div></fieldset>
        <button type="button" onClick={() => setFilters({ ...DEFAULT_FILTERS, periods: [], amenities: [...DEFAULT_FILTERS.amenities] })} className="mt-5 h-11 cursor-pointer rounded-lg border border-line px-5 text-sm font-semibold hover:border-brand">Reset filters</button>
      </aside>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-base font-bold" aria-live="polite">{trips.length} {trips.length === 1 ? "trip" : "trips"} available</h2><label className="text-xs text-muted">Sort: <select value={sort} onChange={(event) => setSort(event.currentTarget.value as SortOption)} className="cursor-pointer bg-transparent">{Object.keys(SORTS).map((name) => <option key={name}>{name}</option>)}</select></label></div>
        {trips.length === 0 && <p className="mt-6 text-sm">No trips match. Try resetting the filters.</p>}
        <ul className="mt-4 space-y-4">{trips.map((trip) => <li key={trip.id} className={`${card} px-[22px] py-[22px]`}>
          <div className="flex items-center justify-between gap-3"><h3 className="text-[15px] font-bold">{trip.operator}</h3><span className="rounded-md bg-success-soft px-2.5 py-1.5 text-sm font-semibold text-success">{trip.badge}</span></div>
          <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-[1fr_1fr_1fr_60px]">
            <div><p className="text-[26px] font-bold leading-8">{trip.departure}</p><p className="mt-1 text-[13px] text-muted">{trip.fromLabel}</p></div>
            <div className="text-[13px] text-muted"><p className="mt-1 font-semibold">{trip.duration}</p><p className="mt-1">Direct</p></div>
            <div><p className="text-[26px] font-bold leading-8">{trip.arrival}</p><p className="mt-1 text-[13px] text-muted">{trip.toLabel}</p></div>
            <div className="text-center"><p className="text-[26px] font-bold leading-8">{money(trip.fare).replace(".00", "")}</p><p className="mt-1 text-[11px] text-muted">per person</p></div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-muted">Wi-Fi&ensp;·&ensp;Power&ensp;·&ensp;A/C</p><div className="ml-auto flex items-center gap-4"><span className="text-xs text-brand">{40 - trip.bookedSeats.size} seats left</span><button type="button" onClick={() => { chooseTrip(trip); router.push(`/customer/trips/${encodeURIComponent(trip.id)}/seats`); }} className={`${primary} h-11 px-5`}>Select seats</button></div></div>
        </li>)}</ul>
      </section>
    </div>
  </>;
}
