
/* ==========================================================================
 * CODE DE L'APPLICATION — SOMMAIRE DES FICHIERS ET DES BLOCS
 * --------------------------------------------------------------------------
 * Les 7 fichiers ci-dessous ont été écrits pour cet outil. Chaque bloc est
 * précédé d'un bandeau qui en explique le rôle ; les lignes importantes sont
 * commentées une à une.
 *
 * FICHIER 1/7 — OUTILS GÉNÉRAUX (01_util.js)
 *    BLOC 1.1 — RACCOURCIS ET CONSTANTES
 *    BLOC 1.2 — FORMATAGE DES NOMBRES
 *    BLOC 1.3 — DATES
 *    BLOC 1.4 — AGRÉGATIONS STATISTIQUES
 *    BLOC 1.5 — AIDE À LA RÉDACTION
 *    BLOC 1.6 — STOCKAGE LOCAL (PRÉFÉRENCES, HISTORIQUE, BROUILLONS)
 *    BLOC 1.7 — EMPREINTE SHA-256 DU MOT DE PASSE
 *    BLOC 1.8 — ICÔNES
 *    BLOC 1.9 — MESSAGES À L'ÉCRAN
 *    BLOC 1.10 — TÉLÉCHARGEMENT DES FICHIERS PRODUITS
 * FICHIER 2/7 — PARAMÈTRES ET LECTURE DES FICHIERS EXCEL (02_data.js)
 *    BLOC 2.1 — PARAMÈTRES PAR DÉFAUT
 *    BLOC 2.2 — TRANCHES D'ANCIENNETÉ ET GROUPES DE PARTENAIRES
 *    BLOC 2.3 — RECONNAISSANCE DES COLONNES
 *    BLOC 2.4 — LECTURE DU CLASSEUR EXCEL
 *    BLOC 2.5 — DÉTECTION AUTOMATIQUE DU TYPE DE FICHIER
 *    BLOC 2.6 — LECTURE D'UNE BASE SINISTRES (DÉCÈS OU CAPITALISATION)
 *    BLOC 2.7 — LECTURE DU FICHIER RATIO SINISTRES / PRIMES
 * FICHIER 3/7 — MOTEUR DE CALCUL ACTUARIEL (03_compute.js)
 *    BLOC 3.1 — STRUCTURES DE TABLEAUX ET DE GRAPHIQUES
 *    BLOC 3.2 — AGRÉGAT « NOMBRE / MONTANT »
 *    BLOC 3.3 — FONCTION PRINCIPALE compute()
 *    BLOC 3.3.1 — VARIABLES DÉRIVÉES (ÂGE, ANCIENNETÉ, TRANCHE)
 *    BLOC 3.3.2 — SEGMENTATION DE LA BASE (identique au programme R)
 *    BLOC 3.4 — PARTIE 1 DU RAPPORT : DOSSIERS TRAITÉS À L'ARRÊTÉ
 *    BLOC 3.5 — PARTIE 2 DU RAPPORT : SINISTRALITÉ DE L'EXERCICE
 *    BLOC 3.6 — RATIO S/P PAR PARTENAIRE
 *    BLOC 3.7 — DÉLAIS DE GESTION (indicateur ajouté)
 *    BLOC 3.8 — PARTIE 3 DU RAPPORT : CONTRATS DE CAPITALISATION
 *    BLOC 3.9 — POINTS D'ATTENTION (ALERTES)
 *    BLOC 3.10 — CONTRÔLE QUALITÉ DES DONNÉES
 *    BLOC 3.11 — HISTORIQUE DES ARRÊTÉS
 * FICHIER 4/7 — RÉDACTION ASSISTÉE DES COMMENTAIRES (04_texts.js)
 *    BLOC 4.1 — FONCTIONS D'AIDE À LA RÉDACTION
 *    BLOC 4.2 — GÉNÉRATION DE L'ENSEMBLE DES COMMENTAIRES
 *    BLOC 4.3 — ACCORDS GRAMMATICAUX DES NATURES DE SINISTRE
 * FICHIER 5/7 — GRAPHIQUES (05_charts.js)
 *    BLOC 5.1 — CHARTE GRAPHIQUE
 *    BLOC 5.2 — FORMAT DES VALEURS AFFICHÉES SUR LES GRAPHIQUES
 *    BLOC 5.3 — LIGNE DE SEUIL (EXTENSION CHART.JS)
 *    BLOC 5.4 — CONFIGURATION D'UN GRAPHIQUE
 *    BLOC 5.5 — CONVERSION D'UN GRAPHIQUE EN IMAGE
 * FICHIER 6/7 — RAPPORT : PLAN, APERÇU A4 ET EXPORTS (06_report.js)
 *    BLOC 6.1 — PLAN DU RAPPORT
 *    BLOC 6.2 — CONSTRUCTION HTML DES ÉLÉMENTS DU RAPPORT
 *    BLOC 6.3 — MISE EN PAGE A4 (APERÇU ET PDF)
 *    BLOC 6.4 — EXPORT PDF
 *    BLOC 6.5 — EXPORT WORD (.docx)
 *    BLOC 6.6 — EXPORTS UNITAIRES DES TABLEAUX ET GRAPHIQUES
 * FICHIER 7/7 — INTERFACE UTILISATEUR (07_ui.js)
 *    BLOC 7.1 — ÉTAT DE L'APPLICATION
 *    BLOC 7.2 — CONNEXION ET VERROUILLAGE DE LA SESSION
 *    BLOC 7.3 — NAVIGATION
 *    BLOC 7.4 — ÉCRAN « IMPORT DES DONNÉES »
 *    BLOC 7.4 bis — CONSERVATION ET RÉOUVERTURE DES ARRÊTÉS
 *    BLOC 7.5 — TABLEAUX ET GRAPHIQUES À L'ÉCRAN
 *    BLOC 7.6 — ÉCRAN « CONTRÔLE QUALITÉ »
 *    BLOC 7.7 — ÉCRAN « TABLEAU DE BORD »
 *    BLOC 7.8 — ÉCRAN « ANALYSES DÉTAILLÉES »
 *    BLOC 7.9 — ÉCRAN « RAPPORT » : RELECTURE, MODIFICATION ET EXPORT
 *    BLOC 7.10 — ÉCRAN « HISTORIQUE DES ARRÊTÉS »
 *    BLOC 7.11 — ÉCRAN « PARAMÈTRES »
 *    BLOC 7.12 — DÉMARRAGE DE L'APPLICATION
 * ========================================================================== */
// Logo GTA intégré au fichier sous forme d'image encodée (base64) : aucune image n'est chargée depuis Internet.
const LOGO = "data:image/png;base64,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";
/* ==========================================================================
 * FICHIER 1/7 — OUTILS GÉNÉRAUX (01_util.js)
 * --------------------------------------------------------------------------
 * Boîte à outils utilisée par tout le reste du programme : formatage des
 * nombres et des dates à la française, calculs statistiques simples
 * (somme, moyenne, médiane, quantile), stockage local des préférences,
 * empreinte SHA-256 du mot de passe, icônes, messages à l'écran et
 * téléchargement des fichiers produits.
 *
 * SÉCURITÉ : ce fichier ne contient AUCUNE instruction réseau (pas de fetch,
 * XMLHttpRequest, WebSocket ni envoi de formulaire). Les seuls éléments
 * écrits sur le poste sont les préférences, l'historique agrégé et les
 * brouillons de commentaires, via le stockage local du navigateur (bloc
 * 1.6).
 *
 * 'use strict' active le mode strict de JavaScript : le navigateur refuse
 * les écritures ambiguës (variables non déclarées, etc.), ce qui fiabilise
 * le code.
 * ========================================================================== */
'use strict';
/* ==========================================================================
 * BLOC 1.1 — RACCOURCIS ET CONSTANTES
 * --------------------------------------------------------------------------
 * Raccourcis de sélection d'éléments de la page et constantes de langue.
 * ========================================================================== */
// $('#id') renvoie le premier élément de la page correspondant au sélecteur CSS.
const $ = (s, r = document) => r.querySelector(s);
// $$('.classe') renvoie TOUS les éléments correspondants, sous forme de tableau.
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
// Noms des mois en français (utilisés dans les libellés et les commentaires).
const MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
// Abréviations des mois (axes des graphiques du tableau de bord).
const MOIS_C = ['Janv.','Févr.','Mars','Avr.','Mai','Juin','Juil.','Août','Sept.','Oct.','Nov.','Déc.'];
// Met la première lettre en majuscule : « septembre » devient « Septembre ».
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
// Espace insécable : sépare les milliers (1 540 408 689) sans retour à la ligne.
const NB = ' ';
// Numéro de version affiché dans le menu et dans la note méthodologique.
const VERSION = '2.0';

/* ==========================================================================
 * BLOC 1.2 — FORMATAGE DES NOMBRES
 * --------------------------------------------------------------------------
 * Toutes les valeurs affichées passent par ces fonctions, ce qui garantit
 * une présentation homogène dans l'outil, le PDF, le Word et l'Excel.
 * Une valeur absente s'affiche « – » plutôt que « NaN » ou « 0 ».
 * ========================================================================== */
function fInt(v) {
  // Valeur absente ou non numérique : on affiche un tiret.
  if (v == null || isNaN(v)) return '–';
  // Arrondi à l'unité (les montants sont en XOF, sans décimales).
  const n = Math.round(v);
  // L'expression régulière insère un séparateur tous les trois chiffres en partant de la droite.
  return (n < 0 ? '-' : '') + Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, NB);
}
// Nombre avec d décimales et virgule française : fNum(12.345, 1) donne « 12,3 ».
function fNum(v, d = 1) {
  if (v == null || isNaN(v)) return '–';
  // toFixed arrondit à d décimales ; on sépare partie entière et partie décimale.
  const s = Number(v).toFixed(d).split('.');
  return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, NB) + (d ? ',' + s[1] : '');
}
// Pourcentage : la valeur est une proportion (0,443) et s'affiche « 44,3 % ».
function fPct(v, d = 1) {
  if (v == null || isNaN(v) || !isFinite(v)) return '–';
  return fNum(v * 100, d) + NB + '%';
}
// Pourcentage signé pour les variations : « +10,0 % » ou « -4,2 % ».
function fPctS(v, d = 1) { // signé
  if (v == null || isNaN(v) || !isFinite(v)) return '–';
  return (v > 0 ? '+' : '') + fNum(v * 100, d) + NB + '%';
}
// Montant suivi de l'unité XOF.
function fXof(v) { return v == null || isNaN(v) ? '–' : fInt(v) + NB + 'XOF'; }
// Neutralise les caractères spéciaux HTML (& < > ") avant tout affichage.
// SÉCURITÉ : empêche qu'un libellé présent dans un fichier Excel (nom
// d'entreprise, de banque…) soit interprété comme du code dans la page
// (protection contre l'injection de code, dite « XSS »).
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Clé normalisée : retire accents, majuscules, espaces et ponctuation.
// Exemple : « Evaluations Période (+) » devient « evaluationsperiodeplus ».
// Sert à reconnaître les colonnes des fichiers même si leur écriture varie.
function nk(s) {
  return String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/\(\s*\+\s*\)/g, 'plus').replace(/\(\s*-\s*\)/g, 'moins').replace(/[^a-z0-9]/g, '');
}
// Convertit une cellule en nombre (0 si vide ou illisible). Accepte « 1 234,5 »
// écrit avec espaces et virgule.
function num(v) {
  if (v == null || v === '') return 0;
  if (typeof v === 'number') return isFinite(v) ? v : 0;
  const n = parseFloat(String(v).replace(/[\s  ]/g, '').replace(',', '.'));
  return isNaN(n) ? 0 : n;
}
// Variante de num() qui renvoie null (valeur inconnue) au lieu de 0.
function numN(v) {
  if (v == null || v === '') return null;
  if (typeof v === 'number') return isFinite(v) ? v : null;
  const n = parseFloat(String(v).replace(/[\s  ]/g, '').replace(',', '.'));
  return isNaN(n) ? null : n;
}
/* ==========================================================================
 * BLOC 1.3 — DATES
 * --------------------------------------------------------------------------
 * Une date est représentée par un nombre entier de jours depuis le
 * 01/01/1970 (temps universel). Ce choix évite les décalages d'un jour liés
 * aux fuseaux horaires et rend les écarts de dates exacts (simple
 * soustraction).
 * ========================================================================== */
// Nombre de millisecondes dans une journée.
const DAY = 864e5;
// Convertit une cellule Excel en date (nombre de jours) ; null si invalide.
function toDay(v) {
  if (v == null || v === '') return null;
  // Excel stocke une date comme un nombre de jours depuis le 30/12/1899 ;
  // 25569 est l'écart avec le 01/01/1970. Une valeur < 1000 (heure seule,
  // erreur de saisie) est rejetée.
  if (typeof v === 'number') return v < 1000 ? null : Math.floor(v + 1e-7) - 25569;
  if (v instanceof Date) return isNaN(v) ? null : Math.floor(Date.UTC(v.getFullYear(), v.getMonth(), v.getDate()) / DAY);
  // Date saisie en texte : formats jj/mm/aaaa ou aaaa-mm-jj acceptés.
  const s = String(v).trim();
  let m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);
  if (m) return Math.floor(Date.UTC(+m[3], +m[2] - 1, +m[1]) / DAY);
  m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return Math.floor(Date.UTC(+m[1], +m[2] - 1, +m[3]) / DAY);
  return null;
}
// Décompose un nombre de jours en { année, mois, jour }.
function dParts(d) { const x = new Date(d * DAY); return { y: x.getUTCFullYear(), m: x.getUTCMonth() + 1, d: x.getUTCDate() }; }
// Affiche une date au format jj/mm/aaaa.
function fDate(d) { if (d == null) return '–'; const p = dParts(d); return `${String(p.d).padStart(2, '0')}/${String(p.m).padStart(2, '0')}/${p.y}`; }
// Construit le nombre de jours d'une date donnée.
function dayOf(y, m, d) { return Math.floor(Date.UTC(y, m - 1, d) / DAY); }
// Dernier jour du mois (le « jour 0 » du mois suivant).
function lastDayOfMonth(y, m) { return dayOf(y, m + 1, 0); }
// Équivalent de DATEDIF(…;"Y") d'Excel : nombre d'années révolues entre deux dates.
function yearsBetween(a, b) {
  if (a == null || b == null) return null;
  const A = dParts(a), B = dParts(b);
  let y = B.y - A.y;
  // Si l'anniversaire n'est pas encore atteint dans l'année, on retire un an.
  if (B.m < A.m || (B.m === A.m && B.d < A.d)) y--;
  return y;
}
// Durée moyenne d'un mois en jours (30,42) pour convertir des jours en mois.
const MOIS_MOYEN = 365 / 12;
// Libellé « Septembre 2026 ».
const monthLabel = (y, m) => cap(MOIS[m - 1]) + ' ' + y;
// Clé de tri « 2026-09 » (utilisée par l'historique).
const monthKey = (y, m) => `${y}-${String(m).padStart(2, '0')}`;

/* ==========================================================================
 * BLOC 1.4 — AGRÉGATIONS STATISTIQUES
 * --------------------------------------------------------------------------
 * Équivalents JavaScript des fonctions group_by, sum, mean, median et
 * quantile du programme R d'origine.
 * ========================================================================== */
// Regroupe des lignes selon une clé (banque, nature…) : équivalent de group_by() en R.
function groupBy(rows, keyFn) {
  const m = new Map();
  for (const r of rows) { const k = keyFn(r); if (!m.has(k)) m.set(k, []); m.get(k).push(r); }
  return m;
}
// Somme d'une colonne ; les valeurs vides comptent pour 0.
const sum = (rows, f) => rows.reduce((a, r) => a + (num(f(r))), 0);
// Moyenne en ignorant les valeurs manquantes (équivalent de mean(x, na.rm = TRUE)).
function mean(rows, f) { let s = 0, n = 0; for (const r of rows) { const v = f(r); if (v != null && !isNaN(v)) { s += v; n++; } } return n ? s / n : null; }
// Médiane : valeur centrale de la série triée.
function median(arr) { const a = arr.filter(v => v != null && !isNaN(v)).sort((x, y) => x - y); if (!a.length) return null; const h = a.length >> 1; return a.length % 2 ? a[h] : (a[h - 1] + a[h]) / 2; }
// Quantile par interpolation linéaire (q = 0,9 pour le 9e décile).
function quantile(arr, q) { const a = arr.filter(v => v != null && !isNaN(v)).sort((x, y) => x - y); if (!a.length) return null; const p = (a.length - 1) * q, lo = Math.floor(p), hi = Math.ceil(p); return a[lo] + (a[hi] - a[lo]) * (p - lo); }
// Tri alphabétique à la française, insensible aux accents et à la casse.
const sortAlpha = (a, b) => String(a).localeCompare(String(b), 'fr', { sensitivity: 'base' });
// Division protégée : renvoie null au lieu de diviser par zéro.
const ratio = (a, b) => b ? a / b : null;

/* ==========================================================================
 * BLOC 1.5 — AIDE À LA RÉDACTION
 * --------------------------------------------------------------------------
 * Petites fonctions de langue utilisées par la rédaction automatique des
 * commentaires du rapport.
 * ========================================================================== */
// Assemble une liste à la française : [A, B, C] donne « A, B et C ».
function frList(arr) { arr = arr.filter(Boolean); if (arr.length <= 1) return arr.join(''); return arr.slice(0, -1).join(', ') + ' et ' + arr[arr.length - 1]; }
// Accord singulier/pluriel selon le nombre.
function plural(n, s, p) { return Math.abs(n) > 1 ? (p || s + 's') : s; }
function nbTxt(n) { return fInt(n); }

/* ==========================================================================
 * BLOC 1.6 — STOCKAGE LOCAL (PRÉFÉRENCES, HISTORIQUE, BROUILLONS)
 * --------------------------------------------------------------------------
 * SÉCURITÉ — POINT CLÉ :
 * - On utilise le « localStorage » du navigateur : un espace propre à ce
 *   poste et à ce navigateur, jamais transmis sur le réseau.
 * - Y sont conservés : la disposition du menu, l'historique AGRÉGÉ des
 *   arrêtés (totaux, sans aucune ligne de sinistre) et les brouillons de
 *   commentaires. Les paramètres sont communs à tous les utilisateurs et
 *   lus dans la configuration centrale (plateforme GTA v2).
 * - Les bases sinistres elles-mêmes (lignes lues) ne sont JAMAIS
 *   conservées : elles restent en mémoire vive et disparaissent à la
 *   fermeture de l'onglet. Pour une comparaison, l'utilisateur réimporte
 *   les bases de l'arrêté voulu.
 * - Toutes les clés commencent par « gtasin. » ; l'écran Historique permet de
 *   les effacer.
 * - Chaque accès est protégé par try/catch : si le stockage est bloqué
 *   (navigation privée, stratégie informatique), l'outil continue de
 *   fonctionner, simplement sans mémoire d'une session à l'autre.
 * ========================================================================== */
