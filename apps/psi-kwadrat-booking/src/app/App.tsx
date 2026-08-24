import { Navigate, Route, Routes } from "react-router-dom";
import { AuthForm, FirebaseSetupNotice, useAuth } from "@/domains/auth";
import { AccountPage } from "@/domains/account";
import { BookingPage } from "@/domains/booking";
import { BookingsPage } from "@/domains/bookings";
import { AppShell } from "@/shared/layout";
import { useAppNavigation, APP_ROUTES } from "@/app/useAppNavigation";

export default function App() {
  const { configured, user, loading } = useAuth();
  const { navItems } = useAppNavigation();

  const authenticated = configured && !loading && !!user;

  return (
    <AppShell navItems={navItems}>
      <main className="mx-auto flex w-full max-w-5xl flex-col px-6 py-8">
        {!authenticated && (
          <>
            <h1 className="text-4xl font-semibold tracking-tight">Rezerwacje</h1>
            <p className="mt-4 max-w-xl text-lg text-stone-700">
              Zaloguj się przez Firebase Auth. Aplikacja React komunikuje się
              wyłącznie z Express — Express weryfikuje Twój token i odczytuje
              dane z Firestore.
            </p>
          </>
        )}

        {!configured && <FirebaseSetupNotice />}
        {configured && loading && (
          <p className="mt-10 text-stone-600">Sprawdzanie sesji...</p>
        )}
        {configured && !loading && !user && <AuthForm />}

        {authenticated && (
          <Routes>
            <Route path={APP_ROUTES.zarezerwuj} element={<BookingPage />} />
            <Route path={APP_ROUTES.rezerwacje} element={<BookingsPage />} />
            <Route path={APP_ROUTES.dane} element={<AccountPage />} />
            <Route path="*" element={<Navigate to={APP_ROUTES.zarezerwuj} replace />} />
          </Routes>
        )}
      </main>
    </AppShell>
  );
}
