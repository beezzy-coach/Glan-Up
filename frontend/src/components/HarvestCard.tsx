import type { Harvest } from "@/types/harvest";
import { formatDateRange, formatQuantity, STATUS_LABELS } from "@/lib/format";

interface HarvestCardProps {
  harvest: Harvest;
  /** Affiche le statut (utile dans le tableau de bord agriculteur). */
  showStatus?: boolean;
}

/**
 * Carte résumant un surplus.
 *
 * TODO: À implémenter par le développeur (GLAN-012) — rendre la carte cliquable
 * vers la page détail `/glanage/[id]`.
 */
export function HarvestCard({ harvest, showStatus = false }: HarvestCardProps) {
  return (
    <article className="card">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
        <span className="badge">{harvest.crop}</span>
        {/* TODO: À implémenter par le développeur (GLAN-004) — remplacer par <StatusBadge status=... /> coloré */}
        {showStatus && <span className="muted">{STATUS_LABELS[harvest.status]}</span>}
      </div>
      <h3>{harvest.title}</h3>
      <p className="muted" style={{ margin: 0 }}>
        📍 {harvest.city} · ⚖️ {formatQuantity(harvest.estimatedQuantity, harvest.unit)}
      </p>
      <p className="muted" style={{ margin: 0 }}>
        📅 {formatDateRange(harvest.availableFrom, harvest.availableUntil)} · 👥 {harvest.maxGleaners} places
      </p>
      {harvest.farmer && (
        <p className="muted" style={{ margin: "6px 0 0" }}>
          🧑‍🌾 {harvest.farmer.firstName} {harvest.farmer.lastName}
        </p>
      )}
    </article>
  );
}
