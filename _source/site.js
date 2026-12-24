(function () {
  var d = document, w = window, $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var KEY = 'bob-consent', OLD = 'bob-home-care-cookie-consent', GTM = 'GTM-NQGGBKH4', GA = 'G-B9EWFTCF4Q';
  w.dataLayer = w.dataLayer || [];

  // Menu on phones
  var burger = $('.burger'), nav = $('.nav');
  function menu(open) { burger.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); }
  burger.addEventListener('click', function () { menu(burger.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  // Shop and client account: the answers become a WhatsApp message. Nothing is kept here.
  $$('form[data-ask]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var say = [f.getAttribute('data-ask')];
      $$('[data-l]', f).forEach(function (x) {
        var v = x.tagName === 'FIELDSET' ? $$('input:checked', x).map(function (i) { return i.value; }).join(d.documentElement.lang === 'ar' ? '، ' : ', ') : x.value.trim();
        if (v) say.push(x.getAttribute('data-l') + ': ' + v);
      });
      location.href = f.action + '?text=' + encodeURIComponent(say.join('\n'));
    });
  });

  // Reviews page: choose by site or by place
  var sift = $('.sift');
  if (sift) {
    var cells = $('.cells'), more = $('.more-rv'), pick = function (id) {
      $$('button', sift).forEach(function (b) { b.setAttribute('aria-pressed', b.id === id); });
      $$('.cell', cells).forEach(function (c) { c.hidden = id !== 'every' && c.getAttribute('data-g') !== id && c.getAttribute('data-on') !== id; });
      var all = id === 'every'; if (!all) cells.classList.add('open');
      more.hidden = cells.classList.contains('open');
    };
    sift.hidden = false;
    sift.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) pick(b.id); });
    $('button', more).addEventListener('click', function () { cells.classList.add('open'); more.hidden = true; });
    var want = location.hash.slice(1), hit = want && d.getElementById(want);
    if (hit && hit.parentNode === sift) { pick(want); $('#all').scrollIntoView(); }
  }

  // Cookies: nothing from Google loads before the visitor accepts
  var box = $('.cookie');
  function read() {
    try {
      var v = localStorage.getItem(KEY); if (v) return v;
      var o = JSON.parse(localStorage.getItem(OLD) || 'null'); if (o) return o.analytics ? 'yes' : 'no';
    } catch (e) {}
    return null;
  }
  function google() {
    if (d.getElementById('gtm')) return;
    w.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
    var s = d.createElement('script'); s.id = 'gtm'; s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM; d.head.appendChild(s);
  }
  function wipe() {
    w['ga-disable-' + GA] = true;
    d.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim(); if (n.indexOf('_ga') !== 0) return;
      if (n.indexOf('_ga_') === 0) w['ga-disable-G-' + n.slice(4)] = true;
      var h = location.hostname.split('.');
      ['', '; domain=' + location.hostname, '; domain=.' + h.slice(-2).join('.')].forEach(function (x) { d.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + x; });
    });
  }
  function show(on) { box.hidden = !on; d.body.classList.toggle('asking', on); }
  function choose(v) {
    var was = read(); try { localStorage.setItem(KEY, v); } catch (e) {}
    show(false);
    if (v === 'yes') { w['ga-disable-' + GA] = false; google(); } else { wipe(); if (was === 'yes') location.reload(); }
  }
  $('.cookie-yes').addEventListener('click', function () { choose('yes'); });
  $('.cookie-no').addEventListener('click', function () { choose('no'); });
  $$('[data-cookies]').forEach(function (b) { b.addEventListener('click', function () { show(true); $('.cookie-yes').focus(); }); });
  var c = read(); if (c === 'yes') google(); else if (!c) show(true); else wipe();

  // Counting clicks: same names as before, so the Google reports keep working
  function track(name, data) { data = data || {}; data.event = name; data.page_url = location.href; data.page_title = d.title; w.dataLayer.push(data); }
  d.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    var h = a.getAttribute('href') || '', t = a.textContent.trim() || a.getAttribute('aria-label') || '';
    if (h.indexOf('tel:') === 0) track('phone_click', {phone_number: h.slice(4), link_text: t});
    else if (h.indexOf('mailto:') === 0) track('email_click', {email: h.slice(7).split('?')[0], link_text: t});
    else if (/wa\.me/.test(h)) track('whatsapp_click', {source: a.classList.contains('float') ? 'floating_button' : 'inline_link', link_text: t || 'WhatsApp Button'});
    if (/\/\/(book|pricing)\./.test(h)) track('quote_request', {button_text: t, button_location: (a.closest('section,header,footer') || {}).className || 'unknown'});
    var s = /(facebook|instagram|linkedin|youtube)\.com/.exec(h); if (s) track('social_click', {platform: s[1], link_url: h});
    if (/^http/.test(h) && a.hostname !== location.hostname) track('outbound_click', {link_url: h, link_domain: a.hostname, link_text: t});
  });
  $$('.svc > summary').forEach(function (x) { x.addEventListener('click', function () { if (!x.parentNode.open) track('service_view', {service_name: $('h3', x).textContent.trim()}); }); });
  var marks = [25, 50, 75, 100];
  w.addEventListener('scroll', function () {
    if (!marks.length) return; var p = Math.round(w.scrollY / Math.max(1, d.documentElement.scrollHeight - w.innerHeight) * 100);
    while (marks.length && p >= marks[0]) track('scroll_depth', {depth: marks.shift() + '%'});
  }, {passive: true});
  [30, 60, 120].forEach(function (s) { setTimeout(function () { track('time_on_page', {duration_seconds: String(s)}); }, s * 1000); });

  // A link to a service opens it
  function openHash() { var x = location.hash.length > 1 && d.getElementById(location.hash.slice(1)); if (x && x.classList.contains('svc')) x.open = true; }
  w.addEventListener('hashchange', openHash); openHash();

  // Our video opens large and starts at once. It loads only when the visitor asks for it. Without script the link opens the file
  var play = $('.play'), reel = $('.reel');
  if (play && reel && reel.showModal) {
    var film = $('video', reel);
    play.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault();
      if (!film.getAttribute('src')) { film.src = play.href; track('video_play', {video_title: 'Team video'}); }
      film.muted = true; reel.showModal(); var p = film.play(); if (p) p.catch(function () {});
    });
    $('.view-close', reel).addEventListener('click', function () { reel.close(); });
    reel.addEventListener('click', function (e) { if (e.target === reel) reel.close(); });
    reel.addEventListener('close', function () { film.pause(); });
  }

  // Training films: the file loads only when the visitor presses play
  $$('.clip').forEach(function (b) {
    var v; b.addEventListener('click', function () {
      if (!v) { v = d.createElement('video'); v.src = b.dataset.film; v.muted = v.loop = v.playsInline = true; v.poster = $('img', b).src; $('img', b).replaceWith(v); track('video_play', {video_title: b.getAttribute('aria-label')}); }
      if (v.paused) v.play(); else v.pause();
      b.classList.toggle('on', !v.paused);
    });
  });

  // Before and after: drag the line, or use the arrow keys
  $$('.ba-box').forEach(function (b) {
    var r = $('input', b), set = function (n) { b.style.setProperty('--at', n + '%'); };
    var go = function (e) { var q = b.getBoundingClientRect(), n = (e.clientX - q.left) / q.width * 100; if (d.documentElement.dir === 'rtl') n = 100 - n; r.value = Math.max(0, Math.min(100, n)); set(r.value); };
    r.addEventListener('input', function () { set(r.value); });
    b.addEventListener('pointerdown', function (e) { if (e.button) return; b.setPointerCapture(e.pointerId); go(e); });
    b.addEventListener('pointermove', function (e) { if (b.hasPointerCapture(e.pointerId)) go(e); });
  });
  $$('.ba-pick button').forEach(function (p) {
    p.addEventListener('click', function () {
      $$('.ba-pick button').forEach(function (x) { x.setAttribute('aria-pressed', x === p); });
      $$('.ba-box').forEach(function (b, i) {
        b.hidden = String(i) !== p.dataset.i; if (b.hidden) return;
        $$('img[data-src]', b).forEach(function (m) { m.srcset = m.dataset.srcset; m.src = m.dataset.src; m.removeAttribute('data-src'); });
      });
    });
  });

  // Photo strip and large view
  var strip = $('.strip');
  if (strip) {
    var rtl = d.documentElement.dir === 'rtl', step = function (n) { strip.scrollBy({left: (rtl ? -1 : 1) * n * strip.clientWidth * 0.8, behavior: 'smooth'}); };
    $('.strip-next').addEventListener('click', function () { step(1); }); $('.strip-prev').addEventListener('click', function () { step(-1); });
    var dlg = $('.view:not(.reel)'), big = $('img', dlg), all = $$('button', strip), at = 0;
    var set = function (i) { at = (i + all.length) % all.length; var im = $('img', all[at]); big.src = all[at].dataset.full; big.alt = im.alt; };
    all.forEach(function (b, i) { b.addEventListener('click', function () { set(i); dlg.showModal(); }); });
    $('.view-next', dlg).addEventListener('click', function () { set(at + 1); }); $('.view-prev', dlg).addEventListener('click', function () { set(at - 1); });
    $('.view-close', dlg).addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') set(at + (rtl ? -1 : 1)); if (e.key === 'ArrowLeft') set(at + (rtl ? 1 : -1)); });
  }

  // Words move once, when they come into view. Only what is below the first screen waits, so nothing flashes
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var seen = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (!e.isIntersecting) return; seen.unobserve(e.target); e.target.classList.remove('wait'); e.target.classList.add('go'); });
    }, {rootMargin: '0px 0px -10% 0px'});
    var fold = window.innerHeight, moving = $$('main h2, .scores li, .rv').filter(function (x) { return !x.closest('dialog'); });
    moving.map(function (x) { return x.getBoundingClientRect().top; }).forEach(function (top, i) { if (top > fold) { moving[i].classList.add('wait'); seen.observe(moving[i]); } });
  }

  // Remove the old saved copy of the website from visitors' devices
  if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then(function (r) { r.forEach(function (x) { x.unregister(); }); }).catch(function () {});
})();
