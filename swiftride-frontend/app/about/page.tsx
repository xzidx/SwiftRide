import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import type { ReactNode } from "react";

type Stat = { value: string; label: string };
type Value = { title: string; text: string; icon: ReactNode };

const stats: Stat[] = [
  { value: "2.4M+", label: "Happy passengers" },
  { value: "180+", label: "Routes across Europe" },
  { value: "4.9/5", label: "Average rating" },
  { value: "98%", label: "On-time arrivals" },
];

const values: Value[] = [
  {
    title: "Safety first",
    text: "Every coach is modern, inspected, and driven by certified professionals. Your safety is non-negotiable.",
    icon: (
      <>
        <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "People over profit",
    text: "From our drivers to our support team, real people care about getting your journey right.",
    icon: (
      <path d="M12 21 4.2 13.2a5.4 5.4 0 0 1 7.6-7.6l.2.2.2-.2a5.4 5.4 0 0 1 7.6 7.6Z" />
    ),
  },
  {
    title: "Planet-minded",
    text: "Shared mobility means fewer cars and lower emissions. We are building a greener way to travel.",
    icon: (
      <>
        <path d="M11 20A7 7 0 0 1 10 6c5-1 8-1 11-3 1 9-2 17-10 17Z" />
        <path d="M3 21c2-5 5-8 10-9" />
      </>
    ),
  },
  {
    title: "Connected Europe",
    text: "One seamless network across Switzerland and beyond, with more routes added every month.",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2c3 3 4 6.5 4 10s-1 7-4 10c-3-3-4-6.5-4-10s1-7 4-10Z" />
      </>
    ),
  },
];


