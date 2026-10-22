import Link from "next/link";
import { fetchOffers } from "../../lib/api";

export default async function OffersPage() {
  const offers = await fetchOffers();

  // TODO: À implémenter par le développeur (GLAN-006) : carte (Leaflet) et filtre par distance
  // TODO: À implémenter par le développeur (GLAN-007) : filtre par produit et pagination
  return (
    <>
      <h1>Offres disponibles</h1>
      {offers.length === 0 && <p className="muted">Aucune offre pour le moment.</p>}
      {offers.map((o) => (
        <div className="card" key={o.id}>
          <h2>{o.title}</h2>
          <p>
            {o.product}
            {o.quantityKg ? ` · ${o.quantityKg} kg` : ""}
          </p>
          <p className="muted">
            {o.address} · jusqu&apos;au {new Date(o.availableUntil).toLocaleDateString("fr-FR")}
          </p>
          <Link href={`/offers/${o.id}`}>Détails</Link>
        </div>
      ))}
    </>
  );
}
