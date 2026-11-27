// Animacion al hacer scroll: aparecen una por una, en ambas direcciones (version ligera: sin desenfoque)
(function () {
  const cfg = Object.assign({ dur: 700, step: 60, cap: 240 }, window.RV_CFG || {});
  const ok = 'IntersectionObserver' in window && !!document.documentElement.animate && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const anims = new WeakMap();
  let nextAt = 0;
  let jumping = false; // mientras el filtro desplaza la pagina no se anima nada, para que el movimiento sea fluido

  function reveal(el, fromTop) {
    const now = performance.now();
    const startAt = Math.min(Math.max(now, nextAt), now + cfg.cap);
    nextAt = startAt + cfg.step;
    try {
      const a = el.animate([
        { opacity: 0, transform: (fromTop ? 'translateY(-32px)' : 'translateY(32px)') + ' scale(0.96)' },
        { opacity: 1, transform: 'none' }
      ], { duration: cfg.dur, delay: startAt - now, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      anims.set(el, a);
    } catch (e) { anims.set(el, true); }
    el.style.opacity = '1';
  }

  const io = ok ? new IntersectionObserver((es) => es.forEach((en) => {
    const el = en.target;
    if (jumping || !en.isIntersecting || anims.get(el)) return;
    const vh = en.rootBounds ? en.rootBounds.height : innerHeight;
    reveal(el, en.boundingClientRect.top < vh / 2);
  }), { threshold: 0.05 }) : null;
  const out = ok ? new IntersectionObserver((es) => es.forEach((en) => {
    if (jumping || en.isIntersecting) return;
    const el = en.target;
    const a = anims.get(el);
    if (a) { if (a.cancel) a.cancel(); anims.delete(el); el.style.opacity = ''; }
  }), { threshold: 0, rootMargin: '25% 0px 25% 0px' }) : null;
  if (ok) document.documentElement.classList.add('rv-on');
  window.observeReveal = (root) => {
    if (!ok) return;
    (root || document).querySelectorAll('.rv').forEach((el) => {
      if (el.__obs) return; el.__obs = true; io.observe(el); out.observe(el);
    });
  };
  observeReveal();
  setTimeout(() => { if (ok) document.querySelectorAll('.rv').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0 && !anims.get(el)) el.style.opacity = '1'; }); }, 2500);

  // Al llegar al destino: reinicia las que quedaron fuera y anima una por una las que estan en pantalla
  function settle() {
    jumping = false;
    document.documentElement.classList.remove('jumping');
    if (!ok) return;
    nextAt = 0;
    document.querySelectorAll('.rv').forEach((el) => {
      const r = el.getBoundingClientRect();
      const inView = r.top < innerHeight && r.bottom > 0;
      const a = anims.get(el);
      if (inView && !a) reveal(el, false);
      if (!inView && a && (r.bottom < -innerHeight * 0.25 || r.top > innerHeight * 1.25)) { if (a.cancel) a.cancel(); anims.delete(el); el.style.opacity = ''; }
    });
  }

  // Filtro Contacto / Catalogos / Preguntas y Volver arriba: desplazamiento nativo del navegador (el mas fluido en iPhone)
  let endTimer = 0, lastY = -1, watch = 0;
  function waitForEnd() {
    clearInterval(watch); clearTimeout(endTimer);
    lastY = -1;
    watch = setInterval(() => {
      if (Math.abs(window.scrollY - lastY) < 1) { clearInterval(watch); settle(); }
      lastY = window.scrollY;
    }, 120);
    endTimer = setTimeout(() => { clearInterval(watch); settle(); }, 1600);
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const target = id === 'top' || !id ? null : document.getElementById(id);
    if (id !== 'top' && !target) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const start = window.scrollY;
    const margin = target ? (parseFloat(getComputedStyle(target).scrollMarginTop) || 0) : 0;
    const end = target ? Math.max(0, Math.round(target.getBoundingClientRect().top + start - margin)) : 0;
    if (Math.abs(end - start) < 2) return;
    jumping = true;
    document.documentElement.classList.add('jumping');
    try { window.scrollTo({ top: end, behavior: 'smooth' }); } catch (err) { window.scrollTo(0, end); }
    waitForEnd();
  }, true);

  // Guarda el sitio en el telefono para que la proxima vez cargue al instante y funcione con poca o ninguna senal
  addEventListener('load', () => { if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {}); }, { once: true });
})();
