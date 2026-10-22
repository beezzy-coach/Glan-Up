import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>🌾 Glan&apos;Up</h1>
      <p>
        Les agriculteurs signalent leurs surplus restés aux champs, les citoyens-glaneurs viennent les
        ramasser. Moins de gaspillage, plus de solidarité.
      </p>
      <p>
        <Link href="/offers">Voir les offres disponibles →</Link>
      </p>
    </>
  );
}
