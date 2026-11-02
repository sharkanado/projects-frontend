import type { NextFunction, Request, Response } from "express";
import { getAuthedUser, requireAuth } from "./requireAuth.js";

function adminOnly(_req: Request, res: Response, next: NextFunction): void {
  if (!getAuthedUser(res).admin) {
    res.status(403).json({ error: "Brak uprawnień do panelu administratora." });
    return;
  }
  next();
}

/** Valid Firebase ID token AND the `admin` custom claim. Enforced server-side. */
export const requireAdmin = [requireAuth, adminOnly];
