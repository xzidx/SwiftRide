
"use client";

import { useMemo, useState } from "react";
import {
  BusFront,
  Search,
  Plus,
  MoreHorizontal,
  Pencil,
  Trash2,
  Armchair,
  Users,
  CheckCircle2,
  Wrench,
  X,
  ChevronDown,
  Filter,
} from "lucide-react";

type BusStatus = "Active" | "Maintenance" | "Inactive";

type BusItem = {
  id: number;
  name: string;
  plate: string;
  seats: number;
  vipSeats: number;
  status: BusStatus;
  type: string;
};

const initialBuses: BusItem[] = [
  {
    id: 1,
    name: "Platinum",
    plate: "SR-1842",
    seats: 48,
    vipSeats: 8,
    status: "Active",
    type: "Luxury Coach",
  },
  {
    id: 2,
    name: "Panorama",
    plate: "SR-2007",
    seats: 52,
    vipSeats: 6,
    status: "Active",
    type: "Standard Coach",
  },
  {
    id: 3,
    name: "Executive",
    plate: "SR-3211",
    seats: 36,
    vipSeats: 10,
    status: "Active",
    type: "VIP Coach",
  },
  {
    id: 4,
    name: "Classic",
    plate: "SR-1098",
    seats: 48,
    vipSeats: 4,
    status: "Maintenance",
    type: "Standard Coach",
  },
  {
    id: 5,
    name: "Alpine",
    plate: "SR-2156",
    seats: 52,
    vipSeats: 8,
    status: "Active",
    type: "Luxury Coach",
  },
  {
    id: 6,
    name: "Glacier",
    plate: "SR-3078",
    seats: 48,
    vipSeats: 6,
    status: "Active",
    type: "Standard Coach",
  },
  {
    id: 7,
    name: "Summit",
    plate: "SR-4125",
    seats: 36,
    vipSeats: 12,
    status: "Maintenance",
    type: "VIP Coach",
  },
  {
    id: 8,
    name: "Aurora",
    plate: "SR-5239",
    seats: 52,
    vipSeats: 10,
    status: "Active",
    type: "Luxury Coach",
  },
  {
    id: 9,
    name: "Everest",
    plate: "SR-6341",
    seats: 48,
    vipSeats: 4,
    status: "Inactive",
    type: "Standard Coach",
  },
  {
    id: 10,
    name: "Mont Blanc",
    plate: "SR-7452",
    seats: 36,
    vipSeats: 8,
    status: "Active",
    type: "VIP Coach",
  },
  {
    id: 11,
    name: "Royal",
    plate: "SR-8563",
    seats: 52,
    vipSeats: 12,
    status: "Active",
    type: "Luxury Coach",
  },
  {
    id: 12,
    name: "Voyager",
    plate: "SR-9674",
    seats: 48,
    vipSeats: 6,
    status: "Maintenance",
    type: "Standard Coach",
  },
];

const emptyBus = {
  name: "",
  plate: "",
  seats: 48,
  vipSeats: 8,
  status: "Active" as BusStatus,
  type: "Luxury Coach",
};

const inputClass =
  "w-full rounded-xl border border-[#E5EAF0] bg-white px-3 py-2.5 text-sm text-[#102A43] outline-none transition focus:border-[#FF8A35] focus:ring-2 focus:ring-[#FF8A35]/10";

const BUSES_PER_PAGE = 5;

