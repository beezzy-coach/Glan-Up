import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import { offersRouter } from "./routes/offers";
import { reservationsRouter } from "./routes/reservations";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/offers", offersRouter);
  app.use("/reservations", reservationsRouter);

  // TODO: À implémenter par le développeur (GLAN-001) : authentification (inscription / connexion, JWT)

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(500).json({ error: "Erreur interne" });
  });

  return app;
}
