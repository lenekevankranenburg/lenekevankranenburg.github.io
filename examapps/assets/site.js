(() => {
  'use strict';

  const html = document.documentElement;
  const metaScheme = document.querySelector('meta[name="color-scheme"]');

  function applyLang(lang) {
    const chosen = lang === 'en' ? 'en' : 'nl';
    html.lang = chosen;
    try { localStorage.setItem('ui-lang', chosen); } catch (_) {}
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setLang === chosen));
    });
    const title = chosen === 'en' ? document.body.dataset.titleEn : document.body.dataset.titleNl;
    if (title) document.title = title;
  }

  function applyTheme(scheme) {
    if (!metaScheme) return;
    if (scheme === 'light' || scheme === 'dark') {
      metaScheme.content = scheme;
      try { localStorage.setItem('color-scheme', scheme); } catch (_) {}
    }
    const isDark = metaScheme.content === 'dark' ||
      (metaScheme.content === 'light dark' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isDark));
    });
  }

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.setLang));
  });

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const currentlyDark = btn.getAttribute('aria-pressed') === 'true';
      applyTheme(currentlyDark ? 'light' : 'dark');
    });
  });

  applyLang(html.lang || 'nl');
  applyTheme(metaScheme ? metaScheme.content : 'light dark');
})();
