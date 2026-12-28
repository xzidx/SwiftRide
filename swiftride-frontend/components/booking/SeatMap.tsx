import { LEFT, RIGHT, ROWS, seatPosition } from "@/lib/trips";

type SeatState = "available" | "selected" | "booked";
const styles: Record<SeatState, string> = {
  available: "border-slate-300 bg-white text-ink hover:border-brand cursor-pointer",
  selected: "border-orange-500 bg-brand text-white cursor-pointer",
  booked: "border-transparent bg-booked text-slate-500 cursor-not-allowed",
};
type SeatProps = { id: string; selected: string | null; bookedSeats: Set<string>; onSelect: (id: string) => void };
function Seat({ id, selected, bookedSeats, onSelect }: SeatProps) {
  const state: SeatState = bookedSeats.has(id) ? "booked" : selected === id ? "selected" : "available";
  return <button type="button" disabled={state === "booked"} aria-pressed={state === "selected"} aria-label={`Seat ${id}, ${seatPosition(id).toLowerCase()}, ${state}`} onClick={() => onSelect(id)} className={`h-11 w-12 rounded-lg border text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${styles[state]}`}>{id}</button>;
}
export default function SeatMap(props: Omit<SeatProps, "id">) {
  return <div className="mx-auto w-[310px] rounded-3xl border border-line bg-cabin p-6"><div className="mb-3 flex items-center justify-between"><span className="text-[11px] font-semibold text-muted">FRONT OF BUS</span><span aria-hidden="true" className="size-8 rounded-full border-2 border-slate-500" /></div><div className="space-y-2.5">{Array.from({ length: ROWS }, (_, index) => index + 1).map((row) => <div key={row} className="flex items-center"><div className="flex gap-2.5">{LEFT.map((column) => <Seat key={column} id={`${column}${row}`} {...props} />)}</div><span className="w-[50px] pl-2.5 text-[11px] text-muted">{row}</span><div className="flex gap-2.5">{RIGHT.map((column) => <Seat key={column} id={`${column}${row}`} {...props} />)}</div></div>)}</div></div>;
}
