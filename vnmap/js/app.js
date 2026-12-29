import {
  VN_OVERVIEW,
  VN_PROVINCES_34,
  buildVn34GeoJson,
  findVnProvinceAt,
  getVnProvinceByQuery,
  normalizeVi,
  searchVnProvinces
} from "./vn-provinces.js?v=300";
import {
  VN_SOVEREIGNTY_ISLANDS,
  getProvinceMeta,
  loadProvinceCommunes,
  searchByLicensePlate,
  searchSubUnitsInLoaded
} from "./vn-province-meta.js?v=300";
import { VN_LANDMARKS, VN_TOURS, resolveVnTour } from "./vn-tours.js?v=300";
import {
  BASEMAPS,
  POI_CATS,
  buildStreetViewEmbed,
  fetchOverpassPoi,
  fetchStreetViewTimeline,
  fetchWeatherAt,
  formatDist,
  formatDurationVi,
  parseVoiceVi,
  searchVietnamOnline
} from "./vn-services.js?v=300";
import {
  VN_FOOD_34,
  VN_FOOD_CATS,
  buildProvinceDayItinerary,
  encodeCustomTourParam,
  exportVnPassportPng,
  getFoodPhoto,
  getFoodsForProvince,
  getVnPassportStats,
  loadCustomTourStops,
  loadVnPassport,
  queryVnFood,
  renderQrSvg,
  saveCustomTourStops,
  saveVnPassport,
  toggleProvinceStamp
} from "./vn-food-passport.js?v=300";
import {
  CRM_TAGS,
  LOCKED_REGION_VOICES,
  VN_MARINE_SPOTS,
  VN_WAYBACK_EPOCHS,
  VN_WAYBACK_HOTSPOTS,
  addCrmPin,
  buildFlightArcGeoJson,
  computePolygonAreaM2,
  computePolylineLengthM,
  deleteCrmPin,
  exportCrmToCsv,
  exportCrmToGeoJson,
  fetchMarineAndGoldenHour,
  filterCrmPins,
  formatAreaVi,
  getLockedVoiceForRegion,
  getSavedVoiceRate,
  loadCrmPins,
  loadGuideAudioManifest,
  parseGoogleMapsCoords,
  preloadGuideClip,
  setSavedVoiceRate,
  speakRegionalGuide,
  stopRegionalSpeech,
  unlockRegionalAudio
} from "./vn-pro-tools.js?v=300";
import {
  VN_AIRPORTS,
  VN_EXPRESSWAYS,
  VN_HSR_STATIONS,
  VN_SEAPORTS,
  compareTwoProvinces,
  downloadOfflinePack,
  estimateTripCost,
  fetchOsrmDetailedRoute,
  getOfflinePackStatus,
  renderTravelPostcardPng,
  searchCommunesNationwide
} from "./vn-ultra-v3.js?v=300";
import { trackVnFeature, trackVnVisit } from "./vn-analytics.js?v=300";

const THEME_KEY = "vn_sat_theme_v1";
const $ = (id) => document.getElementById(id);

const el = {
  app: $("app"),
  mapEl: $("map"),
  map3dEl: $("map3d"),
  weatherLine: $("weatherLine"),
  coordReadout: $("coordReadout"),
  provReadout: $("provReadout"),
  wbCurtain: $("wbCurtain"),
  wbLine: $("wbLine"),
  wbHandle: $("wbHandle"),
  wbTagLeft: $("wbTagLeft"),
  waybackBar: $("waybackBar"),
  wbStatusTitle: $("wbStatusTitle"),
  wbEpochRow: $("wbEpochRow"),
  wbSpotRow: $("wbSpotRow"),
  subUnitBar: $("subUnitBar"),
  subUnitBadge: $("subUnitBadge"),
  subUnitTitle: $("subUnitTitle"),
  subUnitSearch: $("subUnitSearch"),
  subUnitChips: $("subUnitChips"),
  hubPanel: $("hubPanel"),
  comparePanel: $("comparePanel"),
  cmpSelectA: $("cmpSelectA"),
  cmpSelectB: $("cmpSelectB"),
  compareResult: $("compareResult"),
  provincesPanel: $("provincesPanel"),
  provSearchInput: $("provSearchInput"),
  provincesList: $("provincesList"),
  legacyPanel: $("legacyPanel"),
  legacyInput: $("legacyInput"),
  legacyList: $("legacyList"),
  toursPanel: $("toursPanel"),
  tourKindFilter: $("tourKindFilter"),
  toursList: $("toursList"),
  customTourBox: $("customTourBox"),
  customTourStops: $("customTourStops"),
  customTourPicker: $("customTourPicker"),
  voicePrefRow: $("voicePrefRow"),
  foodPanel: $("foodPanel"),
  foodSearchInput: $("foodSearchInput"),
  foodCatRow: $("foodCatRow"),
  foodList: $("foodList"),
  passportPanel: $("passportPanel"),
  passportSummary: $("passportSummary"),
  passportNameInput: $("passportNameInput"),
  passportGrid: $("passportGrid"),
  btnPassMapPaint: $("btnPassMapPaint"),
  proStudioPanel: $("proStudioPanel"),
  proTabGis: $("proTabGis"),
  proTabMarine: $("proTabMarine"),
  proTabCrm: $("proTabCrm"),
  gisReadout: $("gisReadout"),
  marineSpotsRow: $("marineSpotsRow"),
  marineResult: $("marineResult"),
  crmNameInput: $("crmNameInput"),
  crmPhoneInput: $("crmPhoneInput"),
  crmTagSelect: $("crmTagSelect"),
  crmGmapInput: $("crmGmapInput"),
  crmNoteInput: $("crmNoteInput"),
  crmFilterInput: $("crmFilterInput"),
  crmList: $("crmList"),
  searchPanel: $("searchPanel"),
  searchForm: $("searchForm"),
  searchInput: $("searchInput"),
  searchResults: $("searchResults"),
  poiPanel: $("poiPanel"),
  poiCatGrid: $("poiCatGrid"),
  poiStatus: $("poiStatus"),
  poiList: $("poiList"),
  navPanel: $("navPanel"),
  navFromInput: $("navFromInput"),
  navToInput: $("navToInput"),
  navSummary: $("navSummary"),
  navStepsList: $("navStepsList"),
  btnNavLiveGps: $("btnNavLiveGps"),
  btnNavGmap: $("btnNavGmap"),
  layersPanel: $("layersPanel"),
  basemapGrid: $("basemapGrid"),
  btnToggle34Layer: $("btnToggle34Layer"),
  btnToggleRadar: $("btnToggleRadar"),
  tourPlayBar: $("tourPlayBar"),
  tourPlayBadge: $("tourPlayBadge"),
  tourPlayTitle: $("tourPlayTitle"),
  tourPlayScript: $("tourPlayScript"),
  btnTourPause: $("btnTourPause"),
  btnTourVoice: $("btnTourVoice"),
  btnTourRegCycle: $("btnTourRegCycle"),
  svPanel: $("svPanel"),
  svTitle: $("svTitle"),
  svYears: $("svYears"),
  svFrame: $("svFrame"),
  btnSvFull: $("btnSvFull"),
  btnSvGmap: $("btnSvGmap"),
  flightHud: $("flightHud"),
  flAltVal: $("flAltVal"),
  flPitchVal: $("flPitchVal"),
  flProvVal: $("flProvVal"),
  btnFlToggle: $("btnFlToggle"),
  detailCard: $("detailCard"),
  detailTag: $("detailTag"),
  detailTitle: $("detailTitle"),
  detailCover: $("detailCover"),
  detailDesc: $("detailDesc"),
  detailMerge: $("detailMerge"),
  detailLocalRecs: $("detailLocalRecs"),
  btnDetailSubUnits: $("btnDetailSubUnits"),
  btnDetailStamp: $("btnDetailStamp"),
  btnDetailCaMauDeep: $("btnDetailCaMauDeep"),
  btnDetailGmap: $("btnDetailGmap"),
  modalOverlay: $("modalOverlay"),
  modalTitle: $("modalTitle"),
  modalBody: $("modalBody"),
  welcomeOverlay: $("welcomeOverlay"),
  lightboxOverlay: $("lightboxOverlay"),
  lbTitle: $("lbTitle"),
  lbImg: $("lbImg"),
  lbCaption: $("lbCaption"),
  btnLbZoom: $("btnLbZoom"),
  landmarkDockRow: $("landmarkDockRow"),
  btn3D: $("btn3D"),
  btnTheme: $("btnTheme"),
  btnVoice: $("btnVoice"),
  btnToggleBounds: $("btnToggleBounds"),
  toast: $("toast")
};

const state = {
  basemapId: "hybrid",
  is3D: false,
  showBounds: true,
  radarOn: false,
  provRegion: "all",
  dockRegion: "all",
  foodRegion: "all",
  foodCat: "all",
  tourKind: "all",
  customPickTab: "landmarks",
  navMode: "car",
  theme: localStorage.getItem(THEME_KEY) || "dark",
  voiceRate: getSavedVoiceRate(),
  currentPlace: null,
  userGps: null,
  // Wayback A/B
  waybackOn: false,
  waybackEpoch: "wayback_2014",
  waybackPct: 50,
  // Loaded sub-units (Lazy-Load)
  loadedSubData: null,
  // Passport map paint
  passportPaintOn: false,
  // Custom tour
  customTourStops: loadCustomTourStops(),
  // Tour playback + 3D Orbit
  tourActive: false,
  tourPaused: false,
  tourVoiceOn: true,
  tourObj: null,
  tourIdx: 0,
  tourTimer: null,
  tourOrbitRaf: null,
  // GIS Measure
  gisMode: null, // null | "dist" | "area"
  gisPts: [],
  // Flight cockpit
  flightOpen: false,
  flightPlaying: false,
  flightAlt: 3000,
  flightPitch: 35,
  flightRaf: null,
  flightBearing: 0,
  infra: { express: false, airports: false, seaports: false, hsr: false },
  liveGpsWatchId: null,
  lastRouteCenter: null
};

let map, tileLayer, waybackLayer, radarLayer, boundsLayer, subUnitLayer, sovLayer, landmarkLayer, foodLayer, crmLayer, poiLayer, navLayer, gisLayer, gpsLayer, infraExpressLayer, infraAirportsLayer, infraSeaportsLayer, infraHsrLayer;
let map3d = null;
let toastTimer = null;

function esc(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function showToast(msg, ms = 2500) {
  clearTimeout(toastTimer);
  el.toast.textContent = msg;
  el.toast.classList.remove("hidden");
  toastTimer = setTimeout(() => el.toast.classList.add("hidden"), ms);
}

function getCenter() {
  if (state.is3D && map3d) { const c = map3d.getCenter(); return { lat: c.lat, lng: c.lng }; }
  const c = map.getCenter();
  return { lat: c.lat, lng: c.lng };
}

function flyTo(lat, lng, zoom = 11, pitchOverride = null) {
  if (state.is3D && map3d) {
    map3d.flyTo({ center: [lng, lat], zoom: Math.max(5, zoom - 1), pitch: pitchOverride ?? (state.flightOpen ? state.flightPitch : 54), duration: 1200 });
  } else {
    map.flyTo([lat, lng], zoom, { duration: 1.15, easeLinearity: 0.25 });
  }
}

const ALL_PANELS = ["hubPanel", "comparePanel", "provincesPanel", "legacyPanel", "toursPanel", "foodPanel", "passportPanel", "proStudioPanel", "searchPanel", "poiPanel", "navPanel", "layersPanel"];
function closePanels() {
  ALL_PANELS.forEach((k) => el[k]?.classList.add("hidden"));
  document.querySelectorAll(".tool-chip.active").forEach((b) => {
    if (b.id !== "btnFlight" && b.id !== "btnWayback") b.classList.remove("active");
  });
}

function togglePanel(panelKey, btnId) {
  const panel = el[panelKey];
  const willOpen = panel?.classList.contains("hidden");
  closePanels();
  if (willOpen && panel) {
    panel.classList.remove("hidden");
    if (btnId) $(btnId)?.classList.add("active");
  }
}

function openModal(title, html) {
  el.modalTitle.textContent = title;
  el.modalBody.innerHTML = html;
  el.modalOverlay.classList.remove("hidden");
}

function closeModal() {
  el.modalOverlay.classList.add("hidden");
}

function downloadBlob(filename, content, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

/* ============================================================================
   BẢN ĐỒ 2D LEAFLET, 34 TỈNH/THÀNH, CHỦ QUYỀN HOÀNG SA – TRƯỜNG SA
   ============================================================================ */
function initMap2D() {
  map = L.map("map", { center: VN_OVERVIEW.center, zoom: VN_OVERVIEW.zoom, minZoom: 5, maxZoom: 20, zoomControl: false, preferCanvas: true });

  // Dedicated pane for Esri Wayback split-screen A/B curtain
  map.createPane("waybackPane");
  map.getPane("waybackPane").style.zIndex = "250";
  map.getPane("waybackPane").style.pointerEvents = "none";

  boundsLayer = L.layerGroup().addTo(map);
  subUnitLayer = L.layerGroup().addTo(map);
  sovLayer = L.layerGroup().addTo(map);
  landmarkLayer = L.layerGroup().addTo(map);
  foodLayer = L.layerGroup().addTo(map);
  crmLayer = L.layerGroup().addTo(map);
  poiLayer = L.layerGroup().addTo(map);
  navLayer = L.layerGroup().addTo(map);
  gisLayer = L.layerGroup().addTo(map);
  gpsLayer = L.layerGroup().addTo(map);
  infraExpressLayer = L.layerGroup();
  infraAirportsLayer = L.layerGroup();
  infraSeaportsLayer = L.layerGroup();
  infraHsrLayer = L.layerGroup();
  buildInfraLayers();

  applyBasemap("hybrid");
  drawProvinces34();
  drawSovereigntyIslands();
  drawLandmarks();
  drawCrmPinsOnMap();

  map.on("moveend zoomend", updateTelemetry);
  map.on("click", (ev) => {
    if (state.gisMode) {
      addGisPoint(ev.latlng.lat, ev.latlng.lng);
      return;
    }
    const p = findVnProvinceAt(ev.latlng.lat, ev.latlng.lng);
    if (p) openProvinceDetail(p, ev.latlng);
  });
  updateTelemetry();
}

function applyBasemap(id) {
  const bm = BASEMAPS.find((b) => b.id === id) || BASEMAPS[0];
  state.basemapId = bm.id;
  if (tileLayer) map.removeLayer(tileLayer);
  tileLayer = L.tileLayer(bm.url, { maxZoom: bm.maxZoom, attribution: bm.attr }).addTo(map);
  renderBasemapButtons();
}

function drawProvinces34() {
  boundsLayer.clearLayers();
  const passport = state.passportPaintOn ? loadVnPassport() : null;
  VN_PROVINCES_34.forEach((p) => {
    const stamped = passport && Boolean(passport.stamps[p.id]);
    const color = state.passportPaintOn ? (stamped ? "#34d399" : "#64748b") : p.color;
    const fillOpacity = state.passportPaintOn ? (stamped ? 0.42 : 0.06) : (p.isCity ? 0.2 : 0.11);
    (p.rings || []).forEach((ring) => {
      const poly = L.polygon(ring, {
        color,
        weight: stamped ? 2.8 : (p.isCity ? 2.5 : 1.7),
        opacity: 0.92,
        fillColor: color,
        fillOpacity
      }).addTo(boundsLayer);

      const meta = getProvinceMeta(p.id);
      const plateTxt = meta ? ` · Biển số: ${meta.plates.join(", ")}` : "";
      const mergeTxt = p.unchanged ? "Giữ nguyên" : `Ghép: ${p.oldProvinces.join(" + ")}`;
      poly.bindTooltip(`<strong>${p.icon} ${esc(p.name)}</strong>${stamped ? " ✅" : ""}<br/><span>${esc(mergeTxt + plateTxt)}</span>`, { sticky: true, className: "vn-prov-tip" });
      poly.on("click", (ev) => {
        if (state.gisMode) return;
        L.DomEvent.stopPropagation(ev);
        openProvinceDetail(p, ev.latlng);
      });
    });
  });
}

function drawSovereigntyIslands() {
  sovLayer.clearLayers();
  VN_SOVEREIGNTY_ISLANDS.forEach((is) => {
    L.marker([is.lat, is.lng], {
      icon: L.divIcon({
        className: "",
        html: `<div class="vn-sov-badge">🇻🇳 ${esc(is.shortName)} (VN)</div>`,
        iconSize: [120, 24],
        iconAnchor: [60, 12]
      })
    })
      .on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        openDetailCard({
          id: is.id,
          provinceId: is.provinceId,
          icon: "🇻🇳",
          name: is.name,
          tag: "CHỦ QUYỀN BIỂN ĐẢO VIỆT NAM",
          lat: is.lat,
          lng: is.lng,
          zoom: is.zoom,
          desc: is.desc,
          mergeHtml: `<strong>${esc(is.adminUnit)}</strong> · Trực thuộc lãnh thổ nước CHXHCN Việt Nam`,
          story: is.desc,
          region: "trung"
        });
      })
      .addTo(sovLayer);
  });
}

