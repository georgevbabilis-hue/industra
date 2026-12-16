/* ============================================================
   industra. — app.js  (shared across all pages)
   ============================================================ */

// ── Active nav state ─────────────────────────────────────────
(function setActive() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav-link]').forEach(link => {
    const href = link.getAttribute('href').split('/').pop().split('?')[0];
    const matches = href === path || (path === '' && href === 'index.html');
    if (matches) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
})();

// ── Back button ───────────────────────────────────────────────
document.querySelectorAll('.back-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    if (history.length > 1) {
      history.back();
    } else {
      location.href = './index.html';
    }
  });
});

// ── Scroll reveal ─────────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── iOS "Add to Home Screen" hint ─────────────────────────────
(function iosInstallHint() {
  try {
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone = window.navigator.standalone;
    const dismissed = sessionStorage.getItem('ios-hint-dismissed');
    if (!isIOS || isStandalone || dismissed) return;

    const hint = document.getElementById('ios-install-hint');
    if (!hint) return;
    setTimeout(() => {
      hint.style.display = 'flex';
      const close = hint.querySelector('.ios-install-close');
      if (close) {
        close.addEventListener('click', () => {
          hint.style.display = 'none';
          try { sessionStorage.setItem('ios-hint-dismissed', '1'); } catch {}
        });
      }
    }, 3500);
  } catch {}
})();

// ── Service Worker registration ───────────────────────────────
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
