const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export type Offer = {
  id: string;
  title: string;
  description: string | null;
  product: string;
  quantityKg: number | null;
  address: string;
  latitude: number;
  longitude: number;
  availableFrom: string;
  availableUntil: string;
  status: "OPEN" | "CLOSED";
};

export async function fetchOffers(): Promise<Offer[]> {
  const res = await fetch(`${API_URL}/offers`, { cache: "no-store" });
  if (!res.ok) throw new Error("Impossible de charger les offres");
  return res.json();
}

export async function fetchOffer(id: string): Promise<Offer> {
  const res = await fetch(`${API_URL}/offers/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Offre introuvable");
  return res.json();
}
