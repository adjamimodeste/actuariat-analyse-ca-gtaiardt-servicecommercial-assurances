/* ============================================================================
 * UTILITAIRES D'INTERFACE COMMUNS (portail)
 * Formatage français, icônes, notifications, fenêtres modales, écran d'attente.
 * Repris à l'identique du module CA pour garantir le même rendu partout.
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
const APP_NAME = 'Analyse du chiffre d\'affaires';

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
  get(k, d) { try { const v = localStorage.getItem('gtaca.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('gtaca.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem('gtaca.' + k); } catch (e) { } }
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
function modal(title, html, buttons = [{ l: 'Fermer' }], onOpen) {
  return new Promise(res => {
    const root = $('#modalRoot');
    root.innerHTML = `<div class="modal-bg"><div class="modal"><div class="mh"><h3>${esc(title)}</h3></div><div class="mb">${html}</div><div class="mf">${buttons.map((b, i) => `<button class="btn ${b.cls || ''}" data-i="${i}">${esc(b.l)}</button>`).join('')}</div></div></div>`;
    $$('.mf .btn', root).forEach(b => b.onclick = () => { const i = +b.dataset.i; const v = buttons[i].v; const out = typeof v === 'function' ? v(root) : v; root.innerHTML = ''; res(out); });
    if (onOpen) onOpen(root);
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

