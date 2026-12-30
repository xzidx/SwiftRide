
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
  ChevronDown,
  Filter,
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

const LOCATIONS_PER_PAGE = 5;

const inputClass =
  "w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2.5 text-sm text-[#102A43] outline-none transition focus:border-[#FF8A35] focus:ring-2 focus:ring-[#FF8A35]/10";

export default function LocationsPage() {
  const [locations, setLocations] = useState<Location[]>(initialLocations);

  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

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
      const text =
        `${item.name} ${item.city} ${item.country} ${item.code} ${item.address}`.toLowerCase();

      return (
        text.includes(search.toLowerCase()) &&
        (countryFilter === "All" || item.country === countryFilter) &&
        (statusFilter === "All" || item.status === statusFilter)
      );
    });
  }, [locations, search, countryFilter, statusFilter]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredLocations.length / LOCATIONS_PER_PAGE)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const startIndex = (safeCurrentPage - 1) * LOCATIONS_PER_PAGE;

  const displayedLocations = filteredLocations.slice(
    startIndex,
    startIndex + LOCATIONS_PER_PAGE
  );

  // STATISTICS
  const activeCount = locations.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveCount = locations.filter(
    (item) => item.status === "Inactive"
  ).length;

  const countryCount = new Set(
    locations.map((item) => item.country)
  ).size;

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
    if (
      !form.name.trim() ||
      !form.city.trim() ||
      !form.code.trim() ||
      !form.address.trim()
    ) {
      alert("Please complete all required fields.");
      return;
    }

    const duplicateCode = locations.some(
      (item) =>
        item.code.toLowerCase() === form.code.trim().toLowerCase() &&
        item.id !== editing?.id
    );

    if (duplicateCode) {
      alert("This location code is already registered.");
      return;
    }

    const cleanForm = {
      ...form,
      name: form.name.trim(),
      city: form.city.trim(),
      country: form.country.trim(),
      code: form.code.trim().toUpperCase(),
      address: form.address.trim(),
    };

    if (editing) {
      setLocations((items) =>
        items.map((item) =>
          item.id === editing.id
            ? { ...item, ...cleanForm }
            : item
        )
      );
    } else {
      const newLocation: Location = {
        id: Date.now(),
        ...cleanForm,
        createdAt: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setLocations((items) => [newLocation, ...items]);
      setCurrentPage(1);
    }

    setModalOpen(false);
    setEditing(null);
  }

  function deleteLocation(item: Location) {
    if (window.confirm(`Delete ${item.name}?`)) {
      setLocations((items) =>
        items.filter((location) => location.id !== item.id)
      );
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
        <StatCard
          title="Total Locations"
          value={locations.length}
          icon={<MapPin size={21} />}
        />

        <StatCard
          title="Active Locations"
          value={activeCount}
          icon={<MapPinned size={21} />}
        />

        <StatCard
          title="Countries"
          value={countryCount}
          icon={<MapPin size={21} />}
        />
      </section>

      {/* LOCATIONS TABLE */}
      <section className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">

        {/* TABLE HEADER */}
        <div className="flex flex-col gap-4 border-b border-[#E5EAF0] px-5 py-5 md:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">
              All Locations
            </h2>

            <p className="mt-1 text-sm text-[#627D98]">
              Manage your registered travel destinations.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* SEARCH */}
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#829AB1]"
              />

              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search locations..."
                className="w-full rounded-xl border border-[#E5EAF0] py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#FF8A35] sm:w-56"
              />
            </div>

            {/* COUNTRY FILTER */}
            <div className="relative">
              <MapPin
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#627D98]"
              />

              <select
                value={countryFilter}
                onChange={(e) => {
                  setCountryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none rounded-xl border border-[#E5EAF0] bg-white py-2.5 pl-9 pr-9 text-sm text-[#334E68] outline-none transition focus:border-[#FF8A35] sm:w-40"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country === "All" ? "All Countries" : country}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#627D98]"
              />
            </div>

            {/* STATUS FILTER */}
            <div className="relative">
              <Filter
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#627D98]"
              />

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none rounded-xl border border-[#E5EAF0] bg-white py-2.5 pl-9 pr-9 text-sm text-[#334E68] outline-none transition focus:border-[#FF8A35] sm:w-36"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#627D98]"
              />
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">

            <thead className="bg-[#F8FAFC] text-xs uppercase tracking-wide text-[#627D98]">
              <tr>
                <th className="px-6 py-4 font-semibold">Location</th>
                <th className="px-6 py-4 font-semibold">Country</th>
                <th className="px-6 py-4 font-semibold">Code</th>
                <th className="px-6 py-4 font-semibold">Address</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Created Date</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E5EAF0]">
              {displayedLocations.map((item) => (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-[#FAFCFE]"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#BF410D]">
                        <MapPin size={19} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#102A43]">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-[#627D98]">
                          {item.city}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5 text-sm text-[#486581]">
                    {item.country}
                  </td>

                  <td className="px-6 py-5">
                    <span className="rounded-md bg-[#F4F7FA] px-2.5 py-1 text-xs font-bold text-[#334E68]">
                      {item.code}
                    </span>
                  </td>

                  <td className="max-w-[220px] truncate px-6 py-5 text-sm text-[#627D98]">
                    {item.address}
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        item.status === "Active"
                          ? "bg-[#E8F5EF] text-[#0E9F6E]"
                          : "bg-[#F1F5F9] text-[#64748B]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-5 text-sm text-[#627D98]">
                    {item.createdAt}
                  </td>

                  {/* THREE-DOT ACTION MENU */}
                  <td className="px-6 py-5 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() =>
                          setOpenMenuId(
                            openMenuId === item.id ? null : item.id
                          )
                        }
                        aria-label={`Actions for ${item.name}`}
                        aria-expanded={openMenuId === item.id}
                        className="rounded-lg p-2 text-[#627D98] transition hover:bg-[#F1F5F9] hover:text-[#102A43]"
                      >
                        <MoreHorizontal size={21} />
                      </button>

                      {openMenuId === item.id && (
                        <>
                          <button
                            className="fixed inset-0 z-10 cursor-default"
                            onClick={() => setOpenMenuId(null)}
                            aria-label="Close action menu"
                          />

                          <div className="absolute right-0 top-10 z-20 w-40 rounded-xl border border-[#E5EAF0] bg-white p-1.5 text-left shadow-xl">

                            <button
                              onClick={() => {
                                setViewing(item);
                                setOpenMenuId(null);
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#334E68] transition hover:bg-[#F4F7FA]"
                            >
                              <Eye size={16} />
                              View
                            </button>

                            <button
                              onClick={() => openEditModal(item)}
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#334E68] transition hover:bg-[#F4F7FA]"
                            >
                              <Pencil size={16} />
                              Edit
                            </button>

                            <button
                              onClick={() => deleteLocation(item)}
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
                            >
                              <Trash2 size={16} />
                              Delete
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredLocations.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-14 text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F7FA] text-[#829AB1]">
                      <MapPin size={25} />
                    </div>

                    <p className="font-bold text-[#334E68]">
                      No locations found
                    </p>

                    <p className="mt-1 text-sm text-[#829AB1]">
                      Try another search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col gap-3 border-t border-[#E5EAF0] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#829AB1]">
            Showing{" "}
            {filteredLocations.length === 0 ? 0 : startIndex + 1}–
            {Math.min(
              startIndex + LOCATIONS_PER_PAGE,
              filteredLocations.length
            )}{" "}
            of {filteredLocations.length} locations
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              disabled={safeCurrentPage === 1}
              className="rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm font-semibold text-[#334E68] transition hover:bg-[#F4F7FA] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }).map((_, index) => {
              const page = index + 1;

              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  aria-current={
                    safeCurrentPage === page ? "page" : undefined
                  }
                  className={`h-9 w-9 rounded-lg text-sm font-bold transition ${
                    safeCurrentPage === page
                      ? "bg-[#102A43] text-white"
                      : "border border-[#E5EAF0] text-[#627D98] hover:bg-[#F4F7FA]"
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1)
                )
              }
              disabled={safeCurrentPage === totalPages}
              className="rounded-lg border border-[#E5EAF0] px-3 py-2 text-sm font-semibold text-[#334E68] transition hover:bg-[#F4F7FA] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <Modal onClose={() => setModalOpen(false)}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#BF410D]">
                LOCATION MANAGEMENT
              </p>

              <h2 className="text-xl font-extrabold text-[#102A43]">
                {editing ? "Edit Location" : "Add New Location"}
              </h2>

              <p className="mt-1 text-sm text-[#627D98]">
                Enter the location information below.
              </p>
            </div>

            <button
              onClick={() => setModalOpen(false)}
              className="rounded-lg p-2 text-[#627D98] transition hover:bg-[#F4F7FA]"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Location Name">
              <input
                className={inputClass}
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Zurich Central Station"
              />
            </FormField>

            <FormField label="City">
              <input
                className={inputClass}
                value={form.city}
                onChange={(e) =>
                  setForm({ ...form, city: e.target.value })
                }
                placeholder="Zurich"
              />
            </FormField>

            <FormField label="Country">
              <select
                className={inputClass}
                value={form.country}
                onChange={(e) =>
                  setForm({ ...form, country: e.target.value })
                }
              >
                <option>Switzerland</option>
                <option>Germany</option>
                <option>France</option>
                <option>Italy</option>
                <option>Austria</option>
              </select>
            </FormField>

            <FormField label="Location Code">
              <input
                className={inputClass}
                maxLength={5}
                value={form.code}
                onChange={(e) =>
                  setForm({
                    ...form,
                    code: e.target.value.toUpperCase(),
                  })
                }
                placeholder="ZRH"
              />
            </FormField>

            <div className="sm:col-span-2">
              <FormField label="Full Address">
                <input
                  className={inputClass}
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  placeholder="Street, city, country"
                />
              </FormField>
            </div>

            <FormField label="Status">
              <select
                className={inputClass}
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as "Active" | "Inactive",
                  })
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </FormField>
          </div>

          <div className="mt-7 flex justify-end gap-3 border-t border-[#E5EAF0] pt-5">
            <button
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#E5EAF0] px-5 py-2.5 text-sm font-bold text-[#627D98] transition hover:bg-[#F4F7FA]"
            >
              Cancel
            </button>

            <button
              onClick={saveLocation}
              className="rounded-xl bg-[#FF8A35] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#FA781B]"
            >
              {editing ? "Save Changes" : "Add Location"}
            </button>
          </div>
        </Modal>
      )}

      {/* VIEW MODAL */}
      {viewing && (
        <Modal onClose={() => setViewing(null)}>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#BF410D]">
                LOCATION DETAILS
              </p>

              <h2 className="text-xl font-extrabold text-[#102A43]">
                Location Information
              </h2>
            </div>

            <button
              onClick={() => setViewing(null)}
              className="rounded-lg p-2 text-[#627D98] transition hover:bg-[#F4F7FA]"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#BF410D]">
            <MapPin size={26} />
          </div>

          <h3 className="text-lg font-bold text-[#102A43]">
            {viewing.name}
          </h3>

          <p className="mt-1 text-sm text-[#627D98]">
            {viewing.city}, {viewing.country}
          </p>

          <div className="mt-5 space-y-4 text-sm">
            <Detail label="City" value={viewing.city} />
            <Detail label="Country" value={viewing.country} />
            <Detail label="Location Code" value={viewing.code} />
            <Detail label="Address" value={viewing.address} />
            <Detail label="Status" value={viewing.status} />
            <Detail label="Created Date" value={viewing.createdAt} />
          </div>

          <div className="mt-7 flex justify-end">
            <button
              onClick={() => setViewing(null)}
              className="rounded-xl bg-[#102A43] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#243B53]"
            >
              Close
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* STAT CARD */

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#627D98]">
          {title}
        </p>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#BF410D]">
          {icon}
        </div>
      </div>

      <p className="mt-5 text-2xl font-extrabold tracking-tight text-[#102A43]">
        {value.toLocaleString()}
      </p>

      <p className="mt-3 text-xs text-[#627D98]">
        SwiftRide registered locations
      </p>
    </div>
  );
}

/* FORM FIELD */

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-[#334E68]">
        {label}
      </span>

      {children}
    </label>
  );
}

/* DETAIL */

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between gap-4 border-b border-[#E5EAF0] pb-3">
      <span className="text-[#829AB1]">{label}</span>
      <span className="text-right font-medium text-[#334E68]">
        {value}
      </span>
    </div>
  );
}

/* MODAL */

function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/50 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-2xl">
        {children}
      </div>
    </div>
  );
}
