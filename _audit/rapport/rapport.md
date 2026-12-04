# Rapport d’audit

Projet : `leloma-maquette` · 04/12/2026 14:14:24 · 2 min · 2 page(s) · audit standard ciblé sur /studios,/contact (étapes : fichiers, mesures, films)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261204-131239-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **10**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (22), balayage (2), films d’ouverture (4), films de transition (4)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-122049-standard | standard | toutes | toutes | 103 | 27 | 2 | échecs |
| 20261204-124147-standard | standard | toutes | toutes | 9 | 26 | 2 | échecs |
| 20261204-130151-complet-partiel | complet | toutes | fichiers, mesures, ecran | 12 | 22 | 0 | échecs |
| 20261204-130856-complet-cible-partiel | complet | /studios | fichiers, mesures | 0 | 8 | 0 | complet |
| 20261204-131002-standard-cible-partiel | standard | /,/studios | mouvement, films | 0 | 0 | 0 | complet |
| **20261204-131239-standard-cible-partiel** (celle-ci) | standard | /studios,/contact | fichiers, mesures, films | 0 | 10 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (4)

- **section sans visuel** — `/contact` — section#devis « VOTRE DEMANDE DE DEVIS Trois étapes, deux minutes. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#acces « ACCÈS 9 RUE RENÉ CASSIN, 91300 MASSY Accès de plai » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/studios` — section#inclus « INCLUS DANS TOUS LES STUDIOS Plateaux insonorisés  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/studios` — section#reserver « UNE DATE EN TÊTE ? Dites-nous le studio, le jour e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (5)

- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-petit:nth-of-type(5) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(3) > svg.plan.calque-svg > text.plan-petit:nth-of-type(3) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.fiche-plan > div.fiche-plan-svg > svg.plan > text.plan-petit:nth-of-type(5) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.fiche-plan > div.fiche-plan-svg > svg.plan > text.plan-petit:nth-of-type(3) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — section#kit > figure.media.kit-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 38 min de travail pour 95 min de budget, 10 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /contact, /studios.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture /contact (1366×768) : 2489 ms depuis le premier octet
- Ouverture /studios (1366×768) : 2545 ms depuis le premier octet
- film de l'ouverture /studios 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2496 ms depuis le premier octet
- Ouverture /studios (390×844) : 2563 ms depuis le premier octet

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