const store = {
  // Lecture d'une valeur (d = valeur par défaut si absente ou illisible).
  get(k, d) { try { const v = localStorage.getItem('gtasin.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  // Écriture d'une valeur (convertie en texte JSON).
  set(k, v) { try { localStorage.setItem('gtasin.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  // Suppression d'une valeur.
  del(k) { try { localStorage.removeItem('gtasin.' + k); } catch (e) { } }
};

/* ==========================================================================
 * BLOC 1.6 bis — (v2.0) AUCUNE CONSERVATION DES BASES SUR LE POSTE
 * --------------------------------------------------------------------------
 * Les versions 1.x pouvaient conserver les bases des arrêtés dans le
 * navigateur (base locale « gtasin »). Cette possibilité est supprimée :
 * au démarrage, l'ancienne base locale est effacée, ainsi que l'empreinte
 * de l'ancien mot de passe et les anciens paramètres locaux.
 * ========================================================================== */
function purgeOldStorage() {
  try { if (window.indexedDB) indexedDB.deleteDatabase('gtasin'); } catch (e) { }
  store.del('pwd'); store.del('params');
}

/* ==========================================================================
 * BLOC 1.7 — EMPREINTE SHA-256 DU MOT DE PASSE
 * --------------------------------------------------------------------------
 * SÉCURITÉ : le mot de passe n'est jamais conservé en clair. On ne garde que
 * son empreinte SHA-256 (64 caractères hexadécimaux), calculée par cet
 * algorithme standard (norme FIPS 180-4). À la connexion, on recalcule
 * l'empreinte du mot de passe saisi et on la compare à celle conservée.
 * Une empreinte ne permet pas de retrouver le mot de passe.
 * L'algorithme est écrit ici en entier (environ 30 lignes), sans dépendance
 * externe : il fonctionne hors ligne et peut être relu ligne par ligne.
 * Il a été vérifié contre l'implémentation de référence (module crypto).
 * ========================================================================== */
const sha256 = (() => {
  // Liste des 64 premiers nombres premiers (2, 3, 5, 7, 11…).
  const primes = []; for (let n = 2; primes.length < 64; n++) if (primes.every(p => n % p)) primes.push(n);
  // Partie fractionnaire d'un nombre exprimée sur 32 bits.
  const frac = x => Math.floor((x - Math.floor(x)) * 4294967296) >>> 0;
  // 64 constantes de la norme : racines cubiques des 64 premiers nombres premiers.
  const K = primes.map(p => frac(Math.cbrt(p)));
  // 8 valeurs initiales de la norme : racines carrées des 8 premiers nombres premiers.
  const H0 = primes.slice(0, 8).map(p => frac(Math.sqrt(p)));
  // Rotation binaire à droite sur 32 bits (opération de base de SHA-256).
  const ror = (x, n) => (x >>> n) | (x << (32 - n));
  return function (str) {
    // Conversion du texte en octets UTF-8 (gère les accents).
    const bytes = new TextEncoder().encode(str);
    // Taille complétée au multiple de 64 octets requis par la norme.
    const len = bytes.length, total = ((len + 9 + 63) >> 6) << 6;
    // Remplissage : on ajoute un bit 1 après le message…
    const buf = new Uint8Array(total); buf.set(bytes); buf[len] = 0x80;
    const dv = new DataView(buf.buffer);
    // …puis la longueur du message en bits, à la fin du dernier bloc.
    dv.setUint32(total - 4, (len * 8) >>> 0); dv.setUint32(total - 8, Math.floor(len / 536870912));
    const H = H0.slice(), W = new Uint32Array(64);
    // Traitement du message bloc par bloc (64 octets par bloc).
    for (let i = 0; i < total; i += 64) {
      // Les 16 premiers mots de 32 bits viennent directement du bloc.
      for (let t = 0; t < 16; t++) W[t] = dv.getUint32(i + t * 4);
      // Les 48 mots suivants sont dérivés des précédents (expansion du message).
      for (let t = 16; t < 64; t++) {
        const x = W[t - 15], y = W[t - 2];
        W[t] = (W[t - 16] + (ror(x, 7) ^ ror(x, 18) ^ (x >>> 3)) + W[t - 7] + (ror(y, 17) ^ ror(y, 19) ^ (y >>> 10))) >>> 0;
      }
      // 64 tours de compression qui mélangent les huit registres de travail a…h.
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const t1 = (h + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[t] + W[t]) >>> 0;
        const t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      // Ajout du résultat du bloc aux valeurs courantes.
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    // Empreinte finale : 8 mots de 32 bits écrits en hexadécimal.
    return H.map(x => x.toString(16).padStart(8, '0')).join('');
  };
})();
// Empreinte « salée » : un préfixe propre à l'outil est ajouté avant le calcul,
// afin que l'empreinte ne corresponde pas à celle du même mot de passe utilisé ailleurs.
const hashPwd = p => sha256('gta-sinistralite::' + p);

/* ==========================================================================
 * BLOC 1.8 — ICÔNES
 * --------------------------------------------------------------------------
 * Dessins vectoriels (SVG) intégrés au fichier : aucune image n'est
 * chargée depuis Internet.
 * ========================================================================== */
const ICONS = {
  upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6M9 9h2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  xls: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 12l5 6M14 12l-5 6"/>',
  word: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8 12l1.5 6 2.5-5 2.5 5 1.5-6"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  pdf: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 15h1.5a1.5 1.5 0 0 0 0-3H9v5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  save: '<path d="M5 3h11l3 3v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M7 3v5h8M7 21v-7h10v7"/>',
  download: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 20h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  zoomin: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6M11 8v6"/>',
  zoomout: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
  money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  power: '<path d="M12 3v9"/><path d="M6.3 7.5a8 8 0 1 0 11.4 0"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  pin: '<path d="M12 17v5"/><path d="M9 3h6l-1 6 3.5 3.5a1 1 0 0 1-.7 1.7H7.2a1 1 0 0 1-.7-1.7L10 9z"/>',
  collapse: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16"/><path d="m16 10-2 2 2 2"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/><path d="M8 7h8M8 11h6"/>',
  slides: '<rect x="2.5" y="3.5" width="19" height="13" rx="2"/><path d="M12 16.5V21M8 21h8"/><path d="M7 12l3-3 2.5 2.5L17 7"/>',
  install: '<rect x="2.5" y="3.5" width="19" height="13" rx="2"/><path d="M8 21h8M12 16.5V21"/><path d="M12 6.5v6M9.3 10l2.7 2.7 2.7-2.7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  sms: '<path d="M21 12a8.5 8.5 0 0 1-12.2 7.6L3.5 21l1.5-4.7A8.5 8.5 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>'
};
// Renvoie le code SVG de l'icône demandée, prêt à être inséré dans un bouton.
const ic = n => `<svg class="i" viewBox="0 0 24 24">${ICONS[n] || ''}</svg>`;

/* ==========================================================================
 * BLOC 1.9 — MESSAGES À L'ÉCRAN
 * --------------------------------------------------------------------------
 * Notification temporaire (toast), fenêtre de dialogue (modale) et voile
 * d'attente pendant les calculs.
 * ========================================================================== */
let toastT;
// Affiche un message en bas à droite pendant 3,4 secondes (en rouge si err est vrai).
function toast(msg, err) { const t = $('#toast'); t.textContent = msg; t.className = 'toast show' + (err ? ' err' : ''); clearTimeout(toastT); toastT = setTimeout(() => t.className = 'toast', 3400); }
// Ouvre une fenêtre de dialogue et attend le clic de l'utilisateur ; renvoie
// la valeur associée au bouton cliqué (fonctionnement asynchrone par Promise).
function modal(title, html, buttons = [{ l: 'Fermer' }]) {
  return new Promise(res => {
    const root = $('#modalRoot');
    root.innerHTML = `<div class="modal-bg"><div class="modal"><div class="mh"><h3>${esc(title)}</h3></div><div class="mb">${html}</div><div class="mf">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}">${esc(b.l)}</button>`).join('')}</div></div></div>`;
    $$('.mf .btn', root).forEach(b => b.onclick = () => { const i = +b.dataset.i; const v = buttons[i].v; const out = typeof v === 'function' ? v(root) : v; root.innerHTML = ''; res(out); });
  });
}
// Affiche ou retire le voile « Traitement en cours… » pendant les opérations longues.
function busy(on, msg = 'Traitement en cours…') {
  let b = $('#busy');
  if (on) { if (!b) { b = document.createElement('div'); b.id = 'busy'; b.className = 'busy'; document.body.appendChild(b); } b.innerHTML = `<div><div class="spin"></div>${esc(msg)}</div>`; }
  else if (b) b.remove();
}
// Courte pause qui laisse le navigateur afficher le voile avant un calcul lourd.
const tick = () => new Promise(r => setTimeout(r, 30));

/* ==========================================================================
 * BLOC 1.10 — TÉLÉCHARGEMENT DES FICHIERS PRODUITS
 * --------------------------------------------------------------------------
 * SÉCURITÉ : les fichiers (Excel, Word, image) sont fabriqués dans la
 * mémoire du navigateur puis remis directement à l'utilisateur via le
 * dossier Téléchargements. Rien ne transite par un serveur.
 * ========================================================================== */
function downloadBlob(blob, name) {
  // Lien temporaire vers le fichier en mémoire (adresse locale « blob: »), puis clic simulé.
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  // Le lien temporaire est détruit 1,5 seconde après pour libérer la mémoire.
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
// Convertit une image encodée en texte (base64) en octets, pour l'insérer dans Word.
function dataURLtoU8(d) { const b = atob(d.split(',')[1]); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
// Identifiant technique court dérivé d'un libellé.
const slug = s => nk(s).slice(0, 48) || 'export';
// Nom de fichier sans accents ni caractères spéciaux (compatible Windows).
function fileSafe(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 70); }

/* ==========================================================================
 * FICHIER 2/7 — PARAMÈTRES ET LECTURE DES FICHIERS EXCEL (02_data.js)
 * --------------------------------------------------------------------------
 * Ce fichier définit les paramètres métier (codes catégories, tranches
 * d'ancienneté, seuils d'alerte) puis lit les classeurs Excel déposés par
 * l'utilisateur et les transforme en lignes exploitables par le moteur de
 * calcul.
 *
 * SÉCURITÉ — LECTURE DES FICHIERS :
 * - Le fichier choisi par l'utilisateur est lu par le navigateur, en local
 *   (file.arrayBuffer, bloc 2.4). Il n'est ni copié, ni envoyé, ni
 *   enregistré ailleurs.
 * - La lecture du format Excel est faite par la bibliothèque SheetJS,
 *   intégrée au fichier : aucun téléchargement de code au moment de
 *   l'utilisation.
 * - Les colonnes sans utilité pour l'analyse (noms des assurés notamment)
 *   ne sont pas reprises, sauf la colonne « Nom Assuré », utilisée
 *   uniquement pour regrouper les sinistres Prévoyance Entreprise.
 * ========================================================================== */
/* ==========================================================================
 * BLOC 2.1 — PARAMÈTRES PAR DÉFAUT
 * --------------------------------------------------------------------------
 * Valeurs de départ, modifiables dans la rubrique Paramètres. Elles
 * reprennent les règles du programme R d'origine.
 * ========================================================================== */
const DEFAULT_PARAMS = {
  // Codes catégories exclus du périmètre « décès emprunteur » (filtre du programme R).
  codesHors: [210, 211, 212, 219],
  // Codes des produits FAFAPE.
  codesFafape: [210, 211, 212],
  // Code des contrats Prévoyance Entreprise (groupes d'entreprises).
  codesGE: [219],
  // Regroupement des codes catégories en groupes de partenaires.
  partenaires: [
    { nom: 'Partenaire bancaire', codes: [205, 208, 209] },
    { nom: 'Bureau direct', codes: [206] },
    { nom: 'Partenaire assureur', codes: [207] }
  ],
  // Bornes supérieures des tranches d'ancienneté (mois) : 0-3, 4-6, 7-12, 13-24, 25-48, 49-60, 61
  // et plus.
  bornes: [3, 6, 12, 24, 48, 60],
  // « fichier » : reprendre âge, durée et classe du fichier ; « outil » : les recalculer à partir
  // des dates.
  calcSource: 'fichier',
  // Seuil S/P au-delà duquel un partenaire est jugé déficitaire (1,0 = 100 %).
  seuilSP: 1.0,
  // Seuil S/P de vigilance (80 %).
  seuilSPVigilance: 0.8,
  // Part de sinistres précoces (≤ 12 mois) déclenchant une alerte (30 %).
  seuilPrecoce: 0.30,
  // Poids de la perte d'emploi dans la charge déclenchant une alerte (25 %).
  seuilPEMontant: 0.25,
  // Variation mensuelle du nombre de dossiers signalée (20 %).
  seuilVariation: 0.20,
  // Nombre minimum de dossiers d'une banque pour qu'une alerte la concernant soit émise.
  minDossiers: 10,
  // Plafond de la garantie perte d'emploi (XOF), cité dans les commentaires.
  plafondPE: 12000000,
  // Informations reprises sur la page de garde du rapport.
  auteur: 'ESSIOMLE KOKOU, Ph.D., Actuaire GTA VIE',
  direction: 'Direction Technique Vie — Actuariat',
  societe: 'GTA ASSURANCES VIE',
  // Police de caractères du rapport.
  police: 'Calibri',
  // Ajoute la mention « Document confidentiel » sur le rapport.
  confidentiel: true
};
// Paramètres actifs : valeurs par défaut, remplacées par celles de la rubrique
// « sin » de la configuration centrale (communes à tous les utilisateurs).
let P = Object.assign({}, DEFAULT_PARAMS);
function loadParams() { P = Object.assign({}, DEFAULT_PARAMS, ((GTA.cfg || {}).sin) || {}); }
// Enregistre les paramètres dans la configuration centrale (droit « Paramètres Sinistralité »).
async function saveParams(note) { await GTA.saveConfig('sin', P, note || 'Paramètres du module Sinistralité'); loadParams(); }

/* ==========================================================================
 * BLOC 2.2 — TRANCHES D'ANCIENNETÉ ET GROUPES DE PARTENAIRES
 * --------------------------------------------------------------------------
 * Équivalent des fonctions generer_libelles et Reconstitution_Base du
 * programme R.
 * ========================================================================== */
function classLabels(b = P.bornes) {
  // Construit les libellés des tranches à partir des bornes : « 0 à 3 mois », « 4 à 6 mois »…
  const out = [];
  for (let i = 0; i <= b.length; i++) {
    if (i === 0) out.push(`0 à ${b[0]} mois`);
    else if (i < b.length) out.push(`${b[i - 1] + 1} à ${b[i]} mois`);
    else out.push(`${b[b.length - 1] + 1} mois et plus`);
  }
  return out;
}
// Numéro de tranche (1 à 7) d'une durée en mois. Une durée absente ou
// négative (sinistre antérieur à la date d'effet) n'est pas classée (null).
function classOf(d, b = P.bornes) {
  if (d == null || isNaN(d) || d < 0) return null;
  for (let i = 0; i < b.length; i++) if (d <= b[i]) return i + 1;
  return b.length + 1;
}
// Libellé de la tranche n° c.
const classLib = c => c == null ? 'Non classé' : (classLabels()[c - 1] || 'Classe ' + c);
// Groupe de partenaires d'un code catégorie (Partenaire bancaire, Bureau direct…).
function partnerOf(code) { for (const g of P.partenaires) if (g.codes.includes(code)) return g.nom; return 'Non affecté'; }

/* ==========================================================================
 * BLOC 2.3 — RECONNAISSANCE DES COLONNES
 * --------------------------------------------------------------------------
 * Pour chaque information utile, liste des noms de colonne acceptés (sous
 * forme normalisée, voir nk() au bloc 1.2), par ordre de préférence.
 * L'outil trouve ainsi les colonnes même si leur ordre change ou si
 * l'écriture varie légèrement (accents, espaces, majuscules).
 * Exemple : « Date Effet2 » est préférée, « Date Effet » sert à défaut.
 * ========================================================================== */
const F_SIN = {
  code: ['codecategorie'], libcat: ['libellecategorie'],
  evalPlus: ['evaluationsperiodeplus'], evalMoins: ['evaluationsperiodemoins'],
  rcie: ['rcieestimationperiode'], cn: ['chargenette'], cb: ['chargebrute'],
  banque: ['banque'], dDecl: ['datedeclaration'], dSaisie: ['datesaisiesinistre'],
  dSurv: ['datesurvenance'], dSort: ['datesort'], sort: ['sortsinistre'],
  nature: ['libellenaturesinistre'], motif: ['libellenaturesinistre2'], entreprise: ['entreprise'],
  dNaiss: ['datedenaissance', 'datenaissance'], dEffet: ['dateeffet2', 'dateeffet'], dEch: ['dateecheance2', 'dateecheance'],
  capDeces: ['capitauxdeces'], primeDeces: ['primedeces'], capPE: ['capitauxpe'], primePE: ['primepe'],
  ageF: ['agesouscription'], dureeF: ['dureecontratavantsin'], dureeCtrF: ['dureemoyendescontrat'], classeF: ['classesin'],
  nom: ['nomassure'], inter: ['raisonsocialeintermediaire'], numSin: ['nsinistre'], police: ['numpolice', 'npolice'],  // nom : seule la colonne « Nom Assuré » est lue (regroupement des groupes entreprises).
  exercice: ['exercicesinistre']
};
// Colonnes indispensables dans la base décès : sans elles, l'import est refusé avec un message
// clair.
const REQ_DECES = ['code', 'evalPlus', 'evalMoins', 'cn', 'banque', 'dSaisie', 'nature'];
// Colonnes indispensables dans la base capitalisation.
const REQ_CAPI = ['libcat', 'nature', 'cn'];
// Libellés lisibles des colonnes, pour les messages d'erreur.
const FIELD_LABELS = { code: 'Code Catégorie', evalPlus: 'Evaluations Période (+)', evalMoins: 'Evaluations Période (-)', cn: 'Charge Nette', banque: 'Banque', dSaisie: 'Date Saisie Sinistre', nature: 'Libelle Nature Sinistre', libcat: 'Libellé Catégorie' };

// Associe à chaque information le numéro de la colonne qui la contient dans le fichier.
function mapFields(header, spec) {
  const keys = header.map(nk), idx = {};
  for (const [f, cands] of Object.entries(spec)) {
    for (const c of cands) { const i = keys.indexOf(c); if (i >= 0) { idx[f] = i; break; } }
  }
  return idx;
}
// Harmonise les libellés de nature : « Dècés » devient « Décès »,
// « Licenciment » devient « Licenciement », etc.
function cleanLib(s) {
  if (s == null || String(s).trim() === '' || String(s).trim() === '.') return 'Non renseigné';
  const t = String(s).trim().replace(/\s+/g, ' ');
  const k = nk(t);
  const map = { deces: 'Décès', licenciment: 'Licenciement', invaliditeabsolue: 'Invalidité Absolue', perteemploi: "Perte d'Emploi" };
  return map[k] || t;
}
// Nettoie un texte (espaces superflus) ; une cellule vide ou « . » devient null.
function cleanTxt(s) { if (s == null) return null; const t = String(s).trim().replace(/\s+/g, ' '); return t === '' || t === '.' ? null : t; }

/* ==========================================================================
 * BLOC 2.4 — LECTURE DU CLASSEUR EXCEL
 * --------------------------------------------------------------------------
 * SÉCURITÉ : le fichier est lu en mémoire par le navigateur (arrayBuffer)
 * puis décodé par SheetJS. Aucun envoi, aucune copie sur disque.
 * ========================================================================== */
async function readBook(file) {
  // Lecture du contenu brut du fichier choisi, en mémoire vive.
  const buf = await file.arrayBuffer();
  // Décodage du format Excel ; les dates restent des nombres (convertis par toDay, bloc 1.3).
  return XLSX.read(buf, { type: 'array', cellDates: false, dense: false });
}
// Convertit une feuille en tableau de lignes (chaque ligne = liste de cellules).
const aoaOf = ws => XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: null, blankrows: false });
// Cherche la ligne d'en-tête parmi les 40 premières lignes (le tableau peut ne pas commencer en
// A1).
function headerRow(aoa, test) {
  for (let i = 0; i < Math.min(aoa.length, 40); i++) { const k = (aoa[i] || []).map(nk); if (test(k)) return i; }
  return -1;
}
// Une en-tête de base sinistres contient « Code Catégorie » et « Charge Nette ».
const hasK = (k, s) => k.includes(s);
const isSinHeader = k => hasK(k, 'codecategorie') && hasK(k, 'chargenette');
// Une en-tête de fichier S/P contient « S/P » et « Banques ».
const isRatioHeader = k => k.some(x => x === 'sp') && k.some(x => x.startsWith('banque'));

/* ==========================================================================
 * BLOC 2.5 — DÉTECTION AUTOMATIQUE DU TYPE DE FICHIER
 * --------------------------------------------------------------------------
 * Quel que soit l'emplacement où il est déposé, chaque classeur est
 * reconnu d'après ses colonnes : base décès (présence d'une colonne
 * Banque), base capitalisation (pas de colonne Banque) ou ratio S/P.
 * ========================================================================== */
function detectBook(wb) {
  for (const name of wb.SheetNames) {
    const aoa = aoaOf(wb.Sheets[name]);
    let h = headerRow(aoa, isSinHeader);
    if (h >= 0) { const k = aoa[h].map(nk); return { type: k.includes('banque') ? 'deces' : 'capi', sheet: name, aoa, h }; }
    h = headerRow(aoa, isRatioHeader);
    if (h >= 0) return { type: 'ratio', sheet: name, aoa, h };
  }
  return null;
}

/* ==========================================================================
 * BLOC 2.6 — LECTURE D'UNE BASE SINISTRES (DÉCÈS OU CAPITALISATION)
 * --------------------------------------------------------------------------
 * Transforme chaque ligne Excel en objet structuré, en convertissant les
 * nombres et les dates et en nettoyant les libellés.
 * ========================================================================== */
function parseSinistres(det, kind) {
  const { aoa, h } = det;
  const header = aoa[h];
  const idx = mapFields(header, F_SIN);
  const req = kind === 'deces' ? REQ_DECES : REQ_CAPI;
  // Liste des colonnes obligatoires absentes du fichier.
  const missing = req.filter(f => idx[f] == null);
  if (missing.length) throw new Error('Colonnes obligatoires absentes : ' + missing.map(f => FIELD_LABELS[f] || f).join(', '));
  // Date d'arrêté lue dans l'intitulé des colonnes « SAP au jj/mm/aaaa » ; on
  // retient la plus récente (30/09/2026 plutôt que 31/12/2025).
  let arrete = null;
  for (const c of header) {
    const m = String(c || '').match(/SAP\s*au\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/i);
    if (m) { const d = dayOf(+m[3], +m[2], +m[1]); if (arrete == null || d > arrete) arrete = d; }
  }
  // Lecture de la cellule correspondant à une information donnée (null si la colonne n'existe
  // pas).
  const g = (r, f) => idx[f] != null ? r[idx[f]] : null;
  const rows = [];
  for (let i = h + 1; i < aoa.length; i++) {
    // Les lignes entièrement vides sont ignorées.
    const r = aoa[i]; if (!r || !r.some(v => v != null && v !== '')) continue;
    // Les lignes sans montant, sans nature et sans code (totaux, notes de bas de tableau) sont
    // ignorées.
    if (g(r, 'cn') == null && g(r, 'nature') == null && g(r, 'code') == null) continue;
    const o = {
      // Numéro de ligne Excel d'origine, affiché dans le contrôle qualité pour retrouver la ligne.
      _l: i + 1,
      code: numN(g(r, 'code')), libcat: cleanTxt(g(r, 'libcat')) || 'Non renseigné',
      evalPlus: num(g(r, 'evalPlus')), evalMoins: num(g(r, 'evalMoins')), rcie: num(g(r, 'rcie')),
      cn: num(g(r, 'cn')), cb: num(g(r, 'cb')),
      banque: cleanTxt(g(r, 'banque')), dDecl: toDay(g(r, 'dDecl')), dSaisie: toDay(g(r, 'dSaisie')),
      dSurv: toDay(g(r, 'dSurv')), dSort: toDay(g(r, 'dSort')), sort: cleanTxt(g(r, 'sort')) || 'Non renseigné',
      nature: cleanLib(g(r, 'nature')), motif: cleanTxt(g(r, 'motif')), entreprise: cleanTxt(g(r, 'entreprise')),
      dNaiss: toDay(g(r, 'dNaiss')), dEffet: toDay(g(r, 'dEffet')), dEch: toDay(g(r, 'dEch')),
      capDeces: numN(g(r, 'capDeces')), primeDeces: numN(g(r, 'primeDeces')), capPE: numN(g(r, 'capPE')), primePE: numN(g(r, 'primePE')),
      ageF: numN(g(r, 'ageF')), dureeF: numN(g(r, 'dureeF')), dureeCtrF: numN(g(r, 'dureeCtrF')),
      // Numéro de classe extrait du texte « Classe 3 ».
      classeF: (() => { const v = g(r, 'classeF'); const m = String(v ?? '').match(/(\d+)/); return m ? +m[1] : null; })(),
      nom: cleanTxt(g(r, 'nom')), inter: cleanTxt(g(r, 'inter')), numSin: g(r, 'numSin'), police: g(r, 'police'), exercice: numN(g(r, 'exercice'))
    };
    // Noms de banque mis en majuscules pour éviter les doublons (« Orabank » et « ORABANK »).
    if (o.banque) o.banque = o.banque.toUpperCase();
    rows.push(o);
  }
  // Si l'en-tête ne donne pas l'arrêté, on retient la dernière date de saisie.
  if (arrete == null) { // à défaut : dernière date de saisie
    let mx = null; for (const r of rows) if (r.dSaisie != null && (mx == null || r.dSaisie > mx)) mx = r.dSaisie;
    arrete = mx;
  }
  // Indique si le fichier contient déjà les colonnes calculées (durée, classe).
  const hasCalc = idx.dureeF != null && idx.classeF != null;
  return { rows, arrete, hasCalc, idx, cols: header.length, sheet: det.sheet, colsFound: Object.keys(idx) };
}

/* ==========================================================================
 * BLOC 2.7 — LECTURE DU FICHIER RATIO SINISTRES / PRIMES
 * --------------------------------------------------------------------------
 * Repère les colonnes par mot-clé (Banque, Sinistre, Chiffre d'affaires,
 * PM ouverture, PM clôture, S/P), puis lit une ligne par partenaire. La
 * ligne « Total » est mise à part ; la ligne « GE » correspond aux groupes
 * d'entreprises.
 * ========================================================================== */
function parseRatio(det) {
  const { aoa, h } = det;
  const k = aoa[h].map(nk);
  const find = f => k.findIndex(f);
  const iB = find(x => x.startsWith('banque')), iS = find(x => x.includes('sinistre')), iC = find(x => x.includes('chiffre')),
    iO = find(x => x.includes('ouverture')), iF = find(x => x.includes('cloture')), iR = find(x => x === 'sp');
  if ([iB, iS, iC, iO, iF].some(i => i < 0)) throw new Error('Structure du fichier S/P non reconnue (colonnes Banques, Sinistres, Chiffre d\'affaires, PM ouverture, PM clôture attendues).');
  const rows = []; let total = null;
  for (let i = h + 1; i < aoa.length; i++) {
    const r = aoa[i] || []; const name = cleanTxt(r[iB]); if (!name) continue;
    const o = { banque: name.toUpperCase(), sin: num(r[iS]), ca: num(r[iC]), pmo: num(r[iO]), pmc: num(r[iF]), spFile: iR >= 0 ? numN(r[iR]) : null };
    const kk = nk(name);
    // La ligne Total sert de contrôle ; le total est recalculé par l'outil.
    if (kk.startsWith('total')) { total = o; continue; }
    o.ge = kk === 'ge' || kk.includes('groupe');
    rows.push(o);
  }
  return { rows, total, sheet: det.sheet };
}

/* ==========================================================================
 * FICHIER 3/7 — MOTEUR DE CALCUL ACTUARIEL (03_compute.js)
 * --------------------------------------------------------------------------
 * Cœur de l'outil : reproduit, en JavaScript, les calculs du programme
 * R Markdown d'origine (segmentation de la base, tableaux par banque, par
 * nature, par ancienneté, perte d'emploi, coassurance, S/P, capitalisation)
 * et y ajoute les délais de gestion, la matrice ancienneté × banque, le
 * taux de précocité, les alertes et le contrôle qualité.
 *
 * Les résultats ont été vérifiés sur l'arrêté de septembre 2026 : ils
 * retombent exactement sur les chiffres du rapport R (845 dossiers, 34
 * réévalués, 425 recours de coassurance, 330 clôturés, 104 dossiers du
 * mois, S/P global de 57,6 %).
 *
 * SÉCURITÉ : tous les calculs ont lieu dans la mémoire du navigateur.
 * Les résultats (tableaux, graphiques, textes) restent dans l'onglet ouvert
 * jusqu'à son export volontaire par l'utilisateur.
 * ========================================================================== */
/* ==========================================================================
 * BLOC 3.1 — STRUCTURES DE TABLEAUX ET DE GRAPHIQUES
 * --------------------------------------------------------------------------
 * Chaque résultat est décrit une seule fois sous forme d'objet « tableau »
 * (T) ou « graphique » (C). Le même objet sert ensuite à l'affichage à
 * l'écran, au rapport PDF, au Word, à l'Excel et à l'export en image : les
 * chiffres sont donc identiques partout.
 * Types de colonnes : txt (texte), int (entier), xof (montant), pct
 * (pourcentage), num0 / num1 (nombre à 0 ou 1 décimale), ratio (S/P),
 * days (jours).
 * ========================================================================== */
// Mise en forme d'une cellule selon le type de sa colonne.
function fmtCell(v, t) {
  if (v == null || (typeof v === 'number' && isNaN(v))) return '–';
  switch (t) {
    case 'int': return fInt(v);
    case 'xof': return fInt(v);
    case 'pct': return fPct(v);
    case 'num0': return fNum(v, 0);
    case 'num1': return fNum(v, 1);
    case 'ratio': return fPct(v, 1);
    case 'days': return fNum(v, 0) + ' j';
    default: return String(v);
  }
}
// Vrai si la colonne est numérique (alignée à droite).
const isNumT = t => t && t !== 'txt';
// Fabrique un objet tableau : identifiant, titre, colonnes, lignes et options
// (ligne de total, source, note, carte de chaleur, orientation paysage).
function T(id, title, cols, rows, o = {}) { return Object.assign({ id, kind: 'table', title, cols, rows, total: null, note: '', source: '' }, o); }
// Fabrique un objet graphique : type (bar, hbar), libellés, séries de valeurs, unité.
function C(id, title, type, labels, series, o = {}) { return Object.assign({ id, kind: 'chart', title, type, labels, series, unit: 'int' }, o); }

/* ==========================================================================
 * BLOC 3.2 — AGRÉGAT « NOMBRE / MONTANT »
 * --------------------------------------------------------------------------
 * Brique réutilisée par la plupart des tableaux : pour chaque modalité
 * (banque, nature, sort…), nombre de dossiers, part en nombre, charge
 * nette, part en montant et coût moyen. Équivalent de group_by() puis
 * summarise(n(), sum(Charge_Nette)) en R.
 * ========================================================================== */
function aggNM(rows, keyFn, sortFn) {
  const g = groupBy(rows, keyFn);
  // N = nombre total de dossiers, M = charge nette totale du périmètre.
  const N = rows.length, M = sum(rows, r => r.cn);
  // Pour chaque groupe : n (nombre), pn (part en nombre), m (montant), rs (lignes du groupe).
  let out = [...g.entries()].map(([k, rs]) => ({ k, n: rs.length, pn: ratio(rs.length, N), m: sum(rs, r => r.cn), rs }));
  // pm = part en montant, cm = coût moyen par dossier.
  out.forEach(o => { o.pm = ratio(o.m, M); o.cm = ratio(o.m, o.n); });
  // Tri alphabétique par défaut (comme R), sauf si un autre tri est demandé.
  out.sort(sortFn || ((a, b) => sortAlpha(a.k, b.k)));
  return { list: out, N, M };
}
// Tri par montant décroissant.
const byMontant = (a, b) => b.m - a.m;
// Tri par nombre décroissant (puis par montant).
const byNombre = (a, b) => b.n - a.n || b.m - a.m;

/* ==========================================================================
 * BLOC 3.3 — FONCTION PRINCIPALE compute()
 * --------------------------------------------------------------------------
 * Entrées : D (bases lues au fichier 2), A (arrêté { y: année, m: mois }),
 * opts (chiffres N-1 saisis à l'import).
 * Sortie : R, qui regroupe tous les tableaux, graphiques, chiffres clés
 * (R.ctx, utilisés par la rédaction automatique) et alertes.
 * ========================================================================== */
function compute(D, A, opts = {}) {
  const R = { tables: {}, charts: {}, ctx: {}, alerts: [], quality: [], A };
  const lbl = monthLabel(A.y, A.m), moisNom = MOIS[A.m - 1];
  const CL = classLabels(); const NCL = CL.length;
  const all = D.deces.rows;
  // Source des âges et durées : colonnes du fichier si elles existent et si le paramètre le
  // prévoit.
  const useFile = P.calcSource === 'fichier' && D.deces.hasCalc;

  /* ========================================================================
   * BLOC 3.3.1 — VARIABLES DÉRIVÉES (ÂGE, ANCIENNETÉ, TRANCHE)
   * ------------------------------------------------------------------------
   * Équivalent de la fonction Reconstitution_Base du programme R. Calcul,
   * pour chaque ligne, de l'âge à la souscription, de l'ancienneté
   * du contrat à la survenance, de la durée du prêt et de la tranche
   * d'ancienneté. Les conventions ont été calées sur les colonnes déjà
   * présentes dans le fichier source.
   * ======================================================================== */
  for (const r of all) {
    // Âge à la souscription = années révolues à la date d'effet + 1 (convention constatée dans le
    // fichier).
    r.ageCalc = (r.dNaiss != null && r.dEffet != null) ? yearsBetween(r.dNaiss, r.dEffet) + 1 : null;
    // Ancienneté = nombre de mois entamés entre date d'effet et survenance (arrondi au mois
    // supérieur).
    r.dureeCalc = (r.dEffet != null && r.dSurv != null) ? Math.ceil((r.dSurv - r.dEffet) / MOIS_MOYEN - 1e-9) : null;
    // Durée du prêt = mois entre date d'effet et échéance (arrondi au plus proche).
    r.dureeCtrCalc = (r.dEffet != null && r.dEch != null) ? Math.round((r.dEch - r.dEffet) / MOIS_MOYEN) : null;
    // Tranche d'ancienneté calculée par l'outil.
    r.classeCalc = classOf(r.dureeCalc);
    // Choix de la source : colonnes du fichier (à défaut, recalcul) ou recalcul systématique.
    if (useFile) {
      r.age = r.ageF ?? r.ageCalc; r.duree = r.dureeF ?? r.dureeCalc; r.dureeCtr = r.dureeCtrF ?? r.dureeCtrCalc; r.classe = r.classeF ?? r.classeCalc;
    } else { r.age = r.ageCalc; r.duree = r.dureeCalc; r.dureeCtr = r.dureeCtrCalc; r.classe = r.classeCalc; }
    // Libellé de la tranche (« 13 à 24 mois »).
    r.classeLib = classLib(r.classe);
    // Année et mois de saisie (pour les tendances mensuelles).
    if (r.dSaisie != null) { const p = dParts(r.dSaisie); r.sy = p.y; r.sm = p.m; } else { r.sy = r.sm = null; }
    // Année et mois de déclaration.
    if (r.dDecl != null) { const p = dParts(r.dDecl); r.dy = p.y; r.dm = p.m; } else { r.dy = r.dm = null; }
    // Groupe de partenaires selon le code catégorie.
    r.part = partnerOf(r.code);
    // Repère les sinistres perte d'emploi.
    r.isPE = nk(r.nature).includes('perte');
  }

  /* ========================================================================
   * BLOC 3.3.2 — SEGMENTATION DE LA BASE (identique au programme R)
   * ------------------------------------------------------------------------
   * - base2   : décès emprunteur = base hors codes 210, 211, 212, 219
   * - fafape  : produits FAFAPE (codes 210, 211, 212)
   * - ge      : Prévoyance Entreprise (code 219)
   * - reeval  : dossiers réévalués = évaluation (-) non nulle
   * - reel    : nouveaux dossiers = évaluation (+) positive
   * - coass   : nouveaux dossiers avec recours compagnie estimé
   * - mois    : nouveaux dossiers saisis dans le mois de l'arrêté
   * - pe      : dossiers perte d'emploi du mois ; peAn : de l'exercice
   * ======================================================================== */
  const base2 = all.filter(r => !P.codesHors.includes(r.code));
  const fafape = all.filter(r => P.codesFafape.includes(r.code));
  const ge = all.filter(r => P.codesGE.includes(r.code));
  const reeval = base2.filter(r => r.evalMoins !== 0);
  const reel = base2.filter(r => r.evalPlus > 0);
  const coass = reel.filter(r => r.rcie > 0);
  const mois = reel.filter(r => r.sy === A.y && r.sm === A.m);
  const pe = mois.filter(r => r.isPE);
  const peAn = reel.filter(r => r.isPE);
  const S = R.seg = { all, base2, fafape, ge, reeval, reel, coass, mois, pe, peAn };
  // Chiffres clés de l'arrêté, réutilisés par les commentaires automatiques et le tableau de bord.
  const ctx = R.ctx;
  Object.assign(ctx, {
    lbl, moisNom, annee: A.y, nAll: all.length, mAll: sum(all, r => r.cn), n2: base2.length, m2: sum(base2, r => r.cn),
    nFafape: fafape.length, mFafape: sum(fafape, r => r.cn), nGE: ge.length, mGE: sum(ge, r => r.cn),
    nReeval: reeval.length, nReel: reel.length, mReel: sum(reel, r => r.cn), nCoass: coass.length, mCoass: sum(coass, r => r.rcie),
    nMois: mois.length, mMois: sum(mois, r => r.cn), nPE: pe.length, mPE: sum(pe, r => r.cn)
  });

  /* ========================================================================
   * BLOC 3.4 — PARTIE 1 DU RAPPORT : DOSSIERS TRAITÉS À L'ARRÊTÉ
   * ------------------------------------------------------------------------
   * Synthèse et évolution, réévaluations, coassurance, tendances de
   * déclaration et de traitement, sort des dossiers, dossiers du mois et
   * zoom perte d'emploi.
   * ======================================================================== */
  // Arrêtés précédents conservés dans l'historique (indicateurs agrégés uniquement, bloc 3.11).
  const hist = getHistory().filter(h => h.key < monthKey(A.y, A.m)).sort((a, b) => a.key < b.key ? -1 : 1);
  // Arrêté immédiatement précédent : sert à la comparaison avec le mois précédent (M-1).
  const prev = hist.filter(h => h.key < monthKey(A.y, A.m)).slice(-1)[0] || null;
  // Même mois de l'année précédente, s'il figure dans l'historique (comparaison N-1).
  const h1 = getHistory().find(h => h.key === monthKey(A.y - 1, A.m)) || null;
  ctx.prev = prev;
  // Les chiffres N-1 saisis à l'import sont prioritaires sur l'historique.
  ctx.n1 = (opts.n1 && (opts.n1.n || opts.n1.m)) ? { n: opts.n1.n || null, m: opts.n1.m || null, label: monthLabel(A.y - 1, A.m) }
    : h1 ? { n: h1.n2, m: h1.m2, label: h1.label } : null;
  // Évolution : 5 derniers arrêtés de l'historique + arrêté courant.
  const evo = hist.slice(-5).map(h => ({ l: h.label, n: h.n2, m: h.m2 })).concat([{ l: lbl, n: ctx.n2, m: ctx.m2 }]);
  R.charts.evolution = C('evolution', 'Évolution du nombre de dossiers sinistres traités (décès emprunteur)', 'bar', evo.map(e => e.l), [{ name: 'Dossiers traités', data: evo.map(e => e.n) }], { highlightLast: true });
  R.charts.evolutionM = C('evolutionM', 'Évolution de la charge sinistre (décès emprunteur, XOF)', 'bar', evo.map(e => e.l), [{ name: 'Charge nette', data: evo.map(e => e.m) }], { unit: 'xof', highlightLast: true });
  // Tableau de synthèse : décès emprunteur, FAFAPE, groupes d'entreprises et total.
  R.tables.synthese = T('synthese', 'Synthèse des dossiers sinistres traités à l\'arrêté', [
    { k: 'seg', l: 'Périmètre', t: 'txt' }, { k: 'n', l: 'Nombre de dossiers', t: 'int' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }],
    [{ seg: 'Décès emprunteur', n: ctx.n2, m: ctx.m2 }, { seg: 'Produits FAFAPE', n: ctx.nFafape, m: ctx.mFafape }, { seg: 'Groupes d\'entreprises (Prévoyance Entreprise)', n: ctx.nGE, m: ctx.mGE }],
    { total: { seg: 'Total produits décès', n: ctx.nAll, m: ctx.mAll }, source: 'Base sinistres décès' });

  // Dossiers réévalués par banque (réévaluations à la hausse, à la baisse, recours, charge nette).
  {
    const g = aggNM(reeval, r => r.banque || 'Non renseignée');
    const rows = g.list.map(o => ({ banque: o.k, n: o.n, ep: sum(o.rs, r => r.evalPlus), em: sum(o.rs, r => r.evalMoins), rc: sum(o.rs, r => r.rcie), m: o.m }));
    const tot = { banque: 'Total', n: reeval.length, ep: sum(reeval, r => r.evalPlus), em: sum(reeval, r => r.evalMoins), rc: sum(reeval, r => r.rcie), m: sum(reeval, r => r.cn) };
    R.tables.reeval = T('reeval', 'Dossiers réévalués par banque', [
      { k: 'banque', l: 'Banque', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'ep', l: 'Évaluations (+)', t: 'xof' },
      { k: 'em', l: 'Évaluations (-)', t: 'xof' }, { k: 'rc', l: 'Recours cie estimés', t: 'xof' }, { k: 'm', l: 'Charge nette', t: 'xof' }], rows,
      { total: tot, source: 'Dossiers décès emprunteur avec évaluation à la baisse sur la période', note: 'Montants en XOF.' });
    ctx.reeval = { rows: rows.slice().sort((a, b) => b.n - a.n || sortAlpha(a.banque, b.banque)), tot };
  }
  // Recours de coassurance par banque, en nombre et en montant.
  {
    const N = coass.length, M = ctx.mCoass;
    const g = groupBy(coass, r => r.banque || 'Non renseignée');
    const rows = [...g.entries()].map(([k, rs]) => ({ banque: k, n: rs.length, pn: rs.length / N, m: sum(rs, r => r.rcie), pm: sum(rs, r => r.rcie) / M })).sort((a, b) => sortAlpha(a.banque, b.banque));
    R.tables.coass = T('coass', 'Recours de coassurance reçus par banque', [
      { k: 'banque', l: 'Banque', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'pn', l: '% nombre', t: 'pct' },
      { k: 'm', l: 'Recours cie estimés (XOF)', t: 'xof' }, { k: 'pm', l: '% montant', t: 'pct' }], rows,
      { total: { banque: 'Total', n: N, pn: 1, m: M, pm: 1 }, source: 'Nouveaux dossiers décès emprunteur avec recours compagnie estimé' });
    ctx.coass = rows;
  }
  // Tendance de déclaration : détail mensuel pour l'année de l'arrêté, une ligne
  // par année pour les déclarations plus anciennes (tableau plus lisible).
  {
    const g = groupBy(reel, r => r.dy == null ? 'z' : r.dy < A.y ? String(r.dy) : monthKey(r.dy, r.dm));
    const rows = [...g.entries()].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([k, rs]) => {
      const r0 = rs[0]; return { an: r0.dy ?? '–', mois: r0.dy == null ? 'Non renseigné' : r0.dy < A.y ? 'Ensemble de l\'année' : cap(MOIS[r0.dm - 1]), n: rs.length, p: rs.length / reel.length, _k: k };
    });
    R.tables.declaration = T('declaration', 'Tendance de déclaration des nouveaux dossiers sinistres', [
      { k: 'an', l: 'Année de déclaration', t: 'txt' }, { k: 'mois', l: 'Mois de déclaration', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'p', l: '% du total', t: 'pct' }], rows,
      { total: { an: 'Total', mois: '', n: reel.length, p: 1 }, source: 'Nouveaux dossiers décès emprunteur (hors réévaluations)' });
    // Mois de l'année le plus chargé en déclarations (repris dans le commentaire).
    const top = rows.filter(r => r.an === A.y).sort((a, b) => b.n - a.n)[0];
    ctx.declTop = top; ctx.declAnnee = reel.filter(r => r.dy === A.y).length; ctx.declMois = reel.filter(r => r.dy === A.y && r.dm === A.m).length;
  }
  // Tendance de traitement : dossiers saisis chaque mois de l'année, cumul et variation mensuelle.
  {
    const rows = []; let cum = 0, prevN = null;
    for (let m = 1; m <= A.m; m++) {
      const n = reel.filter(r => r.sy === A.y && r.sm === m).length;
      cum += n; rows.push({ mois: cap(MOIS[m - 1]), n, cum, tx: prevN ? (n - prevN) / prevN : null }); prevN = n;
    }
    // Dossiers saisis lors d'exercices antérieurs (expliquent l'écart 766 / 775 du rapport R).
    const anter = reel.filter(r => r.sy != null && r.sy < A.y).length;
    R.tables.traitement = T('traitement', `Évolution des sinistres traités de janvier à ${moisNom} ${A.y}`, [
      { k: 'mois', l: 'Mois de traitement', t: 'txt' }, { k: 'n', l: 'Nombre traité', t: 'int' }, { k: 'cum', l: 'Cumul', t: 'int' }, { k: 'tx', l: 'Variation mensuelle', t: 'pct' }], rows,
      { total: { mois: 'Total', n: cum, cum: null, tx: null }, source: 'Nouveaux dossiers selon la date de saisie', note: anter ? `${anter} ${plural(anter, 'dossier')} ${plural(anter, 'saisi', 'saisis')} au cours d'exercices antérieurs ${anter > 1 ? 'ne sont' : "n'est"} pas ${anter > 1 ? 'repris' : 'repris'} dans ce tableau.` : '' });
    R.charts.traitement = C('traitement', `Nombre de dossiers traités par mois en ${A.y}`, 'bar', rows.map(r => r.mois), [{ name: 'Dossiers traités', data: rows.map(r => r.n) }], { highlightLast: true });
    const last = rows[rows.length - 1], pr = rows[rows.length - 2];
    ctx.trt = { cumAn: cum, anter, last, prev: pr, moy: cum / rows.length, max: rows.slice().sort((a, b) => b.n - a.n)[0] };
  }
  // Répartition par sort : clôturés, ouverts, autres.
  {
    const g = aggNM(reel, r => r.sort, byNombre);
    R.tables.sort = T('sort', 'Répartition des nouveaux dossiers par sort', [
      { k: 'k', l: 'Sort du sinistre', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'pn', l: '% nombre', t: 'pct' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'pm', l: '% montant', t: 'pct' }],
      g.list.map(o => ({ k: o.k, n: o.n, pn: o.pn, m: o.m, pm: o.pm })), { total: { k: 'Total', n: g.N, pn: 1, m: g.M, pm: 1 }, source: 'Nouveaux dossiers décès emprunteur' });
    ctx.sort = g;
  }
  // Dossiers du mois par nature (décès, perte d'emploi, invalidité), en nombre et en montant.
  {
    const g = aggNM(mois, r => r.nature, byNombre);
    R.tables.moisNature = T('moisNature', `Sinistres traités en ${moisNom} ${A.y} par nature`, [
      { k: 'k', l: 'Nature du sinistre', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'pn', l: '% nombre', t: 'pct' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'pm', l: '% montant', t: 'pct' }],
      g.list.map(o => ({ k: o.k, n: o.n, pn: o.pn, m: o.m, pm: o.pm })), { total: { k: 'Total', n: g.N, pn: 1, m: g.M, pm: 1 }, source: `Dossiers saisis en ${moisNom} ${A.y}` });
    R.charts.moisNature = C('moisNature', `Répartition des sinistres traités en ${moisNom} ${A.y} par nature`, 'hbar', g.list.map(o => o.k),
      [{ name: 'Part en nombre', data: g.list.map(o => o.pn) }, { name: 'Part en montant', data: g.list.map(o => o.pm) }], { unit: 'pct' });
    ctx.moisNature = g;
  }
  // Zoom perte d'emploi du mois : par motif, par entreprise de provenance et par banque.
  {
    const g = aggNM(pe, r => r.motif || 'Motif non renseigné', byNombre);
    R.tables.peMotif = T('peMotif', `Sinistres perte d'emploi du mois par motif`, [
      { k: 'k', l: 'Motif', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'pn', l: '% nombre', t: 'pct' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'pm', l: '% montant', t: 'pct' }],
      g.list.map(o => ({ k: o.k, n: o.n, pn: o.pn, m: o.m, pm: o.pm })), { total: { k: 'Total', n: g.N, pn: 1, m: g.M, pm: 1 }, source: `Perte d'emploi — dossiers saisis en ${moisNom} ${A.y}` });
    R.charts.peMotif = C('peMotif', `Sinistres perte d'emploi de ${moisNom} ${A.y} par motif (part en nombre)`, 'hbar', g.list.map(o => o.k), [{ name: 'Part en nombre', data: g.list.map(o => o.pn) }], { unit: 'pct' });
    ctx.peMotif = g;
    const ge2 = groupBy(pe, r => [r.entreprise || 'Non renseignée', r.motif || 'Non renseigné', r.classe ?? 99].join('|'));
    const rows = [...ge2.values()].map(rs => ({ ent: rs[0].entreprise || 'Non renseignée', motif: rs[0].motif || 'Non renseigné', cl: rs[0].classeLib, c: rs[0].classe ?? 99, n: rs.length, m: sum(rs, r => r.cn) }))
      .sort((a, b) => sortAlpha(a.ent, b.ent) || a.c - b.c);
    R.tables.peEntreprise = T('peEntreprise', `Sinistres perte d'emploi du mois par entreprise de provenance`, [
      { k: 'ent', l: 'Entreprise', t: 'txt' }, { k: 'motif', l: 'Motif', t: 'txt' }, { k: 'cl', l: 'Ancienneté du contrat', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }], rows,
      { total: { ent: 'Total', motif: '', cl: '', n: pe.length, m: ctx.mPE }, source: `Perte d'emploi — dossiers saisis en ${moisNom} ${A.y}` });
    const gb = groupBy(pe, r => [r.banque || 'Non renseignée', r.classe ?? 99].join('|'));
    const rowsB = [...gb.values()].map(rs => ({ banque: rs[0].banque || 'Non renseignée', cl: rs[0].classeLib, c: rs[0].classe ?? 99, n: rs.length, m: sum(rs, r => r.cn) }))
      .sort((a, b) => sortAlpha(a.banque, b.banque) || a.c - b.c);
    R.tables.peBanque = T('peBanque', `Sinistres perte d'emploi du mois par banque et ancienneté`, [
      { k: 'banque', l: 'Banque', t: 'txt' }, { k: 'cl', l: 'Ancienneté du contrat', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }], rowsB,
      { total: { banque: 'Total', cl: '', n: pe.length, m: ctx.mPE }, source: `Perte d'emploi — dossiers saisis en ${moisNom} ${A.y}` });
    // Sinistres perte d'emploi précoces (survenus dans les 12 premiers mois).
    const prec = pe.filter(r => r.classe != null && r.classe <= 3);
    // Éléments repris par le commentaire : dossiers ouverts, banques concernées, entreprises
    // récurrentes.
    ctx.pe = { rows, rowsB, prec, ouverts: pe.filter(r => nk(r.sort).startsWith('ouvert')).length, bankPrec: [...new Set(prec.map(r => r.banque))],
      entMulti: [...groupBy(pe, r => r.entreprise || '').entries()].filter(([k, v]) => k && v.length > 1).map(([k, v]) => ({ k, n: v.length, m: sum(v, r => r.cn) })).sort((a, b) => b.n - a.n),
      banqueMax: aggNM(pe, r => r.banque || 'Non renseignée', byMontant).list[0] };
  }

  /* ========================================================================
   * BLOC 3.5 — PARTIE 2 DU RAPPORT : SINISTRALITÉ DE L'EXERCICE
   * ------------------------------------------------------------------------
   * Analyses sur les nouveaux dossiers de l'année : banques, natures,
   * ancienneté, matrices, partenaires, groupes d'entreprises, S/P, délais.
   * ======================================================================== */
  // Distribution par banque : nombre, montant, coût moyen, durée avant sinistre, âge, durée du
  // prêt.
  {
    const g = aggNM(reel, r => r.banque || 'Non renseignée');
    const rows = g.list.map(o => ({ banque: o.k, n: o.n, pn: o.pn, m: o.m, pm: o.pm, cm: o.cm,
      dav: mean(o.rs, r => r.duree), age: mean(o.rs, r => r.age), dct: mean(o.rs, r => r.dureeCtr) }));
    R.tables.banque = T('banque', 'Distribution des sinistres par banque', [
      { k: 'banque', l: 'Banque', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'pn', l: '% nombre', t: 'pct' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'pm', l: '% montant', t: 'pct' },
      { k: 'cm', l: 'Coût moyen (XOF)', t: 'xof' }, { k: 'dav', l: 'Durée moy. avant sinistre (mois)', t: 'num0' }, { k: 'age', l: 'Âge moy. souscription', t: 'num0' }, { k: 'dct', l: 'Durée moy. du prêt (mois)', t: 'num0' }], rows,
      { total: { banque: 'Total', n: g.N, pn: 1, m: g.M, pm: 1, cm: g.M / g.N, dav: mean(reel, r => r.duree), age: mean(reel, r => r.age), dct: mean(reel, r => r.dureeCtr) }, source: `Nouveaux dossiers décès emprunteur traités en ${A.y}` });
    // Graphiques triés par montant décroissant pour la lisibilité.
    const sorted = g.list.slice().sort(byMontant);
    R.charts.banque = C('banque', 'Part de chaque banque en nombre et en montant de sinistres', 'hbar', sorted.map(o => o.k),
      [{ name: 'Part en nombre', data: sorted.map(o => o.pn) }, { name: 'Part en montant', data: sorted.map(o => o.pm) }], { unit: 'pct', tall: true });
    R.charts.banqueM = C('banqueM', 'Charge nette des sinistres par banque (XOF)', 'hbar', sorted.map(o => o.k), [{ name: 'Charge nette', data: sorted.map(o => o.m) }], { unit: 'xof', tall: true });
    ctx.banque = { rows, byM: sorted, byN: g.list.slice().sort(byNombre) };
  }
  // Distribution par nature de sinistre.
  {
    const g = aggNM(reel, r => r.nature, byNombre);
    R.tables.nature = T('nature', 'Distribution des sinistres par nature', [
      { k: 'k', l: 'Nature du sinistre', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'pn', l: '% nombre', t: 'pct' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'pm', l: '% montant', t: 'pct' }, { k: 'cm', l: 'Coût moyen (XOF)', t: 'xof' }],
      g.list.map(o => ({ k: o.k, n: o.n, pn: o.pn, m: o.m, pm: o.pm, cm: o.cm })), { total: { k: 'Total', n: g.N, pn: 1, m: g.M, pm: 1, cm: g.M / g.N }, source: `Nouveaux dossiers décès emprunteur traités en ${A.y}` });
    R.charts.nature = C('nature', 'Répartition des sinistres de l\'année par nature', 'hbar', g.list.map(o => o.k),
      [{ name: 'Part en nombre', data: g.list.map(o => o.pn) }, { name: 'Part en montant', data: g.list.map(o => o.pm) }], { unit: 'pct' });
    ctx.nature = g;
  }
  // Distribution par tranche d'ancienneté (précocité) avec parts cumulées,
  // puis âge, durée du prêt et montants moyens par tranche.
  {
    const N = reel.length, M = ctx.mReel; let cn = 0, cm = 0;
    const rows = [];
    for (let c = 1; c <= NCL; c++) {
      // Pour chaque tranche : nombre, montant et cumuls progressifs.
      const rs = reel.filter(r => r.classe === c); const n = rs.length, m = sum(rs, r => r.cn); cn += n; cm += m;
      rows.push({ c, cl: CL[c - 1], n, pn: n / N, cpn: cn / N, m, pm: m / M, cpm: cm / M, age: mean(rs, r => r.age), dct: mean(rs, r => r.dureeCtr), dav: mean(rs, r => r.duree),
        cmoy: ratio(m, n), prime: mean(rs, r => r.primeDeces), capital: mean(rs, r => r.capDeces) });
    }
    // Dossiers non classables (dates manquantes ou incohérentes), signalés à part.
    const nc = reel.filter(r => r.classe == null);
    if (nc.length) rows.push({ c: 99, cl: 'Non classé', n: nc.length, pn: nc.length / N, cpn: null, m: sum(nc, r => r.cn), pm: sum(nc, r => r.cn) / M, cpm: null });
    R.tables.classe = T('classe', 'Distribution des sinistres par classe', [
      { k: 'cl', l: 'Durée du contrat avant sinistre', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'pn', l: '% nombre', t: 'pct' }, { k: 'cpn', l: '% cumulé', t: 'pct' },
      { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'pm', l: '% montant', t: 'pct' }, { k: 'cpm', l: '% cumulé', t: 'pct' }], rows,
      { total: { cl: 'Total', n: N, pn: 1, cpn: null, m: M, pm: 1, cpm: null }, source: 'Durée écoulée entre la date d\'effet et la date de survenance' });
    const rc = rows.filter(r => r.c !== 99);
    R.charts.classe = C('classe', 'Répartition des sinistres par ancienneté du contrat à la survenance', 'bar', rc.map(r => r.cl),
      [{ name: 'Part en nombre', data: rc.map(r => r.pn) }, { name: 'Part en montant', data: rc.map(r => r.pm) }], { unit: 'pct' });
    R.tables.classeAge = T('classeAge', 'Âge à la souscription et durées par ancienneté du contrat', [
      { k: 'cl', l: 'Durée du contrat avant sinistre', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'age', l: 'Âge moyen à la souscription', t: 'num0' }, { k: 'dct', l: 'Durée moyenne du prêt (mois)', t: 'num0' }], rc,
      { total: { cl: 'Ensemble', n: N, age: mean(reel, r => r.age), dct: mean(reel, r => r.dureeCtr) }, source: 'Nouveaux dossiers décès emprunteur' });
    // Graphique 1 du tableau « Âge à la souscription et durées par ancienneté du contrat » : âge
    // moyen à la souscription par tranche.
    R.charts.classeAge = C('classeAge', 'Âge moyen à la souscription par ancienneté du contrat', 'bar', rc.map(r => r.cl), [{ name: 'Âge moyen (ans)', data: rc.map(r => r.age == null ? null : Math.round(r.age)) }], { unit: 'num0' });
    // Graphique 2 du même tableau : durée moyenne du prêt par tranche. Il est
    // distinct du graphique de l'âge car les deux mesures n'ont pas la même unité
    // (années et mois) : les réunir sur un même axe fausserait la lecture.
    R.charts.classeDuree = C('classeDuree', 'Durée moyenne du prêt par ancienneté du contrat (mois)', 'bar', rc.map(r => r.cl), [{ name: 'Durée moyenne du prêt (mois)', data: rc.map(r => r.dct == null ? null : Math.round(r.dct)) }], { unit: 'num0' });
    R.tables.classeMontant = T('classeMontant', 'Montants moyens par classe du contrat', [
      { k: 'cl', l: 'Durée du contrat avant sinistre', t: 'txt' }, { k: 'cmoy', l: 'Charge moyenne (XOF)', t: 'xof' }, { k: 'capital', l: 'Capital décès moyen (XOF)', t: 'xof' }, { k: 'prime', l: 'Prime décès moyenne (XOF)', t: 'xof' }], rc,
      { total: { cl: 'Ensemble', cmoy: M / N, capital: mean(reel, r => r.capDeces), prime: mean(reel, r => r.primeDeces) }, source: 'Nouveaux dossiers décès emprunteur' });
    R.charts.classeMontant = C('classeMontant', 'Charge moyenne et capital décès moyen par ancienneté du contrat (XOF)', 'bar', rc.map(r => r.cl),
      [{ name: 'Charge moyenne', data: rc.map(r => r.cmoy == null ? null : Math.round(r.cmoy)) }, { name: 'Capital décès moyen', data: rc.map(r => r.capital == null ? null : Math.round(r.capital)) }], { unit: 'xof' });
    ctx.classe = { rows: rc, nc: nc.length };
  }
  // Matrice banque × tranche d'ancienneté : part de chaque banque au sein de
  // chaque tranche (en nombre puis en montant), présentée en carte de chaleur.
  {
    const banks = [...new Set(reel.map(r => r.banque || 'Non renseignée'))].sort(sortAlpha);
    const mk = (val, title, id) => {
      const cols = [{ k: 'banque', l: 'Banque', t: 'txt' }].concat(CL.map((l, i) => ({ k: 'c' + (i + 1), l, t: 'pct' })));
      const totC = {}; for (let c = 1; c <= NCL; c++) totC[c] = val(reel.filter(r => r.classe === c));
      const rows = banks.map(b => { const o = { banque: b }; const rb = reel.filter(r => (r.banque || 'Non renseignée') === b); for (let c = 1; c <= NCL; c++) o['c' + c] = ratio(val(rb.filter(r => r.classe === c)), totC[c]); return o; });
      const tot = { banque: 'Total' }; for (let c = 1; c <= NCL; c++) tot['c' + c] = totC[c] ? 1 : null;
      return T(id, title, cols, rows, { total: tot, heat: true, source: 'Part de chaque banque au sein de chaque tranche d\'ancienneté', landscape: true });
    };
    R.tables.matN = mk(rs => rs.length, 'Répartition par banque au sein de chaque tranche d\'ancienneté (en nombre)', 'matN');
    R.tables.matM = mk(rs => sum(rs, r => r.cn), 'Répartition par banque au sein de chaque tranche d\'ancienneté (en montant)', 'matM');
    // Banque en tête dans chaque tranche (repris dans le commentaire).
    ctx.mat = CL.map((l, i) => {
      const c = i + 1; const rs = reel.filter(r => r.classe === c);
      const gn = aggNM(rs, r => r.banque || 'Non renseignée', byNombre).list, gm = aggNM(rs, r => r.banque || 'Non renseignée', byMontant).list;
      return { c, l, n: rs.length, topN: gn[0], topN2: gn[1], topM: gm[0] };
    });
    // Taux de précocité par banque : part des sinistres survenus dans les 12
    // premiers mois (indicateur d'anti-sélection à la souscription).
    const lim = P.bornes[2] != null ? 3 : 1;
    ctx.precoceBanque = banks.map(b => { const rb = reel.filter(r => (r.banque || 'Non renseignée') === b); const p = rb.filter(r => r.classe != null && r.classe <= lim).length; return { b, n: rb.length, p, t: ratio(p, rb.length) }; });
    R.tables.precoce = T('precoce', `Taux de sinistres précoces par banque (survenance dans les ${P.bornes[2] ?? P.bornes[0]} premiers mois)`, [
      { k: 'b', l: 'Banque', t: 'txt' }, { k: 'n', l: 'Nombre de sinistres', t: 'int' }, { k: 'p', l: 'Dont précoces', t: 'int' }, { k: 't', l: 'Taux de précocité', t: 'pct' }],
      ctx.precoceBanque.slice().sort((a, b) => (b.t ?? 0) - (a.t ?? 0)), { total: { b: 'Ensemble', n: reel.length, p: reel.filter(r => r.classe != null && r.classe <= lim).length, t: ratio(reel.filter(r => r.classe != null && r.classe <= lim).length, reel.length) }, source: 'Indicateur d\'anti-sélection potentielle à la souscription' });
  }
  // Matrice banque × nature : part de chaque banque au sein de chaque nature.
  {
    const nats = ctx.nature.list.map(o => o.k);
    const banks = [...new Set(reel.map(r => r.banque || 'Non renseignée'))].sort(sortAlpha);
    const mk = (val, title, id) => {
      const cols = [{ k: 'banque', l: 'Banque', t: 'txt' }].concat(nats.map((n, i) => ({ k: 'n' + i, l: n, t: 'pct' })));
      const tots = nats.map(n => val(reel.filter(r => r.nature === n)));
      const rows = banks.map(b => { const o = { banque: b }; nats.forEach((n, i) => o['n' + i] = ratio(val(reel.filter(r => r.nature === n && (r.banque || 'Non renseignée') === b)), tots[i])); return o; });
      const tot = { banque: 'Total' }; nats.forEach((n, i) => tot['n' + i] = 1);
      return T(id, title, cols, rows, { total: tot, heat: true, source: 'Part de chaque banque au sein de chaque nature de sinistre' });
    };
    R.tables.natBanqueN = mk(rs => rs.length, 'Répartition par banque au sein de chaque nature (en nombre)', 'natBanqueN');
    R.tables.natBanqueM = mk(rs => sum(rs, r => r.cn), 'Répartition par banque au sein de chaque nature (en montant)', 'natBanqueM');
    const gl = groupBy(reel, r => (r.banque || 'Non renseignée') + '|' + r.nature);
    const rows = [...gl.values()].map(rs => ({ banque: rs[0].banque || 'Non renseignée', nat: rs[0].nature, n: rs.length, m: sum(rs, r => r.cn), dav: mean(rs, r => r.duree), age: mean(rs, r => r.age) }))
      .sort((a, b) => sortAlpha(a.banque, b.banque) || sortAlpha(a.nat, b.nat));
    R.tables.natBanque = T('natBanque', 'Détail des sinistres par banque et par nature', [
      { k: 'banque', l: 'Banque', t: 'txt' }, { k: 'nat', l: 'Nature', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'dav', l: 'Durée moy. avant sinistre (mois)', t: 'num0' }, { k: 'age', l: 'Âge moy. souscription', t: 'num0' }], rows,
      { total: { banque: 'Total', nat: '', n: reel.length, m: ctx.mReel, dav: mean(reel, r => r.duree), age: mean(reel, r => r.age) }, source: `Nouveaux dossiers décès emprunteur traités en ${A.y}` });
    ctx.natBanque = nats.map(n => { const rs = reel.filter(r => r.nature === n); return { n, N: rs.length, M: sum(rs, r => r.cn), byN: aggNM(rs, r => r.banque || 'Non renseignée', byNombre).list, byM: aggNM(rs, r => r.banque || 'Non renseignée', byMontant).list }; });
  }
  // Groupes de partenaires (bancaire, bureau direct, assureur) puis croisement avec l'ancienneté.
  {
    const g = aggNM(reel, r => r.part, byNombre);
    const rows = g.list.map(o => ({ k: o.k, n: o.n, pn: o.pn, m: o.m, pm: o.pm, cm: o.cm, age: mean(o.rs, r => r.age), dct: mean(o.rs, r => r.dureeCtr), prime: mean(o.rs, r => r.primeDeces), capital: mean(o.rs, r => r.capDeces) }));
    R.tables.partenaire = T('partenaire', 'Sinistres par groupe de partenaires', [
      { k: 'k', l: 'Groupe de partenaires', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'pn', l: '% nombre', t: 'pct' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'pm', l: '% montant', t: 'pct' },
      { k: 'age', l: 'Âge moyen', t: 'num0' }, { k: 'dct', l: 'Durée moy. prêt (mois)', t: 'num0' }, { k: 'prime', l: 'Prime décès moy. (XOF)', t: 'xof' }, { k: 'capital', l: 'Capital décès moy. (XOF)', t: 'xof' }], rows,
      { total: { k: 'Total', n: g.N, pn: 1, m: g.M, pm: 1, age: mean(reel, r => r.age), dct: mean(reel, r => r.dureeCtr), prime: mean(reel, r => r.primeDeces), capital: mean(reel, r => r.capDeces) }, source: 'Codes catégories regroupés selon le paramétrage', landscape: true });
    const rowsC = [];
    for (const o of g.list) for (let c = 1; c <= NCL; c++) {
      const rs = o.rs.filter(r => r.classe === c); if (!rs.length) continue;
      rowsC.push({ k: o.k, cl: CL[c - 1], n: rs.length, m: sum(rs, r => r.cn), pn: rs.length / o.n, pm: sum(rs, r => r.cn) / o.m });
    }
    R.tables.partenaireClasse = T('partenaireClasse', 'Sinistres par groupe de partenaires et ancienneté du contrat', [
      { k: 'k', l: 'Groupe de partenaires', t: 'txt' }, { k: 'cl', l: 'Durée du contrat avant sinistre', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'pn', l: '% nombre (groupe)', t: 'pct' }, { k: 'pm', l: '% montant (groupe)', t: 'pct' }], rowsC,
      { total: { k: 'Total', cl: '', n: g.N, m: g.M, pn: null, pm: null }, source: 'Parts calculées au sein de chaque groupe de partenaires' });
    ctx.part = rows;
  }
  // Groupes d'entreprises (Prévoyance Entreprise) : regroupement par la seule
  // colonne « Nom Assuré » de la base (choix validé avec GTA). Si cette colonne
  // est vide, les sinistres apparaissent sous « Non renseigné » et la source du
  // tableau le signale.
  {
    const hasNom = ge.some(r => r.nom);
    const key = r => r.nom || 'Non renseigné';
    const gl = groupBy(ge, r => key(r) + '|' + r.nature);
    const rows = [...gl.values()].map(rs => ({ nom: key(rs[0]), nat: rs[0].nature, n: rs.length, m: sum(rs, r => r.cn) })).sort((a, b) => b.m - a.m);
    R.tables.ge = T('ge', 'Sinistres des groupes d\'entreprises (Prévoyance Entreprise)', [
      { k: 'nom', l: 'Nom assuré', t: 'txt' }, { k: 'nat', l: 'Nature', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }], rows,
      { total: { nom: 'Total', nat: '', n: ge.length, m: ctx.mGE }, source: 'Codes catégories ' + P.codesGE.join(', ') + ' — regroupement par la colonne « Nom Assuré »' + (hasNom ? '' : ' (colonne non renseignée dans la base)') });
    ctx.geRows = rows; ctx.geNature = aggNM(ge, r => r.nature, byMontant);
  }
  /* ========================================================================
   * BLOC 3.6 — RATIO S/P PAR PARTENAIRE
   * ------------------------------------------------------------------------
   * S/P = sinistres nets / primes acquises, avec
   * primes acquises = chiffre d'affaires + PM d'ouverture - PM de clôture.
   * Le ratio est recalculé par l'outil, puis le montant des sinistres du
   * fichier S/P est rapproché de la base sinistres décès (écart signalé).
   * ======================================================================== */
  if (D.ratio) {
    // Charge nette de la base décès par banque (pour le rapprochement).
    const sinBase = new Map(); for (const r of base2) { const k = nk(r.banque); sinBase.set(k, (sinBase.get(k) || 0) + r.cn); }
    const rows = D.ratio.rows.map(o => {
      // Primes acquises puis ratio S/P.
      const pa = o.ca + o.pmo - o.pmc; const sp = ratio(o.sin, pa);
      const sb = o.ge ? ctx.mGE : (sinBase.get(nk(o.banque)) || 0);
      return { banque: o.ge ? 'Groupes d\'entreprises' : o.banque, ge: o.ge, sin: o.sin, ca: o.ca, pmo: o.pmo, pmc: o.pmc, pa, sp, sb, ecart: o.sin - sb, spFile: o.spFile,
        // Appréciation : Déficitaire (> 100 %), Vigilance (80 à 100 %), Conforme.
        statut: sp == null ? '–' : sp > P.seuilSP ? 'Déficitaire' : sp > P.seuilSPVigilance ? 'Vigilance' : 'Conforme' };
    });
    // Partenaires triés du S/P le plus élevé au plus faible ; groupes d'entreprises en dernier.
    const main = rows.filter(r => !r.ge).sort((a, b) => (b.sp ?? -1) - (a.sp ?? -1)), geR = rows.filter(r => r.ge);
    const all2 = main.concat(geR);
    // Total général recalculé (et non repris du fichier).
    const t = { banque: 'Total général', sin: sum(all2, r => r.sin), ca: sum(all2, r => r.ca), pmo: sum(all2, r => r.pmo), pmc: sum(all2, r => r.pmc) };
    t.pa = t.ca + t.pmo - t.pmc; t.sp = ratio(t.sin, t.pa); t.statut = t.sp > P.seuilSP ? 'Déficitaire' : t.sp > P.seuilSPVigilance ? 'Vigilance' : 'Conforme';
    R.tables.sp = T('sp', 'Ratio de sinistralité (S/P) par partenaire', [
      { k: 'banque', l: 'Partenaire', t: 'txt' }, { k: 'sin', l: 'Sinistres nets', t: 'xof' }, { k: 'ca', l: 'Chiffre d\'affaires décès', t: 'xof' }, { k: 'pmo', l: 'PM ouverture', t: 'xof' }, { k: 'pmc', l: 'PM clôture', t: 'xof' },
      { k: 'pa', l: 'Primes acquises', t: 'xof' }, { k: 'sp', l: 'S/P', t: 'ratio' }, { k: 'statut', l: 'Appréciation', t: 'txt' }], all2,
      { total: t, source: 'S/P = Sinistres nets / (Chiffre d\'affaires + PM ouverture − PM clôture). Montants en XOF.', landscape: true, status: 'statut' });
    R.charts.sp = C('sp', 'Ratio S/P par partenaire', 'hbar', all2.filter(r => r.sp != null).map(r => r.banque), [{ name: 'S/P', data: all2.filter(r => r.sp != null).map(r => r.sp) }],
      { unit: 'ratio', threshold: P.seuilSP, statusColors: true, tall: true });
    // Rapprochement : seuls les partenaires présentant un écart d'au moins 1 XOF sont listés.
    const rec = rows.map(r => ({ banque: r.banque, sin: r.sin, sb: r.sb, ecart: r.ecart })).filter(r => Math.abs(r.ecart) >= 1);
    R.tables.rapprochement = T('rapprochement', 'Rapprochement des sinistres : fichier S/P et base sinistres décès', [
      { k: 'banque', l: 'Partenaire', t: 'txt' }, { k: 'sin', l: 'Fichier S/P', t: 'xof' }, { k: 'sb', l: 'Base sinistres', t: 'xof' }, { k: 'ecart', l: 'Écart', t: 'xof' }], rec,
      { source: 'Seuls les partenaires présentant un écart sont listés.' });
    ctx.sp = { rows: main, ge: geR[0], t, deficit: main.filter(r => r.sp > P.seuilSP), vigil: main.filter(r => r.sp > P.seuilSPVigilance && r.sp <= P.seuilSP), rec };
  }
  /* ========================================================================
   * BLOC 3.7 — DÉLAIS DE GESTION (indicateur ajouté)
   * ------------------------------------------------------------------------
   * Survenance → déclaration, déclaration → saisie, saisie → clôture et
   * survenance → clôture, en jours : nombre, moyenne, médiane, 9e décile.
   * Les délais négatifs (dates incohérentes) sont exclus.
   * ======================================================================== */
  {
    const st = (arr) => ({ n: arr.length, moy: mean(arr, x => x), med: median(arr), p90: quantile(arr, .9) });
    const d1 = reel.filter(r => r.dSurv != null && r.dDecl != null).map(r => r.dDecl - r.dSurv).filter(x => x >= 0);
    const d2 = reel.filter(r => r.dDecl != null && r.dSaisie != null).map(r => r.dSaisie - r.dDecl).filter(x => x >= 0);
    const clo = reel.filter(r => nk(r.sort).startsWith('clotur'));
    const d3 = clo.filter(r => r.dSaisie != null && r.dSort != null).map(r => r.dSort - r.dSaisie).filter(x => x >= 0);
    const d4 = clo.filter(r => r.dSurv != null && r.dSort != null).map(r => r.dSort - r.dSurv).filter(x => x >= 0);
    const rows = [{ e: 'Survenance → déclaration', ...st(d1) }, { e: 'Déclaration → saisie', ...st(d2) }, { e: 'Saisie → clôture (dossiers clôturés)', ...st(d3) }, { e: 'Survenance → clôture (dossiers clôturés)', ...st(d4) }];
    R.tables.delais = T('delais', 'Délais de gestion des sinistres (en jours)', [
      { k: 'e', l: 'Étape', t: 'txt' }, { k: 'n', l: 'Dossiers', t: 'int' }, { k: 'moy', l: 'Moyenne', t: 'days' }, { k: 'med', l: 'Médiane', t: 'days' }, { k: 'p90', l: '9e décile', t: 'days' }], rows,
      { source: 'Nouveaux dossiers décès emprunteur ; délais négatifs exclus (voir contrôle qualité)' });
    R.charts.delais = C('delais', 'Délais médians de gestion (jours)', 'hbar', rows.map(r => r.e), [{ name: 'Délai médian', data: rows.map(r => r.med == null ? null : Math.round(r.med)) }], { unit: 'days' });
    // Délais médians par banque.
    const banks = [...new Set(reel.map(r => r.banque || 'Non renseignée'))].sort(sortAlpha);
    const rowsB = banks.map(b => {
      const rb = reel.filter(r => (r.banque || 'Non renseignée') === b);
      return { b, n: rb.length,
        d1: median(rb.filter(r => r.dSurv != null && r.dDecl != null).map(r => r.dDecl - r.dSurv).filter(x => x >= 0)),
        d2: median(rb.filter(r => r.dDecl != null && r.dSaisie != null).map(r => r.dSaisie - r.dDecl).filter(x => x >= 0)),
        d3: median(rb.filter(r => nk(r.sort).startsWith('clotur') && r.dSaisie != null && r.dSort != null).map(r => r.dSort - r.dSaisie).filter(x => x >= 0)) };
    });
    R.tables.delaisBanque = T('delaisBanque', 'Délais médians de gestion par banque (en jours)', [
      { k: 'b', l: 'Banque', t: 'txt' }, { k: 'n', l: 'Dossiers', t: 'int' }, { k: 'd1', l: 'Survenance → déclaration', t: 'days' }, { k: 'd2', l: 'Déclaration → saisie', t: 'days' }, { k: 'd3', l: 'Saisie → clôture', t: 'days' }], rowsB,
      { total: { b: 'Ensemble', n: reel.length, d1: rows[0].med, d2: rows[1].med, d3: rows[2].med }, source: 'Médianes ; nouveaux dossiers décès emprunteur' });
    ctx.delais = { rows, rowsB };
  }
  /* ========================================================================
   * BLOC 3.8 — PARTIE 3 DU RAPPORT : CONTRATS DE CAPITALISATION
   * ------------------------------------------------------------------------
   * Prestations par nature (rachats, termes, décès…), par produit et
   * matrice produit × nature.
   * ======================================================================== */
  if (D.capi) {
    const cr = D.capi.rows;
    const g = aggNM(cr, r => r.nature, byMontant);
    R.tables.capiNature = T('capiNature', 'Prestations des contrats de capitalisation par nature', [
      { k: 'k', l: 'Nature de la prestation', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'pn', l: '% nombre', t: 'pct' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'pm', l: '% montant', t: 'pct' }, { k: 'cm', l: 'Montant moyen (XOF)', t: 'xof' }],
      g.list.map(o => ({ k: o.k, n: o.n, pn: o.pn, m: o.m, pm: o.pm, cm: o.cm })), { total: { k: 'Total', n: g.N, pn: 1, m: g.M, pm: 1, cm: g.M / g.N }, source: 'Base sinistres capitalisation' });
    R.charts.capiNature = C('capiNature', 'Prestations de capitalisation par nature', 'hbar', g.list.map(o => o.k),
      [{ name: 'Part en nombre', data: g.list.map(o => o.pn) }, { name: 'Part en montant', data: g.list.map(o => o.pm) }], { unit: 'pct' });
    const nats = g.list.map(o => o.k);
    const prods = aggNM(cr, r => r.libcat, byMontant).list;
    const mk = (val, title, id) => {
      const cols = [{ k: 'p', l: 'Produit', t: 'txt' }].concat(nats.map((n, i) => ({ k: 'n' + i, l: n, t: 'pct' })));
      const tots = nats.map(n => val(cr.filter(r => r.nature === n)));
      const rows = prods.map(o => { const x = { p: o.k }; nats.forEach((n, i) => x['n' + i] = ratio(val(o.rs.filter(r => r.nature === n)), tots[i])); return x; });
      const tot = { p: 'Total' }; nats.forEach((n, i) => tot['n' + i] = 1);
      return T(id, title, cols, rows, { total: tot, heat: true, source: 'Part de chaque produit au sein de chaque nature de prestation', landscape: true });
    };
    R.tables.capiMatN = mk(rs => rs.length, 'Répartition par produit au sein de chaque nature (en nombre)', 'capiMatN');
    R.tables.capiMatM = mk(rs => sum(rs, r => r.cn), 'Répartition par produit au sein de chaque nature (en montant)', 'capiMatM');
    R.tables.capiProduit = T('capiProduit', 'Prestations de capitalisation par produit', [
      { k: 'k', l: 'Produit', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'pn', l: '% nombre', t: 'pct' }, { k: 'm', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'pm', l: '% montant', t: 'pct' }],
      prods.map(o => ({ k: o.k, n: o.n, pn: o.pn, m: o.m, pm: o.pm })), { total: { k: 'Total', n: g.N, pn: 1, m: g.M, pm: 1 }, source: 'Base sinistres capitalisation' });
    R.charts.capiProduit = C('capiProduit', 'Charge des prestations de capitalisation par produit (XOF)', 'hbar', prods.map(o => o.k), [{ name: 'Charge nette', data: prods.map(o => o.m) }], { unit: 'xof', tall: true });
    ctx.capi = { g, nats: nats.map(n => { const rs = cr.filter(r => r.nature === n); return { n, N: rs.length, M: sum(rs, r => r.cn), byN: aggNM(rs, r => r.libcat, byNombre).list, byM: aggNM(rs, r => r.libcat, byMontant).list }; }) };
  }

  // Calcul des points d'attention (bloc 3.9) puis renvoi de l'ensemble des résultats.
  buildAlerts(R);
  return R;
}

/* ==========================================================================
 * BLOC 3.9 — POINTS D'ATTENTION (ALERTES)
 * --------------------------------------------------------------------------
 * Signaux affichés sur le tableau de bord, selon les seuils paramétrés :
 * S/P déficitaire ou en vigilance, écart de rapprochement, précocité
 * élevée, poids de la perte d'emploi, entreprises récurrentes, variation
 * mensuelle forte. Niveaux : crit (alerte), warn (vigilance), info.
 * ========================================================================== */
function buildAlerts(R) {
  const c = R.ctx, al = R.alerts;
  if (c.sp) {
    if (c.sp.deficit.length) al.push({ lvl: 'crit', t: `${c.sp.deficit.length} ${plural(c.sp.deficit.length, 'partenaire')} au-delà du seuil de S/P de ${fPct(P.seuilSP, 0)}`, m: c.sp.deficit.map(r => `${r.banque} (${fPct(r.sp, 0)})`).join(', ') + '.', go: 'analyses:sp' });
    if (c.sp.vigil.length) al.push({ lvl: 'warn', t: `${c.sp.vigil.length} ${plural(c.sp.vigil.length, 'partenaire')} en zone de vigilance (S/P entre ${fPct(P.seuilSPVigilance, 0)} et ${fPct(P.seuilSP, 0)})`, m: c.sp.vigil.map(r => `${r.banque} (${fPct(r.sp, 0)})`).join(', ') + '.', go: 'analyses:sp' });
    if (c.sp.rec.length) al.push({ lvl: 'warn', t: 'Écart entre le fichier S/P et la base sinistres', m: c.sp.rec.map(r => `${r.banque} : ${fInt(r.ecart)} XOF`).join(' ; ') + '. Le numérateur du S/P mérite d\'être rapproché.', go: 'qualite' });
  }
  // Banques à précocité élevée, avec un minimum de dossiers pour éviter les faux signaux.
  const pre = (c.precoceBanque || []).filter(o => o.n >= P.minDossiers && o.t > P.seuilPrecoce).sort((a, b) => b.t - a.t);
  if (pre.length) al.push({ lvl: 'warn', t: `Sinistralité précoce élevée (≤ ${P.bornes[2]} mois) chez ${pre.length} ${plural(pre.length, 'banque')}`, m: pre.map(o => `${o.b} : ${fPct(o.t, 0)} de ${o.n} dossiers`).join(' ; ') + '. Signal possible d\'anti-sélection à la souscription.', go: 'analyses:annee' });
  const peN = (c.nature?.list || []).find(o => nk(o.k).includes('perte'));
  if (peN && peN.pm > P.seuilPEMontant) al.push({ lvl: 'warn', t: `La perte d'emploi pèse ${fPct(peN.pm, 1)} de la charge de l'année`, m: `Garantie complémentaire plafonnée à ${fInt(P.plafondPE)} XOF ; ${fInt(peN.n)} dossiers pour ${fInt(peN.m)} XOF.`, go: 'analyses:pe' });
  // Entreprises à l'origine d'au moins deux sinistres perte d'emploi sur l'année.
  const entMulti = [...groupBy(R.seg.peAn.filter(r => r.entreprise), r => r.entreprise).entries()].filter(([k, v]) => v.length >= 2).sort((a, b) => b[1].length - a[1].length);
  if (entMulti.length) al.push({ lvl: 'info', t: `${entMulti.length} ${plural(entMulti.length, 'entreprise')} à l'origine de plusieurs sinistres perte d'emploi sur l'année`, m: entMulti.slice(0, 6).map(([k, v]) => `${k} (${v.length})`).join(', ') + (entMulti.length > 6 ? '…' : '.'), go: 'analyses:pe' });
  // Variation du nombre de dossiers par rapport à l'arrêté précédent.
  if (c.prev && c.prev.n2) {
    const v = (c.n2 - c.prev.n2) / c.prev.n2;
    if (Math.abs(v) > P.seuilVariation) al.push({ lvl: v > 0 ? 'warn' : 'info', t: `Variation de ${fPctS(v, 1)} du nombre de dossiers traités par rapport à ${c.prev.label}`, m: `${fInt(c.prev.n2)} dossiers à fin ${c.prev.label} contre ${fInt(c.n2)} à fin ${c.lbl}.`, go: 'dashboard' });
  }
}

/* ==========================================================================
 * BLOC 3.10 — CONTRÔLE QUALITÉ DES DONNÉES
 * --------------------------------------------------------------------------
 * 13 contrôles automatiques sur chaque ligne de la base décès. Pour chaque
 * anomalie : niveau, nombre de lignes, explication et liste des lignes
 * (numéro de ligne Excel, n° de sinistre, police, banque, dates) afin de
 * les retrouver dans le fichier source. La liste affichée est limitée
 * aux 500 premières lignes par contrôle.
 * ========================================================================== */
function qualityChecks(D, R) {
  const Q = [];
  const all = D.deces.rows, reel = R.seg.reel;
  // Colonnes affichées dans le détail d'une anomalie (sans nom d'assuré).
  const det = (rs) => rs.slice(0, 500).map(r => ({ l: r._l, sin: r.numSin ?? '–', pol: r.police ?? '–', code: r.code, banque: r.banque || '–', eff: fDate(r.dEffet), surv: fDate(r.dSurv), decl: fDate(r.dDecl), sais: fDate(r.dSaisie) }));
  const add = (lvl, label, rs, expl, scope) => Q.push({ lvl, label, n: rs.length, expl, scope, rows: det(rs) });
  const inReel = new Set(reel);
  // Précise si l'anomalie touche les nouveaux dossiers analysés dans le rapport.
  const split = (rs) => { const a = rs.filter(r => inReel.has(r)); return a.length ? `, dont ${a.length} dans les nouveaux dossiers analysés` : ' (aucun dans les nouveaux dossiers analysés)'; };
  let rs;
  // Contrôle 1 : sinistre survenu avant la date d'effet du contrat.
  rs = all.filter(r => r.dEffet != null && r.dSurv != null && r.dSurv < r.dEffet);
  add(rs.some(r => inReel.has(r)) ? 'crit' : 'warn', 'Survenance antérieure à la date d\'effet', rs, `Sinistre survenu avant le début de la garantie${split(rs)}. Catégories concernées : ${[...new Set(rs.map(r => r.code))].join(', ') || '–'}.` + (rs.some(r => r.classeF === P.bornes.length + 1) ? ' Ces dossiers sont classés dans la dernière tranche d\'ancienneté dans le fichier source.' : ''));
  // Contrôle 2 : date d'effet ou de survenance absente.
  rs = all.filter(r => r.dEffet == null || r.dSurv == null);
  add(rs.some(r => inReel.has(r)) ? 'crit' : 'warn', 'Date d\'effet ou de survenance manquante', rs, `L'ancienneté du contrat ne peut pas être déterminée${split(rs)}.`);
  // Contrôle 3 : date de naissance absente.
  rs = all.filter(r => r.dNaiss == null);
  add('warn', 'Date de naissance manquante', rs, `L'âge à la souscription ne peut pas être calculé${split(rs)}.`);
  // Contrôle 4 : déclaration antérieure à la survenance.
  rs = all.filter(r => r.dSurv != null && r.dDecl != null && r.dDecl < r.dSurv);
  add('warn', 'Déclaration antérieure à la survenance', rs, `Dates incohérentes${split(rs)}.`);
  // Contrôle 5 : saisie antérieure à la déclaration.
  rs = all.filter(r => r.dDecl != null && r.dSaisie != null && r.dSaisie < r.dDecl);
  add('info', 'Saisie antérieure à la déclaration', rs, `Délais de gestion négatifs exclus des statistiques de délais${split(rs)}.`);
  // Contrôles 6 à 8 : cohérence des colonnes calculées du fichier avec le recalcul de l'outil.
  if (D.deces.hasCalc) {
    rs = all.filter(r => r.dureeF != null && r.classeF != null && classOf(r.dureeF) !== r.classeF);
    add(rs.some(r => inReel.has(r)) ? 'warn' : 'info', 'Classe d\'ancienneté incohérente avec la durée du fichier', rs, `La colonne « Classe Sin » ne correspond pas à la colonne « Durée contrat avant sin » selon les bornes paramétrées${split(rs)}.`);
    rs = all.filter(r => r.dureeF != null && r.dureeCalc != null && r.dureeF !== r.dureeCalc);
    add('info', 'Durée avant sinistre : écart entre le fichier et le recalcul', rs, `Recalcul de l'outil : nombre de mois entamés entre la date d'effet et la survenance (jours / 30,42, arrondi au supérieur)${split(rs)}. Le rapport utilise ${P.calcSource === 'fichier' ? 'les colonnes du fichier' : 'le recalcul de l\'outil'} (modifiable dans les paramètres).`);
    rs = all.filter(r => r.ageF != null && r.ageCalc != null && r.ageF !== r.ageCalc);
    add('info', 'Âge à la souscription : écart entre le fichier et le recalcul', rs, `Recalcul de l'outil : âge en années révolues + 1 à la date d'effet${split(rs)}.`);
  }
  // Contrôle 9 : code catégorie non rattaché à un groupe de partenaires.
  const bad = all.filter(r => !P.codesHors.includes(r.code) && partnerOf(r.code) === 'Non affecté');
  add('warn', 'Code catégorie sans groupe de partenaires', bad, `Codes : ${[...new Set(bad.map(r => r.code))].join(', ') || '–'}. À affecter dans les paramètres.`);
  // Contrôle 10 : banque non renseignée.
  rs = R.seg.base2.filter(r => !r.banque);
  add('warn', 'Banque non renseignée', rs, `Dossiers décès emprunteur sans banque${split(rs)}.`);
  // Contrôle 11 : charge nette négative.
  rs = all.filter(r => r.cn < 0);
  add('info', 'Charge nette négative', rs, `Généralement liée aux réévaluations à la baisse${split(rs)}.`);
  // Contrôle 12 : numéro de sinistre présent sur plusieurs lignes.
  const cnt = groupBy(all.filter(r => r.numSin != null), r => r.numSin);
  rs = [...cnt.values()].filter(v => v.length > 1).flat();
  add('info', 'Numéro de sinistre présent sur plusieurs lignes', rs, 'Un même sinistre peut couvrir plusieurs contrats ; à vérifier en cas de doublon de saisie.');
  // Contrôle 13 : écart entre le fichier S/P et la base sinistres.
  if (R.ctx.sp && R.ctx.sp.rec.length) Q.push({ lvl: 'warn', label: 'Écart entre le fichier S/P et la base sinistres', n: R.ctx.sp.rec.length, expl: 'Le montant des sinistres du fichier S/P diffère de la charge nette de la base sinistres décès (hors FAFAPE) pour : ' + R.ctx.sp.rec.map(r => `${r.banque} (${fInt(r.ecart)} XOF)`).join(', ') + '.', rows: [], tableRef: 'rapprochement' });
  const lvlO = { crit: 0, warn: 1, info: 2 };
  // Tri : anomalies d'abord, par gravité puis par nombre de lignes.
  Q.sort((a, b) => (a.n === 0) - (b.n === 0) || lvlO[a.lvl] - lvlO[b.lvl] || b.n - a.n);
  return Q;
}

/* ==========================================================================
 * BLOC 3.11 — HISTORIQUE DES ARRÊTÉS
 * --------------------------------------------------------------------------
 * SÉCURITÉ : l'historique ne contient que des indicateurs AGRÉGÉS (nombre
 * de dossiers, charges totales, totaux par banque et par nature, S/P
 * global). Aucune ligne de sinistre, aucun nom, aucun numéro de police.
 * Il est conservé dans le stockage local du poste (bloc 1.6).
 * Juillet et août 2026 sont pré-remplis à partir du rapport précédent.
 * ========================================================================== */
function getHistory() { return store.get('history', [
  { key: '2026-07', label: 'Juillet 2026', y: 2026, m: 7, n2: 633, m2: null, src: 'manuel' },
  { key: '2026-08', label: 'Août 2026', y: 2026, m: 8, n2: 716, m2: 1326601823, src: 'manuel' }
]); }
// Enregistre l'historique trié par date d'arrêté.
function setHistory(h) { store.set('history', h.sort((a, b) => a.key < b.key ? -1 : 1)); }
// Photographie agrégée de l'arrêté courant, ajoutée à l'historique sur demande de l'utilisateur.
function snapshot(R) {
  const c = R.ctx, A = R.A;
  const pb = {}; for (const o of c.banque.rows) pb[o.banque] = { n: o.n, m: o.m };
  const pn = {}; for (const o of c.nature.list) pn[o.k] = { n: o.n, m: o.m };
  return { key: monthKey(A.y, A.m), label: monthLabel(A.y, A.m), y: A.y, m: A.m, src: 'outil', date: new Date().toISOString(),
    n2: c.n2, m2: c.m2, nAll: c.nAll, mAll: c.mAll, nReel: c.nReel, mReel: c.mReel, nMois: c.nMois, mMois: c.mMois, nReeval: c.nReeval, nCoass: c.nCoass, mCoass: c.mCoass,
    sp: c.sp ? c.sp.t.sp : null, precoce: ratio(R.seg.reel.filter(r => r.classe != null && r.classe <= 3).length, c.nReel), parBanque: pb, parNature: pn };
}

/* ==========================================================================
 * FICHIER 4/7 — RÉDACTION ASSISTÉE DES COMMENTAIRES (04_texts.js)
 * --------------------------------------------------------------------------
 * Rédige automatiquement, en français, les commentaires de chaque section
 * du rapport à partir des chiffres calculés (R.ctx). Chaque phrase
 * s'adapte aux résultats : hausse ou baisse, singulier ou pluriel, banque
 * en tête en nombre et en montant, présence ou non d'alertes.
 *
 * Ces textes sont des PROPOSITIONS : l'actuaire les relit et peut les
 * modifier dans l'écran Rapport avant tout export (fichier 7, bloc 7.9).
 * Le texte d'origine reste récupérable à tout moment.
 *
 * La rédaction se fait entièrement par règles écrites ci-dessous : aucun
 * service d'intelligence artificielle ni aucun serveur n'est sollicité,
 * et aucune donnée ne quitte le poste.
 * ========================================================================== */
/* ==========================================================================
 * BLOC 4.1 — FONCTIONS D'AIDE À LA RÉDACTION
 * ========================================================================== */
function variation(a, b) { if (a == null || b == null || !b) return null; return (a - b) / b; }
// Choisit le mot « hausse », « baisse » ou « stabilité » selon le signe de la variation.
function sensTxt(v, f = 'hausse', fb = 'baisse') { return v > 0 ? f : v < 0 ? fb : 'stabilité'; }
// Montant suivi de « XOF ».
const X = v => fInt(v) + NB + 'XOF';
// Pourcentage (raccourci de fPct).
const pc = (v, d = 1) => fPct(v, d);

/* ==========================================================================
 * BLOC 4.2 — GÉNÉRATION DE L'ENSEMBLE DES COMMENTAIRES
 * --------------------------------------------------------------------------
 * Renvoie un objet t dont chaque clé correspond à un paragraphe du rapport
 * (t.intro, t.synthese, t.reeval…). Les clés sont reprises par le plan du
 * rapport (fichier 6, bloc 6.1).
 * ========================================================================== */
function genTexts(R) {
  const c = R.ctx, A = R.A, t = {};
  // M = mois (« septembre »), Y = année, L = « septembre 2026 ».
  const M = c.moisNom, Y = A.y, L = `${M} ${Y}`;

  // Introduction : texte fixe du rapport d'origine, avec le mois de l'arrêté.
  t.intro = `Dans le cadre d'une gestion rigoureuse des engagements contractuels et de la maîtrise des charges auxquelles une compagnie d'assurance peut être confrontée, il est essentiel de procéder à une analyse approfondie des charges, notamment des montants des sinistres réglés et provisionnés sur une période donnée. L'analyse de divers indicateurs s'avère ainsi déterminante pour orienter efficacement les décisions stratégiques et garantir la viabilité et la stabilité des activités de l'entreprise.\n\nLe présent rapport, relatif à l'arrêté du mois de ${L}, a pour objectif de fournir, à travers une analyse statistique et actuarielle, des informations pertinentes sur la base sinistres, en mettant un accent particulier sur les produits décès emprunteur. Il couvre successivement les dossiers traités à l'arrêté, l'analyse globale de la sinistralité de l'exercice, le ratio de sinistralité par partenaire et les prestations des contrats de capitalisation.`;

  // Synthèse des dossiers traités, avec comparaison au mois précédent et à N-1 si disponibles.
  {
    let s = `À fin ${L}, ${fInt(c.n2)} dossiers sinistres relatifs aux produits décès emprunteur ont été traités, pour une charge nette de ${X(c.m2)}.`;
    if (c.prev && c.prev.n2) {
      const vn = variation(c.n2, c.prev.n2), vm = variation(c.m2, c.prev.m2);
      s += ` Par rapport à l'arrêté de ${c.prev.label}, le nombre de dossiers passe de ${fInt(c.prev.n2)} à ${fInt(c.n2)}, soit une ${sensTxt(vn)} de ${fPct(Math.abs(vn))}`;
      s += vm != null ? `, et la charge de ${X(c.prev.m2)} à ${X(c.m2)} (${fPctS(vm)}).` : '.';
    }
    s += ` À ces dossiers s'ajoutent ${fInt(c.nFafape)} ${plural(c.nFafape, 'dossier')} ${plural(c.nFafape, 'lié', 'liés')} aux produits FAFAPE et ${fInt(c.nGE)} ${plural(c.nGE, 'dossier')} ${plural(c.nGE, 'concernant', 'concernant')} les groupes d'entreprises, soit au total ${fInt(c.nAll)} dossiers sinistres liés aux produits décès, pour une charge globale de ${X(c.mAll)}.`;
    if (c.n1 && (c.n1.n || c.n1.m)) {
      const parts = [];
      if (c.n1.n) parts.push(`${fPctS(variation(c.n2, c.n1.n), 0)} en nombre de dossiers`);
      if (c.n1.m) parts.push(`${fPctS(variation(c.m2, c.n1.m), 0)} en montant de sinistres`);
      s += ` Comparée à la même période de l'année précédente (${c.n1.label}), l'évolution est de ${frList(parts)}.`;
    }
    s += ` Parmi les dossiers traités, ${fInt(c.nReeval)} ont fait l'objet d'une réévaluation et ${fInt(c.nCoass)} sont associés à des recours attendus des coassureurs ; les paragraphes suivants en donnent le détail.`;
    t.synthese = s;
  }
  // Dossiers réévalués : les 4 banques principales sont citées, les autres regroupées.
  {
    const r = c.reeval; const tot = r.tot;
    if (!c.nReeval) t.reeval = `Aucun dossier n'a fait l'objet d'une réévaluation à la baisse au cours de la période.`;
    else {
      const top = r.rows.slice(0, 4), rest = r.rows.slice(4);
      const lst = top.map(o => `${fInt(o.n)} pour ${o.banque}`);
      if (rest.length) lst.push(`${fInt(sum(rest, o => o.n))} pour les autres banques`);
      t.reeval = `Au cours de la période, ${fInt(c.nReeval)} dossiers ont été réévalués : ${frList(lst)}. Les réévaluations à la hausse s'élèvent à ${X(tot.ep)} et celles à la baisse à ${X(Math.abs(tot.em))}, soit un effet net de ${X(tot.ep + tot.em)} sur la charge sinistre. Les recours estimés auprès des coassureurs sur ces dossiers atteignent ${X(tot.rc)}.`;
    }
  }
  // Recours de coassurance : banque en tête en nombre et en montant.
  {
    const rows = c.coass.slice();
    if (!rows.length) t.coass = `Aucun recours de coassurance n'a été enregistré sur les nouveaux dossiers de la période.`;
    else {
      const byN = rows.slice().sort((a, b) => b.n - a.n), byM = rows.slice().sort((a, b) => b.m - a.m);
      let s = `Sur les ${fInt(c.nReel)} nouveaux dossiers, ${fInt(c.nCoass)} donnent lieu à un recours auprès des partenaires coassureurs, pour un montant estimé de ${X(c.mCoass)}. `;
      if (byN[0].banque === byM[0].banque) s += `${byN[0].banque} présente la plus forte proportion, tant en nombre (${pc(byN[0].pn)}) qu'en montant (${pc(byN[0].pm)})`;
      else s += `${byN[0].banque} présente la plus forte proportion en nombre (${pc(byN[0].pn)}) et ${byM[0].banque} en montant (${pc(byM[0].pm)})`;
      if (byN[1]) s += `, suivie par ${byN[1].banque} (${pc(byN[1].pn)} des dossiers).`; else s += '.';
      if (byN[0].pn > 0.5) s += ` Ce poids s'explique principalement par le volume important de souscriptions apportées par ${byN[0].banque}.`;
      t.coass = s;
    }
  }
  // Tendance de déclaration.
  {
    const d = c.declTop;
    t.declaration = d ? `Les nouveaux dossiers traités ont majoritairement été déclarés en ${d.mois.toLowerCase()} ${d.an} (${fInt(d.n)} dossiers, soit ${pc(d.p)}). Au total, ${pc(ratio(c.declAnnee, c.nReel))} des dossiers ont été déclarés au cours de l'exercice ${Y}, dont ${fInt(c.declMois)} au cours du mois de ${M}.` : '';
  }
  // Tendance de traitement : variation par rapport au mois précédent, moyenne et pic de l'année.
  {
    const x = c.trt; const last = x.last, pr = x.prev;
    let s = `Le tableau ci-dessus présente la répartition mensuelle des ${fInt(x.cumAn)} sinistres décès emprunteur saisis au cours de l'exercice ${Y}`;
    s += x.anter ? `, auxquels s'ajoutent ${fInt(x.anter)} ${plural(x.anter, 'dossier')} ${plural(x.anter, 'saisi', 'saisis')} au cours d'exercices antérieurs (${fInt(c.nReel)} nouveaux dossiers au total).` : '.';
    if (last) {
      s += ` En ${M}, ${fInt(last.n)} dossiers ont été traités`;
      if (pr && pr.n) { const v = (last.n - pr.n) / pr.n; s += v === 0 ? `, un niveau identique à celui du mois précédent.` : `, soit une ${sensTxt(v)} de ${fPct(Math.abs(v), 2)} par rapport au mois précédent (${fInt(pr.n)} dossiers).`; }
      else s += '.';
      s += ` La moyenne mensuelle depuis janvier s'établit à ${fNum(x.moy, 0)} dossiers, avec un pic en ${x.max.mois.toLowerCase()} (${fInt(x.max.n)} dossiers).`;
    }
    t.traitement = s;
  }
  // Sort des dossiers : clôturés, ouverts et autres situations.
  {
    const l = c.sort.list; const clo = l.find(o => nk(o.k).startsWith('clotur')), ouv = l.find(o => nk(o.k).startsWith('ouvert'));
    const autres = l.filter(o => o !== clo && o !== ouv);
    let s = `Sur l'ensemble des ${fInt(c.nReel)} nouveaux dossiers, ${fInt(clo?.n || 0)} sont clôturés (${pc(clo?.pn || 0)}).`;
    if (ouv) s += ` ${fInt(ouv.n)} dossiers restent ouverts (${pc(ouv.pn)}), pour une charge de ${X(ouv.m)} susceptible d'évoluer à la hausse comme à la baisse.`;
    if (autres.length) s += ` On relève également ${frList(autres.map(o => `${fInt(o.n)} ${plural(o.n, 'dossier')} « ${o.k.toLowerCase()} »`))}.`;
    t.sort = s;
  }
  // Dossiers du mois par nature, en nombre puis en montant.
  {
    const l = c.moisNature.list;
    t.moisNatureN = l.length ? `Sur les ${fInt(c.nMois)} sinistres réellement traités en ${M}, ${frList(l.map(o => `${pc(o.pn)} relèvent ${natDe(o.k)}`))}.` : `Aucun nouveau dossier n'a été saisi au cours du mois.`;
    const lm = l.slice().sort((a, b) => b.m - a.m);
    t.moisNatureM = l.length ? `En montant, pour une charge totale de ${X(c.mMois)}, ${frList(lm.map(o => `${pc(o.pm)} concernent ${natLe(o.k)}`))}.` : '';
  }
  // Perte d'emploi : motifs, entreprises récurrentes, dossiers ouverts, précocité, recommandation.
  {
    const g = c.peMotif, pe = c.pe;
    if (!c.nPE) { t.peMotif = `Aucun sinistre perte d'emploi n'a été traité au cours du mois.`; t.peEntreprise = ''; t.peBanque = ''; }
    else {
      const l = g.list;
      t.peMotif = `Pour ce mois, ${l[0].k.toLowerCase()} représente ${pc(l[0].pn)} des sinistres perte d'emploi` + (l.length > 1 ? `, suivi ${frList(l.slice(1).map(o => `de ${o.k.toLowerCase()} (${pc(o.pn)})`))}.` : '.');
      let s = `Le tableau ci-dessus détaille les ${fInt(c.nPE)} sinistres liés à la perte d'emploi, pour un montant total de ${X(c.mPE)}.`;
      if (pe.entMulti.length) s += ` ${frList(pe.entMulti.map(o => `${o.k} (${o.n} dossiers, ${X(o.m)})`))} ${pe.entMulti.length > 1 ? 'concentrent' : 'concentre'} plusieurs dossiers ce mois-ci.`;
      if (pe.ouverts) s += ` ${pe.ouverts === c.nPE ? 'Ces sinistres ne sont pas encore payés' : `${fInt(pe.ouverts)} de ces sinistres ne sont pas encore payés`} mais provisionnés au titre de l'exercice, ce qui augmente la charge sinistre de l'année.`;
      if (pe.prec.length) {
        const motifs = [...new Set(pe.prec.map(r => (r.motif || 'motif non renseigné').toLowerCase()))];
        s += ` En termes de précocité, ${fInt(pe.prec.length)} ${plural(pe.prec.length, 'dossier')} ${plural(pe.prec.length, 'est survenu', 'sont survenus')} dans les ${P.bornes[2]} premiers mois du contrat (${frList(motifs)}).`;
      }
      s += `\n\nÀ la lumière de ces observations, il serait prudent pour ${P.societe} de porter une attention particulière aux dossiers de souscription comportant la garantie perte d'emploi, ainsi qu'aux entreprises d'origine des souscripteurs. Une étude de la stabilité des entreprises de provenance serait souhaitable.`;
      t.peEntreprise = s;
      const bp = pe.bankPrec.filter(Boolean);
      t.peBanque = (bp.length ? `La survenance précoce (0 à ${P.bornes[2]} mois) concerne ${frList(bp)}.` : `Aucun sinistre perte d'emploi du mois n'est survenu dans les ${P.bornes[2]} premiers mois du contrat.`) + (pe.banqueMax ? ` ${pe.banqueMax.k} supporte la charge la plus élevée sur cette garantie (${X(pe.banqueMax.m)}, soit ${pc(pe.banqueMax.pm)}).` : '');
    }
  }
  // Exercice par banque : rang en nombre et en montant, poids des IMF, durées et âges moyens.
  {
    const b = c.banque; const n1 = b.byN[0], m1 = b.byM[0];
    let s = n1 === m1 || n1.k === m1.k ? `${n1.k} occupe la première place en nombre de dossiers et en montant de sinistres, avec des proportions respectives de ${pc(n1.pn, 0)} et ${pc(n1.pm, 0)}.` : `${n1.k} occupe la première place en nombre de dossiers (${pc(n1.pn, 0)}) et ${m1.k} en montant de sinistres (${pc(m1.pm, 0)}).`;
    if (n1.pn > 0.3) s += ` Ce niveau s'explique par une présence très importante des assurés de ${n1.k} dans le portefeuille.`;
    const n2 = b.byN[1]; if (n2) s += ` En deuxième position, ${n2.k} représente ${pc(n2.pn, 0)} des dossiers et ${pc(n2.pm, 0)} des montants.`;
    const imf = b.rows.find(o => nk(o.banque).includes('microfinance') || nk(o.banque) === 'imf');
    if (imf) s += ` Les institutions de microfinance retiennent l'attention avec ${pc(imf.pm, 0)} du montant des sinistres pour ${pc(imf.pn, 0)} des dossiers.`;
    t.banque = s;
    const top3 = b.byM.slice(0, 3); const s3 = sum(top3, o => o.m);
    t.banqueN = `Au titre de l'exercice ${Y}, le nombre de sinistres traités pour le compte de ${frList(b.byN.slice(0, 3).map(o => `${o.k} s'élève à ${fInt(o.n)} dossiers`))}.`;
    t.banqueM = `En ce qui concerne les montants, ${frList(top3.map(o => o.k))} occupent les trois premières positions, avec une charge cumulée de ${X(s3)}, soit ${pc(s3 / c.mReel, 0)} du total.` + (imf ? ` Le montant des sinistres des IMF reste non négligeable, à ${X(imf.m)}.` : '');
    const rows = b.rows.filter(o => o.n >= 3 && o.dav != null);
    const avg = mean(c.banque.rows.length ? R.seg.reel : [], r => r.duree);
    const under = rows.filter(o => o.dav < 24).sort((a, b) => a.dav - b.dav);
    t.dureeAvant = `La durée moyenne écoulée entre la prise d'effet du contrat et la survenance du sinistre est de ${fNum(avg, 0)} mois sur l'ensemble du portefeuille.` + (under.length ? ` Elle est inférieure à deux ans chez ${frList(under.map(o => `${o.banque} (${fNum(o.dav, 0)} mois)`))}.` : ` Elle est supérieure ou égale à deux ans pour l'ensemble des banques.`);
    const ages = rows.filter(o => o.age != null).sort((a, b) => a.age - b.age);
    if (ages.length) t.ageMoyen = `L'âge moyen des assurés à la souscription est de ${fNum(mean(R.seg.reel, r => r.age), 0)} ans ; il varie de ${fNum(ages[0].age, 0)} ans (${ages[0].banque}) à ${fNum(ages[ages.length - 1].age, 0)} ans (${ages[ages.length - 1].banque}).` + (ages.every(o => o.age < 60) ? ` De manière générale, l'âge moyen des assurés sinistrés est inférieur à 60 ans.` : '');
    const dct = rows.filter(o => o.dct != null).sort((a, b) => a.dct - b.dct);
    const short = dct.filter(o => o.dct < 60);
    if (dct.length) t.dureePret = `La durée moyenne des prêts adossés aux contrats sinistrés est de ${fNum(mean(R.seg.reel, r => r.dureeCtr), 0)} mois.` + (short.length ? ` Elle est inférieure à 60 mois chez ${frList(short.map(o => `${o.banque} (${fNum(o.dct, 0)} mois)`))}, les autres partenaires présentant une durée supérieure.` : ` Tous les partenaires présentent une durée moyenne supérieure à 60 mois.`);
  }
  // Exercice par nature.
  {
    const l = c.nature.list;
    t.natureN = `Dans le portefeuille global, ${frList(l.map(o => `${pc(o.pn)} des sinistres relèvent ${natDe(o.k)}`))}.`;
    const lm = l.slice().sort((a, b) => b.m - a.m);
    const pe = l.find(o => nk(o.k).includes('perte'));
    t.natureM = `En montant, ${frList(lm.map(o => `${pc(o.pm)} concernent ${natLe(o.k)}`))}.` + (pe && pe.pm > 0.15 ? ` Ce poids de la perte d'emploi doit retenir l'attention, s'agissant d'une garantie complémentaire dont le capital garanti est plafonné à ${X(P.plafondPE)}.` : '');
  }
  // Ancienneté du contrat : parts cumulées, banques en tête par tranche, âges et montants moyens.
  {
    const rows = c.classe.rows; const b = P.bornes;
    const cum = (k, lim) => sum(rows.filter(r => r.c <= lim), r => r[k]);
    const top = rows.slice().sort((a, b) => b.n - a.n)[0];
    t.classe = `En nombre, ${pc(cum('pn', 3), 0)} des sinistres surviennent dans les ${b[2]} premiers mois du contrat et ${pc(cum('pn', 4), 0)} dans les ${b[3]} premiers mois ; la tranche la plus représentée est celle de ${top.cl} (${pc(top.pn, 0)}). En montant, ${pc(cum('pm', 4), 0)} de la charge globale concerne des survenances de 0 à ${b[3]} mois, dont ${pc(cum('pm', 3), 0)} de 0 à ${b[2]} mois.` + (c.classe.nc ? ` ${fInt(c.classe.nc)} ${plural(c.classe.nc, 'dossier')} ne peuvent être classés faute de dates exploitables.` : '');
    const m = c.mat.filter(o => o.n);
    const early = m.filter(o => o.c <= 2);
    let s = '';
    if (early.length) s += `Sur les tranches les plus précoces (0 à ${b[1]} mois), ${frList(early.map(o => `${o.topN.k} présente la proportion la plus élevée sur ${o.l} (${pc(o.topN.pn, 0)})`))}.`;
    const later = m.filter(o => o.c > 2); const leaders = groupBy(later, o => o.topN.k);
    const lead = [...leaders.entries()].sort((a, b) => b[1].length - a[1].length)[0];
    if (lead) s += ` Sur les autres tranches, ${lead[0]} occupe la première place en nombre sur ${lead[1].length} des ${later.length} tranches.`;
    const lm = groupBy(m, o => o.topM.k); const leadM = [...lm.entries()].sort((a, b) => b[1].length - a[1].length)[0];
    if (leadM) s += ` En montant, ${leadM[0]} est en tête sur ${leadM[1].length} des ${m.length} tranches.`;
    t.matrice = s.trim();
    const ages = rows.filter(r => r.age != null); const amin = ages.slice().sort((a, b) => a.age - b.age);
    t.classeAge = ages.length ? `Les assurés sinistrés ont souscrit à un âge moyen compris entre ${fNum(amin[0].age, 0)} et ${fNum(amin[amin.length - 1].age, 0)} ans selon la tranche d'ancienneté. La tranche la plus sinistrée (${top.cl}) correspond à un âge moyen de ${fNum(top.age, 0)} ans, pour une durée moyenne de prêt de ${fNum(top.dct, 0)} mois.` : '';
    const cm = rows.filter(r => r.cmoy != null).sort((a, b) => b.cmoy - a.cmoy), cp = rows.filter(r => r.capital != null).sort((a, b) => b.capital - a.capital), pr = rows.filter(r => r.prime != null).sort((a, b) => b.prime - a.prime);
    const mm = rows.slice().sort((a, b) => b.m - a.m)[0];
    t.classeMontant = cm.length ? `La masse la plus importante des sinistres en montant concerne la tranche ${mm.cl} (${pc(mm.pm, 0)} de la charge). La charge moyenne par dossier est la plus élevée pour la tranche ${cm[0].cl} (${X(cm[0].cmoy)}).` + (cp.length ? ` Les capitaux décès moyens garantis les plus élevés se rencontrent sur la tranche ${cp[0].cl} (${X(cp[0].capital)})` + (pr.length ? `, et les primes moyennes les plus élevées sur la tranche ${pr[0].cl}.` : '.') : '') : '';
  }
  // Croisement nature × banque.
  {
    const parts = [];
    for (const o of c.natBanque) {
      if (!o.N) continue;
      if (nk(o.n).includes('perte')) {
        parts.push(`Pour la perte d'emploi, ${frList(o.byN.slice(0, 3).map(x => `${x.k} (${pc(x.pn, 0)})`))} concentrent la majorité des dossiers ; en montant, ${frList(o.byM.slice(0, 3).map(x => `${x.k} (${pc(x.pm, 0)})`))}.`);
      } else parts.push(`Pour ${natLe(o.n)}, ${o.byN[0].k} concentre ${pc(o.byN[0].pn, 0)} des dossiers` + (o.byN[1] ? `, devant ${o.byN[1].k} (${pc(o.byN[1].pn, 0)})` : '') + (o.byM[0].k !== o.byN[0].k ? ` ; en montant, ${o.byM[0].k} arrive en tête (${pc(o.byM[0].pm, 0)}).` : '.'));
    }
    t.natBanque = parts.join(' ');
  }
  // Groupes de partenaires : comparaison bureau direct / partenaires bancaires.
  {
    const p = c.part; const bk = p.find(o => nk(o.k).includes('bancaire')), bd = p.find(o => nk(o.k).includes('direct'));
    let s = p.length ? `${p[0].k} ${p[0].k.endsWith('s') ? 'représentent' : 'représente'} ${pc(p[0].pn, 0)} des sinistres en nombre et ${pc(p[0].pm, 0)} en montant.` : '';
    if (bk && bd) {
      const plusP = bd.prime > bk.prime, plusC = bd.capital > bk.capital;
      s += ` La comparaison entre le bureau direct et les partenaires bancaires montre qu'en moyenne, la prime décès est ${plusP ? 'plus élevée' : 'plus faible'} sur le direct (${X(bd.prime)} contre ${X(bk.prime)}) et le capital garanti ${plusC ? 'plus élevé' : 'plus faible'} (${X(bd.capital)} contre ${X(bk.capital)}).`;
      if (bk.n > bd.n) s += ` Pourtant, le nombre de sinistres réglés est nettement plus élevé pour les banques (${fInt(bk.n)} dossiers contre ${fInt(bd.n)}). Une meilleure maîtrise de la sinistralité des partenaires bancaires contribuerait donc directement à réduire la sinistralité du portefeuille décès.`;
    }
    t.partenaire = s;
  }
  // Groupes d'entreprises (Prévoyance Entreprise).
  {
    const g = c.ctx || c; const nat = c.geNature.list;
    t.ge = c.nGE ? `Les ${fInt(c.nGE)} sinistres des contrats Prévoyance Entreprise représentent une charge de ${X(c.mGE)}, répartie entre ${frList(nat.map(o => `${natLe(o.k)} (${fInt(o.n)} ${plural(o.n, 'dossier')}, ${X(o.m)})`))}.` + (c.geRows[0] && c.geRows[0].nom !== 'Non renseigné' ? ` Le principal contributeur est ${c.geRows[0].nom} avec ${X(c.geRows[0].m)}.` : '') : `Aucun sinistre groupe d'entreprises n'a été enregistré.`;
  }
  // Ratio S/P : niveau global, partenaires déficitaires et en vigilance.
  if (c.sp) {
    const s = c.sp;
    let x = `Le ratio de sinistralité global (sinistres nets rapportés aux primes acquises) s'établit à ${pc(s.t.sp)} à fin ${L}.`;
    if (s.deficit.length) x += ` ${s.deficit.length} ${plural(s.deficit.length, 'partenaire présente', 'partenaires présentent')} un ratio supérieur à ${pc(P.seuilSP, 0)}, ce qui signifie que les sinistres excèdent les primes acquises : ${frList(s.deficit.map(r => `${r.banque} (${pc(r.sp, 0)})`))}.`;
    if (s.vigil.length) x += ` ${frList(s.vigil.map(r => `${r.banque} (${pc(r.sp, 0)})`))} ${s.vigil.length > 1 ? 'se situent' : 'se situe'} en zone de vigilance.`;
    if (s.ge) x += ` Les groupes d'entreprises affichent un ratio de ${pc(s.ge.sp)}.`;
    t.sp = x;
  }
  // Délais de gestion.
  {
    const r = c.delais.rows;
    t.delais = `Le délai médian entre la survenance et la déclaration du sinistre est de ${fNum(r[0].med, 0)} jours (9e décile : ${fNum(r[0].p90, 0)} jours). La saisie intervient ensuite en ${fNum(r[1].med, 0)} jours en médiane après la déclaration.` + (r[2].n ? ` Pour les ${fInt(r[2].n)} dossiers clôturés, le délai médian entre la saisie et la clôture est de ${fNum(r[2].med, 0)} jours, et de ${fNum(r[3].med, 0)} jours entre la survenance et la clôture.` : '') + ` Le suivi de ces délais permet de mesurer la qualité de service rendue aux assurés et aux partenaires.`;
  }
  // Contrats de capitalisation : produits dominants par nature de prestation.
  if (c.capi) {
    const parts = [];
    const g = c.capi.g;
    parts.push(`Les prestations des contrats de capitalisation totalisent ${fInt(g.N)} dossiers pour une charge de ${X(g.M)}. ${g.list[0].k} constitue le premier poste en montant (${pc(g.list[0].pm, 0)}).`);
    for (const o of c.capi.nats) {
      if (o.N < 5) continue;
      parts.push(`${cap(natPour(o.n))}, ${frList(o.byN.slice(0, 4).map(x => `${x.k} (${pc(x.pn, 0)})`))} ${o.byN.length > 1 ? 'présentent' : 'présente'} le plus grand nombre de dossiers ; en montant, ${frList(o.byM.slice(0, 3).map(x => x.k))} ${o.byM.length > 1 ? 'dominent' : 'domine'}.`);
    }
    t.capi = parts.join('\n\n');
  }
  // Conclusion : hypothèses, partenaires à surveiller et recommandations.
  {
    let s = `L'analyse porte sur les sinistres de l'arrêté du mois de ${L} ; les commentaires et recommandations sont fondés sur ces résultats. Aucune projection du comportement futur de la sinistralité n'a été établie : les conclusions sont indicatives et visent à réduire les sinistres futurs, en partant du principe que la tendance observée pourrait se maintenir. Cette hypothèse repose sur celle d'une mortalité uniforme sur l'année (hypothèse actuarielle de tarification) et de déclarations uniformes et indépendantes (absence de saisonnalité).`;
    if (c.sp && c.sp.deficit.length) s += `\n\n${frList(c.sp.deficit.map(r => r.banque))} ${c.sp.deficit.length > 1 ? 'présentent' : 'présente'} un niveau de sinistralité élevé (S/P supérieur à ${pc(P.seuilSP, 0)}).`;
    const pre = (c.precoceBanque || []).filter(o => o.n >= P.minDossiers && o.t > P.seuilPrecoce).sort((a, b) => b.t - a.t);
    if (pre.length) s += ` Par ailleurs, la part des sinistres survenus dans les ${P.bornes[2]} premiers mois est élevée chez ${frList(pre.map(o => `${o.b} (${pc(o.t, 0)})`))}, ce qui peut traduire une sélection insuffisante des risques à la souscription.`;
    s += `\n\nIl est recommandé d'envisager une sensibilisation des gestionnaires des banques partenaires sur la sélection des dossiers, en particulier pour ceux comportant la garantie perte d'emploi, ainsi qu'un suivi rapproché des partenaires dont le ratio de sinistralité dépasse le seuil de rentabilité.`;
    t.conclusion = s;
  }
  return t;
}
/* ==========================================================================
 * BLOC 4.3 — ACCORDS GRAMMATICAUX DES NATURES DE SINISTRE
 * --------------------------------------------------------------------------
 * « du décès », « le décès », « pour les cas de décès »… selon la phrase.
 * ========================================================================== */
function natDe(k) { const n = nk(k); if (n === 'deces') return 'du décès'; if (n.includes('perte')) return "de la perte d'emploi"; if (n.includes('invalid')) return "de l'invalidité absolue"; return 'de « ' + k.toLowerCase() + ' »'; }
function natLe(k) { const n = nk(k); if (n === 'deces') return 'le décès'; if (n.includes('perte')) return "la perte d'emploi"; if (n.includes('invalid')) return "l'invalidité absolue"; return 'la nature « ' + k.toLowerCase() + ' »'; }
function natPour(k) { const n = nk(k); if (n === 'deces') return 'pour les cas de décès'; if (n.startsWith('rachatpartiel')) return 'concernant le rachat partiel'; if (n.startsWith('rachattotal')) return 'concernant le rachat total'; if (n.startsWith('terme')) return 'pour les contrats arrivés à terme'; return 'pour la nature « ' + k.toLowerCase() + ' »'; }

/* ==========================================================================
 * FICHIER 5/7 — GRAPHIQUES (05_charts.js)
 * --------------------------------------------------------------------------
 * Configuration commune de tous les graphiques, dessinés par la
 * bibliothèque Chart.js (intégrée au fichier, aucun chargement externe).
 * Le même réglage sert à l'écran (graphiques interactifs avec info-bulles)
 * et aux exports (images haute définition insérées dans le PDF et le Word).
 * ========================================================================== */
/* ==========================================================================
 * BLOC 5.1 — CHARTE GRAPHIQUE
 * --------------------------------------------------------------------------
 * Palette de couleurs ouverte par l'orange GTA, contrôlée pour rester
 * lisible par les personnes daltoniennes, et couleurs d'état réservées
 * au S/P (vert conforme, ambre vigilance, rouge déficitaire).
 * ========================================================================== */
const PAL = ['#e07000', '#2f6fb0', '#1a9e86', '#a0522d', '#9b59b6', '#b38f00', '#d9466b', '#5f7d2a'];
const ST = { ok: '#2E7D32', warn: '#C77700', crit: '#B3261E' };
// Police des graphiques (celle de Windows en priorité).
const FONT_UI = '"Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif';
// Indique si Chart.js a déjà été configuré (évite de le faire deux fois).
let chartJsReady = false;
// Réglages globaux de Chart.js : extension d'étiquettes de valeurs, police, couleur du texte.
function initChartJs() {
  if (chartJsReady || !window.Chart) return;
  Chart.register(ChartDataLabels);
  Chart.defaults.font.family = FONT_UI;
  Chart.defaults.color = '#5c534c';
  Chart.defaults.plugins.datalabels.display = false;
  chartJsReady = true;
}
/* ==========================================================================
 * BLOC 5.2 — FORMAT DES VALEURS AFFICHÉES SUR LES GRAPHIQUES
 * --------------------------------------------------------------------------
 * Les montants sont abrégés pour rester lisibles : 628,1 M (millions),
 * 1,54 Md (milliards), 12 k (milliers).
 * ========================================================================== */
function fmtUnit(v, unit, short) {
  if (v == null || isNaN(v)) return '';
  switch (unit) {
    case 'pct': return fPct(v, short ? 0 : 1);
    case 'ratio': return fPct(v, 0);
    case 'xof': return Math.abs(v) >= 1e9 ? fNum(v / 1e9, 2) + ' Md' : Math.abs(v) >= 1e6 ? fNum(v / 1e6, 1) + ' M' : Math.abs(v) >= 1e3 ? fNum(v / 1e3, 0) + ' k' : fInt(v);
    case 'days': return fInt(v) + ' j';
    case 'num0': return fNum(v, 0);
    default: return fInt(v);
  }
}
/* ==========================================================================
 * BLOC 5.3 — LIGNE DE SEUIL (EXTENSION CHART.JS)
 * --------------------------------------------------------------------------
 * Trace la ligne pointillée rouge « Seuil 100 % » sur le graphique S/P.
 * ========================================================================== */
const thresholdPlugin = {
  id: 'seuil',
  afterDatasetsDraw(chart, args, opt) {
    if (opt == null || opt.value == null) return;
    // Graphique horizontal (barres couchées) ou vertical.
    const horiz = chart.options.indexAxis === 'y';
    const sc = horiz ? chart.scales.x : chart.scales.y; const { ctx, chartArea: a } = chart;
    // Position en pixels de la valeur du seuil.
    const p = sc.getPixelForValue(opt.value);
    ctx.save(); ctx.strokeStyle = '#B3261E'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath();
    if (horiz) { ctx.moveTo(p, a.top); ctx.lineTo(p, a.bottom); } else { ctx.moveTo(a.left, p); ctx.lineTo(a.right, p); }
    ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = '#B3261E'; ctx.font = `600 ${opt.size || 11}px ${FONT_UI}`;
    ctx.textAlign = horiz ? 'left' : 'right';
    // Libellé du seuil placé au-dessus de la zone de tracé pour ne pas masquer les barres.
    if (horiz) ctx.fillText(opt.label || '', p + 5, a.top - 6); else ctx.fillText(opt.label || '', a.right, p - 5);
    ctx.restore();
  }
};
// Éclaircit une couleur (barres des mois précédents, en orange pâle).
function lighten(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; r = Math.round(r + (255 - r) * f); g = Math.round(g + (255 - g) * f); b = Math.round(b + (255 - b) * f); return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }

/* ==========================================================================
 * BLOC 5.4 — CONFIGURATION D'UN GRAPHIQUE
 * --------------------------------------------------------------------------
 * Traduit un objet graphique du moteur de calcul (bloc 3.1) en
 * configuration Chart.js : barres arrondies et fines, étiquettes de
 * valeurs, légende si plusieurs séries, axes discrets, info-bulles.
 * o.scale agrandit proportionnellement textes et marges pour les images
 * haute définition des exports.
 * ========================================================================== */
function chartConfig(ch, o = {}) {
  initChartJs();
  const k = o.scale || 1;
  const horiz = ch.type === 'hbar';
  const multi = ch.series.length > 1;
  // Valeurs minimale et maximale, pour laisser de la place aux étiquettes.
  const all = ch.series.flatMap(s => s.data).filter(v => v != null);
  const mx = Math.max(0, ...all, ch.threshold || 0), mn = Math.min(0, ...all);
  const ds = ch.series.map((s, i) => {
    // Couleurs attribuées dans un ordre fixe (une même série garde toujours la même couleur).
    let bg = PAL[i % PAL.length];
    // Mois de l'arrêté en orange vif, mois précédents en orange pâle.
    if (!multi && ch.highlightLast) bg = s.data.map((v, j) => j === s.data.length - 1 ? PAL[0] : lighten(PAL[0], .45));
    // Graphique S/P : couleur selon l'appréciation (conforme, vigilance, déficitaire).
    if (ch.statusColors) bg = s.data.map(v => v > P.seuilSP ? ST.crit : v > P.seuilSPVigilance ? ST.warn : ST.ok);
    return {
      label: s.name, data: s.data, backgroundColor: bg, borderColor: '#fff', borderWidth: multi ? { top: 0, right: 2, bottom: 0, left: 0 } : 0,
      borderRadius: 4 * k, borderSkipped: 'start', maxBarThickness: (multi ? 22 : 38) * k, categoryPercentage: multi ? .78 : .7, barPercentage: multi ? .92 : .9,
      // Étiquette de valeur au bout de chaque barre (masquée pour les valeurs nulles).
      datalabels: {
        display: ctx => { const v = ctx.dataset.data[ctx.dataIndex]; return v != null && v !== 0; },
        anchor: 'end', align: 'end', offset: 2 * k, clamp: true, color: '#3d3530', font: { size: (multi ? 10 : 11) * k, weight: '600' },
        formatter: v => fmtUnit(v, ch.unit, true)
      }
    };
  });
  // Axes : quadrillage très discret, graduations formatées selon l'unité.
  const grid = { color: '#EFE8E2', drawTicks: false }, ticks = { color: '#6b625b', font: { size: 11 * k }, padding: 6 * k };
  const valAxis = { beginAtZero: true, suggestedMax: mx * (horiz ? 1.18 : 1.14), suggestedMin: mn < 0 ? mn * 1.2 : 0, grid, border: { display: false }, ticks: Object.assign({}, ticks, { callback: v => fmtUnit(v, ch.unit, true), maxTicksLimit: 6 }) };
  const catAxis = { grid: { display: false }, border: { color: '#CFC4BA' }, ticks: Object.assign({}, ticks, { autoSkip: false, maxRotation: horiz ? 0 : 35, font: { size: 11 * k } }) };
  return {
    type: 'bar',
    data: { labels: ch.labels, datasets: ds },
    options: {
      indexAxis: horiz ? 'y' : 'x', responsive: !o.fixed, maintainAspectRatio: false, animation: o.fixed ? false : { duration: 350 },
      devicePixelRatio: o.dpr || window.devicePixelRatio || 1,
      layout: { padding: { top: (ch.threshold != null ? 24 : o.title ? 6 : 14) * k, right: (horiz ? 28 : 10) * k, left: 4 * k, bottom: 4 * k } },
      scales: horiz ? { x: valAxis, y: catAxis } : { x: catAxis, y: valAxis },
      plugins: {
        legend: { display: multi, position: 'top', align: 'start', labels: { boxWidth: 10 * k, boxHeight: 10 * k, padding: 14 * k, font: { size: 11.5 * k }, color: '#3d3530', useBorderRadius: true, borderRadius: 2 } },
        title: { display: !!o.title, text: ch.title, align: 'start', color: '#4A1E05', font: { size: 14 * k, weight: '700' }, padding: { bottom: 10 * k } },
        tooltip: { backgroundColor: '#1F1A17', padding: 10, cornerRadius: 6, titleFont: { weight: '700' }, callbacks: { label: c => ` ${c.dataset.label} : ${fmtUnit(c.raw, ch.unit === 'xof' ? 'int' : ch.unit)}${ch.unit === 'xof' ? ' XOF' : ''}` } },
        seuil: ch.threshold != null ? { value: ch.threshold, label: 'Seuil ' + fPct(ch.threshold, 0), size: 11 * k } : null
      }
    },
    plugins: [thresholdPlugin]
  };
}
// Hauteur d'un graphique selon le nombre de barres (les graphiques horizontaux s'allongent).
function chartHeight(ch) { if (ch.type === 'hbar') return Math.max(220, 46 + ch.labels.length * (ch.series.length > 1 ? 40 : 28)); return ch.tall ? 380 : 300; }

/* ==========================================================================
 * BLOC 5.5 — CONVERSION D'UN GRAPHIQUE EN IMAGE
 * --------------------------------------------------------------------------
 * Dessine le graphique dans une zone invisible de la page (#chartSandbox),
 * à double résolution, sur fond blanc, puis le convertit en image PNG
 * (encodée en texte). Cette image est insérée dans l'aperçu A4, le PDF et
 * le Word, ou téléchargée seule. Tout se passe en mémoire.
 * ========================================================================== */
function renderChartImage(ch, o = {}) {
  const w = o.width || 1000, h = o.height || Math.round(chartHeight(ch) * (w / 760));
  const box = $('#chartSandbox');
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.style.width = w + 'px'; cv.style.height = h + 'px';
  box.appendChild(cv);
  const cfg = chartConfig(ch, { fixed: true, dpr: o.dpr || 2, title: o.title, scale: w / 760 });
  // Création du graphique hors écran (animations désactivées).
  const c = new Chart(cv.getContext('2d'), cfg);
  const ctx2 = c.ctx; // fond blanc
  // Ajout d'un fond blanc derrière le dessin (sinon transparent dans Word).
  ctx2.save(); ctx2.globalCompositeOperation = 'destination-over'; ctx2.fillStyle = '#fff'; ctx2.fillRect(0, 0, c.canvas.width, c.canvas.height); ctx2.restore();
  // Export en image PNG.
  const url = c.toBase64Image('image/png');
  // Destruction du graphique temporaire pour libérer la mémoire.
  c.destroy(); cv.remove();
  return { url, w, h };
}

/* ==========================================================================
 * FICHIER 6/7 — RAPPORT : PLAN, APERÇU A4 ET EXPORTS (06_report.js)
 * --------------------------------------------------------------------------
 * Assemble le rapport (page de garde, sommaire, sections numérotées,
 * tableaux, graphiques, commentaires), le met en page au format A4 et
 * produit les exports : PDF, Word (.docx), Excel (.xlsx) et images (.png).
 *
 * SÉCURITÉ DES EXPORTS :
 * - Tous les fichiers sont fabriqués dans la mémoire du navigateur, par
 *   les bibliothèques intégrées (docx pour Word, SheetJS pour Excel,
 *   html-to-image pour les images), puis enregistrés dans le dossier
 *   Téléchargements de l'utilisateur. Aucun serveur, aucun envoi.
 * - Le PDF passe par la fenêtre d'impression du navigateur (« Enregistrer
 *   au format PDF ») : il est produit par le poste lui-même.
 * - Un export n'a lieu que sur clic volontaire de l'utilisateur.
 * ========================================================================== */
/* ==========================================================================
 * BLOC 6.1 — PLAN DU RAPPORT
 * --------------------------------------------------------------------------
 * Liste ordonnée des éléments du rapport : titres (h: 1, 2 ou 3),
 * paragraphes (p: clé du commentaire), tableaux (tbl) et graphiques (ch).
 * off: true signifie « non inclus par défaut » (l'utilisateur peut cocher
 * l'élément dans l'écran Rapport). Les sections S/P et capitalisation ne
 * sont ajoutées que si les fichiers correspondants ont été chargés.
 * ========================================================================== */
function reportPlan(R) {
  const c = R.ctx, L = `${c.moisNom} ${R.A.y}`, Y = R.A.y;
  const pl = [
    { h: 1, t: 'Introduction', nonum: true }, { p: 'intro' },
    { h: 1, t: `Analyse des dossiers sinistres traités à l'arrêté de ${L}` },
    { h: 2, t: 'Nombre de dossiers sinistres traités' }, { tbl: 'synthese' }, { ch: 'evolution' }, { p: 'synthese' },
    { h: 3, t: 'Dossiers réévalués par banque' }, { tbl: 'reeval' }, { p: 'reeval' },
    { h: 3, t: 'Recours de coassurance reçus' }, { tbl: 'coass' }, { p: 'coass' },
    { h: 2, t: 'Nouveaux dossiers sinistres traités (hors réévaluations)' },
    { h: 3, t: 'Tendance de déclaration des dossiers' }, { tbl: 'declaration' }, { p: 'declaration' },
    { h: 3, t: 'Tendance de traitement des dossiers' }, { tbl: 'traitement' }, { ch: 'traitement', off: true }, { p: 'traitement' },
    { h: 3, t: 'Répartition des dossiers par sort' }, { tbl: 'sort' }, { p: 'sort' },
    { h: 2, t: `Analyse des ${fInt(c.nMois)} sinistres traités au cours du mois` }, { tbl: 'moisNature' }, { ch: 'moisNature' }, { p: 'moisNatureN' }, { p: 'moisNatureM' },
    { h: 3, t: "Zoom sur la garantie perte d'emploi" }, { ch: 'peMotif' }, { tbl: 'peMotif', off: true }, { p: 'peMotif' }, { tbl: 'peEntreprise' }, { p: 'peEntreprise' }, { tbl: 'peBanque' }, { p: 'peBanque' },
    { h: 1, t: `Analyse globale de la sinistralité de l'exercice ${Y} (${fInt(c.nReel)} dossiers)` },
    { h: 2, t: 'Distribution des sinistres par banque' }, { tbl: 'banque' }, { ch: 'banque' }, { p: 'banque' }, { p: 'banqueN' }, { ch: 'banqueM', off: true }, { p: 'banqueM' },
    { h: 3, t: 'Durée moyenne des contrats avant sinistre' }, { p: 'dureeAvant' },
    { h: 3, t: 'Âge moyen à la souscription' }, { p: 'ageMoyen' },
    { h: 3, t: 'Durée moyenne du prêt' }, { p: 'dureePret' },
    { h: 2, t: 'Distribution des sinistres par nature' }, { tbl: 'nature' }, { ch: 'nature' }, { p: 'natureN' }, { p: 'natureM' },
    { h: 2, t: 'Distribution des sinistres par classe' }, { tbl: 'classe' }, { ch: 'classe' }, { p: 'classe' },
    { h: 3, t: 'Distribution des sinistres par classe et par banque' }, { tbl: 'matN' }, { tbl: 'matM' }, { p: 'matrice' }, { tbl: 'precoce' },
    { h: 3, t: 'Âge à la souscription et durée du prêt' }, { tbl: 'classeAge' }, { ch: 'classeAge' }, { ch: 'classeDuree' }, { p: 'classeAge' },
    { h: 3, t: 'Montants moyens par classe' }, { tbl: 'classeMontant' }, { ch: 'classeMontant' }, { p: 'classeMontant' },
    { h: 2, t: 'Répartition des sinistres par nature et par banque' }, { tbl: 'natBanqueN' }, { tbl: 'natBanqueM' }, { p: 'natBanque' }, { tbl: 'natBanque', off: true },
    { h: 2, t: 'Analyse des sinistres par groupe de partenaires' }, { tbl: 'partenaire' }, { tbl: 'partenaireClasse' }, { p: 'partenaire' },
    { h: 2, t: 'Analyse des sinistres des groupes entreprises' }, { tbl: 'ge' }, { p: 'ge' }
  ];
  if (R.tables.sp) pl.push({ h: 2, t: 'Ratio de sinistralité par partenaire' }, { tbl: 'sp' }, { ch: 'sp' }, { p: 'sp' });
  pl.push({ h: 2, t: 'Délais de gestion des sinistres' }, { tbl: 'delais' }, { ch: 'delais', off: true }, { tbl: 'delaisBanque', off: true }, { p: 'delais' });
  if (R.tables.capiNature) pl.push({ h: 1, t: 'Prestations des contrats de capitalisation' }, { tbl: 'capiNature' }, { ch: 'capiNature' }, { tbl: 'capiMatN' }, { tbl: 'capiMatM', off: true }, { tbl: 'capiProduit', off: true }, { ch: 'capiProduit', off: true }, { p: 'capi' });
  pl.push({ h: 1, t: 'Conclusion', nonum: true }, { p: 'conclusion' });
  pl.push({ h: 1, t: 'Annexe — Note méthodologique', nonum: true, annex: true }, { p: 'methodo' });
  // Numérotation automatique des titres : 1., 1.1, 1.1.1 (sauf Introduction, Conclusion et
  // Annexe).
  const n = [0, 0, 0];
  for (const b of pl) if (b.h) {
    if (b.nonum) { b.num = ''; continue; }
    n[b.h - 1]++; for (let i = b.h; i < 3; i++) n[i] = 0;
    b.num = n.slice(0, b.h).join('.') + (b.h === 1 ? '.' : '');
  }
  return pl;
}
// Note méthodologique placée en annexe : périmètre, définitions, conventions de calcul.
function methodoText(R) {
  const c = R.ctx;
  return `Périmètre. Les dossiers décès emprunteur correspondent à la base sinistres décès hors codes catégories ${P.codesHors.join(', ')} (produits FAFAPE : ${P.codesFafape.join(', ')} ; Prévoyance Entreprise : ${P.codesGE.join(', ')}). Les dossiers réévalués sont ceux présentant une évaluation à la baisse sur la période ; les nouveaux dossiers sont ceux présentant une évaluation à la hausse sur la période. Les dossiers du mois sont les nouveaux dossiers dont la date de saisie relève du mois de l'arrêté.\n\nIndicateurs. La charge sinistre correspond à la charge nette. L'ancienneté du contrat à la survenance est mesurée en mois entre la date d'effet et la date de survenance, puis répartie en tranches (${classLabels().join(' ; ')}). L'âge à la souscription est mesuré à la date d'effet. ${P.calcSource === 'fichier' ? 'Ces variables sont reprises des colonnes calculées du fichier source lorsqu\'elles sont disponibles, et recalculées par l\'outil à défaut.' : 'Ces variables sont recalculées par l\'outil à partir des dates du fichier source.'} Le ratio S/P rapporte les sinistres nets aux primes acquises, égales au chiffre d'affaires augmenté de la provision mathématique d'ouverture et diminué de la provision mathématique de clôture.\n\nGroupes de partenaires. ${P.partenaires.map(g => `${g.nom} : codes ${g.codes.join(', ')}`).join(' ; ')}.\n\nQualité des données. Les contrôles automatiques réalisés sur la base (dates incohérentes ou manquantes, codes non affectés, écarts de rapprochement) sont consultables dans l'outil, rubrique Contrôle qualité. Rapport généré le ${new Date().toLocaleDateString('fr-FR')} avec l'outil Sinistralité v${VERSION}.`;
}
// Texte « Source : … » placé sous chaque tableau.
function srcTxt(tb) { const s = tb.source || ''; return tb.note ? s + (/[.!?]$/.test(s) ? ' ' : '. ') + tb.note : s; }
// Commentaire à afficher : version modifiée par l'actuaire si elle existe, sinon texte
// automatique.
function curText(id) { return S.edits[id] != null ? S.edits[id] : (S.texts[id] || ''); }
// Élément inclus ou non dans le rapport (choix de l'utilisateur, sinon réglage par défaut).
function isIncl(b) { const id = blockId(b); return S.incl[id] != null ? S.incl[id] : !b.off; }
// Identifiant unique d'un élément du plan (ex. « t:banque » pour le tableau par banque).
function blockId(b) { return b.p ? 'p:' + b.p : b.tbl ? 't:' + b.tbl : b.ch ? 'c:' + b.ch : 'h:' + b.t; }

/* ==========================================================================
 * BLOC 6.2 — CONSTRUCTION HTML DES ÉLÉMENTS DU RAPPORT
 * --------------------------------------------------------------------------
 * Chaque élément du plan est converti en code HTML (titres, paragraphes,
 * tableaux numérotés, graphiques numérotés). Tous les textes passent par
 * esc() (bloc 1.2), qui empêche l'interprétation de code.
 * ========================================================================== */
// Couleur de fond des cartes de chaleur : orange d'autant plus soutenu que la valeur est élevée.
function heatBg(v, max) { if (v == null || !max) return ''; const a = Math.min(1, v / max); return `background:rgba(230,121,0,${(0.06 + a * 0.55).toFixed(3)})`; }
// Tableau au style du rapport : en-tête brun, lignes alternées, ligne de total, source.
function reportTableHTML(tb, num) {
  const cols = tb.cols; const heatMax = tb.heat ? Math.max(...tb.rows.flatMap(r => cols.filter(c => c.t !== 'txt').map(c => r[c.k] ?? 0))) : 0;
  const th = cols.map(c => `<th class="${isNumT(c.t) ? 'n' : ''}">${esc(c.l)}</th>`).join('');
  const td = r => cols.map(c => `<td class="${isNumT(c.t) ? 'n' : ''}" style="${tb.heat && c.t !== 'txt' ? heatBg(r[c.k], heatMax) : ''}">${esc(fmtCell(r[c.k], c.t))}</td>`).join('');
  const body = tb.rows.map(r => `<tr>${td(r)}</tr>`).join('');
  const foot = tb.total ? `<tfoot><tr>${cols.map(c => `<td class="${isNumT(c.t) ? 'n' : ''}">${esc(c.k === cols[0].k ? (tb.total[c.k] ?? 'Total') : fmtCell(tb.total[c.k], c.t) === '–' && tb.total[c.k] == null ? '' : fmtCell(tb.total[c.k], c.t))}</td>`).join('')}</tr></tfoot>` : '';
  return `<div class="tblock" data-num="${num}"><div class="cap"><b>Tableau ${num}</b> — ${esc(tb.title)}</div><table class="rt"><thead><tr>${th}</tr></thead><tbody>${body}</tbody>${foot}</table>${tb.source ? `<div class="src">Source : ${esc(srcTxt(tb))}</div>` : ''}</div>`;
}
// Paragraphes : une ligne vide dans le commentaire sépare deux paragraphes.
function paraHTML(txt) { return String(txt || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).map(s => `<p>${esc(s).replace(/\n/g, '<br>')}</p>`); }
// Parcourt le plan et renvoie la liste des blocs HTML, avec numérotation des tableaux et
// graphiques.
function reportBlocksHTML(R, plan) {
  const out = []; let nt = 0, nc = 0;
  for (const b of plan) {
    if (b.h) { out.push(`<h${b.h} data-toc="${b.h}" data-t="${esc((b.num ? b.num + ' ' : '') + b.t)}">${b.num ? esc(b.num) + '&nbsp;&nbsp;' : ''}${esc(b.t)}</h${b.h}>`); continue; }
    if (!isIncl(b)) continue;
    if (b.p) out.push(...paraHTML(curText(b.p)));
    else if (b.tbl && R.tables[b.tbl]) { nt++; out.push(reportTableHTML(R.tables[b.tbl], nt)); }
    else if (b.ch && R.charts[b.ch]) {
      // Image du graphique, calculée une seule fois puis réutilisée (mémoire cache S.chartImg).
      nc++; const img = S.chartImg[b.ch] || (S.chartImg[b.ch] = renderChartImage(R.charts[b.ch]));
      out.push(`<div class="bkchart"><div class="cap"><b>Graphique ${nc}</b> — ${esc(R.charts[b.ch].title)}</div><img class="chart" src="${img.url}" width="${img.w}" height="${img.h}"></div>`);
    }
  }
  return out;
}

/* ==========================================================================
 * BLOC 6.3 — MISE EN PAGE A4 (APERÇU ET PDF)
 * --------------------------------------------------------------------------
 * Les éléments sont placés un à un sur des pages A4 (210 × 297 mm). Quand
 * un élément dépasse, il passe à la page suivante ; un titre n'est jamais
 * laissé seul en bas de page ; un tableau trop long est coupé avec
 * répétition de l'en-tête et mention « (suite) ». L'aperçu à l'écran et le
 * PDF utilisent exactement la même mise en page.
 * ========================================================================== */
// Page de garde : logo, titre, arrêté, rédacteur, direction, mention de confidentialité.
function coverHTML(R) {
  const c = R.ctx, info = S.cover;
  return `<div class="page cover rp">
    <div class="cv-top"><img src="${LOGO}"><div class="cv-conf">${P.confidentiel ? 'Document confidentiel' : 'Document interne'}</div></div>
    <div class="cv-band"><div class="cv-k">Rapport mensuel de sinistralité</div><div class="cv-t">${esc(info.titre)}</div><div class="cv-s">${esc(info.sousTitre)}</div></div>
    <div class="cv-meta">
      <div><span>Arrêté</span><b>${esc(c.lbl)}</b></div>
      <div><span>Date d'édition</span><b>${esc(info.date)}</b></div>
      <div><span>Rédigé par</span><b>${esc(info.auteur)}</b></div>
      <div><span>Direction</span><b>${esc(info.direction)}</b></div>
    </div>
    <div class="cv-foot"><span>${esc(P.societe)}</span><span>En toute confiance</span></div>
  </div>`;
}
// Nouvelle page vierge avec en-tête (logo, arrêté) et pied de page (société, numéro de page).
function newPage(host, R) {
  const pg = document.createElement('div'); pg.className = 'page rp';
  pg.innerHTML = `<div class="ph"><img src="${LOGO}"><div class="t">Rapport de sinistralité<br>Arrêté de ${esc(R.ctx.lbl)}</div></div><div class="pb"></div><div class="pf"><span>${esc(P.societe)} — ${P.confidentiel ? 'Document confidentiel' : 'Document interne'}</span><span class="n"></span></div>`;
  host.appendChild(pg); return { el: pg, body: pg.querySelector('.pb') };
}
// Vrai si le contenu dépasse la hauteur utile de la page.
const over = pg => pg.body.scrollHeight > pg.body.clientHeight + 1;
// Retire les titres restés seuls en bas de page pour les reporter sur la page suivante.
function takeHeadings(pg) { const mv = []; while (pg.body.lastElementChild && /^H[1-3]$/.test(pg.body.lastElementChild.tagName)) mv.unshift(pg.body.removeChild(pg.body.lastElementChild)); return mv; }

// Répartit une liste d'éléments sur autant de pages que nécessaire.
function paginateInto(host, R, elems, startPg) {
  let pg = startPg || newPage(host, R);
  const fresh = () => pg.body.children.length === 0;
  const nextPage = (carry = []) => { pg = newPage(host, R); carry.forEach(m => pg.body.appendChild(m)); };
  // Placement d'un élément : à la suite si la place suffit, sinon sur une nouvelle page.
  const place = (el) => {
    pg.body.appendChild(el);
    if (!over(pg)) return;
    pg.body.removeChild(el);
    if (el.classList && el.classList.contains('tblock')) return placeTable(el);
    if (fresh()) { // trop haut même seul : on réduit (graphique) ou on laisse
      pg.body.appendChild(el); const img = el.querySelector('img'); if (img) img.style.maxHeight = (pg.body.clientHeight - 40) + 'px'; return;
    }
    const carry = takeHeadings(pg); nextPage(carry); pg.body.appendChild(el);
    if (over(pg)) { const img = el.querySelector('img'); if (img) img.style.maxHeight = (pg.body.clientHeight - 40 - carry.reduce((a, m) => a + m.offsetHeight + 12, 0)) + 'px'; }
  };
  // Placement d'un tableau : coupé si nécessaire, en gardant au moins 4 lignes
  // en bas de page et au moins 3 lignes reportées (pas de ligne orpheline).
  const placeTable = (tb) => {
    const rows = [...tb.querySelectorAll('tbody tr')];
    const shell = (rs, suite, withFoot) => {
      const t = tb.cloneNode(true); const tbody = t.querySelector('tbody'); tbody.innerHTML = ''; rs.forEach(r => tbody.appendChild(r.cloneNode(true)));
      if (!withFoot) { t.querySelector('tfoot')?.remove(); t.querySelector('.src')?.remove(); }
      if (suite) t.querySelector('.cap').innerHTML += ' <span style="font-weight:400;color:#8a7f77">(suite)</span>';
      return t;
    };
    let rest = rows, suite = false, guard = 0;
    while (rest.length && guard++ < 50) {
      const full = shell(rest, suite, true); pg.body.appendChild(full);
      if (!over(pg)) return;
      pg.body.removeChild(full);
      // combien de lignes tiennent sur la page courante ?
      const part = shell([], suite, false); pg.body.appendChild(part); const tbody = part.querySelector('tbody'); let k = 0;
      for (const r of rest) { tbody.appendChild(r.cloneNode(true)); if (over(pg)) { tbody.removeChild(tbody.lastChild); break; } k++; }
      const min = Math.min(4, rest.length);
      if (k < min && !(fresh() || pg.body.children.length === 1)) { pg.body.removeChild(part); const carry = takeHeadings(pg); nextPage(carry); continue; }
      if (k === 0) { k = 1; tbody.appendChild(rest[0].cloneNode(true)); }
      if (rest.length - k < 3 && rest.length > 3) { // éviter une fin de tableau orpheline : au moins 3 lignes reportées
        const nk2 = rest.length - 3; while (k > nk2 && tbody.lastChild) { tbody.removeChild(tbody.lastChild); k--; }
      } else if (k >= rest.length) { tbody.removeChild(tbody.lastChild); k = rest.length - 1; }
      if (k < min && !fresh() && pg.body.children.length > 1) { pg.body.removeChild(part); const carry = takeHeadings(pg); nextPage(carry); continue; }
      if (k <= 0) { pg.body.removeChild(part); if (!fresh()) { const carry = takeHeadings(pg); nextPage(carry); } else { pg.body.appendChild(shell(rest, suite, true)); return; } continue; }
      rest = rest.slice(k); suite = true; nextPage();
    }
  };
  elems.forEach(place);
  return pg;
}
// Construction complète : page de garde, sommaire, contenu, puis numéros de
// page (« Page 5 / 23 ») et renvois du sommaire, calculés après la mise en page.
function buildReportPages(host, R) {
  host.innerHTML = '';
  host.style.setProperty('--rfont', `"${P.police}", Calibri, Carlito, "Segoe UI", Arial, sans-serif`);
  S.texts.methodo = methodoText(R);
  const plan = reportPlan(R);
  host.insertAdjacentHTML('beforeend', coverHTML(R));
  // sommaire
  const heads = plan.filter(b => b.h);
  const tocEls = [`<h1>Sommaire</h1>`].concat(heads.map((b, i) => `<div class="toc-row l${b.h}" data-i="${i}"><span>${b.num ? esc(b.num) + '&nbsp;&nbsp;' : ''}${esc(b.t)}</span><span class="dots"></span><span class="pg">00</span></div>`));
  const toEl = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
  paginateInto(host, R, tocEls.map(toEl));
  const elems = reportBlocksHTML(R, plan).map(toEl);
  const firstContent = newPage(host, R);
  paginateInto(host, R, elems, firstContent);
  // numéros de page et sommaire
  const pages = $$('.page', host);
  pages.forEach((p, i) => { const n = p.querySelector('.pf .n'); if (n) n.textContent = `Page ${i + 1} / ${pages.length}`; });
  const hEls = $$('[data-toc]', host);
  const tocRows = $$('.toc-row', host);
  hEls.forEach((h, i) => { const pg = pages.indexOf(h.closest('.page')) + 1; if (tocRows[i]) tocRows[i].querySelector('.pg').textContent = pg; });
  return pages.length;
}

/* ==========================================================================
 * BLOC 6.4 — EXPORT PDF
 * --------------------------------------------------------------------------
 * Le rapport est mis en page dans une zone dédiée (#printRoot), puis la
 * fenêtre d'impression du navigateur s'ouvre ; l'utilisateur choisit
 * « Enregistrer au format PDF ». Le nom proposé est
 * « Rapport_Sinistralite_Septembre_2026 ». Le PDF est produit par le poste.
 * ========================================================================== */
async function exportPDF() {
  if (!S.R) return;
  busy(true, 'Préparation du PDF…'); await tick();
  const root = $('#printRoot'); root.innerHTML = '';
  // La zone est rendue mesurable (hors écran) le temps de la mise en page.
  root.style.cssText = 'display:block;position:absolute;left:-10000px;top:0';
  buildReportPages(root, S.R);
  root.style.cssText = '';
  // Attente du chargement complet des images avant l'impression.
  await Promise.all($$('img', root).map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; })));
  busy(false);
  const old = document.title; document.title = reportFileName();
  // Ouverture de la fenêtre d'impression, puis nettoyage de la zone temporaire.
  setTimeout(() => { window.print(); document.title = old; setTimeout(() => root.innerHTML = '', 500); }, 120);
}
function reportFileName() { return `Rapport_Sinistralite_${fileSafe(S.R.ctx.lbl)}`; }

/* ==========================================================================
 * BLOC 6.5 — EXPORT WORD (.docx)
 * --------------------------------------------------------------------------
 * Le document Word est construit par la bibliothèque docx (intégrée) :
 * page de garde, sommaire automatique, titres aux styles Word (Titre 1, 2,
 * 3), tableaux mis en forme, graphiques en images, en-tête avec logo et
 * pied de page numéroté. Le fichier reste modifiable dans Word.
 * ========================================================================== */
function hexNo(h) { return h.replace('#', ''); }
// Tableau Word : en-tête brun répété sur chaque page, lignes alternées, total surligné.
function docxTable(tb, opt = {}) {
  const D = docx, cols = tb.cols, sz = opt.size || 15;
  const heatMax = tb.heat ? Math.max(...tb.rows.flatMap(r => cols.filter(c => c.t !== 'txt').map(c => r[c.k] ?? 0))) : 0;
  const border = { style: D.BorderStyle.SINGLE, size: 2, color: 'E3DAD2' }, none = { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const cell = (txt, o = {}) => new D.TableCell({
    children: [new D.Paragraph({ alignment: o.num ? D.AlignmentType.RIGHT : D.AlignmentType.LEFT, spacing: { before: 0, after: 0 }, children: [new D.TextRun({ text: String(txt), bold: !!o.bold, color: o.color || '1F1A17', size: sz, font: P.police })] })],
    shading: o.fill ? { fill: o.fill, type: D.ShadingType.CLEAR, color: 'auto' } : undefined,
    margins: { top: 45, bottom: 45, left: 90, right: 90 }, verticalAlign: D.VerticalAlign.CENTER
  });
  const heatFill = v => { if (v == null || !heatMax) return undefined; const a = Math.min(1, v / heatMax) * 0.55 + 0.06; return hexNo(lighten('#E67900', 1 - a)); };
  const rows = [new D.TableRow({ tableHeader: true, children: cols.map(c => cell(c.l, { bold: true, color: 'FFFFFF', fill: '4A1E05', num: isNumT(c.t) })) })];
  tb.rows.forEach((r, i) => rows.push(new D.TableRow({ cantSplit: true, children: cols.map(c => cell(fmtCell(r[c.k], c.t), { num: isNumT(c.t), fill: tb.heat && c.t !== 'txt' ? heatFill(r[c.k]) : (i % 2 ? 'FAF6F2' : undefined) })) })));
  if (tb.total) rows.push(new D.TableRow({ cantSplit: true, children: cols.map(c => cell(c.k === cols[0].k ? (tb.total[c.k] ?? 'Total') : (tb.total[c.k] == null ? '' : fmtCell(tb.total[c.k], c.t)), { bold: true, num: isNumT(c.t), fill: 'FDF1E4' })) }));
  return new D.Table({ width: { size: 100, type: D.WidthType.PERCENTAGE }, rows, borders: { top: border, bottom: border, left: none, right: none, insideHorizontal: border, insideVertical: none } });
}
// Paragraphe Word simple (raccourci).
const dP = (text, o = {}) => new docx.Paragraph(Object.assign({ children: [new docx.TextRun({ text, bold: o.bold, italics: o.italics, color: o.color, size: o.size, font: P.police })] }, o.p || {}));
// Légende « Tableau n — titre » ou « Graphique n — titre ».
function docxCaption(kind, n, title) { return new docx.Paragraph({ keepNext: true, spacing: { before: 160, after: 60 }, children: [new docx.TextRun({ text: `${kind} ${n} — `, bold: true, color: '4A1E05', size: 17, font: P.police }), new docx.TextRun({ text: title, bold: true, color: '5A514B', size: 17, font: P.police })] }); }
// Insertion d'une image (graphique) centrée, largeur maximale 600 points.
function docxImage(url, w, h, maxW = 600) { const ww = Math.min(maxW, w); return new docx.Paragraph({ alignment: docx.AlignmentType.CENTER, spacing: { after: 120 }, children: [new docx.ImageRun({ data: dataURLtoU8(url), transformation: { width: ww, height: Math.round(ww * h / w) } })] }); }

// Assemble l'ensemble du document Word à partir du plan du rapport.
function buildDocxReport(R) {
  const D = docx; const plan = reportPlan(R); S.texts.methodo = methodoText(R);
  const body = []; let nt = 0, nc = 0;
  for (const b of plan) {
    if (b.h) {
      const lvl = [D.HeadingLevel.HEADING_1, D.HeadingLevel.HEADING_2, D.HeadingLevel.HEADING_3][b.h - 1];
      body.push(new D.Paragraph({ heading: lvl, pageBreakBefore: b.h === 1 && body.length > 0, children: [new D.TextRun({ text: (b.num ? b.num + '  ' : '') + b.t })] }));
      continue;
    }
    if (!isIncl(b)) continue;
    if (b.p) String(curText(b.p) || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).forEach(s => body.push(new D.Paragraph({ alignment: D.AlignmentType.JUSTIFIED, spacing: { after: 140, line: 300 }, children: [new D.TextRun({ text: s.replace(/\n/g, ' ') })] })));
    else if (b.tbl && R.tables[b.tbl]) {
      const tb = R.tables[b.tbl]; nt++;
      body.push(docxCaption('Tableau', nt, tb.title), docxTable(tb));
      if (tb.source) body.push(dP(`Source : ${srcTxt(tb)}`, { italics: true, size: 14, color: '8A7F77', p: { spacing: { before: 60, after: 160 } } }));
      else body.push(dP('', { p: { spacing: { after: 100 } } }));
    } else if (b.ch && R.charts[b.ch]) {
      nc++; const img = S.chartImg[b.ch] || (S.chartImg[b.ch] = renderChartImage(R.charts[b.ch]));
      body.push(docxCaption('Graphique', nc, R.charts[b.ch].title), docxImage(img.url, img.w, img.h));
    }
  }
  const logo = dataURLtoU8(LOGO);
  const info = S.cover;
  // Page de garde Word.
  const cover = [
    new D.Paragraph({ children: [new D.ImageRun({ data: logo, transformation: { width: 260, height: 54 } })], spacing: { after: 1600 } }),
    dP('RAPPORT MENSUEL DE SINISTRALITÉ', { bold: true, color: 'E67900', size: 20, p: { spacing: { after: 200 } } }),
    dP(info.titre, { bold: true, color: '4A1E05', size: 44, p: { spacing: { after: 240 } } }),
    dP(info.sousTitre, { color: '6B3A1A', size: 26, p: { spacing: { after: 1400 }, border: { bottom: { style: D.BorderStyle.SINGLE, size: 18, color: 'E67900', space: 12 } } } }),
    dP('Arrêté : ' + R.ctx.lbl, { size: 21, color: '4F4741', p: { spacing: { after: 80 } } }),
    dP('Rédigé par : ' + info.auteur, { size: 21, color: '4F4741', p: { spacing: { after: 80 } } }),
    dP('Direction : ' + info.direction, { size: 21, color: '4F4741', p: { spacing: { after: 80 } } }),
    dP("Date d'édition : " + info.date, { size: 21, color: '4F4741', p: { spacing: { after: 1200 } } }),
    dP(P.confidentiel ? 'DOCUMENT CONFIDENTIEL' : 'DOCUMENT INTERNE', { bold: true, size: 16, color: '8A7F77' })
  ];
  // Sommaire Word (champ mis à jour à l'ouverture du document).
  const toc = [new D.Paragraph({ heading: D.HeadingLevel.HEADING_1, children: [new D.TextRun('Sommaire')] }), new D.TableOfContents('Sommaire', { hyperlink: true, headingStyleRange: '1-3' }),
    dP('Le sommaire se met à jour à l\'ouverture du document (accepter la mise à jour des champs) ou par clic droit > Mettre à jour les champs.', { italics: true, size: 15, color: '8A7F77', p: { spacing: { before: 200 } } })];
  // En-tête de page : logo et intitulé de l'arrêté.
  const header = new D.Header({ children: [new D.Paragraph({ border: { bottom: { style: D.BorderStyle.SINGLE, size: 8, color: 'E67900', space: 4 } }, tabStops: [{ type: D.TabStopType.RIGHT, position: 9600 }],
    children: [new D.ImageRun({ data: logo, transformation: { width: 120, height: 25 } }), new D.TextRun({ text: `\tRapport de sinistralité — Arrêté de ${R.ctx.lbl}`, size: 16, color: '6B625B', font: P.police })] })] });
  // Pied de page : société, confidentialité et « Page X / Y ».
  const footer = new D.Footer({ children: [new D.Paragraph({ tabStops: [{ type: D.TabStopType.RIGHT, position: 9600 }], border: { top: { style: D.BorderStyle.SINGLE, size: 4, color: 'E2DBD4', space: 4 } },
    children: [new D.TextRun({ text: `${P.societe} — ${P.confidentiel ? 'Document confidentiel' : 'Document interne'}\t`, size: 15, color: '8A7F77', font: P.police }), new D.TextRun({ children: ['Page ', D.PageNumber.CURRENT, ' / ', D.PageNumber.TOTAL_PAGES], size: 15, color: '4A1E05', bold: true, font: P.police })] })] });
  // Marges en vingtièmes de point (1134 = 2 cm).
  const margin = { top: 1300, bottom: 1100, left: 1134, right: 1134, header: 500, footer: 450 };
  // Document final : section 1 = page de garde sans en-tête ; section 2 = sommaire et rapport.
  return new D.Document({
    creator: info.auteur, title: info.titre, description: 'Rapport de sinistralité', features: { updateFields: true },
    styles: {
      default: { document: { run: { font: P.police, size: 21, color: '1F1A17' } } },
      paragraphStyles: [
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 30, bold: true, color: '4A1E05', font: P.police }, paragraph: { spacing: { before: 360, after: 160 }, keepNext: true, border: { bottom: { style: D.BorderStyle.SINGLE, size: 6, color: 'EAD9C9', space: 4 } } } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 25, bold: true, color: 'C46500', font: P.police }, paragraph: { spacing: { before: 280, after: 120 }, keepNext: true } },
        { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 22, bold: true, color: '6B3A1A', font: P.police }, paragraph: { spacing: { before: 220, after: 100 }, keepNext: true } }
      ]
    },
    sections: [
      { properties: { page: { margin: { top: 1400, bottom: 1100, left: 1300, right: 1300 } } }, children: cover },
      { properties: { page: { margin } }, headers: { default: header }, footers: { default: footer }, children: toc.concat([new D.Paragraph({ children: [new D.PageBreak()] })], body) }
    ]
  });
}
// Génère le .docx en mémoire puis le remet à l'utilisateur (dossier Téléchargements).
async function exportWord() {
  if (!S.R) return;
  busy(true, 'Génération du document Word…'); await tick();
  try { const blob = await docx.Packer.toBlob(buildDocxReport(S.R)); downloadBlob(blob, reportFileName() + '.docx'); toast('Rapport Word généré.'); }
  catch (e) { console.error(e); toast('Erreur lors de la génération Word : ' + e.message, true); }
  busy(false);
}

