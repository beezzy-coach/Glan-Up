/**
 * Données factices utilisées quand l'API n'est pas joignable
 * (ex: vous lancez uniquement le frontend avec `npm run dev`).
 */
import type { Harvest, PublicUser } from "@/types/harvest";

/** Agriculteur "connecté" simulé tant que l'authentification n'existe pas (GLAN-015). */
export const MOCK_CURRENT_FARMER: PublicUser = {
  id: "mock-farmer-marie",
  firstName: "Marie",
  lastName: "Dupont",
};

const now = Date.now();
const day = 24 * 60 * 60 * 1000;
const iso = (offsetDays: number) => new Date(now + offsetDays * day).toISOString();

export const MOCK_HARVESTS: Harvest[] = [
  {
    id: "mock-1",
    title: "Pommes de terre restées après récolte mécanique",
    crop: "Pommes de terre",
    description: "Environ 2 rangs non ramassés par la machine.",
    estimatedQuantity: 800,
    unit: "KG",
    latitude: 50.6011,
    longitude: 3.1532,
    address: null,
    city: "Villeneuve-d'Ascq",
    availableFrom: iso(1),
    availableUntil: iso(7),
    maxGleaners: 15,
    accessConditions: "Bottes conseillées.",
    status: "PUBLISHED",
    farmerId: MOCK_CURRENT_FARMER.id,
    farmer: MOCK_CURRENT_FARMER,
    createdAt: iso(-2),
    updatedAt: iso(-2),
  },
  {
    id: "mock-2",
    title: "Courgettes trop grosses pour la vente",
    crop: "Courgettes",
    description: null,
    estimatedQuantity: 40,
    unit: "CRATE",
    latitude: 50.6532,
    longitude: 2.9811,
    address: null,
    city: "Lomme",
    availableFrom: iso(0),
    availableUntil: iso(3),
    maxGleaners: 6,
    accessConditions: "Apporter vos cagettes.",
    status: "PUBLISHED",
    farmerId: MOCK_CURRENT_FARMER.id,
    farmer: MOCK_CURRENT_FARMER,
    createdAt: iso(-1),
    updatedAt: iso(-1),
  },
  {
    id: "mock-3",
    title: "Fin de saison — carottes",
    crop: "Carottes",
    description: null,
    estimatedQuantity: 1.2,
    unit: "TONNE",
    latitude: 50.5689,
    longitude: 3.0402,
    address: null,
    city: "Seclin",
    availableFrom: iso(5),
    availableUntil: iso(12),
    maxGleaners: 20,
    accessConditions: null,
    status: "PUBLISHED",
    farmerId: "mock-farmer-paul",
    farmer: { id: "mock-farmer-paul", firstName: "Paul", lastName: "Martin" },
    createdAt: iso(-3),
    updatedAt: iso(-3),
  },
];
