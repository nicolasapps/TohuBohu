// Tous les sons sont fabriqués par le code, comme dans l'appli : aucun fichier audio.
"use strict";

const Synthese = {
  F: 22050,
  silence(duree) { return new Float32Array(Math.trunc(duree * this.F)); },
  hertz: (midi) => 440 * 2 ** ((midi - 69) / 12),
  /** Ajoute une note dont les harmoniques s'éteignent. */
  note(onde, debut, f, duree, force, harmoniques = [[1, 1], [2, 0.4], [3, 0.18]], enBoucle = false) {
    const i0 = Math.trunc(debut * this.F), n = Math.trunc(duree * this.F), total = onde.length;
    for (let i = 0; i < n; i++) {
      let j = i0 + i;
      if (j >= total) { if (!enBoucle) return; j %= total; }
      const t = i / this.F;
      let s = 0;
      for (const [rang, poids] of harmoniques) s += poids * Math.sin(2 * Math.PI * f * rang * t) * Math.exp((-t * (3 + rang * 1.5)) / duree);
      onde[j] += s * force * Math.min(1, t / 0.004) * Math.min(1, (n - i) / (0.01 * this.F));
    }
  },
  effets: {
    glisse(S) {
      const o = S.silence(0.11);
      let filtre = 0;
      for (let i = 0; i < o.length; i++) { filtre += 0.22 * (Math.random() * 2 - 1 - filtre); o[i] = filtre * 0.5 * Math.sin(Math.PI * Math.min(1, i / S.F / 0.07)); }
      S.note(o, 0.05, 210, 0.055, 0.4, [[1, 1], [2.7, 0.4]]);
      return o;
    },
    refus(S) { const o = S.silence(0.14); S.note(o, 0, 120, 0.13, 0.4, [[1, 1], [1.5, 0.5]]); return o; },
    tremble(S) { const o = S.silence(1.2); for (let k = 0; k < 16; k++) S.note(o, k * 0.07, 330 + (k % 2) * 40, 0.06, 0.14); return o; },
    fantome(S) {
      const o = S.silence(0.8);
      let angle = 0;
      for (let i = 0; i < o.length; i++) {
        const t = i / S.F;
        angle += (2 * Math.PI * (520 + 260 * Math.sin((Math.PI * t) / 0.8) + 14 * Math.sin(2 * Math.PI * 7 * t))) / S.F;
        o[i] = Math.sin(angle) * 0.18 * Math.sin((Math.PI * t) / 0.8);
      }
      return o;
    },
    victoire(S) { const o = S.silence(1.5); [67, 71, 74, 79, 83, 86].forEach((m, k) => S.note(o, k * 0.085, S.hertz(m), 0.9, 0.22, [[1, 1], [2, 0.3], [4, 0.2]])); return o; },
    tic(S) { const o = S.silence(0.06); S.note(o, 0, 1500, 0.05, 0.3, [[1, 1], [1.7, 0.5]]); return o; },
    cloche(S) { const o = S.silence(4.4); for (let k = 0; k < 3; k++) S.note(o, k * 0.95, 196, 2.4, 0.3, [[1, 0.7], [2, 1], [2.4, 0.5], [3, 0.35], [4.2, 0.25]]); return o; },
    bouton(S) { const o = S.silence(0.12); S.note(o, 0, 660, 0.11, 0.2); return o; },
  },
  /** Huit mesures à pas de loup, en la mineur. `vite` accélère, `ton` monte de quelques demi-tons. */
  musique(vite = 1, ton = 0) {
    const croche = 60 / 104 / 2 / vite, o = this.silence(croche * 64), d = (x) => x / vite, f = (m) => this.hertz(m + ton);
    [45, 52, 45, 51, 45, 52, 47, 44].forEach((base, mesure) => {
      for (const [temps, ecart] of [[0, 0], [2, 7], [4, 0], [6, 7]]) this.note(o, (mesure * 8 + temps) * croche, f(base + ecart), d(0.45), 0.34, undefined, true);
      for (let c = 1; c < 8; c += 2) this.note(o, (mesure * 8 + c) * croche, 2400, d(0.03), 0.04, undefined, true);
    });
    for (const [c, m] of [[0, 69], [1, 72], [2, 76], [4, 75], [6, 76], [9, 71], [10, 74], [11, 76], [13, 68], [16, 69], [17, 72], [18, 76], [20, 81], [22, 79], [23, 78],
      [24, 77], [26, 75], [28, 74], [30, 71], [32, 69], [33, 72], [34, 76], [36, 75], [38, 76], [39, 77], [41, 76], [42, 74], [43, 72], [45, 71],
      [48, 74], [49, 71], [50, 68], [52, 74], [54, 71], [56, 68], [58, 71], [60, 69], [62, 64]]) {
      this.note(o, c * croche, f(m), d(0.38), 0.2, [[1, 1], [3, 0.3], [5, 0.1]], true);
    }
    return o;
  },
};

