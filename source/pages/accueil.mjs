/* Accueil du LOMA, direction « La régie ».
   Plan : ouverture (viseur), LE MOMENT (la régie, data-moment), conducteur, espaces de travail, productions,
   éducation à l'image, accès (prompteur), appel final (clap). */
import { html, brut } from '../../outils/gabarit.mjs';
import { plan } from '../gabarits/plans.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/ouverture-camera-1280.webp' };

const viseur = (c) => html`<div class="viseur" aria-hidden="true">
  <span class="viseur-coin viseur-coin--hg"></span><span class="viseur-coin viseur-coin--hd"></span><span class="viseur-coin viseur-coin--bg"></span><span class="viseur-coin viseur-coin--bd"></span>
  <span class="viseur-halo"></span><span class="viseur-croix"></span><span class="viseur-af"></span>
  <span class="viseur-rec"><span class="viseur-point" data-iris-centre="disque"></span><span class="viseur-rec-texte">REC</span></span>
  <span class="viseur-tc" data-tc data-effet="time-code">00:00:00:00</span>
  <span class="viseur-format">16:9 · 25p</span>
</div>`;

const ouverture = (c) => html`
<section class="ouverture-accueil ecran" id="debut">
  <div class="ouverture-texte">
    <p class="surtitre masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre2')}</span></span><span class="ligne-masque"><span class="hero-ligne hero-ligne--fine">${c.t('accueil.hero.titre3')}</span></span></h1>
    <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('studios', { classe: 'bouton bouton--contour', texte: c.t('accueil.hero.action2') })}
    </div>
    <p class="hero-info" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
  <div class="ouverture-viseur">
    ${c.media({ nom: 'grok/ouverture-camera', alt: c.s('accueil.hero.alt'), cadrage: '62% 50%', cadrageMobile: '55% 60%', priorite: true, classe: 'ouverture-media', sizes: '(max-width: 760px) 100vw, 56vw' })}
    ${viseur(c)}
  </div>
</section>`;

const regie = (c) => {
  const S = c.donnees.studios.liste;
  const n = String(S.length).padStart(2, '0');
  return html`
<section class="regie" id="regie" data-moment data-scene data-entete-cache aria-labelledby="regie-titre">
  <div class="regie-cadre" data-collant>
    <header class="regie-barre">
      <p class="regie-surtitre"><span class="regie-rec" aria-hidden="true" data-boucle-css></span>${c.t('accueil.regie.surtitre')}</p>
      <h2 id="regie-titre">${c.t('accueil.regie.titre')}</h2>
      <p class="regie-consigne">${c.t('accueil.regie.consigne')}</p>
      <p class="regie-tc" aria-hidden="true"><span data-tc>00:00:00:00</span></p>
    </header>
    <div class="regie-grille">
      <div class="regie-pgm" data-effet="regie">
        <p class="regie-etiquette" aria-hidden="true">PGM · ${c.t('accueil.regie.programme')}</p>
        ${S.map((s, i) => c.media({ nom: s.image, alt: c.s('accueil.regie.programme') + ' : ' + s.nom, cadrage: s.cadrage, classe: `regie-image regie-image--${i}`, sizes: '(max-width: 760px) 100vw, 62vw' }))}
        <span class="regie-volet-bord" aria-hidden="true"></span>
        <div class="regie-trame" aria-hidden="true"></div>
        ${S.map((s, i) => html`<div class="regie-chyron${i === 0 ? ' actif' : ''}" data-i="${i}" aria-hidden="true">
          <p class="regie-chyron-nom">${s.nom}</p>
          <p class="regie-chyron-ligne">${s.accroche}  ·  ${s.usagesCourts}</p>
        </div>`)}
      </div>
      <div class="regie-fiches">
        ${S.map((s, i) => html`<article class="regie-fiche${i === 0 ? ' actif' : ''}" data-i="${i}" aria-labelledby="regie-${s.id}">
          <header class="regie-fiche-tete">
            <p class="regie-cam"><span class="tally" aria-hidden="true"></span>${s.cam}</p>
            <h3 id="regie-${s.id}">${s.nom}</h3>
            <p class="regie-compte" aria-hidden="true">${String(i + 1).padStart(2, '0')} / ${n}</p>
          </header>
          <div class="regie-plan-cadre">
            ${plan(s.id, { titre: c.s('studios.fiche.plan') + ' : ' + s.nom, classe: 'regie-plan', grille: true })}
            <p class="regie-plan-legende">${c.t('accueil.regie.' + s.regie.vue)} · ${c.t('accueil.regie.echelle')}</p>
          </div>
          <dl class="regie-chiffres" aria-label="${c.s('accueil.regie.chiffres')}">
            ${s.regie.chiffres.map(([l, v, d]) => html`<div><dt>${l}</dt><dd><strong data-compte="${v}">${v}</strong><span>${d}</span></dd></div>`)}
          </dl>
          <p class="regie-detail" data-prix>${s.regie.detail}</p>
          <p class="regie-actions">
            ${c.lien('contact', { ancre: 'devis', params: `projet=${s.id}`, classe: 'bouton', texte: html`${c.t('accueil.regie.devis')}<span class="visuellement-cache"> pour le ${s.nom}</span>` })}
            ${c.lien('studios', { ancre: s.id, classe: 'lien-fleche', texte: html`${c.t('accueil.regie.voir')}<span class="visuellement-cache"> : ${s.nom}</span>` })}
          </p>
        </article>`)}
      </div>
      <div class="regie-pupitre">
        <div class="regie-sources" role="group" aria-label="${c.s('accueil.regie.sources')}">
          ${S.map((s, i) => html`<button type="button" class="regie-source${i === 0 ? ' antenne' : i === 1 ? ' apercu' : ''}" data-aller="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}">
            <span class="regie-vignette-cadre">
              ${c.media({ nom: s.image, alt: '', cadrage: s.cadrage, classe: 'regie-vignette', sizes: '200px' })}
              <span class="regie-badge" aria-hidden="true"><span class="regie-badge-pgm">PGM</span><span class="regie-badge-pvw">${c.t('accueil.regie.apercu')}</span></span>
              <span class="regie-jauge" aria-hidden="true"></span>
            </span>
            <span class="regie-source-nom"><span class="tally" aria-hidden="true"></span>${s.cam} · ${s.nom}</span>
          </button>`)}
        </div>
        <div class="regie-levier" aria-hidden="true" title="${c.s('accueil.regie.levier')}">
          <span class="regie-levier-boite"><span class="regie-rail"></span><span class="regie-poignee" data-effet="levier"></span></span>
          <span class="regie-auto" data-fondu="${c.s('accueil.regie.fondu')}" data-volet="${c.s('accueil.regie.volet')}">${c.t('accueil.regie.mix')}</span>
        </div>
      </div>
    </div>
  </div>
</section>`;
};