/* ==========================================================================
 * BLOC 6.6 — EXPORTS UNITAIRES DES TABLEAUX ET GRAPHIQUES
 * --------------------------------------------------------------------------
 * Tableau en Excel, Word ou image ; graphique en image ou en données Excel.
 * Disponibles sur chaque tableau et graphique de l'outil (boutons Excel,
 * Word, Image, Données).
 * ========================================================================== */
// Tableau converti en grille Excel : titre, ligne vide, en-têtes, lignes, total, source.
function tableAoa(tb) {
  const aoa = [[tb.title], [], tb.cols.map(c => c.l)];
  const val = (v, t) => v == null ? '' : (t === 'txt' ? String(v) : (typeof v === 'number' ? (t === 'xof' || t === 'int' ? Math.round(v) : t === 'num0' || t === 'days' ? Math.round(v) : v) : v));
  tb.rows.forEach(r => aoa.push(tb.cols.map(c => val(r[c.k], c.t))));
  if (tb.total) aoa.push(tb.cols.map((c, i) => i === 0 ? (tb.total[c.k] ?? 'Total') : val(tb.total[c.k], c.t)));
  if (tb.source) { aoa.push([]); aoa.push(['Source : ' + srcTxt(tb)]); }
  return aoa;
}
// Feuille Excel avec formats numériques (séparateur de milliers, pourcentages) et largeurs de
// colonnes.
function tableSheet(tb) {
  const aoa = tableAoa(tb); const ws = XLSX.utils.aoa_to_sheet(aoa);
  const n = tb.rows.length + (tb.total ? 1 : 0);
  tb.cols.forEach((c, j) => {
    const z = c.t === 'pct' || c.t === 'ratio' ? '0.0%' : c.t === 'num1' ? '0.0' : (c.t === 'xof' || c.t === 'int' || c.t === 'num0' || c.t === 'days') ? '#,##0' : null;
    if (!z) return;
    for (let i = 0; i < n; i++) { const a = XLSX.utils.encode_cell({ r: 3 + i, c: j }); if (ws[a] && ws[a].t === 'n') ws[a].z = z; }
  });
  ws['!cols'] = tb.cols.map((c, j) => ({ wch: Math.min(48, Math.max(c.l.length + 2, ...aoa.slice(3).map(r => String(r[j] ?? '').length + 3), 10)) }));
  return ws;
}
// Export d'un tableau seul en fichier Excel.
function exportTableXlsx(tb) { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, tableSheet(tb), 'Tableau'); XLSX.writeFile(wb, fileSafe(tb.title) + '.xlsx'); }
// Export de tous les tableaux dans un seul classeur, une feuille par tableau (dans l'ordre du
// rapport).
function exportAllXlsx() {
  if (!S.R) return; const wb = XLSX.utils.book_new(); const used = new Set();
  const plan = reportPlan(S.R); const ids = plan.filter(b => b.tbl).map(b => b.tbl).concat(Object.keys(S.R.tables)).filter((v, i, a) => a.indexOf(v) === i && S.R.tables[v]);
  ids.forEach((id, i) => { const tb = S.R.tables[id]; let nm = (String(i + 1).padStart(2, '0') + ' ' + tb.title).replace(/[\\\/\?\*\[\]:]/g, ' ').slice(0, 31); while (used.has(nm)) nm = nm.slice(0, 28) + '_' + i; used.add(nm); XLSX.utils.book_append_sheet(wb, tableSheet(tb), nm); });
  XLSX.writeFile(wb, `Tableaux_Sinistralite_${fileSafe(S.R.ctx.lbl)}.xlsx`); toast(`${ids.length} tableaux exportés dans un classeur Excel.`);
}
// Export d'un tableau seul en Word (orientation paysage pour les tableaux larges).
async function exportTableDocx(tb) {
  const D = docx; const land = tb.landscape || tb.cols.length > 6;
  const doc = new D.Document({ styles: { default: { document: { run: { font: P.police, size: 20 } } } }, sections: [{ properties: { page: { size: land ? { orientation: D.PageOrientation.LANDSCAPE } : undefined, margin: { top: 1000, bottom: 1000, left: 1000, right: 1000 } } },
    children: [dP(tb.title, { bold: true, color: '4A1E05', size: 26, p: { spacing: { after: 160 } } }), docxTable(tb, { size: 17 }), dP(tb.source ? 'Source : ' + srcTxt(tb) : '', { italics: true, size: 15, color: '8A7F77', p: { spacing: { before: 80 } } }), dP(`${P.societe} — Arrêté de ${S.R.ctx.lbl}`, { size: 15, color: '8A7F77' })] }] });
  downloadBlob(await D.Packer.toBlob(doc), fileSafe(tb.title) + '.docx');
}
// Export d'un tableau en image PNG : le tableau est mis en forme hors écran puis photographié en
// mémoire.
async function exportTableImg(tb) {
  const box = $('#chartSandbox'); const w = Math.max(720, tb.cols.length * 120);
  const d = document.createElement('div'); d.className = 'rp'; d.style.cssText = `width:${w}px;background:#fff;padding:22px 26px;font-size:13px;--rfont:"${P.police}",Calibri,Carlito,"Segoe UI",Arial,sans-serif`;
  d.innerHTML = `<div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #E67900;padding-bottom:8px;margin-bottom:12px"><img src="${LOGO}" style="height:30px"><div style="margin-left:auto;font-size:11px;color:#6b625b">Arrêté de ${esc(S.R.ctx.lbl)}</div></div>` + reportTableHTML(tb, '').replace('<b>Tableau </b> — ', '');
  d.querySelectorAll('table.rt').forEach(t => t.style.fontSize = '12px');
  box.appendChild(d);
  try { const url = await htmlToImage.toPng(d, { pixelRatio: 2, backgroundColor: '#ffffff' }); downloadBlob(new Blob([dataURLtoU8(url)], { type: 'image/png' }), fileSafe(tb.title) + '.png'); }
  catch (e) { console.error(e); toast('Export image impossible : ' + e.message, true); }
  d.remove();
}
// Export d'un graphique en image PNG haute définition, avec son titre.
function exportChartImg(ch) { const im = renderChartImage(ch, { title: true, width: 1100 }); downloadBlob(new Blob([dataURLtoU8(im.url)], { type: 'image/png' }), fileSafe(ch.title) + '.png'); }
// Export des données d'un graphique en Excel.
function exportChartXlsx(ch) {
  const tb = { title: ch.title, cols: [{ k: 'l', l: 'Libellé', t: 'txt' }].concat(ch.series.map((s, i) => ({ k: 's' + i, l: s.name, t: ch.unit === 'pct' || ch.unit === 'ratio' ? 'pct' : 'int' }))),
    rows: ch.labels.map((l, j) => { const o = { l }; ch.series.forEach((s, i) => o['s' + i] = s.data[j]); return o; }) };
  exportTableXlsx(tb);
}

