import { HarvestCard } from "@/components/HarvestCard";
import { MockDataNotice } from "@/components/MockDataNotice";
import { fetchHarvests } from "@/lib/api";
import { MOCK_CURRENT_FARMER } from "@/lib/mockData";

export const dynamic = "force-dynamic";

/**
 * Tableau de bord de l'agriculteur.
 *
 * ⚠️ Sans authentification, on SIMULE l'agriculteur connecté : c'est
 * l'agriculteur du premier surplus renvoyé par l'API.
 * TODO: À implémenter par le développeur (GLAN-015) — utiliser l'utilisateur
 * réellement connecté, rediriger vers /connexion sinon, et afficher aussi
 * ses brouillons (status=DRAFT).
 */
export default async function FarmerDashboardPage() {
  const { data: published, fromMock } = await fetchHarvests({ status: "PUBLISHED" });
  const farmer = published[0]?.farmer ?? MOCK_CURRENT_FARMER;
  const myHarvests = published.filter((h) => h.farmerId === farmer.id);

  const totalSlots = myHarvests.reduce((sum, h) => sum + h.maxGleaners, 0);

  return (
    <>
      <div className="dashboard-header">
        <h1>Bonjour {farmer.firstName} 👋</h1>
        {/* TODO: À implémenter par le développeur (GLAN-010) — ouvrir le formulaire "Signaler un surplus" */}
        <button type="button" className="btn" disabled title="À implémenter : GLAN-010">
          ➕ Signaler un surplus
        </button>
      </div>
      <MockDataNotice visible={fromMock} />

      <section className="stats" aria-label="Statistiques">
        <div className="card">
          <div className="stat-value">{myHarvests.length}</div>
          <div className="muted">surplus publiés</div>
        </div>
        <div className="card">
          <div className="stat-value">{totalSlots}</div>
          <div className="muted">places de glanage proposées</div>
        </div>
        <div className="card">
          {/* TODO: À implémenter par le développeur (GLAN-018) — nombre réel d'inscrits */}
          <div className="stat-value">—</div>
          <div className="muted">glaneurs inscrits</div>
        </div>
      </section>

      <h2>Mes surplus</h2>
      {myHarvests.length === 0 ? (
        <p className="muted">Vous n&apos;avez encore rien signalé.</p>
      ) : (
        <div className="grid">
          {myHarvests.map((h) => (
            // TODO: À implémenter par le développeur (GLAN-014) — boutons Modifier / Clôturer / Supprimer
            <HarvestCard key={h.id} harvest={h} showStatus />
          ))}
        </div>
      )}
    </>
  );
}
