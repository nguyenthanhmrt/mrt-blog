// Quản lý giao diện Apple Watch Ultra 3: Ultra Titanium (dark) -> Đêm Đỏ (night) -> Titanium Sáng (light).
(function () {
  'use strict';
  var KEY = 'nt_theme_v2';
  try { localStorage.removeItem('nt_glass_v1'); } catch (e) {}
  document.documentElement.classList.remove('reduce');

  function getSaved() {
    try {
      var v = localStorage.getItem(KEY);
      if (v === 'light' || v === 'dark' || v === 'night') return v;
    } catch (e) {}
    return 'dark';
  }

  function apply(theme, persist) {
    var t = (theme === 'light' || theme === 'night') ? theme : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f4f3ef' : '#000000');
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
    toggle: function () {
      var cur = this.get();
      var next = cur === 'dark' ? 'night' : (cur === 'night' ? 'light' : 'dark');
      return apply(next, true);
    }
  };
})();
