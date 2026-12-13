/* ============================================================================
 * LECTURE DES FICHIERS CA VIE — FIL D'EXÉCUTION SÉPARÉ (Web Worker)
 * ----------------------------------------------------------------------------
 * Les bases Vie (.xlsb, .xlsx, .xls ; près de 300 000 lignes) sont lues ici,
 * hors de l'interface, qui reste fluide. Le fichier est reçu de la page,
 * analysé EN MÉMOIRE sur le poste puis oublié : rien n'est envoyé ni conservé.
 * Les colonnes sont reconnues par leur NOM (insertion ou suppression de
 * colonnes sans effet). Résultat renvoyé : colonnes utiles sous forme de
 * tableaux numériques compacts + dictionnaires des libellés.
 * ========================================================================== */
importScripts('../lib/xlsx.full.min.js');

const nk = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
/* Noms de colonnes reconnus (forme normalisée : sans accent, espace ni ponctuation) */
const COLS = {
  cat: ['codecategorie', 'codecat', 'codeproduit'], catNom: ['categorie', 'libellecategorie', 'produit'],
  br: ['codebranche'], brNom: ['branche', 'libellebranche'],
  inter: ['codeintermediaire', 'codeinter', 'codeapporteur'], interNom: ['intermediaire', 'apporteur', 'libelleintermediaire'],
  police: ['npolice', 'numeropolice', 'nopolice', 'police'], assure: ['codeassure', 'codeclient', 'codesouscripteur'], assureNom: ['assure', 'nomassure', 'souscripteur', 'client'],
  type: ['typequittance'], date: ['dateemission', 'datedemission', 'dateemis'],
  ca: ['chiffreaffaire', 'chiffreaffaires', 'chiffredaffaires', 'chiffredaffaire'], coass: ['partcoassprimenette', 'partcoassurance', 'coassprimenette'],
  com: ['commissiontotale', 'commission', 'commissions'], pnet: ['primenette'], ptot: ['primetotale']
};
const REQ = ['cat', 'ca', 'date'];
const MONTHS = ['janv', 'fev', 'mars', 'avr', 'mai', 'juin', 'juil', 'aou', 'sept', 'oct', 'nov', 'dec'];
const monthOf = s => { const k = nk(s); if (!k) return 0; for (let i = 0; i < 12; i++) if (k.startsWith(MONTHS[i]) || (i === 2 && k === 'mar')) return i + 1; return 0; };

function toDay(v) {
  if (v == null || v === '') return null;
  if (typeof v === 'number') return v < 1000 ? null : Math.floor(v + 1e-7) - 25569;
  const s = String(v).trim(); let m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);
  if (m) return Math.floor(Date.UTC(+m[3], +m[2] - 1, +m[1]) / 864e5);
  m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return Math.floor(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5);
  return null;
}
const numv = v => { if (v == null || v === '') return 0; if (typeof v === 'number') return isFinite(v) ? v : 0; const n = parseFloat(String(v).replace(/[\s  ]/g, '').replace(',', '.')); return isNaN(n) ? 0 : n; };
const cellV = c => c == null ? null : (typeof c === 'object' ? c.v : c);

