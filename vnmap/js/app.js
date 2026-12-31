import {
  VN_OVERVIEW,
  VN_PROVINCES_34,
  buildVn34GeoJson,
  findVnProvinceAt,
  getVnProvinceByQuery,
  normalizeVi,
  searchVnProvinces
} from "./vn-provinces.js?v=500";
import {
  VN_SOVEREIGNTY_ISLANDS,
  getProvinceMeta,
  loadProvinceCommunes,
  searchByLicensePlate,
  searchSubUnitsInLoaded
} from "./vn-province-meta.js?v=500";
import { VN_LANDMARKS, VN_TOURS, resolveVnTour } from "./vn-tours.js?v=500";
import {
  BASEMAPS,
  POI_CATS,
  VN_POI_GROUPS,
  buildStreetViewEmbed,
  buildVnGoogleMapsUrl,
  detectVnPoiIntent,
  fetchOverpassPoi,
  fetchStreetViewTimeline,
  fetchWeatherAt,
  formatDist,
  formatDurationVi,
  parseVnSearchModifiers,
  parseVoiceVi,
  searchVietnamOnline
} from "./vn-services.js?v=530";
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
} from "./vn-food-passport.js?v=501";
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
} from "./vn-pro-tools.js?v=500";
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
} from "./vn-ultra-v3.js?v=500";
import {
  PC_SHORTCUTS,
  TERRARIUM_DEM_TILES,
  WindFlowOverlay,
  compressImageFile,
  deleteJournalEntry,
  exportFullVnBackup,
  fetchClimateCenter,
  fetchElevationProfile,
  formatVnd,
  generateSmartTripPlan,
  getCentralMeridianForProvince,
  importFullVnBackup,
  listJournalEntries,
  renderElevationSvg,
  renderHourlyTempSvg,
  renderTripPlanPng,
  saveJournalEntry,
  vn2000ToWgs84,
  wgs84ToVn2000
} from "./vn-flagship-v4.js?v=500";
import {
  ATLAS_THEMES,
  VN_FOUR_EXTREMES,
  VN_HERITAGE_PARKS,
  VN_ISLANDS_SPECIAL,
  VN_MAJOR_RIVERS,
  VN_MERGED_OLD_PROVINCES,
  VN_NATIONAL_ROADS,
  VN_PEAKS_PASSES,
  getAtlasLegendItems,
  getAtlasStyleForProvince,
  renderVietnamAtlasSnapshotPng
} from "./vn-atlas-v5.js?v=500";
import { trackVnFeature, trackVnVisit } from "./vn-analytics.js?v=500";
import {
  MENU_GUIDE_ITEMS,
  SPOTLIGHT_TOUR_STEPS,
  buildParcelReportText,
  computeLandMetrics,
  deleteLandParcel,
  estimateLandValueVnd,
  exportParcelGeoJson,
  exportParcelKml,
  fetchIpApproxLocation,
  findCommuneInLoadedData,
  formatAreaPrimary,
  formatCompactAreaBadge,
  formatEdgeLength,
  formatVnDecimal,
  haversineDistanceM,
  loadSavedParcels,
  parseRedBookCoords,
  renderLandSurveySheetPng,
  saveLandParcel
} from "./vn-land-gps.js?v=520";
import { initVnResponsivePro } from "./vn-responsive.js?v=540";

let vnResponsivePro = null;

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
  proTabVn2000: $("proTabVn2000"),
  gisReadout: $("gisReadout"),
  gisElevChart: $("gisElevChart"),
  navElevChart: $("navElevChart"),
  plannerPanel: $("plannerPanel"),
  planOrigin: $("planOrigin"),
  planDays: $("planDays"),
  planBudget: $("planBudget"),
  planTransport: $("planTransport"),
  planStyle: $("planStyle"),
  planResult: $("planResult"),
  btnPlanFly3D: $("btnPlanFly3D"),
  btnPlanPng: $("btnPlanPng"),
  btnPlanPrint: $("btnPlanPrint"),
  journalPanel: $("journalPanel"),
  jnProvSelect: $("jnProvSelect"),
  jnDateInput: $("jnDateInput"),
  jnTitleInput: $("jnTitleInput"),
  jnRatingSelect: $("jnRatingSelect"),
  jnNoteInput: $("jnNoteInput"),
  jnPhotoInput: $("jnPhotoInput"),
  jnPhotoPreview: $("jnPhotoPreview"),
  jnBackupImport: $("jnBackupImport"),
  journalList: $("journalList"),
  climatePanel: $("climatePanel"),
  climateSummary: $("climateSummary"),
  climateChart: $("climateChart"),
  climateDays: $("climateDays"),
  btnWindFlowToggle: $("btnWindFlowToggle"),
  windCanvas: $("windCanvas"),
  vn2kProvSelect: $("vn2kProvSelect"),
  vn2kZoneSelect: $("vn2kZoneSelect"),
  vn2kLatInput: $("vn2kLatInput"),
  vn2kLngInput: $("vn2kLngInput"),
  vn2kXInput: $("vn2kXInput"),
  vn2kYInput: $("vn2kYInput"),
  vn2kResult: $("vn2kResult"),
  loupeGlass: $("loupeGlass"),
  loupeMapEl: $("loupeMap"),
  cinemaOverlay: $("cinemaOverlay"),
  cinemaTitle: $("cinemaTitle"),
  cinemaCaption: $("cinemaCaption"),
  btnCinemaPause: $("btnCinemaPause"),
  btnToggleTerrain3D: $("btnToggleTerrain3D"),
  btnLayerWind: $("btnLayerWind"),
  btnLayerLoupe: $("btnLayerLoupe"),
  btnFlDemScale: $("btnFlDemScale"),
  // v5.0 National Atlas
  atlasPanel: $("atlasPanel"),
  atlasLegend: $("atlasLegend"),
  atlasThemeRow: $("atlasThemeRow"),
  btnAtlasCompare63: $("btnAtlasCompare63"),
  btnAutoCommuneZ12: $("btnAutoCommuneZ12"),
  btnAtlasIslands: $("btnAtlasIslands"),
  rngBorderWeight: $("rngBorderWeight"),
  valBorderWeight: $("valBorderWeight"),
  rngTileOpacity: $("rngTileOpacity"),
  valTileOpacity: $("valTileOpacity"),
  snapTitleInput: $("snapTitleInput"),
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
  vnSearchFilterRow: $("vnSearchFilterRow"),
  searchResults: $("searchResults"),
  poiPanel: $("poiPanel"),
  poiFilterInput: $("poiFilterInput"),
  poiModRow: $("poiModRow"),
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
  // v5.1/v5.2 GPS Pro, Land Survey Pro & Menu Guide
  btnQuickGps: $("btnQuickGps"),
  btnQuickMeasure: $("btnQuickMeasure"),
  btnQuickHelp: $("btnQuickHelp"),
  btnSideGps: $("btnSideGps"),
  btnSideLand: $("btnSideLand"),
  landCrosshair: $("landCrosshair"),
  landMeasureHud: $("landMeasureHud"),
  landHudBody: $("landHudBody"),
  btnLandModeArea: $("btnLandModeArea"),
  btnLandModeDist: $("btnLandModeDist"),
  btnLandModeRadius: $("btnLandModeRadius"),
  landPtsBadge: $("landPtsBadge"),
  btnLandCollapse: $("btnLandCollapse"),
  landWarnBanner: $("landWarnBanner"),
  landPrimaryMetric: $("landPrimaryMetric"),
  landSubMetric: $("landSubMetric"),
  landUnitsRow: $("landUnitsRow"),
  btnLandWalkGps: $("btnLandWalkGps"),
  btnLandUndo: $("btnLandUndo"),
  btnLandRedo: $("btnLandRedo"),
  landImportBox: $("landImportBox"),
  landImportProv: $("landImportProv"),
  landImportSys: $("landImportSys"),
  landImportText: $("landImportText"),
  landPriceBox: $("landPriceBox"),
  landPriceInput: $("landPriceInput"),
  landPriceUnit: $("landPriceUnit"),
  landPriceResult: $("landPriceResult"),
  landSavedBox: $("landSavedBox"),
  landParcelName: $("landParcelName"),
  btnLandShowAllSaved: $("btnLandShowAllSaved"),
  landSavedList: $("landSavedList"),
  gpsStatusChip: $("gpsStatusChip"),
  gpsStatusDot: $("gpsStatusDot"),
  gpsStatusText: $("gpsStatusText"),
  btnGpsFollowToggle: $("btnGpsFollowToggle"),
  btnGpsMeasureHere: $("btnGpsMeasureHere"),
  btnGpsClear: $("btnGpsClear"),
  welTabMenus: $("welTabMenus"),
  welTabLand: $("welTabLand"),
  chkWelDontShow: $("chkWelDontShow"),
  menuTourBackdrop: $("menuTourBackdrop"),
  menuTourRing: $("menuTourRing"),
  menuTourCard: $("menuTourCard"),
  tourStepBadge: $("tourStepBadge"),
  tourStepTitle: $("tourStepTitle"),
  tourStepDesc: $("tourStepDesc"),
  btnSpotPrev: $("btnSpotPrev"),
  btnSpotNext: $("btnSpotNext"),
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
  // GIS / Land Survey Pro (v5.2)
  gisMode: null, // null | "dist" | "area" | "radius"
  gisPts: [],
  gisHistory: [],
  gisRedo: [],
  landWalkWatchId: null,
  showAllSavedParcels: false,
  spotTourActive: false,
  spotTourIdx: 0,
  // Flight cockpit
  flightOpen: false,
  flightPlaying: false,
  flightAlt: 3000,
  flightPitch: 35,
  flightRaf: null,
  flightBearing: 0,
  infra: { express: false, airports: false, seaports: false, hsr: false },
  liveGpsWatchId: null,
  lastRouteCenter: null,
  // v4.0 Flagship state
  terrain3dOn: true,
  terrainExag: 1.8,
  windOn: false,
  loupeOn: false,
  loupeMode: "zoom",
  loupePos: { x: 0, y: 0, init: false },
  cinemaOn: false,
  cinemaPaused: false,
  cinemaIdx: 0,
  cinemaTimer: null,
  lastTripPlan: null,
  pendingJnPhoto: "",
  replayTimer: null,
  // v5.0 National Atlas state
  atlasTheme: "default",
  borderWeight: 2,
  tileOpacity: 1,
  compare63On: false,
  autoCommuneZ12: true,
  showIslands: true,
  autoCommuneBusy: false,
  geoLayers: { rivers: false, peaks: false, roads: false, heritage: false }
};

let map, tileLayer, waybackLayer, radarLayer, boundsLayer, subUnitLayer, sovLayer, landmarkLayer, foodLayer, crmLayer, poiLayer, navLayer, gisLayer, savedParcelsLayer, gpsLayer, infraExpressLayer, infraAirportsLayer, infraSeaportsLayer, infraHsrLayer, planLayer;
let smartLabelLayer, islandsLayer, riversLayer, peaksLayer, roadsLayer, heritageLayer, compare63Layer;
let map3d = null;
let map3dGpsMarker = null;
let loupeMap = null;
let loupeTileLayer = null;
let windOverlay = null;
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

