const LOGO = "data:image/png;base64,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";
/* ==========================================================================
 * COMPOSANTS COMMUNS (repris du module CA Non-vie)
 * ========================================================================== */
'use strict';
/* ===================== Utilitaires ===================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const MOIS_C = ['Janv.','Févr.','Mars','Avr.','Mai','Juin','Juil.','Août','Sept.','Oct.','Nov.','Déc.'];
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const NB = ' ';
const VERSION = '2.0';
const APP_NAME = 'Analyse du chiffre d\'affaires Vie';

function fInt(v) {
  if (v == null || isNaN(v)) return '–';
  const n = Math.round(v);
  return (n < 0 ? '-' : '') + Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, NB);
}
function fNum(v, d = 1) {
  if (v == null || isNaN(v)) return '–';
  const s = Number(v).toFixed(d).split('.');
  return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, NB) + (d ? ',' + s[1] : '');
}
function fPct(v, d = 1) {
  if (v == null || isNaN(v) || !isFinite(v)) return '–';
  return fNum(v * 100, d) + NB + '%';
}
function fPctS(v, d = 1) { // signé
  if (v == null || isNaN(v) || !isFinite(v)) return '–';
  return (v > 0 ? '+' : '') + fNum(v * 100, d) + NB + '%';
}
function fXof(v) { return v == null || isNaN(v) ? '–' : fInt(v) + NB + 'XOF'; }
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function nk(s) {
  return String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/\(\s*\+\s*\)/g, 'plus').replace(/\(\s*-\s*\)/g, 'moins').replace(/[^a-z0-9]/g, '');
}
function num(v) {
  if (v == null || v === '') return 0;
  if (typeof v === 'number') return isFinite(v) ? v : 0;
  const n = parseFloat(String(v).replace(/[\s  ]/g, '').replace(',', '.'));
  return isNaN(n) ? 0 : n;
}
function numN(v) {
  if (v == null || v === '') return null;
  if (typeof v === 'number') return isFinite(v) ? v : null;
  const n = parseFloat(String(v).replace(/[\s  ]/g, '').replace(',', '.'));
  return isNaN(n) ? null : n;
}
/* Dates : nombre de jours depuis 1970-01-01 (UTC) */
const DAY = 864e5;
function toDay(v) {
  if (v == null || v === '') return null;
  if (typeof v === 'number') return v < 1000 ? null : Math.floor(v + 1e-7) - 25569;
  if (v instanceof Date) return isNaN(v) ? null : Math.floor(Date.UTC(v.getFullYear(), v.getMonth(), v.getDate()) / DAY);
  const s = String(v).trim();
  let m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);
  if (m) return Math.floor(Date.UTC(+m[3], +m[2] - 1, +m[1]) / DAY);
  m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return Math.floor(Date.UTC(+m[1], +m[2] - 1, +m[3]) / DAY);
  return null;
}
function dParts(d) { const x = new Date(d * DAY); return { y: x.getUTCFullYear(), m: x.getUTCMonth() + 1, d: x.getUTCDate() }; }
function fDate(d) { if (d == null) return '–'; const p = dParts(d); return `${String(p.d).padStart(2, '0')}/${String(p.m).padStart(2, '0')}/${p.y}`; }
function dayOf(y, m, d) { return Math.floor(Date.UTC(y, m - 1, d) / DAY); }
function lastDayOfMonth(y, m) { return dayOf(y, m + 1, 0); }
/* DATEDIF en années (complètes) */
function yearsBetween(a, b) {
  if (a == null || b == null) return null;
  const A = dParts(a), B = dParts(b);
  let y = B.y - A.y;
  if (B.m < A.m || (B.m === A.m && B.d < A.d)) y--;
  return y;
}
const MOIS_MOYEN = 365 / 12;
const monthLabel = (y, m) => cap(MOIS[m - 1]) + ' ' + y;
const monthKey = (y, m) => `${y}-${String(m).padStart(2, '0')}`;

/* Agrégations */
function groupBy(rows, keyFn) {
  const m = new Map();
  for (const r of rows) { const k = keyFn(r); if (!m.has(k)) m.set(k, []); m.get(k).push(r); }
  return m;
}
const sum = (rows, f) => rows.reduce((a, r) => a + (num(f(r))), 0);
function mean(rows, f) { let s = 0, n = 0; for (const r of rows) { const v = f(r); if (v != null && !isNaN(v)) { s += v; n++; } } return n ? s / n : null; }
function median(arr) { const a = arr.filter(v => v != null && !isNaN(v)).sort((x, y) => x - y); if (!a.length) return null; const h = a.length >> 1; return a.length % 2 ? a[h] : (a[h - 1] + a[h]) / 2; }
function quantile(arr, q) { const a = arr.filter(v => v != null && !isNaN(v)).sort((x, y) => x - y); if (!a.length) return null; const p = (a.length - 1) * q, lo = Math.floor(p), hi = Math.ceil(p); return a[lo] + (a[hi] - a[lo]) * (p - lo); }
const sortAlpha = (a, b) => String(a).localeCompare(String(b), 'fr', { sensitivity: 'base' });
const ratio = (a, b) => b ? a / b : null;

/* Énumération française : A, B et C */
function frList(arr) { arr = arr.filter(Boolean); if (arr.length <= 1) return arr.join(''); return arr.slice(0, -1).join(', ') + ' et ' + arr[arr.length - 1]; }
function plural(n, s, p) { return Math.abs(n) > 1 ? (p || s + 's') : s; }
function nbTxt(n) { return fInt(n); }