function drawLandmarks() {
  landmarkLayer.clearLayers();
  VN_LANDMARKS.forEach((lm) => {
    const isCity = ["vn_hanoi", "vn_hcm", "vn_danang", "vn_hue", "vn_cairang", "vn_haiphong"].includes(lm.id);
    L.marker([lm.lat, lm.lng], {
      icon: L.divIcon({
        className: "",
        html: `<div class="vn-pin${isCity ? " city" : ""}">${lm.icon}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      })
    })
      .bindTooltip(`${lm.icon} ${esc(lm.shortName)}`, { direction: "top", offset: [0, -14], className: "vn-prov-tip" })
      .on("click", (ev) => {
        if (state.gisMode) return;
        L.DomEvent.stopPropagation(ev);
        focusLandmark(lm);
      })
      .addTo(landmarkLayer);
  });
}

function updateTelemetry() {
  const c = getCenter();
  const z = state.is3D && map3d ? Math.round(map3d.getZoom()) : map.getZoom();
  el.coordReadout.textContent = `${c.lat.toFixed(4)}°N, ${c.lng.toFixed(4)}°E · Z${z}`;
  const prov = findVnProvinceAt(c.lat, c.lng);
  el.provReadout.textContent = prov ? `${prov.icon} ${prov.name}` : "🇻🇳 Việt Nam · 34 Tỉnh/Thành";
  if (state.flightOpen && el.flProvVal) el.flProvVal.textContent = prov ? prov.shortName : "Biển Đông / VN";
}

/* ============================================================================
   GÓI 1 — ESRI WAYBACK 2014–2024 & KÉO RÈM SO SÁNH A/B
   ============================================================================ */
function applyWaybackClip(pct) {
  state.waybackPct = Math.max(8, Math.min(92, pct));
  const pane = map.getPane("waybackPane");
  if (pane) pane.style.clipPath = state.waybackOn ? `inset(0 ${100 - state.waybackPct}% 0 0)` : "none";
  el.wbLine.style.left = `${state.waybackPct}%`;
}

function setWaybackEpoch(epochId) {
  const ep = VN_WAYBACK_EPOCHS.find((x) => x.id === epochId) || VN_WAYBACK_EPOCHS[0];
  state.waybackEpoch = ep.id;
  if (waybackLayer) { map.removeLayer(waybackLayer); waybackLayer = null; }
  if (state.waybackOn) {
    waybackLayer = L.tileLayer(ep.url, { pane: "waybackPane", maxZoom: 19, attribution: ep.attr }).addTo(map);
    applyWaybackClip(state.waybackPct);
    el.wbTagLeft.textContent = `🕰️ ${ep.year}`;
  }
  renderWaybackControls();
}

function toggleWaybackMode(force = null, hotspot = null) {
  const next = typeof force === "boolean" ? force : !state.waybackOn;
  state.waybackOn = next;
  $("btnWayback")?.classList.toggle("active", next);
  if (next) {
    closePanels();
    if (state.is3D) toggle3D(false);
    trackVnFeature("wayback");
    el.waybackBar.classList.remove("hidden");
    el.wbCurtain.classList.remove("hidden");
    setWaybackEpoch(hotspot?.epochId || state.waybackEpoch);
    const spot = hotspot || VN_WAYBACK_HOTSPOTS[0];
    flyTo(spot.lat, spot.lng, spot.zoom);
    el.wbStatusTitle.textContent = `${spot.label} — ${spot.note}`;
    showToast(`🕰️ Đang đối chiếu ${spot.label}: kéo thanh ◀ 🕰️ ▶`, 3000);
  } else {
    if (waybackLayer) { map.removeLayer(waybackLayer); waybackLayer = null; }
    const pane = map.getPane("waybackPane");
    if (pane) pane.style.clipPath = "none";
    el.waybackBar.classList.add("hidden");
    el.wbCurtain.classList.add("hidden");
  }
}

function renderWaybackControls() {
  el.wbEpochRow.innerHTML = "";
  VN_WAYBACK_EPOCHS.forEach((ep) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `mini-btn${state.waybackEpoch === ep.id ? " accent" : ""}`;
    b.textContent = ep.label;
    b.addEventListener("click", () => setWaybackEpoch(ep.id));
    el.wbEpochRow.appendChild(b);
  });
  el.wbSpotRow.innerHTML = "";
  VN_WAYBACK_HOTSPOTS.forEach((sp) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "reg-pill";
    b.textContent = sp.label;
    b.addEventListener("click", () => {
      if (sp.epochId !== state.waybackEpoch) setWaybackEpoch(sp.epochId);
      flyTo(sp.lat, sp.lng, sp.zoom);
      el.wbStatusTitle.textContent = `${sp.label} — ${sp.note}`;
    });
    el.wbSpotRow.appendChild(b);
  });
}

function initWaybackDrag() {
  let dragging = false;
  const onMove = (ev) => {
    if (!dragging) return;
    const rect = el.mapEl.getBoundingClientRect();
    const pct = ((ev.clientX - rect.left) / rect.width) * 100;
    applyWaybackClip(pct);
  };
  el.wbHandle.addEventListener("pointerdown", (ev) => {
    dragging = true;
    el.wbHandle.setPointerCapture?.(ev.pointerId);
    ev.stopPropagation();
  });
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", () => { dragging = false; });
}

/* ============================================================================
   GÓI 2 — LAZY-LOAD XÃ/PHƯỜNG THEO TỈNH (CHỐNG LAG RAM)
   ============================================================================ */
function clearSubUnitsLayer() {
  subUnitLayer.clearLayers();
  state.loadedSubData = null;
  el.subUnitBar.classList.add("hidden");
}

async function activateProvinceSubUnits(prov) {
  if (!prov) return;
  if (state.is3D) toggle3D(false);
  showToast(`⏳ Đang tải ranh giới Xã/Phường của ${prov.name}…`, 2500);
  subUnitLayer.clearLayers(); // Giải phóng RAM tỉnh trước đó ngay lập tức
  const data = await loadProvinceCommunes(prov);
  if (!data?.units?.length) {
    showToast(`Chưa tải được ranh giới Xã/Phường ${prov.shortName} (thử lại sau giây lát)`);
    return;
  }
  state.loadedSubData = { ...data, prov };
  const palette = ["#38bdf8", "#34d399", "#fbbf24", "#a78bfa", "#f472b6", "#22d3ee"];
  data.units.forEach((u, idx) => {
    const col = palette[idx % palette.length];
    (u.r || []).forEach((ring) => {
      L.polygon(ring, { color: col, weight: 1.6, opacity: 0.9, fillColor: col, fillOpacity: 0.14 })
        .bindTooltip(`<strong>${esc(u.n)}</strong><br/>${esc(prov.name)}`, { sticky: true, className: "vn-prov-tip" })
        .on("click", (ev) => {
          if (state.gisMode) return;
          L.DomEvent.stopPropagation(ev);
          flyTo(u.c[0], u.c[1], 13);
          openDetailCard({
            id: `sub_${prov.id}_${idx}`,
            provinceId: prov.id,
            icon: "🏛️",
            name: u.n,
            tag: `ĐVHC CẤP XÃ 2026 · ${prov.shortName.toUpperCase()}`,
            lat: u.c[0],
            lng: u.c[1],
            zoom: 14,
            desc: `Đơn vị hành chính cấp xã/phường/đặc khu trực thuộc ${prov.name} (sau sáp nhập 2025–2026).`,
            mergeHtml: `<strong>${prov.icon} ${esc(prov.name)}</strong> · Dữ liệu OSM thực tế (${data.count} ĐVHC cấp xã)`,
            region: prov.region
          });
        })
        .addTo(subUnitLayer);
    });
  });

  el.subUnitBadge.textContent = `${data.count} XÃ/PHƯỜNG`;
  el.subUnitTitle.textContent = `${prov.icon} ${prov.name} (${data.source === "static" ? "Tải siêu tốc" : "OSM Live"})`;
  el.subUnitSearch.value = "";
  renderSubUnitChips();
  el.subUnitBar.classList.remove("hidden");
  flyTo(prov.lat, prov.lng, prov.isCity ? 11 : 10);
  showToast(`✅ Đã tải ${data.count} Xã/Phường của ${prov.name}!`);
}

function renderSubUnitChips() {
  el.subUnitChips.innerHTML = "";
  if (!state.loadedSubData) return;
  const list = searchSubUnitsInLoaded(state.loadedSubData, el.subUnitSearch.value);
  list.slice(0, 45).forEach((u) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "reg-pill";
    b.textContent = u.n;
    b.addEventListener("click", () => {
      flyTo(u.c[0], u.c[1], 14);
      showToast(`📍 ${u.n} · ${state.loadedSubData.prov.shortName}`);
    });
    el.subUnitChips.appendChild(b);
  });
}

/* ============================================================================
   BẢN ĐỒ 3D MAPLIBRE, ĐƯỜNG BAY CONG (FLIGHT ARC) & BAY GIẢ LẬP
   ============================================================================ */
function ensureMap3D() {
  if (map3d || typeof window.maplibregl === "undefined") return Boolean(map3d);
  const c = getCenter();
  map3d = new window.maplibregl.Map({
    container: "map3d",
    style: {
      version: 8,
      sources: {
        sat: { type: "raster", tiles: ["https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi"], tileSize: 256, maxzoom: 20 }
      },
      layers: [{ id: "sat", type: "raster", source: "sat" }]
    },
    center: [c.lng, c.lat],
    zoom: Math.max(5, map.getZoom() - 1),
    minZoom: 4.5,
    pitch: 56,
    bearing: -12
  });
  map3d.on("style.load", () => {
    map3d.addSource("vn34", { type: "geojson", data: buildVn34GeoJson() });
    map3d.addLayer({ id: "vn34-fill", type: "fill", source: "vn34", paint: { "fill-color": ["get", "color"], "fill-opacity": 0.14 } });
    map3d.addLayer({ id: "vn34-line", type: "line", source: "vn34", paint: { "line-color": ["get", "color"], "line-width": 2 } });

    // Nguồn Flight Arc 3D điện ảnh (Gói 4)
    map3d.addSource("tour-arc", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    map3d.addLayer({ id: "tour-arc-glow", type: "line", source: "tour-arc", paint: { "line-color": "#fbbf24", "line-width": 7, "line-opacity": 0.35, "line-blur": 3 } });
    map3d.addLayer({ id: "tour-arc-core", type: "line", source: "tour-arc", paint: { "line-color": "#38bdf8", "line-width": 3, "line-dasharray": [2, 1.5] } });
  });
  map3d.on("moveend", updateTelemetry);
  return true;
}

function update3DFlightArc(stops = []) {
  if (!map3d || !map3d.getSource("tour-arc")) return;
  map3d.getSource("tour-arc").setData(buildFlightArcGeoJson(stops));
}

function stopTourOrbit() {
  if (state.tourOrbitRaf) { cancelAnimationFrame(state.tourOrbitRaf); state.tourOrbitRaf = null; }
}

function startTourOrbit() {
  stopTourOrbit();
  if (!state.is3D || !map3d) return;
  let last = performance.now();
  const spin = (now) => {
    if (!state.tourActive || state.tourPaused || !state.is3D || !map3d) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!map3d.isMoving()) {
      map3d.setBearing((map3d.getBearing() + 9 * dt) % 360);
    }
    state.tourOrbitRaf = requestAnimationFrame(spin);
  };
  state.tourOrbitRaf = requestAnimationFrame(spin);
}

function toggle3D(force) {
  const next = typeof force === "boolean" ? force : !state.is3D;
  if (next) {
    if (state.waybackOn) toggleWaybackMode(false);
    if (!ensureMap3D()) { showToast("Trình duyệt không hỗ trợ WebGL 3D"); return; }
    trackVnFeature("3d");
    const c = map.getCenter();
    map3d.jumpTo({ center: [c.lng, c.lat], zoom: Math.max(5, map.getZoom() - 1), pitch: 56 });
    el.map3dEl.classList.remove("hidden");
    state.is3D = true;
    setTimeout(() => map3d.resize(), 80);
  } else {
    stopTourOrbit();
    if (map3d) {
      const c = map3d.getCenter();
      map.setView([c.lat, c.lng], Math.min(20, Math.max(5, Math.round(map3d.getZoom() + 1))), { animate: false });
    }
    el.map3dEl.classList.add("hidden");
    state.is3D = false;
    stopFlightLoop();
    el.flightHud.classList.add("hidden");
    state.flightOpen = false;
    $("btnFlight")?.classList.remove("active");
    setTimeout(() => map.invalidateSize(), 80);
  }
  el.btn3D.classList.toggle("active", state.is3D);
}

function altToZoom3D(altM) { return Math.max(6, Math.min(18, Math.log2((156543 * 240) / Math.max(120, altM)))); }
function setFlightAltitude(altM) {
  state.flightAlt = altM;
  el.flAltVal.textContent = altM >= 1000 ? `${(altM / 1000).toFixed(1)} km` : `${altM} m`;
  document.querySelectorAll("[data-fl-alt]").forEach((b) => b.classList.toggle("accent", Number(b.dataset.flAlt) === altM));
  if (map3d) map3d.easeTo({ zoom: altToZoom3D(altM), duration: 450 });
}
function setFlightPitch(deg) {
  state.flightPitch = deg;
  el.flPitchVal.textContent = `${deg}°`;
  document.querySelectorAll("[data-fl-pitch]").forEach((b) => b.classList.toggle("accent", Number(b.dataset.flPitch) === deg));
  if (map3d) map3d.easeTo({ pitch: deg, duration: 400 });
}
function stopFlightLoop() {
  state.flightPlaying = false;
  if (state.flightRaf) { cancelAnimationFrame(state.flightRaf); state.flightRaf = null; }
  el.btnFlToggle.textContent = "▶ Bắt đầu bay";
}
function toggleFlightCockpit() {
  state.flightOpen = !state.flightOpen;
  if (state.flightOpen) {
    closePanels();
    if (!state.is3D) toggle3D(true);
    el.flightHud.classList.remove("hidden");
    $("btnFlight")?.classList.add("active");
    setFlightAltitude(state.flightAlt);
    setFlightPitch(state.flightPitch);
    updateTelemetry();
  } else {
    stopFlightLoop();
    el.flightHud.classList.add("hidden");
    $("btnFlight")?.classList.remove("active");
  }
}
function toggleFlightPlay() {
  if (!map3d) return;
  if (state.flightPlaying) { stopFlightLoop(); return; }
  state.flightPlaying = true;
  el.btnFlToggle.textContent = "⏸ Tạm dừng bay";
  let last = performance.now();
  const step = (now) => {
    if (!state.flightPlaying || !map3d) return;
    const dt = Math.min(0.08, (now - last) / 1000);
    last = now;
    const c = map3d.getCenter();
    const speedDeg = (state.flightAlt / 3000) * 0.012 * dt;
    state.flightBearing = (state.flightBearing + 4 * dt) % 360;
    const rad = (state.flightBearing * Math.PI) / 180;
    map3d.jumpTo({ center: [c.lng + Math.sin(rad) * speedDeg, c.lat + Math.cos(rad) * speedDeg], bearing: state.flightBearing, pitch: state.flightPitch });
    updateTelemetry();
    state.flightRaf = requestAnimationFrame(step);
  };
  state.flightRaf = requestAnimationFrame(step);
}

/* ============================================================================
   CHI TIẾT TỈNH / ĐỊA DANH + NÚT LAZY-LOAD XÃ/PHƯỜNG & ĐÓNG DẤU HỘ CHIẾU
   ============================================================================ */
function openDetailCard(place) {
  state.currentPlace = place;
  el.detailTag.textContent = place.tag || "VIỆT NAM 2026";
  el.detailTitle.textContent = `${place.icon || "📍"} ${place.name}`;
  if (place.photo) {
    el.detailCover.src = place.photo;
    el.detailCover.classList.remove("hidden");
  } else {
    el.detailCover.classList.add("hidden");
  }
  el.detailDesc.textContent = place.desc || "";
  if (place.mergeHtml) {
    el.detailMerge.innerHTML = place.mergeHtml;
    el.detailMerge.classList.remove("hidden");
  } else {
    el.detailMerge.classList.add("hidden");
  }

  const provObj = place.provinceId ? VN_PROVINCES_34.find((p) => p.id === place.provinceId) : null;
  if (provObj) {
    const meta = getProvinceMeta(provObj.id);
    el.btnDetailSubUnits.textContent = `🗺️ Xã/Phường (${meta?.communes || "OSM"})`;
    el.btnDetailSubUnits.classList.remove("hidden");
    const stamped = Boolean(loadVnPassport().stamps[provObj.id]);
    el.btnDetailStamp.textContent = stamped ? "✅ Đã đi" : "🛂 Đóng dấu";
    el.btnDetailStamp.classList.remove("hidden");
    renderDetailLocalRecs(provObj);
  } else {
    el.btnDetailSubUnits.classList.add("hidden");
    el.btnDetailStamp.classList.add("hidden");
    el.detailLocalRecs.classList.add("hidden");
  }

  const isCaMau = place.provinceId === "ca-mau" || place.id === "prov_ca-mau" || place.id === "vn_datmui";
  el.btnDetailCaMauDeep.classList.toggle("hidden", !isCaMau);
  el.btnDetailGmap.href = `https://www.google.com/maps/search/?api=1&query=${place.lat.toFixed(6)},${place.lng.toFixed(6)}`;
  el.detailCard.classList.remove("hidden");
}

function openFoodDetail(f) {
  const p = VN_PROVINCES_34.find((x) => x.id === f.prov);
  const fallbackPhoto = VN_LANDMARKS.find((l) => l.provinceId === f.prov)?.photo || "";
  flyTo(f.lat, f.lng, 14);
  openDetailCard({
    id: f.id,
    provinceId: f.prov,
    region: f.reg,
    icon: f.icon,
    name: f.dish,
    tag: `ĐẶC SẢN ĐỊA PHƯƠNG · ${f.price}`,
    photo: getFoodPhoto(f, fallbackPhoto),
    lat: f.lat,
    lng: f.lng,
    zoom: 15,
    desc: f.desc,
    mergeHtml: `<strong>📍 ${esc(f.place)}</strong> · Thuộc ${esc(p?.name || "Việt Nam")} · Giá tham khảo: <strong>${esc(f.price)}</strong>`,
    story: `Đặc sản ${f.dish} tại ${f.place}. ${f.desc}`
  });
}

function openProvinceItineraryModal(prov, provLms, provFoods) {
  const steps = buildProvinceDayItinerary(prov, provLms, provFoods);
  const textCopy = [`📅 LỊCH TRÌNH 1 NGÀY TẠI ${prov.name.toUpperCase()}`, ...steps.map((s) => `${s.time}: ${s.title} — ${s.detail}`)].join("\n");
  openModal(`📅 Lịch Trình 1 Ngày · ${prov.shortName}`, `
    ${steps.map((s) => `<div class="itin-step"><span>${esc(s.time)}</span><strong>${esc(s.title)}</strong><p>${esc(s.detail)}</p></div>`).join("")}
    <div class="btn-row" style="justify-content:center;width:100%">
      <button id="btnItinPlayMini" type="button" class="mini-btn ok">▶ Chạy Mini-Tour Tỉnh Này</button>
      <button id="btnItinCopy" type="button" class="mini-btn accent">📋 Sao chép</button>
    </div>
  `);
  $("btnItinPlayMini")?.addEventListener("click", () => {
    closeModal();
    const stops = [
      ...provLms,
      ...provFoods.map((f) => ({
        id: f.id, provinceId: f.prov, region: f.reg, icon: f.icon,
        shortName: f.dish, name: f.dish, tag: `ĐẶC SẢN · ${f.price}`,
        lat: f.lat, lng: f.lng, zoom: 14,
        photo: getFoodPhoto(f, provLms[0]?.photo || ""),
        desc: f.desc, story: `Thưởng thức đặc sản ${f.dish} tại ${f.place}. ${f.desc}`
      }))
    ];
    if (stops.length) startVnTour({ id: `mini_${prov.id}`, icon: prov.icon, name: `Mini-Tour ${prov.shortName}`, stops }, false);
  });
  $("btnItinCopy")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(textCopy); showToast("📋 Đã sao chép lịch trình 1 ngày!"); } catch { showToast("Đã tạo lịch trình!"); }
  });
}

function renderDetailLocalRecs(prov) {
  const provLms = VN_LANDMARKS.filter((l) => l.provinceId === prov.id);
  const provFoods = getFoodsForProvince(prov.id);
  if (!provLms.length && !provFoods.length) { el.detailLocalRecs.classList.add("hidden"); return; }

  el.detailLocalRecs.innerHTML = `
    <div class="local-recs-head">
      <span>✨ Đi đâu &amp; Ăn gì tại ${esc(prov.shortName)}</span>
      <button type="button" class="mini-btn warn" style="min-height:26px;padding:0 8px;font-size:10.5px" data-open-itin>📅 Lịch trình 1 ngày</button>
    </div>
    ${provLms.length ? `<div class="local-pill-row">${provLms.map((l) => `<button type="button" class="local-pill" data-rec-lm="${l.id}">📸 ${esc(l.shortName)}</button>`).join("")}</div>` : ""}
    ${provFoods.length ? `<div class="local-pill-row">${provFoods.map((f) => `<button type="button" class="local-pill" data-rec-food="${f.id}">${f.icon} ${esc(f.dish)} (${esc(f.price)})</button>`).join("")}</div>` : ""}
  `;
  el.detailLocalRecs.querySelector("[data-open-itin]")?.addEventListener("click", () => openProvinceItineraryModal(prov, provLms, provFoods));
  el.detailLocalRecs.querySelectorAll("[data-rec-lm]").forEach((b) => {
    b.addEventListener("click", () => {
      const lm = VN_LANDMARKS.find((x) => x.id === b.dataset.recLm);
      if (lm) focusLandmark(lm);
    });
  });
  el.detailLocalRecs.querySelectorAll("[data-rec-food]").forEach((b) => {
    b.addEventListener("click", () => {
      const f = VN_FOOD_34.find((x) => x.id === b.dataset.recFood);
      if (f) openFoodDetail(f);
    });
  });
  el.detailLocalRecs.classList.remove("hidden");
}

function openProvinceDetail(p, clickLatLng = null) {
  const lat = clickLatLng?.lat ?? p.lat;
  const lng = clickLatLng?.lng ?? p.lng;
  const meta = getProvinceMeta(p.id);
  const lmPhoto = VN_LANDMARKS.find((l) => l.provinceId === p.id)?.photo || "";
  const mergeLine = p.unchanged
    ? `<strong>✅ Giữ nguyên ĐVHC (NQ 202/2025/QH15)</strong>`
    : `<strong>🧩 Hợp nhất ${p.oldProvinces.length} tỉnh cũ:</strong> ${esc(p.oldProvinces.join(" + "))}`;
  const metaLine = meta
    ? `<br/>🚗 Biển số: <strong>${esc(meta.plates.join(", "))}</strong> · ☎️ Mã vùng: ${esc(meta.phone)} · 🏛 ${meta.communes} Xã/Phường<br/>🛫 Hạ tầng: ${esc(meta.infra)}`
    : "";
  const mergeHtml = `${mergeLine}<br/>TTHC: ${esc(p.adminCenter)} · ${p.areaKm2.toLocaleString("vi-VN")} km² · ${(p.population / 1e6).toFixed(2)}tr dân${metaLine}`;

  openDetailCard({
    id: `prov_${p.id}`,
    provinceId: p.id,
    region: p.region,
    icon: p.icon,
    name: p.name,
    tag: `${p.isCity ? "TP TRỰC THUỘC TRUNG ƯƠNG" : "TỈNH MỚI 2026"} · #${p.no}/34`,
    photo: lmPhoto,
    lat,
    lng,
    zoom: p.isCity ? 11 : 9,
    desc: `Điểm nổi bật: ${p.highlight}.`,
    mergeHtml,
    story: p.unchanged
      ? `${p.name}, diện tích ${Math.round(p.areaKm2)} ki lô mét vuông, gồm ${meta?.communes || ""} đơn vị hành chính cấp xã. Nơi đây nổi tiếng với ${p.highlight}.`
      : `${p.name} mới — hợp nhất từ ${p.oldProvinces.join(" và ")}, trung tâm hành chính đặt tại ${p.adminCenter}. Điểm nổi bật gồm ${p.highlight}.`
  });
  fetchWeatherAt(lat, lng).then((w) => {
    if (w) el.weatherLine.textContent = `${w.emoji} ${w.temp}°C · ${p.shortName}`;
  });
}

function focusLandmark(lm, pitchOverride = null) {
  flyTo(lm.lat, lm.lng, lm.zoom || 14, pitchOverride);
  const p = VN_PROVINCES_34.find((x) => x.id === lm.provinceId);
  openDetailCard({
    ...lm,
    mergeHtml: p ? `<strong>${p.icon} Thuộc ${esc(p.name)} (2026)</strong> · ${p.unchanged ? "Giữ nguyên" : `Hợp nhất: ${esc(p.oldProvinces.join(" + "))}`}` : ""
  });
  document.querySelectorAll(".lm-pill").forEach((b) => b.classList.toggle("active", b.dataset.lm === lm.id));
}

/* ============================================================================
   DANH SÁCH 34 TỈNH & TRA CỨU 63→34 + BIỂN SỐ XE
   ============================================================================ */
function renderProvincesList() {
  const raw = el.provSearchInput.value.trim();
  const plateHits = searchByLicensePlate(raw).map((h) => h.province);
  const textHits = searchVnProvinces(raw, state.provRegion);
  const mapSeen = new Map();
  [...plateHits, ...textHits].forEach((p) => {
    if (state.provRegion === "all" || p.region === state.provRegion) mapSeen.set(p.id, p);
  });
  const items = Array.from(mapSeen.values());

  el.provincesList.innerHTML = "";
  const frag = document.createDocumentFragment();
  items.forEach((p) => {
    const meta = getProvinceMeta(p.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `prov-card${p.isCity ? " is-city" : ""}`;
    btn.innerHTML = `
      <div class="prov-card-top">
        <strong>${p.icon} ${p.no}. ${esc(p.name)}</strong>
        <span class="prov-badge" style="color:${p.color};border-color:${p.color}">${p.isCity ? "TP TW" : p.unchanged ? "Giữ nguyên" : `Ghép ${p.oldProvinces.length} tỉnh`}</span>
      </div>
      <div class="prov-merge">${p.unchanged ? "✅ Giữ nguyên địa giới" : `🧩 ${esc(p.oldProvinces.join(" + "))}`}</div>
      <div class="prov-meta">🚗 Biển số: ${esc(meta?.plates.join(", ") || "—")} · 🏛 ${meta?.communes || "—"} xã/phường · 📐 ${p.areaKm2.toLocaleString("vi-VN")} km²</div>
    `;
    btn.addEventListener("click", () => {
      closePanels();
      flyTo(p.lat, p.lng, p.isCity ? 11 : 9);
      openProvinceDetail(p);
    });
    frag.appendChild(btn);
  });
  el.provincesList.appendChild(frag);
}

function renderLegacyList() {
  const raw = el.legacyInput.value.trim();
  const q = normalizeVi(raw);
  const rows = [];
  VN_PROVINCES_34.forEach((p) => {
    const meta = getProvinceMeta(p.id);
    const plateStr = (meta?.plates || []).join(" ");
    p.oldProvinces.forEach((oldName) => {
      const hay = normalizeVi(`${oldName} ${p.name} ${p.adminCenter} ${plateStr}`);
      if (!q || hay.includes(q)) rows.push({ oldName, province: p, meta });
    });
  });
  el.legacyList.innerHTML = "";
  const frag = document.createDocumentFragment();
  rows.forEach(({ oldName, province: p, meta }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `prov-card${p.isCity ? " is-city" : ""}`;
    btn.innerHTML = `
      <div class="prov-card-top">
        <strong>${esc(oldName)} (cũ) → ${p.icon} ${esc(p.name)}</strong>
        <span class="prov-badge" style="color:${p.color};border-color:${p.color}">${p.unchanged ? "Giữ nguyên" : "Sáp nhập"}</span>
      </div>
      <div class="prov-meta">🚗 Biển số: ${esc(meta?.plates.join(", ") || "—")} · 🏛 TTHC: ${esc(p.adminCenter)} · ${meta?.communes || "—"} xã/phường</div>
    `;
    btn.addEventListener("click", () => {
      closePanels();
      flyTo(p.lat, p.lng, p.isCity ? 11 : 9);
      openProvinceDetail(p);
    });
    frag.appendChild(btn);
  });
  el.legacyList.appendChild(frag);
}

/* ============================================================================
   GÓI 3 & 4 — 6 TOUR 3 MIỀN, TỰ TẠO TOUR + QR, BAY 3D ĐIỆN ẢNH & GIỌNG 3 MIỀN
   ============================================================================ */
function resolveClipForPlace(place) {
  if (!place) return { clipId: "sample_nam", region: "nam" };
  const directLm = VN_LANDMARKS.find((l) => l.id === place.id);
  if (directLm) return { clipId: directLm.id, region: directLm.region || "nam" };
  const provId = place.provinceId || (place.id?.startsWith("prov_") ? place.id.slice(5) : "");
  const prov = provId ? VN_PROVINCES_34.find((p) => p.id === provId) : null;
  const provLm = provId ? VN_LANDMARKS.find((l) => l.provinceId === provId) : null;
  const region = place.region || prov?.region || provLm?.region || "nam";
  return { clipId: provLm?.id || getLockedVoiceForRegion(region).sampleClip, region };
}

function renderVoicePrefButtons() {
  el.voicePrefRow.innerHTML = "";
  Object.values(LOCKED_REGION_VOICES).forEach((v) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mini-btn accent";
    b.textContent = `${v.icon} Thử ${v.speaker}`;
    b.title = `Nghe thử ${v.label}`;
    b.addEventListener("click", () => {
      unlockRegionalAudio();
      showToast(`🔒 ${v.label} (VieNeu-TTS v3)`);
      speakRegionalGuide("", { clipId: v.sampleClip, regionHint: v.id });
    });
    el.voicePrefRow.appendChild(b);
  });
  [0.9, 1.0, 1.1].forEach((r) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `mini-btn${Math.abs(state.voiceRate - r) < 0.02 ? " ok" : ""}`;
    b.textContent = `${r.toFixed(1)}x`;
    b.addEventListener("click", () => {
      state.voiceRate = setSavedVoiceRate(r);
      renderVoicePrefButtons();
      syncTourVoiceBadge();
      showToast(`🎚️ Tốc độ đọc: ${r.toFixed(1)}x`);
    });
    el.voicePrefRow.appendChild(b);
  });
}

function syncTourVoiceBadge(region = null) {
  const st = state.tourObj?.stops?.[state.tourIdx];
  const reg = region || st?.region || "nam";
  const v = getLockedVoiceForRegion(reg);
  el.btnTourRegCycle.textContent = `${v.shortLabel} · ${state.voiceRate.toFixed(1)}x`;
}

function renderToursList() {
  renderVoicePrefButtons();
  el.toursList.innerHTML = "";
  const frag = document.createDocumentFragment();
  const filtered = VN_TOURS.filter((t) => {
    if (state.tourKind === "all") return true;
    if (state.tourKind === "food") return t.kind === "food" || t.kind === "extreme";
    return !t.kind || t.kind === "sight";
  });
  filtered.forEach((t) => {
    const resolved = resolveVnTour(t.id);
    const thumbs = resolved.stops.slice(0, 3);
    const card = document.createElement("div");
    card.className = "tour-card";
    const foodChips = (t.foodHighlights || []).length
      ? `<div class="food-tags">${t.foodHighlights.map((m) => `<span class="food-tag-chip">🍜 ${esc(m)}</span>`).join("")}</div>`
      : "";
    card.innerHTML = `
      <div class="prov-card-top">
        <strong>${t.icon} ${esc(t.name)}</strong>
        <span class="prov-badge" style="color:#fbbf24;border-color:#fbbf24">${esc(t.badge)}</span>
      </div>
      <div class="tour-thumbs">
        ${thumbs.map((st) => `<div class="tour-thumb"><img src="${st.photo}" alt="${esc(st.shortName)}" loading="lazy" /><span>${esc(st.shortName)}</span></div>`).join("")}
      </div>
      ${foodChips}
      <p class="hint-txt">${esc(t.desc)}</p>
      <div class="btn-row">
        <button type="button" class="mini-btn ok" data-play-tour="${t.id}">▶ Trình chiếu (${resolved.stops.length} điểm)</button>
        <button type="button" class="mini-btn accent" data-play3d-tour="${t.id}">🎬 Bay 3D Điện Ảnh</button>
      </div>
    `;
    card.querySelector("[data-play-tour]").addEventListener("click", () => startVnTour(resolved, false));
    card.querySelector("[data-play3d-tour]").addEventListener("click", () => startVnTour(resolved, true));
    frag.appendChild(card);
  });
  el.toursList.appendChild(frag);
  renderCustomTourBuilder();
}

function renderCustomTourBuilder() {
  el.customTourStops.innerHTML = "";
  if (!state.customTourStops.length) {
    el.customTourStops.innerHTML = `<p class="hint-txt">Chưa có điểm nào — chọn Địa danh hoặc Đặc sản bên dưới để ghép lịch trình của riêng bạn!</p>`;
  } else {
    state.customTourStops.forEach((st, idx) => {
      const row = document.createElement("div");
      row.className = "prov-card";
      row.innerHTML = `<div class="prov-card-top"><strong>${idx + 1}. ${st.icon} ${esc(st.shortName || st.name)}</strong><button type="button" class="mini-btn danger" data-rm-ct="${idx}">✕</button></div>`;
      row.querySelector("[data-rm-ct]").addEventListener("click", () => {
        state.customTourStops.splice(idx, 1);
        saveCustomTourStops(state.customTourStops);
        renderCustomTourBuilder();
      });
      el.customTourStops.appendChild(row);
    });
  }

  el.customTourPicker.innerHTML = "";
  const pool = state.customPickTab === "foods"
    ? VN_FOOD_34.map((f) => ({
        id: f.id, provinceId: f.prov, region: f.reg, icon: f.icon,
        shortName: f.dish, name: f.dish, tag: `ĐẶC SẢN · ${f.price}`,
        lat: f.lat, lng: f.lng, zoom: 14,
        photo: getFoodPhoto(f, VN_LANDMARKS.find((l) => l.provinceId === f.prov)?.photo || ""),
        desc: f.desc, story: `Thưởng thức đặc sản ${f.dish} tại ${f.place}. ${f.desc}`
      }))
    : VN_LANDMARKS;

  pool.forEach((item) => {
    const exists = state.customTourStops.some((s) => s.id === item.id);
    const b = document.createElement("button");
    b.type = "button";
    b.className = `mini-btn${exists ? " ok" : ""}`;
    b.textContent = `${exists ? "✓ " : "+ "}${item.icon} ${item.shortName}`;
    b.addEventListener("click", () => {
      if (exists) state.customTourStops = state.customTourStops.filter((s) => s.id !== item.id);
      else state.customTourStops.push(item);
      saveCustomTourStops(state.customTourStops);
      renderCustomTourBuilder();
    });
    el.customTourPicker.appendChild(b);
  });
}

function startVnTour(tourObj, use3D = false) {
  closePanels();
  if (!tourObj?.stops?.length) { showToast("Hãy chọn ít nhất 1 điểm cho Tour!"); return; }
  trackVnFeature("tour");
  if (use3D) {
    if (!state.is3D) toggle3D(true);
    setTimeout(() => update3DFlightArc(tourObj.stops), 350);
  }
  state.tourObj = tourObj;
  state.tourActive = true;
  state.tourPaused = false;
  state.tourIdx = 0;
  el.tourPlayBar.classList.remove("hidden");
  syncTourVoiceBadge();
  runVnTourStep(0);
}

function runVnTourStep(idx) {
  if (!state.tourActive || !state.tourObj) return;
  const stops = state.tourObj.stops;
  clearTimeout(state.tourTimer);
  const i = ((idx % stops.length) + stops.length) % stops.length;
  state.tourIdx = i;
  const st = stops[i];
  focusLandmark(st, state.is3D ? 62 : null);
  if (state.is3D) {
    update3DFlightArc(stops);
    setTimeout(startTourOrbit, 1250);
  }
  // Tự đóng dấu Hộ chiếu nếu điểm thuộc tỉnh
  if (st.provinceId) toggleProvinceStamp(st.provinceId, "tour", true);

  el.tourPlayBadge.textContent = `TOUR ${i + 1}/${stops.length}`;
  el.tourPlayTitle.textContent = `${st.icon} ${st.shortName}`;
  el.btnTourPause.textContent = state.tourPaused ? "▶ Tiếp" : "⏸ Dừng";
  el.btnTourVoice.textContent = state.tourVoiceOn ? "🎙️ Thuyết minh" : "🔇 Tắt tiếng";

  const { clipId, region } = resolveClipForPlace(st);
  const lockedVoice = getLockedVoiceForRegion(region);
  syncTourVoiceBadge(region);
  if (stops[i + 1]) {
    const nextClip = resolveClipForPlace(stops[i + 1]).clipId;
    preloadGuideClip(nextClip);
  }

  const foodExtra = st.foodTip ? ` · 🍜 Gợi ý đặc sản: ${st.foodTip}` : "";
  const script = `${st.shortName}. ${st.story}${foodExtra}`;
  el.tourPlayScript.textContent = `${lockedVoice.shortLabel}: “${script}”`;

  const scheduleNext = () => {
    if (!state.tourActive || state.tourPaused || state.tourIdx !== i) return;
    state.tourTimer = setTimeout(() => {
      if (!state.tourActive || state.tourPaused || state.tourIdx !== i) return;
      if (i >= stops.length - 1) {
        const doneTour = state.tourObj;
        const was3D = state.is3D;
        stopVnTour();
        const doneVoice = getLockedVoiceForRegion(region);
        if (state.tourVoiceOn) speakRegionalGuide("", { clipId: doneVoice.completeClip, regionHint: region });
        openTourCompletedModal(doneTour, was3D);
      } else {
        runVnTourStep(i + 1);
      }
    }, 1500);
  };

  if (state.tourVoiceOn) {
    const cap = setTimeout(scheduleNext, 26000);
    speakRegionalGuide(script, {
      clipId,
      regionHint: region,
      onEnd: () => { clearTimeout(cap); scheduleNext(); }
    });
  } else {
    state.tourTimer = setTimeout(scheduleNext, 4500);
  }
}

function stopVnTour() {
  state.tourActive = false;
  state.tourPaused = false;
  clearTimeout(state.tourTimer);
  stopTourOrbit();
  stopRegionalSpeech();
  update3DFlightArc([]);
  el.tourPlayBar.classList.add("hidden");
}

function openTourCompletedModal(doneTour, was3D = false) {
  const pass = getVnPassportStats();
  const curIdx = VN_TOURS.findIndex((t) => t.id === doneTour?.id);
  const nextTour = VN_TOURS[(curIdx + 1) % VN_TOURS.length];
  openModal("🎉 Hoàn Thành Hành Trình!", `
    <p class="hint-txt">Bạn vừa hoàn tất <strong>${esc(doneTour?.name || "Tour Việt Nam")}</strong>! Hộ chiếu Xuyên Việt hiện đã đóng <strong>${pass.count}/34 tỉnh (${pass.pct}%)</strong>.</p>
    <p class="hint-txt">Bạn có muốn tiếp tục tham quan tour kế tiếp hay khám phá đặc sản địa phương không?</p>
    <div class="btn-row" style="justify-content:center;width:100%">
      <button id="btnNextTourGo" type="button" class="mini-btn ok">▶ Đi tiếp: ${nextTour.icon} ${esc(nextTour.name.split("—")[0].trim())}</button>
      <button id="btnDoneOpenFood" type="button" class="mini-btn warn">🍜 Đặc sản vùng vừa đi</button>
      <button id="btnDoneOpenPass" type="button" class="mini-btn accent">🛂 Xem Hộ chiếu (${pass.count}/34)</button>
    </div>
  `);
  $("btnNextTourGo")?.addEventListener("click", () => { closeModal(); startVnTour(resolveVnTour(nextTour.id), was3D); });
  $("btnDoneOpenFood")?.addEventListener("click", () => {
    closeModal();
    state.foodRegion = ["bac", "trung", "nam"].includes(doneTour?.region) ? doneTour.region : "all";
    document.querySelectorAll("[data-food-reg]").forEach((x) => x.classList.toggle("active", x.dataset.foodReg === state.foodRegion));
    togglePanel("foodPanel", "btnFood");
    renderFoodPanel();
  });
  $("btnDoneOpenPass")?.addEventListener("click", () => { closeModal(); togglePanel("passportPanel", "btnPassport"); renderPassportPanel(); });
}

/* ============================================================================
   GÓI 3 — 68 ĐẶC SẢN 34 TỈNH & HỘ CHIẾU XUYÊN VIỆT 34 TỈNH
   ============================================================================ */
function renderFoodPanel() {
  el.foodCatRow.innerHTML = "";
  VN_FOOD_CATS.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `mini-btn${state.foodCat === c.id ? " accent" : ""}`;
    b.textContent = `${c.icon} ${c.label}`;
    b.addEventListener("click", () => { state.foodCat = c.id; renderFoodPanel(); });
    el.foodCatRow.appendChild(b);
  });

  const items = queryVnFood({ region: state.foodRegion, cat: state.foodCat, query: el.foodSearchInput.value, origin: state.userGps || getCenter() });
  el.foodList.innerHTML = "";
  const frag = document.createDocumentFragment();
  items.forEach((f) => {
    const p = VN_PROVINCES_34.find((x) => x.id === f.prov);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "prov-card";
    btn.innerHTML = `
      <div class="prov-card-top">
        <strong>${f.icon} ${esc(f.dish)}</strong>
        <span class="prov-badge" style="color:#fbbf24;border-color:#fbbf24">${esc(f.price)}</span>
      </div>
      <div class="prov-meta">📍 ${esc(f.place)} · ${esc(p?.name || "")}${f.distM ? ` · ${formatDist(f.distM)}` : ""}</div>
      <div class="prov-meta">${esc(f.desc)}</div>
    `;
    btn.addEventListener("click", () => {
      closePanels();
      openFoodDetail(f);
    });
    frag.appendChild(btn);
  });
  el.foodList.appendChild(frag);
}