export default function BusesPage() {
  const [buses, setBuses] = useState<BusItem[]>(initialBuses);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBus, setEditingBus] = useState<BusItem | null>(null);
  const [form, setForm] = useState(emptyBus);

  const [menuId, setMenuId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [seatBus, setSeatBus] = useState<BusItem | null>(null);

  const activeCount = buses.filter(
    (bus) => bus.status === "Active"
  ).length;

  const maintenanceCount = buses.filter(
    (bus) => bus.status === "Maintenance"
  ).length;

  const inactiveCount = buses.filter(
    (bus) => bus.status === "Inactive"
  ).length;

  const totalSeats = buses.reduce(
    (sum, bus) => sum + bus.seats,
    0
  );

  const filteredBuses = useMemo(() => {
    return buses.filter((bus) => {
      const query = search.toLowerCase();

      const matchesSearch =
        bus.name.toLowerCase().includes(query) ||
        bus.plate.toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" || bus.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [buses, search, filter]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredBuses.length / BUSES_PER_PAGE)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const startIndex = (safeCurrentPage - 1) * BUSES_PER_PAGE;

  const displayedBuses = filteredBuses.slice(
    startIndex,
    startIndex + BUSES_PER_PAGE
  );

  function openAddModal() {
    setEditingBus(null);
    setForm(emptyBus);
    setModalOpen(true);
  }

  function openEditModal(bus: BusItem) {
    setEditingBus(bus);

    setForm({
      name: bus.name,
      plate: bus.plate,
      seats: bus.seats,
      vipSeats: bus.vipSeats,
      status: bus.status,
      type: bus.type,
    });

    setMenuId(null);
    setModalOpen(true);
  }

  function saveBus() {
    if (!form.name.trim() || !form.plate.trim()) {
      alert("Please enter the bus name and plate number.");
      return;
    }

    if (
      form.seats < 1 ||
      form.vipSeats > form.seats ||
      form.vipSeats < 0
    ) {
      alert("Please enter valid seat numbers.");
      return;
    }

    const duplicatePlate = buses.some(
      (bus) =>
        bus.plate.toLowerCase() ===
          form.plate.trim().toLowerCase() &&
        bus.id !== editingBus?.id
    );

    if (duplicatePlate) {
      alert("This plate number is already registered.");
      return;
    }

    const cleanForm = {
      ...form,
      name: form.name.trim(),
      plate: form.plate.trim().toUpperCase(),
    };

    if (editingBus) {
      setBuses((previous) =>
        previous.map((bus) =>
          bus.id === editingBus.id
            ? { ...bus, ...cleanForm }
            : bus
        )
      );
    } else {
      setBuses((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...cleanForm,
        },
      ]);

      setCurrentPage(
        Math.ceil((filteredBuses.length + 1) / BUSES_PER_PAGE)
      );
    }

    setModalOpen(false);
  }

  function deleteBus() {
    if (deleteId === null) return;

    setBuses((previous) =>
      previous.filter((bus) => bus.id !== deleteId)
    );

    setDeleteId(null);
  }

  function statusStyle(status: BusStatus) {
    switch (status) {
      case "Active":
        return "bg-[#E8F5EF] text-[#0E9F6E]";
      case "Maintenance":
        return "bg-[#FFF5DD] text-[#B7791F]";
      default:
        return "bg-[#F1F5F9] text-[#627D98]";
    }
  }

  return (
    <div className="mx-auto max-w-[1500px] space-y-7">

      {/* PAGE HEADING */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#BF410D]">
            FLEET MANAGEMENT
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#102A43]">
            Buses & Seats
          </h1>

          <p className="mt-2 text-sm text-[#627D98]">
            Manage your fleet, vehicle information and seat configurations.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#FF8A35] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#FA781B]"
        >
          <Plus size={18} />
          Add New Bus
        </button>
      </div>

      {/* STATISTICS */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Buses"
          value={buses.length}
          detail="Registered fleet"
          icon={BusFront}
          color="#FFF1E6"
          text="#BF410D"
        />

        <StatCard
          title="Active Buses"
          value={activeCount}
          detail="Ready for operation"
          icon={CheckCircle2}
          color="#E8F5EF"
          text="#0E9F6E"
        />

        <StatCard
          title="Maintenance"
          value={maintenanceCount}
          detail={`${inactiveCount} inactive buses`}
          icon={Wrench}
          color="#FFF5DD"
          text="#B7791F"
        />

        <StatCard
          title="Total Seats"
          value={totalSeats}
          detail="Across registered buses"
          icon={Armchair}
          color="#EAF1FA"
          text="#2454D7"
        />
      </section>

      {/* BUS FLEET */}
      <section className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">

        {/* TABLE HEADER */}
        <div className="flex flex-col gap-4 border-b border-[#E5EAF0] px-5 py-5 md:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">
              Bus Fleet
            </h2>

            <p className="mt-1 text-sm text-[#627D98]">
              View and manage all registered vehicles.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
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
                placeholder="Search bus or plate..."
                className="w-full rounded-xl border border-[#E5EAF0] py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#FF8A35] sm:w-60"
              />
            </div>

            <div className="relative">
              <Filter
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#627D98]"
              />

              <select
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none rounded-xl border border-[#E5EAF0] bg-white py-2.5 pl-9 pr-9 text-sm text-[#102A43] outline-none focus:border-[#FF8A35] sm:w-40"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Maintenance">Maintenance</option>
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
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-[#F8FAFC] text-xs uppercase tracking-wide text-[#627D98]">
              <tr>
                <th className="px-6 py-4 font-semibold">Bus Information</th>
                <th className="px-6 py-4 font-semibold">Plate Number</th>
                <th className="px-6 py-4 font-semibold">Bus Type</th>
                <th className="px-6 py-4 font-semibold">Seats</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E5EAF0]">
              {displayedBuses.map((bus) => (
                <tr
                  key={bus.id}
                  className="transition-colors hover:bg-[#FAFCFE]"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#BF410D]">
                        <BusFront size={21} />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-[#102A43]">
                          {bus.name}
                        </p>

                        <p className="mt-1 text-xs text-[#829AB1]">
                          ID: BUS-{String(bus.id).slice(-4)}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5 text-sm font-semibold text-[#334E68]">
                    {bus.plate}
                  </td>

                  <td className="px-6 py-5 text-sm text-[#627D98]">
                    {bus.type}
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-sm text-[#334E68]">
                      <Users size={16} className="text-[#829AB1]" />
                      <span>{bus.seats}</span>
                      <span className="text-xs text-[#829AB1]">
                        ({bus.vipSeats} VIP)
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle(bus.status)}`}
                    >
                      {bus.status}
                    </span>
                  </td>

                  {/* THREE DOT ACTION MENU */}
                  <td className="px-6 py-5 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() =>
                          setMenuId(
                            menuId === bus.id ? null : bus.id
                          )
                        }
                        className="rounded-lg p-2 text-[#627D98] transition hover:bg-[#F1F5F9] hover:text-[#102A43]"
                        aria-label={`Actions for ${bus.name}`}
                        aria-expanded={menuId === bus.id}
                      >
                        <MoreHorizontal size={21} />
                      </button>

                      {menuId === bus.id && (
                        <>
                          <button
                            className="fixed inset-0 z-10 cursor-default"
                            onClick={() => setMenuId(null)}
                            aria-label="Close action menu"
                          />

                          <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-[#E5EAF0] bg-white p-1.5 text-left shadow-xl">
                            <button
                              onClick={() => {
                                setSeatBus(bus);
                                setMenuId(null);
                              }}
                              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#334E68] transition hover:bg-[#F4F7FA]"
                            >
                              <Armchair size={16} />
                              Seat configuration
                            </button>

                            <button
                              onClick={() => openEditModal(bus)}
                              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#334E68] transition hover:bg-[#F4F7FA]"
                            >
                              <Pencil size={16} />
                              Edit bus
                            </button>

                            <button
                              onClick={() => {
                                setDeleteId(bus.id);
                                setMenuId(null);
                              }}
                              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50"
                            >
                              <Trash2 size={16} />
                              Delete bus
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredBuses.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-14 text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F7FA] text-[#829AB1]">
                      <BusFront size={25} />
                    </div>

                    <p className="font-bold text-[#334E68]">
                      No buses found
                    </p>

                    <p className="mt-1 text-sm text-[#829AB1]">
                      Try another search or status filter.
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
            {filteredBuses.length === 0 ? 0 : startIndex + 1}–
            {Math.min(
              startIndex + BUSES_PER_PAGE,
              filteredBuses.length
            )}{" "}
            of {filteredBuses.length} buses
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

      {/* ADD / EDIT BUS MODAL */}
      {modalOpen && (
        <Modal onClose={() => setModalOpen(false)}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#BF410D]">
                FLEET MANAGEMENT
              </p>

              <h2 className="text-xl font-extrabold text-[#102A43]">
                {editingBus ? "Edit Bus" : "Add New Bus"}
              </h2>

              <p className="mt-1 text-sm text-[#627D98]">
                Enter the vehicle information below.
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

          <div className="space-y-4">
            <FormField label="Bus Name">
              <input
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="e.g. Platinum"
                className={inputClass}
              />
            </FormField>

            <FormField label="Plate Number">
              <input
                value={form.plate}
                onChange={(e) =>
                  setForm({ ...form, plate: e.target.value })
                }
                placeholder="e.g. SR-1842"
                className={inputClass}
              />
            </FormField>

            <FormField label="Bus Type">
              <select
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value })
                }
                className={inputClass}
              >
                <option>Luxury Coach</option>
                <option>Standard Coach</option>
                <option>VIP Coach</option>
                <option>Mini Bus</option>
              </select>
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Total Seats">
                <input
                  type="number"
                  min="1"
                  value={form.seats}
                  onChange={(e) => {
                    const seats = Math.max(
                      1,
                      Number(e.target.value) || 1
                    );

                    setForm({
                      ...form,
                      seats,
                      vipSeats: Math.min(form.vipSeats, seats),
                    });
                  }}
                  className={inputClass}
                />
              </FormField>

              <FormField label="VIP Seats">
                <input
                  type="number"
                  min="0"
                  max={form.seats}
                  value={form.vipSeats}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      vipSeats: Math.min(
                        form.seats,
                        Math.max(0, Number(e.target.value) || 0)
                      ),
                    })
                  }
                  className={inputClass}
                />
              </FormField>
            </div>

            <FormField label="Status">
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as BusStatus,
                  })
                }
                className={inputClass}
              >
                <option>Active</option>
                <option>Maintenance</option>
                <option>Inactive</option>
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
              onClick={saveBus}
              className="rounded-xl bg-[#FF8A35] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#FA781B]"
            >
              {editingBus ? "Save Changes" : "Add Bus"}
            </button>
          </div>
        </Modal>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteId !== null && (
        <Modal onClose={() => setDeleteId(null)}>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={25} />
            </div>

            <h2 className="text-xl font-extrabold text-[#102A43]">
              Delete this bus?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#627D98]">
              This will remove the bus from your demo fleet. Make sure it is
              not assigned to an existing schedule.
            </p>

            <div className="mt-7 flex justify-center gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="rounded-xl border border-[#E5EAF0] px-5 py-2.5 text-sm font-bold text-[#627D98] transition hover:bg-[#F4F7FA]"
              >
                Cancel
              </button>

              <button
                onClick={deleteBus}
                className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Delete Bus
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* SEAT CONFIGURATION */}
      {seatBus && (
        <Modal onClose={() => setSeatBus(null)}>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#BF410D]">
                VEHICLE DETAILS
              </p>

              <h2 className="text-xl font-extrabold text-[#102A43]">
                Seat Configuration
              </h2>

              <p className="mt-1 text-sm text-[#627D98]">
                {seatBus.name} · {seatBus.plate}
              </p>
            </div>

            <button
              onClick={() => setSeatBus(null)}
              className="rounded-lg p-2 text-[#627D98] hover:bg-[#F4F7FA]"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-4">
              <p className="text-xs font-medium text-[#627D98]">
                Total Seats
              </p>

              <p className="mt-1 text-2xl font-extrabold text-[#102A43]">
                {seatBus.seats}
              </p>
            </div>

            <div className="rounded-xl border border-[#F5D8C5] bg-[#FFF1E6] p-4">
              <p className="text-xs font-medium text-[#BF410D]">
                VIP Seats
              </p>

              <p className="mt-1 text-2xl font-extrabold text-[#BF410D]">
                {seatBus.vipSeats}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#E5EAF0] p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-bold text-[#102A43]">
                Seat Summary
              </span>

              <span className="text-xs text-[#627D98]">
                {seatBus.seats - seatBus.vipSeats} Standard
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {Array.from({ length: seatBus.seats }).map((_, index) => (
                <div
                  key={index}
                  title={
                    index < seatBus.vipSeats
                      ? "VIP seat"
                      : "Standard seat"
                  }
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${
                    index < seatBus.vipSeats
                      ? "bg-[#FFF1E6] text-[#BF410D]"
                      : "bg-[#EAF1FA] text-[#486581]"
                  }`}
                >
                  {index + 1}
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#627D98]">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-[#EAF1FA]" />
                Standard
              </span>

              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-[#FFF1E6]" />
                VIP
              </span>
            </div>
          </div>

          <p className="mt-4 text-xs leading-5 text-[#829AB1]">
            This is currently a visual seat summary. Interactive seat
            management can be connected to your backend later.
          </p>

          <div className="mt-6 flex justify-end">
            <button
              onClick={() => setSeatBus(null)}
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
  detail,
  icon: Icon,
  color,
  text,
}: {
  title: string;
  value: number;
  detail: string;
  icon: React.ElementType;
  color: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-[#E5EAF0] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#627D98]">
          {title}
        </p>

        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ backgroundColor: color, color: text }}
        >
          <Icon size={21} strokeWidth={1.8} />
        </div>
      </div>

      <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#102A43]">
        {value.toLocaleString()}
      </h2>

      <p className="mt-3 text-xs text-[#627D98]">
        {detail}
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
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E5EAF0] bg-white p-6 shadow-2xl">
        {children}
      </div>
    </div>
  );
}
