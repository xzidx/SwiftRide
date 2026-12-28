
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BusCategories from "@/components/BusCategories";
const destinations = [
  {
    name: "Interlaken",
    country: "Switzerland",
    price: "CHF 29",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=85",
    style: "col-span-2 row-span-2 min-h-[300px] md:min-h-[454px]",
  },
  {
    name: "Lucerne",
    country: "Switzerland",
    price: "CHF 15",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=700&q=85",
    style: "min-h-[210px]",
  },
  {
    name: "Milan",
    country: "Italy",
    price: "CHF 49",
    image:
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=700&q=85",
    style: "min-h-[210px]",
  },
  {
    name: "Geneva",
    country: "Switzerland",
    price: "CHF 39",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=700&q=85",
    style: "min-h-[210px]",
  },
  {
    name: "Paris",
    country: "France",
    price: "CHF 69",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=700&q=85",
    style: "min-h-[210px]",
  },
  {
    name: "Munich",
    country: "Germany",
    price: "CHF 45",
    image:
      "https://images.unsplash.com/photo-1595867818082-083862f3d630?auto=format&fit=crop&w=700&q=85",
    style: "min-h-[190px]",
  },
  {
    name: "St. Moritz",
    country: "Switzerland",
    price: "CHF 24",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=85",
    style: "min-h-[190px]",
  },
  {
    name: "Montreux",
    country: "Switzerland",
    price: "CHF 19",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=700&q=85",
    style: "min-h-[190px]",
  },
];

const features = [
  {
    icon: "€",
    title: "Affordable fares",
    description:
      "Enjoy transparent pricing with no hidden fees. Great journeys don't need to cost a fortune.",
  },
  {
    icon: "▣",
    title: "Seats you choose",
    description:
      "Choose your preferred seat before you travel. Your journey, your comfort.",
  },
  {
    icon: "◷",
    title: "Always on time",
    description:
      "With 98% on-time arrivals, we help you reach your destination right on schedule.",
  },
  {
    icon: "♧",
    title: "Safe & secure",
    description:
      "Travel with verified drivers and enjoy secure, encrypted online payments.",
  },
  {
    icon: "⌁",
    title: "Stay connected",
    description:
      "Enjoy onboard Wi-Fi and power outlets to stay connected throughout your trip.",
  },
  {
    icon: "♧",
    title: "Greener journeys",
    description:
      "Choose shared travel and help reduce the environmental impact of every journey.",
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
    date: "Tue, 8 Dec 2026",
    price: "CHF 39",
    seats: "48 seats available",
    type: "Luxury Coach",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "SwiftRide Skyline",
    id: "SR-2087",
    from: "Zurich",
    to: "Interlaken",
    departure: "16:45",
    arrival: "18:30",
    duration: "1h 45m",
    date: "Tue, 8 Dec 2026",
    price: "CHF 29",
    seats: "43 seats available",
    type: "Panorama Coach",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "SwiftRide Platinum",
    id: "SR-3321",
    from: "Zurich",
    to: "Munich",
    departure: "18:30",
    arrival: "21:45",
    duration: "3h 15m",
    date: "Tue, 8 Dec 2026",
    price: "CHF 45",
    seats: "40 seats available",
    type: "Luxury Coach",
    image:
      "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "SwiftRide Skyline",
    id: "SR-1842",
    from: "Chur",
    to: "St. Moritz",
    departure: "13:15",
    arrival: "14:35",
    duration: "1h 20m",
    date: "Tue, 8 Dec 2026",
    price: "CHF 24",
    seats: "51 seats available",
    type: "Panorama Coach",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
  },
];

const steps = [
  {
    number: "01",
    icon: "⌕",
    title: "Search your route",
    description:
      "Choose your departure, destination, travel date, and number of passengers.",
  },
  {
    number: "02",
    icon: "▦",
    title: "Pick your seat",
    description:
      "Explore the seat map and select the perfect seat for your journey.",
  },
  {
    number: "03",
    icon: "▣",
    title: "Book & pay securely",
    description:
      "Enter your passenger details and complete your booking with secure payment.",
  },
  {
    number: "04",
    icon: "↗",
    title: "Hop on & enjoy",
    description:
      "Receive your booking confirmation and get ready for a comfortable journey.",
  },
];