function showFoodPinsOnMap() {
  foodLayer.clearLayers();
  VN_FOOD_34.forEach((f) => {
    L.circleMarker([f.lat, f.lng], { radius: 6.5, color: "#fff", weight: 1.8, fillColor: "#f97316", fillOpacity: 0.95 })
      .bindTooltip(`${f.icon} ${esc(f.dish)} (${esc(f.price)})`, { direction: "top", className: "vn-prov-tip" })
      .on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        openFoodDetail(f);
      })
      .addTo(foodLayer);
  });
  showToast("🍜 Đã bật 68 ghim đặc sản 34 tỉnh trên bản đồ!");
}

function renderPassportPanel() {
  const st = getVnPassportStats();
  el.passportNameInput.value = st.data.holderName;
  el.passportSummary.innerHTML = `
    <strong>${st.rank.badge}</strong><br/>
    Đã chinh phục: <strong>${st.count}/34 Tỉnh/Thành (${st.pct}%)</strong><br/>
    🏔️ Bắc: ${st.byReg.bac}/15 · 🌊 Trung &amp; TN: ${st.byReg.trung}/11 · 🌾 Nam: ${st.byReg.nam}/8
  `;
  el.btnPassMapPaint.textContent = `🎨 Tô màu tỉnh đã đi: ${state.passportPaintOn ? "BẬT" : "TẮT"}`;
  el.btnPassMapPaint.classList.toggle("ok", state.passportPaintOn);

  el.passportGrid.innerHTML = "";
  const frag = document.createDocumentFragment();
  VN_PROVINCES_34.forEach((p) => {
    const ok = Boolean(st.data.stamps[p.id]);
    const b = document.createElement("button");
    b.type = "button";
    b.className = `pass-pill${ok ? " stamped" : ""}`;
    b.innerHTML = `<span>${p.icon} ${esc(p.shortName)}</span><span>${ok ? "✅" : "○"}</span>`;
    b.addEventListener("click", () => {
      toggleProvinceStamp(p.id, "manual");
      renderPassportPanel();
      if (state.passportPaintOn) drawProvinces34();
    });
    frag.appendChild(b);
  });
  el.passportGrid.appendChild(frag);
}

