/**
 * Erreur HTTP "métier" : à lancer depuis un contrôleur pour renvoyer
 * un code de statut précis (404, 403...) via le middleware errorHandler.
 *
 * @example throw new HttpError(404, "Surplus introuvable");
 */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}
