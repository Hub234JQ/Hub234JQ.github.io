// ---------- Helpers ----------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bare = (u) => u.replace(/^https?:\/\//, '');
const ARROW = '→';

// Data files reference the original .jpg/.png; the site serves WebP copies made by optimize_images.py:
// name.webp (full size) and name-sm.webp (max 720px wide).
const webp = (src, small) => src.replace(/\.(jpe?g|png)$/i, small ? '-sm.webp' : '.webp');
const srcset = (src) => `${webp(src, true)} 720w, ${webp(src)} 1280w`;

// Image with gradient fallback (used for covers & cards). opts: { eager, sizes }
function media(p, cls = 'project__media', src = p.cover || `images/projects/${p.id}.jpg`, alt = p.coverAlt || `${p.title} screenshot`, opts = {}) {
  const [h1, h2] = p.colors || [];
  const load = opts.eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  return `<div class="${cls}" data-fallback="${esc(p.title.split(' ')[0])}" style="--h1:${h1};--h2:${h2}">
    <img src="${webp(src, true)}" srcset="${srcset(src)}" sizes="${opts.sizes || '(max-width: 720px) 92vw, 560px'}" alt="${esc(alt)}" ${load} decoding="async" onerror="this.parentElement.classList.add('is-empty');this.remove()" />
  </div>`;
}
const COVER = { eager: true, sizes: '(max-width: 1200px) 100vw, 1160px' };
const tags = (list = [], max = 99) => `<ul class="tags">${list.slice(0, max).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
const badge = (p) => (p.badge ? ` <span class="badge">${esc(p.badge)}</span>` : '');
const detailUrl = (p) => `project.html?id=${encodeURIComponent(p.id)}`;
const GH_ICON = '<svg class="gh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>';

// ---------- Shared photo gallery + lightbox ----------
// items: [{ src, caption }]. Renders a masonry grid; call mountLightbox(items, title) after inserting it.
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
function galleryHTML(items, title, word = 'photo') {
  if (!items.length) return '';
  return `<section class="d-gallery" id="gallery">
    <div class="d-gallery__head">
      <p class="kicker">Gallery · ${plural(items.length, word)}</p>
      <div class="strip__btns">
        <button type="button" class="strip__nav strip__prev" aria-label="Scroll gallery left">‹</button>
        <button type="button" class="strip__nav strip__next" aria-label="Scroll gallery right">›</button>
      </div>
    </div>
    <div class="masonry" tabindex="0" aria-label="${esc(title)} gallery, scroll sideways">${items.map((it, n) => `
      <figure class="masonry__item">
        <button type="button" class="masonry__btn" data-lb="${n}" aria-label="Open ${word} ${n + 1}${it.caption ? ': ' + esc(it.caption) : ''}">
          <img src="${webp(it.src, true)}" srcset="${webp(it.src, true)} 720w, ${webp(it.src)} 1600w" sizes="(max-width: 720px) 78vw, 660px" alt="${esc(it.caption || `${title} ${word} ${n + 1}`)}" loading="${n < 3 ? 'eager' : 'lazy'}" decoding="async" />
        </button>
        ${it.caption ? `<figcaption>${esc(it.caption)}</figcaption>` : ''}
      </figure>`).join('')}</div></section>
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="${esc(title)} ${word}s" hidden>
      <button type="button" class="lightbox__close" aria-label="Close">×</button>
      <button type="button" class="lightbox__nav lightbox__prev" aria-label="Previous">‹</button>
      <figure><img alt="" /><figcaption></figcaption></figure>
      <button type="button" class="lightbox__nav lightbox__next" aria-label="Next">›</button>
    </div>`;
}
function mountLightbox(items, title) {
  // Horizontal strip: arrow buttons scroll ~80% of the visible width; fade/arrows update at the ends.
  const strip = $('.masonry');
  if (strip) {
    const prevB = $('.strip__prev'), nextB = $('.strip__next');
    const update = () => {
      const max = strip.scrollWidth - strip.clientWidth - 2;
      if (prevB) prevB.disabled = strip.scrollLeft <= 2;
      if (nextB) nextB.disabled = strip.scrollLeft >= max;
      strip.classList.toggle('is-end', strip.scrollLeft >= max);
      if (prevB && nextB && max <= 0) prevB.parentElement.style.visibility = 'hidden';
      else if (prevB) prevB.parentElement.style.visibility = '';
    };
    const by = (dir) => strip.scrollBy({ left: dir * strip.clientWidth * 0.8, behavior: 'smooth' });
    prevB && prevB.addEventListener('click', () => by(-1));
    nextB && nextB.addEventListener('click', () => by(1));
    strip.addEventListener('scroll', update, { passive: true });
    $$('img', strip).forEach((im) => {
      const done = () => { im.parentElement.classList.add('is-loaded'); update(); };
      if (im.complete && im.naturalWidth) done(); else im.addEventListener('load', done);
    });
    window.addEventListener('resize', update);
    update();
  }
  const lb = $('#lightbox');
  if (!lb || !items.length) return;
  const lbImg = $('img', lb), lbCap = $('figcaption', lb);
  let cur = 0, opener = null;
  const show = (n) => {
    cur = (n + items.length) % items.length;
    const it = items[cur];
    lbImg.src = webp(it.src);
    lbImg.alt = it.caption || `${title} ${cur + 1}`;
    lbCap.textContent = `${it.caption ? it.caption + ' · ' : ''}${cur + 1} / ${items.length}`;
  };
  const open = (n, btn) => { opener = btn; show(n); lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lightbox__close', lb).focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; if (opener) opener.focus(); };
  $$('[data-lb]').forEach((b) => b.addEventListener('click', () => open(+b.dataset.lb, b)));
  $('.lightbox__close', lb).addEventListener('click', close);
  $('.lightbox__prev', lb).addEventListener('click', () => show(cur - 1));
  $('.lightbox__next', lb).addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  // Keep keyboard focus inside the viewer while it's open (Tab / Shift+Tab cycle its buttons).
  lb.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('button', lb);
    const i = f.indexOf(document.activeElement);
    e.preventDefault();
    f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
}


// ---------- Preview pop-up: "Try the demo" / "Visit site" open in-page instead of a new tab ----------
const samePath = (a, b) => { try { const x = new URL(a, location.href), y = new URL(b, location.href); const h = (u) => (u.host === location.host ? 'hub234jq.github.io' : u.host.replace(/^www\./, '')); return h(x) === h(y) && x.pathname.replace(/index\.html$/, '') === y.pathname.replace(/index\.html$/, '') && (x.host !== 'www.youtube.com' || x.search === y.search); } catch { return false; } };
const previewVer = (p, url) => (p.preview?.versions || []).findIndex((v) => samePath(v.open || v.url, url) || samePath(v.url, url));
const pvAttrs = (p, url) => { const i = previewVer(p, url); return i < 0 ? '' : ` data-preview="${p.id}" data-pver="${i}"`; };

// ---------- Home: project cards ----------
const selected = $('#selected-projects');
if (selected) {
  const params = new URLSearchParams(location.search);
  if (['cat', 'sort', 'q', 'live'].some(key => params.has(key))) {
    location.replace('work.html' + location.search + location.hash);
  }
  const featuredProjects = PROJECTS.filter(p => p.homeFeatured && !/in progress|pending/i.test(p.badge || ''));
  selected.innerHTML = featuredProjects.map(p => {
    const cover = p.homeCover || p.cover || `images/projects/${p.id}.jpg`;
    const alt = p.homeCoverAlt || p.coverAlt || `${p.title} screenshot`;
    return `<article class="project">
      ${media(p, 'project__media', cover, alt)}
      <div class="project__body">
        <h3><a class="project__title" href="${detailUrl(p)}">${esc(p.title)}</a></h3>
        <p>${esc(p.cardSummary || p.summary)}</p>
        <a class="link" href="${detailUrl(p)}">See how I built it ${ARROW}</a>
      </div>
    </article>`;
  }).join('');
  $('.all-projects').textContent = `Explore all ${PROJECTS.length} projects →`;
}
const grid = $('#projects');
if (grid && typeof PROJECTS !== 'undefined') {
  grid.innerHTML = PROJECTS.map((p) => `
    <article class="project reveal" data-cat="${p.category}" data-id="${p.id}">
      ${media(p)}
      <div class="project__body">
        <h3><a class="project__title" href="${detailUrl(p)}">${esc(p.title)}</a>${badge(p)}</h3>
        <p>${esc(p.cardSummary || p.summary)}</p>
        ${tags(p.stack, 2)}
        <div class="project__actions">
          <a class="link" href="${detailUrl(p)}">View details ${ARROW}</a>
          ${p.links && p.links[0] ? `<a class="link link--ext" href="${p.links[0].url}" target="_blank" rel="noopener"${pvAttrs(p, p.links[0].url)}>${esc(p.links[0].label)} ${previewVer(p, p.links[0].url) < 0 ? '↗' : '▸'}</a>` : ''}
          ${p.github ? `<a class="link link--ext" href="${p.github}" target="_blank" rel="noopener">${GH_ICON} GitHub</a>` : ''}
        </div>
      </div>
    </article>`).join('');
}

// ---------- Project detail page ----------
const detail = $('#project-detail');
if (detail && typeof PROJECTS !== 'undefined') {
  const id = new URLSearchParams(location.search).get('id');
  const i = PROJECTS.findIndex((p) => p.id === id);
  if (i === -1) {
    detail.innerHTML = `<div class="container notfound"><h1>Project not found</h1><p class="lead">That project doesn't exist or has moved.</p><a class="btn" href="work.html">Back to all work</a></div>`;
  } else {
    const p = PROJECTS[i];
    const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    document.title = `${p.title} — Kok Jun Qi`;
    const shots = (p.gallery || []).map((g) => (typeof g === 'string' ? { src: g, caption: '' } : g));
    const facts = [['Year', p.year], ['Where', p.place], ['My role', p.role], ['Team', p.team]].filter(([, v]) => v);

    detail.innerHTML = `
      <section class="d-hero">
        <div class="hero__glow" aria-hidden="true"></div>
        <div class="container">
          <p class="kicker">${esc(p.category === 'data' ? 'Data & AI' : p.category === 'design' ? 'Design & Media' : p.category === 'mobile' ? 'Mobile' : p.category === 'game' ? 'Games' : 'Web')}${p.badge ? ' · ' + esc(p.badge) : ''}</p>
          <h1>${esc(p.title)}</h1>
          <p class="lead">${esc(p.summary)}</p>
          ${p.links?.length || p.linkNote || p.github ? `<div class="hero__cta">
            ${(p.links || []).map((l, n) => `<a class="btn ${n ? 'btn--ghost' : ''}" href="${l.url}" target="_blank" rel="noopener"${pvAttrs(p, l.url)}>${previewVer(p, l.url) < 0 ? esc(l.label) + ' ↗' : '▶ ' + esc(l.label)}</a>`).join('')}
            ${p.github ? `<a class="btn ${p.links?.length ? 'btn--ghost' : ''}" href="${p.github}" target="_blank" rel="noopener">${GH_ICON} View code on GitHub</a>` : ''}
            ${p.linkNote ? `<span class="link--soon">${esc(p.linkNote)}</span>` : ''}
          </div>` : ''}
        </div>
      </section>

      <div class="container">

        <div class="d-grid">
          <aside class="d-facts reveal">
            <dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
            <p class="kicker">Built with</p>
            ${tags(p.stack)}
            ${shots.length ? `<a class="btn btn--small d-facts__btn" href="#gallery">See ${plural(shots.length, 'screenshot')} ↓</a>` : ''}
          </aside>

          <div class="d-body">
            ${p.stats ? `<dl class="d-stats reveal">${p.stats.map((s) => `<div><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd></div>`).join('')}</dl>` : ''}
            ${p.problem ? `<section class="reveal"><p class="kicker">The problem</p><p>${esc(p.problem)}</p></section>` : ''}
            ${p.solution ? `<section class="reveal"><p class="kicker">The solution</p><p>${esc(p.solution)}</p></section>` : ''}
            ${p.contributions?.length ? `<section class="reveal"><p class="kicker">What I did</p><ul class="d-list">${p.contributions.map((c) => `<li>${c}</li>`).join('')}</ul></section>` : ''}
            ${p.learned ? `<section class="reveal"><p class="kicker">What I learned</p><blockquote>${esc(p.learned)}</blockquote></section>` : ''}
            ${p.note ? `<p class="d-note reveal">${esc(p.note)}</p>` : ''}
          </div>
        </div>

        ${stackHTML(p)}

        ${previewHTML(p)}

        ${galleryHTML(shots, p.title, 'screenshot')}

        <nav class="d-nav" aria-label="More projects">
          <a href="${detailUrl(prev)}"><span>← Previous</span><strong>${esc(prev.title)}</strong></a>
          <a href="${detailUrl(next)}" class="d-nav__next"><span>Next →</span><strong>${esc(next.title)}</strong></a>
        </nav>
      </div>`;
    mountLightbox(shots, p.title);
    mountStack(p);
    mountPreview(p);
  }
}


