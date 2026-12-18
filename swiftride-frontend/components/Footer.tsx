
import { Inter } from "next/font/google";
import type { ReactNode, SVGProps } from "react";

const inter = Inter({ subsets: ["latin"] });

/* -------------------------------------------------------------------------- */
/* Data                                                                       */
/* -------------------------------------------------------------------------- */

type FooterLink = {
  label: string;
  href: string;
};

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Booking Terms", href: "/booking-terms" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Track Booking", href: "/track-booking" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Find a Bus", href: "/find-a-bus" },
      { label: "Popular Routes", href: "/routes" },
      { label: "My Bookings", href: "/my-bookings" },
      { label: "Sign Up", href: "/sign-up" },
    ],
  },
];

const legalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
];

/* -------------------------------------------------------------------------- */
/* Icons                                                                      */
/* -------------------------------------------------------------------------- */

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const BusIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...p}>
    <rect x="5" y="3" width="14" height="14" rx="2.5" />
    <path d="M5 11h14" />
    <path d="M8 21v-4M16 21v-4" />
    <path d="M9 7h6" />
  </svg>
);

const PinIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...p}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

const PhoneIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...p}>
    <path d="M5 4h3.5l1.8 4.6-2.3 1.5a11 11 0 0 0 5.9 5.9l1.5-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.8 20 4 13.2 3.5 5.6A1.5 1.5 0 0 1 5 4Z" />
  </svg>
);

const MailIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </svg>
);

const FacebookIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...p}>
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3Z" />
  </svg>
);

const InstagramIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.8} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.6" />
  </svg>
);

const XIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...p}>
    <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
  </svg>
);

const LinkedInIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...p}>
    <path d="M4.5 9h3v10.5h-3V9Zm1.5-4.8a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM10 9h2.9v1.4h.1c.4-.8 1.4-1.7 3-1.7 3.1 0 3.7 2 3.7 4.7v6.1h-3v-5.4c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8v5.5H10V9Z" />
  </svg>
);

/* -------------------------------------------------------------------------- */
/* Social Links                                                               */
/* -------------------------------------------------------------------------- */

const socials: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Facebook", href: "https://facebook.com", icon: <FacebookIcon className="h-4 w-4" /> },
  { label: "Instagram", href: "https://instagram.com", icon: <InstagramIcon className="h-4 w-4" /> },
  { label: "X", href: "https://x.com", icon: <XIcon className="h-[15px] w-[15px]" /> },
  { label: "LinkedIn", href: "https://linkedin.com", icon: <LinkedInIcon className="h-4 w-4" /> },
];

const linkClass =
  "text-slate-300 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:underline underline-offset-4";

const headingClass =
  "!mb-3.5 text-[15px] font-semibold uppercase text-white";

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */

export default function Footer() {
  return (
    <footer className={`bg-[#0f2a44] text-slate-300 ${inter.className}`}>
      <div className="!mx-auto w-full max-w-[1280px] !px-4 !pb-8 !pt-12 sm:!px-6 sm:!pb-10 sm:!pt-14 lg:!px-8 2xl:max-w-[1424px]">

        {/* Top grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] lg:gap-9">

          {/* Brand */}
          <div className="max-w-[360px] sm:col-span-2 lg:col-span-1">
            <a
              href="/"
              className="inline-flex items-center gap-3.5"
              aria-label="SwiftRide Mobility AG home"
            >
              <BusIcon className="h-[17px] w-[17px] text-orange-500" />
              <span className="flex flex-col leading-none">
                <span className="text-[19px] font-bold tracking-tight text-white">
                  SwiftRide
                </span>
                <span className="!mt-1 text-[10px] font-medium uppercase tracking-[0.25em] text-slate-300">
                  Mobility AG
                </span>
              </span>
            </a>

            <p className="!mt-4 text-[15px] leading-6 text-slate-300">
              Premium coach travel across Switzerland and Europe. Comfortable journeys,
              affordable fares, and effortless booking.
            </p>

            <ul className="!mt-5 flex gap-2">
              {socials.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1d3a58] text-white transition-colors hover:bg-[#274a6e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className={headingClass}>{col.title}</h3>
              <ul className="flex flex-col gap-3 text-[15px] leading-6">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={linkClass}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div>
            <h3 className={headingClass}>Get in touch</h3>
            <ul className="flex flex-col gap-3.5 text-[15px]">
              <li className="flex items-start gap-3">
                <PinIcon className="!mt-0.5 h-[18px] w-[18px] shrink-0 text-orange-500" />
                <address className="not-italic leading-[22px]">
                  Bahnhofstrasse 21,
                  <br />
                  8001 Zurich,
                  <br />
                  Switzerland
                </address>
              </li>

              <li className="flex items-center gap-3">
                <PhoneIcon className="h-[18px] w-[18px] shrink-0 text-orange-500" />
                <a href="tel:+41445550120" className={linkClass}>
                  +41 44 555 01 20
                </a>
              </li>

              <li className="flex items-center gap-3">
                <MailIcon className="h-[18px] w-[18px] shrink-0 text-orange-500" />
                <a href="mailto:hello@swiftride.ch" className={linkClass}>
                  hello@swiftride.ch
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr className="!mt-10 border-t border-white/10" />

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 !pt-6 text-sm sm:!pt-9 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-300">
            &copy; {new Date().getFullYear()} SwiftRide Mobility AG. All rights reserved.
          </p>

          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className={linkClass}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </footer>
  );
}
