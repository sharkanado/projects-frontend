import { getFirebaseAuth } from "@/shared/firebase/client";

export class ApiError extends Error {
  status: number;
  /** Parsed JSON body of the error response, if any. */
  data: unknown;

  constructor(status: number, message: string, data: unknown = null) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  const user = getFirebaseAuth().currentUser;

  if (user) {
    headers.set("Authorization", `Bearer ${await user.getIdToken()}`);
  }

  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(path, { ...init, headers });
  const data: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      data &&
      typeof data === "object" &&
      "error" in data &&
      typeof data.error === "string"
        ? data.error
        : `Request failed (${response.status})`;
    throw new ApiError(response.status, message, data);
  }

  return data as T;
}
