import { Router } from "express";
import { prisma } from "../db";
import { createOfferSchema } from "../schemas";

export const offersRouter = Router();

// Liste des offres ouvertes
offersRouter.get("/", async (_req, res, next) => {
  try {
    // TODO: À implémenter par le développeur (GLAN-006) : filtrer par distance (lat, lng, rayon en km) avec PostGIS
    // TODO: À implémenter par le développeur (GLAN-007) : pagination et filtre par produit
    const offers = await prisma.offer.findMany({
      where: { status: "OPEN" },
      orderBy: { createdAt: "desc" },
    });
    res.json(offers);
  } catch (err) {
    next(err);
  }
});

// Détail d'une offre
offersRouter.get("/:id", async (req, res, next) => {
  try {
    const offer = await prisma.offer.findUnique({ where: { id: req.params.id } });
    if (!offer) return res.status(404).json({ error: "Offre introuvable" });
    res.json(offer);
  } catch (err) {
    next(err);
  }
});

// Création d'une offre
offersRouter.post("/", async (req, res, next) => {
  try {
    const parsed = createOfferSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Données invalides", details: parsed.error.flatten() });
    }
    const offer = await prisma.offer.create({ data: parsed.data });
    res.status(201).json(offer);
  } catch (err) {
    next(err);
  }
});

// TODO: À implémenter par le développeur (GLAN-004) : PATCH /offers/:id (modifier) et DELETE /offers/:id (clôturer)
