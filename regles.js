// Les règles du jeu, sans aucun affichage. Portage fidèle de TohuBohu/Jeu (Swift).
"use strict";
if (typeof module !== "undefined") Object.assign(globalThis, require("./donnees.js"));
const R = REGLAGES;

// MARK: Hasard

const M64 = (1n << 64n) - 1n;
/** Générateur reproductible, identique à celui de l'appli : même graine, mêmes mélanges. */
class Hasard {
  constructor(graine) { this.etat = BigInt(graine) & M64; }
  next() {
    this.etat = (this.etat + 0x9E3779B97F4A7C15n) & M64;
    let z = this.etat;
    z = ((z ^ (z >> 30n)) * 0xBF58476D1CE4E5B9n) & M64;
    z = ((z ^ (z >> 27n)) * 0x94D049BB133111EBn) & M64;
    return z ^ (z >> 31n);
  }
  /** Entier de 0 à borne - 1. */
  entier(borne) {
    const b = BigInt(borne);
    let m = this.next() * b;
    if ((m & M64) < b) {
      const t = ((1n << 64n) - b) % b;
      while ((m & M64) < t) m = this.next() * b;
    }
    return Number(m >> 64n);
  }
  reel(min, max) { return min + (max - min) * (this.entier(2 ** 53 + 1) / 2 ** 53); }
  pile() { return ((this.next() >> 17n) & 1n) === 0n; }
  choisir(liste) { return liste[this.entier(liste.length)]; }
  melanger(liste) {
    const l = [...liste];
    for (let i = 0, reste = l.length; reste > 1; i++, reste--) {
      const j = i + this.entier(reste);
      [l[i], l[j]] = [l[j], l[i]];
    }
    return l;
  }
}
function graineAuHasard() {
  const [a, b] = globalThis.crypto.getRandomValues(new Uint32Array(2));
  return (BigInt(a) << 32n) | BigInt(b);
}
const auHasard = (n) => Math.floor(Math.random() * n);

// MARK: Taquin

/** `cases[position]` donne le numéro de la pièce ; la dernière pièce est le trou. */
class Taquin {
  constructor(taille, scellee = null, cases = null) {
    this.taille = taille;
    this.scellee = scellee;
    this.cases = cases ?? Array.from({ length: taille * taille }, (_, i) => i);
  }
  copie() { return new Taquin(this.taille, this.scellee, [...this.cases]); }
  egal(autre) { return !!autre && autre.taille === this.taille && autre.cases.every((c, i) => c === this.cases[i]); }
  get pieceTrou() { return this.taille * this.taille - 1; }
  get trou() { return this.cases.indexOf(this.pieceTrou); }
  get estResolu() { return this.cases.every((c, i) => c === i); }

