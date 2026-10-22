/**
 * Routes d'authentification.
 *
 * TODO: À implémenter par le développeur (GLAN-008)
 *  - Installer `bcrypt` et `jsonwebtoken` (+ leurs @types).
 *  - POST /register : valider le body (email, password ≥ 8 car., firstName, lastName,
 *    role FARMER|GLEANER), refuser un email déjà utilisé (409), hasher le mot de passe,
 *    créer l'utilisateur, renvoyer 201 + l'utilisateur SANS passwordHash.
 *  - POST /login : vérifier email + mot de passe (401 si invalide, sans préciser lequel),
 *    renvoyer `{ token, user }` avec un JWT signé contenant { sub: user.id, role }.
 *  - GET /me (protégé par requireAuth) : renvoyer l'utilisateur connecté.
 */
import { Router } from "express";
import { HttpError } from "../lib/httpError";

export const authRouter = Router();

authRouter.post("/register", (_req, _res, next) => {
  next(new HttpError(501, "Non implémenté (GLAN-008)"));
});

authRouter.post("/login", (_req, _res, next) => {
  next(new HttpError(501, "Non implémenté (GLAN-008)"));
});

authRouter.get("/me", (_req, _res, next) => {
  next(new HttpError(501, "Non implémenté (GLAN-008)"));
});