/* Stockage local (préférences, historique, brouillons) */
const store = {
  get(k, d) { try { const v = localStorage.getItem('gtavie.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('gtavie.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem('gtavie.' + k); } catch (e) { } }
};

/* Icônes (traits fins) */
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
const ic = n => `<svg class="i" viewBox="0 0 24 24">${ICONS[n] || ''}</svg>`;

/* Toasts / modales / attente */
let toastT;
function toast(msg, err) { const t = $('#toast'); t.textContent = msg; t.className = 'toast show' + (err ? ' err' : ''); clearTimeout(toastT); toastT = setTimeout(() => t.className = 'toast', 3400); }
function modal(title, html, buttons = [{ l: 'Fermer' }]) {
  return new Promise(res => {
    const root = $('#modalRoot');
    root.innerHTML = `<div class="modal-bg"><div class="modal"><div class="mh"><h3>${esc(title)}</h3></div><div class="mb">${html}</div><div class="mf">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}">${esc(b.l)}</button>`).join('')}</div></div></div>`;
    $$('.mf .btn', root).forEach(b => b.onclick = () => { const i = +b.dataset.i; const v = buttons[i].v; const out = typeof v === 'function' ? v(root) : v; root.innerHTML = ''; res(out); });
  });
}
/* Écran d'attente : message simple, barre de progression (o.prog 0..1, o.sub) ou liste d'étapes (o.steps, o.i) */
function busy(on, msg = 'Traitement en cours…', o = {}) {
  let b = $('#busy');
  if (!on) { if (b) { b.classList.add('out'); setTimeout(() => b.remove(), 220); b.id = ''; } return; }
  if (!b) { b = document.createElement('div'); b.id = 'busy'; b.className = 'busy'; document.body.appendChild(b); }
  const steps = o.steps ? `<ol class="bz-steps">${o.steps.map((t, i) => `<li class="${i < o.i ? 'done' : i === o.i ? 'on' : ''}"><span>${i < o.i ? ic('check') : i + 1}</span>${esc(t)}</li>`).join('')}</ol>` : '';
  const prog = o.prog != null ? `<div class="bz-bar"><i style="width:${Math.round(o.prog * 100)}%"></i></div>${o.sub ? `<div class="bz-sub">${esc(o.sub)}</div>` : ''}` : '';
  const pct = o.steps ? `<div class="bz-bar"><i style="width:${Math.round(o.i / o.steps.length * 100)}%"></i></div>` : '';
  const html = `<div class="bz ${o.steps ? 'wide' : ''}">${o.steps ? '' : '<div class="spin"></div>'}<div class="bz-t">${esc(msg)}</div>${prog}${pct}${steps}</div>`;
  if (b.firstChild && b.dataset.k === (o.steps ? 'steps' : o.prog != null ? 'prog' : 'msg')) { const t = document.createElement('div'); t.innerHTML = html; b.firstChild.replaceWith(t.firstChild); b.firstChild.style.animation = 'none'; }
  else b.innerHTML = html;
  b.dataset.k = o.steps ? 'steps' : o.prog != null ? 'prog' : 'msg';
  const bar = $('.bz-bar i', b); if (bar) { const nw = bar.style.width; bar.style.width = b.dataset.w || '0%'; void bar.offsetWidth; bar.style.width = nw; b.dataset.w = nw; } else b.dataset.w = '';
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const tick = () => new Promise(r => setTimeout(r, 30));

/* Téléchargement */
function downloadBlob(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
function dataURLtoU8(d) { const b = atob(d.split(',')[1]); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
const slug = s => nk(s).slice(0, 48) || 'export';
function fileSafe(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 70); }

function fmtCell(v, t) {
  if (v == null || (typeof v === 'number' && !isFinite(v))) return '–';
  switch (t) {
    case 'int': case 'xof': return fInt(v);
    case 'm': return fNum(v / 1e6, 1);           // millions
    case 'pct': return fPct(v);
    case 'pcts': return fPctS(v);                 // variation signée
    case 'num0': return fNum(v, 0);
    case 'days': return fNum(v, 0) + ' j';
    case 'date': return fDate(v);
    default: return String(v);
  }
}
const isNumT = t => t && t !== 'txt';
function T(id, title, cols, rows, o = {}) { return Object.assign({ id, kind: 'table', title, cols, rows, total: null, note: '', source: '' }, o); }
function C(id, title, type, labels, series, o = {}) { return Object.assign({ id, kind: 'chart', title, type, labels, series, unit: 'int' }, o); }
const PAL = ['#2f6fb0', '#e07000', '#8A8079', '#1a9e86', '#9b59b6', '#b38f00', '#d9466b', '#5f7d2a'];
const ST = { ok: '#2E7D32', warn: '#C77700', crit: '#B3261E' };
const FONT_UI = '"Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif';
let chartJsReady = false;
function initChartJs() {
  if (chartJsReady || !window.Chart) return;
  Chart.register(ChartDataLabels);
  Chart.defaults.font.family = FONT_UI; Chart.defaults.color = '#5c534c';
  Chart.defaults.plugins.datalabels.display = false;
  chartJsReady = true;
}
function fmtUnit(v, unit, short) {
  if (v == null || isNaN(v)) return '';
  switch (unit) {
    case 'pct': return fPct(v, short ? 0 : 1);
    case 'xof': return Math.abs(v) >= 1e9 ? fNum(v / 1e9, 2) + ' Md' : Math.abs(v) >= 1e6 ? fNum(v / 1e6, 0) + ' M' : Math.abs(v) >= 1e3 ? fNum(v / 1e3, 0) + ' k' : fInt(v);
    case 'days': return fInt(v) + ' j';
    default: return fInt(v);
  }
}
const thresholdPlugin = {
  id: 'seuil',
  afterDatasetsDraw(chart, args, opt) {
    if (opt == null || opt.value == null) return;
    const horiz = chart.options.indexAxis === 'y'; const sc = horiz ? chart.scales.x : chart.scales.y; const { ctx, chartArea: a } = chart;
    const p = sc.getPixelForValue(opt.value);
    ctx.save(); ctx.strokeStyle = opt.color || '#4A1E05'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath();
    if (horiz) { ctx.moveTo(p, a.top); ctx.lineTo(p, a.bottom); } else { ctx.moveTo(a.left, p); ctx.lineTo(a.right, p); }
    ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = opt.color || '#4A1E05'; ctx.font = `600 ${opt.size || 11}px ${FONT_UI}`;
    ctx.textAlign = 'left'; if (horiz) ctx.fillText(opt.label || '', p + 5, a.top - 6); else ctx.fillText(opt.label || '', a.left + 4, p - 5);
    ctx.restore();
  }
};
function lighten(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; r = Math.round(r + (255 - r) * f); g = Math.round(g + (255 - g) * f); b = Math.round(b + (255 - b) * f); return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }
/* Couleurs fixes par série : N-1 en bleu, N en orange GTA, budget en gris taupe */
function seriesColor(s, i, n) { if (/budget/i.test(s.name)) return '#8A8079'; if (n >= 2 && i === 0 && /^\d{4}$/.test(s.name)) return '#2f6fb0'; if (n >= 2 && i === 1 && /^\d{4}$/.test(s.name)) return '#e07000'; return n === 1 ? '#e07000' : PAL[i % PAL.length]; }

/* Couleurs d'interface selon le thème (les exports restent toujours en clair) */
const isDark = () => document.documentElement.classList.contains('dark');
function chartTheme(fixed) {
  const d = !fixed && isDark();
  return d ? { grid: 'rgba(255,255,255,.07)', tick: '#B9ADA3', axis: 'rgba(255,255,255,.18)', text: '#E9DED5', title: '#F3E6DA', seuil: '#F3E6DA', lbl: '#E9DED5', tipBg: 'rgba(38,28,22,.97)', tipT: '#FFD2A6', tipB: '#EDE3DA', tipBd: 'rgba(255,255,255,.10)' }
    : { grid: '#EFE8E2', tick: '#6b625b', axis: '#CFC4BA', text: '#3d3530', title: '#4A1E05', seuil: '#4A1E05', lbl: '#3d3530', tipBg: 'rgba(255,255,255,.98)', tipT: '#4A1E05', tipB: '#3d3530', tipBd: '#E6DFD8' };
}
/* Dégradé de barre : couleur pleine à la base, plus claire vers l'extrémité */
function barGrad(chart, base, horiz) {
  const a = chart.chartArea; if (!a) return base;
  const key = base + (horiz ? 'h' : 'v') + a.left + a.top + a.right + a.bottom;
  chart.$grad = chart.$grad || {}; if (chart.$grad[key]) return chart.$grad[key];
  const g = horiz ? chart.ctx.createLinearGradient(a.left, 0, a.right, 0) : chart.ctx.createLinearGradient(0, a.bottom, 0, a.top);
  g.addColorStop(0, base); g.addColorStop(1, lighten(base, .38));
  return (chart.$grad[key] = g);
}
function chartConfig(ch, o = {}) {
  initChartJs();
  const TH = chartTheme(o.fixed), live = !o.fixed;
  const k = o.scale || 1, horiz = ch.type === 'hbar', line = ch.type === 'line', multi = ch.series.length > 1;
  const allv = ch.series.flatMap(s => s.data).filter(v => v != null);
  const mx = Math.max(0, ...allv, ch.threshold || 0), mn = Math.min(0, ...allv);
  const ru = RULES();
  const ds = ch.series.map((s, i) => {
    const col = seriesColor(s, i, ch.series.length);
    const area = live && line && !s.dash && col === '#e07000' ? c => { const a = c.chart.chartArea; if (!a) return 'rgba(224,112,0,.08)'; const g = c.chart.ctx.createLinearGradient(0, a.top, 0, a.bottom); g.addColorStop(0, 'rgba(224,112,0,.20)'); g.addColorStop(1, 'rgba(224,112,0,0)'); return g; } : null;
    if (line) return { label: s.name, data: s.data, borderColor: col, backgroundColor: area || col, pointBackgroundColor: col, pointBorderColor: live && isDark() ? '#2A201B' : '#fff', pointBorderWidth: 1.5 * k, borderWidth: 2.5 * k, pointRadius: 3 * k, pointHoverRadius: 6 * k, tension: .25, fill: area ? 'origin' : false, borderDash: s.dash ? [6 * k, 5 * k] : undefined, spanGaps: false };
    let bg = col;
    if (ch.troColors) bg = s.data.map(v => v >= ru.troVert ? ST.ok : v >= ru.troRouge ? ST.warn : ST.crit);
    const solid = bg;
    if (live) bg = c => barGrad(c.chart, Array.isArray(solid) ? solid[c.dataIndex] : solid, horiz);
    return {
      label: s.name, data: s.data, backgroundColor: bg, hoverBackgroundColor: Array.isArray(solid) ? solid : solid, borderColor: isDark() && live ? '#2A201B' : '#fff', borderWidth: multi ? { top: 0, right: 2, bottom: 0, left: 0 } : 0,
      borderRadius: 4 * k, borderSkipped: 'start', maxBarThickness: (multi ? 20 : 34) * k, categoryPercentage: multi ? .8 : .72, barPercentage: multi ? .92 : .9,
      datalabels: { display: c => { const v = c.dataset.data[c.dataIndex]; return v != null && v !== 0 && (!multi || ch.series.length <= 2 || ch.labels.length <= 6); }, anchor: 'end', align: 'end', offset: 2 * k, clamp: true, color: TH.lbl, font: { size: (multi ? 9.5 : 11) * k, weight: '600' }, formatter: v => fmtUnit(v, ch.unit, true) }
    };
  });
  const grid = { color: TH.grid, drawTicks: false }, ticks = { color: TH.tick, font: { size: 11 * k }, padding: 6 * k };
  const valAxis = { beginAtZero: true, suggestedMax: mx * (horiz ? 1.2 : 1.12), suggestedMin: mn < 0 ? mn * 1.2 : 0, grid, border: { display: false }, ticks: Object.assign({}, ticks, { callback: v => fmtUnit(v, ch.unit, true), maxTicksLimit: 6 }) };
  const catAxis = { grid: { display: false }, border: { color: TH.axis }, ticks: Object.assign({}, ticks, { autoSkip: false, maxRotation: horiz ? 0 : 35 }) };
  return {
    type: line ? 'line' : 'bar',
    data: { labels: ch.labels, datasets: ds },
    options: {
      indexAxis: horiz ? 'y' : 'x', responsive: !o.fixed, maintainAspectRatio: false, animation: o.fixed ? false : { duration: 750, easing: 'easeOutQuart', delay: c => c.type === 'data' && c.mode === 'default' ? c.dataIndex * Math.min(45, 900 / Math.max(1, ch.labels.length)) + c.datasetIndex * 140 : 0 },
      devicePixelRatio: o.dpr || window.devicePixelRatio || 1, interaction: line ? { mode: 'index', intersect: false } : undefined,
      layout: { padding: { top: (ch.threshold != null ? 24 : o.title ? 6 : 14) * k, right: (horiz ? 34 : 12) * k, left: 4 * k, bottom: 4 * k } },
      scales: horiz ? { x: valAxis, y: catAxis } : { x: catAxis, y: valAxis },
      plugins: {
        legend: { display: multi, position: 'top', align: 'start', labels: { boxWidth: 10 * k, boxHeight: 10 * k, padding: 14 * k, font: { size: 11.5 * k }, color: TH.text, useBorderRadius: true, borderRadius: 3,
          generateLabels: c => Chart.defaults.plugins.legend.labels.generateLabels(c).map(l => { const d = c.data.datasets[l.datasetIndex]; const f = line ? d.borderColor : typeof d.hoverBackgroundColor === 'string' ? d.hoverBackgroundColor : l.fillStyle; return Object.assign(l, { fillStyle: f, strokeStyle: f, lineDash: [], lineWidth: 0 }); }) } },
        title: { display: !!o.title, text: ch.title, align: 'start', color: TH.title, font: { size: 14 * k, weight: '700' }, padding: { bottom: 10 * k } },
        tooltip: { backgroundColor: TH.tipBg, titleColor: TH.tipT, bodyColor: TH.tipB, footerColor: '#C46500', borderColor: TH.tipBd, borderWidth: 1, padding: 12, cornerRadius: 10, caretSize: 7, boxPadding: 5, usePointStyle: true, titleFont: { weight: '700', size: 12.5 }, bodyFont: { size: 12 }, footerFont: { weight: '700', size: 11.5 },
          callbacks: { label: c => ` ${c.dataset.label} : ${ch.unit === 'xof' ? fInt(c.raw) + ' XOF' : fmtUnit(c.raw, ch.unit)}`,
            labelPointStyle: () => ({ pointStyle: 'rectRounded', rotation: 0 }),
            labelColor: c => { const b = c.dataset.borderColor, f = c.dataset.backgroundColor; const col = line ? b : Array.isArray(c.dataset.hoverBackgroundColor) ? c.dataset.hoverBackgroundColor[c.dataIndex] : (typeof c.dataset.hoverBackgroundColor === 'string' ? c.dataset.hoverBackgroundColor : typeof f === 'string' ? f : b); return { borderColor: col, backgroundColor: col, borderRadius: 3 }; },
            footer: items => { const y = items.filter(i => /^\d{4}$/.test(i.dataset.label)); if (y.length !== 2 || ch.unit === 'pct') return ''; const a = y.find(i => i.datasetIndex === 0)?.raw, b = y.find(i => i.datasetIndex === 1)?.raw; if (!a || b == null) return ''; return `Variation : ${fPctS((b - a) / Math.abs(a))}`; } } },
        seuil: ch.threshold != null ? { value: ch.threshold, label: 'Objectif ' + fPct(ch.threshold, 0), size: 11 * k, color: TH.seuil } : null
      }
    },
    plugins: [thresholdPlugin]
  };
}
function chartHeight(ch) { if (ch.type === 'hbar') return Math.max(220, 50 + ch.labels.length * (ch.series.length > 1 ? 38 : 26)); return ch.tall ? 380 : 300; }
function renderChartImage(ch, o = {}) {
  const w = o.width || 1000, h = o.height || Math.round(chartHeight(ch) * (w / 760));
  const box = $('#chartSandbox'); const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.style.width = w + 'px'; cv.style.height = h + 'px'; box.appendChild(cv);
  const c = new Chart(cv.getContext('2d'), chartConfig(ch, { fixed: true, dpr: o.dpr || 2, title: o.title, scale: w / 760 }));
  const x = c.ctx; x.save(); x.globalCompositeOperation = 'destination-over'; x.fillStyle = '#fff'; x.fillRect(0, 0, c.canvas.width, c.canvas.height); x.restore();
  const url = c.toBase64Image('image/png'); c.destroy(); cv.remove();
  return { url, w, h };
}
/* Jauge circulaire (SVG) pour le taux de réalisation */
function gaugeSVG(v, size = 148, stroke = 13) {
  /* Jauge en relief : piste creusée, arc en dégradé avec halo, graduations et repère d'objectif (100 %) */
  const cx = size / 2, r = (size - stroke) / 2 - 4, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1.2, v || 0)) / 1.2;
  const ru = RULES(); const col = v == null ? '#C9BFB6' : v >= ru.troVert ? ST.ok : v >= ru.troRouge ? ST.warn : ST.crit;
  const lite = v == null ? '#E5DDD6' : v >= ru.troVert ? '#7BD88A' : v >= ru.troRouge ? '#FFC46B' : '#FF8A7F';
  const ticks = Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * 2 * Math.PI - Math.PI / 2, r1 = r - stroke / 2 - 5, r2 = r1 - (i % 3 === 0 ? 6 : 3); return `<line x1="${cx + r1 * Math.cos(a)}" y1="${cx + r1 * Math.sin(a)}" x2="${cx + r2 * Math.cos(a)}" y2="${cx + r2 * Math.sin(a)}"/>`; }).join('');
  const ta = (1 / 1.2) * 2 * Math.PI - Math.PI / 2, tr1 = r + stroke / 2 + 1, tr2 = r - stroke / 2 - 1;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" class="gauge"><defs>
    <linearGradient id="gArcG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lite}"/><stop offset="1" stop-color="${col}"/></linearGradient>
    <radialGradient id="gDisk" cx=".5" cy=".38" r=".62"><stop offset="0" stop-color="rgba(255,255,255,.16)"/><stop offset=".7" stop-color="rgba(255,255,255,.04)"/><stop offset="1" stop-color="rgba(0,0,0,.18)"/></radialGradient>
    <filter id="gGlow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="3.2" flood-color="${col}" flood-opacity=".75"/></filter></defs>
  <circle cx="${cx}" cy="${cx}" r="${r - stroke / 2 - 2}" fill="url(#gDisk)" stroke="rgba(255,255,255,.10)"/>
  <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="${stroke + 2}"/>
  <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="rgba(255,255,255,.10)" stroke-width="${stroke}"/>
  <g stroke="rgba(255,255,255,.35)" stroke-width="1.3" stroke-linecap="round">${ticks}</g>
  <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="url(#gArcG)" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 ${cx} ${cx})" class="g-arc" filter="url(#gGlow)"/>
  <line x1="${cx + tr1 * Math.cos(ta)}" y1="${cx + tr1 * Math.sin(ta)}" x2="${cx + tr2 * Math.cos(ta)}" y2="${cx + tr2 * Math.sin(ta)}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"><title>Objectif 100 %</title></line>
  <text x="50%" y="49%" text-anchor="middle" class="g-v">${v == null ? '–' : fNum(v * 100, 0) + '%'}</text><text x="50%" y="64%" text-anchor="middle" class="g-l">du budget</text></svg>`;
}
/* Mini-courbe des cartes indicateurs : aire en dégradé, N-1 en pointillé, point final animé */
let KSP = 0;
function kSpark(a, b, o = {}) {
  /* Bandeau pleine largeur en bas de la carte : l'aire s'étire, les traits gardent leur épaisseur, le point final est en HTML */
  const w = 200, h = 46, id = 'ks' + (++KSP), vals = a.concat(b || []).filter(v => v != null && isFinite(v));
  if (a.filter(v => v != null && isFinite(v)).length < 2) return '';
  const mx = Math.max(...vals), mn = o.zero === false ? Math.min(...vals) : Math.min(0, ...vals), span = mx - mn || 1, n = Math.max(a.length, b ? b.length : 0, 2);
  const X = i => 5 + (i / (n - 1)) * (w - 10), Y = v => h - 3 - ((v - mn) / span) * (h - 12);
  const pts = arr => arr.map((v, i) => v == null || !isFinite(v) ? null : [X(i), Y(v)]).filter(Boolean);
  const pa = pts(a), last = pa[pa.length - 1], line = pa.map(q => q.join(',')).join(' ');
  const col = o.color || '#E67900';
  return `<div class="kspark" aria-hidden="true"><svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".26"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
    ${b ? `<polyline points="${pts(b).map(q => q.join(',')).join(' ')}" fill="none" class="ks-b"/>` : ''}
    <polygon points="${pa[0][0]},${h} ${line} ${last[0]},${h}" fill="url(#${id})" class="ks-a"/>
    <polyline points="${line}" fill="none" stroke="${col}" class="ks-l"/></svg><i class="ks-dot" style="left:${last[0] / w * 100}%;top:${last[1] / h * 100}%;--c:${col}"></i></div>`;
}
/* Micro-graphique (sparkline) */
function sparkSVG(a, b, w = 140, h = 36) {
  const vals = a.concat(b || []).filter(v => v != null); const mx = Math.max(1, ...vals), n = Math.max(a.length, b ? b.length : 0, 2);
  const pts = arr => arr.map((v, i) => `${(i / (n - 1)) * (w - 4) + 2},${h - 2 - (v / mx) * (h - 6)}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="spark">${b ? `<polyline points="${pts(b)}" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.5" stroke-dasharray="3 3"/>` : ''}<polyline points="${pts(a)}" fill="none" stroke="#FFB45C" stroke-width="2.2"/></svg>`;
}
const XC = { brun: 'FF4A1E05', orange: 'FFE67900', orangeL: 'FFFDF1E4', beige: 'FFFAF6F2', gris: 'FF6B625B', blanc: 'FFFFFFFF', ligne: 'FFE3DAD2', okL: 'FFE8F3E9', ok: 'FF2E7D32', warnL: 'FFFFF3DF', warn: 'FFA35F00', critL: 'FFFCE9E7', crit: 'FFB3261E' };
const XF = { xof: '#,##0;[Red]-#,##0;"-"', int: '#,##0', num0: '#,##0', pct: '0.0%;[Red]-0.0%;"-"', pcts: '+0.0%;[Red]-0.0%;0.0%', days: '#,##0" j"', date: 'dd/mm/yyyy', m: '#,##0.0' };
const fill = c => ({ type: 'pattern', pattern: 'solid', fgColor: { argb: c } });
const thin = c => ({ style: 'thin', color: { argb: c || XC.ligne } });
const colL = n => { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
function logoInfo() { const u = CFG.identity.logo || LOGO; const ext = /image\/jpe?g/.test(u) ? 'jpeg' : 'png'; return { base64: u, extension: ext }; }
function xlHeader(wb, ws, title, sub, lastCol) {
  const id = wb.addImage(logoInfo());
  ws.addImage(id, { tl: { col: 0.15, row: 0.2 }, ext: { width: 170, height: 44 } });
  ws.getRow(1).height = 20; ws.getRow(2).height = 22; ws.getRow(3).height = 18;
  ws.mergeCells(2, 3, 2, lastCol); ws.mergeCells(3, 3, 3, lastCol);
  const t = ws.getCell(2, 3); t.value = title; t.font = { name: 'Calibri', size: 14, bold: true, color: { argb: XC.brun } }; t.alignment = { vertical: 'middle' };
  const s = ws.getCell(3, 3); s.value = sub; s.font = { name: 'Calibri', size: 10, color: { argb: XC.gris } };
}
const ratioF = (num, den) => `IFERROR(${num}/${den},"")`;
function condTRO(ws, ref) {
  ws.addConditionalFormatting({ ref, rules: [
    { type: 'cellIs', operator: 'lessThan', formulae: [RULES().troRouge], priority: 1, style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: XC.critL } }, font: { color: { argb: XC.crit }, bold: true } } },
    { type: 'cellIs', operator: 'between', formulae: [RULES().troRouge, RULES().troVert - 0.0000001], priority: 2, style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: XC.warnL } }, font: { color: { argb: XC.warn }, bold: true } } },
    { type: 'cellIs', operator: 'greaterThanOrEqual', formulae: [RULES().troVert], priority: 3, style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: XC.okL } }, font: { color: { argb: XC.ok }, bold: true } } }
  ] });
}
function xlTable(ws, r0, tb, o = {}) {
  let r = r0; const n = tb.cols.length;
  ws.mergeCells(r, 1, r, Math.max(n, 2)); const t = ws.getCell(r, 1); t.value = tb.title; t.font = { name: 'Calibri', size: 12, bold: true, color: { argb: XC.brun } }; r++;
  tb.cols.forEach((cdef, j) => { const x = ws.getCell(r, j + 1); x.value = cdef.l; x.fill = fill(XC.brun); x.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: XC.blanc } }; x.alignment = { horizontal: isNumT(cdef.t) ? 'right' : 'left', vertical: 'middle', wrapText: true }; });
  ws.getRow(r).height = 28; r++;
  const first = r;
  const put = (row, obj, kind, alt) => tb.cols.forEach((cdef, j) => {
    const x = ws.getCell(row, j + 1); let v = obj[cdef.k];
    if (v != null && typeof v === 'number' && !isFinite(v)) v = null;
    if (cdef.t === 'date' && v != null) v = new Date(v * DAY);
    else if (['xof', 'int', 'num0', 'days'].includes(cdef.t) && typeof v === 'number') v = Math.round(v);
    x.value = v == null ? null : v;
    x.font = { name: 'Calibri', size: 9.5, bold: kind !== 'row' };
    if (XF[cdef.t]) x.numFmt = XF[cdef.t];
    x.alignment = { horizontal: isNumT(cdef.t) ? 'right' : 'left', vertical: 'middle' };
    x.border = { bottom: thin(kind === 'row' ? XC.ligne : XC.brun), top: kind === 'tot' ? thin(XC.brun) : undefined };
    if (kind === 'tot') x.fill = fill(XC.orangeL); else if (alt) x.fill = fill(XC.beige);
  });
  tb.rows.forEach((row, i) => { put(r, row, 'row', i % 2); r++; });
  if (tb.total) { put(r, tb.total, 'tot'); r++; }
  const troCol = tb.cols.findIndex(cdef => cdef.k === tb.tro);
  if (troCol >= 0 && tb.rows.length) condTRO(ws, `${colL(troCol + 1)}${first}:${colL(troCol + 1)}${r - 1}`);
  if (tb.source) { const x = ws.getCell(r, 1); x.value = 'Source : ' + tb.source; x.font = { name: 'Calibri', size: 8.5, italic: true, color: { argb: XC.gris } }; r++; }
  tb.cols.forEach((cdef, j) => { const col = ws.getColumn(j + 1); const w = Math.min(46, Math.max(cdef.l.length * 0.9 + 2, ...tb.rows.slice(0, 200).map(row => String(fmtCell(row[cdef.k], cdef.t)).length + 3), 12)); col.width = Math.max(col.width || 0, w); });
  return r + 1;
}
function newBook() { const wb = new ExcelJS.Workbook(); wb.creator = SIG() ? `${APP_NAME} — ${SIG()}` : APP_NAME; wb.company = CFG.identity.company; wb.created = new Date(); return wb; }
async function saveBook(wb, name) { const buf = await wb.xlsx.writeBuffer(); downloadBlob(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), name); }
async function exportTableXlsx(tb) {
  const wb = newBook(); const ws = wb.addWorksheet('Tableau'); xlHeader(wb, ws, tb.title, `${CFG.identity.company} · ${S.R ? 'Période : ' + S.R.ctx.label : ''}`, Math.max(tb.cols.length, 4)); xlTable(ws, 5, tb); ws.views = [{ showGridLines: false }];
  await saveBook(wb, fileSafe(tb.title) + '.xlsx');
}
const RFONT = 'Calibri';
const curLogo = () => CFG.identity.logo || LOGO;
function srcTxt(tb) { const s = tb.source || ''; return tb.note ? s + (/[.!?]$/.test(s) ? ' ' : '. ') + tb.note : s; }
function heatBg(v, max) { if (v == null || !max) return ''; const a = Math.min(1, v / max); return `background:rgba(230,121,0,${(0.06 + a * 0.55).toFixed(3)})`; }
function reportTableHTML(tb, num) {
  const cols = tb.cols; const heatMax = tb.heat ? Math.max(...tb.rows.flatMap(r => cols.filter(c => c.t !== 'txt').map(c => r[c.k] ?? 0))) : 0;
  const th = cols.map(c => `<th class="${isNumT(c.t) ? 'n' : ''}">${esc(c.l)}</th>`).join('');
  const td = r => cols.map(c => `<td class="${isNumT(c.t) ? 'n' : ''}" style="${tb.heat && c.t !== 'txt' ? heatBg(r[c.k], heatMax) : ''}">${esc(fmtCell(r[c.k], c.t))}</td>`).join('');
  const body = tb.rows.map(r => `<tr>${td(r)}</tr>`).join('');
  const foot = tb.total ? `<tfoot><tr>${cols.map(c => `<td class="${isNumT(c.t) ? 'n' : ''}">${esc(c.k === cols[0].k ? (tb.total[c.k] ?? 'Total') : fmtCell(tb.total[c.k], c.t) === '–' && tb.total[c.k] == null ? '' : fmtCell(tb.total[c.k], c.t))}</td>`).join('')}</tr></tfoot>` : '';
  return `<div class="tblock" data-num="${num}"><div class="cap"><b>Tableau ${num}</b> — ${esc(tb.title)}</div><table class="rt"><thead><tr>${th}</tr></thead><tbody>${body}</tbody>${foot}</table>${tb.source ? `<div class="src">Source : ${esc(srcTxt(tb))}</div>` : ''}</div>`;
}
function hexNo(h) { return h.replace('#', ''); }
function docxTable(tb, opt = {}) {
  const D = docx, cols = tb.cols, sz = opt.size || 15;
  const heatMax = tb.heat ? Math.max(...tb.rows.flatMap(r => cols.filter(c => c.t !== 'txt').map(c => r[c.k] ?? 0))) : 0;
  const border = { style: D.BorderStyle.SINGLE, size: 2, color: 'E3DAD2' }, none = { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const cell = (txt, o = {}) => new D.TableCell({
    children: [new D.Paragraph({ alignment: o.num ? D.AlignmentType.RIGHT : D.AlignmentType.LEFT, spacing: { before: 0, after: 0 }, children: [new D.TextRun({ text: String(txt), bold: !!o.bold, color: o.color || '1F1A17', size: sz, font: RFONT })] })],
    shading: o.fill ? { fill: o.fill, type: D.ShadingType.CLEAR, color: 'auto' } : undefined,
    margins: { top: 45, bottom: 45, left: 90, right: 90 }, verticalAlign: D.VerticalAlign.CENTER
  });
  const heatFill = v => { if (v == null || !heatMax) return undefined; const a = Math.min(1, v / heatMax) * 0.55 + 0.06; return hexNo(lighten('#E67900', 1 - a)); };
  const rows = [new D.TableRow({ tableHeader: true, children: cols.map(c => cell(c.l, { bold: true, color: 'FFFFFF', fill: '4A1E05', num: isNumT(c.t) })) })];
  tb.rows.forEach((r, i) => rows.push(new D.TableRow({ cantSplit: true, children: cols.map(c => cell(fmtCell(r[c.k], c.t), { num: isNumT(c.t), fill: tb.heat && c.t !== 'txt' ? heatFill(r[c.k]) : (i % 2 ? 'FAF6F2' : undefined) })) })));
  if (tb.total) rows.push(new D.TableRow({ cantSplit: true, children: cols.map(c => cell(c.k === cols[0].k ? (tb.total[c.k] ?? 'Total') : (tb.total[c.k] == null ? '' : fmtCell(tb.total[c.k], c.t)), { bold: true, num: isNumT(c.t), fill: 'FDF1E4' })) }));
  return new D.Table({ width: { size: 100, type: D.WidthType.PERCENTAGE }, rows, borders: { top: border, bottom: border, left: none, right: none, insideHorizontal: border, insideVertical: none } });
}
const dP = (text, o = {}) => new docx.Paragraph(Object.assign({ children: [new docx.TextRun({ text, bold: o.bold, italics: o.italics, color: o.color, size: o.size, font: RFONT })] }, o.p || {}));
async function exportTableDocx(tb) {
  const D = docx; const land = tb.landscape || tb.cols.length > 6;
  const doc = new D.Document({ styles: { default: { document: { run: { font: RFONT, size: 20 } } } }, sections: [{ properties: { page: { size: land ? { orientation: D.PageOrientation.LANDSCAPE } : undefined, margin: { top: 1000, bottom: 1000, left: 1000, right: 1000 } } },
    children: [dP(tb.title, { bold: true, color: '4A1E05', size: 26, p: { spacing: { after: 160 } } }), docxTable(tb, { size: 17 }), dP(tb.source ? 'Source : ' + srcTxt(tb) : '', { italics: true, size: 15, color: '8A7F77', p: { spacing: { before: 80 } } }), dP(`${CFG.identity.company} — ${S.R.ctx.label}`, { size: 15, color: '8A7F77' })] }] });
  downloadBlob(await D.Packer.toBlob(doc), fileSafe(tb.title) + '.docx');
}
async function exportTableImg(tb) {
  const box = $('#chartSandbox'); const w = Math.max(720, tb.cols.length * 120);
  const d = document.createElement('div'); d.className = 'rp'; d.style.cssText = `width:${w}px;background:#fff;padding:22px 26px;font-size:13px;--rfont:"${RFONT}",Calibri,Carlito,"Segoe UI",Arial,sans-serif`;
  d.innerHTML = `<div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #E67900;padding-bottom:8px;margin-bottom:12px"><img src="${curLogo()}" style="height:30px"><div style="margin-left:auto;font-size:11px;color:#6b625b">${esc(S.R.ctx.label)}</div></div>` + reportTableHTML(tb, '').replace('<b>Tableau </b> — ', '');
  d.querySelectorAll('table.rt').forEach(t => t.style.fontSize = '12px');
  box.appendChild(d);
  try { const url = await htmlToImage.toPng(d, { pixelRatio: 2, backgroundColor: '#ffffff' }); downloadBlob(new Blob([dataURLtoU8(url)], { type: 'image/png' }), fileSafe(tb.title) + '.png'); }
  catch (e) { console.error(e); toast('Export image impossible : ' + e.message, true); }
  d.remove();
}
function exportChartImg(ch) { const im = renderChartImage(ch, { title: true, width: 1100 }); downloadBlob(new Blob([dataURLtoU8(im.url)], { type: 'image/png' }), fileSafe(ch.title) + '.png'); }
function exportChartXlsx(ch) {
  const tb = { title: ch.title, cols: [{ k: 'l', l: 'Libellé', t: 'txt' }].concat(ch.series.map((s, i) => ({ k: 's' + i, l: s.name, t: ch.unit === 'pct' || ch.unit === 'ratio' ? 'pct' : 'int' }))),
    rows: ch.labels.map((l, j) => { const o = { l }; ch.series.forEach((s, i) => o['s' + i] = s.data[j]); return o; }) };
  exportTableXlsx(tb);
}
function hideSplash() {
  const sp = $('#splash'); if (!sp) return;
  setTimeout(() => { sp.classList.add('out'); setTimeout(() => sp.remove(), 600); }, Math.max(0, 1050 - performance.now()));
}
let lastIndY = null;
function moveInd() {
  const act = $('#side .nav.active'), ind = $('#side .ind'); if (!act || !ind) return;
  const y = act.offsetTop + (act.offsetHeight - 24) / 2;
  ind.style.transition = 'none'; ind.style.transform = `translateY(${lastIndY ?? y}px)`; void ind.offsetHeight; ind.style.transition = '';
  ind.style.transform = `translateY(${y}px)`; lastIndY = y;
}
function applySide() { document.body.classList.toggle('side-mini', store.get('side', 'pin') === 'mini'); }
function toggleSide() {
  const mini = !document.body.classList.contains('side-mini');
  store.set('side', mini ? 'mini' : 'pin'); document.body.classList.toggle('side-mini', mini);
  const side = $('#side');
  if (mini) { side.classList.add('hold'); side.addEventListener('mouseleave', () => side.classList.remove('hold'), { once: true }); }
  renderSide(); setTimeout(moveInd, 380);
}
let enterT;
function animateView() {
  const m = $('#main'); m.classList.remove('enter'); void m.offsetWidth;
  $$('.grid', m).forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--gi', i)));
  m.classList.add('enter'); clearTimeout(enterT); enterT = setTimeout(() => m.classList.remove('enter'), 1600);
  countNumbers(m);
}
function countNumbers(scope) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('[data-count]', scope).forEach(el => {
    const tn = el.firstChild; if (!tn || tn.nodeType !== 3) return;
    const m = tn.textContent.match(/^([−-]?)([\d\s\u202f\u00a0]+)(?:,(\d+))?(.*)$/); if (!m) return;
    const dec = m[3] ? m[3].length : 0, end = +(m[2].replace(/\D/g, '') + (dec ? '.' + m[3] : '')) * (m[1] ? -1 : 1), suf = m[4], t0 = performance.now();
    if (!isFinite(end) || end === 0) return;
    const step = t => { const p = Math.min(1, (t - t0) / 950); tn.textContent = fNum(end * (1 - Math.pow(1 - p, 3)), dec) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
let dragN = 0;
document.addEventListener('dragenter', e => { if (S.view !== 'import' || !e.dataTransfer?.types?.includes('Files')) return; dragN++; document.body.classList.add('dragging'); });
document.addEventListener('dragleave', () => { if (dragN && --dragN === 0) document.body.classList.remove('dragging'); });
document.addEventListener('dragover', e => { if (e.dataTransfer?.types?.includes('Files')) e.preventDefault(); });
document.addEventListener('drop', e => { if (!e.dataTransfer?.files?.length) return; e.preventDefault(); dragN = 0; document.body.classList.remove('dragging'); if (S.view === 'import' && !$('#app').classList.contains('hidden')) loadFiles([...e.dataTransfer.files]); });
const troBar = v => `<span class="trob"><i class="${troCls(v)}" style="--w:${Math.max(2, Math.min(100, v / 1.5 * 100))}%"></i><b></b></span>`;
function troCls(v) { const ru = RULES(); return v == null ? '' : v >= ru.troVert ? 'ok' : v >= ru.troRouge ? 'warn' : 'crit'; }
function uiTableHTML(tb) {
  const s = S.sorts[tb.id]; let rows = tb.rows.slice();
  if (s) rows.sort((a, b) => { const x = a[s.k], y = b[s.k]; const r = (typeof x === 'number' || typeof y === 'number') ? (x ?? -Infinity) - (y ?? -Infinity) : sortAlpha(x ?? '', y ?? ''); return s.d * r; });
  const cell = (r, c) => { const v = r[c.k]; if ((c.k === tb.tro || c.k === tb.enc) && v != null) return `${c.k === tb.tro ? troBar(v) : ''}<span class="pill ${c.k === tb.enc ? (v >= RULES().encaissement ? 'ok' : 'warn') : troCls(v)}">${esc(fmtCell(v, c.t))}</span>`; if (c.t === 'pcts' && v != null) return `<span class="${v < 0 ? 'neg' : v > 0 ? 'pos' : ''}">${esc(fmtCell(v, c.t))}</span>`; return esc(fmtCell(v, c.t)); };
  return `<div class="tbl-wrap"><table class="dt"><thead><tr>${tb.cols.map(c => `<th class="${isNumT(c.t) ? 'n' : ''} ${s && s.k === c.k ? 'sorted' : ''}" data-sort="${tb.id}|${c.k}">${esc(c.l)}<span class="ar">${s && s.k === c.k ? (s.d > 0 ? '▲' : '▼') : '↕'}</span></th>`).join('')}</tr></thead>
  <tbody>${rows.map(r => `<tr>${tb.cols.map(c => `<td class="${isNumT(c.t) ? 'n' : ''}${c.k === tb.tro ? ' tro' : ''}">${cell(r, c)}</td>`).join('')}</tr>`).join('')}</tbody>
  ${tb.total ? `<tfoot><tr>${tb.cols.map((c, i) => `<td class="${isNumT(c.t) ? 'n' : ''}">${i === 0 ? esc(tb.total[c.k] ?? 'Total') : tb.total[c.k] == null ? '' : cell(tb.total, c)}</td>`).join('')}</tr></tfoot>` : ''}</table></div>
  ${tb.source ? `<div class="tnote">Source : ${esc(srcTxt(tb))}</div>` : ''}`;
}
const toolsTable = id => `<button class="btn sm ghost" data-x="txls" data-id="${id}" title="Excel">${ic('xls')}Excel</button><button class="btn sm ghost" data-x="tdoc" data-id="${id}" title="Word">${ic('word')}Word</button><button class="btn sm ghost" data-x="timg" data-id="${id}" title="Image">${ic('img')}Image</button>`;
const toolsChart = id => `<button class="btn sm ghost" data-x="cimg" data-id="${id}">${ic('img')}Image</button><button class="btn sm ghost" data-x="cxls" data-id="${id}">${ic('xls')}Données</button>`;
const chartCard = (ch, o = {}) => `<div class="card"><div class="card-h"><h3>${esc(o.title || ch.title)}</h3><div class="tools">${toolsChart(ch.id)}</div></div><div class="card-b"><div class="chart-box" style="height:${o.h || chartHeight(ch)}px"><canvas data-chart="${ch.id}"></canvas></div></div></div>`;
const tableCard = (tb, o = {}) => `<div class="card"><div class="card-h"><h3>${esc(o.title || tb.title)}</h3><div class="tools">${toolsTable(tb.id)}</div></div><div data-tbl="${tb.id}">${uiTableHTML(tb)}</div></div>`;
let DASH = { charts: {} };
const findTable = id => S.R && S.R.tables[id];
const findChart = id => (S.R && S.R.charts[id]) || DASH.charts[id];
function mountCharts(scope) { $$('canvas[data-chart]', scope).forEach(cv => { const ch = findChart(cv.dataset.chart); if (ch) S.live.push(new Chart(cv.getContext('2d'), chartConfig(ch))); }); }
document.addEventListener('click', async e => {
  const g = e.target.closest('[data-go]'); if (g) { const [v, t] = g.dataset.go.split(':'); if (v === 'tableau' || S.R || v === 'import') go(v, t); return; }
  const th = e.target.closest('th[data-sort]');
  if (th) { const [id, k] = th.dataset.sort.split('|'); const s = S.sorts[id]; S.sorts[id] = s && s.k === k ? (s.d === 1 ? { k, d: -1 } : null) : { k, d: 1 }; if (!S.sorts[id]) delete S.sorts[id]; const box = th.closest('[data-tbl]'); if (box) box.innerHTML = uiTableHTML(findTable(id)); return; }
  const x = e.target.closest('[data-x]'); if (!x) return;
  try {
    const id = x.dataset.id;
    if (x.dataset.x === 'txls') await exportTableXlsx(findTable(id)); else if (x.dataset.x === 'tdoc') await exportTableDocx(findTable(id));
    else if (x.dataset.x === 'timg') await exportTableImg(findTable(id)); else if (x.dataset.x === 'cimg') exportChartImg(findChart(id)); else if (x.dataset.x === 'cxls') await exportChartXlsx(findChart(id));
  } catch (err) { console.error(err); toast('Export impossible : ' + err.message, true); }
});
function kpi(l, v, unit, d, extra, cls = '', sp = '') { return `<div class="card kpi ${cls} ${sp ? 'has-sp' : ''}"><div class="l">${l}</div><div class="v" data-count>${v}${unit ? `<small>${unit}</small>` : ''}</div><div class="d">${extra || ''}${d ? `<span>${d}</span>` : ''}</div>${sp}</div>`; }
function deltaHTML(v, label) { if (v == null || !isFinite(v)) return ''; const cls = Math.abs(v) < 0.0005 ? 'flat' : v > 0 ? 'good' : 'bad'; return `<span class="delta ${cls}">${v > 0 ? '▲' : v < 0 ? '▼' : '■'} ${fPctS(v)}${label ? ' ' + label : ''}</span>`; }
const Mx = v => v == null ? '–' : fNum(v / 1e6, 1);
function podium(list) { return `<div class="podium">${list.map((r, i) => `<div class="pd-row"><span class="pd-r">${i + 1}</span><span class="pd-n">${esc(r.k)}<small>${esc(r.s)} · ${Mx(r.I)} M / ${Mx(r.L)} M</small></span><span class="pd-bar"><i class="${troCls(r.M)}" style="width:${Math.min(100, (r.M || 0) * 80)}%"></i></span><span class="pill ${troCls(r.M)}">${fPct(r.M, 0)}</span></div>`).join('')}</div>`; }
function countUp() { $$('[data-countup]').forEach(el => { const end = +el.dataset.countup / 1e6; const t0 = performance.now(); const step = t => { const p = Math.min(1, (t - t0) / 900); el.textContent = fNum(end * (1 - Math.pow(1 - p, 3)), 1); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }); }
document.addEventListener('scroll', e => { const w = e.target; if (w && w.classList && w.classList.contains('tbl-wrap')) { w.classList.toggle('sy', w.scrollTop > 2); w.classList.toggle('sx', w.scrollLeft > 2); } }, true);
/* ==========================================================================
 * MODULE CA VIE — FICHIER A : PARAMÈTRES, LECTURE DES FICHIERS, CALCULS
 * --------------------------------------------------------------------------
 * Sources : base CA Vie de l'exercice (N), base de l'exercice précédent (N-1)
 * à la même date, budget mensuel par ligne de produit (modèle BUDGET.xlsx).
 * Les colonnes sont reconnues par leur NOM. Les fichiers sont lus sur le
 * poste (fil d'exécution séparé), gardés en mémoire le temps de la session
 * puis oubliés : RIEN n'est envoyé ni conservé.
 * ========================================================================== */

/* ---------- A.1 Correspondance catégories → lignes de produits (validée) ----------
   Chaque ligne du tableau CA Vie regroupe une ou plusieurs catégories (codes).
   Filtre facultatif par intermédiaire : « only » = uniquement ces codes,
   « except » = tous sauf ces codes (ex. SUPER T ECOBK = 241 vendu par Ecobank). */
const DEFAULT_MAPPING = [
  { name: 'PREVOYANCE RETRAITE', cats: [240, 244, 250] },
  { name: 'RENTE EDUCATION', cats: [245, 246, 247] },
  { name: 'PRE PENSION RETRAITE', cats: [249] },
  { name: 'SUPER TONTINE', cats: [241], inter: { mode: 'except', codes: [505] } },
  { name: 'IND. FIN DE CARRIERE', cats: [260] },
  { name: 'ATL. FAM. QUIETUS', cats: [212] },
  { name: 'TEMPORAIRE DECES', cats: [205, 206, 207, 208, 209, 219] },
  { name: 'FAFAPE VIE ENTIERE', cats: [210] },
  { name: 'CRESUS', cats: [255] },
  { name: 'ATL PENSION RETRAITE/AE', cats: [252, 256] },
  { name: 'NEREM', cats: [253] },
  { name: 'AVANCE SUR SALAIRE', cats: [] },
  { name: 'CORIS PROTECT', cats: [] },
  { name: 'ECO FAFAPE', cats: [211] },
  { name: "COF'ASSUR", cats: [] },
  { name: 'BIA EDUCATION', cats: [254] },
  { name: 'SUPER T ECOBK', cats: [241], inter: { mode: 'only', codes: [505] } }
];
const DEFAULT_VIE = {
  identity: { company: 'GTA ASSURANCES VIE', logo: null },
  mapping: null,
  net: { label: 'NET après régularisation', base: 'ca', coass: true, com: false, exclude: [], manuelN: 0, manuelN1: 0, note: '' },
  groupe: { cats: [219, 250, 260] },
  cresus: { cats: [255] },
  rules: { troRouge: 0.8, troVert: 1.0, baisse: -0.10, stable: 0.05, concentration: 0.20, encaissement: 0.7, recul: -0.20 }
};
let CFG = null;
function mergeDeep(base, over) {
  if (Array.isArray(base) || Array.isArray(over) || typeof base !== 'object' || base === null) return over === undefined ? base : over;
  const out = Object.assign({}, base);
  for (const k of Object.keys(over || {})) out[k] = (k in base) ? mergeDeep(base[k], over[k]) : over[k];
  return out;
}
function loadConfig() {
  const c = GTA.cfg || {}, v = c.vie || {}, iard = c.iard || {};
  CFG = mergeDeep(DEFAULT_VIE, v);
  if (!CFG.mapping || !CFG.mapping.length) CFG.mapping = JSON.parse(JSON.stringify(DEFAULT_MAPPING));
  CFG.identity.signature = (iard.identity || {}).signature || 'Conçu par Komi Akée KOLOU';
  CFG.identity.showSignature = (iard.identity || {}).showSignature !== false;
  CFG.status = c.status || {}; CFG.banner = c.banner || {};
  CFG.version = c._version || 0; CFG.updatedAt = c._at || null;
}
const RULES = () => CFG.rules;
const SIG = () => (CFG && CFG.identity.showSignature !== false && CFG.identity.signature) ? CFG.identity.signature.trim() : '';
const effectiveMode = () => GTA.effectiveMode(GTA.cfg);

/* ---------- A.2 Canal de distribution déduit du code intermédiaire ---------- */
function canalOf(code) {
  if (code >= 100 && code < 200) return 'Bureau direct';
  if (code >= 200 && code < 300) return 'Agences';
  if (code >= 300 && code < 500) return 'Courtiers';
  if (code >= 500 && code < 550) return 'Banques';
  if (code >= 550 && code < 800) return 'Microfinance';
  if (code >= 800) return 'Compagnies (acceptations)';
  return 'Non renseigné';
}
const CANAUX = ['Bureau direct', 'Agences', 'Courtiers', 'Banques', 'Microfinance', 'Compagnies (acceptations)', 'Non renseigné'];

/* ---------- A.3 Lecture des fichiers (fil d'exécution séparé) ---------- */
function readFileWorker(file, onStep) {
  return new Promise(async (res, rej) => {
    let w;
    try { w = new Worker('modules/vie-worker.js'); } catch (e) { return rej(new Error('Lecture impossible dans ce navigateur : ' + e.message)); }
    w.onmessage = e => { const d = e.data; if (d.progress) { onStep && onStep(d); return; } w.terminate(); if (d.error) rej(new Error(d.error)); else res(d); };
    w.onerror = e => { w.terminate(); rej(new Error(e.message || 'Erreur de lecture du fichier.')); };
    const buf = await file.arrayBuffer();
    w.postMessage({ buf, name: file.name, opts: { nameCats: CFG.groupe.cats.concat(CFG.cresus.cats) } }, [buf]);
  });
}
/* Budget : un mois par colonne (janvier … décembre), une ligne par produit ; TOTAL et NET facultatifs */
function parseBudget(d) {
  const aoa = d.aoa, h = d.hdr, lines = [];
  let netRow = null, totRow = null, prodCol = 0;
  const firstM = Math.min(...Object.values(h.months));
  for (let r = h.row + 1; r < aoa.length; r++) {
    const row = aoa[r] || [];
    let name = null; for (let j = 0; j < firstM; j++) if (typeof row[j] === 'string' && row[j].trim()) { name = row[j].trim(); prodCol = j; }
    if (!name) continue;
    const m = new Float64Array(13); let t = 0;
    for (let k = 1; k <= 12; k++) { const v = num(row[h.months[k]]); m[k] = v; t += v; }
    const key = nk(name);
    if (key.startsWith('net')) { netRow = { name, m, total: t }; continue; }
    if (key === 'total' || key === 'totalgeneral') { totRow = { name, m, total: t }; continue; }
    lines.push({ name, key, m, total: t });
  }
  if (!lines.length) throw new Error('Aucune ligne de produit trouvée dans le budget.');
  const total = lines.reduce((s, l) => s + l.total, 0);
  return { sheet: d.sheet, lines, netRow: netRow && netRow.total ? netRow : null, totRow, total, year: null };
}

/* ---------- A.4 Affectation des lignes de base aux lignes de produits ---------- */
/* Lignes du tableau : correspondance paramétrée + catégories non affectées (ajout
   automatique, signalé) + produits présents seulement dans le budget (signalés). */
function buildLines(D) {
  const L = CFG.mapping.map((m, i) => ({ i, name: m.name, key: nk(m.name), cats: (m.cats || []).map(Number), inter: m.inter && m.inter.codes && m.inter.codes.length ? m.inter : null, src: 'param' }));
  const byCat = new Map();   // cat → [lignes] (lignes filtrées d'abord)
  L.forEach(l => l.cats.forEach(c => { if (!byCat.has(c)) byCat.set(c, []); byCat.get(c).push(l); }));
  for (const a of byCat.values()) a.sort((x, y) => (y.inter ? 1 : 0) - (x.inter ? 1 : 0));
  const catNames = Object.assign({}, D.n1 ? D.n1.catNames : {}, D.n ? D.n.catNames : {});
  const allCats = new Set(); [D.n, D.n1].filter(Boolean).forEach(b => Object.keys(b.catNames).forEach(c => allCats.add(+c)));
  [D.n, D.n1].filter(Boolean).forEach(b => { const s = new Set(); for (let i = 0; i < b.n; i++) s.add(b.cat[i]); s.forEach(c => allCats.add(c)); });
  for (const c of [...allCats].sort((a, b) => a - b)) {
    if (!c) continue;
    const lst = byCat.get(c);
    const needsFallback = !lst || lst.every(l => l.inter);   // aucune ligne « tous intermédiaires »
    if (needsFallback) {
      const name = (catNames[c] || 'Catégorie ' + c).toUpperCase();
      const l = { i: L.length, name: lst ? `${name} (autres intermédiaires)` : name, key: nk(name) + c, cats: [c], inter: null, src: 'auto', cat: c };
      L.push(l); if (!byCat.has(c)) byCat.set(c, []); byCat.get(c).push(l);
    }
  }
  if (D.budget) for (const b of D.budget.lines) {
    if (!L.some(l => l.key === b.key || nk(l.name) === b.key)) L.push({ i: L.length, name: b.name, key: b.key, cats: [], inter: null, src: 'budget' });
  }
  const lineOf = (cat, inter) => {
    const a = byCat.get(cat); if (!a) return -1;
    for (const l of a) {
      if (!l.inter) return l.i;
      const hit = l.inter.codes.includes(inter);
      if ((l.inter.mode === 'only' && hit) || (l.inter.mode === 'except' && !hit)) return l.i;
    }
    return -1;
  };
  return { L, lineOf, catNames };
}

/* ---------- A.5 Agrégation en un seul passage par base (« cube » mensuel) ---------- */
/* Tous les tableaux sont ensuite obtenus par simple sélection des mois 1 à m. */
const MZ = () => new Float64Array(13);
function cube(B, LX) {
  if (!B) return null;
  const nL = LX.L.length, y = B.year;
  const X = { line: Array.from({ length: nL }, MZ), lineCoass: Array.from({ length: nL }, MZ), lineCom: Array.from({ length: nL }, MZ),
    lineA: Array.from({ length: nL }, MZ), lineR: Array.from({ length: nL }, MZ), lineC: Array.from({ length: nL }, MZ), lineNA: Array.from({ length: nL }, MZ), lineNR: Array.from({ length: nL }, MZ),
    cat: new Map(), catCoass: new Map(), inter: new Map(), interCoass: new Map(), interLine: new Map(), fam: { capi: MZ(), deces: MZ() },
    tot: MZ(), totCoass: MZ(), totCom: MZ(), totC: MZ(), unmapped: 0, outYear: 0, neg: 0, groups: new Map(), quit: MZ() };
  const gcats = new Set(CFG.groupe.cats.concat(CFG.cresus.cats));
  const get = (map, k) => { let a = map.get(k); if (!a) map.set(k, a = MZ()); return a; };
  const famOf = c => { const b = B.catBr[c]; const nm = nk(B.brNames[b] || ''); return /pargne|capital/.test(nm) || b === 24 ? 'capi' : 'deces'; };
  const famCache = new Map();
  for (let i = 0; i < B.n; i++) {
    const d = B.date[i]; if (d < 0) continue;
    const dt = new Date(d * DAY); if (dt.getUTCFullYear() !== y) { X.outYear++; continue; }
    const m = dt.getUTCMonth() + 1, c = B.cat[i], it = B.inter[i], v = B.ca[i], cs = B.coass ? B.coass[i] : 0, cm = B.com ? B.com[i] : 0, t = B.type[i];
    const li = LX.lineOf(c, it);
    if (li < 0) { X.unmapped += v; continue; }
    X.line[li][m] += v; X.lineCoass[li][m] += cs; X.lineCom[li][m] += cm;
    if (t === 1) { X.lineA[li][m] += v; X.lineNA[li][m]++; } else if (t === 2) { X.lineR[li][m] += v; X.lineNR[li][m]++; } else X.lineC[li][m] += v;
    get(X.cat, c)[m] += v; get(X.catCoass, c)[m] += cs; get(X.inter, it)[m] += v; get(X.interCoass, it)[m] += cs; get(X.interLine, it * 1000 + li)[m] += v;
    let f = famCache.get(c); if (!f) famCache.set(c, f = famOf(c)); X.fam[f][m] += v;
    X.tot[m] += v; X.totCoass[m] += cs; X.totCom[m] += cm; if (t === 0) X.totC[m] += v; X.quit[m]++;
    if (v < 0 && t === 0) X.neg++;
    if (gcats.has(c)) {
      const k = c + '|' + B.assure[i]; let g = X.groups.get(k);
      if (!g) X.groups.set(k, g = { cat: c, a: B.assure[i], ca: MZ(), nq: 0, pol: new Set(), inter: new Map() });
      g.ca[m] += v; g.nq++; if (B.police[i]) g.pol.add(B.police[i]); g.inter.set(it, (g.inter.get(it) || 0) + v);
    }
  }
  return X;
}
const cum = (a, m) => { let s = 0; for (let k = 1; k <= m; k++) s += a ? a[k] : 0; return s; };
const at = (a, m) => a ? a[m] || 0 : 0;
const varp = (n, n1) => n1 ? (n - n1) / Math.abs(n1) : null;

/* ---------- A.6 Calcul de l'analyse pour le mois d'arrêté m ---------- */
function compute(D, m) {
  const LX = buildLines(D), XN = cube(D.n, LX), X1 = cube(D.n1, LX);
  const N = D.n.year, N1 = D.n1 ? D.n1.year : N - 1, L = LX.L, ru = RULES();
  const bud = li => { if (!D.budget) return null; const l = L[li]; return D.budget.lines.find(b => b.key === l.key || b.key === nk(l.name)) || null; };
  const label = monthLabel(N, m), arrete = Math.min(D.n.maxD, lastDayOfMonth(N, m));
  const ctx = { N, N1, m, label, company: CFG.identity.company, arrete, from: dayOf(N, 1, 1), hasN1: !!D.n1, hasBudget: !!D.budget, mois: cap(MOIS[m - 1]), maxM: dParts(D.n.maxD).m };
  const R = { ctx, tables: {}, charts: {}, texts: {}, LX, XN, X1 };

  /* --- Tableau CA Vie (modèle amélioré) --- */
  const totN = cum(XN.tot, m), totN1 = X1 ? cum(X1.tot, m) : null;
  const rows = L.map((l, li) => {
    const n = cum(XN.line[li], m), n1 = X1 ? cum(X1.line[li], m) : null, b = bud(li);
    const bAn = b ? b.total : null, bCum = b ? cum(b.m, m) : null, bM = b ? b.m[m] : null;
    const mN = at(XN.line[li], m), mN1 = X1 ? at(X1.line[li], m) : null;
    return { li, nom: l.name, src: l.src, n1, s1: totN1 ? n1 / totN1 : null, n, s: totN ? n / totN : null, v: n1 != null ? varp(n, n1) : null, bAn, bCum, tro: bCum ? n / bCum : null, troAn: bAn ? n / bAn : null, reste: bAn != null ? bAn - n : null, mN1, mN, bM, vM: mN1 != null ? varp(mN, mN1) : null, ecart: n1 != null ? n - n1 : null };
  }).filter(r => r.src === 'param' || r.n || r.n1 || r.bAn);
  const S_ = k => rows.reduce((s, r) => s + (r[k] || 0), 0);
  const tot = { nom: 'TOTAL', n1: totN1, s1: totN1 ? 1 : null, n: totN, s: 1, v: totN1 != null ? varp(totN, totN1) : null, bAn: D.budget ? S_('bAn') : null, bCum: D.budget ? S_('bCum') : null, mN1: X1 ? at(X1.tot, m) : null, mN: at(XN.tot, m), bM: D.budget ? S_('bM') : null };
  tot.tro = tot.bCum ? tot.n / tot.bCum : null; tot.troAn = tot.bAn ? tot.n / tot.bAn : null; tot.reste = tot.bAn != null ? tot.bAn - tot.n : null; tot.vM = tot.mN1 != null ? varp(tot.mN, tot.mN1) : null; tot.ecart = totN1 != null ? totN - totN1 : null;
  /* NET après régularisation : définition fixée par l'administrateur */
  const nd = CFG.net, ex = new Set((nd.exclude || []).map(nk));
  const netOf = (X, mm, man) => {
    if (!X) return null;
    let v = nd.base === 'emissions' ? cum(X.totC, mm) : cum(X.tot, mm);
    if (nd.coass) v -= cum(X.totCoass, mm);
    if (nd.com) v -= cum(X.totCom, mm);
    L.forEach((l, li) => { if (ex.has(nk(l.name))) v -= nd.base === 'emissions' ? cum(X.lineC[li], mm) : cum(X.line[li], mm); });
    return v - (num(man) || 0);
  };
  const netMonth = (X, mm) => X ? netOf(X, mm, 0) - netOf(X, mm - 1, 0) : null;
  const net = { nom: nd.label || 'NET après régularisation', n1: X1 ? netOf(X1, m, nd.manuelN1) : null, n: netOf(XN, m, nd.manuelN), mN1: X1 ? netMonth(X1, m) : null, mN: netMonth(XN, m) };
  net.v = net.n1 != null ? varp(net.n, net.n1) : null; net.vM = net.mN1 != null ? varp(net.mN, net.mN1) : null;
  if (D.budget) { const nb = D.budget.netRow; net.bAn = nb ? nb.total : tot.bAn; net.bCum = nb ? cum(nb.m, m) : tot.bCum; net.bM = nb ? nb.m[m] : tot.bM; net.tro = net.bCum ? net.n / net.bCum : null; net.troAn = net.bAn ? net.n / net.bAn : null; net.reste = net.bAn - net.n; }
  R.ca = { rows, tot, net, netDef: netDefinition() };

  /* --- Capitalisation / Décès (feuille du mois) --- */
  const famRow = (f, l) => ({ nom: l, mN: at(XN.fam[f], m), mP: m > 1 ? at(XN.fam[f], m - 1) : null, mN1: X1 ? at(X1.fam[f], m) : null, cN: cum(XN.fam[f], m), cN1: X1 ? cum(X1.fam[f], m) : null });
  const fam = [famRow('capi', 'Produits Capitalisation'), famRow('deces', 'Produits Décès')];
  fam.forEach(r => { r.vM = r.mN1 != null ? varp(r.mN, r.mN1) : null; r.vC = r.cN1 != null ? varp(r.cN, r.cN1) : null; r.part = totN ? r.cN / totN : null; });
  const famT = { nom: 'TOTAL', mN: fam[0].mN + fam[1].mN, mP: m > 1 ? fam[0].mP + fam[1].mP : null, mN1: X1 ? fam[0].mN1 + fam[1].mN1 : null, cN: fam[0].cN + fam[1].cN, cN1: X1 ? fam[0].cN1 + fam[1].cN1 : null, part: 1 };
  famT.vM = famT.mN1 != null ? varp(famT.mN, famT.mN1) : null; famT.vC = famT.cN1 != null ? varp(famT.cN, famT.cN1) : null;
  R.tables.famille = T('famille', `Produits Capitalisation et Décès — ${label}`, [{ k: 'nom', l: 'Famille', t: 'txt' }, { k: 'mN', l: `${ctx.mois} ${N}`, t: 'xof' }, ...(m > 1 ? [{ k: 'mP', l: `${cap(MOIS[m - 2])} ${N}`, t: 'xof' }] : []), ...(X1 ? [{ k: 'mN1', l: `${ctx.mois} ${N1}`, t: 'xof' }, { k: 'vM', l: 'Variation du mois', t: 'pcts' }] : []), { k: 'cN', l: `Cumul ${N}`, t: 'xof' }, ...(X1 ? [{ k: 'cN1', l: `Cumul ${N1}`, t: 'xof' }, { k: 'vC', l: 'Variation cumul', t: 'pcts' }] : []), { k: 'part', l: 'Part du cumul', t: 'pct' }],
    fam, { total: famT, source: 'Famille déduite de la branche de chaque catégorie (Epargne et Capitalisation / Prévoyance Décès).' });
  R.tables.familleMois = T('familleMois', `CA mensuel par famille — exercice ${N}`, [{ k: 'mois', l: 'Mois', t: 'txt' }, { k: 'capi', l: 'Capitalisation', t: 'xof' }, { k: 'deces', l: 'Décès', t: 'xof' }, { k: 't', l: 'Total', t: 'xof' }, { k: 'pc', l: 'Part capitalisation', t: 'pct' }],
    Array.from({ length: m }, (_, i) => { const k = i + 1, a = XN.fam.capi[k], b = XN.fam.deces[k]; return { mois: cap(MOIS[i]), capi: a, deces: b, t: a + b, pc: a + b ? a / (a + b) : null }; }), { total: { mois: 'Cumul', capi: fam[0].cN, deces: fam[1].cN, t: famT.cN, pc: famT.cN ? fam[0].cN / famT.cN : null } });

  /* --- Récapitulatifs par catégorie et par intermédiaire (libellés à la place des codes) --- */
  const cats = new Set([...XN.cat.keys(), ...(X1 ? X1.cat.keys() : [])]);
  const lineName = c => { const ls = L.filter(l => l.cats.includes(c)); return ls.map(l => l.name).join(' / ') || '–'; };
  const catRows = [...cats].map(c => { const n = cum(XN.cat.get(c), m), n1 = X1 ? cum(X1.cat.get(c), m) : null; return { cat: (LX.catNames[c] || 'Catégorie ' + c), code: c, ligne: lineName(c), n, cs: cum(XN.catCoass.get(c), m), n1, cs1: X1 ? cum(X1.catCoass.get(c), m) : null, v: n1 != null ? varp(n, n1) : null, p: totN ? n / totN : null }; })
    .filter(r => r.n || r.n1).sort((a, b) => a.code - b.code);
  R.tables.recapCat = T('recapCat', `Récapitulatif du CA par produit (catégorie) — cumul au ${fDate(arrete)}`, [{ k: 'cat', l: 'Catégorie', t: 'txt' }, { k: 'ligne', l: 'Ligne du tableau CA', t: 'txt' }, { k: 'n', l: `Chiffre d'affaires ${N}`, t: 'xof' }, { k: 'cs', l: `Part coass. prime nette ${N}`, t: 'xof' }, ...(X1 ? [{ k: 'n1', l: `Chiffre d'affaires ${N1}`, t: 'xof' }, { k: 'v', l: 'Variation', t: 'pcts' }] : []), { k: 'p', l: 'Part', t: 'pct' }],
    catRows, { total: { cat: 'Total général', n: sum(catRows, r => r.n), cs: sum(catRows, r => r.cs), n1: X1 ? sum(catRows, r => r.n1) : null, v: X1 ? varp(sum(catRows, r => r.n), sum(catRows, r => r.n1)) : null, p: 1 }, source: `Bases CA Vie ${N}${X1 ? ' et ' + N1 : ''}, du 1er janvier au ${fDate(arrete)}.` });
  const interNames = Object.assign({}, D.n1 ? D.n1.interNames : {}, D.n.interNames);
  const dupNames = new Map(); Object.entries(interNames).forEach(([c, nm]) => { const k = nk(nm); dupNames.set(k, (dupNames.get(k) || []).concat(+c)); });
  const interLabel = c => { const nm = interNames[c] || 'Intermédiaire ' + c; return (dupNames.get(nk(nm)) || []).length > 1 ? `${nm} (${c})` : nm; };
  R.interLabel = interLabel; R.interNames = interNames; R.dupNames = [...dupNames.entries()].filter(([, a]) => a.length > 1).map(([, a]) => a);
  const inters = new Set([...XN.inter.keys(), ...(X1 ? X1.inter.keys() : [])]);
  const nbLines = (X, it) => { let k = 0; for (let li = 0; li < L.length; li++) if (cum(X.interLine.get(it * 1000 + li), m) > 0) k++; return k; };
  const intRows = [...inters].map(it => { const n = cum(XN.inter.get(it), m), n1 = X1 ? cum(X1.inter.get(it), m) : null; return { it, inter: interLabel(it), canal: canalOf(it), n, cs: cum(XN.interCoass.get(it), m), n1, v: n1 != null ? varp(n, n1) : null, p: totN ? n / totN : null, np: nbLines(XN, it) }; })
    .filter(r => r.n || r.n1).sort((a, b) => b.n - a.n);
  R.inters = intRows;
  R.tables.recapInter = T('recapInter', `Récapitulatif du CA par intermédiaire — cumul au ${fDate(arrete)}`, [{ k: 'inter', l: 'Intermédiaire', t: 'txt' }, { k: 'canal', l: 'Canal', t: 'txt' }, { k: 'n', l: `Chiffre d'affaires ${N}`, t: 'xof' }, { k: 'cs', l: `Coass. prime nette ${N}`, t: 'xof' }, ...(X1 ? [{ k: 'n1', l: `Chiffre d'affaires ${N1}`, t: 'xof' }, { k: 'v', l: 'Variation', t: 'pcts' }] : []), { k: 'p', l: 'Part', t: 'pct' }, { k: 'np', l: 'Lignes de produits vendues', t: 'int' }],
    intRows, { total: { inter: 'Total général', n: sum(intRows, r => r.n), cs: sum(intRows, r => r.cs), n1: X1 ? sum(intRows, r => r.n1) : null, v: X1 ? varp(sum(intRows, r => r.n), sum(intRows, r => r.n1)) : null, p: 1 }, source: 'Canal déduit du code intermédiaire : 1xx bureau direct, 2xx agences, 3xx-4xx courtiers, 500-549 banques, 550-799 microfinance, 8xx compagnies.' });
  const canRows = CANAUX.map(cn => { const a = intRows.filter(r => r.canal === cn); const n = sum(a, r => r.n), n1 = X1 ? sum(a, r => r.n1) : null; return { canal: cn, nb: a.filter(r => r.n > 0).length, n, n1, v: n1 != null ? varp(n, n1) : null, p: totN ? n / totN : null }; }).filter(r => r.n || r.n1);
  R.tables.canaux = T('canaux', 'Chiffre d\'affaires par canal de distribution', [{ k: 'canal', l: 'Canal', t: 'txt' }, { k: 'nb', l: 'Intermédiaires actifs', t: 'int' }, { k: 'n', l: `CA ${N}`, t: 'xof' }, ...(X1 ? [{ k: 'n1', l: `CA ${N1}`, t: 'xof' }, { k: 'v', l: 'Variation', t: 'pcts' }] : []), { k: 'p', l: 'Part', t: 'pct' }], canRows, { total: { canal: 'Total', nb: sum(canRows, r => r.nb), n: totN, n1: totN1, v: tot.v, p: 1 } });
  R.charts.canaux = C('canaux', 'CA par canal de distribution', 'hbar', canRows.map(r => r.canal), X1 ? [{ name: String(N1), data: canRows.map(r => r.n1) }, { name: String(N), data: canRows.map(r => r.n) }] : [{ name: String(N), data: canRows.map(r => r.n) }], { unit: 'xof' });

  /* --- Évolution mensuelle --- */
  const bT = k => D.budget ? D.budget.lines.reduce((s, b) => s + b.m[k], 0) : null;
  let cN = 0, cN1 = 0, cB = 0;
  const mRows = Array.from({ length: 12 }, (_, i) => {
    const k = i + 1, n = k <= m ? XN.tot[k] : null, n1 = X1 ? X1.tot[k] : null, b = bT(k);
    if (n != null) cN += n; if (n1 != null) cN1 += n1; if (b != null) cB += b;
    return { mois: cap(MOIS[i]), n, n1: X1 && (k <= m || X1.tot[k]) ? n1 : null, v: n != null && n1 ? varp(n, n1) : null, b, cN: k <= m ? cN : null, cN1: X1 ? cN1 : null, cB: D.budget ? cB : null, tro: k <= m && D.budget && cB ? cN / cB : null };
  });
  R.tables.mensuel = T('mensuel', 'Évolution mensuelle du chiffre d\'affaires', [{ k: 'mois', l: 'Mois', t: 'txt' }, { k: 'n', l: `CA ${N}`, t: 'xof' }, ...(X1 ? [{ k: 'n1', l: `CA ${N1}`, t: 'xof' }, { k: 'v', l: 'Variation', t: 'pcts' }] : []), ...(D.budget ? [{ k: 'b', l: 'Budget du mois', t: 'xof' }] : []), { k: 'cN', l: `Cumul ${N}`, t: 'xof' }, ...(X1 ? [{ k: 'cN1', l: `Cumul ${N1}`, t: 'xof' }] : []), ...(D.budget ? [{ k: 'cB', l: 'Budget cumulé', t: 'xof' }, { k: 'tro', l: 'Taux de réalisation cumulé', t: 'pct' }] : [])], mRows, { tro: 'tro' });
  R.charts.mensuel = C('mensuel', 'Chiffre d\'affaires mensuel', 'bar', MOIS_C.slice(0, 12), [...(X1 ? [{ name: String(N1), data: mRows.map(r => r.n1) }] : []), { name: String(N), data: mRows.map(r => r.n) }], { unit: 'xof' });
  R.charts.trajectoire = C('trajectoire', 'Trajectoire du CA cumulé', 'line', MOIS_C.slice(0, 12), [...(X1 ? [{ name: String(N1), data: mRows.map(r => r.cN1), dash: true }] : []), { name: String(N), data: mRows.map(r => r.cN) }, ...(D.budget ? [{ name: 'Budget', data: mRows.map(r => r.cB), dash: true }] : [])], { unit: 'xof' });
  /* Matrice mois × ligne de produit */
  const mlRows = rows.map(r => { const o = { nom: r.nom }; for (let k = 1; k <= m; k++) o['m' + k] = XN.line[r.li][k]; o.t = r.n; return o; });
  const mlTot = { nom: 'TOTAL' }; for (let k = 1; k <= m; k++) mlTot['m' + k] = XN.tot[k]; mlTot.t = totN;
  R.tables.mensuelProduits = T('mensuelProduits', `CA mensuel par ligne de produit — ${N}`, [{ k: 'nom', l: 'Ligne de produit', t: 'txt' }, ...Array.from({ length: m }, (_, i) => ({ k: 'm' + (i + 1), l: MOIS_C[i], t: 'xof' })), { k: 't', l: 'Cumul', t: 'xof' }], mlRows, { total: mlTot, heat: true, landscape: true });

  /* --- Produits : contributions, annulations, commissions --- */
  const live = rows.filter(r => r.n || r.n1);
  R.charts.produits = C('produits', `CA cumulé par ligne de produit (${ctx.mois})`, 'hbar', live.map(r => r.nom), X1 ? [{ name: String(N1), data: live.map(r => r.n1) }, { name: String(N), data: live.map(r => r.n) }] : [{ name: String(N), data: live.map(r => r.n) }], { unit: 'xof' });
  const contrib = live.filter(r => r.ecart != null).sort((a, b) => a.ecart - b.ecart);
  if (X1) R.charts.contrib = C('contrib', `Contribution de chaque produit à la variation du CA (${fPctS(tot.v)})`, 'hbar', contrib.map(r => r.nom), [{ name: 'Écart N / N-1', data: contrib.map(r => r.ecart) }], { unit: 'xof' });
  const arRows = live.map(r => { const li = r.li; const em = cum(XN.lineC[li], m), a = cum(XN.lineA[li], m), rr = cum(XN.lineR[li], m); const em1 = X1 ? cum(X1.lineC[li], m) : null, a1 = X1 ? cum(X1.lineA[li], m) : null, r1 = X1 ? cum(X1.lineR[li], m) : null;
    return { nom: r.nom, em, na: cum(XN.lineNA[li], m), a, nr: cum(XN.lineNR[li], m), r: rr, taux: em ? -(a + rr) / em : null, taux1: em1 ? -(a1 + r1) / em1 : null }; }).filter(o => o.a || o.r || o.em);
  R.tables.annulations = T('annulations', 'Annulations et ristournes par ligne de produit', [{ k: 'nom', l: 'Ligne de produit', t: 'txt' }, { k: 'em', l: `Émissions ${N}`, t: 'xof' }, { k: 'na', l: 'Annulations (nb)', t: 'int' }, { k: 'a', l: 'Annulations (montant)', t: 'xof' }, { k: 'nr', l: 'Ristournes (nb)', t: 'int' }, { k: 'r', l: 'Ristournes (montant)', t: 'xof' }, { k: 'taux', l: `Taux ${N}`, t: 'pct' }, ...(X1 ? [{ k: 'taux1', l: `Taux ${N1}`, t: 'pct' }] : [])],
    arRows.sort((a, b) => (a.a + a.r) - (b.a + b.r)), { total: { nom: 'Total', em: sum(arRows, o => o.em), na: sum(arRows, o => o.na), a: sum(arRows, o => o.a), nr: sum(arRows, o => o.nr), r: sum(arRows, o => o.r), taux: ratio(-(sum(arRows, o => o.a) + sum(arRows, o => o.r)), sum(arRows, o => o.em)) }, source: 'Taux = (annulations + ristournes) / émissions, en valeur absolue.' });
  if (D.n.com || D.n.coass) {
    const cmRows = live.map(r => { const li = r.li, cm = cum(XN.lineCom[li], m), cs = cum(XN.lineCoass[li], m); return { nom: r.nom, n: r.n, com: cm, tc: r.n ? cm / r.n : null, cs, pc: r.n ? cs / r.n : null, net: r.n - cs }; }).filter(o => o.n);
    R.tables.commissions = T('commissions', 'Commissions et coassurance par ligne de produit', [{ k: 'nom', l: 'Ligne de produit', t: 'txt' }, { k: 'n', l: `CA ${N}`, t: 'xof' }, { k: 'com', l: 'Commissions', t: 'xof' }, { k: 'tc', l: 'Taux de commission', t: 'pct' }, { k: 'cs', l: 'Part coass. prime nette', t: 'xof' }, { k: 'pc', l: 'Part coassurance', t: 'pct' }, { k: 'net', l: 'CA net de coassurance', t: 'xof' }],
      cmRows.sort((a, b) => b.n - a.n), { total: { nom: 'Total', n: sum(cmRows, o => o.n), com: sum(cmRows, o => o.com), tc: ratio(sum(cmRows, o => o.com), sum(cmRows, o => o.n)), cs: sum(cmRows, o => o.cs), pc: ratio(sum(cmRows, o => o.cs), sum(cmRows, o => o.n)), net: sum(cmRows, o => o.net) } });
  }
  computeGroupes(R, D, m); computeCresus(R, D, m); computeLeviers(R, D, m);
  R.tables.ca = tableCA(R);
  R.Q = qualityChecks(R, D); R.alerts = buildAlerts(R);
  return R;
}
function netDefinition() {
  const nd = CFG.net, parts = [];
  if (nd.coass) parts.push('de la part de coassurance (prime nette)');
  if (nd.com) parts.push('des commissions');
  if ((nd.exclude || []).length) parts.push('du CA ' + (nd.exclude.length > 1 ? 'des lignes ' : 'de la ligne ') + frList(nd.exclude));
  if (num(nd.manuelN) || num(nd.manuelN1)) parts.push('d\'une régularisation manuelle');
  const base = nd.base === 'emissions' ? 'Émissions (hors annulations et ristournes)' : 'Chiffre d\'affaires total';
  return `${nd.label || 'NET'} = ${base}${parts.length ? (nd.base === 'emissions' ? ' diminuées ' : ' diminué ') + frList(parts) : ''}.${nd.note ? ' ' + nd.note : ''}`;
}
/* Tableau CA Vie au format « table » (affichage générique et exports unitaires) */
function tableCA(R) {
  const c = R.ctx, cols = [{ k: 'nom', l: 'Ligne de produit', t: 'txt' }, ...(c.hasN1 ? [{ k: 'n1', l: `CA ${c.N1} au ${c.mois.toLowerCase()}`, t: 'xof' }, { k: 's1', l: `Structure ${c.N1}`, t: 'pct' }] : []), { k: 'n', l: `CA ${c.N} au ${c.mois.toLowerCase()}`, t: 'xof' }, { k: 's', l: `Structure ${c.N}`, t: 'pct' }, ...(c.hasN1 ? [{ k: 'v', l: 'Variation', t: 'pcts' }] : []),
    ...(c.hasBudget ? [{ k: 'bAn', l: `Prévisions ${c.N}`, t: 'xof' }, { k: 'bCum', l: 'Budget à date', t: 'xof' }, { k: 'tro', l: 'Réalisation à date', t: 'pct' }, { k: 'troAn', l: 'Réalisation annuelle', t: 'pct' }, { k: 'reste', l: 'Reste à réaliser', t: 'xof' }] : [])];
  return T('ca', `Tableau de bord commercial — CA Vie au ${fDate(c.arrete)}`, cols, R.ca.rows.concat([R.ca.tot, R.ca.net]), { tro: 'tro', landscape: true, source: R.ca.netDef });
}

/* ---------- A.7 Contrats de groupe (219, 250, 260) : analyse par assuré ---------- */
function computeGroupes(R, D, m) {
  const c = R.ctx, XN = R.XN, X1 = R.X1, ru = RULES(), names = Object.assign({}, D.n1 ? D.n1.assureNames : {}, D.n.assureNames);
  const aLabel = a => names[a] || ('Assuré n° ' + fInt(a));
  R.groupes = [];
  for (const cat of CFG.groupe.cats) {
    const gN = new Map(), g1 = new Map();
    for (const g of XN.groups.values()) if (g.cat === cat) gN.set(g.a, g);
    if (X1) for (const g of X1.groups.values()) if (g.cat === cat) g1.set(g.a, g);
    if (!gN.size && !g1.size) continue;
    const catName = R.LX.catNames[cat] || 'Catégorie ' + cat;
    const all = new Set([...gN.keys(), ...g1.keys()]);
    const monthsOf = g => g ? MOIS_C.filter((_, i) => i + 1 <= 12 && Math.abs(g.ca[i + 1]) > 0.5).join(', ') : '';
    const rows = [...all].map(a => {
      const x = gN.get(a), y = g1.get(a), n = x ? cum(x.ca, m) : 0, n1 = y ? cum(y.ca, m) : 0;
      const v = n1 ? varp(n, n1) : null;
      const st = !n1 && n ? 'Nouveau' : n1 && !n ? 'Non encore renouvelé' : v == null ? '–' : v > ru.stable ? 'En hausse' : v < -ru.stable ? 'En baisse' : 'Stable';
      const after = y ? (() => { let s = 0; for (let k = m + 1; k <= 12; k++) s += y.ca[k]; return s; })() : 0;
      const lastN1 = y ? Math.max(0, ...[...Array(12)].map((_, i) => Math.abs(y.ca[i + 1]) > 0.5 ? i + 1 : 0)) : 0;
      return { a, nom: aLabel(a), n, n1, v, st, nq: x ? x.nq : 0, pol: x ? x.pol.size : (y ? y.pol.size : 0), moisN: monthsOf(x), moisN1: monthsOf(y), after, lastN1, inter: x ? [...x.inter.entries()].sort((p, q) => q[1] - p[1])[0][0] : (y ? [...y.inter.entries()].sort((p, q) => q[1] - p[1])[0][0] : null) };
    }).filter(r => r.n || r.n1 || r.after).sort((p, q) => (q.n || 0) - (p.n || 0) || (q.n1 || 0) - (p.n1 || 0));
    const tN = sum(rows, r => r.n), tN1 = sum(rows, r => r.n1);
    rows.forEach(r => { r.p = tN ? r.n / tN : null; r.interNom = r.inter != null ? R.interLabel(r.inter) : '–'; });
    const act = rows.filter(r => r.n > 0), top5 = act.slice(0, 5), top10 = act.slice(0, 10);
    const nouveaux = rows.filter(r => r.st === 'Nouveau'), perdus = rows.filter(r => r.st === 'Non encore renouvelé');
    const k = { cat, catName, nN: act.length, nN1: rows.filter(r => r.n1 > 0).length, tN, tN1, v: varp(tN, tN1), nNouv: nouveaux.length, caNouv: sum(nouveaux, r => r.n), nPerdus: perdus.length, caPerdus: sum(perdus, r => r.n1), top5: tN ? sum(top5, r => r.n) / tN : null, top10: tN ? sum(top10, r => r.n) / tN : null, hausse: rows.filter(r => r.st === 'En hausse').length, baisse: rows.filter(r => r.st === 'En baisse').length };
    const id = 'g' + cat;
    R.tables[id] = T(id, `${catName} (${cat}) — analyse par assuré au ${fDate(c.arrete)}`, [{ k: 'nom', l: 'Assuré (contrat de groupe)', t: 'txt' }, { k: 'interNom', l: 'Intermédiaire principal', t: 'txt' }, { k: 'n', l: `CA ${c.N}`, t: 'xof' }, ...(X1 ? [{ k: 'n1', l: `CA ${c.N1}`, t: 'xof' }, { k: 'v', l: 'Variation', t: 'pcts' }] : []), { k: 'p', l: 'Part', t: 'pct' }, { k: 'st', l: 'Situation', t: 'txt' }, { k: 'nq', l: 'Quittances', t: 'int' }, { k: 'pol', l: 'Polices', t: 'int' }, { k: 'moisN', l: `Mois d'émission ${c.N}`, t: 'txt' }, ...(X1 ? [{ k: 'moisN1', l: `Mois d'émission ${c.N1}`, t: 'txt' }] : [])],
      rows, { total: { nom: `Total — ${act.length} assurés actifs`, n: tN, n1: X1 ? tN1 : null, v: X1 ? varp(tN, tN1) : null, p: 1, nq: sum(rows, r => r.nq) }, landscape: true, source: names && Object.keys(names).length ? 'Assurés identifiés par leur code et leur nom.' : 'Le nom des assurés est absent de la base : les assurés sont identifiés par leur code.' });
    /* Renouvellements attendus : assurés émis en N-1 et pas encore en N */
    const att = perdus.map(r => ({ nom: r.nom, interNom: r.interNom, n1: r.n1, moisN1: r.moisN1, retard: r.lastN1 ? `${Math.max(0, m - r.lastN1)} mois` : '–' })).sort((p, q) => q.n1 - p.n1);
    R.tables[id + 'att'] = T(id + 'att', `${catName} — renouvellements attendus non encore émis`, [{ k: 'nom', l: 'Assuré', t: 'txt' }, { k: 'interNom', l: 'Intermédiaire', t: 'txt' }, { k: 'n1', l: `CA ${c.N1} à la même date`, t: 'xof' }, { k: 'moisN1', l: `Émis en ${c.N1}`, t: 'txt' }, { k: 'retard', l: 'Depuis la dernière échéance', t: 'txt' }], att, { total: att.length ? { nom: `${att.length} assurés`, n1: sum(att, r => r.n1) } : null, source: `Assurés ayant des émissions en ${c.N1} jusqu'en ${c.mois.toLowerCase()}, sans émission en ${c.N} à la même date : potentiel de chiffre d'affaires à relancer.` });
    /* Échéances à venir (mois suivants, d'après N-1) */
    const avenir = []; for (let mm = m + 1; mm <= 12; mm++) { const a = rows.filter(r => { const y = g1.get(r.a); return y && Math.abs(y.ca[mm]) > 0.5 && !(gN.get(r.a) && Math.abs(gN.get(r.a).ca[mm]) > 0.5); }); if (a.length) avenir.push({ mois: cap(MOIS[mm - 1]), nb: a.length, ca: sum(a, r => g1.get(r.a).ca[mm]), noms: a.slice(0, 6).map(r => r.nom).join(', ') + (a.length > 6 ? '…' : '') }); }
    if (avenir.length) R.tables[id + 'cal'] = T(id + 'cal', `${catName} — calendrier des échéances à venir (d'après ${c.N1})`, [{ k: 'mois', l: 'Mois', t: 'txt' }, { k: 'nb', l: 'Assurés attendus', t: 'int' }, { k: 'ca', l: `CA émis en ${c.N1}`, t: 'xof' }, { k: 'noms', l: 'Principaux assurés', t: 'txt' }], avenir, { total: { mois: 'Total', nb: sum(avenir, r => r.nb), ca: sum(avenir, r => r.ca) } });
    const months = Array.from({ length: 12 }, (_, i) => i + 1);
    const mN = months.map(mm => mm <= m ? [...gN.values()].reduce((s, g) => s + g.ca[mm], 0) : null), m1 = months.map(mm => [...g1.values()].reduce((s, g) => s + g.ca[mm], 0));
    R.charts[id + 'm'] = C(id + 'm', `${catName} — CA mensuel`, 'bar', MOIS_C, X1 ? [{ name: String(c.N1), data: m1 }, { name: String(c.N), data: mN }] : [{ name: String(c.N), data: mN }], { unit: 'xof' });
    const topA = rows.slice().sort((p, q) => Math.max(q.n, q.n1) - Math.max(p.n, p.n1)).slice(0, 10);
    R.charts[id + 't'] = C(id + 't', `${catName} — 10 principaux assurés`, 'hbar', topA.map(r => r.nom), X1 ? [{ name: String(c.N1), data: topA.map(r => r.n1) }, { name: String(c.N), data: topA.map(r => r.n) }] : [{ name: String(c.N), data: topA.map(r => r.n) }], { unit: 'xof' });
    R.groupes.push(Object.assign(k, { id, rows, att, avenir }));
  }
  const gs = R.groupes;
  if (gs.length) R.tables.groupesSynth = T('groupesSynth', 'Contrats de groupe — synthèse', [{ k: 'nom', l: 'Produit', t: 'txt' }, { k: 'tN', l: `CA ${c.N}`, t: 'xof' }, ...(R.X1 ? [{ k: 'tN1', l: `CA ${c.N1}`, t: 'xof' }, { k: 'v', l: 'Variation', t: 'pcts' }] : []), { k: 'nN', l: `Assurés ${c.N}`, t: 'int' }, ...(R.X1 ? [{ k: 'nN1', l: `Assurés ${c.N1}`, t: 'int' }] : []), { k: 'nNouv', l: 'Nouveaux', t: 'int' }, { k: 'nPerdus', l: 'Non renouvelés', t: 'int' }, { k: 'caPerdus', l: 'CA à relancer', t: 'xof' }, { k: 'top5', l: 'Poids des 5 premiers', t: 'pct' }],
    gs.map(g => Object.assign({ nom: `${g.catName} (${g.cat})` }, g)), { total: { nom: 'Total', tN: sum(gs, g => g.tN), tN1: sum(gs, g => g.tN1), v: varp(sum(gs, g => g.tN), sum(gs, g => g.tN1)), nN: sum(gs, g => g.nN), nN1: sum(gs, g => g.nN1), nNouv: sum(gs, g => g.nNouv), nPerdus: sum(gs, g => g.nPerdus), caPerdus: sum(gs, g => g.caPerdus) } });
}

/* ---------- A.8 CRESUS (255) : analyse par intermédiaire ---------- */
function computeCresus(R, D, m) {
  const c = R.ctx, XN = R.XN, X1 = R.X1, cats = new Set(CFG.cresus.cats);
  const gN = [...XN.groups.values()].filter(g => cats.has(g.cat)), g1 = X1 ? [...X1.groups.values()].filter(g => cats.has(g.cat)) : [];
  if (!gN.length && !g1.length) { R.cresus = null; return; }
  const name = cats.size === 1 ? (R.LX.catNames[[...cats][0]] || 'CRESUS') : 'CRESUS';
  /* Souscripteur rattaché à son intermédiaire principal */
  const byInter = (arr) => { const mp = new Map(); for (const g of arr) { for (const [it, v] of g.inter) { let o = mp.get(it); if (!o) mp.set(it, o = { ca: 0, sous: new Set(), nq: 0 }); } const it = [...g.inter.entries()].sort((p, q) => q[1] - p[1])[0][0]; const o = mp.get(it); o.ca += cum(g.ca, m); if (cum(g.ca, m) > 0) o.sous.add(g.a); o.nq += g.nq; } return mp; };
  const bN = byInter(gN), b1 = byInter(g1);
  const ids = new Set([...bN.keys(), ...b1.keys()]);
  const set1 = new Set(g1.filter(g => cum(g.ca, m) > 0).map(g => g.a));
  const rows = [...ids].map(it => { const x = bN.get(it), y = b1.get(it); const n = x ? x.ca : 0, n1 = y ? y.ca : 0, sN = x ? x.sous.size : 0, s1 = y ? y.sous.size : 0;
    const nouv = x ? [...x.sous].filter(a => !set1.has(a)).length : 0;
    return { it, inter: R.interLabel(it), canal: canalOf(it), n, n1, v: n1 ? varp(n, n1) : null, sN, s1, nouv, ticket: sN ? n / sN : null, nq: x ? x.nq : 0 }; })
    .filter(r => r.n || r.n1).sort((p, q) => q.n - p.n || q.n1 - p.n1);
  const tN = sum(rows, r => r.n), tN1 = sum(rows, r => r.n1); rows.forEach(r => r.p = tN ? r.n / tN : null);
  const sousN = new Set(gN.filter(g => cum(g.ca, m) > 0).map(g => g.a)), perdus = [...set1].filter(a => !sousN.has(a));
  const caPerdus = g1.filter(g => perdus.includes(g.a)).reduce((s, g) => s + cum(g.ca, m), 0);
  R.tables.cresusInter = T('cresusInter', `${name} — analyse par intermédiaire au ${fDate(c.arrete)}`, [{ k: 'inter', l: 'Intermédiaire', t: 'txt' }, { k: 'canal', l: 'Canal', t: 'txt' }, { k: 'n', l: `CA ${c.N}`, t: 'xof' }, ...(X1 ? [{ k: 'n1', l: `CA ${c.N1}`, t: 'xof' }, { k: 'v', l: 'Variation', t: 'pcts' }] : []), { k: 'p', l: 'Part', t: 'pct' }, { k: 'sN', l: `Souscripteurs ${c.N}`, t: 'int' }, ...(X1 ? [{ k: 's1', l: `Souscripteurs ${c.N1}`, t: 'int' }, { k: 'nouv', l: 'Nouveaux souscripteurs', t: 'int' }] : []), { k: 'ticket', l: 'Prime moyenne par souscripteur', t: 'xof' }, { k: 'nq', l: 'Quittances', t: 'int' }],
    rows, { total: { inter: 'Total', n: tN, n1: X1 ? tN1 : null, v: X1 ? varp(tN, tN1) : null, p: 1, sN: sousN.size, s1: X1 ? set1.size : null, nouv: [...sousN].filter(a => !set1.has(a)).length, ticket: sousN.size ? tN / sousN.size : null, nq: sum(rows, r => r.nq) }, source: 'Chaque souscripteur est rattaché à l\'intermédiaire qui lui a émis le plus de primes.' });
  /* Tranches de prime par souscripteur */
  const TR = [[0, 500e3, 'Moins de 500 000'], [500e3, 1e6, '500 000 à 1 M'], [1e6, 5e6, '1 à 5 M'], [5e6, 20e6, '5 à 20 M'], [20e6, Infinity, '20 M et plus']];
  const tr = TR.map(([a, b, l]) => { const xa = gN.map(g => cum(g.ca, m)).filter(v => v > 0 && v >= a && v < b), ya = g1.map(g => cum(g.ca, m)).filter(v => v > 0 && v >= a && v < b); return { l, nN: xa.length, cN: xa.reduce((s, v) => s + v, 0), n1: ya.length, c1: ya.reduce((s, v) => s + v, 0) }; });
  tr.forEach(o => { o.pN = tN ? o.cN / tN : null; });
  R.tables.cresusTranches = T('cresusTranches', `${name} — répartition des souscripteurs par tranche de prime cumulée`, [{ k: 'l', l: 'Tranche de prime', t: 'txt' }, { k: 'nN', l: `Souscripteurs ${c.N}`, t: 'int' }, { k: 'cN', l: `Primes ${c.N}`, t: 'xof' }, { k: 'pN', l: 'Part des primes', t: 'pct' }, ...(X1 ? [{ k: 'n1', l: `Souscripteurs ${c.N1}`, t: 'int' }, { k: 'c1', l: `Primes ${c.N1}`, t: 'xof' }] : [])], tr, { total: { l: 'Total', nN: sum(tr, o => o.nN), cN: sum(tr, o => o.cN), pN: 1, n1: sum(tr, o => o.n1), c1: sum(tr, o => o.c1) } });
  const mN = Array.from({ length: 12 }, (_, i) => i + 1 <= m ? gN.reduce((s, g) => s + g.ca[i + 1], 0) : null), m1 = Array.from({ length: 12 }, (_, i) => g1.reduce((s, g) => s + g.ca[i + 1], 0));
  R.charts.cresusM = C('cresusM', `${name} — CA mensuel`, 'bar', MOIS_C, X1 ? [{ name: String(c.N1), data: m1 }, { name: String(c.N), data: mN }] : [{ name: String(c.N), data: mN }], { unit: 'xof' });
  const top = rows.slice(0, 10);
  R.charts.cresusI = C('cresusI', `${name} — CA par intermédiaire`, 'hbar', top.map(r => r.inter), X1 ? [{ name: String(c.N1), data: top.map(r => r.n1) }, { name: String(c.N), data: top.map(r => r.n) }] : [{ name: String(c.N), data: top.map(r => r.n) }], { unit: 'xof' });
  const dorm = rows.filter(r => r.n1 > 0 && !r.n);
  R.cresus = { name, tN, tN1, v: varp(tN, tN1), sousN: sousN.size, sous1: set1.size, perdus: perdus.length, caPerdus, ticket: sousN.size ? tN / sousN.size : null, ticket1: set1.size ? tN1 / set1.size : null, actifs: rows.filter(r => r.n > 0).length, actifs1: rows.filter(r => r.n1 > 0).length, dorm, top: rows[0], partTop: tN && rows[0] ? rows[0].n / tN : null };
}

/* ---------- A.9 Leviers de croissance ---------- */
function computeLeviers(R, D, m) {
  const c = R.ctx, ru = RULES(), restM = 12 - m, X1 = R.X1;
  /* Effort mensuel requis pour atteindre le budget */
  if (D.budget) {
    const er = R.ca.rows.filter(r => r.bAn).map(r => {
      const rythme = r.n / m, req = restM > 0 ? Math.max(0, r.reste) / restM : null, ratioE = req != null && rythme > 0 ? req / rythme : null;
      const land = r.n + rythme * restM;
      const cl = r.reste <= 0 ? 'Objectif atteint' : ratioE == null ? 'À relancer' : ratioE <= 1.1 ? 'Accessible au rythme actuel' : ratioE <= 1.5 ? 'Effort soutenu' : 'Hors de portée sans action';
      return { nom: r.nom, bAn: r.bAn, n: r.n, troAn: r.troAn, reste: Math.max(0, r.reste), rythme, req, ratioE, land, ecartLand: land - r.bAn, cl };
    }).sort((a, b) => b.reste - a.reste);
    R.tables.effort = T('effort', `Effort mensuel nécessaire pour atteindre le budget (${restM} ${plural(restM, 'mois restant')})`, [{ k: 'nom', l: 'Ligne de produit', t: 'txt' }, { k: 'bAn', l: `Budget ${c.N}`, t: 'xof' }, { k: 'n', l: 'Réalisé', t: 'xof' }, { k: 'troAn', l: 'Réalisation annuelle', t: 'pct' }, { k: 'reste', l: 'Reste à réaliser', t: 'xof' }, { k: 'rythme', l: 'Rythme mensuel actuel', t: 'xof' }, { k: 'req', l: 'Effort mensuel requis', t: 'xof' }, { k: 'ratioE', l: 'Effort / rythme', t: 'pct' }, { k: 'land', l: 'Atterrissage au rythme actuel', t: 'xof' }, { k: 'cl', l: 'Appréciation', t: 'txt' }],
      er, { total: { nom: 'Total', bAn: sum(er, o => o.bAn), n: sum(er, o => o.n), troAn: ratio(sum(er, o => o.n), sum(er, o => o.bAn)), reste: sum(er, o => o.reste), rythme: sum(er, o => o.rythme), req: restM ? sum(er, o => o.reste) / restM : null, land: sum(er, o => o.land) }, landscape: true, source: 'Rythme actuel = CA cumulé / nombre de mois écoulés. Effort requis = reste à réaliser / mois restants.' });
    R.effort = er;
  }
  /* Matrice poids × croissance */
  if (X1) {
    const tot = R.ca.tot.n, mx = R.ca.rows.filter(r => r.n > 0 && r.n1 > 0).map(r => {
      const p = r.n / tot, g = r.v; const fort = p >= 0.05;
      const q = fort && g >= 0 ? 'Moteur : consolider' : fort && g < 0 ? 'Pilier en recul : priorité de relance' : !fort && g >= 0.15 ? 'Relais de croissance : accélérer' : !fort && g < 0 ? 'Produit secondaire en recul' : 'Produit secondaire stable';
      return { nom: r.nom, p, g, ecart: r.ecart, q };
    }).sort((a, b) => b.p - a.p);
    R.tables.matrice = T('matrice', 'Positionnement des produits : poids dans le CA et croissance', [{ k: 'nom', l: 'Ligne de produit', t: 'txt' }, { k: 'p', l: 'Poids dans le CA', t: 'pct' }, { k: 'g', l: 'Croissance', t: 'pcts' }, { k: 'ecart', l: 'Écart en valeur', t: 'xof' }, { k: 'q', l: 'Lecture', t: 'txt' }], mx, { source: 'Produit à fort poids : au moins 5 % du CA. Relais de croissance : poids inférieur à 5 % et croissance d\'au moins 15 %.' });
  }
  /* Intermédiaires sans production ou en net recul */
  if (X1) {
    const dorm = R.inters.filter(r => r.n1 > 0 && r.n <= 0).sort((a, b) => b.n1 - a.n1);
    R.tables.dormants = T('dormants', 'Intermédiaires sans production cette année (actifs l\'an dernier)', [{ k: 'inter', l: 'Intermédiaire', t: 'txt' }, { k: 'canal', l: 'Canal', t: 'txt' }, { k: 'n1', l: `CA ${c.N1} à la même date`, t: 'xof' }], dorm, { total: dorm.length ? { inter: `${dorm.length} intermédiaires`, n1: sum(dorm, r => r.n1) } : null });
    const recul = R.inters.filter(r => r.n > 0 && r.n1 > 0 && r.v <= ru.recul).sort((a, b) => (a.n - a.n1) - (b.n - b.n1));
    R.tables.recul = T('recul', `Intermédiaires en recul de plus de ${fPct(-ru.recul, 0)}`, [{ k: 'inter', l: 'Intermédiaire', t: 'txt' }, { k: 'canal', l: 'Canal', t: 'txt' }, { k: 'n1', l: `CA ${c.N1}`, t: 'xof' }, { k: 'n', l: `CA ${c.N}`, t: 'xof' }, { k: 'v', l: 'Variation', t: 'pcts' }, { k: 'perte', l: 'Manque à gagner', t: 'xof' }], recul.map(r => Object.assign({}, r, { perte: r.n1 - r.n })), { total: recul.length ? { inter: 'Total', n1: sum(recul, r => r.n1), n: sum(recul, r => r.n), perte: sum(recul, r => r.n1 - r.n) } : null });
    R.dormants = dorm; R.recul = recul;
  }
  /* Banques partenaires : produits vendus et produits absents */
  const L = R.LX.L, XN = R.XN, banks = R.inters.filter(r => r.canal === 'Banques' && r.n > 0);
  const keyLines = L.map((l, li) => ({ l, li, n: banks.reduce((s, b) => s + cum(XN.interLine.get(b.it * 1000 + li), m), 0) })).filter(o => o.n > 0).sort((a, b) => b.n - a.n).slice(0, 7);
  if (banks.length && keyLines.length) {
    const cols = [{ k: 'inter', l: 'Banque', t: 'txt' }, ...keyLines.map((o, j) => ({ k: 'l' + j, l: o.l.name, t: 'xof' })), { k: 'n', l: 'Total', t: 'xof' }, { k: 'abs', l: 'Produits non vendus', t: 'txt' }];
    const rws = banks.map(b => { const o = { inter: b.inter, n: b.n }; const miss = []; keyLines.forEach((k, j) => { const v = cum(XN.interLine.get(b.it * 1000 + k.li), m); o['l' + j] = v || null; const reserved = k.l.inter && k.l.inter.mode === 'only' && !k.l.inter.codes.includes(b.it); if (!v && !reserved) miss.push(k.l.name); }); o.abs = miss.join(', ') || '–'; o.nMiss = miss.length; return o; });
    R.tables.banques = T('banques', 'Banques partenaires : produits vendus et pistes de vente croisée', cols, rws, { heat: true, landscape: true, source: 'Les produits non vendus par une banque, mais vendus par d\'autres, constituent des pistes de vente croisée.' });
  }
  /* Gisements de chiffre d'affaires */
  const gis = [];
  if (R.groupes) R.groupes.forEach(g => { if (g.nPerdus) gis.push({ src: `${g.catName} : renouvellements non encore émis`, nb: g.nPerdus, pot: g.caPerdus, act: 'Relancer les assurés listés (échéances passées sans émission).' }); });
  if (R.groupes) R.groupes.forEach(g => { if (g.avenir && g.avenir.length) gis.push({ src: `${g.catName} : échéances à venir d'ici décembre`, nb: sum(g.avenir, a => a.nb), pot: sum(g.avenir, a => a.ca), act: 'Préparer les renouvellements en amont avec les intermédiaires.' }); });
  if (R.cresus && R.cresus.perdus) gis.push({ src: `${R.cresus.name} : souscripteurs ${c.N1} sans versement en ${c.N}`, nb: R.cresus.perdus, pot: R.cresus.caPerdus, act: 'Campagne de relance des souscripteurs (versements libres).' });
  if (R.dormants && R.dormants.length) gis.push({ src: 'Intermédiaires sans production cette année', nb: R.dormants.length, pot: sum(R.dormants, r => r.n1), act: 'Réactiver les partenariats (visites, animation commerciale).' });
  if (R.recul && R.recul.length) gis.push({ src: 'Intermédiaires en net recul', nb: R.recul.length, pot: sum(R.recul, r => r.n1 - r.n), act: 'Analyser les causes avec chaque intermédiaire et fixer des objectifs.' });
  if (R.tables.banques) { const b = R.tables.banques.rows.filter(o => o.nMiss); if (b.length) gis.push({ src: 'Banques : produits non commercialisés', nb: sum(b, o => o.nMiss), pot: null, act: 'Proposer les produits manquants (formation des chargés de clientèle, supports).' }); }
  R.tables.gisements = T('gisements', 'Gisements de chiffre d\'affaires identifiés', [{ k: 'src', l: 'Gisement', t: 'txt' }, { k: 'nb', l: 'Nombre', t: 'int' }, { k: 'pot', l: 'Potentiel estimé (XOF)', t: 'xof' }, { k: 'act', l: 'Action proposée', t: 'txt' }], gis.sort((a, b) => (b.pot || 0) - (a.pot || 0)), { source: `Potentiel estimé d'après le chiffre d'affaires ${c.N1} des assurés, souscripteurs ou intermédiaires concernés. Les gisements se recoupent en partie : ne pas les additionner.` });
}

/* ---------- A.10 Contrôle qualité ---------- */
function qualityChecks(R, D) {
  const Q = [], add = (lvl, label, n, expl, rows = []) => Q.push({ lvl, label, n, expl, rows });
  const c = R.ctx, X = R.XN;
  const auto = R.ca.rows.filter(r => r.src === 'auto').map(r => R.LX.L[r.li]);
  add('crit', 'Catégories sans ligne de produit paramétrée', auto.length, auto.length ? `Ajoutées automatiquement au tableau : ${auto.map(l => l.name + ' (' + l.cats.join(', ') + ')').join(' ; ')}. L'administrateur peut les affecter dans Paramètres du module > Correspondance produits.` : 'Toutes les catégories des bases sont affectées à une ligne de produit.');
  const bOnly = R.LX.L.filter(l => l.src === 'budget');
  if (D.budget) add('warn', 'Produits du budget sans correspondance', bOnly.length, bOnly.length ? `Présents dans le budget mais absents de la correspondance : ${bOnly.map(l => l.name).join(', ')}. Ils sont affichés avec un CA nul.` : 'Chaque produit du budget correspond à une ligne paramétrée.');
  if (D.budget) { const noBud = R.ca.rows.filter(r => r.src !== 'budget' && r.n > 0 && !r.bAn); add('warn', 'Lignes avec CA mais sans budget', noBud.length, noBud.length ? noBud.map(r => r.nom).join(', ') : 'Toutes les lignes ayant du CA ont un budget.'); }
  else add('info', 'Budget non chargé', 1, 'Les taux de réalisation, l\'effort requis et l\'atterrissage ne sont pas calculés.');
  if (!D.n1) add('info', 'Base de l\'exercice précédent non chargée', 1, 'Les variations, les renouvellements attendus et les intermédiaires sans production ne sont pas calculés.');
  for (const [k, B] of [['N', D.n], ['N-1', D.n1]]) {
    if (!B) continue;
    const miss = [['coass', 'Part Coass Prime Nette'], ['com', 'Commission Totale'], ['assure', 'Code assuré'], ['inter', 'Code intermédiaire']].filter(([key]) => !B.cols.includes(key));
    add(miss.length ? 'warn' : 'info', `Colonnes facultatives absentes (${k} ${B.year})`, miss.length, miss.length ? miss.map(x => x[1]).join(', ') : 'Toutes les colonnes utiles sont présentes.');
    if (B.issues.noDate) add('crit', `Lignes sans date d'émission valide (${k})`, B.issues.noDate, 'Ces lignes ne sont pas comptées.');
    if (B.otherYears) add('warn', `Lignes d'un autre exercice (${k})`, B.otherYears, `La base ${B.year} contient des émissions d'autres années : elles sont écartées.`);
    if (B.issues.noInter) add('warn', `Lignes sans intermédiaire (${k})`, B.issues.noInter, '');
    if (B.issues.typeOther) add('warn', `Types de quittance inconnus (${k})`, B.issues.typeOther, 'Types attendus : C (émission), A (annulation), R (ristourne).');
  }
  if (D.n1 && D.n1.year !== c.N - 1) add('warn', 'Exercices non consécutifs', 1, `Base N ${c.N}, base N-1 ${D.n1.year}.`);
  if (D.n1) { const d1 = dParts(D.n1.maxD); if (d1.m < c.m) add('warn', 'Base N-1 arrêtée plus tôt', 1, `La base ${D.n1.year} s'arrête au ${fDate(D.n1.maxD)} : la comparaison des mois suivants est incomplète.`); }
  add(R.dupNames.length ? 'warn' : 'info', 'Intermédiaires de même nom avec des codes différents', R.dupNames.length, R.dupNames.length ? R.dupNames.map(a => `${R.interNames[a[0]]} : codes ${a.join(', ')}`).join(' ; ') + '. Le code est ajouté au nom pour les distinguer.' : 'Aucun doublon de nom.');
  const noName = !Object.keys(D.n.assureNames).length;
  add('info', 'Nom des assurés', noName ? 1 : 0, noName ? 'La colonne « Assuré » est vide : les contrats de groupe sont identifiés par le code assuré.' : 'Noms disponibles pour les contrats de groupe.');
  if (X.neg) add('info', 'Émissions de montant négatif', X.neg, 'Quittances de type C dont le CA est négatif (régularisations).');
  const ctrl = sum(R.tables.recapCat.rows, r => r.n);
  add(Math.abs(ctrl - R.ca.tot.n) > 1 ? 'crit' : 'info', 'Concordance des totaux', Math.abs(ctrl - R.ca.tot.n) > 1 ? 1 : 0, `Total du tableau CA : ${fInt(R.ca.tot.n)} XOF ; total des catégories : ${fInt(ctrl)} XOF.`);
  return Q.sort((a, b) => ({ crit: 0, warn: 1, info: 2 })[a.lvl] - ({ crit: 0, warn: 1, info: 2 })[b.lvl] || (b.n > 0) - (a.n > 0));
}

/* ---------- A.11 Points d'attention ---------- */
function buildAlerts(R) {
  const A = [], c = R.ctx, ru = RULES(), t = R.ca.tot;
  if (t.v != null) A.push({ lvl: t.v >= 0 ? 'ok' : t.v <= ru.baisse ? 'crit' : 'warn', t: `CA cumulé ${t.v >= 0 ? 'en hausse' : 'en baisse'} de ${fPct(Math.abs(t.v))}`, m: `${fNum(t.n / 1e6, 1)} M XOF au ${fDate(c.arrete)}, contre ${fNum(t.n1 / 1e6, 1)} M XOF un an plus tôt.`, go: 'tableau' });
  if (t.tro != null) A.push({ lvl: t.tro >= ru.troVert ? 'ok' : t.tro >= ru.troRouge ? 'warn' : 'crit', t: `Réalisation du budget à date : ${fPct(t.tro, 1)}`, m: `Reste à réaliser sur l'année : ${fNum(Math.max(0, t.reste) / 1e6, 1)} M XOF en ${12 - c.m} mois.`, go: 'leviers' });
  const low = R.ca.rows.filter(r => r.tro != null && r.bAn >= 0.02 * (t.bAn || 1) && r.tro < ru.troRouge).sort((a, b) => a.tro - b.tro);
  if (low.length) A.push({ lvl: 'crit', t: `${low.length} ${plural(low.length, 'produit')} sous ${fPct(ru.troRouge, 0)} du budget à date`, m: low.slice(0, 4).map(r => `${r.nom} (${fPct(r.tro, 0)})`).join(', ') + '.', go: 'leviers' });
  const dn = R.ca.rows.filter(r => r.v != null && r.v <= ru.baisse && r.n1 > 0.02 * t.n1).sort((a, b) => a.ecart - b.ecart);
  if (dn.length) A.push({ lvl: 'warn', t: `${dn.length} ${plural(dn.length, 'produit')} en recul marqué`, m: dn.slice(0, 4).map(r => `${r.nom} (${fPctS(r.v)})`).join(', ') + '.', go: 'analyses:produits' });
  (R.groupes || []).forEach(g => { if (g.nPerdus) A.push({ lvl: 'warn', t: `${g.catName} : ${g.nPerdus} ${plural(g.nPerdus, 'contrat')} non encore ${plural(g.nPerdus, 'renouvelé')}`, m: `${fNum(g.caPerdus / 1e6, 1)} M XOF émis à la même date l'an dernier.`, go: 'analyses:groupes' }); });
  if (R.cresus && R.cresus.v != null) A.push({ lvl: R.cresus.v >= 0 ? 'ok' : R.cresus.v <= ru.baisse ? 'crit' : 'warn', t: `${R.cresus.name} : ${R.cresus.v >= 0 ? 'hausse' : 'baisse'} de ${fPct(Math.abs(R.cresus.v))}`, m: `${R.cresus.sousN} souscripteurs actifs (${R.cresus.sous1} l'an dernier) ; ${fPct(R.cresus.partTop || 0, 0)} du CA via ${R.cresus.top ? R.cresus.top.inter : '–'}.`, go: 'analyses:cresus' });
  if (R.dormants && R.dormants.length) A.push({ lvl: 'warn', t: `${R.dormants.length} ${plural(R.dormants.length, 'intermédiaire')} sans production cette année`, m: `${fNum(sum(R.dormants, r => r.n1) / 1e6, 1)} M XOF l'an dernier à la même date.`, go: 'leviers' });
  const crit = R.Q.filter(q => q.n > 0 && q.lvl === 'crit').length;
  if (crit) A.push({ lvl: 'crit', t: `${crit} ${plural(crit, 'point critique')} au contrôle qualité`, m: 'À vérifier avant diffusion.', go: 'qualite' });
  return A;
}

/* ==========================================================================
 * MODULE CA VIE — FICHIER B : INTERFACE (import, contrôle, tableau de bord,
 * tableau CA, analyses, leviers, rendu)
 * ========================================================================== */
const S = {
  D: { n: null, n1: null, budget: null }, files: {}, R: null, m: null,
  texts: {}, edits: {}, view: 'import', tab: 'produits', sorts: {}, live: [], exported: false
};
const NAV = [
  { grp: 'Analyse' },
  { id: 'import', l: 'Import des données', i: 'upload' },
  { id: 'qualite', l: 'Contrôle qualité', i: 'shield' },
  { id: 'dashboard', l: 'Tableau de bord', i: 'grid' },
  { id: 'tableau', l: 'Tableau CA Vie', i: 'table' },
  { id: 'analyses', l: 'Analyses détaillées', i: 'chart' },
  { id: 'leviers', l: 'Leviers de croissance', i: 'target' },
  { id: 'rendu', l: 'Rendu mensuel', i: 'doc' }
];

/* ---------- B.1 Démarrage (socle commun : session, droits, statut) ---------- */
async function boot() {
  hideSplash();
  await GTA.guard('vie');
  loadConfig(); applyPerms(); initChrome();
  GTA.userChip($('#tbRight'), 'vie'); GTA.banner(GTA.cfg);
  $('#app').classList.remove('hidden'); applySide(); renderSide();
  if (location.hash === '#parametres' && GTA.can('adm.vie')) { history.replaceState(null, '', location.pathname); go('import'); openPanel(); } else go(S.view);
}
function applyPerms() {
  const denied = what => async () => { toast(`Votre profil ne permet pas ${what}. Contactez l'administrateur.`, true); };
  if (!GTA.can('vie.rapport')) { const i = NAV.findIndex(n => n.id === 'rendu'); if (i >= 0) NAV.splice(i, 1); exportWorkbook = denied('d\'exporter le rendu mensuel'); }
  if (!GTA.can('vie.exports')) { document.body.classList.add('gta-noexport'); const d = denied('les exports'); exportTableXlsx = d; exportTableDocx = d; exportTableImg = d; exportChartImg = d; exportChartXlsx = d; }
  if (GTA.can('adm.vie')) NAV.push({ grp: 'Administration' }, { id: '__param', l: 'Paramètres du module', i: 'gear' });
}
const isDarkV = () => document.documentElement.classList.contains('dark');
function setTheme(dark) {
  const r = document.documentElement; r.classList.add('theming'); r.classList.toggle('dark', dark);
  try { localStorage.setItem('gtaca.theme', JSON.stringify(dark ? 'dark' : 'light')); } catch (e) { }
  const b = $('#themeBtn'); if (b) b.title = dark ? 'Mode clair' : 'Mode sombre';
  setTimeout(() => r.classList.remove('theming'), 450);
  if (S.R && ['dashboard', 'analyses', 'leviers', 'qualite'].includes(S.view)) go(S.view);
}
function initChrome() {
  const b = $('#themeBtn'); $('.th-sun', b).innerHTML = ic('sun'); $('.th-moon', b).innerHTML = ic('moon');
  b.title = isDarkV() ? 'Mode clair' : 'Mode sombre'; b.onclick = () => setTheme(!isDarkV());
  const m = $('#main'); m.addEventListener('scroll', () => document.body.classList.toggle('scrolled', m.scrollTop > 6), { passive: true });
}
PWA.changed = () => renderSide();
PWA.company = () => CFG.identity.company;

/* ---------- B.2 Navigation ---------- */
function renderSide() {
  const q = S.R ? S.R.Q.filter(x => x.n > 0 && x.lvl !== 'info').length : 0;
  const mini = document.body.classList.contains('side-mini');
  const lbl = mini ? 'Épingler le menu' : 'Réduire le menu';
  $('#side').innerHTML = `<span class="ind" aria-hidden="true"></span>` + NAV.map(n => n.grp ? `<div class="grp">${n.grp}</div>` : `<button class="nav ${S.view === n.id ? 'active' : ''}" data-go="${n.id}" title="${n.l}"><span class="nv-ic">${ic(n.i)}</span><span class="nv-l">${n.l}</span>${n.id === 'qualite' && S.R ? (q ? `<span class="badge">${q}</span>` : '<span class="badge ok">OK</span>') : ''}</button>`).join('') +
    `<div class="side-end">${installLink()}<button class="nav side-pin" id="sideToggle" type="button" aria-pressed="${!mini}" title="${lbl}"><span class="nv-ic">${ic(mini ? 'pin' : 'collapse')}</span><span class="nv-l">${lbl}</span></button>
    <div class="side-foot">${esc(CFG.identity.company)}<br>${APP_NAME} v${VERSION}<br>Fichiers traités sur ce poste${SIG() ? `<span class="sig">${esc(SIG())}</span>` : ''}</div></div>`;
  $('#sideToggle').onclick = toggleSide;
  moveInd();
  const tb = $('#tbPeriod');
  if (S.R) { tb.className = 'tb-arrete'; tb.innerHTML = `<i></i><span>Cumul au ${fDate(S.R.ctx.arrete)} · exercice ${S.R.ctx.N}</span>`; } else { tb.className = 'tb-arrete off'; tb.innerHTML = '<i></i><span>Aucune donnée chargée</span>'; }
}
function go(v, tab) {
  if (v === '__param') return openPanel();
  if (v === 'rendu' && !GTA.can('vie.rapport')) v = 'import';
  S.view = v; if (tab) S.tab = tab; document.body.classList.add('app-on');
  S.live.forEach(c => c.destroy()); S.live = []; renderSide(); $('#main').scrollTop = 0;
  ({ import: vImport, qualite: vQualite, dashboard: vDashboard, tableau: vTableau, analyses: vAnalyses, leviers: vLeviers, rendu: vRendu })[v]();
  animateView();
}
function needData(title) { return `<div class="view-head"><div><h2>${title}</h2></div></div><div class="card"><div class="empty"><h3>Aucune donnée analysée</h3><p>Importez la base CA Vie de l'exercice (et, si possible, celle de l'exercice précédent et le budget), puis lancez l'analyse.</p><button class="btn primary" data-go="import">${ic('upload')}Importer les fichiers</button></div></div>`; }
/* Sélecteur du mois d'arrêté (cumul du 1er janvier à la fin du mois choisi) */
function periodBar() {
  const c = S.R.ctx;
  return `<div class="pbar"><span class="pb-l">${ic('calendar')}Arrêté</span>
    <select id="pM" class="pb-sel">${MOIS.slice(0, c.maxM).map((x, i) => `<option value="${i + 1}" ${i + 1 === c.m ? 'selected' : ''}>${cap(x)} ${c.N}</option>`).join('')}</select>
    <span class="hint" style="margin:0">Cumul du 1er janvier au ${fDate(c.arrete)}${c.hasN1 ? `, comparé à la même période ${c.N1}` : ''}</span>
    <span class="pb-y">Exercice ${c.N}${c.hasN1 ? ' comparé à ' + c.N1 : ''}</span></div>`;
}
function wirePeriod() { const s = $('#pM'); if (s) s.onchange = () => { S.m = +s.value; recompute(); go(S.view); toast(`Arrêté : ${cap(MOIS[S.m - 1])} ${S.R.ctx.N}.`); }; }
function recompute() { S.R = compute(S.D, S.m); S.texts = genTexts(S.R); const dr = store.get('draft.' + S.R.ctx.N + '-' + S.m, null); S.edits = (dr && dr.edits) || {}; }
const curText = id => S.edits[id] != null ? S.edits[id] : (S.texts[id] || '');
function saveDraft() { if (S.R) store.set('draft.' + S.R.ctx.N + '-' + S.m, { edits: S.edits }); }

/* ---------- B.3 Import ---------- */
const KINDS = {
  n: { t: 'Base CA Vie de l\'exercice (N)', req: true, d: 'Base des quittances de l\'exercice (.xlsb, .xlsx) : Code catégorie, Code intermédiaire, Code assuré, Date Emission, Chiffre Affaire…' },
  n1: { t: 'Base CA Vie de l\'exercice précédent (N-1)', req: false, d: 'Même base pour l\'exercice précédent, à la même date d\'arrêté : variations et renouvellements attendus.' },
  budget: { t: 'Budget par produit et par mois', req: false, d: 'Classeur BUDGET : une ligne par produit, une colonne par mois (janvier à décembre).' }
};
function vImport() {
  const ready = ['n', 'n1', 'budget'].filter(k => S.D[k]).length, CC = 2 * Math.PI * 26;
  const steps = [['Déposer les fichiers'], ['Contrôler la qualité'], ['Analyser et exporter']];
  $('#main').innerHTML = `
  <section class="imp-hero">
    <div class="ih-txt">
      <div class="ih-k">Étape 1 sur 3 · CA Vie</div>
      <h2>Import des données</h2>
      <p>Déposez les fichiers, ensemble ou un par un. Leur nature et l'exercice sont reconnus automatiquement ; les bases sont lues sur ce poste sans être conservées. Pour une comparaison avec un exercice antérieur, réimportez simplement sa base.</p>
      <ol class="ih-steps">${steps.map(([l], i) => `<li class="${i === 0 ? 'on' : ''}"><b>${i + 1}</b><span>${l}</span></li>`).join('')}</ol>
    </div>
    <div class="ih-cta">
      <div class="ih-ring" style="--c:${CC};--v:${CC * (1 - ready / 3)}"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" class="rt"/><circle cx="32" cy="32" r="26" class="rv"/></svg><div><b>${ready}<small>/3</small></b><span>fichiers prêts</span></div></div>
      <button class="btn primary xl ${S.D.n ? 'ready' : ''}" id="runBtn" ${S.D.n ? '' : 'disabled'}>${ic('play')}Lancer l'analyse</button>
      <div class="ih-note">${S.D.n ? (ready === 3 ? 'Tous les fichiers sont prêts.' : 'Analyse possible ; ajoutez les autres fichiers pour les comparaisons et le budget.') : 'La base de l\'exercice est obligatoire.'}</div>
    </div>
  </section>
  <div class="grid g3 drops">${Object.entries(KINDS).map(([k, v], i) => dropHTML(k, v, i)).join('')}</div>
  <div class="secure">
    <span class="s-ic">${ic('lock')}</span>
    <div class="s-t"><b>Traitement 100 % local</b><span>Les bases sont lues et analysées <b>uniquement sur ce poste</b>, dans la mémoire du navigateur. Elles ne sont ni envoyées ni conservées : fermer l'onglet les efface.</span></div>
    <div class="s-tags"><span>${ic('shield')}Aucun envoi</span><span>${ic('eye')}Aucune conservation</span></div>
  </div>
  <input type="file" id="fileIn" accept=".xlsb,.xlsx,.xls,.xlsm" multiple hidden>`;
  $$('.drop').forEach(d => {
    d.onclick = e => { if (e.target.closest('[data-clear]')) return; $('#fileIn').click(); };
    d.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#fileIn').click(); } };
    d.ondragover = e => { e.preventDefault(); d.classList.add('over'); }; d.ondragleave = () => d.classList.remove('over');
    d.ondrop = e => { e.preventDefault(); e.stopPropagation(); d.classList.remove('over'); document.body.classList.remove('dragging'); dragN = 0; loadFiles([...e.dataTransfer.files]); };
    d.onmousemove = e => { const r = d.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; d.style.setProperty('--rx', `${(0.5 - y) * 7}deg`); d.style.setProperty('--ry', `${(x - 0.5) * 9}deg`); d.style.setProperty('--mx', `${x * 100}%`); d.style.setProperty('--my', `${y * 100}%`); };
    d.onmouseleave = () => { d.style.setProperty('--rx', '0deg'); d.style.setProperty('--ry', '0deg'); };
  });
  $$('[data-clear]').forEach(b => b.onclick = e => { e.stopPropagation(); const k = b.dataset.clear; S.D[k] = null; S.files[k] = null; S.R = null; vImport(); renderSide(); toast('Fichier retiré.'); });
  $('#fileIn').onchange = e => { loadFiles([...e.target.files]); e.target.value = ''; };
  $('#runBtn').onclick = runAnalysis;
}
function sheetArt(k) {
  const col = { n: ['#FFB053', '#E67900', '#B85F00'], n1: ['#6FA3DA', '#2F6FB0', '#1F4F82'], budget: ['#B9AFA7', '#8A8079', '#625A54'] }[k];
  const g = 'gv' + k, lbl = k === 'budget' ? 'BUD' : k === 'n' ? 'N' : 'N-1';
  return `<svg viewBox="0 0 120 96" class="sheet" aria-hidden="true"><defs>
    <linearGradient id="${g}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3ECE5"/></linearGradient>
    <linearGradient id="${g}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFE6DD"/><stop offset="1" stop-color="#E0D4C8"/></linearGradient>
    <linearGradient id="${g}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${col[0]}"/><stop offset=".55" stop-color="${col[1]}"/><stop offset="1" stop-color="${col[2]}"/></linearGradient>
    <linearGradient id="${g}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D9CCBF"/></linearGradient>
    <radialGradient id="${g}s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(74,30,5,.28)"/><stop offset="1" stop-color="rgba(74,30,5,0)"/></radialGradient></defs>
    <ellipse cx="50" cy="88" rx="36" ry="6" fill="url(#${g}s)" class="sh"/>
    <g class="fl"><rect x="30" y="8" width="52" height="66" rx="6" fill="url(#${g}b)" transform="rotate(9 56 41)"/>
      <path d="M22 10a6 6 0 0 1 6-6h30l16 16v52a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" fill="url(#${g}p)" stroke="rgba(74,30,5,.10)"/>
      <path d="M58 4v11a5 5 0 0 0 5 5h11z" fill="url(#${g}f)" stroke="rgba(74,30,5,.10)"/>
      <g stroke="rgba(74,30,5,.13)" stroke-width="1.2"><path d="M30 34h36M30 44h36M30 54h36M30 64h36M44 28v40M56 28v40"/></g>
      <rect x="30" y="28" width="36" height="6" rx="1.5" fill="${col[1]}" opacity=".22"/>
      <rect x="56" y="52" width="40" height="22" rx="7" fill="url(#${g}c)"/><rect x="56.5" y="52.5" width="39" height="10" rx="6" fill="rgba(255,255,255,.22)"/>
      <text x="76" y="67.5" text-anchor="middle" class="sl">${lbl}</text></g></svg>`;
}
function dropHTML(k, v, i) {
  const f = S.files[k], d = S.D[k];
  let body;
  if (!d) body = `<div class="well"><span class="w-ic">${ic('upload')}</span><span class="w-t"><b>Glissez le fichier ici</b><span>ou <u>parcourez vos dossiers</u></span></span><small>${k === 'budget' ? '.xlsx · .xls' : '.xlsb · .xlsx'}</small></div>`;
  else {
    const st = k === 'budget' ? [['Produits', d.lines.length], ['Mois', 12], ['NET', d.netRow ? 'Oui' : 'Non'], ['Budget annuel', `${fNum(d.total / 1e6, 1)} M`]]
      : [['Lignes', fInt(d.n)], ['Exercice', d.year], ['Arrêté', fDate(d.maxD)], ['CA', `${fNum(d.caTot / 1e6, 1)} M`]];
    body = `<div class="well filled"><div class="f-name"><span class="f-ic">${ic('xls')}</span><span class="f-n" title="${esc(f.name)}">${esc(f.name)}</span><button class="f-x" type="button" data-clear="${k}" title="Retirer ce fichier" aria-label="Retirer ce fichier">${ic('x')}</button></div>
      <div class="f-stats">${st.map(([l, x]) => `<div><span>${l}</span><b>${x}</b></div>`).join('')}</div></div>`;
  }
  return `<div class="drop ${d ? 'ok' : ''}" data-k="${k}" tabindex="0" role="button" aria-label="${esc(v.t)}"><span class="glare"></span>
    <div class="d-top"><span class="tag ${v.req ? 'req' : 'opt'}">${v.req ? 'Obligatoire' : 'Recommandé'}</span>${d ? `<span class="d-ok">${ic('check')}</span>` : `<span class="d-num">0${i + 1}</span>`}</div>
    <div class="d-art">${sheetArt(k)}</div>
    <h4>${v.t}</h4><p>${v.d}</p>${body}</div>`;
}
async function loadFiles(files) {
  const bases = []; let fi = 0;
  for (const f of files) {
    const base = `Lecture de ${f.name}`, sub = `Fichier ${fi + 1} sur ${files.length}`; fi++;
    busy(true, base, { prog: 0.02, sub }); await sleep(40);
    try {
      const d = await readFileWorker(f, p => busy(true, base, { prog: p.p, sub: `${sub} · ${p.step}` }));
      if (d.kind === 'budget') { S.D.budget = parseBudget(d); S.files.budget = f; toast('Budget chargé.'); }
      else { let t = 0; for (let i = 0; i < d.n; i++) t += d.ca[i]; d.caTot = t; d.file = f; bases.push(d); }
    } catch (e) { console.error(e); busy(false); await modal('Fichier non pris en charge', `<p><b>${esc(f.name)}</b></p><p>${esc(e.message)}</p>`); }
  }
  /* Classement N / N-1 selon l'exercice détecté */
  const pool = [S.D.n, S.D.n1].filter(Boolean).filter(x => !bases.some(e => e.year === x.year)).concat(bases).sort((a, b) => b.year - a.year);
  if (pool.length) { S.D.n = pool[0]; S.files.n = pool[0].file; S.D.n1 = pool[1] || null; S.files.n1 = pool[1] ? pool[1].file : null; }
  if (pool.length > 2) toast('Plus de deux exercices déposés : les deux plus récents sont retenus.', true);
  else if (bases.length) toast(`Base${bases.length > 1 ? 's' : ''} ${bases.map(e => e.year).join(' et ')} ${bases.length > 1 ? 'chargées' : 'chargée'}.`);
  busy(false); S.R = null; vImport(); renderSide();
}
async function runAnalysis() {
  if (!S.D.n) return;
  const ST_ = ['Correspondance des produits', 'Agrégation mensuelle', 'Budget, contrats de groupe et CRESUS', 'Leviers, contrôles et commentaires'];
  const step = async (i, ms) => { busy(true, 'Analyse en cours', { steps: ST_, i }); await sleep(ms); };
  await step(0, 200);
  try {
    S.m = dParts(S.D.n.maxD).m;
    await step(1, 120); recompute(); await step(2, 200); await step(3, 220); busy(false);
    const crit = S.R.Q.filter(q => q.n > 0 && q.lvl === 'crit').length;
    toast(`Analyse au ${fDate(S.R.ctx.arrete)} terminée.`); go(crit ? 'qualite' : 'dashboard');
  } catch (e) { console.error(e); busy(false); modal('Erreur de calcul', `<p>${esc(e.message)}</p><pre style="font-size:11px;white-space:pre-wrap">${esc(e.stack || '')}</pre>`); }
}

/* ---------- B.4 Contrôle qualité ---------- */
function vQualite() {
  if (!S.R) { $('#main').innerHTML = needData('Contrôle qualité'); return; }
  const Q = S.R.Q, n = l => Q.filter(q => q.n > 0 && q.lvl === l).length, L = { crit: 'Critique', warn: 'Attention', info: 'Information' };
  $('#main').innerHTML = `<div class="view-head"><div><h2>Contrôle qualité des données</h2><p>Vérifications automatiques des bases, de la correspondance des produits et du budget.</p></div><div class="actions"><button class="btn primary" data-go="dashboard">Continuer vers le tableau de bord</button></div></div>
  <div class="grid g4" style="margin-bottom:18px">${kpi('Contrôles réalisés', Q.length, '', '')}${kpi('Points critiques', n('crit'), '', '', '', n('crit') ? 'k-crit' : '')}${kpi('Points d\'attention', n('warn'), '', '', '', n('warn') ? 'k-warn' : '')}${kpi('Informations', n('info'), '', '')}</div>
  <div class="card"><div class="card-b">${Q.map(q => `<div class="alert ${q.n ? q.lvl : 'ok'}"><span class="tag">${q.n ? L[q.lvl] : 'Conforme'}</span><div style="flex:1"><div class="t">${esc(q.label)}${q.n && q.n !== 1 ? ' — ' + fInt(q.n) : ''}</div>${q.expl ? `<div class="m">${esc(q.expl)}</div>` : ''}</div>${q.label.startsWith('Catégories sans') && q.n && GTA.can('adm.vie') ? `<button class="btn sm act" data-go="__param">${ic('gear')}Paramétrer</button>` : ''}</div>`).join('')}</div></div>`;
}

/* ---------- B.5 Tableau de bord ---------- */
function vDashboard() {
  if (!S.R) { $('#main').innerHTML = needData('Tableau de bord'); return; }
  const R = S.R, c = R.ctx, t = R.ca.tot, fam = R.tables.famille.rows, mt = R.tables.mensuel.rows, last = c.m;
  const g = R.groupes || [], gT = sum(g, x => x.tN), cr = R.cresus;
  $('#main').innerHTML = `${periodBar()}
  <section class="hero">
    <div class="h-main">
      <div class="h-k">Chiffre d'affaires Vie cumulé ${c.N} · au ${fDate(c.arrete)}</div>
      <div class="h-v"><span data-countup="${t.n}">${Mx(t.n)}</span><small>M XOF</small></div>
      <div class="h-d">${deltaHTML(t.v, 'sur un an')}${c.hasN1 ? `<span>${c.N1} : ${Mx(t.n1)} M XOF</span>` : ''}</div>
      <div class="h-sp">${sparkSVG(mt.slice(0, last).map(r => r.cN), c.hasN1 ? mt.slice(0, last).map(r => r.cN1) : null)}<span>Cumul ${c.N}${c.hasN1 ? ` <i class="dash"></i> ${c.N1}` : ''}</span></div>
    </div>
    <div class="h-split">
      <div><span>Capitalisation</span><b>${Mx(fam[0].cN)} M</b>${deltaHTML(fam[0].vC)}</div>
      <div><span>Décès</span><b>${Mx(fam[1].cN)} M</b>${deltaHTML(fam[1].vC)}</div>
      <div><span>CA de ${c.mois.toLowerCase()}</span><b>${Mx(t.mN)} M</b>${deltaHTML(t.vM)}</div>
      <div><span>${esc(R.ca.net.nom)}</span><b>${Mx(R.ca.net.n)} M</b>${deltaHTML(R.ca.net.v)}</div>
    </div>
    <div class="h-gauge">${gaugeSVG(t.tro)}<div class="g-cap">${c.hasBudget ? `Budget à date : ${Mx(t.bCum)} M` : 'Budget non chargé'}</div></div>
  </section>
  <div class="grid g4 kpis">
    ${kpi('Budget annuel', c.hasBudget ? Mx(t.bAn) : '–', c.hasBudget ? 'M XOF' : '', c.hasBudget ? `Réalisé : ${fPct(t.troAn, 1)} · reste ${Mx(Math.max(0, t.reste))} M` : 'Chargez le budget', '', '', kSpark(mt.slice(0, last).map(r => r.cN), c.hasBudget ? mt.slice(0, last).map(r => r.cB) : null, { color: '#A0522D' }))}
    ${kpi('Atterrissage au rythme actuel', Mx(t.n / c.m * 12), 'M XOF', c.hasBudget ? `${fPct(ratio(t.n / c.m * 12, t.bAn), 0)} du budget annuel` : `Rythme mensuel moyen : ${Mx(t.n / c.m)} M`)}
    ${kpi('Contrats de groupe', Mx(gT), 'M XOF', g.length ? `${sum(g, x => x.nN)} assurés · ${fPct(ratio(gT, t.n), 0)} du CA` : 'Aucun contrat de groupe', g.length && c.hasN1 ? deltaHTML(varp(gT, sum(g, x => x.tN1))) : '')}
    ${kpi(cr ? cr.name : 'CRESUS', cr ? Mx(cr.tN) : '–', cr ? 'M XOF' : '', cr ? `${cr.sousN} souscripteurs · ${cr.actifs} intermédiaires` : 'Aucune production', cr && c.hasN1 ? deltaHTML(cr.v) : '')}
  </div>
  <div class="grid g2">
    ${chartCard(R.charts.trajectoire, { h: 320 })}
    <div class="card"><div class="card-h"><h3>Points d'attention</h3><span class="sub">${R.alerts.length} ${plural(R.alerts.length, 'signal', 'signaux')}</span></div><div class="card-b" style="max-height:340px;overflow:auto">${R.alerts.map(a => `<div class="alert ${a.lvl}"><span class="tag">${({ crit: 'Alerte', warn: 'Vigilance', info: 'Info', ok: 'OK' })[a.lvl]}</span><div><div class="t">${esc(a.t)}</div><div class="m">${esc(a.m)}</div></div>${a.go ? `<button class="btn sm act" data-go="${a.go}">Voir</button>` : ''}</div>`).join('') || '<div class="alert ok"><span class="tag">OK</span><div class="t">Aucun point d\'attention.</div></div>'}</div></div>
    ${chartCard(R.charts.mensuel)}
    ${chartCard(R.charts.canaux)}
  </div>
  <div style="margin-top:16px">${chartCard(R.charts.produits)}</div>`;
  wirePeriod(); mountCharts($('#main')); countUp();
}

/* ---------- B.6 Tableau CA Vie (modèle amélioré) ---------- */
function vTableau() {
  if (!S.R) { $('#main').innerHTML = needData('Tableau CA Vie'); return; }
  const R = S.R, c = R.ctx, cb = c.hasBudget, n1 = c.hasN1, ml = c.mois.toLowerCase();
  const cols = [...(n1 ? [['n1', 'xof'], ['s1', 'pct']] : []), ['n', 'xof'], ['s', 'pct'], ...(n1 ? [['v', 'pcts']] : []), ...(cb ? [['bAn', 'xof'], ['bCum', 'xof'], ['tro', 'tro'], ['troAn', 'pct'], ['reste', 'xof']] : []), ...(n1 ? [['mN1', 'xof']] : []), ['mN', 'xof'], ...(cb ? [['bM', 'xof']] : []), ...(n1 ? [['vM', 'pcts']] : [])];
  const td = (o, [k, t]) => { const v = o[k]; if (t === 'tro') return `<td class="n tro">${v == null ? '–' : `${troBar(v)}<span class="pill ${troCls(v)}">${fPct(v, 1)}</span>`}</td>`; if (t === 'pcts') return `<td class="n ${v < 0 ? 'neg' : v > 0 ? 'pos' : ''}">${fmtCell(v, 'pcts')}</td>`; return `<td class="n">${t === 'xof' ? (v == null ? '–' : fInt(v)) : fmtCell(v, t)}</td>`; };
  const row = (o, cls) => `<tr class="${cls || ''}"><td class="nm">${esc(o.nom)}${o.src === 'auto' ? '<span class="flag">à affecter</span>' : o.src === 'budget' ? '<span class="flag">budget seul</span>' : ''}</td>${cols.map(x => td(o, x)).join('')}</tr>`;
  const fc = R.tables.famille;
  $('#main').innerHTML = `${periodBar()}
  <div class="view-head"><div><h2>Tableau de bord commercial — exercice ${c.N}</h2><p>Chiffre d'affaires cumulé du 1er janvier au ${fDate(c.arrete)} par ligne de produit${cb ? ', prévisions budgétaires et taux de réalisation' : ''}.</p></div>
    <div class="actions">${GTA.can('vie.exports') ? `<button class="btn" data-x="txls" data-id="ca">${ic('xls')}Ce tableau</button>` : ''}${GTA.can('vie.rapport') ? `<button class="btn primary" id="xlBtn">${ic('xls')}Exporter le rendu Excel</button>` : ''}</div></div>
  <div class="card"><div class="tbl-wrap ca-wrap"><table class="dt ca cav">
    <thead><tr><th rowspan="2" class="fxv">Ligne de produit</th>${n1 ? `<th colspan="2" class="c">Exercice ${c.N1}</th>` : ''}<th colspan="2" class="c">Exercice ${c.N}</th>${n1 ? '<th class="c">Variation</th>' : ''}${cb ? `<th class="c">Prévisions</th><th class="c">Budget</th><th colspan="2" class="c">Taux de réalisation</th><th class="c">Reste</th>` : ''}<th colspan="${(n1 ? 1 : 0) + 1 + (cb ? 1 : 0) + (n1 ? 1 : 0)}" class="c">Mois de ${ml}</th></tr>
    <tr>${n1 ? `<th class="c">CA au ${fDate(Math.min(S.D.n1.maxD, lastDayOfMonth(c.N1, c.m)))}</th><th class="c">Structure</th>` : ''}<th class="c">CA au ${fDate(c.arrete)}</th><th class="c">Structure</th>${n1 ? '<th class="c">du CA</th>' : ''}${cb ? `<th class="c">${c.N}</th><th class="c">à date</th><th class="c">À date</th><th class="c">Annuel</th><th class="c">à réaliser</th>` : ''}${n1 ? `<th class="c">${c.N1}</th>` : ''}<th class="c">${c.N}</th>${cb ? '<th class="c">Budget</th>' : ''}${n1 ? '<th class="c">Variation</th>' : ''}</tr></thead>
    <tbody>${R.ca.rows.map(o => row(o)).join('')}${row(R.ca.tot, 'grand')}${row(R.ca.net, 'tot')}</tbody></table></div>
    <div class="tnote">${esc(R.ca.netDef)}${cb ? ` Budget à date : somme des budgets mensuels de janvier à ${ml}.` : ''}</div></div>
  <div class="grid g2" style="margin-top:16px">${tableCard(fc)}${tableCard(R.tables.familleMois)}</div>`;
  wirePeriod();
  if ($('#xlBtn')) $('#xlBtn').onclick = () => runExport();
}
async function runExport() { busy(true, 'Préparation du rendu Excel…'); await tick(); try { await exportWorkbook(S.R); S.exported = true; toast('Rendu Excel généré.'); } catch (e) { console.error(e); toast('Export impossible : ' + e.message, true); } busy(false); }

/* ---------- B.7 Analyses détaillées ---------- */
function atabs() {
  const R = S.R, gi = (R.groupes || []).flatMap(g => [{ ch: g.id + 'm' }, { tbl: g.id, ch: g.id + 't', p: ['g' + g.cat] }, { tbl: g.id + 'att' }, { tbl: g.id + 'cal' }]);
  return [
    { id: 'produits', l: 'Produits', items: [{ ch: 'produits' }, { ch: 'contrib', p: ['produits'] }, { tbl: 'recapCat' }, { tbl: 'mensuelProduits' }] },
    { id: 'intermediaires', l: 'Intermédiaires et canaux', items: [{ tbl: 'canaux', ch: 'canaux', p: ['canaux'] }, { tbl: 'recapInter' }] },
    { id: 'groupes', l: 'Contrats de groupe', items: [{ tbl: 'groupesSynth', p: ['groupes'] }].concat(gi) },
    { id: 'cresus', l: R.cresus ? R.cresus.name : 'CRESUS', items: [{ ch: 'cresusM', p: ['cresus'] }, { tbl: 'cresusInter', ch: 'cresusI' }, { tbl: 'cresusTranches' }] },
    { id: 'mensuel', l: 'Évolution mensuelle', items: [{ ch: 'trajectoire' }, { tbl: 'mensuel', ch: 'mensuel', p: ['mensuel'] }, { tbl: 'familleMois' }] },
    { id: 'annulations', l: 'Annulations, commissions', items: [{ tbl: 'annulations', p: ['annulations'] }, { tbl: 'commissions' }] }
  ];
}
function vAnalyses() {
  if (!S.R) { $('#main').innerHTML = needData('Analyses détaillées'); return; }
  const R = S.R, T_ = atabs(), tab = T_.find(t => t.id === S.tab) || T_[0];
  const items = tab.items.filter(it => (it.tbl && R.tables[it.tbl]) || (it.ch && R.charts[it.ch]));
  $('#main').innerHTML = `${periodBar()}<div class="view-head"><div><h2>Analyses détaillées</h2><p>Tableaux triables et graphiques exportables en Excel, Word ou image.</p></div><div class="actions">${GTA.can('vie.rapport') ? `<button class="btn" id="allX">${ic('xls')}Rendu Excel complet</button>` : ''}</div></div>
  <div class="tabs">${T_.map(t => `<button class="tab ${t.id === tab.id ? 'active' : ''}" data-go="analyses:${t.id}">${t.l}</button>`).join('')}</div>
  ${items.map(it => { const tb = R.tables[it.tbl], ch = R.charts[it.ch]; const com = (it.p || []).map(curText).filter(Boolean).map(t => esc(t).replace(/\n\s*\n/g, '<br><br>')).join('<br><br>');
    return `<div class="sec-title"><h3>${esc(tb ? tb.title : ch.title)}</h3></div><div class="grid ${tb && ch && tb.cols.length <= 6 ? 'g2' : ''}">${ch ? chartCard(ch) : ''}${tb ? tableCard(tb) : ''}</div>${com ? `<div class="comment"><b>Commentaire proposé.</b> ${com}</div>` : ''}`; }).join('') || '<div class="card"><div class="empty"><h3>Aucune donnée</h3><p>Rien à afficher pour cette rubrique avec les fichiers chargés.</p></div></div>'}`;
  wirePeriod(); mountCharts($('#main'));
  if ($('#allX')) $('#allX').onclick = () => runExport();
}

/* ---------- B.8 Leviers de croissance ---------- */
function vLeviers() {
  if (!S.R) { $('#main').innerHTML = needData('Leviers de croissance'); return; }
  const R = S.R, c = R.ctx, t = R.ca.tot, gis = R.tables.gisements.rows;
  const big = gis.filter(g => g.pot).slice(0, 3);
  $('#main').innerHTML = `${periodBar()}<div class="view-head"><div><h2>Leviers de croissance</h2><p>Où porter l'effort commercial pour développer le chiffre d'affaires et atteindre le budget.</p></div></div>
  <div class="grid g4 kpis">
    ${kpi('Reste à réaliser', c.hasBudget ? Mx(Math.max(0, t.reste)) : '–', c.hasBudget ? 'M XOF' : '', c.hasBudget ? `${12 - c.m} ${plural(12 - c.m, 'mois restant')}` : 'Budget non chargé')}
    ${kpi('Effort mensuel requis', c.hasBudget && c.m < 12 ? Mx(Math.max(0, t.reste) / (12 - c.m)) : '–', c.hasBudget ? 'M XOF' : '', `Rythme actuel : ${Mx(t.n / c.m)} M par mois`, c.hasBudget && c.m < 12 ? `<span class="pill ${Math.max(0, t.reste) / (12 - c.m) <= t.n / c.m * 1.1 ? 'ok' : 'warn'}">${fPct(ratio(Math.max(0, t.reste) / (12 - c.m), t.n / c.m), 0)} du rythme</span>` : '')}
    ${kpi('Plus gros gisement', big[0] ? Mx(big[0].pot) : '–', big[0] ? 'M XOF' : '', big[0] ? big[0].src : 'Aucun gisement chiffré')}
    ${kpi('Intermédiaires à réactiver', R.dormants ? R.dormants.length : '–', '', R.dormants ? `${Mx(sum(R.dormants, r => r.n1))} M XOF l'an dernier` : 'Base N-1 non chargée')}
  </div>
  <div class="comment" style="margin:0 0 16px"><b>Lecture.</b> ${esc(curText('leviers'))}</div>
  ${['gisements', 'effort', 'matrice', 'recul', 'dormants', 'banques'].filter(id => R.tables[id]).map(id => `<div style="margin-top:16px">${id === 'matrice' && R.charts.contrib ? `<div class="grid g2">${chartCard(R.charts.contrib)}${tableCard(R.tables[id])}</div>` : tableCard(R.tables[id])}</div>`).join('')}`;
  wirePeriod(); mountCharts($('#main'));
}

/* ---------- B.9 Commentaires automatiques ---------- */
const XM = v => fNum(v / 1e6, 1) + NB + 'M XOF';
function genTexts(R) {
  const c = R.ctx, t = R.ca.tot, T_ = {}, f = R.tables.famille.rows;
  const sens = v => v > 0 ? 'une hausse' : v < 0 ? 'une baisse' : 'une stabilité';
  T_.synthese = `Au ${fDate(c.arrete)}, le chiffre d'affaires Vie cumulé s'établit à ${XM(t.n)}` + (t.v != null ? `, soit ${sens(t.v)} de ${fPct(Math.abs(t.v))} par rapport à la même période de ${c.N1} (${XM(t.n1)}).` : '.') +
    ` Les produits de capitalisation représentent ${fPct(f[0].part || 0, 0)} du total (${XM(f[0].cN)}) et les produits décès ${fPct(f[1].part || 0, 0)} (${XM(f[1].cN)}).` +
    (t.tro != null ? `\n\nLe taux de réalisation du budget à date est de ${fPct(t.tro, 1)} (${fPct(t.troAn, 1)} du budget annuel de ${XM(t.bAn)}) ; il reste ${XM(Math.max(0, t.reste))} à réaliser en ${12 - c.m} mois.` : '') +
    `\n\n${R.ca.net.nom} : ${XM(R.ca.net.n)}${R.ca.net.v != null ? ` (${fPctS(R.ca.net.v)})` : ''}.`;
  const up = R.ca.rows.filter(r => r.ecart > 0).sort((a, b) => b.ecart - a.ecart), dn = R.ca.rows.filter(r => r.ecart < 0).sort((a, b) => a.ecart - b.ecart);
  T_.produits = c.hasN1 ? `Les principales hausses proviennent de ${frList(up.slice(0, 3).map(r => `${r.nom} (+${XM(r.ecart)})`)) || 'aucun produit'}` + `, tandis que les reculs les plus marqués concernent ${frList(dn.slice(0, 3).map(r => `${r.nom} (${XM(r.ecart)})`)) || 'aucun produit'}.` : '';
  const cn = R.tables.canaux.rows.slice().sort((a, b) => b.n - a.n);
  const ART = { 'Bureau direct': 'le bureau direct', 'Agences': 'les agences', 'Courtiers': 'les courtiers', 'Banques': 'les banques', 'Microfinance': 'la microfinance', 'Compagnies (acceptations)': 'les compagnies (acceptations)', 'Non renseigné': 'les intermédiaires non renseignés' };
  T_.canaux = cn.length ? `Le premier canal de distribution est ${ART[cn[0].canal]}, avec ${fPct(cn[0].p, 0)} du chiffre d'affaires${cn[0].v != null ? ` (${fPctS(cn[0].v)} sur un an)` : ''}` + (cn[1] ? `, devant ${ART[cn[1].canal]} (${fPct(cn[1].p, 0)})${cn[2] ? ` et ${ART[cn[2].canal]} (${fPct(cn[2].p, 0)})` : ''}.` : '.') : '';
  T_.mensuel = `Le chiffre d'affaires du mois de ${c.mois.toLowerCase()} s'élève à ${XM(t.mN)}${t.vM != null ? `, soit ${sens(t.vM)} de ${fPct(Math.abs(t.vM))} par rapport à ${c.mois.toLowerCase()} ${c.N1}` : ''}${t.bM ? ` ; le budget du mois était de ${XM(t.bM)}` : ''}.`;
  (R.groupes || []).forEach(g => { T_['g' + g.cat] = `${g.catName} : ${XM(g.tN)} émis auprès de ${g.nN} ${plural(g.nN, 'assuré')}` + (c.hasN1 ? ` (${XM(g.tN1)} et ${g.nN1} ${plural(g.nN1, 'assuré')} en ${c.N1}). ${g.nNouv} ${plural(g.nNouv, 'nouvel assuré', 'nouveaux assurés')} pour ${XM(g.caNouv)} ; ${g.nPerdus} ${plural(g.nPerdus, 'contrat')} non encore ${plural(g.nPerdus, 'renouvelé')} représentaient ${XM(g.caPerdus)} l'an dernier à la même date.` : '.') + (g.top5 != null ? ` Les cinq premiers assurés concentrent ${fPct(g.top5, 0)} du chiffre d'affaires du produit.` : ''); });
  T_.groupes = (R.groupes || []).length ? `Les contrats de groupe (${frList(R.groupes.map(g => g.catName))}) totalisent ${XM(sum(R.groupes, g => g.tN))}, soit ${fPct(ratio(sum(R.groupes, g => g.tN), t.n), 0)} du chiffre d'affaires Vie. Leur émission étant concentrée sur quelques échéances, le suivi des renouvellements attendus est déterminant.` : '';
  const cr = R.cresus;
  T_.cresus = cr ? `${cr.name} : ${XM(cr.tN)}${cr.v != null ? ` (${fPctS(cr.v)})` : ''}, ${cr.sousN} souscripteurs actifs${c.hasN1 ? ` contre ${cr.sous1} en ${c.N1}` : ''}, prime moyenne de ${XM(cr.ticket || 0)} par souscripteur. ${cr.top ? `${cr.top.inter} apporte ${fPct(cr.partTop || 0, 0)} du chiffre d'affaires du produit` : ''}${cr.actifs ? ` ; ${cr.actifs} ${plural(cr.actifs, 'intermédiaire actif', 'intermédiaires actifs')}` : ''}.` + (cr.perdus ? ` ${cr.perdus} souscripteurs de ${c.N1} n'ont pas encore versé cette année (${XM(cr.caPerdus)} l'an dernier).` : '') : '';
  const an = R.tables.annulations; T_.annulations = an && an.total ? `Les annulations et ristournes représentent ${fPct(an.total.taux || 0, 1)} des émissions de l'exercice.` : '';
  const gis = R.tables.gisements.rows.filter(g => g.pot);
  T_.leviers = (t.reste != null ? `Pour atteindre le budget, il faudrait produire ${XM(Math.max(0, t.reste) / Math.max(1, 12 - c.m))} par mois d'ici la fin de l'année, contre un rythme moyen de ${XM(t.n / c.m)} depuis janvier. ` : '') +
    (gis.length ? `Les gisements les plus importants sont : ${frList(gis.slice(0, 3).map(g => `«\u00a0${g.src}\u00a0» (${XM(g.pot)})`))}.` : 'Aucun gisement chiffré avec les fichiers chargés.') +
    (R.effort ? ` Produits prioritaires : ${frList(R.effort.filter(e => /Effort|portée|relancer/.test(e.cl)).slice(0, 3).map(e => e.nom)) || 'aucun'}.` : '');
  return T_;
}

/* ---------- B.10 Rendu mensuel (commentaires et export du classeur) ---------- */
const REND = [['synthese', 'Synthèse'], ['produits', 'Produits'], ['canaux', 'Canaux et intermédiaires'], ['mensuel', 'Évolution du mois'], ['groupes', 'Contrats de groupe'], ['cresus', 'CRESUS'], ['annulations', 'Annulations et ristournes'], ['leviers', 'Leviers de croissance']];
function vRendu() {
  if (!S.R) { $('#main').innerHTML = needData('Rendu mensuel'); return; }
  const R = S.R, c = R.ctx, ids = REND.concat((R.groupes || []).map(g => ['g' + g.cat, g.catName]));
  const sheets = ['Tableau CA Vie', `${c.mois} ${c.N}`, 'Synthèse', 'Récap produits', 'Récap intermédiaires', ...(R.groupes || []).map(g => `${g.cat} ${g.catName}`), ...(R.cresus ? [R.cresus.name] : []), 'Mensuel', 'Annulations - commissions', 'Leviers', 'Contrôle qualité', 'Paramètres'];
  $('#main').innerHTML = `${periodBar()}<div class="view-head"><div><h2>Rendu mensuel</h2><p>Relisez et ajustez les commentaires, puis exportez le classeur Excel complet (une feuille par analyse).</p></div><div class="actions"><button class="btn primary" id="xlBtn">${ic('xls')}Exporter le rendu Excel</button></div></div>
  <div class="grid" style="grid-template-columns:1.5fr 1fr;gap:16px;align-items:start">
    <div>${ids.filter(([id]) => S.texts[id]).map(([id, l]) => `<div class="card" style="margin-bottom:12px"><div class="card-h"><h3>${esc(l)}</h3>${S.edits[id] != null ? `<button class="btn sm ghost" data-reset="${id}" style="margin-left:auto">${ic('refresh')}Texte automatique</button>` : ''}</div><div class="card-b"><textarea class="input" rows="${Math.min(10, 3 + Math.ceil(curText(id).length / 110))}" data-ed="${id}">${esc(curText(id))}</textarea></div></div>`).join('')}</div>
    <div class="card"><div class="card-h"><h3>Contenu du classeur</h3><span class="sub">${sheets.length} feuilles</span></div><div class="card-b"><ol class="pw-how" style="margin:0;padding-left:20px;line-height:1.9">${sheets.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      <p class="hint">Mise en forme aux couleurs de ${esc(c.company)}, en-têtes figés, formules dans le tableau CA, impression A4 paysage. Les commentaires ci-contre figurent dans la feuille Synthèse.</p></div></div>
  </div>`;
  wirePeriod();
  $$('[data-ed]').forEach(t => t.oninput = () => { S.edits[t.dataset.ed] = t.value; saveDraft(); });
  $$('[data-reset]').forEach(b => b.onclick = () => { delete S.edits[b.dataset.reset]; saveDraft(); vRendu(); });
  $('#xlBtn').onclick = () => runExport();
}

/* ==========================================================================
 * MODULE CA VIE — FICHIER C : RENDU EXCEL ET PARAMÈTRES DU MODULE
 * ========================================================================== */

/* ---------- C.1 Classeur de rendu (une feuille par analyse) ---------- */
const sheetName = s => String(s).replace(/[\[\]:*?\/\\]/g, '-').slice(0, 31);
function pageSetup(ws, title, land = true) {
  ws.views = [{ showGridLines: false }];
  ws.pageSetup = { paperSize: 9, orientation: land ? 'landscape' : 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.25 } };
  ws.headerFooter = { oddFooter: `&L&8${CFG.identity.company} — ${title}${SIG() ? '&C&7' + SIG() : ''}&R&8Page &P / &N` };
}
function sheetOf(wb, name, title, ids, R, o = {}) {
  const ws = wb.addWorksheet(sheetName(name), { properties: { tabColor: { argb: o.tab || XC.brun } } });
  xlHeader(wb, ws, title, `${R.ctx.company} · Cumul du 01/01/${R.ctx.N} au ${fDate(R.ctx.arrete)}${R.ctx.hasN1 ? ` · comparé à ${R.ctx.N1}` : ''}`, 8);
  let r = 5;
  if (o.kpis) r = xlTable(ws, r, { title: o.kpiTitle || 'Indicateurs clés', cols: [{ k: 'l', l: 'Indicateur', t: 'txt' }, { k: 'v', l: 'Valeur', t: 'txt' }], rows: o.kpis });
  if (o.text) { ws.mergeCells(r, 1, r, 8); const x = ws.getCell(r, 1); x.value = o.text; x.alignment = { wrapText: true, vertical: 'top' }; x.font = { name: 'Calibri', size: 10, italic: true, color: { argb: XC.gris } }; ws.getRow(r).height = Math.min(120, 15 * Math.ceil(o.text.length / 120) + 6); r += 2; }
  for (const id of ids) if (R.tables[id]) r = xlTable(ws, r, R.tables[id]);
  pageSetup(ws, title);
  return ws;
}
/* Feuille « Tableau CA Vie » : reproduction améliorée du modèle, avec formules */
function sheetCAVie(wb, R) {
  const c = R.ctx, ws = wb.addWorksheet('Tableau CA Vie', { properties: { tabColor: { argb: XC.orange } } });
  const NC = 15;
  xlHeader(wb, ws, `TABLEAU DE BORD COMMERCIAL — EXERCICE ${c.N}`, `${c.company} · Chiffre d'affaires cumulé du 01/01/${c.N} au ${fDate(c.arrete)}${c.hasN1 ? ` comparé à la même période ${c.N1}` : ''}`, NC);
  const H1 = 5, H2 = 6, F = 7;
  const head = (r, c1, c2, v) => { if (c2 > c1) ws.mergeCells(r, c1, r, c2); const x = ws.getCell(r, c1); x.value = v; };
  ws.mergeCells(H1, 1, H2, 1); ws.getCell(H1, 1).value = 'LIGNE DE PRODUIT';
  head(H1, 2, 3, `EXERCICE ${c.N1}`); head(H1, 4, 5, `EXERCICE ${c.N}`); head(H1, 6, 6, 'VARIATION');
  head(H1, 7, 8, 'PRÉVISIONS BUDGÉTAIRES'); head(H1, 9, 10, 'TAUX DE RÉALISATION'); head(H1, 11, 11, 'RESTE'); head(H1, 12, 15, `MOIS DE ${c.mois.toUpperCase()}`);
  const d1 = c.hasN1 ? fDate(Math.min(S.D.n1.maxD, lastDayOfMonth(c.N1, c.m))) : '';
  ['', `CA au ${d1}`, 'Structure', `CA au ${fDate(c.arrete)}`, 'Structure', 'du CA', `Annuel ${c.N}`, `À date`, 'À date', 'Annuel', 'à réaliser', `CA ${c.N1}`, `CA ${c.N}`, 'Budget', 'Variation'].forEach((v, j) => { if (j) ws.getCell(H2, j + 1).value = v; });
  for (const r of [H1, H2]) for (let j = 1; j <= NC; j++) { const x = ws.getCell(r, j); x.fill = fill(r === H1 ? XC.brun : 'FF6B3A1A'); x.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: XC.blanc } }; x.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }; x.border = { top: thin(XC.blanc), left: thin(XC.blanc), right: thin(XC.blanc), bottom: thin(XC.blanc) }; }
  ws.getRow(H1).height = 22; ws.getRow(H2).height = 30;
  const rows = R.ca.rows, last = F + rows.length - 1, TR = last + 1, NR = last + 2;
  const put = (r, o, kind, alt) => {
    const v = (k, f) => f ? { formula: f } : (o[k] == null ? null : Math.round(o[k]));
    const cells = [o.nom, v('n1'), { formula: ratioF(`B${r}`, `B$${TR}`) }, v('n'), { formula: ratioF(`D${r}`, `D$${TR}`) }, { formula: `IFERROR((D${r}-B${r})/ABS(B${r}),"")` }, v('bAn'), v('bCum'), { formula: ratioF(`D${r}`, `H${r}`) }, { formula: ratioF(`D${r}`, `G${r}`) }, { formula: `IF(G${r}="","",G${r}-D${r})` }, v('mN1'), v('mN'), v('bM'), { formula: `IFERROR((M${r}-L${r})/ABS(L${r}),"")` }];
    if (kind === 'tot') { ['B', 'D', 'G', 'H', 'L', 'M', 'N'].forEach(L => { const j = L.charCodeAt(0) - 64; cells[j - 1] = { formula: `SUM(${L}${F}:${L}${last})` }; }); }
    if (kind === 'net') { cells[2] = null; cells[4] = null; }
    cells.forEach((val, j) => {
      const x = ws.getCell(r, j + 1); x.value = val;
      x.font = { name: 'Calibri', size: 10, bold: kind !== 'row', color: { argb: kind === 'tot' ? XC.blanc : 'FF1F1A17' } };
      x.numFmt = [2, 4, 7, 8, 11, 12, 13, 14].includes(j + 1) ? XF.xof : [6, 15].includes(j + 1) ? XF.pcts : [3, 5, 9, 10].includes(j + 1) ? XF.pct : undefined;
      x.alignment = { horizontal: j ? 'right' : 'left', vertical: 'middle', indent: j ? 0 : 1 };
      x.border = { bottom: thin(kind === 'row' ? XC.ligne : XC.brun), right: [1, 3, 5, 6, 8, 10, 11].includes(j + 1) ? thin(XC.ligne) : undefined };
      if (kind === 'tot') x.fill = fill(XC.brun); else if (kind === 'net') x.fill = fill(XC.orangeL); else if (alt) x.fill = fill(XC.beige);
    });
    ws.getRow(r).height = kind === 'row' ? 18 : 22;
  };
  rows.forEach((o, i) => put(F + i, o, 'row', i % 2));
  put(TR, Object.assign({}, R.ca.tot, { nom: 'TOTAL' }), 'tot');
  put(NR, R.ca.net, 'net');
  condTRO(ws, `I${F}:J${NR}`);
  let r = NR + 2;
  const note = (t, b) => { ws.mergeCells(r, 1, r, NC); const x = ws.getCell(r, 1); x.value = t; x.font = { name: 'Calibri', size: 9, italic: !b, bold: !!b, color: { argb: b ? XC.brun : XC.gris } }; x.alignment = { wrapText: true, vertical: 'top' }; ws.getRow(r).height = Math.max(15, 13 * Math.ceil(t.length / 190)); r++; };
  note('Notes', true);
  note(R.ca.netDef);
  note(`Budget à date : somme des budgets mensuels de janvier à ${c.mois.toLowerCase()} ${c.N}. Taux de réalisation à date = CA cumulé / budget à date ; annuel = CA cumulé / prévisions de l'exercice.`);
  note(`Correspondance catégories / lignes de produits : voir la feuille Paramètres. Source : bases CA Vie ${c.N}${c.hasN1 ? ' et ' + c.N1 : ''}${c.hasBudget ? ', budget ' + c.N : ''}.`);
  [34, 17, 10, 17, 10, 10, 17, 17, 11, 11, 17, 15, 15, 15, 10].forEach((w, j) => ws.getColumn(j + 1).width = w);
  ws.views = [{ state: 'frozen', xSplit: 1, ySplit: H2, showGridLines: false }];
  ws.pageSetup = { paperSize: 9, orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 1, printTitlesRow: `${H1}:${H2}`, margins: { left: 0.3, right: 0.3, top: 0.4, bottom: 0.5, header: 0.2, footer: 0.25 } };
  ws.headerFooter = { oddFooter: `&L&8${c.company} — Tableau de bord commercial au ${fDate(c.arrete)}${SIG() ? '&C&7' + SIG() : ''}&R&8Page &P / &N` };
}
const kv = (l, v) => ({ l, v });
async function exportWorkbook(R) {
  const c = R.ctx, wb = newBook(), t = R.ca.tot;
  sheetCAVie(wb, R);
  sheetOf(wb, `${c.mois} ${c.N}`, `Produits Capitalisation et Décès — ${c.label}`, ['famille', 'familleMois'], R);
  /* Synthèse : indicateurs, commentaires, points d'attention */
  const ks = [kv('CA cumulé ' + c.N, fInt(t.n) + ' XOF'), ...(c.hasN1 ? [kv('CA cumulé ' + c.N1, fInt(t.n1) + ' XOF'), kv('Variation', fPctS(t.v))] : []), kv(R.ca.net.nom, fInt(R.ca.net.n) + ' XOF'), kv(`CA du mois de ${c.mois.toLowerCase()}`, fInt(t.mN) + ' XOF'),
    ...(c.hasBudget ? [kv('Prévisions ' + c.N, fInt(t.bAn) + ' XOF'), kv('Taux de réalisation à date', fPct(t.tro, 1)), kv('Taux de réalisation annuel', fPct(t.troAn, 1)), kv('Reste à réaliser', fInt(Math.max(0, t.reste)) + ' XOF')] : [])];
  const ws = sheetOf(wb, 'Synthèse', `Synthèse — CA Vie au ${fDate(c.arrete)}`, [], R, { kpis: ks });
  let r = ws.rowCount + 2;
  const block = (title, txt, col) => { if (!txt) return; ws.mergeCells(r, 1, r, 8); const h = ws.getCell(r, 1); h.value = title; h.font = { name: 'Calibri', size: 11, bold: true, color: { argb: col || XC.brun } }; r++; ws.mergeCells(r, 1, r, 8); const x = ws.getCell(r, 1); x.value = txt; x.alignment = { wrapText: true, vertical: 'top' }; x.font = { name: 'Calibri', size: 10 }; ws.getRow(r).height = Math.min(200, 15 * (Math.ceil(txt.length / 125) + (txt.match(/\n/g) || []).length) + 4); r += 2; };
  REND.concat((R.groupes || []).map(g => ['g' + g.cat, g.catName])).forEach(([id, l]) => block(l, curText(id)));
  ws.mergeCells(r, 1, r, 8); ws.getCell(r, 1).value = 'POINTS D\'ATTENTION'; ws.getCell(r, 1).font = { name: 'Calibri', size: 12, bold: true, color: { argb: XC.brun } }; r++;
  for (const a of R.alerts) block(a.t, a.m, a.lvl === 'crit' ? XC.crit : a.lvl === 'warn' ? XC.warn : a.lvl === 'ok' ? XC.ok : XC.brun);
  ws.getColumn(1).width = 34; ws.getColumn(2).width = 24;
  sheetOf(wb, 'Récap produits', 'Récapitulatif du CA par produit', ['recapCat'], R);
  sheetOf(wb, 'Récap intermédiaires', 'Récapitulatif du CA par intermédiaire et par canal', ['canaux', 'recapInter'], R);
  for (const g of (R.groupes || [])) sheetOf(wb, `${g.cat} ${g.catName}`, `${g.catName} (${g.cat}) — analyse par assuré`, [g.id + 'att', g.id + 'cal', g.id], R, { tab: XC.orange, text: curText('g' + g.cat),
    kpis: [kv(`CA ${c.N}`, fInt(g.tN) + ' XOF'), ...(c.hasN1 ? [kv(`CA ${c.N1}`, fInt(g.tN1) + ' XOF'), kv('Variation', fPctS(g.v))] : []), kv(`Assurés actifs ${c.N}`, fInt(g.nN)), ...(c.hasN1 ? [kv(`Assurés ${c.N1}`, fInt(g.nN1)), kv('Nouveaux assurés', `${g.nNouv} (${fInt(g.caNouv)} XOF)`), kv('Non encore renouvelés', `${g.nPerdus} (${fInt(g.caPerdus)} XOF en ${c.N1})`)] : []), kv('Poids des 5 premiers assurés', fPct(g.top5 || 0, 0)), kv('Poids des 10 premiers assurés', fPct(g.top10 || 0, 0))] });
  if (R.cresus) { const cr = R.cresus; sheetOf(wb, cr.name, `${cr.name} — analyse par intermédiaire`, ['cresusInter', 'cresusTranches'], R, { tab: XC.orange, text: curText('cresus'),
    kpis: [kv(`CA ${c.N}`, fInt(cr.tN) + ' XOF'), ...(c.hasN1 ? [kv(`CA ${c.N1}`, fInt(cr.tN1) + ' XOF'), kv('Variation', fPctS(cr.v))] : []), kv(`Souscripteurs actifs ${c.N}`, fInt(cr.sousN)), ...(c.hasN1 ? [kv(`Souscripteurs ${c.N1}`, fInt(cr.sous1)), kv(`Souscripteurs ${c.N1} sans versement en ${c.N}`, `${cr.perdus} (${fInt(cr.caPerdus)} XOF)`)] : []), kv('Prime moyenne par souscripteur', fInt(cr.ticket || 0) + ' XOF'), kv('Intermédiaires actifs', fInt(cr.actifs))] }); }
  sheetOf(wb, 'Mensuel', 'Évolution mensuelle du chiffre d\'affaires', ['mensuel', 'mensuelProduits'], R);
  sheetOf(wb, 'Annulations - commissions', 'Annulations, ristournes, commissions et coassurance', ['annulations', 'commissions'], R);
  sheetOf(wb, 'Leviers', 'Leviers de croissance : où porter l\'effort commercial', ['gisements', 'effort', 'matrice', 'recul', 'dormants', 'banques'], R, { tab: XC.ok, text: curText('leviers') });
  const q = { title: 'Contrôle qualité des données', cols: [{ k: 'lvl', l: 'Niveau', t: 'txt' }, { k: 'label', l: 'Contrôle', t: 'txt' }, { k: 'n', l: 'Nombre', t: 'int' }, { k: 'expl', l: 'Commentaire', t: 'txt' }], rows: R.Q.map(x => ({ lvl: x.n ? ({ crit: 'Critique', warn: 'Attention', info: 'Information' })[x.lvl] : 'Conforme', label: x.label, n: x.n, expl: x.expl })) };
  const wq = wb.addWorksheet('Contrôle qualité'); xlHeader(wb, wq, 'Contrôle qualité des données', c.company, 4); xlTable(wq, 5, q); wq.getColumn(4).width = 100; wq.getColumn(4).alignment = { wrapText: true }; pageSetup(wq, 'Contrôle qualité');
  /* Paramètres : traçabilité de la correspondance et de la définition du NET */
  const mp = { title: 'Correspondance catégories → lignes de produits', cols: [{ k: 'nom', l: 'Ligne de produit', t: 'txt' }, { k: 'cats', l: 'Catégories', t: 'txt' }, { k: 'f', l: 'Filtre intermédiaire', t: 'txt' }, { k: 'src', l: 'Origine', t: 'txt' }],
    rows: R.LX.L.map(l => ({ nom: l.name, cats: l.cats.map(x => `${x} ${R.LX.catNames[x] ? '— ' + R.LX.catNames[x] : ''}`).join(' ; ') || '–', f: l.inter ? `${l.inter.mode === 'only' ? 'Uniquement' : 'Sauf'} ${l.inter.codes.map(x => R.interLabel(x) + ' (' + x + ')').join(', ')}` : 'Tous', src: l.src === 'param' ? 'Paramétrée' : l.src === 'auto' ? 'Ajoutée automatiquement' : 'Budget seul' })) };
  const wp = wb.addWorksheet('Paramètres'); xlHeader(wb, wp, 'Paramètres de l\'analyse', `${c.company} · rendu produit le ${new Date().toLocaleString('fr-FR')}`, 4);
  let rp = xlTable(wp, 5, mp);
  rp = xlTable(wp, rp, { title: 'Fichiers et définitions', cols: [{ k: 'l', l: 'Élément', t: 'txt' }, { k: 'v', l: 'Valeur', t: 'txt' }], rows: [kv('Base N', S.files.n ? S.files.n.name : '–'), kv('Base N-1', S.files.n1 ? S.files.n1.name : '–'), kv('Budget', S.files.budget ? S.files.budget.name : '–'), kv(R.ca.net.nom, R.ca.netDef), kv('Contrats de groupe', CFG.groupe.cats.join(', ')), kv('CRESUS', CFG.cresus.cats.join(', ')), kv('Version de l\'outil', `${APP_NAME} v${VERSION}`)] });
  wp.getColumn(2).width = 70; wp.getColumn(2).alignment = { wrapText: true }; pageSetup(wp, 'Paramètres');
  await saveBook(wb, `Rendu_CA_Vie_${fileSafe(c.label)}.xlsx`);
}

/* ---------- C.2 Paramètres du module (droit « Paramètres CA Vie ») ---------- */
const ADM = { open: false, draft: null, tab: 'mapping' };
const clone = o => JSON.parse(JSON.stringify(o));
const ATAB = [['mapping', 'Correspondance produits', 'list'], ['net', 'NET après régularisation', 'money'], ['analyses', 'Analyses et seuils', 'gear'], ['identite', 'Identité', 'img']];
const PARTS = ['identity', 'mapping', 'net', 'groupe', 'cresus', 'rules'];
const pick = o => { const x = {}; PARTS.forEach(k => x[k] = clone(o[k])); delete x.identity.signature; delete x.identity.showSignature; return x; };
const codes = s => String(s || '').split(/[,;\s]+/).map(x => parseInt(x, 10)).filter(x => !isNaN(x));
function openPanel() {
  if (!GTA.can('adm.vie')) return toast('Droit « Paramètres CA Vie » requis.', true);
  ADM.open = true; if (!ADM.draft) ADM.draft = pick(CFG);
  const p = $('#adminPanel'); p.classList.remove('hidden');
  const dirty = JSON.stringify(ADM.draft) !== JSON.stringify(pick(CFG));
  p.innerHTML = `<div class="adm"><aside><div class="adm-h">${ic('gear')}<div><b>Paramètres du module</b><span>CA Vie · ${esc(CFG.identity.company)}</span></div></div>
    ${ATAB.map(([id, l, i]) => `<button class="nav ${ADM.tab === id ? 'active' : ''}" data-atab="${id}">${ic(i)}<span>${l}</span></button>`).join('')}
    <div class="adm-st">Configuration centrale<br>Version : ${CFG.version || 0}${CFG.updatedAt ? '<br>' + new Date(CFG.updatedAt).toLocaleString('fr-FR') : ''}<br><a href="index.html">Comptes, statut et journal : portail</a></div></aside>
    <section><div class="adm-top"><h2>${ATAB.find(t => t[0] === ADM.tab)[1]}</h2>${dirty ? '<span class="pill warn">Modifications non enregistrées</span>' : '<span class="pill ok">À jour</span>'}
      <div class="actions"><button class="btn primary" id="aPub">${ic('save')}Enregistrer</button><button class="btn ghost" id="aClose">Fermer</button></div></div>
      <div class="adm-body">${({ mapping: aMapping, net: aNet, analyses: aAnalyses, identite: aIdentite })[ADM.tab]()}</div></section></div>`;
  $$('[data-atab]', p).forEach(b => b.onclick = () => { ADM.tab = b.dataset.atab; openPanel(); });
  $('#aClose').onclick = async () => {
    if (JSON.stringify(ADM.draft) !== JSON.stringify(pick(CFG)) && !(await modal('Modifications non enregistrées', '<p>Fermer sans enregistrer ? Les modifications seront perdues.</p>', [{ l: 'Continuer' }, { l: 'Fermer sans enregistrer', cls: 'primary', v: true }]))) return;
    ADM.open = false; ADM.draft = null; p.classList.add('hidden'); p.innerHTML = ''; if (S.R) go(S.view);
  };
  $('#aPub').onclick = publish;
  wirePanel(p);
}
function markDirty() { const pill = $('.adm-top .pill'); if (pill) { pill.className = 'pill warn'; pill.textContent = 'Modifications non enregistrées'; } }
/* Guide permanent : rappel de la correspondance validée */
function mappingGuide() {
  return `<div class="map-guide"><b>Rappel — correspondance validée entre les catégories des bases et les lignes du tableau CA Vie</b><br>
  Chaque ligne du tableau regroupe une ou plusieurs <b>catégories</b> (colonne « Code catégorie » des bases). Correspondance de référence :
  PREVOYANCE RETRAITE = 240 + 244 + 250 · RENTE EDUCATION = 245 + 246 + 247 · PRE PENSION RETRAITE = 249 · SUPER TONTINE = 241 hors Ecobank · IND. FIN DE CARRIERE = 260 · ATL. FAM. QUIETUS = 212 ·
  TEMPORAIRE DECES = 205 à 209 + 219 · FAFAPE VIE ENTIERE = 210 · CRESUS = 255 · ATL PENSION RETRAITE/AE = 252 + 256 · NEREM = 253 · ECO FAFAPE = 211 (Fafape Plus, vendu par Ecobank) ·
  BIA EDUCATION = 254 · SUPER T ECOBK = 241 vendu par Ecobank (code intermédiaire 505) · AVANCE SUR SALAIRE, CORIS PROTECT, COF'ASSUR : sans catégorie à ce jour.<br>
  <b>Filtre intermédiaire</b> : permet de distinguer un même produit selon le distributeur (ex. Super Tontine vendue par Ecobank). Une catégorie peut figurer sur deux lignes si leurs filtres sont complémentaires (« Uniquement 505 » et « Sauf 505 »).<br>
  <b>Catégorie absente</b> de la correspondance : elle est ajoutée automatiquement en bas du tableau, signalée « à affecter » et listée au contrôle qualité.
  <b>Nouveau produit au budget</b> : ajoutez ici une ligne portant exactement le même nom que dans le classeur BUDGET, puis indiquez ses catégories.</div>`;
}
function aMapping() {
  const M = ADM.draft.mapping, R = S.R;
  const used = new Map(); M.forEach((l, i) => (l.cats || []).forEach(c => used.set(c, (used.get(c) || []).concat(i))));
  const det = R ? [...new Set([...R.XN.cat.keys(), ...(R.X1 ? R.X1.cat.keys() : [])])].sort((a, b) => a - b) : [];
  const conflicts = [...used.entries()].filter(([, a]) => a.length > 1 && a.filter(i => !(M[i].inter && M[i].inter.codes && M[i].inter.codes.length)).length > 1);
  return `${mappingGuide()}
  ${conflicts.length ? `<div class="alert warn" style="margin-top:12px"><span class="tag">Attention</span><div class="m">Catégories affectées à plusieurs lignes sans filtre : ${conflicts.map(([c]) => c).join(', ')}. Seule la première ligne les recevra.</div></div>` : ''}
  <div class="card" style="margin-top:14px"><div class="card-h"><h3>Lignes du tableau CA Vie (ordre d'affichage)</h3><div class="tools"><button class="btn sm" id="mAdd">${ic('plus')}Ajouter une ligne</button><button class="btn sm ghost" id="mReset">${ic('refresh')}Correspondance validée</button></div></div>
  <div class="tbl-wrap" style="max-height:480px"><table class="dt"><thead><tr><th>Ligne de produit (nom identique au budget)</th><th>Catégories (codes)</th><th>Intermédiaires</th><th>Codes intermédiaires</th><th></th></tr></thead><tbody>
  ${M.map((l, i) => `<tr><td><input class="input sm" data-m="${i}|name" value="${esc(l.name)}"></td><td><input class="input sm" data-m="${i}|cats" value="${esc((l.cats || []).join(', '))}" placeholder="ex. 240, 244" style="width:150px"></td>
    <td><select class="input sm" data-m="${i}|mode"><option value="" ${!l.inter ? 'selected' : ''}>Tous</option><option value="only" ${l.inter && l.inter.mode === 'only' ? 'selected' : ''}>Uniquement</option><option value="except" ${l.inter && l.inter.mode === 'except' ? 'selected' : ''}>Sauf</option></select></td>
    <td><input class="input sm" data-m="${i}|codes" value="${esc(l.inter ? (l.inter.codes || []).join(', ') : '')}" placeholder="ex. 505" style="width:110px" ${!l.inter ? 'disabled' : ''}></td>
    <td class="nowrap"><button class="btn sm ghost" data-mv="${i}|-1" title="Monter">▲</button><button class="btn sm ghost" data-mv="${i}|1" title="Descendre">▼</button><button class="btn sm ghost danger" data-del="${i}" title="Supprimer">${ic('trash')}</button></td></tr>`).join('')}
  </tbody></table></div></div>
  ${det.length ? `<div class="card" style="margin-top:14px"><div class="card-h"><h3>Catégories présentes dans les bases chargées</h3></div><div class="tbl-wrap" style="max-height:320px"><table class="dt"><thead><tr><th>Code</th><th>Catégorie</th><th>Ligne actuelle</th><th class="n">CA ${R.ctx.N}</th><th></th></tr></thead><tbody>
    ${det.map(c => { const li = used.get(c); return `<tr><td>${c}</td><td>${esc(R.LX.catNames[c] || '–')}</td><td>${li ? esc(li.map(i => M[i].name).join(' / ')) : '<span class="pill warn">Non affectée</span>'}</td><td class="n">${fInt(cum(R.XN.cat.get(c), R.ctx.m))}</td><td>${li ? '' : `<button class="btn sm" data-addcat="${c}">${ic('plus')}Créer une ligne</button>`}</td></tr>`; }).join('')}</tbody></table></div></div>` : '<p class="hint" style="margin-top:12px">Chargez une base pour voir les catégories présentes et leur affectation.</p>'}`;
}
function aNet() {
  const n = ADM.draft.net, R = S.R, lines = ADM.draft.mapping.map(l => l.name);
  return `<div class="adm-grid"><div class="card"><div class="card-h"><h3>Définition de la ligne NET</h3></div><div class="card-b">
    <div class="field"><label>Libellé affiché</label><input class="input" data-n="label" value="${esc(n.label)}"></div>
    <div class="field"><label>Point de départ</label><select class="input" data-n="base"><option value="ca" ${n.base !== 'emissions' ? 'selected' : ''}>Chiffre d'affaires total (émissions, annulations et ristournes)</option><option value="emissions" ${n.base === 'emissions' ? 'selected' : ''}>Émissions seules (hors annulations et ristournes)</option></select></div>
    <div class="hint" style="margin-bottom:6px">Éléments déduits</div>
    <label class="switch"><input type="checkbox" data-n="coass" ${n.coass ? 'checked' : ''}><span></span>Part de coassurance (colonne « Part Coass Prime Nette »)</label>
    <label class="switch" style="margin-top:8px"><input type="checkbox" data-n="com" ${n.com ? 'checked' : ''}><span></span>Commissions (colonne « Commission Totale »)</label>
    <div class="form-grid" style="margin-top:12px"><div class="field"><label>Régularisation manuelle N (XOF, déduite)</label><input class="input" data-n="manuelN" value="${n.manuelN ? fInt(n.manuelN) : ''}" placeholder="0"></div><div class="field"><label>Régularisation manuelle N-1 (XOF, déduite)</label><input class="input" data-n="manuelN1" value="${n.manuelN1 ? fInt(n.manuelN1) : ''}" placeholder="0"></div></div>
    <div class="field"><label>Précision affichée sous le tableau (facultatif)</label><textarea class="input" rows="2" data-n="note">${esc(n.note || '')}</textarea></div></div></div>
  <div class="card"><div class="card-h"><h3>Lignes de produits exclues du NET</h3></div><div class="card-b">
    ${lines.map(l => `<label class="switch" style="margin-bottom:6px"><input type="checkbox" data-ex="${esc(l)}" ${(n.exclude || []).includes(l) ? 'checked' : ''}><span></span>${esc(l)}</label>`).join('')}
  </div></div>
  <div class="card" style="grid-column:1/-1"><div class="card-h"><h3>Résultat</h3></div><div class="card-b"><p id="netPrev" style="margin:0">${esc(previewNet())}</p></div></div></div>`;
}
function previewNet() {
  const save = CFG.net; CFG.net = ADM.draft.net; const def = netDefinition(); let v = '';
  if (S.R) { try { const R = compute(S.D, S.m); v = ` Avec les fichiers chargés : ${fInt(R.ca.net.n)} XOF au ${fDate(R.ctx.arrete)}${R.ca.net.n1 != null ? ` (${fInt(R.ca.net.n1)} XOF en ${R.ctx.N1})` : ''}, pour un TOTAL de ${fInt(R.ca.tot.n)} XOF.`; } catch (e) { } }
  CFG.net = save; return def + v;
}
function aAnalyses() {
  const d = ADM.draft, r = d.rules;
  const f = (k, l, pct) => `<div class="field"><label>${l}</label><input class="input" data-r="${k}" ${pct ? 'data-pct="1"' : ''} value="${pct ? fNum(r[k] * 100, 0).replace(/\s/g, '') : r[k]}"></div>`;
  return `<div class="adm-grid"><div class="card"><div class="card-h"><h3>Produits analysés en détail</h3></div><div class="card-b">
    <div class="field"><label>Contrats de groupe : analyse par assuré (codes catégories)</label><input class="input" data-g="groupe" value="${esc(d.groupe.cats.join(', '))}"></div>
    <div class="field"><label>CRESUS : analyse par intermédiaire (codes catégories)</label><input class="input" data-g="cresus" value="${esc(d.cresus.cats.join(', '))}"></div>
    <p class="hint">Par défaut : 219 (Prévoyance Entreprise), 250 (Prévoyance Retraite Groupe), 260 (IFC) ; CRESUS : 255.</p></div></div>
  <div class="card"><div class="card-h"><h3>Seuils d'alerte</h3></div><div class="card-b"><div class="form-grid">
    ${f('troRouge', 'Réalisation insuffisante en dessous de (%)', 1)}${f('troVert', 'Objectif atteint à partir de (%)', 1)}${f('baisse', 'Recul signalé au-delà de (%, négatif)', 1)}${f('recul', 'Intermédiaire en recul au-delà de (%, négatif)', 1)}${f('stable', 'Assuré stable si variation inférieure à (%)', 1)}
  </div></div></div></div>`;
}
function aIdentite() {
  const id = ADM.draft.identity;
  return `<div class="adm-grid"><div class="card"><div class="card-h"><h3>Logo (exports et rendu)</h3></div><div class="card-b">
    <div class="logo-prev"><img src="${id.logo || LOGO}" alt=""></div>
    <div class="row"><button class="btn" id="logoUp">${ic('upload')}Choisir un logo</button><button class="btn ghost" id="logoReset">${ic('refresh')}Logo par défaut</button></div><input type="file" id="logoFile" accept="image/png,image/jpeg" hidden></div></div>
    <div class="card"><div class="card-h"><h3>Société</h3></div><div class="card-b"><div class="field"><label>Nom affiché</label><input class="input" id="idCo" value="${esc(id.company)}"></div><p class="hint">La signature du concepteur est réglée dans les paramètres du module CA Non-vie.</p></div></div></div>`;
}
function wirePanel(p) {
  const d = ADM.draft, M = d.mapping, re = () => openPanel();
  $$('[data-m]', p).forEach(i => i.onchange = () => { const [ix, k] = i.dataset.m.split('|'), l = M[+ix];
    if (k === 'name') l.name = i.value.trim().toUpperCase(); else if (k === 'cats') l.cats = codes(i.value);
    else if (k === 'mode') { if (!i.value) delete l.inter; else l.inter = { mode: i.value, codes: (l.inter && l.inter.codes) || [] }; return re(); }
    else if (k === 'codes') { if (l.inter) l.inter.codes = codes(i.value); }
    markDirty(); });
  $$('[data-mv]', p).forEach(b => b.onclick = () => { const [ix, dd] = b.dataset.mv.split('|').map(Number), j = ix + dd; if (j < 0 || j >= M.length) return; [M[ix], M[j]] = [M[j], M[ix]]; re(); });
  $$('[data-del]', p).forEach(b => b.onclick = () => { M.splice(+b.dataset.del, 1); re(); });
  if ($('#mAdd', p)) $('#mAdd', p).onclick = () => { M.push({ name: 'NOUVEAU PRODUIT', cats: [] }); re(); };
  if ($('#mReset', p)) $('#mReset', p).onclick = async () => { if (await modal('Correspondance validée', '<p>Remplacer les lignes par la correspondance validée de référence ?</p>', [{ l: 'Annuler' }, { l: 'Remplacer', cls: 'primary', v: true }])) { d.mapping = clone(DEFAULT_MAPPING); re(); } };
  $$('[data-addcat]', p).forEach(b => b.onclick = () => { const c = +b.dataset.addcat; M.push({ name: String(S.R.LX.catNames[c] || 'CATEGORIE ' + c).toUpperCase(), cats: [c] }); re(); });
  $$('[data-n]', p).forEach(i => i.oninput = i.onchange = () => { const k = i.dataset.n; d.net[k] = i.type === 'checkbox' ? i.checked : /manuel/.test(k) ? num(i.value) : i.value; markDirty(); const pv = $('#netPrev'); if (pv) pv.textContent = previewNet(); });
  $$('[data-ex]', p).forEach(i => i.onchange = () => { const s = new Set(d.net.exclude || []); i.checked ? s.add(i.dataset.ex) : s.delete(i.dataset.ex); d.net.exclude = [...s]; markDirty(); const pv = $('#netPrev'); if (pv) pv.textContent = previewNet(); });
  $$('[data-g]', p).forEach(i => i.onchange = () => { d[i.dataset.g].cats = codes(i.value); markDirty(); });
  $$('[data-r]', p).forEach(i => i.onchange = () => { d.rules[i.dataset.r] = num(i.value) / (i.dataset.pct ? 100 : 1); markDirty(); });
  if ($('#idCo', p)) $('#idCo', p).oninput = e => { d.identity.company = e.target.value; markDirty(); };
  if ($('#logoUp', p)) { $('#logoUp', p).onclick = () => $('#logoFile').click(); $('#logoFile').onchange = async e => { const f = e.target.files[0]; if (!f) return; d.identity.logo = await resizeLogo(f); re(); }; $('#logoReset', p).onclick = () => { d.identity.logo = null; re(); }; }
}
async function resizeLogo(file) {
  const url = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(file); });
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
  const h = Math.min(160, img.height), w = Math.round(img.width * h / img.height);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(img, 0, 0, w, h);
  return cv.toDataURL('image/png');
}
async function publish() {
  const d = ADM.draft;
  const bad = d.mapping.filter(l => !l.name.trim()); if (bad.length) return toast('Chaque ligne doit avoir un nom.', true);
  const names = d.mapping.map(l => nk(l.name)); if (new Set(names).size !== names.length) return toast('Deux lignes portent le même nom.', true);
  const ok = await modal('Enregistrer les paramètres', '<p>Les paramètres s\'appliqueront à tous les utilisateurs du module CA Vie à leur prochaine ouverture.</p>', [{ l: 'Annuler' }, { l: 'Enregistrer', cls: 'primary', v: true }]);
  if (!ok) return;
  busy(true, 'Enregistrement…');
  try {
    await GTA.saveConfig('vie', d, 'Paramètres CA Vie'); loadConfig(); ADM.draft = pick(CFG); busy(false);
    if (S.D.n && S.R) { recompute(); toast('Paramètres enregistrés : analyse recalculée.'); } else toast('Paramètres enregistrés.');
    renderSide(); openPanel();
  } catch (e) { busy(false); modal('Enregistrement impossible', `<p>${esc(e.message)}</p>`); }
}

/* ---------- C.3 Démarrage ---------- */
window.addEventListener('DOMContentLoaded', () => {
  window.addEventListener('beforeunload', e => { if (S.D.n) { e.preventDefault(); e.returnValue = ''; } });
  boot();
});

