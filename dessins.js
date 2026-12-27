// Tous les dessins faits par le code : musée, cadres, lampe et Joséphine. Portage de TohuBohu/Vues.
"use strict";

const rvb = (r, g, b, a = 1) => `rgba(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)},${a})`;
const voile = (couleur, a) => couleur.replace(/[\d.]+\)$/, `${a})`);
const OR = rvb(0.86, 0.67, 0.30), OR_CLAIR = rvb(1, 0.90, 0.62), OR_SOMBRE = rvb(0.46, 0.30, 0.10);
const NUIT = rvb(0.035, 0.055, 0.15), CREME = rvb(0.98, 0.95, 0.87), BLANC = "rgba(255,255,255,1)";
const noir = (a) => `rgba(0,0,0,${a})`;
const PIERRE = {
  mur: rvb(0.07, 0.12, 0.27), murClair: rvb(0.12, 0.19, 0.38), ombre: rvb(0.03, 0.05, 0.13), marbre: rvb(0.42, 0.46, 0.62),
  marbreClair: rvb(0.66, 0.69, 0.80), marbreSombre: rvb(0.20, 0.23, 0.38),
};
const rad = (d) => (d * Math.PI) / 180;
const reduit = matchMedia("(prefers-reduced-motion: reduce)");

// MARK: Outils de tracé

/** Prépare un canvas de l × h points, net sur les écrans denses. */
function toile(canvas, l, h, densite = Math.min(3, devicePixelRatio || 1)) {
  const [pl, ph] = [Math.max(1, Math.round(l * densite)), Math.max(1, Math.round(h * densite))];
  if (canvas.width !== pl || canvas.height !== ph) { canvas.width = pl; canvas.height = ph; }
  canvas.style.width = `${l}px`;
  canvas.style.height = `${h}px`;
  const x = canvas.getContext("2d");
  x.setTransform(pl / l, 0, 0, ph / h, 0, 0);
  x.clearRect(0, 0, l, h);
  return x;
}
function nuances(degrade, couleurs) {
  couleurs.forEach((c, i) => degrade.addColorStop(i / (couleurs.length - 1), c));
  return degrade;
}
const lineaire = (x, couleurs, a, b) => nuances(x.createLinearGradient(a[0], a[1], b[0], b[1]), couleurs);
const radial = (x, couleurs, c, r0, r1) => nuances(x.createRadialGradient(c[0], c[1], r0, c[0], c[1], r1), couleurs);
function remplir(x, chemin, style, regle) { x.fillStyle = style; x.fill(chemin, regle); }
function rect(x, a, b, l, h, style) { x.fillStyle = style; x.fillRect(a, b, l, h); }
function tracer(x, chemin, style, largeur, rond = false) {
  x.strokeStyle = style; x.lineWidth = largeur; x.lineCap = rond ? "round" : "butt"; x.lineJoin = rond ? "round" : "miter";
  x.stroke(chemin);
}
const ovale = (cx, cy, rx, ry = rx) => { const p = new Path2D(); p.ellipse(cx, cy, Math.max(0, rx), Math.max(0, ry), 0, 0, 2 * Math.PI); return p; };
const poly = (points, ferme = true) => { const p = new Path2D(); points.forEach(([a, b], i) => (i ? p.lineTo(a, b) : p.moveTo(a, b))); if (ferme) p.closePath(); return p; };
const arrondi = (a, b, l, h, r) => { const p = new Path2D(); p.roundRect(a, b, l, h, r); return p; };
/** Chemin décrit comme en SwiftUI : M départ, L ligne, Q (arrivée, contrôle), C (arrivée, contrôle 1, contrôle 2), Z. */
function chemin(...etapes) {
  const p = new Path2D();
  for (const [type, ...n] of etapes) {
    if (type === "M") p.moveTo(...n);
    else if (type === "L") p.lineTo(...n);
    else if (type === "Q") p.quadraticCurveTo(n[2], n[3], n[0], n[1]);
    else if (type === "C") p.bezierCurveTo(n[2], n[3], n[4], n[5], n[0], n[1]);
    else p.closePath();
  }
  return p;
}

// MARK: La salle vue de face

