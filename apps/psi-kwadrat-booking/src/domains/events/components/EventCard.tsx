import { EventDateBadge } from "@/domains/events/components/EventDateBadge";
import { eventLinkLabel, formatEventDate } from "@/domains/events/format";
import type { CalendarEvent } from "@/domains/events/types";
import { Arrow, buttonClass } from "@/shared/ui";

export function EventCard({ event }: { event: CalendarEvent }) {
  const when = event.time
    ? `${formatEventDate(event.date)}, godz. ${event.time}`
    : formatEventDate(event.date);

  return (
    <li>
      <article className="flex gap-4 rounded-[18px] border border-line bg-white p-4 shadow-[0_8px_28px_rgba(57,43,39,0.04)] sm:gap-5 sm:p-6">
        <EventDateBadge date={event.date} />

        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg leading-snug font-extrabold tracking-[-0.02em] text-ink">
            {event.title}
          </h3>
          <p className="mt-1 text-[13px] text-muted first-letter:uppercase">
            {when}
            {event.location && <> · {event.location}</>}
          </p>

          {event.description && (
            <p className="mt-3 text-sm leading-7 whitespace-pre-line text-muted">
              {event.description}
            </p>
          )}

          {event.url && (
            <a
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("outline", "sm", "mt-4")}
            >
              {eventLinkLabel(event.url)}
              <Arrow />
            </a>
          )}
        </div>
      </article>
    </li>
  );
}
