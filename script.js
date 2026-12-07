/* ==========================================================
   FOTO DEL INICIO
   Pega aquí el enlace de tu foto entre las comillas.
   Ejemplo: const FOTO_URL = 'https://mi-sitio.com/foto.png';
   Si lo dejas vacío, se usa la imagen local img/irving.png
   ========================================================== */
const FOTO_URL = '';

(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* MENÚ MÓVIL */
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-navigation');
  const setMenu = open => {
    nav.classList.toggle('active', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('active')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 900) setMenu(false); });

  /* ENLACE ACTIVO */
  const links = [...document.querySelectorAll('.nav-link')];
  const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  /* REVEAL AL HACER SCROLL */
  const targets = document.querySelectorAll('.section-heading,.about-main-text,.about-detail-card,.education-item,.project-card,.gallery-item,.skill-card,.language-card,.certification-item,.resume-panel,.contact-link,.contact-description,.contact-bottom-line,.projects-introduction,.gallery-introduction,.skills-introduction');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
    }), { threshold: .12 });
    targets.forEach((t, i) => { t.classList.add('reveal'); t.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(t); });
  }

  /* IMÁGENES FALTANTES → fondo degradado */
  document.querySelectorAll('.gallery-image-container img').forEach(img => {
    const fail = () => img.parentElement.classList.add('no-image');
    img.addEventListener('error', fail);
    if (img.complete && img.naturalWidth === 0) fail();
  });

  /* AURORA ANIMADA */
  const canvas = document.getElementById('aurora');
  const ctx = canvas.getContext('2d');
  const colors = [[56,189,248],[37,99,235],[16,185,129],[56,189,248],[20,120,200]];
  const blobs = colors.map((c, i) => ({
    c, x: Math.random(), y: Math.random(),
    r: .28 + Math.random() * .22,
    sx: .00006 + Math.random() * .00008, sy: .00005 + Math.random() * .00008,
    px: Math.random() * 6.28, py: Math.random() * 6.28, a: i < 3 ? .34 : .2
  }));
  const mouse = { x: .5, y: .5, tx: .5, ty: .5 };
  let w, h, dpr;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = canvas.width = Math.ceil(innerWidth * dpr / 2);   // resolución reducida: mejor rendimiento
    h = canvas.height = Math.ceil(innerHeight * dpr / 2);
  };
  resize(); addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth; mouse.ty = e.clientY / innerHeight; });

  const draw = t => {
    mouse.x += (mouse.tx - mouse.x) * .04; mouse.y += (mouse.ty - mouse.y) * .04;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    blobs.forEach((b, i) => {
      const x = (.5 + Math.sin(t * b.sx + b.px) * .45 + (mouse.x - .5) * .12 * (i + 1)) * w;
      const y = (.5 + Math.cos(t * b.sy + b.py) * .4 + (mouse.y - .5) * .12 * (i + 1)) * h;
      const r = b.r * Math.max(w, h) * (1 + Math.sin(t * .0003 + i) * .15);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${b.c},${b.a})`);
      g.addColorStop(1, `rgba(${b.c},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });
    /* cortinas de aurora */
    for (let k = 0; k < 3; k++) {
      const base = h * (.18 + k * .14);
      const g = ctx.createLinearGradient(0, base - h * .12, 0, base + h * .12);
      const c = colors[k];
      g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(.5, `rgba(${c},.09)`); g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += w / 24) {
        const y = base + Math.sin(x * .004 + t * .0004 * (k + 1) + k) * h * .08 + Math.sin(x * .011 - t * .0006) * h * .03;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  };
  let raf, running = true;
  const loop = t => { if (running) { draw(t); raf = requestAnimationFrame(loop); } };
  if (reduce) draw(3000); else raf = requestAnimationFrame(loop);
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running && !reduce) raf = requestAnimationFrame(loop);
  });
})();

