/* ===== Derby Store — the hanging rail =====
   DerbyHang : one garment on one hanger. The hook grips the rail and never moves off it; the garment
               hangs from that point at its real scale and swings from it like a pendulum.
   DerbyRack : the collection rail. Every garment has a `turn` from 0 (seen from its side) to 1 (facing you).
               Desktop: all of them fit the width. Phone: the garment in the middle faces you, swipe for the next.
   Nothing is rotated in 3D: the front photo opens over the side photo while both hang from the same hook. */
(function () {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HANG = window.DERBY_HANG;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
  const DROP = .115;                                                   // rail → top of a hood, in garment heights
  const WIRE = '<svg class="hg__wire" viewBox="0 0 16 100" preserveAspectRatio="none" aria-hidden="true"></svg>';
  const HOOK = `<svg class="hg__hook" viewBox="0 0 24 40" aria-hidden="true"><path class="k1" d="M10 40V13C10 4.5 20.5 4.5 20.5 13v3.5"/><path class="k2" d="M10 40V13C10 4.5 20.5 4.5 20.5 13v3.5"/><path class="k3" d="M9.2 40V13c0-3 1.4-5 3.4-5.9"/></svg><i class="hg__wire"></i>`;

  const Hang = window.DerbyHang = {
    DROP,
    markup(p, views, on, size = 'r', tag = true) {
      return `<div class="hg__swing"><div class="hg__idle">${HOOK}${views.map(k => `<div class="hg__v${k === on ? ' on' : ''}" data-v="${k}"><img class="hg__sh" src="img/p/${p.img[k]}-s.webp" alt="" aria-hidden="true" draggable="false"><i class="hg__neck"></i><img class="hg__im" src="img/p/${p.img[k]}-${size}.webp" alt="${k === on ? `${window.T(`p.${p.id}.name`)} — ${window.T('pd.' + k)}` : ''}" draggable="false" decoding="async"></div>`).join('')}${tag ? `<span class="hg__tag"><i></i><b>JOD ${p.price}</b></span>` : ''}</div></div>`;
    },
    /* puts every photo of a garment on its hook, H = height of a hood-up hoodie in px */
    place(el, p, H) {
      el.style.setProperty('--H', H + 'px'); let deep = 0; const V = [...el.querySelectorAll('.hg__v')], up = Math.min(...V.map(v => HANG[p.img[v.dataset.v]].top));   // no hood to clear: the hanger sits closer to the rail
      V.forEach(v => {
        const g = HANG[p.img[v.dataset.v]], h = g.h * H, w = h * g.ar, tp = g.top - up; deep = Math.max(deep, tp); v.style.setProperty('--nx', g.hx * 100 + '%');
        v.style.cssText += `;width:${w}px;height:${h}px;left:${-w * g.hx}px;top:${(DROP + tp) * H}px;transform-origin:${g.hx * 100}% 0`;
      });
      el.style.setProperty('--wire', (DROP + deep) * H + 'px');
    },
    width: (p, v, H) => { const g = HANG[p.img[v]]; return g.h * g.ar * H; },
    half: (p, v, H) => { const g = HANG[p.img[v]], w = g.h * g.ar * H; return [w * g.hx, w * (1 - g.hx)]; },
    /* side ⇄ front ⇄ back: the new view opens from the hanger outwards, the old one stays until it is covered */
    view(el, k) {
      const old = el.querySelector('.hg__v.on'), nw = el.querySelector(`.hg__v[data-v="${k}"]`); if (!nw || old === nw) return;
      el.querySelectorAll('.hg__v').forEach(v => v.classList.remove('on', 'was')); old.classList.add('was'); nw.classList.add('on');
      if (RM) return;
      const thin = Math.min(1, old.offsetWidth / nw.offsetWidth), from = thin < .8 ? mix(thin, 1, .35) : .94;
      nw.animate([{ opacity: 0, transform: `scaleX(${from})` }, { opacity: 1, offset: .55 }, { opacity: 1, transform: 'none' }], { duration: 640, easing: 'cubic-bezier(.3,.7,.2,1)' });
      old.animate([{ opacity: 1 }, { opacity: 1, offset: .45 }, { opacity: 0 }], { duration: 560, easing: 'linear' });
      Hang.swing(el, .8);
    },
    swing(el, deg) { if (!RM) el.querySelector('.hg__swing').animate([0, 1, -.62, .36, -.18, .07, 0].map(k => ({ transform: `rotate(${k * deg}deg)`, easing: 'ease-in-out' })), { duration: 3000 }); },
    /* the large presentation: the chosen garment travels from its place on the rail to this rail */
    solo(el, p, on, from, intro) {
      const stage = el.parentElement;
      const fit = () => { const W = stage.clientWidth, h = stage.clientHeight; if (!W) return; const wide = Math.max(...[...el.querySelectorAll('.hg__v')].map(v => HANG[p.img[v.dataset.v]].ar * HANG[p.img[v.dataset.v]].h)); Hang.place(el, p, Math.min((h - 66) / (1.06 + DROP), (W - 36) / wide)); };
      fit(); if (el._ro) el._ro.disconnect(); el._ro = new ResizeObserver(fit); el._ro.observe(stage);
      if (!intro || RM) return;
      if (from) {
        const im = el.querySelector('.hg__v.on .hg__im').getBoundingClientRect(), s = from.height / im.height, o = el.getBoundingClientRect();
        el.style.transformOrigin = '0 0';
        el.animate([{ transform: `translate(${from.left - (im.left - o.left) * s - o.left}px,${from.top - (im.top - o.top) * s - o.top}px) scale(${s})` }, { transform: 'none' }], { duration: 950, easing: 'cubic-bezier(.22,.8,.2,1)' });
      }
      setTimeout(() => Hang.swing(el, 1), from ? 700 : 150);
    }
  };

  window.DerbyRack = function (root, products, opt) {
    const N = products.length, NARROW = () => innerWidth < 1000;
    root.innerHTML = `<div class="rail"></div><div class="track">${products.map((p, i) => `<div class="hg" data-i="${i}" style="--idle:${5.2 + (i * 1.37) % 2.3}s;--lag:-${(i * 1.9) % 5}s">${Hang.markup(p, ['side', 'front'], 'side')}<button type="button" class="hg__hit"></button></div>`).join('')}</div>`;
    const E = [...root.querySelectorAll('.hg')].map((el, i) => ({ el, p: products[i], sw: el.querySelector('.hg__swing'), s: el.querySelector('[data-v=side]'), f: el.querySelector('[data-v=front]'), hit: el.querySelector('.hg__hit'), x: 0, px: null, v: 0, a: 0, w: 0, t: 0, dim: 0 }));
    let sel = opt.start || 0, H = 0, vw = 0, gap = 0, narrow = false, c = sel, cv = 0, raf = 0, drag = null, lastT = 0, first = true;
    const W = (e, t) => mix(Hang.width(e.p, 'side', H), Hang.width(e.p, 'front', H), t);
    const L = (e, t) => mix(Hang.half(e.p, 'side', H)[0], Hang.half(e.p, 'front', H)[0], t);

    function layout() {
      vw = root.clientWidth; narrow = NARROW(); const room = root.clientHeight - 30, sum = h => products.reduce((s, p, i) => s + Hang.width(p, i === sel ? 'front' : 'side', h), 0);
      if (narrow) { H = clamp(Math.min(room / (1.06 + DROP), vw * .98), 200, 520); gap = Math.max(16, vw * .055); }
      else { H = Math.min(room / (1.06 + DROP), 640); const pad = vw * .05; const min = .09; const need = (sum(1) + (N - 1) * min); H = Math.min(H, (vw - 2 * pad) / need); gap = clamp((vw - 2 * pad - sum(H)) / (N - 1), H * min, H * .36); }
      E.forEach(e => { Hang.place(e.el, e.p, H); const w = Hang.width(e.p, 'side', H); e.hit.style.cssText = `width:${w + Math.min(gap, 40)}px;height:${H * (1.04 + DROP)}px;left:${-(w + Math.min(gap, 40)) / 2}px`; e.px = null; });
      if (first) { first = false; E.forEach((e, i) => { e.t = i === sel ? 1 : 0; }); }
      c = narrow ? sel : c; draw(0); kick();
    }
    /* positions are a pure function of how far each garment is turned, so neighbours always make exactly enough room */
    function positions() {
      const w = E.map(e => W(e, e.t)); let x = 0; const at = E.map((e, i) => { const r = x + L(e, e.t); x += w[i] + gap; return r; }); const total = x - gap;
      if (!narrow) { const o = (vw - total) / 2; return at.map(a => a + o); }
      const i = clamp(Math.floor(c), 0, N - 1), j = Math.min(N - 1, i + 1), mid = k => at[k] - L(E[k], E[k].t) + w[k] / 2, o = vw / 2 - mix(mid(i), mid(j), clamp(c, 0, N - 1) - i) + (c < 0 ? -c : c > N - 1 ? N - 1 - c : 0) * vw * .3;
      return at.map(a => a + o);
    }
    function draw(dt) {
      if (narrow) E.forEach((e, i) => { e.t = ss(0, 1, 1 - Math.min(1, Math.abs(i - clamp(c, 0, N - 1)))); });
      const X = positions(); let live = false;
      E.forEach((e, i) => {
        const x = X[i], t = e.t; if (e.px === null) { e.px = x; e.v = 0; }
        if (dt && !RM) {                                               // a damped pendulum pushed by the hook's own acceleration
          const nv = (x - e.px) / dt, acc = clamp((nv - e.v) / dt, -26, 26); e.v = nv; const k = .0135 + (i % 3) * .0016;
          e.w += (-k * e.a - .052 * e.w - acc * .055) * dt; e.a = clamp(e.a + e.w * dt, -5, 5); if (Math.abs(e.a) > .02 || Math.abs(e.w) > .01) live = true; else e.a = e.w = 0;
        }
        e.px = x; e.el.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`; e.sw.style.transform = `rotate(${e.a.toFixed(3)}deg)`;
        const fo = ss(.5, .63, t), so = 1 - ss(.57, .7, t), a = Hang.width(e.p, 'side', H) / Hang.width(e.p, 'front', H);
        e.f.style.opacity = fo; e.f.style.transform = `scaleX(${mix(mix(a, 1, .3), 1, ss(.15, 1, t)).toFixed(4)})`; e.f.style.visibility = fo ? 'visible' : 'hidden';
        e.s.style.opacity = so; e.s.style.transform = `scaleX(${(1 + .16 * ss(0, .8, t)).toFixed(4)})`; e.s.style.visibility = so ? 'visible' : 'hidden';
        e.el.style.zIndex = Math.round(t * 20) + 1;
      });
      return live;
    }
    function loop(now) {
      raf = 0; const dt = clamp((now - lastT) / 16.67, .3, 2.5); lastT = now; let act = false;
      if (narrow) { if (!drag) { const d = sel - c; cv = (cv + d * .055 * dt) * Math.pow(.72, dt); c += cv * dt; if (Math.abs(d) < .0008 && Math.abs(cv) < .0008) { c = sel; cv = 0; } else act = true; } }
      else E.forEach((e, i) => { const g = i === sel ? 1 : 0, d = g - e.t; if (Math.abs(d) > .002) { e.t += d * (1 - Math.pow(.885, dt)); act = true; } else e.t = g; });
      if (draw(dt)) act = true; if (act || drag) kick();
    }
    const kick = () => { if (!raf) { raf = requestAnimationFrame(loop); if (performance.now() - lastT > 100) lastT = performance.now(); } };
    function select(i, quiet) {
      i = clamp(i, 0, N - 1); const ch = i !== sel; sel = i; E.forEach((e, k) => { e.el.classList.toggle('sel', k === i); e.hit.setAttribute('aria-pressed', k === i); });
      if (RM) { c = sel; E.forEach((e, k) => { e.t = k === sel ? 1 : 0; }); draw(0); } else kick();
      if (ch && !quiet) opt.onSelect(products[sel], sel);
    }
    const label = () => E.forEach(e => e.hit.setAttribute('aria-label', `${window.T('p.' + e.p.id + '.name')}, ${window.T('p.' + e.p.id + '.ed')}, JOD ${e.p.price}`));
    const rect = i => { const im = E[i].f.querySelector('.hg__im').getBoundingClientRect(); return im; };

    root.addEventListener('pointerdown', ev => { if (!narrow || ev.button) return; drag = { id: ev.pointerId, x: ev.clientX, c, t: performance.now(), lx: ev.clientX, v: 0, moved: false }; });
    addEventListener('pointermove', ev => {
      if (!drag || ev.pointerId !== drag.id) return; const dx = ev.clientX - drag.x; if (!drag.moved && Math.abs(dx) < 7) return; drag.moved = true;
      const step = (Hang.width(products[0], 'front', H) + Hang.width(products[0], 'side', H)) / 2 + gap, now = performance.now(); drag.v = mix(drag.v, (ev.clientX - drag.lx) / Math.max(1, now - drag.t), .5); drag.lx = ev.clientX; drag.t = now;
      let n = drag.c - dx / step; if (n < 0) n *= .4; if (n > N - 1) n = N - 1 + (n - N + 1) * .4; c = n; const near = clamp(Math.round(c), 0, N - 1); if (near !== sel) select(near); kick();
    });
    const up = ev => { if (!drag || ev.pointerId !== drag.id) return; const d = drag; drag = null; if (!d.moved) return; root.dataset.moved = '1'; setTimeout(() => delete root.dataset.moved, 60); cv = -d.v * .02; select(clamp(Math.round(c - clamp(d.v * .5, -.6, .6)), 0, N - 1)); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
    E.forEach((e, i) => {
      if (mouse) e.hit.addEventListener('pointerenter', () => { if (!narrow) select(i); });
      e.hit.addEventListener('focus', () => { if (e.hit.matches(':focus-visible')) select(i); });
      e.hit.addEventListener('click', () => { if (root.dataset.moved) return; if (i === sel && (narrow ? Math.abs(c - i) < .3 : true)) opt.onOpen(products[i], rect(i)); else select(i); });
    });
    new ResizeObserver(layout).observe(root); new IntersectionObserver(([x]) => root.classList.toggle('live', x.isIntersecting)).observe(root);
    label(); select(sel, true); layout();
    return { select, layout, label, get sel() { return sel; }, rectOf: id => rect(products.findIndex(p => p.id === id)), nudge() { E.forEach((e, i) => { e.w += (i % 2 ? .1 : .14); }); kick(); } };
  };
})();
