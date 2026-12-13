/* ---------- Application installable (PWA) ----------
   L'outil peut s'installer comme une application (icône sur le bureau, fenêtre dédiée).
   À la première connexion, une carte propose l'installation ; « Plus tard » la repropose après 7 jours,
   et le bouton « Installer l'application » du menu reste disponible tant qu'elle n'est pas installée.
   Le service worker (sw.js) ne met rien en cache : l'outil et l'arrêt à distance restent pilotés à distance.
   Fichier commun au portail et aux modules ; chaque page renseigne PWA.changed et PWA.company. */
const PWA = { changed: () => { }, company: () => 'GTA' };
const APP_ICON = 'icon-192.png';
let INST = null, pwaOffered = false;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isSafari = () => /^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(navigator.userAgent);
const canInstall = () => !isStandalone() && !(store.get('pwa', {}) || {}).installed && (!!INST || isIOS() || isSafari());
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); INST = e; PWA.changed(true); });
window.addEventListener('appinstalled', () => { INST = null; store.set('pwa', { installed: Date.now() }); hideInstallCard(); PWA.changed(false); toast('Application installée : retrouvez « GTA Analyse » sur votre bureau ou dans le menu Démarrer.'); });
function installLink() {
  if (!canInstall()) return '';
  return `<button class="nav res" type="button" id="instApp" title="Installer l'application sur ce poste"><span class="nv-ic r-app">${ic('install')}</span><span class="nv-l"><b>Installer l'application</b><small>Ordinateur ou mobile</small></span><span class="r-dl">${ic('plus')}</span></button>`;
}
document.addEventListener('click', e => { if (e.target.closest('#instApp')) showInstallCard(true); });
function maybeOfferInstall() {
  if (pwaOffered || !canInstall() || $('#app').classList.contains('hidden')) return;
  const st = store.get('pwa', {}) || {}; if (st.later && Date.now() - st.later < 7 * 864e5) return;
  pwaOffered = true; setTimeout(() => { if (canInstall() && !$('#app').classList.contains('hidden')) showInstallCard(false); }, 2200);
}
function hideInstallCard() { const c = $('#pwaCard'); if (!c) return; c.classList.add('out'); setTimeout(() => c.remove(), 350); }
function showInstallCard(fromMenu) {
  if ($('#pwaCard')) return;
  const manual = !INST, ios = isIOS();
  const how = ios ? `<ol class="pw-how"><li>Touchez <b>Partager</b> <span class="pw-k">⎋</span> en bas de Safari.</li><li>Choisissez <b>Sur l'écran d'accueil</b>.</li><li>Validez avec <b>Ajouter</b>.</li></ol>`
    : `<ol class="pw-how"><li>Dans Safari, ouvrez le menu <b>Fichier</b>.</li><li>Choisissez <b>Ajouter au Dock</b>.</li><li>Validez avec <b>Ajouter</b>.</li></ol>`;
  const c = document.createElement('div'); c.id = 'pwaCard'; c.className = 'pwa-card'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-labelledby', 'pwT');
  c.innerHTML = `<button class="pw-x" type="button" aria-label="Fermer">${ic('x')}</button>
    <div class="pw-h"><img src="${APP_ICON}" alt="" width="56" height="56"><div><div class="pw-k1">Nouveau</div><h3 id="pwT">Installer l'application</h3><span>GTA Analyse · ${esc(PWA.company())}</span></div></div>
    <p>Ouvrez l'outil comme une application, dans sa propre fenêtre, sans passer par le navigateur.</p>
    ${manual ? how : `<ul class="pw-b"><li>${ic('install')}<span>Icône sur le bureau et dans le menu Démarrer</span></li><li>${ic('play')}<span>Ouverture en un clic, en plein écran</span></li><li>${ic('refresh')}<span>Toujours à jour, sans rien réinstaller</span></li><li>${ic('lock')}<span>Vos fichiers restent traités sur ce poste</span></li></ul>`}
    <div class="pw-a"><button class="btn ghost" type="button" data-pw="later">${manual ? 'Fermer' : 'Plus tard'}</button>${manual ? '' : `<button class="btn primary" type="button" data-pw="go">${ic('install')}Installer</button>`}</div>
    ${fromMenu || manual ? '' : '<div class="pw-f">Vous pourrez aussi l\'installer à tout moment depuis le menu, rubrique Aide et formation.</div>'}`;
  document.body.appendChild(c); requestAnimationFrame(() => c.classList.add('in'));
  const later = () => { store.set('pwa', { later: Date.now() }); hideInstallCard(); };
  $('.pw-x', c).onclick = later; $('[data-pw="later"]', c).onclick = later;
  const go_ = $('[data-pw="go"]', c);
  if (go_) go_.onclick = async () => {
    if (!INST) return hideInstallCard();
    const ev = INST; INST = null; hideInstallCard();
    try { ev.prompt(); const r = await ev.userChoice; if (r && r.outcome !== 'accepted') { store.set('pwa', { later: Date.now() }); toast('Installation reportée : le bouton reste disponible dans le menu.'); } } catch (_) {}
    PWA.changed(false);
  };
}
