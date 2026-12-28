(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Nút chuyển chế độ Sáng / Tối tự động chèn vào thanh header trên mọi trang & mọi ngôn ngữ
  var bar = $('.hdr .bar');
  if (bar && !bar.querySelector('.theme-toggle')) {
    var tBtn = document.createElement('button');
    tBtn.type = 'button';
    tBtn.className = 'theme-toggle';
    tBtn.setAttribute('aria-label', 'Chuyển chế độ Sáng / Tối');
    tBtn.setAttribute('title', 'Chuyển chế độ Sáng / Tối');
    var sunSvg = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
    var moonSvg = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    var syncIcon = function () {
      var isLight = document.documentElement.getAttribute('data-theme') === 'light';
      tBtn.innerHTML = isLight ? moonSvg : sunSvg;
      tBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    };
    syncIcon();
    tBtn.addEventListener('click', function () {
      if (window.NTTheme) window.NTTheme.toggle();
      else {
        var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
      }
      syncIcon();
    });
    window.addEventListener('nt:theme', syncIcon);
    var cta = bar.querySelector(':scope > .cta');
    var burgerEl = bar.querySelector(':scope > .burger');
    if (cta) bar.insertBefore(tBtn, cta);
    else if (burgerEl) bar.insertBefore(tBtn, burgerEl);
    else bar.appendChild(tBtn);
  }

  // Menu mobile / tablet
  var burger = $('.burger'), nav = $('.nav'), hdr = $('.hdr');
  var closeNav = function () {
    if (!nav || !nav.classList.contains('open')) return;
    nav.classList.remove('open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  };
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a, [data-open-chat]', nav).forEach(function (el) { el.addEventListener('click', closeNav); });
  }

  // Nút liên hệ: chỉ hiện nút nào có cấu hình
  var S = window.SITE || {};
  $$('[data-contact]').forEach(function (el) {
    var k = el.getAttribute('data-contact');
    var v = S[k];
    if (!v) { el.remove(); return; }
    el.href = k === 'email' ? 'mailto:' + v : v;
    if (k !== 'email') { el.target = '_blank'; el.rel = 'noopener'; }
    if (k === 'zalo' && S.phone && !el.querySelector('[data-phone]')) {
      var ph = document.createElement('span');
      ph.className = 'zalo-ph';
      ph.textContent = ' ' + S.phone;
      el.appendChild(ph);
    }
    if (k === 'whatsapp' && S.whatsappPhone && !el.querySelector('[data-whatsapp-phone]')) {
      var wph = document.createElement('span');
      wph.className = 'zalo-ph';
      wph.textContent = ' ' + S.whatsappPhone;
      el.appendChild(wph);
    }
  });
  $$('[data-phone]').forEach(function (el) { el.textContent = S.phone || ''; });
  $$('[data-whatsapp-phone]').forEach(function (el) { el.textContent = S.whatsappPhone || ''; });

  // Menu ngôn ngữ & menu thu gọn: Esc hoặc bấm ra ngoài thì đóng
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    $$('details.lang[open]').forEach(function (d) { d.removeAttribute('open'); });
    closeNav();
  });
  document.addEventListener('click', function (e) {
    $$('details.lang[open]').forEach(function (d) { if (!d.contains(e.target)) d.removeAttribute('open'); });
    if (hdr && !hdr.contains(e.target)) closeNav();
  });

  // Hiện dần khi cuộn — mượt, không bao giờ bị ẩn khi nhảy anchor / cuộn nhanh
  var rv = $$('.rv');
  var revealVisible = function () {
    var vh = window.innerHeight || 800;
    rv.forEach(function (el) {
      if (el.classList.contains('in')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < vh + 120) el.classList.add('in');
    });
  };
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '120px 0px 0px 0px', threshold: 0.01 });
    rv.forEach(function (el) { io.observe(el); });
    revealVisible();
    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('hashchange', function () { setTimeout(revealVisible, 60); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // Khối nạp muộn
  $$('[data-lazy-script]').forEach(function (host) {
    var src = host.getAttribute('data-lazy-script');
    var load = function () { if (host.__l) return; host.__l = 1; var s = document.createElement('script'); s.src = src; s.defer = true; document.body.appendChild(s); };
    if ('IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { load(); o.disconnect(); } }, { rootMargin: '600px 0px' });
      o.observe(host);
      var idle = window.requestIdleCallback || function (cb) { setTimeout(cb, 1500); };
      window.addEventListener('load', function () { idle(function () { load(); o.disconnect(); }); }, { once: true });
    } else load();
  });

  var y = $('#yr'); if (y) y.textContent = new Date().getFullYear();
})();
