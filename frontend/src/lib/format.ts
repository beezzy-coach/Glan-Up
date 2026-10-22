/**
 * Fonctions de formatage pour l'affichage.
 */
import type { HarvestStatus, QuantityUnit } from "@/types/harvest";

const UNIT_LABELS: Record<QuantityUnit, string> = {
  KG: "kg",
  TONNE: "t",
  CRATE: "cagettes",
};

export function formatQuantity(quantity: number, unit: QuantityUnit): string {
  return `${quantity.toLocaleString("fr-FR")} ${UNIT_LABELS[unit]}`;
}

/**
 * Formate une plage de disponibilité.
 *
 * TODO: À implémenter par le développeur (GLAN-003) — afficher des dates lisibles
 * en français (ex: "du lun. 21 oct. au dim. 27 oct.") avec Intl.DateTimeFormat,
 * et "Aujourd'hui" / "Demain" quand c'est pertinent.
 */
export function formatDateRange(fromIso: string, untilIso: string): string {
  return `${fromIso.slice(0, 10)} → ${untilIso.slice(0, 10)}`;
}

export const STATUS_LABELS: Record<HarvestStatus, string> = {
  DRAFT: "Brouillon",
  PUBLISHED: "Publié",
  FULL: "Complet",
  CLOSED: "Clôturé",
};