  /** Écart entre deux positions voisines, de `position` vers le trou, ou null. */
  pas(position) {
    const { taille: n, trou } = this;
    if (!(position >= 0 && position < n * n) || position === trou) return null;
    let pas;
    if (Math.floor(position / n) === Math.floor(trou / n)) pas = position < trou ? 1 : -1;
    else if (position % n === trou % n) pas = position < trou ? n : -n;
    else return null;
    if (this.scellee !== null) for (let p = position; p !== trou; p += pas) if (p === this.scellee) return null;
    return pas;
  }
  groupe(position) {
    const pas = this.pas(position), g = [];
    if (pas !== null) for (let p = position; p !== this.trou; p += pas) g.push(p);
    return g;
  }
  jouer(position) {
    const pas = this.pas(position);
    if (pas === null) return false;
    const trou = this.trou;
    for (let p = trou; p !== position; p -= pas) this.cases[p] = this.cases[p - pas];
    this.cases[position] = this.pieceTrou;
    return true;
  }
  get voisines() {
    const { taille: n, trou: t } = this, v = [];
    if (t % n > 0) v.push(t - 1);
    if (t % n < n - 1) v.push(t + 1);
    if (t >= n) v.push(t - n);
    if (t < n * (n - 1)) v.push(t + n);
    return v.filter((p) => p !== this.scellee);
  }
  get desordre() {
    const n = this.taille;
    return this.cases.reduce((s, piece, i) => piece === this.pieceTrou ? s
      : s + Math.abs(Math.floor(i / n) - Math.floor(piece / n)) + Math.abs((i % n) - (piece % n)), 0);
  }
  /** Des coups valides au hasard, sans revenir sur ses pas : toujours résoluble. */
  melanger(coups, hasard) {
    let interdit = -1, joues = 0;
    while (joues < coups || this.estResolu) {
      const t = this.trou;
      this.jouer(hasard.choisir(this.voisines.filter((p) => p !== interdit)));
      interdit = t;
      joues++;
    }
  }
  /** Coup de la case fantôme : le plus utile, sans défaire le précédent. */
  coupFantome(interdit) {
    let meilleur = null, note = Infinity;
    for (const p of new Hasard(graineAuHasard()).melanger(this.voisines.filter((v) => v !== interdit))) {
      const essai = this.copie();
      essai.jouer(p);
      if (essai.desordre < note) { note = essai.desordre; meilleur = p; }
    }
    return meilleur;
  }
}

// MARK: Catalogue, mondes, programme

const oeuvresDu = (monde) => OEUVRES.filter((o) => o.monde === monde).slice(0, R.niveauxParMonde);
const palier = (i) => R.paliers[Math.min(i, R.paliers.length - 1)];
const regleAu = (monde, niveau) => (niveau >= R.premierNiveauAvecRegle ? monde.regle : null);

function pieceMarbre(niveau) {
  return R.niveaux[niveau].taille === 3 ? [0, 2, 6][niveau % 3] : [0, 5, 3, 6, 12][niveau % 5];
}
function taquinDuNiveau(monde, niveau, graine) {
  const r = R.niveaux[niveau], hasard = new Hasard(graine);
  const scellee = regleAu(monde, niveau) === "marbre" ? pieceMarbre(niveau) : null;
  let t;
  do {
    t = new Taquin(r.taille, scellee);
    t.melanger(r.melange, hasard);
  } while (t.desordre < r.desordreMin);
  return t;
}

class ProgrammeNuit {
  constructor(graine, oeuvres) { this.graine = BigInt(graine); this.oeuvres = oeuvres; }
  static tirer(catalogue, vues, graine) {
    const jamais = new Hasard(graine).melanger(catalogue.filter((o) => vues[o.id] === undefined));
    const deja = catalogue.filter((o) => vues[o.id] !== undefined).sort((a, b) => vues[a.id] - vues[b.id]);
    return new ProgrammeNuit(graine, [...jamais, ...deja]);
  }
  taquin(index) {
    const p = palier(index), t = new Taquin(p.taille);
    t.melanger(p.melange, new Hasard(this.graine + ((BigInt(index + 1) * 0xA24BAED4963EE407n) & M64)));
    return t;
  }
}

function piocher(moment, sauf) {
  const choix = PHRASES[moment], autres = choix.filter((p) => p !== sauf);
  return autres.length ? autres[auHasard(autres.length)] : choix[0];
}
/** L'avis de Joséphine sur la Collection. */
function motCollection(sauvees, total) {
  if (sauvees === 0) return "Les murs sont un peu… nus. Sauvez une œuvre, je sors le marteau.";
  if (sauvees >= total) return "Tout y est ! Je vais encadrer ma casquette pour fêter ça.";
  if (sauvees >= Math.floor(total / 2)) return "Quelle collection ! Il va me falloir d'autres clous.";
  if (sauvees >= 10) return "Ça prend forme. J'ai dit que c'était mon idée.";
  return "Un bon début ! Je les ai accrochées moi-même, à l'œil.";
}

// MARK: Sauvegarde

