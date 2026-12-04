/* Effets propres au LOMA (direction « La régie »). Chaque effet propre porte data-effet="nom-du-plan".
   Le socle gère l'ouverture, le voile en iris, l'en-tête, les boucles, les mesures et la bibliothèque d'effets. */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=3';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Time-code 25 images par seconde, qui tourne tant qu'il est à l'écran. */
const tc = (t) => {
  const f = Math.floor(t * 25), p = (n) => String(n).padStart(2, '0');
  return `${p(Math.floor(f / 90000) % 24)}:${p(Math.floor(f / 1500) % 60)}:${p(Math.floor(f / 25) % 60)}:${p(f % 25)}`;
};
/* Premier écran : la caméra respire doucement (lumière et léger travelling), seulement à l'écran. */
function derive() {
  const img = $('.ouverture-media img'), v = $('.viseur'), af = $('.viseur-af'), halo = $('.viseur-halo');
  if (!img || !v) return;
  /* La caméra respire, la lumière des projecteurs pulse, le collimateur de mise au point cherche son sujet. */
  boucle(v, (dt, t) => {
    img.style.transform = `scale(${(1.06 + 0.04 * Math.sin(t * 0.5)).toFixed(4)}) translateX(${(Math.sin(t * 0.33) * 1.6).toFixed(3)}%)`;
    if (halo) halo.style.opacity = (0.32 + 0.26 * Math.sin(t * 1.6)).toFixed(3);
    if (af) {
      const w = v.clientWidth, h = v.clientHeight;
      af.style.transform = `translate(${(w * (0.6 + 0.12 * Math.sin(t * 0.7)) - 38).toFixed(1)}px, ${(h * (0.42 + 0.1 * Math.sin(t * 1.1 + 1)) - 27).toFixed(1)}px)`;
    }
  });
}
function timeCodes() {
  $$('[data-tc]').forEach((el) => {
    let t = 0, avant = '';
    boucle(el, (dt) => { t += dt; const s = tc(t); if (s !== avant) { el.textContent = s; avant = s; } });
  });
}

/* Défilement doux vers une position (cible relue à chaque image). */
function allerA(y) {
  if (!gsap) { window.scrollTo(0, y); return; }
  const o = { y: window.scrollY };
  gsap.to(o, { y, duration: Math.min(1.2, .4 + Math.abs(y - o.y) / 3000), ease: 'power2.inOut', onUpdate: () => window.scrollTo(0, o.y) });
}

/* ———— LE MOMENT : la régie ————
   Le défilement fait monter l'aperçu (PVW) de la source suivante ; au seuil, la régie coupe en temps réel :
   fondu vers le LOMA58, volet vers le studio photo, la T-bar suit. Jamais d'image à moitié fondue à l'arrêt.
   Pendant le défilement, le programme respire (lent travelling avant). La fiche entre, le plan coté se dessine,
   les chiffres défilent jusqu'à leur valeur. Les boutons de source mènent au bon instant. */
