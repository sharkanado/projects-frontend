import { Panel } from "@/shared/ui";

export function FirebaseSetupNotice() {
  return (
    <Panel className="mt-8">
      <h2 className="text-xs font-bold tracking-[0.16em] text-cta uppercase">
        Firebase Auth
      </h2>
      <p className="mt-3 text-sm leading-7 text-muted">
        Skopiuj <code>.env.example</code> do <code>.env</code> w{" "}
        <code>apps/psi-kwadrat-booking</code> i dodaj klucze aplikacji webowej.
        Włącz logowanie e-mail/hasło w Firebase Authentication.
      </p>
    </Panel>
  );
}
