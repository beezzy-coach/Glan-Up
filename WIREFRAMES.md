# Maquettes (wireframes) — Glan'Up

> Maquettes **basse fidélité** en texte : elles fixent la structure et le contenu, pas le style.
> Pour chaque écran, l'**arbre de composants** indique comment le découper en React. ✅ = existe déjà dans `frontend/src`, 🚧 = à créer (ticket indiqué).

Légende : `[ Bouton ]` · `[____]` champ de saisie · `[▼]` liste déroulante · `( )` bouton radio · `📍` pin de carte.

---

## 1. Page d'accueil — `/`

### Desktop

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🌾 Glan'Up                 Trouver une collecte   Espace agriculteur  Connexion│  ← Header
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │              Les surplus des champs, à portée de panier                │  │  ← Hero
│  │   Des agriculteurs signalent ce qui reste après la récolte. Des        │  │
│  │   glaneurs viennent le ramasser. Moins de gaspillage, plus de liens.   │  │
│  │                                                                        │  │
│  │          [ 🧺 Je veux glaner ]     [ 🚜 Je suis agriculteur ]          │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  Comment ça marche ?                                                         │
│  ┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐  │
│  │ 1. Signalement       │ │ 2. Inscription       │ │ 3. Glanage           │  │
│  │ L'agriculteur indique│ │ Le glaneur trouve une│ │ Rendez-vous au champ │  │
│  │ culture, quantité... │ │ collecte et réserve  │ │ selon les consignes  │  │
│  └──────────────────────┘ └──────────────────────┘ └──────────────────────┘  │
│                                                                              │
│  Chiffres clés  (GLAN-022)                                                   │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐                    │
│  │  12,4 t        │ │  87            │ │  340           │                    │
│  │  sauvées       │ │  collectes     │ │  glaneurs      │                    │
│  └────────────────┘ └────────────────┘ └────────────────┘                    │
│                                                                              │
│  Derniers surplus signalés                                                   │
│  ┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐  │
│  │ [Pommes de terre]    │ │ [Courgettes]         │ │ [Carottes]           │  │  ← HarvestCard ×3
│  │ Pommes de terre      │ │ Courgettes trop      │ │ Fin de saison —      │  │
│  │ restées après...     │ │ grosses pour...      │ │ carottes             │  │
│  │ 📍 Villeneuve-d'Ascq │ │ 📍 Lomme             │ │ 📍 Seclin            │  │
│  │ ⚖️ 800 kg  👥 15     │ │ ⚖️ 40 cagettes 👥 6  │ │ ⚖️ 1,2 t   👥 20     │  │
│  │ 📅 22 oct. → 28 oct. │ │ 📅 auj. → 24 oct.    │ │ 📅 26 oct. → 2 nov.  │  │
│  └──────────────────────┘ └──────────────────────┘ └──────────────────────┘  │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│  À propos · Charte du glaneur · Contact · GitHub        © Glan'Up (GLAN-002) │  ← Footer
└──────────────────────────────────────────────────────────────────────────────┘
```

### Mobile (360 px)

```
┌────────────────────────┐
│ 🌾 Glan'Up         ☰   │
├────────────────────────┤
│ Les surplus des champs,│
│ à portée de panier     │
│                        │
│ [ 🧺 Je veux glaner  ] │
│ [ 🚜 Je suis agricult.]│
├────────────────────────┤
│ Comment ça marche ?    │
│ ┌────────────────────┐ │
│ │ 1. Signalement     │ │
│ └────────────────────┘ │
│ ┌────────────────────┐ │
│ │ 2. Inscription     │ │
│ └────────────────────┘ │
│ ...                    │
│ Derniers surplus       │
│ ┌────────────────────┐ │
│ │ [Pommes de terre]  │ │
│ │ 📍 Villeneuve-d'A. │ │
│ └────────────────────┘ │
└────────────────────────┘
```

### Arbre de composants

```
<RootLayout>                         ✅ app/layout.tsx
├── <Header />                       ✅ components/Header.tsx
├── <HomePage>                       ✅ app/page.tsx (Server Component)
│   ├── <Hero />                     (inline)
│   ├── <HowItWorks />               (inline)
│   ├── <KeyFigures />               🚧 GLAN-022
│   ├── <MockDataNotice />           ✅
│   └── <HarvestCard /> ×3           ✅ components/HarvestCard.tsx
└── <Footer />                       🚧 GLAN-002
```

---

## 2. Tableau de bord agriculteur — `/agriculteur`

### Desktop

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🌾 Glan'Up                 Trouver une collecte   Espace agriculteur  Marie ▾│
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Bonjour Marie 👋                                  [ ➕ Signaler un surplus ] │
│                                                                              │
│  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐              │
│  │ 2                │ │ 21               │ │ 9                │              │  ← StatCard ×3
│  │ surplus publiés  │ │ places proposées │ │ glaneurs inscrits│              │
│  └──────────────────┘ └──────────────────┘ └──────────────────┘              │
│                                                                              │
│  Mes surplus     [ Tous ▼ ]  (Brouillons · Publiés · Complets · Clôturés)    │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │ [Pommes de terre]                                       ● Publié       │  │
│  │ Pommes de terre restées après récolte mécanique                        │  │
│  │ 📍 Villeneuve-d'Ascq · ⚖️ 800 kg · 📅 22 → 28 oct. · 👥 6 / 15 inscrits │  │
│  │                         [ Voir inscrits ] [ Modifier ] [ Clôturer ] 🗑  │  │
│  ├────────────────────────────────────────────────────────────────────────┤  │
│  │ [Courgettes]                                            ● Complet      │  │
│  │ Courgettes trop grosses pour la vente                                  │  │
│  │ 📍 Lomme · ⚖️ 40 cagettes · 📅 auj. → 24 oct. · 👥 6 / 6 inscrits       │  │
│  │                         [ Voir inscrits ] [ Modifier ] [ Clôturer ] 🗑  │  │
│  ├────────────────────────────────────────────────────────────────────────┤  │
│  │ [Choux-fleurs]                                          ○ Brouillon    │  │
│  │ Choux-fleurs                                                           │  │
│  │                                      [ Publier ] [ Modifier ]  🗑       │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Modale « Signaler un surplus » (GLAN-010)

```
┌──────────────────────── Signaler un surplus ─────────────────────── ✕ ┐
│                                                                       │
│  Titre *              [___________________________________________]   │
│  Culture *            [ Pommes de terre        ▼]  (ou saisie libre)  │
│  Quantité estimée *   [ 800 ]  [ kg ▼]                                │
│                                                                       │
│  Localisation *       Commune [ Villeneuve-d'Ascq ____________ ]      │
│  ┌─────────────────────────────────────────────┐                      │
│  │          (mini-carte : cliquez pour         │  lat 50.6011          │
│  │           placer le pin 📍)                  │  lng 3.1532           │
│  └─────────────────────────────────────────────┘                      │
│                                                                       │
│  Disponible du *      [ 22/10/2026 ]  au *  [ 28/10/2026 ]            │
│  Glaneurs max *       [ 15 ]                                          │
│  Conditions d'accès   [ Bottes conseillées, se garer au chemin... ]   │
│  Description          [                                           ]   │
│                       [                                           ]   │
│                                                                       │
│  ⚠️ La date de fin doit être postérieure à la date de début.           │  ← erreur zod
│                                                                       │
│            [ Enregistrer en brouillon ]   [ ✔ Publier maintenant ]    │
└───────────────────────────────────────────────────────────────────────┘
```

### Mobile (360 px)

```
┌────────────────────────┐
│ 🌾 Glan'Up         ☰   │
├────────────────────────┤
│ Bonjour Marie 👋        │
│ [ ➕ Signaler un surplus]│
│ ┌──────┐┌──────┐┌─────┐│
│ │ 2    ││ 21   ││ 9   ││
│ │publ. ││places││insc.││
│ └──────┘└──────┘└─────┘│
│ Mes surplus  [Tous ▼]  │
│ ┌────────────────────┐ │
│ │ Pommes de terre    │ │
│ │ ● Publié · 6/15    │ │
│ │ [Modifier]  [⋯]    │ │
│ └────────────────────┘ │
└────────────────────────┘
```

### Arbre de composants

```
<FarmerDashboardPage>                ✅ app/agriculteur/page.tsx (version simulée)
├── <DashboardHeader>                (inline) — bouton "Signaler" désactivé → GLAN-010
├── <StatCard /> ×3                  (inline) — "inscrits" → GLAN-018
├── <StatusFilter />                 🚧 GLAN-015
├── <HarvestCard showStatus />       ✅ + <StatusBadge /> 🚧 GLAN-004
│   └── <HarvestActions />           🚧 GLAN-014
└── <ReportHarvestModal>             🚧 GLAN-010
    ├── <HarvestForm />              🚧 GLAN-010 (validation : createHarvestSchema)
    └── <LocationPicker />           🚧 GLAN-016
```

---

## 3. Recherche de glanage — `/glanage`

### Desktop

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🌾 Glan'Up                 Trouver une collecte   Espace agriculteur  Connexion│
├──────────────────────────────────────────────────────────────────────────────┤
│  Trouver une collecte                                                        │
│                                                                              │
│  Culture [ Pommes de terre__ ]  À partir du [ 22/10/2026 ]  Rayon [20 km ▼]  │  ← SearchFilters
│  Autour de [ 📍 Ma position ]                                  [ Filtrer ]   │
│                                                                              │
│  ┌───────────────────────────────────────────┐  3 collectes disponibles      │
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │  ┌─────────────────────────┐  │
│  │ ░░░░░░░░░░📍░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │  │ [Courgettes]            │  │
│  │ ░░░░░░Courgettes░░░░░░░░░░░░📍░░░░░░░░░░░ │  │ Courgettes trop grosses │  │
│  │ ░░░░░░░░░░░░░░░░░░░░░░Pommes de terre░░░░ │  │ 📍 Lomme · 4 km         │  │  ← HarvestCard
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │  │ 👥 2 places restantes   │  │
│  │ ░░░░░░░░░░░░░░📍░░░░░░░░░░░░░░░░░░░░░░░░░ │  └─────────────────────────┘  │
│  │ ░░░░░░░░░░░░Carottes░░░░░░░░░░░░░░░░░░░░░ │  ┌─────────────────────────┐  │
│  │ ░░░░░░░░░░░░░░░░░░░░░ Carte simulée ░░░░░ │  │ [Pommes de terre]       │  │
│  └───────────────────────────────────────────┘  │ ...                     │  │
│        ← MockMap (→ Leaflet : GLAN-016)         └─────────────────────────┘  │
│                                                 [ ← Préc. ]  1/3 [ Suiv. → ] │  ← GLAN-013
└──────────────────────────────────────────────────────────────────────────────┘
```

Au survol d'une carte de la liste, le pin correspondant est mis en évidence ; au clic sur un pin, une popup affiche le résumé et un lien « Voir le détail » (GLAN-016).

### Mobile (360 px) — onglets Liste / Carte

```
┌────────────────────────┐
│ 🌾 Glan'Up         ☰   │
├────────────────────────┤
│ Trouver une collecte   │
│ [ 🔍 Culture...      ] │
│ [ Filtres (2) ▾ ]      │
│ ┌──────────┬─────────┐ │
│ │ ☰ Liste  │ 🗺 Carte │ │
│ └──────────┴─────────┘ │
│ ┌────────────────────┐ │
│ │ [Courgettes]       │ │
│ │ 📍 Lomme · 4 km    │ │
│ │ 👥 2 places        │ │
│ └────────────────────┘ │
│ ┌────────────────────┐ │
│ │ [Pommes de terre]  │ │
│ └────────────────────┘ │
└────────────────────────┘
```

### Page détail — `/glanage/[id]` (GLAN-012)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  ← Retour à la recherche                                                     │
│                                                                              │
│  [Pommes de terre]                                            ● Publié       │
│  Pommes de terre restées après récolte mécanique                             │
│  par Marie D. 🧑‍🌾                                                              │
│                                                                              │
│  ┌──────────────────────────────┐   ⚖️ Quantité   ~800 kg                    │
│  │                              │   📅 Quand      du mar. 22 au lun. 28 oct.  │
│  │     (carte centrée 📍)        │   📍 Où         Villeneuve-d'Ascq           │
│  │                              │                (adresse après inscription)│
│  └──────────────────────────────┘   👥 Places     9 / 15 restantes           │
│                                                                              │
│  Conditions d'accès                                                          │
│  Bottes conseillées. Se garer le long du chemin communal.                    │
│                                                                              │
│  Description                                                                 │
│  Environ 2 rangs non ramassés par la machine...                              │
│                                                                              │
│                         [ 🧺 Je m'inscris à cette collecte ]   ← GLAN-018    │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Arbre de composants

```
<GleaningSearchPage>                 ✅ app/glanage/page.tsx
├── <MockDataNotice />               ✅
├── <SearchFilters />                (inline, désactivé) → GLAN-011, GLAN-017
├── <MockMap harvests />             ✅ components/MockMap.tsx → <HarvestMap /> GLAN-016
├── <HarvestList>                    (inline)
│   └── <HarvestCard /> ×n           ✅
└── <Pagination />                   🚧 GLAN-013

<HarvestDetailPage>                  🚧 GLAN-012 — app/glanage/[id]/page.tsx
├── <HarvestHeader />
├── <HarvestMap single />            GLAN-016
├── <HarvestInfo />
└── <BookingButton />                🚧 GLAN-018 (composant client)
```

---

## 4. Connexion — `/connexion`

```
┌────────────────────────────────────┐
│  Connexion                         │
│                                    │
│  Email          [______________]   │
│  Mot de passe   [______________]   │
│                                    │
│  [ Se connecter ]                  │
│                                    │
│  Pas encore de compte ? S'inscrire │  ← GLAN-008 (page /inscription)
└────────────────────────────────────┘
```

Arbre : `<LoginPage>` ✅ (composant client, soumission → GLAN-015).

---

## 5. Inscription — `/inscription` (GLAN-008, GLAN-015)

Exigences : F-01, F-02.

```
┌──────────────────────────────────────────────┐
│  Créer un compte                             │
│                                              │
│  Je suis…                                    │
│  (•) 🧺 Glaneur       ( ) 🚜 Agriculteur     │  ← pas de rôle ADMIN ici
│                                              │
│  Prénom         [______________]             │
│  Nom            [______________]             │
│  Email          [______________]             │
│  Mot de passe   [______________]  👁         │
│                 8 caractères minimum         │
│  Téléphone      [______________]  (facultatif)│
│                 Conseillé pour les agriculteurs│
│                                              │
│  [ Créer mon compte ]                        │
│                                              │
│  Déjà un compte ? Se connecter               │
└──────────────────────────────────────────────┘
```

États : erreur de champ sous le champ concerné ; email déjà pris → bandeau « Un compte existe déjà avec cet email » (409).

```
<RegisterPage>                       🚧 app/inscription/page.tsx (composant client)
├── <RoleChoice />
├── <FormField /> ×5
└── <SubmitButton />
```

---

## 6. Page détail après inscription (GLAN-018)

Exigences : F-24, F-26, R-08. La page de la section 3 change d'état une fois le glaneur inscrit : l'adresse précise et le contact apparaissent.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  ← Retour à la recherche                                                     │
│                                                                              │
│  [Pommes de terre]                                            ● Publié       │
│  Pommes de terre restées après récolte mécanique                             │
│                                                                              │
│  ✅ Vous êtes inscrit à cette collecte                                        │
│                                                                              │
│  ┌──────────────────────────────┐   📍 Adresse    Chemin des Prés,            │
│  │     (carte, pin précis 📍)    │                59650 Villeneuve-d'Ascq    │
│  │                              │   📞 Contact    Marie D. · 06 12 34 56 78   │
│  └──────────────────────────────┘   📅 Quand      du mar. 22 au lun. 28 oct.  │
│                                                                              │
│  Conditions d'accès : Bottes conseillées. Se garer le long du chemin.        │
│                                                                              │
│                                     [ ❌ Annuler mon inscription ]            │
└──────────────────────────────────────────────────────────────────────────────┘
```

Autres états du bouton principal :

| Situation | Affichage |
|---|---|
| Non connecté | `[ Se connecter pour s'inscrire ]` |
| Collecte complète | `[ Complet ]` désactivé + « Plus de place » |
| Utilisateur agriculteur | bouton masqué |
| Collecte commencée | annulation désactivée |

Modale de confirmation d'annulation :

```
┌──────────────────────────────────────────┐
│  Annuler votre inscription ?             │
│  Votre place sera libérée pour           │
│  quelqu'un d'autre.                      │
│                                          │
│        [ Retour ]   [ Oui, annuler ]     │
└──────────────────────────────────────────┘
```

---

## 7. Mes inscriptions (glaneur) — `/glaneur` (GLAN-018)

Exigence : F-27.

### Desktop

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🌾 Glan'Up                 Trouver une collecte   Mes inscriptions   Léa ▾   │
├──────────────────────────────────────────────────────────────────────────────┤
│  Bonjour Léa 👋                                                              │
│                                                                              │
│  À venir (2)                                                                 │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │ [Pommes de terre]  Villeneuve-d'Ascq              📅 mar. 22 → lun. 28 │  │
│  │ Contact : Marie D. · 06 12 34 56 78               [ Voir ] [ Annuler ] │  │
│  ├────────────────────────────────────────────────────────────────────────┤  │
│  │ [Courgettes]       Lomme                          📅 jeu. 24 oct.      │  │
│  │ Contact : Paul R. · 06 98 76 54 32                [ Voir ] [ Annuler ] │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  Passées (1)                                                                 │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │ [Poireaux]  Seclin                                📅 12 oct. (terminée) │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  Aucune inscription ? [ Trouver une collecte → ]                             │
└──────────────────────────────────────────────────────────────────────────────┘
```

Sur mobile (360 px) : une carte par inscription, boutons en dessous, empilés.

```
<GleanerBookingsPage>                🚧 app/glaneur/page.tsx
├── <BookingList title="À venir" />
│   └── <BookingCard /> ×n
├── <BookingList title="Passées" />
└── <EmptyState />
```

---

## 8. Liste des inscrits d'une collecte (agriculteur) — GLAN-015 / GLAN-018

Exigence : F-14. S'ouvre depuis le bouton `[ Voir inscrits ]` du tableau de bord (section 2).

```
┌──────────────────────────────────────────────────────────────┐
│  Inscrits : Pommes de terre              6 / 15 places    ✕  │
│                                                              │
│  Léa M.          06 11 22 33 44      inscrite le 20 oct.     │
│  Karim B.        06 55 44 33 22      inscrit le 20 oct.      │
│  Sophie T.       —                   inscrite le 21 oct.     │
│  …                                                           │
│                                                              │
│                              [ 📋 Copier les contacts ]      │
└──────────────────────────────────────────────────────────────┘
```

Si personne n'est inscrit : « Aucun inscrit pour le moment ».

---

## 9. Confirmation de suppression d'un surplus (GLAN-014)

Exigences : F-12, R-07. Variante avec inscrits :

```
┌──────────────────────────────────────────────────────┐
│  Supprimer ce surplus ?                              │
│                                                      │
│  ⚠️ 6 glaneurs sont déjà inscrits. Ils seront        │
│  prévenus de l'annulation.                           │
│                                                      │
│  Cette action est définitive.                        │
│                                                      │
│            [ Retour ]   [ Supprimer définitivement ] │
└──────────────────────────────────────────────────────┘
```

Variante sans inscrit : même modale sans l'avertissement. Alternative proposée : `[ Clôturer plutôt ]`.

---

## 10. Mon profil — `/profil`

Exigences : F-05, F-06 (hors backlog actuel).

```
┌──────────────────────────────────────────────┐
│  Mon profil                                  │
│                                              │
│  Prénom         [Marie_________]             │
│  Nom            [Dupont________]             │
│  Email          marie@ferme.fr  (non modifiable)│
│  Téléphone      [06 12 34 56 78]             │
│  Rôle           Agriculteur                  │
│                                              │
│  [ Enregistrer ]                             │
│                                              │
│  ── Zone sensible ──────────────────────     │
│  [ 🗑 Supprimer mon compte ]                 │
│  Vos surplus et inscriptions seront supprimés.│
└──────────────────────────────────────────────┘
```

La suppression ouvre une modale de confirmation où l'utilisateur doit saisir son mot de passe.

---

## 11. Page 404 et pied de page (GLAN-001, GLAN-002)

### Page 404

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🌾 Glan'Up                 Trouver une collecte   Espace agriculteur  Connexion│
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│                         Oups, ce champ est vide 🌾                            │
│               La page que vous cherchez n'existe pas ou a été déplacée.      │
│                                                                              │
│                  [ Retour à l'accueil ]  [ Trouver une collecte ]            │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ À propos · Charte du glaneur · Contact · GitHub        © Glan'Up 2026        │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Pied de page : mobile (360 px)

```
┌────────────────────────┐
│ À propos               │
│ Charte du glaneur      │
│ Contact                │
│ GitHub                 │
│ © Glan'Up 2026         │
└────────────────────────┘
```

```
<NotFoundPage>                       🚧 app/not-found.tsx (GLAN-001)
<Footer />                           🚧 components/Footer.tsx (GLAN-002), dans layout.tsx
```

---

## 12. Administration : modération (hors MVP, F-08)

Écran à ne concevoir qu'après le MVP.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  Administration                         [ Utilisateurs ] [ Surplus ]         │
│                                                                              │
│  Rechercher [______________]   Rôle [▼]   Statut [▼]                         │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │ Marie Dupont   marie@ferme.fr    Agriculteur   ● Actif      [Désactiver]│  │
│  │ Léa Martin     lea@mail.fr       Glaneur       ● Actif      [Désactiver]│  │
│  └────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## Récapitulatif des écrans

| # | Écran | URL | Ticket | État |
|---|---|---|---|---|
| 1 | Accueil | `/` | GLAN-022 (chiffres clés) | ✅ |
| 2 | Tableau de bord agriculteur | `/agriculteur` | GLAN-010, 014, 015 | ✅ simulé |
| 3 | Recherche et détail | `/glanage`, `/glanage/[id]` | GLAN-011, 012, 016 | ✅ / 🚧 |
| 4 | Connexion | `/connexion` | GLAN-015 | ✅ simulé |
| 5 | Inscription | `/inscription` | GLAN-008, 015 | 🚧 |
| 6 | Détail après inscription | `/glanage/[id]` | GLAN-018 | 🚧 |
| 7 | Mes inscriptions | `/glaneur` | GLAN-018 | 🚧 |
| 8 | Liste des inscrits | modale | GLAN-015, 018 | 🚧 |
| 9 | Confirmation de suppression | modale | GLAN-014 | 🚧 |
| 10 | Mon profil | `/profil` | à créer (F-05, F-06) | 🚧 |
| 11 | Page 404 et Footer | `/not-found` | GLAN-001, 002 | 🚧 |
| 12 | Administration | `/admin` | hors MVP (F-08) | 💤 |
