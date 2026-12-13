/* ============================================================================
 * PORTAIL GTA — CONNEXION, CHOIX DU MODULE, ADMINISTRATION
 * ----------------------------------------------------------------------------
 * Écrans : connexion → (changement de mot de passe à la première connexion)
 * → accueil avec les modules autorisés → administration (selon les droits).
 * Aucune donnée métier n'est manipulée ici : uniquement les comptes, les droits
 * et la configuration centrale (statut, annonce, sécurité).
 * ========================================================================== */
const P = { view: 'home', atab: 'users', users: [], profiles: [], journal: [], draft: null };
const MODS = () => GTA.MODULES;
const IMG = { iard: 'core/img/logo-iard.png', vie: 'core/img/logo-vie.png' };
const AVAILABLE = { iard: true, sin: true, vie: true };
const qs = new URLSearchParams(location.search);

/* ---------- Démarrage ---------- */
window.addEventListener('DOMContentLoaded', boot);
async function boot() {
  setTimeout(() => { const sp = $('#splash'); if (sp) { sp.classList.add('out'); setTimeout(() => sp.remove(), 600); } }, Math.max(0, 1000 - performance.now()));
  if (location.protocol === 'file:') return GTA.blank('suspendu', null, { title: 'Accès par l\'adresse officielle uniquement', text: 'Cet outil s\'utilise depuis son adresse d\'hébergement.\nUtilisez le lien communiqué par l\'administrateur.', noAdmin: true });
  if (!GTA.configured()) return showSetup();
  if (GTA.session.get()) { try { const me = await GTA.loadMe(); if (!me || me.active === false) GTA.session.del(); } catch (e) { if (!e.offline) GTA.session.del(); } }
  const { cfg } = await GTA.getConfig();
  if (!cfg) return GTA.blank('suspendu', null, { title: 'Service indisponible', text: 'Le service de connexion est injoignable.\nVérifiez votre connexion internet puis actualisez la page.', noAdmin: true });
  GTA.banner(cfg);
  const mode = GTA.effectiveMode(cfg);
  if (GTA.session.get() && GTA.user) return route();
  if (mode !== 'actif' && !qs.get('admin')) return GTA.blank(mode, cfg);
  showLogin();
}
function route() {
  const me = GTA.user, cfg = GTA.cfg || {}, mode = GTA.effectiveMode(cfg);
  if (!me) return showLogin();
  if (me.must_change_pwd) return showPwd(true);
  if (mode !== 'actif' && !GTA.can('adm.statut')) { GTA.blank(mode, cfg); return; }
  if (qs.get('pwd')) { history.replaceState(null, '', 'index.html'); return showPwd(false); }
  showApp();
}

/* ---------- Écran de configuration manquante (première installation) ---------- */
function showSetup() {
  hideAll(); const el = $('#login'); el.classList.remove('hidden');
  $('#lgBox').innerHTML = `<h2>Installation à terminer</h2><div class="sub">Le service de connexion n'est pas encore relié à l'outil.</div>
    <div class="alert warn"><span class="tag">Administrateur</span><div class="m">Renseignez l'adresse du projet Supabase et sa clé publique (« anon ») dans le fichier <b>env.js</b> à la racine du dépôt, puis actualisez la page. Voir le guide de déploiement.</div></div>`;
}

/* ---------- Connexion ---------- */
const REASONS = { session: 'Votre session a expiré : reconnectez-vous.', inactivite: 'Session fermée après une période d\'inactivité.', droits: 'Votre profil ne donne pas accès à ce module.', compte: 'Compte désactivé ou non habilité.', motdepasse: 'Vous devez d\'abord définir votre mot de passe.' };
let fails = 0, blockedUntil = 0;
function showLogin() {
  hideAll(); $('#login').classList.remove('hidden');
  const why = REASONS[qs.get('r')] || (qs.get('admin') ? 'Connexion administrateur : l\'outil est actuellement fermé aux utilisateurs.' : '');
  $('#lgBox').innerHTML = `<h2>Connexion</h2><div class="sub">Saisissez l'identifiant et le mot de passe communiqués par l'administrateur.</div>
    ${why ? `<div class="lg-why">${esc(why)}</div>` : ''}
    <div class="field"><label for="lgId">Identifiant</label><input class="input" id="lgId" autocomplete="username" autocapitalize="none" spellcheck="false"></div>
    <div class="field"><label for="lgPw">Mot de passe</label><div class="pw-wrap"><input class="input" type="password" id="lgPw" autocomplete="current-password"><button type="button" class="pw-eye" data-eye="lgPw" aria-label="Afficher le mot de passe">${ic('eye')}</button></div></div>
    <div class="login-err" id="lgErr"></div>
    <button class="btn primary block" type="submit" id="lgGo">Se connecter</button>
    <div class="login-foot">Mot de passe oublié ? Demandez une réinitialisation à l'administrateur.</div>`;
  wireEyes(); setTimeout(() => $('#lgId').focus(), 60);
  $('#lgBox').onsubmit = async e => {
    e.preventDefault(); const err = $('#lgErr');
    if (Date.now() < blockedUntil) { err.textContent = `Trop de tentatives. Réessayez dans ${Math.ceil((blockedUntil - Date.now()) / 1000)} s.`; return; }
    const id = $('#lgId').value.trim(), pw = $('#lgPw').value;
    if (!id || !pw) { err.textContent = 'Renseignez votre identifiant et votre mot de passe.'; return; }
    err.textContent = ''; const b = $('#lgGo'); b.disabled = true; b.textContent = 'Connexion…';
    try { await GTA.signIn(id, pw); fails = 0; await GTA.getConfig(); history.replaceState(null, '', 'index.html'); route(); }
    catch (x) { fails++; err.textContent = x.message; $('#lgPw').select(); if (fails >= 5) { blockedUntil = Date.now() + 60000; fails = 0; err.textContent = 'Trop de tentatives : connexion suspendue une minute.'; } }
    finally { if ($('#lgGo')) { b.disabled = false; b.textContent = 'Se connecter'; } }
  };
}
function wireEyes() { $$('[data-eye]').forEach(b => b.onclick = () => { const i = $('#' + b.dataset.eye); i.type = i.type === 'password' ? 'text' : 'password'; }); }

