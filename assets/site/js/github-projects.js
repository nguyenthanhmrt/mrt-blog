// Hiển thị danh mục toàn bộ dự án GitHub của Nguyễn Thanh (@nguyenthanhmrt) có bộ lọc & tìm kiếm tức thì.
(function () {
  'use strict';
  var root = document.getElementById('gh-projects-root');
  if (!root) return;

  var mode = root.getAttribute('data-mode') || 'all'; // 'home' (mặc định 8 nổi bật + nút xem tất cả) | 'all'
  var grid = root.querySelector('[data-gh-grid]');
  var filtersWrap = root.querySelector('[data-gh-filters]');
  var searchIn = root.querySelector('[data-gh-search]');
  var countEl = root.querySelector('[data-gh-count]');
  var moreBtn = root.querySelector('[data-gh-more]');

  var CATS = [
    { id: 'all', label: 'Tất cả' },
    { id: 'ai', label: 'AI & 3D' },
    { id: 'windows', label: 'Windows & PC' },
    { id: 'android', label: 'Android' },
    { id: 'web', label: 'Web & Tiện ích' }
  ];

  var ICONS = {
    ai: '<svg class="i" viewBox="0 0 24 24"><path d="M12 2 3 7l9 5 9-5-9-5z"/><path d="M3 17l9 5 9-5M3 12l9 5 9-5"/></svg>',
    windows: '<svg class="i" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    android: '<svg class="i" viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>',
    web: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
  };

  var state = { cat: 'all', q: '', expanded: mode === 'all', items: [] };

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function renderFilters() {
    if (!filtersWrap) return;
    filtersWrap.innerHTML = CATS.map(function (c) {
      var n = c.id === 'all' ? state.items.length : state.items.filter(function (x) { return x.cat === c.id; }).length;
      var active = state.cat === c.id ? ' on' : '';
      return '<button type="button" class="' + active.trim() + '" data-cat="' + c.id + '">' + esc(c.label) + ' <span class="gh-cnt">' + n + '</span></button>';
    }).join('');
    Array.prototype.forEach.call(filtersWrap.querySelectorAll('button'), function (btn) {
      btn.addEventListener('click', function () {
        state.cat = btn.getAttribute('data-cat') || 'all';
        if (state.cat !== 'all') state.expanded = true;
        renderFilters();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    if (!grid) return;
    var q = state.q.trim().toLowerCase();
    var filtered = state.items.filter(function (item) {
      if (state.cat !== 'all' && item.cat !== state.cat) return false;
      if (q) {
        var hay = (item.name + ' ' + item.badge + ' ' + item.desc).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var list = filtered;
    var hiddenCount = 0;
    if (!state.expanded && !q && state.cat === 'all' && filtered.length > 8) {
      list = filtered.slice(0, 8);
      hiddenCount = filtered.length - list.length;
    }

    if (countEl) {
      countEl.textContent = filtered.length + ' / ' + state.items.length + ' dự án';
    }

    if (!list.length) {
      grid.innerHTML = '<div class="glass eco-empty">Không tìm thấy dự án khớp từ khóa "' + esc(state.q) + '".</div>';
    } else {
      grid.innerHTML = list.map(function (item) {
        var ico = ICONS[item.cat] || ICONS.web;
        var links = '';
        if (item.demo) {
          links += '<a class="btn primary sm" href="' + esc(item.demo) + '" target="_blank" rel="noopener">' + esc(item.demoLabel || 'Mở Demo') + '</a>';
          links += '<a class="btn sm" href="' + esc(item.repo) + '" target="_blank" rel="noopener">GitHub</a>';
        } else {
          links += '<a class="btn primary sm" href="' + esc(item.repo) + '" target="_blank" rel="noopener">Xem trên GitHub</a>';
        }
        return (
          '<article class="eco-card glass">' +
            '<div class="eco-top"><span class="eco-ico" aria-hidden="true">' + ico + '</span><span class="eco-badge">' + esc(item.badge) + '</span></div>' +
            '<h3>' + esc(item.name) + '</h3>' +
            '<p>' + esc(item.desc) + '</p>' +
            '<div class="eco-foot">' + links + '</div>' +
          '</article>'
        );
      }).join('');
    }

    if (moreBtn) {
      if (hiddenCount > 0) {
        moreBtn.hidden = false;
        moreBtn.textContent = 'Xem thêm ' + hiddenCount + ' dự án GitHub khác (' + filtered.length + ' tất cả)';
      } else if (mode === 'home' && state.expanded && !q && state.cat === 'all' && filtered.length > 8) {
        moreBtn.hidden = false;
        moreBtn.textContent = 'Thu gọn về 8 dự án nổi bật';
      } else {
        moreBtn.hidden = true;
      }
    }
  }

  if (searchIn) {
    searchIn.addEventListener('input', function () {
      state.q = searchIn.value || '';
      if (state.q.trim()) state.expanded = true;
      renderGrid();
    });
  }

  if (moreBtn) {
    moreBtn.addEventListener('click', function () {
      state.expanded = !state.expanded;
      renderGrid();
    });
  }

  var dataUrl = root.getAttribute('data-src') || 'assets/site/data/github-projects.json';
  fetch(dataUrl)
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (data) {
      state.items = Array.isArray(data) ? data : [];
      renderFilters();
      renderGrid();
    })
    .catch(function () {
      if (grid) grid.innerHTML = '<div class="glass eco-empty">Không tải được danh sách dự án GitHub. Xem trực tiếp tại <a href="https://github.com/nguyenthanhmrt" target="_blank" rel="noopener" style="color:var(--a);text-decoration:underline">github.com/nguyenthanhmrt</a>.</div>';
    });
})();
