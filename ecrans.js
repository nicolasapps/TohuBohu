// Les écrans du jeu. Portage de TohuBohu/Vues et de TohuBohuApp.swift.
"use strict";

const scene = document.getElementById("jeu");
const sauvegarde = new Sauvegarde({ getItem: (k) => localStorage.getItem(k), setItem: (k, v) => localStorage.setItem(k, v) });
Object.assign(Sons, { musiqueActive: sauvegarde.c.musique, sonsActifs: sauvegarde.c.sons, vibrationsActives: sauvegarde.c.vibrations });

// MARK: Petits outils

/** Crée un élément : h("button.bouton.principal", { onclick }, "Texte"). */
function h(nom, props, ...enfants) {
  const [balise, ...classes] = nom.split("."), e = document.createElement(balise || "div");
  if (classes.length) e.className = classes.join(" ");
  for (const [k, v] of Object.entries(props ?? {})) {
    if (k === "style") for (const [p, val] of Object.entries(v)) e.style.setProperty(p, val);
    else if (k in e && !k.startsWith("aria")) e[k] = v;
    else e.setAttribute(k, v);
  }
  // Espace insécable devant la ponctuation double : jamais de « ? » seul à la ligne.
  e.append(...enfants.flat().filter((x) => x !== null && x !== undefined && x !== false).map((x) => (typeof x === "string" ? x.replace(/ ([?!:;»])/g, "\u202f$1").replace(/« /g, "«\u202f") : x)));
  return e;
}
const clic = (action) => () => { Sons.reveiller(); action(); };
const bouton = (texte, action, principal = true) => h(`button.bouton.lisere${principal ? ".principal" : ""}`, { onclick: clic(action) }, texte);
const image = (o) => `oeuvres/${o.image}.jpg`, vignette = (o) => `url("vignettes/${o.image}.jpg")`;
const nombre = (n) => n.toLocaleString("fr-FR");
const duree = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const attendre = (s) => new Promise((r) => setTimeout(r, s * 1000));
const secondes = () => performance.now() / 1000;