/** Tout ce que le jeu retient. Chaque changement est écrit aussitôt. */
class Sauvegarde {
  constructor(stockage) {
    this.stockage = stockage;
    this.c = { recordScore: 0, recordOeuvres: 0, nuits: 0, compteurVues: 0, vues: {}, sauvees: [],
      musique: true, sons: true, vibrations: true, etoiles: {}, temps: {}, reglesVues: [], numeros: false, tailleLibre: 3 };
    try { Object.assign(this.c, JSON.parse(stockage.getItem("sauvegarde.v1") ?? "{}")); } catch { /* illisible : on repart de zéro */ }
  }
  ecrire() { try { this.stockage.setItem("sauvegarde.v1", JSON.stringify(this.c)); } catch { /* navigation privée */ } }
  regler(cle, valeur) { this.c[cle] = valeur; this.ecrire(); }
  get recordScore() { return this.c.recordScore; }
  estSauvee(id) { return this.c.sauvees.includes(id); }

  etoiles(monde, niveau) { return this.c.etoiles[`${monde}-${niveau}`] ?? 0; }
  meilleurTemps(monde, niveau) { return this.c.temps[`${monde}-${niveau}`] ?? null; }
  etoilesDu(monde) { let s = 0; for (let n = 0; n < R.niveauxParMonde; n++) s += this.etoiles(monde, n); return s; }
  get totalEtoiles() { return Object.values(this.c.etoiles).reduce((a, b) => a + b, 0); }
  mondeOuvert(monde) { return this.totalEtoiles >= R.etoilesPourOuvrir[monde - 1]; }
  niveauOuvert(monde, niveau) { return this.mondeOuvert(monde) && (niveau === 0 || this.etoiles(monde, niveau - 1) > 0); }

  /** Garde le meilleur résultat. Renvoie vrai si le temps est un record. */
  terminerNiveau(monde, niveau, etoiles, temps, oeuvre) {
    const cle = `${monde}-${niveau}`, record = temps < (this.c.temps[cle] ?? Infinity);
    this.c.etoiles[cle] = Math.max(etoiles, this.c.etoiles[cle] ?? 0);
    this.c.temps[cle] = Math.min(temps, this.c.temps[cle] ?? Infinity);
    this.ajouterALaCollection(oeuvre);
    this.ecrire();
    return record;
  }
  regleVue(monde) { return this.c.reglesVues.includes(monde); }
  marquerRegleVue(monde) { if (!this.regleVue(monde)) { this.c.reglesVues.push(monde); this.ecrire(); } }
  /** Renvoie vrai si l'œuvre n'y était pas encore. */
  ajouterALaCollection(id) {
    if (this.estSauvee(id)) return false;
    this.c.sauvees.push(id);
    this.ecrire();
    return true;
  }
  commencerNuit() { this.c.nuits++; this.ecrire(); }
  marquerVue(id) { this.c.vues[id] = ++this.c.compteurVues; this.ecrire(); }
  marquerSauvee(id, score, total) {
    this.ajouterALaCollection(id);
    this.c.recordScore = Math.max(this.c.recordScore, score);
    this.c.recordOeuvres = Math.max(this.c.recordOeuvres, total);
    this.ecrire();
  }
}

// MARK: Parties

/** Ce que toutes les parties ont en commun : Joséphine, ses humeurs et ses répliques. */
class Partie {
  constructor() {
    this.surEvenement = () => {};
    this.humeur = "calme";
    this.phrase = null;
    this.enPause = false;
    this.resteHumeur = 0;
    this.restePhrase = 0;
    this.silence = 0;
    this.precedente = null;
  }
  get humeurDeFond() { return "calme"; }
  reagir(humeur, duree) { this.humeur = humeur; this.resteHumeur = duree; }
  dire(moment, duree = R.dureePhrase) {
    this.phrase = this.precedente = piocher(moment, this.precedente);
    this.restePhrase = duree;
    this.silence = 0;
  }
  passerHumeur(dt) {
    if (this.resteHumeur > 0 && (this.resteHumeur -= dt) <= 0) this.humeur = this.humeurDeFond;
    if (this.restePhrase > 0 && (this.restePhrase -= dt) <= 0) this.phrase = null;
  }
}

