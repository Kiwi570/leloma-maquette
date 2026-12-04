/* Espaces de travail : ouverture sur le prix en très grand, coworking (levier des tarifs), bureaux,
   salle de réunion (30 chaises qui se placent), services compris, bande de fin courte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'espaces-de-travail', fichier: 'espaces-de-travail', imagePartage: 'coworking-salon-1168.webp' };

/* 30 chaises autour d'une grande table : 12 de chaque côté, 3 à chaque bout (positions en % du plan). */
const chaises = [
  ...Array.from({ length: 12 }, (_, i) => [17 + i * 6, 14, 0]),
  ...Array.from({ length: 3 }, (_, i) => [92, 33 + i * 17, 90]),
  ...Array.from({ length: 12 }, (_, i) => [83 - i * 6, 86, 180]),
  ...Array.from({ length: 3 }, (_, i) => [8, 67 - i * 17, 270]),
];

export default (c) => {
  const o = c.donnees.offre;
  return html`
<section class="ouverture-espaces ecran" id="debut">
  ${c.media({ nom: 'grok/espaces-bureau', alt: '', cadrage: '70% 55%', cadrageMobile: '50% 70%', priorite: true, classe: 'ouverture-espaces-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="ouverture-espaces-contenu">
    <div class="ouverture-texte">
      <p class="surtitre masque-ecran-bas" data-anime="gsap">${c.t('espaces.ouverture.surtitre')}</p>
      <h1 class="titre-page" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('espaces.ouverture.titre')}</span></span></h1>
      <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t('espaces.ouverture.texte')}</p>
      <div class="hero-actions" data-anime="gsap">
        ${c.lien('contact', { ancre: 'devis', params: 'projet=coworking', classe: 'bouton', texte: c.t('espaces.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      </div>
    </div>
    <p class="prix-geant" data-iris-centre data-info-cle data-anime="gsap"><span class="prix-geant-chiffre">${c.t('espaces.ouverture.prix')}</span><span class="prix-geant-unite">${c.t('espaces.ouverture.prixUnite')}</span></p>
  </div>
</section>

<section class="espace-bloc clair" id="coworking" aria-labelledby="coworking-titre">
  <div class="conteneur espace-grille">
    <div class="espace-photos">
      ${c.media({ nom: 'coworking-salon', alt: c.s('espaces.coworking.titre'), classe: 'espace-photo', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
      ${c.media({ nom: 'coworking', alt: c.s('espaces.coworking.titre'), classe: 'espace-photo espace-photo--petite', sizes: '(max-width: 760px) 60vw, 24vw', attrs: 'data-fx="vitesse"' })}
    </div>
    <div>
      <h2 id="coworking-titre" data-anime="lignes">${c.t('espaces.coworking.titre')}</h2>
      <p>${c.t('espaces.coworking.texte')}</p>
      <div class="levier-tarifs levier-tarifs--grand" data-levier>
        <div class="levier-choix" role="group" aria-label="${c.s('accueil.espaces.duree')}">
          ${o.coworking.map((t, i) => html`<button type="button" data-tarif="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}">${t.libelle}</button>`)}
          <span class="levier-curseur" data-effet="levier-tarifs" aria-hidden="true"></span>
        </div>
        <p class="levier-prix" aria-live="polite" data-prix>${o.coworking.map((t, i) => html`<span class="levier-valeur${i === 0 ? ' actif' : ''}" data-i="${i}"><strong>${t.prix}</strong> ${t.detail}</span>`)}</p>
      </div>
      <p>${c.lien('contact', { ancre: 'devis', params: 'projet=coworking', classe: 'bouton', texte: c.t('espaces.coworking.action') })}</p>
    </div>
  </div>
</section>

<section class="espace-bloc clair espace-bloc--inverse" id="bureaux" aria-labelledby="bureaux-titre">
  <div class="conteneur espace-grille">
    <div>
      <h2 id="bureaux-titre" data-anime="lignes">${c.t('espaces.bureaux.titre')}</h2>
      <p>${c.t('espaces.bureaux.texte')}</p>
      <p class="carte-prix carte-prix--grand" data-prix><strong>${c.t('espaces.bureaux.prix')}</strong> ${c.t('espaces.bureaux.unite')}</p>
      <p>${c.lien('contact', { ancre: 'devis', params: 'projet=bureau', classe: 'bouton', texte: c.t('espaces.bureaux.action') })}</p>
    </div>
    ${c.media({ nom: 'bureaux', alt: c.s('espaces.bureaux.titre'), classe: 'espace-photo', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="salle" id="salle" aria-labelledby="salle-titre">
  <div class="conteneur salle-grille">
    <div>
      <h2 id="salle-titre" data-anime="lignes">${c.t('espaces.salle.titre')}</h2>
      <p>${c.t('espaces.salle.texte')}</p>
      <div class="salle-plan" data-effet="chaises" role="img" aria-label="${c.s('espaces.salle.table')}">
        <span class="salle-table"></span>
        ${chaises.map(([x, y, r], i) => html`<span class="chaise" style="--x:${x}%;--y:${y}%;--r:${r}deg;--i:${i}"></span>`)}
      </div>
      <p class="chaises-legende">${c.t('espaces.salle.places')}</p>
    </div>
    <div>
      ${c.media({ nom: 'salle-reunion', alt: c.s('espaces.salle.titre'), classe: 'espace-photo', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="zoom"' })}
      <table class="tarifs">
        <caption class="visuellement-cache">${c.t('espaces.salle.titre')}</caption>
        <tbody>${o.salle.map((t) => html`<tr><th scope="row">${t.libelle} <span>${t.detail}</span></th><td data-prix><strong>${t.prix}</strong></td></tr>`)}</tbody>
      </table>
      <p class="tarifs-note">${c.t('espaces.salle.associations')}</p>
      <p>${c.lien('contact', { ancre: 'devis', params: 'projet=salle', classe: 'bouton', texte: c.t('espaces.salle.action') })}</p>
    </div>
  </div>
</section>

<section class="services clair" id="services" aria-labelledby="services-titre">
  <div class="conteneur">
    <h2 id="services-titre" data-anime="lignes">${c.t('espaces.services.titre')}</h2>
    <ul class="inclus-liste" data-anime="cascade">${o.services.map((x) => html`<li>${x}</li>`)}</ul>
  </div>
</section>

<section class="bande-fin" id="reserver" aria-labelledby="fin-espaces">
  <div class="conteneur bande-fin-grille">
    <div>
      <h2 id="fin-espaces" data-anime="lignes">${c.t('espaces.fin.titre')}</h2>
      <p>${c.t('espaces.fin.texte')}</p>
    </div>
    <div class="bande-fin-actions">
      <p class="bande-fin-choix"><span>${c.t('espaces.fin.choix')}</span>${c.lien('contact', { ancre: 'devis', params: 'projet=coworking', classe: 'puce-lien', texte: c.t('accueil.espaces.coworking') })}${c.lien('contact', { ancre: 'devis', params: 'projet=bureau', classe: 'puce-lien', texte: c.t('accueil.espaces.bureaux') })}${c.lien('contact', { ancre: 'devis', params: 'projet=salle', classe: 'puce-lien', texte: c.t('accueil.espaces.salle') })}</p>
      <p>${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('espaces.fin.action') })} <a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
  </div>
</section>`;
};
