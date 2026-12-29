import {
  VN_OVERVIEW,
  VN_PROVINCES_34,
  buildVn34GeoJson,
  findVnProvinceAt,
  getVnProvinceByQuery,
  normalizeVi,
  searchVnProvinces
} from "./vn-provinces.js?v=100";
import { VN_LANDMARKS, VN_TOURS, resolveVnTour } from "./vn-tours.js?v=100";
import {
  BASEMAPS,
  POI_CATS,
  buildStreetViewEmbed,
  fetchOsrmRoute,
  fetchOverpassPoi,
  fetchStreetViewTimeline,
  fetchWeatherAt,
  formatDist,
  formatDurationVi,
  parseVoiceVi,
  searchVietnamOnline,
  speakGuide,
  stopGuideSpeech
} from "./vn-services.js?v=100";

const THEME_KEY = "vn_sat_theme_v1";
const el = {
  app: document.getElementById("app"),
  mapEl: document.getElementById("map"),
  map3dEl: document.getElementById("map3d"),
  weatherLine: document.getElementById("weatherLine"),
  coordReadout: document.getElementById("coordReadout"),
  provReadout: document.getElementById("provReadout"),
  provincesPanel: document.getElementById("provincesPanel"),
  provSearchInput: document.getElementById("provSearchInput"),
  provincesList: document.getElementById("provincesList"),
  legacyPanel: document.getElementById("legacyPanel"),
  legacyInput: document.getElementById("legacyInput"),
  legacyList: document.getElementById("legacyList"),
  toursPanel: document.getElementById("toursPanel"),
  toursList: document.getElementById("toursList"),
  searchPanel: document.getElementById("searchPanel"),
  searchForm: document.getElementById("searchForm"),
  searchInput: document.getElementById("searchInput"),
  searchResults: document.getElementById("searchResults"),
  poiPanel: document.getElementById("poiPanel"),
  poiCatGrid: document.getElementById("poiCatGrid"),
  poiStatus: document.getElementById("poiStatus"),
  poiList: document.getElementById("poiList"),
  navPanel: document.getElementById("navPanel"),
  navFromInput: document.getElementById("navFromInput"),
  navToInput: document.getElementById("navToInput"),
  navSummary: document.getElementById("navSummary"),
  btnNavGmap: document.getElementById("btnNavGmap"),
  layersPanel: document.getElementById("layersPanel"),
  basemapGrid: document.getElementById("basemapGrid"),
  btnToggle34Layer: document.getElementById("btnToggle34Layer"),
  btnToggleRadar: document.getElementById("btnToggleRadar"),
  tourPlayBar: document.getElementById("tourPlayBar"),
  tourPlayBadge: document.getElementById("tourPlayBadge"),
  tourPlayTitle: document.getElementById("tourPlayTitle"),
  tourPlayScript: document.getElementById("tourPlayScript"),
  btnTourPause: document.getElementById("btnTourPause"),
  btnTourVoice: document.getElementById("btnTourVoice"),
  svPanel: document.getElementById("svPanel"),
  svTitle: document.getElementById("svTitle"),
  svYears: document.getElementById("svYears"),
  svFrame: document.getElementById("svFrame"),
  btnSvFull: document.getElementById("btnSvFull"),
  btnSvGmap: document.getElementById("btnSvGmap"),
  flightHud: document.getElementById("flightHud"),
  flAltVal: document.getElementById("flAltVal"),
  flPitchVal: document.getElementById("flPitchVal"),
  flProvVal: document.getElementById("flProvVal"),
  btnFlToggle: document.getElementById("btnFlToggle"),
  detailCard: document.getElementById("detailCard"),
  detailTag: document.getElementById("detailTag"),
  detailTitle: document.getElementById("detailTitle"),
  detailCover: document.getElementById("detailCover"),
  detailDesc: document.getElementById("detailDesc"),
  detailMerge: document.getElementById("detailMerge"),
  btnDetailCaMauDeep: document.getElementById("btnDetailCaMauDeep"),
  btnDetailGmap: document.getElementById("btnDetailGmap"),
  landmarkDockRow: document.getElementById("landmarkDockRow"),
  btn3D: document.getElementById("btn3D"),
  btnTheme: document.getElementById("btnTheme"),
  btnVoice: document.getElementById("btnVoice"),
  btnToggleBounds: document.getElementById("btnToggleBounds"),
  toast: document.getElementById("toast")
};

