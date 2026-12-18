"use client";

import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useState, type FormEvent, type ReactNode } from "react";

type Info = { label: string; value: string; icon: ReactNode };

const info: Info[] = [
  {
    label: "Head office",
    value: "Bahnhofstrasse 21, 8001 Zurich, Switzerland",
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    label: "Phone",
    value: "+41 44 555 01 20",
    icon: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    ),
  },
  {
    label: "Email",
    value: "hello@swiftride.ch",
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
  },
  {
    label: "Support hours",
    value: "24/7, every day of the year",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </>
    ),
  },
];


const inter = Inter({ subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"] });

const display = jakarta.className;
const card =
  "rounded-[20px] border border-[#e4e9f0] bg-white shadow-[0_8px_24px_rgba(16,42,67,0.06)]";
const badge =
  "inline-block rounded-full bg-[#fff1e6] !px-3 !py-1 text-xs font-semibold uppercase leading-4 text-[#c2410c]";
const label = "!mb-2 block text-sm font-semibold text-[#102a43]";
const field =
  "w-full rounded-2xl border border-[#e4e9f0] bg-white !px-4 text-base text-[#102a43] placeholder:text-[#8aa0b5] transition focus:border-[#ff8a34] focus:outline-none focus:ring-4 focus:ring-[#ff8a34]/15 sm:text-[15px]";

function Req() {
  return <span className="text-[#c2410c]"> *</span>;
}

function BusIllustration() {
  return (
    <svg viewBox="0 0 632 266" preserveAspectRatio="xMidYMax slice" className="block size-full" aria-hidden="true">
      <rect width="632" height="266" fill="#eef3fa" />
      <circle cx="522" cy="36" r="56" fill="#fff1e6" />
      <path d="M0 266v-30l110-44v74Zm632 0V172l-60 18v76Z" fill="#e4e9f0" />
      <rect x="118" y="132" width="398" height="124" rx="22" fill="#eef2f7" stroke="#102a43" strokeWidth="4" />
      <rect x="138" y="117" width="358" height="72" rx="14" fill="#102a43" />
      {[150, 208, 265, 322, 379].map((x, i) => (
        <rect key={x} x={x} y="128" width={i === 4 ? 70 : 50} height="42" rx="7" fill="#243b55" />
      ))}
      <rect x="118" y="198" width="398" height="20" fill="#ff8a34" />
      {[222, 420].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="262" r="28" fill="#172b4d" />
          <circle cx={cx} cy="262" r="11" fill="#627d98" />
        </g>
      ))}
    </svg>
  );
}

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <>
      <Navbar />
      <main className={`overflow-x-clip bg-white !px-4 !pb-14 !pt-10 leading-[1.21] text-[#102a43] ${inter.className} sm:!px-6 sm:!pb-20 sm:!pt-14 lg:!px-8 lg:!pb-[96px] lg:!pt-16`}>
        <div className="!mx-auto w-full max-w-[1216px] 2xl:max-w-[1360px]">
          {/* Heading */}
          <header className="!mb-10 text-center sm:!mb-12 lg:!mb-14">
            <p className={badge}>Contact</p>
            <h1
              className={`!mt-3.5 text-[2rem] font-extrabold leading-[1.13] tracking-tight sm:text-5xl ${display}`}
            >
              We&apos;re here to help
            </h1>
            <p className="!mx-auto !mt-3 max-w-xl text-base text-[#627d98] sm:!mt-4 sm:text-lg">
              Questions, feedback, or a tricky booking — our team is one message away.
            </p>
          </header>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,2.14fr)_minmax(0,1fr)] lg:gap-[25px]">
            {/* Form */}
            <form
              onSubmit={onSubmit}
              className={`${card} min-w-0 rounded-[28px] !p-5 sm:!p-8 lg:min-h-[573px] lg:!p-8`}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label htmlFor="name" className={label}>
                    Your name
                    <Req />
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    className={`${field} h-12 sm:h-[50px]`}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={label}>
                    Email address
                    <Req />
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={`${field} h-12 sm:h-[50px]`}
                  />
                </div>
              </div>

              <div className="!mt-5 sm:!mt-6">
                <label htmlFor="subject" className={label}>
                  Subject
                  <Req />
                </label>
                <input
                  id="subject"
                  name="subject"
                  required
                  placeholder="How can we help?"
                  className={`${field} h-12 sm:h-[50px]`}
                />
              </div>

              <div className="!mt-5 sm:!mt-6">
                <label htmlFor="message" className={label}>
                  Message
                  <Req />
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us more..."
                  className={`${field} min-h-[140px] resize-y !py-3.5 sm:min-h-[160px]`}
                />
              </div>

              <div className="!mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-[#ff8a34] !px-6 text-sm font-semibold text-white transition-colors hover:bg-[#f27a20] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ff8a34]/30 sm:h-[50px] sm:w-auto sm:text-base"
                >
                  Send message
                </button>
                {sent && (
                  <p role="status" className="text-sm font-medium text-[#627d98]">
                    Thanks! We&apos;ll get back to you shortly.
                  </p>
                )}
              </div>
            </form>

            {/* Side column */}
            <aside className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-[17px]">
              {info.map((i) => (
                <div key={i.label} className={`${card} flex min-w-0 items-center gap-4 !px-4 !py-4 sm:!px-[22px] lg:!px-4`}>
                  <span className="grid size-[50px] shrink-0 place-items-center rounded-[14px] bg-[#fff1e6] text-[#c2410c] sm:size-14 lg:size-[50px]">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {i.icon}
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#627d98]">{i.label}</p>
                    <p className={`!mt-0.5 break-words text-base font-semibold leading-snug sm:text-[17px] ${display}`}>
                      {i.value}
                    </p>
                  </div>
                </div>
              ))}

              <div className="relative h-[200px] overflow-hidden rounded-[20px] sm:col-span-2 sm:h-[240px] lg:col-span-1 lg:h-[266px]">
                <BusIllustration />
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}