function dessinerSalle(canvas, l, h, { sol = 96, cordon = true } = {}) {
  const x = toile(canvas, l, h, Math.min(2, devicePixelRatio || 1)), ligne = h - sol;
  rect(x, 0, 0, l, ligne, lineaire(x, [PIERRE.mur, PIERRE.murClair, PIERRE.mur], [0, 0], [0, ligne]));
  x.fillStyle = voile(PIERRE.marbre, 0.09);
  for (let i = 0; i < Math.floor(ligne / 44) + 1; i++) for (let j = 0; j < Math.floor(l / 44) + 2; j++) for (let a = 0; a < 4; a++) {
    const r = (a * Math.PI) / 2 + Math.PI / 4;
    x.fill(ovale(j * 44 + (i % 2 ? 22 : 0) + Math.cos(r) * 4, i * 44 + Math.sin(r) * 4, 2.6));
  }
  // Corniche
  rect(x, 0, 0, l, 26, PIERRE.marbreSombre);
  rect(x, 0, 26, l, 4, voile(OR, 0.8));
  rect(x, 0, 30, l, 10, voile(PIERRE.marbreSombre, 0.7));
  for (let a = 4; a < l; a += 14) rect(x, a, 32, 7, 7, voile(PIERRE.marbre, 0.5));
  // Lambris
  const haut = ligne - 88;
  rect(x, 0, haut, l, 88, lineaire(x, [voile(PIERRE.marbreSombre, 0.9), PIERRE.ombre], [0, haut], [0, ligne]));
  rect(x, 0, haut, l, 3, voile(OR, 0.75));
  rect(x, 0, ligne - 10, l, 10, PIERRE.ombre);
  const largeur = (l - 60) / 4;
  x.strokeStyle = voile(OR, 0.28); x.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) x.strokeRect(30 + i * largeur + 8, haut + 16, largeur - 16, 50);
  for (const c of [6, l - 6]) colonne(x, c, 40, ligne, 32);
  parquet(x, l, ligne, sol);
  if (cordon) cordons(x, l, ligne);
}
function parquet(x, l, y0, haut) {
  rect(x, 0, y0, l, haut, lineaire(x, [rvb(0.13, 0.10, 0.18), rvb(0.27, 0.17, 0.19)], [0, y0], [0, y0 + haut]));
  x.save();
  x.beginPath(); x.rect(0, y0, l, haut); x.clip();
  for (let i = -14; i <= 14; i++) tracer(x, poly([[l / 2, y0 - 150], [l / 2 + (i * l) / 7, y0 + haut]], false), noir(0.28), 1.2);
  for (let k = 1; k < 5; k++) { const y = y0 + haut * (k / 5) ** 1.6; tracer(x, poly([[0, y], [l, y]], false), noir(0.22), 1.2); }
  remplir(x, ovale(l / 2, y0 - 8 + haut * 0.4, l * 0.45, haut * 0.4), radial(x, [voile(OR_CLAIR, 0.16), voile(OR_CLAIR, 0)], [l / 2, y0 + haut * 0.3], 0, l * 0.45));
  x.restore();
}
function cordons(x, l, ligne) {
  const poteaux = [l * 0.47, l * 0.71, l * 0.95], haut = ligne - 46;
  for (let i = 1; i < 3; i++) {
    tracer(x, chemin(["M", poteaux[i - 1], haut + 5], ["Q", poteaux[i], haut + 5, (poteaux[i - 1] + poteaux[i]) / 2, haut + 40]), rvb(0.58, 0.12, 0.18), 6, true);
  }
  for (const p of poteaux) {
    remplir(x, ovale(p, ligne + 9.5, 12, 3.5), OR_SOMBRE);
    rect(x, p - 2.2, haut, 4.4, ligne + 9 - haut, lineaire(x, [OR_CLAIR, OR_SOMBRE], [p - 2, 0], [p + 3, 0]));
    remplir(x, ovale(p, haut - 1, 5), OR);
  }
}
function colonne(x, c, haut, bas, w) {
  const g = c - w / 2, y = haut + 24, h = bas - haut - 44, P = PIERRE;
  rect(x, g, y, w, h, lineaire(x, [P.marbreSombre, P.marbre, P.marbreClair, P.marbre, P.marbreSombre], [g, 0], [g + w, 0]));
  for (let k = 1; k < 5; k++) rect(x, g + (w * k) / 5 - 0.7, y, 1.4, h, voile(P.marbreSombre, 0.55));
  for (const [y0, extra, e] of [[haut, 10, 9], [haut + 9, 6, 8], [haut + 17, 3, 7], [bas - 20, 4, 8], [bas - 12, 9, 12]]) {
    remplir(x, arrondi(g - extra, y0, w + extra * 2, e, 2), lineaire(x, [P.marbreSombre, P.marbreClair, P.marbreSombre], [g - extra, 0], [g + w + extra, 0]));
  }
}

// MARK: La grande galerie

