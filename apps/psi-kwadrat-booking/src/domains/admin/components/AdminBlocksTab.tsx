import { useMemo, useState, type FormEvent } from "react";
import {
  addDays,
  fromDateKey,
  getBookableRange,
  toDateKey,
} from "@/domains/booking/dateUtils";
import { createBlock } from "@/domains/admin/api";
import { ConfirmAction } from "@/domains/admin/components/ConfirmAction";
import { useBlocks } from "@/domains/admin/hooks/useBlocks";
import type { AdminBooking, Block } from "@/domains/admin/types";
import { formatBookingDate, formatTimeRange } from "@/domains/bookings";
import { ApiError } from "@/shared/api/client";
import {
  Arrow,
  FIELD_CLASS,
  Label,
  Panel,
  Tag,
  buttonClass,
} from "@/shared/ui";

const OPENING_HOUR = 6;
const LAST_HOUR = 23;
/** Safety net against typos: how many days one submission may cover. */
const MAX_DAYS_PER_SUBMIT = 366;
const PARALLEL_REQUESTS = 6;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

type Skipped = { date: string; message: string; conflicts: AdminBooking[] };

/** Consecutive days with identical hours and reason, shown as one row. */
type BlockRun = {
  ids: string[];
  from: string;
  to: string;
  startHour: number;
  endHour: number;
  reason: string;
};

function conflictsOf(error: unknown): AdminBooking[] {
  if (
    error instanceof ApiError &&
    error.data &&
    typeof error.data === "object"
  ) {
    const { conflicts } = error.data as { conflicts?: unknown };
    if (Array.isArray(conflicts)) {
      return conflicts as AdminBooking[];
    }
  }
  return [];
}

function isWholeDay(run: Pick<BlockRun, "startHour" | "endHour">): boolean {
  return run.startHour === OPENING_HOUR && run.endHour === LAST_HOUR;
}

function daysBetween(from: string, to: string): number {
  return (
    Math.round(
      (fromDateKey(to).getTime() - fromDateKey(from).getTime()) / MS_PER_DAY,
    ) + 1
  );
}

function datesBetween(from: string, to: string): string[] {
  return Array.from({ length: daysBetween(from, to) }, (_, i) =>
    toDateKey(addDays(fromDateKey(from), i)),
  );
}

function groupRuns(blocks: Block[]): BlockRun[] {
  const runs: BlockRun[] = [];
  for (const block of blocks) {
    const last = runs[runs.length - 1];
    const continues =
      last &&
      last.startHour === block.startHour &&
      last.endHour === block.endHour &&
      last.reason === block.reason &&
      daysBetween(last.to, block.date) === 2;
    if (last && continues) {
      last.ids.push(block.id);
      last.to = block.date;
    } else {
      runs.push({
        ids: [block.id],
        from: block.date,
        to: block.date,
        startHour: block.startHour,
        endHour: block.endHour,
        reason: block.reason,
      });
    }
  }
  return runs;
}

/** Runs `worker` over `items`, at most `size` at a time. */
async function runPool<T>(
  items: T[],
  size: number,
  worker: (item: T) => Promise<void>,
): Promise<void> {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) {
        const item = items[next++] as T;
        await worker(item);
      }
    }),
  );
}

function summarize(dates: string[]): string {
  const sorted = [...dates].sort();
  if (sorted.length <= 4) {
    return sorted.map((d) => formatBookingDate(d)).join("; ");
  }
  return `${sorted.length} dni, od ${formatBookingDate(sorted[0] as string)} do ${formatBookingDate(sorted[sorted.length - 1] as string)}`;
}

