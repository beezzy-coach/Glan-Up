import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glan'Up",
  description: "Mettre en relation agriculteurs et citoyens-glaneurs contre le gaspillage alimentaire",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header>
          <Link href="/">🌾 Glan&apos;Up</Link>
          <Link href="/offers">Offres</Link>
          <Link href="/offers/new">Proposer un surplus</Link>
          {/* TODO: À implémenter par le développeur (GLAN-001) : boutons connexion / déconnexion */}
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
