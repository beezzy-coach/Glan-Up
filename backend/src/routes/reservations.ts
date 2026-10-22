import { Router } from "express";

export const reservationsRouter = Router();

// TODO: À implémenter par le développeur (GLAN-003) : POST /offers/:id/reservations
// Un glaneur réserve un créneau sur une offre (une seule réservation par glaneur et par offre).

// TODO: À implémenter par le développeur (GLAN-005) : PATCH /reservations/:id
// L'agriculteur confirme ou refuse une réservation, le glaneur peut l'annuler.

reservationsRouter.get("/", (_req, res) => {
  res.status(501).json({ error: "Non implémenté (GLAN-003)" });
});
