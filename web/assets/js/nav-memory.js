/**
 * nav-memory.js — Memoria de Navegación exacta (Regla UX MYNEXT)
 * - Guarda el scrollY exacto y la página de origen al entrar en páginas secundarias
 * - Al pulsar [data-nav-back] ("← Volver atrás") o al volver con el gesto de retroceso en Safari (bfcache),
 *   devuelve al usuario al píxel exacto donde estaba (sin mandarlo al inicio de la web)
 * - Si el usuario entró directo por enlace externo, usa el href de respaldo (#ancla)
 */
(() => {
  const ORIGIN_KEY = 'p7_nav_origin';
  const RESTORE_KEY = 'p7_nav_restore';
  const SUBPAGE_KEY = 'p7_nav_in_subpage';
  const SUBPAGES = ['galeria.html', 'equipo.html', 'app.html', 'precios.html', 'reservar.html', 'aviso-legal.html', 'privacidad.html', 'cookies.html'];

  const currentFile = () => {
    const seg = window.location.pathname.split('/').pop();
    return seg || 'index.html';
  };

  const isSubpage = (file) => SUBPAGES.includes(file);
  const cur = currentFile();

  if (isSubpage(cur)) {
    try {
      sessionStorage.setItem(SUBPAGE_KEY, cur);
    } catch (_) {}
  }

  /* 1. Restaurar posición exacta al volver (instantáneo, sin flash del Hero) */
  let pendingTargetY = null;

  const revealPage = () => {
    if (document.documentElement.style.visibility === 'hidden') {
      document.documentElement.style.visibility = '';
    }
  };

  const applyScroll = (y) => {
    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
  };

  const restoreIfPending = () => {
    try {
      const fromSubpage = sessionStorage.getItem(SUBPAGE_KEY);
      const isPending = sessionStorage.getItem(RESTORE_KEY) === '1' || Boolean(fromSubpage);

      if (isPending) {
        const raw = sessionStorage.getItem(ORIGIN_KEY);
        if (raw) {
          const origin = JSON.parse(raw);
          if (origin && origin.file === cur) {
            pendingTargetY = Number(origin.scrollY) || 0;
          }
        }
        sessionStorage.removeItem(RESTORE_KEY);
        sessionStorage.removeItem(SUBPAGE_KEY);
      }

      if (pendingTargetY === null) {
        revealPage();
        return;
      }

      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }

      const targetY = pendingTargetY;
      applyScroll(targetY);
      revealPage();
      requestAnimationFrame(() => applyScroll(targetY));
      setTimeout(() => applyScroll(targetY), 60);
      setTimeout(() => applyScroll(targetY), 200);
      setTimeout(() => applyScroll(targetY), 500);
    } catch (_) {
      revealPage();
    }
  };

  // Restaurar de inmediato si estamos en index.html
  if (cur === 'index.html' || cur === '') {
    restoreIfPending();
    document.addEventListener('DOMContentLoaded', restoreIfPending);
    window.addEventListener('pageshow', () => {
      restoreIfPending();
    });
    window.addEventListener('load', () => {
      restoreIfPending();
    }, { once: true });
  }

  /* 2. Guardar origen exacto al salir hacia una página secundaria interna */
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;

    // Botón explícito "← Volver atrás"
    if (link.hasAttribute('data-nav-back')) {
      try {
        const raw = sessionStorage.getItem(ORIGIN_KEY);
        if (raw) {
          const origin = JSON.parse(raw);
          if (origin && origin.url && origin.url !== window.location.href) {
            e.preventDefault();
            sessionStorage.setItem(RESTORE_KEY, '1');
            sessionStorage.removeItem(SUBPAGE_KEY);
            window.location.href = origin.url;
            return;
          }
        }
      } catch (_) {}
      // Sin origen guardado (entrada directa): deja seguir el href de respaldo (#ancla)
      return;
    }

    const href = link.getAttribute('href') || '';
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('http') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:')
    ) {
      return;
    }

    const targetFile = href.split('#')[0].split('?')[0].split('/').pop() || 'index.html';
    // Si estamos saltando entre páginas legales entre sí, conservar el origen previo (footer)
    if (isSubpage(cur) && isSubpage(targetFile)) {
      return;
    }

    // Si vamos de index a una subpágina, guardar origen exacto
    if (isSubpage(targetFile)) {
      try {
        const cleanUrl = `${window.location.pathname}${window.location.search}`;
        sessionStorage.setItem(
          ORIGIN_KEY,
          JSON.stringify({
            url: cleanUrl,
            file: cur,
            scrollY: Math.round(window.scrollY),
          })
        );
      } catch (_) {}
    }
  });
})();
