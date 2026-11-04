import { useState, type FormEvent } from "react";
import { useAuth } from "@/domains/auth/useAuth";
import { apiFetch } from "@/shared/api/client";

export function useAuthForm() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  function toggleMode() {
    setMode((current) => (current === "signin" ? "signup" : "signin"));
    setAuthError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError(null);
    if (mode === "signup" && !acceptTerms) {
      setAuthError("Zaakceptuj regulamin, aby założyć konto.");
      return;
    }
    setAuthBusy(true);

    try {
      if (mode === "signin") {
        await signIn(email, password);
      } else {
        await signUp(email, password);
        await apiFetch("/api/users/register", {
          method: "POST",
          body: JSON.stringify({
            firstName,
            lastName,
            phone,
            termsAccepted: acceptTerms,
          }),
        });
      }
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : "Logowanie nie powiodło się",
      );
    } finally {
      setAuthBusy(false);
    }
  }

  return {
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
  };
}
