/* Google Analytics 4 com consentimento: nada do Google carrega antes do "Aceitar". */
(() => {
  'use strict';

  // Cole aqui o ID de medicao do Google Analytics (formato G-XXXXXXXXXX). Vazio = desligado.
  const GA_ID = 'G-FDFSWCL1QC';
  const KEY = 'conectabyte-cookie-preferences-v2';
  let loaded = false;

  const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
  };

  function load() {
    if (!GA_ID) return;
    window['ga-disable-' + GA_ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);

    const src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    const policy = window.trustedTypes?.createPolicy('conectabyte-ga', { createScriptURL: () => src });
    const script = document.createElement('script');
    script.async = true;
    script.src = policy ? policy.createScriptURL(src) : src;
    document.head.append(script);
  }

  // Revogacao: para a coleta e apaga os cookies do Analytics.
  function unload() {
    if (GA_ID) window['ga-disable-' + GA_ID] = true;
    const domains = ['', location.hostname, '.' + location.hostname.replace(/^www\./, '')];
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_ga/.test(n)).forEach(name => {
      domains.forEach(d => { document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : ''); });
    });
  }

  window.cbConsent = {
    read,
    save(analytics) {
      try { localStorage.setItem(KEY, JSON.stringify({ necessary: true, analytics, advertising: false, savedAt: new Date().toISOString() })); } catch {}
      if (analytics) load(); else unload();
    },
  };

  // Conta cliques que levam ao WhatsApp (so existe gtag se o visitante aceitou).
  document.addEventListener('click', e => {
    if (read()?.analytics && e.target.closest?.('a[href^="https://wa.me/"]')) window.gtag?.('event', 'whatsapp_click');
  });

  if (read()?.analytics) load();
})();
