import { useAuthForm } from "@/domains/auth/hooks/useAuthForm";

export function AuthForm() {
  const {
    mode,
    toggleMode,
    email,
    setEmail,
    password,
    setPassword,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    phone,
    setPhone,
    authError,
    authBusy,
    handleSubmit,
  } = useAuthForm();

  return (
    <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
        {mode === "signin" ? "Zaloguj się" : "Utwórz konto"}
      </h2>
      <form className="mt-4 flex flex-col gap-3" onSubmit={handleSubmit}>
        {mode === "signup" && (
          <>
            <div className="flex gap-3">
              <input
                className="w-1/2 rounded-lg border border-stone-300 px-3 py-2"
                type="text"
                autoComplete="given-name"
                placeholder="Imię"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                required
              />
              <input
                className="w-1/2 rounded-lg border border-stone-300 px-3 py-2"
                type="text"
                autoComplete="family-name"
                placeholder="Nazwisko"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                required
              />
            </div>
            <input
              className="rounded-lg border border-stone-300 px-3 py-2"
              type="tel"
              autoComplete="tel"
              placeholder="Numer telefonu"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </>
        )}
        <input
          className="rounded-lg border border-stone-300 px-3 py-2"
          type="email"
          autoComplete="email"
          placeholder="E-mail"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <input
          className="rounded-lg border border-stone-300 px-3 py-2"
          type="password"
          autoComplete={mode === "signin" ? "current-password" : "new-password"}
          placeholder="Hasło"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={6}
          required
        />
        {authError && <p className="text-sm text-red-700">{authError}</p>}
        <button
          className="rounded-lg bg-stone-900 px-4 py-2 font-medium text-white disabled:opacity-60"
          disabled={authBusy}
          type="submit"
        >
          {authBusy
            ? "Proszę czekać..."
            : mode === "signin"
              ? "Zaloguj się"
              : "Zarejestruj się"}
        </button>
      </form>
      <button
        className="mt-3 text-sm text-stone-600 underline"
        type="button"
        onClick={toggleMode}
      >
        {mode === "signin"
          ? "Nie masz konta? Zarejestruj się"
          : "Masz już konto? Zaloguj się"}
      </button>
    </section>
  );
}
