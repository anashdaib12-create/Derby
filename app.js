/* ===== Derby Store — opening, campaign, displays ===== */
(function () {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement, RM = root.classList.contains('rm'), I = window.DerbyI18n, P = window.DERBY_HOODIES, byId = id => window.DERBY_PRODUCTS.find(p => p.id === id);
  I.apply();

  /* ---------- opening: the logo in the navigation IS the opening logo. It is drawn large in the middle, then moves home. ---------- */
  const logo = $('#logo'), hero = $('#hero');
  function opening() {
    const parts = $$('.logo__in > *', logo), done = () => { root.classList.remove('intro'); root.classList.add('ready'); };
    if (RM || scrollY > 40) { done(); return; }
    const r = logo.getBoundingClientRect(), k = Math.min(innerWidth * (innerWidth < 1000 ? .64 : .34), 560) / r.width, dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
    const mid = `translate(${dx}px,${dy}px) scale(${k})`, out = 'cubic-bezier(.16,1,.3,1)', fly = 'cubic-bezier(.7,0,.16,1)';
    const A = [logo.animate([{ transform: `translate(${dx}px,${dy}px) scale(${k * 1.05})` }, { transform: mid }], { duration: 1500, easing: out, fill: 'both' }),
      parts[0].animate([{ clipPath: 'inset(100% -4% 0 -4%)', transform: 'translateY(9%)' }, { clipPath: 'inset(-4% -4% -4% -4%)', transform: 'none' }], { duration: 950, delay: 120, easing: out, fill: 'both' }),
      parts[1].animate([{ clipPath: 'inset(-6% 100% -6% 0)', transform: 'translateX(-7%)' }, { clipPath: 'inset(-6% -4% -6% -4%)', transform: 'none' }], { duration: 950, delay: 480, easing: out, fill: 'both' })];
    let left = false;
    const travel = () => {
      if (left) return; left = true; const now = getComputedStyle(logo).transform; A.forEach(a => a.finish()); A[0].cancel();
      const f = logo.animate([{ transform: now }, { transform: 'none' }], { duration: 1150, easing: fly, fill: 'both' }); setTimeout(done, 480);
      f.finished.then(() => { f.cancel(); A.forEach(a => a.cancel()); });
    };
    const t = setTimeout(travel, 1950); ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(n => addEventListener(n, () => { clearTimeout(t); travel(); }, { once: true, passive: true }));
  }

  /* ---------- campaign: finished scenes, one at a time. The outgoing scene has left before the next one shows,
     so two people can never be seen through each other. ---------- */
  function campaign() {
    const box = $('#campaign'), PP = window.DERBY_PEOPLE, SC = window.DERBY_SCENES, HOLD = 3200, OUT = 550, IN = 1300;
    const src = (id, k) => `img/h/${id}-${k}.webp`, WIDE = matchMedia('(min-width: 1000px) and (min-aspect-ratio: 11/10)');
    let scenes = [], cur = 0, busy = false, timer = 0, seen = true, paused = RM;
    function build() {
      const wide = WIDE.matches; box.innerHTML = '';
      scenes = SC.map((s, i) => { const el = document.createElement('div'); el.className = 'scene'; const F = (wide ? s.wide : s.phone.solo ? [s.phone.solo] : s.phone.pair.map(id => ({ id }))).map(f => { const m = PP[f.id], im = new Image(m.l, Math.round(m.l / m.ar)); im.alt = ''; im.draggable = false; im.decoding = 'async'; el.append(im); return { ...f, m, im }; }); box.append(el); return { el, F, wide, ph: s.phone }; });
      scenes[cur].el.classList.add('on'); size(); load(cur); load((cur + 1) % SC.length);
    }
    function size() {
      const W = box.clientWidth, H = box.clientHeight; if (!W) return;
      scenes.forEach(s => {
        let g = null;
        if (!s.wide && s.ph.pair) {                                                              // phones and upright tablets: two people, both whole
          const [B, A] = s.F, k = s.ph.k, lap = H > W * 1.05 ? .28 : .2, un = A.m.ar + k * B.m.ar * (1 - lap), hA = Math.min(H * .97, W * (W < 700 ? .97 : .9) / un), wA = hA * A.m.ar, hB = hA * k, wB = hB * B.m.ar, x0 = (W - hA * un) / 2, inB = wB * (1 - lap);
          g = s.ph.first ? [[hB, wB, x0 + wA - wB * lap], [hA, wA, x0]] : [[hB, wB, x0], [hA, wA, x0 + inB]];
        }
        s.F.forEach((f, n) => {
        let h, w, x;
        if (g) [h, w, x] = g[n];
        else if (s.wide) { const u = Math.min(H, W * .56); h = f.h * u * f.m.heads; w = h * f.m.ar; x = f.x * W - w * f.m.cx; }
        else { h = Math.min(H * .985, (W * (W < 700 ? .9 : .96)) / f.m.ar); w = h * f.m.ar; x = (W - w) / 2; }
        f.w = w; f.im.style.cssText = `width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;left:${x.toFixed(1)}px`; f.im.sizes = Math.round(w) + 'px';
      }); });
    }
    const load = i => scenes[i].ready || (scenes[i].ready = Promise.all(scenes[i].F.map((f, k) => { if (i === 0 && !k) f.im.fetchPriority = 'high'; f.im.srcset = f.m.s === f.m.l ? '' : `${src(f.id, 's')} ${f.m.s}w, ${src(f.id, 'l')} ${f.m.l}w`; f.im.src = src(f.id, 'l'); return f.im.decode().catch(() => {}); })));
    async function next() {
      if (busy || RM) return; busy = true; const n = (cur + 1) % scenes.length, A = scenes[cur], B = scenes[n]; await load(n); if (paused || !seen || A !== scenes[cur]) { busy = false; return; }
      const d = Math.min(box.clientWidth * .06, 84), blur = innerWidth < 700 ? 1.5 : 2.5, anim = (el, k, o) => el.animate(k, { fill: 'both', ...o });
      const out = [anim(A.el, [{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: `blur(${blur}px)` }], { duration: OUT, easing: 'cubic-bezier(.45,0,.75,.6)' }), ...A.F.map((f, i) => anim(f.im, [{ transform: 'none' }, { transform: `translateX(${d * (1 + i * .35)}px)` }], { duration: OUT, easing: 'cubic-bezier(.5,0,.9,.7)' }))];
      await out[0].finished; A.el.classList.remove('on'); out.forEach(a => a.cancel());
      B.el.classList.add('on'); cur = n;
      const inn = [anim(B.el, [{ opacity: 0, filter: `blur(${blur}px)` }, { opacity: 1, filter: 'blur(0px)' }], { duration: 700, easing: 'cubic-bezier(.25,.4,.3,1)' }), ...B.F.map((f, i) => anim(f.im, [{ transform: `translateX(${-d * (1 + i * .35)}px)` }, { transform: 'none' }], { duration: IN, easing: 'cubic-bezier(.16,.9,.24,1)' }))];
      await Promise.all(inn.map(a => a.finished)).catch(() => {}); inn.forEach(a => a.cancel());      // nothing stays on the photo: it is shown exactly as shot
      load((n + 1) % scenes.length); busy = false; plan();
    }
    function plan() { clearTimeout(timer); if (!paused && seen && !document.hidden && root.classList.contains('ready')) timer = setTimeout(next, HOLD); }
    const btn = $('#hero-pause'); if (RM) btn.remove(); else btn.addEventListener('click', () => { paused = !paused; btn.classList.toggle('is-paused', paused); label(); plan(); });
    const label = () => btn.setAttribute('aria-label', I.T(paused ? 'hero.play' : 'hero.pause')); label(); I.onChange(label);
    WIDE.addEventListener('change', () => { busy = false; build(); plan(); }); new ResizeObserver(size).observe(box);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; plan(); }).observe(box); document.addEventListener('visibilitychange', plan); new MutationObserver(plan).observe(root, { attributes: true, attributeFilter: ['class'] });
    build(); window.DerbyHero = { next, show: async i => { await load(i); scenes[cur].el.classList.remove('on'); cur = i; scenes[i].el.classList.add('on'); clearTimeout(timer); } };
  }
  campaign(); Promise.all($$('.logo img').map(i => i.decode().catch(() => {}))).then(opening);

  /* ---------- the collection rail ---------- */
  const rack = window.DerbyRack($('#rack'), P, { start: 2, onSelect: p => DerbyShop.renderCard(p), onOpen: (p, r) => DerbyShop.openProduct(p.id, { from: r }) });
  DerbyShop.renderCard(P[rack.sel], true, false);

  /* ---------- the other displays: same rail, same hooks, another distance ---------- */
  const solos = $$('[data-hang]').map((el, i) => {
    const p = byId(el.dataset.hang), views = ['front', p.img.back ? 'back' : null].filter(Boolean), on = el.dataset.view && p.img[el.dataset.view] ? el.dataset.view : 'front';
    el.classList.add('hg'); el.style.setProperty('--idle', 5.6 + i * .7 + 's'); el.style.setProperty('--lag', -i * 1.3 + 's');
    el.innerHTML = DerbyHang.markup(p, views, on, 'd') + '<button type="button" class="hg__hit"></button>';
    const hit = $('.hg__hit', el), fit = () => { const H = parseFloat(getComputedStyle(el).getPropertyValue('--size')) / 100 * el.parentElement.clientHeight; DerbyHang.place(el, p, H); const w = Math.max(...views.map(v => DerbyHang.width(p, v, H))); hit.style.cssText = `width:${w}px;height:${H * 1.15}px;left:${-w / 2}px`; };
    const open = () => { const im = $('.hg__v.on .hg__im', el); DerbyShop.openProduct(p.id, { view: $('.hg__v.on', el).dataset.v, from: im.getBoundingClientRect() }); };
    const im0 = $('.hg__v.on .hg__im', el), ok = () => el.classList.add('ok'); im0.decode().then(ok, ok);   // garment and shadow arrive together
    hit.addEventListener('click', open); new ResizeObserver(fit).observe(el.parentElement); fit();
    return { el, p, hit, open, flip: () => DerbyHang.view(el, $('.hg__v.on', el).dataset.v === 'front' ? 'back' : 'front') };
  });
  const solo = id => solos.find(s => s.p.id === id);
  $$('[data-flip]').forEach(b => b.addEventListener('click', () => solo(b.dataset.flip).flip()));
  $$('[data-see]').forEach(b => b.addEventListener('click', () => solo(b.dataset.see).open()));
  function texts() {
    $$('[data-p]').forEach(e => { const [id, k] = e.dataset.p.split('|'), p = byId(id); if (k === 'price') e.innerHTML = `${I.money(p.price)}${p.compareAt ? ` <s>${I.money(p.compareAt)}</s>` : ''}`; else e.textContent = I.T(`p.${id}.${k}`); });
    solos.forEach(s => s.hit.setAttribute('aria-label', `${I.T('cap.open')}: ${I.T(`p.${s.p.id}.name`)}, ${I.T(`p.${s.p.id}.ed`)}`));
  }
  texts();
  document.addEventListener('click', e => { if (e.target.closest('[data-lang]')) I.set(I.lang === 'ar' ? 'en' : 'ar'); });
  I.onChange(() => { rack.label(); texts(); });

  /* ---------- scroll ---------- */
  const hdr = $('#hdr'); const onS = () => hdr.classList.toggle('solid', scrollY > 24); addEventListener('scroll', onS, { passive: true }); onS();
  const io = new IntersectionObserver(es => es.forEach(x => { if (!x.isIntersecting) return; io.unobserve(x.target); x.target.classList.add('in'); if (x.target.id === 'rack') rack.nudge(); $$('.hg', x.target).forEach((h, i) => { if (x.target.id !== 'rack') setTimeout(() => DerbyHang.swing(h, 1.5), 250 + i * 140); }); }), { rootMargin: '0px 0px -12% 0px' });
  $$('.rv, .stage, #rack').forEach(e => io.observe(e));
  const lv = new IntersectionObserver(es => es.forEach(x => x.target.classList.toggle('live', x.isIntersecting))); $$('.stage').forEach(e => lv.observe(e));

  window.DerbyReveal = c => $$('.rv, .stage', c).forEach(e => { if (!e.classList.contains('in')) io.observe(e); });
  window.DerbyApp = { enterStore: () => { location.hash = '#/products'; }, texts, relayout: () => rack.layout(), step: d => rack.select(rack.sel + d), rectOf: id => rack.rectOf(id) };
})();
