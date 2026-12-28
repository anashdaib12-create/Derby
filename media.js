/* ===== Product pictures. Loaded before shop.js: a saved bag needs them as soon as the page opens. ===== */
(function () {
  const T = window.DerbyI18n.T, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), pt = (p, k) => esc(T(`p.${p.id}.${k}`));
  const pic = (n, alt = '', sizes = '50vw', lazy = true) => n.includes('/') ? `<img src="${n}" alt="${alt}" width="900" height="900"${lazy ? ' loading="lazy"' : ''} decoding="async">` : `<img src="img/c/${n}-1400.webp" srcset="img/c/${n}-700.webp 700w, img/c/${n}-1400.webp 1400w" sizes="${sizes}" alt="${alt}" width="1400" height="1400"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
  /* ---------- product pictures: supplied photo → the store's own photo → colour plate ---------- */
  function media(p, i = 0, cls = '') {
    if (p.img.front) return `<span class="md md--hood ${cls}"><img src="img/p/${p.img.front}-d.webp" alt="${pt(p, 'name')}" width="1100" height="1400" loading="lazy" decoding="async"></span>`;
    if (p.photos[i]) return `<span class="md ${p.ball ? 'md--ball' : ''} ${cls}">${pic(p.photos[i], pt(p, 'name'), cls === 'thumb' ? '90px' : '(max-width: 999px) 92vw, 46vw')}</span>`;
    const bands = p.check ? `<i class="chk" style="--a:${p.tone[0]};--b:${p.tone[1]};--c:${p.tone[2]}"></i>` : p.tone.map(c => `<i style="background:${c}"></i>`).join('');
    return `<span class="md md--plate ${cls}"><span class="plate__c">${bands}</span><span class="plate__t">${T('p.nophoto')}</span>${p.remote[i] ? `<img data-remote src="${p.remote[i]}" alt="${pt(p, 'name')}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}</span>`;
  }
  window.DerbyMedia = Object.assign(media, { pic,
    gallery(p) { const n = Math.max(1, p.photos.length || p.remote.length); return `<div class="gal gal--ph gal--n${Math.min(n, 4)}${p.ball ? ' gal--ball' : ''}">${Array.from({ length: n }, (_, i) => media(p, i, 'big')).join('')}</div>`; },
    start() {}
  });
  document.addEventListener('load', e => { if (e.target.matches && e.target.matches('[data-remote]') && e.target.naturalWidth > 1) e.target.parentElement.classList.add('has'); }, true);
  document.addEventListener('error', e => { if (e.target.matches && e.target.matches('[data-remote]')) e.target.remove(); }, true);
})();