/** Pictogrammes dessinés pour le jeu, dans une grille de 24. « ! » en tête : tracé au trait. */
const ICONES = {
  pause: "M6 4h4.5v16H6zM13.5 4H18v16h-4.5z",
  gauche: "!M15.5 4 7.5 12l8 8", droite: "!M8.5 4l8 8-8 8",
  oeil: "!M2 12s3.7-6.5 10-6.5S22 12 22 12s-3.7 6.5-10 6.5S2 12 2 12zM12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z",
  oeilPlein: "M12 5C5.500 5 1.500 12 1.500 12s4 7 10.500 7 10.500-7 10.500-7-4-7-10.500-7zm0 11.200a4.200 4.200 0 1 1 0-8.400 4.200 4.200 0 0 1 0 8.400zm0-2.200a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  diese: "!M9.500 4 7.500 20M16.500 4l-2 16M4.500 9h16M3.500 15h16",
  etoile: "M12 2l3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 17.900l-6.300 3.700 1.500-7.200L1.800 9.500 9 8.700z",
  etoileVide: "!M12 3.500l2.600 5.800 6.200.7-4.600 4.200 1.300 6.200L12 17.200l-5.500 3.200 1.300-6.200L3.200 10l6.200-.7z",
  cadenas: "M7 10V7.500a5 5 0 0 1 10 0V10h.5A1.500 1.500 0 0 1 19 11.500v8a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 5 19.500v-8A1.500 1.500 0 0 1 6.500 10zm2 0h6V7.500a3 3 0 0 0-6 0z",
  musique: "M9.500 5.200 18 3v3.600l-6.500 1.700v9.200A3.500 3 0 1 1 9.500 14.800z",
  son: "M3 9.500h3.500L11.500 5v14l-5-4.500H3zM14.500 8.500a5 5 0 0 1 0 7l1.200 1.300a6.800 6.800 0 0 0 0-9.600zM17.600 5.600a9 9 0 0 1 0 12.800l1.200 1.300a10.800 10.800 0 0 0 0-15.400z",
  muet: "M3 9.500h3.500L11.500 5v14l-5-4.500H3zM15 9.200 16.200 8l2.300 2.300L20.800 8 22 9.200 19.700 11.500 22 13.800 20.800 15l-2.300-2.300L16.200 15 15 13.800l2.300-2.300z",
  vibre: "!M8.500 5h7v14h-7zM5.500 8.500a6 6 0 0 0 0 7M2.700 7a10 10 0 0 0 0 10M18.500 8.500a6 6 0 0 1 0 7M21.300 7a10 10 0 0 1 0 10",
  tableau: "M3 4h18v16H3zm2 2v12h14V6zm1.500 10.500 3.500-5 2.500 3 1.800-2 3.200 4zM15.500 10a1.300 1.300 0 1 0 0-2.600 1.300 1.300 0 0 0 0 2.600z",
  hasard: "!M3 7h3.500c5 0 5.500 10 10.500 10h4M3 17h3.500c1.700 0 2.800-1.200 3.700-2.700M13.300 9.700C14.200 8.200 15.300 7 17 7h4M18.500 4 21.500 7l-3 3M18.500 14l3 3-3 3",
  lune: "M20 14.500A8.500 8.500 0 1 1 10.500 4a7 7 0 0 0 9.500 10.500zM17 2.500l.7 1.800 1.800.7-1.800.7L17 7.500l-.7-1.800-1.800-.7 1.800-.7zM20.500 8l.5 1.200 1.200.5-1.200.5-.5 1.200-.5-1.200-1.200-.5 1.200-.5z",
  "building.columns.fill": "M12 2 22 7v2H2V7zM4 10.500h2.500V18H4zM8.500 10.500H11V18H8.500zM13 10.500h2.500V18H13zM17.500 10.500H20V18h-2.500zM2.500 19.500h19V22h-19z",
  "flashlight.on.fill": "M7.500 8h9v2.500L14.500 13v8a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-8l-2-2.500zM11.200 2h1.600v4h-1.600zM6.300 3.300 7.600 2.500 9.500 5.800l-1.300.8zM17.700 3.300l-1.300-.8-1.900 3.300 1.300.8z",
  "water.waves": "!M2 7c2-2 4-2 5 0s3 2 5 0 4-2 5 0 3 2 5 0M2 12.500c2-2 4-2 5 0s3 2 5 0 4-2 5 0 3 2 5 0M2 18c2-2 4-2 5 0s3 2 5 0 4-2 5 0 3 2 5 0",
  "camera.macro": "M12 12.500c-4.500 0-7-3-7-8.500 2.200.3 3.800 1.300 4.700 2.800C10 4.800 10.800 3.200 12 2c1.200 1.200 2 2.800 2.300 4.800C15.200 5.300 16.800 4.300 19 4c0 5.500-2.500 8.500-7 8.500zM11.200 13.500h1.600V18c1.200-2 3.200-3 6.200-3-.5 4-3 6.500-7 7-4-.5-6.500-3-7-7 3 0 5 1 6.200 3z",
  hurricane: "M12 5.500c3.600 0 6.500 2.900 6.500 6.500 0 5-4 8.500-10.500 9 2-1 3.200-2 3.700-2.600A6.500 6.500 0 0 1 5.500 12C5.500 7 9.500 3.500 16 3c-2 1-3.200 1.900-3.700 2.500zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  "figure.stand": "M12 6.500a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600zM8.500 7.500h7c.8 0 1.500.7 1.500 1.500v6h-1.700v5.500a1.500 1.500 0 0 1-3 .0V16h-.6v4.500a1.500 1.500 0 0 1-3 0V15H7V9c0-.8.700-1.500 1.500-1.500z",
  "globe.europe.africa.fill": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM11 4l3 .5-1 2.500-2.500 1L9 10.500l3 .5 4 1 .5 2.500-2 2-.5 3-2 .5-1-4-2.500-2L8 11 6 9l2.500-3z",
  hourglass: "M6 2h12v2.500h-1V7c0 2-1.500 3.500-3.300 5 1.800 1.500 3.300 3 3.300 5v2.500h1V22H6v-2.500h1V17c0-2 1.500-3.500 3.300-5C8.500 10.500 7 9 7 7V4.500H6zm3 5c0 .5.200 1 .5 1.500h5c.3-.5.500-1 .5-1.500V4.500H9z",
};
function icone(nom) {
  const trait = ICONES[nom].startsWith("!"), s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  s.setAttribute("class", "i"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
  p.setAttribute("d", ICONES[nom].replace("!", ""));
  for (const [k, v] of Object.entries(trait ? { fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" } : { fill: "currentColor", "fill-rule": "evenodd" })) p.setAttribute(k, v);
  s.append(p);
  return s;
}
const boutonIcone = (nom, libelle, action) => h("button.icone", { "aria-label": libelle, onclick: clic(action) }, icone(nom));

/** Réduit la police jusqu'à ce que le texte tienne sur une ligne, comme minimumScaleFactor. */
function ajuster(e, taille, minimum = 0.6) {
  let t = taille;
  e.style.fontSize = `${t}px`;
  while (e.scrollWidth > e.clientWidth + 0.5 && t > taille * minimum) e.style.fontSize = `${(t -= 0.5)}px`;
}

// MARK: Dimensions et animation

/** Taille de la scène et marges sûres (encoche, barre du bas). */
function mesures() {
  const l = scene.clientWidth, H = scene.clientHeight, sonde = getComputedStyle(scene);
  const haut = parseFloat(sonde.getPropertyValue("--haut")), bas = parseFloat(sonde.getPropertyValue("--bas"));
  return { l, H, h: H - haut - bas, haut, bas, petit: H - haut - bas < 700 };
}
function reglerMarges() {
  const sonde = h("div", { style: { position: "absolute", visibility: "hidden", "padding-top": "env(safe-area-inset-top)", "padding-bottom": "env(safe-area-inset-bottom)" } });
  scene.append(sonde);
  const s = getComputedStyle(sonde), haute = scene.clientHeight >= 780;
  scene.style.setProperty("--haut", `${Math.max(parseFloat(s.paddingTop) || 0, haute ? 46 : 0)}px`);
  scene.style.setProperty("--bas", `${Math.max(parseFloat(s.paddingBottom) || 0, haute ? 18 : 4)}px`);
  sonde.remove();
  scene.classList.toggle("encadre", innerWidth > scene.clientWidth + 20 && innerHeight > scene.clientHeight + 10);
}

const animes = new Set();
let derniereImage = 0;
requestAnimationFrame(function battre(t) {
  requestAnimationFrame(battre);
  if (t - derniereImage < 30) return; // 30 images par seconde, comme l'appli
  derniereImage = t;
  for (const a of animes) a.canvas.isConnected ? a.dessiner(reduit.matches ? a.fixe : t / 1000) : animes.delete(a);
});
function animer(canvas, dessiner, fixe = 0) { requestAnimationFrame(() => { dessiner(reduit.matches ? fixe : secondes()); animes.add({ canvas, dessiner, fixe }); }); }

function gardienne(l, ht, humeur) {
  const canvas = h("canvas.gardienne", { role: "img", "aria-label": "La gardienne de nuit" });
  Object.assign(canvas.style, { width: `${l}px`, height: `${ht}px` });
  canvas.taille = [l, ht];
  animer(canvas, (t) => dessinerGardienne(canvas, ...canvas.taille, typeof humeur === "function" ? humeur() : humeur, t), 0.4);
  return canvas;
}
function salle(options) {
  const canvas = h("canvas.fond", { "aria-hidden": "true" });
  canvas.disposer = () => dessinerSalle(canvas, scene.clientWidth, scene.clientHeight, options);
  canvas.disposer();
  return canvas;
}
/** Une œuvre encadrée. Le cadre est redessiné à la bonne taille dès que l'élément est mesuré. */
const observateur = new ResizeObserver((entrees) => {
  for (const { target: c } of entrees) if (c.offsetWidth) c.style.backgroundImage = imageCadre(c.offsetWidth, c.offsetHeight, c.epaisseur);
});
function cadre(epaisseur, ...contenu) {
  const c = h("div.cadre", { style: { "--e": `${epaisseur}px` } }, contenu);
  c.epaisseur = epaisseur;
  observateur.observe(c);
  return c;
}
/** Les vignettes ne se chargent qu'en approchant de l'écran. */
const chargeur = new IntersectionObserver((entrees) => {
  for (const { target: v, isIntersecting } of entrees) if (isIntersecting) { v.style.backgroundImage = v.fond; chargeur.unobserve(v); }
}, { rootMargin: "400px" });
function vue(oeuvre) { const v = h("div.vue"); v.fond = vignette(oeuvre); chargeur.observe(v); return v; }

const etoiles = (n, taille) => h("div.etoiles", { role: "img", "aria-label": `${n} étoile${n > 1 ? "s" : ""} sur 3`, style: { "font-size": `${taille}px` } },
  [0, 1, 2].map((i) => { const s = icone(i < n ? "etoile" : "etoileVide"); if (i < n) s.classList.add("pleine"); return s; }));
const bulle = (texte, droite) => h(`div.bulle${droite ? ".droite" : ""}`, null, texte);
const carte = (o, avecLieu) => h("div.carte", null, h("h2", null, o.titre), h("p.qui", null, `${o.artiste}, ${o.date}`), avecLieu && h("p.ou", null, o.lieu), h("p.dit", null, o.anecdote));

function reglagesSon() {
  const zone = h("div.sons");
  const bascule = (nom, cle, dessin, appliquer) => {
    const b = h("button.son", { "aria-label": nom });
    const maj = () => { const a = sauvegarde.c[cle]; b.classList.toggle("actif", a); b.setAttribute("aria-pressed", a); b.replaceChildren(icone(dessin(a))); };
    b.onclick = clic(() => { sauvegarde.regler(cle, !sauvegarde.c[cle]); appliquer(sauvegarde.c[cle]); maj(); Sons.jouer("bouton"); });
    maj();
    return b;
  };
  zone.append(bascule("Musique", "musique", () => "musique", (a) => { Sons.musiqueActive = a; Sons.majMusique(); }),
    bascule("Sons", "sons", (a) => (a ? "son" : "muet"), (a) => { Sons.sonsActifs = a; }),
    bascule("Vibrations", "vibrations", () => "vibre", (a) => { Sons.vibrationsActives = a; if (a) Sons.vibrer(20); }));
  return zone;
}

// MARK: Navigation

let actuel = null;
/** `fabriquer` renvoie { racine, disposer?, tic?, cacher?, clavier? }. */
function aller(fabriquer, enJeu = false) {
  Sons.jouer("bouton");
  if (!enJeu) Sons.musique(false);
  actuel?.racine.classList.add("part");
  const ancien = actuel?.racine;
  if (ancien) setTimeout(() => ancien.remove(), 400);
  actuel = fabriquer();
  actuel.racine.classList.add("ecran");
  scene.append(actuel.racine);
  actuel.disposer?.();
  veiller(enJeu);
}
/** Empêche l'écran de s'éteindre pendant une partie, quand le navigateur le permet. */
let veille = null;
async function veiller(oui) {
  try {
    if (oui && !veille) { veille = await navigator.wakeLock?.request("screen"); veille?.addEventListener("release", () => { veille = null; }); }
    else if (!oui && veille) { const v = veille; veille = null; await v.release(); }
  } catch { veille = null; }
}

let avant = secondes();
setInterval(() => {
  const t = secondes(), dt = t - avant;
  avant = t;
  if (!document.hidden) actuel?.tic?.(Math.min(dt, 1));
}, 50);
addEventListener("resize", () => { reglerMarges(); actuel?.racine.querySelectorAll("canvas.fond").forEach((c) => c.disposer?.()); actuel?.disposer?.(); });
document.addEventListener("visibilitychange", () => { if (document.hidden) actuel?.cacher?.(); else if (actuel?.tic) veiller(true); });
addEventListener("keydown", (e) => { if (!e.metaKey && !e.ctrlKey && !e.altKey) actuel?.clavier?.(e); });
// iOS : pas de zoom au double toucher ni de rebond de la page.
document.addEventListener("gesturestart", (e) => e.preventDefault());

const ecran = (classe, options, ...contenu) => h(`div${classe}`, null, salle(options), h("div.zone", null, contenu));

// MARK: Accueil

function Accueil() {
  const galerie = h("canvas.fond", { "aria-hidden": "true" }), faisceau = h("canvas.faisceau", { "aria-hidden": "true" });
  const titre = h("h1.dore", null, "Tohu-Bohu"), tete = h("div.pose.centre", null, titre, h("p", { style: { "font-size": "20px", "font-style": "italic", "text-shadow": "0 0 6px #000" } }, "Panique au musée"));
  const vedette = OEUVRES.find((o) => o.id === "grande-vague") ?? OEUVRES[0], tableau = cadre(12, vue(vedette));
  const parle = h("div.pose.parle", { style: { padding: "0 18px" } });
  const libelle = (t, d) => h("span", null, t, h("small", null, d));
  const s = sauvegarde, menu = h("div.menu", null,
    bouton(libelle("La Nuit", s.recordScore > 0 ? `Record : ${nombre(s.recordScore)}` : "5 minutes avant l'ouverture"), () => lancerNuit()),
    h("div.rangee", null, bouton(libelle("Les Mondes", `${s.totalEtoiles} ★ sur ${MONDES.length * R.niveauxParMonde * 3}`), () => aller(Mondes), false),
      bouton(libelle("Visite libre", "Sans chrono"), () => aller(Visite), false)),
    h("div", { style: { display: "flex", gap: "14px", "justify-content": "center", "align-items": "center" } },
      h("button.outil", { onclick: clic(() => aller(() => Collection())) }, icone("tableau"), "Collection"), reglagesSon()));
  const mot = bulle(piocher("accueil"));
  const zone = h("div.zone", null, tete, tableau, parle, menu);
  let lampe = null;
  animer(faisceau, (t) => { if (lampe) dessinerFaisceau(faisceau, ...lampe, false, t); });
  return {
    racine: h("div.accueil", null, galerie, faisceau, zone),
    disposer() {
      const { l, H, h: ht, haut, petit } = mesures();
      const mur = { x: 0.17, y: petit ? 0.17 : 0.19, l: 0.66, h: petit ? 0.33 : 0.34 }, milieu = mur.y + mur.h / 2;
      dessinerGalerie(galerie, l, H, [mur.x * l, mur.y * ht + haut, mur.l * l, mur.h * ht]);
      titre.style.fontSize = `${petit ? 50 : 58}px`;
      tete.style.top = `${ht * (petit ? 0.08 : 0.085)}px`;
      const c = Math.min(l * 0.40, ht * mur.h * 0.68) + 24;
      Object.assign(tableau.style, { position: "absolute", width: `${c}px`, left: `${(l - c) / 2}px`, top: `${ht * (milieu - 0.005) - c / 2}px`, filter: "drop-shadow(0 6px 10px #0009)" });
      parle.style.top = `${ht * (petit ? 0.595 : 0.615)}px`;
      parle.replaceChildren(gardienne(petit ? 128 : 165, petit ? 134 : 173, "calme"), mot);
      lampe = [l, H, [l * 0.40, ht * (petit ? 0.545 : 0.565) + haut], [l / 2, ht * milieu + haut]];
    },
  };
}

// MARK: Les salles

function entete(titre, retour, compte) {
  const total = sauvegarde.totalEtoiles;
  return h("header.entete", null, boutonIcone("gauche", "Retour", retour), h("h1.dore", null, titre),
    h("div.compte", compte === undefined ? { "aria-label": `${total} étoiles` } : null, compte === undefined ? [icone("etoile"), String(total)] : compte));
}

function Mondes() {
  const porte = (monde) => {
    const ouvert = sauvegarde.mondeOuvert(monde.id), manque = R.etoilesPourOuvrir[monde.id - 1] - sauvegarde.totalEtoiles, n = sauvegarde.etoilesDu(monde.id);
    const arche = ouvert ? h("div.arche.lisere", { style: { "background-image": vignette(oeuvresDu(monde.id)[0]) } }, h("span", { style: { "font-size": "22px" } }, icone(monde.symbole)), h("b", null, `${n} / ${R.niveauxParMonde * 3} ★`))
      : h("div.arche.lisere", null, h("div.vantail", { style: { left: "14px" } }, h("i"), h("i")), h("div.vantail", { style: { right: "14px" } }, h("i"), h("i")),
        h("span", { style: { "font-size": "28px" } }, icone("cadenas")), h("b", null, `Encore ${manque} ★`));
    return h(`button.nu.porte${ouvert ? "" : ".fermee"}`, { disabled: !ouvert, onclick: clic(() => aller(() => Niveaux(monde))),
      "aria-label": `Salle ${monde.id}, ${monde.nom}, ${ouvert ? `${n} étoiles` : `fermée, encore ${manque} étoiles`}` }, arche, h("span", null, `${monde.id}. ${monde.nom}`));
  };
  return { racine: ecran("", { sol: 60, cordon: false }, h("div.colonne", null, entete("Les salles du musée", () => aller(Accueil)), h("div.defile", null, h("div.portes", null, MONDES.map(porte))))) };
}

function Niveaux(monde) {
  const tableau = (o, i) => {
    const ouvert = sauvegarde.niveauOuvert(monde.id, i), n = sauvegarde.etoiles(monde.id, i);
    return h("button.nu", { disabled: !ouvert, onclick: clic(() => lancer(monde, i)), "aria-label": `Niveau ${i + 1}, ${ouvert ? o.titre : "fermé"}, ${n} étoiles` },
      cadre(8, ouvert ? vue(o) : h("div.vue.cachee", { style: { "font-size": "20px" } }, icone("cadenas")), h("span.numero", null, i + 1),
        i >= R.premierNiveauAvecRegle && h("span.signe", null, icone(monde.symbole))),
      h("div", { style: { "margin-top": "5px" } }, etoiles(n, 15)));
  };
  return { racine: ecran("", { sol: 60, cordon: false }, h("div.colonne", null, entete(monde.nom, () => aller(Mondes)),
    h("div.defile", { style: { padding: "8px 28px" } }, h("div.parle", { style: { "margin-bottom": "16px" } }, gardienne(104, 110, "calme"), bulle(monde.mot)),
      h("div.grille", { style: { gap: "14px" } }, oeuvresDu(monde.id).map(tableau))))) };
}

// MARK: Le plateau

/** Le plateau de taquin : toucher ou glisser une case, ou toute une rangée. */
class Plateau {
  constructor({ taquin, oeuvre, regle = null, surContact = () => {}, surJeu = () => {}, angle = () => 0, actif = true }) {
    Object.assign(this, { n: taquin.taille, regle, surJeu, surContact, angle, cote: 0, prise: null, trou: taquin.pieceTrou });
    this.racine = h("div.grilleJeu");
    const n = this.n, fond = `url("${image(oeuvre)}")`;
    this.pieces = taquin.cases.map((_, piece) => {
      const place = { "background-image": fond, "background-size": `${n * 100}% ${n * 100}%`, "background-position": `${((piece % n) / (n - 1)) * 100}% ${(Math.floor(piece / n) / (n - 1)) * 100}%` };
      const e = h("div.piece", { role: "img" }), dedans = h("div", null, h("div.image", { style: place }));
      if (regle === "brume") dedans.append(h("div.voile.brume", null, h("div.flou", { style: { ...place, filter: "blur(9px) brightness(1.15) saturate(1.3)", inset: "-6px" } }), h("div", { style: { position: "absolute", inset: 0, background: "rgb(214 221 245 / .5)" } })));
      if (regle === "clairObscur") dedans.append(h("div.voile", { style: { background: "rgb(5 5 15)" } }));
      if (regle === "reflets") dedans.append(h("div.voile", { style: { background: "linear-gradient(rgb(64 153 191 / .42), rgb(26 77 128 / .3))" } }));
      if (regle === "vague" || regle === "tourbillon") dedans.append(h("div.voile", { style: { background: "rgb(64 166 255 / .38)", "box-shadow": "inset 0 0 0 4px rgb(191 237 255)" } }));
      if (regle === "sable") dedans.append(h("div.voile", { style: { background: "linear-gradient(rgb(230 194 128), rgb(194 150 87))" } }));
      if (regle === "marbre" && piece === taquin.scellee) dedans.append(h("div.voile.lisere", { style: { "--ep": "6px" } }, h("span", { style: { position: "absolute", right: "7px", bottom: "7px", padding: "5px", "border-radius": "50%", background: "var(--or)", color: "var(--nuit)", "font-size": "12px" } }, icone("cadenas"))));
      dedans.append(h("div.biseau"));
      if (piece !== this.trou) dedans.append(h("div.chiffre", { hidden: true }, piece + 1));
      else e.classList.add("derniere");
      e.append(dedans);
      this.racine.append(e);
      return e;
    });
    if (actif) this.ecouter();
  }
  maj({ taquin, cote, numeros = false, fini = false, tremblante = null, alerte = [], sable = [] }) {
    const { n } = this, pas = cote / n, change = cote !== this.cote;
    if (!this.taquin?.egal(taquin)) this.prise = null;
    this.taquin = taquin.copie();
    this.cote = cote;
    if (fini !== this.fini) {
      this.fini = fini;
      this.racine.classList.toggle("fini", fini);
      if (fini) this.racine.append(h("div.reflet"));
    }
    const { trou } = this.taquin;
    this.taquin.cases.forEach((piece, position) => {
      const e = this.pieces[piece], l = Math.floor(position / n), c = position % n, d = this.decalage(position);
      if (change) { e.style.width = e.style.height = `${pas}px`; const k = e.querySelector(".chiffre"); if (k) { k.style.fontSize = `${pas * 0.2}px`; k.style.minWidth = `${pas * 0.32}px`; k.style.minHeight = `${pas * 0.3}px`; } }
      const place = `translate(${c * pas + d[0]}px, ${l * pas + d[1]}px)`;
      if (e.place !== place) e.style.transform = e.place = place;
      e.classList.toggle("libre", !!this.prise?.bouge || change);
      e.classList.toggle("tremble", tremblante === position);
      const etiquette = piece === this.trou && !fini ? "Trou" : `Pièce ${piece + 1}, ligne ${l + 1}, colonne ${c + 1}`;
      if (e.etiquette !== etiquette) e.setAttribute("aria-label", (e.etiquette = etiquette));
      const chiffre = e.querySelector(".chiffre");
      if (chiffre) chiffre.hidden = !numeros || fini;
      const v = e.querySelector(".voile");
      if (!v) return;
      let o = 0;
      if (this.regle === "brume") o = piece === position ? 0 : 0.6;
      else if (this.regle === "clairObscur") o = Math.abs(Math.floor(trou / n) - l) <= 1 && Math.abs((trou % n) - c) <= 1 ? 0 : 0.95;
      else if (this.regle === "reflets") { o = l === n - 1 ? 1 : 0; e.querySelector(".image").style.transform = o && !fini ? "scaleY(-1)" : ""; }
      else if (this.regle === "sable") o = (sable[piece] ?? 0) * 0.85;
      else if (this.regle === "marbre") o = 1;
      else o = alerte.includes(position) ? 1 : 0;
      v.style.opacity = fini ? 0 : o;
    });
  }
  decalage(position) {
    const p = this.prise;
    if (!p?.bouge || !p.groupe.includes(position)) return [0, 0];
    return Math.abs(p.pas) === 1 ? [p.decalage, 0] : [0, p.decalage];
  }
  /** Coordonnées du doigt sur le plateau, même quand le tableau a tourné. */
  local(e) {
    const r = this.racine.getBoundingClientRect(), a = rad(-this.angle()), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    return [dx * Math.cos(a) - dy * Math.sin(a) + this.cote / 2, dx * Math.sin(a) + dy * Math.cos(a) + this.cote / 2];
  }
  sous([x, y]) {
    const pas = this.cote / this.n, c = Math.floor(x / pas), l = Math.floor(y / pas);
    return c >= 0 && l >= 0 && c < this.n && l < this.n ? l * this.n + c : null;
  }
  ecouter() {
    const r = this.racine;
    r.addEventListener("pointerdown", (e) => {
      if (this.fini || e.button || this.doigt !== undefined) return;
      e.preventDefault();
      this.doigt = e.pointerId;
      try { r.setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ }
      const debut = this.local(e), position = this.sous(debut);
      this.surContact(position);
      this.debut = { debut, position, ou: debut, quand: secondes(), vitesse: [0, 0] };
      const pas = position === null ? null : this.taquin.pas(position);
      this.prise = pas === null ? null : { position, pas, groupe: this.taquin.groupe(position), decalage: 0, bouge: false };
    });
    r.addEventListener("pointermove", (e) => {
      if (e.pointerId !== this.doigt) return;
      const ici = this.local(e), d = this.debut, t = secondes(), dt = Math.max(0.004, t - d.quand);
      d.vitesse = [(ici[0] - d.ou[0]) / dt, (ici[1] - d.ou[1]) / dt];
      d.ou = ici;
      d.quand = t;
      const p = this.prise;
      if (!p) return;
      const axe = Math.abs(p.pas) === 1 ? 0 : 1, brut = ici[axe] - d.debut[axe], pas = this.cote / this.n;
      p.decalage = p.pas > 0 ? Math.min(Math.max(brut, 0), pas) : Math.max(Math.min(brut, 0), -pas);
      p.bouge = true;
      this.placer(p.groupe);
    });
    const lacher = (e, annule) => {
      if (e.pointerId !== this.doigt) return;
      this.doigt = undefined;
      const ici = this.local(e), d = this.debut, p = this.prise, simple = Math.hypot(ici[0] - d.debut[0], ici[1] - d.debut[1]) < 10;
      this.prise = null;
      if (this.fini) return;
      if (annule || !p) { if (p) this.placer(p.groupe); if (!annule && simple && d.position !== null) this.surJeu(d.position); return; }
      const axe = Math.abs(p.pas) === 1 ? 0 : 1, pas = this.cote / this.n, elan = secondes() - d.quand < 0.08 ? d.vitesse[axe] * 0.2 : 0;
      const prevu = ici[axe] - d.debut[axe] + elan;
      const assez = Math.abs(p.decalage) > pas * 0.35 || (Math.abs(p.decalage) > 6 && prevu * Math.sign(p.pas) > pas * 0.6);
      this.placer(p.groupe);
      if (simple || assez) this.surJeu(p.position);
    };
    r.addEventListener("pointerup", (e) => lacher(e, false));
    r.addEventListener("pointercancel", (e) => lacher(e, true));
  }
  placer(groupe) {
    const pas = this.cote / this.n;
    for (const position of groupe) {
      const e = this.pieces[this.taquin.cases[position]], d = this.decalage(position);
      e.classList.toggle("libre", !!this.prise?.bouge);
      e.style.transform = e.place = `translate(${(position % this.n) * pas + d[0]}px, ${Math.floor(position / this.n) * pas + d[1]}px)`;
    }
  }
}
/** Une flèche du clavier pousse la case voisine dans le trou. */
function positionClavier(e, taquin) {
  const n = taquin.taille, t = taquin.trou;
  const p = { ArrowLeft: t % n < n - 1 ? t + 1 : null, ArrowRight: t % n > 0 ? t - 1 : null, ArrowUp: t + n < n * n ? t + n : null, ArrowDown: t >= n ? t - n : null }[e.key];
  return p ?? null;
}
const prechargees = new Map();
function precharger(oeuvre) {
  if (!oeuvre || prechargees.has(oeuvre.id)) return prechargees.get(oeuvre?.id);
  const i = new Image();
  i.src = image(oeuvre);
  const p = i.decode().catch(() => {});
  prechargees.set(oeuvre.id, p);
  p.image = i;
  if (prechargees.size > 6) prechargees.delete(prechargees.keys().next().value);
  return p;
}

// MARK: Ce que tous les écrans de jeu partagent

/** Tableau, cartel, outils, Joséphine et sa lampe. */
class Jeu {
  constructor(partie, { classe = "", reserve, angle = () => 0, lampe, agitee = () => partie.humeur === "danse" }) {
    Object.assign(this, { partie, reserve, angle, lampe, agitee, modeleVisible: false, etat: {} });
    this.toile = h("div.plateau");
    this.modele = h("button.modele", { onclick: clic(() => this.basculerModele()), tabIndex: -1 });
    this.tableau = h("div.tableau", null, this.toile);
    this.cartel = h("div.cartel", null, h("b"), h("span"));
    this.oeuvre = h("div.oeuvre", null, this.tableau, this.cartel);
    this.boutonModele = h("button.outil", { onclick: clic(() => this.basculerModele()) });
    this.boutonNumeros = h("button.outil", { onclick: clic(() => { partie.signalerActivite?.(); sauvegarde.regler("numeros", !sauvegarde.c.numeros); Sons.jouer("bouton"); this.maj(); }) }, icone("diese"), "Numéros");
    this.outils = h("div.outils", null, this.boutonModele, this.boutonNumeros);
    this.dit = h("div.dit", { "aria-live": "polite" });
    this.parle = h("div.parle", { style: { width: "100%" } });
    this.faisceau = h("canvas.faisceau", { "aria-hidden": "true" });
    this.corps = h(`div.partie${classe}`);
    this.zone = h("div.zone", null, this.corps);
    this.racine = h("div", null, salle(), this.faisceau, this.zone);
    animer(this.faisceau, (t) => { if (this.rayon) dessinerFaisceau(this.faisceau, ...this.rayon, this.agitee(), t); });
    this.nouveauPlateau();
  }
  nouveauPlateau() {
    const { partie, plateau: ancien } = this;
    precharger(partie.oeuvre);
    this.plateau = new Plateau({ taquin: partie.taquin, oeuvre: partie.oeuvre, regle: partie.regle, angle: this.angle,
      surContact: (p) => { partie.signalerActivite?.(); if (p !== null) partie.toucher?.(p); this.maj(); }, surJeu: (p) => { partie.jouer(p); this.maj(); } });
    if (ancien) {
      ancien.racine.classList.add("sort");
      setTimeout(() => ancien.racine.remove(), 450);
      this.plateau.racine.classList.add("entre");
    }
    this.toile.append(this.plateau.racine, this.modele);
    this.modele.style.backgroundImage = `url("${image(partie.oeuvre)}")`;
    this.modele.setAttribute("aria-label", `Modèle : ${partie.oeuvre.titre}. Touchez pour revenir.`);
    this.cartel.firstChild.textContent = partie.oeuvre.titre;
    this.cartel.lastChild.textContent = `${partie.oeuvre.artiste}, ${partie.oeuvre.date}`;
    if (this.cote) this.ajusterCartel();
  }
  basculerModele(visible = !this.modeleVisible, son = true) {
    this.partie.signalerActivite?.();
    if (son) Sons.jouer("bouton");
    this.modeleVisible = visible;
    this.maj();
  }
  get finie() { return this.partie.phase === "fete" || this.partie.phase === "fin"; }
  disposer() {
    const m = mesures(), cadre = m.petit ? 15 : 19, g = m.petit ? 128 : 172;
    this.cote = Math.floor(Math.min(m.l - 2 * cadre - 14, m.h - g - 2 * cadre - this.reserve(m.petit)));
    this.corps.style.setProperty("--ecart", `${this.ecart?.(m.petit) ?? (m.petit ? 8 : 12)}px`);
    this.tableau.style.setProperty("--cadre", `${cadre}px`);
    this.toile.style.width = this.toile.style.height = `${this.cote}px`;
    this.tableau.style.backgroundImage = imageCadre(this.cote + 2 * cadre, this.cote + 2 * cadre, cadre);
    this.oeuvre.style.maxWidth = `${this.cote + 2 * cadre}px`;
    this.hauteurGardienne = g;
    this.parle.style.height = `${g}px`;
    this.parle.replaceChildren(gardienne((g * 200) / 210, g, () => this.partie.humeur), this.dit);
    this.rayon = [m.l, m.H, [7 + g * 0.79, m.haut + m.h - g * 0.76], [m.l / 2, m.haut + this.lampe(m.petit) + this.cote / 2]];
    this.ajusterCartel();
    this.maj();
  }
  ajusterCartel() {
    const [b, s] = this.cartel.children;
    for (const [e, t] of [[b, 20], [s, 13]]) { e.style.fontSize = `${t}px`; }
    this.cartel.style.overflow = "hidden";
    ajuster(b, 20); ajuster(s, 13);
  }
  /** N'agit que si la valeur a changé depuis la dernière fois. */
  si(cle, valeur, action) { if (this.etat[cle] !== valeur) { this.etat[cle] = valeur; action(valeur); } }
  maj() {
    const { partie: p } = this, enJeu = p.phase === "jeu";
    if (!this.cote) return;
    this.plateau.maj({ taquin: p.taquin, cote: this.cote, numeros: sauvegarde.c.numeros, fini: this.finie, tremblante: p.caseTremblante ?? null, alerte: p.alerte, sable: p.sable });
    this.si("modele", this.modeleVisible, (v) => {
      this.modele.classList.toggle("visible", v);
      this.modele.tabIndex = v ? 0 : -1;
      this.boutonModele.classList.toggle("actif", v);
      this.boutonModele.setAttribute("aria-pressed", v);
      this.boutonModele.replaceChildren(icone(v ? "oeilPlein" : "oeil"), "Modèle");
    });
    this.si("numeros", sauvegarde.c.numeros, (v) => { this.boutonNumeros.classList.toggle("actif", v); this.boutonNumeros.setAttribute("aria-pressed", v); });
    this.si("enJeu", enJeu, (v) => { this.boutonModele.disabled = this.boutonNumeros.disabled = !v; });
    this.si("phrase", p.phrase, (v) => this.dit.replaceChildren(...(v ? [bulle(v)] : [])));
  }
  clavier(e) {
    if (this.partie.phase !== "jeu" || this.partie.enPause || this.modeleVisible) return false;
    const p = positionClavier(e, this.partie.taquin);
    if (p === null) return false;
    e.preventDefault();
    this.partie.toucher?.(p);
    this.partie.jouer(p);
    this.maj();
    return true;
  }
}
/** Ouvre ou ferme un panneau posé sur l'écran. */
function panneau(jeu, cle, visible, fabriquer) {
  jeu.si(cle, visible, (v) => { jeu[cle]?.remove(); jeu[cle] = v ? fabriquer() : null; if (v) { jeu.racine.append(jeu[cle]); jeu[cle].querySelector("button")?.focus({ preventScroll: true, focusVisible: false }); } });
}
const ecranPause = (hauteur, ...contenu) => h("div.dessus", null, salle(), h("div.pause", null, h("h1.dore", null, "Pause"), contenu.slice(0, 1), gardienne((hauteur * 200) / 210, hauteur, "baille"), reglagesSon(), contenu.slice(1)));
const hauteurPause = (normale) => (mesures().petit ? 170 : normale);
function sonsCommuns(evenement, valeur) {
  if (evenement === "glisse") { Sons.jouer("glisse", valeur > 1 ? 1 : 0.8); Sons.vibrer(valeur > 1 ? 12 : 8); }
  else if (evenement === "refus") { Sons.jouer("refus", 0.6); Sons.vibrer(5); }
}

// MARK: Un niveau des Mondes

const derniers = {};
function lancer(monde, niveau) {
  const cle = `${monde.id}-${niveau}`;
  const partie = new PartieMonde({ monde, niveau, oeuvre: oeuvresDu(monde.id)[niveau], sauvegarde, sauf: derniers[cle] });
  derniers[cle] = partie.depart;
  aller(() => Niveau(partie), true);
}
function Niveau(partie) {
  const { monde, niveau, reglage } = partie, retour = () => aller(() => Niveaux(monde)), rejouer = () => lancer(monde, niveau);
  const jeu = new Jeu(partie, { reserve: (petit) => (petit ? 216 : 246), angle: () => partie.quarts * 90, lampe: () => 120 });
  const mettrePause = (v) => { partie.enPause = v; Sons.musique(!v); maj(); };
  const temps = h("b"), limite = h("span"), note = h("div"), chrono = h("div.chrono", null, note, temps, limite);
  jeu.corps.append(h("div.barre", null, boutonIcone("pause", "Pause", () => mettrePause(true)), h("span.titre", null, `${monde.nom} · ${niveau + 1}`),
    partie.regle && boutonIcone(monde.symbole, `Règle : ${monde.nomRegle}`, () => { partie.revoirTutoriel(); maj(); })), chrono, jeu.oeuvre, h("div.ressort"), jeu.outils, jeu.parle);
  partie.surEvenement = (e, v) => {
    sonsCommuns(e, v);
    if (e === "preavis") Sons.jouer("tremble");
    else if (e === "regle") { Sons.jouer("fantome"); Sons.vibrer(20); }
    else if (e === "epoussete") Sons.vibrer(8);
    else if (e === "finie") { jeu.modeleVisible = false; Sons.jouer("victoire"); Sons.vibrer([20, 60, 30]); }
  };
  function maj() {
    jeu.maj();
    const possibles = PartieMonde.etoiles(partie.secondes, reglage), n = jeu.finie ? partie.etoiles : possibles;
    jeu.si("etoiles", n, () => note.replaceChildren(etoiles(n, 22)));
    jeu.si("temps", partie.secondes, () => { temps.textContent = duree(partie.secondes); });
    jeu.si("limite", possibles > 1 && !jeu.finie ? possibles : 0, (v) => { limite.hidden = !v; limite.textContent = `avant ${duree(v === 3 ? reglage.troisEtoiles : reglage.deuxEtoiles)}`; });
    jeu.si("quarts", partie.quarts, (q) => { jeu.tableau.style.rotate = `${q * 90}deg`; });
    panneau(jeu, "tutoriel", partie.phase === "tutoriel", () => Tutoriel(monde, () => { partie.fermerTutoriel(); maj(); }));
    panneau(jeu, "bilan", partie.phase === "fin", () => h("div.panneau.lisere.bilan", null, etoiles(partie.etoiles, 42),
      h("p", { style: { "font-weight": 600 } }, `Remis en ordre en ${duree(Math.floor(partie.temps))}${partie.recordBattu ? ", record !" : ""}`), carte(partie.oeuvre),
      partie.aUnSuivant && bouton("Œuvre suivante", () => lancer(monde, niveau + 1)),
      h("div.rangee", { style: { gap: "12px" } }, bouton("Rejouer", rejouer, false), bouton("La salle", retour, !partie.aUnSuivant))));
    panneau(jeu, "pause", partie.enPause, () => ecranPause(hauteurPause(210), null, bouton("Reprendre", () => mettrePause(false)), bouton("Recommencer", rejouer, false), bouton("Retour à la salle", retour, false)));
  }
  Sons.allure(false);
  Sons.musique(true);
  return {
    racine: jeu.racine, disposer() { jeu.disposer(); maj(); }, tic(dt) { partie.tic(dt); maj(); },
    cacher() { if (partie.phase === "jeu") mettrePause(true); },
    clavier(e) { if (e.key === "Escape" && ["jeu", "fete"].includes(partie.phase)) mettrePause(!partie.enPause); else if (jeu.clavier(e)) maj(); },
  };
}

/** Le mini-tutoriel : la règle montrée sur un petit plateau qui s'anime tout seul. */
function Tutoriel(monde, fermer) {
  const oeuvre = oeuvresDu(monde.id)[0], toile = h("div.plateau", { style: { width: "192px", height: "192px" } });
  const tableau = h("div.tableau", { "aria-hidden": "true", style: { "--cadre": "12px", "background-image": imageCadre(216, 216, 12) } }, toile);
  const racine = h("div.dessus.sombre", null, h("div.panneau.lisere", { style: { padding: "22px", gap: "14px" } },
    h("h1", { style: { "font-size": "28px", "font-weight": 700, display: "flex", gap: "10px", "align-items": "center", color: "var(--or-clair)" } }, icone(monde.symbole), monde.nomRegle),
    tableau, h("p.centre", { style: { "font-size": "20px" } }, monde.explication), bouton("Compris !", fermer)));
  (async () => {
    const sable = [0.2, 0.9, 0.5, 1, 0.3, 0.8, 0.6, 0.1, 0];
    let quarts = 0, plateau = null;
    await attendre(0);
    while (racine.isConnected) {
      const t = new Taquin(3, monde.regle === "marbre" ? 0 : null), e = { alerte: [], sable: [...sable] };
      for (const c of [5, 4, 7]) t.jouer(c);
      if (!plateau) toile.append((plateau = new Plateau({ taquin: t, oeuvre, regle: monde.regle, actif: false })).racine);
      const maj = () => plateau.maj({ taquin: t, cote: 192, ...e });
      maj();
      await attendre(1.2);
      if (monde.regle === "vague") {
        for (const c of [6, 8]) { e.alerte = t.groupe(c); maj(); await attendre(1.4); e.alerte = []; t.jouer(c); maj(); if (c === 6) await attendre(1.2); }
      } else if (monde.regle === "tourbillon") {
        e.alerte = [8, 5, 4]; maj(); await attendre(1.4); e.alerte = []; for (const c of [8, 5, 4, 7]) t.jouer(c); maj();
      } else if (monde.regle === "rotation") tableau.style.rotate = `${++quarts * 90}deg`;
      else if (monde.regle === "sable") for (const p of [3, 1, 5]) { e.sable[p] = 0; maj(); await attendre(0.7); }
      else for (const c of [4, 5, 8]) { t.jouer(c); maj(); await attendre(1); }
      await attendre(1.6);
    }
  })();
  return racine;
}

// MARK: La Nuit

const programmeNeuf = () => ProgrammeNuit.tirer(OEUVRES, sauvegarde.c.vues, graineAuHasard());
function lancerNuit(programme = programmeNeuf(), restant = R.dureeBase) { aller(() => Nuit(new PartieNuit(programme, sauvegarde, restant)), true); }
function Nuit(partie) {
  const jeu = new Jeu(partie, { classe: ".nuit", reserve: (petit) => (petit ? 190 + 72 : 188 + 104), lampe: (petit) => (petit ? 72 : 104) + 60, agitee: () => partie.humeur === "panique" || partie.humeur === "danse" });
  Object.defineProperty(jeu, "finie", { get: () => partie.phase === "fete" || (partie.phase === "visiteurs" && !partie.inacheve) });
  jeu.ecart = (petit) => (petit ? 6 : 10);
  jeu.modele.append(h("span", null, "Modèle : touchez pour revenir"));
  const mettrePause = (v) => { partie.enPause = v; Sons.musique(!v && ["jeu", "fete", "intro"].includes(partie.phase)); maj(); };
  const sauvees = h("span", { style: { display: "flex", gap: "6px", "align-items": "center", flex: 1 } }), serie = h("span.pastille", { hidden: true }), double = h("span.pastille.rouge", { hidden: true }, `Points ×${R.multiplicateurFinal}`), score = h("span.score");
  const ciel = h("canvas"), heure = h("time"), verriere = h("div.verriere.lisere", null, ciel, heure), aube = h("div.aube"), ouverture = h("div", { style: { width: "100%" } });
  jeu.racine.insertBefore(aube, jeu.faisceau);
  jeu.corps.append(h("div.barre", null, boutonIcone("pause", "Pause", () => mettrePause(true)), sauvees, serie, double, score), verriere, jeu.oeuvre, h("div.ressort"), jeu.outils, jeu.parle);
  jeu.zone.addEventListener("click", () => { if (partie.phase === "visiteurs") { partie.passerVisiteurs(); maj(); } });
  const intro = h("div.nuit-noire", null, h("span.dore", { style: { "font-size": "54px", color: "var(--or-clair)" } }, icone("lune")), h("h1.dore", { style: { "font-size": "52px", "font-weight": 700 } }, "Minuit"),
    h("p.centre", { style: { "font-size": "20px" } }, "Le musée ouvre à 8 h.", h("br"), "Remettez les œuvres en ordre !"));
  jeu.racine.append(intro);

  partie.surEvenement = (e, v) => {
    sonsCommuns(e, v);
    if (["tremble", "oeuvreFinie", "ouverture"].includes(e)) jeu.modeleVisible = false;
    if (e === "tremble") Sons.jouer("tremble");
    else if (e === "fantome") { Sons.jouer("fantome"); Sons.vibrer(20); }
    else if (e === "oeuvreFinie") { Sons.jouer("victoire"); Sons.vibrer([20, 60, 30]); }
    else if (e === "nouvelleOeuvre") Sons.jouer("bouton", 0.6);
    else if (e === "dernieresSecondes") { Sons.allure(v); if (v) Sons.vibrer([40, 60, 40]); }
    else if (e === "tic") Sons.jouer("tic");
    else if (e === "ouverture") { Sons.musique(false); Sons.allure(false); Sons.jouer("cloche"); Sons.vibrer([40, 60, 40]); }
  };
  let index = 0, dernier = 0, fini = false;
  function maj() {
    if (partie.phase === "fin") {
      if (!fini) { fini = true; const bilan = Fin(partie); jeu.zone.classList.add("ecran", "part"); setTimeout(() => jeu.zone.remove(), 400); jeu.faisceau.remove(); jeu.racine.append(bilan); }
      return;
    }
    if (partie.index !== index) { index = partie.index; jeu.modeleVisible = false; jeu.nouveauPlateau(); precharger(partie.programme.oeuvres[index + 1]); }
    jeu.maj();
    jeu.si("intro", partie.phase === "intro", (v) => { if (!v) { intro.classList.add("part"); setTimeout(() => intro.remove(), 500); } });
    jeu.si("sauvees", partie.sauvees.length, (n) => { sauvees.replaceChildren(icone("tableau"), String(n)); sauvees.setAttribute("aria-label", `Œuvres sauvées : ${n}`); });
    jeu.si("serie", partie.serie, (n) => { serie.hidden = n < 2; serie.textContent = `Série ×${n}`; });
    jeu.si("finale", partie.finale, (v) => { double.hidden = !v; verriere.classList.toggle("alerte", v); });
    jeu.si("score", partie.score, compter);
    jeu.si("minutes", partie.minutes, () => {
      heure.textContent = partie.heure;
      dessinerVerriere(ciel, verriere.clientWidth, verriere.clientHeight, partie.aube);
      aube.style.opacity = Math.max(0, (partie.aube - 0.4) / 0.6);
      jeu.faisceau.style.opacity = 1 - partie.aube * 0.6;
    });
    panneau2("gain", partie.phase === "fete" && partie.dernierGain, () => {
      const g = partie.dernierGain;
      return h("div.gain", null, h("b", null, `+${g.points}${g.double ? "  (×2)" : ""}`), g.secondes > 0 && h("span", null, `+${g.secondes} s de nuit`));
    });
    jeu.si("visiteurs", partie.phase === "visiteurs", (v) => { if (v) visiteurs(); });
    panneau(jeu, "pause", partie.enPause, () => ecranPause(hauteurPause(200), h("p", null, "Joséphine en profite pour fermer un œil."), bouton("Reprendre", () => mettrePause(false)), bouton("Quitter la nuit", () => aller(Accueil), false)));
  }
  function panneau2(cle, visible, fabriquer) { jeu.si(cle, !!visible, (v) => { jeu[cle]?.remove(); jeu[cle] = v ? fabriquer() : null; if (v) jeu.toile.append(jeu[cle]); }); }
  function compter(but) {
    const de = dernier, t0 = performance.now();
    dernier = but;
    const pas = () => { const f = reduit.matches ? 1 : Math.min(1, (performance.now() - t0) / 400); score.textContent = nombre(Math.round(de + (but - de) * f)); if (f < 1 && dernier === but) requestAnimationFrame(pas); };
    pas();
  }
  /** 8 h : une voix hors champ commente l'œuvre, la gardienne improvise une réponse. */
  async function visiteurs() {
    const paroles = h("div", { style: { flex: 1, display: "flex", "flex-direction": "column", gap: "12px", "padding-right": "6px" } }), g = jeu.hauteurGardienne;
    ouverture.replaceChildren(h("div.parle", { style: { height: `${g + 40}px`, "align-items": "flex-end" } }, gardienne((g * 200) / 210, g, () => partie.humeur), paroles));
    paroles.style.alignSelf = "center";
    jeu.outils.remove();
    jeu.parle.replaceWith(ouverture);
    await attendre(0.8);
    paroles.append(bulle(partie.inacheve ? "C'est de l'art moderne, non ?" : "Quel musée bien tenu !", true));
    await attendre(R.dureeVisiteurs * 0.35);
    paroles.append(bulle(partie.phrase ?? ""));
  }
  Sons.allure(partie.finale);
  Sons.musique(true);
  precharger(partie.programme.oeuvres[1]);
  return {
    racine: jeu.racine,
    disposer() {
      if (fini) return;
      verriere.style.height = `${mesures().petit ? 72 : 104}px`;
      jeu.disposer();
      delete jeu.etat.minutes;
      maj();
    },
    tic(dt) { partie.tic(dt); maj(); },
    cacher() { if (partie.phase !== "fin") mettrePause(true); },
    clavier(e) { if (e.key === "Escape" && partie.phase !== "fin") mettrePause(!partie.enPause); else if (jeu.clavier(e)) maj(); },
  };
}

function Fin(partie) {
  const n = partie.sauvees.length, record = sauvegarde.recordScore, g = mesures().petit ? 96 : 130;
  const titre = n === 0 ? "Le musée est ouvert…" : n === partie.programme.oeuvres.length ? "Musée impeccable !" : "Il est 8 h !";
  const bilan = n === 0 ? "Aucune œuvre sauvée. Ça arrive aux meilleurs." : n === 1 ? "1 œuvre sauvée" : `${n} œuvres sauvées`;
  return h("div.ecran", null, h("div.zone", null, h("div.fin", null, h("h1.dore", null, titre),
    h("div.centre", null, h("div.total.dore", null, nombre(partie.score)),
      record > 0 && h("p", { style: { "font-size": "20px", "font-weight": partie.recordBattu ? 700 : 400, color: partie.recordBattu ? "var(--or-clair)" : "var(--creme)" } }, partie.recordBattu ? "Nouveau record !" : `Record : ${nombre(record)}`)),
    h("p.centre", { style: { "font-weight": 600 } }, bilan),
    h("div.defile", null, h("div.grille", null, partie.sauvees.map((o) => h("div", null, cadre(7, vue(o)), h("div.legende", null, o.titre))))),
    gardienne((g * 200) / 210, g, n === 0 ? "embarrasse" : partie.recordBattu ? "danse" : "calme"),
    bouton("Nouvelle nuit", () => lancerNuit()), bouton("Même nuit", () => lancerNuit(partie.programme), false),
    h("button.lien", { onclick: clic(() => aller(Accueil)) }, "Retour à l'accueil"))));
}

// MARK: Visite libre

function grilleOeuvres(cellule, detail = () => "") {
  return h("div.grille", null, MONDES.flatMap((m) => [h("h2", null, icone(m.symbole), h("span", null, m.nom), h("span", null, detail(m))), ...oeuvresDu(m.id).map(cellule)]));
}
const oeuvreEncadree = (o, connue, action) => h("button.nu", { disabled: !connue, "aria-label": connue ? o.titre : "Œuvre à sauver", onclick: clic(action) },
  cadre(7, connue ? vue(o) : h("div.vue.cachee", null, "?")), h("div.legende", null, connue ? o.titre : ""));

const flaner = (oeuvre, taille, fiche = null, coups) => aller(() => Libre(new PartieLibre({ oeuvre, taille, sauvegarde, coups }), fiche), true);
let defilement = 0;
function Visite() {
  const tailles = h("div.rangee"), taille = () => sauvegarde.c.tailleLibre;
  const majTailles = () => tailles.replaceChildren(...R.taillesLibres.map((t) => h(`button.outil${taille() === t ? ".actif" : ""}`, { "aria-label": `${t} par ${t}`, "aria-pressed": taille() === t,
    onclick: clic(() => { sauvegarde.regler("tailleLibre", t); Sons.jouer("bouton"); majTailles(); }) }, `${t} × ${t}`)));
  majTailles();
  const liste = h("div.defile", { style: { padding: "0 28px 20px" }, onscroll() { defilement = liste.scrollTop; } }, grilleOeuvres((o) => oeuvreEncadree(o, true, () => flaner(o, taille()))));
  return {
    racine: ecran("", { sol: 60, cordon: false }, h("div.colonne", null, entete("Visite libre", () => { defilement = 0; aller(Accueil); }, ""),
      h("div", { style: { padding: "0 28px 10px", display: "flex", "flex-direction": "column", gap: "10px" } }, tailles, bouton(h("span", { style: { display: "flex", gap: "10px", "align-items": "center" } }, icone("hasard"), "Au hasard"), () => flaner(OEUVRES[auHasard(OEUVRES.length)], taille()))), liste)),
    disposer() { liste.scrollTop = defilement; },
  };
}
function Libre(partie, fiche) {
  const n = partie.taquin.taille, retour = () => aller(fiche ? () => Collection(fiche) : Visite), rejouer = () => flaner(partie.oeuvre, n, fiche);
  const jeu = new Jeu(partie, { reserve: (petit) => (petit ? 172 : 200), lampe: () => 80 });
  /** Après quelques coups seulement, on demande confirmation. */
  const sortir = (question, oui, action) => {
    if (partie.phase !== "jeu") return;
    if (partie.coups <= 5) return action();
    const fermer = () => d.remove(), d = h("div.dessus.sombre", { role: "alertdialog", "aria-label": question, style: { background: "#0006" } }, h("div.demande", null, h("b", null, question), h("p", null, "Le puzzle en cours sera perdu."),
      h("div", null, h("button", { onclick: fermer }, "Continuer"), h("button", { onclick: clic(action) }, oui))));
    jeu.racine.append(d);
    d.querySelector("button").focus({ focusVisible: false });
  };
  jeu.corps.append(h("div.barre", null, boutonIcone("gauche", "Retour", () => sortir("Quitter ce puzzle ?", "Quitter", retour)), h("span.titre.centre", null, `Visite libre · ${n} × ${n}`),
    boutonIcone("hasard", "Remélanger", () => sortir("Tout remélanger ?", "Remélanger", rejouer))), h("div.ressort"), jeu.oeuvre, h("div.ressort"), jeu.outils, jeu.parle);
  partie.surEvenement = (e, v) => { sonsCommuns(e, v); if (e === "finie") { jeu.modeleVisible = false; Sons.jouer("victoire"); Sons.vibrer([20, 60, 30]); } };
  function maj() {
    jeu.maj();
    panneau(jeu, "bilan", partie.phase === "fin", () => h("div.panneau.lisere.bilan", null, h("p.t2.dore.centre", null, partie.nouvelle ? "Nouvelle œuvre dans la Collection !" : "Remise en ordre, tranquillement"),
      carte(partie.oeuvre), bouton(fiche ? "La Collection" : "Autre œuvre", retour), bouton("Rejouer", rejouer, false)));
  }
  Sons.allure(false);
  Sons.musique(true);
  return { racine: jeu.racine, disposer() { jeu.disposer(); maj(); }, tic(dt) { partie.tic(dt); maj(); }, clavier(e) { if (!jeu.racine.querySelector(".demande") && jeu.clavier(e)) maj(); } };
}

// MARK: Collection

function Collection(ouverte = null) {
  const sauvees = OEUVRES.filter((o) => sauvegarde.estSauvee(o.id)), total = OEUVRES.length;
  const racine = ecran("", { sol: 60, cordon: false }, h("div.colonne", null, entete("Collection", () => aller(Accueil), `${sauvees.length}/${total}`),
    h("div.defile", { style: { padding: "0 28px 20px" } }, h("div.parle", null, gardienne(104, 110, sauvees.length === total ? "danse" : "calme"), bulle(motCollection(sauvees.length, total))),
      grilleOeuvres((o) => oeuvreEncadree(o, sauvegarde.estSauvee(o.id), () => { Sons.jouer("bouton"); ouvrir(o); }), (m) => `${sauvees.filter((o) => o.monde === m.id).length}/${R.niveauxParMonde}`))));
  let fiches = null;
  /** Les fiches des œuvres sauvées : on balaie pour passer de l'une à l'autre. */
  function ouvrir(oeuvre) {
    let rang = Math.max(0, sauvees.indexOf(oeuvre));
    const { l, h: ht } = mesures(), cote = Math.min(l - 112, (ht - 52) * 0.46);
    const titre = h("h1.dore"), pages = h("div.pages"), fermer = () => { fiches.racine.remove(); fiches = null; };
    const ecrans = sauvees.map(() => h("div.fiche"));
    const remplir = (i) => {
      const o = sauvees[i], e = ecrans[i];
      if (!o || e.firstChild) return;
      const v = h("div.vue", { style: { "background-image": `url("${image(o)}"), ${vignette(o)}` } }), c = cadre(16, v);
      c.style.width = `${cote + 32}px`;
      e.append(h("div", null, c, carte(o, true), h("div.centre", { style: { width: "100%" } }, h("p", { style: { "font-weight": 600, color: "var(--or-clair)", "margin-bottom": "8px" } }, "La refaire en Visite libre"),
        h("div.rangee", null, R.taillesLibres.map((t) => { const b = bouton(`${t} × ${t}`, () => flaner(o, t, o), false); b.setAttribute("aria-label", `Jouer en ${t} par ${t}`); return b; })))));
    };
    const fleche = (nom, libelle, sens) => h("button.fleche", { "aria-label": libelle, style: { [sens < 0 ? "left" : "right"]: "2px" }, onclick: clic(() => tourner(sens)) }, icone(nom));
    const gauche = fleche("gauche", "Œuvre précédente", -1), droite = fleche("droite", "Œuvre suivante", 1);
    const maj = () => { titre.textContent = `${rang + 1} sur ${sauvees.length}`; gauche.hidden = rang === 0; droite.hidden = rang === sauvees.length - 1; for (const i of [rang, rang + 1, rang - 1]) remplir(i); };
    const tourner = (sens) => { const i = rang + sens; if (sauvees[i]) { remplir(i); pages.scrollTo({ left: i * pages.clientWidth, behavior: reduit.matches ? "auto" : "smooth" }); } };
    pages.append(...ecrans);
    pages.addEventListener("scroll", () => { const i = Math.round(pages.scrollLeft / pages.clientWidth); if (i !== rang && sauvees[i]) { rang = i; maj(); } });
    const tete = h("header.entete", null, boutonIcone("gauche", "Fermer la fiche", () => fermer()), titre, h("div.compte"));
    fiches = { racine: h("div.fiches", null, salle({ sol: 60, cordon: false }), h("div.zone", null, h("div.colonne", null, tete, pages), gauche, droite)), tourner, fermer, caler() { pages.scrollLeft = rang * pages.clientWidth; } };
    racine.append(fiches.racine);
    maj();
    fiches.caler();
  }
  return {
    racine,
    disposer() { if (ouverte && sauvees.includes(ouverte)) ouvrir(ouverte); ouverte = null; fiches?.caler(); },
    clavier(e) { if (!fiches) return; if (e.key === "Escape") fiches.fermer(); else if (e.key === "ArrowLeft") fiches.tourner(-1); else if (e.key === "ArrowRight") fiches.tourner(1); },
  };
}

// MARK: Départ

reglerMarges();
{
  // Pour les essais, sur cet ordinateur seulement : ?ecran=niveau:3:6&sansTuto=1, ?ecran=libre:cri:5&melange=1, ?restant=70…
  const q = new URLSearchParams(["localhost", "127.0.0.1"].includes(location.hostname) ? location.search : ""), [nom, ...n] = (q.get("ecran") ?? "").split(":");
  const oeuvre = OEUVRES.find((o) => o.id === n[0]);
  if (nom === "mondes") aller(Mondes);
  else if (nom === "visite") aller(Visite);
  else if (nom === "collection") aller(() => Collection(oeuvre));
  else if (nom === "salle") aller(() => Niveaux(MONDES[n[0] - 1]));
  else if (nom === "niveau") { if (q.get("sansTuto")) sauvegarde.marquerRegleVue(+n[0]); lancer(MONDES[n[0] - 1], n[1] - 1); }
  else if (nom === "libre") flaner(oeuvre, +n[1], null, q.has("melange") ? +q.get("melange") : undefined);
  else if (q.has("restant")) lancerNuit(undefined, +q.get("restant"));
  else aller(Accueil);
}
