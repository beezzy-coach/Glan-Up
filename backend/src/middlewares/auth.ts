/**
 * Middlewares d'authentification et d'autorisation.
 *
 * ⚠️ NON IMPLÉMENTÉS : pour l'instant ils laissent tout passer (ou bloquent tout),
 * afin que le reste de l'API soit utilisable pendant le développement.
 */
import type { RequestHandler } from "express";
import type { Role } from "@prisma/client";
import { HttpError } from "../lib/httpError";

/** Informations sur l'utilisateur connecté, extraites du JWT. */
export interface AuthUser {
  id: string;
  role: Role;
}

// Ajoute `req.user` au type Request d'Express
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

/**
 * Vérifie le header `Authorization: Bearer <token>` et remplit `req.user`.
 *
 * TODO: À implémenter par le développeur (GLAN-008)
 *  1. Lire le header Authorization et extraire le token.
 *  2. Vérifier le token avec `jsonwebtoken.verify(token, env.JWT_SECRET)`.
 *  3. Remplir `req.user = { id, role }` puis appeler `next()`.
 *  4. En cas d'absence ou d'invalidité → `next(new HttpError(401, "Non authentifié"))`.
 */
export const requireAuth: RequestHandler = (_req, _res, next) => {
  next(new HttpError(501, "Authentification non implémentée (GLAN-008)"));
};

/**
 * Restreint une route à certains rôles. À utiliser APRÈS `requireAuth`.
 *
 * @example router.post("/", requireAuth, requireRole("FARMER"), createHarvest)
 *
 * TODO: À implémenter par le développeur (GLAN-021) — renvoyer 403 si
 * `req.user.role` n'est pas dans la liste autorisée.
 */
export const requireRole =
  (..._roles: Role[]): RequestHandler =>
  (_req, _res, next) => {
    next();
  };
