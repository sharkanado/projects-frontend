import { useMemo, useSyncExternalStore } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import {
  getFirebaseAuth,
  isFirebaseAuthConfigured,
} from "@/shared/firebase/client";

type AuthState = {
  configured: boolean;
  user: User | null;
  /** True when the account has the `admin` custom claim (UI hint only; the API enforces it). */
  isAdmin: boolean;
  loading: boolean;
};

type AuthActions = {
  /** Re-reads the account permissions from the server (after an admin grant). */
  refreshPermissions: () => Promise<boolean>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
};

export type AuthValue = AuthState & AuthActions;

// The session lives in a module-level store (not a React context) because the
// header and the page content are separate Astro islands: they are different
// React roots and cannot share a provider, but they do share this module.
const configured = isFirebaseAuthConfigured();
const INITIAL: AuthState = {
  configured,
  user: null,
  isAdmin: false,
  loading: configured,
};

let state: AuthState = INITIAL;
let listening = false;
const listeners = new Set<() => void>();

function setState(next: AuthState) {
  state = next;
  listeners.forEach((listener) => listener());
}

async function readAdminClaim(user: User | null): Promise<boolean> {
  if (!user) {
    return false;
  }
  try {
    return (await user.getIdTokenResult()).claims.admin === true;
  } catch {
    return false;
  }
}

function startListening() {
  if (listening || !configured) {
    return;
  }
  listening = true;
  onAuthStateChanged(getFirebaseAuth(), (user) => {
    void readAdminClaim(user).then((isAdmin) =>
      setState({ configured, user, isAdmin, loading: false }),
    );
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  startListening();
  return () => {
    listeners.delete(listener);
  };
}

const actions: AuthActions = {
  async refreshPermissions() {
    const current = getFirebaseAuth().currentUser;
    if (!current) {
      return false;
    }
    await current.getIdToken(true);
    const isAdmin = await readAdminClaim(current);
    setState({ ...state, isAdmin });
    return isAdmin;
  },
  async signIn(email, password) {
    await signInWithEmailAndPassword(getFirebaseAuth(), email, password);
  },
  async signUp(email, password) {
    await createUserWithEmailAndPassword(getFirebaseAuth(), email, password);
  },
  async logOut() {
    await signOut(getFirebaseAuth());
  },
};

export function useAuth(): AuthValue {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL,
  );
  return useMemo(() => ({ ...snapshot, ...actions }), [snapshot]);
}