function compter(racine, reduit) {
  $$('[data-compte]', racine).forEach((el) => {
    const fin = el.dataset.compte, m = fin.match(/\d+(?:,\d+)?/);
    if (!m || reduit) { el.textContent = fin; return; }
    const val = parseFloat(m[0].replace(',', '.')), dec = (m[0].split(',')[1] || '').length, o = { v: 0 };
    gsap.killTweensOf(el.__compte || {});
    el.__compte = o;
    gsap.to(o, { v: val, duration: 0.9, ease: 'power3.out', onUpdate: () => { el.textContent = fin.replace(m[0], o.v.toFixed(dec).replace('.', ',')); }, onComplete: () => { el.textContent = fin; } });
  });
}
function regie() {
  const s = $('.regie');
  if (!s || !gsap || !ST()) return;
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const imgs = $$('.regie-image', s), photos = imgs.map((f) => $('img', f)), fiches = $$('.regie-fiche', s), chyrons = $$('.regie-chyron', s);
  const sources = $$('.regie-source', s), jauges = sources.map((b) => $('.regie-jauge', b));
  const poignee = $('.regie-poignee', s), boite = $('.regie-levier-boite', s), auto = $('.regie-auto', s), bord = $('.regie-volet-bord', s);
  const traits = fiches.map((f) => $$('[data-trait]', f)), grilles = fiches.map((f) => $('.plan-grille', f)), textes = fiches.map((f) => $$('.regie-plan text', f));
  const SEUILS = [0.34, 0.67], BORNES = [0, 0.34, 0.67, 1], CIBLES = [0.12, 0.5, 0.86];
  const course = () => (boite ? boite.clientHeight - poignee.offsetHeight - 16 : 0);
  const zooms = photos.map((p) => (p ? gsap.quickTo(p, 'scale', { duration: 0.9, ease: 'power3.out' }) : () => {}));
  let actif = 0, coupe = null;
  if (auto) auto.dataset.repos = auto.textContent;

  const dessiner = (i) => {
    if (reduit) { gsap.set(traits[i], { strokeDashoffset: 0 }); return; }
    gsap.fromTo(grilles[i], { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power1.out' });
    gsap.fromTo(traits[i], { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, stagger: 0.07, ease: 'power2.inOut', delay: 0.12 });
    gsap.fromTo(textes[i], { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.05, delay: 0.55 });
  };
  const etat = (i) => {
    fiches.forEach((f, k) => f.classList.toggle('actif', k === i));
    sources.forEach((b, k) => { b.classList.toggle('antenne', k === i); b.classList.toggle('apercu', k === i + 1); b.setAttribute('aria-pressed', String(k === i)); });
  };
  const couper = (vers) => {
    if (vers === actif) return;
    const de = actif;
    actif = vers;
    if (coupe) coupe.progress(1).kill();
    etat(vers);
    const type = Math.min(de, vers) === 0 && Math.max(de, vers) === 1 ? 'fondu' : 'volet';
    const entrant = imgs[vers];
    imgs.forEach((im, k) => gsap.set(im, { zIndex: k === vers ? 2 : k === de ? 1 : 0 }));
    if (photos[vers]) gsap.set(photos[vers], { scale: vers > de ? 1.02 : 1.09 });
    const fin = () => imgs.forEach((im, k) => { if (k !== vers) gsap.set(im, { opacity: 0, clipPath: 'none' }); });
    if (auto) { auto.textContent = auto.dataset[type]; auto.classList.add('actif'); }
    coupe = gsap.timeline({ onComplete: () => { fin(); if (auto) { auto.classList.remove('actif'); auto.textContent = auto.dataset.repos; } } });
    const duree = reduit ? 0 : 0.75;
    if (type === 'fondu') {
      coupe.fromTo(entrant, { opacity: 0, clipPath: 'none' }, { opacity: 1, duration: duree, ease: 'power2.inOut' }, 0);
    } else {
      const depuis = vers > de ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
      gsap.set(entrant, { opacity: 1 });
      coupe.fromTo(entrant, { clipPath: depuis }, { clipPath: 'inset(0% 0% 0% 0%)', duration: duree, ease: 'power3.inOut' }, 0);
      if (bord && !reduit) {
        coupe.fromTo(bord, { left: vers > de ? '100%' : '0%', opacity: 1 }, { left: vers > de ? '0%' : '100%', duration: duree, ease: 'power3.inOut' }, 0)
          .to(bord, { opacity: 0, duration: 0.15 }, duree - 0.05);
      }
    }
    coupe.to(poignee, { y: vers % 2 ? course() : 0, duration: reduit ? 0 : 0.7, ease: 'power2.inOut' }, 0);
    /* Le titre de l'ancien studio sort tout de suite, celui du nouveau entre quand l'image est passée. */
    chyrons.forEach((f) => f.classList.remove('actif'));
    coupe.call(() => chyrons.forEach((f, k) => f.classList.toggle('actif', k === vers)), null, reduit ? 0 : 0.42);
    dessiner(vers);
    compter(fiches[vers], reduit);
  };

  if (!reduit) { gsap.set(traits[0], { strokeDashoffset: 1 }); gsap.set(textes[0], { opacity: 0 }); }
  ST().create({ trigger: s, start: 'top 55%', once: true, onEnter: () => { if (actif === 0) { dessiner(0); compter(fiches[0], reduit); } } });
  const st = ST().create({
    trigger: s, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true,
    onUpdate: (self) => {
      const p = self.progress, i = p < SEUILS[0] ? 0 : p < SEUILS[1] ? 1 : 2;
      couper(i);
      const local = Math.min(1, Math.max(0, (p - BORNES[i]) / (BORNES[i + 1] - BORNES[i])));
      if (!reduit) zooms[i](1.02 + 0.07 * local);
      jauges.forEach((j, k) => { if (j) j.style.setProperty('--plein', k === i + 1 ? local.toFixed(3) : '0'); });
    },
    onRefresh: (self) => {
      const p = self.progress;
      couper(p < SEUILS[0] ? 0 : p < SEUILS[1] ? 1 : 2);
      gsap.set(poignee, { y: actif % 2 ? course() : 0 });
    },
  });
  sources.forEach((b, i) => b.addEventListener('click', () => allerA(st.start + CIBLES[i] * (st.end - st.start))));
}

/* Conducteur : la tête de lecture descend la liste, la ligne qu'elle croise passe « à l'antenne ». */
function conducteur() {
  const liste = $('.conducteur-liste');
  if (!liste || !gsap || !ST()) return;
  const tete = $('.conducteur-tete-lecture', liste), lignes = $$('.conducteur-ligne', liste), images = $$('.conducteur-image');
  let pos = [], actif = 0;
  const mesurer = () => { pos = lignes.map((l) => l.offsetTop + l.offsetHeight / 2); };
  const allumer = (i) => {
    if (i === actif) return; actif = i;
    lignes.forEach((l, k) => l.classList.toggle('antenne', k === i));
    images.forEach((m, k) => m.classList.toggle('actif', k === i));
  };
  ST().create({
    trigger: liste, start: 'top 60%', end: 'bottom 55%', scrub: 0.4,
    onRefresh: mesurer,
    onUpdate: (self) => {
      if (!pos.length) mesurer();
      const y = self.progress * liste.offsetHeight;
      gsap.set(tete, { y });
      let i = 0; pos.forEach((p, k) => { if (y >= p - 60) i = k; });
      allumer(i);
    },
  });
}

/* Levier des tarifs du coworking : jour, semaine, mois. Il fait un aller-retour seul à l'entrée, puis obéit. */
function leviersTarifs() {
  $$('[data-levier]').forEach((bloc) => {
    const boutons = $$('[data-tarif]', bloc), valeurs = $$('.levier-valeur', bloc), curseur = $('.levier-curseur', bloc);
    let demo = true;
    const choisir = (i) => {
      boutons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      valeurs.forEach((v, k) => v.classList.toggle('actif', k === i));
      curseur.style.setProperty('--pos', i);
    };
    boutons.forEach((b, i) => b.addEventListener('click', () => { demo = false; choisir(i); }));
    if (!window.IntersectionObserver) return;
    const io = new IntersectionObserver((e) => {
      if (!e[0].isIntersecting) return;
      io.disconnect();
      [1, 2, 0].forEach((i, k) => setTimeout(() => { if (demo) choisir(i); }, 500 + k * 900));
    }, { threshold: 0.6 });
    io.observe(bloc);
  });
}

/* Piste de montage : la tête de lecture traverse les six clips pendant que la section passe. */
function piste() {
  const p = $('.piste');
  if (!p) return;
  const clips = $$('.piste-clip', p), tete = $('.piste-tete', p), fiches = $$('.productions-fiche'), images = $$('.productions-image');
  let actif = 0;
  const choisir = (i) => {
    if (i === actif) return; actif = i;
    clips.forEach((c, k) => { c.classList.toggle('actif', k === i); c.setAttribute('aria-pressed', String(k === i)); });
    fiches.forEach((f, k) => f.classList.toggle('actif', k === i));
    images.forEach((m, k) => m.classList.toggle('actif', k === i));
  };
  clips.forEach((c, i) => c.addEventListener('click', () => {
    choisir(i);
    tete.style.setProperty('--x', `${c.offsetLeft + c.offsetWidth / 2}px`);
  }));
  if (!gsap || !ST()) return;
  const tel = window.matchMedia('(max-width: 760px)').matches;
  ST().create({
    trigger: '.productions', start: tel ? 'top 35%' : 'top 70%', end: tel ? 'bottom bottom' : 'bottom 70%', scrub: 0.3,
    onUpdate: (self) => {
      const x = self.progress * p.clientWidth;
      tete.style.setProperty('--x', `${x}px`);
      let i = 0; clips.forEach((c, k) => { if (x >= c.offsetLeft) i = k; });
      choisir(i);
    },
  });
}

/* Voyant ON AIR : il s'allume quand la section arrive, et s'éteint quand elle part. */
function onAir() {
  const v = $$('[data-effet="on-air"]');
  if (!v.length || !window.IntersectionObserver) { v.forEach((x) => x.classList.add('allume')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('allume', e.isIntersecting)), { rootMargin: '-25% 0px -25% 0px' });
  v.forEach((x) => io.observe(x));
}

/* Prompteur : le repère rouge descend ligne à ligne au rythme du défilement, les lignes lues s'allument. */
function prompteur() {
  $$('.prompteur-texte').forEach((b) => {
    const rep = $('.prompteur-repere', b), lignes = $$('p', b);
    if (!gsap || !ST() || !rep) { lignes.forEach((p) => p.classList.add('lu')); return; }
    ST().create({
      trigger: b, start: 'top 80%', end: 'bottom 45%', scrub: 0.3,
      onUpdate: (self) => {
        const i = Math.min(lignes.length - 1, Math.floor(self.progress * lignes.length));
        lignes.forEach((p, k) => p.classList.toggle('lu', k <= i));
        const l = lignes[i];
        rep.style.setProperty('--y', `${l.offsetTop + l.offsetHeight / 2 - 9}px`);
      },
    });
  });
}

/* Studios : chaque plan coté se dessine au rythme du défilement ; sur la table de l'ouverture, une tête traçante balaie les plans. */
function plansCotes() {
  if (!gsap || !ST()) return;
  $$('[data-trace-defile]').forEach((b) => {
    const t = $$('[data-trait]', b);
    gsap.fromTo(t, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', stagger: 0.04, scrollTrigger: { trigger: b, start: 'top 90%', end: 'center 50%', scrub: 0.5 } });
  });
  const calque = $('.calque');
  if (!calque) return;
  const traits = $$('.calque-plans [data-trait]', calque), scan = $('.calque-scan', calque);
  gsap.set(traits, { strokeDashoffset: 1 });
  quand('pret', () => gsap.to(traits, { strokeDashoffset: 0, duration: 1.4, stagger: 0.03, ease: 'power2.inOut', delay: 0.15 }));
  if (scan) boucle(calque, (dt, t) => { scan.style.transform = `translateX(${((t % 6) / 6 * (calque.clientWidth + 80)).toFixed(1)}px)`; });
}

/* Clap : le bras s'ouvre puis claque quand l'appel final arrive. */
function clap() {
  const c = $('[data-effet="clap"]');
  if (!c || !gsap || !ST()) return;
  const bras = $('.clap-bras', c);
  gsap.set(bras, { rotation: -18, transformOrigin: '20px 78px' });
  ST().create({
    trigger: c, start: 'top 75%', once: true,
    onEnter: () => gsap.timeline().to(bras, { rotation: -32, duration: 0.35, ease: 'power2.out' }).to(bras, { rotation: 0, duration: 0.16, ease: 'power4.in' }).to(c, { x: 3, duration: 0.05, yoyo: true, repeat: 3 }).set(c, { x: 0 }),
  });
}

/* Entrée du premier écran de chaque page : les lignes du titre montent de leur masque, le reste arrive en fondu. */
const ENTREE = 'main > section:first-of-type [data-anime="gsap"]';
function entreePage(tl, a) {
  const els = $$(ENTREE);
  if (!els.length) return tl;
  tl.fromTo(els, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, a);
  if ($('.hero-ligne')) tl.fromTo('.hero-ligne', { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, a);
  return tl;
}

/* ———— Pages intérieures ———— */
const io = (els, fn, opts = { threshold: 0.35 }) => {
  if (!els.length) return;
  if (!window.IntersectionObserver) { els.forEach((e) => fn(e)); return; }
  const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(e.target); o.unobserve(e.target); } }), opts);
  els.forEach((e) => o.observe(e));
};