/** Une nuit : le temps, le score, l'œuvre du moment. */
class PartieNuit extends Partie {
  constructor(programme, sauvegarde, restant = R.dureeBase) {
    super();
    Object.assign(this, { programme, sauvegarde, restant, phase: "intro", index: 0, score: 0, serie: 0, sauvees: [], dernierGain: null,
      minutes: 0, finale: false, caseTremblante: null, inacheve: false, recordBattu: false, bonusDonne: 0,
      recordAvant: sauvegarde.recordScore, chronoPhase: R.dureeIntro, tempsOeuvre: 0, inactif: 0, dernierTrouFantome: null, derniereSeconde: -1 });
    this.taquin = programme.taquin(0);
    sauvegarde.commencerNuit();
    this.dire("debut");
    this.majHorloge();
  }
  get oeuvre() { return this.programme.oeuvres[this.index]; }
  get aube() { return this.minutes / 480; }
  get heure() { return `${Math.floor(this.minutes / 60)} h ${String(this.minutes % 60).padStart(2, "0")}`; }
  get humeurDeFond() { return this.finale ? "panique" : "calme"; }

  tic(dt) {
    if (this.enPause || this.phase === "fin") return;
    this.passerHumeur(dt);
    if (this.phase === "intro") {
      if ((this.chronoPhase -= dt) <= 0) this.montrerOeuvre();
    } else if (this.phase === "jeu" || this.phase === "fete") {
      this.restant = Math.max(0, this.restant - dt);
      this.majHorloge();
      if (this.restant === 0) return this.ouvrir();
      if (this.phase === "fete") {
        if ((this.chronoPhase -= dt) <= 0) this.suivante();
      } else {
        this.tempsOeuvre += dt;
        this.passerInactivite(dt);
        this.bavarder(dt);
      }
    } else if ((this.chronoPhase -= dt) <= 0) this.phase = "fin";
  }
  majHorloge() {
    this.minutes = Math.max(0, Math.min(480, Math.trunc(480 * (1 - this.restant / R.dureeBase))));
    const finale = this.restant <= R.dureeFinale;
    if (finale !== this.finale) {
      this.finale = finale;
      this.surEvenement("dernieresSecondes", finale);
      if (this.phase === "jeu") {
        if (finale) this.dire("final");
        if (this.resteHumeur <= 0) this.humeur = this.humeurDeFond;
      }
    }
    const s = Math.ceil(this.restant);
    if (s <= 10 && s > 0 && s !== this.derniereSeconde) {
      this.derniereSeconde = s;
      this.surEvenement("tic");
    }
  }
  /** Toute activité du joueur calme la case fantôme. */
  signalerActivite() { this.inactif = 0; this.caseTremblante = null; }
  jouer(position) {
    if (this.phase !== "jeu" || this.enPause) return;
    this.signalerActivite();
    this.dernierTrouFantome = null;
    const nombre = this.taquin.groupe(position).length;
    if (!this.taquin.jouer(position)) {
      this.surEvenement("refus");
      if (position !== this.taquin.trou && auHasard(4) === 0) this.dire("bloque");
      return;
    }
    this.surEvenement("glisse", nombre);
    this.verifier();
  }
  passerInactivite(dt) {
    this.inactif += dt;
    if (this.caseTremblante !== null) {
      if (this.inactif < R.delaiInactivite + R.dureeTremblement) return;
      const position = this.caseTremblante;
      this.caseTremblante = null;
      this.inactif = 0;
      this.dernierTrouFantome = this.taquin.trou;
      this.taquin.jouer(position);
      this.surEvenement("fantome");
      this.reagir("sursaute", 1.8);
      this.dire("fantome");
      this.verifier();
    } else if (this.inactif >= R.delaiInactivite) {
      this.caseTremblante = this.taquin.coupFantome(this.dernierTrouFantome);
      this.surEvenement("tremble");
    }
  }
  verifier() {
    if (!this.taquin.estResolu) return;
    const p = palier(this.index);
    this.serie = this.tempsOeuvre <= p.tempsRapide ? this.serie + 1 : 0;
    const crans = Math.max(0, this.serie - 1);
    const points = p.points * (1 + R.pointsParSerie * crans) + Math.max(0, p.tempsRapide - this.tempsOeuvre) * R.pointsParSeconde;
    let total = Math.round(points / 10) * 10;
    if (this.finale) total *= R.multiplicateurFinal;
    // Le bonus fait reculer l'horloge, sans repasser avant minuit ni dépasser la durée maximale.
    const voulu = Math.min(R.bonusOeuvre + R.bonusParSerie * crans, R.bonusOeuvreMax);
    const plafond = Math.min(R.dureeMax - R.dureeBase - this.bonusDonne, R.dureeBase - this.restant);
    const bonus = Math.max(0, Math.min(voulu, plafond));
    this.dernierGain = { points: total, secondes: Math.floor(bonus), double: this.finale };
    this.score += total;
    this.restant += bonus;
    this.bonusDonne += bonus;
    this.sauvees.push(this.oeuvre);
    this.sauvegarde.marquerSauvee(this.oeuvre.id, this.score, this.sauvees.length);
    this.recordBattu = this.score > this.recordAvant;
    this.phase = "fete";
    this.chronoPhase = R.dureeFete;
    this.reagir("danse", R.dureeFete);
    this.dire(this.serie >= 3 ? "serie" : "reussite");
    this.surEvenement("oeuvreFinie");
    this.majHorloge();
  }
  suivante() {
    if (this.index + 1 >= this.programme.oeuvres.length) return this.ouvrir();
    this.index++;
    this.taquin = this.programme.taquin(this.index);
    this.montrerOeuvre();
    this.dire(this.finale ? "final" : "nouvelle");
    this.surEvenement("nouvelleOeuvre");
  }
  montrerOeuvre() {
    this.phase = "jeu";
    this.tempsOeuvre = this.inactif = 0;
    this.dernierTrouFantome = null;
    this.humeur = this.humeurDeFond;
    this.sauvegarde.marquerVue(this.oeuvre.id);
  }
  ouvrir() {
    this.inacheve = this.phase === "jeu";
    this.caseTremblante = null;
    this.phase = "visiteurs";
    this.chronoPhase = R.dureeVisiteurs;
    this.reagir(this.inacheve ? "embarrasse" : "danse", R.dureeVisiteurs + 1);
    this.dire(this.inacheve ? "embarras" : "triomphe", R.dureeVisiteurs + 1);
    this.surEvenement("ouverture");
  }
  passerVisiteurs() { if (this.phase === "visiteurs") this.phase = "fin"; }
  bavarder(dt) {
    if ((this.silence += dt) < R.delaiBavardage) return;
    if (this.finale) this.dire("final");
    else if (auHasard(3) === 0) { this.reagir("baille", 3); this.dire("baille"); }
    else this.dire("bavardage");
  }
}

