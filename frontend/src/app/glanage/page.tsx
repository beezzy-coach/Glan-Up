import { HarvestCard } from "@/components/HarvestCard";
import { MockDataNotice } from "@/components/MockDataNotice";
import { MockMap } from "@/components/MockMap";
import { fetchHarvests } from "@/lib/api";

export const dynamic = "force-dynamic";

/** Recherche de glanage : filtres + carte + liste. */
export default async function GleaningSearchPage() {
  const { data: harvests, fromMock } = await fetchHarvests({ status: "PUBLISHED" });

  return (
    <>
      <h1>Trouver une collecte</h1>
      <MockDataNotice visible={fromMock} />

      {/*
        TODO: À implémenter par le développeur (GLAN-011)
        Rendre ces filtres fonctionnels : les transformer en paramètres d'URL
        (?crop=...&from=...) via un <form method="get">, les lire avec `searchParams`
        dans cette page, et les transmettre à fetchHarvests().
        TODO: À implémenter par le développeur (GLAN-017) — filtre "rayon autour de moi".
      */}
      <form className="filters" aria-label="Filtres de recherche">
        <label>
          Culture
          <input name="crop" placeholder="ex: Pommes de terre" disabled />
        </label>
        <label>
          À partir du
          <input type="date" name="from" disabled />
        </label>
        <label>
          Rayon
          <select name="radiusKm" disabled defaultValue="20">
            <option value="10">10 km</option>
            <option value="20">20 km</option>
            <option value="50">50 km</option>
          </select>
        </label>
        <button type="submit" className="btn" disabled>
          Filtrer
        </button>
      </form>

      <div className="search-layout">
        <MockMap harvests={harvests} />
        <section aria-label="Liste des collectes">
          <p className="muted">
            {harvests.length} collecte{harvests.length > 1 ? "s" : ""} disponible{harvests.length > 1 ? "s" : ""}
          </p>
          <div className="list">
            {harvests.map((h) => (
              <HarvestCard key={h.id} harvest={h} />
            ))}
          </div>
          {/* TODO: À implémenter par le développeur (GLAN-013) — pagination */}
        </section>
      </div>
    </>
  );
}