const ALL_PANELS = ["hubPanel", "atlasPanel", "comparePanel", "plannerPanel", "journalPanel", "climatePanel", "provincesPanel", "legacyPanel", "toursPanel", "foodPanel", "passportPanel", "proStudioPanel", "searchPanel", "poiPanel", "navPanel", "layersPanel"];
function closePanels() {
  ALL_PANELS.forEach((k) => el[k]?.classList.add("hidden"));
  document.querySelectorAll(".tool-chip.active").forEach((b) => {
    if (b.id !== "btnFlight" && b.id !== "btnWayback" && b.id !== "btnQuickMeasure" && b.id !== "btnQuickGps") b.classList.remove("active");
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
  map = L.map("map", {
    center: VN_OVERVIEW.center,
    zoom: VN_OVERVIEW.zoom,
    minZoom: 5,
    maxZoom: 20,
    zoomControl: false,
    preferCanvas: true,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    wheelPxPerZoomLevel: 85,
    wheelDebounceTime: 25,
    inertia: true,
    inertiaDeceleration: 2200,
    inertiaMaxSpeed: 1800,
    easeLinearity: 0.22,
    fadeAnimation: true,
    zoomAnimation: true,
    markerZoomAnimation: true
  });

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
  savedParcelsLayer = L.layerGroup().addTo(map);
  gisLayer = L.layerGroup().addTo(map);
  gpsLayer = L.layerGroup().addTo(map);
  planLayer = L.layerGroup().addTo(map);
  infraExpressLayer = L.layerGroup();
  infraAirportsLayer = L.layerGroup();
  infraSeaportsLayer = L.layerGroup();
  infraHsrLayer = L.layerGroup();
  smartLabelLayer = L.layerGroup().addTo(map);
  islandsLayer = L.layerGroup();
  riversLayer = L.layerGroup();
  peaksLayer = L.layerGroup();
  roadsLayer = L.layerGroup();
  heritageLayer = L.layerGroup();
  compare63Layer = L.layerGroup();
  buildInfraLayers();
  buildAtlasGeoLayers();

  applyBasemap("hybrid");
  drawProvinces34();
  drawSovereigntyIslands();
  drawLandmarks();
  drawCrmPinsOnMap();
  updateSmartZoomLayers();

  map.on("movestart zoomstart", () => { el.app?.classList.add("is-moving"); });
  map.on("moveend zoomend", () => {
    el.app?.classList.remove("is-moving");
    updateTelemetry();
    updateSmartZoomLayers();
    if (state.loupeOn) syncLoupeMap();
  });
  let moveRaf = null;
  map.on("move", () => {
    if (!state.loupeOn || moveRaf) return;
    moveRaf = requestAnimationFrame(() => { moveRaf = null; syncLoupeMap(); });
  });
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
  const opts = {
    maxZoom: bm.maxZoom,
    attribution: bm.attr,
    opacity: state.tileOpacity,
    keepBuffer: 5,
    updateWhenZooming: false,
    updateInterval: 100
  };
  if (bm.subdomains) opts.subdomains = bm.subdomains;
  tileLayer = L.tileLayer(bm.url, opts).addTo(map);
  tileLayer.bringToBack?.();
  renderBasemapButtons();
}

function drawProvinces34() {
  boundsLayer.clearLayers();
  const activeTheme = state.passportPaintOn ? "passport" : state.atlasTheme;
  const passport = activeTheme === "passport" ? loadVnPassport() : null;
  VN_PROVINCES_34.forEach((p) => {
    const st = getAtlasStyleForProvince(p, activeTheme, passport?.stamps);
    const stamped = Boolean(passport && passport.stamps[p.id]);
    const w = Math.max(1, state.borderWeight + (p.isCity ? 0.6 : 0));
    (p.rings || []).forEach((ring) => {
      const poly = L.polygon(ring, {
        color: st.stroke,
        weight: w,
        opacity: 0.94,
        fillColor: st.fill,
        fillOpacity: st.fillOpacity
      }).addTo(boundsLayer);

      const meta = getProvinceMeta(p.id);
      const plateTxt = meta ? ` · Biển số: ${meta.plates.join(", ")}` : "";
      const mergeTxt = p.unchanged ? "Giữ nguyên" : `Ghép: ${p.oldProvinces.join(" + ")}`;
      const extraTag = activeTheme !== "default" ? ` · ${st.tag}` : "";
      poly.bindTooltip(`<strong>${p.icon} ${esc(p.name)}</strong>${stamped ? " ✅" : ""}<br/><span>${esc(mergeTxt + plateTxt + extraTag)}</span>`, { sticky: true, className: "vn-prov-tip" });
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

async function activateProvinceSubUnits(prov, { silent = false } = {}) {
  if (!prov) return;
  if (state.is3D) { if (silent) return; toggle3D(false); }
  if (!silent) showToast(`⏳ Đang tải ranh giới Xã/Phường của ${prov.name}…`, 2500);
  subUnitLayer.clearLayers(); // Giải phóng RAM tỉnh trước đó ngay lập tức
  const data = await loadProvinceCommunes(prov);
  if (!data?.units?.length) {
    if (!silent) showToast(`Chưa tải được ranh giới Xã/Phường ${prov.shortName} (thử lại sau giây lát)`);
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
  if (!(silent && state.gisMode)) {
    el.subUnitBar.classList.remove("hidden");
  }
  if (!silent) {
    flyTo(prov.lat, prov.lng, prov.isCity ? 11 : 10);
    showToast(`✅ Đã tải ${data.count} Xã/Phường của ${prov.name}!`);
  }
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
        sat: {
          type: "raster",
          tiles: [
            "https://mt0.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi",
            "https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi",
            "https://mt2.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi",
            "https://mt3.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi"
          ],
          tileSize: 256,
          maxzoom: 20
        }
      },
      layers: [{ id: "sat", type: "raster", source: "sat" }]
    },
    center: [c.lng, c.lat],
    zoom: Math.max(5, map.getZoom() - 1),
    minZoom: 4.5,
    pitch: 56,
    bearing: -12,
    fadeDuration: 150,
    maxTileCacheSize: 96,
    refreshExpiredTiles: false
  });
  map3d.on("style.load", () => {
    // Địa hình Núi 3D DEM thật (AWS Terrarium — v4.0 Pack 1)
    map3d.addSource("dem", {
      type: "raster-dem",
      tiles: TERRARIUM_DEM_TILES,
      tileSize: 256,
      encoding: "terrarium",
      maxzoom: 14
    });
    map3d.addLayer({
      id: "dem-hillshade",
      type: "hillshade",
      source: "dem",
      paint: {
        "hillshade-exaggeration": 0.42,
        "hillshade-shadow-color": "#020617",
        "hillshade-highlight-color": "#fef3c7"
      }
    });
    apply3DTerrain();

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

function apply3DTerrain() {
  if (!map3d || !map3d.getSource("dem")) return;
  try {
    if (state.terrain3dOn) {
      map3d.setTerrain({ source: "dem", exaggeration: state.terrainExag });
      if (map3d.getLayer("dem-hillshade")) map3d.setLayoutProperty("dem-hillshade", "visibility", "visible");
    } else {
      map3d.setTerrain(null);
      if (map3d.getLayer("dem-hillshade")) map3d.setLayoutProperty("dem-hillshade", "visibility", "none");
    }
  } catch {}
}

function toggleTerrain3D(force) {
  state.terrain3dOn = typeof force === "boolean" ? force : !state.terrain3dOn;
  apply3DTerrain();
  if (el.btnToggleTerrain3D) {
    el.btnToggleTerrain3D.textContent = `⛰️ Núi 3D DEM: ${state.terrain3dOn ? "BẬT" : "TẮT"}`;
    el.btnToggleTerrain3D.classList.toggle("ok", state.terrain3dOn);
  }
  if (state.terrain3dOn && !state.is3D) toggle3D(true);
  showToast(state.terrain3dOn ? `⛰️ Đã bật Địa hình Núi 3D DEM (${state.terrainExag}x)` : "Đã tắt địa hình nổi 3D DEM");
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
    if (state.loupeOn) toggleLoupe(false);
    if (state.windOn) toggleWindFlow(false);
    if (!ensureMap3D()) { showToast("Trình duyệt không hỗ trợ WebGL 3D"); return; }
    trackVnFeature("3d");
    const c = map.getCenter();
    map3d.jumpTo({ center: [c.lng, c.lat], zoom: Math.max(5, map.getZoom() - 1), pitch: 56 });
    el.map3dEl.classList.remove("hidden");
    state.is3D = true;
    if (state.userGps) {
      const gp = findVnProvinceAt(state.userGps.lat, state.userGps.lng);
      renderGpsVisuals(state.userGps.lat, state.userGps.lng, {
        accuracy: state.userGps.accuracy,
        source: state.userGps.source,
        province: gp,
        communeName: state.userGps.communeName || "",
        following: state.liveGpsWatchId !== null
      });
    }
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
    if (w) {
      el.weatherLine.textContent = `${w.emoji} ${w.temp}°C · ${p.shortName}`;
      vnResponsivePro?.syncWeatherText(el.weatherLine.textContent);
    }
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
   GÓI 5 — ĐO ĐẤT ĐỊA CHÍNH CAO CẤP (v5.2) · HẢI VĂN · SỔ ĐIỂM CRM 34 TỈNH
   ============================================================================ */
function clonePts(pts) {
  return (pts || []).map((p) => [p[0], p[1]]);
}

function pushGisHistory() {
  state.gisHistory.push(clonePts(state.gisPts));
  if (state.gisHistory.length > 40) state.gisHistory.shift();
  state.gisRedo = [];
}

function undoGisPoint() {
  if (state.gisHistory.length) {
    state.gisRedo.push(clonePts(state.gisPts));
    state.gisPts = state.gisHistory.pop();
    renderGisOverlay();
    return;
  }
  if (state.gisPts.length) {
    state.gisRedo.push(clonePts(state.gisPts));
    state.gisPts.pop();
    renderGisOverlay();
  }
}

function redoGisPoint() {
  if (!state.gisRedo.length) { showToast("Không có bước làm lại"); return; }
  state.gisHistory.push(clonePts(state.gisPts));
  state.gisPts = state.gisRedo.pop();
  renderGisOverlay();
}

function stopLandWalkGps({ silent = false } = {}) {
  if (state.landWalkWatchId !== null) {
    navigator.geolocation?.clearWatch(state.landWalkWatchId);
    state.landWalkWatchId = null;
  }
  if (el.btnLandWalkGps) {
    el.btnLandWalkGps.classList.remove("walk-active");
    el.btnLandWalkGps.textContent = "🚶 Đi bộ GPS";
  }
  if (!silent) showToast("Đã dừng ghi tọa độ đi bộ GPS");
}

function toggleLandWalkGps() {
  if (state.landWalkWatchId !== null) { stopLandWalkGps(); return; }
  if (!navigator.geolocation) { showToast("Thiết bị không hỗ trợ đi bộ GPS"); return; }
  if (!state.gisMode || state.gisMode === "radius") {
    openLandMeasure("area", { keepPoints: true, silent: true });
  }
  if (el.btnLandWalkGps) {
    el.btnLandWalkGps.classList.add("walk-active");
    el.btnLandWalkGps.textContent = "⏹ Đang đi bộ…";
  }
  showToast("🚶 Đang ghi ranh theo bước chân — đi dọc bờ đất, hệ thống tự chấm đỉnh mỗi ≥ 5m!", 3800);
  state.landWalkWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      const { latitude: lat, longitude: lng, accuracy } = pos.coords;
      const p = findVnProvinceAt(lat, lng);
      state.userGps = { lat, lng, accuracy: accuracy || 12, source: "gps", communeName: state.userGps?.communeName || "" };
      renderGpsVisuals(lat, lng, { accuracy: accuracy || 12, province: p, communeName: state.userGps.communeName, following: true });
      if (accuracy && accuracy > 35 && state.gisPts.length > 0) return; // lọc nhiễu GPS yếu
      const last = state.gisPts[state.gisPts.length - 1];
      if (!last || haversineDistanceM(last[0], last[1], lat, lng) >= 5) {
        pushGisHistory();
        state.gisPts.push([lat, lng]);
        renderGisOverlay();
        flyTo(lat, lng, Math.max(map.getZoom(), 18));
        showToast(`🚶 Tự ghi góc #${state.gisPts.length} (±${Math.round(accuracy || 10)}m)`, 1500);
      }
    },
    (err) => {
      stopLandWalkGps({ silent: true });
      showToast(err?.code === 1 ? "Cần cấp quyền Vị trí để dùng chế độ Đi bộ GPS" : "Không đọc được tín hiệu GPS khi đi bộ");
    },
    { enableHighAccuracy: true, maximumAge: 1500, timeout: 12000 }
  );
}

function syncLandModeButtons() {
  const on = Boolean(state.gisMode);
  const mode = state.gisMode;
  el.app?.classList.toggle("measuring-land", on);
  if (map?.doubleClickZoom) {
    if (on) map.doubleClickZoom.disable();
    else map.doubleClickZoom.enable();
  }
  el.landMeasureHud?.classList.toggle("hidden", !on);
  el.landCrosshair?.classList.toggle("hidden", !on);
  el.btnQuickMeasure?.classList.toggle("active", on);
  el.btnSideLand?.classList.toggle("active", on);
  el.btnLandModeArea?.classList.toggle("active", mode === "area");
  el.btnLandModeDist?.classList.toggle("active", mode === "dist");
  el.btnLandModeRadius?.classList.toggle("active", mode === "radius");
}

function closeLandSubDrawers(exceptEl = null) {
  [el.landImportBox, el.landPriceBox, el.landSavedBox].forEach((box) => {
    if (box && box !== exceptEl) box.classList.add("hidden");
  });
}

function openLandMeasure(mode = "area", { keepPoints = false, silent = false } = {}) {
  if (state.is3D) toggle3D(false);
  if (state.waybackOn) toggleWaybackMode(false);
  closePanels();
  el.detailCard.classList.add("hidden");
  el.subUnitBar?.classList.add("hidden");
  const nextMode = mode === "dist" ? "dist" : mode === "radius" ? "radius" : "area";
  state.gisMode = nextMode;
  if (!keepPoints) {
    state.gisPts = [];
    state.gisHistory = [];
    state.gisRedo = [];
    if (el.gisElevChart) el.gisElevChart.innerHTML = "";
  } else if (nextMode === "radius" && state.gisPts.length > 2) {
    state.gisPts = state.gisPts.slice(0, 2);
  }
  el.landMeasureHud?.classList.remove("collapsed");
  if (el.btnLandCollapse) el.btnLandCollapse.textContent = "▾";
  syncLandModeButtons();
  renderGisOverlay();
  renderSavedParcelsList();
  trackVnFeature("gis");
  if (!silent) {
    const msgs = {
      area: "📐 Đo đất Pro BẬT: chạm các góc đất, bấm 🎯 + Tâm, 🚶 Đi bộ GPS hoặc 📥 Sổ đỏ VN-2000!",
      dist: "📏 Đo khoảng cách BẬT: chạm các điểm trên bản đồ (có góc phương vị từng đoạn)!",
      radius: "⭕ Đo bán kính BẬT: chạm điểm Tâm rồi chạm điểm Biên để tính R, chu vi & diện tích!"
    };
    showToast(msgs[nextMode], 3400);
  }
}

function closeLandMeasure({ clearPts = true } = {}) {
  stopLandWalkGps({ silent: true });
  state.gisMode = null;
  if (clearPts) {
    state.gisPts = [];
    state.gisHistory = [];
    state.gisRedo = [];
    gisLayer.clearLayers();
    if (el.gisElevChart) el.gisElevChart.innerHTML = "";
  }
  closeLandSubDrawers();
  syncLandModeButtons();
  renderGisOverlay();
}

function addGisPoint(lat, lng) {
  if (!state.gisMode) return;
  pushGisHistory();
  if (state.gisMode === "radius") {
    if (state.gisPts.length >= 2) state.gisPts[1] = [lat, lng];
    else state.gisPts.push([lat, lng]);
  } else {
    state.gisPts.push([lat, lng]);
  }
  renderGisOverlay();
}

function updateLandPricePreview(metrics = null) {
  if (!el.landPriceResult) return;
  const m = metrics || computeLandMetrics(state.gisPts, state.gisMode || "area");
  const raw = el.landPriceInput?.value;
  const unit = el.landPriceUnit?.value || "m2";
  if (unit === "m_ngang") {
    if (!m.frontageM) {
      el.landPriceResult.textContent = "Hãy chấm ≥ 2 góc (cạnh #1 là mặt tiền) để tính theo mét ngang.";
      return;
    }
    if (!raw || Number(raw) <= 0) {
      el.landPriceResult.textContent = `Mặt tiền (Cạnh 1): ${formatEdgeLength(m.frontageM)} — nhập đơn giá triệu đ/m ngang.`;
      return;
    }
    const est = estimateLandValueVnd(m.areaM2, raw, "m_ngang", m.frontageM);
    el.landPriceResult.innerHTML = `💰 Ước tính (${formatEdgeLength(m.frontageM)} ngang): <strong>${esc(est.formatted)}</strong>`;
    return;
  }
  if (!m.areaM2) {
    el.landPriceResult.textContent = "Hãy chấm ≥ 3 góc đất (hoặc vòng bán kính) để ước tính giá trị.";
    return;
  }
  if (!raw || Number(raw) <= 0) {
    el.landPriceResult.textContent = `Diện tích hiện tại: ${formatAreaPrimary(m.areaM2)} — nhập đơn giá để tính tổng.`;
    return;
  }
  const est = estimateLandValueVnd(m.areaM2, raw, unit, m.frontageM);
  el.landPriceResult.innerHTML = `💰 Ước tính tổng giá trị: <strong>${esc(est.formatted)}</strong>`;
}

function renderAllSavedParcelsOnMap() {
  savedParcelsLayer?.clearLayers();
  if (!state.showAllSavedParcels) return;
  const list = loadSavedParcels();
  const palette = ["#f59e0b", "#38bdf8", "#a78bfa", "#fb7185", "#22d3ee", "#84cc16"];
  list.forEach((item, idx) => {
    const col = palette[idx % palette.length];
    const pts = item.pts || [];
    if (pts.length < 2) return;
    const m = computeLandMetrics(pts, item.mode || "area");
    const tip = `<strong>${esc(item.name)}</strong><br/>${m.areaM2 > 0 ? `${formatAreaPrimary(m.areaM2)} (${formatVnDecimal(m.congLon, 2)} công)` : `Dài ${m.perimeterLabel}`}`;
    if (item.mode === "radius" && m.radiusM > 0) {
      L.circle(pts[0], { radius: m.radiusM, color: col, weight: 2.2, fillColor: col, fillOpacity: 0.14 })
        .bindTooltip(tip, { sticky: true, className: "vn-prov-tip" })
        .addTo(savedParcelsLayer);
    } else if (item.mode === "area" && pts.length >= 3) {
      L.polygon(pts, { color: col, weight: 2.2, fillColor: col, fillOpacity: 0.16 })
        .bindTooltip(tip, { sticky: true, className: "vn-prov-tip" })
        .addTo(savedParcelsLayer);
    } else {
      L.polyline(pts, { color: col, weight: 2.8, dashArray: "6 4" })
        .bindTooltip(tip, { sticky: true, className: "vn-prov-tip" })
        .addTo(savedParcelsLayer);
    }
  });
}

function renderSavedParcelsList() {
  if (!el.landSavedList) return;
  const list = loadSavedParcels();
  if (el.btnLandShowAllSaved) {
    el.btnLandShowAllSaved.textContent = `👁 Hiện tất cả thửa đã lưu (${list.length}): ${state.showAllSavedParcels ? "BẬT" : "TẮT"}`;
    el.btnLandShowAllSaved.classList.toggle("accent", state.showAllSavedParcels);
  }
  el.landSavedList.innerHTML = "";
  if (!list.length) {
    el.landSavedList.innerHTML = `<span class="hint-txt">Chưa có thửa đất nào được lưu trên máy.</span>`;
    return;
  }
  list.forEach((item) => {
    const row = document.createElement("div");
    row.className = "land-saved-item";
    const icon = item.mode === "radius" ? "⭕" : item.mode === "dist" ? "📏" : "⬟";
    const metaTxt = item.mode === "dist"
      ? `Dài ${formatEdgeLength(item.totalLengthM)}`
      : `${formatAreaPrimary(item.areaM2)} · ${formatVnDecimal(item.areaM2 / 1296, 2)} công lớn`;
    const locTxt = [item.communeName, item.provinceName].filter(Boolean).join(", ");
    row.innerHTML = `
      <div class="land-saved-meta" title="Bấm để mở lại trên bản đồ">
        <strong>${icon} ${esc(item.name)}</strong>
        <span>${esc(metaTxt)}${locTxt ? ` · ${esc(locTxt)}` : ""}</span>
      </div>
      <button type="button" class="mini-btn danger" data-del-parcel="${item.id}" style="min-height:26px;padding:0 7px">✕</button>
    `;
    row.querySelector(".land-saved-meta")?.addEventListener("click", () => {
      if (state.is3D) toggle3D(false);
      pushGisHistory();
      state.gisMode = item.mode === "dist" ? "dist" : item.mode === "radius" ? "radius" : "area";
      state.gisPts = (item.pts || []).map((p) => [p[0], p[1]]);
      syncLandModeButtons();
      renderGisOverlay();
      if (state.gisPts.length >= 2) {
        map.fitBounds(L.latLngBounds(state.gisPts), { padding: [70, 70], maxZoom: 18 });
      } else if (state.gisPts.length === 1) {
        flyTo(state.gisPts[0][0], state.gisPts[0][1], 17);
      }
      showToast(`📂 Đã mở "${item.name}"`);
    });
    row.querySelector("[data-del-parcel]")?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      deleteLandParcel(item.id);
      renderSavedParcelsList();
      renderAllSavedParcelsOnMap();
      showToast(`Đã xóa "${item.name}"`);
    });
    el.landSavedList.appendChild(row);
  });
}

function getCurrentLandLocationLabels() {
  const m = computeLandMetrics(state.gisPts, state.gisMode || "area");
  const pt = m.centroid ? { lat: m.centroid[0], lng: m.centroid[1] } : getCenter();
  const prov = findVnProvinceAt(pt.lat, pt.lng);
  const commune = prov && state.loadedSubData?.prov?.id === prov.id
    ? findCommuneInLoadedData(pt.lat, pt.lng, state.loadedSubData)
    : null;
  return {
    provinceId: prov?.id || "tp-hcm",
    provinceName: prov?.name || "Việt Nam",
    communeName: commune?.n || ""
  };
}

function openLandCoordsTableModal() {
  if (!state.gisPts.length) { showToast("Hãy chấm ít nhất 1 góc đất để xem bảng tọa độ!"); return; }
  const mode = state.gisMode || "area";
  const m = computeLandMetrics(state.gisPts, mode);
  const loc = getCurrentLandLocationLabels();
  const ktt = getCentralMeridianForProvince(loc.provinceId);
  const rowsHtml = state.gisPts.map((pt, i) => {
    const vn = wgs84ToVn2000(pt[0], pt[1], ktt, 3);
    const seg = m.segments[i];
    const lbl = mode === "radius" ? (i === 0 ? "Tâm" : "Biên") : `#${i + 1}`;
    return `<tr>
      <td><strong>${lbl}</strong></td>
      <td>${pt[0].toFixed(6)}, ${pt[1].toFixed(6)}</td>
      <td>${vn.x.toFixed(2)}</td>
      <td>${vn.y.toFixed(2)}</td>
      <td>${seg ? `${esc(seg.label)} (${esc(seg.bearingLabel)})` : "—"}</td>
    </tr>`;
  }).join("");
  const csvTxt = ["Goc,Lat_WGS84,Lng_WGS84,X_VN2000,Y_VN2000,Canh_m,Huong"]
    .concat(state.gisPts.map((pt, i) => {
      const vn = wgs84ToVn2000(pt[0], pt[1], ktt, 3);
      const seg = m.segments[i];
      return `${i + 1},${pt[0].toFixed(6)},${pt[1].toFixed(6)},${vn.x.toFixed(3)},${vn.y.toFixed(3)},${seg ? seg.lengthM.toFixed(2) : ""},${seg ? seg.bearingLabel : ""}`;
    })).join("\n");
  openModal(`🧭 Bảng Tọa Độ Góc Ranh (${loc.provinceName})`, `
    <p class="hint-txt">Hệ tọa độ <strong>VN-2000 Múi 3° · Kinh tuyến trục ${ktt}°</strong> (${esc(loc.communeName ? `${loc.communeName}, ${loc.provinceName}` : loc.provinceName)}).</p>
    <div style="width:100%;overflow-x:auto">
      <table class="land-coord-table">
        <thead><tr><th>Góc</th><th>WGS-84</th><th>VN-2000 X</th><th>VN-2000 Y</th><th>Cạnh &amp; Hướng</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
    <div class="btn-row">
      <button id="btnModalCopyCoords" type="button" class="mini-btn ok">📋 Chép bảng VN-2000</button>
      <button id="btnModalCsvCoords" type="button" class="mini-btn accent">⬇ Tải CSV tọa độ</button>
    </div>
  `);
  $("btnModalCopyCoords")?.addEventListener("click", async () => {
    const plain = state.gisPts.map((pt, i) => {
      const vn = wgs84ToVn2000(pt[0], pt[1], ktt, 3);
      return `${i + 1}. X=${vn.x.toFixed(2)}, Y=${vn.y.toFixed(2)} (WGS84: ${pt[0].toFixed(6)}, ${pt[1].toFixed(6)})`;
    }).join("\n");
    try { await navigator.clipboard.writeText(plain); showToast("📋 Đã sao chép bảng tọa độ VN-2000!"); } catch { showToast("Không sao chép được tự động"); }
  });
  $("btnModalCsvCoords")?.addEventListener("click", () => {
    downloadBlob(`Toa-Do-VN2000-${Date.now()}.csv`, "\uFEFF" + csvTxt, "text/csv;charset=utf-8");
    showToast("⬇ Đã tải bảng tọa độ góc ranh CSV!");
  });
}

function openLandSurveySheetModal() {
  const mode = state.gisMode || "area";
  const minPts = mode === "area" ? 3 : 2;
  if (state.gisPts.length < minPts) { showToast(`Hãy chấm ít nhất ${minPts} điểm để xuất Phiếu Trích Đo HD!`); return; }
  const m = computeLandMetrics(state.gisPts, mode);
  const loc = getCurrentLandLocationLabels();
  const ktt = getCentralMeridianForProvince(loc.provinceId);
  const priceRaw = el.landPriceInput?.value;
  const priceText = priceRaw && Number(priceRaw) > 0
    ? estimateLandValueVnd(m.areaM2, priceRaw, el.landPriceUnit?.value || "m2", m.frontageM).formatted
    : "";
  const title = el.landParcelName?.value.trim() || `TRÍCH ĐO THỬA ĐẤT ${loc.communeName || loc.provinceName}`;
  const pngUrl = renderLandSurveySheetPng({
    name: title,
    pts: state.gisPts,
    metrics: m,
    provinceName: loc.provinceName,
    communeName: loc.communeName,
    centralMeridian: ktt,
    priceText,
    wgs84ToVn2000Fn: wgs84ToVn2000
  });
  openModal("🖼️ Phiếu Trích Đo Địa Chính HD (1200×1600)", `
    <img class="pass-preview-img" src="${pngUrl}" alt="Phiếu Trích Đo Địa Chính HD" />
    <div class="btn-row">
      <a class="mini-btn ok" href="${pngUrl}" download="Phieu-Trich-Do-Dat-2026-HD.png">⬇ Tải Ảnh Phiếu HD</a>
    </div>
  `);
}

function renderGisOverlay() {
  gisLayer.clearLayers();
  const pts = state.gisPts;
  const mode = state.gisMode || "area";
  const isArea = mode === "area";
  const isRadius = mode === "radius";
  const metrics = computeLandMetrics(pts, mode);

  // 1. Vẽ đa giác / đường gấp khúc / vòng bán kính
  let activeShape = null;
  let activeRadiusLine = null;
  if (isRadius && pts.length >= 2) {
    activeShape = L.circle(pts[0], {
      radius: metrics.radiusM,
      color: "#34d399",
      weight: 3,
      opacity: 0.96,
      fillColor: "#10b981",
      fillOpacity: 0.24
    }).addTo(gisLayer);
    activeRadiusLine = L.polyline([pts[0], pts[1]], { color: "#fde047", weight: 2.5, dashArray: "6 4" }).addTo(gisLayer);
  } else if (pts.length >= 2) {
    if (isArea && pts.length >= 3) {
      activeShape = L.polygon(pts, {
        color: metrics.selfIntersecting ? "#fb7185" : "#34d399",
        weight: 3,
        opacity: 0.96,
        fillColor: metrics.selfIntersecting ? "#ef4444" : "#10b981",
        fillOpacity: 0.26
      }).addTo(gisLayer);
    } else {
      activeShape = L.polyline(pts, {
        color: isArea ? "#34d399" : "#38bdf8",
        weight: 3.5,
        dashArray: isArea ? "6 4" : "8 5"
      }).addTo(gisLayer);
    }
  }

  // 2. Nhãn chiều dài từng cạnh + nút '+' chèn thêm góc ở giữa cạnh (chế độ area/dist)
  metrics.segments.forEach((seg, segIdx) => {
    L.marker(seg.mid, {
      interactive: false,
      icon: L.divIcon({
        className: "",
        html: `<div class="land-edge-lbl${isArea || isRadius ? "" : " dist-mode"}">${esc(seg.label)}</div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 14]
      })
    }).addTo(gisLayer);

    if (!isRadius && state.gisMode && seg.lengthM >= 1) {
      const midBtn = L.marker(seg.mid, {
        zIndexOffset: 50,
        icon: L.divIcon({
          className: "",
          html: `<div class="land-mid-insert" title="Chèn thêm góc mới vào giữa cạnh #${segIdx + 1}">+</div>`,
          iconSize: [18, 18],
          iconAnchor: [9, -4]
        })
      }).addTo(gisLayer);
      midBtn.on("click", (ev) => {
        L.DomEvent.stopPropagation(ev);
        pushGisHistory();
        state.gisPts.splice(segIdx + 1, 0, [seg.mid[0], seg.mid[1]]);
        renderGisOverlay();
        showToast(`➕ Đã chèn thêm góc #${segIdx + 2} — kéo để chỉnh vị trí!`, 1800);
      });
    }
  });

  // 3. Nhãn diện tích ở tâm thửa đất / vòng tròn
  if ((isArea && pts.length >= 3 || isRadius && pts.length >= 2) && metrics.centroid) {
    const badgeTxt = formatCompactAreaBadge(metrics);
    if (badgeTxt) {
      L.marker(metrics.centroid, {
        interactive: false,
        icon: L.divIcon({
          className: "",
          html: `<div class="land-area-badge">${isRadius ? "⭕" : "⬟"} ${esc(badgeTxt)}</div>`,
          iconSize: [0, 0],
          iconAnchor: [0, isRadius ? -18 : 0]
        })
      }).addTo(gisLayer);
    }
  }

  // 4. Đỉnh đánh số có thể KÉO CHỈNH mượt mà 60fps & chạm đôi để xóa đỉnh
  pts.forEach((pt, idx) => {
    const pinLabel = isRadius ? (idx === 0 ? "T" : "R") : String(idx + 1);
    const marker = L.marker(pt, {
      draggable: true,
      zIndexOffset: 150,
      icon: L.divIcon({
        className: "",
        html: `<div class="land-vertex-pin${isArea || isRadius ? "" : " dist-mode"}">${pinLabel}</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      })
    }).addTo(gisLayer);

    marker.on("click", (ev) => L.DomEvent.stopPropagation(ev));
    marker.on("dragstart", () => pushGisHistory());
    marker.on("drag", (ev) => {
      const ll = ev.target.getLatLng();
      state.gisPts[idx] = [ll.lat, ll.lng];
      if (isRadius && state.gisPts.length >= 2) {
        const r = haversineDistanceM(state.gisPts[0][0], state.gisPts[0][1], state.gisPts[1][0], state.gisPts[1][1]);
        activeShape?.setLatLng(state.gisPts[0]);
        activeShape?.setRadius(r);
        activeRadiusLine?.setLatLngs([state.gisPts[0], state.gisPts[1]]);
      } else {
        activeShape?.setLatLngs(state.gisPts);
      }
      updateLandMetricsTextOnly();
    });
    marker.on("dragend", (ev) => {
      const ll = ev.target.getLatLng();
      state.gisPts[idx] = [ll.lat, ll.lng];
      renderGisOverlay();
    });
    marker.on("dblclick contextmenu", (ev) => {
      L.DomEvent.stopPropagation(ev);
      L.DomEvent.preventDefault(ev);
      pushGisHistory();
      state.gisPts.splice(idx, 1);
      renderGisOverlay();
      showToast(`Đã xóa đỉnh #${idx + 1}`);
    });
  });

  updateLandMetricsTextOnly(metrics);
}

function updateLandMetricsTextOnly(precomputed = null) {
  const pts = state.gisPts;
  const mode = state.gisMode || "area";
  const isArea = mode === "area";
  const isRadius = mode === "radius";
  const m = precomputed || computeLandMetrics(pts, mode);

  if (el.landPtsBadge) {
    el.landPtsBadge.textContent = isRadius ? (pts.length >= 2 ? `R ${m.radiusLabel}` : `${pts.length}/2 điểm`) : `${pts.length} ${isArea ? "góc" : "điểm"}`;
  }
  el.landWarnBanner?.classList.toggle("hidden", !m.selfIntersecting);

  const renderVnUnitsHtml = () => `
    <span class="land-unit-pill">Công lớn 1.296m²: <b>${formatVnDecimal(m.congLon, 2)}</b></span>
    <span class="land-unit-pill">Công nhỏ 1.000m²: <b>${formatVnDecimal(m.congNho, 2)}</b></span>
    <span class="land-unit-pill">Sào Bắc 360m²: <b>${formatVnDecimal(m.saoBac, 2)}</b> (${formatVnDecimal(m.mauBac, 2)} mẫu)</span>
    <span class="land-unit-pill">Sào Trung 500m²: <b>${formatVnDecimal(m.saoTrung, 2)}</b></span>
  `;

  if (!pts.length) {
    if (el.landPrimaryMetric) {
      el.landPrimaryMetric.textContent = isRadius
        ? "Chạm điểm Tâm vòng tròn trên bản đồ"
        : isArea
          ? "Chạm các góc đất trên bản đồ"
          : "Chạm các điểm để đo khoảng cách";
    }
    if (el.landSubMetric) {
      el.landSubMetric.textContent = isRadius
        ? "Sau đó chạm điểm Biên (hoặc bấm 🎯 + Tâm / 📡 + GPS)"
        : "Hoặc rê dấu + rồi bấm 🎯 + Tâm · 🚶 Đi bộ GPS · 📥 Sổ đỏ VN-2000";
    }
    el.landUnitsRow?.classList.add("hidden");
  } else if (isRadius) {
    if (pts.length < 2) {
      if (el.landPrimaryMetric) el.landPrimaryMetric.textContent = "Đã chọn Tâm (T) — chạm điểm Biên (R)";
      if (el.landSubMetric) el.landSubMetric.textContent = "Chạm vị trí ngoài biên vòng tròn để đo bán kính";
      el.landUnitsRow?.classList.add("hidden");
    } else {
      if (el.landPrimaryMetric) el.landPrimaryMetric.textContent = `⭕ R = ${m.radiusLabel} · ${formatAreaPrimary(m.areaM2)}`;
      if (el.landSubMetric) el.landSubMetric.textContent = `Đường kính: ${m.diameterLabel} · Chu vi: ${m.perimeterLabel} · Kéo T/R để chỉnh`;
      if (el.landUnitsRow) {
        el.landUnitsRow.classList.remove("hidden");
        el.landUnitsRow.innerHTML = renderVnUnitsHtml();
      }
    }
  } else if (isArea) {
    if (pts.length < 3) {
      if (el.landPrimaryMetric) el.landPrimaryMetric.textContent = `Cần thêm ${3 - pts.length} góc để khép thửa`;
      if (el.landSubMetric) el.landSubMetric.textContent = pts.length === 2 ? `Cạnh 1: ${m.perimeterLabel} (${m.segments[0]?.bearingLabel || ""}) · Chạm góc #3` : "Đã chấm góc #1 · Chạm góc tiếp theo";
      el.landUnitsRow?.classList.add("hidden");
    } else {
      if (el.landPrimaryMetric) el.landPrimaryMetric.textContent = `⬟ ${formatAreaPrimary(m.areaM2)}`;
      if (el.landSubMetric) el.landSubMetric.textContent = `Chu vi: ${m.perimeterLabel} · Cạnh 1: ${formatEdgeLength(m.frontageM)} · Bấm + giữa cạnh để chèn góc`;
      if (el.landUnitsRow) {
        el.landUnitsRow.classList.remove("hidden");
        el.landUnitsRow.innerHTML = renderVnUnitsHtml();
      }
    }
  } else {
    if (el.landPrimaryMetric) el.landPrimaryMetric.textContent = pts.length >= 2 ? `📏 Tổng dài: ${m.perimeterLabel}` : "Đã chấm điểm #1";
    if (el.landSubMetric) {
      el.landSubMetric.textContent = pts.length >= 2
        ? `${pts.length} điểm (${m.segments.length} đoạn) · Hướng cuối: ${m.segments[m.segments.length - 1]?.bearingLabel || "—"}`
        : "Chạm tiếp điểm thứ 2 trên bản đồ";
    }
    el.landUnitsRow?.classList.add("hidden");
  }

  // Đồng bộ đọc số trong Studio Pro GIS tab
  if (el.gisReadout) {
    if (!pts.length) {
      el.gisReadout.innerHTML = state.gisMode
        ? `✅ Chế độ <strong>${isRadius ? "Đo Bán Kính" : isArea ? "Đo Đất (Diện Tích)" : "Đo Khoảng Cách"}</strong> đang BẬT!`
        : `Chưa có điểm đo — chọn ⬟ Đo Đất hoặc 📏 Đo Khoảng Cách để mở thanh Đo Đất Pro.`;
    } else if (m.areaM2 > 0) {
      el.gisReadout.innerHTML = `
        <strong>${isRadius ? "⭕ Vùng bán kính" : `⬟ Diện tích (${pts.length} góc)`}:</strong> ${formatAreaPrimary(m.areaM2)}<br/>
        Chu vi: <strong>${m.perimeterLabel}</strong> · Công lớn (1.296m²): <strong>${formatVnDecimal(m.congLon, 2)}</strong> · Công nhỏ (1.000m²): <strong>${formatVnDecimal(m.congNho, 2)}</strong><br/>
        Sào Bắc: <strong>${formatVnDecimal(m.saoBac, 2)}</strong> (${formatVnDecimal(m.mauBac, 2)} mẫu) · Sào Trung: <strong>${formatVnDecimal(m.saoTrung, 2)}</strong>
      `;
    } else {
      el.gisReadout.innerHTML = `<strong>📏 Tổng chiều dài (${pts.length} điểm):</strong> ${m.perimeterLabel}`;
    }
  }

  updateLandPricePreview(m);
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

const vnSearchMods = { nearby: false, openNow: false, topRated: false };
const vnPoiMods = { openNow: false, topRated: false };

function renderVnSearchFilters() {
  if (!el.vnSearchFilterRow) return;
  el.vnSearchFilterRow.innerHTML = "";
  [
    { key: "nearby", label: "📍 Gần đây" },
    { key: "openNow", label: "🟢 Đang mở cửa" },
    { key: "topRated", label: "⭐ Đánh giá cao" }
  ].forEach((d) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `vn-mod-chip ${vnSearchMods[d.key] ? "active" : ""}`;
    b.textContent = d.label;
    b.addEventListener("click", () => {
      vnSearchMods[d.key] = !vnSearchMods[d.key];
      renderVnSearchFilters();
      if (el.searchInput?.value.trim()) runSearch();
    });
    el.vnSearchFilterRow.appendChild(b);
  });
}

async function runSearch(ev) {
  ev?.preventDefault();
  const rawQ = el.searchInput.value.trim();
  if (!rawQ) return;

  const mods = parseVnSearchModifiers(rawQ);
  const isNearby = mods.isNearby || vnSearchMods.nearby;
  const isOpenNow = mods.isOpenNow || vnSearchMods.openNow;
  const isTopRated = mods.isTopRated || vnSearchMods.topRated;
  const q = mods.cleanQuery || rawQ;
  const intent = detectVnPoiIntent(rawQ);
  const origin = state.userGps || getCenter();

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
    const gmapUrl = buildVnGoogleMapsUrl(intent?.gmQuery || q, origin.lat, origin.lng, { isOpenNow, isTopRated, isNearby });
    const topBar = document.createElement("a");
    topBar.className = "mini-btn accent";
    topBar.style.display = "inline-flex";
    topBar.style.justifyContent = "center";
    topBar.style.textDecoration = "none";
    topBar.href = gmapUrl;
    topBar.target = "_blank";
    topBar.rel = "noopener noreferrer";
    topBar.textContent = `🗺️ Xem "${intent ? intent.label : q}" trên Google Maps${isOpenNow ? " · Đang mở" : ""}${isTopRated ? " · Đánh giá cao" : ""}`;
    el.searchResults.appendChild(topBar);

    if (!items.length) {
      const p = document.createElement("p");
      p.className = "hint-txt";
      p.textContent = `Chưa có dữ liệu nội bộ cho "${rawQ}" — bấm nút trên để mở trực tiếp Google Maps.`;
      el.searchResults.appendChild(p);
      return;
    }
    items.slice(0, 20).forEach((it) => {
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

  const localAll = [...plateHits, ...provHits, ...communeHits, ...lmHits, ...foodHits];
  renderRows(localAll);
  const [online, poiHits] = await Promise.all([
    searchVietnamOnline(q, origin),
    intent ? fetchOverpassPoi(intent.id, origin, 5000, { openNowOnly: isOpenNow }) : Promise.resolve([])
  ]);
  renderRows([...poiHits.slice(0, 10), ...localAll, ...online]);
}

function renderPoiButtons() {
  renderVnSearchFilters();
  if (el.poiModRow) {
    el.poiModRow.innerHTML = "";
    [
      { key: "openNow", label: "🟢 Đang mở cửa" },
      { key: "topRated", label: "⭐ Đánh giá cao" }
    ].forEach((d) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `vn-mod-chip ${vnPoiMods[d.key] ? "active" : ""}`;
      b.textContent = d.label;
      b.addEventListener("click", () => {
        vnPoiMods[d.key] = !vnPoiMods[d.key];
        renderPoiButtons();
      });
      el.poiModRow.appendChild(b);
    });
  }

  const filterQ = normalizeVi(el.poiFilterInput ? el.poiFilterInput.value : "");
  el.poiCatGrid.innerHTML = "";
  const frag = document.createDocumentFragment();
  VN_POI_GROUPS.forEach((grp) => {
    const cats = POI_CATS.filter((cat) => {
      if (cat.groupId !== grp.id) return false;
      if (!filterQ) return true;
      return normalizeVi(`${cat.label} ${(cat.keywords || []).join(" ")}`).includes(filterQ);
    });
    if (!cats.length) return;
    const sec = document.createElement("div");
    sec.className = "vn-poi-group";
    const h = document.createElement("div");
    h.className = "vn-poi-group-title";
    h.textContent = `${grp.icon} ${grp.label}`;
    const row = document.createElement("div");
    row.className = "btn-row";
    cats.forEach((cat) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mini-btn";
      b.textContent = `${cat.icon} ${cat.label}`;
      b.addEventListener("click", async () => {
        const origin = getCenter();
        el.poiStatus.textContent = `⏳ Đang quét ${cat.label} quanh vị trí bản đồ…`;
        poiLayer.clearLayers();
        const items = await fetchOverpassPoi(cat.id, origin, 5000, { openNowOnly: vnPoiMods.openNow });
        const gmHref = buildVnGoogleMapsUrl(cat.gmQuery || cat.label, origin.lat, origin.lng, {
          isOpenNow: vnPoiMods.openNow,
          isTopRated: vnPoiMods.topRated,
          isNearby: true
        });
        el.poiStatus.innerHTML = `${items.length ? `Tìm thấy <strong>${items.length}</strong> điểm ${esc(cat.label)} (Gần → Xa)` : `Ít dữ liệu OSM cho ${esc(cat.label)} trong 5 km`} · <a href="${gmHref}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);font-weight:700">🗺️ Mở Google Maps 100% ↗</a>`;
        el.poiList.innerHTML = "";
        items.slice(0, 24).forEach((it) => {
          L.circleMarker([it.lat, it.lng], { radius: 7, color: "#fff", weight: 2, fillColor: it.color, fillOpacity: 0.95 })
            .bindTooltip(`${it.icon} ${esc(it.name)} (${formatDist(it.dist)})`, { direction: "top", className: "vn-prov-tip" })
            .on("click", () => openDetailCard(it))
            .addTo(poiLayer);
          const rowBtn = document.createElement("button");
          rowBtn.type = "button";
          rowBtn.className = "prov-card";
          rowBtn.innerHTML = `<strong>${it.icon} ${esc(it.name)}</strong><div class="prov-meta">${esc(it.desc)}</div>`;
          rowBtn.addEventListener("click", () => { closePanels(); flyTo(it.lat, it.lng, 17); openDetailCard(it); });
          el.poiList.appendChild(rowBtn);
        });
      });
      row.appendChild(b);
    });
    sec.appendChild(h);
    sec.appendChild(row);
    frag.appendChild(sec);
  });
  if (!frag.childNodes.length) {
    el.poiCatGrid.innerHTML = `<p class="hint-txt">Không tìm thấy hạng mục nào khớp bộ lọc.</p>`;
  } else {
    el.poiCatGrid.appendChild(frag);
  }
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

    // Biểu đồ Mặt Cắt Độ Cao Tuyến Đường (v4.0 Pack 1)
    if (el.navElevChart) {
      el.navElevChart.classList.remove("hidden");
      el.navElevChart.innerHTML = `<div class="hint-txt">⛰️ Đang dựng biểu đồ độ cao tuyến đường…</div>`;
      fetchElevationProfile(rt.coordsLatLng, 24)
        .then((prof) => { el.navElevChart.innerHTML = prof ? renderElevationSvg(prof) : ""; })
        .catch(() => { el.navElevChart.classList.add("hidden"); });
    }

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

function syncGpsFollowUi() {
  const active = state.liveGpsWatchId !== null;
  if (el.btnNavLiveGps) {
    el.btnNavLiveGps.classList.toggle("ok", active);
    el.btnNavLiveGps.textContent = active ? "📡 Đang bám…" : "📡 Bám GPS";
  }
  el.btnSideGps?.classList.toggle("following", active);
  el.btnQuickGps?.classList.toggle("active", active);
  el.gpsStatusChip?.classList.toggle("following", active);
  if (el.btnGpsFollowToggle) {
    el.btnGpsFollowToggle.classList.toggle("active", active);
    el.btnGpsFollowToggle.textContent = active ? "📡 Đang bám" : "📡 Bám";
  }
}

function renderGpsVisuals(lat, lng, { accuracy = 25, source = "gps", speed = null, following = false, province = null, communeName = "" } = {}) {
  const isApprox = source === "ip";
  gpsLayer.clearLayers();
  const clampedAcc = Math.max(8, Math.min(isApprox ? 3500 : 1200, Math.round(accuracy || 25)));
  L.circle([lat, lng], {
    radius: clampedAcc,
    color: following ? "#10b981" : isApprox ? "#f59e0b" : "#38bdf8",
    weight: 1.5,
    fillColor: following ? "#10b981" : isApprox ? "#f59e0b" : "#0ea5e9",
    fillOpacity: isApprox ? 0.1 : 0.16,
    interactive: false
  }).addTo(gpsLayer);

  const cls = following ? " following" : isApprox ? " approx" : "";
  const tipTitle = [communeName, province?.name].filter(Boolean).join(" · ") || "Vị trí hiện tại của bạn";
  const tipSub = isApprox ? "Vị trí gần đúng qua mạng IP" : `GPS chuẩn ±${Math.round(accuracy || 15)}m`;
  L.marker([lat, lng], {
    zIndexOffset: 900,
    icon: L.divIcon({
      className: "",
      html: `<div class="gps-pulse-wrap${cls}"><span class="gps-pulse-ring"></span><span class="gps-pulse-core"></span></div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13]
    })
  })
    .bindTooltip(`<strong>📍 ${esc(tipTitle)}</strong><br/><span>${esc(tipSub)} · ${lat.toFixed(5)}, ${lng.toFixed(5)}</span>`, { direction: "top", className: "vn-prov-tip" })
    .addTo(gpsLayer);

  // Đồng bộ marker lên bản đồ 3D nếu đã khởi tạo
  if (map3d && typeof window.maplibregl !== "undefined") {
    try {
      if (!map3dGpsMarker) {
        const node = document.createElement("div");
        node.className = `gps-pulse-wrap${cls}`;
        node.innerHTML = `<span class="gps-pulse-ring"></span><span class="gps-pulse-core"></span>`;
        map3dGpsMarker = new window.maplibregl.Marker({ element: node }).setLngLat([lng, lat]).addTo(map3d);
      } else {
        map3dGpsMarker.getElement().className = `gps-pulse-wrap${cls}`;
        map3dGpsMarker.setLngLat([lng, lat]);
      }
    } catch {}
  }

  // Cập nhật thanh trạng thái GPS nổi
  if (el.gpsStatusChip && el.gpsStatusText) {
    el.gpsStatusChip.classList.remove("hidden");
    el.gpsStatusChip.classList.toggle("approx", isApprox);
    el.gpsStatusChip.classList.toggle("following", following);
    const speedTxt = Number.isFinite(speed) && speed > 0.4 ? ` · ${Math.round(speed * 3.6)} km/h` : "";
    const accTxt = isApprox ? " (~IP)" : ` (±${Math.round(accuracy || 15)}m)`;
    el.gpsStatusText.textContent = `${tipTitle}${accTxt}${speedTxt}`;
  }
}

function clearGpsVisuals() {
  if (state.liveGpsWatchId !== null) {
    navigator.geolocation?.clearWatch(state.liveGpsWatchId);
    state.liveGpsWatchId = null;
  }
  gpsLayer.clearLayers();
  if (map3dGpsMarker) { try { map3dGpsMarker.remove(); } catch {} map3dGpsMarker = null; }
  el.gpsStatusChip?.classList.add("hidden");
  syncGpsFollowUi();
}

function toggleLiveGpsFollow() {
  if (!navigator.geolocation) { showToast("Thiết bị không hỗ trợ GPS trực tiếp"); return; }
  if (state.liveGpsWatchId !== null) {
    navigator.geolocation.clearWatch(state.liveGpsWatchId);
    state.liveGpsWatchId = null;
    syncGpsFollowUi();
    if (state.userGps) {
      const p = findVnProvinceAt(state.userGps.lat, state.userGps.lng);
      renderGpsVisuals(state.userGps.lat, state.userGps.lng, { accuracy: state.userGps.accuracy, province: p, communeName: state.userGps.communeName || "", following: false });
    }
    showToast("Đã tắt chế độ bám GPS trực tiếp");
    return;
  }
  showToast("📡 Đang bám vị trí GPS thời gian thực!");
  state.liveGpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      const { latitude: lat, longitude: lng, speed, accuracy } = pos.coords;
      const p = findVnProvinceAt(lat, lng);
      const commune = p && state.loadedSubData?.prov?.id === p.id ? findCommuneInLoadedData(lat, lng, state.loadedSubData) : null;
      state.userGps = { lat, lng, accuracy, source: "gps", communeName: commune?.n || "" };
      renderGpsVisuals(lat, lng, { accuracy, speed, province: p, communeName: commune?.n || "", following: true });
      const targetZoom = state.is3D ? 16 : Math.max(map.getZoom(), 16);
      flyTo(lat, lng, targetZoom);
      const kmh = speed ? `${Math.round(speed * 3.6)} km/h` : "0 km/h";
      el.provReadout.textContent = `📡 ${commune?.n ? `${commune.n} · ` : ""}${p ? p.shortName : "GPS"} · ${kmh}`;
    },
    (err) => {
      if (state.liveGpsWatchId !== null) {
        navigator.geolocation.clearWatch(state.liveGpsWatchId);
        state.liveGpsWatchId = null;
      }
      syncGpsFollowUi();
      showToast(err?.code === 1 ? "Bạn chưa cấp quyền Vị trí cho trình duyệt" : "Không đọc được tín hiệu GPS trực tiếp");
    },
    { enableHighAccuracy: true, maximumAge: 3000, timeout: 12000 }
  );
  syncGpsFollowUi();
}

function renderMenuGuideCards() {
  if (!el.welTabMenus) return;
  el.welTabMenus.innerHTML = "";
  MENU_GUIDE_ITEMS.forEach((it) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "guide-menu-item";
    b.innerHTML = `
      <div class="guide-menu-top"><span>${it.icon}</span><strong>${esc(it.title)}</strong></div>
      <span class="guide-menu-where">📍 ${esc(it.where)}</span>
      <p>${esc(it.desc)}</p>
    `;
    b.addEventListener("click", () => {
      closeWelcomeGuide();
      if (it.action === "search") { togglePanel("searchPanel"); setTimeout(() => el.searchInput.focus(), 60); }
      else if (it.action === "gps") locateGps();
      else if (it.action === "land") openLandMeasure("area");
      else if (it.action === "provinces") { togglePanel("provincesPanel", "btnProvinces"); renderProvincesList(); }
      else if (it.action === "hub") togglePanel("hubPanel", "btnHubOpen");
      else if (it.action === "nav") togglePanel("navPanel", "btnNavOpen");
    });
    el.welTabMenus.appendChild(b);
  });
}

function setWelcomeTab(tab = "menus") {
  document.querySelectorAll("[data-wel-tab]").forEach((b) => b.classList.toggle("active", b.dataset.welTab === tab));
  el.welTabMenus?.classList.toggle("hidden", tab !== "menus");
  el.welTabLand?.classList.toggle("hidden", tab !== "land");
}

function openMenuGuide(tab = "menus") {
  closePanels();
  renderMenuGuideCards();
  setWelcomeTab(tab);
  if (el.chkWelDontShow) {
    try { el.chkWelDontShow.checked = localStorage.getItem("vn_sat_welcome_v52") === "1"; } catch {}
  }
  el.welcomeOverlay?.classList.remove("hidden");
}

function closeWelcomeGuide() {
  unlockRegionalAudio();
  el.welcomeOverlay?.classList.add("hidden");
  try {
    if (el.chkWelDontShow?.checked) localStorage.setItem("vn_sat_welcome_v52", "1");
    else localStorage.removeItem("vn_sat_welcome_v52");
  } catch {}
}

function maybeShowWelcomeOnboarding() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("tinh") || params.get("ctour")) return;
  try {
    if (localStorage.getItem("vn_sat_welcome_v52") === "1") return;
  } catch {}
  openMenuGuide("menus");
}

/* ---------- SPOTLIGHT INTERACTIVE MENU TOUR (CHỈ DẪN TỪNG NÚT TRÊN BẢN ĐỒ) ---------- */
function stopSpotlightTour() {
  state.spotTourActive = false;
  el.menuTourBackdrop?.classList.add("hidden");
}

function positionSpotlightStep(idx) {
  const step = SPOTLIGHT_TOUR_STEPS[idx];
  if (!step || !el.menuTourRing || !el.menuTourCard) return;
  const target = document.querySelector(step.target);
  if (target) target.scrollIntoView?.({ behavior: "smooth", inline: "center", block: "nearest" });
  const rect = target?.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (rect && rect.width > 0 && rect.height > 0) {
    const pad = 5;
    el.menuTourRing.style.display = "block";
    el.menuTourRing.style.left = `${Math.max(4, rect.left - pad)}px`;
    el.menuTourRing.style.top = `${Math.max(4, rect.top - pad)}px`;
    el.menuTourRing.style.width = `${Math.min(vw - 8, rect.width + pad * 2)}px`;
    el.menuTourRing.style.height = `${Math.min(vh - 8, rect.height + pad * 2)}px`;
  } else {
    el.menuTourRing.style.display = "none";
  }

  el.tourStepBadge.textContent = step.badge;
  el.tourStepTitle.textContent = step.title;
  el.tourStepDesc.textContent = step.desc;
  if (el.btnSpotPrev) el.btnSpotPrev.disabled = idx === 0;
  if (el.btnSpotNext) el.btnSpotNext.textContent = idx === SPOTLIGHT_TOUR_STEPS.length - 1 ? "✅ Hoàn tất" : "Tiếp theo ▶";

  // Tính vị trí card nổi thông minh không che nút đang chỉ dẫn
  const cardW = Math.min(vw * 0.92, 355);
  const cardH = 175;
  let cardLeft = rect ? rect.left : (vw - cardW) / 2;
  if (rect && rect.left > vw * 0.58) cardLeft = rect.left - cardW - 14;
  cardLeft = Math.max(12, Math.min(vw - cardW - 12, cardLeft));

  let cardTop = rect ? rect.bottom + 14 : (vh - cardH) / 2;
  if (cardTop + cardH > vh - 16) {
    cardTop = rect ? Math.max(12, rect.top - cardH - 14) : Math.max(12, (vh - cardH) / 2);
  }
  el.menuTourCard.style.left = `${Math.round(cardLeft)}px`;
  el.menuTourCard.style.top = `${Math.round(cardTop)}px`;
}

function startSpotlightTour() {
  closeWelcomeGuide();
  closePanels();
  state.spotTourActive = true;
  state.spotTourIdx = 0;
  el.menuTourBackdrop?.classList.remove("hidden");
  setTimeout(() => positionSpotlightStep(0), 60);
}

/* ============================================================================
   GÓI v4.0 FLAGSHIP — KHÍ TƯỢNG & GIÓ LIVE · LẬP LỊCH TRÌNH · NHẬT KÝ ẢNH ·
   KÍNH LÚP X-RAY · VN-2000 · CINEMA TV MODE · PHÍM TẮT PC PRO
   ============================================================================ */
async function loadClimateCenter() {
  const c = getCenter();
  const prov = findVnProvinceAt(c.lat, c.lng);
  const label = prov ? prov.name : `${c.lat.toFixed(2)}°N, ${c.lng.toFixed(2)}°E`;
  el.climateSummary.innerHTML = `⏳ Đang tải AQI/PM2.5, nhiệt độ 24h &amp; dự báo 7 ngày tại <strong>${esc(label)}</strong>…`;
  el.climateChart.innerHTML = "";
  el.climateDays.innerHTML = "";
  try {
    const d = await fetchClimateCenter(c.lat, c.lng);
    if (windOverlay) windOverlay.setWind(d.windDeg, d.windKmh);
    el.climateSummary.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px">
        <strong>${d.weatherEmoji} ${esc(label)} · ${d.temp ?? "—"}°C (${esc(d.weatherText)})</strong>
        <span class="aqi-pill" style="background:${d.aqiMeta.color}">AQI ${d.aqi ?? "—"} · ${esc(d.aqiMeta.label)}</span>
      </div>
      <div>🫁 Bụi mịn PM2.5: <strong>${d.pm25} µg/m³</strong> · PM10: <strong>${d.pm10} µg/m³</strong> · ☀️ UV: <strong>${d.uvMax}</strong></div>
      <div>💨 Gió: <strong>${d.windKmh} km/h</strong> (${d.windDeg}°) · 💧 Ẩm: ${d.humidity ?? "—"}% · 🌅 ${d.sunrise} / 🌇 ${d.sunset}</div>
      <div style="margin-top:4px;color:var(--text-sub)">💡 ${esc(d.aqiMeta.advice)}</div>
    `;
    el.climateChart.innerHTML = renderHourlyTempSvg(d.hourlyTemps, d.hourlyRain);
    el.climateDays.innerHTML = d.days.map((day) => `
      <div class="day-row">
        <strong>${esc(day.dayLabel)}</strong>
        <span>${day.emoji} ${esc(day.text)}</span>
        <span style="color:#38bdf8">💧${day.rainPct}%</span>
        <strong>${day.tMin}° / ${day.tMax}°C</strong>
      </div>
    `).join("");
  } catch {
    el.climateSummary.textContent = "Không tải được dữ liệu khí tượng lúc này (kiểm tra kết nối mạng).";
  }
}

function toggleWindFlow(force) {
  const next = typeof force === "boolean" ? force : !state.windOn;
  if (next && state.is3D) toggle3D(false);
  state.windOn = next;
  if (!windOverlay) windOverlay = new WindFlowOverlay(el.windCanvas);
  if (state.windOn) {
    const c = getCenter();
    fetchClimateCenter(c.lat, c.lng).then((d) => windOverlay.setWind(d.windDeg, d.windKmh)).catch(() => {});
    windOverlay.start();
    showToast("💨 Đã bật Lớp Gió Động Live trên bản đồ 2D!");
  } else {
    windOverlay.stop();
    showToast("Đã tắt Lớp Gió Động");
  }
  el.btnWindFlowToggle.textContent = `💨 Lớp Gió Động: ${state.windOn ? "BẬT" : "TẮT"}`;
  el.btnWindFlowToggle.classList.toggle("accent", state.windOn);
  el.btnLayerWind?.classList.toggle("accent", state.windOn);
}

/* ---------- GÓI 3: TRỢ LÝ LẬP KẾ HOẠCH XUYÊN VIỆT ---------- */
function initPlannerAndSelectors() {
  const opts = VN_PROVINCES_34.map((p) => `<option value="${p.id}">${p.icon} ${esc(p.name)}</option>`).join("");
  el.planOrigin.innerHTML = opts;
  el.planOrigin.value = "tp-hcm";
  el.jnProvSelect.innerHTML = opts;
  el.jnProvSelect.value = "ca-mau";
  el.jnDateInput.value = new Date().toISOString().slice(0, 10);
  el.vn2kProvSelect.innerHTML = VN_PROVINCES_34.map((p) => {
    const m = getCentralMeridianForProvince(p.id);
    return `<option value="${p.id}">${p.icon} ${esc(p.shortName)} (KTT ${m}°)</option>`;
  }).join("");
  el.vn2kProvSelect.value = "tp-hcm";
}

function runTripPlanner() {
  const plan = generateSmartTripPlan({
    originId: el.planOrigin.value,
    days: Number(el.planDays.value),
    budget: el.planBudget.value,
    transport: el.planTransport.value,
    style: el.planStyle.value
  });
  state.lastTripPlan = plan;
  el.btnPlanFly3D.classList.remove("hidden");
  el.btnPlanPng.classList.remove("hidden");
  el.btnPlanPrint.classList.remove("hidden");

  planLayer.clearLayers();
  const pts = plan.itinerary.map((s) => [s.landmark.lat, s.landmark.lng]);
  if (pts.length >= 2) {
    const poly = L.polyline(pts, { color: "#f59e0b", weight: 4, dashArray: "8 6", opacity: 0.94 }).addTo(planLayer);
    if (!state.is3D) map.fitBounds(poly.getBounds(), { padding: [46, 46] });
  }
  plan.itinerary.forEach((step) => {
    L.circleMarker([step.landmark.lat, step.landmark.lng], { radius: 8, color: "#fff", weight: 2, fillColor: "#f59e0b", fillOpacity: 0.96 })
      .bindTooltip(`Ngày ${step.day}: ${esc(step.province.shortName)} — ${esc(step.landmark.shortName || step.landmark.name)}`, { direction: "top", className: "vn-prov-tip" })
      .addTo(planLayer);
  });

  el.planResult.innerHTML = `
    <div class="plan-cost-box">
      <strong>💰 Tổng dự toán ${plan.days} ngày (${plan.provinces.length} tỉnh · ~${plan.totalKm.toLocaleString("vi-VN")} km): ${formatVnd(plan.costs.total)}</strong><br/>
      🚗 Di chuyển: <strong>${formatVnd(plan.costs.transport)}</strong> · 🏨 Lưu trú: <strong>${formatVnd(plan.costs.hotel)}</strong><br/>
      🍜 Ẩm thực: <strong>${formatVnd(plan.costs.food)}</strong> · 🎟️ Vé tham quan: <strong>${formatVnd(plan.costs.ticket)}</strong>
    </div>
    ${plan.itinerary.map((s) => `
      <div class="itin-step">
        <strong>Ngày ${s.day} · ${s.province.icon} ${esc(s.province.name)}</strong><br/>
        <span>${esc(s.summary)}</span>
        ${s.food ? `<div class="prov-meta">🍽️ Gợi ý: ${esc(s.food.dish)} — ${esc(s.food.place)} (${esc(s.food.price)})</div>` : ""}
      </div>
    `).join("")}
  `;
  trackVnFeature("planner");
  showToast(`✨ Đã tạo hành trình ${plan.days} ngày qua ${plan.provinces.length} tỉnh!`);
}

/* ---------- GÓI 4: NHẬT KÝ HÀNH TRÌNH ẢNH THẬT & TRAVEL REPLAY ---------- */
async function renderJournalList() {
  const entries = await listJournalEntries();
  el.journalList.innerHTML = "";
  if (!entries.length) {
    el.journalList.innerHTML = `<p class="hint-txt">Chưa có nhật ký nào. Hãy chọn tỉnh, ảnh kỷ niệm &amp; bấm <strong>💾 Lưu Nhật Ký</strong> (dữ liệu lưu riêng tư trên máy qua IndexedDB).</p>`;
    return;
  }
  entries.forEach((item) => {
    const card = document.createElement("div");
    card.className = "jn-card";
    card.innerHTML = `
      <div class="prov-card-top">
        <strong>${esc(item.title)}</strong>
        <button type="button" class="mini-btn danger" data-del-jn="${item.id}">✕</button>
      </div>
      <div class="prov-meta">📍 ${esc(item.provinceName)} · 📅 ${esc(item.date)} · ${"⭐".repeat(item.rating)}</div>
      ${item.photoDataUrl ? `<img class="jn-photo" src="${item.photoDataUrl}" alt="${esc(item.title)}" />` : ""}
      ${item.note ? `<div class="prov-meta" style="color:var(--text-main)">${esc(item.note)}</div>` : ""}
    `;
    card.querySelector(".jn-photo")?.addEventListener("click", () => openLightbox(item.photoDataUrl, `${item.title} (${item.provinceName})`, item.note || item.date));
    card.querySelector("[data-del-jn]").addEventListener("click", async () => {
      await deleteJournalEntry(item.id);
      await renderJournalList();
      showToast("🗑️ Đã xóa mục nhật ký");
    });
    card.addEventListener("click", (ev) => {
      if (ev.target.closest("[data-del-jn]") || ev.target.closest(".jn-photo")) return;
      closePanels();
      flyTo(item.lat, item.lng, 12);
    });
    el.journalList.appendChild(card);
  });
}

async function runTravelReplay() {
  clearTimeout(state.replayTimer);
  const entries = await listJournalEntries();
  let stops = entries
    .slice()
    .sort((a, b) => (a.date || "").localeCompare(b.date || ""))
    .map((e) => ({ name: `${e.date} · ${e.title}`, provName: e.provinceName, lat: e.lat, lng: e.lng, note: e.note, photo: e.photoDataUrl }));

  if (!stops.length) {
    const pass = loadVnPassport();
    const stampedIds = Object.keys(pass.stamps || {});
    stops = stampedIds
      .map((id) => VN_PROVINCES_34.find((p) => p.id === id))
      .filter(Boolean)
      .map((p) => ({ name: `${p.icon} ${p.name}`, provName: p.name, lat: p.lat, lng: p.lng, note: p.highlight, photo: "" }));
  }
  if (!stops.length) {
    showToast("Hãy lưu ít nhất 1 Nhật ký hoặc đóng dấu 1 Tỉnh trong Hộ chiếu để chạy Travel Replay!", 3400);
    return;
  }

  closePanels();
  if (state.is3D) toggle3D(false);
  planLayer.clearLayers();
  const pathPts = [];
  let idx = 0;
  const playNext = () => {
    if (idx >= stops.length) {
      showToast(`🎉 Hoàn tất Travel Replay qua ${stops.length} điểm kỷ niệm!`, 3200);
      return;
    }
    const st = stops[idx];
    pathPts.push([st.lat, st.lng]);
    planLayer.clearLayers();
    if (pathPts.length >= 2) L.polyline(pathPts, { color: "#10b981", weight: 4.5, opacity: 0.95 }).addTo(planLayer);
    pathPts.forEach((pt, i) => {
      L.circleMarker(pt, { radius: i === pathPts.length - 1 ? 9 : 6, color: "#fff", weight: 2, fillColor: i === pathPts.length - 1 ? "#f59e0b" : "#10b981", fillOpacity: 1 }).addTo(planLayer);
    });
    flyTo(st.lat, st.lng, 10);
    showToast(`🎬 Replay ${idx + 1}/${stops.length}: ${st.name}`, 2800);
    idx++;
    state.replayTimer = setTimeout(playNext, 3000);
  };
  playNext();
}

/* ---------- GÓI 5A: KÍNH LÚP SOI VỆ TINH KÉP (X-RAY LOUPE) ---------- */
function ensureLoupeMap() {
  if (loupeMap) return;
  loupeMap = L.map("loupeMap", {
    center: map.getCenter(),
    zoom: Math.min(20, map.getZoom() + 3),
    zoomControl: false,
    attributionControl: false,
    dragging: false,
    scrollWheelZoom: false,
    doubleClickZoom: false,
    boxZoom: false,
    keyboard: false,
    tap: false
  });
  setLoupeMode("zoom");
}

function setLoupeMode(mode = "zoom") {
  state.loupeMode = mode;
  document.querySelectorAll("[data-loupe-mode]").forEach((b) => b.classList.toggle("active", b.dataset.loupeMode === mode));
  if (!loupeMap) return;
  if (loupeTileLayer) loupeMap.removeLayer(loupeTileLayer);
  if (mode === "wayback") {
    const wb = VN_WAYBACK_EPOCHS[0];
    loupeTileLayer = L.tileLayer(wb.url, { maxZoom: 19 }).addTo(loupeMap);
  } else if (mode === "road") {
    loupeTileLayer = L.tileLayer("https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=vi", { maxZoom: 20 }).addTo(loupeMap);
  } else {
    loupeTileLayer = L.tileLayer("https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}&hl=vi", { maxZoom: 20 }).addTo(loupeMap);
  }
  syncLoupeMap();
}

function syncLoupeMap() {
  if (!state.loupeOn || !loupeMap || !map) return;
  const rect = el.loupeGlass.getBoundingClientRect();
  const mapRect = el.mapEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2 - mapRect.left;
  const cy = rect.top + rect.height / 2 - mapRect.top;
  const ll = map.containerPointToLatLng([cx, cy]);
  const zOffset = state.loupeMode === "zoom" ? 3 : state.loupeMode === "road" ? 1 : 0;
  const targetZ = Math.min(state.loupeMode === "wayback" ? 18 : 20, map.getZoom() + zOffset);
  loupeMap.setView(ll, targetZ, { animate: false });
}

function toggleLoupe(force) {
  const next = typeof force === "boolean" ? force : !state.loupeOn;
  if (next && state.is3D) toggle3D(false);
  state.loupeOn = next;
  el.loupeGlass.classList.toggle("hidden", !state.loupeOn);
  el.btnLayerLoupe?.classList.toggle("accent", state.loupeOn);
  if (state.loupeOn) {
    ensureLoupeMap();
    setTimeout(() => { loupeMap.invalidateSize(); syncLoupeMap(); }, 60);
    showToast("🔎 Kéo vòng Kính Lúp tới bất kỳ điểm nào để soi X-Ray!");
  }
}

function initLoupeDrag() {
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let origL = 0;
  let origT = 0;
  el.loupeGlass.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest(".loupe-bar")) return;
    dragging = true;
    const r = el.loupeGlass.getBoundingClientRect();
    const pr = el.app.getBoundingClientRect();
    el.loupeGlass.style.transform = "none";
    origL = r.left - pr.left;
    origT = r.top - pr.top;
    el.loupeGlass.style.left = `${origL}px`;
    el.loupeGlass.style.top = `${origT}px`;
    startX = ev.clientX;
    startY = ev.clientY;
    el.loupeGlass.setPointerCapture?.(ev.pointerId);
  });
  window.addEventListener("pointermove", (ev) => {
    if (!dragging) return;
    const nx = origL + (ev.clientX - startX);
    const ny = origT + (ev.clientY - startY);
    el.loupeGlass.style.left = `${nx}px`;
    el.loupeGlass.style.top = `${ny}px`;
    syncLoupeMap();
  });
  window.addEventListener("pointerup", () => { dragging = false; });
}

/* ---------- GÓI 5B: CHUYỂN ĐỔI TỌA ĐỘ QUỐC GIA WGS-84 ↔ VN-2000 ---------- */
function convertWgsToVn2000Ui() {
  const lat = parseFloat(el.vn2kLatInput.value);
  const lng = parseFloat(el.vn2kLngInput.value);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) { showToast("Nhập Vĩ độ & Kinh độ WGS-84 hợp lệ!"); return; }
  const cm = getCentralMeridianForProvince(el.vn2kProvSelect.value);
  const zone = Number(el.vn2kZoneSelect.value) || 3;
  const res = wgs84ToVn2000(lat, lng, cm, zone);
  el.vn2kXInput.value = res.x.toFixed(3);
  el.vn2kYInput.value = res.y.toFixed(3);
  el.vn2kResult.innerHTML = `<strong>VN-2000 (KTT ${cm}° · Múi ${zone}°):</strong><br/>X (Bắc): <strong>${res.x.toFixed(3)} m</strong> · Y (Đông): <strong>${res.y.toFixed(3)} m</strong>`;
}

function convertVn2000ToWgsUi() {
  const x = parseFloat(el.vn2kXInput.value);
  const y = parseFloat(el.vn2kYInput.value);
  if (!Number.isFinite(x) || !Number.isFinite(y)) { showToast("Nhập tọa độ X (Bắc) & Y (Đông) VN-2000 hợp lệ!"); return; }
  const cm = getCentralMeridianForProvince(el.vn2kProvSelect.value);
  const zone = Number(el.vn2kZoneSelect.value) || 3;
  const res = vn2000ToWgs84(x, y, cm, zone);
  el.vn2kLatInput.value = res.lat.toFixed(6);
  el.vn2kLngInput.value = res.lng.toFixed(6);
  el.vn2kResult.innerHTML = `<strong>WGS-84 quy đổi:</strong> ${res.lat.toFixed(6)}°N, ${res.lng.toFixed(6)}°E`;
  closePanels();
  flyTo(res.lat, res.lng, 16);
  L.circleMarker([res.lat, res.lng], { radius: 8, color: "#fff", weight: 2, fillColor: "#ef4444", fillOpacity: 1 })
    .bindTooltip(`VN-2000 (${x.toFixed(1)}, ${y.toFixed(1)})`, { direction: "top", className: "vn-prov-tip" })
    .addTo(gisLayer);
  showToast(`🎯 Đã bay tới điểm VN-2000 (${res.lat.toFixed(5)}, ${res.lng.toFixed(5)})`);
}

/* ---------- GÓI 6: CINEMA / TV MODE & PHÍM TẮT PC PRO ---------- */
function startCinemaMode() {
  unlockRegionalAudio();
  closePanels();
  stopVnTour();
  state.cinemaOn = true;
  state.cinemaPaused = false;
  state.cinemaIdx = 0;
  el.app.classList.add("cinema-mode");
  el.cinemaOverlay.classList.remove("hidden");
  el.btnCinemaPause.textContent = "⏸ Dừng";
  if (!state.is3D) toggle3D(true);
  state.terrain3dOn = true;
  apply3DTerrain();
  document.documentElement.requestFullscreen?.().catch(() => {});
  runCinemaStep(0);
}

function runCinemaStep(idx) {
  clearTimeout(state.cinemaTimer);
  if (!state.cinemaOn) return;
  const list = VN_LANDMARKS;
  const safeIdx = ((idx % list.length) + list.length) % list.length;
  state.cinemaIdx = safeIdx;
  const lm = list[safeIdx];
  const v = getLockedVoiceForRegion(lm.region);
  el.cinemaTitle.textContent = `${lm.icon} ${lm.name} (${safeIdx + 1}/${list.length})`;
  el.cinemaCaption.textContent = `${v.shortLabel}: ${lm.story}`;
  if (map3d) {
    map3d.flyTo({ center: [lm.lng, lm.lat], zoom: Math.max(11.5, (lm.zoom || 13) - 1), pitch: 64, bearing: (safeIdx * 37) % 360, duration: 2200 });
  }
  const nextLm = list[(safeIdx + 1) % list.length];
  if (nextLm) preloadGuideClip(nextLm.id);
  speakRegionalGuide(lm.story, {
    clipId: lm.id,
    regionHint: lm.region,
    onEnd: () => {
      if (!state.cinemaOn || state.cinemaPaused) return;
      state.cinemaTimer = setTimeout(() => runCinemaStep(safeIdx + 1), 2200);
    }
  });
}

function stopCinemaMode() {
  if (!state.cinemaOn) return;
  state.cinemaOn = false;
  state.cinemaPaused = false;
  clearTimeout(state.cinemaTimer);
  stopRegionalSpeech();
  el.app.classList.remove("cinema-mode");
  el.cinemaOverlay.classList.add("hidden");
  if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
  setTimeout(() => { map?.invalidateSize(); map3d?.resize(); }, 80);
}

function openShortcutsModal() {
  openModal("⌨️ Phím Tắt PC Pro · Việt Nam Satellite v4.0", `
    <div class="list-col" style="width:100%">
      ${PC_SHORTCUTS.map((s) => `<div class="shortcut-row"><span class="kbd-key">${esc(s.key)}</span><span style="flex:1">${esc(s.desc)}</span></div>`).join("")}
    </div>
  `);
}

/* ============================================================================
   GÓI v5.0 NATIONAL ATLAS — CHUYÊN ĐỀ 34 TỈNH · NHÃN THÔNG MINH THEO ZOOM ·
   14 ĐẢO & 4 CỰC · SÔNG / NÚI ĐÈO / QUỐC LỘ / DI SẢN · ĐỐI CHIẾU 63↔34 · SNAPSHOT HD
   ============================================================================ */
function renderAtlasThemeButtons() {
  el.atlasThemeRow.innerHTML = "";
  ATLAS_THEMES.forEach((th) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `mini-btn${state.atlasTheme === th.id ? " accent" : ""}`;
    b.textContent = `${th.icon} ${th.label}`;
    b.addEventListener("click", () => {
      state.atlasTheme = th.id;
      state.passportPaintOn = th.id === "passport";
      drawProvinces34();
      renderAtlasThemeButtons();
      renderAtlasLegend();
      showToast(`🗺️ Đã chuyển Atlat: ${th.label}`);
    });
    el.atlasThemeRow.appendChild(b);
  });
}

function renderAtlasLegend() {
  const activeTheme = state.passportPaintOn ? "passport" : state.atlasTheme;
  if (activeTheme === "default" && !state.compare63On) {
    el.atlasLegend.classList.add("hidden");
    return;
  }
  const leg = getAtlasLegendItems(activeTheme);
  el.atlasLegend.innerHTML = `
    <div class="atlas-legend-title">
      <span>${esc(leg.title)}</span>
      <button type="button" class="ghost-icon" id="btnCloseLegend" style="width:22px;height:22px;font-size:11px">✕</button>
    </div>
    ${leg.items.map((it) => `<div class="atlas-legend-item"><span class="atlas-swatch" style="background:${it.color}"></span><span>${esc(it.label)}</span></div>`).join("")}
    ${state.compare63On ? `<div class="atlas-legend-item"><span class="atlas-swatch" style="background:#fde047;border-style:dashed"></span><span>Mũi tên vàng: 29 tỉnh cũ hợp nhất về tỉnh mới</span></div>` : ""}
  `;
  el.atlasLegend.classList.remove("hidden");
  $("btnCloseLegend")?.addEventListener("click", () => el.atlasLegend.classList.add("hidden"));
}

function buildAtlasGeoLayers() {
  // 14 Đảo & Đặc khu biển đảo
  islandsLayer.clearLayers();
  VN_ISLANDS_SPECIAL.forEach((is) => {
    const icon = L.divIcon({ className: "", html: `<div class="vn-island-pin">${is.icon} ${esc(is.name.replace("Đặc khu ", ""))}</div>`, iconSize: [110, 22], iconAnchor: [55, 11] });
    L.marker([is.lat, is.lng], { icon })
      .on("click", () => openDetailCard({ id: is.id, icon: is.icon, name: is.name, tag: `BIỂN ĐẢO · ${is.prov.toUpperCase()}`, lat: is.lat, lng: is.lng, zoom: 12, desc: is.desc }))
      .addTo(islandsLayer);
  });

  // 7 Sông lớn
  riversLayer.clearLayers();
  VN_MAJOR_RIVERS.forEach((rv) => {
    L.polyline(rv.coords, { color: rv.color, weight: 3.6, opacity: 0.92 })
      .bindTooltip(`🌊 ${esc(rv.name)}`, { sticky: true, className: "vn-prov-tip" })
      .addTo(riversLayer);
  });

  // 15 Đỉnh núi & Tứ đại đỉnh đèo
  peaksLayer.clearLayers();
  VN_PEAKS_PASSES.forEach((pk) => {
    const shortLbl = pk.name.split("(")[0].replace("Đỉnh ", "").replace("Đèo ", "").trim();
    const icon = L.divIcon({ className: "", html: `<div class="vn-peak-pin">${pk.icon} ${esc(shortLbl)}</div>`, iconSize: [108, 22], iconAnchor: [54, 11] });
    L.marker([pk.lat, pk.lng], { icon })
      .bindTooltip(`${pk.icon} ${esc(pk.name)} (${esc(pk.prov)})`, { direction: "top", className: "vn-prov-tip" })
      .on("click", () => openDetailCard({ id: pk.id, icon: pk.icon, name: pk.name, tag: pk.type === "peak" ? "ĐỈNH NÚI VIỆT NAM" : "ĐÈO HUYỀN THOẠI", lat: pk.lat, lng: pk.lng, zoom: 12, desc: `Thuộc địa bàn ${pk.prov}. Bật 3D DEM để chiêm ngưỡng địa hình núi nổi thật!` }))
      .addTo(peaksLayer);
  });

  // Quốc lộ 1A · Đường Hồ Chí Minh · Đường sắt Thống Nhất
  roadsLayer.clearLayers();
  VN_NATIONAL_ROADS.forEach((rd) => {
    L.polyline(rd.coords, { color: rd.color, weight: 3.6, opacity: 0.9, dashArray: rd.dash })
      .bindTooltip(`🛤️ ${esc(rd.name)}`, { sticky: true, className: "vn-prov-tip" })
      .addTo(roadsLayer);
  });

  // 18 Di sản UNESCO & Vườn Quốc Gia
  heritageLayer.clearLayers();
  VN_HERITAGE_PARKS.forEach((hr) => {
    const shortLbl = hr.name.split("(")[0].replace("Vườn Quốc Gia ", "VQG ").trim().slice(0, 22);
    const icon = L.divIcon({ className: "", html: `<div class="vn-heritage-pin">${hr.icon} ${esc(shortLbl)}</div>`, iconSize: [120, 22], iconAnchor: [60, 11] });
    L.marker([hr.lat, hr.lng], { icon })
      .on("click", () => openDetailCard({ id: hr.id, icon: hr.icon, name: hr.name, tag: hr.kind === "unesco" ? "DI SẢN UNESCO" : "VƯỜN QUỐC GIA VN", lat: hr.lat, lng: hr.lng, zoom: 12, desc: `Nằm tại ${hr.prov} — một trong những di sản thiên nhiên & văn hóa tiêu biểu của Việt Nam.` }))
      .addTo(heritageLayer);
  });

  // Lớp Đối chiếu 63 Tỉnh cũ ↔ 34 Tỉnh mới (29 mũi tên hợp nhất)
  compare63Layer.clearLayers();
  VN_MERGED_OLD_PROVINCES.forEach((oldP) => {
    const target = VN_PROVINCES_34.find((p) => p.id === oldP.newId);
    if (!target) return;
    L.polyline([[oldP.lat, oldP.lng], [target.lat, target.lng]], { color: "#fde047", weight: 2.5, dashArray: "5 5", opacity: 0.92 })
      .bindTooltip(`🔄 ${esc(oldP.oldName)} (cũ) → ${esc(target.name)} (mới 2026)`, { sticky: true, className: "vn-prov-tip" })
      .addTo(compare63Layer);
    const icon = L.divIcon({ className: "", html: `<div class="vn-old63-pin">🔄 ${esc(oldP.oldName)} → ${esc(target.shortName)}</div>`, iconSize: [134, 22], iconAnchor: [67, 11] });
    L.marker([oldP.lat, oldP.lng], { icon })
      .on("click", () => openDetailCard({
        id: `old63_${oldP.oldName}`,
        provinceId: target.id,
        icon: "🔄",
        name: `${oldP.oldName} (cũ) → ${target.name}`,
        tag: "ĐỐI CHIẾU 63 TỈNH CŨ ↔ 34 TỈNH MỚI",
        lat: oldP.lat,
        lng: oldP.lng,
        zoom: 10,
        desc: `Theo NQ 202/2025/QH15, tỉnh ${oldP.oldName} cũ đã hợp nhất vào ${target.name}. Trung tâm hành chính mới đặt tại ${target.adminCenter}.`,
        mergeHtml: `<strong>Hợp nhất từ:</strong> ${esc(target.oldProvinces.join(" + "))}`
      }))
      .addTo(compare63Layer);
  });
}

let lastSmartZoomKey = "";
function updateSmartZoomLayers() {
  if (!map || state.is3D) return;
  const z = map.getZoom();
  const zBucket = z < 7 ? "z5" : z <= 8 ? "z7" : z <= 9 ? "z9" : "z10+";
  const nextKey = `${zBucket}_${state.showIslands ? 1 : 0}`;
  if (nextKey !== lastSmartZoomKey) {
    lastSmartZoomKey = nextKey;
    smartLabelLayer.clearLayers();

    // Nhãn Biển Đông & 4 Cực Tổ Quốc ở zoom toàn quốc Z5-Z8
    if (z <= 8) {
      L.marker([14.4, 111.4], { interactive: false, icon: L.divIcon({ className: "", html: `<div class="vn-smart-lbl sea">BIỂN ĐÔNG</div>`, iconSize: [130, 20], iconAnchor: [65, 10] }) }).addTo(smartLabelLayer);
      if (state.showIslands) {
        VN_FOUR_EXTREMES.forEach((ex) => {
          L.marker([ex.lat, ex.lng], { interactive: false, icon: L.divIcon({ className: "", html: `<div class="vn-smart-lbl extreme">${esc(ex.label)}</div>`, iconSize: [130, 18], iconAnchor: [65, 9] }) }).addTo(smartLabelLayer);
        });
      }
    }

    // Nhãn 6 TP trực thuộc TW ở Z5-Z7; nhãn đủ 34 tỉnh ở Z7-Z9 (chống rối chữ)
    if (z >= 5 && z <= 9) {
      VN_PROVINCES_34.forEach((p) => {
        if (z < 7 && !p.isCity) return;
        const lbl = p.id === "ha-noi" ? "★ HÀ NỘI" : p.shortName;
        L.marker([p.lat, p.lng], {
          interactive: false,
          icon: L.divIcon({ className: "", html: `<div class="vn-smart-lbl${p.isCity ? " city" : ""}">${esc(lbl)}</div>`, iconSize: [96, 16], iconAnchor: [48, 8] })
        }).addTo(smartLabelLayer);
      });
    }
  }

  // 14 Đảo & Đặc khu biển đảo tự hiện khi Z >= 8 (nếu bật)
  if (state.showIslands && z >= 8) {
    if (!map.hasLayer(islandsLayer)) islandsLayer.addTo(map);
  } else if (map.hasLayer(islandsLayer)) {
    map.removeLayer(islandsLayer);
  }

  // Auto Lazy-Load Xã/Phường mới khi zoom gần Z >= 12
  if (state.autoCommuneZ12 && z >= 12 && !state.autoCommuneBusy) {
    const c = map.getCenter();
    const prov = findVnProvinceAt(c.lat, c.lng);
    if (prov && state.loadedSubData?.prov?.id !== prov.id) {
      state.autoCommuneBusy = true;
      activateProvinceSubUnits(prov, { silent: true })
        .catch(() => {})
        .finally(() => { state.autoCommuneBusy = false; });
    }
  }
}

function toggleAtlasGeoLayer(key, layer, btnId, label) {
  state.geoLayers[key] = !state.geoLayers[key];
  if (state.geoLayers[key]) layer.addTo(map); else map.removeLayer(layer);
  $(btnId)?.classList.toggle("accent", state.geoLayers[key]);
  showToast(`${state.geoLayers[key] ? "✅ Đã bật" : "Đã tắt"} lớp ${label}`);
}

function toggleCompare63() {
  state.compare63On = !state.compare63On;
  if (state.compare63On) compare63Layer.addTo(map); else map.removeLayer(compare63Layer);
  el.btnAtlasCompare63.textContent = `🔄 63 Tỉnh cũ ↔ 34 mới: ${state.compare63On ? "BẬT" : "TẮT"}`;
  el.btnAtlasCompare63.classList.toggle("accent", state.compare63On);
  renderAtlasLegend();
  showToast(state.compare63On ? "🔄 Đang hiển thị 29 mũi tên hợp nhất 63 Tỉnh cũ → 34 Tỉnh mới!" : "Đã tắt lớp đối chiếu 63 ↔ 34");
}

async function openAtlasSnapshot(darkStyle = true) {
  const title = el.snapTitleInput.value.trim() || "BẢN ĐỒ VIỆT NAM 34 TỈNH/THÀNH MỚI 2026";
  const activeTheme = state.passportPaintOn ? "passport" : state.atlasTheme;
  const passport = loadVnPassport();
  const pngUrl = await renderVietnamAtlasSnapshotPng({
    title,
    themeId: activeTheme,
    passportStamps: passport.stamps,
    showRivers: state.geoLayers.rivers,
    showRoads: state.geoLayers.roads,
    showCompare63: state.compare63On,
    darkStyle,
    shareUrl: window.location.href.split("?")[0]
  });
  openModal("🖼️ Ảnh Bản Đồ Việt Nam HD (1200×1600)", `
    <img class="pass-preview-img" src="${pngUrl}" alt="Bản đồ Việt Nam 34 Tỉnh HD" />
    <div class="btn-row">
      <a class="mini-btn ok" href="${pngUrl}" download="Ban-Do-Viet-Nam-34-Tinh-2026-HD.png">⬇ Tải Ảnh HD (1200×1600)</a>
    </div>
  `);
}

function initKeyboardShortcuts() {
  window.addEventListener("keydown", (ev) => {
    const tag = (ev.target?.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select" || ev.target?.isContentEditable;
    if (ev.key === "Escape") {
      if (state.spotTourActive) { stopSpotlightTour(); return; }
      if (!el.welcomeOverlay?.classList.contains("hidden")) { closeWelcomeGuide(); return; }
      if (state.cinemaOn) { stopCinemaMode(); return; }
      if (!el.lightboxOverlay.classList.contains("hidden")) { el.lightboxOverlay.classList.add("hidden"); return; }
      if (!el.modalOverlay.classList.contains("hidden")) { closeModal(); return; }
      if (state.gisMode) { closeLandMeasure({ clearPts: false }); showToast("Đã ẩn thanh Đo đất (bấm 📐 để mở lại)"); return; }
      if (state.loupeOn) { toggleLoupe(false); return; }
      closePanels();
      el.detailCard.classList.add("hidden");
      return;
    }
    if (!typing && state.gisMode && (ev.ctrlKey || ev.metaKey)) {
      const ck = ev.key.toLowerCase();
      if (ck === "z") { ev.preventDefault(); undoGisPoint(); return; }
      if (ck === "y") { ev.preventDefault(); redoGisPoint(); return; }
    }
    if (typing || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const k = ev.key.toLowerCase();
    if (ev.key === "/") { ev.preventDefault(); togglePanel("searchPanel"); setTimeout(() => el.searchInput.focus(), 50); }
    else if (ev.key === "?") { ev.preventDefault(); openShortcutsModal(); }
    else if (k === "g") { ev.preventDefault(); locateGps(); }
    else if (k === "m") { ev.preventDefault(); state.gisMode ? closeLandMeasure({ clearPts: false }) : openLandMeasure("area", { keepPoints: true }); }
    else if ((ev.key === "Backspace" || ev.key === "Delete") && state.gisMode && state.gisPts.length) { ev.preventDefault(); undoGisPoint(); }
    else if (k === "3") { ev.preventDefault(); toggle3D(); }
    else if (k === "t") { ev.preventDefault(); toggleTerrain3D(); }
    else if (k === "w") { ev.preventDefault(); toggleWaybackMode(); }
    else if (k === "l") { ev.preventDefault(); toggleLoupe(); }
    else if (k === "c") { ev.preventDefault(); state.cinemaOn ? stopCinemaMode() : startCinemaMode(); }
    else if (k === "f") {
      ev.preventDefault();
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
      else document.documentElement.requestFullscreen?.().catch(() => {});
    } else if (ev.code === "Space") {
      if (state.cinemaOn) { ev.preventDefault(); el.btnCinemaPause.click(); }
      else if (state.tourActive) { ev.preventDefault(); el.btnTourPause.click(); }
      else if (state.flightOpen) { ev.preventDefault(); el.btnFlToggle.click(); }
    }
  });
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
  vnResponsivePro?.renderSidebarRegions();
  vnResponsivePro?.renderSidebarPlaces();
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

async function locateGps(onFound = null, { allowIpFallback = true, zoom = 16, silent = false } = {}) {
  const setLocating = (on) => {
    el.btnQuickGps?.classList.toggle("locating", on);
    el.btnSideGps?.classList.toggle("locating", on);
  };

  const applyResolvedLocation = async ({ lat, lng, accuracy = 25, source = "gps" }) => {
    const p = findVnProvinceAt(lat, lng);
    let communeName = "";
    if (p) {
      if (state.loadedSubData?.prov?.id === p.id) {
        communeName = findCommuneInLoadedData(lat, lng, state.loadedSubData)?.n || "";
      } else {
        // Nhanh chóng tra Xã/Phường mới của tỉnh hiện tại để hiển thị đầy đủ
        loadProvinceCommunes(p)
          .then((data) => {
            const c = findCommuneInLoadedData(lat, lng, data);
            if (c && state.userGps && Math.abs(state.userGps.lat - lat) < 1e-4 && Math.abs(state.userGps.lng - lng) < 1e-4) {
              state.userGps.communeName = c.n;
              renderGpsVisuals(lat, lng, { accuracy, source, province: p, communeName: c.n, following: state.liveGpsWatchId !== null });
            }
          })
          .catch(() => {});
      }
    }
    state.userGps = { lat, lng, accuracy, source, communeName };
    renderGpsVisuals(lat, lng, { accuracy, source, province: p, communeName, following: state.liveGpsWatchId !== null });
    const targetZoom = source === "ip" ? Math.min(zoom, 12) : zoom;
    flyTo(lat, lng, targetZoom);
    if (onFound) {
      onFound({ lat, lng, accuracy, source, province: p, communeName });
    } else if (!silent) {
      const placeLabel = [communeName, p?.name].filter(Boolean).join(" · ");
      if (source === "ip") {
        showToast(`🌐 Vị trí gần đúng theo mạng IP: ${placeLabel || `${lat.toFixed(3)}, ${lng.toFixed(3)}`} (bật GPS để chính xác từng mét)`, 3800);
      } else {
        showToast(placeLabel ? `📍 Vị trí hiện tại: ${placeLabel} (±${Math.round(accuracy)}m)` : `📍 Đã định vị vị trí hiện tại (±${Math.round(accuracy)}m)!`, 3200);
      }
    }
  };

  const handleFallback = async (reasonMsg) => {
    if (allowIpFallback) {
      const ipPos = await fetchIpApproxLocation();
      setLocating(false);
      if (ipPos) {
        await applyResolvedLocation(ipPos);
        return;
      }
    }
    setLocating(false);
    showToast(reasonMsg || "Không lấy được GPS — hãy bật Vị trí / cấp quyền trên trình duyệt", 3600);
  };

  setLocating(true);
  if (!navigator.geolocation) {
    await handleFallback("Trình duyệt không hỗ trợ GPS — đang thử định vị theo mạng IP…");
    return;
  }
  if (!silent) showToast("📍 Đang xác định vị trí hiện tại (GPS)…", 2200);

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      setLocating(false);
      await applyResolvedLocation({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        accuracy: pos.coords.accuracy || 20,
        source: "gps"
      });
    },
    async (err) => {
      const msg = err?.code === 1
        ? "Bạn chưa cấp quyền Vị trí — vào Cài đặt trình duyệt để cho phép GPS"
        : !window.isSecureContext
          ? "GPS yêu cầu kết nối HTTPS an toàn"
          : "Tín hiệu GPS yếu — đang chuyển sang vị trí gần đúng theo IP";
      await handleFallback(msg);
    },
    { enableHighAccuracy: true, timeout: 11000, maximumAge: 5000 }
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

  // Interactive Startup Menu Guide & Spotlight Tour (v5.2)
  document.querySelectorAll("[data-wel-tab]").forEach((b) => {
    b.addEventListener("click", () => setWelcomeTab(b.dataset.welTab));
  });
  $("btnWelCloseX")?.addEventListener("click", closeWelcomeGuide);
  $("btnWelStart")?.addEventListener("click", closeWelcomeGuide);
  $("btnWelGps")?.addEventListener("click", () => { closeWelcomeGuide(); locateGps(); });
  $("btnWelLand")?.addEventListener("click", () => { closeWelcomeGuide(); openLandMeasure("area"); });
  $("btnWelTour")?.addEventListener("click", startSpotlightTour);
  $("btnQuickHelp")?.addEventListener("click", () => openMenuGuide("menus"));
  $("btnHubHelp")?.addEventListener("click", () => openMenuGuide("menus"));
  $("btnLandHelp")?.addEventListener("click", () => openMenuGuide("land"));
  $("btnSpotClose")?.addEventListener("click", stopSpotlightTour);
  el.menuTourBackdrop?.addEventListener("click", (ev) => {
    if (ev.target === el.menuTourBackdrop) stopSpotlightTour();
  });
  el.btnSpotPrev?.addEventListener("click", () => {
    if (state.spotTourIdx > 0) {
      state.spotTourIdx -= 1;
      positionSpotlightStep(state.spotTourIdx);
    }
  });
  el.btnSpotNext?.addEventListener("click", () => {
    if (state.spotTourIdx < SPOTLIGHT_TOUR_STEPS.length - 1) {
      state.spotTourIdx += 1;
      positionSpotlightStep(state.spotTourIdx);
    } else {
      stopSpotlightTour();
      showToast("✅ Bạn đã nắm trọn bộ menu Việt Nam Satellite Pro v5.2!", 2800);
    }
  });
  window.addEventListener("resize", () => {
    if (state.spotTourActive) positionSpotlightStep(state.spotTourIdx);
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
  $("btnGps").addEventListener("click", () => { closePanels(); locateGps(); });
  $("btnQuickGps")?.addEventListener("click", () => { closePanels(); locateGps(); });
  $("btnSideGps")?.addEventListener("click", () => {
    if (state.liveGpsWatchId !== null) { toggleLiveGpsFollow(); return; }
    locateGps();
  });
  $("btnGpsFollowToggle")?.addEventListener("click", toggleLiveGpsFollow);
  $("btnGpsMeasureHere")?.addEventListener("click", () => {
    if (state.userGps) flyTo(state.userGps.lat, state.userGps.lng, 18);
    openLandMeasure("area", { keepPoints: true });
  });
  $("btnGpsClear")?.addEventListener("click", clearGpsVisuals);

  const toggleQuickLand = () => {
    if (state.gisMode) {
      closeLandMeasure({ clearPts: false });
      showToast("Đã ẩn thanh Đo đất (bấm 📐 để mở lại)");
    } else {
      openLandMeasure("area", { keepPoints: true });
    }
  };
  $("btnQuickMeasure")?.addEventListener("click", toggleQuickLand);
  $("btnSideLand")?.addEventListener("click", toggleQuickLand);
  $("btnHubLand")?.addEventListener("click", () => openLandMeasure("area", { keepPoints: true }));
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
  el.poiFilterInput?.addEventListener("input", renderPoiButtons);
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
    el.proTabVn2000.classList.toggle("hidden", tab !== "vn2000");
    if (tab === "crm") trackVnFeature("crm");
    if (tab === "vn2000" && !el.vn2kLatInput.value) {
      const c = getCenter();
      el.vn2kLatInput.value = c.lat.toFixed(6);
      el.vn2kLngInput.value = c.lng.toFixed(6);
      const p = findVnProvinceAt(c.lat, c.lng);
      if (p) el.vn2kProvSelect.value = p.id;
      convertWgsToVn2000Ui();
    }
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

  // GIS & Pro Land Survey actions (v5.2)
  if (el.landImportProv) {
    el.landImportProv.innerHTML = VN_PROVINCES_34.map((p) => `<option value="${p.id}">${p.icon} ${esc(p.name)} (KTT ${getCentralMeridianForProvince(p.id)}°)</option>`).join("");
    el.landImportProv.value = "ca-mau";
  }
  $("btnGisDist").addEventListener("click", () => openLandMeasure("dist", { keepPoints: false }));
  $("btnGisArea").addEventListener("click", () => openLandMeasure("area", { keepPoints: false }));
  const runLandElevationProfile = async () => {
    if (state.gisPts.length < 2) { showToast("Hãy chấm ít nhất 2 điểm trên bản đồ trước!"); return; }
    showToast("⛰️ Đang lấy độ cao địa hình tuyến đo…", 2400);
    if (el.gisElevChart) el.gisElevChart.innerHTML = `<div class="hint-txt">⛰️ Đang lấy độ cao địa hình tuyến đo…</div>`;
    try {
      const prof = await fetchElevationProfile(state.gisPts, 24);
      if (!prof) { showToast("Không lấy được độ cao lúc này."); return; }
      const svg = renderElevationSvg(prof);
      if (el.gisElevChart) el.gisElevChart.innerHTML = svg;
      openModal("⛰️ Biểu Đồ Độ Cao Tuyến Đo", `<div style="width:100%">${svg}</div>`);
    } catch {
      if (el.gisElevChart) el.gisElevChart.innerHTML = `<div class="hint-txt">Không lấy được độ cao lúc này.</div>`;
      showToast("Không lấy được độ cao lúc này.");
    }
  };
  $("btnGisElev").addEventListener("click", runLandElevationProfile);
  $("btnGisUndo").addEventListener("click", undoGisPoint);
  $("btnGisClear").addEventListener("click", () => { closeLandMeasure({ clearPts: true }); showToast("Đã tắt & xóa đường đo đất"); });

  // Floating Land HUD controls (v5.2)
  el.btnLandModeArea?.addEventListener("click", () => openLandMeasure("area", { keepPoints: true, silent: true }));
  el.btnLandModeDist?.addEventListener("click", () => openLandMeasure("dist", { keepPoints: true, silent: true }));
  el.btnLandModeRadius?.addEventListener("click", () => openLandMeasure("radius", { keepPoints: true, silent: false }));
  el.btnLandCollapse?.addEventListener("click", () => {
    const c = el.landMeasureHud?.classList.toggle("collapsed");
    if (el.btnLandCollapse) el.btnLandCollapse.textContent = c ? "▸" : "▾";
  });
  $("btnLandClose")?.addEventListener("click", () => { closeLandMeasure({ clearPts: true }); showToast("Đã đóng & xóa kết quả đo đất"); });
  $("btnLandAddCenter")?.addEventListener("click", () => {
    const c = getCenter();
    addGisPoint(c.lat, c.lng);
    showToast(`🎯 Đã chấm đỉnh #${state.gisPts.length} tại tâm bản đồ`, 1500);
  });
  $("btnLandAddGps")?.addEventListener("click", () => {
    locateGps(({ lat, lng, accuracy }) => {
      addGisPoint(lat, lng);
      showToast(`📡 Đã chấm đỉnh #${state.gisPts.length} tại GPS (±${Math.round(accuracy || 15)}m)`, 2200);
    }, { allowIpFallback: false, zoom: Math.max(map.getZoom(), 18), silent: true });
  });
  el.btnLandWalkGps?.addEventListener("click", toggleLandWalkGps);
  el.btnLandUndo?.addEventListener("click", undoGisPoint);
  el.btnLandRedo?.addEventListener("click", redoGisPoint);
  $("btnLandClear")?.addEventListener("click", () => {
    if (state.gisPts.length) pushGisHistory();
    state.gisPts = [];
    renderGisOverlay();
    showToast("🗑 Đã xóa các điểm đang đo (bấm ↪ để hoàn tác nếu lỡ xóa)");
  });

  // Nhập tọa độ góc ranh từ Sổ đỏ (VN-2000 / WGS-84)
  $("btnLandImportToggle")?.addEventListener("click", () => {
    closeLandSubDrawers(el.landImportBox);
    const willOpen = el.landImportBox?.classList.contains("hidden");
    el.landImportBox?.classList.toggle("hidden");
    if (willOpen && el.landImportProv) {
      const c = getCenter();
      const p = findVnProvinceAt(c.lat, c.lng);
      if (p) el.landImportProv.value = p.id;
    }
  });
  $("btnLandImportClose")?.addEventListener("click", () => el.landImportBox?.classList.add("hidden"));
  $("btnLandImportSample")?.addEventListener("click", () => {
    const c = getCenter();
    const p = findVnProvinceAt(c.lat, c.lng);
    const pid = p?.id || el.landImportProv?.value || "ca-mau";
    if (el.landImportProv) el.landImportProv.value = pid;
    const ktt = getCentralMeridianForProvince(pid);
    const base = wgs84ToVn2000(c.lat, c.lng, ktt, 3);
    const sampleLines = [
      `1. ${(base.x + 20).toFixed(2)}, ${(base.y - 18).toFixed(2)}`,
      `2. ${(base.x + 20).toFixed(2)}, ${(base.y + 18).toFixed(2)}`,
      `3. ${(base.x - 20).toFixed(2)}, ${(base.y + 18).toFixed(2)}`,
      `4. ${(base.x - 20).toFixed(2)}, ${(base.y - 18).toFixed(2)}`
    ];
    if (el.landImportText) el.landImportText.value = sampleLines.join("\n");
    showToast(`🧪 Đã điền mẫu thửa 36m×40m (VN-2000 KTT ${ktt}°) tại tâm bản đồ!`);
  });
  $("btnLandImportRun")?.addEventListener("click", () => {
    const raw = el.landImportText?.value || "";
    const provId = el.landImportProv?.value || "tp-hcm";
    const ktt = getCentralMeridianForProvince(provId);
    const sys = el.landImportSys?.value || "auto";
    const parsed = parseRedBookCoords(raw, {
      coordSystem: sys,
      centralMeridian: ktt,
      zoneWidth: 3,
      vn2000ToWgs84Fn: vn2000ToWgs84
    });
    if (parsed.count < 2) {
      showToast("Cần ít nhất 2 dòng tọa độ hợp lệ (X, Y VN-2000 hoặc Lat, Lng WGS-84)!");
      return;
    }
    pushGisHistory();
    state.gisMode = parsed.count >= 3 ? "area" : "dist";
    state.gisPts = parsed.pts;
    syncLandModeButtons();
    renderGisOverlay();
    el.landImportBox?.classList.add("hidden");
    map.fitBounds(L.latLngBounds(parsed.pts), { padding: [70, 70], maxZoom: 19 });
    showToast(`📐 Đã vẽ ${parsed.count} góc ranh (${parsed.detectedSystem.toUpperCase()} · KTT ${ktt}°) lên bản đồ!`, 3200);
  });

  $("btnLandCoordsTable")?.addEventListener("click", openLandCoordsTableModal);
  $("btnLandSheetPng")?.addEventListener("click", openLandSurveySheetModal);

  $("btnLandPriceToggle")?.addEventListener("click", () => {
    closeLandSubDrawers(el.landPriceBox);
    el.landPriceBox?.classList.toggle("hidden");
    updateLandPricePreview();
  });
  el.landPriceInput?.addEventListener("input", () => updateLandPricePreview());
  el.landPriceUnit?.addEventListener("change", () => updateLandPricePreview());
  $("btnLandSaveToggle")?.addEventListener("click", () => {
    closeLandSubDrawers(el.landSavedBox);
    el.landSavedBox?.classList.toggle("hidden");
    renderSavedParcelsList();
  });
  el.btnLandShowAllSaved?.addEventListener("click", () => {
    state.showAllSavedParcels = !state.showAllSavedParcels;
    renderAllSavedParcelsOnMap();
    renderSavedParcelsList();
    showToast(state.showAllSavedParcels ? "👁 Đang hiển thị tất cả thửa đất đã lưu trên bản đồ!" : "Đã ẩn lớp các thửa đất đã lưu");
  });
  $("btnLandSaveNow")?.addEventListener("click", () => {
    const mode = state.gisMode || "area";
    const minPts = mode === "area" ? 3 : 2;
    if (state.gisPts.length < minPts) { showToast(`Cần ít nhất ${minPts} điểm trước khi lưu!`); return; }
    const loc = getCurrentLandLocationLabels();
    const defaultName = `${mode === "area" ? "Thửa đất" : mode === "radius" ? "Vùng bán kính" : "Tuyến đo"} ${loc.communeName || loc.provinceName}`;
    const name = el.landParcelName?.value.trim() || defaultName;
    saveLandParcel({ name, mode, pts: state.gisPts, ...loc });
    if (el.landParcelName) el.landParcelName.value = "";
    renderSavedParcelsList();
    renderAllSavedParcelsOnMap();
    showToast(`💾 Đã lưu "${name}" vào máy!`);
  });
  $("btnLandCopy")?.addEventListener("click", async () => {
    if (state.gisPts.length < 2) { showToast("Hãy chấm ít nhất 2 điểm trước khi sao chép!"); return; }
    const m = computeLandMetrics(state.gisPts, state.gisMode || "area");
    const loc = getCurrentLandLocationLabels();
    const priceRaw = el.landPriceInput?.value;
    const priceText = priceRaw && Number(priceRaw) > 0
      ? estimateLandValueVnd(m.areaM2, priceRaw, el.landPriceUnit?.value || "m2", m.frontageM).formatted
      : "";
    const txt = buildParcelReportText(m, { name: el.landParcelName?.value.trim(), ...loc, priceText });
    try {
      await navigator.clipboard.writeText(txt);
      showToast("📋 Đã sao chép báo cáo đo đất (dán gửi Zalo/SMS ngay)!", 2800);
    } catch {
      openModal("📋 Báo Cáo Đo Đất", `<textarea class="inp" style="width:100%;height:190px;padding:8px;font-size:12px" readonly>${esc(txt)}</textarea>`);
    }
  });
  $("btnLandGeoJson")?.addEventListener("click", () => {
    if (state.gisPts.length < 2) { showToast("Hãy chấm ít nhất 2 điểm để xuất GeoJSON!"); return; }
    const loc = getCurrentLandLocationLabels();
    const name = el.landParcelName?.value.trim() || "Thua-dat-Viet-Nam";
    const json = exportParcelGeoJson({ name, mode: state.gisMode || "area", pts: state.gisPts, ...loc });
    downloadBlob(`Do-Dat-${Date.now()}.geojson`, json, "application/geo+json;charset=utf-8");
    showToast("⬇ Đã tải file GeoJSON ranh đất!");
  });
  $("btnLandKml")?.addEventListener("click", () => {
    if (state.gisPts.length < 2) { showToast("Hãy chấm ít nhất 2 điểm để xuất KML!"); return; }
    const loc = getCurrentLandLocationLabels();
    const name = el.landParcelName?.value.trim() || "Thua-dat-Viet-Nam";
    const kml = exportParcelKml({ name, mode: state.gisMode || "area", pts: state.gisPts, ...loc });
    downloadBlob(`Do-Dat-${Date.now()}.kml`, kml, "application/vnd.google-earth.kml+xml;charset=utf-8");
    showToast("🌍 Đã tải file KML (mở trực tiếp trên Google Earth)!");
  });
  $("btnLandElev")?.addEventListener("click", runLandElevationProfile);

  // v5.0 National Atlas controls
  $("btnAtlasOpen").addEventListener("click", () => { togglePanel("atlasPanel"); renderAtlasThemeButtons(); });
  $("btnLayerOpenAtlas").addEventListener("click", () => { togglePanel("atlasPanel"); renderAtlasThemeButtons(); });
  el.btnAtlasCompare63.addEventListener("click", toggleCompare63);
  el.btnAutoCommuneZ12.addEventListener("click", () => {
    state.autoCommuneZ12 = !state.autoCommuneZ12;
    el.btnAutoCommuneZ12.textContent = `🏛️ Tự tải Xã Z12+: ${state.autoCommuneZ12 ? "BẬT" : "TẮT"}`;
    el.btnAutoCommuneZ12.classList.toggle("ok", state.autoCommuneZ12);
    showToast(state.autoCommuneZ12 ? "✅ Zoom gần Z12+ sẽ tự nạp Xã/Phường mới!" : "Đã tắt tự động nạp Xã/Phường theo zoom");
  });
  el.btnAtlasIslands.addEventListener("click", () => {
    state.showIslands = !state.showIslands;
    el.btnAtlasIslands.textContent = `🏝️ 14 Đảo & 4 Cực: ${state.showIslands ? "BẬT" : "TẮT"}`;
    el.btnAtlasIslands.classList.toggle("accent", state.showIslands);
    updateSmartZoomLayers();
  });
  $("btnLayerRivers").addEventListener("click", () => toggleAtlasGeoLayer("rivers", riversLayer, "btnLayerRivers", "7 Hệ thống Sông lớn VN"));
  $("btnLayerPeaks").addEventListener("click", () => toggleAtlasGeoLayer("peaks", peaksLayer, "btnLayerPeaks", "15 Đỉnh Núi & Đèo Huyền Thoại"));
  $("btnLayerRoads").addEventListener("click", () => toggleAtlasGeoLayer("roads", roadsLayer, "btnLayerRoads", "QL1A · Đường HCM · Đường sắt Thống Nhất"));
  $("btnLayerHeritage").addEventListener("click", () => toggleAtlasGeoLayer("heritage", heritageLayer, "btnLayerHeritage", "18 Di sản UNESCO & VQG"));
  el.rngBorderWeight.addEventListener("input", () => {
    state.borderWeight = parseFloat(el.rngBorderWeight.value) || 2;
    el.valBorderWeight.textContent = `${state.borderWeight.toFixed(1)} px`;
    drawProvinces34();
  });
  el.rngTileOpacity.addEventListener("input", () => {
    const pct = parseInt(el.rngTileOpacity.value, 10) || 100;
    state.tileOpacity = pct / 100;
    el.valTileOpacity.textContent = `${pct}%`;
    tileLayer?.setOpacity?.(state.tileOpacity);
  });
  $("btnExportAtlasDark").addEventListener("click", () => openAtlasSnapshot(true));
  $("btnExportAtlasLight").addEventListener("click", () => openAtlasSnapshot(false));

  // v4.0 Flagship Hub, Layers, Planner, Journal, Climate, Loupe, VN-2000, Cinema
  $("btnPlannerOpen").addEventListener("click", () => togglePanel("plannerPanel"));
  $("btnJournalOpen").addEventListener("click", () => { togglePanel("journalPanel"); renderJournalList(); });
  $("btnClimateOpen").addEventListener("click", () => { togglePanel("climatePanel"); loadClimateCenter(); });
  $("btnLoupeToggle").addEventListener("click", () => { closePanels(); toggleLoupe(); });
  $("btnCinemaOpen").addEventListener("click", startCinemaMode);
  $("btnVn2000Open").addEventListener("click", () => {
    togglePanel("proStudioPanel");
    document.querySelector('[data-pro-tab="vn2000"]')?.click();
  });
  $("btnShortcutsOpen").addEventListener("click", () => { closePanels(); openShortcutsModal(); });

  el.btnToggleTerrain3D.addEventListener("click", () => toggleTerrain3D());
  el.btnLayerWind.addEventListener("click", () => toggleWindFlow());
  el.btnLayerLoupe.addEventListener("click", () => { closePanels(); toggleLoupe(); });
  el.btnFlDemScale.addEventListener("click", () => {
    const scales = [1.0, 1.8, 2.6];
    state.terrainExag = scales[(scales.indexOf(state.terrainExag) + 1) % scales.length];
    state.terrain3dOn = true;
    apply3DTerrain();
    el.btnFlDemScale.textContent = `⛰️ DEM ${state.terrainExag}x`;
    showToast(`⛰️ Độ nổi Địa hình 3D DEM: ${state.terrainExag}x`);
  });

  // Climate controls
  $("btnClimateHere").addEventListener("click", loadClimateCenter);
  el.btnWindFlowToggle.addEventListener("click", () => toggleWindFlow());
  $("btnClimateRadar").addEventListener("click", toggleRadar);

  // Planner controls
  $("btnPlanGenerate").addEventListener("click", runTripPlanner);
  el.btnPlanFly3D.addEventListener("click", () => {
    const plan = state.lastTripPlan;
    if (!plan) return;
    const stops = plan.customStopIds.length ? plan.customStopIds : plan.provinces.map((p) => VN_LANDMARKS.find((l) => l.provinceId === p.id)?.id).filter(Boolean);
    if (!stops.length) { showToast("Chưa có điểm bay 3D trong kế hoạch"); return; }
    startVnTour({ id: "planned", icon: "🧠", name: `Hành trình ${plan.days} ngày từ ${plan.origin.shortName}`, stops }, true);
  });
  el.btnPlanPng.addEventListener("click", async () => {
    if (!state.lastTripPlan) return;
    const base = window.location.href.split("?")[0];
    const url = state.lastTripPlan.customStopIds.length ? `${base}?ctour=${encodeCustomTourParam(state.lastTripPlan.customStopIds)}` : base;
    const png = await renderTripPlanPng(state.lastTripPlan, url);
    openModal("🖼️ Lịch Trình Du Lịch Xuyên Việt HD", `
      <img class="pass-preview-img" src="${png}" alt="Lịch trình Xuyên Việt HD" />
      <div class="btn-row">
        <a class="mini-btn ok" href="${png}" download="Lich-Trinh-Xuyen-Viet-2026.png">⬇ Tải Ảnh HD (1080×1440)</a>
      </div>
    `);
  });
  el.btnPlanPrint.addEventListener("click", () => {
    if (!state.lastTripPlan) return;
    window.print?.();
    showToast("🖨️ Đang mở hộp thoại In / Lưu PDF của trình duyệt…");
  });

  // Journal & Travel Replay controls
  el.jnPhotoInput.addEventListener("change", async (ev) => {
    const f = ev.target.files?.[0];
    if (!f) return;
    el.jnPhotoPreview.textContent = "⏳ Đang nén ảnh tối ưu…";
    try {
      state.pendingJnPhoto = await compressImageFile(f, 900, 0.78);
      el.jnPhotoPreview.innerHTML = `✅ Đã chọn ảnh (${Math.round(state.pendingJnPhoto.length / 1024)} KB) — sẵn sàng lưu!`;
    } catch {
      el.jnPhotoPreview.textContent = "Không đọc được ảnh này.";
    }
  });
  $("btnJnSave").addEventListener("click", async () => {
    const prov = VN_PROVINCES_34.find((p) => p.id === el.jnProvSelect.value) || VN_PROVINCES_34[0];
    const title = el.jnTitleInput.value.trim() || `Kỷ niệm tại ${prov.shortName}`;
    await saveJournalEntry({
      provinceId: prov.id,
      provinceName: prov.name,
      date: el.jnDateInput.value,
      title,
      note: el.jnNoteInput.value.trim(),
      rating: Number(el.jnRatingSelect.value) || 5,
      lat: prov.lat,
      lng: prov.lng,
      photoDataUrl: state.pendingJnPhoto
    });
    toggleProvinceStamp(prov.id, "manual", true);
    el.jnTitleInput.value = "";
    el.jnNoteInput.value = "";
    el.jnPhotoInput.value = "";
    state.pendingJnPhoto = "";
    el.jnPhotoPreview.textContent = "Chưa chọn ảnh (tự nén nhẹ lưu IndexedDB trên máy).";
    await renderJournalList();
    showToast(`📔 Đã lưu Nhật ký "${title}" & đóng dấu ${prov.shortName}!`);
  });
  $("btnJnReplay").addEventListener("click", runTravelReplay);
  $("btnJnBackupExport").addEventListener("click", async () => {
    const json = await exportFullVnBackup();
    downloadBlob(`Vietnam-Satellite-Backup-${new Date().toISOString().slice(0, 10)}.vnmap-backup`, json, "application/json;charset=utf-8");
    showToast("⬇ Đã tải tệp sao lưu .vnmap-backup (Nhật ký + Hộ chiếu + CRM)!");
  });
  el.jnBackupImport.addEventListener("change", async (ev) => {
    const f = ev.target.files?.[0];
    if (!f) return;
    try {
      const text = await f.text();
      const r = await importFullVnBackup(text);
      await renderJournalList();
      drawCrmPinsOnMap();
      renderCrmList();
      showToast(`✅ Đã khôi phục ${r.journalCount} nhật ký · ${r.stampsCount} dấu hộ chiếu · ${r.crmCount} điểm CRM!`, 3600);
    } catch (err) {
      showToast(`❌ Lỗi khôi phục: ${err.message || "Tệp không hợp lệ"}`);
    }
    ev.target.value = "";
  });

  // Loupe controls
  document.querySelectorAll("[data-loupe-mode]").forEach((b) => b.addEventListener("click", () => setLoupeMode(b.dataset.loupeMode)));
  $("btnLoupeClose").addEventListener("click", () => toggleLoupe(false));

  // VN-2000 controls
  $("btnVn2kFromCenter").addEventListener("click", () => {
    const c = getCenter();
    el.vn2kLatInput.value = c.lat.toFixed(6);
    el.vn2kLngInput.value = c.lng.toFixed(6);
    const p = findVnProvinceAt(c.lat, c.lng);
    if (p) el.vn2kProvSelect.value = p.id;
    convertWgsToVn2000Ui();
  });
  $("btnVn2kToVn").addEventListener("click", convertWgsToVn2000Ui);
  $("btnVn2kToWgs").addEventListener("click", convertVn2000ToWgsUi);
  $("btnVn2kCopy").addEventListener("click", () => {
    const txt = `WGS84(${el.vn2kLatInput.value}, ${el.vn2kLngInput.value}) | VN2000(X=${el.vn2kXInput.value}, Y=${el.vn2kYInput.value}, KTT=${getCentralMeridianForProvince(el.vn2kProvSelect.value)}°)`;
    navigator.clipboard?.writeText(txt).catch(() => {});
    showToast("📋 Đã sao chép tọa độ WGS-84 & VN-2000!");
  });

  // Cinema controls
  $("btnCinemaExit").addEventListener("click", stopCinemaMode);
  $("btnCinemaNext").addEventListener("click", () => runCinemaStep(state.cinemaIdx + 1));
  el.btnCinemaPause.addEventListener("click", () => {
    state.cinemaPaused = !state.cinemaPaused;
    if (state.cinemaPaused) { clearTimeout(state.cinemaTimer); stopRegionalSpeech(); }
    else runCinemaStep(state.cinemaIdx + 1);
    el.btnCinemaPause.textContent = state.cinemaPaused ? "▶ Tiếp" : "⏸ Dừng";
  });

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
  $("btnNavClear").addEventListener("click", () => { navLayer.clearLayers(); planLayer.clearLayers(); el.navSummary.classList.add("hidden"); el.navElevChart?.classList.add("hidden"); el.navStepsList.classList.add("hidden"); el.btnNavGmap.classList.add("hidden"); });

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
    const vv = window.visualViewport;
    const isMobileViewport = window.innerWidth < 768;
    const isNormalScale = !vv || !vv.scale || Math.abs(vv.scale - 1) < 0.05;
    if (isMobileViewport && isNormalScale && vv && vv.height > 200) {
      document.documentElement.style.setProperty("--app-h", `${Math.round(vv.height)}px`);
    } else {
      document.documentElement.style.setProperty("--app-h", "100dvh");
    }
    const th = $("topHud")?.getBoundingClientRect().height || 92;
    const dh = $("bottomDock")?.getBoundingClientRect().height || 58;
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
initPlannerAndSelectors();
renderAtlasThemeButtons();
initLoupeDrag();
initKeyboardShortcuts();
renderLandmarkDock();
renderPoiButtons();
applyTheme(state.theme);
bindEvents();
vnResponsivePro = initVnResponsivePro({
  appEl: el.app,
  sidebarEl: $("mapSidebar"),
  bottomDockEl: $("bottomDock"),
  getLandmarks: () => VN_LANDMARKS,
  getDockRegion: () => state.dockRegion,
  setDockRegion: (reg) => {
    state.dockRegion = reg;
    document.querySelectorAll("[data-dock-reg]").forEach((b) => b.classList.toggle("active", b.dataset.dockReg === reg));
    renderLandmarkDock();
  },
  getActivePlaceId: () => state.currentPlace?.id || "",
  onSelectLandmark: (lm) => focusLandmark(lm),
  onNavigatePlace: (lm) => {
    togglePanel("navPanel", "btnNavOpen");
    el.navToInput.value = lm.name;
    runRouting();
  },
  onFly3DPlace: (lm) => {
    if (!state.is3D) toggle3D(true);
    flyTo(lm.lat, lm.lng, 14, 60);
  },
  onOpenSearch: () => {
    togglePanel("searchPanel");
    setTimeout(() => el.searchInput?.focus(), 40);
  },
  onQuickSearch: (q) => {
    closePanels();
    $("searchPanel")?.classList.remove("hidden");
    if (el.searchInput) el.searchInput.value = q;
    runSearch();
  },
  onQuickAction: (act) => {
    if (act === "provinces") $("btnProvinces")?.click();
    else if (act === "land") $("btnQuickMeasure")?.click();
    else if (act === "nav") $("btnNavOpen")?.click();
    else if (act === "layers") $("btnLayersOpen")?.click();
    else if (act === "tours") $("btnTours")?.click();
    else if (act === "food") $("btnFood")?.click();
    else if (act === "legacy") $("btnLegacy")?.click();
    else if (act === "atlas") $("btnAtlasOpen")?.click();
    else if (act === "passport") $("btnPassport")?.click();
    else if (act === "hub") $("btnHubOpen")?.click();
  },
  onOpenOverview: () => $("btnOverview")?.click(),
  onToggleTheme: () => applyTheme(state.theme === "light" ? "dark" : "light"),
  onOpenVoice: () => $("btnVoice")?.click(),
  onOpenLayers: () => $("btnLayersOpen")?.click(),
  onZoomIn: () => $("btnZoomIn")?.click(),
  onZoomOut: () => $("btnZoomOut")?.click(),
  onPanMap: (dx, dy) => {
    if (state.is3D && map3d) map3d.panBy([dx, dy], { duration: 240 });
    else if (map2d) map2d.panBy([dx, dy], { animate: true, duration: 0.22 });
  },
  onToggleTour: () => {
    if (state.tourActive) el.btnTourPause?.click();
    else if (VN_TOURS?.[0]) startVnTour(VN_TOURS[0]);
  },
  onMapResize: () => {
    try { map2d?.invalidateSize({ animate: false }); } catch {}
    try { map3d?.resize(); } catch {}
    try { if (windOverlay && state.windOn) windOverlay.resize(); } catch {}
  },
  showToast
});
window.addEventListener("resize", () => { if (windOverlay && state.windOn) windOverlay.resize(); });
document.addEventListener("pointerdown", unlockRegionalAudio, { once: true, passive: true });
document.addEventListener("touchstart", unlockRegionalAudio, { once: true, passive: true });
initAdaptiveHeights();
applyDeepLink();
maybeShowWelcomeOnboarding();
loadGuideAudioManifest().catch(() => {});
trackVnVisit().catch(() => {});
fetchWeatherAt(21.0285, 105.8542).then((w) => {
  if (w) {
    el.weatherLine.textContent = `${w.emoji} ${w.temp}°C · 34 Tỉnh`;
    vnResponsivePro?.syncWeatherText(el.weatherLine.textContent);
  }
});
if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
