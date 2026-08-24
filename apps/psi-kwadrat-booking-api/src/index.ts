import "dotenv/config";
import cors from "cors";
import express from "express";
import { getDb, getFirebaseStatus } from "./firebase.js";
import { getAuthedUser, requireAuth } from "./middleware/requireAuth.js";

const app = express();
const port = Number(process.env.PORT) || 4000;

app.use(
  cors({
    origin: "http://localhost:3002",
  }),
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  const firebase = getFirebaseStatus();

  res.json({
    ok: true,
    service: "psi-kwadrat-booking-api",
    firebase,
  });
});

app.get("/api/me", requireAuth, (_req, res) => {
  res.json({ user: getAuthedUser(res) });
});

app.get("/api/services", requireAuth, async (_req, res) => {
  try {
    const snapshot = await getDb().collection("services").orderBy("name").get();
    const services = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json({ services });
  } catch (error) {
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to load services",
      services: [],
    });
  }
});

app.listen(port, () => {
  const firebase = getFirebaseStatus();
  console.log(`psi-kwadrat-booking-api listening on http://localhost:${port}`);
  console.log(
    firebase.configured
      ? `Firebase connected (project: ${firebase.projectId})`
      : `Firebase not configured: ${firebase.error}`,
  );
});
