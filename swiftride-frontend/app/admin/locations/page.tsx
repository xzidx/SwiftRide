
"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  MapPin,
  MoreHorizontal,
  Pencil,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";

const locations = [
  {
    id: 1,
    name: "Zurich",
    country: "Switzerland",
    code: "ZRH",
    address: "Zurich, Switzerland",
    date: "12 Dec 2026",
    status: "Active",
  },
  {
    id: 2,
    name: "Geneva",
    country: "Switzerland",
    code: "GVA",
    address: "Geneva, Switzerland",
    date: "14 Dec 2026",
    status: "Active",
  },
  {
    id: 3,
    name: "Interlaken",
    country: "Switzerland",
    code: "INT",
    address: "Interlaken, Switzerland",
    date: "15 Dec 2026",
    status: "Active",
  },
  {
    id: 4,
    name: "Lucerne",
    country: "Switzerland",
    code: "LUC",
    address: "Lucerne, Switzerland",
    date: "16 Dec 2026",
    status: "Active",
  },
  {
    id: 5,
    name: "Bern",
    country: "Switzerland",
    code: "BRN",
    address: "Bern, Switzerland",
    date: "17 Dec 2026",
    status: "Active",
  },
  {
    id: 6,
    name: "Basel",
    country: "Switzerland",
    code: "BSL",
    address: "Basel, Switzerland",
    date: "18 Dec 2026",
    status: "Inactive",
  },
  {
    id: 7,
    name: "Munich",
    country: "Germany",
    code: "MUC",
    address: "Munich, Germany",
    date: "19 Dec 2026",
    status: "Active",
  },
  {
    id: 8,
    name: "Milan",
    country: "Italy",
    code: "MIL",
    address: "Milan, Italy",
    date: "20 Dec 2026",
    status: "Active",
  },
  {
    id: 9,
    name: "Paris",
    country: "France",
    code: "PAR",
    address: "Paris, France",
    date: "21 Dec 2026",
    status: "Active",
  },
  {
    id: 10,
    name: "St. Moritz",
    country: "Switzerland",
    code: "SMZ",
    address: "St. Moritz, Switzerland",
    date: "22 Dec 2026",
    status: "Active",
  },
];

