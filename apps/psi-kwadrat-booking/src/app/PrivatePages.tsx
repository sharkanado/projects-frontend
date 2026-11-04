import { AccountPage } from "@/domains/account";
import { AdminPage } from "@/domains/admin";
import { BookingPage } from "@/domains/booking";
import { BookingsPage } from "@/domains/bookings";
import { RequireAdmin } from "@/app/RequireAdmin";
import { RequireAuth } from "@/app/RequireAuth";

// Logged-in pages. Each is its own island: the session is checked in the
// browser (Firebase Auth), and the API checks it again on every request.

export function PrivateBooking() {
  return (
    <RequireAuth>
      <BookingPage />
    </RequireAuth>
  );
}

export function PrivateBookings() {
  return (
    <RequireAuth>
      <BookingsPage />
    </RequireAuth>
  );
}

export function PrivateAccount() {
  return (
    <RequireAuth>
      <AccountPage />
    </RequireAuth>
  );
}

/** `section` is the part of the URL after /admin, e.g. "klienci/abc123". */
export function PrivateAdmin({ section }: { section: string }) {
  return (
    <RequireAuth>
      <RequireAdmin>
        <AdminPage section={section} />
      </RequireAdmin>
    </RequireAuth>
  );
}
