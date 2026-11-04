import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

let app: App | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;

/**
 * Server-only variables, read from the environment at runtime. Never use
 * `import.meta.env` for these: the bundler would inline them into the build.
 * In `astro dev` they are loaded from .env by astro.config.mjs.
 */
function readEnv(name: string): string | undefined {
  return process.env[name];
}

function getRequiredEnv(name: string): string {
  const value = readEnv(name);
  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

export function initFirebase(): { app: App; db: Firestore; auth: Auth } {
  if (app && db && auth) {
    return { app, db, auth };
  }

  const projectId = getRequiredEnv("FIREBASE_PROJECT_ID");
  const clientEmail = getRequiredEnv("FIREBASE_CLIENT_EMAIL");
  const privateKey = getRequiredEnv("FIREBASE_PRIVATE_KEY").replace(
    /\\n/g,
    "\n",
  );

  app =
    getApps()[0] ??
    initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });

  db = getFirestore(app);
  auth = getAuth(app);
  return { app, db, auth };
}

export function getFirebaseStatus(): {
  configured: boolean;
  projectId: string | null;
  error: string | null;
} {
  const projectId = readEnv("FIREBASE_PROJECT_ID") ?? null;
  const hasCredentials = Boolean(
    readEnv("FIREBASE_CLIENT_EMAIL") && readEnv("FIREBASE_PRIVATE_KEY"),
  );

  if (!projectId || !hasCredentials) {
    return {
      configured: false,
      projectId,
      error:
        "Firebase Admin not configured. Copy .env.example to .env and add service account credentials.",
    };
  }

  try {
    initFirebase();
    return { configured: true, projectId, error: null };
  } catch (error) {
    return {
      configured: false,
      projectId,
      error: error instanceof Error ? error.message : "Firebase init failed",
    };
  }
}

export function getDb(): Firestore {
  return initFirebase().db;
}

export function getAdminAuth(): Auth {
  return initFirebase().auth;
}