/* ==========================================================================
 * FICHIER 7/7 — INTERFACE UTILISATEUR (07_ui.js)
 * --------------------------------------------------------------------------
 * Plateforme GTA v2 : la connexion, les droits et l'arrêt à distance sont
 * gérés par le socle commun (core/gta-core.js). Ce fichier gère la
 * navigation entre les écrans et le contenu de chaque écran : Import,
 * Contrôle qualité, Tableau de bord, Analyses détaillées, Rapport,
 * Historique et Paramètres.
 *
 * SÉCURITÉ — CE QU'IL FAUT RETENIR SUR CE FICHIER :
 * - Les bases chargées vivent dans la variable S (bloc 7.1), en mémoire
 *   vive UNIQUEMENT : rien n'est conservé ni envoyé ; fermer l'onglet efface tout.
 * - L'accès est contrôlé par le socle commun : session nominative, droit
 *   « Sinistralité : accéder au module », déconnexion après inactivité.
 * - Tout texte issu des fichiers est neutralisé par esc() avant affichage.
 * ========================================================================== */
/* ==========================================================================
 * BLOC 7.1 — ÉTAT DE L'APPLICATION
 * ========================================================================== */
// S regroupe, EN MÉMOIRE VIVE UNIQUEMENT :
// D : bases lues (décès, capitalisation, S/P) ; files : fichiers choisis ;
// A : arrêté ; R : résultats des calculs ; Q : contrôle qualité ;
// texts / edits : commentaires automatiques et commentaires modifiés ;
// incl : éléments inclus dans le rapport ; chartImg : images des graphiques ;
// cover : page de garde ; view / tab : écran affiché ; filt : filtres du
// tableau de bord ; sorts : tris des tableaux ; zoom : zoom de l'aperçu.
const S = {
  D: { deces: null, capi: null, ratio: null }, files: {}, A: null, R: null, Q: null,
  texts: {}, edits: {}, incl: {}, chartImg: {}, cover: {},
  view: 'import', tab: 'mois', filt: { banque: '', nature: '', classe: '', part: '' }, sorts: {}, live: [], n1: { n: '', m: '' },
  zoom: 0.72, visitedQ: false, exported: false
};
// Menu de gauche : rubriques, regroupées en « Traitement mensuel » et « Pilotage ».
const NAV = [
  { grp: 'Traitement mensuel' },
  { id: 'import', l: 'Import des données', i: 'upload' },
  { id: 'qualite', l: 'Contrôle qualité', i: 'shield' },
  { id: 'dashboard', l: 'Tableau de bord', i: 'grid' },
  { id: 'analyses', l: 'Analyses détaillées', i: 'chart' },
  { id: 'rapport', l: 'Rapport', i: 'doc' },
  { grp: 'Pilotage' },
  { id: 'historique', l: 'Historique des arrêtés', i: 'clock' }
];