/* ============================================================================
   GÓI 5 — GIS ĐO ĐẠC · HẢI VĂN & GIỜ VÀNG · SỔ ĐIỂM CRM 34 TỈNH
   ============================================================================ */
function addGisPoint(lat, lng) {
  state.gisPts.push([lat, lng]);
  renderGisOverlay();
}

function renderGisOverlay() {
  gisLayer.clearLayers();
  const pts = state.gisPts;
  pts.forEach((pt, idx) => {
    L.circleMarker(pt, { radius: 6, color: "#fff", weight: 2, fillColor: state.gisMode === "area" ? "#10b981" : "#38bdf8", fillOpacity: 1 })
      .bindTooltip(`Điểm ${idx + 1}`, { direction: "top" })
      .addTo(gisLayer);
  });
  if (pts.length >= 2) {
    if (state.gisMode === "area" && pts.length >= 3) {
      L.polygon(pts, { color: "#34d399", weight: 3, fillColor: "#10b981", fillOpacity: 0.25 }).addTo(gisLayer);
    } else {
      L.polyline(pts, { color: "#38bdf8", weight: 3.5, dashArray: "7 5" }).addTo(gisLayer);
    }
  }
  const lenM = computePolylineLengthM(pts);
  const areaM2 = state.gisMode === "area" ? computePolygonAreaM2(pts) : 0;
  if (!pts.length) {
    el.gisReadout.innerHTML = state.gisMode
      ? `✅ Chế độ <strong>${state.gisMode === "area" ? "Đo Diện Tích" : "Đo Khoảng Cách"}</strong> đang BẬT — chạm các điểm trên bản đồ 2D!`
      : `Chưa bật chế độ đo — chọn 📏 Đo Khoảng Cách hoặc ⬟ Đo Diện Tích.`;
  } else {
    el.gisReadout.innerHTML = state.gisMode === "area"
      ? `<strong>⬟ Diện tích (${pts.length} đỉnh):</strong> ${formatAreaVi(areaM2)}<br/>Chu vi: <strong>${formatDist(lenM)}</strong>`
      : `<strong>📏 Tổng chiều dài (${pts.length} điểm):</strong> ${formatDist(lenM)}`;
  }
}