/** Un niveau des Mondes. `sauf` : le mélange précédent, pour ne pas le retrouver deux fois de suite. */
class PartieMonde extends Partie {
  constructor({ monde, niveau, oeuvre, sauvegarde, sauf = null, graine = graineAuHasard() }) {
    super();
    const hasard = new Hasard(graine);
    let depart = taquinDuNiveau(monde, niveau, hasard.next());
    while (depart.egal(sauf)) depart = taquinDuNiveau(monde, niveau, hasard.next());
    const regle = regleAu(monde, niveau);
    Object.assign(this, { monde, niveau, oeuvre, sauvegarde, regle, depart, taquin: depart.copie(), secondes: 0, temps: 0, etoiles: 0, recordBattu: false,
      alerte: [], quarts: 0, sable: depart.cases.map(() => 0), oubli: depart.cases.map(() => 0), chronoRegle: 0, chronoFete: R.dureeFete, cycle: [],
      phase: regle && !sauvegarde.regleVue(monde.id) ? "tutoriel" : "jeu" });
    this.dire("nouvelle");
  }
  get reglage() { return R.niveaux[this.niveau]; }
  get aUnSuivant() { return this.niveau + 1 < R.niveauxParMonde; }
  fermerTutoriel() {
    if (this.phase !== "tutoriel") return;
    this.sauvegarde.marquerRegleVue(this.monde.id);
    this.phase = "jeu";
  }
  revoirTutoriel() { if (this.phase === "jeu" && this.regle) this.phase = "tutoriel"; }
  static etoiles(temps, r) { return temps <= r.troisEtoiles ? 3 : temps <= r.deuxEtoiles ? 2 : 1; }