const state = {
  basemapId: "hybrid",
  is3D: false,
  showBounds: true,
  radarOn: false,
  provRegion: "all",
  dockRegion: "all",
  navMode: "car",
  theme: localStorage.getItem(THEME_KEY) || "dark",
  currentPlace: null,
  userGps: null,
  tourActive: false,
  tourPaused: false,
  tourVoiceOn: true,
  tourObj: null,
  tourIdx: 0,
  tourTimer: null,
  flightOpen: false,
  flightPlaying: false,
  flightAlt: 3000,
  flightPitch: 35,
  flightRaf: null,
  flightBearing: 0
};

let map, tileLayer, radarLayer, boundsLayer, landmarkLayer, poiLayer, navLayer, gpsLayer;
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
  if (state.is3D && map3d) {
    const c = map3d.getCenter();
    return { lat: c.lat, lng: c.lng };
  }
  const c = map.getCenter();
  return { lat: c.lat, lng: c.lng };
}

function flyTo(lat, lng, zoom = 11) {
  if (state.is3D && map3d) {
    map3d.flyTo({ center: [lng, lat], zoom: Math.max(5, zoom - 1), pitch: state.flightOpen ? state.flightPitch : 52, duration: 1200 });
  } else {
    map.flyTo([lat, lng], zoom, { duration: 1.15, easeLinearity: 0.25 });
  }
}

function closePanels() {
  ["provincesPanel", "legacyPanel", "toursPanel", "searchPanel", "poiPanel", "navPanel", "layersPanel"].forEach((k) => el[k]?.classList.add("hidden"));
  document.querySelectorAll(".tool-chip.active").forEach((b) => { if (b.id !== "btnFlight") b.classList.remove("active"); });
}

function togglePanel(panelKey, btnId) {
  const panel = el[panelKey];
  const willOpen = panel?.classList.contains("hidden");
  closePanels();
  if (willOpen && panel) {
    panel.classList.remove("hidden");
    document.getElementById(btnId)?.classList.add("active");
  }
}

/* ---------- BẢN ĐỒ 2D LEAFLET & 34 TỈNH/THÀNH ---------- */
function initMap2D() {
  map = L.map("map", { center: VN_OVERVIEW.center, zoom: VN_OVERVIEW.zoom, minZoom: 5, maxZoom: 20, zoomControl: false, preferCanvas: true });
  boundsLayer = L.layerGroup().addTo(map);
  landmarkLayer = L.layerGroup().addTo(map);
  poiLayer = L.layerGroup().addTo(map);
  navLayer = L.layerGroup().addTo(map);
  gpsLayer = L.layerGroup().addTo(map);

  applyBasemap("hybrid");
  drawProvinces34();
  drawLandmarks();

  map.on("moveend zoomend", updateTelemetry);
  map.on("click", (ev) => {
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
  VN_PROVINCES_34.forEach((p) => {
    (p.rings || []).forEach((ring) => {
      const poly = L.polygon(ring, {
        color: p.color,
        weight: p.isCity ? 2.6 : 1.7,
        opacity: 0.9,
        fillColor: p.color,
        fillOpacity: p.isCity ? 0.2 : 0.11
      }).addTo(boundsLayer);

      const mergeTxt = p.unchanged ? "Giữ nguyên" : `Ghép: ${p.oldProvinces.join(" + ")}`;
      poly.bindTooltip(`<strong>${p.icon} ${esc(p.name)}</strong><br/><span>${esc(mergeTxt)}</span>`, { sticky: true, className: "vn-prov-tip" });
      poly.on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        openProvinceDetail(p, ev.latlng);
      });
    });
  });
}

function drawLandmarks() {
  landmarkLayer.clearLayers();
  VN_LANDMARKS.forEach((lm) => {
    const isCity = lm.id === "vn_hanoi" || lm.id === "vn_hcm" || lm.id === "vn_danang" || lm.id === "vn_hue" || lm.id === "vn_cairang" || lm.id === "vn_haiphong";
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

/* ---------- BẢN ĐỒ 3D MAPLIBRE & BAY GIẢ LẬP ---------- */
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
    pitch: 52,
    bearing: -12
  });
  map3d.on("style.load", () => {
    map3d.addSource("vn34", { type: "geojson", data: buildVn34GeoJson() });
    map3d.addLayer({ id: "vn34-fill", type: "fill", source: "vn34", paint: { "fill-color": ["get", "color"], "fill-opacity": 0.14 } });
    map3d.addLayer({ id: "vn34-line", type: "line", source: "vn34", paint: { "line-color": ["get", "color"], "line-width": 2 } });
  });
  map3d.on("moveend", updateTelemetry);
  return true;
}

