import Link from "next/link";

/**
 * En-tête du site avec la navigation principale.
 *
 * TODO: À implémenter par le développeur (GLAN-015) — afficher "Bonjour <prénom>"
 * et un bouton "Déconnexion" quand l'utilisateur est connecté.
 */
export function Header() {
  return (
    <header className="header">
      <div className="container">
        <Link href="/" className="logo">
          🌾 Glan&apos;Up
        </Link>
        <nav aria-label="Navigation principale">
          <Link href="/glanage">Trouver une collecte</Link>
          <Link href="/agriculteur">Espace agriculteur</Link>
          <Link href="/connexion">Connexion</Link>
        </nav>
      </div>
    </header>
  );
}