function renderMarinePanel() {
  el.marineSpotsRow.innerHTML = "";
  VN_MARINE_SPOTS.forEach((sp) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mini-btn";
    b.textContent = `${sp.icon} ${sp.name}`;
    b.addEventListener("click", () => {
      flyTo(sp.lat, sp.lng, 11);
      loadMarineInfo(sp.lat, sp.lng, `${sp.icon} ${sp.name} (${sp.prov})`);
    });
    el.marineSpotsRow.appendChild(b);
  });
}

async function loadMarineInfo(lat, lng, label) {
  el.marineResult.innerHTML = `⏳ Đang lấy dữ liệu sóng biển, gió &amp; Giờ Vàng tại <strong>${esc(label)}</strong>…`;
  const d = await fetchMarineAndGoldenHour(lat, lng);
  el.marineResult.innerHTML = `
    <strong>${esc(label)}</strong><br/>
    <span style="color:${d.status.color};font-weight:800">${d.status.label}</span><br/>
    🌡️ Nhiệt độ: <strong>${d.temp ?? "—"}°C</strong> · 💧 Độ ẩm: ${d.humidity ?? "—"}% · ☀️ UV max: ${d.uvMax ?? "—"}<br/>
    💨 Gió: <strong>${d.windKmh} km/h</strong> (hướng ${d.windDir}) ${d.waveM !== null ? `· 🌊 Sóng: <strong>${d.waveM} m</strong> (${d.wavePeriod || "—"}s)` : ""}<br/>
    🌅 Bình minh: <strong>${d.sunrise}</strong> · 🌇 Hoàng hôn: <strong>${d.sunset}</strong>
  `;
}

function drawCrmPinsOnMap() {
  crmLayer.clearLayers();
  loadCrmPins().forEach((pin) => {
    const tagObj = CRM_TAGS.find((t) => t.id === pin.tag) || CRM_TAGS[0];
    L.circleMarker([pin.lat, pin.lng], { radius: 8, color: "#fff", weight: 2.2, fillColor: tagObj.color, fillOpacity: 0.96 })
      .bindTooltip(`${tagObj.icon} ${esc(pin.name)} (${esc(pin.provinceName)})`, { direction: "top", className: "vn-prov-tip" })
      .on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        openDetailCard({
          id: pin.id,
          provinceId: pin.provinceId !== "other" ? pin.provinceId : null,
          icon: tagObj.icon,
          name: pin.name,
          tag: `SỔ ĐIỂM CRM · ${tagObj.label.toUpperCase()}`,
          lat: pin.lat,
          lng: pin.lng,
          zoom: 16,
          desc: [pin.phone ? `📞 ${pin.phone}` : "", pin.note].filter(Boolean).join(" · ") || "Điểm đã lưu trong Sổ CRM toàn quốc.",
          mergeHtml: `<strong>${esc(pin.provinceName)}</strong> · ${pin.lat}, ${pin.lng}`
        });
      })
      .addTo(crmLayer);
  });
}

function renderCrmList() {
  const list = filterCrmPins({ query: el.crmFilterInput.value });
  el.crmList.innerHTML = "";
  if (!list.length) {
    el.crmList.innerHTML = `<p class="hint-txt">Chưa có điểm CRM nào. Nhập tên &amp; dán link Google Maps (hoặc dùng vị trí bản đồ) để lưu.</p>`;
    return;
  }
  list.forEach((pin) => {
    const tagObj = CRM_TAGS.find((t) => t.id === pin.tag) || CRM_TAGS[0];
    const row = document.createElement("div");
    row.className = "prov-card";
    row.innerHTML = `
      <div class="prov-card-top">
        <strong>${tagObj.icon} ${esc(pin.name)}</strong>
        <button type="button" class="mini-btn danger" data-del-crm="${pin.id}">✕</button>
      </div>
      <div class="prov-meta">🏛 ${esc(pin.provinceName)}${pin.phone ? ` · 📞 ${esc(pin.phone)}` : ""}${pin.note ? ` · ${esc(pin.note)}` : ""}</div>
    `;
    row.addEventListener("click", (ev) => {
      if (ev.target.closest("[data-del-crm]")) return;
      closePanels();
      flyTo(pin.lat, pin.lng, 16);
    });
    row.querySelector("[data-del-crm]").addEventListener("click", () => {
      deleteCrmPin(pin.id);
      drawCrmPinsOnMap();
      renderCrmList();
      showToast("🗑️ Đã xóa điểm khỏi Sổ CRM");
    });
    el.crmList.appendChild(row);
  });
}

/* ============================================================================
   XEM PHỐ 360°, TÌM KIẾM, 12 HẠNG MỤC, CHỈ ĐƯỜNG, RADAR, GPS, VOICE
   ============================================================================ */
async function openStreetView(lat, lng, label = "Việt Nam") {
  closePanels();
  trackVnFeature("streetview");
  el.svPanel.classList.remove("hidden");
  el.svTitle.textContent = `🚶 Xem Phố 360° · ${label}`;
  el.btnSvGmap.href = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat.toFixed(6)},${lng.toFixed(6)}`;
  el.svYears.innerHTML = `<span class="hint-txt">⏳ Đang tìm các mốc năm chụp đường phố…</span>`;
  el.svFrame.src = buildStreetViewEmbed({ lat, lng });

  const timeline = await fetchStreetViewTimeline(lat, lng);
  el.svYears.innerHTML = "";
  if (!timeline.length) {
    el.svYears.innerHTML = `<span class="hint-txt">Hiển thị góc nhìn đường phố gần nhất quanh vị trí này</span>`;
    return;
  }
  timeline.forEach((it, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `sv-yr-chip${idx === 0 ? " active" : ""}`;
    btn.textContent = idx === 0 ? `✨ ${it.label}` : `📅 ${it.label}`;
    btn.addEventListener("click", () => {
      el.svYears.querySelectorAll(".sv-yr-chip").forEach((b) => b.classList.toggle("active", b === btn));
      el.svFrame.src = buildStreetViewEmbed({ panoid: it.panoid, lat, lng });
    });
    el.svYears.appendChild(btn);
  });
  el.svFrame.src = buildStreetViewEmbed({ panoid: timeline[0].panoid, lat, lng });
}

async function runSearch(ev) {
  ev?.preventDefault();
  const q = el.searchInput.value.trim();
  if (!q) return;

  const plateHits = searchByLicensePlate(q).map((h) => ({
    isProvince: true, province: h.province, icon: "🚗", name: `Biển số ${h.matchedPlate} → ${h.province.name}`,
    sub: `Biển số tỉnh mới: ${h.meta.plates.join(", ")}`
  }));
  const provHits = searchVnProvinces(q).map((p) => ({
    isProvince: true, province: p, icon: p.icon, name: p.name,
    sub: p.unchanged ? "Giữ nguyên (2026)" : `Hợp nhất: ${p.oldProvinces.join(" + ")}`
  }));
  const lmHits = VN_LANDMARKS.filter((l) => normalizeVi(`${l.name} ${l.shortName} ${l.tag}`).includes(normalizeVi(q)))
    .map((l) => ({ isLandmark: true, landmark: l, icon: l.icon, name: l.name, sub: l.tag }));
  const foodHits = queryVnFood({ query: q }).slice(0, 4).map((f) => ({
    icon: f.icon, name: f.dish, lat: f.lat, lng: f.lng, zoom: 14, provinceId: f.prov, region: f.reg,
    sub: `Đặc sản · ${f.place} (${f.price})`, desc: f.desc
  }));
  const communeHits = await searchCommunesNationwide(q, 8);

  const renderRows = (items) => {
    el.searchResults.innerHTML = "";
    if (!items.length) { el.searchResults.innerHTML = `<p class="hint-txt">Không tìm thấy địa điểm khớp "${esc(q)}".</p>`; return; }
    items.slice(0, 18).forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "prov-card";
      btn.innerHTML = `<strong>${it.icon} ${esc(it.name)}</strong><div class="prov-meta">${esc(it.sub || it.desc || "")}</div>`;
      btn.addEventListener("click", () => {
        closePanels();
        if (it.isProvince) { flyTo(it.province.lat, it.province.lng, it.province.isCity ? 11 : 9); openProvinceDetail(it.province); }
        else if (it.isLandmark) focusLandmark(it.landmark);
        else if (it.isCommune) {
          flyTo(it.lat, it.lng, 13);
          const prov = VN_PROVINCES_34.find((p) => p.id === it.provinceId);
          if (prov) activateProvinceSubUnits(prov);
          openDetailCard({ id: `cm_${it.name}`, provinceId: it.provinceId, icon: "🏛️", name: it.name, tag: `XÃ/PHƯỜNG 2026 · ${prov?.shortName || ""}`, lat: it.lat, lng: it.lng, desc: `Đơn vị hành chính cấp xã sau sáp nhập thuộc ${it.provinceName}.` });
        }
        else { flyTo(it.lat, it.lng, it.zoom || 15); openDetailCard(it); }
      });
      el.searchResults.appendChild(btn);
    });
  };

  renderRows([...plateHits, ...provHits, ...communeHits, ...lmHits, ...foodHits]);
  const online = await searchVietnamOnline(q, getCenter());
  renderRows([...plateHits, ...provHits, ...communeHits, ...lmHits, ...foodHits, ...online]);
}

function renderPoiButtons() {
  el.poiCatGrid.innerHTML = "";
  POI_CATS.forEach((cat) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mini-btn";
    b.textContent = `${cat.icon} ${cat.label}`;
    b.addEventListener("click", async () => {
      el.poiStatus.textContent = `⏳ Đang quét ${cat.label} quanh vị trí bản đồ…`;
      poiLayer.clearLayers();
      const items = await fetchOverpassPoi(cat.id, getCenter(), 4500);
      el.poiStatus.textContent = items.length ? `Tìm thấy ${items.length} điểm ${cat.label} (xếp Gần → Xa)` : `Chưa thấy dữ liệu ${cat.label} trong 4.5 km — hãy zoom gần trung tâm đô thị.`;
      el.poiList.innerHTML = "";
      items.slice(0, 20).forEach((it) => {
        L.circleMarker([it.lat, it.lng], { radius: 7, color: "#fff", weight: 2, fillColor: it.color, fillOpacity: 0.95 })
          .bindTooltip(`${it.icon} ${esc(it.name)} (${formatDist(it.dist)})`, { direction: "top", className: "vn-prov-tip" })
          .on("click", () => openDetailCard(it))
          .addTo(poiLayer);
        const row = document.createElement("button");
        row.type = "button";
        row.className = "prov-card";
        row.innerHTML = `<strong>${it.icon} ${esc(it.name)}</strong><div class="prov-meta">${esc(it.desc)}</div>`;
        row.addEventListener("click", () => { closePanels(); flyTo(it.lat, it.lng, 17); openDetailCard(it); });
        el.poiList.appendChild(row);
      });
    });
    el.poiCatGrid.appendChild(b);
  });
}

async function resolvePlaceInput(text, fallbackCenter) {
  const t = String(text || "").trim();
  if (!t) return { ...fallbackCenter, name: "Vị trí hiện tại" };
  const p = getVnProvinceByQuery(t);
  if (p) return { lat: p.lat, lng: p.lng, name: p.name };
  const lm = VN_LANDMARKS.find((l) => normalizeVi(`${l.name} ${l.shortName}`).includes(normalizeVi(t)));
  if (lm) return { lat: lm.lat, lng: lm.lng, name: lm.shortName };
  const online = await searchVietnamOnline(t, fallbackCenter);
  if (online.length) return { lat: online[0].lat, lng: online[0].lng, name: online[0].name };
  return null;
}

async function runRouting() {
  const from = await resolvePlaceInput(el.navFromInput.value, state.userGps || getCenter());
  const to = await resolvePlaceInput(el.navToInput.value, getCenter());
  if (!from || !to) { showToast("Không tìm thấy điểm đi hoặc điểm đến"); return; }
  el.navSummary.classList.remove("hidden");
  el.navSummary.textContent = "⏳ Đang tính tuyến đường bộ Turn-by-Turn (OSRM)…";
  el.navStepsList.classList.add("hidden");
  try {
    const rt = await fetchOsrmDetailedRoute(from, to, state.navMode);
    navLayer.clearLayers();
    const line = L.polyline(rt.coordsLatLng, { color: "#38bdf8", weight: 5, opacity: 0.92 }).addTo(navLayer);
    L.circleMarker([from.lat, from.lng], { radius: 7, color: "#fff", fillColor: "#10b981", fillOpacity: 1 }).addTo(navLayer);
    L.circleMarker([to.lat, to.lng], { radius: 8, color: "#fff", fillColor: "#ef4444", fillOpacity: 1 }).addTo(navLayer);
    const mid = rt.coordsLatLng[Math.floor(rt.coordsLatLng.length / 2)];
    state.lastRouteCenter = mid ? { lat: mid[0], lng: mid[1] } : to;
    if (!state.is3D) map.fitBounds(line.getBounds(), { padding: [46, 46] });
    const cost = estimateTripCost(rt.distanceM, state.navMode);
    el.navSummary.innerHTML = `<strong>🛣️ ${esc(from.name)} → ${esc(to.name)}</strong><br/>Quãng đường: <strong>${formatDist(rt.distanceM)}</strong> · Thời gian: <strong>${formatDurationVi(rt.durationSec)}</strong><br/>💰 ${esc(cost.summary)}`;
    el.btnNavGmap.href = `https://www.google.com/maps/dir/?api=1&origin=${from.lat},${from.lng}&destination=${to.lat},${to.lng}`;
    el.btnNavGmap.classList.remove("hidden");

    if (rt.steps.length) {
      el.navStepsList.innerHTML = rt.steps.slice(0, 35).map((st, idx) =>
        `<button type="button" class="nav-step-row" data-st-lat="${st.lat ?? ""}" data-st-lng="${st.lng ?? ""}"><span><strong>${idx + 1}.</strong> ${esc(st.instruction)}</span><span style="color:var(--accent);white-space:nowrap">${st.distanceM > 0 ? formatDist(st.distanceM) : ""}</span></button>`
      ).join("");
      el.navStepsList.querySelectorAll(".nav-step-row").forEach((b) => {
        b.addEventListener("click", () => {
          const la = parseFloat(b.dataset.stLat), ln = parseFloat(b.dataset.stLng);
          if (Number.isFinite(la) && Number.isFinite(ln)) { closePanels(); flyTo(la, ln, 16); }
        });
      });
      el.navStepsList.classList.remove("hidden");
    }
  } catch {
    el.navSummary.textContent = "Không tính được đường bộ (có thể điểm đến nằm ngoài đảo — hãy mở Google Maps).";
  }
}

