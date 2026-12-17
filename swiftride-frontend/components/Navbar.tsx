"use client";

import { useState } from "react";

interface NavItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Find a Bus", href: "#find" },
  { label: "My Bookings", href: "#bookings" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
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
  const [active, setActive] = useState<string>("Home");
  const [open, setOpen] = useState(false);

  const select = (label: string): void => {
    setActive(label);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white font-sans">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 sm:px-8 lg:px-12">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => select("Home")}
          className={`flex items-center gap-3 rounded-md ${focusRing}`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0f2a44] text-orange-500">
            <BusIcon />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-tight text-[#0f2a44]">
              SwiftRide
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
              Mobility AG
            </span>
          </span>
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="header-menu"
          onClick={() => setOpen(!open)}
          className={`flex h-10 w-10 items-center justify-center rounded-md text-xl text-[#0f2a44] hover:bg-slate-100 md:hidden ${focusRing}`}
        >
          {open ? "✕" : "☰"}
        </button>

        {/* Menu */}
        <div
          id="header-menu"
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-full flex-col gap-4 border-b border-slate-200 bg-white px-6 py-4 shadow-md md:static md:flex md:flex-1 md:flex-row md:items-center md:justify-between md:gap-0 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <nav
            aria-label="Main"
            className="flex flex-col gap-1 md:ml-10 md:flex-row md:items-center md:gap-2"
          >
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = active === label;
              return (
                <a
                  key={label}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => select(label)}
                  className={`rounded-md px-3 py-2 text-[15px] font-medium transition-colors ${focusRing} ${
                    isActive
                      ? "bg-orange-50 text-orange-600"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#0f2a44]"
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          <div className="flex flex-col gap-2 border-t border-slate-200 pt-4 md:flex-row md:items-center md:gap-3 md:border-0 md:pt-0">
            <a
              href="#login"
              className={`rounded-md px-3 py-2 text-[15px] font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0f2a44] ${focusRing}`}
            >
              Log in
            </a>
            <a
              href="#signup"
              className={`rounded-lg bg-orange-500 px-5 py-2 text-center text-[15px] font-semibold text-white transition-colors hover:bg-orange-600 ${focusRing}`}
            >
              Sign up
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}