# Le LOMA — maquette v1

Maquette du futur site de **Le LOMA**, tiers-lieu audiovisuel, artistique et culturel au 9 rue René Cassin, 91300 Massy (site actuel : www.leloma.fr).

- Adresse de la maquette : https://leloma-maquette.vercel.app
- Direction artistique : « La régie ». Fond plateau #16161D, bandes papier #F3F1EC, rouge REC #D92D22. Les titres sont en League Spartan (la police des fiches du LOMA), le texte en Instrument Sans, les time-codes en IBM Plex Mono.
- Moment de l'accueil : la régie. En défilant, le visiteur pousse le levier du mélangeur : le LOMA135, le LOMA58 puis le studio photo passent à l'antenne, avec leur plan coté, leurs mesures et leurs prix.
- Pages : accueil, Studios, Espaces de travail, Éducation à l'image, Contact (demande de devis en 3 étapes), 404.
- Site statique généré : `node outils/generer.mjs` écrit les pages depuis `donnees/` (textes et données) et `source/` (gabarits). Ne jamais modifier les `.html` à la main.

## Fiche récapitulative : à fournir par le client

**Obligatoire avant la mise en ligne définitive** (marqué « à compléter » dans le pied de page) :
- mentions légales : raison sociale et forme juridique, SIRET, adresse du siège, responsable de la publication ;
- politique de confidentialité (formulaire de devis : finalité, durée de conservation, droits) ;
- hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis ;
- crédits : les trois illustrations générées (caméra de l'accueil, projecteurs du kit d'éclairage, table de travail des espaces) gardent la mention « Illustration générée » ;
- assurances et qualifications, si le LOMA souhaite les afficher.

**Retiré ou remplacé par une phrase d'attente, faute d'information** :
- logo vectoriel : le logo LE L●MA a été redessiné d'après les fiches techniques. Le fichier d'origine (SVG ou PDF) est à fournir. L'enseigne de la façade montre un autre logo (une bobine verte) : lequel est le bon aujourd'hui ? (toutes les pages)
- horaires d'ouverture : remplacés par « Horaires selon les réservations : appelez avant de passer » (Contact) ;
- surface du studio photo : non affichée, car son plan est identique à celui du LOMA58 sur les fiches (Studios) ;
- kits d'éclairage : la liste du matériel est la même sur les trois fiches, alors que le kit coûte 290 € HT au LOMA135 et 150 € HT au LOMA58 et au studio photo. Quel matériel pour quel prix ? (Studios) ;
- tarifs pour les associations et les particuliers : « contactez-nous directement », comme sur les fiches (Studios, Espaces) ;
- ateliers d'éducation à l'image : âges, taille des groupes, tarifs, et durée du plateau TV. Remplacés par « on en parle ensemble selon votre groupe » (Éducation à l'image) ;
- location de matériel : annoncée sur le site actuel, sans liste ni prix. Elle mène à la demande de devis (accueil) ;
- productions : aucune réalisation, aucun client, aucune vidéo sur le site actuel. Les six formats sont décrits sans exemple (accueil). Des liens YouTube ou Vimeo pourront y prendre place ;
- photos d'équipe et noms : aucun sur le site actuel ;
- témoignages : ceux du site actuel (signés H. Potter, L. Messi, J. Travolta) ne sont pas repris, car ce sont de faux avis au nom de personnalités ;
- équipements : la loge, la cuisine, la douche et le fond vert sont repris des fiches techniques. À confirmer.

**Incohérences repérées sur le site actuel** :
- les pages sont sans texte et leurs adresses sont des « copie-de-… » de Wix (par exemple, Le plateau TV est à /copie-de-l-histoire-de-l-image) ;
- 23 images de produits (casquette, chaise, gourde…) viennent d'un modèle de boutique Wix resté dans le site ;
- les fiches techniques et les tarifs ne sont publiés qu'en images : illisibles pour Google et pour les lecteurs d'écran.

## À la mise en ligne définitive

À retirer :
- `noindex` : la balise robots dans `source/gabarits/commun.mjs` et l'en-tête X-Robots-Tag dans `vercel.json` ;
- le formulaire simulé (à brancher sur un vrai envoi) ;
- les mentions « à compléter » du pied de page, une fois les pages légales écrites ;
- les phrases d'attente ci-dessus, à remplacer par les vraies informations.

À garder : la mention « Illustration générée » sur les images créées par IA.

## Fichiers

- `donnees/` : textes (`textes/fr.json`), studios, offre, images, données structurées ;
- `source/` : gabarits et pages ;
- `assets/` : styles, scripts (`assets/js/site.js` pour les effets propres au LOMA), polices, images, images de partage ;
- `_audit/` : script d'audit et rapport de la version livrée ;
- `_suivi/` : relevé du site, directions, consignes Grok, captures de travail.
