/**
 * Construction de l'application Express.
 *
 * Séparée de `index.ts` (qui ne fait que `listen`) pour pouvoir tester l'app
 * avec supertest sans ouvrir de port réseau.
 */
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env";
import { healthRouter } from "./routes/health.routes";
import { harvestRouter } from "./routes/harvest.routes";
import { authRouter } from "./routes/auth.routes";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler";

export function createApp() {
  const app = express();

  // --- Middlewares globaux ---
  app.use(helmet()); // en-têtes HTTP de sécurité
  app.use(cors({ origin: env.CORS_ORIGIN }));
  app.use(express.json({ limit: "100kb" }));

  // --- Routes ---
  app.use("/health", healthRouter);
  app.use("/api/auth", authRouter);
  app.use("/api/harvests", harvestRouter);
  // TODO: À implémenter par le développeur (GLAN-018) — app.use("/api/bookings", bookingRouter);

  // --- Fin de chaîne ---
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