/* EFECTO DE ESCRITURA + FOTO */
(() => {
  const el = document.getElementById('typed');
  const photo = document.querySelector('.photo-card img');
  if (photo) {
    if (FOTO_URL.trim()) photo.src = FOTO_URL.trim();
    const fail = () => photo.parentElement.classList.add('no-photo');
    photo.addEventListener('error', fail);
    if (photo.complete && photo.naturalWidth === 0) fail();
  }
  if (!el) return;
  const words = el.dataset.words.split('|');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = words[0]; return; }
  let w = 0, i = 0, del = false;
  const tick = () => {
    const word = words[w];
    el.textContent = word.slice(0, i);
    if (!del && i === word.length) { del = true; return setTimeout(tick, 1600); }
    if (del && i === 0) { del = false; w = (w + 1) % words.length; }
    i += del ? -1 : 1;
    setTimeout(tick, del ? 40 : 85);
  };
  tick();
})();

/* MATEMÁTICAS EXPULSADAS DE LA FOTO + INCLINACIÓN 3D */
(() => {
  const cv = document.getElementById('mathfx'), card = document.getElementById('photoCard'), stage = document.getElementById('stage');
  if (!cv || !card) return;
  const hero = cv.parentElement, ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = ['12+12','17+6−4','5x+9','√x','π','∑','∫f(x)dx','x²','a²+b²=c²','24','−15+6','sin θ','eⁱᵖ','Δy/Δx','3y','∞','7×8','log₂8','f(x)','≈','%','÷','n!','2πr','y=mx+b'];
  const cols = ['#9fdcff','#ffffff','#5dffb0','#38bdf8'];
  let W, H, ps = [], visible = true, last = 0;
  const resize = () => {
    const r = hero.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  resize(); addEventListener('resize', resize);
  const max = () => innerWidth < 700 ? 18 : 34;
  const spawn = () => {
    if (ps.length >= max()) return;
    const hr = hero.getBoundingClientRect(), r = card.getBoundingClientRect();
    const a = Math.random() * 6.283, sp = .6 + Math.random() * 1.5;
    ps.push({
      t: items[Math.random() * items.length | 0],
      x: r.left - hr.left + r.width * (.3 + Math.random() * .4),
      y: r.top - hr.top + r.height * (.25 + Math.random() * .35),
      vx: Math.cos(a) * sp * 1.25, vy: Math.sin(a) * sp * .9 - .15,
      rot: (Math.random() - .5) * .5, vr: (Math.random() - .5) * .014,
      size: 15 + Math.random() * 24, c: cols[Math.random() * cols.length | 0],
      life: 0, max: 240 + Math.random() * 220
    });
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i]; p.life++; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      const k = p.life / p.max;
      if (k >= 1 || p.x < -80 || p.x > W + 80 || p.y < -80 || p.y > H + 80) { ps.splice(i, 1); continue; }
      const s = Math.min(1, .2 + p.life / 70) * (1 + k * .7);
      const alpha = Math.min(1, p.life / 25) * Math.sin(Math.PI * Math.min(1, k * 1.05)) ** .6;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(s, s);
      ctx.globalAlpha = Math.max(0, alpha) * (.45 + s * .4);
      ctx.font = `500 ${p.size}px "DM Mono",monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.shadowColor = p.c; ctx.shadowBlur = 14; ctx.fillStyle = p.c; ctx.fillText(p.t, 0, 0);
      ctx.restore();
    }
  };
  const loop = t => {
    if (visible && !document.hidden) { if (t - last > 230) { spawn(); last = t; } draw(); }
    requestAnimationFrame(loop);
  };
  if (reduce) { for (let i = 0; i < 12; i++) { spawn(); const p = ps[i]; if (p) { p.life = 90 + i * 10; p.x += p.vx * p.life; p.y += p.vy * p.life; } } draw(); }
  else { for (let i = 0; i < 8; i++) spawn(); requestAnimationFrame(loop); }
  new IntersectionObserver(e => visible = e[0].isIntersecting).observe(hero);
  card.addEventListener('pointerenter', () => { for (let i = 0; i < 6; i++) spawn(); });

  if (!stage || reduce) return;
  stage.parentElement.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    stage.style.setProperty('--ry', Math.max(-1, Math.min(1, x)) * 12 + 'deg');
    stage.style.setProperty('--rx', Math.max(-1, Math.min(1, y)) * -9 + 'deg');
  });
  stage.parentElement.addEventListener('pointerleave', () => { stage.style.setProperty('--rx', '0deg'); stage.style.setProperty('--ry', '0deg'); });
})();