/* ==========================================================================
 * BLOC 7.2 — DÉMARRAGE, HABILITATIONS, THÈME
 * --------------------------------------------------------------------------
 * GTA.guard vérifie la session, le compte, le droit d'accès au module et le
 * statut de l'outil ; à défaut : page blanche ou retour au portail.
 * ========================================================================== */
async function boot() {
  hideSplash();
  await GTA.guard('sin');
  purgeOldStorage(); loadParams(); applyPerms(); initChrome();
  GTA.userChip($('#tbRight'), 'sin'); GTA.banner(GTA.cfg);
  $('#app').classList.remove('hidden'); applySide(); renderSide();
  if (location.hash === '#parametres' && GTA.can('adm.sin')) { history.replaceState(null, '', location.pathname); go('parametres'); } else go(S.view);
}
function hideSplash() {
  const sp = $('#splash'); if (!sp) return;
  setTimeout(() => { sp.classList.add('out'); setTimeout(() => sp.remove(), 600); }, Math.max(0, 1050 - performance.now()));
}
/* Habilitations du compte : rapport, exports, paramètres du module */
function applyPerms() {
  const denied = what => async () => { toast(`Votre profil ne permet pas ${what}. Contactez l'administrateur.`, true); };
  if (!GTA.can('sin.rapport')) {
    const i = NAV.findIndex(n => n.id === 'rapport'); if (i >= 0) NAV.splice(i, 1);
    exportPDF = denied('de préparer le rapport'); exportWord = denied('de préparer le rapport');
  }
  if (!GTA.can('sin.exports')) {
    document.body.classList.add('gta-noexport');
    const d = denied('les exports');
    exportTableXlsx = d; exportAllXlsx = d; exportTableDocx = d; exportTableImg = d; exportChartImg = d; exportChartXlsx = d;
  }
  if (GTA.can('adm.sin')) NAV.push({ grp: 'Administration' }, { id: 'parametres', l: 'Paramètres du module', i: 'gear' });
}
/* Thème clair / sombre (préférence commune à tous les modules) */
const isDark = () => document.documentElement.classList.contains('dark');
function setTheme(dark) {
  const r = document.documentElement; r.classList.add('theming'); r.classList.toggle('dark', dark);
  try { localStorage.setItem('gtaca.theme', JSON.stringify(dark ? 'dark' : 'light')); } catch (e) { }
  const b = $('#themeBtn'); if (b) b.title = dark ? 'Mode clair' : 'Mode sombre';
  setTimeout(() => r.classList.remove('theming'), 450);
  if (S.R && ['dashboard', 'analyses', 'qualite', 'historique'].includes(S.view)) go(S.view);
}
function initChrome() {
  const b = $('#themeBtn'); $('.th-sun', b).innerHTML = ic('sun'); $('.th-moon', b).innerHTML = ic('moon');
  b.title = isDark() ? 'Mode clair' : 'Mode sombre'; b.onclick = () => setTheme(!isDark());
  const m = $('#main'); m.addEventListener('scroll', () => document.body.classList.toggle('scrolled', m.scrollTop > 6), { passive: true });
}
/* Signature du concepteur (identité définie dans les paramètres CA Non-vie) */
const SIG = () => { const i = (((GTA.cfg || {}).iard) || {}).identity || {}; return i.showSignature === false ? '' : String(i.signature || 'Conçu par Komi Akée KOLOU').trim(); };
PWA.changed = () => renderSide();
PWA.company = () => P.societe;
/* Indicateur glissant de l'onglet actif */
let lastIndY = null;
function moveInd() {
  const act = $('#side .nav.active'), ind = $('#side .ind'); if (!act || !ind) return;
  const y = act.offsetTop + (act.offsetHeight - 24) / 2;
  ind.style.transition = 'none'; ind.style.transform = `translateY(${lastIndY ?? y}px)`; void ind.offsetHeight; ind.style.transition = '';
  ind.style.transform = `translateY(${y}px)`; lastIndY = y;
}
/* Menu épinglé (par défaut) ou réduit à une colonne d'icônes qui s'ouvre au survol */
function applySide() { document.body.classList.toggle('side-mini', store.get('side', 'pin') === 'mini'); }
function toggleSide() {
  const mini = !document.body.classList.contains('side-mini');
  store.set('side', mini ? 'mini' : 'pin'); document.body.classList.toggle('side-mini', mini);
  const side = $('#side');
  if (mini) { side.classList.add('hold'); side.addEventListener('mouseleave', () => side.classList.remove('hold'), { once: true }); }
  renderSide(); setTimeout(moveInd, 380);
}