// ---------- Interactive layer stack ("click a layer to inspect") ----------
function stackPanel(p, n) { const l = p.layers[n]; return `<p class="kicker">Layer ${String(n + 1).padStart(2, '0')} · ${l.owner === 'Mine' ? 'Built by me' : l.owner === 'Team' ? 'Built by teammates' : 'Shared with the team'}</p><h3>${esc(l.name)}</h3><p>${esc(l.text)}</p>${tags(l.tags)}`; }
function stackHTML(p) {
  if (!p.layers?.length) return '';
  return `<section class="stack reveal" aria-labelledby="stack-h">
    <div class="stack__head"><h2 id="stack-h">How it's built</h2><p class="stack__hint">${p.layers.length}-layer stack · click a layer to inspect</p></div>
    <div class="stack__body">
      <ul class="stack__list" role="tablist" aria-label="Layers">${p.layers.map((l, n) => `<li><button type="button" class="stack__tab" role="tab" id="stack-t${n}" aria-controls="stack-panel" aria-selected="${n === 0}" tabindex="${n ? -1 : 0}" data-n="${n}"><span>L${n + 1}</span>${esc(l.name)}<em class="${l.owner === 'Mine' ? 'is-mine' : ''}">${esc(l.owner)}</em></button></li>`).join('')}</ul>
      <div class="stack__panel" id="stack-panel" role="tabpanel" aria-labelledby="stack-t0" tabindex="0">${stackPanel(p, 0)}</div>
    </div>
  </section>`;
}
function mountStack(p) {
  const panel = $('#stack-panel'); if (!panel) return;
  const tabs = $$('.stack__tab');
  const pick = (n, focus) => {
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === n); t.tabIndex = k === n ? 0 : -1; });
    panel.setAttribute('aria-labelledby', `stack-t${n}`);
    panel.innerHTML = stackPanel(p, n);
    panel.classList.remove('is-swap'); void panel.offsetWidth; panel.classList.add('is-swap');
    if (focus) tabs[n].focus();
  };
  tabs.forEach((t, n) => {
    t.addEventListener('click', () => pick(n));
    t.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); pick((n + d + tabs.length) % tabs.length, true); }
      if (e.key === 'Home') { e.preventDefault(); pick(0, true); }
      if (e.key === 'End') { e.preventDefault(); pick(tabs.length - 1, true); }
    });
  });
}