/* ---------- GÓI v3.0 ULTRA: HẠ TẦNG, SO SÁNH 2 TỈNH, LIGHTBOX, POSTCARD, OFFLINE ---------- */
function buildInfraLayers() {
  infraExpressLayer.clearLayers();
  VN_EXPRESSWAYS.forEach((ex) => {
    L.polyline(ex.coords, { color: ex.color, weight: 4, opacity: 0.9, dashArray: ex.id === "ct_bac_nam" ? null : "8 5" })
      .bindTooltip(`🛣️ ${esc(ex.name)}`, { sticky: true, className: "vn-prov-tip" })
      .addTo(infraExpressLayer);
  });

  infraAirportsLayer.clearLayers();
  VN_AIRPORTS.forEach((ap) => {
    L.marker([ap.lat, ap.lng], {
      icon: L.divIcon({ className: "", html: `<div class="infra-pin">✈️ ${ap.code}</div>`, iconSize: [54, 22], iconAnchor: [27, 11] })
    })
      .bindTooltip(`✈️ <strong>${esc(ap.name)} (${ap.code})</strong><br/>${esc(ap.prov)}`, { direction: "top", className: "vn-prov-tip" })
      .addTo(infraAirportsLayer);
  });

  infraSeaportsLayer.clearLayers();
  VN_SEAPORTS.forEach((sp) => {
    L.marker([sp.lat, sp.lng], {
      icon: L.divIcon({ className: "", html: `<div class="infra-pin port">⚓ Cảng</div>`, iconSize: [58, 22], iconAnchor: [29, 11] })
    })
      .bindTooltip(`⚓ <strong>${esc(sp.name)}</strong><br/>${esc(sp.prov)} · ${esc(sp.note)}`, { direction: "top", className: "vn-prov-tip" })
      .addTo(infraSeaportsLayer);
  });

  infraHsrLayer.clearLayers();
  L.polyline(VN_HSR_STATIONS.map((s) => [s.lat, s.lng]), { color: "#ef4444", weight: 3.5, opacity: 0.92, dashArray: "10 6" })
    .bindTooltip("🚄 Đường sắt Tốc độ cao Bắc – Nam (350 km/h · 1.541 km)", { sticky: true, className: "vn-prov-tip" })
    .addTo(infraHsrLayer);
  VN_HSR_STATIONS.forEach((st) => {
    L.circleMarker([st.lat, st.lng], { radius: 5, color: "#fff", weight: 1.8, fillColor: "#dc2626", fillOpacity: 1 })
      .bindTooltip(`🚄 ${esc(st.name)}`, { direction: "top", className: "vn-prov-tip" })
      .addTo(infraHsrLayer);
  });
}

function toggleInfraLayer(key, layer, btnId, label) {
  state.infra[key] = !state.infra[key];
  if (state.infra[key]) layer.addTo(map);
  else map.removeLayer(layer);
  $(btnId)?.classList.toggle("accent", state.infra[key]);
  showToast(state.infra[key] ? `✅ Đã bật lớp ${label}` : `Đã tắt lớp ${label}`);
}

function initComparePanel() {
  const opts = VN_PROVINCES_34.map((p) => `<option value="${p.id}">${p.icon} ${esc(p.name)}</option>`).join("");
  el.cmpSelectA.innerHTML = opts;
  el.cmpSelectB.innerHTML = opts;
  el.cmpSelectA.value = "tp-hcm";
  el.cmpSelectB.value = "ha-noi";
  renderCompareView();
}

function renderCompareView() {
  const res = compareTwoProvinces(el.cmpSelectA.value, el.cmpSelectB.value);
  if (!res) return;
  const { a, b } = res;
  el.compareResult.innerHTML = `
    <div class="merge-box">📏 Khoảng cách đường chim bay: <strong>${res.distKm.toLocaleString("vi-VN")} km</strong> · Tỷ lệ diện tích A/B: <strong>${res.areaRatio}x</strong> · Tỷ lệ dân số A/B: <strong>${res.popRatio}x</strong></div>
    <div class="cmp-grid">
      <div class="cmp-card">
        <strong>${a.icon} ${esc(a.shortName)}</strong>
        <span>📐 ${a.areaKm2.toLocaleString("vi-VN")} km²</span>
        <span>👥 ${(a.population / 1e6).toFixed(2)} triệu (${a.density}/km²)</span>
        <span>🏛 ${a.meta?.communes || "—"} xã/phường</span>
        <span>🚗 Biển số: ${esc(a.meta?.plates.join(", ") || "—")}</span>
        <span>🧩 ${a.unchanged ? "Giữ nguyên" : esc(a.oldProvinces.join(" + "))}</span>
        <span>🍜 ${esc(a.foods.join(" · "))}</span>
      </div>
      <div class="cmp-card">
        <strong>${b.icon} ${esc(b.shortName)}</strong>
        <span>📐 ${b.areaKm2.toLocaleString("vi-VN")} km²</span>
        <span>👥 ${(b.population / 1e6).toFixed(2)} triệu (${b.density}/km²)</span>
        <span>🏛 ${b.meta?.communes || "—"} xã/phường</span>
        <span>🚗 Biển số: ${esc(b.meta?.plates.join(", ") || "—")}</span>
        <span>🧩 ${b.unchanged ? "Giữ nguyên" : esc(b.oldProvinces.join(" + "))}</span>
        <span>🍜 ${esc(b.foods.join(" · "))}</span>
      </div>
    </div>
  `;
}

function openLightbox(photoUrl, title, caption) {
  if (!photoUrl) return;
  el.lbTitle.textContent = `📸 ${title}`;
  el.lbImg.src = photoUrl;
  el.lbImg.classList.remove("zoomed");
  el.btnLbZoom.textContent = "🔍 2x";
  el.lbCaption.textContent = caption || "";
  el.lightboxOverlay.classList.remove("hidden");
}

async function openPostcardForCurrentPlace() {
  const p = state.currentPlace;
  if (!p) { showToast("Hãy chọn một tỉnh hoặc địa danh trước!"); return; }
  showToast("📮 Đang tạo Bưu Thiếp Du Lịch HD (1080×1350)…", 2200);
  const holder = loadVnPassport().holderName;
  const base = window.location.href.split("?")[0];
  const shareUrl = p.provinceId ? `${base}?tinh=${p.provinceId}` : base;
  const png = await renderTravelPostcardPng({
    title: p.name,
    subtitle: p.tag || "Việt Nam Satellite Pro 2026",
    coords: `${p.lat.toFixed(4)}°N, ${p.lng.toFixed(4)}°E`,
    holderName: holder,
    photoUrl: p.photo || "",
    shareUrl
  });
  openModal("📮 Bưu Thiếp Du Lịch Việt Nam HD", `
    <img class="pass-preview-img" src="${png}" alt="Bưu thiếp du lịch Việt Nam HD" />
    <div class="btn-row">
      <a class="mini-btn ok" href="${png}" download="Buu-Thiep-Viet-Nam-2026.png">⬇ Tải Ảnh HD (1080×1350)</a>
    </div>
  `);
}

function toggleLiveGpsFollow() {
  if (!navigator.geolocation) { showToast("Thiết bị không hỗ trợ GPS trực tiếp"); return; }
  if (state.liveGpsWatchId !== null) {
    navigator.geolocation.clearWatch(state.liveGpsWatchId);
    state.liveGpsWatchId = null;
    el.btnNavLiveGps.classList.remove("ok");
    el.btnNavLiveGps.textContent = "📡 Bám GPS";
    showToast("Đã tắt chế độ bám GPS trực tiếp");
    return;
  }
  el.btnNavLiveGps.classList.add("ok");
  el.btnNavLiveGps.textContent = "📡 Đang bám…";
  showToast("📡 Đang bám vị trí GPS thời gian thực!");
  state.liveGpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      const { latitude: lat, longitude: lng, speed } = pos.coords;
      state.userGps = { lat, lng };
      gpsLayer.clearLayers();
      L.circleMarker([lat, lng], { radius: 9, color: "#fff", weight: 3, fillColor: "#10b981", fillOpacity: 1 }).addTo(gpsLayer);
      flyTo(lat, lng, 16);
      const kmh = speed ? `${Math.round(speed * 3.6)} km/h` : "0 km/h";
      el.provReadout.textContent = `📡 GPS trực tiếp · ${kmh}`;
    },
    () => showToast("Không đọc được tín hiệu GPS trực tiếp"),
    { enableHighAccuracy: true, maximumAge: 3000 }
  );
}

function maybeShowWelcomeOnboarding() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("tinh") || params.get("ctour")) return;
  try {
    if (localStorage.getItem("vn_sat_welcome_v3") === "1") return;
  } catch {}
  el.welcomeOverlay.classList.remove("hidden");
}

function renderLandmarkDock() {
  el.landmarkDockRow.innerHTML = "";
  VN_LANDMARKS.filter((l) => state.dockRegion === "all" || l.region === state.dockRegion).forEach((lm) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "lm-pill";
    b.dataset.lm = lm.id;
    b.textContent = `${lm.icon} ${lm.shortName}`;
    b.addEventListener("click", () => focusLandmark(lm));
    el.landmarkDockRow.appendChild(b);
  });
}

function renderBasemapButtons() {
  el.basemapGrid.innerHTML = "";
  BASEMAPS.forEach((bm) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `mini-btn${state.basemapId === bm.id ? " accent" : ""}`;
    b.textContent = bm.name;
    b.addEventListener("click", () => applyBasemap(bm.id));
    el.basemapGrid.appendChild(b);
  });
}

function applyTheme(t) {
  state.theme = t;
  localStorage.setItem(THEME_KEY, t);
  el.app.classList.toggle("theme-light", t === "light");
  el.app.classList.toggle("theme-oled", t === "oled");
  if (el.btnTheme) {
    const sp = el.btnTheme.querySelector("span"), st = el.btnTheme.querySelector("strong");
    if (sp && st) { sp.textContent = t === "light" ? "🌙" : "☀️"; st.textContent = t === "light" ? "Giao diện Tối" : "Giao diện Sáng"; }
    else el.btnTheme.textContent = t === "light" ? "🌙 Tối" : "☀️ Sáng";
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "light" ? "#f1f5f9" : "#070d17");
}

