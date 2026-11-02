import { EventCard } from "@/domains/events/components/EventCard";
import { groupByMonth } from "@/domains/events/format";
import { useUpcomingEvents } from "@/domains/events/hooks/useEvents";
import { Container, PageHeader } from "@/domains/site/components/ui";
import { usePageTitle } from "@/domains/site/usePageTitle";
import { Panel } from "@/shared/ui";

export function EventsPage() {
  usePageTitle("Kalendarium");
  const { events, loading, error, reload } = useUpcomingEvents();
  const months = groupByMonth(events);

  return (
    <>
      <PageHeader
        eyebrow="Co się dzieje"
        title="Kalendarium"
        intro="Seminaria, warsztaty i inne wydarzenia w Psi Kwadrat i wokół niego. Zajrzyj, co nadchodzi."
      />

      <Container className="pt-8 pb-20">
        {loading && <p className="text-muted">Wczytywanie wydarzeń...</p>}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <p>{error}</p>
            <button
              type="button"
              onClick={() => void reload()}
              className="mt-2 font-semibold underline underline-offset-4"
            >
              Spróbuj ponownie
            </button>
          </div>
        )}

        {!loading && !error && events.length === 0 && (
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
