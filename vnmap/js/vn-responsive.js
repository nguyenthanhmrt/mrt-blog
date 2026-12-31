/* ============================================================================
   VIỆT NAM SATELLITE PRO v5.4 — RESPONSIVE PRO ENGINE (nguyenthanhazt.tech/vnmap)
   Quy chuẩn 3 thiết bị:
   - Mobile (< 768px): 100% x 100dvh, Touch >= 44x44px, Bottom Sheet thu gọn mặc định
   - PC / Laptop (768px – 1919px): Split Layout (Sidebar trái 320–400px + Map flex:1),
     nút thu gọn/mở rộng Sidebar, tương tác chuột & tooltip, toolbar góc dưới phải
   - TV / Màn hình lớn (>= 1920px): Chữ 20–24px, Icon 1.6–2x, Sidebar 460px / Overlay,
     Safe Area 36px chống overscan, Điều hướng Remote (D-Pad) đầy đủ
   ============================================================================ */

const VN_SIDEBAR_PREF_KEY = "vn_sat_sidebar_collapsed_v54";
const VN_TV_OVERLAY_KEY = "vn_sat_tv_overlay_v54";

export function detectVnDeviceProfile() {
  if (typeof window === "undefined") {
    return { kind: "pc", isMobile: false, isXs: false, isPc: true, isTv: false, width: 1280, height: 800 };
  }
  const w = Math.round(window.innerWidth || 1280);
  const h = Math.round(window.innerHeight || 800);
  const isMobile = w < 768;
  const isXs = w <= 385;
  const isTv = w >= 1920;
  const isPc = w >= 768 && w < 1920;
  const kind = isMobile ? (isXs ? "phone-xs" : "phone") : isTv ? "tv" : "pc";
  return { kind, isMobile, isXs, isPc, isTv, width: w, height: h };
}

