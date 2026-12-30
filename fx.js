/* fx.js — the "extra feel" layer for the portfolio.
   1. Agent build intro: coloured cursor agents draw selection boxes around the page and build it in.
   2. Floating dock nav with an "open to internships" status.
   3. Interactive aurora canvas behind the hero.
   4. HUD-style section labels ("// 01 About ——— [01 / 05]").
   5. Tech marquee (pure CSS, see styles.css).
   All of it respects prefers-reduced-motion and pauses when hidden. Written for this site, no libraries. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(location.search);
  const isHome = !!$('.hero#top');

  // ---------- 2. Dock nav status ----------
  // merged into the Contact button: one pill "■ Contact · Open to internships"
  const cta = $('.nav__links a.btn');
  if (cta && !cta.classList.contains('nav__cta')) {
    cta.classList.add('nav__cta');
    cta.innerHTML = '<span class="nav__pulse" aria-hidden="true"></span>Contact<span class="nav__cta-note"> · Open to internships</span>';
  }

  // ---------- 4. HUD section labels ----------
  if (isHome) {
    const heads = $$('main .section .section__head .kicker, main .section .contact__inner > div > .kicker').filter((k) => /^\d{2}\s*\/\s*/.test(k.textContent));
    heads.forEach((k) => {
      const [, n, label] = k.textContent.trim().match(/^(\d{2})\s*\/\s*(.+)$/);
      k.classList.add('kicker--hud');
      k.innerHTML = `<span class="hud__l"><span aria-hidden="true">// </span>${n} · ${label}</span><span class="hud__line" aria-hidden="true"></span><span class="hud__i" aria-hidden="true">[${n} / ${String(heads.length).padStart(2, '0')}]</span>`;
    });
  }

  // ---------- 3. Aurora canvas ----------
  const hero = $('.hero#top');
  if (hero && hero.dataset.aurora === 'on') { // off in the arcade design
    const cv = document.createElement('canvas');
    cv.className = 'aurora'; cv.setAttribute('aria-hidden', 'true');
    hero.prepend(cv);
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1, raf = 0, t = 0, onScreen = true;
    const m = { x: .65, y: .35, tx: .65, ty: .35 };
    const orbs = [
      { c: [139, 123, 255], r: .55, sx: .00031, sy: .00023, ox: .7, oy: .3, k: .18 },
      { c: [34, 211, 238], r: .42, sx: .00027, sy: .00035, ox: .3, oy: .7, k: -.12 },
      { c: [236, 72, 153], r: .3, sx: .00041, sy: .00019, ox: .85, oy: .75, k: .08 }
    ];
    const resize = () => { dpr = Math.min(devicePixelRatio || 1, 2); w = hero.clientWidth; h = hero.clientHeight; cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); };
    function draw() {
      const light = document.documentElement.dataset.theme === 'light';
      ctx.clearRect(0, 0, w, h);
      m.x += (m.tx - m.x) * .05; m.y += (m.ty - m.y) * .05;
      ctx.globalCompositeOperation = light ? 'multiply' : 'lighter';
      for (const o of orbs) {
        const x = w * (o.ox + Math.sin(t * o.sx * 60) * .08 + (m.x - .5) * o.k);
        const y = h * (o.oy + Math.cos(t * o.sy * 60) * .08 + (m.y - .5) * o.k);
        const R = Math.max(w, h) * o.r;
        const g = ctx.createRadialGradient(x, y, 0, x, y, R);
        const a = light ? .16 : .22;
        g.addColorStop(0, `rgba(${o.c},${a})`); g.addColorStop(1, `rgba(${o.c},0)`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }
      // slow concentric rings around the pointer: a quiet op-art touch
      ctx.globalCompositeOperation = 'source-over';
      const cx = w * m.x, cy = h * m.y;
      ctx.lineWidth = 1;
      for (let i = 0; i < 7; i++) {
        const r = ((t * .35 + i * 70) % 490) + 20;
        ctx.strokeStyle = light ? `rgba(106,85,240,${.10 * (1 - r / 510)})` : `rgba(139,123,255,${.13 * (1 - r / 510)})`;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      }
    }
    const loop = () => { t++; draw(); raf = requestAnimationFrame(loop); };
    const start = () => { if (!raf && !reduce && onScreen && !document.hidden) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    hero.addEventListener('pointermove', (e) => { const b = hero.getBoundingClientRect(); m.tx = (e.clientX - b.left) / b.width; m.ty = (e.clientY - b.top) / b.height; });
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onScreen ? start() : stop(); }).observe(hero);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    addEventListener('resize', resize);
    resize(); start();
  }

  // ---------- 1. Agent build intro ----------
  const AGENTS = [
    { name: 'Ada', c: '#8b7bff' }, { name: 'Byte', c: '#22d3ee' }, { name: 'Cleo', c: '#f472b6' },
    { name: 'Dex', c: '#fbbf24' }, { name: 'Echo', c: '#34d399' }, { name: 'Flux', c: '#fb7185' }
  ];
  const cursorSVG = (c) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 2.5l15 8.2-6.6 1.6-3.1 6.2z" fill="${c}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  function makeLayer() {
    const layer = document.createElement('div');
    layer.className = 'sw-layer'; layer.setAttribute('aria-hidden', 'true');
    layer.style.height = document.documentElement.scrollHeight + 'px';
    document.body.appendChild(layer);
    const agents = AGENTS.map((a, i) => {
      const el = document.createElement('div');
      el.className = 'sw-cur'; el.style.color = a.c;
      el.innerHTML = cursorSVG(a.c) + `<span class="sw-cur__tag">${a.name}</span>`;
      layer.appendChild(el);
      const x = innerWidth * (.15 + .7 * Math.random()), y = scrollY + innerHeight * (.2 + .6 * Math.random());
      el.style.transform = `translate(${x}px, ${y}px)`;
      return { ...a, el, x, y, i };
    });
    return { layer, agents };
  }
  const move = (ag, x, y, ms = 420) => { ag.x = x; ag.y = y; ag.el.style.transitionDuration = ms + 'ms'; ag.el.style.transform = `translate(${x}px, ${y}px)`; return wait(ms); };

  async function frame(layer, ag, target, opts = {}) {
    const r = target.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return;
    const x = r.left + scrollX, y = r.top + scrollY;
    await move(ag, x - 4, y - 4, opts.fast ? 320 : 620);
    const box = document.createElement('div');
    box.className = 'sw-box'; box.style.cssText = `left:${x}px;top:${y}px;--c:${ag.c}`;
    box.innerHTML = `<i></i><i></i><i></i><i></i><b>${Math.round(r.width)} × ${Math.round(r.height)}</b>`;
    layer.appendChild(box);
    requestAnimationFrame(() => { box.style.width = r.width + 'px'; box.style.height = r.height + 'px'; });
    ag.el.classList.add('is-drag');
    await move(ag, x + r.width - 6, y + r.height - 6, opts.fast ? 380 : 560);
    ag.el.classList.remove('is-drag');
    target.classList.remove('sw-wait'); target.classList.add('sw-in');
    setTimeout(() => box.classList.add('is-done'), opts.fast ? 500 : 700);
    setTimeout(() => box.remove(), 1400);
  }

  async function buildTour() {
    const sel = ['.nav__brand', '.nav__links a', '.nav__status', '.theme-btn', '.hero .eyebrow', '.hero h1', '.hero .lead',
      '.hero__cta .btn', '.hero__demos', '.socials', '.hero .photo', '.hero .stats > div'];
    const targets = sel.flatMap((s) => $$(s)).filter((el) => { const r = el.getBoundingClientRect(); return r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight; });
    if (!targets.length) return;
    targets.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    targets.forEach((t) => t.classList.add('sw-wait'));
    document.documentElement.classList.add('sw-building');
    const { layer, agents } = makeLayer();
    const bar = document.createElement('div');
    bar.className = 'sw-bar'; bar.setAttribute('role', 'status');
    bar.innerHTML = `<span class="sw-bar__dots">${AGENTS.map((a) => `<i style="background:${a.c}">${a.name[0]}</i>`).join('')}</span>
      <span><b>${AGENTS.length}</b> agents</span><span class="sw-bar__sep"></span>
      <span><b class="sw-n">0</b> / ${targets.length} layers</span>
      <span class="sw-bar__track"><span class="sw-bar__fill"></span></span>
      <span class="sw-bar__state">Building</span>
      <button type="button" class="sw-bar__skip">Skip <kbd>Esc</kbd></button>`;
    document.body.appendChild(bar);
    let done = 0, skipped = false;
    const finish = () => {
      if (finish.ran) return; finish.ran = true;
      targets.forEach((t) => { t.classList.remove('sw-wait'); t.classList.add('sw-in'); });
      document.documentElement.classList.remove('sw-building');
      $('.sw-bar__state', bar).textContent = 'Live ✓'; $('.sw-n', bar).textContent = targets.length;
      $('.sw-bar__fill', bar).style.transform = 'scaleX(1)';
      agents.forEach((a, i) => { a.el.style.transitionDuration = '700ms'; a.el.style.transform = `translate(${i % 2 ? innerWidth + 40 : -60}px, ${a.y - 80}px)`; a.el.style.opacity = '0'; });
      setTimeout(() => bar.classList.add('is-out'), 900);
      setTimeout(() => { bar.remove(); layer.remove(); }, 1500);
      removeEventListener('keydown', onKey);
      try { sessionStorage.setItem('jq_built', '1'); } catch {}
    };
    const onKey = (e) => { if (e.key === 'Escape') { skipped = true; finish(); } };
    addEventListener('keydown', onKey);
    $('.sw-bar__skip', bar).addEventListener('click', () => { skipped = true; finish(); });
    requestAnimationFrame(() => bar.classList.add('is-in'));
    await wait(350);
    const queue = [...targets];
    await Promise.all(agents.map(async (ag, i) => {
      await wait(i * 120);
      while (queue.length && !skipped) {
        await frame(layer, ag, queue.shift());
        done++;
        $('.sw-n', bar).textContent = done;
        $('.sw-bar__fill', bar).style.transform = `scaleX(${done / targets.length})`;
      }
      if (!skipped) await move(ag, ag.x + (Math.random() * 80 - 40), ag.y + 30, 500);
    }));
    if (!skipped) await wait(250);
    finish();
    scrollFrames();
  }

  // After the intro, two agents quickly frame each section heading the first time it scrolls into view.
  function scrollFrames() {
    const heads = $$('main .section .section__head, main .contact__inner > div:first-child');
    if (!heads.length) return;
    let n = 0;
    const io = new IntersectionObserver((entries) => entries.forEach(async (e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const parts = [$('.kicker', e.target), $('h2', e.target)].filter(Boolean);
      const { layer, agents } = makeLayer();
      const pick = [agents[n++ % 6], agents[(n + 2) % 6]];
      agents.forEach((a) => { if (!pick.includes(a)) a.el.remove(); });
      await Promise.all(parts.map((p, i) => frame(layer, pick[i % 2], p, { fast: true })));
      pick.forEach((a) => { a.el.style.transitionDuration = '600ms'; a.el.style.opacity = '0'; });
      setTimeout(() => layer.remove(), 1500);
    }), { rootMargin: '0px 0px -30% 0px' });
    heads.forEach((h) => io.observe(h));
  }

  // Footer: arcade "end screen" — sign-off, quick links, replay + back-to-top buttons
  const foot = $('.footer__inner');
  if (foot && !foot.dataset.fx) {
    foot.dataset.fx = '1';
    const copy = foot.querySelector('p'), top = foot.querySelector('a[href$="#top"]');
    const left = document.createElement('div'); left.className = 'footer__sign';
    left.innerHTML = '<span class="footer__logo" aria-hidden="true">JQ</span><div><p class="footer__thanks">Thanks for playing ★</p></div>';
    if (copy) left.lastElementChild.appendChild(copy);
    const links = document.createElement('ul'); links.className = 'footer__links';
    links.innerHTML = '<li><a href="https://github.com/Hub234JQ" target="_blank" rel="noopener">GitHub</a></li><li><a href="https://www.linkedin.com/in/jun-qi-kok-928b70263/" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="mailto:kokjunqi@gmail.com">Email</a></li>';
    const acts = document.createElement('div'); acts.className = 'footer__acts';
    if (isHome && !reduce) {
      const b = document.createElement('a');
      b.href = '?build=1#top'; b.className = 'footer__btn footer__replay'; b.innerHTML = '<span aria-hidden="true">↻</span> Replay intro';
      acts.appendChild(b);
    }
    if (top) { top.className = 'footer__btn footer__btn--top'; top.innerHTML = 'Back to top <span class="arr" aria-hidden="true">↑</span>'; acts.appendChild(top); }
    foot.replaceChildren(left, links, acts);
    // the floating ↑ button would sit on top of the footer: hide it while the footer is visible
    const toTop = $('.to-top');
    if (toTop && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => toTop.classList.toggle('is-footer', e.isIntersecting)).observe(foot.closest('footer'));
  }

  if (isHome && !reduce && params.get('build') !== 'off') {
    // plays on every visit to the home page (automated browsers skip it unless ?build=1)
    const forced = params.get('build') === '1';
    const run = (forced || !navigator.webdriver) && document.visibilityState === 'visible';
    if (run) {
      if (forced) scrollTo(0, 0);
      // fonts change text sizes, so wait for them briefly before measuring
      Promise.race([document.fonts?.ready, wait(900)]).then(() => {
        if (scrollY < 120 || forced) buildTour(); // hides its targets synchronously first
        else scrollFrames();
        document.documentElement.classList.remove('sw-pre');
      });
    } else document.documentElement.classList.remove('sw-pre');
  } else document.documentElement.classList.remove('sw-pre');
})();
