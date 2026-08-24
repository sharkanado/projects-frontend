type AccountSummaryProps = {
  email: string | null;
  apiLoading: boolean;
  apiError: string | null;
  onLoadData: () => void;
  onSignOut: () => void;
};

export function AccountSummary({
  email,
  apiLoading,
  apiError,
  onLoadData,
  onSignOut,
}: AccountSummaryProps) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
        Moje Dane
      </h2>
      <p className="mt-3">{email}</p>
      <div className="mt-4 flex gap-3">
        <button
          className="rounded-lg bg-stone-900 px-4 py-2 font-medium text-white disabled:opacity-60"
          disabled={apiLoading}
          type="button"
          onClick={onLoadData}
        >
          {apiLoading ? "Wczytywanie..." : "Wczytaj dane z API"}
        </button>
        <button
          className="rounded-lg border border-stone-300 px-4 py-2"
          type="button"
          onClick={onSignOut}
        >
          Wyloguj się
        </button>
      </div>
      {apiError && <p className="mt-3 text-sm text-red-700">{apiError}</p>}
    </div>
  );
}
