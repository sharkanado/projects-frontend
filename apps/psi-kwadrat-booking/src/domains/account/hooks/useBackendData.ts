import { useState } from "react";
import { apiFetch } from "@/shared/api/client";
import type { HealthResponse, MeResponse } from "@/domains/account/types";

export function useBackendData() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [me, setMe] = useState<MeResponse["user"] | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [apiLoading, setApiLoading] = useState(false);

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
        error instanceof Error ? error.message : "Żądanie do API nie powiodło się",
      );
    } finally {
      setApiLoading(false);
    }
  }

  return { health, me, apiError, apiLoading, loadBackendData };
}
