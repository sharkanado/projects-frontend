import { ROUTES } from "@/domains/site/config";
import { useAuthForm } from "@/domains/auth/hooks/useAuthForm";
import { Arrow, FIELD_CLASS, Label, buttonClass } from "@/shared/ui";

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
    acceptTerms,
    setAcceptTerms,
    authError,
    authBusy,
    handleSubmit,
  } = useAuthForm();

  const tabs = [
    ["signin", "Zaloguj się"],
    ["signup", "Utwórz konto"],
  ] as const;

  return (
    <div className="mt-6">
      <div role="tablist" className="flex gap-6 border-b border-line">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={mode === key}
            onClick={() => mode !== key && toggleMode()}
            className={`-mb-px border-b-2 pb-3 text-sm font-semibold transition-colors ${
              mode === key
                ? "border-cta text-cta"
                : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <form className="mt-5 flex flex-col gap-4" onSubmit={handleSubmit}>
        {mode === "signup" && (
          <div className="flex flex-col gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                className={FIELD_CLASS}
                type="text"
                autoComplete="given-name"
                placeholder="Imię"
                aria-label="Imię"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                required
              />
              <input
                className={FIELD_CLASS}
                type="text"
                autoComplete="family-name"
                placeholder="Nazwisko"
                aria-label="Nazwisko"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                required
              />
            </div>
            <input
              className={FIELD_CLASS}
              type="tel"
              autoComplete="tel"
              placeholder="Numer telefonu"
              aria-label="Numer telefonu"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </div>
        )}

        <label className="block">
          <Label className="mb-2">E-mail</Label>
          <input
            className={FIELD_CLASS}
            type="email"
            autoComplete="email"
            placeholder="twoj@email.pl"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label className="block">
          <Label className="mb-2">Hasło</Label>
          <input
            className={FIELD_CLASS}
            type="password"
            autoComplete={
              mode === "signin" ? "current-password" : "new-password"
            }
            placeholder="Co najmniej 6 znaków"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
          />
        </label>

        {mode === "signup" && (
          <label className="flex items-start gap-3 text-[13px] leading-6 text-muted">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(event) => setAcceptTerms(event.target.checked)}
              required
              className="mt-1 h-4 w-4 shrink-0 accent-cta"
            />
            <span>
              Zapoznałem(-am) się z{" "}
              <a
                href={ROUTES.terms}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cta underline underline-offset-4"
              >
                regulaminem
              </a>{" "}
              i akceptuję go. Informacje o przetwarzaniu danych znajdziesz w{" "}
              <a
                href={ROUTES.privacy}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cta underline underline-offset-4"
              >
                polityce prywatności
              </a>
              .
            </span>
          </label>
        )}

        {authError && (
          <p role="alert" className="text-sm text-red-700">
            {authError}
          </p>
        )}

        <button
          className={buttonClass("primary", "md", "w-full")}
          disabled={authBusy}
          type="submit"
        >
          {authBusy
            ? "Proszę czekać..."
            : mode === "signin"
              ? "Zaloguj się"
              : "Zarejestruj się"}
          {!authBusy && <Arrow />}
        </button>
      </form>

      <p className="mt-4 text-[13px] leading-6 text-muted">
        Logowanie jest potrzebne do utworzenia i przeglądania rezerwacji.{" "}
        {mode === "signin"
          ? "Nie masz jeszcze konta? Wybierz „Utwórz konto”."
          : "Masz już konto? Wybierz „Zaloguj się”."}
      </p>
    </div>
  );
}