const conducteur = (c) => html`
<section class="conducteur clair" id="programme" aria-labelledby="conducteur-titre">
  <div class="conteneur conducteur-grille">
    <div class="conducteur-tete">
      <p class="surtitre">${c.t('accueil.conducteur.surtitre')}</p>
      <h2 id="conducteur-titre" data-anime="lignes">${c.t('accueil.conducteur.titre')}</h2>
      <p>${c.t('accueil.conducteur.texte')}</p>
      <div class="conducteur-ecran" aria-hidden="true">
        ${c.donnees.offre.conducteur.map((r, i) => c.media({ nom: r.image, alt: '', classe: `conducteur-image${i === 0 ? ' actif' : ''}`, sizes: '40vw' }))}
        <span class="conducteur-onair">${c.t('accueil.conducteur.antenne')}</span>
      </div>
    </div>
    <ol class="conducteur-liste">
      <li class="conducteur-tete-lecture" aria-hidden="true" data-effet="conducteur"><span></span></li>
      ${c.donnees.offre.conducteur.map((r, i) => html`<li class="conducteur-ligne${i === 0 ? ' antenne' : ''}" data-i="${i}">
        ${c.media({ nom: r.image, alt: '', classe: 'conducteur-vignette', sizes: '30vw' })}
        <div>
          <h3>${r.titre}</h3>
          <p>${r.texte}</p>
        </div>
        ${c.lien(r.page, { ancre: r.ancre, params: r.params || '', classe: 'lien-fleche', texte: c.t('accueil.conducteur.voir'), attrs: `aria-label="${c.s('accueil.conducteur.voir')} : ${r.titre}"` })}
      </li>`)}
    </ol>
  </div>
</section>`;