const testimonials = [
  {
    name: "Amélie Roch",
    location: "Lausanne",
    type: "Frequent traveler",
    quote:
      "The coach was spotless, the seats were comfortable, and the Wi-Fi actually worked! I had such a relaxing trip.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
  },
  {
    name: "Marco Steiner",
    location: "Zurich",
    type: "Business traveler",
    quote:
      "I travel between Zurich and Munich regularly. SwiftRide makes my business trips easier and more comfortable.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
  },
  {
    name: "Sofia Keller",
    location: "Basel",
    type: "Student",
    quote:
      "The journey to Interlaken was beautiful! I loved the mountain views, and the ticket price was very affordable.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80",
  },
  {
    name: "Julien Moreau",
    location: "Geneva",
    type: "Family traveler",
    quote:
      "Booking extra legroom for our family was easy. The whole experience was simple, and we had a lovely journey.",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted">
          {description}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden">
        {/* =================================
            HERO + BOOKING FORM
        ================================= */}

        <section className="bg-background px-5 pb-10 pt-10 md:px-8 md:pt-14">
          <div className="mx-auto max-w-[85rem]">
            <div className="relative min-h-[464px] overflow-hidden rounded-[28px] bg-primary">
              {/* Coach photograph */}
              <div className="absolute inset-0 md:left-[38%]">
                <img
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=90"
                  alt="Premium coach travelling through the mountains"
                  className="h-full w-full object-cover object-center opacity-65"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-primary/10" />
              </div>

              <div className="relative z-10 flex min-h-[464px] items-center px-7 py-14 md:px-14 md:py-16">
                <div className="max-w-[620px]">
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                    <span className="text-xs font-semibold tracking-wide text-white">
                      Switzerland&apos;s premium coach network
                    </span>
                  </div>

                  <h1 className="text-[42px] font-extrabold leading-[1.08] tracking-[-0.04em] text-white md:text-[60px]">
                    Your Journey Starts
                    <span className="block text-secondary">
                      With SwiftRide.
                    </span>
                  </h1>

                  <p className="mt-6 max-w-[520px] text-base leading-7 text-white/75 md:text-lg md:leading-8">
                    Discover comfortable journeys, affordable fares, and
                    effortless bus booking across Switzerland and Europe.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <span className="text-lg tracking-[2px] text-[#F59E0B]">
                      ★★★★★
                    </span>
                    <span className="text-sm font-semibold text-white">
                      4.9/5
                    </span>
                    <span className="text-sm text-white/60">
                      from 32k reviews
                    </span>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/80">
                    <span>✓ Secure booking</span>
                    <span>✓ 24/7 support</span>
                    <span>✓ Eco-friendly</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Overlapping booking panel */}
            <div className="relative z-20 mx-auto -mt-12 max-w-[1080px] rounded-2xl border border-border bg-surface p-5 shadow-[0_12px_40px_rgba(16,42,67,0.10)] md:-mt-[58px] md:p-8">
              <form action="/find-bus">
                <div className="grid gap-4 md:grid-cols-[1fr_44px_1fr_1fr_1fr] md:items-end">
                  <div>
                    <label
                      htmlFor="from"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      From
                    </label>
                    <select
                      id="from"
                      name="from"
                      required
                      defaultValue=""
                      className="h-12 w-full rounded-xl border border-border bg-surface px-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                    >
                      <option value="" disabled>
                        Select departure
                      </option>
                      <option>Zurich</option>
                      <option>Geneva</option>
                      <option>Bern</option>
                      <option>Basel</option>
                      <option>Lucerne</option>
                      <option>Chur</option>
                    </select>
                  </div>

                  <div className="hidden items-end justify-center pb-1 md:flex">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-lg text-muted">
                      ⇄
                    </span>
                  </div>

                  <div>
                    <label
                      htmlFor="to"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      To
                    </label>
                    <select
                      id="to"
                      name="to"
                      required
                      defaultValue=""
                      className="h-12 w-full rounded-xl border border-border bg-surface px-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                    >
                      <option value="" disabled>
                        Select destination
                      </option>
                      <option>Geneva</option>
                      <option>Zurich</option>
                      <option>Interlaken</option>
                      <option>Bern</option>
                      <option>Lucerne</option>
                      <option>Munich</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="date"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Travel Date
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      required
                      className="h-12 w-full rounded-xl border border-border bg-surface px-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="passengers"
                      className="mb-2 block text-sm font-semibold text-foreground"
                    >
                      Passengers
                    </label>
                    <select
                      id="passengers"
                      name="passengers"
                      defaultValue="1"
                      className="h-12 w-full rounded-xl border border-border bg-surface px-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                    >
                      {[1, 2, 3, 4, 5, 6].map((number) => (
                        <option key={number} value={number}>
                          {number} {number === 1 ? "Passenger" : "Passengers"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-5 flex justify-start">
                  <button
                    type="submit"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-secondary px-8 text-sm font-bold text-white transition hover:bg-[#FA781B] active:bg-[#DB5B10] focus:outline-none focus:ring-4 focus:ring-secondary/25 md:w-auto"
                  >
                    Search Buses
                    <span>→</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Statistics */}
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                ["2.4M+", "Happy passengers"],
                ["180+", "Routes across Europe"],
                ["4.9/5", "Average rating"],
                ["98%", "On-time arrivals"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-border bg-surface px-5 py-6 text-center"
                >
                  <p className="text-3xl font-extrabold tracking-tight text-primary">
                    {value}
                  </p>
                  <p className="mt-2 text-sm text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================
            POPULAR DESTINATIONS
        ================================= */}

        <section className="bg-background px-5 py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-[85rem]">
            <SectionHeading
              eyebrow="Popular destinations"
              title="Where will SwiftRide take you?"
              description="From beautiful alpine escapes to Europe's most exciting capitals, discover somewhere new with SwiftRide."
            />

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {destinations.map((destination, index) => (
                <Link
                  key={destination.name}
                  href="/find-bus"
                  className={`group relative overflow-hidden rounded-2xl ${destination.style} ${
                    index === 0 ? "col-span-2 row-span-2" : ""
                  }`}
                >
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/10 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-4 md:p-6">
                    <p className="text-xs font-medium text-white/75">
                      {destination.country}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-white md:text-2xl">
                      {destination.name}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-white">
                      From {destination.price}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* =================================
            WHY CHOOSE SWIFTRIDE
        ================================= */}

       

        <section className="bg-surface px-5 py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-[85rem]">
            <SectionHeading
              eyebrow="Why choose SwiftRide"
              title="Travel better, every single time"
              description="We bring together comfort, convenience, and reliability to make every journey a better experience."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-background p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-2xl font-bold text-secondary">
                    {feature.icon}
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-primary">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>


          <BusCategories />
               
        {/* =================================
            FEATURED TRIPS
        ================================= */}
        

        <section className="bg-background px-5 py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-[85rem]">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">
                  Discover your next journey
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
                  Trips worth taking
                </h2>
                <p className="mt-3 text-base text-muted">
                  Find your next favourite destination with SwiftRide.
                </p>
              </div>

              <Link
                href="/find-bus"
                className="text-sm font-bold text-secondary transition hover:text-primary"
              >
                View all trips →
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {trips.map((trip) => (
                <article
                  key={trip.id}
                  className="overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={trip.image}
                      alt={trip.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-surface px-3 py-1.5 text-[11px] font-bold text-primary">
                      {trip.type}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-primary">
                          {trip.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted">
                          Service ID: {trip.id}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-extrabold text-primary">
                          {trip.price}
                        </p>
                        <p className="text-[11px] text-muted">per seat</p>
                      </div>
                    </div>

                    <div className="my-5 flex items-center justify-between gap-2 rounded-xl bg-background p-3">
                      <div>
                        <p className="text-lg font-bold text-primary">
                          {trip.departure}
                        </p>
                        <p className="mt-1 text-xs text-muted">{trip.from}</p>
                      </div>

                      <div className="flex flex-1 flex-col items-center px-1">
                        <p className="text-[10px] text-muted">
                          {trip.duration}
                        </p>
                        <div className="relative mt-2 w-full border-t border-dashed border-muted/50">
                          <span className="absolute -right-0.5 -top-[5px] text-muted">
                            ›
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">
                          {trip.arrival}
                        </p>
                        <p className="mt-1 text-xs text-muted">{trip.to}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs text-muted">
                      <span>{trip.date}</span>
                      <span className="font-semibold text-success">
                        ● {trip.seats}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-4 text-xs text-muted">
                      <span>◉ Wi-Fi</span>
                      <span>▣ Power</span>
                      <span>❄ AC</span>
                    </div>

                    <Link
                      href="/find-bus"
                      className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-secondary text-sm font-bold text-white transition hover:bg-[#FA781B] active:bg-[#DB5B10]"
                    >
                      View Seats →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================
            HOW IT WORKS
        ================================= */}

        <section className="bg-surface px-5 py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1216px]">
            <SectionHeading
              eyebrow="Simple booking process"
              title="Booked in minutes, not hours"
              description="Your next journey is just a few simple steps away."
            />

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step.number} className="relative text-center">
                  <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-2xl text-white">
                    {step.icon}
                  </div>

                  <p className="mt-5 text-xs font-bold tracking-widest text-secondary">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-primary">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-[260px] text-sm leading-7 text-muted">
                    {step.description}
                  </p>

                  {index !== steps.length - 1 && (
                    <span className="absolute right-[-20px] top-7 hidden text-xl text-secondary lg:block">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================
            TESTIMONIALS
        ================================= */}

        <section className="bg-background px-5 py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-[1216px]">
            <SectionHeading
              eyebrow="Customer stories"
              title="Loved by travellers across Europe"
              description="Real experiences from people who choose SwiftRide for their journeys."
            />

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {testimonials.map((person) => (
                <article
                  key={person.name}
                  className="flex flex-col rounded-2xl border border-border bg-surface p-6"
                >
                  <span className="text-4xl font-extrabold leading-none text-secondary">
                    “
                  </span>

                  <p className="mt-3 flex-1 text-sm leading-7 text-foreground">
                    {person.quote}
                  </p>

                  <div className="mt-5 text-lg tracking-widest text-[#F59E0B]">
                    {"★".repeat(person.rating)}
                    <span className="text-border">
                      {"★".repeat(5 - person.rating)}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-border pt-5">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-primary">
                        {person.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted">
                        {person.location} · {person.type}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================
            NEWSLETTER
        ================================= */}

        <section className="bg-background px-5 pb-20 md:px-8 md:pb-24">
          <div className="mx-auto max-w-[85rem] rounded-[28px] bg-primary px-6 py-14 text-center md:px-16 md:py-16">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">
              SwiftRide newsletter
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-white md:text-4xl">
              Get deals worth travelling for
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70 md:text-base">
              Be the first to discover exclusive fares, special offers,
              and exciting new routes across Europe.
            </p>

            <form
              action="#"
              className="mx-auto mt-8 flex max-w-[520px] flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                aria-label="Email address"
                className="h-12 min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-4 text-sm text-foreground outline-none placeholder:text-muted focus:ring-4 focus:ring-secondary/30"
              />

              <button
                type="submit"
                className="h-12 rounded-xl bg-secondary px-7 text-sm font-bold text-white transition hover:bg-[#FA781B] active:bg-[#DB5B10]"
              >
                Subscribe
              </button>
            </form>

            <p className="mt-4 text-xs text-white/50">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
