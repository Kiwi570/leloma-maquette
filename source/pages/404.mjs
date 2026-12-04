/* 404 : « Coupez ! » sur une mire de barres qui sautille, comme une fin de programme. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut">
  <div class="mire" data-iris-centre data-visuel data-effet="mire" role="img" aria-label="${c.s('introuvable.mire')}">
    <div class="mire-barres"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
    <div class="mire-bas"><span></span><span></span><span></span><span></span></div>
  </div>
  <div class="introuvable-texte">
    <h1 class="titre-page" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('introuvable.titre')}</span></span></h1>
    <p data-anime="gsap">${c.t('introuvable.texte')}</p>
    <p data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
    <p class="hero-info" data-info-cle data-anime="gsap"><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