/* ---------- Changement de mot de passe (obligatoire à la première connexion) ---------- */
function showPwd(forced) {
  hideAll(); $('#login').classList.remove('hidden');
  $('#lgBox').innerHTML = `<h2>${forced ? 'Bienvenue, ' + esc(first()) : 'Changer mon mot de passe'}</h2>
    <div class="sub">${forced ? 'Pour votre première connexion, choisissez votre mot de passe personnel. Il remplace le mot de passe provisoire.' : 'Choisissez un nouveau mot de passe.'}</div>
    <div class="field"><label for="np1">Nouveau mot de passe</label><div class="pw-wrap"><input class="input" type="password" id="np1" autocomplete="new-password"><button type="button" class="pw-eye" data-eye="np1" aria-label="Afficher">${ic('eye')}</button></div></div>
    <ul class="pw-rules" id="pwRules">${['10 caractères minimum', 'une majuscule', 'une minuscule', 'un chiffre'].map(r => `<li data-r="${r}">${r}</li>`).join('')}</ul>
    <div class="field"><label for="np2">Confirmation</label><input class="input" type="password" id="np2" autocomplete="new-password"></div>
    <div class="login-err" id="lgErr"></div>
    <button class="btn primary block" type="submit" id="npGo">Enregistrer mon mot de passe</button>
    ${forced ? '<div class="login-foot"><a href="#" id="npOut">Se déconnecter</a></div>' : '<div class="login-foot"><a href="index.html">Annuler</a></div>'}`;
  wireEyes();
  const upd = () => { const pb = GTA.pwdIssues($('#np1').value); $$('#pwRules li').forEach(li => li.classList.toggle('ok', !pb.includes(li.dataset.r))); };
  $('#np1').oninput = upd; upd(); setTimeout(() => $('#np1').focus(), 60);
  if ($('#npOut')) $('#npOut').onclick = e => { e.preventDefault(); GTA.signOut(); };
  $('#lgBox').onsubmit = async e => {
    e.preventDefault(); const a = $('#np1').value, b = $('#np2').value, err = $('#lgErr');
    const pb = GTA.pwdIssues(a); if (pb.length) { err.textContent = 'Le mot de passe doit comporter : ' + pb.join(', ') + '.'; return; }
    if (a !== b) { err.textContent = 'La confirmation ne correspond pas.'; return; }
    const bt = $('#npGo'); bt.disabled = true; bt.textContent = 'Enregistrement…';
    try { await GTA.changePassword(a); toast('Mot de passe enregistré.'); showApp(); }
    catch (x) { err.textContent = x.message; bt.disabled = false; bt.textContent = 'Enregistrer mon mot de passe'; }
  };
}
const first = () => ((GTA.user && (GTA.user.full_name || GTA.user.login)) || '').split(/\s+/)[0];

