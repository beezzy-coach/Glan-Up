"use client";

import { useState, type FormEvent } from "react";

/**
 * Page de connexion (composant client : il gère un état local et un événement submit).
 *
 * TODO: À implémenter par le développeur (GLAN-015)
 *  - Appeler `login(email, password)` (à créer dans lib/api.ts) → POST /api/auth/login.
 *  - Stocker le token (cookie httpOnly via une route Next, ou à défaut localStorage).
 *  - Rediriger vers /agriculteur ou /glanage selon le rôle.
 *  - Afficher les erreurs de l'API.
 * TODO: À implémenter par le développeur (GLAN-008) — page /inscription associée.
 */
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(`Connexion non implémentée (GLAN-015). Email saisi : ${email}`);
  }

  return (
    <>
      <h1>Connexion</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Mot de passe
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button type="submit" className="btn">
          Se connecter
        </button>
        {message && (
          <p className="notice" role="alert">
            {message}
          </p>
        )}
      </form>
    </>
  );
}
