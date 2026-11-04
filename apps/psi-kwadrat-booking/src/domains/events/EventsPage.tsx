import type { CalendarEvent } from "@/domains/events/types";
import { EventCard } from "@/domains/events/components/EventCard";
import { groupByMonth } from "@/domains/events/format";
import { Container, PageHeader } from "@/domains/site/components/ui";
import { Panel } from "@/shared/ui";

/** Server-rendered list of upcoming events (soonest first, grouped by month). */
export function EventsPage({
  events,
  error,
}: {
  events: CalendarEvent[];
  error: string | null;
}) {
  const months = groupByMonth(events);

  return (
    <>
      <PageHeader
        eyebrow="Co się dzieje"
        title="Kalendarium"
        intro="Seminaria, warsztaty i inne wydarzenia w Psi Kwadrat i wokół niego. Zajrzyj, co nadchodzi."
      />

      <Container className="pt-8 pb-20">
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            {error}
          </div>
        )}

        {!error && events.length === 0 && (
          <Panel className="max-w-xl text-sm leading-7 text-muted">
            Aktualnie nie ma zaplanowanych wydarzeń. Zajrzyj tu wkrótce.
          </Panel>
        )}

        <div className="max-w-3xl space-y-10">
          {months.map((month) => (
            <section key={month.key}>
              <h2 className="mb-4 text-xs font-bold tracking-[0.16em] text-cta uppercase">
                {month.heading}
              </h2>
              <ul className="space-y-4">
                {month.events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