function toggle3D(force) {
  const next = typeof force === "boolean" ? force : !state.is3D;
  if (next) {
    if (!ensureMap3D()) { showToast("Trình duyệt không hỗ trợ WebGL 3D"); return; }
    const c = map.getCenter();
    map3d.jumpTo({ center: [c.lng, c.lat], zoom: Math.max(5, map.getZoom() - 1), pitch: 52 });
    el.map3dEl.classList.remove("hidden");
    state.is3D = true;
    setTimeout(() => map3d.resize(), 80);
  } else {
    if (map3d) {
      const c = map3d.getCenter();
      map.setView([c.lat, c.lng], Math.min(20, Math.max(5, Math.round(map3d.getZoom() + 1))), { animate: false });
    }
    el.map3dEl.classList.add("hidden");
    state.is3D = false;
    stopFlightLoop();
    el.flightHud.classList.add("hidden");
    state.flightOpen = false;
    document.getElementById("btnFlight")?.classList.remove("active");
    setTimeout(() => map.invalidateSize(), 80);
  }
  el.btn3D.classList.toggle("active", state.is3D);
}

function altToZoom3D(altM) {
  return Math.max(6, Math.min(18, Math.log2((156543 * 240) / Math.max(120, altM))));
}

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
    document.getElementById("btnFlight")?.classList.add("active");
    setFlightAltitude(state.flightAlt);
    setFlightPitch(state.flightPitch);
    updateTelemetry();
  } else {
    stopFlightLoop();
    el.flightHud.classList.add("hidden");
    document.getElementById("btnFlight")?.classList.remove("active");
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
    map3d.jumpTo({
      center: [c.lng + Math.sin(rad) * speedDeg, c.lat + Math.cos(rad) * speedDeg],
      bearing: state.flightBearing,
      pitch: state.flightPitch
    });
    updateTelemetry();
    state.flightRaf = requestAnimationFrame(step);
  };
  state.flightRaf = requestAnimationFrame(step);
}

/* ---------- CHI TIẾT TỈNH / ĐỊA DANH ---------- */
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
  const isCaMau = place.provinceId === "ca-mau" || place.id === "prov_ca-mau" || place.id === "vn_datmui";
  el.btnDetailCaMauDeep.classList.toggle("hidden", !isCaMau);
  el.btnDetailGmap.href = `https://www.google.com/maps/search/?api=1&query=${place.lat.toFixed(6)},${place.lng.toFixed(6)}`;
  el.detailCard.classList.remove("hidden");
}

function openProvinceDetail(p, clickLatLng = null) {
  const lat = clickLatLng?.lat ?? p.lat;
  const lng = clickLatLng?.lng ?? p.lng;
  const lmPhoto = VN_LANDMARKS.find((l) => l.provinceId === p.id)?.photo || "";
  const mergeHtml = p.unchanged
    ? `<strong>✅ Giữ nguyên đơn vị hành chính (NQ 202/2025/QH15)</strong><br/>TTHC: ${esc(p.adminCenter)} · Diện tích: ${p.areaKm2.toLocaleString("vi-VN")} km² · Dân số: ${(p.population / 1e6).toFixed(2)} triệu`
    : `<strong>🧩 Hợp nhất từ ${p.oldProvinces.length} tỉnh/thành cũ:</strong> ${esc(p.oldProvinces.join(" + "))}<br/>TTHC: ${esc(p.adminCenter)} · Diện tích: ${p.areaKm2.toLocaleString("vi-VN")} km² · Dân số: ${(p.population / 1e6).toFixed(2)} triệu`;

  openDetailCard({
    id: `prov_${p.id}`,
    provinceId: p.id,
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
      ? `Chào mừng quý khách đến với ${p.name}, diện tích ${Math.round(p.areaKm2)} ki lô mét vuông. Nơi đây nổi tiếng với ${p.highlight}.`
      : `Chào mừng quý khách đến với ${p.name} mới — được hợp nhất từ ${p.oldProvinces.join(" và ")}, trung tâm hành chính tại ${p.adminCenter}. Điểm nổi bật gồm ${p.highlight}.`
  });
  fetchWeatherAt(lat, lng).then((w) => {
    if (w) el.weatherLine.textContent = `${w.emoji} ${w.temp}°C · ${p.shortName}`;
  });
}