export default function LocationsPage() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All Countries");
  const [status, setStatus] = useState("All Status");
  const [activeMenu, setActiveMenu] = useState<number | null>(null);

  const filteredLocations = locations.filter((location) => {
    const matchesSearch =
      location.name.toLowerCase().includes(search.toLowerCase()) ||
      location.code.toLowerCase().includes(search.toLowerCase());

    const matchesCountry =
      country === "All Countries" || location.country === country;

    const matchesStatus =
      status === "All Status" || location.status === status;

    return matchesSearch && matchesCountry && matchesStatus;
  });

  return (
    <div className="space-y-7 text-[#172B4D]">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-[#627D98]">
            <span>Management</span>
            <span>/</span>
            <span className="text-[#102A43]">Locations</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#102A43]">
            Locations
          </h1>

          <p className="mt-2 text-sm text-[#627D98]">
            Manage destinations and travel locations across your network.
          </p>
        </div>

        <button className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FF8A35] px-5 text-sm font-semibold text-white transition hover:bg-[#FA781B]">
          <Plus size={18} />
          Add Location
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#627D98]">Total Locations</p>
            <div className="rounded-xl bg-[#FFF1E6] p-2.5 text-[#FF8A35]">
              <MapPin size={20} />
            </div>
          </div>
          <h2 className="mt-3 text-3xl font-bold text-[#102A43]">
            10
          </h2>
          <p className="mt-1 text-xs text-[#627D98]">
            Across Europe
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#627D98]">Active Locations</p>
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
              <MapPin size={20} />
            </div>
          </div>
          <h2 className="mt-3 text-3xl font-bold text-[#102A43]">
            9
          </h2>
          <p className="mt-1 text-xs text-[#627D98]">
            Currently available
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#627D98]">Countries</p>
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <MapPin size={20} />
            </div>
          </div>
          <h2 className="mt-3 text-3xl font-bold text-[#102A43]">
            4
          </h2>
          <p className="mt-1 text-xs text-[#627D98]">
            Network coverage
          </p>
        </div>

      </div>

      {/* Locations Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">

        {/* Table Header */}
        <div className="border-b border-[#E5EAF0] p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

            <div>
              <h2 className="text-lg font-bold text-[#102A43]">
                All Locations
              </h2>
              <p className="mt-1 text-sm text-[#627D98]">
                View and manage your registered locations.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#627D98]"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search locations..."
                  className="h-10 w-full rounded-xl border border-[#E5EAF0] pl-10 pr-3 text-sm outline-none transition focus:border-[#FF8A35] sm:w-52"
                />
              </div>

              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="h-10 rounded-xl border border-[#E5EAF0] bg-white px-3 text-sm outline-none focus:border-[#FF8A35]"
              >
                <option>All Countries</option>
                <option>Switzerland</option>
                <option>Germany</option>
                <option>Italy</option>
                <option>France</option>
              </select>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="h-10 rounded-xl border border-[#E5EAF0] bg-white px-3 text-sm outline-none focus:border-[#FF8A35]"
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>

            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">

            <thead className="bg-[#F8FAFC]">
              <tr className="text-xs font-semibold uppercase tracking-wider text-[#627D98]">
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Country</th>
                <th className="px-6 py-4">Location Code</th>
                <th className="px-6 py-4">Address</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Created Date</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E5EAF0]">
              {filteredLocations.map((location) => (
                <tr
                  key={location.id}
                  className="transition hover:bg-[#F8FAFC]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#FF8A35]">
                        <MapPin size={19} />
                      </div>
                      <span className="font-semibold text-[#102A43]">
                        {location.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-[#627D98]">
                    {location.country}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-[#F4F7FA] px-2.5 py-1.5 text-xs font-semibold text-[#102A43]">
                      {location.code}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-[#627D98]">
                    {location.address}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        location.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {location.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-[#627D98]">
                    {location.date}
                  </td>

                  <td className="relative px-6 py-4 text-center">
                    <button
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === location.id ? null : location.id
                        )
                      }
                      className="rounded-lg p-2 text-[#627D98] hover:bg-[#F4F7FA] hover:text-[#102A43]"
                    >
                      <MoreHorizontal size={20} />
                    </button>

                    {activeMenu === location.id && (
                      <div className="absolute right-10 top-12 z-20 w-36 rounded-xl border border-[#E5EAF0] bg-white p-1.5 text-left shadow-lg">
                        <button
                          onClick={() => setActiveMenu(null)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#F4F7FA]"
                        >
                          <Eye size={15} /> View
                        </button>
                        <button
                          onClick={() => setActiveMenu(null)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#F4F7FA]"
                        >
                          <Pencil size={15} /> Edit
                        </button>
                        <button
                          onClick={() => setActiveMenu(null)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} /> Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

          {filteredLocations.length === 0 && (
            <div className="py-12 text-center text-sm text-[#627D98]">
              No locations found.
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E5EAF0] px-6 py-4 sm:flex-row">
          <p className="text-sm text-[#627D98]">
            Showing {filteredLocations.length} of 10 locations
          </p>

          <div className="flex items-center gap-2">
            <button className="rounded-lg border border-[#E5EAF0] p-2 text-[#627D98] hover:bg-[#F4F7FA]">
              <ChevronLeft size={17} />
            </button>

            <button className="h-9 w-9 rounded-lg bg-[#102A43] text-sm font-semibold text-white">
              1
            </button>

            <button className="rounded-lg border border-[#E5EAF0] p-2 text-[#627D98] hover:bg-[#F4F7FA]">
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