  tic(dt) {
    if (this.enPause) return;
    if (this.phase === "fete" && (this.chronoFete -= dt) <= 0) this.phase = "fin";
    this.passerHumeur(dt);
    if (this.phase !== "jeu") return;
    this.silence += dt;
    if (this.silence > R.delaiBavardage * 1.5) {
      if (auHasard(3) === 0) { this.reagir("baille", 3); this.dire("baille"); } else this.dire("bavardage");
    }
    this.temps += dt;
    this.secondes = Math.floor(this.temps);
    this.appliquerRegle(dt);
  }
  appliquerRegle(dt) {
    if (!this.regle) return;
    this.chronoRegle += dt;
    if (this.regle === "vague") {
      this.evenementPeriodique(R.delaiVague, () => this.positionsVague, () => {
        const cible = this.cibleVague;
        if (cible !== null) this.taquin.jouer(cible);
      });
    } else if (this.regle === "tourbillon") {
      this.evenementPeriodique(R.delaiTourbillon, () => {
        if (this.cycle[0] !== this.taquin.trou) this.choisirCycle();
        return this.cycle.slice(1);
      }, () => {
        if (this.cycle[0] !== this.taquin.trou) this.choisirCycle();
        // Le trou fait le tour d'un carré : quatre coups valides, trois cases permutées.
        for (const p of this.cycle.slice(1)) this.taquin.jouer(p);
        this.taquin.jouer(this.cycle[0]);
        this.cycle = [];
      });
    } else if (this.regle === "rotation") {
      if (this.chronoRegle >= R.delaiRotation) { this.chronoRegle = 0; this.quarts++; this.secouer(); }
    } else if (this.regle === "sable") {
      this.oubli = this.oubli.map((o) => o + dt);
      if (this.chronoRegle >= 0.25) { this.chronoRegle = 0; this.majSable(); }
    }
  }
  evenementPeriodique(delai, cibles, action) {
    if (this.chronoRegle >= delai) {
      this.chronoRegle = 0;
      this.alerte = [];
      action();
      this.secouer();
      this.verifier();
    } else if (this.chronoRegle >= delai - R.preavis) {
      const nouvelles = cibles();
      if (!this.alerte.length) this.surEvenement("preavis");
      this.alerte = nouvelles;
    }
  }
  secouer() {
    this.surEvenement("regle");
    this.reagir("sursaute", 1.8);
    if (this.silence > 6) this.dire("fantome");
  }
  /** La vague pousse toute la rangée du trou vers le bord le plus éloigné. */
  get cibleVague() {
    const { taille: n, trou } = this.taquin, debut = Math.floor(trou / n) * n;
    return trou % n >= n - (trou % n) - 1 ? debut : debut + n - 1;
  }
  get positionsVague() { return this.taquin.groupe(this.cibleVague); }
  choisirCycle() {
    const { taille: n, trou } = this.taquin, signe = () => (auHasard(2) ? 1 : -1), l = Math.floor(trou / n);
    const dc = trou % n === 0 ? 1 : trou % n === n - 1 ? -1 : signe();
    const dl = l === 0 ? n : l === n - 1 ? -n : n * signe();
    this.cycle = [trou, trou + dc, trou + dc + dl, trou + dl];
  }
  majSable() {
    this.sable = this.oubli.map((o) => Math.round(Math.min(1, Math.max(0, (o - R.debutSable) / R.dureeSable)) * 20) / 20);
  }
  /** Un doigt se pose sur une case : elle est époussetée. */
  toucher(position) {
    if (this.phase !== "jeu" || this.regle !== "sable") return;
    const piece = this.taquin.cases[position];
    if (this.sable[piece] > 0.1) this.surEvenement("epoussete");
    this.oubli[piece] = 0;
    this.majSable();
  }
  jouer(position) {
    if (this.phase !== "jeu" || this.enPause) return;
    const pieces = this.taquin.groupe(position).map((p) => this.taquin.cases[p]);
    if (!this.taquin.jouer(position)) return this.surEvenement("refus");
    for (const p of pieces) this.oubli[p] = 0;
    if (this.regle === "sable") this.majSable();
    this.surEvenement("glisse", pieces.length);
    this.verifier();
  }
  verifier() {
    if (this.phase !== "jeu" || !this.taquin.estResolu) return;
    this.etoiles = PartieMonde.etoiles(this.temps, this.reglage);
    this.recordBattu = this.sauvegarde.terminerNiveau(this.monde.id, this.niveau, this.etoiles, this.temps, this.oeuvre.id);
    this.alerte = [];
    this.quarts = Math.round(this.quarts / 4) * 4; // le tableau se redresse
    this.sable = this.sable.map(() => 0);
    this.phase = "fete";
    this.reagir("danse", 60);
    this.dire("reussite");
    this.surEvenement("finie");
  }
}

