/**
 * Schémas de validation (zod) pour les surplus.
 *
 * Ils sont fournis pour vous guider : utilisez-les dans les contrôleurs avec
 * `createHarvestSchema.parse(req.body)` — une ZodError sera transformée en 400
 * par le middleware errorHandler.
 */
import { z } from "zod";

export const createHarvestSchema = z
  .object({
    title: z.string().trim().min(5, "Le titre doit faire au moins 5 caractères").max(120),
    crop: z.string().trim().min(2).max(60),
    description: z.string().trim().max(2000).optional(),
    estimatedQuantity: z.number().positive(),
    unit: z.enum(["KG", "TONNE", "CRATE"]).default("KG"),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    address: z.string().trim().max(200).optional(),
    city: z.string().trim().min(2).max(100),
    availableFrom: z.coerce.date(),
    availableUntil: z.coerce.date(),
    maxGleaners: z.number().int().min(1).max(200).default(10),
    accessConditions: z.string().trim().max(1000).optional(),
    status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  })
  .refine((h) => h.availableUntil >= h.availableFrom, {
    message: "La date de fin doit être postérieure à la date de début",
    path: ["availableUntil"],
  });

export type CreateHarvestInput = z.infer<typeof createHarvestSchema>;

/**
 * Paramètres de recherche de GET /api/harvests.
 *
 * TODO: À implémenter par le développeur (GLAN-011) — ajouter `crop`, `from`, `to`.
 * TODO: À implémenter par le développeur (GLAN-013) — ajouter `page`, `pageSize`.
 * TODO: À implémenter par le développeur (GLAN-017) — ajouter `lat`, `lng`, `radiusKm`.
 */
export const listHarvestsQuerySchema = z.object({
  status: z.enum(["DRAFT", "PUBLISHED", "FULL", "CLOSED"]).optional(),
  farmerId: z.string().optional(),
});
