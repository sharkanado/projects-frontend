import { useEffect, useState } from "react";
import { apiFetch } from "@/shared/api/client";
import type { MeResponse, UserProfile } from "@/domains/account/types";

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    apiFetch<MeResponse>("/api/me")
      .then((data) => {
        if (!cancelled) {
          setProfile(data.user.profile);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Nie udało się wczytać danych konta.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { profile, loading, error };
}