// ---------- Live preview (old sites shown right inside the portfolio) ----------
// A project with `preview: { versions: [{label, url}], phone: true }` gets an embedded, click-to-load
// preview with version tabs and a desktop / phone switch. Nothing loads until the visitor asks.
function previewHTML(p) {
  const pv = p.preview;
  if (!pv?.versions?.length) return '';
  const v = pv.versions;
  return `
    <section class="d-preview reveal" id="preview" aria-label="Live preview">
      <div class="d-preview__head">
        <p class="kicker">${pv.video ? 'Watch' : 'Live preview'}</p>
        <div class="d-preview__tools">
          ${v.length > 1 ? `<div class="seg" role="tablist" aria-label="Version">${v.map((x, n) => `<button type="button" role="tab" class="seg__b" data-ver="${n}" aria-selected="${n === 0}">${esc(x.label)}</button>`).join('')}</div>` : ''}
          ${pv.video ? '' : `<div class="seg" role="group" aria-label="Screen size">
            <button type="button" class="seg__b" data-size="desktop" aria-pressed="${!pv.phone}">Desktop</button>
            <button type="button" class="seg__b" data-size="phone" aria-pressed="${!!pv.phone}">Phone</button>
          </div>`}
          <button type="button" class="btn btn--small btn--ghost d-preview__full" data-full aria-label="Show the preview fullscreen">⛶ Fullscreen</button>
          <a class="btn btn--small btn--ghost d-preview__open" href="${esc(v[0].open || v[0].url)}" target="_blank" rel="noopener">${pv.video ? 'Watch on YouTube' : 'Open in new tab'} ↗</a>
        </div>
      </div>
      <div class="d-preview__stage ${pv.phone ? 'is-phone' : ''}">
        <div class="d-preview__frame">
          <div class="d-preview__bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><span class="d-preview__url">${esc(bare(v[0].open || v[0].url))}</span><button type="button" class="d-preview__exit" data-exit>Exit fullscreen <kbd>Esc</kbd></button></div>
          <div class="d-preview__screen">
            <button type="button" class="d-preview__load" data-load><span class="pl-btn">${pv.video ? '▶ Play the video' : '▶ Load the live preview'}</span><span>${pv.video ? 'Plays right here' : 'Runs right here, or go ⛶ Fullscreen'}</span></button>
          </div>
        </div>
      </div>
      ${pv.note ? `<p class="d-preview__note">${esc(pv.note)}</p>` : ''}
    </section>`;
}
function mountPreview(p) {
  const pv = p.preview, root = document.getElementById('preview');
  if (!pv?.versions?.length || !root) return;
  const screen = root.querySelector('.d-preview__screen'), stage = root.querySelector('.d-preview__stage');
  const urlEl = root.querySelector('.d-preview__url'), open = root.querySelector('.d-preview__open');
  let ver = 0, loaded = false;
  const show = () => {
    const x = pv.versions[ver];
    urlEl.textContent = bare(x.open || x.url);
    open.href = x.open || x.url;
    if (!loaded) return;
    screen.innerHTML = `<iframe src="${esc(x.url)}${pv.video ? (x.url.includes('?') ? '&' : '?') + 'autoplay=1&rel=0' : ''}" title="${esc(p.title)} — ${esc(x.label)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  };
  // Fullscreen: real browser fullscreen where supported (Esc exits even while the embedded site has focus);
  // otherwise (e.g. iPhone Safari) a full-window overlay that Esc or the Exit button closes.
  const enterFull = () => {
    const fallback = () => { stage.classList.add('is-full'); document.body.classList.add('preview-locked'); };
    if (stage.requestFullscreen) stage.requestFullscreen().catch(fallback);
    else fallback();
  };
  const exitFull = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    stage.classList.remove('is-full'); document.body.classList.remove('preview-locked');
  };
  document.addEventListener('fullscreenchange', () => stage.classList.toggle('in-full', document.fullscreenElement === stage));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && stage.classList.contains('is-full')) exitFull(); });
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-load]')) { loaded = true; show(); return; }
    if (e.target.closest('[data-full]')) { if (!loaded) { loaded = true; show(); } enterFull(); return; }
    if (e.target.closest('[data-exit]')) { exitFull(); return; }
    const vb = e.target.closest('[data-ver]');
    if (vb) {
      ver = +vb.dataset.ver;
      root.querySelectorAll('[data-ver]').forEach((b) => b.setAttribute('aria-selected', String(b === vb)));
      show();
    }
    const sb = e.target.closest('[data-size]');
    if (sb) {
      const was = stage.classList.contains('is-phone');
      stage.classList.toggle('is-phone', sb.dataset.size === 'phone');
      root.querySelectorAll('[data-size]').forEach((b) => b.setAttribute('aria-pressed', String(b === sb)));
      // Apps that pick their layout by screen width (e.g. the MusterGo demo) need a reload to switch.
      if (pv.reloadOnResize && loaded && was !== stage.classList.contains('is-phone')) setTimeout(show, 380);
    }
  });
}


function openPreviewModal(p, ver = 0, opener = null) {
  const pv = p.preview; if (!pv?.versions?.length) return;
  const v = pv.versions;
  const wrap = document.createElement('div');
  wrap.className = 'pm';
  wrap.innerHTML = `
    <div class="pm__panel" role="dialog" aria-modal="true" aria-label="${esc(p.title)}: live preview">
      <div class="pm__head">
        <div class="pm__title"><b>${esc(p.title)}</b><span>${pv.video ? 'Video' : 'Live preview'} · runs right here</span></div>
        <div class="pm__tools">
          ${v.length > 1 ? `<div class="seg" role="tablist" aria-label="Version">${v.map((x, n) => `<button type="button" role="tab" class="seg__b" data-ver="${n}" aria-selected="${n === ver}">${esc(x.label)}</button>`).join('')}</div>` : ''}
          ${pv.video ? '' : `<div class="seg" role="group" aria-label="Screen size"><button type="button" class="seg__b" data-size="desktop" aria-pressed="${!pv.phone}">Desktop</button><button type="button" class="seg__b" data-size="phone" aria-pressed="${!!pv.phone}">Phone</button></div>`}
          <button type="button" class="btn btn--small btn--ghost" data-full>⛶ Fullscreen</button>
          <a class="btn btn--small btn--ghost pm__open" target="_blank" rel="noopener">${pv.video ? 'YouTube' : 'New tab'} ↗</a>
          <button type="button" class="pm__close" data-close aria-label="Close (Esc)">×</button>
        </div>
      </div>
      <div class="d-preview__stage pm__stage ${pv.phone ? 'is-phone' : ''}">
        <div class="d-preview__frame">
          <div class="d-preview__bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><span class="d-preview__url"></span><button type="button" class="d-preview__exit" data-exit>Exit fullscreen <kbd>Esc</kbd></button></div>
          <div class="d-preview__screen"></div>
        </div>
      </div>
      <p class="pm__hint">Esc to close · ${pv.note ? esc(pv.note) : ''}</p>
    </div>`;
  document.body.appendChild(wrap);
  document.body.classList.add('preview-locked');
  const stage = wrap.querySelector('.pm__stage'), screen = wrap.querySelector('.d-preview__screen');
  const show = () => {
    const x = v[ver];
    wrap.querySelector('.d-preview__url').textContent = bare(x.open || x.url);
    wrap.querySelector('.pm__open').href = x.open || x.url;
    screen.innerHTML = `<iframe src="${esc(x.url)}${pv.video ? (x.url.includes('?') ? '&' : '?') + 'autoplay=1&rel=0' : ''}" title="${esc(p.title)} — ${esc(x.label)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  };
  const exitFull = () => { if (document.fullscreenElement) document.exitFullscreen(); stage.classList.remove('is-full'); };
  const close = () => {
    exitFull(); wrap.remove(); document.body.classList.remove('preview-locked');
    document.removeEventListener('keydown', onKey, true); opener?.focus();
  };
  const onKey = (e) => {
    if (e.key === 'Escape') {
      if (document.fullscreenElement) return;            // the browser leaves fullscreen first
      if (stage.classList.contains('is-full')) { stage.classList.remove('is-full'); return; }
      close();
    }
    if (e.key === 'Tab') {                                 // keep focus inside the pop-up
      const f = [...wrap.querySelectorAll('button, a, iframe')].filter((x) => x.offsetParent);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
    }
  };
  document.addEventListener('keydown', onKey, true);
  wrap.addEventListener('click', (e) => {
    if (e.target === wrap || e.target.closest('[data-close]')) return close();
    if (e.target.closest('[data-exit]')) return exitFull();
    if (e.target.closest('[data-full]')) {
      if (stage.requestFullscreen) stage.requestFullscreen().catch(() => stage.classList.add('is-full'));
      else stage.classList.add('is-full');
      return;
    }
    const vb = e.target.closest('[data-ver]');
    if (vb) { ver = +vb.dataset.ver; wrap.querySelectorAll('[data-ver]').forEach((b) => b.setAttribute('aria-selected', String(b === vb))); show(); }
    const sb = e.target.closest('[data-size]');
    if (sb) {
      const was = stage.classList.contains('is-phone');
      stage.classList.toggle('is-phone', sb.dataset.size === 'phone');
      wrap.querySelectorAll('[data-size]').forEach((b) => b.setAttribute('aria-pressed', String(b === sb)));
      if (pv.reloadOnResize && was !== stage.classList.contains('is-phone')) setTimeout(show, 380);
    }
  });
  show();
  wrap.querySelector('[data-close]').focus();
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-preview]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const p = typeof PROJECTS !== 'undefined' && PROJECTS.find((x) => x.id === a.dataset.preview);
  if (!p?.preview) return;
  e.preventDefault();
  openPreviewModal(p, +a.dataset.pver || 0, a);
});

