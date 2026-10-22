/**
 * Contrôleurs des surplus (Harvest).
 *
 * Convention : un contrôleur lit la requête, valide les entrées, appelle Prisma
 * et renvoie la réponse. Les erreurs sont transmises à `next(err)` pour être
 * gérées par le middleware errorHandler (Express 4 ne capture pas les erreurs
 * des fonctions async tout seul).
 */
import type { RequestHandler } from "express";
import { prisma } from "../lib/prisma";
import { HttpError } from "../lib/httpError";
import { listHarvestsQuerySchema } from "../validators/harvest.schema";

/** Champs publics de l'agriculteur renvoyés avec un surplus (jamais le passwordHash !). */
const farmerPublicFields = {
  select: { id: true, firstName: true, lastName: true },
} as const;

/**
 * GET /api/harvests — liste des surplus. ✅ Déjà implémenté (version simple).
 *
 * Par défaut, seuls les surplus PUBLISHED sont renvoyés.
 */
export const listHarvests: RequestHandler = async (req, res, next) => {
  try {
    const query = listHarvestsQuerySchema.parse(req.query);

    // TODO: À implémenter par le développeur (GLAN-011) — filtres culture / dates.
    // TODO: À implémenter par le développeur (GLAN-013) — pagination.
    const harvests = await prisma.harvest.findMany({
      where: {
        status: query.status ?? "PUBLISHED",
        farmerId: query.farmerId,
      },
      include: { farmer: farmerPublicFields },
      orderBy: { availableFrom: "asc" },
    });

    res.json({ data: harvests, count: harvests.length });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/harvests/:id — détail d'un surplus.
 *
 * TODO: À implémenter par le développeur (GLAN-007)
 *  - Récupérer le surplus avec `prisma.harvest.findUnique` (+ farmer public).
 *  - Renvoyer 404 (`throw new HttpError(404, ...)`) s'il n'existe pas.
 */
export const getHarvest: RequestHandler = async (_req, _res, next) => {
  next(new HttpError(501, "Non implémenté (GLAN-007)"));
};

/**
 * POST /api/harvests — un agriculteur signale un surplus.
 *
 * TODO: À implémenter par le développeur (GLAN-009)
 *  - Valider le body avec `createHarvestSchema` (validators/harvest.schema.ts).
 *  - Associer le surplus à l'agriculteur connecté (`req.user.id`, cf. GLAN-008).
 *  - Renvoyer 201 + le surplus créé.
 */
export const createHarvest: RequestHandler = async (_req, _res, next) => {
  next(new HttpError(501, "Non implémenté (GLAN-009)"));
};

/**
 * PATCH /api/harvests/:id — modifier un surplus.
 *
 * TODO: À implémenter par le développeur (GLAN-014)
 *  - Seul l'agriculteur propriétaire (ou un ADMIN) peut modifier → sinon 403.
 *  - Valider le body avec `createHarvestSchema.partial()` (attention au .refine !).
 */
export const updateHarvest: RequestHandler = async (_req, _res, next) => {
  next(new HttpError(501, "Non implémenté (GLAN-014)"));
};

/**
 * DELETE /api/harvests/:id — supprimer un surplus.
 *
 * TODO: À implémenter par le développeur (GLAN-014) — même contrôle propriétaire, renvoyer 204.
 */
export const deleteHarvest: RequestHandler = async (_req, _res, next) => {
  next(new HttpError(501, "Non implémenté (GLAN-014)"));
};
