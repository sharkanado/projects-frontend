// Grants (or removes) the `admin` custom claim for an existing account.
//
//   pnpm --filter psi-kwadrat-booking-api set-admin owner@example.com
//   pnpm --filter psi-kwadrat-booking-api set-admin owner@example.com --remove
//
// The person must have created an account on the site first, and has to sign
// out and in again for the new permission to appear.
import "dotenv/config";
import { getAdminAuth } from "../src/firebase.js";

const [email, flag] = process.argv.slice(2);

if (!email || (flag && flag !== "--remove")) {
  console.error("Usage: set-admin <email> [--remove]");
  process.exit(1);
}

const auth = getAdminAuth();
const user = await auth.getUserByEmail(email);
const makeAdmin = flag !== "--remove";

await auth.setCustomUserClaims(user.uid, {
  ...user.customClaims,
  admin: makeAdmin,
});

console.log(
  `${makeAdmin ? "Granted" : "Removed"} admin for ${email} (uid ${user.uid}). They must sign out and in again.`,
);
