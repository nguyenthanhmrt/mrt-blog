// Quản lý giao diện Sáng / Tối (mặc định Dark-first kiểu Linear / Vercel, lưu vào localStorage, không nháy màn hình).
(function () {
  'use strict';
  var KEY = 'nt_theme_v2';
  try { localStorage.removeItem('nt_glass_v1'); } catch (e) {}
  document.documentElement.classList.remove('reduce');

  function getSaved() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === 'light' || v === 'dark') return v;
    } catch (e) {}
    return 'dark';
  }

  function apply(theme, persist) {
    var t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f8f9fc' : '#06070b');
    if (persist) {
      try { localStorage.setItem(KEY, t); } catch (e) {}
    }
    try {
      window.dispatchEvent(new CustomEvent('nt:theme', { detail: { theme: t } }));
    } catch (e) {}
    return t;
  }

  apply(getSaved(), false);

  window.NTTheme = {
    get: function () { return document.documentElement.getAttribute('data-theme') || 'dark'; },
    set: function (t) { return apply(t, true); },
    toggle: function () { return apply(this.get() === 'light' ? 'dark' : 'light', true); }
  };
})();
