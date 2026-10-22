import { fetchOffer } from "../../../lib/api";

export default async function OfferPage({ params }: { params: { id: string } }) {
  const offer = await fetchOffer(params.id);
  return (
    <>
      <h1>{offer.title}</h1>
      <p>{offer.description ?? "Pas de description."}</p>
      <p className="muted">{offer.address}</p>
      {/* TODO: À implémenter par le développeur (GLAN-003) : bouton « Je viens glaner » (réservation d'un créneau) */}
    </>
  );
}
