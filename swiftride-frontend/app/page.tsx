
"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./page.css";

const destinations = [
  {
    name: "Interlaken",
    price: "CHF 29",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1000",
    className: "destination-large",
  },
  {
    name: "Lucerne",
    price: "CHF 15",
    image:
      "https://images.unsplash.com/photo-1515488764276-beab7607c1f6?w=700",
  },
  {
    name: "Milan",
    price: "CHF 49",
    image:
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=700",
  },
  {
    name: "Geneva",
    price: "CHF 39",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=700",
  },
  {
    name: "Paris",
    price: "CHF 69",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=700",
  },
  {
    name: "Munich",
    price: "CHF 45",
    image:
      "https://images.unsplash.com/photo-1595867818082-083862f3d630?w=700",
  },
  {
    name: "St. Moritz",
    price: "CHF 24",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=700",
  },
  {
    name: "Montreux",
    price: "CHF 19",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=700",
  },
];

const features = [
  {
    icon: "₣",
    title: "Affordable fares",
    description:
      "Enjoy competitive prices with transparent fares and no hidden fees.",
  },
  {
    icon: "▣",
    title: "Seats you choose",
    description:
      "Choose your favourite seat and enjoy the journey your way.",
  },
  {
    icon: "◷",
    title: "Always on time",
    description:
      "With 98% on-time arrivals, we respect your valuable time.",
  },
  {
    icon: "♧",
    title: "Safe & secure",
    description:
      "Travel with verified drivers and secure payment protection.",
  },
  {
    icon: "⌁",
    title: "Stay connected",
    description:
      "Enjoy onboard Wi-Fi and power outlets throughout your trip.",
  },
  {
    icon: "♻",
    title: "Greener journeys",
    description:
      "Choose shared travel and help reduce your environmental impact.",
  },
];

const trips = [
  {
    name: "SwiftRide Platinum",
    id: "SR-1042",
    from: "Zurich",
    to: "Geneva",
    departure: "06:30",
    arrival: "09:15",
    duration: "2h 45m",
    price: "39",
    seats: "48 seats",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=700",
    type: "Luxury Coach",
  },
  {
    name: "SwiftRide Skyline",
    id: "SR-2087",
    from: "Zurich",
    to: "Interlaken",
    departure: "16:45",
    arrival: "18:30",
    duration: "1h 45m",
    price: "29",
    seats: "43 seats",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=700",
    type: "Panorama Coach",
  },
  {
    name: "SwiftRide Platinum",
    id: "SR-3321",
    from: "Zurich",
    to: "Munich",
    departure: "18:30",
    arrival: "21:45",
    duration: "3h 15m",
    price: "45",
    seats: "40 seats",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=700",
    type: "Luxury Coach",
  },
  {
    name: "SwiftRide Skyline",
    id: "SR-1098",
    from: "Chur",
    to: "St. Moritz",
    departure: "13:15",
    arrival: "14:35",
    duration: "1h 20m",
    price: "24",
    seats: "51 seats",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=700",
    type: "Panorama Coach",
  },
];

const steps = [
  {
    number: "01",
    icon: "⌕",
    title: "Search your route",
    description:
      "Choose your departure, destination, travel date and passengers.",
  },
  {
    number: "02",
    icon: "▦",
    title: "Pick your seat",
    description:
      "Explore available buses and select the seat you love.",
  },
  {
    number: "03",
    icon: "♧",
    title: "Book & pay securely",
    description:
      "Enter your details and complete your booking securely.",
  },
  {
    number: "04",
    icon: "↗",
    title: "Hop on & enjoy",
    description:
      "Receive your ticket and enjoy a comfortable journey.",
  },
];