function isTypingTarget(target) {
  if (!target) return false;
  const tag = (target.tagName || "").toUpperCase();
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

function getFocusableElements(container) {
  if (!container) return [];
  const sel = 'button:not([disabled]):not(.hidden), a[href]:not(.hidden), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"]):not(.hidden)';
  return [...container.querySelectorAll(sel)].filter((el) => {
    if (el.closest(".hidden")) return false;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
}

export function initVnResponsivePro(ctx) {
  const {
    appEl,
    sidebarEl,
    bottomDockEl,
    getLandmarks,
    getDockRegion,
    setDockRegion,
    getActivePlaceId,
    onSelectLandmark,
    onNavigatePlace,
    onFly3DPlace,
    onOpenSearch,
    onQuickSearch,
    onQuickAction,
    onOpenOverview,
    onToggleTheme,
    onOpenVoice,
    onOpenLayers,
    onZoomIn,
    onZoomOut,
    onPanMap,
    onToggleTour,
    onMapResize,
    showToast
  } = ctx;

  const sb = {
    brandBtn: document.getElementById("sbBrandBtn"),
    weatherSub: document.getElementById("sbWeatherSub"),
    btnTheme: document.getElementById("sbBtnTheme"),
    btnTvOverlay: document.getElementById("btnTvOverlayMode"),
    btnCollapse: document.getElementById("btnToggleSidebar"),
    btnExpand: document.getElementById("btnExpandSidebar"),
    searchForm: document.getElementById("sbSearchForm"),
    searchInput: document.getElementById("sbSearchInput"),
    btnVoice: document.getElementById("sbBtnVoice"),
    quickFilters: document.getElementById("sbQuickFilters"),
    regionRow: document.getElementById("sbRegionRow"),
    placeList: document.getElementById("sbPlaceList"),
    placeCount: document.getElementById("sbPlaceCount"),
    btnSideLayers: document.getElementById("btnSideLayers"),
    sheetHandle: document.getElementById("mobileSheetHandle"),
    sheetLabel: document.getElementById("mobileSheetHandleLabel"),
    tvModeStatus: document.getElementById("tvModeStatus"),
    btnTvNavMode: document.getElementById("btnTvNavMode")
  };

  let sidebarCollapsed = false;
  let tvOverlaySidebar = false;
  let mobileSheetExpanded = false;
  let tvNavMode = "markers"; // "markers" | "pan"
  let tvMarkerIdx = 0;
  let lastTier = null;

  try {
    sidebarCollapsed = localStorage.getItem(VN_SIDEBAR_PREF_KEY) === "1";
    tvOverlaySidebar = localStorage.getItem(VN_TV_OVERLAY_KEY) === "1";
  } catch {}

  function notifyResize() {
    requestAnimationFrame(() => {
      onMapResize?.();
      setTimeout(() => onMapResize?.(), 240);
    });
  }

  function applySidebarState() {
    const dev = detectVnDeviceProfile();
    const isWide = !dev.isMobile;
    appEl.classList.toggle("sidebar-collapsed", isWide && sidebarCollapsed);
    appEl.classList.toggle("tv-overlay-sidebar", dev.isTv && tvOverlaySidebar && !sidebarCollapsed);
    if (sb.btnExpand) sb.btnExpand.classList.toggle("hidden", !isWide || !sidebarCollapsed);
    if (sb.btnCollapse) {
      sb.btnCollapse.setAttribute("aria-expanded", String(!sidebarCollapsed));
      sb.btnCollapse.title = sidebarCollapsed ? "Mở rộng thanh bên (Phím B)" : "Thu gọn thanh bên (Phím B)";
    }
    if (sb.btnTvOverlay) {
      sb.btnTvOverlay.classList.toggle("active", tvOverlaySidebar);
      sb.btnTvOverlay.title = tvOverlaySidebar
        ? "Chuyển Sidebar về dạng chia cột cố định"
        : "Chuyển Sidebar sang lớp phủ trong suốt (TV)";
    }
    notifyResize();
  }

  function setSidebarCollapsed(next, persist = true) {
    sidebarCollapsed = Boolean(next);
    if (persist) {
      try { localStorage.setItem(VN_SIDEBAR_PREF_KEY, sidebarCollapsed ? "1" : "0"); } catch {}
    }
    applySidebarState();
  }

  function setTvOverlayMode(next) {
    tvOverlaySidebar = Boolean(next);
    try { localStorage.setItem(VN_TV_OVERLAY_KEY, tvOverlaySidebar ? "1" : "0"); } catch {}
    applySidebarState();
    showToast?.(tvOverlaySidebar ? "📺 Sidebar TV: Lớp phủ trong suốt" : "📺 Sidebar TV: Chia cột cố định");
  }

  /* ---------- MOBILE BOTTOM SHEET (< 768px) ---------- */
  function setMobileSheetExpanded(expanded) {
    mobileSheetExpanded = Boolean(expanded);
    if (!bottomDockEl) return;
    const dev = detectVnDeviceProfile();
    bottomDockEl.classList.toggle("mobile-sheet-collapsed", dev.isMobile && !mobileSheetExpanded);
    bottomDockEl.classList.toggle("mobile-sheet-expanded", dev.isMobile && mobileSheetExpanded);
    sb.sheetHandle?.setAttribute("aria-expanded", String(mobileSheetExpanded));
  }

  function syncTierOnResize() {
    const dev = detectVnDeviceProfile();
    const tier = dev.isTv ? "tv" : dev.isMobile ? "mobile" : "pc";
    appEl.dataset.deviceTier = tier;
    appEl.classList.toggle("device-mobile", dev.isMobile);
    appEl.classList.toggle("device-pc", dev.isPc);
    appEl.classList.toggle("device-tv", dev.isTv);

    if (tier !== lastTier) {
      lastTier = tier;
      if (tier === "mobile") {
        setMobileSheetExpanded(false);
      } else {
        bottomDockEl?.classList.remove("mobile-sheet-collapsed", "mobile-sheet-expanded");
        renderSidebarRegions();
        renderSidebarPlaces();
      }
      applySidebarState();
    }
  }

  function syncWeatherText(text) {
    if (sb.weatherSub && text) sb.weatherSub.textContent = text;
  }

  function renderSidebarRegions() {
    if (!sb.regionRow) return;
    const activeReg = getDockRegion?.() || "all";
    sb.regionRow.querySelectorAll("[data-sb-reg]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.sbReg === activeReg);
    });
  }

  function renderSidebarPlaces() {
    if (!sb.placeList) return;
    const reg = getDockRegion?.() || "all";
    const list = (getLandmarks?.() || []).filter((l) => reg === "all" || l.region === reg);
    const activeId = getActivePlaceId?.();
    if (sb.placeCount) sb.placeCount.textContent = `${list.length} địa danh`;
    if (sb.sheetLabel) sb.sheetLabel.textContent = `📍 ${list.length} Địa danh nổi bật Việt Nam`;

    sb.placeList.innerHTML = "";
    const frag = document.createDocumentFragment();
    list.forEach((lm) => {
      const card = document.createElement("div");
      card.className = `sb-place-card${lm.id === activeId ? " active" : ""}`;
      card.tabIndex = 0;
      card.dataset.lmId = lm.id;
      card.title = `${lm.name} (${lm.provinceName || lm.tag || "Việt Nam"}) — Nhấn để bay tới`;
      card.innerHTML = `
        <div class="sb-place-main">
          <span class="sb-place-ico" aria-hidden="true">${lm.icon || "📍"}</span>
          <div class="sb-place-info">
            <strong class="sb-place-name">${lm.shortName || lm.name}</strong>
            <span class="sb-place-meta">${lm.provinceName || lm.tag || "Việt Nam 2026"}</span>
          </div>
        </div>
        <div class="sb-place-actions">
          <button type="button" class="sb-mini-act" data-sb-act="nav" title="Chỉ đường tới ${lm.shortName || lm.name}" aria-label="Chỉ đường">🧭</button>
          <button type="button" class="sb-mini-act" data-sb-act="3d" title="Xem 3D tại ${lm.shortName || lm.name}" aria-label="Xem 3D">🛸</button>
        </div>
      `;
      card.addEventListener("click", (ev) => {
        const actBtn = ev.target.closest("[data-sb-act]");
        if (actBtn) {
          ev.stopPropagation();
          if (actBtn.dataset.sbAct === "nav") onNavigatePlace?.(lm);
          else if (actBtn.dataset.sbAct === "3d") onFly3DPlace?.(lm);
          return;
        }
        onSelectLandmark?.(lm);
        renderSidebarPlaces();
      });
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          onSelectLandmark?.(lm);
          renderSidebarPlaces();
        }
      });
      frag.appendChild(card);
    });
    sb.placeList.appendChild(frag);
  }

  /* ---------- MOBILE BOTTOM SHEET DRAG & TAP ---------- */
  if (sb.sheetHandle && bottomDockEl) {
    let startY = 0;
    let moved = false;
    let dragging = false;

    sb.sheetHandle.addEventListener("pointerdown", (ev) => {
      if (!detectVnDeviceProfile().isMobile) return;
      dragging = true;
      moved = false;
      startY = ev.clientY;
      try { sb.sheetHandle.setPointerCapture(ev.pointerId); } catch {}
    });
    sb.sheetHandle.addEventListener("pointermove", (ev) => {
      if (!dragging) return;
      if (Math.abs(ev.clientY - startY) > 10) moved = true;
    });
    const endDrag = (ev) => {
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
    sb.sheetHandle.addEventListener("pointerup", endDrag);
    sb.sheetHandle.addEventListener("pointercancel", () => { dragging = false; });
    sb.sheetHandle.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        setMobileSheetExpanded(!mobileSheetExpanded);
      }
    });
  }

  /* ---------- SIDEBAR BUTTON EVENTS ---------- */
  sb.btnCollapse?.addEventListener("click", () => setSidebarCollapsed(true));
  sb.btnExpand?.addEventListener("click", () => setSidebarCollapsed(false));
  sb.btnTvOverlay?.addEventListener("click", () => setTvOverlayMode(!tvOverlaySidebar));
  sb.brandBtn?.addEventListener("click", () => onOpenOverview?.());
  sb.btnTheme?.addEventListener("click", () => onToggleTheme?.());
  sb.btnVoice?.addEventListener("click", () => onOpenVoice?.());
  sb.btnSideLayers?.addEventListener("click", () => onOpenLayers?.());

  sb.searchForm?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const q = sb.searchInput?.value?.trim() || "";
    if (q) onQuickSearch?.(q);
    else onOpenSearch?.();
  });
  sb.searchInput?.addEventListener("click", () => {
    if (!sb.searchInput.value.trim()) onOpenSearch?.();
  });

  sb.quickFilters?.querySelectorAll("[data-sb-act]").forEach((btn) => {
    btn.addEventListener("click", () => onQuickAction?.(btn.dataset.sbAct));
  });

  sb.regionRow?.querySelectorAll("[data-sb-reg]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setDockRegion?.(btn.dataset.sbReg);
      renderSidebarRegions();
      renderSidebarPlaces();
    });
  });

  /* ---------- TV REMOTE / D-PAD NAVIGATION (>= 1920px & KEYBOARD) ---------- */
  function updateTvModeUi() {
    if (sb.tvModeStatus) {
      sb.tvModeStatus.textContent = tvNavMode === "markers"
        ? "🎯 Duyệt địa danh (◄▲▼►)"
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
      ? "📺 Remote: Phím mũi tên đang duyệt 38 địa danh Việt Nam"
      : "📺 Remote: Phím mũi tên đang di chuyển bản đồ 4 hướng");
  });

  function stepMapMarker(delta) {
    const reg = getDockRegion?.() || "all";
    const list = (getLandmarks?.() || []).filter((l) => reg === "all" || l.region === reg);
    if (!list.length) return;
    const curId = getActivePlaceId?.();
    const curIdx = list.findIndex((x) => x.id === curId);
    tvMarkerIdx = curIdx >= 0
      ? (curIdx + delta + list.length) % list.length
      : (delta > 0 ? 0 : list.length - 1);
    const target = list[tvMarkerIdx];
    if (target) {
      onSelectLandmark?.(target);
      renderSidebarPlaces();
      sb.placeList?.querySelector(`[data-lm-id="${CSS.escape(target.id)}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function moveFocusIn(container, delta) {
    const items = getFocusableElements(container);
    if (!items.length) return false;
    const idx = items.indexOf(document.activeElement);
    const nextIdx = idx < 0 ? (delta > 0 ? 0 : items.length - 1) : (idx + delta + items.length) % items.length;
    items[nextIdx].focus({ preventScroll: false });
    items[nextIdx].scrollIntoView({ block: "nearest", behavior: "smooth" });
    return true;
  }

  window.addEventListener("keydown", (ev) => {
    const dev = detectVnDeviceProfile();
    const key = ev.key;
    const typing = isTypingTarget(ev.target);

    if (!typing && !dev.isMobile && (key === "b" || key === "B" || key === "[")) {
      ev.preventDefault();
      setSidebarCollapsed(!sidebarCollapsed);
      return;
    }
    if (!typing && (key === "p" || key === "P")) {
      tvNavMode = tvNavMode === "markers" ? "pan" : "markers";
      updateTvModeUi();
      showToast?.(tvNavMode === "markers" ? "🎯 Mũi tên: Duyệt địa danh" : "🧭 Mũi tên: Di chuyển bản đồ");
      return;
    }
    if (!typing && (key === "+" || key === "=" || key === "PageUp" || key === "ChannelUp")) {
      ev.preventDefault();
      onZoomIn?.();
      return;
    }
    if (!typing && (key === "-" || key === "_" || key === "PageDown" || key === "ChannelDown")) {
      ev.preventDefault();
      onZoomOut?.();
      return;
    }
    if (!typing && key === "MediaPlayPause") {
      ev.preventDefault();
      onToggleTour?.();
      return;
    }

    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key) || typing) return;

    const openPanel = document.querySelector(".floating-panel:not(.hidden), .modal-overlay:not(.hidden) .modal-box");
    const activeEl = document.activeElement;
    const inPanel = Boolean(openPanel && activeEl && openPanel.contains(activeEl));
    const inSidebar = Boolean(sidebarEl && activeEl && sidebarEl.contains(activeEl));

    if (inPanel) {
      if (key === "ArrowDown" || key === "ArrowUp") {
        ev.preventDefault();
        moveFocusIn(openPanel, key === "ArrowDown" ? 1 : -1);
      }
      return;
    }

    if (inSidebar) {
      if (key === "ArrowDown" || key === "ArrowUp") {
        ev.preventDefault();
        moveFocusIn(sidebarEl, key === "ArrowDown" ? 1 : -1);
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
  renderSidebarRegions();
  renderSidebarPlaces();

  return {
    syncTierOnResize,
    renderSidebarRegions,
    renderSidebarPlaces,
    syncWeatherText,
    setMobileSheetExpanded,
    setSidebarCollapsed
  };
}
