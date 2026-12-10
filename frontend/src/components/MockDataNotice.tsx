import { DEMO } from "@/lib/api";

/** Bandeau affiché quand l'API est injoignable et que l'on affiche des données factices. */
export function MockDataNotice({ visible }: { visible: boolean }) {
  if (!visible) return null;
  if (DEMO)
    return (
      <p className="notice" role="status">
        ℹ️ Version de démonstration en ligne : les données affichées sont fictives.
      </p>
    );
  return (
    <p className="notice" role="status">
      ⚠️ API injoignable : affichage de données factices. Lancez <code>docker compose up</code> pour utiliser
      la vraie base.
    </p>
  );
}
