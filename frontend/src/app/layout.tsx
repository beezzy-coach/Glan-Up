import type { Metadata } from "next";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glan'Up — Glaner les surplus des champs",
  description: "Mise en relation entre agriculteurs et glaneurs pour lutter contre le gaspillage alimentaire.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        <main className="container">{children}</main>
        {/* TODO: À implémenter par le développeur (GLAN-002) — <Footer /> */}
      </body>
    </html>
  );
}
