/* Contact : ouverture (numéro en très grand, façade), demande de devis en trois étapes avec récapitulatif,
   accès avec le badge plateau qui se balance. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'facade-1280.webp' };

export default (c) => {
  const o = c.donnees.offre, d = (k) => c.t(`contact.devis.${k}`);
  const durees = c.s('contact.devis.dureeChoix').split('|');
  return html`
<section class="ouverture-contact ecran" id="debut">
  <div class="ouverture-texte">
    <p class="surtitre masque-ecran-bas" data-anime="gsap">${c.t('contact.ouverture.surtitre')}</p>
    <h1 class="titre-page" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('contact.ouverture.titre')}</span></span></h1>
    <p class="hero-intro masque-ecran-bas" data-anime="gsap">${c.t('contact.ouverture.texte')}</p>
    <p class="numero-geant" data-info-cle data-anime="gsap"><a href="tel:${c.site.contact.telephoneLien}" aria-label="${c.s('contact.ouverture.appeler')} : ${c.site.contact.telephone}">${c.site.contact.telephone}</a></p>
    <div class="hero-actions" data-anime="gsap">
      <a class="bouton" href="#devis" data-action-principale data-sans-transition>${c.t('contact.ouverture.action')}</a>
      <a class="bouton bouton--contour" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a>
    </div>
  </div>
  <div class="ouverture-contact-visuel">
    ${c.media({ nom: 'facade', alt: c.s('accueil.acces.alt'), cadrage: '60% 55%', priorite: true, classe: 'ouverture-contact-photo', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  </div>
</section>

<section class="devis clair" id="devis" aria-labelledby="devis-titre">
  <div class="conteneur devis-grille">
    <div>
      <h2 id="devis-titre" data-anime="lignes">${d('titre')}</h2>
      <p>${d('texte')}</p>
      <ol class="etapes" aria-hidden="true">
        <li class="actif" data-etape-repere="1"><span>1</span>${d('etape1')}</li>
        <li data-etape-repere="2"><span>2</span>${d('etape2')}</li>
        <li data-etape-repere="3"><span>3</span>${d('etape3')}</li>
      </ol>
      <form class="formulaire" data-formulaire data-etapes data-requis="${c.s('contact.devis.requis')}" data-vide="${c.s('contact.devis.recapVide')}" action="#" method="post">
        <p class="etape-compte" aria-live="polite" data-etape-compte data-modele="${c.s('contact.devis.etapeSur')}">${c.t('contact.devis.etapeSur', { n: 1 })}</p>
        <fieldset class="etape actif" data-etape="1">
          <legend>${d('etape1')}</legend>
          <div class="champ">
            <label for="projet">${d('projet')}</label>
            <select id="projet" name="projet" required>
              <option value="">${d('choisir')}</option>
              ${o.projets.map((p) => html`<option value="${p.valeur}">${p.libelle}</option>`)}
            </select>
          </div>
          <div class="champ">
            <label for="message">${d('message')}</label>
            <textarea id="message" name="message" rows="4" placeholder="${c.s('contact.devis.messageAide')}"></textarea>
          </div>
          <p class="etape-actions"><button type="button" class="bouton" data-suivant>${d('suivant')}</button></p>
        </fieldset>
        <fieldset class="etape" data-etape="2">
          <legend>${d('etape2')}</legend>
          <div class="champ"><label for="date">${d('date')}</label><input id="date" name="date" type="date" required></div>
          <div class="champ">
            <label for="duree">${d('duree')}</label>
            <select id="duree" name="duree" required><option value="">${d('choisir')}</option>${durees.map((x) => html`<option>${x}</option>`)}</select>
          </div>
          <div class="champ"><label for="personnes">${d('personnes')}</label><input id="personnes" name="personnes" type="number" min="1" max="300" inputmode="numeric"></div>
          <p class="etape-actions"><button type="button" class="bouton bouton--contour" data-precedent>${d('precedent')}</button><button type="button" class="bouton" data-suivant>${d('suivant')}</button></p>
        </fieldset>
        <fieldset class="etape" data-etape="3">
          <legend>${d('etape3')}</legend>
          <div class="champs-2">
            <div class="champ"><label for="prenom">${d('prenom')}</label><input id="prenom" name="prenom" autocomplete="given-name" required></div>
            <div class="champ"><label for="nom">${d('nom')}</label><input id="nom" name="nom" autocomplete="family-name" required></div>
          </div>
          <div class="champs-2">
            <div class="champ"><label for="telephone">${d('telephone')}</label><input id="telephone" name="telephone" type="tel" autocomplete="tel" required></div>
            <div class="champ"><label for="email">${d('email')}</label><input id="email" name="email" type="email" autocomplete="email" required></div>
          </div>
          <div class="champ"><label for="societe">${d('societe')}</label><input id="societe" name="societe" autocomplete="organization"></div>
          <p class="mention-donnees">${d('rgpd')}</p>
          <p class="etape-actions"><button type="button" class="bouton bouton--contour" data-precedent>${d('precedent')}</button><button type="submit" class="bouton">${d('envoyer')}</button></p>
          <div data-message-envoi role="status" hidden></div>
        </fieldset>
      </form>
    </div>
    <aside class="recap" aria-labelledby="recap-titre">
            <h3 id="recap-titre">${d('recap')}</h3>
      <dl class="recap-liste" data-recap aria-live="polite">
        <div><dt>${d('etape1')}</dt><dd data-recap-champ="projet">${d('recapVide')}</dd></div>
        <div><dt>${d('date')}</dt><dd data-recap-champ="date">·</dd></div>
        <div><dt>${d('duree')}</dt><dd data-recap-champ="duree">·</dd></div>
        <div><dt>${d('personnes')}</dt><dd data-recap-champ="personnes">·</dd></div>
      </dl>
    </aside>
  </div>
</section>

<section class="acces-contact" id="acces" aria-labelledby="acces-titre">
  <div class="conteneur acces-contact-grille">
    <div>
      <h2 id="acces-titre" data-anime="lignes">${c.t('contact.acces.titre')}</h2>
      <p class="acces-adresse">${c.t('contact.acces.adresse')}</p>
      <ul class="puces puces--sombre">
        <li>${c.t('contact.acces.plainpied')}</li>
        <li>${c.t('contact.acces.parking')}</li>
        <li>${c.t('contact.acces.horaires')}</li>
      </ul>
      <p class="acces-actions">
        <a class="bouton" href="https://www.google.com/maps/search/?api=1&amp;query=9%20rue%20Ren%C3%A9%20Cassin%2091300%20Massy" target="_blank" rel="noopener">${c.t('contact.acces.itineraire')}</a>
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
      </p>
    </div>
    <div class="badge-zone">
      <div class="badge" data-effet="badge" aria-hidden="true">
        <span class="badge-trou"></span>
        <img src="/assets/images/logo.svg" alt="" width="412" height="72">
        <p class="badge-titre">${c.t('contact.acces.badge')}</p>
        <p class="badge-texte">${c.site.contact.adresse}</p>
      </div>
    </div>
  </div>
</section>`;
};