function buste(x, cx, sol, h, miroir) {
  const P = PIERRE;
  x.save();
  x.translate(cx, sol);
  x.scale(((miroir ? -1 : 1) * h) / 200, h / 200);
  const g = lineaire(x, [P.marbreSombre, P.marbre, P.marbreClair], [-34, 0], [34, 0]);
  remplir(x, ovale(0, 0, 48, 7), noir(0.4));
  for (const r of [[-36, -14, 72, 14], [-28, -94, 56, 82], [-36, -104, 72, 12]]) rect(x, ...r, g);
  remplir(x, arrondi(-14, -62, 28, 12, 2), voile(OR, 0.8));
  remplir(x, chemin(["M", -14, -104], ["Q", -34, -128, -32, -112], ["Q", -9, -142, -26, -138], ["L", -9, -154], ["L", 10, -152], ["L", 10, -141],
    ["Q", 34, -128, 28, -138], ["Q", 14, -104, 32, -112], ["Z"]), g);
  remplir(x, chemin(["M", -14, -154], ["C", -4, -202, -26, -170, -24, -200], ["C", 17, -184, 8, -203, 17, -196], ["L", 23, -171], ["L", 17, -168],
    ["L", 18, -160], ["Q", 6, -150, 17, -149], ["Z"]), g);
  for (const [a, b] of [[-15, -192], [-20, -181], [-19, -169], [-6, -200], [5, -200]]) remplir(x, ovale(a, b, 6), P.marbre);
  x.restore();
}
/** `f` : le mur du fond, en points. */
function dessinerGalerie(canvas, l, h, f) {
  const x = toile(canvas, l, h, Math.min(2, devicePixelRatio || 1)), P = PIERRE, [fx, fy, fl, fh] = f, fd = fx + fl, fb = fy + fh;
  rect(x, 0, 0, l, h, P.ombre);
  /** Point d'un mur latéral : u = profondeur (0 devant, 1 au fond), v = hauteur (0 plafond, 1 sol). */
  const mur = (c, u, v) => {
    const x0 = c < 0 ? 0 : l, x1 = c < 0 ? fx : fd, haut = fy * u, bas = h + (fb - h) * u;
    return [x0 + (x1 - x0) * u, haut + (bas - haut) * v];
  };
  // Plafond : caissons et verrière étoilée
  remplir(x, poly([[0, 0], [l, 0], [fd, fy], [fx, fy]]), lineaire(x, [P.ombre, P.mur], [0, 0], [0, fy]));
  const plafond = (a, u) => [l * a + (fx + fl * a - l * a) * u, fy * u];
  const verre = poly([plafond(0.22, 0), plafond(0.78, 0), plafond(0.78, 0.93), plafond(0.22, 0.93)]);
  remplir(x, verre, lineaire(x, [rvb(0.05, 0.08, 0.26), rvb(0.20, 0.27, 0.56)], [0, 0], [0, fy]));
  x.save();
  x.clip(verre);
  const hasard = new Hasard(21);
  for (let i = 0; i < 60; i++) { const r = hasard.reel(0.5, 1.3), a = hasard.reel(0, l), b = hasard.reel(0, fy); remplir(x, ovale(a + r, b + r, r), "rgba(255,255,255,.8)"); }
  x.restore();
  for (const a of [0.22, 0.36, 0.5, 0.64, 0.78]) tracer(x, poly([plafond(a, 0), plafond(a, 0.93)], false), voile(OR, 0.55), 2);
  for (const k of [0.25, 0.7, 1.4, 2.6, 5, 13]) { const u = 1 - 1 / (1 + k); tracer(x, poly([plafond(0.22, u), plafond(0.78, u)], false), voile(OR, 0.55), 2); }
  // Sol : damier de marbre
  const sol = (a, u) => [l * a + (fx + fl * a - l * a) * u, h + (fb - h) * u];
  for (let i = 0; i < 14; i++) {
    const u0 = 1 - 1 / (1 + i * 0.16), u1 = i === 13 ? 1 : 1 - 1 / (1 + (i + 1) * 0.16);
    for (let j = 0; j < 6; j++) remplir(x, poly([sol(j / 6, u0), sol((j + 1) / 6, u0), sol((j + 1) / 6, u1), sol(j / 6, u1)]), (i + j) % 2 ? rvb(0.09, 0.11, 0.23) : rvb(0.24, 0.27, 0.43));
  }
  remplir(x, poly([sol(0, 0), sol(1, 0), sol(1, 1), sol(0, 1)]), lineaire(x, [voile(OR_CLAIR, 0.28), voile(OR_CLAIR, 0)], [0, fb], [0, h * 0.86]));
  // Murs latéraux, tableaux et pilastres
  const toiles = [rvb(0.55, 0.30, 0.22), rvb(0.22, 0.42, 0.40), rvb(0.60, 0.48, 0.24)];
  for (const c of [-1, 1]) {
    const pan = (u0, u1, v0, v1) => poly([mur(c, u0, v0), mur(c, u1, v0), mur(c, u1, v1), mur(c, u0, v1)]);
    remplir(x, pan(0, 1, 0, 1), lineaire(x, [P.ombre, P.murClair], mur(c, 0, 0.5), mur(c, 1, 0.5)));
    for (const [v0, v1, coul] of [[0, 0.06, P.marbreSombre], [0.06, 0.068, OR], [0.80, 0.806, voile(OR, 0.7)], [0.806, 1, voile(P.ombre, 0.6)]]) remplir(x, pan(0, 1, v0, v1), coul);
    [[0.14, 0.40], [0.52, 0.68], [0.76, 0.87]].forEach(([u0, u1], i) => {
      const cadre = (m, n) => pan(u0 + m, u1 - m, 0.30 + n, 0.64 - n), e = (u1 - u0) * 0.1;
      remplir(x, cadre(-e * 0.4, -0.006), noir(0.4));
      remplir(x, cadre(0, 0), lineaire(x, [OR_CLAIR, OR_SOMBRE, OR], mur(c, u0, 0.3), mur(c, u1, 0.64)));
      remplir(x, cadre(e, 0.022), lineaire(x, [toiles[(i + (c > 0 ? 1 : 0)) % 3], P.ombre], mur(c, u0, 0.3), mur(c, u1, 0.7)));
      remplir(x, poly([mur(c, u0 + e, 0.55), mur(c, (u0 + u1) / 2, 0.43), mur(c, u1 - e, 0.53), mur(c, u1 - e, 0.618), mur(c, u0 + e, 0.618)]), voile(toiles[(i + 2) % 3], 0.8));
    });
    for (const u of [0, 0.44, 0.70, 0.885]) {
      const e = 0.055 * (1 - u) + 0.012;
      remplir(x, pan(u, u + e, 0.05, 1), lineaire(x, [P.marbreSombre, P.marbreClair, P.marbreSombre], mur(c, u, 0.5), mur(c, u + e, 0.5)));
      for (const v of [0.05, 0.955]) remplir(x, pan(u - e * 0.2, u + e * 1.2, v, v + 0.045), P.marbre);
    }
  }
  // Mur du fond
  rect(x, fx, fy, fl, fh, radial(x, [rvb(0.30, 0.36, 0.60), P.mur], [fx + fl / 2, fy + fh / 2], 10, fl * 0.75));
  rect(x, fx, fy, fl, 7, P.marbreSombre);
  rect(x, fx, fy + 7, fl, 2, OR);
  rect(x, fx, fb - 5, fl, 5, P.ombre);
  for (const s of [-1, 1]) buste(x, fx + fl / 2 + s * fl * 0.60, fb + h * 0.045, h * 0.15, s > 0);
}

