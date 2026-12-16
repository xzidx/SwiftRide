import type { ReactNode, SVGProps } from "react";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

type FooterLink = { label: string; href: string };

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
/*  Icons (inline SVG, no extra dependencies)                                 */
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
/*  Small building blocks                                                     */
/* -------------------------------------------------------------------------- */

const socials: { label: string; href: string; icon: ReactNode }[] = [
  { label: "Facebook", href: "https://facebook.com", icon: <FacebookIcon className="h-5 w-5" /> },
  { label: "Instagram", href: "https://instagram.com", icon: <InstagramIcon className="h-5 w-5" /> },
  { label: "X", href: "https://x.com", icon: <XIcon className="h-[18px] w-[18px]" /> },
  { label: "LinkedIn", href: "https://linkedin.com", icon: <LinkedInIcon className="h-5 w-5" /> },
];

const linkClass =
  "text-slate-300 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:underline underline-offset-4";

const headingClass = "mb-5 text-lg font-semibold uppercase tracking-wide text-white";

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

export default function Footer() {
  return (
    <footer className="bg-[#0f2a44] font-sans text-slate-300">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 sm:px-8 lg:px-12">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.9fr_1fr_1fr_1fr_1.1fr] lg:gap-8">
          {/* Brand */}
          <div className="max-w-md">
            <a href="/" className="inline-flex items-center gap-4" aria-label="SwiftRide Mobility AG home">
              <BusIcon className="h-6 w-6 text-orange-500" />
              <span className="flex flex-col leading-none">
                <span className="text-[28px] font-bold tracking-tight text-white">SwiftRide</span>
                <span className="mt-1.5 text-[13px] font-semibold uppercase tracking-[0.3em] text-slate-300">
                  Mobility AG
                </span>
              </span>
            </a>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Premium coach travel across Switzerland and Europe. Comfortable journeys,
              affordable fares, and effortless booking.
            </p>

            <ul className="mt-8 flex gap-3">
              {socials.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[60px] w-[60px] items-center justify-center rounded-xl bg-[#1d3a58] text-white transition-colors hover:bg-[#274a6e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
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
              <ul className="space-y-4 text-lg">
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
            <ul className="space-y-5 text-lg">
              <li className="flex items-start gap-3">
                <PinIcon className="mt-0.5 h-6 w-6 shrink-0 text-orange-500" />
                <address className="not-italic leading-8">
                  Bahnhofstrasse 21,
                  <br />
                  8001 Zurich,
                  <br />
                  Switzerland
                </address>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="h-6 w-6 shrink-0 text-orange-500" />
                <a href="tel:+41445550120" className={linkClass}>
                  +41 44 555 01 20
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="h-6 w-6 shrink-0 text-orange-500" />
                <a href="mailto:hello@swiftride.ch" className={linkClass}>
                  hello@swiftride.ch
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr className="mt-14 border-t border-white/10" />

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 pt-12 text-base sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-300">
            &copy; {new Date().getFullYear()} SwiftRide Mobility AG. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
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