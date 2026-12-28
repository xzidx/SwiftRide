"use client";
import BusCard from "./BusCard";
import { useState } from "react";
import "./find-bus.css";
import type {Bus} from "./types";

const cities = [
  "Zurich",
  "Geneva",
  "Bern",
  "Basel",
  "Lausanne",
  "Lucerne",
  "Lugano",
  "Interlaken",
];
const API_URL = "http://localhost:8080/api/buses";

export default function FindBusPage() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("2026-12-08");
  const [passengers, setPassengers] = useState(1);

  const [maxPrice, setMaxPrice] = useState(40);
  const [departureTime, setDepartureTime] = useState<string[]>([]);
  const [busTypes, setBusTypes] = useState<string[]>([]);
  const [availableOnly, setAvailableOnly] = useState(false);

  const [sortBy, setSortBy] = useState("recommended");
  const [loading, setLoading] = useState(false);

  async function searchBuses() {
    if (!from.trim() || !to.trim() || !date) {
      setError("Please select your departure, destination, and travel date.");
      return;
    }

    if (from.trim().toLowerCase() === to.trim().toLowerCase()) {
      setError("Departure and destination cities must be different.");
      return;
    }

    setHasSearched(true);
    setLoading(true);
    setError("");
    setBuses([]);

    try {
      const params = new URLSearchParams({
        from,
        to,
        date,
        passengers: passengers.toString(),
      });

      const response = await fetch(`${API_URL}?${params}`);

      if (!response.ok) {
        throw new Error("Failed to fetch buses");
      }

      const data: Bus[] = await response.json();

      setBuses(data);
    } catch (error) {
      console.error("Search buses error:", error);
      setError("Unable to search buses. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function toggleFilter(
    value: string,
    list: string[],
    setList: (value: string[]) => void,
  ) {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  }

  const filteredBuses = buses
    .filter((bus) => bus.price <= maxPrice)
    .filter((bus) => busTypes.length === 0 || busTypes.includes(bus.type))
    .filter((bus) => {
      if (departureTime.length === 0) return true;

      const hour = Number(bus.departure.split(":")[0]);

      return departureTime.some((time) => {
        if (time === "Early Morning") return hour < 6;
        if (time === "Morning") return hour >= 6 && hour < 12;
        if (time === "Afternoon") return hour >= 12 && hour < 18;
        if (time === "Evening") return hour >= 18;

        return false;
      });
    })
    .filter((bus) => {
      if (!availableOnly) return true;

      return bus.seatsAvailable >= passengers;
    })
    .sort((a, b) => {
      if (sortBy === "price") {
        return a.price - b.price;
      }

      if (sortBy === "departure") {
        return a.departure.localeCompare(b.departure);
      }

      return a.id - b.id;
    });

  function resetFilters() {
    setMaxPrice(40);
    setDepartureTime([]);
    setBusTypes([]);
    setAvailableOnly(false);
  }

  return (
    <main className="find-bus-page">
      {/* PAGE HEADER */}

      <section className="page-heading">
        <h1>Find a Bus</h1>

        <p>
          {from} → {to} · {date} · {passengers} passenger(s)
        </p>
      </section>

      {/* SEARCH FORM */}

      <form
        className="bus-search-form"
        onSubmit={(e) => {
          e.preventDefault();
          searchBuses();
        }}
      >
        {/* FROM */}
        <div className="search-field">
          <label>FROM</label>

          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
          >
            <option value="">Departure city</option>

            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* SWAP */}
        <button
          type="button"
          className="swap-button"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
        >
          ⇄
        </button>

        {/* TO */}
        <div className="search-field">
          <label>TO</label>

          <select value={to} onChange={(e) => setTo(e.target.value)} required>
            <option value="">Destination city</option>

            {cities
              .filter((city) => city !== from)
              .map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
          </select>
        </div>

        {/* TRAVEL DATE */}
        <div className="search-field">
          <label>TRAVEL DATE</label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {/* PASSENGERS */}
        <div className="search-field">
          <label>PASSENGERS</label>

          <select
            value={passengers}
            onChange={(e) => setPassengers(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6].map((number) => (
              <option key={number} value={number}>
                {number} passenger(s)
              </option>
            ))}
          </select>
        </div>

        <button className="search-button" type="submit">
          {loading ? "Searching..." : "⌕ Search Buses"}
        </button>
      </form>

      {/* SEARCH RESULTS */}

      <div className="bus-results-layout">
        {/* FILTER SIDEBAR */}

        <aside className="bus-filter">

          <div className="filter-section">
            <h3>Departure time</h3>

            {["Early Morning", "Morning", "Afternoon", "Evening"].map(
              (time) => (
                <label className="filter-option" key={time}>
                  <input
                    type="checkbox"
                    checked={departureTime.includes(time)}
                    onChange={() =>
                      toggleFilter(time, departureTime, setDepartureTime)
                    }
                  />

                  {time}
                </label>
              ),
            )}
          </div>

          <div className="filter-section">
            <h3>Bus type</h3>

            {[
              "Luxury Coach",
              "Panorama Coach",
              "Executive",
              "Double Decker",
              "Standard Coach",
            ].map((type) => (
              <label className="filter-option" key={type}>
                <input
                  type="checkbox"
                  checked={busTypes.includes(type)}
                  onChange={() => toggleFilter(type, busTypes, setBusTypes)}
                />

                {type}
              </label>
            ))}
          </div>
        </aside>

        {/* BUS CARDS */}
        

        <section className="bus-results">
          {!hasSearched ? (
            // INITIAL UI
            <div className="empty-search">
              <div className="empty-search-icon">⌕</div>

              <h2>Where do you want to go?</h2>

              <p>
                Use the search form above to pick your departure city,
                <br />
                destination, and travel date.
              </p>
            </div>
          ) : loading ? (
            // LOADING UI
            <div className="empty-search">
              <h2>Searching for buses...</h2>
              <p>Please wait while we find available coaches.</p>
            </div>
          ) : error ? (
            // ERROR UI
            <div className="empty-search">
              <h2>Something went wrong</h2>
              <p>{error}</p>
            </div>
          ) : filteredBuses.length > 0 ? (
            // RESULTS UI
            <>
              <div className="results-toolbar">
                <span>{filteredBuses.length} buses found</span>

                <label>
                  Sort by
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price">Lowest Price</option>
                    <option value="departure">Departure Time</option>
                  </select>
                </label>
              </div>

              <div className="bus-card-grid">
  {filteredBuses.map((bus) => (
    <BusCard
      key={bus.id}
      bus={bus}
      passengers={passengers}
    />
  ))}
</div>
            </>
          ) : (
            // NO BUS FOUND
            <div className="empty-search">
              <div className="empty-search-icon">⌕</div>

              <h2>No buses available</h2>

              <p>
                Sorry, we couldn't find buses for this route
                <br />
                on your selected travel date.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
