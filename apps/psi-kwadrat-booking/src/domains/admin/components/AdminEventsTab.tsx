import { useRef, useState, type FormEvent } from "react";
import { saveEvent } from "@/domains/admin/api";
import { ConfirmAction } from "@/domains/admin/components/ConfirmAction";
import { useAdminEvents } from "@/domains/admin/hooks/useAdminEvents";
import { EventDateBadge } from "@/domains/events/components/EventDateBadge";
import {
  eventLinkLabel,
  formatEventDate,
  isPast,
} from "@/domains/events/format";
import type { CalendarEvent, EventFormValues } from "@/domains/events";
import { toDateKey } from "@/domains/booking/dateUtils";
import {
  Arrow,
  FIELD_CLASS,
  Label,
  Panel,
  Tag,
  buttonClass,
} from "@/shared/ui";

const TEXTAREA_CLASS = FIELD_CLASS.replace("h-11", "min-h-28 py-2.5");

const EMPTY_FORM: EventFormValues = {
  title: "",
  date: "",
  time: "",
  location: "",
  description: "",
  url: "",
};

function toForm(event: CalendarEvent): EventFormValues {
  return {
    title: event.title,
    date: event.date,
    time: event.time ?? "",
    location: event.location ?? "",
    description: event.description ?? "",
    url: event.url ?? "",
  };
}

