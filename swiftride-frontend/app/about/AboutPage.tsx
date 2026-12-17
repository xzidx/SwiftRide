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
        <path d="M2 12h20M12 2c3 3 4 6.5 4 10s-1 7-4 10c-3-3-4-6.500-4-10s1-7 4-10Z" />
      </>
    ),
  },
];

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
      <main className="bg-white px-6 leading-[1.21] text-[#102a43] font-['Inter',system-ui,sans-serif] pt-14 pb-[72px]">
        <div className="mx-auto grid max-w-[1216px] grid-cols-1 gap-[72px]">
          <section className="grid grid-cols-1 items-start gap-12 min-[961px]:grid-cols-[minmax(0,1fr)_minmax(0,1.093fr)]">
            <div className="pt-[18px]">
              <p className="inline-block rounded-full bg-[#fff1e6] px-3 py-1 text-xs font-semibold uppercase leading-4 text-[#c2410c]">About SwiftRide</p>
              <h1 className="mt-[15px] text-4xl font-extrabold leading-[1.13] min-[561px]:text-5xl tracking-tight font-['Plus_Jakarta_Sans',Inter,system-ui,sans-serif]">Premium travel, built on trust.</h1>
              <p className="mt-[19px] text-base leading-[25px] text-[#627d98]">
                SwiftRide Mobility AG is Switzerland&apos;s modern coach travel company. We
                combine the comfort of a premium airline with the freedom of the open road —
                connecting cities and communities with journeys worth taking.
              </p>
              <p className="mt-3.5 text-base leading-[25px] text-[#627d98]">
                Since 2016 we&apos;ve carried over 2.4 million passengers across 180+ routes,
                and we&apos;re just getting started.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a className="inline-flex h-[50px] items-center gap-2 rounded-2xl border px-5 text-sm/[1.21] font-semibold border-[#ff8a34] bg-[#ff8a34] text-white hover:bg-[#f27a20]" href="/routes">Explore routes <span aria-hidden="true">→</span></a>
                <a className="inline-flex h-[50px] items-center gap-2 rounded-2xl border px-5 text-sm/[1.21] font-semibold border-[#e4e9f0] bg-white text-[#102a43] hover:bg-[#f6f8fb]" href="/contact">Get in touch</a>
              </div>
            </div>
            <div className="relative h-[280px] overflow-hidden rounded-[28px] shadow-[0_8px_24px_rgba(16,42,67,0.08)] min-[561px]:h-[360px] min-[961px]:h-[448px]">
              <BusIllustration />
              <div className="absolute bottom-5 left-5 grid gap-1 rounded-2xl bg-white px-4 py-3.5 shadow-[0_8px_24px_rgba(16,42,67,0.1)]">
                <strong className="text-sm/[1.21] tracking-tight font-['Plus_Jakarta_Sans',Inter,system-ui,sans-serif]">Best Coach Operator</strong>
                <span className="text-[11px] text-[#627d98]">Swiss Travel Awards 2025</span>
              </div>
            </div>
          </section>

          <ul className="grid grid-cols-1 gap-[17px] min-[561px]:grid-cols-2 min-[961px]:grid-cols-4">
            {stats.map((s) => (
              <li className="rounded-[20px] border border-[#e4e9f0] bg-white shadow-[0_8px_24px_rgba(16,42,67,0.06)] px-4 py-[22px] text-center" key={s.label}>
                <strong className="block text-[30px] leading-9 tracking-tight font-['Plus_Jakarta_Sans',Inter,system-ui,sans-serif]">{s.value}</strong>
                <span className="mt-0.5 block text-sm/[1.21] text-[#627d98]">{s.label}</span>
              </li>
            ))}
          </ul>

          <section>
            <header className="mb-[72px] text-center">
              <p className="inline-block rounded-full bg-[#fff1e6] px-3 py-1 text-xs font-semibold uppercase leading-4 text-[#c2410c]">Our values</p>
              <h2 className="mt-3.5 text-4xl/[1.21] font-extrabold tracking-tight font-['Plus_Jakarta_Sans',Inter,system-ui,sans-serif]">What drives us every day</h2>
              <p className="mt-2.5 text-[#627d98]">The principles behind every journey we operate.</p>
            </header>
            <ul className="grid grid-cols-1 gap-[17px] min-[561px]:grid-cols-2 min-[961px]:grid-cols-4">
              {values.map((v) => (
                <li className="rounded-[20px] border border-[#e4e9f0] bg-white shadow-[0_8px_24px_rgba(16,42,67,0.06)] min-h-[224px] py-[22px] pr-3.5 pl-[22px]" key={v.title}>
                  <span className="grid size-12 place-items-center rounded-[14px] bg-[#fff1e6] text-[#c2410c]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {v.icon}
                    </svg>
                  </span>
                  <h3 className="mt-4 text-lg/[1.21] font-bold tracking-tight font-['Plus_Jakarta_Sans',Inter,system-ui,sans-serif]">{v.title}</h3>
                  <p className="mt-3.5 text-sm leading-[22px] text-[#627d98]">{v.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col items-center rounded-[28px] bg-[#102a43] px-6 py-[50px] text-center text-white">
            <h2 className="text-[32px] font-extrabold tracking-tight font-['Plus_Jakarta_Sans',Inter,system-ui,sans-serif]">Ready to ride with us?</h2>
            <p className="mt-3 text-[#cbd5e1]">Join millions of happy travellers. Your next journey starts with SwiftRide.</p>
            <a className="inline-flex h-[50px] items-center gap-2 rounded-2xl border px-5 text-sm/[1.21] font-semibold border-[#ff8a34] bg-[#ff8a34] text-white hover:bg-[#f27a20] mt-4" href="/search">Find a bus <span aria-hidden="true">→</span></a>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