/* ==========================================================================
 * BLOC 7.3 — NAVIGATION
 * --------------------------------------------------------------------------
 * Construction du menu, du badge du contrôle qualité et de l'indicateur
 * d'arrêté en haut de l'écran ; changement d'écran.
 * ========================================================================== */
function renderSide() {
  // Nombre de points critiques et d'attention du contrôle qualité (badge du menu).
  const q = S.Q ? S.Q.filter(x => x.n > 0 && x.lvl === 'crit').length : 0;
  const qw = S.Q ? S.Q.filter(x => x.n > 0 && x.lvl === 'warn').length : 0;
  const mini = document.body.classList.contains('side-mini');
  const lbl = mini ? 'Épingler le menu' : 'Réduire le menu';
  $('#side').innerHTML = `<span class="ind" aria-hidden="true"></span>` + NAV.map(n => n.grp ? `<div class="grp">${n.grp}</div>` :
    `<button class="nav ${S.view === n.id ? 'active' : ''}" data-go="${n.id}" title="${n.l}"><span class="nv-ic">${ic(n.i)}</span><span class="nv-l">${n.l}</span>${n.id === 'qualite' && S.Q ? (q || qw ? `<span class="badge">${q + qw}</span>` : `<span class="badge ok">OK</span>`) : ''}</button>`).join('') +
    `<div class="side-end">${installLink()}<button class="nav side-pin" id="sideToggle" type="button" aria-pressed="${!mini}" title="${lbl}"><span class="nv-ic">${ic(mini ? 'pin' : 'collapse')}</span><span class="nv-l">${lbl}</span></button>
    <div class="side-foot">${esc(P.societe)}<br>Sinistralité v${VERSION}<br>Fichiers traités sur ce poste${SIG() ? `<span class="sig">${esc(SIG())}</span>` : ''}</div></div>`;
  $('#sideToggle').onclick = toggleSide;
  moveInd();
  const tb = $('#tbArrete');
  if (S.R) { tb.className = 'tb-arrete'; tb.innerHTML = `<i></i><span>Arrêté de ${esc(S.R.ctx.lbl)}</span>`; }
  else { tb.className = 'tb-arrete off'; tb.innerHTML = '<i></i><span>Aucun arrêté chargé</span>'; }
}
// Change d'écran : les graphiques de l'écran précédent sont détruits pour libérer la mémoire.
function go(v, tab) {
  if (v === 'parametres' && !GTA.can('adm.sin')) v = 'import';
  if (v === 'rapport' && !GTA.can('sin.rapport')) v = 'import';
  S.view = v; if (tab) S.tab = tab; document.body.classList.add('app-on');
  S.live.forEach(c => c.destroy()); S.live = [];
  renderSide();
  const m = $('#main'); m.scrollTop = 0;
  ({ import: vImport, qualite: vQualite, dashboard: vDashboard, analyses: vAnalyses, rapport: vRapport, historique: vHistorique, parametres: vParametres })[v]();
}
// Message affiché dans un écran tant qu'aucun arrêté n'a été analysé.
function needData(title) {
  return `<div class="view-head"><div><h2>${title}</h2></div></div><div class="card"><div class="empty"><h3>Aucun arrêté analysé</h3><p>Importez les bases du mois puis lancez l'analyse pour accéder à cette rubrique.</p><button class="btn primary" data-go="import" style="margin-top:12px">${ic('upload')}Aller à l'import</button></div></div>`;
}
// Barre des 4 étapes : Importer, Contrôler, Analyser, Éditer.
function stepsHTML() {
  const st = [
    { l: 'Importer', s: 'Bases de l\'arrêté', done: !!S.D.deces, cur: S.view === 'import' },
    { l: 'Contrôler', s: 'Qualité des données', done: S.visitedQ && !!S.R, cur: S.view === 'qualite' },
    { l: 'Analyser', s: 'Tableau de bord et analyses', done: !!S.R && ['rapport'].includes(S.view), cur: ['dashboard', 'analyses'].includes(S.view) },
    { l: 'Éditer', s: 'Relecture et exports', done: S.exported, cur: S.view === 'rapport' }
  ];
  return `<div class="steps">${st.map((x, i) => `<div class="step ${x.done ? 'done' : x.cur ? 'cur' : ''}"><b>${x.done ? ic('check').replace('class="i"', 'class="i" style="width:15px;height:15px"') : i + 1}</b><div><span>${x.l}</span><small>${x.s}</small></div></div>`).join('')}</div>`;
}

