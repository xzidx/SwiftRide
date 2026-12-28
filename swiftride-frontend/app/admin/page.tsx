
"use client";

import Link from "next/link";
import {
  CalendarCheck,
  Banknote,
  BusFront,
  CreditCard,
  CircleAlert,
  Wrench,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

const stats = [
  {
    label: "Total bookings",
    value: "1,248",
    detail: "+12.8% vs previous month",
    icon: CalendarCheck,
    color: "#FFF1E6",
    text: "#BF410D",
  },
  {
    label: "Revenue",
    value: "CHF 48,672",
    detail: "Paid payments · December",
    icon: Banknote,
    color: "#E8F5EF",
    text: "#0E9F6E",
  },
  {
    label: "Active buses",
    value: "18 / 21",
    detail: "2 maintenance · 1 inactive",
    icon: BusFront,
    color: "#EAF1FA",
    text: "#2454D7",
  },
  {
    label: "Payments",
    value: "1,186",
    detail: "62 pending · CHF 2,418",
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
    status: "On time",
  },
  {
    time: "07:15",
    route: "Bern → Zurich",
    bus: "SR-2007",
    status: "On time",
  },
  {
    time: "08:15",
    route: "Zurich → Geneva",
    bus: "SR-3211",
    status: "Boarding",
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
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        styles[value] || "bg-gray-100 text-gray-600"
      }`}
    >
      {value}
    </span>
  );
}

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-[1500px] space-y-7">

      {/* PAGE HEADING */}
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

        <div className="rounded-xl border border-[#E5EAF0] bg-white px-4 py-3">
          <p className="text-xs text-[#627D98]">Current date</p>
          <p className="mt-1 text-sm font-bold text-[#102A43]">
            8 December 2026
          </p>
        </div>
      </div>

      {/* KPI CARDS */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E5EAF0] bg-white p-5 transition-shadow duration-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#627D98]">
                  {stat.label}
                </p>

                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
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

              <p className="mt-2 text-xs text-[#627D98]">
                {stat.detail}
              </p>
            </div>
          );
        })}
      </section>

      {/* RECENT BOOKINGS */}
      <section className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] px-5 py-5 md:px-6">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">
              Recent bookings
            </h2>

            <p className="mt-1 text-sm text-[#627D98]">
              Latest reservations across your network
            </p>
          </div>

          <Link
            href="/admin/bookings"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#BF410D] hover:underline"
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
                  <td className="whitespace-nowrap px-6 py-5 text-sm font-bold text-[#102A43]">
                    {booking.ref}

                    <p className="mt-1 text-xs font-normal text-[#627D98]">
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
      </section>

      {/* BOTTOM PANELS */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* NEXT DEPARTURES */}
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#102A43]">
                Next departures
              </h2>

              <p className="mt-1 text-sm text-[#627D98]">
                Today&apos;s upcoming journeys
              </p>
            </div>

            <span className="rounded-lg bg-[#FFF1E6] px-3 py-2 text-xs font-bold text-[#BF410D]">
              3 trips
            </span>
          </div>

          <div className="space-y-4">
            {departures.map((departure) => (
              <div
                key={departure.time}
                className="flex items-center gap-4 border-b border-[#E5EAF0] pb-4 last:border-0 last:pb-0"
              >
                <div className="flex items-center gap-2 rounded-lg bg-[#F4F7FA] px-3 py-2 text-sm font-bold text-[#102A43]">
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
                </div>

                <span
                  className={`text-xs font-semibold ${
                    departure.status === "Boarding"
                      ? "text-[#B7791F]"
                      : "text-[#0E9F6E]"
                  }`}
                >
                  {departure.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* NEEDS ATTENTION */}
        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 md:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[#102A43]">
              Needs your attention
            </h2>

            <p className="mt-1 text-sm text-[#627D98]">
              Items requiring operational review
            </p>
          </div>

          {/* PENDING PAYMENTS */}
          <div className="rounded-xl border border-[#F5DDA8] bg-[#FFFAEB] p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF1CC] text-[#B7791F]">
                <CircleAlert size={21} strokeWidth={1.8} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-bold text-[#172B4D]">
                  62 payments are awaiting confirmation
                </p>

                <p className="mt-1 text-xs leading-5 text-[#627D98]">
                  Review pending transactions to keep your booking records up
                  to date.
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
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#F4F7FA] p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF1FA] text-[#2454D7]">
              <Wrench size={20} strokeWidth={1.8} />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold text-[#172B4D]">
                Fleet maintenance
              </p>

              <p className="mt-1 text-xs text-[#627D98]">
                2 buses require maintenance
              </p>
            </div>

            <Link
              href="/admin/buses"
              className="text-sm font-bold text-[#BF410D] hover:underline"
            >
              View fleet →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
