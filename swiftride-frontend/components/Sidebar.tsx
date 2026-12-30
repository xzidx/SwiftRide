
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  MapPin,
  Route,
  BusFront,
  CalendarDays,
  Ticket,
  Users,
  Headset,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Locations", href: "/admin/locations", icon: MapPin },
  { name: "Routes", href: "/admin/routes", icon: Route },
  { name: "Buses", href: "/admin/buses", icon: BusFront },
  { name: "Trips & schedules", href: "/admin/trips", icon: CalendarDays },
  { name: "Bookings", href: "/admin/bookings", icon: Ticket },
  { name: "Customers", href: "/admin/customers", icon: Users },
];

export default function Sidebar({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = () => {
    // Replace with your actual authentication logout logic.
    router.push("/admin/login");
  };

  const settingsActive =
    pathname === "/admin/settings" ||
    pathname.startsWith("/admin/settings/");

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      {/* SIDEBAR */}
      <aside className="fixed inset-y-0 left-0 z-40 flex h-screen w-[270px] flex-col bg-[#11253C] px-5 py-7 text-white">

        {/* BRAND */}
        <Link href="/admin" className="mb-11 px-3">
          <h1 className="text-[26px] font-extrabold tracking-tight">
            SwiftRide
          </h1>

          <p className="mt-1 text-[10px] font-bold tracking-[2.5px] text-[#9FB1C4]">
            OPERATIONS CONSOLE
          </p>
        </Link>

        {/* NAVIGATION */}
        <div className="mb-4 px-3">
          <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[#71869D]">
            Main menu
          </p>
        </div>

        <nav className="space-y-1.5">
          {navigation.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname === item.href ||
                  pathname.startsWith(item.href + "/");

            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex min-h-[48px] items-center gap-3.5 rounded-xl px-4 text-[13px] transition-all duration-200 ${
                  active
                    ? "bg-[#1D3A57] font-semibold text-white"
                    : "font-medium text-[#9FB1C4] hover:bg-[#1D3A57] hover:text-white"
                }`}
              >
                <Icon
                  size={19}
                  strokeWidth={1.8}
                  className={`shrink-0 transition-colors ${
                    active
                      ? "text-[#F29B6C]"
                      : "text-[#8FA4BA] group-hover:text-[#F29B6C]"
                  }`}
                />

                <span>{item.name}</span>

                {active && (
                  <ChevronRight
                    size={15}
                    strokeWidth={2}
                    className="ml-auto text-[#F29B6C]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* SUPPORT CARD */}
        <div className="mt-auto rounded-2xl border border-[#35516B] bg-[#1D3A57] p-5">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#294967] text-[#F29B6C]">
            <Headset size={21} strokeWidth={1.8} />
          </div>

          <h3 className="text-sm font-bold text-white">
            Need a hand?
          </h3>

          <p className="mt-1 text-xs leading-5 text-[#9FB1C4]">
            Our team is here for you.
          </p>

          <a
            href="mailto:support@swiftride.ch"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F29B6C] transition hover:text-white"
          >
            Contact support
            <span>→</span>
          </a>
        </div>

        {/* FOOTER */}
        <div className="mt-6 border-t border-[#294158] pt-5">
          <div className="flex items-center justify-between px-2">

            {/* SETTINGS */}
            <Link
              href="/admin/settings"
              className={`flex items-center gap-2 text-xs font-medium transition ${
                settingsActive
                  ? "text-[#F29B6C]"
                  : "text-[#9FB1C4] hover:text-white"
              }`}
            >
              <Settings size={16} strokeWidth={1.8} />
              Settings
              {settingsActive && (
                <span className="ml-1 h-1.5 w-1.5 rounded-full bg-[#F29B6C]" />
              )}
            </Link>

            {/* SIGN OUT */}
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 text-xs font-medium text-[#9FB1C4] transition hover:text-white"
            >
              <LogOut size={16} strokeWidth={1.8} />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen min-w-0 bg-[#F4F7FA] md:ml-[270px]">
        {children}
      </main>
    </div>
  );
}