// MARK: La verrière

const CIEL = [[0, [0.02, 0.03, 0.12], [0.07, 0.10, 0.28]], [0.45, [0.05, 0.08, 0.25], [0.14, 0.18, 0.42]], [0.70, [0.14, 0.20, 0.45], [0.55, 0.36, 0.52]],
  [0.85, [0.32, 0.45, 0.72], [0.98, 0.62, 0.42]], [1, [0.45, 0.70, 0.92], [1, 0.88, 0.62]]];
function dessinerVerriere(canvas, l, h, aube) {
  const x = toile(canvas, l, h), a = Math.min(1, Math.max(0, aube));
  const i = Math.max(1, CIEL.findIndex((e) => e[0] >= a)), [de, vers] = [CIEL[i - 1], CIEL[i]], f = (a - de[0]) / (vers[0] - de[0]);
  const mele = (k) => rvb(...de[k].map((v, j) => v + (vers[k][j] - v) * f));
  rect(x, 0, 0, l, h, lineaire(x, [mele(1), mele(2)], [0, 0], [0, h]));
  const hasard = new Hasard(8);
  for (let n = 0; n < 46; n++) {
    const px = hasard.reel(0, l), py = hasard.reel(0, h * 0.8), r = hasard.reel(0.5, 1.4);
    remplir(x, ovale(px + r, py + r, r), `rgba(255,255,255,${Math.max(0, 0.9 - aube * 1.3)})`);
  }
  // La lune descend, le soleil se lève.
  const [lx, ly] = [l * (0.14 + aube * 0.12), h * (0.30 + aube * 0.75)];
  x.save();
  x.globalAlpha = Math.max(0, 1 - aube * 1.2);
  remplir(x, ovale(lx, ly, 24), radial(x, [voile(OR_CLAIR, 0.35), voile(OR_CLAIR, 0)], [lx, ly], 8, 24));
  const creux = new Path2D();
  creux.rect(lx - 30, ly - 30, 60, 60);
  creux.addPath(ovale(lx + 6, ly - 3, 11));
  x.clip(creux, "evenodd");
  remplir(x, ovale(lx, ly, 11), OR_CLAIR);
  x.restore();
  if (aube > 0.6) {
    const g = (aube - 0.6) / 0.4, s = [l * 0.84, h * (1.1 - 0.68 * g)];
    remplir(x, ovale(...s, 60), radial(x, [rvb(1, 0.85, 0.5, 0.8 * g), rvb(1, 0.85, 0.5, 0)], s, 8, 60));
    remplir(x, ovale(...s, 14), rvb(1, 0.93, 0.66));
  }
  // Toits de la ville
  for (let px = 0; px < l;) {
    const w = hasard.reel(22, 44), t = h * hasard.reel(0.12, 0.30);
    remplir(x, poly([[px, h], [px, h - t], [px + w * 0.2, h - t - 7], [px + w * 0.8, h - t - 7], [px + w, h - t], [px + w, h]]), rvb(0.03 + aube * 0.2, 0.04 + aube * 0.2, 0.12 + aube * 0.24));
    if (hasard.pile()) rect(x, px + w * 0.4, h - t + 5, 4, 6, voile(OR_CLAIR, Math.max(0.15, 0.8 - aube * 0.7)));
    px += w;
  }
  for (let k = 1; k < 5; k++) rect(x, (l * k) / 5 - 1, 0, 2, h, voile(OR_SOMBRE, 0.7));
}