function locateGps(onFound = null) {
  if (!navigator.geolocation) { showToast("Trình duyệt không hỗ trợ định vị GPS"); return; }
  showToast("📍 Đang xác định vị trí GPS của bạn…");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude: lat, longitude: lng } = pos.coords;
      state.userGps = { lat, lng };
      gpsLayer.clearLayers();
      L.circleMarker([lat, lng], { radius: 8, color: "#fff", weight: 3, fillColor: "#0ea5e9", fillOpacity: 1 }).addTo(gpsLayer);
      const p = findVnProvinceAt(lat, lng);
      flyTo(lat, lng, 13);
      if (onFound) onFound({ lat, lng, province: p });
      else showToast(p ? `📍 Bạn đang ở ${p.name}!` : "📍 Đã định vị vị trí hiện tại!");
    },
    () => showToast("Không lấy được GPS — vui lòng cấp quyền Vị trí"),
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

async function toggleRadar() {
  state.radarOn = !state.radarOn;
  el.btnToggleRadar.textContent = `🌦 Radar mưa: ${state.radarOn ? "BẬT" : "TẮT"}`;
  el.btnToggleRadar.classList.toggle("accent", state.radarOn);
  if (!state.radarOn) { if (radarLayer) { map.removeLayer(radarLayer); radarLayer = null; } return; }
  try {
    const r = await fetch("https://api.rainviewer.com/public/weather-maps.json");
    const d = await r.json();
    const last = d?.radar?.past?.slice(-1)[0];
    if (last) {
      radarLayer = L.tileLayer(`${d.host}${last.path}/256/{z}/{x}/{y}/2/1_1.png`, { opacity: 0.62, maxZoom: 14 }).addTo(map);
      showToast("🌦 Đã bật lớp Radar mưa trực tiếp toàn quốc");
    }
  } catch { showToast("Không tải được dữ liệu Radar mưa lúc này"); }
}

function startVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { showToast("Trình duyệt chưa hỗ trợ nhận diện giọng nói"); return; }
  const rec = new SR();
  rec.lang = "vi-VN";
  el.btnVoice.classList.add("voice-listening");
  showToast("🎙️ Đang nghe… (VD: 'Hà Nội', 'Đà Nẵng', 'Phú Quốc', 'Bật 3D')");
  rec.onresult = (ev) => {
    const text = ev.results?.[0]?.[0]?.transcript || "";
    const cmd = parseVoiceVi(text);
    if (cmd.action === "overview") flyTo(VN_OVERVIEW.center[0], VN_OVERVIEW.center[1], VN_OVERVIEW.zoom);
    else if (cmd.action === "3d") toggle3D(cmd.value);
    else if (cmd.action === "sv") { const c = getCenter(); openStreetView(c.lat, c.lng, "Việt Nam"); }
    else if (cmd.action === "gps") locateGps();
    else if (cmd.query) {
      const p = getVnProvinceByQuery(cmd.query);
      if (p) { flyTo(p.lat, p.lng, p.isCity ? 11 : 9); openProvinceDetail(p); }
      else { togglePanel("searchPanel"); el.searchInput.value = cmd.query; runSearch(); }
    }
  };
  rec.onend = () => el.btnVoice.classList.remove("voice-listening");
  rec.start();
}

function openQrShareModal(url, subtitle = "Quét mã QR để mở bản đồ Việt Nam 34 Tỉnh/Thành") {
  const svg = renderQrSvg(url);
  openModal("📱 Chia Sẻ & Mã QR", `
    <div class="qr-wrap">${svg}</div>
    <p class="hint-txt">${esc(subtitle)}</p>
    <input class="inp" style="width:100%;font-size:11.5px" readonly value="${esc(url)}" />
    <div class="btn-row">
      <button id="btnModalCopyUrl" type="button" class="mini-btn ok">🔗 Sao chép Link</button>
    </div>
  `);
  $("btnModalCopyUrl")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(url); showToast("🔗 Đã sao chép đường link!"); } catch { showToast(url); }
  });
}

function applyDeepLink() {
  const params = new URLSearchParams(window.location.search);
  const tinh = params.get("tinh") || params.get("province");
  const ctour = params.get("ctour");
  if (ctour) {
    const ids = ctour.split(",").map((x) => x.trim()).filter(Boolean);
    const stops = ids.map((id) => {
      const lm = VN_LANDMARKS.find((l) => l.id === id);
      if (lm) return lm;
      const f = VN_FOOD_34.find((x) => x.id === id);
      if (f) return {
        id: f.id, provinceId: f.prov, region: f.reg, icon: f.icon,
        shortName: f.dish, name: f.dish, tag: `ĐẶC SẢN · ${f.price}`,
        lat: f.lat, lng: f.lng, zoom: 14,
        photo: getFoodPhoto(f, VN_LANDMARKS.find((l) => l.provinceId === f.prov)?.photo || ""),
        desc: f.desc, story: `Thưởng thức đặc sản ${f.dish} tại ${f.place}. ${f.desc}`
      };
      return null;
    }).filter(Boolean);
    if (stops.length) {
      state.customTourStops = stops;
      saveCustomTourStops(stops);
      setTimeout(() => startVnTour({ id: "custom_shared", icon: "✨", name: "Tour Xuyên Việt Chia Sẻ", stops }, false), 450);
      return;
    }
  }
  if (tinh) {
    const p = getVnProvinceByQuery(tinh);
    if (p) setTimeout(() => { flyTo(p.lat, p.lng, p.isCity ? 11 : 9); openProvinceDetail(p); }, 250);
  }
}

/* ============================================================================
   SỰ KIỆN & KHỞI CHẠY
   ============================================================================ */
