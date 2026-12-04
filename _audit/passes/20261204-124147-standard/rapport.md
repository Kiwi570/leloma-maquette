# Rapport d’audit

Projet : `leloma-maquette` · 04/12/2026 13:59:34 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **9 échec(s)**
- Passe : `20261204-124147-standard` · version ?v=1
- Échecs : **9**
- À regarder : **26**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (9), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (17), souris immobile (4), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-122049-standard | standard | toutes | toutes | 103 | 27 | 2 | échecs |
| **20261204-124147-standard** (celle-ci) | standard | toutes | toutes | 9 | 26 | 2 | échecs |

## Échecs

### texte coupé (3)

- **texte coupé** — `/` — div.regie-grille > div.regie-pgm:nth-of-type(1) > div.regie-chyron.actif:nth-of-type(2) > p.regie-chyron-ligne:nth-of-type(2) « 110 m² de plateau · 5 m sous plafond · 850 € HT la » — coupé par section#regie > div.regie-cadre > div.regie-grille > div.regie-pgm:nth-of-type(1) « PGM · Programme LOMA135 110 m² de plateau · 5 m so » _(390×844 sansJs)_
- **texte coupé** — `/studios` — section#tournages > div.pellicule:nth-of-type(2) > figure.pellicule-image:nth-of-type(3) > figcaption « Concert intimiste filmé devant public » — coupé par section#tournages « CE QUI S'Y TOURNE Concerts, émissions, interviews, » _(768×1024 normal, 844×390 normal)_
- **texte coupé** — `/studios` — section#tournages > div.pellicule:nth-of-type(2) > figure.pellicule-image:nth-of-type(2) > figcaption « Tournage d'une émission sur le grand plateau blanc » — coupé par section#tournages « CE QUI S'Y TOURNE Concerts, émissions, interviews, » _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### textes qui se chevauchent (5)

- **textes qui se chevauchent** — `/` — h2#regie-titre « TROIS PLATEAUX À L'ANTENNE » — avec div.regie-grille > div.regie-pgm:nth-of-type(1) > div.regie-chyron.actif:nth-of-type(2) > p.regie-chyron-nom:nth-of-type(1) « LOMA135 » _(390×844 sansJs)_
- **textes qui se chevauchent** — `/` — div.regie-cadre > div.regie-grille > div.regie-pgm:nth-of-type(1) > p.regie-etiquette « PGM · Programme » — avec div.regie-grille > div.regie-pgm:nth-of-type(1) > div.regie-chyron.actif:nth-of-type(2) > p.regie-chyron-ligne:nth-of-type(2) « 110 m² de plateau · 5 m sous plafond · 850 € HT la » _(390×844 sansJs)_
- **textes qui se chevauchent** — `/` — h2#regie-titre « TROIS PLATEAUX À L'ANTENNE » — avec div.regie-grille > div.regie-pgm:nth-of-type(1) > div.regie-chyron.actif:nth-of-type(2) > p.regie-chyron-ligne:nth-of-type(2) « 110 m² de plateau · 5 m sous plafond · 850 € HT la » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.regie-cadre > header.regie-barre > p.regie-tc:nth-of-type(2) > span « 00:00:00:00 » — avec div.regie-grille > div.regie-pgm:nth-of-type(1) > div.regie-chyron.actif:nth-of-type(2) > p.regie-chyron-ligne:nth-of-type(2) « 110 m² de plateau · 5 m sous plafond · 850 € HT la » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.regie-cadre > div.regie-grille > div.regie-pgm:nth-of-type(1) > p.regie-etiquette « PGM · Programme » — avec div.regie-grille > div.regie-fiches:nth-of-type(2) > article.regie-fiche.actif:nth-of-type(1) > p.regie-cam:nth-of-type(1) « CAM 1 » _(320×568 sansJs)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/studios` — section#debut.ouverture-studios.ecran — ses effets (table-tracante) ne bougent pas, ou sont cachés à cette taille _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (9)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouverture-viseur:nth-of-type(2) > figure.media.ouverture-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.regie-fiches:nth-of-type(2) > article.regie-fiche.actif:nth-of-type(1) > svg.plan.regie-plan > text.plan-petit:nth-of-type(5) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.regie-fiches:nth-of-type(2) > article.regie-fiche:nth-of-type(3) > svg.plan.regie-plan > text.plan-petit:nth-of-type(3) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/espaces-de-travail` — section#debut > figure.media.ouverture-espaces-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(1) > svg.plan.calque-svg > text.plan-petit:nth-of-type(5) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.calque-plans > a.calque-plan:nth-of-type(3) > svg.plan.calque-svg > text.plan-petit:nth-of-type(3) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.fiche-plan > div.fiche-plan-svg > svg.plan > text.plan-petit:nth-of-type(5) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — div.fiche-plan > div.fiche-plan-svg > svg.plan > text.plan-petit:nth-of-type(3) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/studios` — section#kit > figure.media.kit-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### photo moyenne affichée en très grand (4)

- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(1) > picture > img « Programme : LOMA135 » — studio-135 (3/5, 43 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(3) > picture > img « Programme : Studio photo » — studio-photo (3/5, 43 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(1) > picture > img « Programme : LOMA135 » — studio-135 (3/5, 46 % de l'écran) : une image notée 4 ou 5 à cette taille _(1920×1080 normal)_
- **photo moyenne affichée en très grand** — `/` — div.regie-pgm:nth-of-type(1) > figure.media.regie-image:nth-of-type(3) > picture > img « Programme : Studio photo » — studio-photo (3/5, 46 % de l'écran) : une image notée 4 ou 5 à cette taille _(1920×1080 normal)_

### section sans visuel (9)

- **section sans visuel** — `/` — section#regie « TROIS PLATEAUX À L'ANTENNE 00:00:00:00 PGM · Progr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs)_
- **section sans visuel** — `/contact` — section#devis « VOTRE DEMANDE DE DEVIS Trois étapes, deux minutes. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#acces « ACCÈS 9 RUE RENÉ CASSIN, 91300 MASSY Accès de plai » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/education-a-l-image` — section#principe « FORMER DES SPECTATEURS CRITIQUES, ET DES CRÉATEURS » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/education-a-l-image` — section#organiser « UN GROUPE, UNE CLASSE, UNE ÉQUIPE ? Dites-nous qui » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/espaces-de-travail` — section#services « COMPRIS DANS CHAQUE ESPACE Cuisine Sanitaires Café » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/espaces-de-travail` — section#reserver « UNE TABLE, UN BUREAU OU UNE SALLE ? Dites-nous pou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/studios` — section#inclus « INCLUS DANS TOUS LES STUDIOS Plateaux insonorisés  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/studios` — section#reserver « UNE DATE EN TÊTE ? Dites-nous le studio, le jour e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.2 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/espaces-de-travail` — écran différent à la même position après rechargement (9.0 %), voir comparaisons/rechargement-espaces-de-travail-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/studios` — écran différent à la même position après rechargement (5.2 %), voir comparaisons/rechargement-studios-*.png _(1366×768)_

## Non lancé

- **film de l'ouverture /contact 1366×768** : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page (3 tentatives)
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 38 min de travail pour 95 min de budget, 10 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /contact, /education-a-l-image, /espaces-de-travail, /studios.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2661 ms depuis le premier octet
- Ouverture /education-a-l-image (1366×768) : 2524 ms depuis le premier octet
- Ouverture /espaces-de-travail (1366×768) : 2497 ms depuis le premier octet
- Ouverture /studios (1366×768) : 2577 ms depuis le premier octet
- Ouverture / (390×844) : 2652 ms depuis le premier octet
- Ouverture /contact (390×844) : 2494 ms depuis le premier octet
- Ouverture /education-a-l-image (390×844) : 2495 ms depuis le premier octet
- Ouverture /espaces-de-travail (390×844) : 2535 ms depuis le premier octet
- Ouverture /studios (390×844) : 2558 ms depuis le premier octet
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 426 images d’intro, 31 de voile et 184 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /education-a-l-image : aucune section épinglée ou plein écran.
- Tient dans l'écran /espaces-de-travail : aucune section épinglée ou plein écran.
- Tient dans l'écran /studios : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 498, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 185, tâche la plus longue 0 ms
- Fluidité /education-a-l-image 1366×768 (molette) : 0 % d'images lentes sur 239, tâche la plus longue 0 ms
- Fluidité /espaces-de-travail 1366×768 (molette) : 0 % d'images lentes sur 239, tâche la plus longue 0 ms
- Fluidité /studios 1366×768 (molette) : 0 % d'images lentes sur 337, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1431, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /education-a-l-image 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /espaces-de-travail 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /studios 390×844 (doigt) : 0 % d'images lentes sur 1427, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /contact 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /education-a-l-image 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /espaces-de-travail 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /studios 1366×768 : 7 section(s) sur 8 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /education-a-l-image 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /espaces-de-travail 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /studios 390×844 : 7 section(s) sur 8 bougent au défilement
- Vitesse / : 0.66 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /education-a-l-image : 0.56 s de calcul au chargement (téléphone ralenti).
- Vitesse /espaces-de-travail : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /studios : 0.62 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,mouvement,films
```