// ---------- Volunteering: home cards ----------
const volUrl = (v) => `volunteer.html?id=${encodeURIComponent(v.id)}`;
const volPhotos = (v) => Array.from({ length: v.photos || 0 }, (_, i) => `images/volunteer/${v.id}/${String(i + 1).padStart(2, '0')}.jpg`);
const volCards = $('#vol-cards');
if (volCards && typeof VOLUNTEER !== 'undefined') {
  volCards.innerHTML = VOLUNTEER.map((v) => `
    <article class="vol__card reveal">
      <a href="${volUrl(v)}" class="vol__link" aria-label="${esc(v.title)}: view details and photos"></a>
      ${media(v, 'vol__img', `images/volunteer/${v.id}.jpg`, `${v.title} photo`)}
      <p class="project__meta">${esc(v.since)}${v.photos ? ` · ${v.photos} photo${v.photos > 1 ? 's' : ''}` : ''}</p>
      <h3>${esc(v.title)}</h3>
      <p>${esc(v.summary)}</p>
      <span class="link vol__more">View details &amp; photos ${ARROW}</span>
    </article>`).join('');
}

// ---------- Volunteering: detail page ----------
const volDetail = $('#volunteer-detail');
if (volDetail && typeof VOLUNTEER !== 'undefined') {
  const id = new URLSearchParams(location.search).get('id');
  const i = VOLUNTEER.findIndex((v) => v.id === id);
  if (i === -1) {
    volDetail.innerHTML = `<div class="container notfound"><h1>Not found</h1><a class="btn" href="index.html#journey">Back to my journey</a></div>`;
  } else {
    const v = VOLUNTEER[i];
    const prev = VOLUNTEER[(i - 1 + VOLUNTEER.length) % VOLUNTEER.length];
    const next = VOLUNTEER[(i + 1) % VOLUNTEER.length];
    const photos = volPhotos(v);
    const cap = (n) => (v.captions && v.captions[n]) || '';
    const items = photos.map((src, n) => ({ src, caption: cap(n) }));
    document.title = `${v.title} — Kok Jun Qi`;
    volDetail.innerHTML = `
      <section class="d-hero">
        <div class="hero__glow" aria-hidden="true"></div>
        <div class="container">
          <a class="back" href="index.html#journey">← Beyond the code</a>
          <p class="kicker">Volunteering · ${esc(v.since)}</p>
          <h1>${esc(v.title)}</h1>
          <p class="lead">${esc(v.summary)}</p>
        </div>
      </section>
      <div class="container">
        <div class="d-grid">
          <aside class="d-facts reveal">
            <dl>
              <div><dt>When</dt><dd>${esc(v.since)}</dd></div>
              <div><dt>With</dt><dd>${esc(v.org)}</dd></div>
              <div><dt>Photos</dt><dd>${photos.length}</dd></div>
            </dl>
            ${photos.length ? `<a class="btn btn--small" href="#gallery">See the photos ↓</a>` : ''}
          </aside>
          <div class="d-body">
            <section class="reveal"><p class="kicker">My experience</p>${v.story.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
            ${v.learned && v.learned.length ? `<section class="reveal"><p class="kicker">What it taught me</p><ul class="d-list">${v.learned.map((l) => `<li>${l}</li>`).join('')}</ul></section>` : ''}
            ${v.next ? `<section class="reveal"><p class="kicker">What's next</p><blockquote>${esc(v.next)}</blockquote></section>` : ''}
          </div>
        </div>
        ${galleryHTML(items, v.title, 'photo')}
        <nav class="d-nav" aria-label="More volunteering">
          <a href="${volUrl(prev)}"><span>← Previous</span><strong>${esc(prev.title)}</strong></a>
          <a href="${volUrl(next)}" class="d-nav__next"><span>Next →</span><strong>${esc(next.title)}</strong></a>
        </nav>
      </div>`;
    mountLightbox(items, v.title);
  }
}

// ---------- Achievements page ----------
const achDetail = $('#achievements-detail');
if (achDetail && typeof ACHIEVEMENTS !== 'undefined') {
  const a = ACHIEVEMENTS;
  const items = a.certificates.map((caption, n) => ({ src: `images/achievements/${String(n + 1).padStart(2, '0')}.jpg`, caption }));
  achDetail.innerHTML = `
    <section class="d-hero">
      <div class="hero__glow" aria-hidden="true"></div>
      <div class="container">
        <a class="back" href="index.html#journey">← Beyond the code</a>
        <p class="kicker">Achievements · 2018 – 2023</p>
        <h1>${esc(a.title)}</h1>
        <p class="lead">${esc(a.summary)}</p>
      </div>
    </section>
    <div class="container">
      ${media({ title: 'Achievements', colors: ['#f59e0b', '#8b7bff'] }, 'd-cover', 'images/achievements.jpg', 'Award certificates', COVER)}
      <div class="d-grid">
        <aside class="d-facts reveal">
          <dl>
            <div><dt>Awards</dt><dd>12, every year from 2018 to 2023</dd></div>
            <div><dt>Schools</dt><dd>Sembawang Secondary · ITE College Central</dd></div>
            <div><dt>Certificates</dt><dd>${items.length} photos</dd></div>
          </dl>
          <a class="btn btn--small" href="#gallery">See the certificates ↓</a>
        </aside>
        <div class="d-body">
          <section class="reveal"><p class="kicker">My story</p>${a.story.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
          <section class="reveal"><p class="kicker">Awards</p>
            <ul class="awards awards--page">${a.awards.map((w) => `<li><span>${esc(w.years || '★')}</span><div><strong>${esc(w.name)}</strong><small>${esc(w.detail)}</small></div></li>`).join('')}</ul>
          </section>
          <section class="reveal"><p class="kicker">Certifications</p><ul class="certs">${a.certifications.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></section>
        </div>
      </div>
      ${galleryHTML(items, 'Certificate', 'certificate')}
    </div>`;
  mountLightbox(items, 'Certificate');
}

// ---------- Footer year ----------
$$('.js-year').forEach((el) => (el.textContent = new Date().getFullYear()));

// ---------- Nav ----------
const nav = $('#nav');
const onScroll = () => nav && nav.classList.toggle('is-scrolled', window.scrollY > 20);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const toggle = $('.nav__toggle');
const links = $('#nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
  // Esc closes the mobile menu and returns focus to the menu button.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('is-open')) {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach((el) => io.observe(el));

// ---------- Active nav link (home) ----------
const navLinks = $$('.nav__links a[href^="#"]');
if (navLinks.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => spy.observe(s));
}

// ---------- Project filter, search & sort ----------
if (grid && typeof PROJECTS !== 'undefined') {
  const chips = $$('.filters .chip');
  const q = $('#work-q'), sortSel = $('#work-sort'), live = $('#work-live'), count = $('#work-count'), empty = $('#work-empty');
  const cards = $$('.project', grid);
  const byId = Object.fromEntries(PROJECTS.map((p, i) => [p.id, { p, i }]));
  const strip = (s) => String(s || '').replace(/<[^>]+>/g, ' ');
  const hay = (p) => [p.title, p.summary, strip(p.cardDetail), p.place, p.role, p.year, p.badge, ...(p.stack || [])].join(' ').toLowerCase();
  const hasLive = (p) => !!(p.preview || (p.links || []).length);
  const yearOf = (p) => Math.max(...(String(p.year).match(/\d{4}/g) || [0]).map(Number));
  const state = { cat: 'all', q: '', sort: 'featured', live: false };
  if (matchMedia('(max-width: 720px)').matches) q.placeholder = 'Search name or tech…';

  // read ?cat=game&sort=new&q=react&live=1 so filtered views can be shared
  const sp = new URLSearchParams(location.search);
  if (chips.some((c) => c.dataset.filter === sp.get('cat'))) state.cat = sp.get('cat');
  if ([...sortSel.options].some((o) => o.value === sp.get('sort'))) state.sort = sp.get('sort');
  state.q = (sp.get('q') || '').slice(0, 60); state.live = sp.get('live') === '1';

  // counts on each chip
  chips.forEach((c) => {
    const n = c.dataset.filter === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === c.dataset.filter).length;
    c.insertAdjacentHTML('beforeend', ` <span class="chip__n">${n}</span>`);
  });

  const apply = (fromUser) => {
    const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    const order = [...cards].sort((a, b) => {
      const A = byId[a.dataset.id], B = byId[b.dataset.id];
      if (state.sort === 'new') return yearOf(B.p) - yearOf(A.p) || A.i - B.i;
      if (state.sort === 'old') return yearOf(A.p) - yearOf(B.p) || A.i - B.i;
      if (state.sort === 'az') return A.p.title.localeCompare(B.p.title);
      return A.i - B.i;
    });
    let shown = 0;
    order.forEach((card) => {
      const p = byId[card.dataset.id].p, h = hay(p);
      const ok = (state.cat === 'all' || p.category === state.cat) && (!state.live || hasLive(p)) && words.every((w) => h.includes(w));
      card.classList.toggle('is-hidden', !ok);
      if (ok) { shown++; card.classList.add('is-visible'); }
      grid.appendChild(card); // re-order in place
    });
    chips.forEach((c) => { const on = c.dataset.filter === state.cat; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', on); });
    live.setAttribute('aria-pressed', state.live); live.classList.toggle('is-active', state.live);
    sortSel.value = state.sort; if (q.value !== state.q) q.value = state.q;
    const filtered = state.cat !== 'all' || state.q || state.live;
    count.textContent = filtered ? `Showing ${shown} of ${PROJECTS.length} projects` : `${PROJECTS.length} projects`;
    empty.hidden = shown > 0;
    if (fromUser) {
      const u = new URL(location.href);
      for (const [k, v, d] of [['cat', state.cat, 'all'], ['sort', state.sort, 'featured'], ['q', state.q.trim(), ''], ['live', state.live ? '1' : '', '']]) v && v !== d ? u.searchParams.set(k, v) : u.searchParams.delete(k);
      history.replaceState(history.state, '', u);
    }
  };

  chips.forEach((c) => c.addEventListener('click', () => { state.cat = c.dataset.filter; apply(true); }));
  let t; q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { state.q = q.value; apply(true); }, 120); });
  q.addEventListener('keydown', (e) => { if (e.key === 'Escape' && q.value) { e.stopPropagation(); state.q = ''; apply(true); } });
  sortSel.addEventListener('change', () => { state.sort = sortSel.value; apply(true); });
  live.addEventListener('click', () => { state.live = !state.live; apply(true); });
  $('#work-clear').addEventListener('click', () => { Object.assign(state, { cat: 'all', q: '', live: false }); apply(true); q.focus(); });
  apply(false);
}

// ---------- Copy email ----------
$$('.js-copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
      document.execCommand('copy'); t.remove();
    }
    const old = btn.textContent;
    btn.textContent = 'Copied ✓'; btn.classList.add('is-done');
    const status = $('#copy-status'); if (status) status.textContent = 'Email address copied to clipboard';
    setTimeout(() => { btn.textContent = old; btn.classList.remove('is-done'); }, 2000);
  });
});

// ---------- Contact form -> email app ----------
const form = $('#contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`);
    const plain = `To: kokjunqi@gmail.com
Subject: Portfolio enquiry from ${data.get('name')}

${data.get('message')}

— ${data.get('name')} (${data.get('email')})`;
    // Many people have no email app set up, so also copy the message and say what happened.
    const note = $('.form__note', form);
    const say = (t) => { if (note) { note.textContent = t; note.classList.add('is-success'); } };
    const copied = navigator.clipboard ? navigator.clipboard.writeText(plain).then(() => true, () => false) : Promise.resolve(false);
    copied.then((ok) => say(ok
      ? 'Your email app should open now. If nothing happened, your message is copied: paste it into a new email to kokjunqi@gmail.com.'
      : 'Your email app should open now. If nothing happened, email me directly at kokjunqi@gmail.com.'));
    window.location.href = `mailto:kokjunqi@gmail.com?subject=${subject}&body=${body}`;
  });
}

