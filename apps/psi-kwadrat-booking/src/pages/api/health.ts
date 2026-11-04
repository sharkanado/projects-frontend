import type { APIRoute } from "astro";
import { getFirebaseStatus } from "@/server/firebase";
import { json } from "@/server/http";

export const GET: APIRoute = () =>
  json({
    ok: true,
    service: "psi-kwadrat-booking",
    firebase: getFirebaseStatus(),
  });