const espaces = (c) => {
  const o = c.donnees.offre;
  return html`
<section class="espaces clair" id="espaces" aria-labelledby="espaces-titre">
  <div class="conteneur">
    <div class="section-tete">
      <p class="surtitre">${c.t('accueil.espaces.surtitre')}</p>
      <h2 id="espaces-titre" data-anime="lignes">${c.t('accueil.espaces.titre')}</h2>
      <p>${c.t('accueil.espaces.texte')}</p>
    </div>
    <div class="espaces-cartes" data-anime="cascade">
      <article class="carte-espace carte-espace--cowork" data-survol="incline" data-survol-force="4">
        ${c.media({ nom: 'coworking', alt: c.s('accueil.espaces.coworking'), classe: 'carte-espace-media', sizes: '(max-width: 760px) 100vw, 33vw' })}
        <h3>${c.t('accueil.espaces.coworking')}</h3>
        <p>${c.t('accueil.espaces.coworkingDetail')}</p>
        <div class="levier-tarifs" data-levier>
          <div class="levier-choix" role="group" aria-label="${c.s('accueil.espaces.duree')}">
            ${o.coworking.map((t, i) => html`<button type="button" data-tarif="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}">${t.libelle}</button>`)}
            <span class="levier-curseur" data-effet="levier-tarifs" aria-hidden="true"></span>
          </div>
          <p class="levier-prix" aria-live="polite" data-prix>${o.coworking.map((t, i) => html`<span class="levier-valeur${i === 0 ? ' actif' : ''}" data-i="${i}"><strong>${t.prix}</strong> ${t.detail}</span>`)}</p>
        </div>
      </article>
      <article class="carte-espace" data-survol="incline" data-survol-force="4">
        ${c.media({ nom: 'bureaux', alt: c.s('accueil.espaces.bureaux'), classe: 'carte-espace-media', sizes: '(max-width: 760px) 100vw, 33vw' })}
        <h3>${c.t('accueil.espaces.bureaux')}</h3>
        <p>${c.t('accueil.espaces.bureauxDetail')}</p>
        <p class="carte-prix" data-prix><strong>${c.t('accueil.espaces.bureauxPrix')}</strong> ${c.t('accueil.espaces.bureauxUnite')}</p>
      </article>
      <article class="carte-espace" data-survol="incline" data-survol-force="4">
        ${c.media({ nom: 'salle-reunion', alt: c.s('accueil.espaces.salle'), classe: 'carte-espace-media', sizes: '(max-width: 760px) 100vw, 33vw' })}
        <h3>${c.t('accueil.espaces.salle')}</h3>
        <p>${c.t('accueil.espaces.salleDetail')}</p>
        <p class="carte-prix" data-prix><strong>${c.t('accueil.espaces.sallePrix')}</strong> ${c.t('accueil.espaces.salleUnite')}</p>
      </article>
    </div>
    <p class="section-suite">${c.lien('espaces-de-travail', { classe: 'lien-fleche', texte: c.t('accueil.espaces.voir') })}</p>
  </div>
</section>`;
};

const productions = (c) => {
  const P = c.donnees.offre.productions;
  return html`
<section class="productions" id="productions" aria-labelledby="productions-titre">
  <div class="conteneur productions-grille">
    <div class="productions-texte">
      <p class="surtitre">${c.t('accueil.productions.surtitre')}</p>
      <h2 id="productions-titre" data-anime="lignes">${c.t('accueil.productions.titre')}</h2>
      <p>${c.t('accueil.productions.texte')}</p>
      <div class="productions-fiches">
        ${P.map((p, i) => html`<div class="productions-fiche${i === 0 ? ' actif' : ''}" data-i="${i}"><h3>${p.titre}</h3><p>${p.texte}</p></div>`)}
      </div>
      <p>${c.lien('contact', { ancre: 'devis', params: 'projet=production', classe: 'bouton', texte: c.t('accueil.productions.action') })}</p>
    </div>
    <div class="productions-moniteur" aria-hidden="true">
      ${P.map((p, i) => p.image ? c.media({ nom: p.image, alt: '', classe: `productions-image${i === 0 ? ' actif' : ''}`, sizes: '(max-width: 760px) 100vw, 40vw' }) : html`<div class="productions-image productions-mire" data-visuel><span></span><span></span><span></span><span></span><span></span><span></span><span></span><p>${c.t('accueil.productions.pub')}</p></div>`)}
    </div>
  </div>
  <div class="conteneur">
    <div class="piste" role="group" aria-label="${c.s('accueil.productions.piste')}">
      <span class="piste-tete" data-effet="piste-montage" aria-hidden="true"></span>
      ${P.map((p, i) => html`<button type="button" class="piste-clip${i === 0 ? ' actif' : ''}" data-clip="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}" style="--l:${[1.2, 1, .9, 1.1, 1.3, .8][i]}">${p.image ? html`<img class="piste-vignette" src="/assets/images/${p.image}-1024.webp" alt="" width="1024" height="1280" loading="lazy" decoding="async">` : html`<span class="piste-vignette piste-vignette--mire" aria-hidden="true"></span>`}<span>${p.titre}</span></button>`)}
    </div>
  </div>
</section>`;
};

