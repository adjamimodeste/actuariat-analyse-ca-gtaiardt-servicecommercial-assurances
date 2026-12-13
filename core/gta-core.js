/* ============================================================================
 * GTA — SOCLE COMMUN (portail et modules)
 * ----------------------------------------------------------------------------
 * Ce fichier est chargé par chaque page de l'outil, avant le code du module.
 * Il gère :
 *   1. la session de l'utilisateur (connexion Supabase, renouvellement du jeton,
 *      déconnexion, verrouillage après inactivité) ;
 *   2. les habilitations (droits accordés par l'administrateur) ;
 *   3. la configuration centrale (statut de l'outil, annonce, paramètres des
 *      modules), lue dans la table app_config ;
 *   4. le contrôle d'accès d'une page module (« garde ») et la pastille
 *      utilisateur (changement de module, déconnexion).
 *
 * CONFIDENTIALITÉ — POINT CLÉ :
 *   Les seuls échanges réseau sont la connexion (identifiant, mot de passe,
 *   jeton), la lecture de la configuration et le journal des actions
 *   d'administration. AUCUNE base de données métier (émissions, budget,
 *   sinistres) ni aucun résultat n'est envoyé : les fichiers Excel sont lus et
 *   analysés uniquement dans le navigateur. La politique de sécurité de chaque
 *   page (Content-Security-Policy) n'autorise que le site lui-même et Supabase.
 *   La session est conservée dans le stockage de l'onglet (sessionStorage) :
 *   fermer l'onglet déconnecte l'utilisateur.
 * ========================================================================== */
