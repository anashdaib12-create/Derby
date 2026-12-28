/* ===== Derby Store — product card, details, bag, checkout, orders ===== */
(function () {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const P = window.DERBY_PRODUCTS, C = window.DERBY_CUSTOM, CFG = window.DERBY_CONFIG, I = window.DerbyI18n, T = I.T;
  const byId = id => P.find(p => p.id === id);
  const money = n => I.money(n);
  const pt = (p, k) => T(`p.${p.id}.${k}`);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const im = (n, t = 'r') => `img/p/${n}-${t}.webp`;
  const HO = window.DERBY_HOODIES, hung = p => !!p.img.front, thumb = p => hung(p) ? `<img src="${im(p.img.front)}" alt="">` : window.DerbyMedia(p, 0, 'thumb');
  const plus = n => I.lang === 'ar' ? `+${n} د.أ` : `+${n} JOD`;
  const KEY = 'derby-cart-v1';
  let cart = []; try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  cart = cart.filter(i => byId(i.id));
  const lastFocus = [];

  function lock(on) { document.body.classList.toggle('lock', on || !!$('#pd:not([hidden]),#cart:not([hidden]),#co:not([hidden])')); }
  function openLayer(el) { lastFocus.push(document.activeElement); el.hidden = false; lock(true); }
  function closeLayer(el) { el.hidden = true; lock(false); const f = lastFocus.pop(); if (f && f.focus) f.focus({ preventScroll: true }); }

  /* ---------- pricing ---------- */
  const unitPrice = (p, type, badges) => p.price + (C[type] ? C[type].price : 0) + badges.reduce((s, b) => s + C[b].price, 0);
  const custLabel = it => {
    const out = [];
    if (it.custom && it.custom.type !== 'none') out.push(`${T('c.' + it.custom.type)}: ${it.custom.name} #${it.custom.number}`);
    (it.badges || []).forEach(b => out.push(T('c.' + b)));
    return out;
  };

  /* ---------- bag ---------- */
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} renderBag(); }
  const count = () => cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = () => cart.reduce((s, i) => s + i.unit * i.qty, 0);
  function itemHTML(it, editable) {
    const p = byId(it.id); if (!p) return '';
    return `<div class="ci" data-key="${esc(it.key)}">
      <div class="ci__img">${thumb(p)}</div>
      <div><div class="ci__name">${esc(pt(p, 'name'))}<br><span class="ci__ed">${esc(pt(p, 'ed'))}</span></div>
        <div class="ci__meta">${T('item.size')}: <bdi>${esc(I.sizeLabel(it.size))}</bdi>${custLabel(it).map(l => '<br>' + esc(l)).join('')}<br>${money(it.unit)} ${T('item.each')}</div>
        ${editable ? `<div class="ci__row"><div class="qty"><button type="button" data-q="-1" aria-label="${T('cart.dec')}">−</button><output>${it.qty}</output><button type="button" data-q="1" aria-label="${T('cart.inc')}">+</button></div><button type="button" class="ci__rm" data-rm>${T('cart.remove')}</button></div>` : `<div class="ci__meta">${T('item.qty')}: ${it.qty}</div>`}
      </div><div class="ci__p">${money(it.unit * it.qty)}</div></div>`;
  }
  function renderBag() {
    $$('[data-bag-count]').forEach(b => { b.textContent = count(); });
    const box = $('[data-cart-items]');
    box.innerHTML = cart.length ? cart.map(i => itemHTML(i, true)).join('') :
      `<div class="cart__empty"><p>${T('cart.empty')}</p><button type="button" class="btn btn--line" data-close-cart data-to-rack><span>${T('cart.explore')}</span></button></div>`;
    $('[data-cart-sub]').textContent = money(subtotal());
    $('[data-go-checkout]').disabled = !cart.length;
  }
  $('[data-cart-items]').addEventListener('click', e => {
    const row = e.target.closest('.ci'); if (!row) return;
    const it = cart.find(i => i.key === row.dataset.key); if (!it) return;
    const q = e.target.closest('[data-q]');
    if (q) { it.qty = Math.max(1, Math.min(20, it.qty + +q.dataset.q)); save(); }
    if (e.target.closest('[data-rm]')) { cart = cart.filter(i => i !== it); save(); }
  });
  function openBag() { renderBag(); openLayer($('#cart')); $('#cart .x').focus(); }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-open-cart]')) openBag();
    if (e.target.closest('[data-close-cart]')) { closeLayer($('#cart')); if (e.target.closest('[data-to-rack]')) window.DerbyApp && DerbyApp.enterStore(); }
    if (e.target.closest('[data-go-checkout]') && cart.length) { closeLayer($('#cart')); openCheckout(); }
  });

  /* ---------- product details ---------- */
  const pd = $('#pd');
  let pdState = null;
  function openProduct(id, opts = {}) {
    const p = typeof id === 'string' ? byId(id) : id;
    const views = !hung(p) ? [] : [['front', 'pd.front'], ['side', 'pd.side'], ['back', 'pd.back']].filter(([k]) => p.img[k]);
    const st = pdState = { id: p.id, size: null, type: p.custom.length ? 'none' : null, badges: [], qty: 1, name: '', number: '' };
    const startView = opts.view && p.img[opts.view] ? opts.view : 'front';
    pd.innerHTML = `<div class="pd__panel">
      <button class="pd__x x" type="button" aria-label="${T('pd.close')}" data-pd-x>✕</button>
      ${hung(p) ? `<div class="gal"><div class="gal__stage"><div class="rail"></div><div class="hg hg--solo" data-solo>${DerbyHang.markup(p, views.map(([k]) => k), startView, 'd')}</div></div>
        <div class="gal__thumbs" role="group" aria-label="${T('pd.views')}">${views.map(([k, l]) => `<button type="button" data-view="${k}" aria-pressed="${k === startView}"><img src="${im(p.img[k])}" alt=""><small>${T(l)}</small></button>`).join('')}</div></div>` : window.DerbyMedia.gallery(p)}
      <div class="pd__info">
        <span class="card__no">${p.no} — ${T('pd.hoodies')}</span>
        <h2 class="pd__title" id="pd-title">${esc(pt(p, 'name'))}</h2><div class="pd__ed">${esc(pt(p, 'ed'))}</div>
        <div class="pd__price"><span data-unit>${p.price == null ? T('p.noprice') : money(p.price)}</span>${p.compareAt ? `<s>${money(p.compareAt)}</s>` : ''}</div>
        <p class="pd__desc">${esc(pt(p, 'desc'))}</p><p class="pd__mat">${[['pd.material', 'mat'], ['p.fit', 'fit'], ['pd.colour', 'col']].filter(x => pt(p, x[1])  && !/^p\./.test(pt(p, x[1]))).map(x => `${T(x[0])}: ${esc(pt(p, x[1]))}`).join(' · ')}</p>
        ${p.sizes ? `<div class="blk"><div class="blk__h"><span>${T('pd.size')}</span>${CFG.sizeGuide.length ? `<button type="button" class="linkbtn" data-sg>${T('pd.sg')}</button>` : ''}<em data-size-err></em></div>
          <div class="sizes" role="radiogroup" aria-label="${T('pd.size')}">${p.sizes.map(s => `<button type="button" role="radio" aria-pressed="false" aria-checked="false" data-size="${esc(s)}">${esc(I.sizeLabel(s))}</button>`).join('')}</div>
          ${CFG.sizeGuide.length ? `<div class="sg"><table><tr>${Object.keys(CFG.sizeGuide[0]).map(k => `<th>${esc(k)}</th>`).join('')}</tr>${CFG.sizeGuide.map(r => `<tr>${Object.values(r).map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>` : ''}</div>
        ${p.custom.length ? `<div class="blk"><div class="blk__h"><span>${T('pd.cust')}</span><em data-cust-err></em></div><div class="opts">
          ${p.custom.map(t => `<label class="opt"><input type="radio" name="cust" value="${t}" ${t === 'none' ? 'checked' : ''}><span>${T('c.' + t)}</span><b>${C[t].price ? plus(C[t].price) : T('pd.free')}</b></label>`).join('')}</div>
          ${p.players ? `<div class="chips" data-players hidden aria-label="${T('p.players')}">${p.players.map(x => `<button type="button" data-pl="${esc(x[0])}|${x[1]}">${esc(x[0])} ${x[1]}</button>`).join('')}</div>` : ''}<div class="custf" data-custf hidden><input class="inp" data-cname maxlength="18" placeholder="${T('pd.yname')}"><input class="inp" data-cnum inputmode="numeric" maxlength="2" placeholder="${T('pd.num')}"></div></div>` : ''}
        ${p.badges.length ? `<div class="blk"><div class="blk__h"><span>${T('pd.badges')}</span></div><div class="opts">
          ${p.badges.map(b => `<label class="opt"><input type="checkbox" value="${b}"><span>${T('c.' + b)}</span><b>${plus(C[b].price)}</b></label>`).join('')}</div></div>` : ''}
        <div class="pd__total"><span>${T('pd.total')}</span><span><b data-total>${money(p.price)}</b><span class="pd__break" data-break></span></span></div>
        <div class="pd__buy"><div class="qty"><button type="button" data-qty="-1" aria-label="${T('cart.dec')}">−</button><output data-qv>1</output><button type="button" data-qty="1" aria-label="${T('cart.inc')}">+</button></div>
          <button type="button" class="btn btn--gold" data-add><span>${T('pd.add')}</span></button></div>` : `<div class="pd__out"><p>${T(p.price == null ? 'p.asknote' : 'p.extnote')}</p><a class="btn btn--gold" target="_blank" rel="noopener" href="${p.price == null ? 'https://www.instagram.com/derbystore.jo' : p.url}"><span>${T(p.price == null ? 'p.ask' : 'p.sizes')}</span></a></div>`}
      </div></div>`;
    const fresh = pd.hidden; if (fresh) openLayer(pd);
    if (hung(p)) DerbyHang.solo($('[data-solo]', pd), p, startView, fresh ? opts.from : null, fresh); else window.DerbyMedia.start(pd, p); pd.classList.toggle('pd--photo', !hung(p)); pd.dataset.cat = p.cat;
    pd.scrollTop = 0;

    const upd = () => {
      if (!p.sizes) return;
      const unit = unitPrice(p, st.type || 'none', st.badges);
      $('[data-unit]', pd).textContent = money(unit);
      $('[data-total]', pd).textContent = money(unit * st.qty);
      const parts = [`${T('pd.base')} ${p.price}`]; if (st.type && C[st.type].price) parts.push(`${T('c.' + st.type)} +${C[st.type].price}`); st.badges.forEach(b => parts.push(`${T('c.' + b)} +${C[b].price}`));
      $('[data-break]', pd).textContent = parts.length > 1 || st.qty > 1 ? `(${parts.join(' · ')}${st.qty > 1 ? ` × ${st.qty}` : ''})` : '';
      $('[data-qv]', pd).textContent = st.qty;
    };
    pd.onclick = e => {
      if (e.target === pd || e.target.closest('[data-pd-x]')) return closeProduct();
      const v = e.target.closest('[data-view]');
      if (v) { $$('[data-view]', pd).forEach(b => b.setAttribute('aria-pressed', b === v)); DerbyHang.view($('[data-solo]', pd), v.dataset.view); }
      const s = e.target.closest('[data-size]');
      if (s) { st.size = s.dataset.size; $$('[data-size]', pd).forEach(b => { b.setAttribute('aria-pressed', b === s); b.setAttribute('aria-checked', b === s); }); $('.sizes', pd).classList.remove('err'); $('[data-size-err]', pd).textContent = ''; }
      const q = e.target.closest('[data-qty]'); if (q) { st.qty = Math.max(1, Math.min(20, st.qty + +q.dataset.qty)); upd(); }
      const pk = e.target.closest('[data-pl]'); if (pk) { const [n, k] = pk.dataset.pl.split('|'); $('[data-cname]', pd).value = n; $('[data-cnum]', pd).value = k; $$('.inp.err', pd).forEach(i => i.classList.remove('err')); $('[data-cust-err]', pd).textContent = ''; }
      if (e.target.closest('[data-sg]')) $('.sg', pd).classList.toggle('on');
      if (e.target.closest('[data-add]')) add();
    };
    pd.onchange = e => {
      if (e.target.name === 'cust') { st.type = e.target.value; $('[data-custf]', pd).hidden = st.type === 'none'; const pl = $('[data-players]', pd); if (pl) pl.hidden = st.type !== 'player'; $('[data-cname]', pd).placeholder = T(st.type === 'player' ? 'pd.pname' : 'pd.yname'); $('[data-cust-err]', pd).textContent = ''; }
      if (e.target.type === 'checkbox') st.badges = $$('input[type=checkbox]:checked', pd).map(i => i.value);
      upd();
    };
    const num = $('[data-cnum]', pd); if (num) num.addEventListener('input', () => { num.value = num.value.replace(/\D/g, ''); });
    function add() {
      let ok = true;
      if (!st.size) { $('.sizes', pd).classList.add('err'); $('[data-size-err]', pd).textContent = T('err.size'); ok = false; }
      if (st.type && st.type !== 'none') {
        st.name = $('[data-cname]', pd).value.trim(); st.number = $('[data-cnum]', pd).value.trim();
        $('[data-cname]', pd).classList.toggle('err', !st.name); $('[data-cnum]', pd).classList.toggle('err', !st.number);
        if (!st.name || !st.number) { $('[data-cust-err]', pd).textContent = T('err.cust'); ok = false; }
      }
      if (!ok) { ($('.sizes.err button', pd) || $('.inp.err', pd)).focus(); return; }
      const custom = st.type && st.type !== 'none' ? { type: st.type, name: st.name, number: st.number } : { type: 'none' };
      const key = [p.id, st.size, custom.type, custom.name || '', custom.number || '', st.badges.slice().sort().join('+')].join('|');
      const unit = unitPrice(p, custom.type, st.badges);
      const ex = cart.find(i => i.key === key);
      if (ex) ex.qty = Math.min(20, ex.qty + st.qty); else cart.push({ key, id: p.id, size: st.size, custom, badges: st.badges.slice(), qty: st.qty, unit });
      save(); $$('[data-bag-count]').forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
      closeProduct(true); openBag();
    }
    upd();
    if (p.sizes && p.sizes.length === 1) $('.sizes button', pd).click();
    if (opts.focusSize && p.sizes) $('.sizes button', pd).focus({ preventScroll: true }); else $('[data-pd-x]', pd).focus({ preventScroll: true });
  }
  function closeProduct(now) { if (pd.hidden) return; pdState = null; const end = () => { pd.classList.remove('leaving'); closeLayer(pd); dispatchEvent(new Event('derby:closed')); }; if (now === true || document.documentElement.classList.contains('rm')) return end(); pd.classList.add('leaving'); setTimeout(end, 320); }

  /* ---------- checkout ---------- */
  const co = $('#co'), form = $('#co-form');
  const delivery = () => +CFG.deliveryFee || 0;
  function renderSummary() {
    $('[data-co-items]').innerHTML = cart.map(i => itemHTML(i, false)).join('');
    $('[data-co-sub]').textContent = money(subtotal());
    $('[data-co-del]').textContent = money(delivery());
    $('[data-co-total]').textContent = money(subtotal() + delivery());
  }
  function cliqNote() {
    $('[data-cliq-note]').textContent = CFG.cliq && CFG.cliq.alias
      ? T('co.cliq.cfg').replace('{alias}', CFG.cliq.alias).replace('{name}', CFG.cliq.name ? ` (${CFG.cliq.name})` : '')
      : T('co.cliq.s');
  }
  function openCheckout() {
    $('[data-done]').hidden = true; $('[data-co-form-wrap]').hidden = false;
    renderSummary(); cliqNote(); openLayer(co); co.scrollTop = 0;
    setTimeout(() => form.elements.name.focus({ preventScroll: true }), 300);
  }
  co.addEventListener('click', e => { if (e.target.closest('[data-close-co]')) closeLayer(co); });
  const phoneOk = v => /^(\+?962|00962|0)?7[789]\d{7}$/.test(v.replace(/[\s-]/g, ''));
  const errs = {};
  function fieldErr(name, key) { errs[name] = key || ''; const f = form.elements[name].closest('.f'); f.classList.toggle('err', !!key); $('em', f).textContent = key ? T(key) : ''; return !key; }
  form.addEventListener('input', e => { const f = e.target.closest('.f'); if (f && f.classList.contains('err')) fieldErr(e.target.name, ''); });
  form.addEventListener('change', e => { if (e.target.name === 'payment') { errs.pay = ''; $('.pay__err').textContent = ''; } });

  function newOrderNo() {
    const d = new Date(), pad = n => String(n).padStart(2, '0');
    const rnd = Array.from(crypto.getRandomValues(new Uint8Array(3)), b => b.toString(36).padStart(2, '0')).join('').slice(0, 5).toUpperCase();
    return `DRB-${String(d.getFullYear()).slice(2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${rnd}`;
  }
  let dbP = null;
  function getDb() {
    if (!dbP) dbP = new Promise(res => {
      const t = setTimeout(() => res(null), 10000);
      const tryUse = () => window.claude && window.claude.use ? window.claude.use('db').then(d => { clearTimeout(t); res(d); }, () => { clearTimeout(t); res(null); }) : null;
      if (!tryUse()) { let n = 0; const iv = setInterval(() => { if (tryUse() || ++n > 40) clearInterval(iv); }, 250); }
    });
    return dbP;
  }
  getDb();
  async function saveOrder(order) {
    let saved = false;
    const db = await getDb();
    if (db) { await db.doc('orders/' + order.orderNo).set(order); saved = true; }
    if (CFG.orderEndpoint) {
      const r = await fetch(CFG.orderEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order) });
      if (!r.ok) throw new Error('endpoint ' + r.status); saved = true;
    }
    if (!saved) throw new Error('no order storage available');
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const F = form.elements, v = k => F[k].value.trim();
    let ok = true;
    ok = fieldErr('name', v('name').length < 3 ? 'v.name' : '') && ok;
    ok = fieldErr('phone', !phoneOk(v('phone')) ? 'v.phone' : '') && ok;
    ok = fieldErr('city', !v('city') ? 'v.city' : '') && ok;
    ok = fieldErr('area', !v('area') ? 'v.area' : '') && ok;
    ok = fieldErr('address', v('address').length < 6 ? 'v.address' : '') && ok;
    const pay = form.querySelector('input[name=payment]:checked');
    if (!pay) { errs.pay = 'v.pay'; $('.pay__err').textContent = T('v.pay'); ok = false; }
    if (!cart.length) { $('[data-co-err]').textContent = T('v.empty'); ok = false; }
    if (!ok) { const first = form.querySelector('.f.err input, .f.err textarea') || form.querySelector('input[name=payment]'); first && first.focus(); return; }

    const btn = $('[data-place]'); btn.disabled = true; btn.querySelector('span').textContent = T('co.placing'); $('[data-co-err]').textContent = '';
    const sub = subtotal(), del = delivery();
    // stored for the Derby team in English, whatever language the customer used
    const order = {
      orderNo: newOrderNo(), status: 'Pending Confirmation', language: I.lang,
      paymentMethod: pay.value === 'cod' ? 'Cash on Delivery' : 'CliQ',
      paymentStatus: pay.value === 'cod' ? 'Pay on delivery' : 'Awaiting payment confirmation',
      customer: { name: v('name'), phone: v('phone'), city: v('city'), area: v('area'), address: v('address'), notes: v('notes') },
      items: cart.map(i => { const p = byId(i.id); return { productId: p.id, name: p.name, edition: p.edition, size: i.size, customization: i.custom, badges: i.badges, qty: i.qty, unitPrice: i.unit, lineTotal: i.unit * i.qty }; }),
      subtotal: sub, deliveryFee: del, total: sub + del, currency: 'JOD', createdAt: new Date().toISOString()
    };
    try {
      await saveOrder(order);
      const items = cart.slice(); cart = []; save(); form.reset();
      lastDone = { o: order, items, pay: pay.value }; showDone();
    } catch (err) {
      console.error(err);
      $('[data-co-err]').textContent = T('v.fail');
    } finally { btn.disabled = false; btn.querySelector('span').textContent = T('co.place'); }
  });

  let lastDone = null;
  function showDone() {
    if (!lastDone) return;
    const { o, items, pay } = lastDone;
    $('[data-co-form-wrap]').hidden = true;
    const d = $('[data-done]');
    d.innerHTML = `<img class="done__emb" src="img/emblem.webp" alt="" width="322" height="370">
      <h1>${T('done.title')}</h1>
      <p>${T('done.p')}</p>
      <div class="done__no"><small>${T('done.no')}</small><bdi>${esc(o.orderNo)}</bdi></div>
      <p class="done__st">${T('done.status')}: ${T('st.pending')} · ${T('pm.' + pay)} — ${T('ps.' + pay)}</p>
      <div class="done__sum">${items.map(i => itemHTML(i, false)).join('')}
        <div class="row"><span>${T('co.sub')}</span><b>${money(o.subtotal)}</b></div><div class="row"><span>${T('co.del')}</span><b>${money(o.deliveryFee)}</b></div>
        <div class="row row--total"><span>${T('co.total')}</span><b>${money(o.total)}</b></div>
        <div class="ci__meta">${T('done.to')}: ${esc(o.customer.name)} · <bdi>${esc(o.customer.phone)}</bdi><br>${esc(o.customer.city)}، ${esc(o.customer.area)} — ${esc(o.customer.address)}</div></div>
      <button type="button" class="btn btn--line" data-close-co><span>${T('done.back')}</span></button>`;
    d.hidden = false; co.scrollTop = 0;
  }

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!pd.hidden) closeProduct(); else if (!$('#cart').hidden) closeLayer($('#cart')); else if (!co.hidden) closeLayer(co);
  });

  /* ---------- product card: always the selected hoodie ---------- */
  let cardP = null, cardFront = true;
  const cardEl = $('#card');
  function renderCard(p, front = true, animate = true) {
    const changed = !cardP || cardP.id !== p.id;
    cardP = p; cardFront = front;
    const view = front ? 'front' : 'side';
    cardEl.dataset.id = p.id;
    const n = HO.length, i = HO.indexOf(p);
    cardEl.innerHTML = `<div class="cap__row"><button type="button" class="arr" data-step="-1" aria-label="${T('cap.prev')}" ${i === 0 ? 'disabled' : ''}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div class="cap__name"><b>${esc(pt(p, 'name'))}</b><span>${esc(pt(p, 'ed'))}</span></div>
        <button type="button" class="arr" data-step="1" aria-label="${T('cap.next')}" ${i === n - 1 ? 'disabled' : ''}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>
      <div class="cap__dots" aria-hidden="true">${HO.map((x, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="cap__more"><div class="price"><span>${money(p.price)}</span>${p.compareAt ? `<s>${money(p.compareAt)}</s>` : ''}</div>
        <div class="card__sizes" aria-label="${T('card.sizes')}">${p.sizes.map(s => `<span>${esc(I.sizeLabel(s))}</span>`).join('')}</div>
        <div class="card__cta"><button type="button" class="btn btn--line" data-details><span>${T('card.details')}</span></button><button type="button" class="btn btn--gold" data-addq><span>${T('card.add')}</span></button></div></div>`;
    if (animate && changed) { cardEl.classList.remove('swap'); void cardEl.offsetWidth; cardEl.classList.add('swap'); }
  }
  cardEl.addEventListener('click', e => {
    if (!cardP) return;
    const st = e.target.closest('[data-step]');
    if (st) { const d = st.dataset.step; window.DerbyApp && DerbyApp.step(+d); const again = $(`[data-step="${d}"]:not(:disabled)`, cardEl) || $('[data-step]:not(:disabled)', cardEl); again && again.focus({ preventScroll: true }); return; }
    if (e.target.closest('[data-details]')) openProduct(cardP.id, { from: DerbyApp.rectOf(cardP.id) });
    if (e.target.closest('[data-addq]')) openProduct(cardP.id, { focusSize: true, from: DerbyApp.rectOf(cardP.id) });
  });

  /* ---------- language switch: re-render everything that is on screen ---------- */
  I.onChange(() => {
    renderBag();
    if (cardP) renderCard(cardP, cardFront, false);
    if (pdState) { const id = pdState.id; openProduct(id); }
    if (!co.hidden) {
      renderSummary(); cliqNote();
      Object.keys(errs).forEach(k => { if (k === 'pay') $('.pay__err').textContent = errs.pay ? T(errs.pay) : ''; else if (errs[k]) fieldErr(k, errs[k]); });
      if (!$('[data-done]').hidden) showDone();
    }
  });

  renderBag();
  window.DerbyShop = { openProduct, closeProduct, isOpen: () => !pd.hidden, renderCard, openBag, get selected() { return cardP; } };
})();