// MARK: Cadre ancien

const cadresFaits = new Map();
/** Le cadre de l × h et d'épaisseur e, sous forme d'image réutilisable. */
function imageCadre(l, h, e) {
  l = Math.round(l * 2) / 2; h = Math.round(h * 2) / 2;
  const cle = `${l}/${h}/${e}`;
  if (cadresFaits.has(cle)) return cadresFaits.get(cle);
  const canvas = document.createElement("canvas"), x = toile(canvas, l, h), [c, o, s] = [OR_CLAIR, OR, OR_SOMBRE];
  const anneau = (a, b, couleurs) => {
    const p = arrondi(a, a, l - 2 * a, h - 2 * a, Math.max(1, 5 - a / 3));
    p.rect(b, b, l - 2 * b, h - 2 * b);
    remplir(x, p, lineaire(x, couleurs, [0, 0], [l, h]), "evenodd");
  };
  anneau(0, e * 0.2, [c, o, s, o, s]);
  anneau(e * 0.2, e * 0.72, [s, o, c, o, s, o]);
  anneau(e * 0.72, e * 0.86, [s, s, c]);
  anneau(e * 0.86, e, [c, o, c, s]);
  // Perles le long de la moulure
  const milieu = e * 0.46, n = Math.trunc((l - 4 * e) / (e * 0.62)), m = Math.trunc((h - 4 * e) / (e * 0.62)), r = e * 0.12;
  const perle = (a, b) => { remplir(x, ovale(a, b, r), voile(s, 0.75)); remplir(x, ovale(a - r * 0.25, b - r * 0.55, r * 0.75), voile(c, 0.9)); };
  if (n > 0 && m > 0) {
    for (let i = 0; i <= n; i++) { const a = 2 * e + ((l - 4 * e) * i) / n; perle(a, milieu); perle(a, h - milieu); }
    for (let i = 0; i <= m; i++) { const b = 2 * e + ((h - 4 * e) * i) / m; perle(milieu, b); perle(l - milieu, b); }
  }
  // Rosaces aux quatre coins
  for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
    const cx = e * 0.5 + i * (l - e), cy = e * 0.5 + j * (h - e);
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4, p = [cx + Math.cos(a) * e * 0.36, cy + Math.sin(a) * e * 0.36];
      remplir(x, ovale(...p, e * 0.2), lineaire(x, [c, o, s], [p[0] - 5, p[1] - 5], [p[0] + 6, p[1] + 6]));
    }
    remplir(x, ovale(cx, cy, e * 0.2), c);
  }
  const url = `url(${canvas.toDataURL()})`;
  cadresFaits.set(cle, url);
  return url;
}

// MARK: Le faisceau de la lampe (le flou est fait en CSS)

function dessinerFaisceau(canvas, l, h, depart, cible, agite, t) {
  const x = toile(canvas, l, h, 0.5), ecart = agite ? Math.sin(t * 5) * 45 : Math.sin(t * 0.7) * 16;
  const a = depart, b = [cible[0] + ecart, cible[1]], rayon = l * 0.62, lum = (o) => rvb(1, 0.93, 0.68, o);
  remplir(x, poly([[a[0] - 7, a[1]], [b[0] - rayon, b[1]], [b[0] + rayon, b[1]], [a[0] + 7, a[1]]]), lineaire(x, [lum(0.6), lum(0.22), lum(0)], a, b));
  remplir(x, ovale(...b, rayon), radial(x, [lum(0.42), lum(0.12), lum(0)], b, 0, rayon));
}

// MARK: Joséphine