/* ---------- Accueil : modules autorisés ---------- */
function hideAll() { ['#login', '#app'].forEach(s => $(s).classList.add('hidden')); }
function showApp() {
  hideAll(); $('#app').classList.remove('hidden');
  if (!$('#gtaChip')) GTA.userChip($('#tbRight'), null);
  if (!showApp.wired) { showApp.wired = true; wireTheme(); setInterval(async () => { const { cfg } = await GTA.getConfig(); if (cfg) { GTA.banner(cfg); const m = GTA.effectiveMode(cfg); if (m !== 'actif' && !GTA.can('adm.statut')) GTA.blank(m, cfg); } }, 180000); startIdle(); }
  renderSide(); P.view === 'admin' ? vAdmin() : vHome();
  maybeOfferInstall();
}
PWA.changed = offer => { if (!$('#app').classList.contains('hidden')) { renderSide(); if (offer) maybeOfferInstall(); } };
PWA.company = () => 'GTA ASSURANCES · GTA Assurances Vie';
function renderSide() {
  const adm = GTA.isAdmin();
  $('#side').innerHTML = `<div class="grp">Espace de travail</div>
    <button class="nav ${P.view === 'home' ? 'active' : ''}" data-v="home"><span class="nv-ic">${ic('grid')}</span><span class="nv-l">Mes modules</span></button>
    ${adm ? `<div class="grp">Administration</div>${ATABS.filter(t => t.can()).map(t => `<button class="nav ${P.view === 'admin' && P.atab === t.id ? 'active' : ''}" data-a="${t.id}"><span class="nv-ic">${ic(t.i)}</span><span class="nv-l">${t.l}</span></button>`).join('')}` : ''}
    <div class="side-end"><div class="grp res-grp">Aide et formation</div>${resLinks()}${installLink()}
    <div class="side-foot">Plateforme d'analyse GTA v${VERSION}<br>Fichiers traités sur ce poste${sig() ? `<span class="sig">${esc(sig())}</span>` : ''}</div></div>`;
  $$('[data-v]').forEach(b => b.onclick = () => { P.view = b.dataset.v; renderSide(); vHome(); });
  $$('[data-a]').forEach(b => b.onclick = () => { P.view = 'admin'; P.atab = b.dataset.a; renderSide(); vAdmin(); });
}
const sig = () => { const i = ((GTA.cfg || {}).iard || {}).identity || {}; return i.showSignature === false ? '' : (i.signature || 'Conçu par Komi Akée KOLOU'); };
function vHome() {
  const me = GTA.user, mods = MODS().filter(m => GTA.can(m.key + '.acces'));
  const h = new Date().getHours(), hello = h < 18 ? 'Bonjour' : 'Bonsoir';
  $('#main').innerHTML = `
  <section class="imp-hero pt-hero"><div class="ih-txt"><div class="ih-k">Plateforme d'analyse</div><h2>${hello} ${esc(first())}</h2>
    <p>${mods.length ? `Choisissez le module sur lequel vous souhaitez travailler. Vos fichiers restent traités sur ce poste.` : `Votre compte ne donne encore accès à aucun module. L'administrateur doit vous accorder des droits.`}</p></div>
    <div class="pt-me"><span class="pt-av">${esc((me.full_name || me.login).split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase())}</span><div><b>${esc(me.full_name || me.login)}</b><span>${esc(me.fonction || 'Identifiant : ' + me.login)}</span></div></div></section>
  <div class="grid g3 pt-mods">${mods.map(m => modCard(m)).join('') || '<div class="card"><div class="empty"><h3>Aucun module autorisé</h3><p>Contactez l\'administrateur de l\'outil.</p></div></div>'}</div>
  ${GTA.isAdmin() ? `<div class="secure pt-adm"><span class="s-ic">${ic('shield')}</span><div class="s-t"><b>Administration</b><span>Vous disposez de droits d'administration : gestion des comptes, pilotage de l'outil et paramètres des modules, depuis le menu de gauche.</span></div></div>` : ''}`;
  $$('[data-open]').forEach(b => b.onclick = () => { const m = MODS().find(x => x.key === b.dataset.open); if (!AVAILABLE[m.key]) return toast('Ce module sera disponible dans la prochaine version.', true); location.href = m.page; });
}
function modCard(m) {
  const ok = AVAILABLE[m.key], logo = m.key === 'iard' ? IMG.iard : IMG.vie;
  return `<div class="card pt-mod ${ok ? '' : 'soon'}" data-open="${m.key}" tabindex="0" role="button" aria-label="Ouvrir ${esc(m.title)}">
    <div class="pm-top"><span class="nv-ic pm-ic pm-${m.key}">${ic(m.icon)}</span><img src="${logo}" alt="${esc(m.sub)}" class="pm-logo"></div>
    <h3>${esc(m.title)}</h3><div class="pm-sub">${esc(m.sub)}</div><p>${esc(m.desc)}</p>
    <div class="pm-go">${ok ? `<span class="btn primary">${ic('play')}Ouvrir</span>` : '<span class="pill warn">Bientôt disponible</span>'}<span class="pm-rights">${['exports', 'rapport'].filter(a => GTA.can(m.key + '.' + a)).map(a => a === 'exports' ? 'Exports' : 'Rapport').join(' · ') || 'Consultation'}</span></div></div>`;
}

/* ============================================================================
 * ADMINISTRATION
 * ========================================================================== */
const ATABS = [
  { id: 'users', l: 'Utilisateurs', i: 'user', can: () => GTA.can('adm.comptes') },
  { id: 'profiles', l: 'Profils et droits', i: 'shield', can: () => GTA.can('adm.comptes') },
  { id: 'status', l: 'Pilotage de l\'outil', i: 'power', can: () => GTA.can('adm.statut') },
  { id: 'params', l: 'Paramètres des modules', i: 'gear', can: () => ['adm.iard', 'adm.vie', 'adm.sin'].some(GTA.can) },
  { id: 'journal', l: 'Journal', i: 'clock', can: () => GTA.can('adm.journal') }
];
async function vAdmin() {
  const t = ATABS.find(x => x.id === P.atab && x.can()) || ATABS.find(x => x.can()); if (!t) { P.view = 'home'; return vHome(); }
  P.atab = t.id;
  $('#main').innerHTML = `<div class="view-head"><div><h2>${t.l}</h2><p>${({ users: 'Créez les comptes, accordez les droits et réinitialisez les mots de passe.', profiles: 'Modèles de droits appliqués à la création d\'un compte. Chaque compte peut ensuite être ajusté.', status: 'Arrêt, maintenance, annonce et règles de sécurité, appliqués à tous les utilisateurs en moins de 3 minutes.', params: 'Réglages propres à chaque module, partagés par tous ses utilisateurs.', journal: 'Connexions et actions d\'administration.' })[t.id]}</p></div><div class="actions" id="admAct"></div></div><div id="admBody"><div class="card"><div class="empty"><h3>Chargement…</h3></div></div></div>`;
  try { await ({ users: aUsers, profiles: aProfiles, status: aStatus, params: aParams, journal: aJournal })[t.id](); }
  catch (e) { $('#admBody').innerHTML = `<div class="alert crit"><span class="tag">Erreur</span><div class="m">${esc(e.message)}</div></div>`; }
}
async function loadUsers() { P.users = await GTA.api('/rest/v1/app_users?select=*&order=full_name.asc'); return P.users; }
async function loadProfiles() { P.profiles = await GTA.api('/rest/v1/app_profiles?select=*&order=name.asc'); return P.profiles; }
const nPerms = p => GTA.ALL_PERMS.filter(k => p && p[k]).length;
const profName = id => (P.profiles.find(p => p.id === id) || {}).name || '—';

/* ---------- Utilisateurs ---------- */
async function aUsers() {
  await Promise.all([loadUsers(), loadProfiles()]);
  $('#admAct').innerHTML = `<button class="btn primary" id="uNew">${ic('plus')}Nouvel utilisateur</button>`;
  $('#uNew').onclick = () => userForm(null);
  const fmtD = d => d ? new Date(d).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : 'Jamais';
  $('#admBody').innerHTML = `<div class="card"><div class="tbl-wrap"><table class="dt"><thead><tr><th>Utilisateur</th><th>Identifiant</th><th>Profil</th><th>Modules</th><th class="n">Droits</th><th>Statut</th><th>Dernière connexion</th><th></th></tr></thead><tbody>
  ${P.users.map(u => `<tr class="${u.active ? '' : 'u-off'}"><td><b>${esc(u.full_name || '—')}</b><div class="hint" style="margin:0">${esc(u.fonction || '')}</div></td><td><code>${esc(u.login)}</code></td><td>${esc(profName(u.profile_id))}</td>
    <td>${MODS().filter(m => u.perms && u.perms[m.key + '.acces']).map(m => `<span class="pill info" style="margin:1px">${esc(m.title)}</span>`).join('') || '<span class="hint">Aucun</span>'}${GTA.ALL_PERMS.some(k => k.startsWith('adm.') && u.perms && u.perms[k]) ? '<span class="pill warn" style="margin:1px">Admin</span>' : ''}</td>
    <td class="n">${nPerms(u.perms)}</td><td>${!u.active ? '<span class="pill crit">Désactivé</span>' : u.must_change_pwd ? '<span class="pill warn">Mot de passe à définir</span>' : '<span class="pill ok">Actif</span>'}</td><td class="nowrap">${fmtD(u.last_login)}</td>
    <td class="nowrap" style="text-align:right"><button class="btn sm" data-ue="${u.id}">${ic('gear')}Modifier</button> <button class="btn sm ghost" data-ur="${u.id}" title="Réinitialiser le mot de passe">${ic('refresh')}</button> <button class="btn sm ghost danger" data-ud="${u.id}" title="Supprimer">${ic('trash')}</button></td></tr>`).join('') || '<tr><td colspan="8" class="hint">Aucun utilisateur.</td></tr>'}
  </tbody></table></div><div class="tnote">${P.users.length} compte(s). Un compte désactivé ne peut plus se connecter ; ses droits sont conservés.</div></div>`;
  $$('[data-ue]').forEach(b => b.onclick = () => userForm(P.users.find(u => u.id === b.dataset.ue)));
  $$('[data-ur]').forEach(b => b.onclick = () => resetPwd(P.users.find(u => u.id === b.dataset.ur)));
  $$('[data-ud]').forEach(b => b.onclick = () => delUser(P.users.find(u => u.id === b.dataset.ud)));
}
/* Matrice des habilitations : toutes les fonctionnalités, regroupées par module */
function permMatrix(perms, id = 'pm') {
  return `<div class="perm-mx" id="${id}">${GTA.PERMS.map(g => `<div class="pmx-g"><div class="pmx-h"><b>${esc(g.grp)}</b><button type="button" class="btn sm ghost" data-all="${esc(g.grp)}">Tout cocher</button></div>
    ${g.items.map(([k, l, d]) => `<label class="pmx-i"><input type="checkbox" data-perm="${k}" ${perms && perms[k] ? 'checked' : ''}><span class="pmx-box"></span><span class="pmx-t"><b>${esc(l)}</b><small>${esc(d)}</small></span></label>`).join('')}</div>`).join('')}</div>`;
}
function wireMatrix(root) {
  $$('[data-all]', root).forEach(b => b.onclick = () => { const g = GTA.PERMS.find(x => x.grp === b.dataset.all); const boxes = g.items.map(i => $(`[data-perm="${i[0]}"]`, root)); const on = !boxes.every(x => x.checked); boxes.forEach(x => x.checked = on); deps(root); });
  $$('[data-perm]', root).forEach(c => c.onchange = () => deps(root, c));
  deps(root);
}
/* Cohérence : exporter ou préparer le rapport suppose l'accès au module */
function deps(root, changed) {
  for (const m of ['iard', 'vie', 'sin']) {
    const acc = $(`[data-perm="${m}.acces"]`, root); if (!acc) continue;
    const sub = ['exports', 'rapport'].map(a => $(`[data-perm="${m}.${a}"]`, root));
    if (changed && sub.includes(changed) && changed.checked) acc.checked = true;
    if (!acc.checked) sub.forEach(x => { x.checked = false; });
    sub.forEach(x => x.closest('.pmx-i').classList.toggle('dim', !acc.checked));
  }
}
const readMatrix = root => Object.fromEntries(GTA.ALL_PERMS.map(k => [k, !!($(`[data-perm="${k}"]`, root) || {}).checked]));
function genPwd() { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ', a = 'abcdefghijkmnpqrstuvwxyz', d = '23456789', all = A + a + d; const r = n => crypto.getRandomValues(new Uint32Array(n)); const pick = (s, x) => s[x % s.length]; const x = r(12); let p = pick(A, x[0]) + pick(a, x[1]) + pick(d, x[2]); for (let i = 3; i < 12; i++) p += pick(all, x[i]); return p.split('').sort(() => r(1)[0] / 4294967296 - .5).join(''); }
async function userForm(u) {
  const isNew = !u; const prof = P.profiles;
  const html = `<div class="form-grid"><div class="field"><label>Nom et prénom</label><input class="input" id="uf_n" value="${esc(u ? u.full_name : '')}" placeholder="ex. Afi MENSAH"></div>
    <div class="field"><label>Fonction</label><input class="input" id="uf_f" value="${esc(u ? u.fonction : '')}" placeholder="ex. Chargée d'études actuarielles"></div>
    <div class="field"><label>Identifiant de connexion</label><input class="input" id="uf_l" value="${esc(u ? u.login : '')}" ${isNew ? '' : 'disabled'} placeholder="ex. amensah" autocapitalize="none"></div>
    <div class="field"><label>Profil</label><select class="input" id="uf_p"><option value="">— Personnalisé —</option>${prof.map(p => `<option value="${p.id}" ${u && u.profile_id === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></div>
    ${isNew ? `<div class="field" style="grid-column:1/-1"><label>Mot de passe provisoire (à communiquer à l'utilisateur ; il devra le changer à sa première connexion)</label><div class="row"><input class="input" id="uf_pw" value="${genPwd()}" style="max-width:260px;font-family:ui-monospace,Consolas,monospace"><button type="button" class="btn sm" id="uf_gen">${ic('refresh')}Générer</button></div></div>` : `<div class="field"><label>Statut du compte</label><label class="switch"><input type="checkbox" id="uf_a" ${u.active ? 'checked' : ''}><span></span>Compte actif</label></div>`}</div>
    <div class="pmx-title">Habilitations <span class="hint">Choisissez un profil pour pré-cocher les droits, puis ajustez si nécessaire.</span></div>${permMatrix(u ? u.perms : {})}`;
  const res = await modal(isNew ? 'Nouvel utilisateur' : 'Modifier ' + (u.full_name || u.login), html, [{ l: 'Annuler' }, { l: isNew ? 'Créer le compte' : 'Enregistrer', cls: 'primary', v: root => ({ full_name: $('#uf_n', root).value.trim(), fonction: $('#uf_f', root).value.trim(), login: $('#uf_l', root).value.trim().toLowerCase(), profile_id: $('#uf_p', root).value || null, perms: readMatrix(root), password: isNew ? $('#uf_pw', root).value : undefined, active: isNew ? true : $('#uf_a', root).checked }) }], root => {
    wireMatrix(root);
    $('.modal', root).classList.add('wide');
    $('#uf_p', root).onchange = e => { const p = prof.find(x => x.id === e.target.value); if (p) { GTA.ALL_PERMS.forEach(k => { const c = $(`[data-perm="${k}"]`, root); if (c) c.checked = !!p.perms[k]; }); deps(root); } };
    if ($('#uf_gen', root)) $('#uf_gen', root).onclick = () => { $('#uf_pw', root).value = genPwd(); };
  });
  if (!res) return;
  if (!res.full_name) return toast('Indiquez le nom de l\'utilisateur.', true);
  if (isNew && !/^[a-z0-9._@-]{3,60}$/.test(res.login)) return toast('Identifiant : 3 caractères minimum, lettres sans accent, chiffres, point ou tiret.', true);
  if (isNew && GTA.pwdIssues(res.password).length) return toast('Mot de passe provisoire trop faible : ' + GTA.pwdIssues(res.password).join(', ') + '.', true);
  if (!isNew && u.id === GTA.user.id && !res.perms['adm.comptes']) return toast('Vous ne pouvez pas retirer votre propre droit « Gérer les comptes ».', true);
  if (!isNew && u.id === GTA.user.id && !res.active) return toast('Vous ne pouvez pas désactiver votre propre compte.', true);
  busy(true, isNew ? 'Création du compte…' : 'Enregistrement…');
  try {
    if (isNew) await GTA.adminUsers('create', res); else await GTA.adminUsers('update', Object.assign({ id: u.id }, res));
    busy(false);
    if (isNew) await modal('Compte créé', `<p>Le compte de <b>${esc(res.full_name)}</b> est créé. Communiquez-lui ces informations par un canal sûr :</p>
      <div class="cred"><div><span>Adresse de l'outil</span><b>${esc(location.origin + location.pathname.replace(/index\.html$/, ''))}</b></div><div><span>Identifiant</span><b>${esc(res.login)}</b></div><div><span>Mot de passe provisoire</span><b>${esc(res.password)}</b></div></div>
      <p class="hint">Ce mot de passe ne sera plus affiché. L'utilisateur devra le changer à sa première connexion.</p>`, [{ l: 'Copier', v: 'copy' }, { l: 'Terminé', cls: 'primary' }]).then(v => { if (v === 'copy') { navigator.clipboard?.writeText(`Adresse : ${location.origin + location.pathname.replace(/index\.html$/, '')}\nIdentifiant : ${res.login}\nMot de passe provisoire : ${res.password}`); toast('Informations copiées.'); } });
    else toast('Compte mis à jour. Les droits s\'appliquent à la prochaine ouverture d\'un module (3 minutes au plus).');
    vAdmin();
  } catch (e) { busy(false); modal('Opération impossible', `<p>${esc(e.message)}</p>`); }
}
async function resetPwd(u) {
  const pw = genPwd();
  const ok = await modal('Réinitialiser le mot de passe', `<p>Un nouveau mot de passe provisoire sera attribué à <b>${esc(u.full_name || u.login)}</b>, qui devra le changer à sa prochaine connexion.</p><div class="field"><label>Mot de passe provisoire</label><input class="input" id="rp" value="${pw}" style="font-family:ui-monospace,Consolas,monospace;max-width:260px"></div>`, [{ l: 'Annuler' }, { l: 'Réinitialiser', cls: 'primary', v: root => $('#rp', root).value }]);
  if (!ok) return;
  if (GTA.pwdIssues(ok).length) return toast('Mot de passe trop faible : ' + GTA.pwdIssues(ok).join(', ') + '.', true);
  busy(true, 'Réinitialisation…');
  try { await GTA.adminUsers('reset_password', { id: u.id, password: ok }); busy(false); modal('Mot de passe réinitialisé', `<div class="cred"><div><span>Identifiant</span><b>${esc(u.login)}</b></div><div><span>Mot de passe provisoire</span><b>${esc(ok)}</b></div></div><p class="hint">À communiquer par un canal sûr. Il ne sera plus affiché.</p>`); vAdmin(); }
  catch (e) { busy(false); modal('Opération impossible', `<p>${esc(e.message)}</p>`); }
}
async function delUser(u) {
  if (u.id === GTA.user.id) return toast('Vous ne pouvez pas supprimer votre propre compte.', true);
  const ok = await modal('Supprimer le compte', `<p>Supprimer définitivement le compte de <b>${esc(u.full_name || u.login)}</b> ? Pour une absence temporaire, préférez « Désactiver » dans la fiche du compte.</p>`, [{ l: 'Annuler' }, { l: 'Supprimer', cls: 'primary danger', v: true }]);
  if (!ok) return;
  busy(true, 'Suppression…');
  try { await GTA.adminUsers('delete', { id: u.id }); busy(false); toast('Compte supprimé.'); vAdmin(); } catch (e) { busy(false); modal('Opération impossible', `<p>${esc(e.message)}</p>`); }
}

/* ---------- Profils (modèles de droits) ---------- */
async function aProfiles() {
  await Promise.all([loadProfiles(), loadUsers()]);
  $('#admAct').innerHTML = `<button class="btn primary" id="pNew">${ic('plus')}Nouveau profil</button>`;
  $('#pNew').onclick = () => profileForm(null);
  $('#admBody').innerHTML = `<div class="grid g3">${P.profiles.map(p => `<div class="card pf-card"><div class="card-h"><h3>${esc(p.name)}</h3><span class="pill info" style="margin-left:auto">${P.users.filter(u => u.profile_id === p.id).length} compte(s)</span></div><div class="card-b">
    <p class="hint" style="margin-top:0">${esc(p.description || '')}</p>
    ${GTA.PERMS.map(g => { const on = g.items.filter(i => p.perms[i[0]]); return on.length ? `<div class="pf-g"><b>${esc(g.grp)}</b>${on.map(i => `<span>${esc(i[1])}</span>`).join('')}</div>` : ''; }).join('') || '<div class="hint">Aucun droit.</div>'}
    <div class="row" style="margin-top:12px"><button class="btn sm" data-pe="${p.id}">${ic('gear')}Modifier</button><button class="btn sm ghost danger" data-pd="${p.id}">${ic('trash')}Supprimer</button></div></div></div>`).join('')}</div>
    <div class="tnote">Modifier un profil ne change pas les droits des comptes déjà créés : le profil sert de modèle à la création et lors d'un changement de profil.</div>`;
  $$('[data-pe]').forEach(b => b.onclick = () => profileForm(P.profiles.find(p => p.id === b.dataset.pe)));
  $$('[data-pd]').forEach(b => b.onclick = async () => { const p = P.profiles.find(x => x.id === b.dataset.pd); if (!(await modal('Supprimer le profil', `<p>Supprimer le profil « ${esc(p.name)} » ? Les comptes qui l'utilisent conservent leurs droits.</p>`, [{ l: 'Annuler' }, { l: 'Supprimer', cls: 'primary', v: true }]))) return; try { await GTA.api(`/rest/v1/app_profiles?id=eq.${p.id}`, { method: 'DELETE' }); GTA.logEvent('profil_supprime', p.name); vAdmin(); } catch (e) { toast(e.message, true); } });
}
async function profileForm(p) {
  const res = await modal(p ? 'Modifier le profil' : 'Nouveau profil', `<div class="form-grid"><div class="field"><label>Nom du profil</label><input class="input" id="pf_n" value="${esc(p ? p.name : '')}" placeholder="ex. Analyste Vie"></div><div class="field"><label>Description</label><input class="input" id="pf_d" value="${esc(p ? p.description : '')}"></div></div><div class="pmx-title">Droits du profil</div>${permMatrix(p ? p.perms : {})}`,
    [{ l: 'Annuler' }, { l: 'Enregistrer', cls: 'primary', v: root => ({ name: $('#pf_n', root).value.trim(), description: $('#pf_d', root).value.trim(), perms: readMatrix(root) }) }], root => { wireMatrix(root); $('.modal', root).classList.add('wide'); });
  if (!res) return; if (!res.name) return toast('Indiquez le nom du profil.', true);
  try {
    if (p) await GTA.api(`/rest/v1/app_profiles?id=eq.${p.id}`, { method: 'PATCH', body: res, headers: { Prefer: 'return=minimal' } });
    else await GTA.api('/rest/v1/app_profiles', { method: 'POST', body: res, headers: { Prefer: 'return=minimal' } });
    GTA.logEvent(p ? 'profil_modifie' : 'profil_cree', res.name); toast('Profil enregistré.'); vAdmin();
  } catch (e) { modal('Enregistrement impossible', `<p>${esc(e.message)}</p>`); }
}

/* ---------- Pilotage : statut, annonce, sécurité ---------- */
async function aStatus() {
  await GTA.getConfig(); const c = GTA.cfg || {};
  const st = P.draft = { status: Object.assign({ mode: 'actif', from: '', reprise: '', suspendu: {}, maintenance: {} }, c.status || {}), banner: Object.assign({ active: false, text: '', level: 'info' }, c.banner || {}), security: Object.assign({ inactivity: 30 }, c.security || {}) };
  ['suspendu', 'maintenance'].forEach(m => { st.status[m] = Object.assign({ title: '', text: '' }, st.status[m] || {}); });
  const mode = st.status.mode;
  $('#admAct').innerHTML = `<button class="btn" id="sPrev">${ic('eye')}Aperçu de la page blanche</button><button class="btn primary" id="sSave">${ic('save')}Enregistrer</button>`;
  $('#admBody').innerHTML = `<div class="adm-grid">
  <div class="card"><div class="card-h"><h3>État de l'outil pour tous les utilisateurs</h3></div><div class="card-b">
    ${[['actif', 'Actif', 'L\'outil fonctionne normalement.'], ['maintenance', 'Maintenance', 'Page blanche avec le message de maintenance.'], ['suspendu', 'Suspendu', 'Page blanche : l\'outil est arrêté pour tous les utilisateurs.']].map(([v, l, d]) => `<label class="radio-card ${mode === v ? 'on' : ''} m-${v}"><input type="radio" name="smode" value="${v}" ${mode === v ? 'checked' : ''}><b>${l}</b><span>${d}</span></label>`).join('')}
    <div class="form-grid" style="margin-top:12px"><div class="field"><label>À partir du (facultatif)</label><input class="input" type="datetime-local" id="s_from" value="${esc(st.status.from || '')}"></div><div class="field"><label>Reprise annoncée</label><input class="input" type="datetime-local" id="s_rep" value="${esc(st.status.reprise || '')}"></div></div>
    <div class="hint">Les comptes ayant le droit « Piloter l'outil » continuent d'y accéder pour vérifier les modules.</div></div></div>
  <div class="card"><div class="card-h"><h3>Messages de la page blanche</h3></div><div class="card-b">
    <div class="field"><label>Titre — suspension</label><input class="input" id="s_st" value="${esc(st.status.suspendu.title)}" placeholder="Service momentanément indisponible"></div>
    <div class="field"><label>Texte — suspension</label><textarea class="input" rows="3" id="s_sx" placeholder="L'outil est temporairement suspendu…">${esc(st.status.suspendu.text)}</textarea></div>
    <div class="field"><label>Titre — maintenance</label><input class="input" id="s_mt" value="${esc(st.status.maintenance.title)}" placeholder="Maintenance en cours"></div>
    <div class="field"><label>Texte — maintenance</label><textarea class="input" rows="3" id="s_mx" placeholder="L'outil est en cours de mise à jour…">${esc(st.status.maintenance.text)}</textarea></div></div></div>
  <div class="card"><div class="card-h"><h3>Annonce</h3></div><div class="card-b">
    <label class="switch"><input type="checkbox" id="b_on" ${st.banner.active ? 'checked' : ''}><span></span>Afficher un bandeau à tous les utilisateurs</label>
    <div class="field" style="margin-top:12px"><label>Message</label><textarea class="input" rows="2" id="b_tx" placeholder="ex. Budget révisé disponible à partir du 15 décembre.">${esc(st.banner.text)}</textarea></div>
    <div class="field"><label>Style</label><select class="input" id="b_lv">${[['info', 'Information'], ['warn', 'Avertissement'], ['ok', 'Bonne nouvelle']].map(([v, l]) => `<option value="${v}" ${st.banner.level === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div></div>
  <div class="card"><div class="card-h"><h3>Sécurité des sessions</h3></div><div class="card-b">
    <div class="field"><label>Déconnexion automatique après inactivité (minutes)</label><input class="input" id="sec_in" value="${esc(st.security.inactivity)}" style="max-width:140px"></div>
    <p class="hint">Les mots de passe comportent au moins 10 caractères, une majuscule, une minuscule et un chiffre. Fermer l'onglet déconnecte l'utilisateur.</p></div></div></div>`;
  $$('input[name="smode"]').forEach(r => r.onchange = () => { $$('.radio-card').forEach(c => c.classList.toggle('on', c.querySelector('input').checked)); });
  const read = () => ({
    status: { mode: $('input[name="smode"]:checked').value, from: $('#s_from').value, reprise: $('#s_rep').value, suspendu: { title: $('#s_st').value.trim(), text: $('#s_sx').value.trim() }, maintenance: { title: $('#s_mt').value.trim(), text: $('#s_mx').value.trim() } },
    banner: { active: $('#b_on').checked, text: $('#b_tx').value.trim(), level: $('#b_lv').value },
    security: { inactivity: Math.max(5, Math.min(240, parseInt($('#sec_in').value, 10) || 30)) }
  });
  $('#sPrev').onclick = () => { const d = read(); const m = d.status.mode === 'actif' ? 'suspendu' : d.status.mode; GTA.blank(m, { status: d.status }, { noAdmin: true, preview: true }); const b = $('#gtaBlank'); const x = document.createElement('button'); x.className = 'btn primary gb-close'; x.textContent = 'Fermer l\'aperçu'; x.onclick = () => { b.remove(); document.body.classList.remove('gta-blanked'); }; b.querySelector('.gb-in').appendChild(x); };
  $('#sSave').onclick = async () => {
    const d = read(); const off = d.status.mode !== 'actif';
    const ok = await modal('Enregistrer', `<p>${off ? `<b>L'outil sera ${d.status.mode === 'maintenance' ? 'en maintenance' : 'suspendu'} pour tous les utilisateurs</b>${d.status.from ? ' à partir du ' + esc(new Date(d.status.from).toLocaleString('fr-FR')) : ''}.` : 'L\'outil restera actif pour tous les utilisateurs.'}</p><p class="hint">Les postes appliquent le changement en moins de 3 minutes.</p>`, [{ l: 'Annuler' }, { l: 'Enregistrer', cls: 'primary', v: true }]);
    if (!ok) return;
    busy(true, 'Enregistrement…');
    try { await GTA.saveConfig('status', d.status, 'Statut : ' + d.status.mode); await GTA.saveConfig('banner', d.banner, 'Annonce ' + (d.banner.active ? 'affichée' : 'masquée')); await GTA.saveConfig('security', d.security, 'Sécurité'); busy(false); GTA.banner(GTA.cfg); toast('Enregistré : appliqué sur tous les postes en moins de 3 minutes.'); }
    catch (e) { busy(false); modal('Enregistrement impossible', `<p>${esc(e.message)}</p>`); }
  };
}

/* ---------- Paramètres des modules ---------- */
async function aParams() {
  const L = [['iard', 'adm.iard', 'Identité (logo, société), référentiel des points de vente et courtiers, branches, règles de calcul et seuils.'], ['vie', 'adm.vie', 'Correspondance entre catégories et lignes de produits, définition du net après régularisation, seuils.'], ['sin', 'adm.sin', 'Segmentation de la base, tranches d\'ancienneté, seuils d\'alerte, informations du rapport.']];
  $('#admBody').innerHTML = `<div class="grid g3">${L.filter(([, p]) => GTA.can(p)).map(([k, , d]) => { const m = MODS().find(x => x.key === k); return `<div class="card pt-mod" ${AVAILABLE[k] ? `data-param="${k}"` : ''} tabindex="0"><div class="pm-top"><span class="nv-ic pm-ic pm-${k}">${ic('gear')}</span><img src="${k === 'iard' ? IMG.iard : IMG.vie}" class="pm-logo" alt=""></div><h3>${esc(m.title)}</h3><div class="pm-sub">${esc(m.sub)}</div><p>${esc(d)}</p><div class="pm-go">${AVAILABLE[k] ? `<span class="btn primary">${ic('gear')}Ouvrir les paramètres</span>` : '<span class="pill warn">Bientôt disponible</span>'}</div></div>`; }).join('')}</div>
    <div class="tnote">Les paramètres s'ouvrent dans le module concerné : vous pouvez y vérifier immédiatement leur effet sur les analyses.</div>`;
  $$('[data-param]').forEach(c => c.onclick = () => { const m = MODS().find(x => x.key === c.dataset.param); location.href = m.page + '#parametres'; });
}

/* ---------- Journal ---------- */
async function aJournal() {
  const rows = await GTA.api('/rest/v1/app_journal?select=*&order=at.desc&limit=300');
  const L = { connexion: 'Connexion', mot_de_passe_change: 'Mot de passe défini', compte_cree: 'Compte créé', compte_modifie: 'Compte modifié', mot_de_passe_reinitialise: 'Mot de passe réinitialisé', compte_supprime: 'Compte supprimé', compte_desactive: 'Compte désactivé', compte_active: 'Compte réactivé', config: 'Configuration modifiée', profil_cree: 'Profil créé', profil_modifie: 'Profil modifié', profil_supprime: 'Profil supprimé' };
  $('#admAct').innerHTML = `<input class="input" id="jQ" placeholder="Filtrer (utilisateur, action…)" style="width:260px">`;
  const draw = q => { const f = rows.filter(r => !q || nk(`${r.login} ${L[r.action] || r.action} ${r.detail}`).includes(nk(q)));
    $('#admBody').innerHTML = `<div class="card"><div class="tbl-wrap" style="max-height:calc(100vh - 260px)"><table class="dt"><thead><tr><th>Date</th><th>Utilisateur</th><th>Action</th><th>Détail</th></tr></thead><tbody>${f.map(r => `<tr><td class="nowrap">${new Date(r.at).toLocaleString('fr-FR')}</td><td>${esc(r.login || '—')}</td><td>${esc(L[r.action] || r.action)}</td><td>${esc(r.detail || '')}</td></tr>`).join('') || '<tr><td colspan="4" class="hint">Aucune entrée.</td></tr>'}</tbody></table></div><div class="tnote">300 dernières entrées. Le journal ne contient aucune donnée métier.</div></div>`; };
  draw(''); $('#jQ').oninput = e => draw(e.target.value);
}

/* ---------- Thème, inactivité, documents d'aide ---------- */
function wireTheme() {
  const b = $('#themeBtn'); $('.th-sun', b).innerHTML = ic('sun'); $('.th-moon', b).innerHTML = ic('moon');
  b.onclick = () => { const r = document.documentElement, d = !r.classList.contains('dark'); r.classList.add('theming'); r.classList.toggle('dark', d); store.set('theme', d ? 'dark' : 'light'); setTimeout(() => r.classList.remove('theming'), 450); };
}
function startIdle() {
  let last = Date.now(); ['mousemove', 'keydown', 'click', 'scroll'].forEach(ev => window.addEventListener(ev, () => last = Date.now(), { passive: true }));
  setInterval(() => { const min = +(((GTA.cfg || {}).security || {}).inactivity || 30); if (Date.now() - last > min * 60000) { GTA.session.del(); location.replace('index.html?r=inactivite'); } }, 20000);
}
const RES = { guide: { t: 'Guide utilisateur', f: 'PDF', i: 'book', c: 'r-pdf' }, slides: { t: 'Support de formation', f: 'PowerPoint', i: 'slides', c: 'r-ppt' } };
const resName = k => Object.assign({ guide: 'GUIDE UTILISATEUR.pdf', slides: "SLIDE DE PRISE EN MAIN DE L'OUTIL.pptx" }, (GTA.cfg || {}).resources || {})[k];
function resLinks() { return Object.entries(RES).map(([k, r]) => `<a class="nav res" href="${encodeURI(resName(k))}" data-res="${k}"><span class="nv-ic ${r.c}">${ic(r.i)}</span><span class="nv-l"><b>${r.t}</b><small>${r.f} · télécharger</small></span><span class="r-dl">${ic('download')}</span></a>`).join(''); }
document.addEventListener('click', async e => {
  const a = e.target.closest('a[data-res]'); if (!a) return; e.preventDefault();
  const name = resName(a.dataset.res), url = encodeURI(name);
  try { const r = await fetch(url, { method: 'HEAD', cache: 'no-store' }); if (!r.ok) throw 0; const t = document.createElement('a'); t.href = url; t.download = name; document.body.appendChild(t); t.click(); t.remove(); toast('Téléchargement : ' + name); }
  catch (_) { toast(`Le document « ${name} » n'est pas encore disponible.`, true); }
});
