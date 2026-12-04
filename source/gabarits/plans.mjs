/* Plans cotés des studios, d'après les fiches techniques du LOMA, tous à la même échelle (20 px par mètre).
   Chaque trait qui se dessine porte data-trait et pathLength="1" (tracé de 1 à 0, sans mesure de longueur).
   Le studio photo n'a pas de plan au sol publié : on dessine sa coupe (cyclo, hauteur 2,8 m). */
import { html, brut } from '../../outils/gabarit.mjs';

let T = 'data-trait pathLength="1"';

const plans = {
  loma135: () => brut(`
    <path ${T} class="plan-mur" d="M10 10 H200 V294 H150"/>
    <path ${T} class="plan-mur" d="M140 294 H10 V266"/>
    <path ${T} class="plan-mur" d="M10 252 V10"/>
    <path ${T} class="plan-fin" d="M10 240 H200"/>
    <rect ${T} class="plan-pointille" x="18" y="98" width="180" height="120"/>
    <path ${T} class="plan-pointille" d="M108 98 V218 M18 158 H198"/>
    <path ${T} class="plan-vert" d="M14 98 V218"/>
    <rect ${T} class="plan-fin" x="132" y="264" width="60" height="30"/>
    <text class="plan-cote" x="105" y="6" text-anchor="middle">9,50 m</text>
    <text class="plan-cote" x="208" y="125" transform="rotate(90 208 125)" text-anchor="middle">11,50 m</text>
    <text class="plan-legende" x="105" y="58" text-anchor="middle">Plateau 110 m²</text>
    <text class="plan-legende" x="105" y="74" text-anchor="middle">Hauteur 5 m</text>
    <text class="plan-petit" x="108" y="232" text-anchor="middle">Grid 9 × 6 m</text>
    <text class="plan-petit" x="162" y="283" text-anchor="middle">Stock</text>`),
  loma58: () => brut(`
    <path ${T} class="plan-mur" d="M10 10 H130 V204 H112"/>
    <path ${T} class="plan-mur" d="M100 204 H10 V180"/>
    <path ${T} class="plan-mur" d="M10 166 V10"/>
    <text class="plan-cote" x="70" y="6" text-anchor="middle">6 m</text>
    <text class="plan-cote" x="138" y="107" transform="rotate(90 138 107)" text-anchor="middle">9,7 m</text>
    <text class="plan-legende" x="70" y="100" text-anchor="middle">58 m²</text>
    <text class="plan-legende" x="70" y="116" text-anchor="middle">Hauteur 2,8 m</text>`),
  'studio-photo': () => brut(`
    <path ${T} class="plan-mur" d="M20 140 H200"/>
    <path ${T} class="plan-vert-clair" d="M150 140 H70 Q40 140 40 110 V84"/>
    <path ${T} class="plan-mur" d="M30 140 V84"/>
    <path ${T} class="plan-fin" d="M210 140 V84"/>
    <text class="plan-cote" x="216" y="116" text-anchor="start">2,8 m</text>
    <text class="plan-legende" x="110" y="162" text-anchor="middle">Coupe du cyclo</text>
    <text class="plan-petit" x="110" y="178" text-anchor="middle">Fonds de couleur sur demande</text>`),
};

/* Chaque dessin est centré dans le même cadre (même échelle pour les trois studios). */
const CENTRE = { loma135: '13 4', loma58: '48 52', 'studio-photo': '-6 26' };
const ECHELLE = brut('<g class="plan-echelle"><path d="M25 314 H125 M25 309 V319 M75 311 V317 M125 309 V319"/><text x="75" y="333" text-anchor="middle">5 m</text></g>');

export function plan(id, { titre = '', classe = '', effet = '', echelle = false } = {}) {
  const dessin = plans[id];
  if (!dessin) return '';
  T = 'data-trait pathLength="1"' + (effet ? ` data-effet="${effet}"` : '');
  const svg = html`<svg class="plan ${classe}" viewBox="0 -4 250 342" role="img" aria-label="${titre}"><g transform="translate(${brut(CENTRE[id] || '0 0')})">${dessin()}</g>${echelle ? ECHELLE : ''}</svg>`;
  T = 'data-trait pathLength="1"';
  return svg;
}
