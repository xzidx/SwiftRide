
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CalendarCheck,
  Banknote,
  BusFront,
  CreditCard,
  CircleAlert,
  Wrench,
  ArrowUpRight,
  Clock3,
  TrendingUp,
  MapPin,
  Route,
  CalendarDays,
  ChevronRight,
  Activity,
  RefreshCw,
  CheckCircle2,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    label: "Total bookings",
    value: "1,248",
    detail: "Compared with last month",
    change: "+12.8%",
    positive: true,
    icon: CalendarCheck,
    color: "#FFF1E6",
    text: "#BF410D",
  },
  {
    label: "Total revenue",
    value: "CHF 48,672",
    detail: "Paid payments · December",
    change: "+8.4%",
    positive: true,
    icon: Banknote,
    color: "#E8F5EF",
    text: "#0E9F6E",
  },
  {
    label: "Active buses",
    value: "18 / 21",
    detail: "2 maintenance · 1 inactive",
    change: "85.7%",
    positive: true,
    icon: BusFront,
    color: "#EAF1FA",
    text: "#2454D7",
  },
  {
    label: "Pending payments",
    value: "62",
    detail: "Awaiting payment confirmation",
    change: "CHF 2,418",
    positive: false,
    icon: CreditCard,
    color: "#FFF5DD",
    text: "#B7791F",
  },
];

const bookings = [
  {
    ref: "SR-2026-0841",
    name: "Alex Morgan",
    route: "Zurich → Geneva",
    date: "08 Dec · 06:30",
    booking: "Confirmed",
    payment: "Paid",
    amount: "CHF 47",
  },
  {
    ref: "SR-2026-0840",
    name: "Emma Wilson",
    route: "Zurich → Interlaken",
    date: "08 Dec · 08:15",
    booking: "Pending",
    payment: "Pending",
    amount: "CHF 29",
  },
  {
    ref: "SR-2026-0839",
    name: "Lucas Martin",
    route: "Bern → Zurich",
    date: "08 Dec · 09:00",
    booking: "Confirmed",
    payment: "Paid",
    amount: "CHF 35",
  },
  {
    ref: "SR-2026-0838",
    name: "Sophie Brown",
    route: "Basel → Lucerne",
    date: "08 Dec · 10:30",
    booking: "Cancelled",
    payment: "Refunded",
    amount: "CHF 42",
  },
];

const departures = [
  {
    time: "06:30",
    route: "Zurich → Geneva",
    bus: "SR-1842",
    seats: "12 / 48 seats left",
    status: "On time",
  },
  {
    time: "07:15",
    route: "Bern → Zurich",
    bus: "SR-2007",
    seats: "18 / 52 seats left",
    status: "On time",
  },
  {
    time: "08:15",
    route: "Zurich → Geneva",
    bus: "SR-3211",
    seats: "Boarding passengers",
    status: "Boarding",
  },
];

const revenueData = {
  Week: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [4200, 5800, 3900, 7200, 6100, 8500, 6800],
    total: "CHF 42,500",
    change: "+12.5%",
  },
  Month: {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    values: [9200, 11500, 12800, 15172],
    total: "CHF 48,672",
    change: "+8.4%",
  },
  Year: {
    labels: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ],
    values: [
      18000, 21000, 19500, 26000, 28000, 31000,
      29000, 34000, 36000, 39000, 42000, 48672,
    ],
    total: "CHF 372,172",
    change: "+18.2%",
  },
};

const quickActions = [
  {
    label: "Add location",
    description: "Manage destinations",
    href: "/admin/locations",
    icon: MapPin,
  },
  {
    label: "Manage buses",
    description: "View your fleet",
    href: "/admin/buses",
    icon: BusFront,
  },
  {
    label: "Manage routes",
    description: "Network connections",
    href: "/admin/routes",
    icon: Route,
  },
  {
    label: "Schedules",
    description: "Manage departures",
    href: "/admin/schedules",
    icon: CalendarDays,
  },
];

