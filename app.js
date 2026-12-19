/* Sahtek · صحتك — on mange quoi avec ce qu'on a ? */
(function () {
'use strict';
const D = window.SAHTEK, KEY = 'sahtek:v1';
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[ًٌٍَُِّْ]/g, '').trim();

let S;
try { S = Object.assign({ lang: 'fr', have: [], unknown: [], plac: null, filter: 'all', favs: [], shop: [] }, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = { lang: 'fr', have: [], unknown: [], plac: null, filter: 'all', favs: [], shop: [] }; }
if (!Array.isArray(S.plac)) S.plac = ['semoule', 'riz', 'pates', 'concentre', 'oignon', 'ail'];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const L = () => (S.lang === 'ar' ? 'ar' : 'fr');
const li = L => (L === 'ar' ? 1 : 0);

const ING = {}; const SYN = [];
D.ING.forEach(([k, fr, ar, syn, g]) => { ING[k] = { k, fr, ar, g }; [fr, ar].concat(syn.split(',')).forEach(w => { const n = norm(w); if (n) SYN.push([n, k]); }); });
SYN.sort((a, b) => b[0].length - a[0].length);
const iname = k => ING[k] ? ING[k][L()] : k;
const findIng = txt => { const n = norm(txt); if (!n) return null; const exact = SYN.find(([w]) => w === n); if (exact) return exact[1]; const part = SYN.find(([w]) => w.length > 2 && (n.includes(w) || (n.length > 2 && w.startsWith(n)))); return part ? part[1] : null; };

const T = {
  fr: { hello: 'Salam ! Dis-moi ce que t\'as sous la main', title: 'On mange quoi ?', photo: 'Je prends en photo mon frigo', soon: 'Bientôt', photoSoon: 'La photo du frigo arrive bientôt. En attendant, écris tes ingrédients juste en dessous.', or: 'ou j\'écris ce que j\'ai', ph: 'Tomates, œufs, poulet…', add: 'Ajouter', none: 'Ajoute ce que tu as au frigo : l\'appli trouve les plats pour toi.', clear: 'Tout effacer', unknownTip: 'Ingrédient pas encore connu de l\'appli', placard: 'Dans mon placard', placardSub: 'Touche ce que tu as toujours', go: 'Je cuisine quoi ?', idea: 'IDÉE DU MOMENT', youHave: 'Tu as tout', missing: 'Il te manque : {x}', min: 'min', found: '{n} recettes pour toi', foundNone: 'Ajoute quelques ingrédients pour voir les recettes possibles.', all: 'Toutes', quick: 'Rapide', maghreb: 'Maghreb', veg: 'Sans viande', world: 'Ailleurs', back: 'Retour', time: 'Temps', serv: 'Portions', level: 'Niveau', lv: ['', 'Facile', 'Moyen', 'Pour les pros'], for4: '4 pers.', ingredients: 'Ingrédients', steps: 'Étapes', have: 'Tu as', toBuy: 'À acheter', opt: 'facultatif', addShop: 'Ajouter ce qu\'il manque aux courses', addedShop: 'Ajouté à ta liste de courses', favAdd: 'Ajouter aux favoris', favRem: 'Retirer des favoris', home: 'Mon frigo', recipes: 'Recettes', favs: 'Favoris', shop: 'Courses', noFav: 'Touche le cœur sur une recette pour la retrouver ici.', noShop: 'Ta liste est vide. Depuis une recette, ajoute ce qu\'il te manque.', share: 'Partager la liste', clearDone: 'Retirer ce qui est coché', photoBy: 'Photo', bon: 'Sahtek ! Bon appétit', cc: { TN: 'Tunisie', DZ: 'Algérie', MA: 'Maroc', LB: 'Liban', EG: 'Égypte', SN: 'Sénégal', FR: 'France', ALL: 'Partout' }, shopTitle: 'Liste de courses Sahtek' },
  ar: { hello: 'سلام! قلّي شنوة عندك', title: 'شنوة ناكلو؟', photo: 'نصوّر الفريجيدار', soon: 'قريباً', photoSoon: 'تصوير الفريجيدار جاي قريباً. توا اكتب المكونات تحت.', or: 'ولا نكتب شنوة عندي', ph: 'طماطم، بيض، دجاج…', add: 'أضف', none: 'أضف شنوة عندك في الفريجيدار: التطبيق يلقالك الماكلة.', clear: 'امسح الكل', unknownTip: 'مكوّن ما يعرفوش التطبيق بعد', placard: 'في الدولاب', placardSub: 'اضغط على اللي ديما عندك', go: 'شنوة نطيّب؟', idea: 'فكرة اليوم', youHave: 'عندك كل شيء', missing: 'ينقصك: {x}', min: 'دق', found: '{n} وصفة ليك', foundNone: 'أضف بعض المكونات باش تشوف الوصفات.', all: 'الكل', quick: 'سريع', maghreb: 'مغاربي', veg: 'بدون لحم', world: 'من بعيد', back: 'رجوع', time: 'الوقت', serv: 'الأشخاص', level: 'المستوى', lv: ['', 'ساهل', 'متوسط', 'للمحترفين'], for4: '4 أشخاص', ingredients: 'المكونات', steps: 'الطريقة', have: 'عندك', toBuy: 'للشراء', opt: 'اختياري', addShop: 'أضف الناقص لقائمة الشراء', addedShop: 'تمت الإضافة لقائمة الشراء', favAdd: 'أضف للمفضلة', favRem: 'نحّي من المفضلة', home: 'الفريجيدار', recipes: 'الوصفات', favs: 'المفضلة', shop: 'الشراء', noFav: 'اضغط على القلب في وصفة باش تلقاها هنا.', noShop: 'القائمة فارغة. من الوصفة أضف اللي ناقصك.', share: 'شارك القائمة', clearDone: 'نحّي اللي تشرى', photoBy: 'صورة', bon: 'صحتك! بالهناء والشفاء', cc: { TN: 'تونس', DZ: 'الجزائر', MA: 'المغرب', LB: 'لبنان', EG: 'مصر', SN: 'السنغال', FR: 'فرنسا', ALL: 'في كل مكان' }, shopTitle: 'قائمة الشراء - صحتك' }
};
const t = (k, v) => { let s = T[L()][k] != null ? T[L()][k] : T.fr[k]; if (typeof s === 'string' && v) s = s.replace(/\{(\w+)\}/g, (m, x) => v[x] != null ? v[x] : m); return s; };

const I = { cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', back: '<path d="M15 6l-6 6 6 6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', heart: '<path d="M12 21s-7-4.5-9.3-9A5.3 5.3 0 0112 6a5.3 5.3 0 019.3 6C19 16.5 12 21 12 21z"/>', fridge: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M5 10h14M9 6v2M9 13v3"/>', bowl: '<path d="M3 13h18a8 8 0 01-18 0zM12 5v3M8 6l1 2M16 6l-1 2"/>', bm: '<path d="M6 4h12v17l-6-4-6 4z"/>', list: '<path d="M4 6h16M4 12h16M4 18h10"/>', share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>', pot: '<path d="M4 10h16v6a4 4 0 01-4 4H8a4 4 0 01-4-4zM2 10h20M9 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2"/>' };
const ic = (n, s = 22, c = 'currentColor', w = 2.2, f = 'none') => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;
const img = (r, cls) => r.img ? `<img src="${esc(r.img)}" alt="${esc(r.n[li(L())])}" loading="lazy"${cls ? ` class="${cls}"` : ''}>` : `<span class="ph${cls ? ' ' + cls : ''}">${ic('pot', 32, '#3B1F14')}</span>`;

/* correspondance */
const haveSet = () => new Set(S.have.concat(S.plac));
function match(r) {
  const h = haveSet();
  const req = r.i.filter(x => !x[3]);
  const miss = req.filter(x => !h.has(x[0])).map(x => x[0]);
  const optHave = r.i.filter(x => x[3] && h.has(x[0])).length;
  const usesTyped = r.i.filter(x => S.have.includes(x[0])).length;
  return { miss, score: (req.length - miss.length) / req.length, optHave, usesTyped };
}
const MAG = ['TN', 'DZ', 'MA'];
function results() {
  return D.R.map(r => Object.assign({ r }, match(r)))
    .filter(x => {
      if (S.filter === 'quick' && x.r.t > 30) return false;
      if (S.filter === 'maghreb' && !MAG.includes(x.r.cc)) return false;
      if (S.filter === 'veg' && !x.r.veg) return false;
      if (S.filter === 'world' && (MAG.includes(x.r.cc) || x.r.cc === 'ALL')) return false;
      return true;
    })
    .sort((a, b) => a.miss.length - b.miss.length || b.usesTyped - a.usesTyped || b.optHave - a.optHave || a.r.t - b.r.t);
}
const mtxt = x => x.miss.length ? t('missing', { x: x.miss.map(iname).join(', ') }) : t('youHave');

/* écrans */
function vHome() {
  const best = S.have.length ? results().find(x => x.usesTyped > 0) : null;
  const idea = best ? best.r : D.R[new Date().getDate() % 6];
  const ideaM = match(idea);
  const typedK = S.have.map(k => ({ k, n: iname(k) })), unk = S.unknown;
  const sugg = ['tomate', 'oeuf', 'poulet', 'pdt', 'poivron', 'thon', 'fromage', 'carotte', 'viandehachee', 'lentille', 'citron', 'merguez'].filter(k => !S.have.includes(k)).slice(0, 6);
  return `<div class="hero"><img class="bg" src="https://images.pexels.com/photos/4252152/pexels-photo-4252152.jpeg?auto=compress&cs=tinysrgb&w=900" alt=""><div class="ov"></div>
    <div class="top"><div class="logo"><b>Sahtek</b><span>صحتك</span></div><button type="button" class="langbtn" data-lang="${L() === 'ar' ? 'fr' : 'ar'}" aria-label="${L() === 'ar' ? 'Français' : 'العربية'}">${L() === 'ar' ? 'FR' : 'ع'}</button></div>
    <p class="hsub">${esc(t('hello'))}</p><h1 class="htitle h">${esc(t('title'))}</h1></div>
  <div class="card pull">
    <button type="button" class="photo" id="photoBtn">${ic('cam', 24, '#3B1F14')}${esc(t('photo'))}<span class="soon">${esc(t('soon'))}</span></button>
    <p class="or">${esc(t('or'))}</p>
    <form class="search" id="addForm"><label class="sr" for="ingIn">${esc(t('ph'))}</label><input id="ingIn" type="text" autocomplete="off" placeholder="${esc(t('ph'))}" maxlength="40" enterkeyhint="done"><button class="addb" type="submit" aria-label="${esc(t('add'))}">${ic('plus', 20, '#fff', 2.6)}</button></form>
    <div class="sugg">${sugg.map(k => `<button type="button" data-sugg="${k}">+ ${esc(iname(k))}</button>`).join('')}</div>
    ${typedK.length || unk.length ? `<div class="chips">${typedK.map(x => `<button type="button" class="chip" data-rm="${x.k}" aria-label="${esc(x.n)} ×">${esc(x.n)} ${ic('x', 14, '#fff', 2.6)}</button>`).join('')}${unk.map((u, i) => `<button type="button" class="chip unk" data-rmu="${i}" title="${esc(t('unknownTip'))}">${esc(u)} ${ic('x', 14, '#fff', 2.6)}</button>`).join('')}</div><p class="empty" style="margin-top:10px"><button type="button" id="clearBtn" style="border:0;background:none;color:var(--terraD);font-weight:800;text-decoration:underline;min-height:36px">${esc(t('clear'))}</button></p>` : `<p class="empty">${esc(t('none'))}</p>`}
  </div>
  <div class="wrap">
    <div class="sec"><h2 class="h">${esc(t('placard'))}</h2><span class="meta">${esc(t('placardSub'))}</span></div>
    <div class="plac">${D.PLACARD.map(k => `<button type="button" data-plac="${k}" aria-pressed="${S.plac.includes(k)}">${esc(iname(k))}</button>`).join('')}</div>
    <div style="margin-top:18px"><a class="idea" href="#/r/${idea.id}">${img(idea)}<span style="flex:1"><span class="k">${esc(t('idea'))}</span><b class="h" style="display:block;font-size:20px;line-height:1.15">${esc(idea.n[li(L())])}</b><span style="font-size:13px;color:#EBD3BE">${esc(mtxt(ideaM))} · ${idea.t} ${esc(t('min'))}</span></span></a></div>
    <div style="margin-top:16px"><a class="go" href="#/recettes">${esc(t('go'))}${ic('arrow', 22, '#fff', 2.6)}</a></div>
    <p class="empty" style="margin-top:18px"><a href="/privacy.html">${L() === 'ar' ? 'الخصوصية' : 'Confidentialité'}</a> · trkcontact.app@gmail.com</p>
  </div>`;
}

function vRecettes() {
  const res = results();
  const shown = S.have.length ? res : res;
  const fl = [['all', t('all')], ['quick', t('quick')], ['maghreb', t('maghreb')], ['veg', t('veg')], ['world', t('world')]];
  const first = shown[0];
  return `<div class="pagehead"><a class="back" href="#/" aria-label="${esc(t('back'))}">${ic('back', 20)}</a><div><h1 class="h">${esc(t('found', { n: shown.length }))}</h1><span class="meta">${esc(S.have.length ? S.have.map(iname).join(', ') : t('foundNone'))}</span></div></div>
  <div class="filters" role="group">${fl.map(([k, l]) => `<button type="button" data-filter="${k}" aria-pressed="${S.filter === k}">${esc(l)}</button>`).join('')}</div>
  <div class="list">${shown.map((x, i) => i === 0 ? `<a class="big" href="#/r/${x.r.id}"><div class="im">${img(x.r)}${!x.miss.length ? `<span class="badge">${esc(t('youHave'))}</span>` : ''}</div><div class="tx"><b class="h">${esc(x.r.n[li(L())])}</b><span style="font-size:13px;font-weight:700;color:#FFE2CC">${x.r.t} ${esc(t('min'))} · ${esc(t('lv')[x.r.lv])} · ${esc(t('cc')[x.r.cc])}${x.miss.length ? ' · ' + esc(mtxt(x)) : ''}</span></div></a>` : `<a class="row" href="#/r/${x.r.id}">${img(x.r)}<span style="flex:1;min-width:0"><b class="h">${esc(x.r.n[li(L())])}</b><span class="meta">${x.r.t} ${esc(t('min'))} · ${esc(t('lv')[x.r.lv])} · ${esc(t('cc')[x.r.cc])}</span><span style="display:block" class="${x.miss.length ? 'miss' : 'ok'}">${esc(mtxt(x))}</span></span></a>`).join('')}</div>`;
}

function vRecette(id) {
  const r = D.R.find(x => x.id === id); if (!r) { location.hash = '#/recettes'; return ''; }
  const h = haveSet(), m = match(r), fav = S.favs.includes(id), l = li(L());
  return `<div class="rhero">${img(r)}<a class="back" href="#/recettes" aria-label="${esc(t('back'))}">${ic('back', 20)}</a><button type="button" class="fav" data-fav="${id}" aria-label="${esc(fav ? t('favRem') : t('favAdd'))}">${ic('heart', 22, '#C2502E', 2, fav ? '#C2502E' : 'none')}</button></div>
  <div class="rbody">
    <h1 class="h" style="margin:0;font-size:30px;line-height:1.1">${esc(r.n[l])}</h1>
    <p class="meta" style="margin:4px 0 0">${esc(t('cc')[r.cc])} · <span class="${m.miss.length ? 'miss' : 'ok'}" style="font-size:13px">${esc(mtxt(m))}</span></p>
    <div class="stats"><div><b class="h">${r.t} ${esc(t('min'))}</b><span class="meta">${esc(t('time'))}</span></div><div><b class="h">${esc(t('for4'))}</b><span class="meta">${esc(t('serv'))}</span></div><div><b class="h">${esc(t('lv')[r.lv])}</b><span class="meta">${esc(t('level'))}</span></div></div>
    <div class="sec"><h2 class="h">${esc(t('ingredients'))}</h2></div>
    <div class="ings">${r.i.map(x => `<div class="ing"><span>${esc(x[1 + l])}${x[3] ? ` <span class="meta" style="font-weight:600">(${esc(t('opt'))})</span>` : ''}</span><span class="${h.has(x[0]) ? 'ok' : x[3] ? 'meta' : 'miss'}" style="white-space:nowrap">${h.has(x[0]) ? esc(t('have')) : x[3] ? '' : esc(t('toBuy'))}</span></div>`).join('')}</div>
    ${m.miss.length ? `<div style="margin-top:10px"><button type="button" class="btn light" data-shopadd="${id}">${ic('list', 20)}${esc(t('addShop'))}</button></div>` : ''}
    <div class="sec"><h2 class="h">${esc(t('steps'))}</h2></div>
    <div class="steps">${r.s.map((x, i) => `<div class="step"><span class="num">${i + 1}</span><span>${esc(x[l])}</span></div>`).join('')}</div>
    <p class="h" style="text-align:center;font-size:20px;color:var(--terra);margin:22px 0 4px">${esc(t('bon'))}</p>
    ${r.cr ? `<p class="cr">${esc(t('photoBy'))} : ${esc(r.cr)}, Wikimedia Commons</p>` : r.img ? `<p class="cr">${esc(t('photoBy'))} : Pexels</p>` : ''}
  </div>`;
}

function vFavs() {
  const rs = S.favs.map(id => D.R.find(r => r.id === id)).filter(Boolean);
  return `<div class="pagehead"><a class="back" href="#/" aria-label="${esc(t('back'))}">${ic('back', 20)}</a><h1 class="h">${esc(t('favs'))}</h1></div>
  <div class="list">${rs.length ? rs.map(r => { const m = match(r); return `<a class="row" href="#/r/${r.id}">${img(r)}<span style="flex:1"><b class="h">${esc(r.n[li(L())])}</b><span class="meta">${r.t} ${esc(t('min'))}</span><span style="display:block" class="${m.miss.length ? 'miss' : 'ok'}">${esc(mtxt(m))}</span></span></a>`; }).join('') : `<p class="note">${esc(t('noFav'))}</p>`}</div>`;
}

function vShop() {
  return `<div class="pagehead"><a class="back" href="#/" aria-label="${esc(t('back'))}">${ic('back', 20)}</a><h1 class="h">${esc(t('shop'))}</h1></div>
  <div class="wrap" style="margin-top:12px">${S.shop.length ? `<div class="shop">${S.shop.map((x, i) => `<label><input type="checkbox" data-shopchk="${i}" ${x.d ? 'checked' : ''}><span class="${x.d ? 'done' : ''}" style="flex:1">${esc(iname(x.k))}</span><span class="meta" style="font-size:12px">${esc(x.from ? (D.R.find(r => r.id === x.from) || { n: ['', ''] }).n[li(L())] : '')}</span></label>`).join('')}</div>
  <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px"><button type="button" class="btn" id="shareShop">${ic('share', 20, '#FFF3E3')}${esc(t('share'))}</button><button type="button" class="btn light" id="clearShop">${esc(t('clearDone'))}</button></div>` : `<p class="note">${esc(t('noShop'))}</p>`}</div>`;
}

/* rendu */
let tt;
const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2400); };
const route = () => { const h = (location.hash || '#/').replace(/^#\/?/, '').split('/'); return { p: h[0] || '', q: h[1] || '' }; };
function render() {
  document.documentElement.lang = L(); document.documentElement.dir = L() === 'ar' ? 'rtl' : 'ltr';
  const r = route(); let html;
  if (r.p === 'recettes') html = vRecettes(); else if (r.p === 'r') html = vRecette(r.q); else if (r.p === 'favoris') html = vFavs(); else if (r.p === 'courses') html = vShop(); else html = vHome();
  $('#main').innerHTML = html;
  const cur = r.p === 'r' ? 'recettes' : r.p;
  const open = S.shop.filter(x => !x.d).length;
  $('#nav').innerHTML = [['', 'fridge', 'home'], ['recettes', 'bowl', 'recipes'], ['favoris', 'bm', 'favs'], ['courses', 'list', 'shop']].map(([h, i, k]) => `<a href="#/${h}" ${cur === h ? 'aria-current="page"' : ''}>${ic(i, 22)}<span>${esc(t(k))}</span>${h === 'courses' && open ? `<span class="n">${open}</span>` : ''}</a>`).join('');
}
function addTxt(v) {
  v.split(/[,،;\n]+| et | و /).map(s => s.trim()).filter(Boolean).forEach(w => {
    const k = findIng(w);
    if (k) { if (!S.have.includes(k)) S.have.push(k); }
    else if (!S.unknown.includes(w) && w.length < 30) S.unknown.push(w);
  });
  save(); render(); const i = $('#ingIn'); i && i.focus();
}
document.addEventListener('submit', e => { if (e.target.id === 'addForm') { e.preventDefault(); const v = $('#ingIn').value; if (v.trim()) addTxt(v); } });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.lang) { S.lang = d.lang; save(); render(); return; }
  if (b.id === 'photoBtn') { toast(t('photoSoon')); const i = $('#ingIn'); i && i.focus(); return; }
  if (d.sugg) { if (!S.have.includes(d.sugg)) S.have.push(d.sugg); save(); render(); return; }
  if (d.rm) { S.have = S.have.filter(k => k !== d.rm); save(); render(); return; }
  if (d.rmu) { S.unknown.splice(+d.rmu, 1); save(); render(); return; }
  if (b.id === 'clearBtn') { S.have = []; S.unknown = []; save(); render(); return; }
  if (d.plac) { S.plac = S.plac.includes(d.plac) ? S.plac.filter(k => k !== d.plac) : S.plac.concat(d.plac); save(); render(); return; }
  if (d.filter) { S.filter = d.filter; save(); render(); return; }
  if (d.fav) { S.favs = S.favs.includes(d.fav) ? S.favs.filter(x => x !== d.fav) : S.favs.concat(d.fav); save(); render(); return; }
  if (d.shopadd) { const r = D.R.find(x => x.id === d.shopadd); match(r).miss.forEach(k => { if (!S.shop.some(x => x.k === k && !x.d)) S.shop.push({ k, d: false, from: r.id }); }); save(); render(); toast(t('addedShop')); return; }
  if (b.id === 'clearShop') { S.shop = S.shop.filter(x => !x.d); save(); render(); return; }
  if (b.id === 'shareShop') { const txt = t('shopTitle') + '\n' + S.shop.filter(x => !x.d).map(x => '• ' + iname(x.k)).join('\n'); if (navigator.share) navigator.share({ title: t('shopTitle'), text: txt }).catch(() => {}); else if (navigator.clipboard) { navigator.clipboard.writeText(txt); toast('✓'); } return; }
});
document.addEventListener('change', e => { const d = e.target.dataset; if (d.shopchk != null) { S.shop[+d.shopchk].d = e.target.checked; save(); render(); } });
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
render();
})();