// ---------- Smooth, modern scrolling ----------
// Hand-written (no library): inertia for mouse wheels, a progress bar, staggered reveals, hero parallax
// and a back-to-top button. Trackpads/touch keep their native momentum; everything is off for
// people who ask for reduced motion.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  // Progress bar + back-to-top (with a ring that fills as you scroll)
  const bar = document.createElement('div');
  bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  const top = document.createElement('button');
  top.type = 'button'; top.className = 'to-top'; top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle class="to-top__track" cx="22" cy="22" r="20"/><circle class="to-top__ring" cx="22" cy="22" r="20"/></svg><span aria-hidden="true">↑</span>';
  document.body.appendChild(top);
  const ring = top.querySelector('.to-top__ring');
  const RING = 2 * Math.PI * 20;
  ring.style.strokeDasharray = RING;

  const hero = $('.hero'), glow = $('.hero .hero__glow'), heroText = $('.hero__text'), heroCard = $('.hero__card');
  let ticking = false;
  const paint = () => {
    ticking = false;
    const y = window.scrollY, max = Math.max(1, root.scrollHeight - window.innerHeight), p = Math.min(1, y / max);
    bar.style.transform = `scaleX(${p})`;
    ring.style.strokeDashoffset = RING * (1 - p);
    top.classList.toggle('is-shown', y > window.innerHeight * 0.8);
    if (!reduce && hero && y < window.innerHeight * 1.2) {
      if (glow) glow.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
      if (heroText) { heroText.style.transform = `translate3d(0, ${y * 0.12}px, 0)`; heroText.style.opacity = String(Math.max(0, 1 - y / 700)); }
      if (heroCard) heroCard.style.translate = `0 ${y * -0.06}px`;
    }
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
  window.addEventListener('resize', paint);
  paint();

  // Inertia for mouse wheels
  let target = window.scrollY, current = window.scrollY, running = false;
  const max = () => root.scrollHeight - window.innerHeight;
  const step = () => {
    current += (target - current) * 0.12;
    if (Math.abs(target - current) < 0.6) { current = target; running = false; }
    window.scrollTo({ top: current, behavior: 'instant' });
    if (running) requestAnimationFrame(step);
  };
  const glideTo = (y) => { target = Math.max(0, Math.min(max(), y)); if (!running) { current = window.scrollY; running = true; requestAnimationFrame(step); } };
  top.addEventListener('click', () => { if (reduce) window.scrollTo(0, 0); else glideTo(0); });
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const mouseWheel = e.deltaMode !== 0 || Math.abs(e.deltaY) >= 40; // trackpads send small deltas with their own momentum
      if (!mouseWheel) { running = false; return; }
      if (document.body.classList.contains('preview-locked') || document.querySelector('.pm, #lightbox:not([hidden])')) return;
      for (let el = e.target; el && el !== document.body; el = el.parentElement) {
        if (el.tagName === 'IFRAME') return;
        const oy = getComputedStyle(el).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1) return; // inner scroller handles it
      }
      e.preventDefault();
      if (!running) target = window.scrollY;
      const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      glideTo(target + d);
    }, { passive: false });
    // Keyboard, scrollbar drags and anchor jumps stay in charge: resync when we're not animating.
    window.addEventListener('scroll', () => { if (!running) target = current = window.scrollY; }, { passive: true });
    window.addEventListener('keydown', () => { running = false; });
    window.addEventListener('mousedown', () => { running = false; });
  }

  // Staggered reveals: siblings rise in one after another
  const groups = new Map();
  $$('.reveal').forEach((el) => {
    const parent = el.parentElement; const i = groups.get(parent) || 0; groups.set(parent, i + 1);
    el.style.setProperty('--d', `${Math.min(i, 6) * 70}ms`);
  });
})();