/* ==========================================================================
 * BLOC 7.4 — ÉCRAN « IMPORT DES DONNÉES »
 * --------------------------------------------------------------------------
 * SÉCURITÉ : les fichiers sont sélectionnés par l'utilisateur (clic ou
 * glisser-déposer). Le navigateur ne donne accès qu'aux fichiers ainsi
 * choisis, jamais au reste du disque. Ils sont lus en mémoire (bloc 2.4).
 * ========================================================================== */
// Les trois types de fichiers attendus.
const KINDS = {
  deces: { t: 'Base sinistres décès', req: true, d: 'Fichier « Base Sin Décès » de l\'arrêté : dossiers décès emprunteur, FAFAPE et Prévoyance Entreprise.' },
  capi: { t: 'Base sinistres capitalisation', req: false, d: 'Fichier « Base Sin Capi » : rachats, termes échus, décès et licenciements des contrats d\'épargne.' },
  ratio: { t: 'Ratio sinistres / primes', req: false, d: 'Fichier « Ratio Sinistre sur Prime » : chiffre d\'affaires et provisions mathématiques par partenaire.' }
};
// Affichage de l'écran : zones de dépôt, choix de l'arrêté, chiffres N-1 facultatifs.
function vImport() {
  const opts = [];
  const A = S.A || (S.D.deces && S.D.deces.arrete != null ? (p => ({ y: p.y, m: p.m }))(dParts(S.D.deces.arrete)) : null);
  const yNow = A ? A.y : new Date().getFullYear();
  $('#main').innerHTML = `
  <div class="view-head"><div><h2>Import des données de l'arrêté</h2><p>Déposez les fichiers Excel du mois (un par un ou tous ensemble). Leur nature est reconnue automatiquement.</p></div>
    <div class="actions"><button class="btn primary" id="runBtn" ${S.D.deces ? '' : 'disabled'}>${ic('play')}Lancer l'analyse</button></div></div>
  ${stepsHTML()}
  <div class="grid g3">${Object.entries(KINDS).map(([k, v]) => dropHTML(k, v)).join('')}</div>
  <div class="grid g2" style="margin-top:16px">
    <div class="card"><div class="card-h"><h3>Arrêté analysé</h3><span class="sub">Détecté à partir des colonnes « SAP au … » de la base décès</span></div>
      <div class="card-b"><div class="form-grid">
        <div class="field"><label>Mois</label><select class="input" id="aM">${MOIS.map((m, i) => `<option value="${i + 1}" ${A && A.m === i + 1 ? 'selected' : ''}>${cap(m)}</option>`).join('')}</select></div>
        <div class="field"><label>Année</label><select class="input" id="aY">${[yNow - 2, yNow - 1, yNow, yNow + 1].map(y => `<option ${y === yNow ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
      </div><div class="hint">${A ? `Arrêté proposé : <b>${monthLabel(A.y, A.m)}</b>. Vous pouvez le corriger si nécessaire.` : 'L\'arrêté sera proposé automatiquement après le chargement de la base décès.'}</div></div></div>
    <div class="card"><div class="card-h"><h3>Comparaisons</h3><span class="sub">Facultatif</span></div>
      <div class="card-b">
        <div class="hint" style="margin-bottom:10px">Le mois précédent est repris automatiquement de l'historique des arrêtés. Pour comparer avec la même période de l'année précédente, renseignez les chiffres ci-dessous s'ils ne figurent pas dans l'historique.</div>
        <div class="form-grid">
          <div class="field"><label>Dossiers décès emprunteur N-1</label><input class="input" id="n1n" inputmode="numeric" value="${esc(S.n1.n)}" placeholder="ex. 768"></div>
          <div class="field"><label>Charge nette N-1 (XOF)</label><input class="input" id="n1m" inputmode="numeric" value="${esc(S.n1.m)}" placeholder="ex. 1 339 000 000"></div>
        </div></div></div>
  </div>
  <input type="file" id="fileIn" accept=".xlsx,.xls,.xlsm" multiple hidden>`;
  // Zone de dépôt visée (le type réel du fichier est de toute façon détecté automatiquement).
  let target = null;
  // Clic ou glisser-déposer sur une zone : ouverture du sélecteur de fichiers ou lecture directe.
  $$('.drop').forEach(d => {
    d.onclick = () => { target = d.dataset.k; $('#fileIn').click(); };
    d.ondragover = e => { e.preventDefault(); d.classList.add('over'); };
    d.ondragleave = () => d.classList.remove('over');
    d.ondrop = e => { e.preventDefault(); d.classList.remove('over'); loadFiles([...e.dataTransfer.files], d.dataset.k); };
  });
  // Après sélection, la valeur du champ est vidée : le navigateur ne garde pas de référence au
  // fichier.
  $('#fileIn').onchange = e => { loadFiles([...e.target.files], target); e.target.value = ''; };
  $('#runBtn').onclick = () => runAnalysis();
  ['n1n', 'n1m'].forEach(id => $('#' + id).oninput = e => { S.n1[id === 'n1n' ? 'n' : 'm'] = e.target.value; });
}
// Carte de chaque zone de dépôt : nom du fichier, nombre de lignes, période couverte, arrêté
// détecté.
function dropHTML(k, v) {
  const f = S.files[k], d = S.D[k];
  let st = 'Cliquez ou déposez le fichier ici.';
  if (d) {
    if (k === 'ratio') st = `<b>${esc(f.name)}</b><br>${d.rows.length} partenaires · feuille « ${esc(d.sheet)} »${d.total ? ' · total S/P ' + fPct(ratio(d.total.sin, d.total.ca + d.total.pmo - d.total.pmc)) : ''}`;
    else {
      const ds = d.rows.map(r => r.dSaisie).filter(x => x != null);
      st = `<b>${esc(f.name)}</b><br>${fInt(d.rows.length)} lignes · ${d.colsFound.length} colonnes reconnues<br>Saisies du ${fDate(Math.min(...ds))} au ${fDate(Math.max(...ds))}` + (k === 'deces' ? `<br>Arrêté détecté : <b>${d.arrete != null ? fDate(d.arrete) : '–'}</b>` : '');
    }
  }
  return `<div class="drop ${d ? 'ok' : ''}" data-k="${k}"><div class="row"><div class="ic">${ic(d ? 'check' : 'file')}</div><div class="${v.req ? 'req' : 'opt'}">${v.req ? 'Obligatoire' : 'Facultatif'}</div></div>
    <h4>${v.t}</h4><p>${v.d}</p><div class="st">${st}</div></div>`;
}
// Lecture des fichiers choisis : détection du type (bloc 2.5), lecture (blocs
// 2.6 et 2.7), proposition de l'arrêté. Un fichier non reconnu est refusé
// avec un message explicatif.
async function loadFiles(files, hint) {
  for (const f of files) {
    busy(true, `Lecture de ${f.name}…`); await tick();
    try {
      const wb = await readBook(f); const det = detectBook(wb);
      if (!det) throw new Error('Structure non reconnue : aucune feuille ne contient les colonnes attendues.');
      const parsed = det.type === 'ratio' ? parseRatio(det) : parseSinistres(det, det.type);
      S.D[det.type] = parsed; S.files[det.type] = f;
      if (det.type === 'deces' && parsed.arrete != null) { const p = dParts(parsed.arrete); S.A = { y: p.y, m: p.m }; }
      toast(`${KINDS[det.type].t} chargée (${f.name}).` + (hint && hint !== det.type ? ' Le fichier a été classé automatiquement.' : ''));
    } catch (e) { console.error(e); busy(false); await modal('Fichier non pris en charge', `<p><b>${esc(f.name)}</b></p><p>${esc(e.message)}</p>`); }
  }
  // Tout nouveau chargement efface les résultats précédents (ils devront être recalculés).
  busy(false); S.R = null; S.Q = null; vImport(); renderSide();
}
// Lancement de l'analyse : calculs (fichier 3), contrôle qualité, commentaires
// automatiques (fichier 4), puis reprise du brouillon de rapport de cet
// arrêté s'il existe.
async function runAnalysis(opt = {}) {
  if (!S.D.deces) return;
  // Arrêté lu dans l'écran d'import.
  const A = opt.A || { y: +$('#aY').value, m: +$('#aM').value };
  busy(true, 'Calculs en cours…'); await tick();
  try {
    S.A = A;
    const n1 = { n: num(S.n1.n) || null, m: num(S.n1.m) || null };
    S.R = compute(S.D, A, { n1 });
    S.Q = qualityChecks(S.D, S.R);
    S.texts = genTexts(S.R); S.chartImg = {};
    // Brouillon éventuel (commentaires modifiés, choix d'inclusion, page de garde) enregistré sur
    // ce poste.
    const dr = store.get('draft.' + monthKey(A.y, A.m), null);
    S.edits = dr?.edits || {}; S.incl = dr?.incl || {};
    S.cover = Object.assign({ titre: `Rapport sur l'étude statistique de la base sinistres`, sousTitre: `Arrêté du mois de ${S.R.ctx.lbl}`, auteur: P.auteur, direction: P.direction, date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) }, dr?.cover || {});
    busy(false);
    // Historique agrégé (indicateurs uniquement, aucune ligne de sinistre) : ajout automatique
    // si l'arrêté n'y figure pas ou s'il provient d'un calcul de l'outil (une saisie manuelle est conservée).
    { const key = monthKey(A.y, A.m), h = getHistory(), ex = h.find(x => x.key === key);
      if (!ex || ex.src === 'outil') setHistory(h.filter(x => x.key !== key).concat([snapshot(S.R)])); }
    // S'il existe des points critiques, l'outil ouvre d'abord le contrôle qualité.
    const crit = S.Q.filter(q => q.n > 0 && q.lvl === 'crit').length;
    toast(`Analyse de l'arrêté de ${S.R.ctx.lbl} terminée.`);
    go(crit ? 'qualite' : 'dashboard');
  } catch (e) { console.error(e); busy(false); modal('Erreur de calcul', `<p>${esc(e.message)}</p><pre style="font-size:11px;white-space:pre-wrap">${esc(e.stack || '')}</pre>`); }
}
// Enregistre le brouillon du rapport (commentaires modifiés, éléments inclus,
// page de garde) dans le stockage local, pour le retrouver à la prochaine session.
function saveDraft() { if (S.R) store.set('draft.' + monthKey(S.A.y, S.A.m), { edits: S.edits, incl: S.incl, cover: S.cover }); }

/* ==========================================================================
 * BLOC 7.5 — TABLEAUX ET GRAPHIQUES À L'ÉCRAN
 * --------------------------------------------------------------------------
 * Tableaux triables (clic sur un en-tête), cartes avec boutons d'export,
 * création des graphiques interactifs.
 * ========================================================================== */
// Tableau HTML interactif : tri, carte de chaleur, pastilles d'appréciation S/P, ligne de total.
function uiTableHTML(tb) {
  const s = S.sorts[tb.id]; let rows = tb.rows.slice();
  if (s) rows.sort((a, b) => { const x = a[s.k], y = b[s.k]; const r = (typeof x === 'number' || typeof y === 'number') ? (x ?? -Infinity) - (y ?? -Infinity) : sortAlpha(x ?? '', y ?? ''); return s.d * r; });
  const heatMax = tb.heat ? Math.max(...tb.rows.flatMap(r => tb.cols.filter(c => c.t !== 'txt').map(c => r[c.k] ?? 0))) : 0;
  const stCls = v => v === 'Déficitaire' ? 'crit' : v === 'Vigilance' ? 'warn' : v === 'Conforme' ? 'ok' : '';
  const cellv = (r, c) => tb.status === c.k && r[c.k] && r[c.k] !== '–' ? `<span class="pill ${stCls(r[c.k])}">${esc(r[c.k])}</span>` : esc(fmtCell(r[c.k], c.t));
  return `<div class="tbl-wrap"><table class="dt ${tb.heat ? 'heat' : ''}"><thead><tr>${tb.cols.map(c => `<th class="${isNumT(c.t) ? 'n' : ''} ${s && s.k === c.k ? 'sorted' : ''}" data-sort="${tb.id}|${c.k}">${esc(c.l)}<span class="ar">${s && s.k === c.k ? (s.d > 0 ? '▲' : '▼') : '↕'}</span></th>`).join('')}</tr></thead>
  <tbody>${rows.map(r => `<tr>${tb.cols.map(c => `<td class="${isNumT(c.t) ? 'n' : ''}" style="${tb.heat && c.t !== 'txt' ? heatBg(r[c.k], heatMax) : ''}">${cellv(r, c)}</td>`).join('')}</tr>`).join('')}</tbody>
  ${tb.total ? `<tfoot><tr>${tb.cols.map((c, i) => `<td class="${isNumT(c.t) ? 'n' : ''}">${i === 0 ? esc(tb.total[c.k] ?? 'Total') : tb.total[c.k] == null ? '' : tb.status === c.k ? `<span class="pill ${stCls(tb.total[c.k])}">${esc(tb.total[c.k])}</span>` : esc(fmtCell(tb.total[c.k], c.t))}</td>`).join('')}</tr></tfoot>` : ''}</table></div>
  ${tb.source ? `<div class="tnote">Source : ${esc(srcTxt(tb))}</div>` : ''}`;
}
// Boutons d'export d'un tableau : Excel, Word, Image.
function toolsTable(id) { return `<button class="btn sm ghost" data-x="txls" data-id="${id}" title="Exporter en Excel">${ic('xls')}Excel</button><button class="btn sm ghost" data-x="tdoc" data-id="${id}" title="Exporter en Word">${ic('word')}Word</button><button class="btn sm ghost" data-x="timg" data-id="${id}" title="Exporter en image PNG">${ic('img')}Image</button>`; }
// Boutons d'export d'un graphique : Image, Données.
function toolsChart(id) { return `<button class="btn sm ghost" data-x="cimg" data-id="${id}" title="Exporter le graphique en image PNG">${ic('img')}Image</button><button class="btn sm ghost" data-x="cxls" data-id="${id}" title="Données du graphique en Excel">${ic('xls')}Données</button>`; }
// Carte contenant un graphique.
function chartCard(ch, opts = {}) {
  return `<div class="card" data-card="c:${ch.id}"><div class="card-h"><h3>${esc(opts.title || ch.title)}</h3><div class="tools">${toolsChart(ch.id)}</div></div><div class="card-b"><div class="chart-box" style="height:${chartHeight(ch)}px"><canvas data-chart="${ch.id}"></canvas></div></div></div>`;
}
// Création des graphiques Chart.js dans les zones prévues de l'écran.
/* Mode sombre : textes et quadrillages des graphiques affichés à l'écran (les exports restent clairs) */
function darkify(cfg) {
  if (!document.documentElement.classList.contains('dark')) return cfg;
  const o = cfg.options || {}, sc = o.scales || {}, p = o.plugins || {};
  for (const k in sc) { const a = sc[k]; if (a.ticks) a.ticks = Object.assign({}, a.ticks, { color: '#BFAFA3' }); if (a.grid && a.grid.display !== false) a.grid = Object.assign({}, a.grid, { color: 'rgba(255,255,255,.07)' }); if (a.border && a.border.color) a.border = Object.assign({}, a.border, { color: '#4A3A31' }); }
  if (p.legend && p.legend.labels) p.legend.labels.color = '#E8DCD2';
  if (p.title) p.title.color = '#F6E3D3';
  if (p.datalabels && typeof p.datalabels.color === 'string') p.datalabels.color = '#F2E9E2';
  return cfg;
}
function mountCharts(scope, src) {
  $$('canvas[data-chart]', scope).forEach(cv => {
    const ch = (src || S.R.charts)[cv.dataset.chart]; if (!ch) return;
    S.live.push(new Chart(cv.getContext('2d'), darkify(chartConfig(ch))));
  });
}
// Gestion centralisée des clics : changement d'écran, tri d'un tableau et
// boutons d'export (Excel, Word, Image, Données). Un export n'a lieu que
// sur ce clic volontaire.
document.addEventListener('click', async e => {
  const g = e.target.closest('[data-go]'); if (g) { const [v, t] = g.dataset.go.split(':'); go(v, t); return; }
  const th = e.target.closest('th[data-sort]');
  if (th) { const [id, k] = th.dataset.sort.split('|'); const s = S.sorts[id]; S.sorts[id] = s && s.k === k ? (s.d === 1 ? { k, d: -1 } : null) : { k, d: 1 }; if (!S.sorts[id]) delete S.sorts[id]; const tb = findTable(id); const card = th.closest('[data-tbl]'); if (card && tb) card.innerHTML = uiTableHTML(tb); return; }
  const x = e.target.closest('[data-x]'); if (!x) return;
  const id = x.dataset.id;
  try {
    if (x.dataset.x === 'txls') exportTableXlsx(findTable(id));
    else if (x.dataset.x === 'tdoc') await exportTableDocx(findTable(id));
    else if (x.dataset.x === 'timg') await exportTableImg(findTable(id));
    else if (x.dataset.x === 'cimg') exportChartImg(findChart(id));
    else if (x.dataset.x === 'cxls') exportChartXlsx(findChart(id));
  } catch (err) { console.error(err); toast('Export impossible : ' + err.message, true); }
});
// Tableaux et graphiques propres au tableau de bord et à l'historique.
let DASH = { tables: {}, charts: {} };
// Recherche d'un tableau ou d'un graphique par son identifiant, pour l'export.
const findTable = id => (S.R && S.R.tables[id]) || DASH.tables[id] || (S.extraTables || {})[id];
const findChart = id => (S.R && S.R.charts[id]) || DASH.charts[id];
// Carte contenant un tableau.
function tableCard(tb, o = {}) {
  return `<div class="card" data-card="t:${tb.id}"><div class="card-h"><div><h3>${esc(o.title || tb.title)}</h3></div><div class="tools">${toolsTable(tb.id)}</div></div><div data-tbl="${tb.id}">${uiTableHTML(tb)}</div>${o.after || ''}</div>`;
}

/* ==========================================================================
 * BLOC 7.6 — ÉCRAN « CONTRÔLE QUALITÉ »
 * --------------------------------------------------------------------------
 * Synthèse (contrôles réalisés, points critiques, d'attention,
 * informations) et liste des contrôles avec détail des lignes concernées
 * et export Excel des anomalies.
 * ========================================================================== */
function vQualite() {
  if (!S.R) { $('#main').innerHTML = needData('Contrôle qualité des données'); return; }
  S.visitedQ = true;
  const Q = S.Q; const n = l => Q.filter(q => q.n > 0 && q.lvl === l).length;
  const lvlL = { crit: 'Critique', warn: 'Attention', info: 'Information' };
  $('#main').innerHTML = `
  <div class="view-head"><div><h2>Contrôle qualité des données</h2><p>Vérifications automatiques effectuées sur la base sinistres décès de l'arrêté de ${esc(S.R.ctx.lbl)}.</p></div>
  <div class="actions"><button class="btn" id="qx">${ic('xls')}Exporter les anomalies</button><button class="btn primary" data-go="dashboard">Continuer vers le tableau de bord</button></div></div>
  ${stepsHTML()}
  <div class="grid g4" style="margin-bottom:18px">
    ${kpi('Contrôles réalisés', Q.length, '', 'Règles appliquées à chaque ligne')}
    ${kpi('Points critiques', n('crit'), '', 'Peuvent fausser une analyse du rapport')}
    ${kpi('Points d\'attention', n('warn'), '', 'À vérifier avec la gestion sinistres')}
    ${kpi('Informations', n('info'), '', 'Sans incidence directe sur le rapport')}
  </div>
  <div class="card"><div class="card-h"><h3>Résultats des contrôles</h3><span class="sub">${fInt(S.D.deces.rows.length)} lignes contrôlées · ${fInt(S.R.ctx.nReel)} nouveaux dossiers analysés</span></div><div class="card-b">
  ${Q.map((q, i) => `<div class="alert ${q.n ? q.lvl : 'ok'}"><span class="tag">${q.n ? lvlL[q.lvl] : 'Conforme'}</span><div style="flex:1"><div class="t">${esc(q.label)} — ${fInt(q.n)} ${plural(q.n, 'ligne')}</div><div class="m">${q.n ? esc(q.expl) : 'Aucune anomalie détectée.'}</div><div class="qd" id="qd${i}"></div></div>${q.n && q.rows.length ? `<button class="btn sm act" data-q="${i}">${ic('list')}Détail</button>` : q.tableRef ? `<button class="btn sm act" data-qt="${q.tableRef}">${ic('list')}Détail</button>` : ''}</div>`).join('')}
  </div></div>`;
  // Bouton « Détail » : affiche les lignes concernées par l'anomalie.
  $$('[data-q]').forEach(b => b.onclick = () => {
    const i = +b.dataset.q, box = $('#qd' + i);
    if (box.innerHTML) { box.innerHTML = ''; return; }
    const tb = qTable(Q[i]); S.extraTables = Object.assign(S.extraTables || {}, { [tb.id]: tb });
    box.innerHTML = `<div class="card" style="margin-top:10px"><div class="card-h"><h3 style="font-size:13px">${esc(Q[i].label)}</h3><div class="tools">${toolsTable(tb.id)}</div></div><div data-tbl="${tb.id}">${uiTableHTML(tb)}</div></div>`;
  });
  $$('[data-qt]').forEach(b => b.onclick = () => { const box = b.parentElement.querySelector('.qd'); if (box.innerHTML) { box.innerHTML = ''; return; } const tb = S.R.tables[b.dataset.qt]; box.innerHTML = `<div class="card" style="margin-top:10px"><div data-tbl="${tb.id}">${uiTableHTML(tb)}</div></div>`; });
  // Export Excel : une feuille de synthèse puis une feuille par anomalie.
  $('#qx').onclick = () => {
    const wb = XLSX.utils.book_new(); let k = 0;
    const sum = XLSX.utils.aoa_to_sheet([['Contrôle', 'Niveau', 'Lignes', 'Commentaire']].concat(Q.map(q => [q.label, lvlL[q.lvl], q.n, q.expl])));
    sum['!cols'] = [{ wch: 50 }, { wch: 12 }, { wch: 8 }, { wch: 100 }]; XLSX.utils.book_append_sheet(wb, sum, 'Synthèse');
    Q.filter(q => q.n && q.rows.length).forEach(q => { k++; XLSX.utils.book_append_sheet(wb, tableSheet(qTable(q)), (k + ' ' + q.label).replace(/[\\\/\?\*\[\]:]/g, ' ').slice(0, 31)); });
    XLSX.writeFile(wb, `Controle_qualite_${fileSafe(S.R.ctx.lbl)}.xlsx`);
  };
}
// Tableau de détail d'une anomalie (sans nom d'assuré).
function qTable(q) {
  return T('q_' + slug(q.label), q.label, [{ k: 'l', l: 'Ligne Excel', t: 'int' }, { k: 'sin', l: 'N° sinistre', t: 'txt' }, { k: 'pol', l: 'N° police', t: 'txt' }, { k: 'code', l: 'Code cat.', t: 'txt' }, { k: 'banque', l: 'Banque', t: 'txt' },
    { k: 'eff', l: 'Date d\'effet', t: 'txt' }, { k: 'surv', l: 'Survenance', t: 'txt' }, { k: 'decl', l: 'Déclaration', t: 'txt' }, { k: 'sais', l: 'Saisie', t: 'txt' }], q.rows, { source: q.rows.length < q.n ? `500 premières lignes sur ${q.n}.` : '' });
}
// Vignette d'indicateur clé (KPI).
function kpi(l, v, unit, d, delta) {
  return `<div class="card kpi"><div class="l">${l}</div><div class="v">${typeof v === 'number' ? fInt(v) : v}${unit ? `<small>${unit}</small>` : ''}</div><div class="d">${delta || ''}${d ? `<span>${d}</span>` : ''}</div></div>`;
}
// Pastille de variation : rouge si hausse de la sinistralité, verte si baisse.
function deltaHTML(v, inverse) { if (v == null || !isFinite(v)) return ''; const cls = Math.abs(v) < 0.005 ? 'flat' : (v > 0) !== !!inverse ? 'up' : 'down'; return `<span class="delta ${cls}">${fPctS(v)}</span>`; }

/* ==========================================================================
 * BLOC 7.7 — ÉCRAN « TABLEAU DE BORD »
 * --------------------------------------------------------------------------
 * Indicateurs de l'arrêté, filtres (banque, nature, ancienneté, groupe),
 * indicateurs et graphiques filtrés, points d'attention et S/P.
 * ========================================================================== */
