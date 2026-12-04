/* Studios : ouverture en plans cotés à la même échelle, une fiche par studio, ce qui s'y tourne (pellicule),
   kit d'éclairage (projecteurs qui s'allument), inclus, bande de fin courte. */
import { html } from '../../outils/gabarit.mjs';
import { plan } from '../gabarits/plans.mjs';

export const page = { cle: 'studios', fichier: 'studios', imagePartage: 'studio-135-1280.webp' };

export default (c) => {
  const D = c.donnees.studios, S = D.liste;
  return html`
<section class="ouverture-studios ecran" id="debut">
  <div class="ouverture-texte">
    <p class="surtitre masque-ecran-bas" data-anime="gsap">${c.t('studios.ouverture.surtitre')}</p>
    <h1 class="titre-page" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('studios.ouverture.titre')}</span></span></h1>
    <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t('studios.ouverture.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'devis', params: 'projet=loma135', classe: 'bouton', texte: c.t('studios.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
    </div>
    <p class="hero-info" data-info-cle data-anime="gsap">${c.t('studios.ouverture.info')}</p>
  </div>
  <figure class="calque" data-iris-centre data-anime="gsap">
    <span class="calque-scan" data-effet="table-tracante" aria-hidden="true"></span>
    <div class="calque-plans">
      ${S.map((s) => html`<a class="calque-plan" href="#${s.id}" data-sans-transition>
        ${plan(s.id, { titre: c.s('studios.fiche.plan') + ' : ' + s.nom, classe: 'calque-svg' })}
        <span class="calque-nom">${s.nom}</span>
      </a>`)}
    </div>
    <figcaption class="calque-legende masque-ecran-bas">${c.t('studios.ouverture.echelle')}. ${c.t('studios.ouverture.echelleNote')}</figcaption>
  </figure>
</section>

${S.map((s, i) => html`
<section class="fiche-studio clair${i % 2 ? ' fiche-studio--inverse' : ''}" id="${s.id}" aria-labelledby="titre-${s.id}">
  <div class="conteneur fiche-grille">
    <div class="fiche-visuels">
      ${c.media({ nom: s.image, alt: s.nom, cadrage: s.cadrage, classe: 'fiche-photo', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-anime="rideau"' })}
      <div class="fiche-plan">
        <p class="surtitre">${c.t('studios.fiche.plan')}</p>
        <div class="fiche-plan-svg" data-trace-defile>${plan(s.id, { titre: c.s('studios.fiche.plan') + ' : ' + s.nom, effet: 'cotes' })}</div>
      </div>
    </div>
    <div class="fiche-texte">
      <p class="surtitre">${s.accroche}</p>
      <h2 id="titre-${s.id}" data-anime="lignes">${s.nom}</h2>
      <p class="fiche-resume">${s.resume}</p>
      <div class="fiche-tarifs" data-anime="cascade">
        <p class="fiche-tarif" data-prix><span>${c.t('commun.semaine')}</span><strong>${s.semaine}</strong></p>
        <p class="fiche-tarif" data-prix><span>${c.t('commun.weekend')}</span><strong>${s.weekend}</strong></p>
      </div>
      <p class="fiche-unite">${s.unite}. ${c.t('commun.kitPrix', { prix: s.kit })}</p>
      <dl class="fiche-mesures">
        ${s.mesures.map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}
      </dl>
      <p class="surtitre">${c.t('studios.fiche.usages')}</p>
      <ul class="puces">${s.usages.map((u) => html`<li>${u}</li>`)}</ul>
      <p class="fiche-actions">${c.lien('contact', { ancre: 'devis', params: `projet=${s.id}`, classe: 'bouton', texte: c.t('commun.devisPour', { nom: s.nom }) })}</p>
    </div>
  </div>
</section>`)}

<section class="pellicule-section" id="tournages" aria-labelledby="tournages-titre">
  <div class="conteneur section-tete">
    <h2 id="tournages-titre" data-anime="lignes">${c.t('studios.tournes.titre')}</h2>
    <p>${c.t('studios.tournes.texte')}</p>
  </div>
  <div class="pellicule" data-effet="pellicule" data-galerie tabindex="0" role="region" aria-label="${c.s('studios.tournes.titre')}">
    ${D.tournes.map((t) => html`<figure class="pellicule-image">
      ${c.media({ nom: t.image, alt: t.legende, classe: 'pellicule-media', sizes: '(max-width: 760px) 80vw, 34vw' })}
      <figcaption>${t.legende}</figcaption>
    </figure>`)}
  </div>
</section>

<section class="kit" id="kit" aria-labelledby="kit-titre">
  ${c.media({ nom: 'grok/kit-eclairage', alt: '', classe: 'kit-fond', cadrage: '60% 40%', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur kit-grille">
    <div class="kit-texte">
      <h2 id="kit-titre" data-anime="lignes">${c.t('studios.kit.titre')}</h2>
      <p>${c.t('studios.kit.texte')}</p>
      <p class="kit-prix" data-prix><strong>290 € HT</strong> ${c.t('studios.kit.prix135')}</p>
      <p class="kit-prix" data-prix><strong>150 € HT</strong> ${c.t('studios.kit.prix58')}</p>
    </div>
    <div class="kit-liste-bloc">
      <p class="surtitre">${c.t('studios.kit.liste')}</p>
      <ul class="kit-liste" data-effet="projecteurs">${D.kit.map((k) => html`<li><span class="lampe" aria-hidden="true"></span>${k}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="inclus clair" id="inclus" aria-labelledby="inclus-titre">
  <div class="conteneur">
    <h2 id="inclus-titre" data-anime="lignes">${c.t('studios.inclus.titre')}</h2>
    <ul class="inclus-liste" data-anime="cascade">${D.inclus.map((x) => html`<li>${x}</li>`)}</ul>
    <p class="inclus-note">${c.t('commun.associations')}</p>
  </div>
</section>

<section class="bande-fin" id="reserver" aria-labelledby="fin-studios">
  <div class="conteneur bande-fin-grille">
    <div>
      <h2 id="fin-studios" data-anime="lignes">${c.t('studios.fin.titre')}</h2>
      <p>${c.t('studios.fin.texte')}</p>
    </div>
    <p class="bande-fin-actions">${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('studios.fin.action') })}<a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>`;
};