const Sons = {
  musiqueActive: true, sonsActifs: true, vibrationsActives: true,
  contexte: null, tampons: {}, volumeMusique: null, source: null, voulue: false, rapide: false,

  /** Un navigateur n'autorise le son qu'après un premier geste. */
  reveiller() {
    if (!this.contexte) {
      const Contexte = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      if (!Contexte) return;
      try { this.contexte = new Contexte(); } catch { return; }
      this.volumeMusique = this.contexte.createGain();
      this.volumeMusique.gain.value = 0.32;
      this.volumeMusique.connect(this.contexte.destination);
      for (const nom in Synthese.effets) this.tampons[nom] = this.tampon(Synthese.effets[nom](Synthese));
      setTimeout(() => { this.tampons.lente = this.tampon(Synthese.musique()); this.majMusique(); }, 60);
      setTimeout(() => { this.tampons.vive = this.tampon(Synthese.musique(1.45, 2)); this.majMusique(); }, 900);
    }
    if (this.contexte.state !== "running" && !document.hidden) this.contexte.resume().catch(() => {});
  },
  tampon(onde) {
    const t = this.contexte.createBuffer(1, onde.length, Synthese.F);
    t.getChannelData(0).set(onde);
    return t;
  },
  jouer(nom, volume = 1) {
    if (!this.sonsActifs || !this.tampons[nom] || document.hidden) return;
    const s = this.contexte.createBufferSource(), g = this.contexte.createGain();
    s.buffer = this.tampons[nom];
    g.gain.value = volume;
    s.connect(g).connect(this.contexte.destination);
    s.start();
  },
  musique(joue) { this.voulue = joue; this.majMusique(); },
  allure(rapide) { this.rapide = rapide; this.majMusique(); },
  /** Où en est la boucle, de 0 à 1 : on la reprend au même endroit après une pause ou un changement d'allure. */
  avancement: 0,
  majMusique() {
    const nom = this.voulue && this.musiqueActive && !document.hidden ? (this.rapide && this.tampons.vive ? "vive" : "lente") : null;
    if (this.source?.nom === nom) return;
    if (this.source) {
      this.avancement = (this.source.debut + (this.contexte.currentTime - this.source.depuis) / this.source.duree) % 1;
      this.source.noeud.stop();
      this.source = null;
    }
    if (!nom || !this.tampons[nom]) return;
    const noeud = this.contexte.createBufferSource(), duree = this.tampons[nom].duration;
    noeud.buffer = this.tampons[nom];
    noeud.loop = true;
    noeud.connect(this.volumeMusique);
    noeud.start(0, this.avancement * duree);
    this.source = { nom, noeud, duree, debut: this.avancement, depuis: this.contexte.currentTime };
  },
  /** Vibrations : seulement là où le navigateur le permet (Android surtout). */
  vibrer(motif) { if (this.vibrationsActives) try { navigator.vibrate?.(motif); } catch { /* refusé */ } },
};
addEventListener("pointerdown", () => Sons.reveiller(), true);
addEventListener("pointerup", () => Sons.reveiller(), true);
addEventListener("keydown", () => Sons.reveiller(), true);
document.addEventListener("visibilitychange", () => { if (!document.hidden && Sons.contexte) Sons.reveiller(); Sons.majMusique(); });