/* Pellicule : la bande de photos glisse pendant que la section passe (sans épinglage). */
function pellicule() {
  const p = $('[data-effet="pellicule"]');
  if (!p || !gsap || !ST()) return;
  p.removeAttribute('tabindex'); p.removeAttribute('role'); p.removeAttribute('aria-label');
  gsap.fromTo(p, { x: 0 }, { x: () => -Math.max(0, p.scrollWidth - window.innerWidth + 32), ease: 'none', scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true } });
}

/* Comparatif des studios : les barres de surface se remplissent à la même échelle. */
function surfaces() { io($$('[data-effet="surfaces"]'), (el) => el.classList.add('mesuree')); }

/* Kit d'éclairage : les projecteurs s'allument un par un. */
function projecteurs() {
  io($$('[data-effet="projecteurs"]'), (ul) => $$('li', ul).forEach((li, i) => setTimeout(() => li.classList.add('allumee'), 120 * i)), { threshold: 0.25 });
}

/* Salle de réunion : les 30 chaises se placent. */
function chaises() { io($$('[data-effet="chaises"]'), (el) => el.classList.add('placees')); }

/* Plateau TV : les rôles se retournent l'un après l'autre. */
function roles() { io($$('[data-effet="roles"]'), (el) => el.classList.add('tires')); }