const inter = Inter({ subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"] });

const display = jakarta.className;
const btnBase =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl border !px-5 text-sm font-semibold transition-colors sm:h-[50px] sm:w-auto";
const btnPrimary = `${btnBase} border-[#ff8a34] bg-[#ff8a34] text-white hover:bg-[#f27a20]`;
const btnSecondary = `${btnBase} border-[#e4e9f0] bg-white text-[#102a43] hover:bg-[#f6f8fb]`;
const card =
  "rounded-[20px] border border-[#e4e9f0] bg-white shadow-[0_8px_24px_rgba(16,42,67,0.06)]";
const badge =
  "inline-block rounded-full bg-[#fff1e6] !px-3 !py-1 text-xs font-semibold uppercase leading-4 text-[#c2410c]";

function BusIllustration() {
  return (
    <svg viewBox="0 0 610 448" preserveAspectRatio="xMidYMid slice" className="block size-full" aria-hidden="true">
      <defs>
        <linearGradient id="ab-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8f0f8" />
          <stop offset="1" stopColor="#f6f8fb" />
        </linearGradient>
      </defs>
      <rect width="610" height="448" fill="url(#ab-sky)" />
      <circle cx="538" cy="108" r="63" fill="#fff1e6" />
      <path d="M0 303 80 273v57h450v-30l80-18v166H0Z" fill="#e4e9f0" />
      <rect x="81" y="223" width="449" height="136" rx="24" fill="#eef2f7" stroke="#102a43" strokeWidth="4" />
      <rect x="103" y="206" width="405" height="80" rx="16" fill="#102a43" />
      {[117, 191, 264, 338].map((x) => (
        <rect key={x} x={x} y="219" width="63" height="46" rx="8" fill="#243b55" />
      ))}
      <rect x="411" y="219" width="82" height="46" rx="8" fill="#243b55" />
      <rect x="81" y="296" width="449" height="23" fill="#ff8a34" />
      {[180, 433].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="364" r="30" fill="#172b4d" />
          <circle cx={cx} cy="364" r="13" fill="#627d98" />
        </g>
      ))}
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main
        className={`overflow-x-clip bg-white !px-4 !pb-14 !pt-8 leading-[1.21] text-[#102a43] ${inter.className} sm:!px-6 sm:!pb-16 sm:!pt-12 lg:!px-8 lg:!pb-[72px] lg:!pt-14`}
      >
        <div className="!mx-auto grid w-full max-w-[1216px] grid-cols-1 gap-12 sm:gap-16 lg:gap-[72px] 2xl:max-w-[1360px]">
          {/* Hero */}
          <section className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.093fr)] lg:items-start lg:gap-12">
            <div className="min-w-0 lg:!pt-[18px]">
              <p className={badge}>About SwiftRide</p>
              <h1
                className={`!mt-3 text-[2rem] font-extrabold leading-[1.13] tracking-tight sm:!mt-[15px] sm:text-5xl xl:text-[3.25rem] ${display}`}
              >
                Premium travel, built on trust.
              </h1>
              <p className="!mt-4 text-base leading-[25px] text-[#627d98] sm:!mt-[19px] sm:text-[17px] sm:leading-7">
                SwiftRide Mobility AG is Switzerland&apos;s modern coach travel company. We
                combine the comfort of a premium airline with the freedom of the open road —
                connecting cities and communities with journeys worth taking.
              </p>
              <p className="!mt-3.5 text-base leading-[25px] text-[#627d98] sm:text-[17px] sm:leading-7">
                Since 2016 we&apos;ve carried over 2.4 million passengers across 180+ routes,
                and we&apos;re just getting started.
              </p>
              <div className="!mt-6 flex flex-col gap-3 sm:!mt-5 sm:flex-row sm:flex-wrap sm:gap-2.5">
                <a className={btnPrimary} href="/routes">
                  Explore routes <span aria-hidden="true">→</span>
                </a>
                <a className={btnSecondary} href="/contact">
                  Get in touch
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full min-w-0 overflow-hidden rounded-2xl shadow-[0_8px_24px_rgba(16,42,67,0.08)] sm:aspect-[16/9] sm:rounded-[28px] lg:aspect-auto lg:h-[420px] xl:h-[448px]">
              <BusIllustration />
              <div className="absolute bottom-3 left-3 grid gap-1 rounded-2xl bg-white !px-3 !py-2.5 shadow-[0_8px_24px_rgba(16,42,67,0.1)] sm:bottom-5 sm:left-5 sm:!px-4 sm:!py-3.5">
                <strong className={`text-sm tracking-tight ${display}`}>Best Coach Operator</strong>
                <span className="text-[11px] text-[#627d98]">Swiss Travel Awards 2025</span>
              </div>
            </div>
          </section>

          {/* Stats */}
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-[17px]">
            {stats.map((s) => (
              <li className={`${card} min-w-0 !px-3 !py-5 text-center sm:!px-4 sm:!py-[22px]`} key={s.label}>
                <strong
                  className={`block text-2xl leading-8 tracking-tight sm:text-[30px] sm:leading-9 ${display}`}
                >
                  {s.value}
                </strong>
                <span className="!mt-0.5 block text-[13px] text-[#627d98] sm:text-sm">{s.label}</span>
              </li>
            ))}
          </ul>

          {/* Values */}
          <section>
            <header className="!mb-8 text-center sm:!mb-12 lg:!mb-[72px]">
              <p className={badge}>Our values</p>
              <h2
                className={`!mt-3.5 text-[1.75rem] font-extrabold leading-[1.21] tracking-tight sm:text-4xl ${display}`}
              >
                What drives us every day
              </h2>
              <p className="!mx-auto !mt-2.5 max-w-xl text-[#627d98]">
                The principles behind every journey we operate.
              </p>
            </header>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[17px]">
              {values.map((v) => (
                <li className={`${card} min-w-0 !p-5 sm:min-h-[224px] sm:!p-[22px]`} key={v.title}>
                  <span className="grid size-12 place-items-center rounded-[14px] bg-[#fff1e6] text-[#c2410c]">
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
                      {v.icon}
                    </svg>
                  </span>
                  <h3 className={`!mt-4 text-lg font-bold leading-[1.21] tracking-tight ${display}`}>{v.title}</h3>
                  <p className="!mt-2.5 text-sm leading-[22px] text-[#627d98] sm:!mt-3.5">{v.text}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* CTA */}
          <section className="flex flex-col items-center rounded-2xl bg-[#102a43] !px-5 !py-10 text-center text-white sm:rounded-[28px] sm:!px-6 sm:!py-[50px]">
            <h2 className={`text-2xl font-extrabold tracking-tight sm:text-[32px] sm:leading-tight ${display}`}>
              Ready to ride with us?
            </h2>
            <p className="!mt-3 max-w-xl text-[#cbd5e1]">
              Join millions of happy travellers. Your next journey starts with SwiftRide.
            </p>
            <a className={`${btnPrimary} !mt-5 sm:!mt-4`} href="/search">
              Find a bus <span aria-hidden="true">→</span>
            </a>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}