export function AdminBlocksTab() {
  const minKey = useMemo(() => toDateKey(getBookableRange().minDate), []);

  const { blocks, loading, error, reload, removeMany } = useBlocks();

  const [date, setDate] = useState(minKey);
  const [endDate, setEndDate] = useState("");
  const [allDay, setAllDay] = useState(true);
  const [startHour, setStartHour] = useState(10);
  const [endExclusive, setEndExclusive] = useState(12); // "do 12:00"
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [created, setCreated] = useState<string[]>([]);
  const [skipped, setSkipped] = useState<Skipped[]>([]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setCreated([]);
    setSkipped([]);

    const last = endDate || date;
    if (last < date) {
      setFormError("Data końcowa nie może być wcześniejsza niż początkowa.");
      return;
    }
    if (daysBetween(date, last) > MAX_DAYS_PER_SUBMIT) {
      setFormError(
        `Jednorazowo można zablokować najwyżej ${MAX_DAYS_PER_SUBMIT} dni. Podziel okres na kilka blokad.`,
      );
      return;
    }
    if (!allDay && endExclusive <= startHour) {
      setFormError("Godzina końcowa musi być późniejsza niż początkowa.");
      return;
    }

    const now = new Date();
    const todayKey = toDateKey(now);
    const done: string[] = [];
    const notDone: Skipped[] = [];
    let aborted = false;

    setBusy(true);
    await runPool(datesBetween(date, last), PARALLEL_REQUESTS, async (day) => {
      if (aborted) {
        return;
      }
      let from = allDay ? OPENING_HOUR : startHour;
      const to = allDay ? LAST_HOUR : endExclusive - 1;
      // hours that already started cannot be blocked
      if (day === todayKey) {
        from = Math.max(from, now.getHours() + 1);
      }
      if (from > to) {
        notDone.push({
          date: day,
          message: "Ten termin już minął.",
          conflicts: [],
        });
        return;
      }

      try {
        await createBlock({ date: day, startHour: from, endHour: to, reason });
        done.push(day);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Nie udało się zablokować.";
        notDone.push({ date: day, message, conflicts: conflictsOf(err) });
        if (!(err instanceof ApiError && err.status === 409)) {
          aborted = true; // unexpected error: stop instead of hammering the API
        }
      }
    });
    setBusy(false);
    setCreated(done);
    setSkipped(notDone.sort((a, b) => (a.date < b.date ? -1 : 1)));
    if (done.length > 0) {
      setReason("");
    }
    await reload();
  }

  const runs = useMemo(() => groupRuns(blocks), [blocks]);

  return (
    <div className="space-y-8">
      <Panel className="sm:!p-7">
        <Label>Nowa blokada</Label>
        <h2 className="mt-1 font-display text-lg font-bold text-ink">
          Zablokuj godziny lub cały dzień
        </h2>
        <p className="mt-2 max-w-2xl text-[13px] leading-6 text-muted">
          Zablokowane godziny znikają z kalendarza klientów. Możesz blokować
          terminy dowolnie daleko w przyszłość, także poza okresem, na który
          klienci mogą już rezerwować (30 dni). Nie da się zablokować terminu,
          na który jest już rezerwacja. Najpierw anuluj ją w zakładce
          „Rezerwacje”.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-5 grid gap-4 md:grid-cols-2"
        >
          <label className="block">
            <Label className="mb-2">Dzień</Label>
            <input
              type="date"
              className={FIELD_CLASS}
              value={date}
              min={minKey}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </label>
          <label className="block">
            <Label className="mb-2">
              Do dnia (kilka dni pod rząd, opcjonalnie)
            </Label>
            <input
              type="date"
              className={FIELD_CLASS}
              value={endDate}
              min={date}
              onChange={(event) => setEndDate(event.target.value)}
            />
          </label>

          <label className="flex items-center gap-2 text-sm text-ink md:col-span-2">
            <input
              type="checkbox"
              checked={allDay}
              onChange={(event) => setAllDay(event.target.checked)}
              className="h-4 w-4 accent-[#c94139]"
            />
            Cały dzień (06:00–24:00)
          </label>

          {!allDay && (
            <>
              <label className="block">
                <Label className="mb-2">Od godziny</Label>
                <select
                  className={FIELD_CLASS}
                  value={startHour}
                  onChange={(event) => setStartHour(Number(event.target.value))}
                >
                  {Array.from(
                    { length: LAST_HOUR - OPENING_HOUR + 1 },
                    (_, i) => OPENING_HOUR + i,
                  ).map((hour) => (
                    <option key={hour} value={hour}>
                      {String(hour).padStart(2, "0")}:00
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <Label className="mb-2">Do godziny</Label>
                <select
                  className={FIELD_CLASS}
                  value={endExclusive}
                  onChange={(event) =>
                    setEndExclusive(Number(event.target.value))
                  }
                >
                  {Array.from(
                    { length: LAST_HOUR - OPENING_HOUR + 1 },
                    (_, i) => OPENING_HOUR + 1 + i,
                  ).map((hour) => (
                    <option key={hour} value={hour}>
                      {String(hour).padStart(2, "0")}:00
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}

          <label className="block md:col-span-2">
            <Label className="mb-2">
              Powód (widzisz tylko Ty, opcjonalnie)
            </Label>
            <input
              type="text"
              className={FIELD_CLASS}
              placeholder="np. święto, przegląd sprzętu, wydarzenie prywatne"
              maxLength={200}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
            />
          </label>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={busy}
              className={buttonClass("primary", "md")}
            >
              {busy ? "Blokowanie..." : "Zablokuj termin"}
              {!busy && <Arrow />}
            </button>
          </div>
        </form>

        {formError && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {formError}
          </p>
        )}

        {created.length > 0 && (
          <p
            role="status"
            className="mt-4 rounded-xl bg-[#eef7f2] p-3 text-sm text-[#2f6b50]"
          >
            Zablokowano: {summarize(created)}.
          </p>
        )}

        {skipped.length > 0 && (
          <div
            role="alert"
            className="mt-4 space-y-3 rounded-xl bg-red-50 p-4 text-sm text-red-800"
          >
            <p className="font-semibold">
              Nie udało się zablokować ({skipped.length}):
            </p>
            <ul className="space-y-2">
              {skipped.map((item) => (
                <li key={item.date}>
                  <b>{formatBookingDate(item.date)}</b>: {item.message}
                  {item.conflicts.length > 0 && (
                    <ul className="mt-1 list-disc pl-5 text-[13px]">
                      {item.conflicts.map((conflict) => (
                        <li key={conflict.id}>
                          {formatTimeRange(
                            conflict.startHour,
                            conflict.endHour,
                          )}
                          , {conflict.customer.name}
                          {conflict.customer.phone &&
                            `, tel. ${conflict.customer.phone}`}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Panel>

      <section>
        <Label>Aktywne blokady</Label>
        <h2 className="mt-1 mb-3 font-display text-lg font-bold text-ink">
          Zablokowane terminy
        </h2>

        {loading && <p className="text-muted">Wczytywanie blokad...</p>}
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
        {!loading && !error && blocks.length === 0 && (
          <Panel className="text-sm text-muted">
            Nic nie jest zablokowane. Wszystkie wolne godziny są dostępne dla
            klientów.
          </Panel>
        )}

        {runs.length > 0 && (
          <Panel className="!p-4 sm:!p-5">
            <ul className="divide-y divide-[#f1e9e8]">
              {runs.map((run) => {
                const days = run.ids.length;
                return (
                  <li
                    key={run.ids[0]}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-ink first-letter:uppercase">
                        {days === 1
                          ? formatBookingDate(run.from)
                          : `${formatBookingDate(run.from)} – ${formatBookingDate(run.to)}`}
                        {days > 1 && (
                          <span className="ml-2 font-medium text-muted">
                            ({days} dni)
                          </span>
                        )}
                      </p>
                      <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted">
                        <Tag tone={isWholeDay(run) ? "red" : "yellow"}>
                          {isWholeDay(run)
                            ? "Cały dzień"
                            : formatTimeRange(run.startHour, run.endHour)}
                        </Tag>
                        {run.reason || "Bez opisu"}
                      </p>
                    </div>
                    <ConfirmAction
                      label={days === 1 ? "Odblokuj" : "Odblokuj wszystkie dni"}
                      question={
                        days === 1
                          ? "Odblokować ten termin?"
                          : `Odblokować wszystkie dni (${days})?`
                      }
                      confirmLabel="Tak, odblokuj"
                      onConfirm={() => removeMany(run.ids)}
                    />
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