/* Badge d'accès : il se balance au bout de son cordon quand il arrive. */
function badge() {
  const b = $('[data-effet="badge"]');
  if (!b || !gsap) return;
  io([b], () => gsap.fromTo(b, { rotation: -16 }, { rotation: 0, duration: 2.2, ease: 'elastic.out(1, 0.25)' }), { threshold: 0.5 });
}

/* Frise de l'histoire de l'image : le point avance du feu de camp au streaming. */
function frise() {
  const f = $('[data-effet="frise-ecrans"]');
  if (!f || !gsap || !ST()) return;
  const ol = $('ol', f), lis = $$('li', ol), point = $('.frise-point', f);
  ST().create({
    trigger: f, start: 'top 80%', end: 'bottom 40%', scrub: 0.4,
    onUpdate: (self) => {
      const x = self.progress * Math.max(0, ol.clientWidth - 14);
      point.style.setProperty('--x', `${x}px`);
      lis.forEach((li) => li.classList.toggle('passe', li.offsetLeft <= x + 4));
    },
  });
}

/* Mire de la 404 : elle sautille doucement, comme un signal qui décroche. */
function mire() {
  const m = $('[data-effet="mire"]');
  if (!m) return;
  const b = $('.mire-barres', m);
  boucle(m, (dt, t) => { b.style.transform = `translateX(${(Math.sin(t * 2.2) * 6).toFixed(1)}px) skewX(${(Math.sin(t * 1.3) * 1.5).toFixed(2)}deg)`; });
}

