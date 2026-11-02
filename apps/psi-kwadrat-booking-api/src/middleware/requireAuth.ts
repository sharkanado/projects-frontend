import type { NextFunction, Request, Response } from "express";
import { getAdminAuth, getFirebaseStatus } from "../firebase.js";
import type { AuthedUser } from "../types.js";

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const firebase = getFirebaseStatus();

  if (!firebase.configured) {
    res.status(503).json({
      error: firebase.error ?? "Firebase is not configured",
    });
    return;
  }

  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    res.status(401).json({ error: "Missing Authorization bearer token" });
    return;
  }

  try {
    const decoded = await getAdminAuth().verifyIdToken(token);
    const user: AuthedUser = {
      uid: decoded.uid,
      email: decoded.email ?? null,
      admin: decoded.admin === true,
    };
    res.locals.user = user;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired Firebase ID token" });
  }
}

export function getAuthedUser(res: Response): AuthedUser {
  return res.locals.user as AuthedUser;
}