function bindEvents() {
  $("btnOverview").addEventListener("click", () => { closePanels(); flyTo(VN_OVERVIEW.center[0], VN_OVERVIEW.center[1], VN_OVERVIEW.zoom); });
  $("btnResetVn").addEventListener("click", () => { closePanels(); flyTo(VN_OVERVIEW.center[0], VN_OVERVIEW.center[1], VN_OVERVIEW.zoom); });
  $("btnHubOpen").addEventListener("click", () => togglePanel("hubPanel", "btnHubOpen"));
  $("btnCompareOpen").addEventListener("click", () => { togglePanel("comparePanel"); renderCompareView(); });
  $("btnHubInfra").addEventListener("click", () => togglePanel("layersPanel"));
  $("btnInfraExpress").addEventListener("click", () => toggleInfraLayer("express", infraExpressLayer, "btnInfraExpress", "Cao tốc Bắc – Nam"));
  $("btnInfraAirports").addEventListener("click", () => toggleInfraLayer("airports", infraAirportsLayer, "btnInfraAirports", "23 Sân bay toàn quốc"));
  $("btnInfraSeaports").addEventListener("click", () => toggleInfraLayer("seaports", infraSeaportsLayer, "btnInfraSeaports", "12 Cảng biển nước sâu"));
  $("btnInfraHsr").addEventListener("click", () => toggleInfraLayer("hsr", infraHsrLayer, "btnInfraHsr", "Đường sắt tốc độ cao 350km/h"));
  el.cmpSelectA.addEventListener("change", renderCompareView);
  el.cmpSelectB.addEventListener("change", renderCompareView);
  $("btnCmpSwap").addEventListener("click", () => {
    const tmp = el.cmpSelectA.value; el.cmpSelectA.value = el.cmpSelectB.value; el.cmpSelectB.value = tmp;
    renderCompareView();
  });
  $("btnCmpRoute").addEventListener("click", () => {
    const a = VN_PROVINCES_34.find((p) => p.id === el.cmpSelectA.value);
    const b = VN_PROVINCES_34.find((p) => p.id === el.cmpSelectB.value);
    if (!a || !b) return;
    togglePanel("navPanel", "btnNavOpen");
    el.navFromInput.value = a.name;
    el.navToInput.value = b.name;
    runRouting();
  });
  $("btnOfflinePack").addEventListener("click", async () => {
    closePanels();
    const st = await getOfflinePackStatus();
    if (!st.supported) { showToast("Trình duyệt không hỗ trợ lưu Offline PWA"); return; }
    showToast("📥 Đang tải 44 file MP3 thuyết minh & dữ liệu vào bộ nhớ Offline…", 4000);
    try {
      const r = await downloadOfflinePack((done, total) => {
        if (done % 8 === 0 || done === total) showToast(`📥 Đã lưu Offline ${done}/${total} tệp…`, 2200);
      });
      showToast(`✅ Đã lưu sẵn ${r.done}/${r.total} tệp Offline! Đi phượt mất sóng vẫn nghe mượt!`, 3600);
    } catch { showToast("Không thể tải gói Offline lúc này"); }
  });
  // Lightbox & Postcard & Welcome Onboarding
  el.detailCover.addEventListener("click", () => {
    if (state.currentPlace?.photo) openLightbox(state.currentPlace.photo, state.currentPlace.name, state.currentPlace.desc);
  });
  $("btnLbClose").addEventListener("click", () => el.lightboxOverlay.classList.add("hidden"));
  el.btnLbZoom.addEventListener("click", () => {
    const z = el.lbImg.classList.toggle("zoomed");
    el.btnLbZoom.textContent = z ? "🔍 1x" : "🔍 2x";
  });
  $("btnLbPostcard").addEventListener("click", () => { el.lightboxOverlay.classList.add("hidden"); openPostcardForCurrentPlace(); });
  $("btnDetailPostcard").addEventListener("click", openPostcardForCurrentPlace);

  const dismissWelcome = () => {
    unlockRegionalAudio();
    el.welcomeOverlay.classList.add("hidden");
    try { localStorage.setItem("vn_sat_welcome_v3", "1"); } catch {}
  };
  $("btnWelStart").addEventListener("click", dismissWelcome);
  $("btnWelGps").addEventListener("click", () => { dismissWelcome(); locateGps(); });
  $("btnWelVoice").addEventListener("click", () => {
    dismissWelcome();
    speakRegionalGuide("", { clipId: "sample_nam", regionHint: "nam" });
    togglePanel("toursPanel", "btnTours");
    renderToursList();
  });
  el.btnNavLiveGps.addEventListener("click", toggleLiveGpsFollow);
  $("btnNavEvFuel").addEventListener("click", async () => {
    const c = state.lastRouteCenter || getCenter();
    showToast("⚡ Đang quét Cây xăng & Trạm sạc EV dọc tuyến…");
    poiLayer.clearLayers();
    const items = await fetchOverpassPoi("fuel", c, 8000);
    if (!items.length) { showToast("Chưa thấy trạm xăng/sạc EV quanh khu vực này (hãy zoom gần đô thị)"); return; }
    items.slice(0, 18).forEach((it) => {
      L.circleMarker([it.lat, it.lng], { radius: 7.5, color: "#fff", weight: 2, fillColor: "#f59e0b", fillOpacity: 0.96 })
        .bindTooltip(`⛽⚡ ${esc(it.name)} (${formatDist(it.dist)})`, { direction: "top", className: "vn-prov-tip" })
        .on("click", () => openDetailCard(it))
        .addTo(poiLayer);
    });
    closePanels();
    flyTo(c.lat, c.lng, 12);
    showToast(`✅ Đã đánh dấu ${Math.min(18, items.length)} Cây xăng / Trạm sạc EV trên bản đồ!`);
  });
  $("btnProvinces").addEventListener("click", () => { togglePanel("provincesPanel", "btnProvinces"); renderProvincesList(); });
  $("btnLegacy").addEventListener("click", () => { togglePanel("legacyPanel", "btnLegacy"); renderLegacyList(); });
  $("btnWayback").addEventListener("click", () => toggleWaybackMode());
  $("btnWbClose").addEventListener("click", () => toggleWaybackMode(false));
  $("btnSubClear").addEventListener("click", clearSubUnitsLayer);
  el.subUnitSearch.addEventListener("input", renderSubUnitChips);

  $("btnTours").addEventListener("click", () => { togglePanel("toursPanel", "btnTours"); renderToursList(); });
  $("btnFood").addEventListener("click", () => { trackVnFeature("food"); togglePanel("foodPanel", "btnFood"); renderFoodPanel(); });
  $("btnPassport").addEventListener("click", () => { trackVnFeature("passport"); togglePanel("passportPanel", "btnPassport"); renderPassportPanel(); });
  $("btnProStudio").addEventListener("click", () => { trackVnFeature("gis"); togglePanel("proStudioPanel", "btnProStudio"); renderMarinePanel(); renderCrmList(); });
  $("btnSearchOpen").addEventListener("click", () => { togglePanel("searchPanel"); setTimeout(() => el.searchInput.focus(), 60); });
  $("btnPoiOpen").addEventListener("click", () => togglePanel("poiPanel", "btnPoiOpen"));
  $("btnNavOpen").addEventListener("click", () => togglePanel("navPanel", "btnNavOpen"));
  $("btnLayersOpen").addEventListener("click", () => togglePanel("layersPanel"));
  $("btnFlight").addEventListener("click", toggleFlightCockpit);
  $("btnFlightClose").addEventListener("click", toggleFlightCockpit);
  $("btnFlToggle").addEventListener("click", toggleFlightPlay);
  $("btnGps").addEventListener("click", () => locateGps());
  $("btn3D").addEventListener("click", () => toggle3D());
  $("btnSvOpen").addEventListener("click", () => {
    const c = state.currentPlace || getCenter();
    openStreetView(c.lat, c.lng, state.currentPlace?.name || "Việt Nam");
  });
  $("btnSvClose").addEventListener("click", () => { el.svPanel.classList.add("hidden"); el.svFrame.src = "about:blank"; });
  el.btnSvFull.addEventListener("click", () => {
    const full = el.svPanel.classList.toggle("sv-full");
    el.btnSvFull.textContent = full ? "◫ Chia đôi" : "⛶ Toàn màn";
  });
  $("btnVoice").addEventListener("click", startVoice);
  $("btnTheme").addEventListener("click", () => applyTheme(state.theme === "light" ? "dark" : "light"));
  $("btnShare").addEventListener("click", () => {
    const base = window.location.href.split("?")[0];
    const url = state.currentPlace?.provinceId ? `${base}?tinh=${state.currentPlace.provinceId}` : base;
    openQrShareModal(url, state.currentPlace?.name ? `Chia sẻ vị trí: ${state.currentPlace.name}` : "Quét mã QR để mở Việt Nam Satellite Pro 2026");
  });
  $("btnModalClose").addEventListener("click", closeModal);
  el.modalOverlay.addEventListener("click", (ev) => { if (ev.target === el.modalOverlay) closeModal(); });

  $("btnZoomIn").addEventListener("click", () => (state.is3D && map3d ? map3d.zoomIn() : map.zoomIn()));
  $("btnZoomOut").addEventListener("click", () => (state.is3D && map3d ? map3d.zoomOut() : map.zoomOut()));
  const toggleBoundsFn = () => {
    state.showBounds = !state.showBounds;
    if (state.showBounds) boundsLayer.addTo(map); else map.removeLayer(boundsLayer);
    el.btnToggleBounds.classList.toggle("active", state.showBounds);
    el.btnToggle34Layer.textContent = `🗺 Ranh giới 34 Tỉnh: ${state.showBounds ? "BẬT" : "TẮT"}`;
    el.btnToggle34Layer.classList.toggle("accent", state.showBounds);
  };
  el.btnToggleBounds.addEventListener("click", toggleBoundsFn);
  el.btnToggle34Layer.addEventListener("click", toggleBoundsFn);
  el.btnToggleRadar.addEventListener("click", toggleRadar);

  document.querySelectorAll("[data-close-panel]").forEach((b) => b.addEventListener("click", closePanels));
  el.provSearchInput.addEventListener("input", renderProvincesList);
  el.legacyInput.addEventListener("input", renderLegacyList);
  el.foodSearchInput.addEventListener("input", renderFoodPanel);
  el.crmFilterInput.addEventListener("input", renderCrmList);
  el.searchForm.addEventListener("submit", runSearch);

  document.querySelectorAll("[data-region]").forEach((b) => b.addEventListener("click", () => {
    state.provRegion = b.dataset.region;
    document.querySelectorAll("[data-region]").forEach((x) => x.classList.toggle("active", x === b));
    renderProvincesList();
  }));
  document.querySelectorAll("[data-dock-reg]").forEach((b) => b.addEventListener("click", () => {
    state.dockRegion = b.dataset.dockReg;
    document.querySelectorAll("[data-dock-reg]").forEach((x) => x.classList.toggle("active", x === b));
    renderLandmarkDock();
  }));
  document.querySelectorAll("[data-food-reg]").forEach((b) => b.addEventListener("click", () => {
    state.foodRegion = b.dataset.foodReg;
    document.querySelectorAll("[data-food-reg]").forEach((x) => x.classList.toggle("active", x === b));
    renderFoodPanel();
  }));
  document.querySelectorAll("[data-tour-tab]").forEach((b) => b.addEventListener("click", () => {
    const tab = b.dataset.tourTab;
    document.querySelectorAll("[data-tour-tab]").forEach((x) => x.classList.toggle("active", x === b));
    el.tourKindFilter.classList.toggle("hidden", tab !== "preset");
    el.toursList.classList.toggle("hidden", tab !== "preset");
    el.customTourBox.classList.toggle("hidden", tab !== "builder");
  }));
  document.querySelectorAll("[data-tour-kind]").forEach((b) => b.addEventListener("click", () => {
    state.tourKind = b.dataset.tourKind;
    document.querySelectorAll("[data-tour-kind]").forEach((x) => x.classList.toggle("active", x === b));
    renderToursList();
  }));
  document.querySelectorAll("[data-cpick]").forEach((b) => b.addEventListener("click", () => {
    state.customPickTab = b.dataset.cpick;
    document.querySelectorAll("[data-cpick]").forEach((x) => x.classList.toggle("active", x === b));
    renderCustomTourBuilder();
  }));
  document.querySelectorAll("[data-pro-tab]").forEach((b) => b.addEventListener("click", () => {
    const tab = b.dataset.proTab;
    document.querySelectorAll("[data-pro-tab]").forEach((x) => x.classList.toggle("active", x === b));
    el.proTabGis.classList.toggle("hidden", tab !== "gis");
    el.proTabMarine.classList.toggle("hidden", tab !== "marine");
    el.proTabCrm.classList.toggle("hidden", tab !== "crm");
    if (tab === "crm") trackVnFeature("crm");
  }));
  document.querySelectorAll("[data-nav-mode]").forEach((b) => b.addEventListener("click", () => {
    state.navMode = b.dataset.navMode;
    document.querySelectorAll("[data-nav-mode]").forEach((x) => x.classList.toggle("active", x === b));
  }));
  document.querySelectorAll("[data-fl-alt]").forEach((b) => b.addEventListener("click", () => setFlightAltitude(Number(b.dataset.flAlt))));
  document.querySelectorAll("[data-fl-pitch]").forEach((b) => b.addEventListener("click", () => setFlightPitch(Number(b.dataset.flPitch))));

  // Custom Tour Builder actions
  $("btnPlayCustom2D").addEventListener("click", () => startVnTour({ id: "custom", icon: "✨", name: "Tour Tự Thiết Kế", stops: state.customTourStops }, false));
  $("btnPlayCustom3D").addEventListener("click", () => startVnTour({ id: "custom", icon: "✨", name: "Tour Tự Thiết Kế 3D", stops: state.customTourStops }, true));
  $("btnQrCustomTour").addEventListener("click", () => {
    if (!state.customTourStops.length) { showToast("Hãy chọn ít nhất 1 điểm trước khi xuất QR!"); return; }
    const base = window.location.href.split("?")[0];
    const url = `${base}?ctour=${encodeCustomTourParam(state.customTourStops)}`;
    openQrShareModal(url, `Quét QR để mở Tour ${state.customTourStops.length} điểm bạn vừa thiết kế!`);
  });
  $("btnClearCustomTour").addEventListener("click", () => {
    state.customTourStops = [];
    saveCustomTourStops([]);
    renderCustomTourBuilder();
  });

  // Food actions
  $("btnFoodShowPins").addEventListener("click", showFoodPinsOnMap);
  $("btnFoodClearPins").addEventListener("click", () => { foodLayer.clearLayers(); showToast("Đã ẩn ghim đặc sản"); });

  // Passport actions
  $("btnSavePassName").addEventListener("click", () => {
    const d = loadVnPassport();
    d.holderName = el.passportNameInput.value.trim() || "Lữ Khách Việt Nam";
    saveVnPassport(d);
    renderPassportPanel();
    showToast("✅ Đã lưu tên chủ hộ chiếu!");
  });
  $("btnPassGpsCheckin").addEventListener("click", () => {
    locateGps(({ province }) => {
      if (!province) { showToast("GPS hiện nằm ngoài ranh giới đất liền 34 tỉnh VN"); return; }
      toggleProvinceStamp(province.id, "gps", true);
      renderPassportPanel();
      if (state.passportPaintOn) drawProvinces34();
      showToast(`🎉 Đã check-in GPS & đóng dấu ${province.name}!`, 3200);
    });
  });
  el.btnPassMapPaint.addEventListener("click", () => {
    state.passportPaintOn = !state.passportPaintOn;
    drawProvinces34();
    renderPassportPanel();
    showToast(state.passportPaintOn ? "🎨 Đã tô màu xanh các tỉnh bạn đã đi qua!" : "Đã khôi phục màu ranh giới 34 tỉnh");
  });
  $("btnPassExportPng").addEventListener("click", () => {
    const pngUrl = exportVnPassportPng(window.location.href.split("?")[0]);
    openModal("🖼️ Thẻ Hộ Chiếu Xuyên Việt HD", `
      <img class="pass-preview-img" src="${pngUrl}" alt="Thẻ Hộ chiếu Xuyên Việt 34 Tỉnh" />
      <div class="btn-row">
        <a class="mini-btn ok" href="${pngUrl}" download="Ho-Chieu-Xuyen-Viet-2026.png">⬇ Tải Ảnh HD (1080×1350)</a>
      </div>
    `);
  });

  // GIS Measure actions
  $("btnGisDist").addEventListener("click", () => {
    if (state.is3D) toggle3D(false);
    state.gisMode = "dist";
    state.gisPts = [];
    renderGisOverlay();
    closePanels();
    showToast("📏 Chạm các điểm trên bản đồ 2D để đo khoảng cách (mở lại Studio để xem/tắt)", 3400);
  });
  $("btnGisArea").addEventListener("click", () => {
    if (state.is3D) toggle3D(false);
    state.gisMode = "area";
    state.gisPts = [];
    renderGisOverlay();
    closePanels();
    showToast("⬟ Chạm ≥ 3 điểm bao quanh khu đất để đo diện tích (m² / ha / km²)", 3400);
  });
  $("btnGisUndo").addEventListener("click", () => { state.gisPts.pop(); renderGisOverlay(); });
  $("btnGisClear").addEventListener("click", () => { state.gisMode = null; state.gisPts = []; renderGisOverlay(); showToast("Đã tắt & xóa đường đo GIS"); });

  // Marine actions
  $("btnMarineHere").addEventListener("click", () => {
    const c = getCenter();
    const p = findVnProvinceAt(c.lat, c.lng);
    loadMarineInfo(c.lat, c.lng, p ? p.name : `${c.lat.toFixed(2)}°N, ${c.lng.toFixed(2)}°E`);
  });
  $("btnMarineRadar").addEventListener("click", toggleRadar);

  // CRM actions
  $("btnCrmAdd").addEventListener("click", () => {
    const name = el.crmNameInput.value.trim();
    if (!name) { showToast("Vui lòng nhập tên điểm / khách hàng!"); return; }
    const parsed = parseGoogleMapsCoords(el.crmGmapInput.value);
    const pos = parsed || getCenter();
    const { item } = addCrmPin({
      name,
      phone: el.crmPhoneInput.value,
      note: el.crmNoteInput.value,
      tag: el.crmTagSelect.value,
      lat: pos.lat,
      lng: pos.lng
    });
    el.crmNameInput.value = "";
    el.crmPhoneInput.value = "";
    el.crmGmapInput.value = "";
    el.crmNoteInput.value = "";
    drawCrmPinsOnMap();
    renderCrmList();
    showToast(`📌 Đã lưu "${item.name}" (${item.provinceName})`);
  });
  $("btnCrmCsv").addEventListener("click", () => {
    downloadBlob("Vietnam-CRM-34Tinh.csv", exportCrmToCsv(), "text/csv;charset=utf-8");
    showToast("⬇ Đã xuất file CSV Sổ điểm CRM!");
  });
  $("btnCrmGeoJson").addEventListener("click", () => {
    downloadBlob("Vietnam-CRM-34Tinh.geojson", exportCrmToGeoJson(), "application/geo+json;charset=utf-8");
    showToast("⬇ Đã xuất file GeoJSON!");
  });

  // Nav & Detail Card actions
  $("btnNavGo").addEventListener("click", runRouting);
  $("btnNavClear").addEventListener("click", () => { navLayer.clearLayers(); el.navSummary.classList.add("hidden"); el.navStepsList.classList.add("hidden"); el.btnNavGmap.classList.add("hidden"); });

  $("btnCloseDetail").addEventListener("click", () => el.detailCard.classList.add("hidden"));
  el.btnDetailSubUnits.addEventListener("click", () => {
    const p = VN_PROVINCES_34.find((x) => x.id === state.currentPlace?.provinceId);
    if (p) activateProvinceSubUnits(p);
  });
  el.btnDetailStamp.addEventListener("click", () => {
    const pid = state.currentPlace?.provinceId;
    if (!pid) return;
    const { stamped } = toggleProvinceStamp(pid, "manual");
    el.btnDetailStamp.textContent = stamped ? "✅ Đã đi" : "🛂 Đóng dấu";
    if (state.passportPaintOn) drawProvinces34();
    showToast(stamped ? "🛂 Đã đóng dấu tỉnh này vào Hộ chiếu Xuyên Việt!" : "Đã gỡ dấu khỏi Hộ chiếu");
  });
  $("btnDetailNarrate").addEventListener("click", () => {
    if (!state.currentPlace) return;
    unlockRegionalAudio();
    const { clipId, region } = resolveClipForPlace(state.currentPlace);
    const v = getLockedVoiceForRegion(region);
    showToast(`${v.shortLabel} · Đang thuyết minh: ${state.currentPlace.name}`);
    speakRegionalGuide(state.currentPlace.story || state.currentPlace.desc, { clipId, regionHint: region });
  });
  $("btnDetailNav").addEventListener("click", () => {
    if (!state.currentPlace) return;
    togglePanel("navPanel", "btnNavOpen");
    el.navToInput.value = state.currentPlace.name;
    runRouting();
  });
  $("btnDetailSv").addEventListener("click", () => {
    if (state.currentPlace) openStreetView(state.currentPlace.lat, state.currentPlace.lng, state.currentPlace.name);
  });
  $("btnDetail3D").addEventListener("click", () => {
    if (!state.currentPlace) return;
    if (!state.is3D) toggle3D(true);
    flyTo(state.currentPlace.lat, state.currentPlace.lng, 15, 60);
  });

  // Tour playback controls
  $("btnTourStop").addEventListener("click", stopVnTour);
  $("btnTourPrev").addEventListener("click", () => runVnTourStep(state.tourIdx - 1));
  $("btnTourNext").addEventListener("click", () => runVnTourStep(state.tourIdx + 1));
  el.btnTourPause.addEventListener("click", () => {
    state.tourPaused = !state.tourPaused;
    if (state.tourPaused) { clearTimeout(state.tourTimer); stopRegionalSpeech(); stopTourOrbit(); }
    else runVnTourStep(state.tourIdx + 1);
    el.btnTourPause.textContent = state.tourPaused ? "▶ Tiếp" : "⏸ Dừng";
  });
  el.btnTourVoice.addEventListener("click", () => {
    state.tourVoiceOn = !state.tourVoiceOn;
    if (!state.tourVoiceOn) stopRegionalSpeech();
    el.btnTourVoice.textContent = state.tourVoiceOn ? "🎙️ Thuyết minh" : "🔇 Tắt tiếng";
  });
  el.btnTourRegCycle.addEventListener("click", () => {
    const rates = [1.0, 1.1, 0.9];
    const next = rates[(rates.findIndex((r) => Math.abs(r - state.voiceRate) < 0.02) + 1) % rates.length];
    state.voiceRate = setSavedVoiceRate(next);
    syncTourVoiceBadge();
    showToast(`🎚️ Tốc độ giọng vùng miền: ${next.toFixed(1)}x`);
  });
  $("btnTourSv").addEventListener("click", () => {
    const st = state.tourObj?.stops?.[state.tourIdx] || state.currentPlace;
    if (st) openStreetView(st.lat, st.lng, st.shortName || st.name);
  });
}

function initAdaptiveHeights() {
  const sync = () => {
    const h = Math.round(window.visualViewport?.height || window.innerHeight);
    document.documentElement.style.setProperty("--app-h", `${h}px`);
    const th = $("topHud")?.getBoundingClientRect().height || 92;
    const dh = $("bottomDock")?.getBoundingClientRect().height || 104;
    document.documentElement.style.setProperty("--top-h", `${Math.round(th)}px`);
    document.documentElement.style.setProperty("--dock-h", `${Math.round(dh)}px`);
  };
  sync();
  window.addEventListener("resize", sync);
  window.visualViewport?.addEventListener("resize", sync);
}

initMap2D();
initWaybackDrag();
initComparePanel();
renderLandmarkDock();
renderPoiButtons();
applyTheme(state.theme);
bindEvents();
document.addEventListener("pointerdown", unlockRegionalAudio, { once: true, passive: true });
document.addEventListener("touchstart", unlockRegionalAudio, { once: true, passive: true });
initAdaptiveHeights();
applyDeepLink();
maybeShowWelcomeOnboarding();
loadGuideAudioManifest().catch(() => {});
trackVnVisit().catch(() => {});
fetchWeatherAt(21.0285, 105.8542).then((w) => { if (w) el.weatherLine.textContent = `${w.emoji} ${w.temp}°C · 34 Tỉnh`; });
if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
