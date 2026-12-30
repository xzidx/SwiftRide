
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  MapPin,
  MoreHorizontal,
  Pencil,
  Trash2,
  Eye,
  X,
  MapPinned,
} from "lucide-react";

type Location = {
  id: number;
  name: string;
  city: string;
  country: string;
  code: string;
  address: string;
  status: "Active" | "Inactive";
  createdAt: string;
};

const initialLocations: Location[] = [
  { id: 1, name: "Zurich Central Station", city: "Zurich", country: "Switzerland", code: "ZRH", address: "Bahnhofplatz 1, Zurich", status: "Active", createdAt: "08 Dec 2026" },
  { id: 2, name: "Geneva Bus Station", city: "Geneva", country: "Switzerland", code: "GVA", address: "Place Dorcière, Geneva", status: "Active", createdAt: "08 Dec 2026" },
  { id: 3, name: "Lucerne Station", city: "Lucerne", country: "Switzerland", code: "LUC", address: "Zentralstrasse 1, Lucerne", status: "Active", createdAt: "07 Dec 2026" },
  { id: 4, name: "Bern Bus Terminal", city: "Bern", country: "Switzerland", code: "BRN", address: "Neubrückstrasse 8, Bern", status: "Active", createdAt: "06 Dec 2026" },
  { id: 5, name: "Basel Central Station", city: "Basel", country: "Switzerland", code: "BSL", address: "Centralbahnstrasse 10, Basel", status: "Active", createdAt: "05 Dec 2026" },
  { id: 6, name: "Munich Central Station", city: "Munich", country: "Germany", code: "MUC", address: "Arnulfstrasse 21, Munich", status: "Active", createdAt: "04 Dec 2026" },
  { id: 7, name: "Milan Bus Station", city: "Milan", country: "Italy", code: "MIL", address: "Via Sammartini, Milan", status: "Inactive", createdAt: "03 Dec 2026" },
  { id: 8, name: "Paris Bercy Station", city: "Paris", country: "France", code: "PAR", address: "48 Boulevard de Bercy, Paris", status: "Active", createdAt: "02 Dec 2026" },
  { id: 9, name: "Interlaken Ost", city: "Interlaken", country: "Switzerland", code: "INT", address: "Untere Bönigstrasse 5, Interlaken", status: "Active", createdAt: "01 Dec 2026" },
  { id: 10, name: "St. Moritz Station", city: "St. Moritz", country: "Switzerland", code: "SMZ", address: "Bahnhofplatz, St. Moritz", status: "Active", createdAt: "30 Nov 2026" },
];

