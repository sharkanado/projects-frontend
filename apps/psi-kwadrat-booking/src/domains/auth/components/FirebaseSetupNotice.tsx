export function FirebaseSetupNotice() {
  return (
    <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
        Firebase Auth
      </h2>
      <p className="mt-3 text-stone-700">
        Skopiuj <code>.env.example</code> do <code>.env</code> w{" "}
        <code>apps/psi-kwadrat-booking</code> i dodaj klucze aplikacji
        webowej. Włącz logowanie e-mail/hasło w Firebase Authentication.
      </p>
    </section>
  );
}
