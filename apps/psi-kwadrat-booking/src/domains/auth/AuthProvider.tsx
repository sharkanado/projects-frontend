import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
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

type AuthContextValue = {
  configured: boolean;
  user: User | null;
  /** True when the account has the `admin` custom claim (UI hint only; the API enforces it). */
  isAdmin: boolean;
  loading: boolean;
  /** Re-reads the account permissions from the server (after an admin grant). */
  refreshPermissions: () => Promise<boolean>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const configured = isFirebaseAuthConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(configured);

  useEffect(() => {
    if (!configured) {
      return;
    }

    return onAuthStateChanged(getFirebaseAuth(), (nextUser) => {
      void (async () => {
        let admin = false;
        if (nextUser) {
          try {
            admin = (await nextUser.getIdTokenResult()).claims.admin === true;
          } catch {
            admin = false;
          }
        }
        setUser(nextUser);
        setIsAdmin(admin);
        setLoading(false);
      })();
    });
  }, [configured]);

  const value = useMemo<AuthContextValue>(
    () => ({
      configured,
      user,
      isAdmin,
      loading,
      async refreshPermissions() {
        const current = getFirebaseAuth().currentUser;
        if (!current) {
          return false;
        }
        await current.getIdToken(true);
        const admin = (await current.getIdTokenResult()).claims.admin === true;
        setIsAdmin(admin);
        return admin;
      },
      async signIn(email, password) {
        await signInWithEmailAndPassword(getFirebaseAuth(), email, password);
      },
      async signUp(email, password) {
        await createUserWithEmailAndPassword(
          getFirebaseAuth(),
          email,
          password,
        );
      },
      async logOut() {
        await signOut(getFirebaseAuth());
      },
    }),
    [configured, isAdmin, loading, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
