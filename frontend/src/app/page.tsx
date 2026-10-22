import Link from "next/link";
import { HarvestCard } from "@/components/HarvestCard";
import { MockDataNotice } from "@/components/MockDataNotice";
import { fetchHarvests } from "@/lib/api";

// Page rendue à chaque requête (les surplus changent souvent)
export const dynamic = "force-dynamic";

/** Page d'accueil : présentation + derniers surplus publiés. */
export default async function HomePage() {
  const { data: harvests, fromMock } = await fetchHarvests({ status: "PUBLISHED" });
  const latest = harvests.slice(0, 3);

  return (
    <>
      <section className="hero">
        <h1>Les surplus des champs, à portée de panier</h1>
        <p>
          Des agriculteurs signalent ce qui reste après la récolte. Des glaneurs viennent le ramasser. Moins de
          gaspillage, plus de liens.
        </p>
        <div className="actions">
          <Link href="/glanage" className="btn">
            🧺 Je veux glaner
          </Link>
          <Link href="/agriculteur" className="btn btn-secondary">
            🚜 Je suis agriculteur
          </Link>
        </div>
      </section>

      <section aria-labelledby="how">
        <h2 id="how">Comment ça marche ?</h2>
        <div className="grid">
          <div className="card">
            <h3>1. Signalement</h3>
            <p className="muted">L&apos;agriculteur indique la culture, la quantité, la parcelle et les dates.</p>
          </div>
          <div className="card">
            <h3>2. Inscription</h3>
            <p className="muted">Le glaneur trouve une collecte près de chez lui et réserve sa place.</p>
          </div>
          <div className="card">
            <h3>3. Glanage</h3>
            <p className="muted">Rendez-vous au champ, dans le respect des consignes de l&apos;exploitant.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="latest" style={{ marginTop: 32 }}>
        <h2 id="latest">Derniers surplus signalés</h2>
        <MockDataNotice visible={fromMock} />
        {latest.length === 0 ? (
          <p className="muted">Aucun surplus pour le moment.</p>
        ) : (
          <div className="grid">
            {latest.map((h) => (
              <HarvestCard key={h.id} harvest={h} />
            ))}
          </div>
        )}
      </section>
      {/* TODO: À implémenter par le développeur (GLAN-022) — section "Chiffres clés" (kg sauvés, collectes...) */}
    </>
  );
}
