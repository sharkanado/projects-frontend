import { eventDateParts } from "@/domains/events/format";

/** Small calendar tile: weekday, day number, month. */
export function EventDateBadge({
  date,
  muted = false,
}: {
  date: string;
  muted?: boolean;
}) {
  const { weekday, day, month } = eventDateParts(date);
  return (
    <div
      aria-hidden="true"
      className={`grid h-[68px] w-[60px] shrink-0 place-content-center rounded-2xl text-center ${
        muted ? "bg-[#f3efee] text-[#7d7681]" : "bg-cta-soft text-cta"
      }`}
    >
      <span className="text-[10px] font-bold uppercase">{weekday}</span>
      <b className="font-display text-2xl leading-none font-extrabold">{day}</b>
      <span className="text-[10px] font-bold uppercase">{month}</span>
    </div>
  );
}