export function AdminEventsTab() {
  const [showPast, setShowPast] = useState(false);
  const { events, loading, error, reload, remove } = useAdminEvents(showPast);

  const [form, setForm] = useState<EventFormValues>({
    ...EMPTY_FORM,
    date: toDateKey(new Date()),
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  function setField<K extends keyof EventFormValues>(
    key: K,
    value: EventFormValues[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function resetForm() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, date: toDateKey(new Date()) });
    setFormError(null);
  }

  function startEdit(event: CalendarEvent) {
    setEditingId(event.id);
    setForm(toForm(event));
    setFormError(null);
    setSaved(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setFormError(null);
    setSaved(null);
    try {
      const result = await saveEvent(form, editingId ?? undefined);
      setSaved(
        editingId
          ? `Zapisano zmiany: ${result.title}.`
          : `Dodano wydarzenie: ${result.title}.`,
      );
      resetForm();
      await reload();
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Nie udało się zapisać wydarzenia.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <Panel className="sm:!p-7">
        <Label>{editingId ? "Edycja wydarzenia" : "Nowe wydarzenie"}</Label>
        <h2 className="mt-1 font-display text-lg font-bold text-ink">
          {editingId
            ? "Zmień dane wydarzenia"
            : "Dodaj wydarzenie do kalendarium"}
        </h2>
        <p className="mt-2 max-w-2xl text-[13px] leading-6 text-muted">
          Wydarzenie od razu pojawia się na stronie „Kalendarium”, którą widzą
          wszyscy odwiedzający. Po dniu wydarzenia znika samo, ale zostaje
          tutaj, dopóki go nie usuniesz.
        </p>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-5 grid gap-4 md:grid-cols-2"
        >
          <label className="block md:col-span-2">
            <Label className="mb-2">Nazwa</Label>
            <input
              type="text"
              className={FIELD_CLASS}
              placeholder="np. Seminarium o nosework"
              maxLength={120}
              value={form.title}
              onChange={(event) => setField("title", event.target.value)}
              required
            />
          </label>

          <label className="block">
            <Label className="mb-2">Data</Label>
            <input
              type="date"
              className={FIELD_CLASS}
              value={form.date}
              onChange={(event) => setField("date", event.target.value)}
              required
            />
          </label>
          <label className="block">
            <Label className="mb-2">Godzina (opcjonalnie)</Label>
            <input
              type="time"
              className={FIELD_CLASS}
              value={form.time}
              onChange={(event) => setField("time", event.target.value)}
            />
          </label>

          <label className="block md:col-span-2">
            <Label className="mb-2">Miejsce (opcjonalnie)</Label>
            <input
              type="text"
              className={FIELD_CLASS}
              placeholder="np. Psi Kwadrat, Łódź"
              maxLength={120}
              value={form.location}
              onChange={(event) => setField("location", event.target.value)}
            />
          </label>

          <label className="block md:col-span-2">
            <Label className="mb-2">
              Link do wydarzenia na Facebooku (opcjonalnie)
            </Label>
            <input
              type="url"
              className={FIELD_CLASS}
              placeholder="https://www.facebook.com/events/..."
              maxLength={500}
              value={form.url}
              onChange={(event) => setField("url", event.target.value)}
            />
          </label>

          <label className="block md:col-span-2">
            <Label className="mb-2">Krótki opis (opcjonalnie)</Label>
            <textarea
              className={TEXTAREA_CLASS}
              maxLength={1000}
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
            />
            <span className="mt-1 block text-right text-xs text-muted">
              {form.description.length}/1000
            </span>
          </label>

          <div className="flex flex-wrap items-center gap-3 md:col-span-2">
            <button
              type="submit"
              disabled={busy}
              className={buttonClass("primary", "md")}
            >
              {busy
                ? "Zapisywanie..."
                : editingId
                  ? "Zapisz zmiany"
                  : "Dodaj wydarzenie"}
              {!busy && <Arrow />}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                disabled={busy}
                className={buttonClass("outline", "md")}
              >
                Anuluj edycję
              </button>
            )}
          </div>
        </form>

        {formError && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {formError}
          </p>
        )}
        {saved && (
          <p
            role="status"
            className="mt-4 rounded-xl bg-[#eef7f2] p-3 text-sm text-[#2f6b50]"
          >
            {saved}
          </p>
        )}
      </Panel>

      <section>
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <Label>Lista</Label>
            <h2 className="mt-1 font-display text-lg font-bold text-ink">
              {showPast ? "Wszystkie wydarzenia" : "Nadchodzące wydarzenia"}
            </h2>
          </div>
          <label className="flex items-center gap-2 text-[13px] text-ink">
            <input
              type="checkbox"
              checked={showPast}
              onChange={(event) => setShowPast(event.target.checked)}
              className="h-4 w-4 accent-[#c94139]"
            />
            Pokaż także minione
          </label>
        </div>

        {loading && <p className="text-muted">Wczytywanie wydarzeń...</p>}
        {error && (
          <p className="text-sm text-red-700">
            {error}{" "}
            <button
              type="button"
              onClick={() => void reload()}
              className="font-semibold underline underline-offset-4"
            >
              Spróbuj ponownie
            </button>
          </p>
        )}
        {!loading && !error && events.length === 0 && (
          <Panel className="text-sm text-muted">
            Brak wydarzeń. Dodaj pierwsze za pomocą formularza powyżej.
          </Panel>
        )}

        {events.length > 0 && (
          <Panel className="!p-4 sm:!p-5">
            <ul className="divide-y divide-[#f1e9e8]">
              {events.map((event) => {
                const past = isPast(event);
                return (
                  <li
                    key={event.id}
                    className="flex flex-wrap items-start gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <EventDateBadge date={event.date} muted={past} />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`font-bold ${past ? "text-muted" : "text-ink"}`}
                      >
                        {event.title} {past && <Tag tone="gray">Minęło</Tag>}
                      </p>
                      <p className="mt-0.5 text-[13px] text-muted first-letter:uppercase">
                        {formatEventDate(event.date)}
                        {event.time && `, godz. ${event.time}`}
                        {event.location && ` · ${event.location}`}
                      </p>
                      {event.url && (
                        <a
                          href={event.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-block text-[13px] font-semibold text-cta hover:text-cta-hover"
                        >
                          {eventLinkLabel(event.url)} ↗
                        </a>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(event)}
                        className="text-xs font-bold text-cta hover:text-cta-hover"
                      >
                        Edytuj
                      </button>
                      <ConfirmAction
                        label="Usuń"
                        question="Usunąć to wydarzenie?"
                        confirmLabel="Tak, usuń"
                        onConfirm={() => remove(event.id)}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </Panel>
        )}
      </section>
    </div>
  );
}