function focusLandmark(lm) {
  flyTo(lm.lat, lm.lng, lm.zoom || 14);
  const p = VN_PROVINCES_34.find((x) => x.id === lm.provinceId);
  openDetailCard({
    ...lm,
    mergeHtml: p ? `<strong>${p.icon} Thuộc ${esc(p.name)} (2026)</strong> · ${p.unchanged ? "Giữ nguyên" : `Hợp nhất: ${esc(p.oldProvinces.join(" + "))}`}` : ""
  });
  document.querySelectorAll(".lm-pill").forEach((b) => b.classList.toggle("active", b.dataset.lm === lm.id));
}

/* ---------- DANH SÁCH 34 TỈNH & TRA CỨU 63→34 ---------- */
function renderProvincesList() {
  const items = searchVnProvinces(el.provSearchInput.value, state.provRegion);
  el.provincesList.innerHTML = "";
  const frag = document.createDocumentFragment();
  items.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `prov-card${p.isCity ? " is-city" : ""}`;
    btn.innerHTML = `
      <div class="prov-card-top">
        <strong>${p.icon} ${p.no}. ${esc(p.name)}</strong>
        <span class="prov-badge" style="color:${p.color};border-color:${p.color}">${p.isCity ? "TP TW" : p.unchanged ? "Giữ nguyên" : `Ghép ${p.oldProvinces.length} tỉnh`}</span>
      </div>
      <div class="prov-merge">${p.unchanged ? "✅ Giữ nguyên địa giới" : `🧩 ${esc(p.oldProvinces.join(" + "))}`}</div>
      <div class="prov-meta">📐 ${p.areaKm2.toLocaleString("vi-VN")} km² · 👥 ${(p.population / 1e6).toFixed(2)}tr · 🏛 ${esc(p.adminCenter)}</div>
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
  const q = normalizeVi(el.legacyInput.value);
  const rows = [];
  VN_PROVINCES_34.forEach((p) => {
    p.oldProvinces.forEach((oldName) => {
      const hay = normalizeVi(`${oldName} ${p.name} ${p.adminCenter}`);
      if (!q || hay.includes(q)) rows.push({ oldName, province: p });
    });
  });
  el.legacyList.innerHTML = "";
  const frag = document.createDocumentFragment();
  rows.forEach(({ oldName, province: p }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `prov-card${p.isCity ? " is-city" : ""}`;
    btn.innerHTML = `
      <div class="prov-card-top">
        <strong>${esc(oldName)} (cũ) → ${p.icon} ${esc(p.name)}</strong>
        <span class="prov-badge" style="color:${p.color};border-color:${p.color}">${p.unchanged ? "Giữ nguyên" : "Sáp nhập"}</span>
      </div>
      <div class="prov-meta">🏛 TTHC: ${esc(p.adminCenter)} · ${p.unchanged ? "Không đổi tên" : `Cùng ghép: ${esc(p.oldProvinces.join(" + "))}`}</div>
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

/* ---------- 6 TOUR 3 MIỀN & THUYẾT MINH ---------- */
function renderToursList() {
  el.toursList.innerHTML = "";
  const frag = document.createDocumentFragment();
  VN_TOURS.forEach((t) => {
    const resolved = resolveVnTour(t.id);
    const thumbs = resolved.stops.slice(0, 3);
    const card = document.createElement("div");
    card.className = "tour-card";
    card.innerHTML = `
      <div class="prov-card-top">
        <strong>${t.icon} ${esc(t.name)}</strong>
        <span class="prov-badge" style="color:#fbbf24;border-color:#fbbf24">${esc(t.badge)}</span>
      </div>
      <div class="tour-thumbs">
        ${thumbs.map((st) => `<div class="tour-thumb"><img src="${st.photo}" alt="${esc(st.shortName)}" loading="lazy" /><span>${esc(st.shortName)}</span></div>`).join("")}
      </div>
      <p class="hint-txt">${esc(t.desc)}</p>
      <div class="btn-row">
        <button type="button" class="mini-btn ok" data-play-tour="${t.id}">▶ Trình chiếu (${resolved.stops.length} điểm)</button>
        <button type="button" class="mini-btn accent" data-play3d-tour="${t.id}">🎬 Bay 3D Tour</button>
      </div>
    `;
    card.querySelector("[data-play-tour]").addEventListener("click", () => startVnTour(t.id, false));
    card.querySelector("[data-play3d-tour]").addEventListener("click", () => startVnTour(t.id, true));
    frag.appendChild(card);
  });
  el.toursList.appendChild(frag);
}

function startVnTour(tourId, use3D = false) {
  closePanels();
  const tour = resolveVnTour(tourId);
  if (!tour.stops.length) return;
  if (use3D && !state.is3D) toggle3D(true);
  state.tourObj = tour;
  state.tourActive = true;
  state.tourPaused = false;
  state.tourIdx = 0;
  el.tourPlayBar.classList.remove("hidden");
  runVnTourStep(0);
}

function runVnTourStep(idx) {
  if (!state.tourActive || !state.tourObj) return;
  const stops = state.tourObj.stops;
  clearTimeout(state.tourTimer);
  const i = ((idx % stops.length) + stops.length) % stops.length;
  state.tourIdx = i;
  const st = stops[i];
  focusLandmark(st);
  el.tourPlayBadge.textContent = `TOUR ${i + 1}/${stops.length}`;
  el.tourPlayTitle.textContent = `${st.icon} ${st.shortName}`;
  el.btnTourPause.textContent = state.tourPaused ? "▶ Tiếp" : "⏸ Dừng";
  el.btnTourVoice.textContent = state.tourVoiceOn ? "🎙️ Thuyết minh" : "🔇 Tắt tiếng";

  const script = i === 0
    ? `Xin chào quý khách đến với ${state.tourObj.name}! Điểm đầu tiên là ${st.shortName}. ${st.story}`
    : `${st.shortName}. ${st.story}`;
  el.tourPlayScript.textContent = `🎙️ HDV: “${script}”`;

  const scheduleNext = () => {
    if (!state.tourActive || state.tourPaused || state.tourIdx !== i) return;
    state.tourTimer = setTimeout(() => {
      if (!state.tourActive || state.tourPaused || state.tourIdx !== i) return;
      if (i >= stops.length - 1) {
        stopVnTour();
        showToast(`🎉 Hoàn thành ${state.tourObj.name}! Mở 🧳 6 Tour để đi tiếp.`, 3500);
      } else {
        runVnTourStep(i + 1);
      }
    }, 1500);
  };

  if (state.tourVoiceOn) {
    const cap = setTimeout(scheduleNext, 22000);
    speakGuide(script, () => { clearTimeout(cap); scheduleNext(); });
  } else {
    state.tourTimer = setTimeout(scheduleNext, 4500);
  }
}

function stopVnTour() {
  state.tourActive = false;
  state.tourPaused = false;
  clearTimeout(state.tourTimer);
  stopGuideSpeech();
  el.tourPlayBar.classList.add("hidden");
}

/* ---------- XEM PHỐ 360° THEO NĂM ---------- */
async function openStreetView(lat, lng, label = "Việt Nam") {
  closePanels();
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

/* ---------- TÌM KIẾM, 12 HẠNG MỤC & CHỈ ĐƯỜNG ---------- */
async function runSearch(ev) {
  ev?.preventDefault();
  const q = el.searchInput.value.trim();
  if (!q) return;
  const provHits = searchVnProvinces(q).map((p) => ({
    isProvince: true, province: p, icon: p.icon, name: p.name,
    sub: p.unchanged ? "Giữ nguyên (2026)" : `Hợp nhất: ${p.oldProvinces.join(" + ")}`
  }));
  const lmHits = VN_LANDMARKS.filter((l) => normalizeVi(`${l.name} ${l.shortName} ${l.tag}`).includes(normalizeVi(q)))
    .map((l) => ({ isLandmark: true, landmark: l, icon: l.icon, name: l.name, sub: l.tag }));

  const renderRows = (items) => {
    el.searchResults.innerHTML = "";
    if (!items.length) {
      el.searchResults.innerHTML = `<p class="hint-txt">Không tìm thấy địa điểm khớp "${esc(q)}".</p>`;
      return;
    }
    items.slice(0, 14).forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "prov-card";
      btn.innerHTML = `<strong>${it.icon} ${esc(it.name)}</strong><div class="prov-meta">${esc(it.sub || it.desc || "")}</div>`;
      btn.addEventListener("click", () => {
        closePanels();
        if (it.isProvince) { flyTo(it.province.lat, it.province.lng, it.province.isCity ? 11 : 9); openProvinceDetail(it.province); }
        else if (it.isLandmark) focusLandmark(it.landmark);
        else { flyTo(it.lat, it.lng, it.zoom || 15); openDetailCard(it); }
      });
      el.searchResults.appendChild(btn);
    });
  };

  renderRows([...provHits, ...lmHits]);
  const online = await searchVietnamOnline(q, getCenter());
  renderRows([...provHits, ...lmHits, ...online]);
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
      el.poiStatus.textContent = items.length ? `Tìm thấy ${items.length} điểm ${cat.label} (xếp Gần → Xa)` : `Chưa thấy dữ liệu ${cat.label} trong bán kính 4.5 km — hãy zoom gần trung tâm đô thị.`;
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
  el.navSummary.textContent = "⏳ Đang tính tuyến đường bộ thực tế (OSRM)…";
  try {
    const rt = await fetchOsrmRoute(from, to, state.navMode);
    navLayer.clearLayers();
    const line = L.polyline(rt.coordsLatLng, { color: "#38bdf8", weight: 5, opacity: 0.92 }).addTo(navLayer);
    L.circleMarker([from.lat, from.lng], { radius: 7, color: "#fff", fillColor: "#10b981", fillOpacity: 1 }).addTo(navLayer);
    L.circleMarker([to.lat, to.lng], { radius: 8, color: "#fff", fillColor: "#ef4444", fillOpacity: 1 }).addTo(navLayer);
    if (!state.is3D) map.fitBounds(line.getBounds(), { padding: [46, 46] });
    el.navSummary.innerHTML = `<strong>🛣️ ${esc(from.name)} → ${esc(to.name)}</strong><br/>Quãng đường: <strong>${formatDist(rt.distanceM)}</strong> · Thời gian ước tính: <strong>${formatDurationVi(rt.durationSec)}</strong>`;
    el.btnNavGmap.href = `https://www.google.com/maps/dir/?api=1&origin=${from.lat},${from.lng}&destination=${to.lat},${to.lng}`;
    el.btnNavGmap.classList.remove("hidden");
  } catch {
    el.navSummary.textContent = "Không tính được đường bộ (có thể điểm đến nằm ngoài đảo — hãy mở Google Maps).";
  }
}

