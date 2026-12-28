/* ===== Derby Store — categories, pages and addresses =====
   Each category is composed on its own: kits = magazine, hoodies = showroom (rack.js), accessories = stands,
   t-shirts = streetwear spread, World Cup = red and white. Text comes from i18n.js, products from data.js + catalogue.js. */
(function () {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const I = window.DerbyI18n, T = I.T, P = window.DERBY_PRODUCTS, CATS = window.DERBY_CATS, live = window.DERBY_LIVE, byId = id => P.find(p => p.id === id), IG = 'https://www.instagram.com/derbystore.jo';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), pt = (p, k) => esc(T(`p.${p.id}.${k}`)), of = s => P.filter(p => p.sub === s);
  const price = p => p.price == null ? T('p.noprice') : I.money(p.price) + (p.compareAt ? ` <s>${I.money(p.compareAt)}</s>` : ''), href = p => `#/p/${p.id}`;
  const man = (id, sizes = '40vw') => { const m = window.DERBY_PEOPLE[id]; return `<img class="man man--${id}" src="img/h/${id}-l.webp"${m.s === m.l ? '' : ` srcset="img/h/${id}-s.webp ${m.s}w, img/h/${id}-l.webp ${m.l}w" sizes="${sizes}"`} alt="" width="${m.l}" height="${Math.round(m.l / m.ar)}" loading="lazy" decoding="async">`; };

  const media = window.DerbyMedia, pic = media.pic;                              // media.js

  /* ---------- pieces ---------- */
  const tile = (p, cls = '') => `<a class="tile rv ${cls}" href="${href(p)}">${media(p)}<span class="tile__t"><b>${pt(p, 'name')}</b>${pt(p, 'ed') ? `<em>${pt(p, 'ed')}</em>` : ''}<span class="price">${price(p)}</span></span></a>`;
  const line = (label, url, note = '') => `<a class="line rv" href="${url}"${url[0] === '#' ? '' : ' target="_blank" rel="noopener"'}><b>${label}</b><span>${note || T('live')}</span><i aria-hidden="true">${url[0] === '#' ? '→' : '↗'}</i></a>`;
  const liveLine = k => line(T(k), live(k));
  const ask = t => `<a class="btn btn--line" href="${IG}" target="_blank" rel="noopener"><span>${t || T('p.ask')}</span></a>`;
  const plinth = (p, h, s, cls = '') => `<a class="pl rv ${cls}" href="${href(p)}" style="--h:${h};--s:${s}"><span class="pl__o">${p.photos[0] || p.remote[0] ? media(p, 0, 'on') : ''}</span><span class="pl__b" aria-hidden="true"></span><span class="pl__t"><b>${pt(p, 'name')}</b><span class="price">${price(p)}</span></span></a>`;
  const subs = (cat, extra = '') => `<nav class="subs" aria-label="${T('nav.' + cat)}">${CATS[cat].map(k => `<a href="#/${route(cat)}/${k}">${T(k)}</a>`).join('')}${extra}</nav>`;
  const route = c => c === 'tshirts' ? 't-shirts' : c;

  /* ---------- shared scenes ---------- */
  const stands = more => `<div class="stands"${more ? ' data-all' : ''}>${plinth(byId('ball-laliga'), 25, 72)}${plinth(byId('ball-premier'), 44, 100, 'pl--lead')}${plinth(byId('ball-trionda'), 33, 84)}${more ? plinth(byId('ball-ucl'), 16, 78) : ''}</div>`;
  const wcScene = tag => `<div class="wc__in"><${tag} class="wc__h"><span>${T('w.line1')}</span><b>${T('w.line2')}</b></${tag}>${man('jordan-back', '46vw')}${man('portugal-back', '46vw')}</div>`;
  const nations = () => `<div class="shelf shelf--n">${of('kits-wc').map(p => tile(p)).join('')}</div>`;
  const offersList = () => `<div class="deals">${P.filter(p => p.compareAt).map(p => `<a class="deal rv" href="${href(p)}">${media(p, 0, 'thumb')}<b>${pt(p, 'name')}<em>${pt(p, 'ed')}</em></b><span class="price">${price(p)}</span><span class="deal__s">${T('off.save')} ${I.money(p.compareAt - p.price)}</span></a>`).join('')}</div>`;

  const trio = (r, f, k, c = '') => `<a class="door ${c}" href="#/${r}"><span class="door__p"><img src="img/c/trio-${f}-1400.webp" srcset="img/c/trio-${f}-700.webp 760w, img/c/trio-${f}-1400.webp 1254w" sizes="(max-width: 699px) 94vw, ${c ? 48 : 32}vw" alt="" width="1254" height="940" loading="lazy" decoding="async"></span><b>${T(k)}</b></a>`;
  const homeA = () => `
    <section class="doors" aria-label="${T('h.featured')}">
      <a class="door door--half" href="#/t-shirts"><span class="door__p door__p--fans">${man('portugal-back', '24vw')}${man('argentina-back', '24vw')}${man('jordan-back', '28vw')}</span><b>${T('nav.tshirts')}</b></a>
      ${trio('kits', 'kits', 'nav.kits', 'door--half')}${trio('hoodies', 'hoodies', 'nav.hoodies')}
      <a class="door" href="#/accessories"><span class="door__p door__p--balls">${['laliga', 'trionda', 'premier'].map(n => `<img src="img/c/ball-${n}.webp" alt="" width="900" height="900" loading="lazy" decoding="async">`).join('')}</span><b>${T('nav.accessories')}</b></a>
      ${trio('world-cup', 'worldcup', 'nav.worldcup')}
    </section>`;
  const homeB = () => `
    <section class="season" aria-labelledby="se-h"><header class="rv"><h2 class="h2" id="se-h">${T('h.new')}<em>${T('h.newp')}</em></h2><a class="lnk" href="#/kits">${T('h.seekits')}</a></header>
      <div class="season__r">${P.filter(p => p.isNew).map(p => tile(p)).join('')}</div></section>
    <section class="street" aria-labelledby="st-h"><a class="street__p" href="${href(byId('barca-city-crest'))}">${pic('crest-print', '', '(max-width: 999px) 100vw, 60vw')}</a>
      <div class="street__t rv"><h2 class="h2" id="st-h">${T('t.lead')}</h2>${tile(byId('barca-city-crest'), 'tile--flat').replace(/srcset="[^"]*crest-model[^"]*"/, '').replace('crest-model-1400', 'crest-front-700')}<a class="lnk" href="#/t-shirts">${T('h.seetees')}</a></div></section>
    <section class="studio" aria-labelledby="ac-h"><header class="rv"><h2 class="h2" id="ac-h">${T('a.title')}</h2><a class="lnk" href="#/accessories">${T('h.seeacc')}</a></header>${stands()}</section>
    <section class="wc wc--home" aria-label="${T('w.title')}">${wcScene('h2')}<a class="btn wc__cta" href="#/world-cup"><span>${T('h.seewc')}</span></a></section>`;

  /* ---------- pages ---------- */
  const V = {
    kits: () => `<div class="mag"><header class="mag__m"><h1 class="mega">${T('k.title')}</h1><div><p>${T('k.lead')}</p>${subs('kits')}</div></header>
      <section id="kits-player" class="mag__s"><h2 class="mag__h rv">${T('kits-player')}</h2><div class="mag__g">${['psg', 'united', 'city', 'bayern', 'liverpool', 'chelsea'].map((id, i) => tile(byId(id + '-player-2627'), `mg${i + 1}`)).join('')}${tile(byId('barca-training-2627'), 'mg7')}
        <aside class="mag__n rv"><h3>${T('k.print')}</h3><p>${T('k.printp')}</p></aside></div></section>
      <section id="kits-wc" class="mag__s"><h2 class="mag__h rv">${T('w.kits')}</h2>${nations()}</section>
      <section id="kits-2627" class="mag__s"><h2 class="mag__h rv">${T('kits-2627')}</h2><div class="shelf">${of('kits-2627').map(p => tile(p)).join('')}</div></section>
      <section id="kits-2526" class="mag__s"><h2 class="mag__h rv">${T('kits-2526')}</h2><div class="shelf">${of('kits-2526').map(p => tile(p)).join('')}</div></section>
      <section class="lines">${liveLine('kits-2526')}${line(T('w.kits'), '#/world-cup', T('h.seewc'))}</section></div>`,

    accessories: () => `<div class="acc"><header class="acc__m"><h1 class="mega">${T('a.title')}</h1><p>${T('a.lead')}</p>${subs('accessories')}</header>
      <section id="acc-football" class="studio studio--page"><h2 class="vh">${T('acc-football')}</h2>${stands(true)}</section>
      <section id="acc-cups" class="cup">${(p => `<div class="cup__s"><span class="cup__r"><i>36</i><i>27</i><i>18</i><i>9</i><i>0</i></span><span class="cup__g"></span><span class="cup__e"></span><img class="cup__i" src="img/c/trophy.webp" alt="${pt(p, 'name')}" width="289" height="744" loading="lazy" decoding="async"></div><div class="cup__t rv"><h2 class="h2">${T('a.cup')}</h2><h3>${pt(p, 'name')}</h3><p>${pt(p, 'desc')}</p><p class="price">${price(p)}</p><a class="btn btn--gold" href="${href(p)}"><span>${T('p.view')}</span></a></div>`)(byId('trophy-world'))}</section>
      <section class="lines">${liveLine('acc-football')}${liveLine('acc-cups')}</section></div>`,

    't-shirts': () => { const c = byId('barca-city-crest'), l = byId('lamine-white'); return `<div class="tee"><header class="tee__m"><h1 class="mega">${T('t.title')}</h1>${pic('crest-model', '', '(max-width: 999px) 100vw, 62vw', false)}${subs('tshirts')}</header>
      <section id="tees-barcelona"><h2 class="tee__h rv">${T('tees-barcelona')}</h2>
        <div class="crest"><a class="crest__p" href="${href(c)}">${pic('crest-print', T('t.print'), '(max-width: 999px) 100vw, 58vw')}</a><a class="crest__f rv" href="${href(c)}">${pic('crest-front', pt(c, 'name'), '(max-width: 999px) 70vw, 34vw')}</a><a class="crest__b rv" href="${href(c)}">${pic('crest-back', '', '(max-width: 999px) 60vw, 26vw')}</a><div class="crest__t rv"><h3>${pt(c, 'name')} <em>${pt(c, 'ed')}</em></h3><p>${pt(c, 'desc')}</p><p class="price">${price(c)}</p><a class="btn btn--gold" href="${href(c)}"><span>${T('p.view')}</span></a></div></div>
        <div class="lam"><a class="lam__b rv" href="${href(l)}">${pic('lamine-back', pt(l, 'name'), '(max-width: 999px) 96vw, 56vw')}</a><a class="lam__f rv" href="${href(l)}">${pic('lamine-front', '', '(max-width: 999px) 56vw, 30vw')}</a><div class="lam__t rv"><h3>${pt(l, 'name')} <em>${pt(l, 'ed')}</em></h3><p class="price">${price(l)}</p><a class="btn btn--gold" href="${href(l)}"><span>${T('p.view')}</span></a></div></div>
        <div class="tee__g">${['lamine-blue', 'barca-fan-club', 'barca-tots-units', 'barca-camp-nou'].map(id => tile(byId(id))).join('')}</div></section>
      <section id="tees-madrid" class="night"><h2 class="mega">${T('tees-madrid')}</h2>${man('mbappe-back', '50vw')}<img class="man man--km10" src="img/m/km10.webp" alt="" width="501" height="958" loading="lazy" decoding="async"><div class="night__t rv"><p>${T('t.madrid')}</p>${ask(T('t.askall'))}</div></section>
      <section id="tees-wc" class="nations"><h2 class="h2 rv">${T('t.wc')}</h2><div class="nations__p">${man('jordan-back', '34vw')}${man('duo', '46vw')}${man('portugal-back', '34vw')}</div><div class="nations__t rv">${ask(T('t.askall'))}</div></section>
      <section class="lines"><div id="tees-special">${liveLine('tees-special')}</div>${liveLine('tees-madrid')}${liveLine('tees-wc')}</section></div>`; },

    'world-cup': () => { const b = byId('ball-trionda'), t = byId('trophy-world'); return `<div class="cupday"><section class="wc wc--page">${wcScene('h1')}<p class="wc__p">${T('w.lead')}</p></section>
      <section class="mag__s"><h2 class="mag__h rv">${T('w.kits')}</h2>${nations()}</section>
      <section class="spot"><a class="spot__b rv" href="${href(b)}"><img src="img/c/ball-trionda.webp" alt="${pt(b, 'name')}" width="716" height="716" loading="lazy" decoding="async"></a><div class="spot__t rv"><h2>${pt(b, 'name')}</h2><p class="price">${price(b)}</p><a class="btn btn--gold" href="${href(b)}"><span>${T('p.view')}</span></a></div>
        <div class="spot__c rv"><img src="img/c/trophy.webp" alt="" width="289" height="744" loading="lazy" decoding="async"><h2>${pt(t, 'name')}</h2><p>${pt(t, 'desc')}</p><p class="price">${price(t)}</p><a class="btn btn--line" href="${href(t)}"><span>${T('p.view')}</span></a></div></section>
      <section class="fans"><h2 class="h2 rv">${T('w.tees')}</h2><div class="fans__p">${man('jordan-front', '44vw')}${man('duo', '50vw')}</div><div class="rv">${ask(T('t.askall'))}</div></section>
      <section class="lines">${line(T('w.kits'), live('kits-wc'))}${line(T('w.tees'), live('tees-wc'))}</section></div>`; },

    products: () => `<div class="all"><h1 class="h2">${T('all.title')}</h1><div class="all__c"><input class="inp" type="search" data-q placeholder="${T('all.search')}" aria-label="${T('all.search')}"><div class="all__f" role="group">${['', 'kits', 'hoodies', 'tshirts', 'accessories'].map(c => `<button type="button" data-f="${c}" aria-pressed="${!c}">${c ? T('nav.' + c) : T('all.every')}</button>`).join('')}</div><label>${T('all.sort')} <select data-s>${[0, 1, 2].map(i => `<option value="${i}">${T('all.s' + i)}</option>`).join('')}</select></label></div><div class="all__g" data-g aria-live="polite"></div></div>`,
    offers: () => `<div class="offers offers--page"><header><h1 class="mega">${T('off.title')}</h1><p>${T('off.lead')}</p></header>${offersList()}</div>`,
    about: () => `<div class="pg pg--about"><div><h1 class="mega">${T('ab.title')}</h1><p>${T('ab.p1')}</p><p>${T('ab.p2')}</p><a class="btn btn--gold" href="#/products"><span>${T('nav.all')}</span></a></div>${man('duo', '56vw')}</div>`,
    contact: () => `<div class="pg"><h1 class="mega">${T('ct.title')}</h1><p>${T('ct.p')}</p><p class="pg__b"><a class="btn btn--gold" href="${IG}" target="_blank" rel="noopener"><span>${T('ct.ig')}</span></a><a class="lnk" href="https://store-derby.com/en/contact" target="_blank" rel="noopener">${T('ct.form')}</a></p></div>`,
    help: () => `<div class="pg"><h1 class="mega">${T('he.title')}</h1><div class="faq">${[1, 2, 3, 4, 5, 6, 7].map(i => `<details${i === 1 ? ' open' : ''}><summary>${T('he.q' + i)}</summary><p>${T('he.a' + i)}</p></details>`).join('')}</div><p class="pg__b">${ask()}</p></div>`
  };
  const TITLES = { kits: 'k.title', accessories: 'a.title', 't-shirts': 't.title', 'world-cup': 'w.title', products: 'all.title', offers: 'off.title', about: 'ab.title', contact: 'ct.title', help: 'he.title', hoodies: 'nav.hoodies' };

  /* ---------- all products: search, filter, sort ---------- */
  const st = { q: '', f: '', s: 0 };
  function grid() {
    const g = $('[data-g]'); if (!g) return; const q = st.q.trim().toLowerCase();
    let L = P.filter(p => (!st.f || p.cat === st.f) && (!q || `${p.name} ${p.edition} ${T(`p.${p.id}.name`)} ${T('nav.' + p.cat)}`.toLowerCase().includes(q)));
    if (st.s) L = L.slice().sort((a, b) => a.price == null ? 1 : b.price == null ? -1 : st.s === 1 ? a.price - b.price : b.price - a.price);
    g.innerHTML = L.length ? L.map(p => tile(p)).join('') : `<div class="all__n"><p>${T('all.none')}</p><button type="button" class="btn btn--line" data-clear><span>${T('all.clear')}</span></button></div>`;
    window.DerbyReveal(g);
  }
  document.addEventListener('input', e => { if (e.target.matches('[data-q]')) { st.q = e.target.value; grid(); } if (e.target.matches('[data-s]')) { st.s = +e.target.value; grid(); } });
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-f]'); if (f) { st.f = f.dataset.f; $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b === f)); grid(); }
    if (e.target.closest('[data-clear]')) { st.q = ''; st.f = ''; $('[data-q]').value = ''; $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', !b.dataset.f)); grid(); $('[data-q]').focus(); }
  });

  /* ---------- menu ---------- */
  const menu = $('#menu'), mbtn = $('#menu-btn');
  function fillMenu() {
    const g = (c, r) => `<div><a class="menu__a" href="#/${r}">${T('nav.' + c)}</a>${CATS[c].map(k => `<a href="${k === 'kits-wc' ? '#/world-cup' : `#/${r}/${k}`}">${T(k)}</a>`).join('')}</div>`;
    menu.innerHTML = `<div class="menu__g">${g('kits', 'kits')}${g('hoodies', 'hoodies')}${g('tshirts', 't-shirts')}${g('accessories', 'accessories')}</div><div class="menu__o"><a href="#/world-cup">${T('nav.worldcup')}</a><a href="#/products">${T('nav.all')}</a><a href="#/offers">${T('nav.offers')}</a></div><div class="menu__s"><a href="#/about">${T('nav.about')}</a><a href="#/contact">${T('nav.contact')}</a><a href="#/help">${T('nav.help')}</a><a href="https://store-derby.com/en/my-orders" target="_blank" rel="noopener">${T('nav.account')} ↗</a><a href="https://store-derby.com/en/login" target="_blank" rel="noopener">${T('nav.login')} ↗</a></div>`;
    $('#foot-links').innerHTML = `<div><h2>${T('foot.shop')}</h2><a href="#/kits">${T('nav.kits')}</a><a href="#/hoodies">${T('nav.hoodies')}</a><a href="#/t-shirts">${T('nav.tshirts')}</a><a href="#/accessories">${T('nav.accessories')}</a><a href="#/world-cup">${T('nav.worldcup')}</a><a href="#/offers">${T('nav.offers')}</a><a href="#/products">${T('nav.all')}</a></div><div><h2>${T('foot.help')}</h2><a href="#/help">${T('nav.help')}</a><a href="#/contact">${T('nav.contact')}</a><a href="https://store-derby.com/en/my-orders" target="_blank" rel="noopener">${T('nav.account')}</a><button type="button" data-open-cart>${T('ftr.bag')}</button></div><div><h2>${T('foot.store')}</h2><a href="#/about">${T('nav.about')}</a><a href="${IG}" target="_blank" rel="noopener">${T('ftr.ig')}</a><a href="https://store-derby.com/en/page/privacy-policy" target="_blank" rel="noopener">${T('foot.priv')}</a><a href="https://store-derby.com/en/page/terms-of-service" target="_blank" rel="noopener">${T('foot.terms')}</a></div>`;
    mbtn.setAttribute('aria-label', T(menu.hidden ? 'nav.menu' : 'nav.closemenu'));
  }
  function setMenu(on) { menu.hidden = !on; mbtn.setAttribute('aria-expanded', on); mbtn.setAttribute('aria-label', T(on ? 'nav.closemenu' : 'nav.menu')); document.documentElement.classList.toggle('menu-on', on); document.body.classList.toggle('lock', on); }
  mbtn.addEventListener('click', () => setMenu(menu.hidden)); menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); mbtn.focus(); } });

  /* ---------- addresses: #/kits, #/kits/kits-2627, #/p/<product> ---------- */
  const home = $('#home'), view = $('#view'), hv = $('#hoodies-view'), col = $('#collection'), pos = new Map(); let now = null, base = '#/', src = null;
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#/p/"]'); src = a ? a.querySelector('img') : null; }, true);
  function draw(r) {
    home.hidden = r !== ''; hv.hidden = r !== 'hoodies'; view.hidden = r === '' || r === 'hoodies';
    if (r === '') { $('#home-a').innerHTML = homeA(); $('#home-b').innerHTML = homeB(); $('#home-rack').append(col); } else if (r === 'hoodies') $('#hoodies-rack').append(col); else view.innerHTML = V[r]();
    view.dataset.page = r; document.body.dataset.page = r || 'home'; document.title = (r ? `${T(TITLES[r])} — ` : '') + (r ? 'Derby Store' : T('meta.title'));
    if (r === 'products') { $('[data-q]').value = st.q; $('[data-s]').value = st.s; $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === st.f)); grid(); }
    $$('.hdr__nav a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#/' + r && r !== ''));
    const box = r === '' ? home : r === 'hoodies' ? hv : view; window.DerbyReveal(box); window.DerbyApp.relayout();
  }
  function go() {
    const h = location.hash; if (h && !h.startsWith('#/')) return;                  // plain anchors keep working
    const [a = '', b] = h.slice(2).split('/');
    if (a === 'p') { const p = byId(b); if (!p) { location.replace('#/products'); return; } if (now === null) { base = `#/${route(p.cat)}`; now = route(p.cat); draw(now); } const from = src && src.isConnected && p.img.front ? src.getBoundingClientRect() : null; window.DerbyShop.openProduct(p.id, { from }); src = null; return; }
    if (window.DerbyShop.isOpen()) window.DerbyShop.closeProduct(true);
    const r = V[a] || a === 'hoodies' ? a : ''; const same = r === now; if (!same) { if (now !== null) pos.set(now, last); now = r; draw(r); } base = h || '#/';
    const t = b && document.getElementById(b); if (t) requestAnimationFrame(() => t.scrollIntoView({ behavior: same ? 'smooth' : 'instant' })); else if (!same) scrollTo({ top: back ? pos.get(r) || 0 : 0, behavior: 'instant' }); back = false;
  }
  let back = false, last = 0; addEventListener('scroll', () => { last = scrollY; }, { passive: true }); addEventListener('popstate', () => { back = !clicked; clicked = false; }); let clicked = false; document.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) { clicked = true; setTimeout(() => { clicked = false; }, 80); } }, true);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  addEventListener('hashchange', go); addEventListener('derby:closed', () => { if (location.hash.startsWith('#/p/')) history.replaceState(null, '', base); });
  I.onChange(() => { fillMenu(); draw(now || ''); window.DerbyApp.texts(); });
  fillMenu(); go(); if (now === null) { now = ''; draw(''); }
})();
