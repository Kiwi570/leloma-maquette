# Rapport d’audit

Projet : `leloma-maquette` · 04/12/2026 16:37:50 · 0 min · 1 page(s) · audit standard ciblé sur / (étapes : fichiers, mesures)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261204-153721-standard-cible-partiel` · version ?v=3
- Échecs : **0**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (11), balayage (1)

## Passes de cette version (?v=3)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-152405-standard-cible | standard | /,/studios | toutes | 2 | 22 | 1 | échecs |
| 20261204-153349-standard-cible-partiel | standard | / | fichiers, mesures | 1 | 6 | 0 | échecs |
| **20261204-153721-standard-cible-partiel** (celle-ci) | standard | / | fichiers, mesures | 0 | 6 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### photo moyenne affichée en très grand (4)

- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(1) > picture > img « Programme : LOMA135 » — studio-135 (3/5, 54 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal, 1920×1080 normal)_
- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(1) > picture > img « Programme : LOMA135 » — studio-135 (3/5, 50 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(3) > picture > img « Programme : Studio photo » — studio-photo (3/5, 43 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(3) > picture > img « Programme : Studio photo » — studio-photo (3/5, 47 % de l'écran) : une image notée 4 ou 5 à cette taille _(1920×1080 normal)_

### texte de contenu sous 13 px (ordinateur) (1)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouverture-viseur:nth-of-type(2) > figure.media.ouverture-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=3
- Journal v3 : 3 étape(s) notée(s), 28 min de travail pour 65 min de budget, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
