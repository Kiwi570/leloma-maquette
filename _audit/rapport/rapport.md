# Rapport d’audit

Projet : `leloma-maquette` · 04/12/2026 14:40:50 · 21 min · 6 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261204-131921-complet` · version ?v=1
- Échecs : **0**
- À regarder : **26**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (234), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (17), souris immobile (4), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-122049-standard | standard | toutes | toutes | 103 | 27 | 2 | échecs |
| 20261204-124147-standard | standard | toutes | toutes | 9 | 26 | 2 | échecs |
| 20261204-130151-complet-partiel | complet | toutes | fichiers, mesures, ecran | 12 | 22 | 0 | échecs |
| 20261204-130856-complet-cible-partiel | complet | /studios | fichiers, mesures | 0 | 8 | 0 | complet |
| 20261204-131002-standard-cible-partiel | standard | /,/studios | mouvement, films | 0 | 0 | 0 | complet |
| 20261204-131239-standard-cible-partiel | standard | /studios,/contact | fichiers, mesures, films | 0 | 10 | 0 | complet |
| **20261204-131921-complet** (celle-ci) | complet | toutes | toutes | 0 | 26 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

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
- **section sans visuel** — `/education-a-l-image` — section#principe « FORMER DES SPECTATEURS CRITIQUES, ET DES CRÉATEURS » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 1024×768 normal, 768×1024 normal, +33)_
- **section sans visuel** — `/education-a-l-image` — section#organiser « UN GROUPE, UNE CLASSE, UNE ÉQUIPE ? Dites-nous qui » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 1024×768 normal, 768×1024 normal, +33)_
- **section sans visuel** — `/espaces-de-travail` — section#services « COMPRIS DANS CHAQUE ESPACE Cuisine Sanitaires Café » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/espaces-de-travail` — section#reserver « UNE TABLE, UN BUREAU OU UNE SALLE ? Dites-nous pou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/studios` — section#inclus « INCLUS DANS TOUS LES STUDIOS Plateaux insonorisés  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 1024×768 normal, 768×1024 normal, +33)_
- **section sans visuel** — `/studios` — section#reserver « UNE DATE EN TÊTE ? Dites-nous le studio, le jour e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 1024×768 normal, 768×1024 normal, +33)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.2 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/espaces-de-travail` — écran différent à la même position après rechargement (9.0 %), voir comparaisons/rechargement-espaces-de-travail-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/studios` — écran différent à la même position après rechargement (5.9 %), voir comparaisons/rechargement-studios-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 10 étape(s) notée(s), 98 min de travail pour 140 min de budget, 10 min d’attente de l’utilisateur.
- Journal : « audit, regard neuf et corrections » 55 min pour 40 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2733 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2459 ms depuis le premier octet
- Ouverture /education-a-l-image (1366×768) : 2485 ms depuis le premier octet
- film de l'ouverture /education-a-l-image 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /espaces-de-travail (1366×768) : 2509 ms depuis le premier octet
- film de l'ouverture /espaces-de-travail 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /studios (1366×768) : 2481 ms depuis le premier octet
- Ouverture / (390×844) : 2666 ms depuis le premier octet
- Ouverture /contact (390×844) : 2513 ms depuis le premier octet
- Ouverture /education-a-l-image (390×844) : 2520 ms depuis le premier octet
- Ouverture /espaces-de-travail (390×844) : 2493 ms depuis le premier octet
- Ouverture /studios (390×844) : 2475 ms depuis le premier octet
- Bords de l’écran : 434 images d’intro, 25 de voile et 182 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /education-a-l-image : aucune section épinglée ou plein écran.
- Tient dans l'écran /espaces-de-travail : aucune section épinglée ou plein écran.
- Tient dans l'écran /studios : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 481, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 180, tâche la plus longue 0 ms
- Fluidité /education-a-l-image 1366×768 (molette) : 0 % d'images lentes sur 224, tâche la plus longue 0 ms
- Fluidité /espaces-de-travail 1366×768 (molette) : 0 % d'images lentes sur 227, tâche la plus longue 0 ms
- Fluidité /studios 1366×768 (molette) : 0 % d'images lentes sur 330, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1425, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /education-a-l-image 390×844 (doigt) : 0 % d'images lentes sur 1334, tâche la plus longue 0 ms
- Fluidité /espaces-de-travail 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /studios 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /contact 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /education-a-l-image 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /espaces-de-travail 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /studios 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /education-a-l-image 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /espaces-de-travail 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /studios 390×844 : 8 section(s) sur 8 bougent au défilement
- Vitesse / : 0.66 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /education-a-l-image : 0.64 s de calcul au chargement (téléphone ralenti).
- Vitesse /espaces-de-travail : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /studios : 0.56 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