function Status({ value }: { value: string }) {
  const styles: Record<string, string> = {
    Confirmed: "bg-[#E8F5EF] text-[#0E9F6E]",
    Paid: "bg-[#E8F5EF] text-[#0E9F6E]",
    Pending: "bg-[#FFF5DD] text-[#B7791F]",
    Cancelled: "bg-[#FDECEC] text-[#DC2626]",
    Refunded: "bg-[#EAF1FA] text-[#2454D7]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        styles[value] || "bg-gray-100 text-gray-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {value}
    </span>
  );
}

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h2 className="text-lg font-bold tracking-tight text-[#102A43]">
        {title}
      </h2>
      <p className="mt-1 text-sm text-[#627D98]">{description}</p>
    </div>
  );
}

function RevenueChart() {
  const [period, setPeriod] = useState<"Week" | "Month" | "Year">("Month");

  const data = revenueData[period];
  const max = Math.max(...data.values) * 1.2;
  const width = 700;
  const height = 220;
  const padding = { top: 15, right: 15, bottom: 30, left: 15 };

  const points = data.values.map((value, index) => {
    const x =
      padding.left +
      (index / Math.max(data.values.length - 1, 1)) *
        (width - padding.left - padding.right);

    const y =
      padding.top +
      (1 - value / max) *
        (height - padding.top - padding.bottom);

    return { x, y };
  });

  const line = points.map((p) => `${p.x},${p.y}`).join(" ");

  const area =
    `${points[0].x},${height - padding.bottom} ` +
    line +
    ` ${points[points.length - 1].x},${height - padding.bottom}`;

  return (
    <section className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm transition hover:shadow-md md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#BF410D]">
              <TrendingUp size={20} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#102A43]">
                Revenue overview
              </h2>
              <p className="text-xs text-[#627D98]">
                Financial performance
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm text-[#627D98]">
            Monitor your booking revenue over time.
          </p>
        </div>

        <div className="flex rounded-xl bg-[#F4F7FA] p-1">
          {(["Week", "Month", "Year"] as const).map((item) => (
            <button
              key={item}
              onClick={() => setPeriod(item)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                period === item
                  ? "bg-white text-[#BF410D] shadow-sm"
                  : "text-[#627D98] hover:text-[#102A43]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#627D98]">
            Total revenue · {period}
          </p>

          <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-[#102A43]">
            {data.total}
          </h3>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F5EF] px-3 py-1.5 text-xs font-bold text-[#0E9F6E]">
          <TrendingUp size={14} />
          {data.change}
        </span>
      </div>

      <div className="mt-6 w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-[210px] w-full overflow-visible"
          preserveAspectRatio="none"
          role="img"
          aria-label={`${period} revenue chart`}
        >
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF8A35" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FF8A35" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[0, 1, 2, 3].map((item) => {
            const y =
              padding.top +
              (item / 3) * (height - padding.top - padding.bottom);

            return (
              <line
                key={item}
                x1={padding.left}
                x2={width - padding.right}
                y1={y}
                y2={y}
                stroke="#E5EAF0"
                strokeDasharray="4 5"
              />
            );
          })}

          <polygon points={area} fill="url(#revenueGradient)" />

          <polyline
            points={line}
            fill="none"
            stroke="#FF8A35"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#FFFFFF"
              stroke="#FF8A35"
              strokeWidth="2.5"
            />
          ))}
        </svg>

        <div className="mt-2 flex justify-between gap-1">
          {data.labels.map((label) => (
            <span
              key={label}
              className="text-center text-[10px] font-medium text-[#627D98] sm:text-xs"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#E5EAF0] pt-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF8A35]" />
          <span className="text-xs text-[#627D98]">
            Booking revenue
          </span>
        </div>

        <span className="text-xs font-semibold text-[#627D98]">
          {period} performance
        </span>
      </div>
    </section>
  );
}

export default function AdminDashboard() {
  const [currentDate, setCurrentDate] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const updateDate = () => {
      setCurrentDate(
        new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );
    };

    updateDate();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    window.location.reload();
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-7 pb-6">

      {/* PAGE HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#BF410D]">
            OPERATIONS
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#102A43]">
            Overview
          </h1>

          <p className="mt-2 text-sm text-[#627D98]">
            Your network at a glance. Every journey, under control.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5EAF0] bg-white text-[#627D98] transition hover:border-[#FF8A35] hover:bg-[#FFFAF6] hover:text-[#BF410D] disabled:opacity-60"
            title="Refresh dashboard"
            aria-label="Refresh dashboard"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
          </button>

          <div className="rounded-xl border border-[#E5EAF0] bg-white px-4 py-2.5 shadow-sm">
            <p className="text-[11px] font-medium text-[#627D98]">
              Current date
            </p>

            <p className="mt-1 text-sm font-bold text-[#102A43]">
              {currentDate || "Loading..."}
            </p>
          </div>
        </div>
      </div>

      {/* KPI CARDS */}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="group rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#F4C6A5] hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#627D98]">
                  {stat.label}
                </p>

                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: stat.color,
                    color: stat.text,
                  }}
                >
                  <Icon size={21} strokeWidth={1.8} />
                </div>
              </div>

              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#102A43]">
                {stat.value}
              </h2>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[#627D98]">
                  {stat.detail}
                </p>

                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold ${
                    stat.positive ? "text-[#0E9F6E]" : "text-[#B7791F]"
                  }`}
                >
                  {stat.positive ? (
                    <TrendingUp size={13} />
                  ) : (
                    <CircleAlert size={13} />
                  )}

                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* REVENUE AND QUICK ACTIONS */}

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.65fr_1fr]">

        <RevenueChart />

        {/* QUICK ACTIONS */}

        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[#102A43]">
              Quick actions
            </h2>

            <p className="mt-1 text-sm text-[#627D98]">
              Access your management tools
            </p>
          </div>

          <div className="space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.label}
                  href={action.href}
                  className="group flex items-center gap-3 rounded-xl border border-[#E5EAF0] p-3 transition-all duration-200 hover:border-[#FF8A35] hover:bg-[#FFFAF6]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#BF410D] transition group-hover:bg-[#FF8A35] group-hover:text-white">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#102A43]">
                      {action.label}
                    </p>

                    <p className="mt-1 text-xs text-[#627D98]">
                      {action.description}
                    </p>
                  </div>

                  <ChevronRight
                    size={18}
                    className="text-[#627D98] transition group-hover:translate-x-1 group-hover:text-[#BF410D]"
                  />
                </Link>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl bg-[#F8FAFC] p-4">
            <p className="text-xs font-semibold text-[#102A43]">
              Fleet management
            </p>
            <p className="mt-1 text-xs leading-5 text-[#627D98]">
              Keep your buses, routes and schedules organized in one place.
            </p>
          </div>
        </div>
      </section>

      {/* RECENT BOOKINGS */}

      <section className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] px-5 py-5 md:px-6">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-[#102A43]">
                Recent bookings
              </h2>

              <span className="rounded-full bg-[#F4F7FA] px-2.5 py-1 text-xs font-semibold text-[#627D98]">
                {bookings.length} records
              </span>
            </div>

            <p className="mt-1 text-sm text-[#627D98]">
              Latest reservations across your network
            </p>
          </div>

          <Link
            href="/admin/bookings"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#BF410D] transition hover:gap-2"
          >
            View all bookings
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-[#F8FAFC] text-xs uppercase tracking-wide text-[#627D98]">
              <tr>
                <th className="px-6 py-4 font-semibold">
                  Booking reference
                </th>

                <th className="px-6 py-4 font-semibold">
                  Passenger / Journey
                </th>

                <th className="px-6 py-4 font-semibold">
                  Booking status
                </th>

                <th className="px-6 py-4 font-semibold">
                  Payment
                </th>

                <th className="px-6 py-4 text-right font-semibold">
                  Amount
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E5EAF0]">
              {bookings.map((booking) => (
                <tr
                  key={booking.ref}
                  className="transition-colors hover:bg-[#FAFCFE]"
                >
                  <td className="whitespace-nowrap px-6 py-5">
                    <p className="text-sm font-bold text-[#102A43]">
                      {booking.ref}
                    </p>

                    <p className="mt-1 text-xs text-[#627D98]">
                      {booking.date}
                    </p>
                  </td>

                  <td className="px-6 py-5">
                    <p className="text-sm font-semibold text-[#172B4D]">
                      {booking.name}
                    </p>

                    <p className="mt-1 text-xs text-[#627D98]">
                      {booking.route}
                    </p>
                  </td>

                  <td className="px-6 py-5">
                    <Status value={booking.booking} />
                  </td>

                  <td className="px-6 py-5">
                    <Status value={booking.payment} />
                  </td>

                  <td className="whitespace-nowrap px-6 py-5 text-right text-sm font-bold text-[#102A43]">
                    {booking.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#E5EAF0] px-6 py-4">
          <Link
            href="/admin/bookings"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#BF410D] hover:underline"
          >
            Explore all booking records
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>

      {/* DEPARTURES AND ATTENTION */}

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* NEXT DEPARTURES */}

        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <SectionHeading
              title="Next departures"
              description="Today's upcoming journeys"
            />

            <span className="rounded-lg bg-[#FFF1E6] px-3 py-2 text-xs font-bold text-[#BF410D]">
              {departures.length} trips
            </span>
          </div>

          <div className="space-y-4">
            {departures.map((departure) => (
              <div
                key={departure.time}
                className="flex items-start gap-3 border-b border-[#E5EAF0] pb-4 last:border-0 last:pb-0"
              >
                <div className="flex shrink-0 items-center gap-2 rounded-lg bg-[#F4F7FA] px-3 py-2 text-sm font-bold text-[#102A43]">
                  <Clock3 size={15} className="text-[#627D98]" />
                  {departure.time}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#172B4D]">
                    {departure.route}
                  </p>

                  <p className="mt-1 text-xs text-[#627D98]">
                    Bus {departure.bus}
                  </p>

                  <p className="mt-1 text-xs text-[#627D98]">
                    {departure.seats}
                  </p>
                </div>

                <span
                  className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
                    departure.status === "Boarding"
                      ? "bg-[#FFF5DD] text-[#B7791F]"
                      : "bg-[#E8F5EF] text-[#0E9F6E]"
                  }`}
                >
                  {departure.status}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/admin/schedules"
            className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-[#BF410D] hover:underline"
          >
            View all schedules
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* NEEDS ATTENTION */}

        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-[#102A43]">
                Needs your attention
              </h2>

              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFF5DD] px-1.5 text-[10px] font-bold text-[#B7791F]">
                2
              </span>
            </div>

            <p className="mt-1 text-sm text-[#627D98]">
              Items requiring operational review
            </p>
          </div>

          {/* PENDING PAYMENTS */}

          <div className="rounded-xl border border-[#F5DDA8] bg-[#FFFAEB] p-4 transition hover:shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF1CC] text-[#B7791F]">
                <CircleAlert size={21} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-bold text-[#172B4D]">
                  62 payments are awaiting confirmation
                </p>

                <p className="mt-1 text-xs leading-5 text-[#627D98]">
                  CHF 2,418 in outstanding payments. Review pending
                  transactions to keep your records up to date.
                </p>

                <Link
                  href="/admin/payments"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#BF410D] hover:underline"
                >
                  Review payments
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>

          {/* FLEET MAINTENANCE */}

          <div className="mt-4 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-4 transition hover:shadow-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF1FA] text-[#2454D7]">
                <Wrench size={20} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-bold text-[#172B4D]">
                  2 buses require maintenance
                </p>

                <p className="mt-1 text-xs leading-5 text-[#627D98]">
                  Review vehicle maintenance status and fleet availability.
                </p>

                <Link
                  href="/admin/buses"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#BF410D] hover:underline"
                >
                  View fleet
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM STATUS */}

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5EAF0] bg-white px-5 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5EF] text-[#0E9F6E]">
            <Activity size={20} />
          </div>

          <div>
            <p className="text-sm font-bold text-[#102A43]">
              Operations overview
            </p>

            <p className="mt-1 text-xs text-[#627D98]">
              Monitor your network and manage daily activities.
            </p>
          </div>
        </div>

        <Link
          href="/admin/bookings"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#BF410D] transition hover:gap-3"
        >
          Manage operations
          <ArrowUpRight size={16} />
        </Link>
      </section>
    </div>
  );
}
