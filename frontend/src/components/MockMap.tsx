import type { Harvest } from "@/types/harvest";

interface MockMapProps {
  harvests: Harvest[];
}

/** Marge ajoutée autour des points pour qu'aucun pin ne soit collé au bord. */
const PADDING_RATIO = 0.15;

/**
 * Carte SIMULÉE : un fond quadrillé sur lequel on place des pins en fonction
 * de leur latitude / longitude, ramenées à des pourcentages de la zone affichée.
 *
 * Ça permet d'avoir un rendu visuel sans dépendance externe ni clé d'API.
 *
 * TODO: À implémenter par le développeur (GLAN-016) — remplacer par une vraie carte
 * (react-leaflet + tuiles OpenStreetMap), avec popup au clic sur un pin.
 * Attention : Leaflet manipule `window`, il faudra un composant client chargé
 * avec `next/dynamic` et `ssr: false`.
 */
export function MockMap({ harvests }: MockMapProps) {
  if (harvests.length === 0) {
    return (
      <div className="mock-map" role="img" aria-label="Carte vide">
        <span className="watermark">Aucun surplus à afficher</span>
      </div>
    );
  }

  // Boîte englobante (bounding box) des points
  const lats = harvests.map((h) => h.latitude);
  const lngs = harvests.map((h) => h.longitude);
  const latSpan = Math.max(...lats) - Math.min(...lats) || 0.01;
  const lngSpan = Math.max(...lngs) - Math.min(...lngs) || 0.01;
  const minLat = Math.min(...lats) - latSpan * PADDING_RATIO;
  const maxLat = Math.max(...lats) + latSpan * PADDING_RATIO;
  const minLng = Math.min(...lngs) - lngSpan * PADDING_RATIO;
  const maxLng = Math.max(...lngs) + lngSpan * PADDING_RATIO;

  return (
    <div className="mock-map" role="img" aria-label={`Carte simulée de ${harvests.length} surplus`}>
      {harvests.map((h) => {
        // x : longitude de gauche à droite ; y : latitude de haut (nord) en bas (sud)
        const left = ((h.longitude - minLng) / (maxLng - minLng)) * 100;
        const top = ((maxLat - h.latitude) / (maxLat - minLat)) * 100;
        return (
          <div key={h.id}>
            <span className="pin" style={{ left: `${left}%`, top: `${top}%` }} title={`${h.title} — ${h.city}`}>
              📍
            </span>
            <span className="pin-label" style={{ left: `${left}%`, top: `${top}%` }}>
              {h.crop}
            </span>
          </div>
        );
      })}
      <span className="watermark">Carte simulée — voir GLAN-016</span>
    </div>
  );
}
