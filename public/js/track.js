/* Site tracking: Google Analytics 4, Meta Pixel and TikTok Pixel, plus where each visitor came from.
   Nothing loads until its ID is set in Vercel (see app/lib/Tracking.tsx). Event names follow the ads guide:
   PageView on every page, ViewContent on /pricing /work /services, Lead after a form is accepted,
   Schedule when Calendly confirms a booking. */
(function () {
  var cfg = window.GFX_TRACK || {};
  var KEY = 'gfx_src', LAST = 'gfx_src_last';

  // Where this visit came from: UTM tags, referrer and landing page. First touch is kept for 90 days.
  function readSource() {
    var q = new URLSearchParams(location.search), s = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
      var v = q.get(k); if (v) s[k] = v.slice(0, 100);
    });
    if (q.get('fbclid')) s.click = 'meta';
    if (q.get('ttclid')) s.click = 'tiktok';
    var ref = document.referrer;
    if (ref && ref.indexOf(location.host) === -1) s.referrer = ref.slice(0, 200);
    if (!Object.keys(s).length) return null;
    s.landing = location.pathname;
    s.at = new Date().toISOString().slice(0, 10);
    return s;
  }
  function store() {
    try {
      var s = readSource();
      if (!s) return;
      sessionStorage.setItem(LAST, JSON.stringify(s));
      var first = JSON.parse(localStorage.getItem(KEY) || 'null');
      var old = first && (Date.now() - new Date(first.at).getTime()) > 90 * 864e5;
      if (!first || old) localStorage.setItem(KEY, JSON.stringify(s));
    } catch (e) {}
  }
  function source() {
    var out = {};
    try {
      var first = JSON.parse(localStorage.getItem(KEY) || 'null');
      var last = JSON.parse(sessionStorage.getItem(LAST) || 'null');
      var fmt = function (s) {
        if (!s) return '';
        return [s.utm_source, s.utm_medium, s.utm_campaign, s.utm_content].filter(Boolean).join(' / ')
          || (s.click ? s.click + ' ad' : '') || s.referrer || '';
      };
      if (first) { out['Lead source (first visit)'] = fmt(first); out['First page'] = first.landing || ''; }
      if (last && fmt(last) !== fmt(first)) out['Lead source (this visit)'] = fmt(last);
    } catch (e) {}
    if (!out['Lead source (first visit)']) out['Lead source (first visit)'] = 'direct or unknown';
    return out;
  }
  store();

  function load(src) { var t = document.createElement('script'); t.async = true; t.src = src; document.head.appendChild(t); }

  // Google Analytics 4
  if (cfg.ga) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', cfg.ga);
    load('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga));
  }

  // Meta Pixel
  if (cfg.meta) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', cfg.meta);
    fbq('track', 'PageView');
  }

  // TikTok Pixel
  if (cfg.tiktok) {
    !function (w, d, t) {
      w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
      ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
      ttq.setAndDefer = function (o, m) { o[m] = function () { o.push([m].concat(Array.prototype.slice.call(arguments, 0))); }; };
      for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.instance = function (id) { var e = ttq._i[id] || []; for (var n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e; };
      ttq.load = function (e, n) {
        var r = 'https://analytics.tiktok.com/i18n/pixel/events.js';
        ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = r; ttq._t = ttq._t || {}; ttq._t[e] = +new Date(); ttq._o = ttq._o || {}; ttq._o[e] = n || {};
        var s = d.createElement('script'); s.type = 'text/javascript'; s.async = !0; s.src = r + '?sdkid=' + e + '&lib=' + t;
        var a = d.getElementsByTagName('script')[0]; a.parentNode.insertBefore(s, a);
      };
      ttq.load(cfg.tiktok); ttq.page();
    }(window, document, 'ttq');
  }

  function id() { return 'gfx-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8); }
  function send(ga, meta, tiktok, params) {
    params = params || {};
    var eventID = id();
    try { if (window.gtag) gtag('event', ga, params); } catch (e) {}
    try { if (window.fbq) fbq('track', meta, params, { eventID: eventID }); } catch (e) {}
    try { if (window.ttq) ttq.track(tiktok, params, { event_id: eventID }); } catch (e) {}
    return eventID;
  }

  // Pages that show buying interest
  var p = location.pathname;
  if (/^\/(pricing|services|work)(\/|$)/.test(p)) send('view_item', 'ViewContent', 'ViewContent', { content_name: p });

  // Calendly confirms a booking with a message to this page
  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://calendly.com' || !e.data || e.data.event !== 'calendly.event_scheduled') return;
    send('book_call', 'Schedule', 'Schedule', { content_name: 'discovery call' });
  });

  window.GFXTrack = {
    source: source,
    // Called by lead.js after /api/lead accepts a form
    lead: function (kind) { return send('generate_lead', 'Lead', 'SubmitForm', { content_name: kind }); }
  };
})();