/** Position du corps à un instant donné, selon l'humeur. */
function poser(humeur, t) {
  const p = { saut: 0, glisse: 0, penche: 0, tete: 0, yeux: 1, regard: [0, 0], bouche: 0, sourire: 0.55, sourcils: 0, meches: 0, kepi: 0, brasG: 20, brasD: 120, sueur: false, rougeur: 0.35 };
  const { sin, abs, max } = Math, souffle = sin(t * 2);
  if (humeur === "calme") {
    Object.assign(p, { saut: souffle * 1.2, tete: sin(t * 0.7) * 4, regard: [sin(t * 0.9) * 3, -1.5], yeux: t % 3.7 < 0.14 ? 0.05 : 1, meches: souffle * 2, brasD: 125 + sin(t * 0.7) * 5 });
  } else if (humeur === "baille") {
    const b = max(0, sin(t * 1.4));
    Object.assign(p, { bouche: b, yeux: 0.5 - b * 0.48, tete: -b * 10, sourcils: b * 6, meches: -b * 12, brasG: 20 + b * 125, brasD: 105, saut: b * 3 });
  } else if (humeur === "sursaute") {
    Object.assign(p, { saut: abs(sin(t * 9)) * 12, yeux: 1.35, sourcils: 9, bouche: 0.45, kepi: 14 + sin(t * 18) * 4, meches: 16, brasG: 140, brasD: 150, glisse: sin(t * 40) * 1.5 });
  } else if (humeur === "danse") {
    const r = t * 7.5;
    Object.assign(p, { saut: abs(sin(r)) * 14, penche: sin(r) * 9, tete: -sin(r) * 10, glisse: sin(r / 2) * 14, yeux: 0.12, sourire: 1, bouche: 0.25, meches: sin(r * 2) * 10,
      brasG: 110 + sin(r) * 45, brasD: 110 - sin(r) * 45, rougeur: 0.7, kepi: abs(sin(r)) * 5 });
  } else if (humeur === "panique") {
    Object.assign(p, { glisse: sin(t * 11) * 5, saut: abs(sin(t * 11)) * 4, tete: sin(t * 11) * 6, yeux: 1.25, regard: [sin(t * 6) * 5, 0], sourcils: 7, bouche: 0.35 + sin(t * 13) * 0.15,
      sourire: -0.6, meches: sin(t * 22) * 7, brasG: 145 + sin(t * 13) * 22, brasD: 135 - sin(t * 13) * 12, sueur: true });
  } else {
    Object.assign(p, { saut: souffle, tete: 9 + sin(t * 1.3) * 3, yeux: 0.9, regard: [-5, 2], sourcils: 5, sourire: -0.2, bouche: 0.08, brasG: 158, brasD: 60, sueur: true, rougeur: 0.95 });
  }
  return p;
}
const J_ = {
  manteau: rvb(0.62, 0.13, 0.20), clair: rvb(0.80, 0.24, 0.28), ombre: rvb(0.38, 0.07, 0.15), collant: rvb(0.16, 0.15, 0.29), botte: rvb(0.07, 0.06, 0.13),
  peau: rvb(0.98, 0.82, 0.71), peauOmbre: rvb(0.88, 0.66, 0.56), cheveux: rvb(0.36, 0.17, 0.13), cheveuxClair: rvb(0.60, 0.31, 0.20), levres: rvb(0.80, 0.16, 0.23), encre: rvb(0.15, 0.09, 0.14),
};
/** Repère de dessin : 200 × 210, pieds en bas. */
function dessinerGardienne(canvas, l, h, humeur, t) {
  const x = toile(canvas, l, h), e = Math.min(l / 200, h / 210), p = poser(humeur, t);
  x.translate((l - 200 * e) / 2, h - 210 * e);
  x.scale(e, e);
  remplir(x, ovale(100, 206, 32 - p.saut * 0.7, 3.6), noir(0.4));
  x.translate(100 + p.glisse, 205 - Math.max(0, p.saut));
  x.rotate(rad(p.penche * 0.8));
  x.translate(-100, -205);
  for (const s of [-1, 1]) {
    remplir(x, poly([[100 + s * 3, 158], [100 + s * 15, 158], [100 + s * 11, 184], [100 + s * 5, 184]]), J_.collant);
    remplir(x, chemin(["M", 100 + s * 3.5, 180], ["L", 100 + s * 12.5, 180], ["L", 100 + s * 12, 194], ["Q", 100 + s * 23, 205, 100 + s * 21, 198], ["L", 100 + s * 10, 205],
      ["L", 100 + s * 7, 201], ["L", 100 + s * 6.5, 205], ["L", 100 + s * 3.5, 205], ["Z"]), J_.botte);
  }
  const avecTete = (dessin) => { x.save(); x.translate(100, 68); x.rotate(rad(p.tete)); x.translate(-100, -68); dessin(); x.restore(); };
  avecTete(() => {
    const b = p.meches * 0.18;
    remplir(x, chemin(["M", 100, 14], ["C", 76, 44, 82, 13, 76, 28], ["C", 72 + b, 68, 76, 54, 69 + b, 58], ["Q", 90 + b, 72, 79 + b, 79], ["L", 110 + b, 72], ["Q", 128 + b, 68, 121 + b, 79],
      ["C", 124, 44, 131 + b, 58, 124, 54], ["C", 100, 14, 124, 28, 118, 13]), lineaire(x, [J_.cheveux, J_.cheveux, J_.cheveuxClair], [72, 0], [130, 0]));
  });
  bras(x, -1, p.brasG);
  corps(x);
  avecTete(() => tete(x, p));
  bras(x, 1, p.brasD);
}
function corps(x) {
  rect(x, 95.5, 56, 9, 16, J_.peauOmbre);
  const forme = chemin(["M", 94, 69], ["Q", 79, 79, 82, 70], ["C", 87, 114, 80, 94, 87, 102], ["C", 68, 164, 80, 128, 73, 146], ["Q", 132, 164, 100, 174],
    ["C", 113, 114, 127, 146, 120, 128], ["C", 121, 79, 113, 102, 120, 94], ["Q", 106, 69, 118, 70], ["Z"]);
  remplir(x, forme, lineaire(x, [J_.ombre, J_.manteau, J_.clair], [68, 0], [132, 0]));
  x.save();
  x.clip(forme);
  for (const [a, b] of [[92, 82], [100, 100], [108, 119]]) tracer(x, poly([[a, 122], [b, 170]], false), voile(J_.ombre, 0.65), 1.6);
  tracer(x, chemin(["M", 66, 162], ["Q", 134, 162, 100, 172]), OR, 2.6);
  rect(x, 80, 112, 40, 6.5, J_.encre);
  remplir(x, arrondi(95.5, 111, 9, 8.5, 1.5), OR);
  x.restore();
  for (const y of [87, 95, 103]) for (const a of [94.5, 105.5]) remplir(x, ovale(a, y, 1.8), OR_CLAIR);
  // Foulard doré, col et badge
  for (const s of [-1, 1]) {
    remplir(x, poly([[100, 80], [100 + s * 13, 72], [100 + s * 6, 66], [100, 72]]), J_.ombre);
    remplir(x, ovale(100 + s * 17.5, 75.5, 5.5, 2.4), OR);
  }
  remplir(x, poly([[94, 67], [106, 67], [103, 74], [107, 82], [100, 77], [94, 83], [97, 74]]), OR_CLAIR);
  remplir(x, arrondi(109, 89, 7, 4, 1), OR_CLAIR);
  // Trousseau
  tracer(x, ovale(87, 122, 3.4), OR, 1.4);
  tracer(x, chemin(["M", 86, 125], ["L", 84, 134], ["M", 88, 125], ["L", 89, 132]), OR_CLAIR, 1.8, true);
}
function bras(x, cote, angle) {
  const a = rad(angle), ep = [100 + cote * 18, 80], co = [ep[0] + cote * (6 + 16 * Math.sin(a)), ep[1] + 25 * Math.max(0.35, Math.cos(a) * 0.6 + 0.4)];
  const m = [co[0] + cote * Math.sin(a) * 27, co[1] + Math.cos(a) * 27];
  tracer(x, poly([ep, co, m], false), lineaire(x, cote < 0 ? [J_.ombre, J_.manteau] : [J_.manteau, J_.clair], ep, m), 8.6, true);
  tracer(x, poly([[co[0] + (m[0] - co[0]) * 0.82, co[1] + (m[1] - co[1]) * 0.82], m], false), OR, 8.8);
  if (cote > 0) {
    x.save();
    x.translate(...m);
    x.rotate(rad(-6 + (angle - 120) * 0.25));
    remplir(x, ovale(0, -26, 24), radial(x, [voile(OR_CLAIR, 0.95), voile(OR_CLAIR, 0)], [0, -26], 0, 24));
    remplir(x, arrondi(-3.2, -15, 6.4, 23, 2), rvb(0.62, 0.62, 0.62));
    remplir(x, poly([[-3.2, -14], [-7.5, -23], [7.5, -23], [3.2, -14]]), OR);
    remplir(x, ovale(0, -23, 7.5, 2.3), BLANC);
    x.restore();
  }
  remplir(x, ovale(...m, 4.8), CREME);
}
function tete(x, p) {
  const { encre, cheveux, cheveuxClair, levres, peau, peauOmbre } = J_;
  remplir(x, chemin(["M", 83.5, 36], ["C", 100, 64, 83, 51, 91, 64], ["C", 116.5, 36, 109, 64, 117, 51], ["C", 83.5, 36, 116, 14, 84, 14]), lineaire(x, [peauOmbre, peau, peau], [81, 0], [100, 0]));
  for (const s of [-1, 1]) remplir(x, ovale(100 + s * 10.5, 49, 4, 2.4), rvb(0.95, 0.42, 0.42, p.rougeur * 0.6));
  for (const s of [-1, 1]) {
    const a = 100 + s * 7.4;
    if (p.yeux < 0.3) {
      const joyeux = p.sourire > 0.6;
      tracer(x, chemin(["M", a - 4, 42], ["Q", a + 4, 42, a, joyeux ? 37 : 45.5]), encre, 1.7, true);
      if (!joyeux) tracer(x, poly([[a + s * 3.8, 42.4], [a + s * 6.2, 43.6]], false), encre, 1.2, true);
    } else {
      const grand = Math.max(0, p.yeux - 1), ry = 3.9 + grand * 3.5, oeil = ovale(a, 41.5, 4.3 + grand * 1.5, ry), c = [a + p.regard[0] * 0.35, 41.8 + p.regard[1] * 0.3];
      remplir(x, oeil, BLANC);
      x.save();
      x.clip(oeil);
      remplir(x, ovale(...c, 3, 3.3), rvb(0.24, 0.42, 0.36));
      remplir(x, ovale(...c, 1.7, 1.9), encre);
      remplir(x, ovale(c[0] + 1.1, c[1] - 1.3, 0.9), BLANC);
      x.restore();
      tracer(x, chemin(["M", a - s * 4.4, 41], ["Q", a + s * 4.8, 40, a, 41.5 - ry * 2], ["L", a + s * 6.8, 38]), encre, 1.6, true);
    }
    const y = 33.5 - p.sourcils * 0.4;
    tracer(x, chemin(["M", a - s * 4, y + 0.8], ["Q", a + s * 5.6, y + 0.8, a + s * 1.5, y - 2.4]), cheveux, 1.7, true);
  }
  tracer(x, chemin(["M", 98.6, 49], ["Q", 101.6, 48.8, 100.2, 50.6]), peauOmbre, 1.4, true);
  // Bouche
  if (p.bouche > 0.05) {
    const l = 3.4 + p.bouche * 1.4, h = 1 + p.bouche * 4.6;
    if (p.sourire > 0.6) {
      remplir(x, chemin(["M", 94.5, 53.5], ["L", 105.5, 53.5], ["Q", 94.5, 53.5, 100, 65], ["Z"]), levres);
      rect(x, 96, 53.7, 8, 1.7, BLANC);
    } else {
      remplir(x, ovale(100, 56, l, h), levres);
      remplir(x, ovale(100, 56, l - 1.3, Math.max(0.3, h - 1.3)), rvb(0.36, 0.06, 0.12));
    }
  } else {
    remplir(x, chemin(["M", 94.8, 54.6], ["Q", 98.8, 54.2, 97, 53.6], ["L", 100, 54.7], ["L", 101.2, 54.2], ["Q", 105.2, 54.6, 103, 53.6], ["Q", 94.8, 54.6, 100, 57.6 + p.sourire * 5], ["Z"]), levres);
  }
  // Mèches et boucles d'oreilles
  remplir(x, chemin(["M", 108, 17], ["C", 82, 47, 103, 31, 86, 31], ["C", 84, 21, 76, 38, 78, 27], ["Z"]), cheveux);
  remplir(x, chemin(["M", 106, 17], ["C", 118, 47, 110, 28, 117, 34], ["C", 115, 20, 124, 38, 122, 26], ["Z"]), cheveuxClair);
  for (const s of [-1, 1]) remplir(x, ovale(100 + s * 18, 53, 1.7), OR_CLAIR);
  // Casquette, coquettement de travers
  x.save();
  x.translate(102, 21 - p.kepi * 0.7);
  x.rotate(rad(9));
  remplir(x, chemin(["M", -15, 0], ["C", -3, -14, -21, -9, -14, -14], ["C", 16, 0, 12, -15, 21, -9], ["Z"]), lineaire(x, [J_.ombre, J_.manteau, J_.clair], [-18, 0], [18, 0]));
  rect(x, -15.4, -4, 31.4, 4, OR);
  remplir(x, chemin(["M", -15, 0], ["L", 16, 0], ["Q", -15, 0, 2, 7]), encre);
  remplir(x, ovale(0, -8.6, 2.6), OR_CLAIR);
  x.restore();
  if (p.sueur) for (const [a, y] of [[75, 32], [127, 34]]) remplir(x, chemin(["M", a, y - 6], ["Q", a, y + 3, a + 6, y + 3], ["Q", a, y - 6, a - 6, y + 3]), rvb(0.65, 0.88, 1));
}
