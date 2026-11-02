import { useState } from "react";

type ConfirmActionProps = {
  label: string;
  question: string;
  confirmLabel: string;
  /** Resolves to an error message, or null on success. */
  onConfirm: () => Promise<string | null>;
};

/** A text button that asks "are you sure?" inline before doing something. */
export function ConfirmAction({
  label,
  question,
  confirmLabel,
  onConfirm,
}: ConfirmActionProps) {
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function confirm() {
    setBusy(true);
    setError(null);
    const message = await onConfirm();
    setBusy(false);
    if (message) {
      setError(message);
    }
    setAsking(false);
  }

  if (!asking) {
    return (
      <div className="text-right">
        <button
          type="button"
          onClick={() => setAsking(true)}
          className="text-xs font-bold text-cta hover:text-cta-hover"
        >
          {label}
        </button>
        {error && <p className="mt-1 text-xs text-red-700">{error}</p>}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2 rounded-xl bg-cta-soft p-2.5 text-[13px]">
      <span className="text-ink">{question}</span>
      <button
        type="button"
        disabled={busy}
        onClick={() => void confirm()}
        className="rounded-full bg-cta px-3.5 py-1 font-bold text-white hover:bg-cta-hover disabled:opacity-60"
      >
        {busy ? "Proszę czekać..." : confirmLabel}
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => setAsking(false)}
        className="rounded-full border border-[#e5d8d5] bg-white px-3.5 py-1 font-semibold text-ink hover:border-cta"
      >
        Nie
      </button>
    </div>
  );
}