(function () {
  'use strict';
  const ENV = window.GTA_ENV || {};
  const SK = 'gta.session';
  const CFG_CACHE = 'gta.cfgcache';

  /* ---------- Catalogue des habilitations (affiché à la création d'un compte) ---------- */
  const MODULES = [
    { key: 'iard', title: 'CA Non-vie', sub: 'GTA ASSURANCES', page: 'ca-iard.html', icon: 'chart', desc: 'Chiffre d\'affaires IARD : tableau CA, budget, analyses et rapport mensuel.' },
    { key: 'vie', title: 'CA Vie', sub: 'GTA ASSURANCES VIE', page: 'ca-vie.html', icon: 'trend', desc: 'Chiffre d\'affaires Vie : produits, budget, contrats de groupe, CRESUS et leviers de croissance.' },
    { key: 'sin', title: 'Sinistralité Vie', sub: 'GTA ASSURANCES VIE', page: 'sinistralite.html', icon: 'shield', desc: 'Sinistres décès et capitalisation, ratios S/P et rapport mensuel.' }
  ];
  const PERMS = [
    { grp: 'CA Non-vie', items: [['iard.acces', 'Accéder au module', 'Importer les fichiers, consulter le tableau de bord, le tableau CA et les analyses'], ['iard.exports', 'Exporter les tableaux', 'Excel, Word et images des tableaux et graphiques'], ['iard.rapport', 'Préparer le rapport', 'Modifier les commentaires et exporter le rapport PDF / Word']] },
    { grp: 'CA Vie', items: [['vie.acces', 'Accéder au module', 'Importer les bases Vie et le budget, consulter les analyses'], ['vie.exports', 'Exporter les tableaux', 'Excel, Word et images'], ['vie.rapport', 'Préparer le rapport', 'Commentaires et export du rapport']] },
    { grp: 'Sinistralité Vie', items: [['sin.acces', 'Accéder au module', 'Importer les bases sinistres, consulter les analyses'], ['sin.exports', 'Exporter les tableaux', 'Excel, Word et images'], ['sin.rapport', 'Préparer le rapport', 'Commentaires et export du rapport']] },
    { grp: 'Administration', items: [['adm.comptes', 'Gérer les comptes', 'Créer les utilisateurs et les profils, accorder les droits, réinitialiser les mots de passe'], ['adm.statut', 'Piloter l\'outil', 'Arrêt, maintenance, annonce, règles de sécurité'], ['adm.iard', 'Paramètres CA Non-vie', 'Identité, référentiel des apporteurs, règles de calcul'], ['adm.vie', 'Paramètres CA Vie', 'Correspondance produits, définition du net après régularisation, règles'], ['adm.sin', 'Paramètres Sinistralité', 'Seuils et réglages du module'], ['adm.journal', 'Consulter le journal', 'Connexions et actions d\'administration']] }
  ];
  const ALL_PERMS = PERMS.flatMap(g => g.items.map(i => i[0]));

  /* ---------- Session (stockage de l'onglet) ---------- */
  const ss = {
    get() { try { return JSON.parse(sessionStorage.getItem(SK) || 'null'); } catch (e) { return null; } },
    set(v) { try { sessionStorage.setItem(SK, JSON.stringify(v)); } catch (e) { } },
    del() { try { sessionStorage.removeItem(SK); } catch (e) { } }
  };

  /* ---------- Appels Supabase (API REST, sans bibliothèque externe) ---------- */
  function configured() { return !!(ENV.supabaseUrl && ENV.supabaseAnonKey && !/VOTRE/i.test(ENV.supabaseUrl + ENV.supabaseAnonKey)); }
  async function api(path, o = {}) {
    if (!configured()) throw new Error('Connexion au service non configurée (fichier env.js).');
    const s = ss.get();
    if (o.auth !== false && s && s.expires_at && Date.now() / 1000 > s.expires_at - 60) await refresh();
    const tok = o.auth === false ? ENV.supabaseAnonKey : ((ss.get() || {}).access_token || ENV.supabaseAnonKey);
    const headers = Object.assign({ apikey: ENV.supabaseAnonKey, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, o.headers || {});
    let r;
    try { r = await fetch(ENV.supabaseUrl.replace(/\/$/, '') + path, { method: o.method || 'GET', headers, body: o.body ? JSON.stringify(o.body) : undefined, cache: 'no-store' }); }
    catch (e) { const err = new Error('Service injoignable : vérifiez votre connexion internet.'); err.offline = true; throw err; }
    const txt = await r.text(); let data = null; try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
    if (!r.ok) { const msg = (data && (data.error_description || data.msg || data.message || data.error)) || ('Erreur ' + r.status); const err = new Error(frErr(msg)); err.status = r.status; throw err; }
    return data;
  }
  function frErr(m) {
    const s = String(m);
    if (/invalid login credentials/i.test(s)) return 'Identifiant ou mot de passe incorrect.';
    if (/user is banned|banned/i.test(s)) return 'Ce compte est désactivé. Contactez l\'administrateur.';
    if (/rate limit|too many/i.test(s)) return 'Trop de tentatives. Patientez quelques minutes avant de réessayer.';
    if (/should be different|same.*password/i.test(s)) return 'Le nouveau mot de passe doit être différent de l\'actuel.';
    if (/password.*(short|least|weak)/i.test(s)) return 'Mot de passe trop faible : voir les règles indiquées.';
    if (/JWT|token.*expired|invalid.*token/i.test(s)) return 'Session expirée : reconnectez-vous.';
    return s;
  }
  function loginToEmail(login) { const l = String(login || '').trim().toLowerCase(); return l.includes('@') ? l : `${l}@${ENV.loginDomain || 'gta-outils.app'}`; }
  function keep(t) { ss.set({ access_token: t.access_token, refresh_token: t.refresh_token, expires_at: Math.floor(Date.now() / 1000) + (t.expires_in || 3600), uid: t.user ? t.user.id : (ss.get() || {}).uid, seen: Date.now() }); }
  async function refresh() {
    const s = ss.get(); if (!s || !s.refresh_token) throw new Error('Session expirée : reconnectez-vous.');
    const r = await fetch(ENV.supabaseUrl.replace(/\/$/, '') + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: ENV.supabaseAnonKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: s.refresh_token }) });
    if (!r.ok) { ss.del(); throw new Error('Session expirée : reconnectez-vous.'); }
    keep(await r.json());
  }

  /* ---------- Connexion, profil, mot de passe ---------- */
  async function signIn(login, password) {
    const t = await api('/auth/v1/token?grant_type=password', { method: 'POST', auth: false, body: { email: loginToEmail(login), password } });
    keep(t);
    const me = await loadMe();
    if (!me) { await signOut(true); throw new Error('Compte non habilité : il n\'est pas encore enregistré par l\'administrateur.'); }
    if (me.active === false) { await signOut(true); throw new Error('Ce compte est désactivé. Contactez l\'administrateur.'); }
    try { await api('/rest/v1/rpc/touch_login', { method: 'POST', body: {} }); } catch (e) { }
    return me;
  }
  async function loadMe() {
    const s = ss.get(); if (!s) return null;
    const rows = await api(`/rest/v1/app_users?select=id,login,full_name,fonction,perms,must_change_pwd,active,profile_id&id=eq.${s.uid}`);
    const me = rows && rows[0] || null; GTA.user = me; GTA.perms = (me && me.perms) || {};
    if (me) { s.me = me; ss.set(s); }
    return me;
  }
  async function changePassword(newPwd) {
    const pb = pwdIssues(newPwd); if (pb.length) throw new Error('Mot de passe trop faible : ' + pb.join(', ') + '.');
    await api('/auth/v1/user', { method: 'PUT', body: { password: newPwd } });
    await api('/rest/v1/rpc/mark_password_changed', { method: 'POST', body: {} });
    if (GTA.user) GTA.user.must_change_pwd = false;
    const s = ss.get(); if (s && s.me) { s.me.must_change_pwd = false; ss.set(s); }
  }
  /* Règles du mot de passe : 10 caractères, majuscule, minuscule, chiffre */
  function pwdIssues(p) {
    const r = []; p = String(p || '');
    if (p.length < 10) r.push('10 caractères minimum');
    if (!/[A-Z]/.test(p)) r.push('une majuscule');
    if (!/[a-z]/.test(p)) r.push('une minuscule');
    if (!/[0-9]/.test(p)) r.push('un chiffre');
    return r;
  }
  async function signOut(silent) {
    try { if (ss.get()) await api('/auth/v1/logout', { method: 'POST', body: {} }); } catch (e) { }
    ss.del(); GTA.user = null; GTA.perms = {};
    if (!silent) location.href = 'index.html';
  }

  /* ---------- Habilitations ---------- */
  function can(p) { return !!(GTA.perms && GTA.perms[p] === true && GTA.user && GTA.user.active !== false); }
  const isAdmin = () => ALL_PERMS.filter(p => p.startsWith('adm.')).some(can);

  /* ---------- Configuration centrale ----------
     Sans connexion : seule la partie publique est lisible (statut, annonce,
     sécurité, documents d'aide) via la fonction public_config. Connecté : la
     configuration complète (paramètres des modules). Copie de secours conservée
     dans l'onglet uniquement (sessionStorage), effacée à sa fermeture. */
  async function getConfig() {
    try {
      let cfg;
      if (ss.get()) {
        const rows = await api('/rest/v1/app_config?id=eq.1&select=data,version,updated_at');
        const c = (rows && rows[0]) || { data: {}, version: 0 };
        cfg = Object.assign({}, c.data || {}, { _version: c.version, _at: c.updated_at, _full: true });
      } else {
        cfg = Object.assign({}, (await api('/rest/v1/rpc/public_config', { method: 'POST', auth: false, body: {} })) || {}, { _full: false });
      }
      try { sessionStorage.setItem(CFG_CACHE, JSON.stringify({ at: Date.now(), cfg })); } catch (e) { }
      GTA.cfg = cfg; return { state: 'ok', cfg };
    } catch (e) {
      /* Service injoignable : dernière configuration connue dans cet onglet (moins de 3 jours), sinon arrêt prudent */
      try { const c = JSON.parse(sessionStorage.getItem(CFG_CACHE) || 'null'); if (c && Date.now() - c.at < 3 * 864e5) { GTA.cfg = c.cfg; return { state: 'cache', cfg: c.cfg }; } } catch (x) { }
      return { state: e.offline ? 'offline' : 'error', cfg: null, error: e.message };
    }
  }
  async function saveConfig(section, value, note) {
    const r = await api('/rest/v1/rpc/save_config', { method: 'POST', body: { p_section: section, p_value: value, p_note: note || '' } });
    await getConfig(); return r;
  }
  async function logEvent(action, detail) { try { await api('/rest/v1/rpc/log_event', { method: 'POST', body: { p_action: action, p_detail: detail || '' } }); } catch (e) { } }
  async function adminUsers(action, payload) { return api('/functions/v1/admin-users', { method: 'POST', body: Object.assign({ action }, payload || {}) }); }

  /* Statut effectif : actif, maintenance ou suspendu (immédiat ou programmé) */
  function effectiveMode(cfg) {
    const st = (cfg && cfg.status) || {};
    if (!st.mode || st.mode === 'actif') return 'actif';
    if (st.from) { const t = Date.parse(String(st.from).replace(' ', 'T')); if (!isNaN(t) && Date.now() < t) return 'actif'; }
    return st.mode;
  }
  const DEF_MSG = {
    suspendu: { title: 'Service momentanément indisponible', text: 'L\'outil est temporairement suspendu. Aucune donnée n\'est conservée par l\'outil : vos fichiers ne sont pas affectés.\nPour toute information, contactez l\'administrateur.' },
    maintenance: { title: 'Maintenance en cours', text: 'L\'outil est en cours de mise à jour et sera de nouveau disponible prochainement.\nMerci de votre compréhension.' }
  };

  /* ---------- Page blanche (arrêt, maintenance, service injoignable) ---------- */
  function blank(mode, cfg, extra) {
    const st = (cfg && cfg.status) || {};
    const m = Object.assign({}, DEF_MSG[mode] || DEF_MSG.suspendu, (st[mode] || {}), extra || {});
    let el = document.getElementById('gtaBlank');
    if (!el) { el = document.createElement('div'); el.id = 'gtaBlank'; el.className = 'gta-blank'; document.body.appendChild(el); }
    document.body.classList.add('gta-blanked');
    const rep = st.reprise ? `<p class="bk-rep">Reprise prévue : ${esc(new Date(st.reprise).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' }))}</p>` : '';
    const logo = (extra && extra.logo) || (document.querySelector('[data-blank-logo]') || {}).src || 'core/img/logo-iard.png';
    el.innerHTML = `<div class="bk-box gb-in"><img src="${esc(logo)}" alt=""><h1>${esc(m.title)}</h1>${String(m.text).split('\n').map(l => `<p>${esc(l)}</p>`).join('')}${rep}
      ${extra && extra.noAdmin ? '' : '<a class="gb-adm" href="index.html?admin=1">Accès administrateur</a>'}</div>`;
    if (!(extra && extra.preview)) ['app', 'login'].forEach(id => { const x = document.getElementById(id); if (x) x.classList.add('hidden'); });
  }

  /* ---------- Garde d'une page module ----------
     Vérifie : service configuré, statut de l'outil, session valide, compte actif,
     mot de passe changé, droit d'accès au module. Sinon : page blanche ou retour
     au portail. Renvoie la configuration centrale si l'accès est accordé. */
  async function guard(moduleKey) {
    const back = (why) => { location.replace('index.html' + (why ? '?r=' + encodeURIComponent(why) : '')); return new Promise(() => { }); };
    if (location.protocol === 'file:') { blank('suspendu', null, { title: 'Accès par l\'adresse officielle uniquement', text: 'Cet outil s\'utilise depuis son adresse d\'hébergement.\nUtilisez le lien communiqué par l\'administrateur.', noAdmin: true }); return new Promise(() => { }); }
    const s = ss.get(); if (!s) return back('session');
    let me; try { me = await loadMe(); } catch (e) { if (e.offline) { blank('suspendu', null, { title: 'Service indisponible', text: 'Le service de connexion est injoignable.\nVérifiez votre connexion internet puis actualisez la page.', noAdmin: true }); return new Promise(() => { }); } ss.del(); return back('session'); }
    const { state, cfg } = await getConfig();
    if (!cfg) { blank('suspendu', null, { title: 'Service indisponible', text: 'La configuration de l\'outil n\'a pas pu être chargée.\nVérifiez votre connexion internet puis réessayez.', noAdmin: true }); return new Promise(() => { }); }
    if (!me || me.active === false) return back('compte');
    if (me.must_change_pwd) return back('motdepasse');
    const mode = effectiveMode(cfg);
    if (mode !== 'actif' && !can('adm.statut')) { blank(mode, cfg); return new Promise(() => { }); }
    if (!can(moduleKey + '.acces')) return back('droits');
    GTA.module = moduleKey; GTA.cfgState = state;
    startInactivity(cfg); startRecheck(moduleKey);
    if (mode !== 'actif') setTimeout(() => notice(`Outil ${mode === 'maintenance' ? 'en maintenance' : 'suspendu'} pour les utilisateurs : vous y accédez en tant qu'administrateur.`), 800);
    return cfg;
  }
  /* Nouvelle lecture de la configuration toutes les 3 minutes (arrêt à distance) */
  let recheckT = null;
  function startRecheck(moduleKey) {
    clearInterval(recheckT);
    recheckT = setInterval(async () => {
      const { cfg } = await getConfig(); if (!cfg) return;
      const mode = effectiveMode(cfg);
      if (mode !== 'actif' && !can('adm.statut')) { blank(mode, cfg); }
      else if (document.getElementById('gtaBlank')) location.reload();
      if (moduleKey) { try { await loadMe(); if (!can(moduleKey + '.acces')) location.replace('index.html?r=droits'); } catch (e) { } }
      banner(cfg);
    }, 180000);
  }
  /* Déconnexion automatique après inactivité (durée fixée par l'administrateur) */
  let lastAct = Date.now(), inactT = null;
  function startInactivity(cfg) {
    const min = +(((cfg || {}).security || {}).inactivity || 30);
    ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true }));
    clearInterval(inactT);
    inactT = setInterval(() => { if (min > 0 && Date.now() - lastAct > min * 60000) { clearInterval(inactT); ss.del(); location.replace('index.html?r=inactivite'); } }, 20000);
  }

  /* ---------- Bandeau d'annonce ---------- */
  function banner(cfg) {
    const b = (cfg || {}).banner || {}; let el = document.getElementById('gtaBanner');
    if (!b.active || !b.text) { if (el) el.remove(); document.body.classList.remove('gta-has-banner'); return; }
    if (!el) { el = document.createElement('div'); el.id = 'gtaBanner'; document.body.prepend(el); }
    el.className = 'gta-banner ' + (b.level || 'info'); el.textContent = b.text; document.body.classList.add('gta-has-banner');
  }
  function notice(msg) { const t = document.getElementById('toast'); if (t) { t.textContent = msg; t.className = 'toast show'; setTimeout(() => t.className = 'toast', 5200); } }

  /* ---------- Pastille utilisateur (changement de module, déconnexion) ---------- */
  function userChip(host, current) {
    if (!host || !GTA.user) return;
    const me = GTA.user, ini = (me.full_name || me.login || '?').split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase();
    const mods = MODULES.filter(m => can(m.key + '.acces'));
    const w = document.createElement('div'); w.className = 'gta-chip'; w.id = 'gtaChip';
    w.innerHTML = `<button class="gc-btn" type="button" aria-haspopup="true" title="${esc(me.full_name || me.login)}"><span class="gc-av">${esc(ini)}</span><span class="gc-n">${esc(me.full_name || me.login)}</span><span class="gc-c">▾</span></button>
      <div class="gc-menu" role="menu"><div class="gc-h"><b>${esc(me.full_name || me.login)}</b><span>${esc(me.fonction || me.login)}</span></div>
      <div class="gc-t">Modules</div>${mods.map(m => `<a role="menuitem" class="gc-i ${m.key === current ? 'on' : ''}" href="${m.page}"><span class="gc-d" data-m="${m.key}"></span>${esc(m.title)}<small>${esc(m.sub)}</small></a>`).join('')}
      <div class="gc-sep"></div><a role="menuitem" class="gc-i" href="index.html">Portail${isAdmin() ? ' et administration' : ''}</a><a role="menuitem" class="gc-i" href="index.html?pwd=1">Changer mon mot de passe</a><button role="menuitem" class="gc-i gc-out" type="button">Se déconnecter</button></div>`;
    host.appendChild(w);
    const btn = w.querySelector('.gc-btn');
    btn.onclick = e => { e.stopPropagation(); w.classList.toggle('open'); };
    document.addEventListener('click', e => { if (!w.contains(e.target)) w.classList.remove('open'); });
    w.querySelector('.gc-out').onclick = () => signOut();
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }

  const GTA = window.GTA = {
    env: ENV, MODULES, PERMS, ALL_PERMS, user: null, perms: {}, cfg: null, module: null,
    configured, api, signIn, signOut, loadMe, changePassword, pwdIssues, can, isAdmin,
    getConfig, saveConfig, logEvent, adminUsers, effectiveMode, blank, guard, banner, userChip, session: ss, esc
  };
})();