/* ---------- DOCK, THEME, RADAR, GPS, VOICE ---------- */
function renderLandmarkDock() {
  el.landmarkDockRow.innerHTML = "";
  const list = VN_LANDMARKS.filter((l) => state.dockRegion === "all" || l.region === state.dockRegion);
  list.forEach((lm) => {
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
  el.btnTheme.textContent = t === "light" ? "🌙 Tối" : "☀️ Sáng";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "light" ? "#f1f5f9" : "#070d17");
}

function locateGps() {
  if (!navigator.geolocation) { showToast("Trình duyệt không hỗ trợ định vị GPS"); return; }
  showToast("📍 Đang xác định vị trí GPS của bạn…");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude: lat, longitude: lng } = pos.coords;
      state.userGps = { lat, lng };
      gpsLayer.clearLayers();
      L.circleMarker([lat, lng], { radius: 8, color: "#fff", weight: 3, fillColor: "#0ea5e9", fillOpacity: 1 }).addTo(gpsLayer);
      const p = findVnProvinceAt(lat, lng);
      flyTo(lat, lng, 14);
      showToast(p ? `📍 Bạn đang ở ${p.name}!` : "📍 Đã định vị vị trí hiện tại!");
    },
    () => showToast("Không lấy được GPS — vui lòng cấp quyền Vị trí"),
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

