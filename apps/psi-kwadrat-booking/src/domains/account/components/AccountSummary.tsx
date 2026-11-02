import type { UserProfile } from "@/domains/account/types";
import { DataRow, Panel, buttonClass } from "@/shared/ui";

type AccountSummaryProps = {
  email: string | null;
  profile: UserProfile | null;
  loading: boolean;
  error: string | null;
  onSignOut: () => void;
};

function initialsOf(profile: UserProfile | null, email: string | null) {
  if (profile) {
    return `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`.toUpperCase();
  }
  return (email ?? "?").charAt(0).toUpperCase();
}

export function AccountSummary({
  email,
  profile,
  loading,
  error,
  onSignOut,
}: AccountSummaryProps) {
  return (
    <Panel>
      <div className="flex items-center gap-3.5 border-b border-line pb-5">
        <div
          aria-hidden="true"
          className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#edb6aa,#c94139)] font-display text-lg font-extrabold text-white"
        >
          {initialsOf(profile, email)}
        </div>
        <div className="min-w-0">
          <h2 className="truncate font-display text-base font-bold text-ink">
            {profile
              ? `${profile.firstName} ${profile.lastName}`
              : "Moje konto"}
          </h2>
          <p className="text-xs text-muted">Konto Psi Kwadrat</p>
        </div>
      </div>

      <div className="pt-4">
        <DataRow label="E-mail">
          <span className="break-all">{email}</span>
        </DataRow>
        {profile && <DataRow label="Telefon">{profile.phone}</DataRow>}
      </div>

      {loading && <p className="mt-3 text-sm text-muted">Wczytywanie...</p>}
      {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

      <button
        type="button"
        onClick={onSignOut}
        className={buttonClass("outline", "sm", "mt-4 w-full")}
      >
        Wyloguj się
      </button>
    </Panel>
  );
}
