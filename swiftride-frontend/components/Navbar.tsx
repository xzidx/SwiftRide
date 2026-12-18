"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"] });

interface NavItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Find a Bus", href: "/search" },
  { label: "My Bookings", href: "/my-bookings" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function BusIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="3" width="16" height="15" rx="3" />
      <path d="M4 11h16M7 18v2.5M17 18v2.5" />
      <path d="M8 14.5h.01M16 14.5h.01" />
    </svg>
  );
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`sticky top-0 z-50 border-b border-slate-200 bg-white ${inter.className}`}>
      <div className="!mx-auto flex w-full max-w-[1280px] items-center justify-between !px-4 !py-3 sm:!px-6 lg:!px-8 2xl:max-w-[1424px]">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className={`flex shrink-0 items-center gap-3 rounded-md ${focusRing}`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f2a44] text-orange-500 sm:h-11 sm:w-11">
            <BusIcon />
          </span>
          <span className="flex flex-col leading-none">
            <span className={`text-xl font-bold tracking-tight text-[#0f2a44] ${jakarta.className}`}>
              SwiftRide
            </span>
            <span className="!mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
              Mobility AG
            </span>
          </span>
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="header-menu"
          onClick={() => setOpen(!open)}
          className={`flex h-10 w-10 items-center justify-center rounded-md text-xl text-[#0f2a44] hover:bg-slate-100 lg:hidden ${focusRing}`}
        >
          {open ? "✕" : "☰"}
        </button>

        {/* Menu */}
        <div
          id="header-menu"
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-full max-h-[calc(100dvh-64px)] flex-col gap-4 overflow-y-auto border-b border-slate-200 bg-white !px-4 !py-4 shadow-md sm:!px-6 lg:static lg:flex lg:max-h-none lg:flex-1 lg:flex-row lg:items-center lg:gap-0 lg:overflow-visible lg:border-0 lg:bg-transparent lg:!p-0 lg:shadow-none`}
        >
          <nav
            aria-label="Main"
            className="flex flex-col gap-1 lg:flex-1 lg:flex-row lg:items-center lg:justify-center lg:gap-2"
          >
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActive(href);
              return (
                <Link
                  key={label}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg !px-3 !py-2.5 text-[15px] font-medium transition-colors lg:!py-2 ${focusRing} ${
                    active
                      ? "bg-orange-50 text-orange-600"
                      : "text-[#0f2a44] hover:bg-slate-100"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col gap-2 border-t border-slate-200 !pt-4 lg:flex-row lg:items-center lg:gap-3 lg:border-0 lg:!pt-0">
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className={`rounded-lg !px-3 !py-2.5 text-[15px] font-medium text-[#0f2a44] transition-colors hover:bg-slate-100 lg:!py-2 ${focusRing}`}
            >
              Log in
            </Link>
            <Link
              href="/sign-up"
              onClick={() => setOpen(false)}
              className={`rounded-xl bg-orange-500 !px-5 !py-2.5 text-center text-[15px] font-semibold text-white transition-colors hover:bg-orange-600 ${focusRing}`}
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}