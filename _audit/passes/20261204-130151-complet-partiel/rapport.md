# Rapport d’audit

Projet : `leloma-maquette` · 04/12/2026 14:07:41 · 6 min · 6 page(s) · audit complet (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **12 échec(s)**
- Passe : `20261204-130151-complet-partiel` · version ?v=1
- Échecs : **12**
- À regarder : **22**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-122049-standard | standard | toutes | toutes | 103 | 27 | 2 | échecs |
| 20261204-124147-standard | standard | toutes | toutes | 9 | 26 | 2 | échecs |
| **20261204-130151-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran | 12 | 22 | 0 | échecs |

## Échecs

### contraste sur image (9)

- **contraste sur image** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-cote:nth-of-type(1) — 1.68:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-legende:nth-of-type(3) — 1.20:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-legende:nth-of-type(4) — 1.07:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-petit:nth-of-type(5) — 3.58:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-cote:nth-of-type(1) — 1.28:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-legende:nth-of-type(3) — 1.00:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-legende:nth-of-type(4) — 1.00:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-petit:nth-of-type(5) — 2.20:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-petit:nth-of-type(6) — 2.33:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### contenu inaccessible (3)

- **contenu inaccessible** — `/studios` — section#tournages > div.pellicule:nth-of-type(2) > figure.pellicule-image:nth-of-type(3) « Concert intimiste filmé devant public » — 3 élément(s) de galerie hors de l'écran, sans défilement possible _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs)_
- **contenu inaccessible** — `/studios` — section#tournages > div.pellicule:nth-of-type(2) > figure.pellicule-image:nth-of-type(4) « Décor salon monté pour une interview » — 2 élément(s) de galerie hors de l'écran, sans défilement possible _(844×390 sansJs, 768×1024 sansJs, 1024×768 sansJs, 1000×560 sansJs, 1280×720 sansJs, 1366×768 sansJs, +1)_
- **contenu inaccessible** — `/studios` — section#tournages > div.pellicule:nth-of-type(2) > figure.pellicule-image:nth-of-type(5) « La régie d'une captation en direct » — 1 élément(s) de galerie hors de l'écran, sans défilement possible _(1728×1000 sansJs, 1920×1080 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (9)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouverture-viseur:nth-of-type(2) > figure.media.ouverture-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.regie-fiches:nth-of-type(2) > article.regie-fiche.actif:nth-of-type(1) > svg.plan.regie-plan > text.plan-petit:nth-of-type(5) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.regie-fiches:nth-of-type(2) > article.regie-fiche:nth-of-type(3) > svg.plan.regie-plan > text.plan-petit:nth-of-type(3) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 sansJs, 1280×720 sansJs, 1366×768 sansJs, 1440×900 sansJs, 1728×1000 sansJs, 1920×1080 sansJs, +1)_
- **texte de contenu sous 13 px (ordinateur)** — `/espaces-de-travail` — section#debut > figure.media.ouverture-espaces-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-petit:nth-of-type(5) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(3) > svg.plan.calque-svg > text.plan-petit:nth-of-type(3) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.fiche-plan > div.fiche-plan-svg > svg.plan > text.plan-petit:nth-of-type(5) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.fiche-plan > div.fiche-plan-svg > svg.plan > text.plan-petit:nth-of-type(3) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — section#kit > figure.media.kit-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_

### photo moyenne affichée en très grand (4)

- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(1) > picture > img « Programme : LOMA135 » — studio-135 (3/5, 43 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(3) > picture > img « Programme : Studio photo » — studio-photo (3/5, 43 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(1) > picture > img « Programme : LOMA135 » — studio-135 (3/5, 46 % de l'écran) : une image notée 4 ou 5 à cette taille _(1920×1080 normal)_
- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(3) > picture > img « Programme : Studio photo » — studio-photo (3/5, 46 % de l'écran) : une image notée 4 ou 5 à cette taille _(1920×1080 normal)_

### section sans visuel (8)

- **section sans visuel** — `/contact` — section#devis « VOTRE DEMANDE DE DEVIS Trois étapes, deux minutes. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#acces « ACCÈS 9 RUE RENÉ CASSIN, 91300 MASSY Accès de plai » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/education-a-l-image` — section#principe « FORMER DES SPECTATEURS CRITIQUES, ET DES CRÉATEURS » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/education-a-l-image` — section#organiser « UN GROUPE, UNE CLASSE, UNE ÉQUIPE ? Dites-nous qui » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/espaces-de-travail` — section#services « COMPRIS DANS CHAQUE ESPACE Cuisine Sanitaires Café » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/espaces-de-travail` — section#reserver « UNE TABLE, UN BUREAU OU UNE SALLE ? Dites-nous pou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/studios` — section#inclus « INCLUS DANS TOUS LES STUDIOS Plateaux insonorisés  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/studios` — section#reserver « UNE DATE EN TÊTE ? Dites-nous le studio, le jour e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 38 min de travail pour 95 min de budget, 10 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /education-a-l-image : aucune section épinglée ou plein écran.
- Tient dans l'écran /espaces-de-travail : aucune section épinglée ou plein écran.
- Tient dans l'écran /studios : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/studios --seulement=fichiers,mesures
```