/** Visite libre : ni chrono, ni règle spéciale, ni étoiles. */
class PartieLibre extends Partie {
  constructor({ oeuvre, taille, sauvegarde, coups = R.melangeLibre[taille], graine = graineAuHasard() }) {
    super();
    Object.assign(this, { oeuvre, sauvegarde, phase: "jeu", coups: 0, nouvelle: false, chronoFete: R.dureeFete, taquin: new Taquin(taille) });
    this.taquin.melanger(coups, new Hasard(graine));
    this.dire("flanerie");
  }
  jouer(position) {
    if (this.phase !== "jeu") return;
    const nombre = this.taquin.groupe(position).length;
    if (!this.taquin.jouer(position)) return this.surEvenement("refus");
    this.coups++;
    this.surEvenement("glisse", nombre);
    if (!this.taquin.estResolu) return;
    this.nouvelle = this.sauvegarde.ajouterALaCollection(this.oeuvre.id);
    this.phase = "fete";
    this.reagir("danse", 60);
    this.dire("reussite");
    this.surEvenement("finie");
  }
  tic(dt) {
    if (this.phase === "fete" && (this.chronoFete -= dt) <= 0) this.phase = "fin";
    this.passerHumeur(dt);
    if (this.phase !== "jeu" || (this.silence += dt) <= R.delaiBavardage * 2) return;
    if (auHasard(3) === 0) { this.reagir("baille", 3); this.dire("baille"); } else this.dire(auHasard(2) ? "flanerie" : "bavardage");
  }
}

if (typeof module !== "undefined") {
  module.exports = { Hasard, Taquin, ProgrammeNuit, Sauvegarde, PartieNuit, PartieMonde, PartieLibre, taquinDuNiveau, oeuvresDu, motCollection, regleAu, palier, R, MONDES, OEUVRES, PHRASES };
}
