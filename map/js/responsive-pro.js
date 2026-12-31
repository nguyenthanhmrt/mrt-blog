/* ============================================================================
   RESPONSIVE PRO ENGINE v18.6 — nguyenthanhazt.tech/map
   Quy chuẩn 3 thiết bị:
   - Mobile (< 768px): 100% x 100dvh, Touch >= 44px, Bottom Sheet thu gọn mặc định
   - PC / Laptop (768px – 1919px): Split Layout (Sidebar trái 320–400px + Map flex:1),
     nút thu gọn/mở rộng Sidebar, tương tác chuột & tooltip, toolbar góc dưới phải
   - TV / Màn hình lớn (>= 1920px): Chữ >= 20px, Icon 1.6–2x, Sidebar 420–480px /
     chế độ phủ trong suốt, Safe Area 36px chống overscan, Remote D-Pad đầy đủ
   ============================================================================ */

const SIDEBAR_PREF_KEY = "camau_sidebar_collapsed_v186";
const TV_OVERLAY_PREF_KEY = "camau_tv_overlay_v186";

function isInputFocused(target) {
  if (!target) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

function getVisibleFocusable(container) {
  if (!container) return [];
  const sel = 'button:not([disabled]):not(.hidden), a[href]:not(.hidden), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"]):not(.hidden)';
  return [...container.querySelectorAll(sel)].filter((el) => {
    if (el.closest(".hidden")) return false;
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
}

export function initResponsivePro(ctx) {
  const {
    appEl,
    sidebarEl,
    bottomDockEl,
    getDeviceProfile,
    getCategories,
    getActiveCategoryId,
    setCategoryId,
    getPlaces,
    getActivePlaceId,
    getUserPinsCount,
    getDistanceFromOrigin,
    formatDistance,
    onSelectPlace,
    onNavigatePlace,
    onFly3DPlace,
    onOpenSearch,
    onQuickSearchQuery,
    onOpenAction,
    onToggleTheme,
    onOpenWeather,
    onOpenVoice,
    onOpenGmapsKey,
    onOpenLayers,
    onZoomIn,
    onZoomOut,
    onPanMap,
    onToggleTour,
    onMapResize,
    showToast
  } = ctx;

  const sb = {
    weatherBtn: document.getElementById("sbWeatherBtn"),
    weatherSub: document.getElementById("sbWeatherSub"),
    btnTheme: document.getElementById("sbBtnTheme"),
    btnTvOverlay: document.getElementById("btnTvOverlayMode"),
    btnCollapse: document.getElementById("btnToggleSidebar"),
    btnExpand: document.getElementById("btnExpandSidebar"),
    searchForm: document.getElementById("sbSearchForm"),
    searchInput: document.getElementById("sbSearchInput"),
    btnVoice: document.getElementById("sbBtnVoice"),
    btnKey: document.getElementById("sbBtnKey"),
    quickFilters: document.getElementById("sbQuickFilters"),
    categoryRow: document.getElementById("sbCategoryRow"),
    placeList: document.getElementById("sbPlaceList"),
    placeCount: document.getElementById("sbPlaceCount"),
    btnSideLayers: document.getElementById("btnSideLayers"),
    sheetHandle: document.getElementById("mobileSheetHandle"),
    sheetLabel: document.getElementById("mobileSheetHandleLabel"),
    tvRemoteBar: document.getElementById("tvRemoteBar"),
    btnTvNavMode: document.getElementById("btnTvNavMode"),
    tvModeStatus: document.getElementById("tvModeStatus")
  };

  let sidebarCollapsed = false;
  let tvOverlaySidebar = false;
  let mobileSheetExpanded = false;
  let tvNavMode = "markers"; // "markers" | "pan"
  let tvMarkerIndex = 0;
  let lastTier = null;

  try {
    sidebarCollapsed = localStorage.getItem(SIDEBAR_PREF_KEY) === "1";
    tvOverlaySidebar = localStorage.getItem(TV_OVERLAY_PREF_KEY) === "1";
  } catch {}

  function notifyResize() {
    requestAnimationFrame(() => {
      onMapResize?.();
      setTimeout(() => onMapResize?.(), 240);
    });
  }

  function applySidebarState() {
    const dev = getDeviceProfile();
    const isDesktopOrTv = !dev.isMobile;
    appEl.classList.toggle("sidebar-collapsed", isDesktopOrTv && sidebarCollapsed);
    appEl.classList.toggle("tv-overlay-sidebar", dev.isTv && tvOverlaySidebar && !sidebarCollapsed);
    if (sb.btnExpand) {
      sb.btnExpand.classList.toggle("hidden", !isDesktopOrTv || !sidebarCollapsed);
    }
    if (sb.btnCollapse) {
      sb.btnCollapse.setAttribute("aria-expanded", String(!sidebarCollapsed));
      sb.btnCollapse.title = sidebarCollapsed ? "Mở rộng thanh bên (Phím B)" : "Thu gọn thanh bên (Phím B)";
    }
    if (sb.btnTvOverlay) {
      sb.btnTvOverlay.classList.toggle("active", tvOverlaySidebar);
      sb.btnTvOverlay.title = tvOverlaySidebar
        ? "Chuyển Sidebar sang dạng chia cột cố định"
        : "Chuyển Sidebar sang lớp phủ trong suốt (TV)";
    }
    notifyResize();
  }

  function setSidebarCollapsed(next, persist = true) {
    sidebarCollapsed = Boolean(next);
    if (persist) {
      try { localStorage.setItem(SIDEBAR_PREF_KEY, sidebarCollapsed ? "1" : "0"); } catch {}
    }
    applySidebarState();
  }

  function setTvOverlayMode(next) {
    tvOverlaySidebar = Boolean(next);
    try { localStorage.setItem(TV_OVERLAY_PREF_KEY, tvOverlaySidebar ? "1" : "0"); } catch {}
    applySidebarState();
    showToast?.(tvOverlaySidebar ? "📺 Đã chuyển thanh bên sang lớp phủ trong suốt" : "📺 Đã chuyển thanh bên sang chế độ chia cột");
  }

  /* ---------- MOBILE COLLAPSIBLE BOTTOM SHEET (< 768px) ---------- */
  function setMobileSheetExpanded(expanded) {
    mobileSheetExpanded = Boolean(expanded);
    if (!bottomDockEl) return;
    const dev = getDeviceProfile();
    const shouldCollapse = dev.isMobile && !mobileSheetExpanded;
    bottomDockEl.classList.toggle("mobile-sheet-collapsed", shouldCollapse);
    bottomDockEl.classList.toggle("mobile-sheet-expanded", dev.isMobile && mobileSheetExpanded);
    if (sb.sheetHandle) {
      sb.sheetHandle.setAttribute("aria-expanded", String(mobileSheetExpanded));
    }
  }

  function syncTierOnResize() {
    const dev = getDeviceProfile();
    const tier = dev.isTv ? "tv" : dev.isMobile ? "mobile" : "pc";
    appEl.dataset.deviceTier = tier;
    appEl.classList.toggle("device-tv", dev.isTv);
    appEl.classList.toggle("device-pc", dev.isPc);

    if (tier !== lastTier) {
      lastTier = tier;
      if (tier === "mobile") {
        // Mặc định thu gọn Bottom Sheet trên di động để ưu tiên không gian xem bản đồ
        setMobileSheetExpanded(false);
      } else {
        if (bottomDockEl) {
          bottomDockEl.classList.remove("mobile-sheet-collapsed", "mobile-sheet-expanded");
        }
        renderSidebarCategories();
        renderSidebarPlaces();
      }
      applySidebarState();
    }
  }

  /* ---------- SIDEBAR CONTENT SYNC (PC 768-1919px & TV >= 1920px) ---------- */
  function syncWeatherText(text) {
    if (sb.weatherSub && text) sb.weatherSub.textContent = text;
  }

  function renderSidebarCategories() {
    if (!sb.categoryRow) return;
    const cats = getCategories?.() || [];
    const activeCat = getActiveCategoryId?.() || "all";
    const pinsCount = getUserPinsCount?.() || 0;
    sb.categoryRow.innerHTML = "";
    cats.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `sb-cat-chip${cat.id === activeCat ? " active" : ""}`;
      btn.textContent = cat.id === "pins" ? `${cat.label} (${pinsCount})` : cat.label;
      btn.title = `Lọc nhóm ${cat.label}`;
      btn.addEventListener("click", () => {
        setCategoryId?.(cat.id);
      });
      sb.categoryRow.appendChild(btn);
    });
  }

  function renderSidebarPlaces() {
    if (!sb.placeList) return;
    const list = (getPlaces?.() || []).filter((p) => p && p.id !== "overview");
    const activeId = getActivePlaceId?.();
    if (sb.placeCount) sb.placeCount.textContent = `${list.length} địa điểm`;
    if (sb.sheetLabel) {
      sb.sheetLabel.textContent = `📍 ${list.length} địa điểm nổi bật Cà Mau`;
    }
    sb.placeList.innerHTML = "";
    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "sb-empty";
      empty.textContent = "Chưa có địa điểm nào trong mục này.";
      sb.placeList.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    list.forEach((place) => {
      const card = document.createElement("div");
      card.className = `sb-place-card${place.id === activeId ? " active" : ""}`;
      card.tabIndex = 0;
      card.dataset.placeId = place.id;
      card.title = `${place.name}${place.ward ? ` · ${place.ward}` : ""} — Nhấn để xem vị trí trên bản đồ`;

      const distM = getDistanceFromOrigin?.(place.lat, place.lng);
      const distTxt = Number.isFinite(distM) && distM > 20 ? formatDistance?.(distM) : "";

      card.innerHTML = `
        <div class="sb-place-main">
          <span class="sb-place-ico" aria-hidden="true">${place.icon || "📍"}</span>
          <div class="sb-place-info">
            <strong class="sb-place-name">${place.shortName || place.name}</strong>
            <span class="sb-place-meta">${place.ward || place.tag || "Tỉnh Cà Mau"}${distTxt ? ` · ${distTxt}` : ""}</span>
          </div>
        </div>
        <div class="sb-place-actions">
          <button type="button" class="sb-mini-act" data-sb-act="nav" title="Chỉ đường tới ${place.shortName || place.name}" aria-label="Chỉ đường">🧭</button>
          <button type="button" class="sb-mini-act" data-sb-act="3d" title="Xem 3D tại ${place.shortName || place.name}" aria-label="Xem 3D">🛸</button>
        </div>
      `;

      const activatePlace = () => onSelectPlace?.(place);
      card.addEventListener("click", (ev) => {
        const actBtn = ev.target.closest("[data-sb-act]");
        if (actBtn) {
          ev.stopPropagation();
          if (actBtn.dataset.sbAct === "nav") onNavigatePlace?.(place);
          else if (actBtn.dataset.sbAct === "3d") onFly3DPlace?.(place);
          return;
        }
        activatePlace();
      });
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          activatePlace();
        }
      });

      frag.appendChild(card);
    });
    sb.placeList.appendChild(frag);
  }

  /* ---------- MOBILE BOTTOM SHEET DRAG + TAP ---------- */
  if (sb.sheetHandle && bottomDockEl) {
    let startY = 0;
    let moved = false;
    let dragging = false;

    sb.sheetHandle.addEventListener("pointerdown", (ev) => {
      if (!getDeviceProfile().isMobile) return;
      dragging = true;
      moved = false;
      startY = ev.clientY;
      try { sb.sheetHandle.setPointerCapture(ev.pointerId); } catch {}
    });
    sb.sheetHandle.addEventListener("pointermove", (ev) => {
      if (!dragging) return;
      if (Math.abs(ev.clientY - startY) > 10) moved = true;
    });
    const finishDrag = (ev) => {
      if (!dragging) return;
      dragging = false;
      const dy = ev.clientY - startY;
      if (moved) {
        if (dy < -24) setMobileSheetExpanded(true);
        else if (dy > 24) setMobileSheetExpanded(false);
      } else {
        setMobileSheetExpanded(!mobileSheetExpanded);
      }
    };
    sb.sheetHandle.addEventListener("pointerup", finishDrag);
    sb.sheetHandle.addEventListener("pointercancel", () => { dragging = false; });
    sb.sheetHandle.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        setMobileSheetExpanded(!mobileSheetExpanded);
      }
    });
  }

  /* ---------- SIDEBAR EVENTS ---------- */
  sb.btnCollapse?.addEventListener("click", () => setSidebarCollapsed(true));
  sb.btnExpand?.addEventListener("click", () => setSidebarCollapsed(false));
  sb.btnTvOverlay?.addEventListener("click", () => setTvOverlayMode(!tvOverlaySidebar));
  sb.weatherBtn?.addEventListener("click", () => onOpenWeather?.());
  sb.btnTheme?.addEventListener("click", () => onToggleTheme?.());
  sb.btnVoice?.addEventListener("click", () => onOpenVoice?.());
  sb.btnKey?.addEventListener("click", () => onOpenGmapsKey?.());
  sb.btnSideLayers?.addEventListener("click", () => onOpenLayers?.());

  sb.searchInput?.addEventListener("focus", () => {
    // Mở thẳng thanh tìm kiếm đầy đủ khi người dùng bấm vào ô tìm kiếm sidebar nếu đã có chữ
  });
  sb.searchForm?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const q = sb.searchInput?.value?.trim() || "";
    if (q) onQuickSearchQuery?.(q);
    else onOpenSearch?.();
  });
  sb.searchInput?.addEventListener("click", () => {
    if (!sb.searchInput.value.trim()) {
      onOpenSearch?.();
    }
  });

  sb.quickFilters?.querySelectorAll("[data-sb-tool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.sbTool;
      const query = btn.dataset.sbQuery;
      if (query) {
        onQuickSearchQuery?.(query);
      } else if (act) {
        onOpenAction?.(act);
      }
    });
  });

  /* ---------- TV / D-PAD REMOTE NAVIGATION (>= 1920px + KEYBOARD) ---------- */
  function updateTvModeUi() {
    if (sb.tvModeStatus) {
      sb.tvModeStatus.textContent = tvNavMode === "markers"
        ? "🎯 Duyệt điểm (◄▲▼►)"
        : "🧭 Di chuyển bản đồ (◄▲▼►)";
    }
    if (sb.btnTvNavMode) {
      sb.btnTvNavMode.textContent = tvNavMode === "markers" ? "Đổi sang Di chuyển (P)" : "Đổi sang Duyệt điểm (P)";
    }
  }
  updateTvModeUi();

  sb.btnTvNavMode?.addEventListener("click", () => {
    tvNavMode = tvNavMode === "markers" ? "pan" : "markers";
    updateTvModeUi();
    showToast?.(tvNavMode === "markers"
      ? "📺 Remote: Phím mũi tên đang duyệt qua các địa điểm trên bản đồ"
      : "📺 Remote: Phím mũi tên đang di chuyển bản đồ 4 hướng");
  });

  function stepMapMarker(delta) {
    const list = (getPlaces?.() || []).filter((p) => p && p.id !== "overview");
    if (!list.length) return;
    const curId = getActivePlaceId?.();
    const foundIdx = list.findIndex((p) => p.id === curId);
    tvMarkerIndex = foundIdx >= 0
      ? (foundIdx + delta + list.length) % list.length
      : (delta > 0 ? 0 : list.length - 1);
    const target = list[tvMarkerIndex];
    if (target) {
      onSelectPlace?.(target);
      renderSidebarPlaces();
      const card = sb.placeList?.querySelector(`[data-place-id="${CSS.escape(target.id)}"]`);
      card?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function findOpenPanel() {
    return document.querySelector(".floating-panel:not(.hidden), .modal-backdrop:not(.hidden) .modal-box");
  }

  function moveFocusInContainer(container, delta) {
    const items = getVisibleFocusable(container);
    if (!items.length) return false;
    const idx = items.indexOf(document.activeElement);
    const nextIdx = idx < 0
      ? (delta > 0 ? 0 : items.length - 1)
      : (idx + delta + items.length) % items.length;
    const el = items[nextIdx];
    el.focus({ preventScroll: false });
    el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    return true;
  }

  window.addEventListener("keydown", (ev) => {
    const dev = getDeviceProfile();
    const key = ev.key;
    const inInput = isInputFocused(ev.target);

    // Phím tắt PC/TV: B hoặc [ để thu gọn/mở rộng Sidebar
    if (!inInput && !dev.isMobile && (key === "b" || key === "B" || key === "[")) {
      ev.preventDefault();
      setSidebarCollapsed(!sidebarCollapsed);
      return;
    }

    // Phím tắt P chuyển chế độ mũi tên trên bản đồ (Duyệt điểm <-> Di chuyển bản đồ)
    if (!inInput && (key === "p" || key === "P")) {
      tvNavMode = tvNavMode === "markers" ? "pan" : "markers";
      updateTvModeUi();
      showToast?.(tvNavMode === "markers" ? "🎯 Phím mũi tên: Duyệt địa điểm" : "🧭 Phím mũi tên: Di chuyển bản đồ");
      return;
    }

    // Zoom nhanh cho Remote TV / Bàn phím
    if (!inInput && (key === "+" || key === "=" || key === "PageUp" || key === "ChannelUp")) {
      ev.preventDefault();
      onZoomIn?.();
      return;
    }
    if (!inInput && (key === "-" || key === "_" || key === "PageDown" || key === "ChannelDown")) {
      ev.preventDefault();
      onZoomOut?.();
      return;
    }
    if (!inInput && key === "MediaPlayPause") {
      ev.preventDefault();
      onToggleTour?.();
      return;
    }

    // Điều hướng D-Pad (ArrowUp / ArrowDown / ArrowLeft / ArrowRight)
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) return;
    if (inInput) return;

    const openPanel = findOpenPanel();
    const activeEl = document.activeElement;
    const insideSidebar = Boolean(sidebarEl && activeEl && sidebarEl.contains(activeEl));
    const insideOpenPanel = Boolean(openPanel && activeEl && openPanel.contains(activeEl));

    if (insideOpenPanel) {
      if (key === "ArrowDown" || key === "ArrowUp") {
        ev.preventDefault();
        moveFocusInContainer(openPanel, key === "ArrowDown" ? 1 : -1);
      }
      return;
    }

    if (insideSidebar) {
      if (key === "ArrowDown" || key === "ArrowUp") {
        ev.preventDefault();
        moveFocusInContainer(sidebarEl, key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (key === "ArrowRight") {
        ev.preventDefault();
        document.getElementById("map")?.focus?.();
        stepMapMarker(1);
        return;
      }
      return;
    }

    // Đang ở trên bản đồ (hoặc chưa focus gì)
    if (key === "ArrowLeft" && !dev.isMobile && !sidebarCollapsed && ev.altKey) {
      ev.preventDefault();
      moveFocusInContainer(sidebarEl, 1);
      return;
    }

    if (tvNavMode === "pan" || ev.shiftKey) {
      ev.preventDefault();
      const step = dev.isTv ? 260 : 180;
      const dx = key === "ArrowRight" ? step : key === "ArrowLeft" ? -step : 0;
      const dy = key === "ArrowDown" ? step : key === "ArrowUp" ? -step : 0;
      onPanMap?.(dx, dy);
    } else if (dev.isTv || activeEl === document.body || activeEl?.id === "map" || activeEl?.id === "map3d") {
      ev.preventDefault();
      if (key === "ArrowRight" || key === "ArrowDown") stepMapMarker(1);
      else if (key === "ArrowLeft" || key === "ArrowUp") stepMapMarker(-1);
    }
  });

  window.addEventListener("resize", syncTierOnResize, { passive: true });
  syncTierOnResize();
  renderSidebarCategories();
  renderSidebarPlaces();

  return {
    syncTierOnResize,
    renderSidebarCategories,
    renderSidebarPlaces,
    syncWeatherText,
    setMobileSheetExpanded,
    setSidebarCollapsed,
    ensureSidebarVisibleForPanel() {
      const dev = getDeviceProfile();
      if (!dev.isMobile && sidebarCollapsed) {
        setSidebarCollapsed(false, false);
      }
    }
  };
}