function vDashboard() {
  if (!S.R) { $('#main').innerHTML = needData('Tableau de bord'); return; }
  const R = S.R, c = R.ctx, reel = R.seg.reel, F = S.filt;
  const opt = (arr, v) => `<option value="">Tous</option>` + arr.map(x => `<option ${String(x) === v ? 'selected' : ''} value="${esc(x)}">${esc(x)}</option>`).join('');
  const banks = [...new Set(reel.map(r => r.banque || 'Non renseignée'))].sort(sortAlpha);
  const nats = [...new Set(reel.map(r => r.nature))].sort(sortAlpha);
  const parts = [...new Set(reel.map(r => r.part))].sort(sortAlpha);
  // Application des filtres choisis aux nouveaux dossiers de l'exercice.
  const fr = reel.filter(r => (!F.banque || (r.banque || 'Non renseignée') === F.banque) && (!F.nature || r.nature === F.nature) && (!F.classe || r.classeLib === F.classe) && (!F.part || r.part === F.part));
  const filtered = Object.values(F).some(Boolean);
  const N = fr.length, M = sum(fr, r => r.cn);
  const clo = fr.filter(r => nk(r.sort).startsWith('clotur')).length;
  const prec = fr.filter(r => r.classe != null && r.classe <= 3).length;
  const peM = sum(fr.filter(r => r.isPE), r => r.cn);
  const prev = c.prev;
  // Graphiques recalculés à chaque changement de filtre.
  const months = []; for (let m = 1; m <= R.A.m; m++) months.push(m);
  const gB = aggNM(fr, r => r.banque || 'Non renseignée', byMontant).list.slice(0, 12);
  const gN = aggNM(fr, r => r.nature, byNombre).list;
  const CL = classLabels();
  DASH.charts = {
    dMois: C('dMois', `Nouveaux dossiers saisis par mois en ${R.A.y}`, 'bar', months.map(m => MOIS_C[m - 1]), [{ name: 'Dossiers', data: months.map(m => fr.filter(r => r.sy === R.A.y && r.sm === m).length) }], { highlightLast: true }),
    dBanque: C('dBanque', 'Charge nette par banque (XOF)', 'hbar', gB.map(o => o.k), [{ name: 'Charge nette', data: gB.map(o => o.m) }], { unit: 'xof' }),
    dNature: C('dNature', 'Répartition par nature', 'hbar', gN.map(o => o.k), [{ name: 'Part en nombre', data: gN.map(o => o.pn) }, { name: 'Part en montant', data: gN.map(o => o.pm) }], { unit: 'pct' }),
    dClasse: C('dClasse', 'Ancienneté du contrat à la survenance', 'bar', CL, [{ name: 'Part en nombre', data: CL.map((l, i) => ratio(fr.filter(r => r.classe === i + 1).length, N)) }, { name: 'Part en montant', data: CL.map((l, i) => ratio(sum(fr.filter(r => r.classe === i + 1), r => r.cn), M)) }], { unit: 'pct' })
  };
  const al = R.alerts;
  $('#main').innerHTML = `
  <div class="view-head"><div><h2>Tableau de bord — ${esc(c.lbl)}</h2><p>Indicateurs clés de la sinistralité décès emprunteur et points d'attention de l'arrêté.</p></div>
  <div class="actions"><button class="btn" data-go="analyses">${ic('chart')}Analyses détaillées</button><button class="btn primary" data-go="rapport">${ic('doc')}Préparer le rapport</button></div></div>
  <div class="grid g4" style="margin-bottom:16px">
    ${kpi('Dossiers traités', c.n2, '', prev ? `vs ${fInt(prev.n2)} à fin ${prev.label}` : 'Décès emprunteur', prev ? deltaHTML(variation(c.n2, prev.n2)) : '')}
    ${kpi('Charge nette', fNum(c.m2 / 1e6, 1), 'M XOF', prev && prev.m2 ? `vs ${fNum(prev.m2 / 1e6, 1)} M à fin ${prev.label}` : 'Décès emprunteur', prev && prev.m2 ? deltaHTML(variation(c.m2, prev.m2)) : '')}
    ${kpi('Traités dans le mois', c.nMois, '', `${fNum(c.mMois / 1e6, 1)} M XOF · ${fInt(c.nPE)} perte d'emploi`)}
    ${kpi('Ratio S/P global', c.sp ? fPct(c.sp.t.sp, 1) : '–', '', c.sp ? `${c.sp.deficit.length} ${plural(c.sp.deficit.length, 'partenaire')} au-delà de ${fPct(P.seuilSP, 0)}` : 'Fichier S/P non chargé')}
  </div>
  <div class="filters"><label>Banque</label><select data-f="banque">${opt(banks, F.banque)}</select><label>Nature</label><select data-f="nature">${opt(nats, F.nature)}</select>
    <label>Ancienneté</label><select data-f="classe">${opt(CL, F.classe)}</select><label>Groupe</label><select data-f="part">${opt(parts, F.part)}</select>
    ${filtered ? `<button class="btn sm ghost" id="fReset">Réinitialiser</button>` : ''}<span class="muted" style="margin-left:auto;font-size:12px">Filtres appliqués aux ${fInt(c.nReel)} nouveaux dossiers de l'exercice</span></div>
  <div class="grid g4" style="margin-bottom:16px">
    ${kpi('Nouveaux dossiers', N, '', filtered ? `${fPct(N / c.nReel)} du total` : `Exercice ${R.A.y}`)}
    ${kpi('Coût moyen', N ? fNum(M / N / 1e6, 2) : '–', 'M XOF', `Charge : ${fNum(M / 1e6, 1)} M XOF`)}
    ${kpi('Taux de clôture', N ? fPct(clo / N, 1) : '–', '', `${fInt(clo)} dossiers clôturés`)}
    ${kpi(`Sinistres ≤ ${P.bornes[2]} mois`, N ? fPct(prec / N, 1) : '–', '', `Perte d'emploi : ${M ? fPct(peM / M, 1) : '–'} de la charge`)}
  </div>
  <div class="grid g2">
    ${chartCard(DASH.charts.dMois)}
    <div class="card"><div class="card-h"><h3>Points d'attention</h3><span class="sub">${al.length} ${plural(al.length, 'signal', 'signaux')}</span></div><div class="card-b" style="max-height:${chartHeight(DASH.charts.dMois) + 2}px;overflow:auto">
      ${al.length ? al.map(a => `<div class="alert ${a.lvl}"><span class="tag">${a.lvl === 'crit' ? 'Alerte' : a.lvl === 'warn' ? 'Vigilance' : 'Info'}</span><div><div class="t">${esc(a.t)}</div><div class="m">${esc(a.m)}</div></div>${a.go ? `<button class="btn sm act" data-go="${a.go}">Voir</button>` : ''}</div>`).join('') : '<div class="alert ok"><span class="tag">OK</span><div><div class="t">Aucun signal particulier</div></div></div>'}
    </div></div>
    ${chartCard(DASH.charts.dBanque)}
    ${chartCard(DASH.charts.dNature)}
    ${chartCard(DASH.charts.dClasse)}
    ${R.charts.sp ? chartCard(R.charts.sp) : ''}
  </div>`;
  // Création des graphiques, puis branchement des listes de filtres.
  mountCharts($('#main'), Object.assign({}, R.charts, DASH.charts));
  $$('[data-f]').forEach(s => s.onchange = () => { S.filt[s.dataset.f] = s.value; go('dashboard'); });
  if ($('#fReset')) $('#fReset').onclick = () => { S.filt = { banque: '', nature: '', classe: '', part: '' }; go('dashboard'); };
}

/* ==========================================================================
 * BLOC 7.8 — ÉCRAN « ANALYSES DÉTAILLÉES »
 * --------------------------------------------------------------------------
 * Sept onglets regroupant tableaux, graphiques et commentaires proposés.
 * Chaque élément s'exporte individuellement.
 * ========================================================================== */
// Contenu de chaque onglet : tableau, graphique et commentaires associés.
const ATABS = [
  { id: 'mois', l: 'Arrêté du mois', items: [{ tbl: 'synthese', ch: 'evolution', p: ['synthese'] }, { tbl: 'reeval', p: ['reeval'] }, { tbl: 'coass', p: ['coass'] }, { tbl: 'declaration', p: ['declaration'] }, { tbl: 'traitement', ch: 'traitement', p: ['traitement'] }, { tbl: 'sort', p: ['sort'] }, { tbl: 'moisNature', ch: 'moisNature', p: ['moisNatureN', 'moisNatureM'] }] },
  { id: 'pe', l: "Perte d'emploi", items: [{ tbl: 'peMotif', ch: 'peMotif', p: ['peMotif'] }, { tbl: 'peEntreprise', p: ['peEntreprise'] }, { tbl: 'peBanque', p: ['peBanque'] }] },
  { id: 'annee', l: 'Exercice', items: [{ tbl: 'banque', ch: 'banque', p: ['banque', 'banqueN', 'banqueM', 'dureeAvant', 'ageMoyen', 'dureePret'] }, { ch: 'banqueM' }, { tbl: 'nature', ch: 'nature', p: ['natureN', 'natureM'] }, { tbl: 'classe', ch: 'classe', p: ['classe'] }, { tbl: 'matN', p: ['matrice'] }, { tbl: 'matM' }, { tbl: 'precoce' }, { tbl: 'classeAge', ch: 'classeAge', p: ['classeAge'] }, { ch: 'classeDuree' }, { tbl: 'classeMontant', ch: 'classeMontant', p: ['classeMontant'] }, { tbl: 'natBanqueN', p: ['natBanque'] }, { tbl: 'natBanqueM' }, { tbl: 'natBanque' }] },
  { id: 'part', l: 'Partenaires', items: [{ tbl: 'partenaire', p: ['partenaire'] }, { tbl: 'partenaireClasse' }, { tbl: 'ge', p: ['ge'] }] },
  { id: 'sp', l: 'Ratio S/P', items: [{ tbl: 'sp', ch: 'sp', p: ['sp'] }, { tbl: 'rapprochement' }] },
  { id: 'delais', l: 'Délais de gestion', items: [{ tbl: 'delais', ch: 'delais', p: ['delais'] }, { tbl: 'delaisBanque' }] },
  { id: 'capi', l: 'Capitalisation', items: [{ tbl: 'capiNature', ch: 'capiNature', p: ['capi'] }, { tbl: 'capiProduit', ch: 'capiProduit' }, { tbl: 'capiMatN' }, { tbl: 'capiMatM' }] }
];
// Affichage de l'onglet choisi (les éléments sans données sont masqués).
function vAnalyses() {
  if (!S.R) { $('#main').innerHTML = needData('Analyses détaillées'); return; }
  const R = S.R; const tab = ATABS.find(t => t.id === S.tab) || ATABS[0];
  const items = tab.items.filter(it => (it.tbl && R.tables[it.tbl]) || (it.ch && R.charts[it.ch]));
  $('#main').innerHTML = `
  <div class="view-head"><div><h2>Analyses détaillées</h2><p>Tableaux triables (clic sur un en-tête) et graphiques exportables individuellement en Excel, Word ou image.</p></div>
  <div class="actions"><button class="btn" id="allX">${ic('xls')}Tous les tableaux (Excel)</button></div></div>
  <div class="tabs">${ATABS.map(t => `<button class="tab ${t.id === tab.id ? 'active' : ''}" data-go="analyses:${t.id}">${t.l}</button>`).join('')}</div>
  ${items.length ? items.map(it => {
    const tb = R.tables[it.tbl], ch = R.charts[it.ch];
    const com = (it.p || []).map(p => curText(p)).filter(Boolean).map(t => esc(t).replace(/\n\s*\n/g, '<br><br>')).join('<br><br>');
    return `<div class="sec-title"><h3>${esc(tb ? tb.title : ch.title)}</h3></div>
      <div class="grid ${tb && ch && tb.cols.length <= 6 && !ch.tall ? 'g2' : ''}">${ch ? chartCard(ch) : ''}${tb ? tableCard(tb) : ''}</div>
      ${com ? `<div class="comment"><b>Commentaire proposé.</b> ${com}</div>` : ''}`;
  }).join('') : `<div class="card"><div class="empty"><h3>Aucune donnée</h3><p>${tab.id === 'capi' ? 'La base sinistres capitalisation n\'a pas été chargée.' : tab.id === 'sp' ? 'Le fichier du ratio sinistres / primes n\'a pas été chargé.' : 'Rien à afficher pour cet onglet.'}</p></div></div>`}`;
  mountCharts($('#main'));
  $('#allX').onclick = exportAllXlsx;
}

/* ==========================================================================
 * BLOC 7.9 — ÉCRAN « RAPPORT » : RELECTURE, MODIFICATION ET EXPORT
 * --------------------------------------------------------------------------
 * À gauche, l'éditeur : page de garde, puis chaque section avec ses
 * commentaires modifiables et ses cases d'inclusion des tableaux et
 * graphiques. À droite, l'aperçu A4, identique au PDF, mis à jour
 * automatiquement 0,65 seconde après chaque modification.
 * Les commentaires modifiés sont signalés « Modifié » et peuvent être
 * ramenés au texte automatique à tout moment.
 * ========================================================================== */
let prevTimer = null;
function vRapport() {
  if (!S.R) { $('#main').innerHTML = needData('Rapport'); return; }
  const R = S.R; S.texts.methodo = methodoText(R); const plan = reportPlan(R);
  // Regroupement du plan par grande partie (chaque partie devient un volet repliable).
  const groups = []; let cur = null;
  for (const b of plan) { if (b.h === 1) { cur = { h: b, items: [] }; groups.push(cur); } else if (cur) cur.items.push(b); }
  const nMod = Object.keys(S.edits).length;
  $('#main').innerHTML = `
  <div class="view-head"><div><h2>Relecture et édition du rapport</h2><p>Les commentaires sont rédigés automatiquement à partir des chiffres. Ajustez-les, choisissez les tableaux et graphiques, puis exportez.</p></div>
  <div class="actions"><button class="btn" id="xAll">${ic('xls')}Tableaux Excel</button><button class="btn" id="xWord">${ic('word')}Exporter Word</button><button class="btn primary" id="xPdf">${ic('pdf')}Exporter PDF</button></div></div>
  <div class="rep">
    <div class="rep-edit">
      <details class="sec-edit" open><summary><span class="num"></span>Page de garde<span class="chev">${ic('chev')}</span></summary><div class="body">
        ${[['titre', 'Titre'], ['sousTitre', 'Sous-titre'], ['auteur', 'Rédigé par'], ['direction', 'Direction'], ['date', 'Date d\'édition']].map(([k, l]) => `<div class="field" style="margin:0"><label>${l}</label><input class="input" data-cv="${k}" value="${esc(S.cover[k] || '')}"></div>`).join('')}
      </div></details>
      ${groups.map((g, gi) => `<details class="sec-edit" ${gi === 0 ? '' : ''}><summary><span class="num">${esc(g.h.num || '')}</span>${esc(g.h.t)}<span class="chev">${ic('chev')}</span></summary><div class="body">
        ${g.items.map(b => {
          if (b.h) return `<div style="font-weight:650;color:var(--orange-d);font-size:12.5px;margin-top:4px">${esc(b.num)} ${esc(b.t)}</div>`;
          const id = blockId(b);
          if (b.p) { const mod = S.edits[b.p] != null; return `<div class="pblock" data-pid="${b.p}"><div class="ph">${ic('doc')}Commentaire<span class="st ${mod ? 'mod' : ''}">${mod ? 'Modifié' : 'Automatique'}</span>${mod ? `<button class="btn sm ghost" style="margin-left:auto" data-reset="${b.p}">${ic('refresh')}Texte automatique</button>` : ''}</div><textarea data-p="${b.p}" rows="${Math.min(12, Math.max(3, Math.ceil(curText(b.p).length / 70)))}">${esc(curText(b.p))}</textarea></div>`; }
          const o = b.tbl ? R.tables[b.tbl] : R.charts[b.ch]; if (!o) return '';
          return `<label class="oblock"><input type="checkbox" data-inc="${id}" ${isIncl(b) ? 'checked' : ''}><span class="k">${b.tbl ? 'Tableau' : 'Graphique'}</span>${esc(o.title)}</label>`;
        }).join('')}
      </div></details>`).join('')}
      <div class="row" style="margin:10px 0 20px"><button class="btn sm" id="resetAll">${ic('refresh')}Rétablir tous les textes automatiques</button><span class="hint">${nMod} ${plural(nMod, 'commentaire modifié', 'commentaires modifiés')} · enregistrement automatique</span></div>
    </div>
    <div class="rep-prev"><div class="zoom"><button class="btn sm" id="zOut">${ic('zoomout')}</button><span id="zLbl">${Math.round(S.zoom * 100)} %</span><button class="btn sm" id="zIn">${ic('zoomin')}</button><span class="muted">Aperçu au format A4, identique au PDF</span><span class="pc" id="pc"></span></div><div class="pages-wrap" id="pages"></div></div>
  </div>`;
  // Reconstruction de l'aperçu A4 en conservant la position de lecture.
  const refresh = () => {
    const host = $('#pages'); const sc = host.parentElement.scrollTop;
    host.style.transform = 'none';
    const n = buildReportPages(host, R);
    $('#pc').textContent = `${n} pages`;
    applyZoom(); host.parentElement.scrollTop = sc;
  };
  // Zoom de l'aperçu (réduction visuelle uniquement, sans effet sur le PDF).
  const applyZoom = () => { const host = $('#pages'); host.style.transform = `scale(${S.zoom})`; host.style.height = (host.scrollHeight * S.zoom) + 'px'; host.style.marginBottom = '0'; $('#zLbl').textContent = Math.round(S.zoom * 100) + ' %'; host.style.transformOrigin = 'top center'; };
  // Mise à jour différée : l'aperçu n'est reconstruit qu'après une courte pause de frappe.
  const later = () => { clearTimeout(prevTimer); prevTimer = setTimeout(refresh, 650); };
  // Saisie dans un commentaire : enregistrement de la modification et du brouillon.
  $$('textarea[data-p]').forEach(t => t.oninput = () => {
    S.edits[t.dataset.p] = t.value; if (t.value === (S.texts[t.dataset.p] || '')) delete S.edits[t.dataset.p];
    const st = t.parentElement.querySelector('.st'); st.textContent = S.edits[t.dataset.p] != null ? 'Modifié' : 'Automatique'; st.classList.toggle('mod', S.edits[t.dataset.p] != null);
    saveDraft(); later();
  });
  // Retour au texte automatique pour un commentaire.
  $$('[data-reset]').forEach(b => b.onclick = () => { delete S.edits[b.dataset.reset]; saveDraft(); vRapport(); });
  // Inclusion ou exclusion d'un tableau ou d'un graphique.
  $$('[data-inc]').forEach(c => c.onchange = () => { S.incl[c.dataset.inc] = c.checked; saveDraft(); later(); });
  // Modification de la page de garde.
  $$('[data-cv]').forEach(i => i.oninput = () => { S.cover[i.dataset.cv] = i.value; saveDraft(); later(); });
  $('#resetAll').onclick = async () => { if (await modal('Rétablir les textes', '<p>Tous les commentaires modifiés seront remplacés par le texte automatique. Continuer ?</p>', [{ l: 'Annuler' }, { l: 'Rétablir', cls: 'primary', v: true }])) { S.edits = {}; saveDraft(); vRapport(); } };
  $('#zIn').onclick = () => { S.zoom = Math.min(1.4, +(S.zoom + 0.1).toFixed(2)); applyZoom(); };
  $('#zOut').onclick = () => { S.zoom = Math.max(0.4, +(S.zoom - 0.1).toFixed(2)); applyZoom(); };
  // Boutons d'export du rapport complet : PDF, Word et Excel (tous les tableaux).
  $('#xPdf').onclick = () => { S.exported = true; exportPDF(); };
  $('#xWord').onclick = () => { S.exported = true; exportWord(); };
  $('#xAll').onclick = exportAllXlsx;
  busy(true, 'Mise en page du rapport…'); setTimeout(() => { try { refresh(); } finally { busy(false); } }, 30);
}

/* ==========================================================================
 * BLOC 7.10 — ÉCRAN « HISTORIQUE DES ARRÊTÉS »
 * --------------------------------------------------------------------------
 * Indicateurs agrégés de chaque arrêté archivé (aucune donnée nominative),
 * graphiques d'évolution, saisie manuelle des arrêtés antérieurs, export
 * et import de l'historique (fichier JSON) pour le transférer d'un poste à
 * l'autre.
 * ========================================================================== */
function vHistorique() {
  const H = getHistory();
  const curKey = S.R ? monthKey(S.A.y, S.A.m) : null;
  const tb = T('hist', 'Historique des arrêtés', [{ k: 'label', l: 'Arrêté', t: 'txt' }, { k: 'n2', l: 'Dossiers traités', t: 'int' }, { k: 'm2', l: 'Charge nette (XOF)', t: 'xof' }, { k: 'nReel', l: 'Nouveaux dossiers', t: 'int' }, { k: 'nMois', l: 'Traités dans le mois', t: 'int' }, { k: 'sp', l: 'S/P global', t: 'ratio' }, { k: 'src', l: 'Origine', t: 'txt' }],
    H.slice().reverse().map(h => Object.assign({}, h, { src: h.src === 'outil' ? 'Calculé par l\'outil' : 'Saisie manuelle' })));
  S.extraTables = Object.assign(S.extraTables || {}, { hist: tb });
  DASH.charts.hN = C('hN', 'Dossiers décès emprunteur traités à chaque arrêté', 'bar', H.map(h => h.label), [{ name: 'Dossiers', data: H.map(h => h.n2) }], { highlightLast: true });
  DASH.charts.hM = C('hM', 'Charge nette à chaque arrêté (XOF)', 'bar', H.map(h => h.label), [{ name: 'Charge nette', data: H.map(h => h.m2) }], { unit: 'xof', highlightLast: true });
  $('#main').innerHTML = `
  <div class="view-head"><div><h2>Historique des arrêtés</h2><p>Chaque arrêté analysé conserve ses indicateurs agrégés (aucune donnée nominative). Ils alimentent les comparaisons d'un mois sur l'autre et d'une année sur l'autre.</p></div>
  <div class="actions">${S.R ? `<button class="btn primary" id="hArch">${ic('save')}Archiver l'arrêté de ${esc(S.R.ctx.lbl)}</button>` : ''}<button class="btn" id="hAdd">${ic('plus')}Saisie manuelle</button><button class="btn" id="hExp">${ic('download')}Exporter</button><button class="btn" id="hImp">${ic('upload')}Importer</button></div></div>
  <div class="grid g2" style="margin-bottom:16px">${chartCard(DASH.charts.hN)}${chartCard(DASH.charts.hM)}</div>
  <div class="card"><div class="card-h"><h3>Arrêtés enregistrés</h3><span class="sub">${H.length} ${plural(H.length, 'arrêté')}</span><div class="tools">${toolsTable('hist')}</div></div>
  <div class="tbl-wrap"><table class="dt"><thead><tr>${tb.cols.map(c => `<th class="${isNumT(c.t) ? 'n' : ''}">${c.l}</th>`).join('')}<th></th></tr></thead><tbody>
  ${tb.rows.map(r => `<tr ${r.key === curKey ? 'style="font-weight:650"' : ''}>${tb.cols.map(c => `<td class="${isNumT(c.t) ? 'n' : ''}">${esc(fmtCell(r[c.k], c.t))}</td>`).join('')}<td><button class="btn sm ghost danger" data-hdel="${r.key}">${ic('trash')}</button></td></tr>`).join('') || '<tr><td colspan="8" class="muted">Aucun arrêté enregistré.</td></tr>'}
  </tbody></table></div><div class="tnote">L'historique est conservé dans ce navigateur. Utilisez « Exporter » pour le sauvegarder ou le transférer sur un autre poste.</div></div>
  <div class="secure" style="margin-top:16px"><span class="s-ic">${ic('shield')}</span><div class="s-t"><b>Aucune base conservée sur ce poste</b><span>Seuls ces indicateurs agrégés et les brouillons de commentaires sont gardés dans ce navigateur. Pour comparer avec un arrêté antérieur, réimportez ses bases.</span></div><button class="btn sm danger" id="hWipe">${ic('trash')}Effacer historique et brouillons</button></div>
  <input type="file" id="hFile" accept=".json" hidden>`;
  mountCharts($('#main'), DASH.charts);
  $('#hWipe').onclick = async () => { if (await modal('Effacer', '<p>Effacer l\'historique des arrêtés et tous les brouillons de rapport enregistrés sur ce poste ?</p>', [{ l: 'Annuler' }, { l: 'Effacer', cls: 'primary', v: true }])) { try { Object.keys(localStorage).filter(k => k.startsWith('gtasin.history') || k.startsWith('gtasin.draft.')).forEach(k => localStorage.removeItem(k)); store.set('history', []); } catch (e) { } toast('Historique et brouillons effacés.'); vHistorique(); } };
  // Archivage de l'arrêté courant (photographie agrégée, bloc 3.11).
  if ($('#hArch')) $('#hArch').onclick = async () => {
    const snap = snapshot(S.R); const h = getHistory(); const ex = h.find(x => x.key === snap.key);
    if (ex && !(await modal('Remplacer l\'arrêté', `<p>L'arrêté de ${esc(snap.label)} existe déjà dans l'historique. Le remplacer par les chiffres calculés ?</p>`, [{ l: 'Annuler' }, { l: 'Remplacer', cls: 'primary', v: true }]))) return;
    setHistory(h.filter(x => x.key !== snap.key).concat([snap])); toast(`Arrêté de ${snap.label} archivé.`); vHistorique();
  };
  // Saisie manuelle d'un arrêté antérieur à la mise en service de l'outil.
  $('#hAdd').onclick = async () => {
    const r = await modal('Saisie manuelle d\'un arrêté', `<div class="form-grid"><div class="field"><label>Mois</label><select class="input" id="mM">${MOIS.map((m, i) => `<option value="${i + 1}">${cap(m)}</option>`).join('')}</select></div>
      <div class="field"><label>Année</label><input class="input" id="mY" value="${new Date().getFullYear()}"></div>
      <div class="field"><label>Dossiers décès emprunteur traités</label><input class="input" id="mN"></div><div class="field"><label>Charge nette (XOF)</label><input class="input" id="mMt"></div></div>
      <p class="hint">Utile pour reprendre les arrêtés antérieurs à la mise en service de l'outil.</p>`, [{ l: 'Annuler' }, { l: 'Enregistrer', cls: 'primary', v: root => ({ m: +$('#mM', root).value, y: +$('#mY', root).value, n: num($('#mN', root).value), mt: num($('#mMt', root).value) }) }]);
    if (!r || !r.y || !r.n) return;
    const key = monthKey(r.y, r.m); setHistory(getHistory().filter(x => x.key !== key).concat([{ key, label: monthLabel(r.y, r.m), y: r.y, m: r.m, n2: r.n, m2: r.mt || null, src: 'manuel' }])); vHistorique();
  };
  // Export de l'historique dans un fichier JSON (indicateurs agrégés uniquement).
  $('#hExp').onclick = () => downloadBlob(new Blob([JSON.stringify({ app: 'GTA-Sinistralite', version: VERSION, history: getHistory() }, null, 1)], { type: 'application/json' }), 'Historique_arretes_sinistralite.json');
  $('#hImp').onclick = () => $('#hFile').click();
  // Import d'un historique : fusion avec l'historique existant, mois par mois.
  $('#hFile').onchange = async e => {
    try { const j = JSON.parse(await e.target.files[0].text()); const inc = j.history || j; if (!Array.isArray(inc)) throw new Error('Format inattendu'); const m = new Map(getHistory().map(h => [h.key, h])); inc.forEach(h => h.key && m.set(h.key, h)); setHistory([...m.values()]); toast(`${inc.length} arrêtés importés.`); vHistorique(); }
    catch (err) { toast('Import impossible : ' + err.message, true); }
  };
  // Suppression d'un arrêté de l'historique, après confirmation.
  $$('[data-hdel]').forEach(b => b.onclick = async () => { if (await modal('Supprimer', `<p>Supprimer l'arrêté ${esc(b.dataset.hdel)} de l'historique ?</p>`, [{ l: 'Annuler' }, { l: 'Supprimer', cls: 'primary', v: true }])) { setHistory(getHistory().filter(x => x.key !== b.dataset.hdel)); vHistorique(); } });
}

/* ==========================================================================
 * BLOC 7.11 — ÉCRAN « PARAMÈTRES »
 * --------------------------------------------------------------------------
 * Informations du rapport, segmentation (codes catégories, groupes de
 * partenaires), tranches d'ancienneté, source des calculs, seuils
 * d'alerte, sécurité (mot de passe, délai d'inactivité) et maintenance.
 * ========================================================================== */
function vParametres() {
  const codes = a => a.join(', ');
  const fonts = ['Calibri', 'Maiandra GD', 'Cambria', 'Times New Roman', 'Arial', 'Segoe UI', 'Garamond'];
  $('#main').innerHTML = `
  <div class="view-head"><div><h2>Paramètres du module</h2><p>Paramètres communs à tous les utilisateurs du module, enregistrés dans la configuration centrale. Ils relancent les calculs de l'arrêté chargé.</p></div>
  <div class="actions"><button class="btn primary" id="pSave">${ic('save')}Enregistrer</button></div></div>
  <div class="grid g2">
    <div class="card"><div class="card-h"><h3>Rapport</h3></div><div class="card-b">
      <div class="field"><label>Rédacteur</label><input class="input" id="p_auteur" value="${esc(P.auteur)}"></div>
      <div class="field"><label>Direction</label><input class="input" id="p_direction" value="${esc(P.direction)}"></div>
      <div class="form-grid"><div class="field"><label>Société</label><input class="input" id="p_societe" value="${esc(P.societe)}"></div>
      <div class="field"><label>Police du rapport</label><select class="input" id="p_police">${fonts.map(f => `<option ${f === P.police ? 'selected' : ''}>${f}</option>`).join('')}</select></div></div>
      <label class="row" style="font-size:13px"><input type="checkbox" id="p_conf" ${P.confidentiel ? 'checked' : ''} style="accent-color:var(--orange)">Mention « Document confidentiel » sur le rapport</label>
    </div></div>
    <div class="card"><div class="card-h"><h3>Segmentation de la base</h3></div><div class="card-b">
      <div class="field"><label>Codes exclus du périmètre décès emprunteur</label><input class="input" id="p_hors" value="${codes(P.codesHors)}"></div>
      <div class="form-grid"><div class="field"><label>Codes produits FAFAPE</label><input class="input" id="p_faf" value="${codes(P.codesFafape)}"></div>
      <div class="field"><label>Codes Prévoyance Entreprise</label><input class="input" id="p_ge" value="${codes(P.codesGE)}"></div></div>
      <div class="hint" style="margin-bottom:6px">Groupes de partenaires (codes catégories)</div>
      ${P.partenaires.map((g, i) => `<div class="form-grid"><div class="field"><input class="input" data-pn="${i}" value="${esc(g.nom)}"></div><div class="field"><input class="input" data-pc="${i}" value="${codes(g.codes)}"></div></div>`).join('')}
    </div></div>
    <div class="card"><div class="card-h"><h3>Ancienneté du contrat</h3></div><div class="card-b">
      <div class="field"><label>Bornes supérieures des tranches (mois)</label><input class="input" id="p_bornes" value="${codes(P.bornes)}"></div>
      <div class="hint" style="margin-bottom:12px">Tranches obtenues : ${classLabels().join(' · ')}</div>
      <div class="field"><label>Âge, durée et tranche d'ancienneté</label><select class="input" id="p_src">
        <option value="fichier" ${P.calcSource === 'fichier' ? 'selected' : ''}>Reprendre les colonnes calculées du fichier (méthode actuelle)</option>
        <option value="outil" ${P.calcSource === 'outil' ? 'selected' : ''}>Recalculer automatiquement à partir des dates</option></select></div>
      <div class="hint">Le recalcul supprime la préparation manuelle des colonnes dans Excel. Les écarts entre les deux méthodes sont listés dans le contrôle qualité.</div>
    </div></div>
    <div class="card"><div class="card-h"><h3>Seuils d'alerte</h3></div><div class="card-b"><div class="form-grid">
      <div class="field"><label>S/P déficitaire (%)</label><input class="input" id="p_sp" value="${P.seuilSP * 100}"></div>
      <div class="field"><label>S/P vigilance (%)</label><input class="input" id="p_spv" value="${P.seuilSPVigilance * 100}"></div>
      <div class="field"><label>Taux de précocité (%)</label><input class="input" id="p_pre" value="${P.seuilPrecoce * 100}"></div>
      <div class="field"><label>Poids perte d'emploi en montant (%)</label><input class="input" id="p_pe" value="${P.seuilPEMontant * 100}"></div>
      <div class="field"><label>Variation mensuelle signalée (%)</label><input class="input" id="p_var" value="${P.seuilVariation * 100}"></div>
      <div class="field"><label>Dossiers minimum par banque</label><input class="input" id="p_min" value="${P.minDossiers}"></div>
      <div class="field"><label>Plafond perte d'emploi (XOF)</label><input class="input" id="p_plaf" value="${fInt(P.plafondPE)}"></div>
    </div></div></div>
    <div class="card"><div class="card-h"><h3>Maintenance</h3></div><div class="card-b">
      <p class="hint" style="margin-top:0">Rétablit les valeurs d'origine pour tous les utilisateurs du module. Comptes, statut de l'outil et journal : portail d'administration.</p>
      <div class="row"><button class="btn" id="mReset">${ic('refresh')}Paramètres par défaut</button><a class="btn ghost" href="index.html">${ic('shield')}Portail d'administration</a></div>
    </div></div>
  </div>`;
  // Lecture d'une liste de codes saisie avec virgules, points-virgules ou espaces.
  const list = s => String(s).split(/[,;\s]+/).map(x => parseInt(x, 10)).filter(x => !isNaN(x));
  const pct = id => num($('#' + id).value) / 100;
  // Enregistrement des paramètres, puis recalcul immédiat de l'arrêté chargé.
  $('#pSave').onclick = async () => {
    const b = list($('#p_bornes').value).sort((a, c) => a - c);
    if (b.length < 3) { toast('Indiquez au moins trois bornes de tranches.', true); return; }
    Object.assign(P, {
      auteur: $('#p_auteur').value.trim(), direction: $('#p_direction').value.trim(), societe: $('#p_societe').value.trim() || 'GTA ASSURANCES VIE', police: $('#p_police').value, confidentiel: $('#p_conf').checked,
      codesHors: list($('#p_hors').value), codesFafape: list($('#p_faf').value), codesGE: list($('#p_ge').value),
      partenaires: P.partenaires.map((g, i) => ({ nom: $(`[data-pn="${i}"]`).value.trim() || g.nom, codes: list($(`[data-pc="${i}"]`).value) })),
      bornes: b, calcSource: $('#p_src').value, seuilSP: pct('p_sp'), seuilSPVigilance: pct('p_spv'), seuilPrecoce: pct('p_pre'), seuilPEMontant: pct('p_pe'), seuilVariation: pct('p_var'),
      minDossiers: num($('#p_min').value) || 10, plafondPE: num($('#p_plaf').value)
    });
    busy(true, 'Enregistrement…');
    try { await saveParams(); } catch (e) { busy(false); return modal('Enregistrement impossible', `<p>${esc(e.message)}</p>`); }
    busy(false);
    if (S.R) { busy(true, 'Recalcul…'); await tick(); S.R = compute(S.D, S.A, { n1: { n: num(S.n1.n) || null, m: num(S.n1.m) || null } }); S.Q = qualityChecks(S.D, S.R); S.texts = genTexts(S.R); S.chartImg = {}; busy(false); }
    toast('Paramètres enregistrés' + (S.R ? ' et calculs mis à jour.' : '.')); vParametres(); renderSide();
  };
  // Retour aux paramètres par défaut, pour tous les utilisateurs du module.
  $('#mReset').onclick = async () => { if (await modal('Paramètres par défaut', '<p>Rétablir les paramètres par défaut pour tous les utilisateurs du module ?</p>', [{ l: 'Annuler' }, { l: 'Rétablir', cls: 'primary', v: true }])) { P = Object.assign({}, DEFAULT_PARAMS); try { await saveParams('Paramètres par défaut'); toast('Paramètres par défaut rétablis.'); } catch (e) { toast(e.message, true); } vParametres(); } };
}

/* ==========================================================================
 * BLOC 7.12 — DÉMARRAGE DE L'APPLICATION
 * --------------------------------------------------------------------------
 * Avertissement si l'utilisateur ferme l'onglet alors qu'une analyse est en
 * cours (les données en mémoire seraient perdues), puis démarrage (bloc 7.2).
 * ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
  window.addEventListener('beforeunload', e => { if (S.R) { e.preventDefault(); e.returnValue = ''; } });
  boot();
});