export default function LocationsPage() {
  const [locations, setLocations] = useState(initialLocations);
  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Location | null>(null);
  const [viewing, setViewing] = useState<Location | null>(null);

  const [form, setForm] = useState({
    name: "",
    city: "",
    country: "Switzerland",
    code: "",
    address: "",
    status: "Active" as "Active" | "Inactive",
  });

  const countries = [
    "All",
    ...Array.from(new Set(locations.map((item) => item.country))),
  ];

  const filteredLocations = useMemo(() => {
    return locations.filter((item) => {
      const text = `${item.name} ${item.city} ${item.country} ${item.code}`.toLowerCase();

      return (
        text.includes(search.toLowerCase()) &&
        (countryFilter === "All" || item.country === countryFilter) &&
        (statusFilter === "All" || item.status === statusFilter)
      );
    });
  }, [locations, search, countryFilter, statusFilter]);

  const activeCount = locations.filter(
    (item) => item.status === "Active"
  ).length;

  function openAddModal() {
    setEditing(null);
    setForm({
      name: "",
      city: "",
      country: "Switzerland",
      code: "",
      address: "",
      status: "Active",
    });
    setModalOpen(true);
  }

  function openEditModal(item: Location) {
    setEditing(item);
    setForm({
      name: item.name,
      city: item.city,
      country: item.country,
      code: item.code,
      address: item.address,
      status: item.status,
    });
    setOpenMenuId(null);
    setModalOpen(true);
  }

  function saveLocation() {
    if (!form.name.trim() || !form.city.trim() || !form.code.trim() || !form.address.trim()) {
      alert("Please complete all required fields.");
      return;
    }

    if (editing) {
      setLocations((items) =>
        items.map((item) =>
          item.id === editing.id ? { ...item, ...form } : item
        )
      );
    } else {
      setLocations((items) => [
        {
          id: Date.now(),
          ...form,
          createdAt: new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        },
        ...items,
      ]);
    }

    setModalOpen(false);
  }

  function deleteLocation(item: Location) {
    if (window.confirm(`Delete ${item.name}?`)) {
      setLocations((items) => items.filter((x) => x.id !== item.id));
    }
    setOpenMenuId(null);
  }

  return (
    <div className="mx-auto max-w-[1500px] space-y-7">
      {/* PAGE HEADING */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#BF410D]">
            OPERATIONS / MANAGEMENT
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#102A43]">
            Locations
          </h1>
          <p className="mt-2 text-sm text-[#627D98]">
            Manage bus stations and travel destinations.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 rounded-xl bg-[#FF8A35] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#FA781B]"
        >
          <Plus size={18} />
          Add Location
        </button>
      </div>

      {/* STATISTICS */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="Total locations" value={locations.length} icon={<MapPin size={21} />} />
        <StatCard title="Active locations" value={activeCount} icon={<MapPinned size={21} />} />
        <StatCard title="Countries" value={new Set(locations.map((x) => x.country)).size} icon={<MapPin size={21} />} />
      </section>

      {/* LOCATIONS TABLE */}
      <section className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#E5EAF0] px-5 py-5 md:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">
              All locations
            </h2>
            <p className="mt-1 text-sm text-[#627D98]">
              Manage your registered travel destinations.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#829AB1]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search locations..."
                className="w-full rounded-lg border border-[#E5EAF0] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#FF8A35] sm:w-56"
              />
            </div>

            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="rounded-lg border border-[#E5EAF0] px-3 py-2.5 text-sm text-[#334E68] outline-none focus:border-[#FF8A35]"
            >
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country === "All" ? "All Countries" : country}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-[#E5EAF0] px-3 py-2.5 text-sm text-[#334E68] outline-none focus:border-[#FF8A35]"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-[#F8FAFC] text-xs uppercase tracking-wide text-[#627D98]">
              <tr>
                <th className="px-6 py-4 font-semibold">Location</th>
                <th className="px-6 py-4 font-semibold">Country</th>
                <th className="px-6 py-4 font-semibold">Code</th>
                <th className="px-6 py-4 font-semibold">Address</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Created date</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E5EAF0]">
              {filteredLocations.map((item) => (
                <tr key={item.id} className="transition-colors hover:bg-[#FAFCFE]">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#BF410D]">
                        <MapPin size={19} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#172B4D]">{item.name}</p>
                        <p className="mt-1 text-xs text-[#627D98]">{item.city}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5 text-sm text-[#486581]">{item.country}</td>

                  <td className="px-6 py-5">
                    <span className="rounded-md bg-[#F4F7FA] px-2.5 py-1 text-xs font-bold text-[#334E68]">
                      {item.code}
                    </span>
                  </td>

                  <td className="max-w-[220px] truncate px-6 py-5 text-sm text-[#627D98]">
                    {item.address}
                  </td>

                  <td className="px-6 py-5">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      item.status === "Active"
                        ? "bg-[#E8F5EF] text-[#0E9F6E]"
                        : "bg-[#F1F5F9] text-[#64748B]"
                    }`}>
                      {item.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-5 text-sm text-[#627D98]">
                    {item.createdAt}
                  </td>

                  {/* THREE-DOT ACTION MENU */}
                  <td className="px-6 py-5">
                    <div className="relative flex justify-end">
                      <button
                        onClick={() => setOpenMenuId(
                          openMenuId === item.id ? null : item.id
                        )}
                        aria-label="Open location actions"
                        className="rounded-lg p-2 text-[#627D98] transition hover:bg-[#F1F5F9] hover:text-[#102A43]"
                      >
                        <MoreHorizontal size={21} />
                      </button>

                      {openMenuId === item.id && (
                        <div className="absolute right-0 top-10 z-30 w-40 rounded-xl border border-[#E5EAF0] bg-white p-1.5 shadow-lg">
                          <button
                            onClick={() => {
                              setViewing(item);
                              setOpenMenuId(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#334E68] hover:bg-[#F4F7FA]"
                          >
                            <Eye size={16} />
                            View
                          </button>

                          <button
                            onClick={() => openEditModal(item)}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#334E68] hover:bg-[#F4F7FA]"
                          >
                            <Pencil size={16} />
                            Edit
                          </button>

                          <button
                            onClick={() => deleteLocation(item)}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={16} />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredLocations.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-sm text-[#829AB1]">
                    No locations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5EAF0] px-6 py-4 text-sm text-[#627D98]">
          <p>Showing {filteredLocations.length} of {locations.length} locations</p>
          <p className="text-xs">SwiftRide Location Management</p>
        </div>
      </section>

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/50 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#102A43]">
                  {editing ? "Edit Location" : "Add New Location"}
                </h2>
                <p className="mt-1 text-sm text-[#627D98]">
                  Enter the location information.
                </p>
              </div>
              <button onClick={() => setModalOpen(false)} className="rounded-lg p-2 text-[#627D98] hover:bg-[#F1F5F9]">
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Location Name">
                <input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Zurich Central Station" />
              </FormField>

              <FormField label="City">
                <input className="form-input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Zurich" />
              </FormField>

              <FormField label="Country">
                <select className="form-input" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
                  <option>Switzerland</option>
                  <option>Germany</option>
                  <option>France</option>
                  <option>Italy</option>
                  <option>Austria</option>
                </select>
              </FormField>

              <FormField label="Location Code">
                <input className="form-input" maxLength={5} value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} placeholder="ZRH" />
              </FormField>

              <div className="sm:col-span-2">
                <FormField label="Full Address">
                  <input className="form-input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Street, city, country" />
                </FormField>
              </div>

              <FormField label="Status">
                <select className="form-input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "Active" | "Inactive" })}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </FormField>
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button onClick={() => setModalOpen(false)} className="rounded-lg border border-[#E5EAF0] px-4 py-2.5 text-sm font-semibold text-[#486581] hover:bg-[#F8FAFC]">
                Cancel
              </button>
              <button onClick={saveLocation} className="rounded-lg bg-[#FF8A35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#FA781B]">
                {editing ? "Save Changes" : "Add Location"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#102A43]">Location Details</h2>
              <button onClick={() => setViewing(null)} className="rounded-lg p-2 hover:bg-[#F1F5F9]">
                <X size={20} />
              </button>
            </div>

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#BF410D]">
              <MapPin size={26} />
            </div>

            <h3 className="text-lg font-bold text-[#102A43]">{viewing.name}</h3>

            <div className="mt-5 space-y-4 text-sm">
              <Detail label="City" value={viewing.city} />
              <Detail label="Country" value={viewing.country} />
              <Detail label="Location Code" value={viewing.code} />
              <Detail label="Address" value={viewing.address} />
              <Detail label="Status" value={viewing.status} />
              <Detail label="Created Date" value={viewing.createdAt} />
            </div>

            <button onClick={() => setViewing(null)} className="mt-7 w-full rounded-lg bg-[#102A43] px-4 py-3 text-sm font-semibold text-white hover:bg-[#243F59]">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon }: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#627D98]">{title}</p>
        <div className="rounded-xl bg-[#FFF1E6] p-2.5 text-[#BF410D]">
          {icon}
        </div>
      </div>
      <p className="mt-5 text-2xl font-extrabold text-[#102A43]">{value}</p>
    </div>
  );
}

function FormField({ label, children }: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-[#334E68]">{label}</span>
      {children}
    </label>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-[#E5EAF0] pb-3">
      <span className="text-[#829AB1]">{label}</span>
      <span className="text-right font-medium text-[#334E68]">{value}</span>
    </div>
  );
}
