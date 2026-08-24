import { useState, type FormEvent } from "react";
import { useAuth } from "./auth/AuthProvider";
import { apiFetch } from "./lib/api";

type FirebaseStatus = {
  configured: boolean;
  projectId: string | null;
  error: string | null;
};

type HealthResponse = {
  ok: boolean;
  service: string;
  firebase: FirebaseStatus;
};

type UserProfile = {
  firstName: string;
  lastName: string;
  phone: string;
};

type MeResponse = {
  user: {
    uid: string;
    email: string | null;
    profile: UserProfile | null;
  };
};

type Service = {
  id: string;
  name?: string;
  duration_minutes?: number;
  price?: number;
};

export default function App() {
  const { configured, user, loading, signIn, signUp, logOut } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [me, setMe] = useState<MeResponse["user"] | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [apiLoading, setApiLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError(null);
    setAuthBusy(true);

    try {
      if (mode === "signin") {
        await signIn(email, password);
      } else {
        await signUp(email, password);
        await apiFetch("/api/users/register", {
          method: "POST",
          body: JSON.stringify({ firstName, lastName, phone }),
        });
      }
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Auth failed");
    } finally {
      setAuthBusy(false);
    }
  }

  async function loadBackendData() {
    setApiLoading(true);
    setApiError(null);

    try {
      const [healthData, meData] = await Promise.all([
        apiFetch<HealthResponse>("/api/health"),
        apiFetch<MeResponse>("/api/me"),
      ]);
      setHealth(healthData);
      setMe(meData.user);
    } catch (error) {
      setApiError(
        error instanceof Error ? error.message : "API request failed",
      );
    } finally {
      setApiLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
      <p className="text-sm font-medium tracking-wide text-amber-800 uppercase">
        Psi Kwadrat
      </p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Booking</h1>
      <p className="mt-4 max-w-xl text-lg text-stone-700">
        Sign in with Firebase Auth. The React app talks only to Express; Express
        verifies your ID token and reads Firestore.
      </p>

      {!configured && (
        <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
            Firebase Auth
          </h2>
          <p className="mt-3 text-stone-700">
            Copy <code>.env.example</code> to <code>.env</code> in{" "}
            <code>apps/psi-kwadrat-booking</code> and add the web app keys.
            Enable Email/Password in Firebase Authentication.
          </p>
        </section>
      )}

      {configured && loading && (
        <p className="mt-10 text-stone-600">Checking session...</p>
      )}

      {configured && !loading && !user && (
        <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
            {mode === "signin" ? "Sign in" : "Create account"}
          </h2>
          <form className="mt-4 flex flex-col gap-3" onSubmit={handleSubmit}>
            {mode === "signup" && (
              <>
                <div className="flex gap-3">
                  <input
                    className="w-1/2 rounded-lg border border-stone-300 px-3 py-2"
                    type="text"
                    autoComplete="given-name"
                    placeholder="First name"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    required
                  />
                  <input
                    className="w-1/2 rounded-lg border border-stone-300 px-3 py-2"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Last name"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    required
                  />
                </div>
                <input
                  className="rounded-lg border border-stone-300 px-3 py-2"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Phone number"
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
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <input
              className="rounded-lg border border-stone-300 px-3 py-2"
              type="password"
              autoComplete={
                mode === "signin" ? "current-password" : "new-password"
              }
              placeholder="Password"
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
                ? "Please wait..."
                : mode === "signin"
                  ? "Sign in"
                  : "Sign up"}
            </button>
          </form>
          <button
            className="mt-3 text-sm text-stone-600 underline"
            type="button"
            onClick={() => {
              setMode(mode === "signin" ? "signup" : "signin");
              setAuthError(null);
            }}
          >
            {mode === "signin"
              ? "Need an account? Sign up"
              : "Already have an account? Sign in"}
          </button>
        </section>
      )}

      {configured && user && (
        <section className="mt-10 space-y-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
              Signed in
            </h2>
            <p className="mt-3">{user.email}</p>
            <div className="mt-4 flex gap-3">
              <button
                className="rounded-lg bg-stone-900 px-4 py-2 font-medium text-white disabled:opacity-60"
                disabled={apiLoading}
                type="button"
                onClick={() => void loadBackendData()}
              >
                {apiLoading ? "Loading..." : "Load data from API"}
              </button>
              <button
                className="rounded-lg border border-stone-300 px-4 py-2"
                type="button"
                onClick={() => void logOut()}
              >
                Sign out
              </button>
            </div>
            {apiError && (
              <p className="mt-3 text-sm text-red-700">{apiError}</p>
            )}
          </div>

          {me && (
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
                /api/me
              </h2>
              <p className="mt-3 text-stone-700">uid: {me.uid}</p>
              <p className="text-stone-700">email: {me.email ?? "none"}</p>
              {me.profile ? (
                <>
                  <p className="text-stone-700">
                    name: {me.profile.firstName} {me.profile.lastName}
                  </p>
                  <p className="text-stone-700">phone: {me.profile.phone}</p>
                </>
              ) : (
                <p className="text-stone-600">No profile document yet.</p>
              )}
              {health && (
                <p className="mt-2 text-stone-600">
                  Backend Firebase:{" "}
                  {health.firebase.configured
                    ? `connected (${health.firebase.projectId})`
                    : (health.firebase.error ?? "not configured")}
                </p>
              )}
            </div>
          )}
        </section>
      )}
    </main>
  );
}
