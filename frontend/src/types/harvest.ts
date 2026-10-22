/**
 * Types partagés côté frontend.
 *
 * Ils reflètent le JSON renvoyé par l'API (cf. backend/prisma/schema.prisma).
 * Attention : les dates arrivent en chaînes ISO 8601, pas en objets Date.
 */

export type Role = "FARMER" | "GLEANER" | "ADMIN";

export type HarvestStatus = "DRAFT" | "PUBLISHED" | "FULL" | "CLOSED";

export type QuantityUnit = "KG" | "TONNE" | "CRATE";

/** Version publique d'un utilisateur (jamais d'email ni de mot de passe). */
export interface PublicUser {
  id: string;
  firstName: string;
  lastName: string;
}

export interface Harvest {
  id: string;
  title: string;
  crop: string;
  description: string | null;
  estimatedQuantity: number;
  unit: QuantityUnit;
  latitude: number;
  longitude: number;
  address: string | null;
  city: string;
  availableFrom: string;
  availableUntil: string;
  maxGleaners: number;
  accessConditions: string | null;
  status: HarvestStatus;
  farmerId: string;
  farmer?: PublicUser;
  createdAt: string;
  updatedAt: string;
}

/** Forme générique des réponses de liste de l'API. */
export interface ListResponse<T> {
  data: T[];
  count: number;
}