async function toggleRadar() {
  state.radarOn = !state.radarOn;
  el.btnToggleRadar.textContent = `🌦 Radar mưa: ${state.radarOn ? "BẬT" : "TẮT"}`;
  el.btnToggleRadar.classList.toggle("accent", state.radarOn);
  if (!state.radarOn) {
    if (radarLayer) { map.removeLayer(radarLayer); radarLayer = null; }
    return;
  }
  try {
    const r = await fetch("https://api.rainviewer.com/public/weather-maps.json");
    const d = await r.json();
    const last = d?.radar?.past?.slice(-1)[0];
    if (last) {
      radarLayer = L.tileLayer(`${d.host}${last.path}/256/{z}/{x}/{y}/2/1_1.png`, { opacity: 0.62, maxZoom: 14 }).addTo(map);
      showToast("🌦 Đã bật lớp Radar mưa trực tiếp toàn quốc");
    }
  } catch {
    showToast("Không tải được dữ liệu Radar mưa lúc này");
  }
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

function applyDeepLink() {
  const params = new URLSearchParams(window.location.search);
  const tinh = params.get("tinh") || params.get("province");
  if (tinh) {
    const p = getVnProvinceByQuery(tinh);
    if (p) setTimeout(() => { flyTo(p.lat, p.lng, p.isCity ? 11 : 9); openProvinceDetail(p); }, 250);
  }
}

/* ---------- KHỞI TẠO SỰ KIỆN ---------- */
function bindEvents() {
  document.getElementById("btnOverview").addEventListener("click", () => { closePanels(); flyTo(VN_OVERVIEW.center[0], VN_OVERVIEW.center[1], VN_OVERVIEW.zoom); });
  document.getElementById("btnResetVn").addEventListener("click", () => { closePanels(); flyTo(VN_OVERVIEW.center[0], VN_OVERVIEW.center[1], VN_OVERVIEW.zoom); });
  document.getElementById("btnProvinces").addEventListener("click", () => { togglePanel("provincesPanel", "btnProvinces"); renderProvincesList(); });
  document.getElementById("btnLegacy").addEventListener("click", () => { togglePanel("legacyPanel", "btnLegacy"); renderLegacyList(); });
  document.getElementById("btnTours").addEventListener("click", () => { togglePanel("toursPanel", "btnTours"); renderToursList(); });
  document.getElementById("btnSearchOpen").addEventListener("click", () => { togglePanel("searchPanel"); setTimeout(() => el.searchInput.focus(), 60); });
  document.getElementById("btnPoiOpen").addEventListener("click", () => togglePanel("poiPanel", "btnPoiOpen"));
  document.getElementById("btnNavOpen").addEventListener("click", () => togglePanel("navPanel", "btnNavOpen"));
  document.getElementById("btnLayersOpen").addEventListener("click", () => togglePanel("layersPanel"));
  document.getElementById("btnFlight").addEventListener("click", toggleFlightCockpit);
  document.getElementById("btnFlightClose").addEventListener("click", toggleFlightCockpit);
  document.getElementById("btnFlToggle").addEventListener("click", toggleFlightPlay);
  document.getElementById("btnGps").addEventListener("click", locateGps);
  document.getElementById("btn3D").addEventListener("click", () => toggle3D());
  document.getElementById("btnSvOpen").addEventListener("click", () => {
    const c = state.currentPlace || getCenter();
    openStreetView(c.lat, c.lng, state.currentPlace?.name || "Việt Nam");
  });
  document.getElementById("btnSvClose").addEventListener("click", () => { el.svPanel.classList.add("hidden"); el.svFrame.src = "about:blank"; });
  el.btnSvFull.addEventListener("click", () => {
    const full = el.svPanel.classList.toggle("sv-full");
    el.btnSvFull.textContent = full ? "◫ Chia đôi" : "⛶ Toàn màn";
  });
  document.getElementById("btnVoice").addEventListener("click", startVoice);
  document.getElementById("btnTheme").addEventListener("click", () => applyTheme(state.theme === "light" ? "dark" : "light"));
  document.getElementById("btnShare").addEventListener("click", async () => {
    const base = window.location.href.split("?")[0];
    const url = state.currentPlace?.provinceId ? `${base}?tinh=${state.currentPlace.provinceId}` : base;
    try { await navigator.clipboard.writeText(url); showToast("🔗 Đã sao chép link bản đồ Việt Nam!"); } catch { showToast(url); }
  });
  document.getElementById("btnZoomIn").addEventListener("click", () => (state.is3D && map3d ? map3d.zoomIn() : map.zoomIn()));
  document.getElementById("btnZoomOut").addEventListener("click", () => (state.is3D && map3d ? map3d.zoomOut() : map.zoomOut()));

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
  document.querySelectorAll("[data-nav-mode]").forEach((b) => b.addEventListener("click", () => {
    state.navMode = b.dataset.navMode;
    document.querySelectorAll("[data-nav-mode]").forEach((x) => x.classList.toggle("active", x === b));
  }));
  document.querySelectorAll("[data-fl-alt]").forEach((b) => b.addEventListener("click", () => setFlightAltitude(Number(b.dataset.flAlt))));
  document.querySelectorAll("[data-fl-pitch]").forEach((b) => b.addEventListener("click", () => setFlightPitch(Number(b.dataset.flPitch))));

  document.getElementById("btnNavGo").addEventListener("click", runRouting);
  document.getElementById("btnNavClear").addEventListener("click", () => { navLayer.clearLayers(); el.navSummary.classList.add("hidden"); el.btnNavGmap.classList.add("hidden"); });

  document.getElementById("btnCloseDetail").addEventListener("click", () => el.detailCard.classList.add("hidden"));
  document.getElementById("btnDetailNarrate").addEventListener("click", () => {
    if (!state.currentPlace) return;
    const text = state.currentPlace.story || `${state.currentPlace.name}. ${state.currentPlace.desc}`;
    showToast(`🎙️ Đang thuyết minh: ${state.currentPlace.name}`);
    speakGuide(text);
  });
  document.getElementById("btnDetailNav").addEventListener("click", () => {
    if (!state.currentPlace) return;
    togglePanel("navPanel", "btnNavOpen");
    el.navToInput.value = state.currentPlace.name;
    runRouting();
  });
  document.getElementById("btnDetailSv").addEventListener("click", () => {
    if (state.currentPlace) openStreetView(state.currentPlace.lat, state.currentPlace.lng, state.currentPlace.name);
  });
  document.getElementById("btnDetail3D").addEventListener("click", () => {
    if (!state.currentPlace) return;
    if (!state.is3D) toggle3D(true);
    flyTo(state.currentPlace.lat, state.currentPlace.lng, 15);
  });

  document.getElementById("btnTourStop").addEventListener("click", stopVnTour);
  document.getElementById("btnTourPrev").addEventListener("click", () => runVnTourStep(state.tourIdx - 1));
  document.getElementById("btnTourNext").addEventListener("click", () => runVnTourStep(state.tourIdx + 1));
  el.btnTourPause.addEventListener("click", () => {
    state.tourPaused = !state.tourPaused;
    if (state.tourPaused) { clearTimeout(state.tourTimer); stopGuideSpeech(); }
    else runVnTourStep(state.tourIdx + 1);
    el.btnTourPause.textContent = state.tourPaused ? "▶ Tiếp" : "⏸ Dừng";
  });
  el.btnTourVoice.addEventListener("click", () => {
    state.tourVoiceOn = !state.tourVoiceOn;
    if (!state.tourVoiceOn) stopGuideSpeech();
    el.btnTourVoice.textContent = state.tourVoiceOn ? "🎙️ Thuyết minh" : "🔇 Tắt tiếng";
  });
}

function initAdaptiveHeights() {
  const sync = () => {
    const h = Math.round(window.visualViewport?.height || window.innerHeight);
    document.documentElement.style.setProperty("--app-h", `${h}px`);
    const th = document.getElementById("topHud")?.getBoundingClientRect().height || 92;
    const dh = document.getElementById("bottomDock")?.getBoundingClientRect().height || 104;
    document.documentElement.style.setProperty("--top-h", `${Math.round(th)}px`);
    document.documentElement.style.setProperty("--dock-h", `${Math.round(dh)}px`);
  };
  sync();
  window.addEventListener("resize", sync);
  window.visualViewport?.addEventListener("resize", sync);
}

initMap2D();
renderLandmarkDock();
renderPoiButtons();
applyTheme(state.theme);
bindEvents();
initAdaptiveHeights();
applyDeepLink();
fetchWeatherAt(21.0285, 105.8542).then((w) => { if (w) el.weatherLine.textContent = `${w.emoji} ${w.temp}°C · 34 Tỉnh`; });
if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