/* Fond vert : en défilant, le fond vert de la photo devient un ciel étoilé avec la Lune (incrustation calculée une fois). */
function incrustation() {
  const fig = $('[data-effet="incrustation"]');
  if (!fig) return;
  const img = $('img', fig), cv = $('canvas', fig), ctx = cv.getContext('2d', { willReadFrequently: true });
  const dessiner = () => {
    const W = Math.round(fig.clientWidth), H = Math.round(fig.clientHeight);
    if (!W || !H || !img.naturalWidth) return;
    cv.width = W; cv.height = H;
    const pos = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const r = Math.max(W / img.naturalWidth, H / img.naturalHeight), iw = img.naturalWidth * r, ih = img.naturalHeight * r;
    ctx.drawImage(img, (W - iw) * (pos[0] || 0.5), (H - ih) * (pos[1] || 0.5), iw, ih);
    const photo = ctx.getImageData(0, 0, W, H);
    /* Décor : nuit étoilée et Lune, dessinés ici. */
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1030'); g.addColorStop(1, '#2a1846');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { const x = (i * 97.13) % W, y = (i * 57.71) % (H * 0.8), s = (i % 5) / 3 + 0.4; ctx.fillStyle = `rgba(255,255,255,${0.35 + (i % 4) / 6})`; ctx.fillRect(x, y, s, s); }
    ctx.fillStyle = '#efe9da'; ctx.beginPath(); ctx.arc(W * 0.5, H * 0.3, Math.min(W, H) * 0.12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(180,170,150,.5)'; [[0.47, 0.28, 0.02], [0.53, 0.33, 0.014], [0.5, 0.25, 0.011]].forEach(([x, y, rr]) => { ctx.beginPath(); ctx.arc(W * x, H * y, Math.min(W, H) * rr * 2, 0, Math.PI * 2); ctx.fill(); });
    const decor = ctx.getImageData(0, 0, W, H), p = photo.data, d = decor.data;
    for (let i = 0; i < p.length; i += 4) {
      const R = p[i], G = p[i + 1], B = p[i + 2], ex = G - Math.max(R, B);
      const a = Math.max(0, Math.min(1, (ex - 18) / 50));
      if (a > 0) { p[i] = R * (1 - a) + d[i] * a; p[i + 1] = Math.min(G, Math.max(R, B) + 10) * (1 - a) + d[i + 1] * a; p[i + 2] = B * (1 - a) + d[i + 2] * a; }
    }
    ctx.putImageData(photo, 0, 0);
  };
  const pret = () => { try { dessiner(); } catch (e) { /* image indisponible : la photo reste seule */ } };
  quand('pret', () => { if (img.complete) pret(); else img.addEventListener('load', pret, { once: true }); });
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(pret, 250); });
  if (!gsap || !ST()) { cv.style.opacity = 1; return; }
  gsap.fromTo(cv, { opacity: 1, clipPath: 'inset(0% 100% 0% 0%)' }, {
    opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
    scrollTrigger: { trigger: fig, start: 'top 75%', end: 'center 50%', scrub: 0.5, onUpdate: (s) => fig.style.setProperty('--apres', s.progress > 0.5 ? 1 : 0) },
  });
}