self.onmessage = e => {
  const { buf, name, opts } = e.data;
  try {
    post({ step: 'Ouverture du classeur', p: 0.05 });
    const wb = XLSX.read(new Uint8Array(buf), { type: 'array', dense: true, cellText: false, cellNF: false, cellStyles: false, cellDates: false, cellHTML: false, cellFormula: false });
    post({ step: 'Recherche des colonnes', p: 0.55 });
    let best = null;
    for (const sn of wb.SheetNames) {
      const ws = wb.Sheets[sn], rows = denseRows(ws);
      const b = detectBase(rows); if (b) { best = { kind: 'base', sn, rows, h: b }; break; }
      const g = detectBudget(rows); if (g && !best) best = { kind: 'budget', sn, rows, h: g };
    }
    if (!best) throw new Error('Structure non reconnue : ni base CA Vie (colonnes « Code catégorie », « Chiffre Affaire », « Date Emission »), ni budget mensuel par produit.');
    if (best.kind === 'budget') {
      const aoa = best.rows.slice(0, 400).map(r => (r || []).slice(0, 40).map(cellV));
      self.postMessage({ done: true, kind: 'budget', sheet: best.sn, aoa, hdr: best.h });
      return;
    }
    extract(best, name, opts || {});
  } catch (err) { self.postMessage({ error: err && err.message ? err.message : String(err) }); }
};
function post(o) { self.postMessage(Object.assign({ progress: true }, o)); }
/* Feuille en mode dense : tableau de lignes (version 0.18 : ws[r][c]) */
function denseRows(ws) {
  if (ws['!data']) return ws['!data'];
  const out = []; const ref = ws['!ref']; if (!ref) return out;
  const R = XLSX.utils.decode_range(ref);
  for (let r = 0; r <= R.e.r; r++) out.push(ws[r] || []);
  return out;
}
function detectBase(rows) {
  for (let r = 0; r < Math.min(20, rows.length); r++) {
    const row = rows[r] || []; const map = {};
    row.forEach((c, j) => { const k = nk(cellV(c)); if (!k) return; for (const key in COLS) if (map[key] == null && COLS[key].includes(k)) map[key] = j; });
    if (REQ.every(k => map[k] != null)) return { row: r, map, names: row.map(cellV) };
  }
  return null;
}
function detectBudget(rows) {
  for (let r = 0; r < Math.min(30, rows.length); r++) {
    const row = rows[r] || []; const months = {};
    row.forEach((c, j) => { const v = cellV(c); if (typeof v === 'string') { const m = monthOf(v); if (m && months[m] == null) months[m] = j; } });
    if (Object.keys(months).length >= 10) return { row: r, months };
  }
  return null;
}
function extract(best, name, opts) {
  const { rows, h } = best, M = h.map, n0 = h.row + 1, N = rows.length - n0;
  const has = k => M[k] != null;
  const cat = new Int32Array(N), inter = new Int32Array(N), br = new Int32Array(N), date = new Int32Array(N), type = new Uint8Array(N);
  const assure = new Float64Array(N), police = new Float64Array(N), ca = new Float64Array(N);
  const coass = has('coass') ? new Float64Array(N) : null, com = has('com') ? new Float64Array(N) : null;
  const catNames = {}, interNames = {}, brNames = {}, catBr = {}, assureNames = {};
  const nameCats = new Set(opts.nameCats || []);
  const issues = { noDate: 0, noCat: 0, noInter: 0, noAssure: 0, typeOther: 0, empty: 0 };
  let n = 0; const yc = {};
  for (let i = n0; i < rows.length; i++) {
    if ((i - n0) % 20000 === 0) post({ step: 'Lecture des lignes', p: 0.6 + 0.38 * (i - n0) / Math.max(1, N) });
    const row = rows[i]; if (!row) { issues.empty++; continue; }
    const g = k => M[k] == null ? null : cellV(row[M[k]]);
    const c = g('cat'), v = g('ca');
    if ((c == null || c === '') && (v == null || v === '')) { issues.empty++; continue; }
    const cc = Math.round(numv(c)); if (!cc) issues.noCat++;
    cat[n] = cc; ca[n] = numv(v);
    const it = Math.round(numv(g('inter'))); inter[n] = it; if (!it) issues.noInter++;
    br[n] = Math.round(numv(g('br')));
    const d = toDay(g('date')); if (d == null) { issues.noDate++; date[n] = -1; } else { date[n] = d; const y = new Date(d * 864e5).getUTCFullYear(); yc[y] = (yc[y] || 0) + 1; }
    const t = String(g('type') || 'C').trim().toUpperCase().charAt(0); type[n] = t === 'C' ? 0 : t === 'A' ? 1 : t === 'R' ? 2 : (issues.typeOther++, 3);
    const a = numv(g('assure')); assure[n] = a; if (!a) issues.noAssure++;
    police[n] = numv(g('police'));
    if (coass) coass[n] = numv(g('coass'));
    if (com) com[n] = numv(g('com'));
    if (cc && catNames[cc] == null) { const s = g('catNom'); if (s) catNames[cc] = String(s).replace(/""/g, '"').trim(); }
    if (cc && catBr[cc] == null && br[n]) catBr[cc] = br[n];
    if (br[n] && brNames[br[n]] == null) { const s = g('brNom'); if (s) brNames[br[n]] = String(s).trim(); }
    if (it && interNames[it] == null) { const s = g('interNom'); if (s) interNames[it] = String(s).trim(); }
    if (a && nameCats.has(cc) && assureNames[a] == null) { const s = g('assureNom'); if (s != null && String(s).trim()) assureNames[a] = String(s).trim(); }
    n++;
  }
  const year = +Object.entries(yc).sort((x, y) => y[1] - x[1])[0]?.[0] || null;
  let minD = Infinity, maxD = -Infinity; for (let i = 0; i < n; i++) { const d = date[i]; if (d >= 0) { if (d < minD) minD = d; if (d > maxD) maxD = d; } }
  const cut = a => a ? a.slice(0, n) : null;
  const out = { done: true, kind: 'base', name, sheet: best.sn, n, year, minD, maxD, issues, cols: Object.keys(M), header: h.names.filter(x => x != null).map(String),
    cat: cut(cat), inter: cut(inter), br: cut(br), date: cut(date), type: cut(type), assure: cut(assure), police: cut(police), ca: cut(ca), coass: cut(coass), com: cut(com),
    catNames, interNames, brNames, catBr, assureNames, otherYears: Object.entries(yc).filter(([y]) => +y !== year).reduce((s, [, k]) => s + k, 0) };
  const tr = ['cat', 'inter', 'br', 'date', 'type', 'assure', 'police', 'ca', 'coass', 'com'].map(k => out[k] && out[k].buffer).filter(Boolean);
  self.postMessage(out, tr);
}
