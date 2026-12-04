/* Éducation à l'image : grand titre avec le voyant ON AIR, puis bandeau photo ; trois ateliers, chacun avec
   sa petite animation (incrustation sur fond vert, frise du feu de camp au streaming, tirage des rôles). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'education-a-l-image', fichier: 'education-a-l-image', imagePartage: 'ateliers-regie-1280.webp' };

export default (c) => {
  const A = c.donnees.offre.ateliers, F = c.donnees.offre.frise, R = c.donnees.offre.roles;
  const [fond, histoire, plateau] = A;
  return html`
<section class="ouverture-education" id="debut">
  <div class="conteneur ouverture-education-tete">
    <div class="ouverture-texte">
      <p class="surtitre masque-ecran-bas" data-anime="gsap">${c.t('education.ouverture.surtitre')}</p>
      <h1 class="titre-page titre-page--large" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('education.ouverture.titre')}</span></span></h1>
      <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t('education.ouverture.texte')}</p>
      <div class="hero-actions" data-anime="gsap">
        ${c.lien('contact', { ancre: 'devis', params: 'projet=atelier', classe: 'bouton', texte: c.t('education.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      </div>
      <p class="hero-info" data-info-cle data-anime="gsap">${c.t('education.ouverture.info')}</p>
    </div>
    <p class="onair onair--grand" data-iris-centre data-effet="on-air" aria-hidden="true">${c.t('education.ouverture.antenne')}</p>
  </div>
  ${c.media({ nom: 'ateliers-regie', alt: c.s('education.ouverture.alt'), cadrage: '45% 55%', priorite: true, classe: 'bandeau-education', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
</section>

<section class="education-intro clair" id="principe" aria-labelledby="principe-titre">
  <div class="conteneur education-intro-grille">
    <h2 id="principe-titre" data-anime="lignes">${c.t('education.intro.titre')}</h2>
    <p>${c.t('education.intro.texte')}</p>
  </div>
</section>

<section class="atelier" id="${fond.id}" aria-labelledby="titre-${fond.id}">
  <div class="conteneur atelier-grille">
    <figure class="incrustation" data-effet="incrustation">
      ${c.media({ nom: fond.image, alt: fond.titre, classe: 'incrustation-photo', sizes: '(max-width: 760px) 100vw, 45vw' })}
      <canvas class="incrustation-canvas" aria-hidden="true"></canvas>
      <figcaption class="incrustation-etiquette" aria-hidden="true"><span>${c.t('education.fondVert.avant')}</span><span>${c.t('education.fondVert.apres')}</span></figcaption>
    </figure>
    <div>
      <p class="surtitre">${fond.sous} · ${c.t('education.duree')} ${fond.duree}</p>
      <h2 id="titre-${fond.id}" data-anime="lignes">${fond.titre}</h2>
      <p>${fond.texte}</p>
      <p class="atelier-public">${fond.public}</p>
    </div>
  </div>
</section>

<section class="atelier clair atelier--inverse" id="${histoire.id}" aria-labelledby="titre-${histoire.id}">
  <div class="conteneur atelier-grille">
    <div>
      <p class="surtitre">${histoire.sous} · ${c.t('education.duree')} ${histoire.duree}</p>
      <h2 id="titre-${histoire.id}" data-anime="lignes">${histoire.titre}</h2>
      <p>${histoire.texte}</p>
      <div class="frise" data-effet="frise-ecrans">
        <p class="surtitre">${c.t('education.frise')}</p>
        <ol>${F.map((x, i) => html`<li style="--i:${i}">${x}</li>`)}</ol>
        <span class="frise-point" aria-hidden="true"></span>
      </div>
    </div>
    ${c.media({ nom: histoire.image, alt: histoire.titre, classe: 'atelier-photo', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="atelier" id="${plateau.id}" aria-labelledby="titre-${plateau.id}">
  <div class="conteneur atelier-grille">
    ${c.media({ nom: plateau.image, alt: plateau.titre, classe: 'atelier-photo', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="zoom"' })}
    <div>
      <p class="surtitre">${plateau.sous}</p>
      <h2 id="titre-${plateau.id}" data-anime="lignes">${plateau.titre}</h2>
      <p>${plateau.texte}</p>
      <p class="surtitre">${c.t('education.roles')}</p>
      <ul class="roles" data-effet="roles">${R.map((r, i) => html`<li style="--i:${i}">${r}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="bande-fin" id="organiser" aria-labelledby="fin-education">
  <div class="conteneur bande-fin-grille">
    <div>
      <h2 id="fin-education" data-anime="lignes">${c.t('education.fin.titre')}</h2>
      <p>${c.t('education.fin.texte')}</p>
    </div>
    <p class="bande-fin-actions">${c.lien('contact', { ancre: 'devis', params: 'projet=atelier', classe: 'bouton', texte: c.t('education.fin.action') })}<a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>`;
};