const testimonials = [
  {
    name: "Amélie Roch",
    location: "Lausanne · Frequent traveler",
    quote:
      "The coach was spotless, the Wi-Fi worked perfectly, and the journey was incredibly comfortable. I always choose SwiftRide!",
    initials: "AR",
    stars: 5,
  },
  {
    name: "Marco Steiner",
    location: "Zurich · Business traveler",
    quote:
      "I travel between Zurich and Munich regularly. SwiftRide makes my business trips simple, comfortable and stress-free.",
    initials: "MS",
    stars: 5,
  },
  {
    name: "Sofia Keller",
    location: "Basel · Student",
    quote:
      "The panoramic journey to Interlaken was amazing! Affordable tickets and beautiful views. Highly recommended.",
    initials: "SK",
    stars: 5,
  },
  {
    name: "Julien Moreau",
    location: "Geneva · Family traveler",
    quote:
      "Booking extra legroom for my family was easy. We had a pleasant trip and really enjoyed the experience.",
    initials: "JM",
    stars: 4,
  },
];

export default function Home() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [email, setEmail] = useState("");

  function swapLocations() {
    setFrom(to);
    setTo(from);
  }

  function searchBuses(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!from || !to || !date) {
      alert("Please complete your route and travel date.");
      return;
    }

    if (from.toLowerCase() === to.toLowerCase()) {
      alert("Departure and destination cannot be the same.");
      return;
    }

    const params = new URLSearchParams({
      from,
      to,
      date,
      passengers: String(passengers),
    });

    window.location.href = `/find-bus?${params.toString()}`;
  }

  function subscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim()) return;

    alert("Thank you for subscribing to SwiftRide!");
    setEmail("");
  }

  return (
    <>
      <Navbar />

      <main className="home-page">
        {/* HERO */}
        <section className="hero-section">
          <div className="hero-banner">
            <div className="hero-content">
              <span className="eyebrow hero-eyebrow">
                SWITZERLAND'S PREMIUM COACH NETWORK
              </span>

              <h1>
                Your Journey Starts
                <br />
                <span>With SwiftRide.</span>
              </h1>

              <p>
                Discover comfortable journeys, affordable fares, and
                effortless bus booking across Switzerland and Europe.
              </p>

              <div className="hero-rating">
                <span className="stars">★★★★★</span>
                <span>4.9/5 from 32k reviews</span>
              </div>

              <div className="hero-trust">
                <span>✓ Secure booking</span>
                <span>✓ 24/7 support</span>
                <span>✓ Eco-friendly</span>
              </div>
            </div>

            <div className="hero-image" />
          </div>

          {/* BOOKING FORM */}
          <form className="booking-panel" onSubmit={searchBuses}>
            <div className="booking-fields">
              <div className="booking-field">
                <label htmlFor="from">FROM</label>
                <input
                  id="from"
                  list="cities"
                  placeholder="Departure city"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  required
                />
              </div>

              <button
                type="button"
                className="swap-button"
                onClick={swapLocations}
                aria-label="Swap departure and destination"
              >
                ⇄
              </button>

              <div className="booking-field">
                <label htmlFor="to">TO</label>
                <input
                  id="to"
                  list="cities"
                  placeholder="Destination city"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  required
                />
              </div>

              <datalist id="cities">
                {[
                  "Zurich",
                  "Geneva",
                  "Interlaken",
                  "Lucerne",
                  "Bern",
                  "Basel",
                  "Milan",
                  "Paris",
                  "Munich",
                  "Chur",
                  "St. Moritz",
                  "Montreux",
                ].map((city) => (
                  <option key={city} value={city} />
                ))}
              </datalist>

              <div className="booking-field">
                <label htmlFor="travel-date">TRAVEL DATE</label>
                <input
                  id="travel-date"
                  type="date"
                  value={date}
                  min={new Date().toLocaleDateString("en-CA")}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="booking-field passenger-field">
                <label htmlFor="passengers">PASSENGERS</label>
                <select
                  id="passengers"
                  value={passengers}
                  onChange={(e) => setPassengers(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "Passenger" : "Passengers"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="primary-button search-button">
              Search Buses <span>→</span>
            </button>
          </form>

          {/* STATISTICS */}
          <div className="stats-grid">
            {[
              ["2.4M+", "Happy passengers"],
              ["180+", "Routes across Europe"],
              ["4.9/5", "Average rating"],
              ["98%", "On-time arrivals"],
            ].map(([number, label]) => (
              <div className="stat-card" key={label}>
                <h3>{number}</h3>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* POPULAR DESTINATIONS */}
        <section className="section destinations-section">
          <div className="section-heading centered">
            <span className="eyebrow">POPULAR DESTINATIONS</span>
            <h2>Where will SwiftRide take you?</h2>
            <p>
              From beautiful alpine escapes to exciting European capitals,
              your next adventure starts here.
            </p>
          </div>

          <div className="destinations-grid">
            {destinations.map((destination) => (
              <a
                href={`/find-bus?to=${encodeURIComponent(destination.name)}`}
                className={`destination-card ${destination.className || ""}`}
                key={destination.name}
                style={{
                  backgroundImage: `url("${destination.image}")`,
                }}
              >
                <div className="destination-info">
                  <h3>{destination.name}</h3>
                  <p>From {destination.price}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="section features-section">
          <div className="section-heading centered">
            <span className="eyebrow">WHY SWIFTRIDE</span>
            <h2>Travel better, every single time</h2>
            <p>
              We make every journey comfortable, convenient and memorable.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FEATURED TRIPS */}
        <section className="section trips-section">
          <div className="section-title-row">
            <div className="section-heading">
              <span className="eyebrow">EXPLORE OUR JOURNEYS</span>
              <h2>Trips worth taking</h2>
              <p>Find your next destination with SwiftRide.</p>
            </div>

            <a href="/find-bus" className="text-link">
              View all trips →
            </a>
          </div>

          <div className="trips-grid">
            {trips.map((trip) => (
              <article className="trip-card" key={trip.id}>
                <div
                  className="trip-image"
                  style={{ backgroundImage: `url("${trip.image}")` }}
                >
                  <span className="trip-type">{trip.type}</span>
                </div>

                <div className="trip-content">
                  <div className="trip-name-row">
                    <h3>{trip.name}</h3>
                    <span className="trip-id">{trip.id}</span>
                  </div>

                  <div className="trip-price">
                    <strong>CHF {trip.price}</strong>
                    <span>/ seat</span>
                  </div>

                  <div className="trip-route">
                    <div>
                      <strong>{trip.departure}</strong>
                      <span>{trip.from}</span>
                    </div>

                    <div className="trip-duration">
                      <span>────●────</span>
                      <small>{trip.duration}</small>
                    </div>

                    <div>
                      <strong>{trip.arrival}</strong>
                      <span>{trip.to}</span>
                    </div>
                  </div>

                  <div className="trip-availability">
                    <span>● {trip.seats} available</span>
                  </div>

                  <div className="trip-amenities">
                    <span>⌁ Wi-Fi</span>
                    <span>♧ Comfort</span>
                    <span>▣ Power</span>
                  </div>

                  <a
                    href={`/find-bus?from=${encodeURIComponent(
                      trip.from
                    )}&to=${encodeURIComponent(trip.to)}`}
                    className="primary-button trip-button"
                  >
                    View Seats →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section how-section">
          <div className="section-heading centered">
            <span className="eyebrow">SIMPLE BOOKING</span>
            <h2>Booked in minutes, not hours</h2>
            <p>
              Booking your next journey has never been easier.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <div className="step-number">{step.number}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="section testimonials-section">
          <div className="section-heading centered">
            <span className="eyebrow">CUSTOMER STORIES</span>
            <h2>Loved by travellers across Europe</h2>
            <p>
              Discover why thousands of passengers choose SwiftRide.
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((person) => (
              <article className="testimonial-card" key={person.name}>
                <div className="quote-mark">“</div>

                <div className="testimonial-stars">
                  {"★".repeat(person.stars)}
                  <span className="empty-stars">
                    {"★".repeat(5 - person.stars)}
                  </span>
                </div>

                <p className="testimonial-quote">{person.quote}</p>

                <div className="testimonial-person">
                  <div className="avatar">{person.initials}</div>
                  <div>
                    <h4>{person.name}</h4>
                    <span>{person.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="newsletter-section">
          <div className="newsletter-content">
            <span className="eyebrow">STAY IN THE LOOP</span>
            <h2>Get deals worth travelling for</h2>
            <p>
              Subscribe to discover exclusive fares, new routes and
              exciting travel inspiration.
            </p>

            <form className="newsletter-form" onSubmit={subscribe}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="primary-button">
                Subscribe →
              </button>
            </form>

            <small>No spam. Unsubscribe anytime.</small>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