/* Demande de devis en trois étapes, avec récapitulatif en direct. */
function etapes() {
  const f = $('[data-etapes]');
  if (!f) return;
  const ets = $$('.etape', f), reperes = $$('[data-etape-repere]'), compte = $('[data-etape-compte]');
  let n = 0;
  const aller = (i) => {
    n = i;
    ets.forEach((e, k) => e.classList.toggle('actif', k === i));
    reperes.forEach((r, k) => r.classList.toggle('actif', k === i));
    if (compte) compte.textContent = (compte.dataset.modele || '').replace('{n}', i + 1);
    const c = ets[i].querySelector('input, select, textarea');
    if (c) c.focus({ preventScroll: true });
  };
  const signaler = (c, oui) => {
    const id = 'erreur-' + c.id;
    let p = document.getElementById(id);
    if (!oui) { if (p) p.textContent = ''; c.removeAttribute('aria-invalid'); return; }
    if (!p) { p = document.createElement('p'); p.id = id; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); c.closest('.champ').appendChild(p); c.setAttribute('aria-describedby', id); }
    p.textContent = f.dataset.requis || ''; c.setAttribute('aria-invalid', 'true');
  };
  $$('[data-suivant]', f).forEach((b) => b.addEventListener('click', () => {
    const manquants = $$('[required]', ets[n]).filter((c) => !c.value.trim());
    $$('[required]', ets[n]).forEach((c) => signaler(c, manquants.includes(c)));
    if (manquants.length) { manquants[0].focus(); return; }
    aller(n + 1);
  }));
  $$('[data-precedent]', f).forEach((b) => b.addEventListener('click', () => aller(n - 1)));
  const maj = () => $$('[data-recap-champ]').forEach((dd) => {
    const c = f.elements[dd.dataset.recapChamp];
    let v = c ? c.value : '';
    if (c && c.tagName === 'SELECT') v = c.selectedIndex > 0 ? c.options[c.selectedIndex].text : '';
    if (c && c.type === 'date' && v) v = new Date(v + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    dd.textContent = v || (dd.dataset.recapChamp === 'projet' ? f.dataset.vide : '·');
  });
  f.addEventListener('input', maj); f.addEventListener('change', maj); maj();
}

demarrer({
  preparer() {
    timeCodes();
    derive();
    regie();
    conducteur();
    leviersTarifs();
    piste();
    onAir();
    prompteur();
    clap();
    plansCotes(); surfaces(); pellicule(); projecteurs(); chaises(); roles(); badge(); frise(); mire(); incrustation(); etapes();
  },
  /* Intro : décompte d'antenne 3, 2, 1, puis le point rouge du logo glisse jusqu'au voyant REC de la page
     et le panneau s'ouvre depuis lui (versObjet, fin à 2,3 s). */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const d = $('[data-decompte]'), t = $('[data-tc-intro]');
    const proxy = { f: 0 };
    tl.fromTo('.ouverture-point', { scale: 0 }, { scale: 1, duration: 0.45, ease: 'back.out(2)' }, 0.05)
      .fromTo('.ouverture-logo', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'power2.inOut' }, 0.1)
      .fromTo('.ouverture-ligne, .ouverture-rec', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 0.3)
      .to(proxy, { f: 23, duration: 0.92, ease: 'none', onUpdate: () => { if (t) t.textContent = `00:00:00:${String(Math.round(proxy.f)).padStart(2, '0')}`; } }, 0);
    if (d) { tl.call(() => { d.textContent = '2'; }, null, 0.35).call(() => { d.textContent = '1'; }, null, 0.65); }
    tl.to('.ouverture-logo, .ouverture-ligne, .ouverture-rec, .ouverture-decompte', { opacity: 0, duration: 0.25, ease: 'power1.in' }, 0.85);
    versObjet(tl, { a: 1.0 });
    entreePage(tl, 1.45);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero-ligne', { y: 0, yPercent: 0 });
    gsap.set(ENTREE, { opacity: 1, y: 0 });
  },
  arrivee() {
    if (!gsap) return;
    entreePage(gsap.timeline({ delay: 0.1 }), 0);
  },
});
