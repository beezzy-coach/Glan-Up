import { z } from "zod";

export const createOfferSchema = z
  .object({
    title: z.string().min(3).max(120),
    description: z.string().max(1000).optional(),
    product: z.string().min(2).max(80),
    quantityKg: z.number().positive().optional(),
    address: z.string().min(5),
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    availableFrom: z.coerce.date(),
    availableUntil: z.coerce.date(),
    farmerId: z.string().uuid(), // TODO: À implémenter par le développeur (GLAN-001) : à remplacer par l'utilisateur authentifié
  })
  .refine((o) => o.availableUntil > o.availableFrom, {
    message: "availableUntil doit être postérieure à availableFrom",
    path: ["availableUntil"],
  });

export type CreateOfferInput = z.infer<typeof createOfferSchema>;
