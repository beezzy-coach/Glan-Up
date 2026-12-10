/**
 * Client HTTP minimal vers l'API Glan'Up.
 *
 * - Côté serveur (Server Components), dans Docker, l'API est joignable via
 *   `http://backend:4000` (API_URL_INTERNAL) et non via localhost.
 * - Côté navigateur, on utilise NEXT_PUBLIC_API_URL.
 */
import type { Harvest, HarvestStatus, ListResponse } from "@/types/harvest";
import { MOCK_HARVESTS } from "./mockData";

const API_URL =
  typeof window === "undefined"
    ? (process.env.API_URL_INTERNAL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000")
    : (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000");

/** Version de démonstration en ligne (GitHub Pages) : pas d'API, uniquement des données factices. */
export const DEMO = process.env.NEXT_PUBLIC_DEMO === "true";

export interface HarvestFilters {
  status?: HarvestStatus;
  farmerId?: string;
  // TODO: À implémenter par le développeur (GLAN-011) — crop, from, to
  // TODO: À implémenter par le développeur (GLAN-017) — lat, lng, radiusKm
}

/** Résultat enrichi d'un indicateur : les données viennent-elles des mocks ? */
export interface FetchResult<T> {
  data: T;
  fromMock: boolean;
}

/**
 * Récupère la liste des surplus.
 * En cas d'API injoignable, renvoie les données factices pour que l'UI reste utilisable.
 */
export async function fetchHarvests(filters: HarvestFilters = {}): Promise<FetchResult<Harvest[]>> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }

  try {
    if (DEMO) throw new Error("Version de démonstration : pas d'API");
    const res = await fetch(`${API_URL}/api/harvests?${params}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as ListResponse<Harvest>;
    return { data: body.data, fromMock: false };
  } catch (err) {
    if (!DEMO) console.warn(`[api] API injoignable (${API_URL}), utilisation des données factices.`, err);
    const data = MOCK_HARVESTS.filter(
      (h) =>
        (!filters.status || h.status === filters.status) &&
        (!filters.farmerId || h.farmerId === filters.farmerId),
    );
    return { data, fromMock: true };
  }
}

// TODO: À implémenter par le développeur (GLAN-012) — fetchHarvest(id) pour la page détail.
// TODO: À implémenter par le développeur (GLAN-010) — createHarvest(input, token).
// TODO: À implémenter par le développeur (GLAN-015) — login(email, password) → { token, user }.
