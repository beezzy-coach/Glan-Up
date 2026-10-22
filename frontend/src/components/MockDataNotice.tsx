/** Bandeau affiché quand l'API est injoignable et que l'on affiche des données factices. */
export function MockDataNotice({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <p className="notice" role="status">
      ⚠️ API injoignable : affichage de données factices. Lancez <code>docker compose up</code> pour utiliser
      la vraie base.
    </p>
  );
}