const education = (c) => html`
<section class="education" id="education" aria-labelledby="education-titre">
  <div class="conteneur">
    <div class="education-tete">
      <div>
        <p class="surtitre">${c.t('accueil.education.surtitre')}</p>
        <h2 id="education-titre" data-anime="lignes">${c.t('accueil.education.titre')}</h2>
        <p>${c.t('accueil.education.texte')}</p>
      </div>
      <p class="onair" data-effet="on-air" aria-hidden="true">${c.t('accueil.education.antenne')}</p>
    </div>
    <div class="ateliers-cartes" data-anime="cascade">
      ${c.donnees.offre.ateliers.map((a) => html`<article class="carte-atelier" data-survol="incline" data-survol-force="4">
        ${c.media({ nom: a.image, alt: a.titre, classe: 'carte-atelier-media', sizes: '(max-width: 760px) 100vw, 33vw' })}
        <h3>${a.titre}</h3>
        <p class="carte-atelier-sous">${a.sous}${a.duree ? ` · ${a.duree}` : ''}</p>
      </article>`)}
    </div>
    <p class="section-suite">${c.lien('education-a-l-image', { classe: 'bouton bouton--contour', texte: c.t('accueil.education.action') })}</p>
  </div>
</section>`;

const acces = (c) => html`
<section class="acces clair" id="acces" aria-labelledby="acces-titre">
  <div class="conteneur acces-grille">
    ${c.media({ nom: 'facade', alt: c.s('accueil.acces.alt'), cadrage: '60% 60%', classe: 'acces-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="parallaxe"' })}
    <div>
      <p class="surtitre">${c.t('accueil.acces.surtitre')}</p>
      <h2 id="acces-titre" data-anime="lignes">${c.t('accueil.acces.titre')}</h2>
      <div class="prompteur">
        <p class="prompteur-etiquette" aria-hidden="true">${c.t('accueil.acces.prompteur')}</p>
        <div class="prompteur-texte">
          <span class="prompteur-repere" data-effet="prompteur" aria-hidden="true"></span>
          <p>${c.t('accueil.acces.l1')}</p><p>${c.t('accueil.acces.l2')}</p><p>${c.t('accueil.acces.l3')}</p><p>${c.t('accueil.acces.l4')}</p><p>${c.t('accueil.acces.l5')}</p>
        </div>
      </div>
      <p class="acces-actions">
        <a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
        ${c.lien('contact', { ancre: 'devis', classe: 'bouton bouton--contour', texte: c.t('accueil.acces.action') })}
      </p>
    </div>
  </div>
</section>`;

const fin = (c) => html`
<section class="fin-clap" id="action" aria-labelledby="fin-titre">
  <div class="conteneur fin-grille">
    <svg class="clap" viewBox="0 0 300 250" aria-hidden="true" data-effet="clap">
      <g class="clap-bras"><rect x="20" y="40" width="260" height="38" rx="4" fill="#16161D"/><path d="M40 40 L70 78 H100 L70 40Z M120 40 L150 78 H180 L150 40Z M200 40 L230 78 H260 L230 40Z" fill="#F3F1EC"/></g>
      <rect x="20" y="86" width="260" height="38" rx="4" fill="#16161D"/><path d="M40 86 L70 124 H100 L70 86Z M120 86 L150 124 H180 L150 86Z M200 86 L230 124 H260 L230 86Z" fill="#F3F1EC"/>
      <rect x="20" y="124" width="260" height="110" fill="#16161D"/>
      <path d="M20 168 H280 M120 168 V234 M200 168 V234" stroke="#F3F1EC" stroke-width="2"/>
      <text x="34" y="154" fill="#F3F1EC" class="clap-texte">${c.s('accueil.fin.clapProd')}</text>
      <text x="34" y="190" fill="#F3F1EC" class="clap-petit">${c.s('accueil.fin.clapScene')}</text>
      <text x="134" y="190" fill="#F3F1EC" class="clap-petit">${c.s('accueil.fin.clapPrise')}</text>
      <text x="34" y="224" fill="#F3F1EC" class="clap-grand">1</text>
      <text x="134" y="224" fill="#F3F1EC" class="clap-grand">1</text>
      <circle cx="240" cy="205" r="16" fill="#E8352B"/>
    </svg>
    <div>
      <h2 id="fin-titre" class="fin-titre"><span>${c.t('accueil.fin.titre1')}</span> <span>${c.t('accueil.fin.titre2')}</span></h2>
      <p>${c.t('accueil.fin.texte')}</p>
      <p class="fin-actions">
        ${c.lien('contact', { ancre: 'devis', classe: 'bouton bouton--clair', texte: c.t('accueil.fin.action'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
      </p>
    </div>
  </div>
</section>`;

export default (c) => html`${ouverture(c)}${regie(c)}${conducteur(c)}${espaces(c)}${productions(c)}${education(c)}${acces(c)}${fin(c)}`;
