import {
  BASEMAPS,
  CAMAU_CORRIDORS,
  CAMAU_OVERVIEW,
  CAMAU_URBAN_RING,
  CATEGORIES,
  LANDMARKS,
  POI_CATEGORIES,
  SPECTRUM_FILTERS,
  WAYBACK_HOTSPOTS,
  describeWeatherCode,
  formatDMS,
  uvLevelText,
  weatherEmoji,
  windDirectionText
} from "./data.js?v=183";
import {
  CAMAU_FOOD_SPOTS,
  CAMAU_MARINE_POINTS,
  FOOD_CATEGORIES,
  ROADSIDE_TYPES,
  buildSosShareText,
  fetchMarineSpotCondition,
  fetchRoadsideServices,
  queryFoodSpots
} from "./camau-food-marine.js?v=170";
import {
  CAMAU_LODGING_SPOTS,
  LODGING_CATEGORIES,
  queryCaMauLodging
} from "./camau-lodging.js?v=176";
import {
  clearGoogleApiKey,
  getAutoGmapLivePref,
  getSavedGoogleApiKey,
  hasGoogleApiKey,
  saveGoogleApiKey,
  searchGooglePlacesApi,
  setAutoGmapLivePref,
  testGooglePlacesApiKey
} from "./gmaps-places-api.js?v=185";
import {
  PASSPORT_ZONES,
  downloadAllGuideVoicesOffline,
  exportPassportPngDataUrl,
  getOfflineVoiceCacheStatus,
  getPassportRank,
  loadPassportState,
  renderQrCardPngDataUrl,
  renderQrToSvg,
  savePassportState,
  searchLegacyToMergedUnits,
  stampPassportForPlace,
  stampPassportZoneDirect
} from "./pro-v17-suite.js?v=170";
import { Satellite3DController } from "./globe3d.js?v=183";
import { createCustomerHeatmapLayer } from "./heatmap.js";
import {
  CRM_LABELS,
  addDaysIso,
  buildCustomersCsv,
  buildCustomersKml,
  buildMultiStopGoogleMapsUrl,
  buildSampleCsvTemplate,
  computeBearingDegrees,
  computeCrmStats,
  fetchOsrmRoadRoute,
  formatMoneyVnd,
  getCrmLabel,
  isDueOrOverdue,
  isOverdueDate,
  normalizeGoogleSheetCsvUrl,
  normalizePhoneForZalo,
  parseCsvCustomers,
  parseGeoJsonOrTakeout,
  parseGoogleMapsInput,
  parseKmlCustomers,
  reverseGeocodeCaMau,
  sortNearestRoute
} from "./crm.js";
import {
  APPS_SCRIPT_TEMPLATE,
  cacheOfflineRegion,
  clearCrmPin,
  getPhotoRecord,
  hasCrmPin,
  processAndWatermarkPhoto,
  pushWebhookSync,
  savePhotoRecord,
  setCrmPin,
  verifyCrmPin
} from "./storage-pro.js";
import {
  ZONE_COLORS,
  computeIsochroneZones,
  computeZoneStats,
  isPointInPolygon,
  printFieldReport
} from "./gis-pro.js";
import {
  CAMAU_CIVIC_PLACES,
  CIVIC_GROUPS,
  fetchOsmCivicExtras,
  getCivicGroup
} from "./civic-layers.js";
import {
  buildSinglePlaceGuideScript,
  buildSouthernTourNarration,
  buildTourCompleteGuideScript,
  computeEtaString,
  computeHeadingDeg,
  fetchTurnByTurnRoutes,
  formatNavDist,
  formatNavDuration,
  getGuideVoiceSummary,
  getTourVoiceRate,
  minDistanceToRouteMeters,
  preloadTourStopAudio,
  releaseNavWakeLock,
  requestNavWakeLock,
  setTourVoiceRate,
  speakTourGuide,
  speakVi,
  stopTourSpeech,
  unlockGuideAudio
} from "./navigation.js?v=170";
import {
  MERGED_UNITS_64,
  MERGED_WARDS,
  PROVINCE_MERGED_INFO,
  buildUnits64GeoJson,
  findMergedUnitAt,
  normalizeVi
} from "./merged-admin.js";
import {
  GM_CATEGORY_GROUPS,
  POI_LAYERS,
  buildGoogleMapsQueryWithFilters,
  buildGoogleMapsSearchEmbedUrl,
  buildGoogleMapsSearchExternalUrl,
  detectPoiLayerIntent,
  discoverAllCategoriesInBounds,
  expandViQueryNorm,
  fetchMultiPoiLayers,
  getPoiLayer,
  normalizePoiLayerIds,
  parseNearbyQuery,
  scoreSearchCandidate,
  searchUniversalOnline
} from "./universal-search.js?v=185";
import {
  DEFAULT_LAYOUT_PREFS,
  LAYOUT_DENSITIES,
  LAYOUT_PRESETS,
  LAYOUT_THEMES,
  QUICK_TOOL_DEFS,
  VoiceSearchController,
  detectDeviceProfile,
  isVoiceSupported,
  loadLayoutPrefs,
  parseVoiceCommandVi,
  saveLayoutPrefs
} from "./voice-layout.js?v=187";
import { initResponsivePro } from "./responsive-pro.js?v=186";
import {
  buildStreetViewEmbedByPano,
  buildStreetViewExternalUrl,
  fetchStreetViewTimeline,
  pickEntryForYear
} from "./streetview-history.js?v=154";
import {
  buildPhotosBackupPayload,
  buildSatellitePreviewUrl,
  deleteTourPhotoRecord,
  estimatePhotosBytes,
  fetchWikiLandmarkMedia,
  generateTourPosterDataUrl,
  getAllTourPhotos,
  getCuratedPhotosForPlace,
  getPlaceCoverPhoto,
  importPhotosBackupJson,
  makePlacePhotoKey,
  processTourPhotoFile,
  saveTourPhotoRecord
} from "./tour-gallery.js?v=175";
import {
  fetchTrafficReport,
  formatCompactCount,
  trackFeatureUse,
  trackVisit
} from "./analytics.js?v=152";
import {
  TOUR_PRESETS,
  TOUR_VEHICLES,
  computeTourSchedule,
  createEmptyCustomTour,
  decodeTourSharePayload,
  deleteSavedTour,
  encodeTourSharePayload,
  getTourCatalog,
  loadSavedTours,
  matchPresetByVoice,
  optimizeTourStopsOrder,
  resolvePresetTour,
  saveTourToStorage,
  stopFromPlace
} from "./tours.js?v=174";
import {
  fetchAreaHighlightsOnline,
  getAreaHighlightsOffline,
  mergeAreaHighlights
} from "./area-highlights.js?v=174";
import {
  buildUnitTooltipHtml,
  fetchUnitHamletsOnline,
  getUnitBoldColor,
  getUnitMergeInfo
} from "./unit-details.js";

const STORAGE_KEYS = {
  basemap: "camau_sat_basemap_v4",
  filter: "camau_sat_filter_v4",
  pins: "camau_sat_pins_v1",
  shapes: "camau_sat_shapes_v3",
  customers: "camau_sat_customers_v4",
  sheetUrl: "camau_sat_sheet_url_v4",
  webhookUrl: "camau_sat_webhook_url_v6",
  zones: "camau_sat_zones_v6",
  civicLayers: "camau_sat_civic_layers_v6",
  poiLayers: "camau_sat_poi_layers_v10",
  autoScanPoi: "camau_sat_autoscan_v11",
  recentPlaces: "camau_sat_recent_v9"
};

const state = {
  basemapId: localStorage.getItem(STORAGE_KEYS.basemap) || "hybrid",
  compareBasemapId: "esri",
  filterId: localStorage.getItem(STORAGE_KEYS.filter) || "normal",
  categoryId: "all",
  showMarkers: true,
  showCustomers: true,
  showZones: true,
  showHeatmap: false,
  showCrosshair: true,
  showSavedShapes: true,
  showWardBounds: false,
  units64Filter: "all",
  showCorridors: false,
  activeLandmarkId: "overview",
  cleanView: false,
  is3D: false,
  isTwin3D: false,
  twin3dLoaded: false,
  twin3dReady: false,
  twin3dLastCamera: null,
  style3D: "hybrid3d",
  cssTiltFallback: false,
  tourActive: false,
  tourPaused: false,
  tourIndex: 0,
  tourTimer: null,
  tourTab: "presets",
  tourDraft: null,
  tourSavedList: [],
  tourCatalogOpen: false,
  tourRoadCoords: null,
  tourRoadDistM: null,
  tourRoadDurSec: null,
  tourPlayingStops: null,
  tourVoiceEnabled: true,
  tourDwellSec: 6,
  tourPhotos: [],
  tourPhotoFilter: "all",
  tourPhotoMapOn: false,
  tourPhotoUploadTarget: null,
  cinemaItems: [],
  cinemaIdx: 0,
  cinemaZoomed: false,
  cinemaTimer: null,
  swipeActive: false,
  swipeRatio: 0.5,
  measureActive: false,
  measureMode: "distance",
  measurePoints: [],
  radiusKm: 3,
  radiusCenter: null,
  radarActive: false,
  radarPlaying: true,
  radarFrames: [],
  radarHost: "",
  radarIndex: 0,
  radarTimer: null,
  poiActive: false,
  poiCategoryId: null,
  poiItems: [],
  poiColor: "#38bdf8",
  pickingForCrm: false,
  pickTarget: null, // null | "crm" | "navA" | "navB"
  navOrigin: null,
  navDestination: null,
  navMode: "moto",
  navRoutes: [],
  navSelectedIdx: 0,
  navVoiceOn: true,
  navLiveActive: false,
  navWatchId: null,
  navDemoTimer: null,
  navCurrentStepIdx: 0,
  navSuggestField: null,
  drawingZone: false,
  zoneDraftPoints: [],
  selectedZoneColor: ZONE_COLORS[0].color,
  crmFilterLabel: "all",
  crmFilterZoneId: null,
  crmEditingId: null,
  crmFormLatLng: null,
  crmUnlocked: !hasCrmPin(),
  pinLockMode: "unlock", // unlock | setup
  pinLockNextAction: null,
  actionSheetCoords: null,
  actionSheetAddr: "",
  activeRoute: null,
  routeFlyActive: false,
  routeFlyIdx: 0,
  routeFlyTimer: null,
  checkinCustomerId: null,
  pendingCheckinPhotoUrl: null,
  userPins: loadJsonArray(STORAGE_KEYS.pins),
  savedShapes: loadJsonArray(STORAGE_KEYS.shapes),
  customers: loadJsonArray(STORAGE_KEYS.customers),
  zones: loadJsonArray(STORAGE_KEYS.zones),
  activeCivicGroups: loadJsonArray(STORAGE_KEYS.civicLayers),
  activePoiLayers: normalizePoiLayerIds(loadJsonArray(STORAGE_KEYS.poiLayers)),
  discoveredPoiItems: [],
  discoveredCounts: {},
  lastPoiScanCenter: null,
  autoScanPoi: localStorage.getItem(STORAGE_KEYS.autoScanPoi) === "1",
  layoutPrefs: loadLayoutPrefs(),
  userGpsPos: null,
  civicOsmExtras: [],
  recentPlaces: loadJsonArray(STORAGE_KEYS.recentPlaces),
  areaExploreActive: false,
  areaExploreCenter: null,
  areaExploreName: "",
  areaExploreUnit: null,
  areaExploreFilter: "all",
  areaExploreItems: [],
  areaExplorePinned: false,
  areaExploreLoadingOsm: false,
  areaExploreReqId: 0,
  selectedUnitNo: null,
  svActive: false,
  svSplit: true,
  svTarget: null,
  svTimeline: [],
  svSelectedPano: null,
  svPreferredYear: null,
  svReqId: 0,
  svStreetAddress: "",
  gpsWatchId: null,
  gpsLiveTracking: false,
  flightHudOpen: false,
  flightRunning: false,
  flightMode: "glide",
  flightSpeedMult: 1,
  flightAltMeters: 350,
  flightAltUnit: "m",
  flightPitch: 28,
  gmActive: false,
  gmSplit: true,
  gmQuery: "tạp hóa",
  gmCoords: null,
  gmActiveGroup: "all",
  gmModOpenNow: false,
  gmModTopRated: false,
  searchModNearby: false,
  searchModOpenNow: false,
  searchModTopRated: false,
  searchActiveGroup: "all"
};

const el = {
  app: document.getElementById("app"),
  mapSidebar: document.getElementById("mapSidebar"),
  mapStage: document.getElementById("mapStage"),
  map: document.getElementById("map"),
  map3d: document.getElementById("map3d"),
  crosshair: document.getElementById("crosshair"),
  pickBanner: document.getElementById("pickBanner"),
  pickBannerText: document.getElementById("pickBannerText"),
  btnCancelPick: document.getElementById("btnCancelPick"),
  navLiveBanner: document.getElementById("navLiveBanner"),
  navLiveIcon: document.getElementById("navLiveIcon"),
  navLiveDist: document.getElementById("navLiveDist"),
  navLiveInstruction: document.getElementById("navLiveInstruction"),
  navLiveNext: document.getElementById("navLiveNext"),
  btnNavVoice: document.getElementById("btnNavVoice"),
  navLiveFooter: document.getElementById("navLiveFooter"),
  navLiveRemTime: document.getElementById("navLiveRemTime"),
  navSpeedBadge: document.getElementById("navSpeedBadge"),
  navLiveRemMeta: document.getElementById("navLiveRemMeta"),
  btnNavRecenter: document.getElementById("btnNavRecenter"),
  btnNavStop: document.getElementById("btnNavStop"),
  btnNav: document.getElementById("btnNav"),
  navPanel: document.getElementById("navPanel"),
  btnCloseNav: document.getElementById("btnCloseNav"),
  navFromInput: document.getElementById("navFromInput"),
  navToInput: document.getElementById("navToInput"),
  btnNavVoiceTo: document.getElementById("btnNavVoiceTo"),
  btnNavUseGps: document.getElementById("btnNavUseGps"),
  btnNavPickA: document.getElementById("btnNavPickA"),
  btnNavPickB: document.getElementById("btnNavPickB"),
  btnNavSwap: document.getElementById("btnNavSwap"),
  navSuggestBox: document.getElementById("navSuggestBox"),
  navRecentRow: document.getElementById("navRecentRow"),
  btnNavCalc: document.getElementById("btnNavCalc"),
  navRoutesBox: document.getElementById("navRoutesBox"),
  navRoutesList: document.getElementById("navRoutesList"),
  btnNavStartGps: document.getElementById("btnNavStartGps"),
  btnNavDemoDrive: document.getElementById("btnNavDemoDrive"),
  btnNavOpenExternal: document.getElementById("btnNavOpenExternal"),
  btnNavClear: document.getElementById("btnNavClear"),
  navStepsList: document.getElementById("navStepsList"),
  btnActNavTo: document.getElementById("btnActNavTo"),
  btnActStreetView: document.getElementById("btnActStreetView"),
  btnStreetView: document.getElementById("btnStreetView"),
  btnQuickGps: document.getElementById("btnQuickGps"),
  btnFlightSim: document.getElementById("btnFlightSim"),
  btnOpenFlightFrom3D: document.getElementById("btnOpenFlightFrom3D"),
  flightReticle: document.getElementById("flightReticle"),
  flightHud: document.getElementById("flightHud"),
  flAltVal: document.getElementById("flAltVal"),
  flPitchVal: document.getElementById("flPitchVal"),
  flSpeedVal: document.getElementById("flSpeedVal"),
  flUnitName: document.getElementById("flUnitName"),
  btnCloseFlight: document.getElementById("btnCloseFlight"),
  flAltSlider: document.getElementById("flAltSlider"),
  flAltInput: document.getElementById("flAltInput"),
  btnFlAltApply: document.getElementById("btnFlAltApply"),
  btnFlAltDown: document.getElementById("btnFlAltDown"),
  btnFlAltUp: document.getElementById("btnFlAltUp"),
  btnFlPlayToggle: document.getElementById("btnFlPlayToggle"),
  btnFlSteerLeft: document.getElementById("btnFlSteerLeft"),
  btnFlSteerRight: document.getElementById("btnFlSteerRight"),
  btnFlSpeed: document.getElementById("btnFlSpeed"),
  btnFlNorth: document.getElementById("btnFlNorth"),
  btnPoiGoogleMaps: document.getElementById("btnPoiGoogleMaps"),
  gmapPlacesPanel: document.getElementById("gmapPlacesPanel"),
  gmPlaceTitle: document.getElementById("gmPlaceTitle"),
  gmPlaceCoord: document.getElementById("gmPlaceCoord"),
  btnGmMyLocation: document.getElementById("btnGmMyLocation"),
  btnGmSplitToggle: document.getElementById("btnGmSplitToggle"),
  btnGmOpenExternal: document.getElementById("btnGmOpenExternal"),
  btnCloseGm: document.getElementById("btnCloseGm"),
  gmSplitHint: document.getElementById("gmSplitHint"),
  gmGroupTabs: document.getElementById("gmGroupTabs"),
  gmQuickRow: document.getElementById("gmQuickRow"),
  gmLoadingMask: document.getElementById("gmLoadingMask"),
  gmapPlacesFrame: document.getElementById("gmapPlacesFrame"),
  streetViewPanel: document.getElementById("streetViewPanel"),
  svPlaceTitle: document.getElementById("svPlaceTitle"),
  svPlaceCoord: document.getElementById("svPlaceCoord"),
  btnSvMyLocation: document.getElementById("btnSvMyLocation"),
  btnSvSplitToggle: document.getElementById("btnSvSplitToggle"),
  btnSvNavTo: document.getElementById("btnSvNavTo"),
  btnSvOpenGmap: document.getElementById("btnSvOpenGmap"),
  btnCloseSv: document.getElementById("btnCloseSv"),
  svSplitHint: document.getElementById("svSplitHint"),
  svTimelineBar: document.getElementById("svTimelineBar"),
  svYearChips: document.getElementById("svYearChips"),
  btnSvCompareYear: document.getElementById("btnSvCompareYear"),
  svLoadingMask: document.getElementById("svLoadingMask"),
  streetViewFrame: document.getElementById("streetViewFrame"),
  gpsPermBanner: document.getElementById("gpsPermBanner"),
  gpsPermMsg: document.getElementById("gpsPermMsg"),
  gpsPermSteps: document.getElementById("gpsPermSteps"),
  btnCloseGpsPerm: document.getElementById("btnCloseGpsPerm"),
  btnRetryGps: document.getElementById("btnRetryGps"),
  btnPickMyGps: document.getElementById("btnPickMyGps"),
  btnIpLocateGps: document.getElementById("btnIpLocateGps"),
  btnOpenHttpsGps: document.getElementById("btnOpenHttpsGps"),
  zoneDrawBanner: document.getElementById("zoneDrawBanner"),
  zoneDrawCount: document.getElementById("zoneDrawCount"),
  btnCancelZoneDraw: document.getElementById("btnCancelZoneDraw"),
  btnUndoZonePt: document.getElementById("btnUndoZonePt"),
  btnFinishZoneDraw: document.getElementById("btnFinishZoneDraw"),
  mapActionSheet: document.getElementById("mapActionSheet"),
  actionSheetAddr: document.getElementById("actionSheetAddr"),
  actionSheetCoords: document.getElementById("actionSheetCoords"),
  btnCloseActionSheet: document.getElementById("btnCloseActionSheet"),
  btnActAddCustomer: document.getElementById("btnActAddCustomer"),
  btnActPin: document.getElementById("btnActPin"),
  btnActFly3D: document.getElementById("btnActFly3D"),
  btnActTwin3d: document.getElementById("btnActTwin3d"),
  routeFlyBar: document.getElementById("routeFlyBar"),
  routeFlyStatus: document.getElementById("routeFlyStatus"),
  routeFlySub: document.getElementById("routeFlySub"),
  btnStopRouteFly: document.getElementById("btnStopRouteFly"),
  btnRouteFlyNext: document.getElementById("btnRouteFlyNext"),
  btnWeather: document.getElementById("btnWeather"),
  weatherLine: document.getElementById("weatherLine"),
  weatherPanel: document.getElementById("weatherPanel"),
  btnCloseWeather: document.getElementById("btnCloseWeather"),
  wEmoji: document.getElementById("wEmoji"),
  wTemp: document.getElementById("wTemp"),
  wDesc: document.getElementById("wDesc"),
  wSunrise: document.getElementById("wSunrise"),
  wSunset: document.getElementById("wSunset"),
  wFeels: document.getElementById("wFeels"),
  wHumidity: document.getElementById("wHumidity"),
  wWind: document.getElementById("wWind"),
  wUv: document.getElementById("wUv"),
  hourlyStrip: document.getElementById("hourlyStrip"),
  btn3D: document.getElementById("btn3D"),
  btn3dTwin: document.getElementById("btn3dTwin"),
  btnSearch: document.getElementById("btnSearch"),
  btnVoiceSearch: document.getElementById("btnVoiceSearch"),
  btnLayers: document.getElementById("btnLayers"),
  btnCustomize: document.getElementById("btnCustomize"),
  btnThemeToggle: document.getElementById("btnThemeToggle"),
  btnTourStudio: document.getElementById("btnTourStudio"),
  tourPanel: document.getElementById("tourPanel"),
  btnCloseTour: document.getElementById("btnCloseTour"),
  btnTourClearMap: document.getElementById("btnTourClearMap"),
  tourBuilderCount: document.getElementById("tourBuilderCount"),
  tourPhotoCount: document.getElementById("tourPhotoCount"),
  tourSavedCount: document.getElementById("tourSavedCount"),
  tourPresetsPane: document.getElementById("tourPresetsPane"),
  tourBuilderPane: document.getElementById("tourBuilderPane"),
  tourPhotosPane: document.getElementById("tourPhotosPane"),
  tourSavedPane: document.getElementById("tourSavedPane"),
  tourPresetsList: document.getElementById("tourPresetsList"),
  tourNameInput: document.getElementById("tourNameInput"),
  btnTourNewEmpty: document.getElementById("btnTourNewEmpty"),
  tourStartTimeInput: document.getElementById("tourStartTimeInput"),
  tourVehicleSelect: document.getElementById("tourVehicleSelect"),
  tourDwellSelect: document.getElementById("tourDwellSelect"),
  chkTourVoice: document.getElementById("chkTourVoice"),
  tkStops: document.getElementById("tkStops"),
  tkDist: document.getElementById("tkDist"),
  tkTime: document.getElementById("tkTime"),
  tkCost: document.getElementById("tkCost"),
  btnTourToggleCatalog: document.getElementById("btnTourToggleCatalog"),
  btnTourPickMap: document.getElementById("btnTourPickMap"),
  btnTourOptimize: document.getElementById("btnTourOptimize"),
  btnTourDrawRoad: document.getElementById("btnTourDrawRoad"),
  tourCatalogBox: document.getElementById("tourCatalogBox"),
  tourCatalogSearch: document.getElementById("tourCatalogSearch"),
  btnCloseTourCatalog: document.getElementById("btnCloseTourCatalog"),
  tourCatalogList: document.getElementById("tourCatalogList"),
  tourStopsList: document.getElementById("tourStopsList"),
  btnTourPlayStart: document.getElementById("btnTourPlayStart"),
  btnTourFly3D: document.getElementById("btnTourFly3D"),
  btnTourSave: document.getElementById("btnTourSave"),
  btnTourPoster: document.getElementById("btnTourPoster"),
  btnTourShare: document.getElementById("btnTourShare"),
  btnTourGmaps: document.getElementById("btnTourGmaps"),
  tourPhotoStatsLine: document.getElementById("tourPhotoStatsLine"),
  chkTourPhotoWm: document.getElementById("chkTourPhotoWm"),
  btnTourAddPhoto: document.getElementById("btnTourAddPhoto"),
  btnTourSlideshow: document.getElementById("btnTourSlideshow"),
  btnTourPhotoMap: document.getElementById("btnTourPhotoMap"),
  btnTourPosterFromVault: document.getElementById("btnTourPosterFromVault"),
  btnTourPhotoExport: document.getElementById("btnTourPhotoExport"),
  btnTourPhotoImport: document.getElementById("btnTourPhotoImport"),
  tourPhotoFileInput: document.getElementById("tourPhotoFileInput"),
  tourPhotoImportInput: document.getElementById("tourPhotoImportInput"),
  tourPhotoGrid: document.getElementById("tourPhotoGrid"),
  detailCoverWrap: document.getElementById("detailCoverWrap"),
  detailCoverImg: document.getElementById("detailCoverImg"),
  detailCoverBadge: document.getElementById("detailCoverBadge"),
  btnDetailAddPhoto: document.getElementById("btnDetailAddPhoto"),
  tourCinemaModal: document.getElementById("tourCinemaModal"),
  cinemaCounter: document.getElementById("cinemaCounter"),
  cinemaSourceBadge: document.getElementById("cinemaSourceBadge"),
  btnCinemaSlide: document.getElementById("btnCinemaSlide"),
  btnCinemaZoom: document.getElementById("btnCinemaZoom"),
  btnCloseCinema: document.getElementById("btnCloseCinema"),
  cinemaStage: document.getElementById("cinemaStage"),
  cinemaImg: document.getElementById("cinemaImg"),
  btnCinemaPrev: document.getElementById("btnCinemaPrev"),
  btnCinemaNext: document.getElementById("btnCinemaNext"),
  cinemaTitle: document.getElementById("cinemaTitle"),
  cinemaSub: document.getElementById("cinemaSub"),
  btnCinemaNav: document.getElementById("btnCinemaNav"),
  btnCinemaSv: document.getElementById("btnCinemaSv"),
  btnCinemaDownload: document.getElementById("btnCinemaDownload"),
  btnCinemaDelete: document.getElementById("btnCinemaDelete"),
  tourSavedList: document.getElementById("tourSavedList"),
  tourPlayBar: document.getElementById("tourPlayBar"),
  tourPlayProgress: document.getElementById("tourPlayProgress"),
  tourPlayThumb: document.getElementById("tourPlayThumb"),
  tourPlayStopName: document.getElementById("tourPlayStopName"),
  tourPlaySub: document.getElementById("tourPlaySub"),
  tourPlayScript: document.getElementById("tourPlayScript"),
  btnTourPlayPrev: document.getElementById("btnTourPlayPrev"),
  btnTourPlayPause: document.getElementById("btnTourPlayPause"),
  btnTourPlayNext: document.getElementById("btnTourPlayNext"),
  btnTourPlayVoice: document.getElementById("btnTourPlayVoice"),
  btnTourPlayReplayVoice: document.getElementById("btnTourPlayReplayVoice"),
  tourVoiceSelect: document.getElementById("tourVoiceSelect"),
  btnTourVoiceTest: document.getElementById("btnTourVoiceTest"),
  btnDetailNarrate: document.getElementById("btnDetailNarrate"),
  btnTourPlaySv: document.getElementById("btnTourPlaySv"),
  btnTourPlay3D: document.getElementById("btnTourPlay3D"),
  btnTourPlayStop: document.getElementById("btnTourPlayStop"),
  tourCompleteModal: document.getElementById("tourCompleteModal"),
  tourCompleteSummary: document.getElementById("tourCompleteSummary"),
  tourCompleteSuggestions: document.getElementById("tourCompleteSuggestions"),
  btnCloseTourComplete: document.getElementById("btnCloseTourComplete"),
  btnTcBrowseAll: document.getElementById("btnTcBrowseAll"),
  btnTcReplay: document.getElementById("btnTcReplay"),
  btnTcPoster: document.getElementById("btnTcPoster"),
  btnTcLater: document.getElementById("btnTcLater"),
  btnWelcomeInfo: document.getElementById("btnWelcomeInfo"),
  welcomeModal: document.getElementById("welcomeModal"),
  btnCloseWelcome: document.getElementById("btnCloseWelcome"),
  btnWelcomeVoice: document.getElementById("btnWelcomeVoice"),
  btnWelcomeTour: document.getElementById("btnWelcomeTour"),
  btnWelcomeStart: document.getElementById("btnWelcomeStart"),
  chkWelcomeSkip: document.getElementById("chkWelcomeSkip"),
  voiceOfflineStatus: document.getElementById("voiceOfflineStatus"),
  voiceOfflineTrack: document.getElementById("voiceOfflineTrack"),
  voiceOfflineFill: document.getElementById("voiceOfflineFill"),
  btnDownloadOfflineVoices: document.getElementById("btnDownloadOfflineVoices"),
  btnDetailQr: document.getElementById("btnDetailQr"),
  swipeWaybackBar: document.getElementById("swipeWaybackBar"),
  btnFoodPanel: document.getElementById("btnFoodPanel"),
  btnMobileHub: document.getElementById("btnMobileHub"),
  mobileHubPanel: document.getElementById("mobileHubPanel"),
  btnCloseMobileHub: document.getElementById("btnCloseMobileHub"),
  foodPanel: document.getElementById("foodPanel"),
  btnCloseFood: document.getElementById("btnCloseFood"),
  btnFoodPinAll: document.getElementById("btnFoodPinAll"),
  foodSearchInput: document.getElementById("foodSearchInput"),
  foodCatRow: document.getElementById("foodCatRow"),
  foodList: document.getElementById("foodList"),
  btnLodgingPanel: document.getElementById("btnLodgingPanel"),
  chkLodgingLayer: document.getElementById("chkLodgingLayer"),
  btnLayersOpenLodging: document.getElementById("btnLayersOpenLodging"),
  btnLayersGmapsKey: document.getElementById("btnLayersGmapsKey"),
  lodgingPanel: document.getElementById("lodgingPanel"),
  btnCloseLodging: document.getElementById("btnCloseLodging"),
  btnLodgingPinAll: document.getElementById("btnLodgingPinAll"),
  btnLodgingGmap: document.getElementById("btnLodgingGmap"),
  btnLodgingKey: document.getElementById("btnLodgingKey"),
  btnLodgingGpsLive: document.getElementById("btnLodgingGpsLive"),
  lodgingLivePane: document.getElementById("lodgingLivePane"),
  lodgingSavedPane: document.getElementById("lodgingSavedPane"),
  lodgingApiStatus: document.getElementById("lodgingApiStatus"),
  lodgingGmapWrap: document.getElementById("lodgingGmapWrap"),
  lodgingGmapFrame: document.getElementById("lodgingGmapFrame"),
  lodgingApiList: document.getElementById("lodgingApiList"),
  lodgingSearchInput: document.getElementById("lodgingSearchInput"),
  lodgingCatRow: document.getElementById("lodgingCatRow"),
  lodgingList: document.getElementById("lodgingList"),
  btnOpenGmapsKey: document.getElementById("btnOpenGmapsKey"),
  btnGmKeySetup: document.getElementById("btnGmKeySetup"),
  gmapsKeyModal: document.getElementById("gmapsKeyModal"),
  btnCloseGmapsKey: document.getElementById("btnCloseGmapsKey"),
  gmapsKeyStatusBadge: document.getElementById("gmapsKeyStatusBadge"),
  chkAutoGmapLive: document.getElementById("chkAutoGmapLive"),
  gmapsKeyInput: document.getElementById("gmapsKeyInput"),
  btnTestGmapsKey: document.getElementById("btnTestGmapsKey"),
  btnSaveGmapsKey: document.getElementById("btnSaveGmapsKey"),
  btnClearGmapsKey: document.getElementById("btnClearGmapsKey"),
  gmapsKeyTestOut: document.getElementById("gmapsKeyTestOut"),
  btnLegacyPanel: document.getElementById("btnLegacyPanel"),
  legacyPanel: document.getElementById("legacyPanel"),
  btnCloseLegacy: document.getElementById("btnCloseLegacy"),
  legacySearchInput: document.getElementById("legacySearchInput"),
  legacyResultList: document.getElementById("legacyResultList"),
  btnMarinePanel: document.getElementById("btnMarinePanel"),
  marinePanel: document.getElementById("marinePanel"),
  btnCloseMarine: document.getElementById("btnCloseMarine"),
  marineSpotTabs: document.getElementById("marineSpotTabs"),
  marineBody: document.getElementById("marineBody"),
  btnSosPanel: document.getElementById("btnSosPanel"),
  sosPanel: document.getElementById("sosPanel"),
  btnCloseSos: document.getElementById("btnCloseSos"),
  btnSosShareGps: document.getElementById("btnSosShareGps"),
  sosTypeRow: document.getElementById("sosTypeRow"),
  sosResultList: document.getElementById("sosResultList"),
  btnPassportPanel: document.getElementById("btnPassportPanel"),
  passportPanel: document.getElementById("passportPanel"),
  btnClosePassport: document.getElementById("btnClosePassport"),
  passportRankTitle: document.getElementById("passportRankTitle"),
  passportRankSub: document.getElementById("passportRankSub"),
  passportNameInput: document.getElementById("passportNameInput"),
  btnExportPassport: document.getElementById("btnExportPassport"),
  passportZoneList: document.getElementById("passportZoneList"),
  btnQrShare: document.getElementById("btnQrShare"),
  qrModal: document.getElementById("qrModal"),
  qrModalTitle: document.getElementById("qrModalTitle"),
  qrModalSub: document.getElementById("qrModalSub"),
  qrSvgWrap: document.getElementById("qrSvgWrap"),
  btnCloseQrModal: document.getElementById("btnCloseQrModal"),
  btnQrModeCenter: document.getElementById("btnQrModeCenter"),
  btnQrModeTour: document.getElementById("btnQrModeTour"),
  btnQrDownloadPng: document.getElementById("btnQrDownloadPng"),
  btnQrCopyUrl: document.getElementById("btnQrCopyUrl"),
  btnDetailAddToTour: document.getElementById("btnDetailAddToTour"),
  btnTrafficStats: document.getElementById("btnTrafficStats"),
  trafficBadge: document.getElementById("trafficBadge"),
  trafficModal: document.getElementById("trafficModal"),
  btnRefreshTraffic: document.getElementById("btnRefreshTraffic"),
  btnCloseTrafficModal: document.getElementById("btnCloseTrafficModal"),
  trafficStatusMeta: document.getElementById("trafficStatusMeta"),
  trKpiTotal: document.getElementById("trKpiTotal"),
  trKpiToday: document.getElementById("trKpiToday"),
  trKpiUnique: document.getElementById("trKpiUnique"),
  trKpiMobile: document.getElementById("trKpiMobile"),
  trPeriodSum: document.getElementById("trPeriodSum"),
  trafficBars7d: document.getElementById("trafficBars7d"),
  trMyRegion: document.getElementById("trMyRegion"),
  trafficProvList: document.getElementById("trafficProvList"),
  trafficFeatList: document.getElementById("trafficFeatList"),
  quickToolsRow: document.getElementById("quickToolsRow"),
  voiceOverlay: document.getElementById("voiceOverlay"),
  voiceStatusTitle: document.getElementById("voiceStatusTitle"),
  voiceLiveTranscript: document.getElementById("voiceLiveTranscript"),
  btnStopVoice: document.getElementById("btnStopVoice"),
  layoutPanel: document.getElementById("layoutPanel"),
  layoutDeviceBadge: document.getElementById("layoutDeviceBadge"),
  layoutDensityGrid: document.getElementById("layoutDensityGrid"),
  btnCloseLayout: document.getElementById("btnCloseLayout"),
  btnResetLayoutPrefs: document.getElementById("btnResetLayoutPrefs"),
  layoutThemeGrid: document.getElementById("layoutThemeGrid"),
  layoutPresetGrid: document.getElementById("layoutPresetGrid"),
  chkAutoNearbyStart: document.getElementById("chkAutoNearbyStart"),
  chkShowBottomDock: document.getElementById("chkShowBottomDock"),
  chkShowTelemetry: document.getElementById("chkShowTelemetry"),
  layoutToolsToggleRow: document.getElementById("layoutToolsToggleRow"),
  btnCivic: document.getElementById("btnCivic"),
  civicCountBadge: document.getElementById("civicCountBadge"),
  civicPanel: document.getElementById("civicPanel"),
  btnCloseCivic: document.getElementById("btnCloseCivic"),
  civicToggleGrid: document.getElementById("civicToggleGrid"),
  btnCivicAllOn: document.getElementById("btnCivicAllOn"),
  btnCivicAllOff: document.getElementById("btnCivicAllOff"),
  btnCivicScanOsm: document.getElementById("btnCivicScanOsm"),
  civicNearbyList: document.getElementById("civicNearbyList"),
  layersCivicQuickRow: document.getElementById("layersCivicQuickRow"),
  btnCrm: document.getElementById("btnCrm"),
  crmLockIcon: document.getElementById("crmLockIcon"),
  crmCountBadge: document.getElementById("crmCountBadge"),
  crmDuePill: document.getElementById("crmDuePill"),
  crmPanel: document.getElementById("crmPanel"),
  btnPinSecurity: document.getElementById("btnPinSecurity"),
  btnCloseCrm: document.getElementById("btnCloseCrm"),
  crmTabCount: document.getElementById("crmTabCount"),
  crmListPane: document.getElementById("crmListPane"),
  crmFormPane: document.getElementById("crmFormPane"),
  crmZonesPane: document.getElementById("crmZonesPane"),
  crmStatsPane: document.getElementById("crmStatsPane"),
  crmImportPane: document.getElementById("crmImportPane"),
  crmSearchInput: document.getElementById("crmSearchInput"),
  crmLabelFilterRow: document.getElementById("crmLabelFilterRow"),
  crmZoneFilterBadge: document.getElementById("crmZoneFilterBadge"),
  crmZoneFilterText: document.getElementById("crmZoneFilterText"),
  btnClearZoneFilter: document.getElementById("btnClearZoneFilter"),
  btnCrmRoute: document.getElementById("btnCrmRoute"),
  btnCrmFly3DRoute: document.getElementById("btnCrmFly3DRoute"),
  btnCrmRouteGmaps: document.getElementById("btnCrmRouteGmaps"),
  btnCrmHeatmap: document.getElementById("btnCrmHeatmap"),
  btnCrmClearRoute: document.getElementById("btnCrmClearRoute"),
  crmList: document.getElementById("crmList"),
  crmGmapInput: document.getElementById("crmGmapInput"),
  btnParseGmap: document.getElementById("btnParseGmap"),
  crmCoordPreview: document.getElementById("crmCoordPreview"),
  btnPickOnMap: document.getElementById("btnPickOnMap"),
  btnUseCenterForCrm: document.getElementById("btnUseCenterForCrm"),
  crmName: document.getElementById("crmName"),
  crmPhone: document.getElementById("crmPhone"),
  crmLabelSelect: document.getElementById("crmLabelSelect"),
  crmAddress: document.getElementById("crmAddress"),
  btnAutoAddr: document.getElementById("btnAutoAddr"),
  crmNextVisit: document.getElementById("crmNextVisit"),
  crmNote: document.getElementById("crmNote"),
  btnResetCustomerForm: document.getElementById("btnResetCustomerForm"),
  btnSaveCustomer: document.getElementById("btnSaveCustomer"),
  btnRunIsochrone: document.getElementById("btnRunIsochrone"),
  btnClearIsochrone: document.getElementById("btnClearIsochrone"),
  isoResultSummary: document.getElementById("isoResultSummary"),
  zoneCountLabel: document.getElementById("zoneCountLabel"),
  btnStartZoneDraw: document.getElementById("btnStartZoneDraw"),
  zonesList: document.getElementById("zonesList"),
  stTotal: document.getElementById("stTotal"),
  stDue: document.getElementById("stDue"),
  stCheckins: document.getElementById("stCheckins"),
  stRevenue: document.getElementById("stRevenue"),
  crmLabelBars: document.getElementById("crmLabelBars"),
  btnPrintReport: document.getElementById("btnPrintReport"),
  btnToggleHeatFromStats: document.getElementById("btnToggleHeatFromStats"),
  crmWebhookInput: document.getElementById("crmWebhookInput"),
  btnSaveWebhook: document.getElementById("btnSaveWebhook"),
  btnCopyAppsScript: document.getElementById("btnCopyAppsScript"),
  webhookStatusTxt: document.getElementById("webhookStatusTxt"),
  crmFileInput: document.getElementById("crmFileInput"),
  btnPickCrmFile: document.getElementById("btnPickCrmFile"),
  btnDownloadSampleCsv: document.getElementById("btnDownloadSampleCsv"),
  crmSheetUrlInput: document.getElementById("crmSheetUrlInput"),
  btnSyncSheet: document.getElementById("btnSyncSheet"),
  btnExportCrmKml: document.getElementById("btnExportCrmKml"),
  btnExportCrmCsv: document.getElementById("btnExportCrmCsv"),
  btnExportCrmGeo: document.getElementById("btnExportCrmGeo"),
  btnCacheOffline: document.getElementById("btnCacheOffline"),
  offlineCacheProgress: document.getElementById("offlineCacheProgress"),
  btnRadar: document.getElementById("btnRadar"),
  btnPoi: document.getElementById("btnPoi"),
  poiCountBadge: document.getElementById("poiCountBadge"),
  btnScanThisArea: document.getElementById("btnScanThisArea"),
  btnDiscoverArea: document.getElementById("btnDiscoverArea"),
  btnPoiRefresh: document.getElementById("btnPoiRefresh"),
  btnPoiClearAll: document.getElementById("btnPoiClearAll"),
  btnSwipe: document.getElementById("btnSwipe"),
  btnWardBounds: document.getElementById("btnWardBounds"),
  units64Panel: document.getElementById("units64Panel"),
  btnCloseUnits64: document.getElementById("btnCloseUnits64"),
  units64SearchInput: document.getElementById("units64SearchInput"),
  btnToggleWardLayerPanel: document.getElementById("btnToggleWardLayerPanel"),
  btnFitAllCaMau: document.getElementById("btnFitAllCaMau"),
  units64List: document.getElementById("units64List"),
  btnCorridors: document.getElementById("btnCorridors"),
  btnShare: document.getElementById("btnShare"),
  btnPinCenter: document.getElementById("btnPinCenter"),
  btnInstallPwa: document.getElementById("btnInstallPwa"),
  controls3D: document.getElementById("controls3D"),
  btnOpenTwin3dFrom3D: document.getElementById("btnOpenTwin3dFrom3D"),
  twin3dOverlay: document.getElementById("twin3dOverlay"),
  twin3dLoader: document.getElementById("twin3dLoader"),
  twin3dFrame: document.getElementById("twin3dFrame"),
  btnCancelTwin3d: document.getElementById("btnCancelTwin3d"),
  btnCompass: document.getElementById("btnCompass"),
  compassArrow: document.getElementById("compassArrow"),
  bearingReadout: document.getElementById("bearingReadout"),
  pitchSlider: document.getElementById("pitchSlider"),
  pitchReadout: document.getElementById("pitchReadout"),
  solarSlider: document.getElementById("solarSlider"),
  solarReadout: document.getElementById("solarReadout"),
  btnOrbit: document.getElementById("btnOrbit"),
  poiBar: document.getElementById("poiBar"),
  poiStatus: document.getElementById("poiStatus"),
  poiCategoryRow: document.getElementById("poiCategoryRow"),
  poiResultStrip: document.getElementById("poiResultStrip"),
  btnClosePoi: document.getElementById("btnClosePoi"),
  swipeOverlay: document.getElementById("swipeOverlay"),
  swipeHandle: document.getElementById("swipeHandle"),
  swipeLeftLabel: document.getElementById("swipeLeftLabel"),
  swipeRightSelect: document.getElementById("swipeRightSelect"),
  radarBar: document.getElementById("radarBar"),
  radarTimeLabel: document.getElementById("radarTimeLabel"),
  btnCloseRadar: document.getElementById("btnCloseRadar"),
  btnRadarPlay: document.getElementById("btnRadarPlay"),
  radarSlider: document.getElementById("radarSlider"),
  measureBar: document.getElementById("measureBar"),
  btnExitMeasure: document.getElementById("btnExitMeasure"),
  measureLinearPane: document.getElementById("measureLinearPane"),
  measureRadiusPane: document.getElementById("measureRadiusPane"),
  measureValue: document.getElementById("measureValue"),
  radiusValue: document.getElementById("radiusValue"),
  btnUndoMeasure: document.getElementById("btnUndoMeasure"),
  btnSaveShape: document.getElementById("btnSaveShape"),
  btnExportGeoQuick: document.getElementById("btnExportGeoQuick"),
  btnClearMeasure: document.getElementById("btnClearMeasure"),
  btnClearRadius: document.getElementById("btnClearRadius"),
  searchPanel: document.getElementById("searchPanel"),
  searchForm: document.getElementById("searchForm"),
  searchInput: document.getElementById("searchInput"),
  btnSearchVoice: document.getElementById("btnSearchVoice"),
  searchFilterRow: document.getElementById("searchFilterRow"),
  searchGroupTabs: document.getElementById("searchGroupTabs"),
  searchQuickChips: document.getElementById("searchQuickChips"),
  searchIntentBanner: document.getElementById("searchIntentBanner"),
  searchResults: document.getElementById("searchResults"),
  btnCloseSearch: document.getElementById("btnCloseSearch"),
  layersPanel: document.getElementById("layersPanel"),
  btnCloseLayers: document.getElementById("btnCloseLayers"),
  btnLayersResetAux: document.getElementById("btnLayersResetAux"),
  btnLayersDiscover: document.getElementById("btnLayersDiscover"),
  layersPoiFilter: document.getElementById("layersPoiFilter"),
  btnLayersEnableDiscovered: document.getElementById("btnLayersEnableDiscovered"),
  chkAutoScanPoi: document.getElementById("chkAutoScanPoi"),
  layersPoiQuickRow: document.getElementById("layersPoiQuickRow"),
  basemapGrid: document.getElementById("basemapGrid"),
  filterGrid: document.getElementById("filterGrid"),
  chkMarkers: document.getElementById("chkMarkers"),
  chkCustomers: document.getElementById("chkCustomers"),
  chkZones: document.getElementById("chkZones"),
  chkHeatmap: document.getElementById("chkHeatmap"),
  chkRadarLayer: document.getElementById("chkRadarLayer"),
  chkSavedShapes: document.getElementById("chkSavedShapes"),
  chkCrosshair: document.getElementById("chkCrosshair"),
  chkWardBounds: document.getElementById("chkWardBounds"),
  chkCorridors: document.getElementById("chkCorridors"),
  btnZoomIn: document.getElementById("btnZoomIn"),
  btnZoomOut: document.getElementById("btnZoomOut"),
  btnGPS: document.getElementById("btnGPS"),
  btnOverview: document.getElementById("btnOverview"),
  btnTour: document.getElementById("btnTour"),
  tourIconPlay: document.getElementById("tourIconPlay"),
  tourIconPause: document.getElementById("tourIconPause"),
  btnMeasure: document.getElementById("btnMeasure"),
  btnCleanView: document.getElementById("btnCleanView"),
  btnRestoreHud: document.getElementById("btnRestoreHud"),
  detailCard: document.getElementById("detailCard"),
  detailTag: document.getElementById("detailTag"),
  detailTitle: document.getElementById("detailTitle"),
  detailDesc: document.getElementById("detailDesc"),
  detailMergeBox: document.getElementById("detailMergeBox"),
  detailCheckinHistory: document.getElementById("detailCheckinHistory"),
  detailPhotoStrip: document.getElementById("detailPhotoStrip"),
  detailCrmActions: document.getElementById("detailCrmActions"),
  btnDetailCheckin: document.getElementById("btnDetailCheckin"),
  btnDetailCall: document.getElementById("btnDetailCall"),
  btnDetailZalo: document.getElementById("btnDetailZalo"),
  btnDetailEditCrm: document.getElementById("btnDetailEditCrm"),
  btnDetailDeleteCrm: document.getElementById("btnDetailDeleteCrm"),
  detailCoords: document.getElementById("detailCoords"),
  btnCloseDetail: document.getElementById("btnCloseDetail"),
  btnCopyDetailCoord: document.getElementById("btnCopyDetailCoord"),
  btnDetailQuickPhone: document.getElementById("btnDetailQuickPhone"),
  btnDetailSaveAsCrm: document.getElementById("btnDetailSaveAsCrm"),
  btnDetailNavigate: document.getElementById("btnDetailNavigate"),
  btnDetailFly3D: document.getElementById("btnDetailFly3D"),
  btnDetailTwin3d: document.getElementById("btnDetailTwin3d"),
  btnDetailStreetView: document.getElementById("btnDetailStreetView"),
  btnDetailDirections: document.getElementById("btnDetailDirections"),
  btnDetailShare: document.getElementById("btnDetailShare"),
  btnDetailNext: document.getElementById("btnDetailNext"),
  btnCopyCenterCoord: document.getElementById("btnCopyCenterCoord"),
  coordReadout: document.getElementById("coordReadout"),
  altReadout: document.getElementById("altReadout"),
  categoryStrip: document.getElementById("categoryStrip"),
  landmarkStrip: document.getElementById("landmarkStrip"),
  checkinModal: document.getElementById("checkinModal"),
  checkinTargetName: document.getElementById("checkinTargetName"),
  checkinNoteInput: document.getElementById("checkinNoteInput"),
  checkinAmountInput: document.getElementById("checkinAmountInput"),
  checkinPhotoInput: document.getElementById("checkinPhotoInput"),
  btnPickCheckinPhoto: document.getElementById("btnPickCheckinPhoto"),
  btnClearCheckinPhoto: document.getElementById("btnClearCheckinPhoto"),
  checkinPhotoPreview: document.getElementById("checkinPhotoPreview"),
  checkinNextDate: document.getElementById("checkinNextDate"),
  btnCancelCheckin: document.getElementById("btnCancelCheckin"),
  btnConfirmCheckin: document.getElementById("btnConfirmCheckin"),
  zoneModal: document.getElementById("zoneModal"),
  zoneNameInput: document.getElementById("zoneNameInput"),
  zoneColorPicker: document.getElementById("zoneColorPicker"),
  btnCancelZoneModal: document.getElementById("btnCancelZoneModal"),
  btnConfirmSaveZone: document.getElementById("btnConfirmSaveZone"),
  pinLockModal: document.getElementById("pinLockModal"),
  pinLockTitle: document.getElementById("pinLockTitle"),
  pinLockDesc: document.getElementById("pinLockDesc"),
  pinLockInput: document.getElementById("pinLockInput"),
  btnClosePinLock: document.getElementById("btnClosePinLock"),
  btnRemovePinLock: document.getElementById("btnRemovePinLock"),
  btnSubmitPinLock: document.getElementById("btnSubmitPinLock"),
  photoViewerModal: document.getElementById("photoViewerModal"),
  photoViewerImg: document.getElementById("photoViewerImg"),
  btnClosePhotoViewer: document.getElementById("btnClosePhotoViewer"),
  pinModal: document.getElementById("pinModal"),
  pinAddPane: document.getElementById("pinAddPane"),
  pinShapesPane: document.getElementById("pinShapesPane"),
  pinBackupPane: document.getElementById("pinBackupPane"),
  pinModalCoords: document.getElementById("pinModalCoords"),
  pinNameInput: document.getElementById("pinNameInput"),
  btnCopyModalDMS: document.getElementById("btnCopyModalDMS"),
  btnSavePin: document.getElementById("btnSavePin"),
  btnCancelPin: document.getElementById("btnCancelPin"),
  shapeCountTab: document.getElementById("shapeCountTab"),
  savedShapesList: document.getElementById("savedShapesList"),
  pinCountLabel: document.getElementById("pinCountLabel"),
  shapeCountLabel: document.getElementById("shapeCountLabel"),
  crmBackupCount: document.getElementById("crmBackupCount"),
  btnDownloadGeoJson: document.getElementById("btnDownloadGeoJson"),
  pinJsonArea: document.getElementById("pinJsonArea"),
  btnCopyJson: document.getElementById("btnCopyJson"),
  btnImportJson: document.getElementById("btnImportJson"),
  shapeModal: document.getElementById("shapeModal"),
  shapeModalSummary: document.getElementById("shapeModalSummary"),
  shapeNameInput: document.getElementById("shapeNameInput"),
  btnCancelShape: document.getElementById("btnCancelShape"),
  btnConfirmSaveShape: document.getElementById("btnConfirmSaveShape"),
  bottomDock: document.getElementById("bottomDock"),
  areaHighlightsBar: document.getElementById("areaHighlightsBar"),
  areaHighlightsTitle: document.getElementById("areaHighlightsTitle"),
  areaHighlightsMerge: document.getElementById("areaHighlightsMerge"),
  areaHighlightsMeta: document.getElementById("areaHighlightsMeta"),
  areaHighlightsList: document.getElementById("areaHighlightsList"),
  btnAreaHighlightsPin: document.getElementById("btnAreaHighlightsPin"),
  btnCloseAreaHighlights: document.getElementById("btnCloseAreaHighlights"),
  toast: document.getElementById("toast")
};

let map;
let activeTileLayer = null;
let compareTileLayer = null;
let radarTileLayer = null;
let heatmapLayer = null;
let markerLayer;
let civicLayer;
let navLayer;
let navCarMarker = null;
let poiLayer;
let customerLayer;
let zoneLayer;
let zoneDraftLayer;
let isochroneLayer;
let crmRouteLayer;
let wardBoundsLayer;
let corridorLayer;
let measureLayer;
let savedShapeLayer;
let radiusLayer;
let gpsLayer;
let areaHighlightLayer;
let svMarkerLayer;
let tourLayer;
let photoMapLayer;
let toastTimer = null;
let telemetryRaf = null;
let navOnlineTimer = null;
let autoScanTimer = null;
let navLastPos = null;
let navPreAlertStepIdx = -1;
let markerMap = new Map();
let wardPolyMap = new Map();
const voiceCtrl = new VoiceSearchController();

function debounce(fn, ms = 160) {
  let tid = null;
  return (...args) => {
    clearTimeout(tid);
    tid = setTimeout(() => fn(...args), ms);
  };
}

function matchVi(haystack, rawQuery) {
  const q = expandViQueryNorm(rawQuery);
  if (!q) return true;
  const hay = expandViQueryNorm(haystack);
  if (hay.includes(q)) return true;
  const tokens = q.split(" ").filter((t) => t.length >= 2);
  return tokens.length > 1 && tokens.every((t) => hay.includes(t));
}

function addRecentPlace(pt) {
  if (!pt || !pt.name || !Number.isFinite(pt.lat) || !Number.isFinite(pt.lng)) return;
  if (pt.name.includes("Tâm bản đồ") || pt.name.includes("GPS của tôi")) return;
  state.recentPlaces = [
    { name: pt.name, lat: pt.lat, lng: pt.lng },
    ...state.recentPlaces.filter((r) => normalizeVi(r.name) !== normalizeVi(pt.name))
  ].slice(0, 8);
  saveJson(STORAGE_KEYS.recentPlaces, state.recentPlaces);
  renderNavRecentChips();
}

function renderNavRecentChips() {
  if (!el.navRecentRow) return;
  el.navRecentRow.innerHTML = "";
  if (!state.recentPlaces.length) {
    el.navRecentRow.classList.add("hidden");
    return;
  }
  const frag = document.createDocumentFragment();
  state.recentPlaces.slice(0, 5).forEach((rp) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "recent-chip";
    b.textContent = `🕘 ${rp.name.slice(0, 22)}`;
    b.addEventListener("click", () => {
      state.navDestination = { ...rp };
      el.navToInput.value = rp.name;
      el.navSuggestBox.classList.add("hidden");
      if (state.navOrigin) calculateNavigationRoutes();
    });
    frag.appendChild(b);
  });
  el.navRecentRow.appendChild(frag);
  el.navRecentRow.classList.remove("hidden");
}
let pendingPinCoords = null;
let currentDetailPlace = null;
let deferredInstallPrompt = null;

const globe3D = new Satellite3DController("map3d", {
  onCameraChange: ({ lat, lng, zoom, altMeters, pitch, bearing }) => {
    if (!state.is3D) return;
    renderTelemetry(lat, lng, zoom);
    el.pitchSlider.value = pitch;
    el.pitchReadout.textContent = `${pitch}°`;
    const normBearing = ((bearing % 360) + 360) % 360;
    el.bearingReadout.textContent = `${normBearing}°`;
    el.compassArrow.style.transform = `rotate(${-bearing}deg)`;
    if (state.flightHudOpen) {
      updateFlightHudReadouts({ altMeters, pitch, lat, lng, speedKmh: state.flightRunning ? undefined : 0 });
    }
  },
  onOrbitChange: (running) => {
    el.btnOrbit.classList.toggle("active", running);
    el.btnOrbit.textContent = running ? "Dừng" : "Orbit";
  },
  onFlightStateChange: (running) => {
    state.flightRunning = running;
    el.flightReticle?.classList.toggle("hidden", !running);
    if (el.btnFlPlayToggle) {
      el.btnFlPlayToggle.textContent = running ? "⏸ Tạm dừng" : "▶ Bắt đầu bay";
      el.btnFlPlayToggle.classList.toggle("danger", running);
      el.btnFlPlayToggle.classList.toggle("ok-btn", !running);
    }
    if (!running && el.flSpeedVal) el.flSpeedVal.textContent = "0 km/h";
  },
  onFlightTelemetry: (info) => {
    updateFlightHudReadouts(info);
  },
  onUserInteract: () => { if (state.routeFlyActive) stopRouteFly3D(true); },
  onMapClick: ({ lat, lng }) => {
    if (state.measureActive || state.pickingForCrm || state.drawingZone || state.navLiveActive) return;
    if (state.svActive) { openStreetViewAt(lat, lng); return; }
    if (state.gmActive) { openGoogleMapsPlaces(state.gmQuery, lat, lng); return; }
    exploreAreaAt(lat, lng);
  }
});

function loadJsonArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function saveJson(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }

function showToast(msg, duration = 2600) {
  el.toast.textContent = msg;
  el.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.add("hidden"), duration);
}

async function copyText(text, successMsg = "Đã sao chép!") {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return;
    }
  } catch {}
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); showToast(successMsg); }
  catch { showToast("Không thể sao chép tự động"); }
  document.body.removeChild(ta);
}

function haversineMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000, toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1), dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(m) { return m >= 1000 ? `${(m / 1000).toFixed(2)} km` : `${Math.round(m)} m`; }
function formatArea(sqM) {
  if (sqM >= 1_000_000) return `${(sqM / 1_000_000).toFixed(2)} km² (${(sqM / 10000).toFixed(1)} ha)`;
  if (sqM >= 10_000) return `${(sqM / 10000).toFixed(2)} ha (${Math.round(sqM).toLocaleString("vi-VN")} m²)`;
  return `${Math.round(sqM).toLocaleString("vi-VN")} m²`;
}

function getDistanceOrigin(preferGps = true) {
  if (preferGps && state.userGpsPos && Date.now() - state.userGpsPos.at < 600000) {
    return { lat: state.userGpsPos.lat, lng: state.userGpsPos.lng, isGps: true, label: "Cách bạn" };
  }
  const c = getCurrentCenter();
  return { lat: c.lat, lng: c.lng, isGps: false, label: "Cách tâm" };
}

async function resolveNearbyOriginAsync() {
  if (state.userGpsPos && Date.now() - state.userGpsPos.at < 300000) {
    return { lat: state.userGpsPos.lat, lng: state.userGpsPos.lng, isGps: true, label: "Cách bạn" };
  }
  const gps = await tryFastGpsOrigin(1700);
  if (gps) {
    state.userGpsPos = { lat: gps.lat, lng: gps.lng, at: Date.now() };
    return { lat: gps.lat, lng: gps.lng, isGps: true, label: "Cách bạn" };
  }
  const c = getCurrentCenter();
  return { lat: c.lat, lng: c.lng, isGps: false, label: "Cách tâm" };
}

function getCurrentCenter() {
  if (state.is3D && !state.cssTiltFallback) { const c = globe3D.getCenter(); if (c) return c; }
  const c = map.getCenter();
  return { lat: c.lat, lng: c.lng };
}

function getCurrentZoom() {
  if (state.is3D && !state.cssTiltFallback) return globe3D.getZoomAsLeaflet();
  return map.getZoom();
}

function triggerFileDownload(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- KHỞI TẠO ---------- */
function initMap() {
  map = L.map("map", {
    center: CAMAU_OVERVIEW.center,
    zoom: CAMAU_OVERVIEW.zoom,
    minZoom: 9,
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
  map.createPane("comparePane"); map.getPane("comparePane").style.zIndex = 240;
  map.createPane("radarPane"); map.getPane("radarPane").style.zIndex = 280;

  isochroneLayer = L.layerGroup().addTo(map);
  zoneLayer = L.layerGroup().addTo(map);
  zoneDraftLayer = L.layerGroup().addTo(map);
  markerLayer = L.layerGroup().addTo(map);
  civicLayer = L.layerGroup().addTo(map);
  navLayer = L.layerGroup().addTo(map);
  poiLayer = L.layerGroup().addTo(map);
  customerLayer = L.layerGroup().addTo(map);
  crmRouteLayer = L.layerGroup().addTo(map);
  wardBoundsLayer = L.layerGroup();
  corridorLayer = L.layerGroup();
  savedShapeLayer = L.layerGroup().addTo(map);
  measureLayer = L.layerGroup().addTo(map);
  radiusLayer = L.layerGroup().addTo(map);
  gpsLayer = L.layerGroup().addTo(map);
  areaHighlightLayer = L.layerGroup().addTo(map);
  svMarkerLayer = L.layerGroup().addTo(map);
  tourLayer = L.layerGroup().addTo(map);
  photoMapLayer = L.layerGroup().addTo(map);
  heatmapLayer = createCustomerHeatmapLayer();

  buildWardBounds();
  buildCorridors();
  applyBasemap(state.basemapId, false);
  applyFilter(state.filterId, false);

  map.on("movestart zoomstart", () => { el.app.classList.add("is-moving"); });
  map.on("moveend zoomend", () => {
    el.app.classList.remove("is-moving");
    if (state.activePoiLayers.length) {
      renderPoiMarkersOnMap();
      handleMapMovedForPoi();
    }
  });
  map.on("move zoom resize", () => {
    if (telemetryRaf) return;
    telemetryRaf = requestAnimationFrame(() => {
      telemetryRaf = null;
      if (!state.is3D || state.cssTiltFallback) { const c = map.getCenter(); renderTelemetry(c.lat, c.lng, map.getZoom()); }
      if (state.swipeActive) updateSwipeClip();
    });
  });
  map.on("zoomend", () => {
    if (state.customers.length && state.showCustomers && state.crmUnlocked) renderCustomers2DMarkers(getFilteredCustomers());
    if (state.activeCivicGroups.length) renderCivicLayer();
  });
  map.on("click", handleMapClick);
  map.on("contextmenu", (ev) => { if (state.measureActive || state.pickingForCrm || state.drawingZone) return; openMapActionSheet(ev.latlng); });
  map.on("dragstart", () => { if (state.tourActive) stopTour(true); });

  setupTouchLongPress();
  const c = map.getCenter();
  renderTelemetry(c.lat, c.lng, map.getZoom());
  renderCategories();
  renderLandmarks();
  applyLayoutPrefs();
  if (el.chkAutoScanPoi) el.chkAutoScanPoi.checked = state.autoScanPoi;

  // Hoãn khởi tạo DOM các bảng chưa mở sang lúc rảnh để bản đồ phản hồi mượt tức thì 60fps
  const deferInit = typeof window.requestIdleCallback === "function"
    ? (fn) => window.requestIdleCallback(fn, { timeout: 350 })
    : (fn) => setTimeout(fn, 45);
  deferInit(() => {
    renderBasemapOptions();
    renderFilterOptions();
    renderSwipeSelect();
    renderPoiCategories();
    renderSearchQuickChips();
    renderGmCategoryBar();
    initCrmUI();
    renderZoneColorPicker();
    updatePinLockIndicator();
    renderZones();
    renderCustomers();
    renderCivicControls();
    renderCivicLayer();
    renderLayoutCustomizerUI();
    renderSavedShapesOnMap();
    refreshOfflineVoiceUi();
  });
  if (state.activePoiLayers.length) {
    refreshActivePoiLayers(false);
  } else if (state.layoutPrefs.autoNearbyOnStart) {
    setTimeout(() => {
      if (!state.activePoiLayers.length && !state.navLiveActive) {
        discoverCurrentAreaCategories(true, false);
      }
    }, 950);
  }
  fetchCaMauWeather();
  applyDeepLinkFromUrl();
  registerPwa();
  maybeOpenWelcomeOnStart();
}

/* ---------- KHÓA PIN 4 SỐ BẢO MẬT CRM ---------- */
function updatePinLockIndicator() {
  const locked = hasCrmPin() && !state.crmUnlocked;
  el.crmLockIcon.textContent = locked ? "🔒" : "👥";
  el.btnPinSecurity.textContent = hasCrmPin() ? "🔐" : "🔒";
}

function requireCrmAccess(onGranted) {
  if (state.crmUnlocked || !hasCrmPin()) {
    onGranted();
    return;
  }
  state.pinLockMode = "unlock";
  state.pinLockNextAction = onGranted;
  el.pinLockTitle.textContent = "🔒 Mở khóa dữ liệu Khách hàng";
  el.pinLockDesc.textContent = "Nhập mã PIN 4 chữ số của bạn để xem & quản lý khách hàng.";
  el.pinLockInput.value = "";
  el.btnRemovePinLock.classList.add("hidden");
  el.pinLockModal.classList.remove("hidden");
  setTimeout(() => el.pinLockInput.focus(), 50);
}

function openPinSecuritySetup() {
  state.pinLockMode = "setup";
  state.pinLockNextAction = null;
  const active = hasCrmPin();
  el.pinLockTitle.textContent = active ? "🔐 Đổi hoặc tắt mã PIN" : "🔒 Cài mã PIN bảo mật (4 số)";
  el.pinLockDesc.textContent = active
    ? "Nhập mã PIN 4 số mới để đổi, hoặc bấm 'Tắt PIN' để mở tự do."
    : "Đặt mã PIN 4 số để bảo vệ SĐT & danh sách khách hàng khi người khác mở bản đồ.";
  el.pinLockInput.value = "";
  el.btnRemovePinLock.classList.toggle("hidden", !active);
  el.pinLockModal.classList.remove("hidden");
  setTimeout(() => el.pinLockInput.focus(), 50);
}

async function submitPinLock() {
  const pin = el.pinLockInput.value.trim();
  if (!/^\d{4}$/.test(pin)) {
    showToast("Vui lòng nhập đúng 4 chữ số");
    return;
  }
  if (state.pinLockMode === "unlock") {
    const ok = await verifyCrmPin(pin);
    if (!ok) {
      showToast("Mã PIN không đúng!");
      el.pinLockInput.value = "";
      return;
    }
    state.crmUnlocked = true;
    el.pinLockModal.classList.add("hidden");
    updatePinLockIndicator();
    renderCustomers();
    renderZones();
    if (state.pinLockNextAction) state.pinLockNextAction();
    state.pinLockNextAction = null;
  } else {
    await setCrmPin(pin);
    state.crmUnlocked = true;
    el.pinLockModal.classList.add("hidden");
    updatePinLockIndicator();
    showToast("Đã bật khóa bảo mật PIN 4 số!");
  }
}

/* ---------- ĐỊA BÀN BÁN HÀNG (TERRITORY ZONES) & ISOCHRONE 5/10/15P ---------- */
function renderZoneColorPicker() {
  el.zoneColorPicker.innerHTML = "";
  ZONE_COLORS.forEach((zc) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `color-swatch ${zc.color === state.selectedZoneColor ? "active" : ""}`;
    b.style.background = zc.color;
    b.title = zc.name;
    b.addEventListener("click", () => {
      state.selectedZoneColor = zc.color;
      renderZoneColorPicker();
    });
    el.zoneColorPicker.appendChild(b);
  });
}

function startZoneDrawing() {
  if (state.is3D) toggle3D(false);
  closePanels();
  closeMapActionSheet();
  if (state.measureActive) toggleMeasure(false);
  state.drawingZone = true;
  state.zoneDraftPoints = [];
  zoneDraftLayer.clearLayers();
  el.map.classList.add("picking-cursor");
  el.zoneDrawCount.textContent = "Chạm ≥ 3 điểm bao quanh địa bàn";
  el.btnFinishZoneDraw.classList.add("hidden");
  el.zoneDrawBanner.classList.remove("hidden");
}

function stopZoneDrawing() {
  state.drawingZone = false;
  state.zoneDraftPoints = [];
  zoneDraftLayer.clearLayers();
  el.map.classList.remove("picking-cursor");
  el.zoneDrawBanner.classList.add("hidden");
}

function redrawZoneDraft() {
  zoneDraftLayer.clearLayers();
  const pts = state.zoneDraftPoints;
  pts.forEach((pt) => L.marker(pt, { interactive: false, icon: L.divIcon({ className: "", html: '<div class="measure-dot"></div>', iconSize: [12, 12], iconAnchor: [6, 6] }) }).addTo(zoneDraftLayer));
  if (pts.length === 2) L.polyline(pts, { color: "#34d399", weight: 2.5, dashArray: "6 5" }).addTo(zoneDraftLayer);
  else if (pts.length >= 3) L.polygon(pts, { color: "#34d399", weight: 2.5, fillColor: "#34d399", fillOpacity: 0.2 }).addTo(zoneDraftLayer);
  el.zoneDrawCount.textContent = pts.length >= 3 ? `Đã chấm ${pts.length} đỉnh · Bấm Lưu địa bàn` : `Đã chấm ${pts.length}/3 điểm…`;
  el.btnFinishZoneDraw.classList.toggle("hidden", pts.length < 3);
}

function saveNewZone() {
  if (state.zoneDraftPoints.length < 3) return;
  const name = el.zoneNameInput.value.trim() || `Địa bàn #${state.zones.length + 1}`;
  const zone = {
    id: `zone_${Date.now()}`,
    name,
    color: state.selectedZoneColor,
    coords: state.zoneDraftPoints.map((p) => [Number(p.lat.toFixed(6)), Number(p.lng.toFixed(6))])
  };
  state.zones.unshift(zone);
  saveJson(STORAGE_KEYS.zones, state.zones);
  el.zoneModal.classList.add("hidden");
  stopZoneDrawing();
  renderZones();
  el.crmPanel.classList.remove("hidden");
  el.btnCrm.classList.add("active");
  switchCrmTab("zones");
  showToast(`Đã tạo địa bàn: ${name}`);
}

function renderZones() {
  zoneLayer.clearLayers();
  el.zoneCountLabel.textContent = String(state.zones.length);
  const zStats = computeZoneStats(state.zones, state.customers, isDueOrOverdue);

  if (state.showZones && state.crmUnlocked) {
    zStats.forEach(({ zone, count, dueCount, revenue }) => {
      const poly = L.polygon(zone.coords, {
        color: zone.color,
        weight: 2.2,
        dashArray: "6 4",
        fillColor: zone.color,
        fillOpacity: state.crmFilterZoneId === zone.id ? 0.24 : 0.11
      }).addTo(zoneLayer);
      poly.bindTooltip(`${zone.name} · ${count} khách${dueCount ? ` (⏰ ${dueCount})` : ""}`, { sticky: true, className: "corridor-label" });
      poly.on("click", () => {
        if (state.measureActive || state.pickingForCrm || state.drawingZone) return;
        selectZoneFilter(zone.id);
      });
    });
  }

  el.zonesList.innerHTML = "";
  if (!zStats.length) {
    el.zonesList.innerHTML = '<p class="backup-hint">Chưa có địa bàn nào. Bấm "✏️ Vẽ địa bàn mới" để khoanh tuyến bán hàng trên ảnh vệ tinh.</p>';
    return;
  }

  zStats.forEach(({ zone, count, dueCount, revenue }) => {
    const row = document.createElement("div");
    row.className = "crm-item";
    row.style.borderColor = `${zone.color}88`;
    row.innerHTML = `
      <button type="button" class="crm-item-main">
        <strong><span class="crm-dot" style="background:${zone.color}"></span> ${zone.name}</strong>
        <span>${count} khách · ⏰ ${dueCount} đến hẹn · ${formatMoneyVnd(revenue)}</span>
      </button>
      <div class="crm-item-btns">
        <button type="button" class="ghost-icon sm" data-zact="filter" title="Lọc khách trong vùng">🔎</button>
        <button type="button" class="ghost-icon sm" data-zact="del" title="Xóa địa bàn">✕</button>
      </div>
    `;
    row.querySelector(".crm-item-main").addEventListener("click", () => {
      if (state.is3D) toggle3D(false);
      map.fitBounds(L.latLngBounds(zone.coords).pad(0.25), { maxZoom: 16 });
      selectZoneFilter(zone.id);
    });
    row.querySelector('[data-zact="filter"]').addEventListener("click", () => selectZoneFilter(zone.id));
    row.querySelector('[data-zact="del"]').addEventListener("click", () => {
      state.zones = state.zones.filter((z) => z.id !== zone.id);
      if (state.crmFilterZoneId === zone.id) state.crmFilterZoneId = null;
      saveJson(STORAGE_KEYS.zones, state.zones);
      renderZones();
      renderCustomers();
      showToast("Đã xóa địa bàn");
    });
    el.zonesList.appendChild(row);
  });
}

function selectZoneFilter(zoneId) {
  const zone = state.zones.find((z) => z.id === zoneId);
  if (!zone) return;
  state.crmFilterZoneId = zone.id;
  el.crmZoneFilterText.textContent = `Địa bàn: ${zone.name}`;
  el.crmZoneFilterBadge.classList.remove("hidden");
  renderZones();
  renderCustomers();
  switchCrmTab("list");
}

async function runIsochroneAnalysis() {
  if (state.is3D) toggle3D(false);
  const origin = getCurrentCenter();
  el.btnRunIsochrone.textContent = "⏳ Đang tính đường…";
  const result = await computeIsochroneZones(origin);
  el.btnRunIsochrone.textContent = "⏱ Phân tích vùng 5/10/15p";

  isochroneLayer.clearLayers();
  result.rings.forEach((ring) => {
    L.polygon(ring.coords, {
      color: ring.color,
      weight: 2,
      fillColor: ring.color,
      fillOpacity: ring.fillOpacity,
      interactive: false
    })
      .bindTooltip(`Phạm vi chạy xe ${ring.min} phút`, { sticky: true, className: "corridor-label" })
      .addTo(isochroneLayer);
  });
  L.marker([origin.lat, origin.lng], {
    icon: L.divIcon({ className: "", html: '<div class="sat-marker is-active">🏪</div>', iconSize: [28, 28], iconAnchor: [14, 14] })
  }).addTo(isochroneLayer);

  const ring5 = result.rings.find((r) => r.min === 5).coords;
  const ring10 = result.rings.find((r) => r.min === 10).coords;
  const ring15 = result.rings.find((r) => r.min === 15).coords;

  let c5 = 0, c10 = 0, c15 = 0, cOut = 0;
  state.customers.forEach((c) => {
    if (isPointInPolygon(c.lat, c.lng, ring5)) c5++;
    else if (isPointInPolygon(c.lat, c.lng, ring10)) c10++;
    else if (isPointInPolygon(c.lat, c.lng, ring15)) c15++;
    else cOut++;
  });

  el.isoResultSummary.innerHTML = `<strong>${result.isRoadBased ? "Phủ đường bộ OSRM" : "Ước lượng đô thị"}:</strong> 🟢 ≤5p: <b>${c5}</b> khách · 🔵 5–10p: <b>${c10}</b> · 🟣 10–15p: <b>${c15}</b> · Ngoài 15p: <b>${cOut}</b>`;
  el.isoResultSummary.classList.remove("hidden");
  el.btnClearIsochrone.classList.remove("hidden");
  map.fitBounds(L.latLngBounds(ring15).pad(0.15), { maxZoom: 14 });
  showToast(`Phân tích phủ 5/10/15p xong (${c5 + c10 + c15} khách trong 15p)`);
}

function clearIsochrone() {
  isochroneLayer.clearLayers();
  el.isoResultSummary.classList.add("hidden");
  el.btnClearIsochrone.classList.add("hidden");
}

/* ---------- LONG PRESS + PICK + REVERSE GEOCODING ---------- */
function setupTouchLongPress() {
  let pressTimer = null, startPt = null;
  const cancel = () => { clearTimeout(pressTimer); pressTimer = null; };
  el.map.addEventListener("pointerdown", (ev) => {
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    if (state.measureActive || state.pickingForCrm || state.drawingZone || state.swipeActive) return;
    startPt = { x: ev.clientX, y: ev.clientY };
    cancel();
    pressTimer = setTimeout(() => {
      const rect = el.map.getBoundingClientRect();
      openMapActionSheet(map.containerPointToLatLng([startPt.x - rect.left, startPt.y - rect.top]));
    }, 580);
  });
  el.map.addEventListener("pointermove", (ev) => { if (pressTimer && startPt && Math.hypot(ev.clientX - startPt.x, ev.clientY - startPt.y) > 9) cancel(); });
  el.map.addEventListener("pointerup", cancel);
  el.map.addEventListener("pointercancel", cancel);
}

async function openMapActionSheet(latlng) {
  state.actionSheetCoords = { lat: latlng.lat, lng: latlng.lng };
  const mergedUnit = findMergedUnitAt(latlng.lat, latlng.lng);
  const offlineLabel = mergedUnit ? `${mergedUnit.name}, Tỉnh Cà Mau` : "Đang tra địa chỉ tại Cà Mau…";
  state.actionSheetAddr = mergedUnit ? offlineLabel : "";
  el.actionSheetCoords.textContent = `${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)} · ${formatDMS(latlng.lat, latlng.lng)}`;
  el.actionSheetAddr.textContent = mergedUnit ? `📍 ${offlineLabel} (đang lấy tên đường…)` : offlineLabel;
  el.detailCard.classList.add("hidden");
  el.mapActionSheet.classList.remove("hidden");

  const addr = await reverseGeocodeCaMau(latlng.lat, latlng.lng);
  if (state.actionSheetCoords && state.actionSheetCoords.lat === latlng.lat) {
    const finalAddr = addr
      ? (mergedUnit && !normalizeVi(addr).includes(normalizeVi(mergedUnit.name)) ? `${addr} · ${mergedUnit.name}` : addr)
      : (mergedUnit ? `${mergedUnit.name}, Tỉnh Cà Mau` : "Vị trí đã chọn trên ảnh vệ tinh");
    state.actionSheetAddr = finalAddr;
    el.actionSheetAddr.textContent = finalAddr;
  }
}

function closeMapActionSheet() { el.mapActionSheet.classList.add("hidden"); state.actionSheetCoords = null; }

function startPickOnMap(target = "crm") {
  if (state.is3D) toggle3D(false);
  closePanels(); closeMapActionSheet(); stopZoneDrawing();
  if (state.measureActive) toggleMeasure(false);
  state.pickingForCrm = target === "crm";
  state.pickTarget = target;
  el.map.classList.add("picking-cursor");
  el.pickBannerText.textContent =
    target === "navA" ? "🎯 Chạm lên bản đồ để chọn Điểm đi (A)"
      : target === "navB" ? "🎯 Chạm lên bản đồ để chọn Điểm đến (B)"
      : target === "tourStop" ? "🎯 Chạm vào bất kỳ vị trí nào trên bản đồ để thêm vào Tour"
      : target === "myGps" ? "📍 Chạm vào vị trí bạn đang đứng trên bản đồ để đặt làm Vị trí tôi"
      : "🎯 Chạm vào đúng vị trí khách hàng trên bản đồ";
  el.pickBanner.classList.remove("hidden");
  showToast(el.pickBannerText.textContent);
}

function startPickOnMapForCrm() { startPickOnMap("crm"); }

function stopPickOnMapForCrm() {
  state.pickingForCrm = false;
  state.pickTarget = null;
  el.map.classList.remove("picking-cursor");
  el.pickBanner.classList.add("hidden");
}

async function fillAddressFromCurrentFormCoords() {
  if (!state.crmFormLatLng) setCrmFormCoords(getCurrentCenter());
  el.btnAutoAddr.textContent = "⏳…";
  const addr = await reverseGeocodeCaMau(state.crmFormLatLng.lat, state.crmFormLatLng.lng);
  el.btnAutoAddr.textContent = "📍 Tự điền";
  if (addr) { el.crmAddress.value = addr; showToast("Đã tự động điền địa chỉ!"); }
  else showToast("Không tra được tên đường tại tọa độ này");
}

/* ---------- CRM + CHECK-IN WATERMARK PHOTO + 2-WAY WEBHOOK ---------- */
function initCrmUI() {
  el.crmLabelSelect.innerHTML = "";
  CRM_LABELS.forEach((lbl) => {
    const opt = document.createElement("option");
    opt.value = lbl.id;
    opt.textContent = `${lbl.icon} ${lbl.name}`;
    el.crmLabelSelect.appendChild(opt);
  });
  el.crmSheetUrlInput.value = localStorage.getItem(STORAGE_KEYS.sheetUrl) || "";
  const wh = localStorage.getItem(STORAGE_KEYS.webhookUrl) || "";
  el.crmWebhookInput.value = wh;
  el.webhookStatusTxt.textContent = wh ? "✅ Đã nối 2 chiều" : "Chưa kết nối";
  renderCrmFilters();
}

function renderCrmFilters() {
  el.crmLabelFilterRow.innerHTML = "";
  const dueCount = state.customers.filter(isDueOrOverdue).length;
  const mkPill = (id, text, extraCls = "") => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-pill ${extraCls} ${state.crmFilterLabel === id ? "active" : ""}`;
    btn.textContent = text;
    btn.addEventListener("click", () => { state.crmFilterLabel = id; renderCrmFilters(); renderCustomers(); });
    el.crmLabelFilterRow.appendChild(btn);
  };
  mkPill("all", `Tất cả (${state.customers.length})`);
  mkPill("due", `⏰ Đến hẹn (${dueCount})`, "due-chip");
  CRM_LABELS.forEach((lbl) => mkPill(lbl.id, `${lbl.icon} ${lbl.short} (${state.customers.filter((c) => c.labelId === lbl.id).length})`));
}

function getFilteredCustomers() {
  const q = normalizeVi(el.crmSearchInput.value);
  const activeZone = state.crmFilterZoneId ? state.zones.find((z) => z.id === state.crmFilterZoneId) : null;
  return state.customers.filter((c) => {
    let matchLabel = true;
    if (state.crmFilterLabel === "due") matchLabel = isDueOrOverdue(c);
    else if (state.crmFilterLabel !== "all") matchLabel = c.labelId === state.crmFilterLabel;
    const matchZone = !activeZone || isPointInPolygon(c.lat, c.lng, activeZone.coords);
    const matchText =
      !q || matchVi(`${c.name} ${c.phone || ""} ${c.address || ""} ${c.note || ""}`, q);
    return matchLabel && matchZone && matchText;
  });
}

function customerToPlace(cust) {
  const lbl = getCrmLabel(cust.labelId);
  const parts = [];
  if (cust.phone) parts.push(`SĐT: ${cust.phone}`);
  if (cust.address) parts.push(`Địa chỉ: ${cust.address}`);
  if (cust.nextVisit) parts.push(`Hẹn ghé: ${cust.nextVisit}${isOverdueDate(cust.nextVisit) ? " (Quá hạn!)" : ""}`);
  if (cust.note) parts.push(`Ghi chú: ${cust.note}`);
  return {
    id: cust.id, icon: lbl.icon, name: cust.name, tag: `KHÁCH HÀNG · ${lbl.name.toUpperCase()}`,
    lat: cust.lat, lng: cust.lng, zoom: 18, closeZoom: 19,
    desc: parts.join(" · ") || "Khách hàng đã gắn nhãn trên bản đồ vệ tinh Tỉnh Cà Mau.",
    isCustomer: true, customerData: cust
  };
}

function renderCustomers2DMarkers(filtered) {
  customerLayer.clearLayers();
  if (!state.showCustomers || !state.crmUnlocked || !filtered.length) return;
  const shouldCluster = map.getZoom() <= 15 && filtered.length >= 4;
  if (!shouldCluster) {
    filtered.forEach((cust) => {
      const lbl = getCrmLabel(cust.labelId);
      const icon = L.divIcon({ className: "", html: `<div class="crm-marker" style="border-color:${lbl.color}"><span class="crm-dot" style="background:${lbl.color}"></span><span>${cust.name.slice(0, 14)}</span></div>`, iconSize: [110, 24], iconAnchor: [55, 24] });
      L.marker([cust.lat, cust.lng], { icon }).addTo(customerLayer).on("click", () => focusPlace(customerToPlace(cust), true));
    });
    return;
  }

  const clusters = [];
  filtered.forEach((cust) => {
    const pt = map.latLngToContainerPoint([cust.lat, cust.lng]);
    let target = clusters.find((cl) => Math.hypot(pt.x - cl.px, pt.y - cl.py) <= 54);
    if (target) {
      target.items.push(cust);
      const n = target.items.length;
      target.lat = (target.lat * (n - 1) + cust.lat) / n;
      target.lng = (target.lng * (n - 1) + cust.lng) / n;
    } else clusters.push({ px: pt.x, py: pt.y, lat: cust.lat, lng: cust.lng, items: [cust] });
  });

  clusters.forEach((cl) => {
    if (cl.items.length === 1) {
      const cust = cl.items[0], lbl = getCrmLabel(cust.labelId);
      const icon = L.divIcon({ className: "", html: `<div class="crm-marker" style="border-color:${lbl.color}"><span class="crm-dot" style="background:${lbl.color}"></span><span>${cust.name.slice(0, 14)}</span></div>`, iconSize: [110, 24], iconAnchor: [55, 24] });
      L.marker([cust.lat, cust.lng], { icon }).addTo(customerLayer).on("click", () => focusPlace(customerToPlace(cust), true));
    } else {
      const borderColor = cl.items.some(isDueOrOverdue) ? "#ef4444" : "#a855f7";
      const icon = L.divIcon({ className: "", html: `<div class="crm-cluster" style="border-color:${borderColor}">${cl.items.length}</div>`, iconSize: [34, 34], iconAnchor: [17, 17] });
      L.marker([cl.lat, cl.lng], { icon }).addTo(customerLayer).on("click", () => map.fitBounds(L.latLngBounds(cl.items.map((c) => [c.lat, c.lng])).pad(0.35), { maxZoom: 17 }));
    }
  });
}

function updateHeatmapData() {
  if (!heatmapLayer) return;
  const pts = state.crmUnlocked ? getFilteredCustomers().map((c) => ({ lat: c.lat, lng: c.lng, weight: c.labelId === "vip" || c.labelId === "today" ? 0.92 : 0.7 })) : [];
  heatmapLayer.setPoints(pts);
}

function toggleHeatmap(force) {
  const next = typeof force === "boolean" ? force : !state.showHeatmap;
  state.showHeatmap = next;
  el.btnCrmHeatmap.classList.toggle("active", next);
  el.chkHeatmap.checked = next;
  if (next) {
    if (state.is3D) toggle3D(false);
    updateHeatmapData();
    heatmapLayer.addTo(map);
    showToast(state.customers.length ? "Đã bật Bản đồ nhiệt mật độ khách hàng" : "Bản đồ nhiệt đã bật (hãy thêm khách hàng)");
  } else map.removeLayer(heatmapLayer);
}

function renderCrmStats() {
  const st = computeCrmStats(state.customers);
  el.stTotal.textContent = String(st.total);
  el.stDue.textContent = String(st.dueCount);
  el.stCheckins.textContent = String(st.weekCheckins);
  el.stRevenue.textContent = formatMoneyVnd(st.totalRevenue);
  el.crmLabelBars.innerHTML = "";
  CRM_LABELS.forEach((lbl) => {
    const count = st.byLabel[lbl.id] || 0;
    const pct = st.total > 0 ? Math.round((count / st.total) * 100) : 0;
    const row = document.createElement("div");
    row.className = "lbar-row";
    row.innerHTML = `<div class="lbar-head"><span>${lbl.icon} ${lbl.name}</span><strong>${count} (${pct}%)</strong></div><div class="lbar-track"><div class="lbar-fill" style="width:${pct}%;background:${lbl.color}"></div></div>`;
    el.crmLabelBars.appendChild(row);
  });
}

function renderCustomers() {
  const stats = computeCrmStats(state.customers);
  el.crmCountBadge.textContent = state.crmUnlocked ? String(stats.total) : "•";
  el.crmTabCount.textContent = String(stats.total);
  el.crmDuePill.textContent = `⏰ ${stats.dueCount}`;
  el.crmDuePill.classList.toggle("hidden", !state.crmUnlocked || stats.dueCount === 0);

  renderCrmFilters();
  renderCrmStats();

  const filtered = getFilteredCustomers();
  const center = getCurrentCenter();
  renderCustomers2DMarkers(filtered);
  if (state.showHeatmap) updateHeatmapData();
  if (state.is3D && !state.cssTiltFallback) {
    globe3D.syncCustomerMarkers(state.showCustomers && state.crmUnlocked ? filtered : [], getCrmLabel, (cust) => focusPlace(customerToPlace(cust), true));
  }

  el.crmList.innerHTML = "";
  if (!filtered.length) {
    el.crmList.innerHTML = `<p class="backup-hint">${state.customers.length ? "Không có khách hàng nào khớp bộ lọc." : 'Chưa có khách hàng nào. Nhấn giữ trên bản đồ để thêm nhanh, bấm "+ Thêm" hoặc tải file mẫu trong "Sync/Xuất".'}</p>`;
    return;
  }

  filtered
    .map((c) => ({ c, dist: haversineMeters(center.lat, center.lng, c.lat, c.lng) }))
    .sort((a, b) => a.dist - b.dist)
    .forEach(({ c, dist }) => {
      const lbl = getCrmLabel(c.labelId);
      const row = document.createElement("div");
      row.className = `crm-item ${isDueOrOverdue(c) ? "is-due" : ""}`;
      const ckCount = (c.checkins || []).length;
      const subParts = [c.phone, c.nextVisit ? `${isOverdueDate(c.nextVisit) ? "⚠️ Quá hạn" : "Hẹn"} ${c.nextVisit}` : "", ckCount ? `Ghé ${ckCount} lần` : "", `Cách ${formatDistance(dist)}`].filter(Boolean);
      row.innerHTML = `
        <button type="button" class="crm-item-main">
          <strong><span>${lbl.icon}</span> ${c.name}</strong>
          <span>${subParts.join(" · ")}</span>
        </button>
        <div class="crm-item-btns">
          <button type="button" class="ghost-icon sm" data-act="checkin" title="Check-in">✅</button>
          <button type="button" class="ghost-icon sm" data-act="3d" title="Bay 3D">🛸</button>
        </div>
      `;
      row.querySelector(".crm-item-main").addEventListener("click", () => { closePanels(); focusPlace(customerToPlace(c), true); });
      row.querySelector('[data-act="checkin"]').addEventListener("click", () => openCheckinModal(c));
      row.querySelector('[data-act="3d"]').addEventListener("click", () => { closePanels(); fly3DToPlace(customerToPlace(c)); });
      el.crmList.appendChild(row);
    });
}

function openCheckinModal(cust) {
  state.checkinCustomerId = cust.id;
  state.pendingCheckinPhotoUrl = null;
  el.checkinTargetName.textContent = `${getCrmLabel(cust.labelId).icon} ${cust.name}`;
  el.checkinNoteInput.value = "";
  el.checkinAmountInput.value = "";
  el.checkinNextDate.value = addDaysIso(7);
  el.checkinPhotoPreview.classList.add("hidden");
  el.btnClearCheckinPhoto.classList.add("hidden");
  el.checkinModal.classList.remove("hidden");
  setTimeout(() => el.checkinNoteInput.focus(), 50);
}

async function handleCheckinPhotoSelected(file) {
  if (!file) return;
  const cust = state.customers.find((c) => c.id === state.checkinCustomerId);
  el.btnPickCheckinPhoto.textContent = "⏳ Đang đóng dấu GPS…";
  try {
    const dataUrl = await processAndWatermarkPhoto(file, {
      customerName: cust ? cust.name : "Khách hàng Cà Mau",
      lat: cust ? cust.lat : getCurrentCenter().lat,
      lng: cust ? cust.lng : getCurrentCenter().lng
    });
    state.pendingCheckinPhotoUrl = dataUrl;
    el.checkinPhotoPreview.src = dataUrl;
    el.checkinPhotoPreview.classList.remove("hidden");
    el.btnClearCheckinPhoto.classList.remove("hidden");
    showToast("Đã gắn dấu tọa độ GPS & thời gian lên ảnh!");
  } catch {
    showToast("Không xử lý được ảnh này");
  }
  el.btnPickCheckinPhoto.textContent = "📷 Chụp / Chọn ảnh (tự gắn GPS)";
}

async function confirmCheckin() {
  const cust = state.customers.find((c) => c.id === state.checkinCustomerId);
  if (!cust) return;
  const note = el.checkinNoteInput.value.trim() || "Đã ghé chăm sóc khách hàng";
  const amount = Number(el.checkinAmountInput.value) || 0;
  const nextDate = el.checkinNextDate.value;

  let photoId = null;
  if (state.pendingCheckinPhotoUrl) {
    photoId = `photo_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    try {
      await savePhotoRecord(photoId, state.pendingCheckinPhotoUrl, { customerId: cust.id, customerName: cust.name });
    } catch { photoId = null; }
  }

  const entry = { time: new Date().toISOString(), note, amount, photoId };
  cust.checkins = [entry, ...(cust.checkins || [])].slice(0, 30);
  if (nextDate) cust.nextVisit = nextDate;
  if (cust.labelId === "today" && nextDate && nextDate > addDaysIso(0)) cust.labelId = "active";

  saveJson(STORAGE_KEYS.customers, state.customers);
  el.checkinModal.classList.add("hidden");
  renderCustomers();
  renderZones();
  if (currentDetailPlace?.customerData?.id === cust.id) openDetailCard(customerToPlace(cust));

  const wh = localStorage.getItem(STORAGE_KEYS.webhookUrl);
  if (wh) {
    const r = await pushWebhookSync(wh, "checkin", {
      time: entry.time, customerName: cust.name, phone: cust.phone, note, amount, nextVisit: cust.nextVisit, lat: cust.lat, lng: cust.lng
    });
    showToast(r.ok ? `✅ Check-in & đã đồng bộ Google Sheets!` : `✅ Đã lưu Check-in offline`);
  } else {
    showToast(`✅ Đã check-in${photoId ? " (kèm ảnh GPS)" : ""}: ${cust.name}`);
  }
}

function switchCrmTab(tab) {
  document.querySelectorAll("[data-crm-tab]").forEach((b) => b.classList.toggle("active", b.dataset.crmTab === tab));
  el.crmListPane.classList.toggle("hidden", tab !== "list");
  el.crmFormPane.classList.toggle("hidden", tab !== "form");
  el.crmZonesPane.classList.toggle("hidden", tab !== "zones");
  el.crmStatsPane.classList.toggle("hidden", tab !== "stats");
  el.crmImportPane.classList.toggle("hidden", tab !== "import");
  if (tab === "form" && !state.crmFormLatLng) setCrmFormCoords(getCurrentCenter());
  if (tab === "stats") renderCrmStats();
  if (tab === "zones") renderZones();
}

function setCrmFormCoords(coords) {
  state.crmFormLatLng = { lat: coords.lat, lng: coords.lng };
  el.crmCoordPreview.textContent = `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}`;
}

function resetCustomerForm() {
  state.crmEditingId = null;
  el.crmGmapInput.value = ""; el.crmName.value = ""; el.crmPhone.value = ""; el.crmLabelSelect.value = "new";
  el.crmAddress.value = ""; el.crmNextVisit.value = ""; el.crmNote.value = "";
  el.btnSaveCustomer.textContent = "Lưu khách hàng";
  setCrmFormCoords(getCurrentCenter());
}

function openEditCustomerForm(cust) {
  state.crmEditingId = cust.id;
  el.crmGmapInput.value = ""; el.crmName.value = cust.name; el.crmPhone.value = cust.phone || "";
  el.crmLabelSelect.value = cust.labelId || "new"; el.crmAddress.value = cust.address || "";
  el.crmNextVisit.value = cust.nextVisit || ""; el.crmNote.value = cust.note || "";
  el.btnSaveCustomer.textContent = "Cập nhật khách";
  setCrmFormCoords({ lat: cust.lat, lng: cust.lng });
  closePanels(); el.crmPanel.classList.remove("hidden"); el.btnCrm.classList.add("active"); switchCrmTab("form");
}

async function saveCustomerFromForm() {
  const name = el.crmName.value.trim();
  if (!name) { showToast("Vui lòng nhập tên khách hàng"); el.crmName.focus(); return; }
  if (!state.crmFormLatLng) setCrmFormCoords(getCurrentCenter());

  const existing = state.crmEditingId ? state.customers.find((c) => c.id === state.crmEditingId) : null;
  const payload = {
    id: state.crmEditingId || `cust_${Date.now()}`,
    name, phone: el.crmPhone.value.trim(), labelId: el.crmLabelSelect.value || "new",
    address: el.crmAddress.value.trim(), nextVisit: el.crmNextVisit.value, note: el.crmNote.value.trim(),
    checkins: existing?.checkins || [], lat: state.crmFormLatLng.lat, lng: state.crmFormLatLng.lng,
    createdAt: existing?.createdAt || new Date().toISOString()
  };

  if (state.crmEditingId) state.customers = state.customers.map((c) => (c.id === state.crmEditingId ? payload : c));
  else state.customers.unshift(payload);

  saveJson(STORAGE_KEYS.customers, state.customers);
  resetCustomerForm();
  renderCustomers();
  renderZones();
  closePanels();
  focusPlace(customerToPlace(payload), true);

  const wh = localStorage.getItem(STORAGE_KEYS.webhookUrl);
  if (wh) {
    const r = await pushWebhookSync(wh, "customer", { ...payload, label: getCrmLabel(payload.labelId).name });
    showToast(r.ok ? `Đã lưu & đồng bộ Google Sheets: ${name}` : `Đã lưu nội bộ: ${name}`);
  } else {
    showToast(`Đã lưu khách: ${name}`);
  }
}

function deleteCustomer(id) {
  state.customers = state.customers.filter((c) => c.id !== id);
  saveJson(STORAGE_KEYS.customers, state.customers);
  el.detailCard.classList.add("hidden");
  renderCustomers();
  renderZones();
  showToast("Đã xóa khách hàng");
}

function mergeImportedCustomers(incoming) {
  if (!incoming.length) { showToast("Không tìm thấy bản ghi có tọa độ hợp lệ"); return; }
  let added = 0;
  const existingKey = new Set(state.customers.map((c) => `${c.name.toLowerCase()}|${c.lat.toFixed(4)}|${c.lng.toFixed(4)}`));
  incoming.forEach((item) => {
    const key = `${item.name.toLowerCase()}|${item.lat.toFixed(4)}|${item.lng.toFixed(4)}`;
    if (!existingKey.has(key)) { state.customers.unshift(item); existingKey.add(key); added++; }
  });
  saveJson(STORAGE_KEYS.customers, state.customers);
  renderCustomers();
  renderZones();
  switchCrmTab("list");
  if (added > 0 && !state.is3D) {
    const bounds = L.latLngBounds(incoming.map((c) => [c.lat, c.lng]));
    if (bounds.isValid()) map.fitBounds(bounds.pad(0.2), { maxZoom: 16 });
  }
  showToast(`Đã nhập mới ${added}/${incoming.length} khách hàng!`, 3200);
}

async function handleCrmFileImport(file) {
  if (!file) return;
  try {
    const text = await file.text(), ext = file.name.toLowerCase();
    let parsed = [];
    if (ext.endsWith(".kml") || text.trim().startsWith("<?xml") || text.includes("<kml")) parsed = parseKmlCustomers(text);
    else if (ext.endsWith(".json") || ext.endsWith(".geojson") || text.trim().startsWith("{") || text.trim().startsWith("[")) parsed = parseGeoJsonOrTakeout(text);
    else parsed = parseCsvCustomers(text);
    mergeImportedCustomers(parsed);
  } catch { showToast("Không đọc được file — kiểm tra định dạng KML/CSV/JSON"); }
}

async function syncFromGoogleSheets() {
  const rawUrl = el.crmSheetUrlInput.value.trim();
  if (!rawUrl) { showToast("Hãy dán link Google Sheets trước"); return; }
  localStorage.setItem(STORAGE_KEYS.sheetUrl, rawUrl);
  showToast("Đang tải từ Google Sheets…");
  try {
    const res = await fetch(normalizeGoogleSheetCsvUrl(rawUrl));
    if (!res.ok) throw new Error();
    mergeImportedCustomers(parseCsvCustomers(await res.text()));
  } catch { showToast("Không tải được Sheet (hãy bật Chia sẻ 'Bất kỳ ai có liên kết đều xem được')", 4000); }
}

async function runOfflineTileCaching() {
  if (state.is3D) toggle3D(false);
  const cfg = BASEMAPS.find((b) => b.id === state.basemapId) || BASEMAPS[0];
  el.offlineCacheProgress.classList.remove("hidden");
  el.offlineCacheProgress.textContent = "Đang đệm ảnh vệ tinh vùng này cho chế độ sóng yếu…";
  try {
    const res = await cacheOfflineRegion(map.getBounds(), map.getZoom(), cfg.url, (done, total) => {
      el.offlineCacheProgress.textContent = `Đang đệm Offline: ${done}/${total} ô ảnh (${cfg.name})…`;
    });
    el.offlineCacheProgress.textContent = `✅ Đã đệm xong ${res.cached}/${res.total} ô ảnh (Z${res.minZ}–Z${res.maxZ}) cho vùng sóng yếu.`;
    showToast(`Đã lưu Offline ${res.cached} ô ảnh vệ tinh!`);
  } catch {
    el.offlineCacheProgress.textContent = "Không thể đệm Offline trên trình duyệt này.";
  }
}

/* ---------- LỘ TRÌNH ĐƯỜNG BỘ OSRM + BAY 3D TUYẾN ---------- */
async function drawCrmVisitRoute() {
  const targets = getFilteredCustomers();
  if (!targets.length) { showToast("Chưa có khách hàng trong danh sách lọc"); return; }
  if (state.is3D) toggle3D(false);

  const origin = getCurrentCenter();
  const ordered = sortNearestRoute(origin, targets);
  el.btnCrmRoute.textContent = "⏳ Đang tính đường…";
  const osrm = await fetchOsrmRoadRoute(origin, ordered);
  el.btnCrmRoute.textContent = "🛣 Tuyến đường bộ";

  crmRouteLayer.clearLayers();
  let roadCoords, totalM = 0, durationMin = null;
  if (osrm) {
    roadCoords = osrm.coordsLatLng; totalM = osrm.distanceMeters; durationMin = osrm.durationMinutes;
    L.polyline(roadCoords, { color: "#fb7185", weight: 7, opacity: 0.32 }).addTo(crmRouteLayer);
    L.polyline(roadCoords, { color: "#f43f5e", weight: 3.8, opacity: 0.96 }).addTo(crmRouteLayer);
  } else {
    roadCoords = [[origin.lat, origin.lng], ...ordered.map((c) => [c.lat, c.lng])];
    for (let i = 1; i < roadCoords.length; i++) totalM += haversineMeters(roadCoords[i - 1][0], roadCoords[i - 1][1], roadCoords[i][0], roadCoords[i][1]);
    L.polyline(roadCoords, { color: "#f43f5e", weight: 3.5, dashArray: "8 6" }).addTo(crmRouteLayer);
  }

  ordered.forEach((c, idx) => {
    L.marker([c.lat, c.lng], { icon: L.divIcon({ className: "", html: `<div class="route-num-dot">${idx + 1}</div>`, iconSize: [22, 22], iconAnchor: [11, 11] }) })
      .bindTooltip(`${idx + 1}. ${c.name}`, { direction: "top", offset: [0, -10], className: "corridor-label" }).addTo(crmRouteLayer);
  });

  state.activeRoute = { origin, ordered, roadCoords, totalM, durationMin };
  el.btnCrmRouteGmaps.href = buildMultiStopGoogleMapsUrl(origin, ordered);
  el.btnCrmRouteGmaps.classList.remove("hidden");
  el.btnCrmFly3DRoute.classList.remove("hidden");
  el.btnCrmClearRoute.classList.remove("hidden");
  map.fitBounds(L.latLngBounds(roadCoords).pad(0.18), { maxZoom: 16 });
  showToast(`Tuyến ${ordered.length} khách · ${formatDistance(totalM)}${durationMin ? ` · ~${durationMin} phút` : ""}`, 3600);
}

function clearCrmRoute() {
  stopRouteFly3D(false);
  crmRouteLayer.clearLayers();
  globe3D.clearRouteLine();
  state.activeRoute = null;
  el.btnCrmRouteGmaps.classList.add("hidden");
  el.btnCrmFly3DRoute.classList.add("hidden");
  el.btnCrmClearRoute.classList.add("hidden");
}

function startRouteFly3D() {
  if (!state.activeRoute?.ordered?.length) { showToast("Hãy bấm 'Tuyến đường bộ' trước"); return; }
  closePanels();
  if (!state.is3D) toggle3D(true, true);
  if (state.cssTiltFallback) { showToast("Thiết bị không hỗ trợ WebGL 3D tuyến"); return; }
  globe3D.setRouteLine(state.activeRoute.roadCoords);
  state.routeFlyActive = true;
  state.routeFlyIdx = 0;
  el.routeFlyBar.classList.remove("hidden");
  runRouteFlyStep();
}

function runRouteFlyStep() {
  if (!state.routeFlyActive || !state.activeRoute) return;
  const { origin, ordered } = state.activeRoute;
  const idx = state.routeFlyIdx;
  if (idx >= ordered.length) { stopRouteFly3D(false); showToast("Đã hoàn tất bay 3D khảo sát toàn bộ tuyến!"); return; }
  const cust = ordered[idx], prev = idx === 0 ? origin : ordered[idx - 1];
  const bearing = computeBearingDegrees(prev, cust);
  el.routeFlyStatus.textContent = `Điểm ${idx + 1}/${ordered.length} · ${cust.name}`;
  el.routeFlySub.textContent = cust.address || `${cust.lat.toFixed(4)}, ${cust.lng.toFixed(4)}`;
  globe3D.flyTo(cust.lat, cust.lng, 17.5, 62, bearing);
  openDetailCard(customerToPlace(cust));
  state.routeFlyIdx++;
  clearTimeout(state.routeFlyTimer);
  state.routeFlyTimer = setTimeout(runRouteFlyStep, 4300);
}

function stopRouteFly3D(notify = true) {
  state.routeFlyActive = false;
  clearTimeout(state.routeFlyTimer);
  el.routeFlyBar.classList.add("hidden");
  if (notify) showToast("Đã dừng bay 3D khảo sát tuyến");
}

function fly3DToPlace(place) {
  if (!place) return;
  stopRouteFly3D(false);
  if (!state.is3D) toggle3D(true, true);
  if (!state.cssTiltFallback) { globe3D.flyToAndOrbit(place.lat, place.lng, Math.max(17, place.zoom || 17)); showToast(`Bay 3D xoay 360° quanh: ${place.name}`, 2800); }
  else map.flyTo([place.lat, place.lng], Math.max(17, place.zoom || 17), { duration: 1.1 });
  openDetailCard(place);
}

/* ---------- DEEP LINK, PWA, THỜI TIẾT, POI ---------- */
function applyDeepLinkFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const sharedTourCode = params.get("tour");
  if (sharedTourCode) {
    const decoded = decodeTourSharePayload(sharedTourCode);
    if (decoded && decoded.stops.length) {
      setTimeout(() => {
        state.tourDraft = decoded;
        state.tourRoadCoords = null; state.tourRoadDistM = null; state.tourRoadDurSec = null;
        openTourPanel("builder");
        renderTourMapOverlay(true);
        showToast(`🧳 Đã mở Tour chia sẻ: ${decoded.name} (${decoded.stops.length} điểm)`, 3400);
      }, 320);
      return;
    }
  }
  const lat = parseFloat(params.get("lat")), lng = parseFloat(params.get("lng"));
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    if (params.get("mode") === "3dtwin") setTimeout(() => openTwin3D(), 280);
    return;
  }
  const z = parseInt(params.get("z"), 10);
  const zoom = Number.isFinite(z) ? Math.min(20, Math.max(9, z)) : 16;
  const label = params.get("label");
  map.setView([lat, lng], zoom, { animate: false });
  renderTelemetry(lat, lng, zoom);
  openDetailCard({ id: "shared_link", icon: "🔗", name: label || "Vị trí được chia sẻ", tag: "LIÊN KẾT TỌA ĐỘ", lat, lng, zoom, closeZoom: 18, desc: `Mở từ link chia sẻ · DMS: ${formatDMS(lat, lng)}.` });
  if (params.get("mode") === "3dtwin") setTimeout(() => openTwin3D({ lat, lng, zoom, label: label || "" }), 280);
  else if (params.get("mode") === "3d") setTimeout(() => toggle3D(true), 250);
}

async function shareLocation(place = null) {
  const lat = place ? place.lat : getCurrentCenter().lat;
  const lng = place ? place.lng : getCurrentCenter().lng;
  const z = place ? (place.zoom || 17) : getCurrentZoom();
  const label = place ? place.name : "Tỉnh Cà Mau (Vệ tinh)";
  const base = window.location.href.split("?")[0].split("#")[0];
  const url = `${base}?lat=${lat.toFixed(5)}&lng=${lng.toFixed(5)}&z=${z}&mode=${state.is3D ? "3d" : "2d"}&label=${encodeURIComponent(label)}`;
  if (navigator.share) { try { await navigator.share({ title: label, text: `${label} — Cà Mau Satellite Pro`, url }); return; } catch (err) { if (err?.name === "AbortError") return; } }
  await copyText(url, "Đã sao chép link chia sẻ đúng vị trí!");
}

function registerPwa() {
  if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(() => {});
  window.addEventListener("beforeinstallprompt", (ev) => { ev.preventDefault(); deferredInstallPrompt = ev; el.btnInstallPwa.classList.remove("hidden"); });
  window.addEventListener("appinstalled", () => { deferredInstallPrompt = null; el.btnInstallPwa.classList.add("hidden"); showToast("Đã cài Cà Mau Satellite lên màn hình chính!"); });
}

async function fetchCaMauWeather() {
  try {
    const res = await fetch("https://api.open-meteo.com/v1/forecast?latitude=9.1768&longitude=105.1524&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,wind_direction_10m,weather_code,uv_index&hourly=temperature_2m,precipitation_probability,weather_code&daily=sunrise,sunset,uv_index_max&forecast_days=2&timezone=Asia%2FBangkok");
    if (!res.ok) throw new Error();
    const data = await res.json(), cur = data.current;
    const desc = describeWeatherCode(cur.weather_code), emoji = weatherEmoji(cur.weather_code);
    el.weatherLine.textContent = `${emoji} ${Math.round(cur.temperature_2m)}°C · ${desc} · Gió ${Math.round(cur.wind_speed_10m)} km/h`;
    responsivePro?.syncWeatherText(el.weatherLine.textContent);
    el.wEmoji.textContent = emoji; el.wTemp.textContent = `${Math.round(cur.temperature_2m)}°C`; el.wDesc.textContent = desc;
    el.wFeels.textContent = `${Math.round(cur.apparent_temperature)}°C`; el.wHumidity.textContent = `${Math.round(cur.relative_humidity_2m)}%`;
    el.wWind.textContent = `${Math.round(cur.wind_speed_10m)} km/h ${windDirectionText(cur.wind_direction_10m)}`;
    const uvVal = typeof cur.uv_index === "number" ? cur.uv_index : 0;
    el.wUv.textContent = `${uvVal.toFixed(1)} (${uvLevelText(uvVal)})`;
    if (data.daily?.sunrise?.[0]) { el.wSunrise.textContent = `🌅 ${data.daily.sunrise[0].slice(11, 16)}`; el.wSunset.textContent = `🌇 ${data.daily.sunset[0].slice(11, 16)}`; }
    if (data.hourly?.time) {
      let startIdx = Math.max(0, data.hourly.time.findIndex((t) => t.startsWith(cur.time.slice(0, 13))));
      el.hourlyStrip.innerHTML = "";
      for (let i = startIdx; i < Math.min(startIdx + 24, data.hourly.time.length); i++) {
        const card = document.createElement("div");
        card.className = "hour-card";
        card.innerHTML = `<span class="h-time">${i === startIdx ? "Hiện tại" : data.hourly.time[i].slice(11, 16)}</span><span class="h-icon">${weatherEmoji(data.hourly.weather_code[i])}</span><span class="h-temp">${Math.round(data.hourly.temperature_2m[i])}°</span><span class="h-rain">💧${data.hourly.precipitation_probability[i] ?? 0}%</span>`;
        el.hourlyStrip.appendChild(card);
      }
    }
  } catch { el.weatherLine.textContent = "Vệ tinh HD · 9.18°N 105.15°E"; }
}

function renderPoiCategories() {
  const activeCount = state.activePoiLayers.length;
  if (el.poiCountBadge) el.poiCountBadge.textContent = activeCount > 0 ? ` (${activeCount})` : "";
  el.btnPoi.classList.toggle("active", activeCount > 0 || state.poiActive);

  // Sắp xếp ưu tiên hạng mục đang bật hoặc có dữ liệu tự quét lên trước trên thanh ngang
  const sortedForBar = [...POI_LAYERS].sort((a, b) => {
    const aOn = state.activePoiLayers.includes(a.id) ? 1 : 0;
    const bOn = state.activePoiLayers.includes(b.id) ? 1 : 0;
    if (aOn !== bOn) return bOn - aOn;
    return (state.discoveredCounts[b.id] || 0) - (state.discoveredCounts[a.id] || 0);
  });

  el.poiCategoryRow.innerHTML = "";
  const fragBar = document.createDocumentFragment();
  sortedForBar.forEach((cat) => {
    const on = state.activePoiLayers.includes(cat.id);
    const cnt = state.discoveredCounts[cat.id];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `poi-cat-btn ${on ? "active" : ""}`;
    if (on) btn.style.borderColor = cat.color;
    btn.innerHTML = `${cat.icon} ${cat.short}${cnt ? `<span class="poi-count-tag">${cnt}</span>` : ""}`;
    btn.addEventListener("click", () => togglePoiLayer(cat.id));
    fragBar.appendChild(btn);
  });
  el.poiCategoryRow.appendChild(fragBar);

  // Đồng bộ theo 4 nhóm rõ ràng trong Trung tâm Lớp Hiển Thị (có lọc nhanh 21 hạng mục)
  if (el.layersPoiQuickRow) {
    const filterQ = normalizeVi(el.layersPoiFilter ? el.layersPoiFilter.value : "");
    el.layersPoiQuickRow.innerHTML = "";
    const groups = [...new Set(POI_LAYERS.map((l) => l.group))];
    const fragHub = document.createDocumentFragment();
    groups.forEach((gName) => {
      const members = POI_LAYERS.filter((cat) => {
        if (cat.group !== gName) return false;
        if (!filterQ) return true;
        return matchVi(`${cat.label} ${cat.short} ${(cat.keywords || []).join(" ")}`, filterQ);
      });
      if (!members.length) return;
      const box = document.createElement("div");
      const title = document.createElement("div");
      title.className = "layers-poi-group-title";
      title.textContent = gName;
      const row = document.createElement("div");
      row.className = "chip-row";
      members.forEach((cat) => {
        const on = state.activePoiLayers.includes(cat.id);
        const cnt = state.discoveredCounts[cat.id];
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `filter-chip ${on ? "active" : ""}`;
        chip.innerHTML = `${cat.icon} ${cat.short}${cnt ? `<span class="poi-count-tag">${cnt}</span>` : ""}`;
        chip.addEventListener("click", () => togglePoiLayer(cat.id));
        row.appendChild(chip);
      });
      box.appendChild(title);
      box.appendChild(row);
      fragHub.appendChild(box);
    });
    if (!fragHub.childNodes.length) {
      el.layersPoiQuickRow.innerHTML = '<p class="backup-hint">Không có hạng mục nào khớp từ khóa lọc.</p>';
    } else {
      el.layersPoiQuickRow.appendChild(fragHub);
    }
  }
}

function togglePoi(force) {
  const next = typeof force === "boolean" ? force : !state.poiActive;
  state.poiActive = next;
  el.poiBar.classList.toggle("hidden", !next);
  renderPoiCategories();
  if (next) {
    closePanels();
    if (state.swipeActive) toggleSwipe(false);
    if (state.radarActive) toggleRadar(false);
    if (state.measureActive) toggleMeasure(false);
    // Nếu lần đầu mở mà chưa tự quét vùng hiện tại -> tự động quét & liệt kê ngay!
    if (!state.discoveredPoiItems.length) {
      discoverCurrentAreaCategories(state.activePoiLayers.length === 0, false);
    }
  }
}

/* Tự quét khung bản đồ hiện tại & tự liệt kê số lượng cho đủ 21 hạng mục */
async function discoverCurrentAreaCategories(autoEnableFound = false, forceRefresh = false) {
  const center = getCurrentCenter();
  const bounds = !state.is3D && map ? map.getBounds() : null;
  el.poiStatus.textContent = "🔎 Đang tự quét & liệt kê toàn bộ hạng mục trong khu vực…";
  el.btnScanThisArea.classList.add("hidden");

  const res = await discoverAllCategoriesInBounds(bounds, center, forceRefresh);
  if (!res) {
    el.poiStatus.textContent = "Máy chủ OSM đang bận — bấm 🔄 để thử lại";
    showToast("Máy chủ Overpass OSM tạm bận");
    return;
  }

  state.discoveredPoiItems = res.items;
  state.discoveredCounts = res.countsByLayer;
  state.lastPoiScanCenter = { lat: center.lat, lng: center.lng };

  const foundLayerIds = Object.keys(res.countsByLayer).filter((id) => res.countsByLayer[id] > 0);
  if (autoEnableFound && foundLayerIds.length) {
    // Ưu tiên tự bật 5 hạng mục phổ biến nhất quanh đây (Cafe, Quán ăn, Tạp hóa, Cây xăng, Nhà thuốc...)
    const priorityOrder = ["cafe", "food", "grocery", "market", "fuel", "health", "bank", "repair", "hotel", "worship"];
    const ranked = [...foundLayerIds].sort((a, b) => {
      const pa = priorityOrder.indexOf(a);
      const pb = priorityOrder.indexOf(b);
      const sa = (pa >= 0 ? 100 - pa * 8 : 0) + Math.min(30, res.countsByLayer[a] || 0);
      const sb = (pb >= 0 ? 100 - pb * 8 : 0) + Math.min(30, res.countsByLayer[b] || 0);
      return sb - sa;
    });
    const topIds = ranked.slice(0, 5);
    state.activePoiLayers = [...new Set([...state.activePoiLayers, ...topIds])];
    saveJson(STORAGE_KEYS.poiLayers, state.activePoiLayers);
  }

  renderPoiCategories();
  syncPoiItemsFromPool();
  if (forceRefresh || state.poiActive) {
    showToast(`Đã tự liệt kê ${res.items.length} địa điểm thuộc ${foundLayerIds.length}/21 hạng mục trong vùng!`, 3200);
  }
}

function syncPoiItemsFromPool() {
  if (!state.activePoiLayers.length) { clearPoiMarkersOnly(); return; }
  const activeSet = new Set(state.activePoiLayers);
  const origin = getDistanceOrigin(true);
  const pool = state.discoveredPoiItems.length ? state.discoveredPoiItems : state.poiItems;
  const filtered = pool
    .filter((it) => activeSet.has(it.layerId))
    .map((it) => ({ ...it, dist: haversineMeters(origin.lat, origin.lng, it.lat, it.lng), distLabel: origin.label }))
    .sort((a, b) => a.dist - b.dist);

  state.poiItems = filtered;
  renderPoiMarkersOnMap();
  renderPoiResultCards(filtered);
}

/* Xử lý bản đồ 60fps: Cắt tỉa khung nhìn (Viewport Culling) + Gom cụm thông minh (Screen-Space Clustering) */
function renderPoiMarkersOnMap() {
  poiLayer.clearLayers();
  const items = state.poiItems || [];
  if (!items.length || !state.activePoiLayers.length) {
    if (state.is3D && !state.cssTiltFallback) globe3D.syncPoiMarkers([], "#38bdf8", null);
    return;
  }

  const zoom = map ? map.getZoom() : 14;
  const viewBounds = map ? map.getBounds().pad(0.22) : null;
  const visible = viewBounds
    ? items.filter((p) => viewBounds.contains([p.lat, p.lng]))
    : items;

  if (zoom <= 16 && visible.length > 14 && map) {
    const thresholdPx = zoom <= 13 ? 46 : 40;
    const clusters = [];
    for (let i = 0; i < visible.length; i++) {
      const p = visible[i];
      const pt = map.latLngToLayerPoint([p.lat, p.lng]);
      let matched = null;
      for (let j = 0; j < clusters.length; j++) {
        const c = clusters[j];
        if (Math.hypot(c.px - pt.x, c.py - pt.y) < thresholdPx) { matched = c; break; }
      }
      if (matched) matched.items.push(p);
      else clusters.push({ px: pt.x, py: pt.y, items: [p] });
    }

    clusters.forEach((c) => {
      if (c.items.length === 1) {
        const poi = c.items[0];
        const icon = L.divIcon({
          className: "",
          html: `<div class="poi-marker" style="background:${poi.color}">${poi.icon}</div>`,
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });
        L.marker([poi.lat, poi.lng], { icon }).addTo(poiLayer).on("click", () => focusPlace(poi, true));
      } else {
        const avgLat = c.items.reduce((s, it) => s + it.lat, 0) / c.items.length;
        const avgLng = c.items.reduce((s, it) => s + it.lng, 0) / c.items.length;
        const icon = L.divIcon({
          className: "",
          html: `<div class="poi-cluster" title="Chạm để phóng to ${c.items.length} địa điểm">${c.items.length}</div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17]
        });
        L.marker([avgLat, avgLng], { icon })
          .addTo(poiLayer)
          .on("click", () => map.flyTo([avgLat, avgLng], Math.min(18, zoom + 2), { duration: 0.55 }));
      }
    });
  } else {
    const showLabel = zoom >= 18;
    const trimLabel = (txt, max = 22) => {
      const s = String(txt || "").trim();
      if (s.length <= max) return s;
      const cut = s.slice(0, max);
      const sp = cut.lastIndexOf(" ");
      return `${(sp > 8 ? cut.slice(0, sp) : cut).trim()}…`;
    };
    visible.slice(0, 140).forEach((poi) => {
      const html = showLabel
        ? `<div class="poi-marker-labeled"><span class="poi-dot" style="background:${poi.color}">${poi.icon}</span><span class="poi-lbl-txt">${trimLabel(poi.name, 22)}</span></div>`
        : `<div class="poi-marker" style="background:${poi.color}">${poi.icon}</div>`;
      const icon = L.divIcon({
        className: "",
        html,
        iconSize: showLabel ? null : [24, 24],
        iconAnchor: showLabel ? [12, 12] : [12, 12]
      });
      L.marker([poi.lat, poi.lng], { icon }).addTo(poiLayer).on("click", () => focusPlace(poi, true));
    });
  }

  if (state.is3D && !state.cssTiltFallback) {
    globe3D.syncPoiMarkers(items.slice(0, 90), "#38bdf8", (poi) => focusPlace(poi, true));
  }
}

function renderPoiResultCards(items) {
  el.poiResultStrip.innerHTML = "";
  if (!items.length) {
    const names = state.activePoiLayers.map((id) => getPoiLayer(id).short).slice(0, 4).join(", ");
    el.poiStatus.textContent = `Chưa thấy ${names || "địa điểm"} trong khung này (bấm 🔎 Tự quét hoặc kéo sang khu dân cư)`;
    el.poiResultStrip.classList.add("hidden");
    return;
  }
  el.poiStatus.textContent = `Đang hiện ${items.length} điểm (${state.activePoiLayers.length} hạng mục bật · tự gom cụm)`;
  const frag = document.createDocumentFragment();
  items.slice(0, 32).forEach((poi) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "poi-card";
    card.innerHTML = `<strong>${poi.icon} ${poi.name}</strong><span>${poi.distLabel || "Cách tâm"} ${formatDistance(poi.dist)}</span>`;
    card.addEventListener("click", () => focusPlace(poi, true));
    frag.appendChild(card);
  });
  el.poiResultStrip.appendChild(frag);
  el.poiResultStrip.classList.remove("hidden");
}

function handleMapMovedForPoi() {
  if (!state.activePoiLayers.length || state.navLiveActive) {
    el.btnScanThisArea.classList.add("hidden");
    return;
  }
  const c = getCurrentCenter();
  const moved = state.lastPoiScanCenter
    ? haversineMeters(c.lat, c.lng, state.lastPoiScanCenter.lat, state.lastPoiScanCenter.lng)
    : 9999;
  if (moved > 750) {
    if (state.autoScanPoi) {
      clearTimeout(autoScanTimer);
      autoScanTimer = setTimeout(() => discoverCurrentAreaCategories(false, false), 900);
    } else {
      el.btnScanThisArea.classList.remove("hidden");
    }
  }
}

async function togglePoiLayer(layerId, forceOn = null) {
  const exists = state.activePoiLayers.includes(layerId);
  const nextOn = forceOn === null ? !exists : forceOn;
  if (nextOn && !exists) state.activePoiLayers = [...state.activePoiLayers, layerId];
  else if (!nextOn && exists) state.activePoiLayers = state.activePoiLayers.filter((id) => id !== layerId);
  else if (nextOn && exists) {
    await refreshActivePoiLayers(false);
    return;
  }

  saveJson(STORAGE_KEYS.poiLayers, state.activePoiLayers);
  renderPoiCategories();
  const cfg = getPoiLayer(layerId);
  if (!state.activePoiLayers.length) {
    clearPoiMarkersOnly();
    showToast(`Đã tắt hạng mục ${cfg.icon} ${cfg.label}`);
    return;
  }

  // Nếu đã có sẵn dữ liệu tự quét quanh vùng hiện tại -> bật/tắt tức thì 0ms!
  const c = getCurrentCenter();
  const isNearCached = state.discoveredPoiItems.length > 0 &&
    state.lastPoiScanCenter &&
    haversineMeters(c.lat, c.lng, state.lastPoiScanCenter.lat, state.lastPoiScanCenter.lng) < 1200;

  if (isNearCached) {
    syncPoiItemsFromPool();
    showToast(nextOn ? `Đã bật ${cfg.icon} ${cfg.label}` : `Đã tắt ${cfg.icon} ${cfg.label}`);
    return;
  }

  showToast(nextOn ? `Đang quét ${cfg.icon} ${cfg.label}…` : `Đã tắt ${cfg.icon} ${cfg.label}`);
  await refreshActivePoiLayers(false);
}

function clearPoiMarkersOnly() {
  poiLayer.clearLayers();
  state.poiItems = [];
  el.btnScanThisArea.classList.add("hidden");
  if (state.is3D && !state.cssTiltFallback) globe3D.syncPoiMarkers([], "#38bdf8", null);
  el.poiResultStrip.classList.add("hidden");
  el.poiResultStrip.innerHTML = "";
  el.poiStatus.textContent = 'Bấm "🔎 Tự quét" hoặc chọn từng hạng mục bên dưới';
}

function clearAllPoiLayers(notify = true) {
  state.activePoiLayers = [];
  saveJson(STORAGE_KEYS.poiLayers, []);
  clearPoiMarkersOnly();
  renderPoiCategories();
  if (notify) showToast("Đã tắt tất cả 21 hạng mục địa điểm");
}

async function refreshActivePoiLayers(forceRefresh = false) {
  if (!state.activePoiLayers.length) { clearPoiMarkersOnly(); return; }
  const center = getCurrentCenter();
  const bounds = !state.is3D && map ? map.getBounds() : null;
  const radius = getCurrentZoom() <= 13 ? 4000 : 2500;
  const names = state.activePoiLayers.map((id) => getPoiLayer(id).short).slice(0, 4).join(", ");
  el.poiStatus.textContent = `Đang quét ${names}…`;
  el.btnScanThisArea.classList.add("hidden");

  const items = await fetchMultiPoiLayers(center, state.activePoiLayers, radius, forceRefresh, bounds);
  if (items === null) {
    el.poiStatus.textContent = "Máy chủ OSM đang bận — bấm 🔄 để thử lại";
    showToast("Máy chủ Overpass OSM tạm bận");
    return;
  }

  state.lastPoiScanCenter = { lat: center.lat, lng: center.lng };
  state.poiItems = items;
  // Cập nhật đếm tạm cho các lớp vừa quét
  const nextCounts = { ...state.discoveredCounts };
  state.activePoiLayers.forEach((id) => { nextCounts[id] = 0; });
  items.forEach((it) => { nextCounts[it.layerId] = (nextCounts[it.layerId] || 0) + 1; });
  state.discoveredCounts = nextCounts;

  renderPoiCategories();
  renderPoiMarkersOnMap();
  renderPoiResultCards(items);
}

/* ---------- BASEMAPS, FILTERS, SWIPE, MEASURE, RADAR, 3D ---------- */
function applyBasemap(id, notify = true) {
  const cfg = BASEMAPS.find((b) => b.id === id) || BASEMAPS[0];
  state.basemapId = cfg.id; localStorage.setItem(STORAGE_KEYS.basemap, cfg.id);
  if (activeTileLayer) map.removeLayer(activeTileLayer);
  const tileOpts = {
    maxZoom: cfg.maxZoom,
    attribution: cfg.attribution,
    keepBuffer: 5,
    updateWhenZooming: false,
    updateInterval: 100
  };
  if (cfg.subdomains) tileOpts.subdomains = cfg.subdomains;
  activeTileLayer = L.tileLayer(cfg.url, tileOpts).addTo(map);
  el.swipeLeftLabel.textContent = `Trái: ${cfg.name}`;
  if (state.compareBasemapId === cfg.id) { const alt = BASEMAPS.find((b) => b.id !== cfg.id); if (alt) state.compareBasemapId = alt.id; renderSwipeSelect(); if (state.swipeActive) mountCompareLayer(); }
  renderBasemapOptions();
  if (notify) showToast(`Nguồn ảnh: ${cfg.name}`);
}

function applyFilter(id, notify = true) {
  const cfg = SPECTRUM_FILTERS.find((f) => f.id === id) || SPECTRUM_FILTERS[0];
  state.filterId = cfg.id; localStorage.setItem(STORAGE_KEYS.filter, cfg.id);
  SPECTRUM_FILTERS.forEach((f) => { if (f.className) { el.map.classList.remove(f.className); el.map3d.classList.remove(f.className); } });
  if (cfg.className) { el.map.classList.add(cfg.className); el.map3d.classList.add(cfg.className); }
  renderFilterOptions();
  if (notify) showToast(`Quang phổ: ${cfg.label}`);
}

function renderBasemapOptions() {
  el.basemapGrid.innerHTML = "";
  BASEMAPS.forEach((b) => {
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = `basemap-card ${b.id === state.basemapId ? "active" : ""}`;
    btn.innerHTML = `<strong>${b.name}</strong><span>${b.desc}</span>`;
    btn.addEventListener("click", () => applyBasemap(b.id));
    el.basemapGrid.appendChild(btn);
  });
}

function renderFilterOptions() {
  el.filterGrid.innerHTML = "";
  SPECTRUM_FILTERS.forEach((f) => {
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = `filter-chip ${f.id === state.filterId ? "active" : ""}`;
    btn.textContent = f.label;
    btn.addEventListener("click", () => applyFilter(f.id));
    el.filterGrid.appendChild(btn);
  });
}

function renderSwipeSelect() {
  el.swipeRightSelect.innerHTML = "";
  BASEMAPS.forEach((b) => {
    const opt = document.createElement("option");
    opt.value = b.id; opt.textContent = b.name;
    if (b.id === state.compareBasemapId) opt.selected = true;
    el.swipeRightSelect.appendChild(opt);
  });
}

function mountCompareLayer() {
  if (compareTileLayer) map.removeLayer(compareTileLayer);
  const cfg = BASEMAPS.find((b) => b.id === state.compareBasemapId) || BASEMAPS[2];
  const cmpOpts = { pane: "comparePane", maxZoom: cfg.maxZoom, keepBuffer: 4, updateWhenZooming: false };
  if (cfg.subdomains) cmpOpts.subdomains = cfg.subdomains;
  compareTileLayer = L.tileLayer(cfg.url, cmpOpts).addTo(map);
  compareTileLayer.on("load", updateSwipeClip);
  requestAnimationFrame(updateSwipeClip);
}

function updateSwipeClip() {
  if (!state.swipeActive || !compareTileLayer) return;
  const container = compareTileLayer.getContainer();
  if (!container) return;
  const size = map.getSize(), splitX = Math.round(size.x * state.swipeRatio);
  const nw = map.containerPointToLayerPoint([splitX, 0]), se = map.containerPointToLayerPoint([size.x, size.y]);
  container.style.clip = `rect(${nw.y}px, ${se.x}px, ${se.y}px, ${nw.x}px)`;
  el.swipeHandle.style.left = `${state.swipeRatio * 100}%`;
}

function toggleSwipe(force) {
  const next = typeof force === "boolean" ? force : !state.swipeActive;
  if (next && state.is3D) toggle3D(false);
  state.swipeActive = next; el.btnSwipe.classList.toggle("active", next); el.swipeOverlay.classList.toggle("hidden", !next);
  if (next) {
    closePanels();
    if (state.measureActive) toggleMeasure(false);
    if (state.radarActive) toggleRadar(false);
    if (state.poiActive) togglePoi(false);
    mountCompareLayer(); showToast("Kéo thanh giữa để so sánh 2 nguồn ảnh");
  } else if (compareTileLayer) { map.removeLayer(compareTileLayer); compareTileLayer = null; }
}

function initSwipeDragging() {
  let dragging = false;
  const move = (x) => { const r = (el.mapStage || el.map || el.app).getBoundingClientRect(); state.swipeRatio = Math.min(0.92, Math.max(0.08, (x - r.left) / r.width)); updateSwipeClip(); };
  el.swipeHandle.addEventListener("pointerdown", (ev) => { dragging = true; el.swipeHandle.setPointerCapture(ev.pointerId); move(ev.clientX); });
  el.swipeHandle.addEventListener("pointermove", (ev) => { if (dragging) move(ev.clientX); });
  const end = () => { dragging = false; };
  el.swipeHandle.addEventListener("pointerup", end); el.swipeHandle.addEventListener("pointercancel", end);
}

function toggleMeasure(force) {
  const next = typeof force === "boolean" ? force : !state.measureActive;
  if (next && state.is3D) toggle3D(false);
  state.measureActive = next; el.btnMeasure.classList.toggle("active", next); el.measureBar.classList.toggle("hidden", !next);
  if (next) {
    closePanels(); closeMapActionSheet(); stopPickOnMapForCrm(); stopZoneDrawing();
    if (state.swipeActive) toggleSwipe(false);
    if (state.radarActive) toggleRadar(false);
    if (state.poiActive) togglePoi(false);
    if (state.tourActive) stopTour(false);
    el.detailCard.classList.add("hidden"); setMeasureMode(state.measureMode);
  } else { clearMeasurePoints(); clearRadiusRings(); }
}

function setMeasureMode(mode) {
  state.measureMode = mode;
  document.querySelectorAll("#measureBar .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
  const isRadius = mode === "radius";
  el.measureLinearPane.classList.toggle("hidden", isRadius); el.measureRadiusPane.classList.toggle("hidden", !isRadius);
  if (isRadius) { clearMeasurePoints(); drawRadiusAt(state.radiusCenter || map.getCenter()); }
  else { clearRadiusRings(); redrawMeasure(); }
}

async function handleMapClick(ev) {
  if (state.drawingZone) {
    state.zoneDraftPoints.push(ev.latlng);
    redrawZoneDraft();
    return;
  }
  if (state.pickTarget) {
    const mode = state.pickTarget;
    stopPickOnMapForCrm();
    if (mode === "crm") {
      setCrmFormCoords(ev.latlng);
      el.crmPanel.classList.remove("hidden"); el.btnCrm.classList.add("active"); switchCrmTab("form");
      showToast("Đã chấm tọa độ · Đang tự điền địa chỉ…");
      const addr = await reverseGeocodeCaMau(ev.latlng.lat, ev.latlng.lng);
      if (addr && !el.crmAddress.value.trim()) el.crmAddress.value = addr;
    } else if (mode === "navA" || mode === "navB") {
      const addr = (await reverseGeocodeCaMau(ev.latlng.lat, ev.latlng.lng)) || `${ev.latlng.lat.toFixed(4)}, ${ev.latlng.lng.toFixed(4)}`;
      const pt = { lat: ev.latlng.lat, lng: ev.latlng.lng, name: addr };
      if (mode === "navA") { state.navOrigin = pt; el.navFromInput.value = addr; }
      else { state.navDestination = pt; el.navToInput.value = addr; }
      openNavPanel();
      if (state.navOrigin && state.navDestination) calculateNavigationRoutes();
    } else if (mode === "myGps") {
      const { lat, lng } = ev.latlng;
      renderUserGpsOnMaps(lat, lng, 25);
      el.gpsPermBanner?.classList.add("hidden");
      const unit = findMergedUnitAt(lat, lng);
      const label = unit ? `Vị trí tôi · ${unit.name}` : "Vị trí hiện tại (chọn thủ công)";
      showToast(`📍 Đã đặt vị trí hiện tại tại ${unit ? unit.name : `${lat.toFixed(4)}, ${lng.toFixed(4)}`}`, 3000);
      exploreAreaAt(lat, lng, { unit, focusLabel: label });
    } else if (mode === "tourStop") {
      const unit = findMergedUnitAt(ev.latlng.lat, ev.latlng.lng);
      const addr = (await reverseGeocodeCaMau(ev.latlng.lat, ev.latlng.lng)) || (unit ? `Điểm dừng tại ${unit.name}` : `${ev.latlng.lat.toFixed(4)}, ${ev.latlng.lng.toFixed(4)}`);
      addPlaceToTourDraft({
        id: `map_${Date.now().toString(36)}`,
        icon: "📍",
        name: addr,
        shortName: addr.length > 34 ? `${addr.slice(0, 32)}…` : addr,
        ward: unit?.name || "Tỉnh Cà Mau",
        lat: ev.latlng.lat,
        lng: ev.latlng.lng,
        zoom: 16,
        desc: unit ? `Điểm dừng tự chọn tại ${unit.name}.` : "Điểm dừng tự chọn trên bản đồ."
      }, true);
    }
    return;
  }
  if (!el.mapActionSheet.classList.contains("hidden")) { closeMapActionSheet(); return; }
  if (state.measureActive) {
    if (state.measureMode === "radius") drawRadiusAt(ev.latlng);
    else { state.measurePoints.push(ev.latlng); redrawMeasure(); }
    return;
  }
  if (!state.navLiveActive) {
    if (state.svActive) {
      openStreetViewAt(ev.latlng.lat, ev.latlng.lng);
      return;
    }
    if (state.gmActive) {
      openGoogleMapsPlaces(state.gmQuery, ev.latlng.lat, ev.latlng.lng);
      return;
    }
    exploreAreaAt(ev.latlng.lat, ev.latlng.lng);
  }
}

function computeGeodesicArea(pts) {
  if (pts.length < 3) return 0;
  const R = 6378137, rad = Math.PI / 180;
  let total = 0;
  for (let i = 0; i < pts.length; i++) { const p1 = pts[i], p2 = pts[(i + 1) % pts.length]; total += (p2.lng - p1.lng) * rad * (2 + Math.sin(p1.lat * rad) + Math.sin(p2.lat * rad)); }
  return Math.abs((total * R * R) / 2);
}

function getCurrentMeasureMetric() {
  const pts = state.measurePoints;
  if (state.measureMode === "distance" && pts.length >= 2) {
    let dist = 0; for (let i = 1; i < pts.length; i++) dist += map.distance(pts[i - 1], pts[i]);
    return { valid: true, type: "distance", label: `Chiều dài ${formatDistance(dist)}`, dist };
  }
  if (state.measureMode === "area" && pts.length >= 3) {
    const area = computeGeodesicArea(pts);
    let perim = 0; for (let i = 0; i < pts.length; i++) perim += map.distance(pts[i], pts[(i + 1) % pts.length]);
    return { valid: true, type: "area", label: `${formatArea(area)} · Chu vi ${formatDistance(perim)}`, area, perim };
  }
  return { valid: false };
}

function redrawMeasure() {
  measureLayer.clearLayers();
  const pts = state.measurePoints;
  pts.forEach((pt) => L.marker(pt, { interactive: false, icon: L.divIcon({ className: "", html: '<div class="measure-dot"></div>', iconSize: [12, 12], iconAnchor: [6, 6] }) }).addTo(measureLayer));
  if (state.measureMode === "distance") {
    if (pts.length >= 2) L.polyline(pts, { color: "#facc15", weight: 3, dashArray: "7 6" }).addTo(measureLayer);
    el.measureValue.textContent = !pts.length ? "Chạm bản đồ thả điểm đo chiều dài" : pts.length === 1 ? "Đã đặt 1 điểm · Chạm điểm tiếp theo" : `${getCurrentMeasureMetric().label} (${pts.length} điểm)`;
  } else if (state.measureMode === "area") {
    if (pts.length === 2) L.polyline(pts, { color: "#38bdf8", weight: 2.5, dashArray: "5 5" }).addTo(measureLayer);
    else if (pts.length >= 3) L.polygon(pts, { color: "#38bdf8", weight: 2.5, fillColor: "#38bdf8", fillOpacity: 0.24 }).addTo(measureLayer);
    el.measureValue.textContent = pts.length < 3 ? `Đã chấm ${pts.length}/3 điểm để tạo vùng đo diện tích` : `Diện tích: ${getCurrentMeasureMetric().label}`;
  }
  const canSave = getCurrentMeasureMetric().valid;
  el.btnSaveShape.classList.toggle("hidden", !canSave);
  el.btnExportGeoQuick.classList.toggle("hidden", !canSave);
}

function clearMeasurePoints() {
  state.measurePoints = []; measureLayer.clearLayers();
  el.btnSaveShape.classList.add("hidden"); el.btnExportGeoQuick.classList.add("hidden");
  if (state.measureActive && state.measureMode !== "radius") redrawMeasure();
}

function openSaveShapeModal() {
  const m = getCurrentMeasureMetric(); if (!m.valid) return;
  el.shapeModalSummary.textContent = m.label; el.shapeNameInput.value = "";
  el.shapeModal.classList.remove("hidden"); setTimeout(() => el.shapeNameInput.focus(), 50);
}

function confirmSaveShape() {
  const m = getCurrentMeasureMetric(); if (!m.valid) return;
  const name = el.shapeNameInput.value.trim() || (m.type === "area" ? `Vùng đo #${state.savedShapes.length + 1}` : `Tuyến đo #${state.savedShapes.length + 1}`);
  state.savedShapes.unshift({ id: `shape_${Date.now()}`, name, type: m.type, summary: m.label, coords: state.measurePoints.map((p) => [Number(p.lat.toFixed(6)), Number(p.lng.toFixed(6))]), createdAt: new Date().toISOString() });
  saveJson(STORAGE_KEYS.shapes, state.savedShapes);
  el.shapeModal.classList.add("hidden"); renderSavedShapesOnMap(); showToast(`Đã lưu: ${name}`);
}

function renderSavedShapesOnMap() {
  savedShapeLayer.clearLayers();
  if (!state.showSavedShapes) return;
  state.savedShapes.forEach((sh) => {
    if (!Array.isArray(sh.coords) || sh.coords.length < 2) return;
    if (sh.type === "area" && sh.coords.length >= 3) L.polygon(sh.coords, { color: "#34d399", weight: 2, fillColor: "#34d399", fillOpacity: 0.18 }).bindTooltip(`${sh.name} (${sh.summary})`, { sticky: true, className: "corridor-label" }).addTo(savedShapeLayer);
    else L.polyline(sh.coords, { color: "#f59e0b", weight: 3 }).bindTooltip(`${sh.name} (${sh.summary})`, { sticky: true, className: "corridor-label" }).addTo(savedShapeLayer);
  });
}

function buildGeoJsonCollection(includeActiveDraft = false, customersOnly = false) {
  const features = [];
  if (!customersOnly) {
    state.userPins.forEach((pin) => features.push({ type: "Feature", properties: { name: pin.name, category: "pin", dms: formatDMS(pin.lat, pin.lng) }, geometry: { type: "Point", coordinates: [pin.lng, pin.lat] } }));
    const pushShape = (name, type, summary, coords) => {
      if (type === "area" && coords.length >= 3) { const ring = coords.map(([la, ln]) => [ln, la]); ring.push(ring[0]); features.push({ type: "Feature", properties: { name, kind: "area", summary }, geometry: { type: "Polygon", coordinates: [ring] } }); }
      else if (coords.length >= 2) features.push({ type: "Feature", properties: { name, kind: "distance", summary }, geometry: { type: "LineString", coordinates: coords.map(([la, ln]) => [ln, la]) } });
    };
    state.savedShapes.forEach((sh) => pushShape(sh.name, sh.type, sh.summary, sh.coords));
    state.zones.forEach((z) => pushShape(z.name, "area", "Địa bàn bán hàng", z.coords));
    if (includeActiveDraft && getCurrentMeasureMetric().valid) { const m = getCurrentMeasureMetric(); pushShape("Đo hiện tại", m.type, m.label, state.measurePoints.map((p) => [p.lat, p.lng])); }
  }
  state.customers.forEach((c) => features.push({ type: "Feature", properties: { name: c.name, category: "customer", labelId: c.labelId, label: getCrmLabel(c.labelId).name, phone: c.phone, address: c.address, nextVisit: c.nextVisit, note: c.note, checkins: c.checkins || [] }, geometry: { type: "Point", coordinates: [c.lng, c.lat] } }));
  return { type: "FeatureCollection", features };
}

function downloadGeoJson(includeActiveDraft = false, customersOnly = false) {
  const fc = buildGeoJsonCollection(includeActiveDraft, customersOnly);
  if (!fc.features.length) { showToast("Chưa có dữ liệu để xuất"); return; }
  triggerFileDownload(JSON.stringify(fc, null, 2), `${customersOnly ? "camau-khach-hang" : "camau-satellite"}-${new Date().toISOString().slice(0, 10)}.geojson`, "application/geo+json;charset=utf-8");
  showToast(`Đã tải file .geojson (${fc.features.length} đối tượng)`);
}

function drawRadiusAt(latlng) {
  state.radiusCenter = latlng; radiusLayer.clearLayers();
  const radiusM = state.radiusKm * 1000;
  L.circle(latlng, { radius: radiusM, color: "#38bdf8", weight: 2, fillColor: "#38bdf8", fillOpacity: 0.14 }).addTo(radiusLayer);
  if (state.radiusKm >= 3) L.circle(latlng, { radius: radiusM / 2, color: "#7dd3fc", weight: 1.2, dashArray: "5 6", fillOpacity: 0 }).addTo(radiusLayer);
  L.marker(latlng, { interactive: false, icon: L.divIcon({ className: "", html: '<div class="measure-dot"></div>', iconSize: [12, 12], iconAnchor: [6, 6] }) }).addTo(radiusLayer);
  el.radiusValue.textContent = `Bán kính ${state.radiusKm} km · Diện tích vùng ${(Math.PI * state.radiusKm * state.radiusKm).toFixed(1)} km²`;
}
function clearRadiusRings() { radiusLayer.clearLayers(); state.radiusCenter = null; el.radiusValue.textContent = "Chọn bán kính hoặc chạm bản đồ để đặt tâm"; }

async function toggleRadar(force) {
  const next = typeof force === "boolean" ? force : !state.radarActive;
  if (next && state.is3D) toggle3D(false);
  state.radarActive = next; el.btnRadar.classList.toggle("active", next); el.radarBar.classList.toggle("hidden", !next);
  if (el.chkRadarLayer) el.chkRadarLayer.checked = next;
  if (next) {
    closePanels();
    if (state.swipeActive) toggleSwipe(false);
    if (state.measureActive) toggleMeasure(false);
    if (state.poiActive) togglePoi(false);
    if (map.getZoom() > 13) map.flyTo(map.getCenter(), 11, { duration: 0.8 });
    await loadRainViewer();
  } else { stopRadarPlayback(); if (radarTileLayer) { map.removeLayer(radarTileLayer); radarTileLayer = null; } }
}

async function loadRainViewer() {
  el.radarTimeLabel.textContent = "Đang đồng bộ radar mưa…";
  try {
    const res = await fetch("https://api.rainviewer.com/public/weather-maps.json");
    if (!res.ok) throw new Error();
    const data = await res.json();
    const frames = [...(data.radar?.past || []), ...(data.radar?.nowcast || [])];
    if (!frames.length) throw new Error();
    state.radarHost = data.host || "https://tilecache.rainviewer.com"; state.radarFrames = frames; state.radarIndex = frames.length - 1;
    el.radarSlider.max = String(frames.length - 1); el.radarSlider.value = String(state.radarIndex);
    showRadarFrame(state.radarIndex); state.radarPlaying = true; startRadarPlayback();
  } catch { el.radarTimeLabel.textContent = "Không tải được radar mưa"; showToast("Không thể kết nối máy chủ Radar mưa"); }
}

function showRadarFrame(idx) {
  const frame = state.radarFrames[idx]; if (!frame || !state.radarActive) return;
  state.radarIndex = idx; el.radarSlider.value = String(idx);
  const d = new Date(frame.time * 1000);
  el.radarTimeLabel.textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} ${frame.time * 1000 > Date.now() + 60000 ? "(Dự báo)" : "(Thực tế)"}`;
  if (radarTileLayer) map.removeLayer(radarTileLayer);
  radarTileLayer = L.tileLayer(`${state.radarHost}${frame.path}/256/{z}/{x}/{y}/2/1_1.png`, { pane: "radarPane", opacity: 0.65, maxNativeZoom: 7, maxZoom: 20 }).addTo(map);
}
function startRadarPlayback() { clearInterval(state.radarTimer); el.btnRadarPlay.textContent = "Tạm dừng"; state.radarTimer = setInterval(() => { if (state.radarActive && state.radarFrames.length) showRadarFrame((state.radarIndex + 1) % state.radarFrames.length); }, 850); }
function stopRadarPlayback() { clearInterval(state.radarTimer); el.btnRadarPlay.textContent = "Phát lại"; }

function toggle3D(force, silent = false) {
  const next = typeof force === "boolean" ? force : !state.is3D;
  if (next === state.is3D) return;
  if (next) {
    closePanels(); closeMapActionSheet(); stopPickOnMapForCrm(); stopZoneDrawing();
    if (state.swipeActive) toggleSwipe(false);
    if (state.measureActive) toggleMeasure(false);
    if (state.radarActive) toggleRadar(false);

    const c = map.getCenter();
    const ok = globe3D.enter(c, map.getZoom());
    state.is3D = true; el.btn3D.classList.add("active"); el.app.classList.add("mode-3d");
    trackFeatureUse("3d");
    if (ok) {
      state.cssTiltFallback = false; syncAll3DMarkers();
      if (state.activeRoute) globe3D.setRouteLine(state.activeRoute.roadCoords);
      if (state.showWardBounds) {
        globe3D.setUnits64Layer(buildBoldUnits64GeoJson(), true);
        if (state.selectedUnitNo) globe3D.setSelectedUnitNo(state.selectedUnitNo);
      }
      if (state.userGpsPos) globe3D.setUserGpsMarker(state.userGpsPos.lat, state.userGpsPos.lng);
      el.controls3D.classList.remove("hidden");
      if (!silent) showToast("3D Lai: Ảnh Vệ tinh + Khối nhà 3D · Kéo ☀️ đổi ánh sáng Ngày/Đêm");
    } else { state.cssTiltFallback = true; el.map.classList.add("css-tilt-3d"); if (!silent) showToast("Chế độ 3D Nghiêng"); }
  } else {
    closeFlightSimHud(false);
    stopRouteFly3D(false);
    state.is3D = false; el.btn3D.classList.remove("active"); el.app.classList.remove("mode-3d"); el.controls3D.classList.add("hidden");
    if (state.cssTiltFallback) { el.map.classList.remove("css-tilt-3d"); state.cssTiltFallback = false; }
    else { const cam = globe3D.exit(); if (cam) { map.setView([cam.lat, cam.lng], cam.zoom, { animate: false }); renderTelemetry(cam.lat, cam.lng, cam.zoom); } }
    if (!silent) showToast("Đã trở về Vệ tinh 2D HD");
  }
}

function syncAll3DMarkers() {
  if (!state.is3D || state.cssTiltFallback) return;
  const places = state.categoryId === "all" ? getAllPlaces() : getFilteredPlaces();
  globe3D.syncMarkers(places, state.activeLandmarkId, (place) => { if (state.tourActive) stopTour(false); focusPlace(place, true); });
  globe3D.setMarkersVisible(state.showMarkers);
  if (state.poiItems.length) globe3D.syncPoiMarkers(state.poiItems, state.poiColor, (poi) => focusPlace(poi, true));
  globe3D.syncCustomerMarkers(state.showCustomers && state.crmUnlocked ? getFilteredCustomers() : [], getCrmLabel, (cust) => focusPlace(customerToPlace(cust), true));
  globe3D.syncCivicMarkers(getActiveCivicPlaces(), getCivicGroup, (item) => focusPlace(civicToPlace(item), true));
}

/* ---------- DIGITAL TWIN 3D SIÊU THỰC (/3dmap/?embed=1 + POSTMESSAGE SYNC) ---------- */
function postToTwin3D(payload) {
  if (!el.twin3dFrame?.contentWindow) return;
  try {
    el.twin3dFrame.contentWindow.postMessage(payload, window.location.origin);
  } catch {}
}

function resolveTwin3DTarget(options = {}) {
  const cur = getCurrentCenter();
  const curZ = getCurrentZoom();
  const hasExplicit = Number.isFinite(Number(options.lat)) && Number.isFinite(Number(options.lng));
  let lat = hasExplicit ? Number(options.lat) : cur.lat;
  let lng = hasExplicit ? Number(options.lng) : cur.lng;
  let zoom;

  const inCityBox = lat >= 9.10 && lat <= 9.25 && lng >= 105.05 && lng <= 105.25;
  if (hasExplicit) {
    zoom = Math.max(15.6, Math.min(18.6, Number(options.zoom) || 17.0));
  } else if (curZ < 12.2) {
    // Đang ở góc nhìn toàn tỉnh -> đáp thẳng trung tâm TP. Cà Mau để thấy 59.039 tòa nhà PBR
    lat = 9.1778;
    lng = 105.1508;
    zoom = 16.4;
  } else if (inCityBox) {
    zoom = Math.max(15.4, Math.min(18.8, curZ - 0.5));
  } else {
    zoom = Math.max(14.2, Math.min(17.5, curZ - 0.6));
  }

  const pitch = Number.isFinite(Number(options.pitch)) ? Number(options.pitch) : 60;
  const bearing = Number.isFinite(Number(options.bearing)) ? Number(options.bearing) : -18;
  const hour = Number.isFinite(Number(options.hour))
    ? Number(options.hour)
    : (state.is3D && el.solarSlider ? Number(el.solarSlider.value) : 9.75);
  const label = typeof options.label === "string" ? options.label.trim() : "";
  return { lat, lng, zoom, pitch, bearing, hour, label };
}

function openTwin3D(options = {}) {
  if (!el.twin3dOverlay || !el.twin3dFrame) return;
  closePanels();
  closeMapActionSheet();
  closeFlightSimHud(false);
  stopRouteFly3D(false);
  if (state.tourActive) stopTour(false);
  if (state.swipeActive) toggleSwipe(false);

  const target = resolveTwin3DTarget(options);
  try {
    globe3D?.stopOrbit?.();
    globe3D?.stopFlightSim?.(false);
  } catch {}
  if (state.is3D) toggle3D(false, true);

  const params = new URLSearchParams();
  params.set(
    "v",
    `${target.lng.toFixed(5)},${target.lat.toFixed(5)},${target.zoom.toFixed(2)},${Math.round(target.pitch)},${Math.round(target.bearing)}`
  );
  params.set("h", target.hour.toFixed(2));
  const embedUrl = `../3dmap/?embed=1#${params.toString()}`;

  state.isTwin3D = true;
  el.twin3dOverlay.classList.remove("hidden");
  el.twin3dOverlay.setAttribute("aria-hidden", "false");
  el.btn3dTwin?.classList.add("active");
  trackFeatureUse("3d");

  if (!state.twin3dLoaded) {
    el.twin3dLoader?.classList.remove("hidden");
    state.twin3dLoaded = true;
    el.twin3dFrame.src = embedUrl;
  } else {
    el.twin3dLoader?.classList.add("hidden");
    postToTwin3D({ type: "CAMAU_3D_SET_ACTIVE", active: true });
    postToTwin3D({
      type: "CAMAU_3D_FLY",
      lng: target.lng,
      lat: target.lat,
      zoom: target.zoom,
      pitch: target.pitch,
      bearing: target.bearing,
      hour: target.hour,
      instant: false,
      label: target.label
    });
  }
}

function closeTwin3D(targetMode = "2d", camFromChild = null) {
  if (!state.isTwin3D) return;
  state.isTwin3D = false;
  el.twin3dOverlay?.classList.add("hidden");
  el.twin3dOverlay?.setAttribute("aria-hidden", "true");
  el.twin3dLoader?.classList.add("hidden");
  el.btn3dTwin?.classList.remove("active");
  postToTwin3D({ type: "CAMAU_3D_SET_ACTIVE", active: false });

  const cam = camFromChild || state.twin3dLastCamera;
  const hasCam = Boolean(cam && Number.isFinite(Number(cam.lat)) && Number.isFinite(Number(cam.lng)));

  if (targetMode === "hybrid3d") {
    if (!state.is3D) toggle3D(true, true);
    state.style3D = "hybrid3d";
    document.querySelectorAll("[data-3d-style]").forEach((b) => b.classList.toggle("active", b.dataset["3dStyle"] === "hybrid3d"));
    globe3D.setStyleMode("hybrid3d");
    if (hasCam && !state.cssTiltFallback && globe3D?.map) {
      globe3D.map.jumpTo({
        center: [Number(cam.lng), Number(cam.lat)],
        zoom: Math.max(9.5, Math.min(19, Number(cam.zoom) || 15.5)),
        pitch: Math.max(0, Math.min(68, Number(cam.pitch) || 58)),
        bearing: Number.isFinite(Number(cam.bearing)) ? Number(cam.bearing) : -18
      });
    }
    showToast("Đã chuyển sang 3D Lai toàn tỉnh (64 Xã/Phường)");
  } else {
    if (state.is3D) toggle3D(false, true);
    if (hasCam) {
      const z2d = Math.min(20, Math.max(10, Math.round((Number(cam.zoom) || 16) + 0.6)));
      map.setView([Number(cam.lat), Number(cam.lng)], z2d, { animate: false });
      renderTelemetry(Number(cam.lat), Number(cam.lng), z2d);
    }
    showToast("Đã quay về Bản đồ Vệ tinh 2D");
  }
}

/* ---------- LỚP CƠ QUAN HÀNH CHÍNH & CÔNG CỘNG (CÔNG AN, UBND, Y TẾ, TRƯỜNG HỌC...) ---------- */
function getAllCivicPlaces() {
  return [...CAMAU_CIVIC_PLACES, ...state.civicOsmExtras];
}

function getActiveCivicPlaces() {
  if (!state.activeCivicGroups.length) return [];
  return getAllCivicPlaces().filter((p) => state.activeCivicGroups.includes(p.groupId));
}

function civicToPlace(item) {
  const grp = getCivicGroup(item.groupId);
  const parts = [];
  if (item.address) parts.push(`Địa chỉ: ${item.address}`);
  if (item.phone) parts.push(`SĐT/Hotline: ${item.phone}`);
  if (item.desc) parts.push(item.desc);
  return {
    id: item.id,
    icon: grp.icon,
    name: item.name,
    tag: `${grp.name.toUpperCase()}`,
    lat: item.lat,
    lng: item.lng,
    zoom: 17,
    closeZoom: 19,
    phone: item.phone || item.hotline || "",
    desc: parts.join(" · ")
  };
}

function toggleCivicGroup(groupId) {
  const exists = state.activeCivicGroups.includes(groupId);
  if (exists) state.activeCivicGroups = state.activeCivicGroups.filter((id) => id !== groupId);
  else state.activeCivicGroups = [...state.activeCivicGroups, groupId];
  saveJson(STORAGE_KEYS.civicLayers, state.activeCivicGroups);
  renderCivicControls();
  renderCivicLayer();
  const grp = getCivicGroup(groupId);
  showToast(exists ? `Đã tắt lớp ${grp.name}` : `Đã bật lớp ${grp.icon} ${grp.name}`);
}

function renderCivicControls() {
  const activeCount = state.activeCivicGroups.length;
  el.civicCountBadge.textContent = activeCount > 0 ? ` (${activeCount})` : "";
  el.btnCivic.classList.toggle("active", activeCount > 0 || !el.civicPanel.classList.contains("hidden"));

  // 1. Grid 6 thẻ trong civicPanel
  el.civicToggleGrid.innerHTML = "";
  const allCivic = getAllCivicPlaces();
  CIVIC_GROUPS.forEach((grp) => {
    const on = state.activeCivicGroups.includes(grp.id);
    const cnt = allCivic.filter((p) => p.groupId === grp.id).length;
    const card = document.createElement("button");
    card.type = "button";
    card.className = `civic-toggle-card ${on ? "active" : ""}`;
    card.innerHTML = `
      <span class="civic-ico" style="background:${grp.color}">${grp.icon}</span>
      <div><strong>${grp.name}</strong><small>${cnt} điểm · ${on ? "Đang bật" : "Đang tắt"}</small></div>
    `;
    card.addEventListener("click", () => toggleCivicGroup(grp.id));
    el.civicToggleGrid.appendChild(card);
  });

  // 2. Chip nhanh trong layersPanel
  el.layersCivicQuickRow.innerHTML = "";
  CIVIC_GROUPS.forEach((grp) => {
    const on = state.activeCivicGroups.includes(grp.id);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `filter-chip ${on ? "active" : ""}`;
    chip.textContent = `${grp.icon} ${grp.short}`;
    chip.addEventListener("click", () => toggleCivicGroup(grp.id));
    el.layersCivicQuickRow.appendChild(chip);
  });
}

function renderCivicLayer() {
  civicLayer.clearLayers();
  const activeList = getActiveCivicPlaces();
  const zoom = map ? map.getZoom() : 14;
  const compactMode = zoom < 14;

  const trimCivic = (txt, max = 22) => {
    const s = String(txt || "").trim();
    if (s.length <= max) return s;
    const cut = s.slice(0, max);
    const sp = cut.lastIndexOf(" ");
    return `${(sp > 8 ? cut.slice(0, sp) : cut).trim()}…`;
  };
  activeList.forEach((item) => {
    const grp = getCivicGroup(item.groupId);
    const html = compactMode
      ? `<div class="civic-marker is-dot" style="background:${grp.color}"><span>${grp.icon}</span></div>`
      : `<div class="civic-marker"><span class="civic-dot" style="background:${grp.color}">${grp.icon}</span><span class="civic-lbl-txt">${trimCivic(item.name, 22)}</span></div>`;
    const icon = L.divIcon({
      className: "",
      html,
      iconSize: compactMode ? [24, 24] : null,
      iconAnchor: compactMode ? [12, 12] : [12, 12]
    });
    L.marker([item.lat, item.lng], { icon })
      .addTo(civicLayer)
      .on("click", () => focusPlace(civicToPlace(item), true));
  });

  if (state.is3D && !state.cssTiltFallback) {
    globe3D.syncCivicMarkers(activeList, getCivicGroup, (item) => focusPlace(civicToPlace(item), true));
  }

  // Danh sách cơ quan gần tâm nhất trong civicPanel (dùng DocumentFragment mượt 60fps)
  el.civicNearbyList.innerHTML = "";
  if (!activeList.length) {
    el.civicNearbyList.innerHTML = '<p class="backup-hint">Chạm vào một hoặc nhiều nhóm bên trên (Công an, UBND, Y tế…) để hiển thị trực tiếp lên ảnh vệ tinh.</p>';
    return;
  }

  const origin = getDistanceOrigin(true);
  const frag = document.createDocumentFragment();
  activeList
    .map((item) => ({ item, dist: haversineMeters(origin.lat, origin.lng, item.lat, item.lng) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 24)
    .forEach(({ item, dist }) => {
      const grp = getCivicGroup(item.groupId);
      const row = document.createElement("div");
      row.className = "crm-item";
      row.innerHTML = `
        <button type="button" class="crm-item-main">
          <strong><span>${grp.icon}</span> ${item.name}</strong>
          <span>${item.address || grp.name} · ${origin.label} ${formatDistance(dist)}</span>
        </button>
        <div class="crm-item-btns">
          <button type="button" class="ghost-icon sm" data-cact="3d" title="Bay 3D tới cơ quan">🛸</button>
        </div>
      `;
      row.querySelector(".crm-item-main").addEventListener("click", () => {
        closePanels();
        focusPlace(civicToPlace(item), true);
      });
      row.querySelector('[data-cact="3d"]').addEventListener("click", () => {
        closePanels();
        fly3DToPlace(civicToPlace(item));
      });
      frag.appendChild(row);
    });
  el.civicNearbyList.appendChild(frag);
}

async function scanExtraCivicFromOsm() {
  const groups = state.activeCivicGroups.length ? state.activeCivicGroups : ["police", "ubnd", "health"];
  if (!state.activeCivicGroups.length) {
    state.activeCivicGroups = [...groups];
    saveJson(STORAGE_KEYS.civicLayers, state.activeCivicGroups);
    renderCivicControls();
  }
  el.btnCivicScanOsm.textContent = "⏳ Đang quét OSM…";
  const extras = await fetchOsmCivicExtras(getCurrentCenter(), groups, 6000);
  el.btnCivicScanOsm.textContent = "🔄 Quét thêm OSM";
  if (!extras) {
    showToast("Máy chủ OSM đang bận — đang hiển thị dữ liệu cơ quan Tỉnh Cà Mau (sau sáp nhập 2025)");
    return;
  }

  const existingKeys = new Set(getAllCivicPlaces().map((p) => `${p.name.toLowerCase()}|${p.lat.toFixed(3)}|${p.lng.toFixed(3)}`));
  let added = 0;
  extras.forEach((item) => {
    const k = `${item.name.toLowerCase()}|${item.lat.toFixed(3)}|${item.lng.toFixed(3)}`;
    if (!existingKeys.has(k)) {
      state.civicOsmExtras.push(item);
      existingKeys.add(k);
      added++;
    }
  });
  renderCivicControls();
  renderCivicLayer();
  showToast(added > 0 ? `Đã quét bổ sung thêm ${added} trụ sở từ OpenStreetMap!` : "Đã cập nhật đầy đủ các trụ sở trong vùng đang xem");
}

function wardToPlace(w, unitObj = null) {
  const u = unitObj || MERGED_UNITS_64.find((x) => x.name === w.name) || { no: w.no, name: w.name, type: "phuong", detail: w.mergedFrom, lat: w.lat, lng: w.lng };
  const mergeInfo = getUnitMergeInfo(u, w);
  return {
    id: `ward_${w.id}`,
    icon: "🏙️",
    shortName: w.name,
    name: `${w.name} (#${u.no}/64)`,
    tag: `${w.areaGroup.toUpperCase()} · ${PROVINCE_MERGED_INFO.resolution}`,
    lat: w.lat,
    lng: w.lng,
    zoom: 13,
    closeZoom: 15,
    unitData: u,
    wardExtra: w,
    mergeInfo,
    desc: `Trụ sở UBND: ${w.ubnd}. Công an phường: ${w.police}. Cổng TTĐT: ${w.portal}.`
  };
}

function unit64ToPlace(u) {
  const wardMatch = MERGED_WARDS.find((w) => w.name === u.name);
  if (wardMatch) return wardToPlace(wardMatch, u);
  const mergeInfo = getUnitMergeInfo(u, null);
  return {
    id: `u64_${u.no}`,
    icon: u.type === "phuong" ? "🏙️" : "🌾",
    shortName: u.name,
    name: `${u.name} (#${u.no}/64)`,
    tag: `${u.type === "phuong" ? "PHƯỜNG MỚI" : "XÃ MỚI"} · NQ 1655/NQ-UBTVQH15`,
    lat: u.lat,
    lng: u.lng,
    zoom: 13,
    closeZoom: 15,
    unitData: u,
    wardExtra: null,
    mergeInfo,
    desc: u.no === 64
      ? "Đơn vị hành chính cấp xã duy nhất giữ nguyên hiện trạng thuộc Tỉnh Cà Mau mới (NQ 1655/NQ-UBTVQH15)."
      : `Đơn vị hành chính cấp xã thuộc Tỉnh Cà Mau mới (hiệu lực 01/07/2025 theo NQ 1655/NQ-UBTVQH15).`
  };
}

function buildBoldUnits64GeoJson() {
  const base = buildUnits64GeoJson();
  base.features.forEach((f) => {
    const u = MERGED_UNITS_64.find((x) => x.no === f.properties.no);
    if (u) f.properties.color = getUnitBoldColor(u);
  });
  return base;
}

function highlightSelectedUnit(unitNo) {
  state.selectedUnitNo = unitNo || null;
  wardPolyMap.forEach((entry, no) => {
    const isSel = no === state.selectedUnitNo;
    const isWard = entry.unit.type === "phuong";
    entry.poly.setStyle({
      color: isSel ? "#fde047" : entry.color,
      weight: isSel ? 5.2 : isWard ? 3.8 : 2.8,
      opacity: 1,
      fillColor: entry.color,
      fillOpacity: isSel ? 0.38 : isWard ? 0.28 : 0.19
    });
    if (isSel) {
      entry.halo.bringToFront();
      entry.poly.bringToFront();
    }
  });
  if (state.is3D && !state.cssTiltFallback) {
    globe3D.setSelectedUnitNo(state.selectedUnitNo);
  }
}

function selectAdminUnit(u, clickLatLng = null) {
  if (!u) return;
  if (!state.showWardBounds) toggleWardBounds(true);
  highlightSelectedUnit(u.no);
  focusPlace(unit64ToPlace(u), true);
  exploreAreaAt(clickLatLng?.lat ?? u.lat, clickLatLng?.lng ?? u.lng, { unit: u, focusLabel: u.name });
}

function buildWardBounds() {
  wardPolyMap.clear();
  // Vẽ trọn bộ polygon ranh giới ĐẬM MÀU (viền halo tối + viền màu đậm) cho đủ 64 Xã, Phường
  MERGED_UNITS_64.forEach((u) => {
    const isWard = u.type === "phuong";
    const boldColor = getUnitBoldColor(u);
    const wardMatch = MERGED_WARDS.find((w) => w.name === u.name);

    const halo = L.polygon(u.coords, {
      color: "#020617",
      weight: isWard ? 6.4 : 4.6,
      opacity: 0.78,
      fill: false,
      interactive: false
    }).addTo(wardBoundsLayer);

    const poly = L.polygon(u.coords, {
      color: boldColor,
      weight: isWard ? 3.8 : 2.8,
      opacity: 0.98,
      fillColor: boldColor,
      fillOpacity: isWard ? 0.28 : 0.19
    }).addTo(wardBoundsLayer);

    wardPolyMap.set(u.no, { poly, halo, unit: u, color: boldColor });

    poly.bindTooltip(buildUnitTooltipHtml(u, wardMatch), {
      sticky: true,
      className: "corridor-label unit-merge-tooltip"
    });
    poly.on("click", (ev) => {
      L.DomEvent.stopPropagation(ev);
      if (state.measureActive || state.pickingForCrm || state.drawingZone) return;
      selectAdminUnit(u, ev.latlng);
    });

    if (isWard) {
      L.circleMarker([u.lat, u.lng], {
        radius: 5.5,
        color: "#020617",
        weight: 2,
        fillColor: boldColor,
        fillOpacity: 1
      })
        .bindTooltip(u.name, { permanent: true, direction: "top", offset: [0, -6], className: "corridor-label ward-name-badge" })
        .on("click", (ev) => {
          L.DomEvent.stopPropagation(ev);
          selectAdminUnit(u);
        })
        .addTo(wardBoundsLayer);
    }
  });
}

function toggleWardBounds(force) {
  const next = typeof force === "boolean" ? force : !state.showWardBounds;
  state.showWardBounds = next;
  el.btnWardBounds.classList.toggle("active", next || !el.units64Panel.classList.contains("hidden"));
  el.chkWardBounds.checked = next;
  el.btnToggleWardLayerPanel.textContent = next ? "✅ Đang hiện ranh giới 64 Xã/Phường" : "🗺 Hiện ranh giới 64 Xã/Phường";
  if (next) {
    wardBoundsLayer.addTo(map);
    if (state.selectedUnitNo) highlightSelectedUnit(state.selectedUnitNo);
    if (state.is3D && !state.cssTiltFallback) {
      globe3D.setUnits64Layer(buildBoldUnits64GeoJson(), true);
      if (state.selectedUnitNo) globe3D.setSelectedUnitNo(state.selectedUnitNo);
    }
    showToast("Đã bật ranh giới ĐẬM MÀU 64 Xã, Phường Tỉnh Cà Mau (2D & 3D WebGL)", 3200);
  } else {
    map.removeLayer(wardBoundsLayer);
    if (state.is3D && !state.cssTiltFallback) globe3D.clearUnits64Layer();
  }
}

function renderUnits64List() {
  const q = normalizeVi(el.units64SearchInput.value);
  const list = MERGED_UNITS_64.filter((u) => {
    if (state.units64Filter !== "all" && u.type !== state.units64Filter) return false;
    if (!q) return true;
    return matchVi(`${u.no} ${u.name} ${u.detail}`, q);
  });
  el.units64List.innerHTML = "";
  if (!list.length) {
    el.units64List.innerHTML = '<p class="backup-hint">Không tìm thấy xã/phường khớp từ khóa này.</p>';
    return;
  }
  const frag = document.createDocumentFragment();
  list.forEach((u) => {
    const wardMatch = MERGED_WARDS.find((w) => w.name === u.name);
    const info = getUnitMergeInfo(u, wardMatch);
    const row = document.createElement("div");
    row.className = "crm-item";
    row.style.borderLeft = `4px solid ${info.color}`;
    const hamHint = info.hamlets.length ? ` · 🏘️ ${info.hamlets.slice(0, 4).join(", ")}${info.hamlets.length > 4 ? ` (+${info.hamlets.length - 4})` : ""}` : "";
    row.innerHTML = `
      <button type="button" class="crm-item-main">
        <strong>${u.type === "phuong" ? "🏙️" : "🌾"} ${u.no}. ${escHtml(u.name)}</strong>
        <span>🧩 Ghép từ: ${escHtml(info.mergedFromText)}${escHtml(hamHint)}</span>
      </button>
      <div class="crm-item-btns">
        <button type="button" class="ghost-icon sm" data-uact="nav" title="Chỉ đường tới đây">🧭</button>
      </div>
    `;
    row.querySelector(".crm-item-main").addEventListener("click", () => {
      closePanels();
      selectAdminUnit(u);
    });
    row.querySelector('[data-uact="nav"]').addEventListener("click", () => {
      closePanels();
      navigateDirectlyTo(unit64ToPlace(u));
    });
    frag.appendChild(row);
  });
  el.units64List.appendChild(frag);
}

function buildCorridors() {
  L.polygon(CAMAU_URBAN_RING, { color: "#38bdf8", weight: 1.8, dashArray: "6 6", fillColor: "#38bdf8", fillOpacity: 0.06, interactive: false }).bindTooltip("Vùng lõi trung tâm Cà Mau (4 Phường mới)", { sticky: true, className: "corridor-label" }).addTo(corridorLayer);
  CAMAU_CORRIDORS.forEach((route) => {
    L.polyline(route.coords, { color: route.color, weight: route.weight, opacity: 0.88, dashArray: route.dashArray || undefined }).bindTooltip(route.name, { sticky: true, className: "corridor-label" }).addTo(corridorLayer);
    const mid = route.coords[Math.floor(route.coords.length / 2)];
    L.circleMarker(mid, { radius: 4, color: "#fff", weight: 1.5, fillColor: route.color, fillOpacity: 1 }).bindTooltip(route.name, { permanent: true, direction: "top", offset: [0, -5], className: "corridor-label" }).addTo(corridorLayer);
  });
}

function toggleCorridors(force) {
  const next = typeof force === "boolean" ? force : !state.showCorridors;
  state.showCorridors = next; el.btnCorridors.classList.toggle("active", next); el.chkCorridors.checked = next;
  if (next) { corridorLayer.addTo(map); if (state.is3D) toggle3D(false); showToast("Đã bật lớp sông & tuyến huyết mạch Tỉnh Cà Mau"); }
  else map.removeLayer(corridorLayer);
}

function renderCategories() {
  el.categoryStrip.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = `cat-pill ${cat.id === state.categoryId ? "active" : ""}`;
    btn.textContent = cat.id === "pins" ? `${cat.label} (${state.userPins.length})` : cat.label;
    btn.addEventListener("click", () => { state.categoryId = cat.id; renderCategories(); renderLandmarks(); });
    el.categoryStrip.appendChild(btn);
  });
  responsivePro?.renderSidebarCategories();
}

function getAllPlaces() { return [...LANDMARKS, ...state.userPins]; }
function getFilteredPlaces() {
  if (state.categoryId === "all") return getAllPlaces();
  if (state.categoryId === "pins") return state.userPins;
  return LANDMARKS.filter((l) => l.category === state.categoryId);
}

function renderLandmarks() {
  markerLayer.clearLayers(); markerMap.clear(); el.landmarkStrip.innerHTML = "";
  const list = getFilteredPlaces();
  if (!list.length) {
    const empty = document.createElement("button");
    empty.type = "button"; empty.className = "landmark-pill"; empty.textContent = "Chưa có điểm ghim · Chạm 📌 để lưu tọa độ";
    empty.addEventListener("click", () => openPinModal("add")); el.landmarkStrip.appendChild(empty);
  } else {
    list.forEach((place) => {
      const pill = document.createElement("button");
      pill.type = "button"; pill.className = `landmark-pill ${place.id === state.activeLandmarkId ? "active" : ""} ${place.isUser ? "user-pin" : ""}`;
      pill.dataset.id = place.id; pill.innerHTML = `<span>${place.icon || "📍"}</span><span>${place.shortName || place.name}</span>`;
      if (place.isUser) {
        const del = document.createElement("span"); del.className = "pin-del"; del.textContent = "✕"; del.title = "Xóa ghim";
        del.addEventListener("click", (ev) => { ev.stopPropagation(); deleteUserPin(place.id); }); pill.appendChild(del);
      }
      pill.addEventListener("click", () => { if (state.tourActive) stopTour(false); focusPlace(place, true); });
      el.landmarkStrip.appendChild(pill);
    });
  }
  const markerTargets = state.categoryId === "all" ? getAllPlaces() : list;
  markerTargets.forEach((place) => {
    if (place.id === "overview") return;
    const icon = L.divIcon({ className: "", html: `<div class="sat-marker ${place.id === state.activeLandmarkId ? "is-active" : ""} ${place.isUser ? "is-user" : ""}">${place.icon || "📍"}</div>`, iconSize: [28, 28], iconAnchor: [14, 14] });
    const marker = L.marker([place.lat, place.lng], { icon });
    marker.on("click", () => {
      if (state.measureActive) { if (state.measureMode === "radius") drawRadiusAt(L.latLng(place.lat, place.lng)); else { state.measurePoints.push(L.latLng(place.lat, place.lng)); redrawMeasure(); } return; }
      if (state.tourActive) stopTour(false);
      focusPlace(place, true);
    });
    if (state.showMarkers) marker.addTo(markerLayer);
    markerMap.set(place.id, marker);
  });
  if (state.is3D && !state.cssTiltFallback) syncAll3DMarkers();
  responsivePro?.renderSidebarPlaces();
}

async function renderCustomerPhotoStrip(checkins) {
  el.detailPhotoStrip.innerHTML = "";
  const photoIds = (checkins || []).map((ck) => ck.photoId).filter(Boolean).slice(0, 6);
  if (!photoIds.length) { el.detailPhotoStrip.classList.add("hidden"); return; }

  const records = (await Promise.all(photoIds.map((id) => getPhotoRecord(id)))).filter(Boolean);
  if (!records.length) { el.detailPhotoStrip.classList.add("hidden"); return; }

  records.forEach((rec) => {
    const img = document.createElement("img");
    img.className = "photo-thumb";
    img.src = rec.dataUrl;
    img.alt = "Ảnh Check-in GPS";
    img.addEventListener("click", () => {
      el.photoViewerImg.src = rec.dataUrl;
      el.photoViewerModal.classList.remove("hidden");
    });
    el.detailPhotoStrip.appendChild(img);
  });
  el.detailPhotoStrip.classList.remove("hidden");
}

function renderDetailMergeBoxHtml(info, loadingOsm = false) {
  const unitChips = info.mergedUnits
    .map((m) => `<span class="merge-chip">${escHtml(m)}</span>`)
    .join("");
  const hamletChips = info.hamlets.length
    ? `<div class="merge-chips">${info.hamlets.map((h) => `<span class="merge-hamlet-chip">${escHtml(h)}</span>`).join("")}</div>`
    : loadingOsm
      ? '<p class="merge-note-txt">⏳ Đang tra thêm danh sách ấp/khóm trong ranh giới…</p>'
      : "";

  return `
    <div class="merge-sec">
      <div class="merge-sec-title">🧩 Ghép từ các xã / phường cũ:</div>
      <div class="merge-chips">${unitChips}</div>
    </div>
    <div class="merge-sec">
      <div class="merge-sec-title">🏘️ Ấp / Khóm ghép lại (${info.hamlets.length ? `${info.hamlets.length} mục` : "theo NQ 1655"}):</div>
      <p class="merge-note-txt">${escHtml(info.hamletsNote)}</p>
      ${hamletChips}
    </div>
  `;
}

function renderDetailMergeBox(place) {
  if (!el.detailMergeBox) return;
  if (!place || !place.unitData) {
    el.detailMergeBox.classList.add("hidden");
    el.detailMergeBox.innerHTML = "";
    return;
  }
  const u = place.unitData;
  const info = place.mergeInfo || getUnitMergeInfo(u, place.wardExtra || null);
  const needOsm = info.hamlets.length < 3;
  el.detailMergeBox.innerHTML = renderDetailMergeBoxHtml(info, needOsm);
  el.detailMergeBox.classList.remove("hidden");

  if (needOsm) {
    fetchUnitHamletsOnline(u).then((osmHamlets) => {
      if (currentDetailPlace?.id !== place.id) return;
      const updated = getUnitMergeInfo(u, place.wardExtra || null, osmHamlets);
      el.detailMergeBox.innerHTML = renderDetailMergeBoxHtml(updated, false);
    });
  }
}

function openDetailCard(place) {
  currentDetailPlace = place;
  closeMapActionSheet();
  el.detailTag.textContent = place.tag || "GHIM CÁ NHÂN";
  el.detailTitle.textContent = place.name;
  el.detailDesc.textContent = place.desc || "Tọa độ đã lưu trên bản đồ vệ tinh Tỉnh Cà Mau.";
  renderDetailCoverPhoto(place);
  renderDetailMergeBox(place);
  el.detailCoords.textContent = `${place.lat.toFixed(4)}° N, ${place.lng.toFixed(4)}° E`;
  el.btnDetailDirections.href = `https://www.google.com/maps/dir/?api=1&destination=${place.lat.toFixed(6)},${place.lng.toFixed(6)}`;

  if (place.isCustomer && place.customerData) {
    el.btnDetailQuickPhone.classList.add("hidden");
    el.btnDetailSaveAsCrm.classList.add("hidden");
    const c = place.customerData;
    const zaloPhone = normalizePhoneForZalo(c.phone);
    el.detailCrmActions.classList.remove("hidden");
    el.btnDetailCall.classList.toggle("hidden", !c.phone);
    el.btnDetailZalo.classList.toggle("hidden", !zaloPhone);
    if (c.phone) el.btnDetailCall.href = `tel:${c.phone.replace(/\s+/g, "")}`;
    if (zaloPhone) el.btnDetailZalo.href = `https://zalo.me/${zaloPhone}`;

    const cks = c.checkins || [];
    if (cks.length) {
      el.detailCheckinHistory.innerHTML = cks.slice(0, 3).map((ck) => {
        const dt = new Date(ck.time);
        const dateTxt = `${String(dt.getDate()).padStart(2, "0")}/${String(dt.getMonth() + 1).padStart(2, "0")}`;
        const amtTxt = ck.amount > 0 ? ` · ${formatMoneyVnd(ck.amount)}` : "";
        return `<div class="checkin-row"><span>${ck.photoId ? "📷" : "✅"} ${ck.note}${amtTxt}</span><small>${dateTxt}</small></div>`;
      }).join("");
      el.detailCheckinHistory.classList.remove("hidden");
    } else el.detailCheckinHistory.classList.add("hidden");
    renderCustomerPhotoStrip(cks);
  } else {
    el.detailCrmActions.classList.add("hidden");
    el.detailCheckinHistory.classList.add("hidden");
    el.detailPhotoStrip.classList.add("hidden");
    el.btnDetailSaveAsCrm.classList.toggle("hidden", place.id === "overview" || String(place.id || "").startsWith("ward_") || String(place.id || "").startsWith("u64_"));
    if (place.phone) {
      el.btnDetailQuickPhone.href = `tel:${String(place.phone).replace(/\s+/g, "")}`;
      el.btnDetailQuickPhone.textContent = `📞 ${place.phone}`;
      el.btnDetailQuickPhone.classList.remove("hidden");
    } else {
      el.btnDetailQuickPhone.classList.add("hidden");
    }
  }
  el.detailCard.classList.remove("hidden");
}

function getNearestMergedUnit(lat, lng) {
  let best = null;
  let bestD = Infinity;
  for (const u of MERGED_UNITS_64) {
    const d = haversineMeters(lat, lng, u.lat, u.lng);
    if (d < bestD) { bestD = d; best = u; }
  }
  return best;
}

function getFilteredAreaHighlights() {
  if (state.areaExploreFilter === "all") return state.areaExploreItems;
  return state.areaExploreItems.filter((item) => item.kind === state.areaExploreFilter);
}

function renderAreaHighlightsOnMap() {
  if (!areaHighlightLayer) return;
  areaHighlightLayer.clearLayers();
  if (!state.areaExploreActive || !state.areaExploreCenter) return;

  const { lat, lng } = state.areaExploreCenter;
  // Vòng sóng mềm đánh dấu khu vực đang khám phá
  L.marker([lat, lng], {
    interactive: false,
    icon: L.divIcon({
      className: "",
      html: '<div class="area-pulse-dot"></div>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    })
  }).addTo(areaHighlightLayer);

  if (!state.areaExplorePinned) return;

  const list = getFilteredAreaHighlights().slice(0, 16);
  list.forEach((item) => {
    const isTourism = item.kind === "tourism";
    const mk = L.marker([item.lat, item.lng], {
      icon: L.divIcon({
        className: "",
        html: `<div class="area-hl-map-pin ${isTourism ? "is-tourism" : "is-project"}"><span>${item.icon}</span></div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      })
    });
    mk.bindTooltip(`<strong>${item.name}</strong><br/><small>${formatDistance(item.distM)} · ${isTourism ? "Du lịch" : "Công trình lớn"}</small>`, {
      direction: "top",
      offset: [0, -14],
      className: "corridor-label"
    });
    mk.on("click", (ev) => {
      L.DomEvent.stopPropagation(ev);
      focusPlace(item, true);
    });
    mk.addTo(areaHighlightLayer);
  });
}

function escHtml(str) {
  return String(str || "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function renderAreaHighlightsBar() {
  if (!el.areaHighlightsBar || !el.areaHighlightsList) return;
  if (!state.areaExploreActive) {
    el.areaHighlightsBar.classList.add("hidden");
    el.bottomDock?.classList.remove("showing-area-hl");
    el.app.classList.remove("area-explore-open");
    return;
  }

  el.areaHighlightsBar.classList.remove("hidden");
  el.bottomDock?.classList.add("showing-area-hl");
  el.app.classList.add("area-explore-open");
  responsivePro?.setMobileSheetExpanded(true);

  const tourismCount = state.areaExploreItems.filter((x) => x.kind === "tourism").length;
  const projectCount = state.areaExploreItems.filter((x) => x.kind === "project").length;
  const filtered = getFilteredAreaHighlights();

  el.areaHighlightsTitle.textContent = `📍 ${state.areaExploreName}`;
  if (el.areaHighlightsMerge) {
    if (state.areaExploreUnit) {
      const wardMatch = MERGED_WARDS.find((w) => w.name === state.areaExploreUnit.name);
      const mi = getUnitMergeInfo(state.areaExploreUnit, wardMatch);
      const hamStr = mi.hamlets.length ? ` · 🏘️ ${mi.hamlets.slice(0, 3).join(", ")}${mi.hamlets.length > 3 ? "…" : ""}` : "";
      el.areaHighlightsMerge.textContent = `🧩 Ghép từ: ${mi.mergedFromText}${hamStr}`;
      el.areaHighlightsMerge.classList.remove("hidden");
    } else {
      el.areaHighlightsMerge.classList.add("hidden");
    }
  }
  el.areaHighlightsMeta.textContent = state.areaExploreLoadingOsm
    ? `${tourismCount} Du lịch · ${projectCount} Công trình · Đang quét thêm…`
    : `${tourismCount} Du lịch · ${projectCount} Công trình gần đây (Gần → Xa)`;

  if (el.btnAreaHighlightsPin) {
    el.btnAreaHighlightsPin.classList.toggle("active", state.areaExplorePinned);
    el.btnAreaHighlightsPin.textContent = state.areaExplorePinned ? "📌 Đang ghim" : "📌 Ghim";
  }

  document.querySelectorAll("[data-ahl-filter]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.ahlFilter === state.areaExploreFilter);
  });

  el.areaHighlightsList.innerHTML = "";
  if (!filtered.length) {
    el.areaHighlightsList.innerHTML = '<div class="area-hl-empty">Chưa có mục thuộc nhóm này ở gần đây — chọn "Tất cả" để xem đủ Du lịch & Công trình lớn.</div>';
    renderAreaHighlightsOnMap();
    return;
  }

  const frag = document.createDocumentFragment();
  filtered.forEach((item) => {
    const isTourism = item.kind === "tourism";
    const card = document.createElement("div");
    card.className = `area-hl-card ${isTourism ? "is-tourism" : "is-project"}`;
    card.setAttribute("role", "listitem");
    card.innerHTML = `
      <button type="button" class="area-hl-card-main">
        <span class="area-hl-ico">${item.icon}</span>
        <span class="area-hl-body">
          <strong class="area-hl-name">${escHtml(item.shortName || item.name)}</strong>
          <span class="area-hl-sub">
            <span class="area-hl-badge ${isTourism ? "is-tourism" : "is-project"}">${isTourism ? "Du lịch" : "Công trình"}</span>
            <span class="area-hl-dist">${formatDistance(item.distM)}</span>
          </span>
        </span>
      </button>
      <button type="button" class="area-hl-sv-btn area-hl-tour-btn" title="Thêm địa điểm này vào Tour Du lịch" aria-label="Thêm vào Tour">🧳</button>
      <button type="button" class="area-hl-sv-btn" title="Xem Phố 360° trực tiếp tại đây" aria-label="Xem Phố">🚶</button>
      <button type="button" class="area-hl-nav-btn" title="Chỉ đường ngay tới đây" aria-label="Chỉ đường">🧭</button>
    `;
    card.querySelector(".area-hl-card-main").addEventListener("click", () => {
      focusPlace(item, true);
    });
    card.querySelector(".area-hl-tour-btn").addEventListener("click", (ev) => {
      ev.stopPropagation();
      addPlaceToTourDraft(item, false);
    });
    card.querySelector(".area-hl-sv-btn:not(.area-hl-tour-btn)").addEventListener("click", (ev) => {
      ev.stopPropagation();
      openStreetViewAt(item.lat, item.lng, item.shortName || item.name);
    });
    card.querySelector(".area-hl-nav-btn").addEventListener("click", (ev) => {
      ev.stopPropagation();
      navigateDirectlyTo(item);
    });
    frag.appendChild(card);
  });
  el.areaHighlightsList.appendChild(frag);
  renderAreaHighlightsOnMap();
}

async function exploreAreaAt(lat, lng, opts = {}) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
  const reqId = ++state.areaExploreReqId;
  const matchedUnit = opts.unit || findMergedUnitAt(lat, lng);
  const nearestUnit = matchedUnit || getNearestMergedUnit(lat, lng);
  const areaName = opts.focusLabel || (matchedUnit ? matchedUnit.name : nearestUnit ? `Vùng gần ${nearestUnit.name}` : "Khu vực Tỉnh Cà Mau");

  state.areaExploreActive = true;
  state.areaExploreCenter = { lat, lng };
  state.areaExploreUnit = matchedUnit || nearestUnit;
  state.areaExploreName = areaName;
  state.areaExploreLoadingOsm = true;

  // 1. Nạp tức thì danh sách chuẩn Offline (<1ms) xếp Gần -> Xa
  const offlineItems = getAreaHighlightsOffline(lat, lng, { unit: matchedUnit });
  state.areaExploreItems = offlineItems;
  renderAreaHighlightsBar();

  // 2. Quét bổ sung tự động điểm Du lịch & Công trình lớn từ OSM quanh khu vực vừa bấm
  try {
    const onlineItems = await fetchAreaHighlightsOnline(lat, lng, 12000);
    if (reqId !== state.areaExploreReqId || !state.areaExploreActive) return;
    state.areaExploreItems = mergeAreaHighlights(offlineItems, onlineItems, lat, lng, 24);
  } catch {} finally {
    if (reqId === state.areaExploreReqId) {
      state.areaExploreLoadingOsm = false;
      if (state.areaExploreActive) renderAreaHighlightsBar();
    }
  }
}

function buildGoogleStreetViewEmbedUrl(lat, lng, panoid = "", heading = 0) {
  return buildStreetViewEmbedByPano({ panoid, lat, lng, heading });
}

function renderStreetViewPegman(lat, lng, label) {
  if (!svMarkerLayer) return;
  svMarkerLayer.clearLayers();
  if (!state.svActive) return;
  L.marker([lat, lng], {
    interactive: false,
    icon: L.divIcon({
      className: "",
      html: '<div class="sv-pegman-marker" title="Vị trí đang Xem Phố 360°">🚶</div>',
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    })
  })
    .bindTooltip(`🚶 Đang xem phố: ${escHtml(label)}`, { direction: "top", offset: [0, -16], className: "corridor-label" })
    .addTo(svMarkerLayer);
}

function setStreetViewSplit(isSplit) {
  state.svSplit = Boolean(isSplit);
  if (!el.streetViewPanel) return;
  el.streetViewPanel.classList.toggle("sv-split", state.svSplit);
  el.streetViewPanel.classList.toggle("sv-full", !state.svSplit);
  el.app.classList.toggle("sv-split-open", state.svActive && state.svSplit);
  el.svSplitHint?.classList.toggle("hidden", !state.svSplit);
  if (el.btnSvSplitToggle) {
    el.btnSvSplitToggle.textContent = state.svSplit ? "⛶ Toàn màn" : "◫ Chia đôi";
  }
  setTimeout(() => { try { map?.invalidateSize(); } catch {} }, 220);
}

function renderStreetViewTimelineChips() {
  if (!el.svYearChips) return;
  const list = state.svTimeline || [];
  el.svYearChips.innerHTML = "";
  if (!list.length) {
    el.svYearChips.innerHTML = `<span class="sv-yr-status">Mặc định (không có lịch sử nhiều năm tại điểm này)</span>`;
    el.btnSvCompareYear?.classList.add("hidden");
    return;
  }
  const frag = document.createDocumentFragment();
  list.forEach((entry, idx) => {
    const active = state.svSelectedPano?.panoid === entry.panoid;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `sv-yr-chip${active ? " active" : ""}${idx === 0 ? " is-newest" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", active ? "true" : "false");
    btn.dataset.svYear = String(entry.year || "");
    btn.textContent = idx === 0 ? `✨ ${entry.label}` : `📅 ${entry.label}`;
    btn.title = idx === 0 ? `Ảnh mới nhất (${entry.label})` : `Xem lại góc phố thời điểm ${entry.label}`;
    btn.addEventListener("click", () => selectStreetViewEntry(entry, true));
    frag.appendChild(btn);
  });
  el.svYearChips.appendChild(frag);

  if (el.btnSvCompareYear) {
    const canCompare = list.length >= 2;
    el.btnSvCompareYear.classList.toggle("hidden", !canCompare);
    if (canCompare) {
      const oldest = list[list.length - 1];
      const newest = list[0];
      const isOldestNow = state.svSelectedPano?.panoid === oldest.panoid;
      el.btnSvCompareYear.textContent = isOldestNow ? `⇄ ${newest.year || "Mới"}` : `⇄ ${oldest.year || "Cũ"}`;
      el.btnSvCompareYear.title = isOldestNow
        ? `Quay lại năm mới nhất (${newest.label})`
        : `So sánh nhanh với năm cũ nhất (${oldest.label})`;
    }
  }
}

function selectStreetViewEntry(entry, userInitiated = false) {
  if (!entry || !el.streetViewFrame) return;
  state.svSelectedPano = entry;
  if (userInitiated) {
    state.svPreferredYear = entry.isNewest ? null : (entry.year || null);
  }
  const unit = findMergedUnitAt(entry.lat, entry.lng);
  const addrPart = state.svStreetAddress ? ` · ${state.svStreetAddress}` : (unit ? ` · ${unit.name}` : "");
  el.svPlaceCoord.textContent = `📅 ${entry.label}${addrPart} · ${entry.lat.toFixed(4)}°N, ${entry.lng.toFixed(4)}°E`;
  el.btnSvOpenGmap.href = buildStreetViewExternalUrl(entry);
  el.svLoadingMask?.classList.remove("hidden");
  el.streetViewFrame.src = buildGoogleStreetViewEmbedUrl(entry.lat, entry.lng, entry.panoid, entry.heading);
  renderStreetViewTimelineChips();
  if (userInitiated) {
    showToast(entry.isNewest ? `✨ Đang xem ảnh mới nhất (${entry.label})` : `🕰️ Đang xem lại phố thời điểm ${entry.label}`, 2400);
  }
}

function openStreetViewAt(lat, lng, label = "", preferredYear = null) {
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || !el.streetViewPanel || !el.streetViewFrame) return;
  closePanels();
  closeMapActionSheet();
  el.detailCard.classList.add("hidden");

  const unit = findMergedUnitAt(lat, lng);
  const titleText = label || (unit ? unit.name : "Tỉnh Cà Mau");
  const reqId = ++state.svReqId;
  const targetYear = preferredYear !== null ? preferredYear : state.svPreferredYear;
  if (preferredYear !== null) state.svPreferredYear = preferredYear;

  state.svActive = true;
  state.svTarget = { lat, lng, name: titleText };
  state.svTimeline = [];
  state.svSelectedPano = null;
  state.svStreetAddress = "";
  trackFeatureUse("streetview");

  el.btnStreetView?.classList.add("active");
  el.streetViewPanel.classList.remove("hidden");
  el.svPlaceTitle.textContent = `🚶 ${titleText}`;
  el.svPlaceCoord.textContent = `${lat.toFixed(5)}°N, ${lng.toFixed(5)}°E${unit && label && !label.includes(unit.name) ? ` · ${unit.name}` : ""}`;
  el.btnSvOpenGmap.href = buildStreetViewExternalUrl({ lat, lng });
  el.svLoadingMask?.classList.remove("hidden");
  if (el.svYearChips) el.svYearChips.innerHTML = `<span class="sv-yr-status">⏳ Đang dò ảnh các năm…</span>`;
  el.btnSvCompareYear?.classList.add("hidden");

  setStreetViewSplit(state.svSplit);
  if (!targetYear) {
    el.streetViewFrame.src = buildGoogleStreetViewEmbedUrl(lat, lng);
  }

  renderStreetViewPegman(lat, lng, titleText);
  if (!state.is3D) {
    map.panTo([lat, lng], { animate: true, duration: 0.45 });
  }

  // Tra cứu danh sách các năm chụp Google Street View thực tế tại góc phố này
  fetchStreetViewTimeline(lat, lng).then((info) => {
    if (reqId !== state.svReqId || !state.svActive) return;
    state.svStreetAddress = info?.address || "";
    state.svTimeline = info?.entries || [];
    if (!state.svTimeline.length) {
      if (targetYear) el.streetViewFrame.src = buildGoogleStreetViewEmbedUrl(lat, lng);
      renderStreetViewTimelineChips();
      return;
    }
    const chosen = targetYear ? pickEntryForYear(state.svTimeline, targetYear) : state.svTimeline[0];
    if (targetYear || !chosen.isNewest) {
      selectStreetViewEntry(chosen, false);
    } else {
      // Đã nạp sẵn bản mới nhất ở trên -> chỉ cập nhật metadata, link GMap & thanh chọn năm (tránh load lại iframe 2 lần)
      state.svSelectedPano = chosen;
      const addrPart = state.svStreetAddress ? ` · ${state.svStreetAddress}` : (unit ? ` · ${unit.name}` : "");
      el.svPlaceCoord.textContent = `📅 ${chosen.label}${addrPart} · ${chosen.lat.toFixed(4)}°N, ${chosen.lng.toFixed(4)}°E`;
      el.btnSvOpenGmap.href = buildStreetViewExternalUrl(chosen);
      renderStreetViewTimelineChips();
    }
  }).catch(() => {
    if (reqId !== state.svReqId || !state.svActive) return;
    if (targetYear) el.streetViewFrame.src = buildGoogleStreetViewEmbedUrl(lat, lng);
    renderStreetViewTimelineChips();
  });
}

const FLIGHT_ALT_MIN = 80;
const FLIGHT_ALT_MAX = 15000;

function altToLogSlider(altM) {
  const clamped = Math.max(FLIGHT_ALT_MIN, Math.min(FLIGHT_ALT_MAX, Number(altM) || 350));
  const ratio = Math.log(clamped / FLIGHT_ALT_MIN) / Math.log(FLIGHT_ALT_MAX / FLIGHT_ALT_MIN);
  return Math.round(ratio * 100);
}

function logSliderToAlt(val) {
  const ratio = Math.max(0, Math.min(100, Number(val) || 0)) / 100;
  return Math.round(FLIGHT_ALT_MIN * Math.pow(FLIGHT_ALT_MAX / FLIGHT_ALT_MIN, ratio));
}

function formatFlightAlt(m, unit = state.flightAltUnit) {
  if (!Number.isFinite(m)) return unit === "km" ? "0.35 km" : "350 m";
  if (unit === "km") {
    const km = m / 1000;
    return `${km >= 10 ? km.toFixed(1) : km.toFixed(2)} km`;
  }
  if (m >= 1000) return `${Math.round(m).toLocaleString("vi-VN")} m`;
  return `${Math.round(m)} m`;
}

function syncFlightAltInput(altMeters, force = false) {
  if (!el.flAltInput || !Number.isFinite(altMeters)) return;
  if (!force && document.activeElement === el.flAltInput) return;
  if (state.flightAltUnit === "km") {
    const km = altMeters / 1000;
    el.flAltInput.value = km >= 10 ? km.toFixed(1) : Number(km.toFixed(2)).toString();
  } else {
    el.flAltInput.value = String(Math.round(altMeters));
  }
}

function setFlightAltUnit(nextUnit) {
  if (nextUnit !== "m" && nextUnit !== "km") return;
  const prevUnit = state.flightAltUnit;
  state.flightAltUnit = nextUnit;
  document.querySelectorAll("[data-fl-unit]").forEach((b) => b.classList.toggle("active", b.dataset.flUnit === nextUnit));
  if (el.flAltInput) {
    el.flAltInput.placeholder = nextUnit === "km" ? "VD: 1.5" : "VD: 350";
    // Quy đổi số hiện tại trong ô sang đơn vị mới nếu đang có giá trị hợp lệ
    const rawNum = parseFloat(String(el.flAltInput.value || "").replace(",", "."));
    if (Number.isFinite(rawNum) && rawNum > 0 && prevUnit !== nextUnit) {
      const meters = prevUnit === "km" ? rawNum * 1000 : rawNum;
      syncFlightAltInput(meters, true);
    } else {
      syncFlightAltInput(state.flightAltMeters, true);
    }
  }
  if (el.flAltVal) el.flAltVal.textContent = formatFlightAlt(state.flightAltMeters, nextUnit);
}

function applyFlightAltFromInput() {
  if (!el.flAltInput) return;
  const raw = String(el.flAltInput.value || "").trim().replace(",", ".");
  const num = parseFloat(raw);
  if (!Number.isFinite(num) || num <= 0) {
    showToast("Nhập số chiều cao hợp lệ (vd: 350 m hoặc 1.5 km)");
    syncFlightAltInput(state.flightAltMeters, true);
    return;
  }
  const rawMeters = state.flightAltUnit === "km" ? num * 1000 : num;
  const clamped = Math.max(FLIGHT_ALT_MIN, Math.min(FLIGHT_ALT_MAX, Math.round(rawMeters)));
  if (rawMeters < FLIGHT_ALT_MIN || rawMeters > FLIGHT_ALT_MAX) {
    showToast(`Độ cao hỗ trợ từ ${FLIGHT_ALT_MIN} m đến ${FLIGHT_ALT_MAX / 1000} km — đã đặt ${formatFlightAlt(clamped)}`);
  } else {
    showToast(`✈️ Đã chỉnh độ cao bay: ${formatFlightAlt(clamped, state.flightAltUnit)}`, 2200);
  }
  globe3D.setAltitudeMeters(clamped, { duration: 480 });
  updateFlightHudReadouts({ altMeters: clamped });
  syncFlightAltInput(clamped, true);
  el.flAltInput.blur();
}

function updateFlightHudReadouts({ altMeters, pitch, speedKmh, lat, lng, waypointName } = {}) {
  if (Number.isFinite(altMeters)) {
    state.flightAltMeters = Math.round(altMeters);
    if (el.flAltVal) el.flAltVal.textContent = formatFlightAlt(altMeters);
    syncFlightAltInput(altMeters, false);
    if (el.flAltSlider && document.activeElement !== el.flAltSlider) {
      el.flAltSlider.value = String(altToLogSlider(altMeters));
    }
    document.querySelectorAll("[data-fl-alt]").forEach((btn) => {
      const target = Number(btn.dataset.flAlt);
      const near = Math.abs(altMeters - target) / target < 0.22;
      btn.classList.toggle("active", near);
    });
  }
  if (Number.isFinite(pitch)) {
    state.flightPitch = Math.round(pitch);
    if (el.flPitchVal) el.flPitchVal.textContent = `${state.flightPitch}°`;
    document.querySelectorAll("[data-fl-pitch]").forEach((btn) => {
      btn.classList.toggle("active", Math.abs(state.flightPitch - Number(btn.dataset.flPitch)) <= 8);
    });
  }
  if (Number.isFinite(speedKmh) && el.flSpeedVal) {
    el.flSpeedVal.textContent = `${speedKmh} km/h`;
  }
  if (Number.isFinite(lat) && Number.isFinite(lng) && el.flUnitName) {
    const unit = findMergedUnitAt(lat, lng);
    el.flUnitName.textContent = waypointName
      ? `${unit ? unit.name : "Cà Mau"} → ${waypointName}`
      : unit ? unit.name : "Vùng biển Tỉnh Cà Mau";
  }
}

function openFlightSimHud({ autoPlay = true, altMeters = 350, pitch = 28 } = {}) {
  closePanels();
  closeStreetView();
  closeAreaHighlights();
  el.detailCard.classList.add("hidden");

  if (!state.is3D) {
    toggle3D(true, true);
  }
  if (state.cssTiltFallback) {
    showToast("Thiết bị không hỗ trợ WebGL 3D — đang dùng chế độ nghiêng cơ bản");
    return;
  }

  state.flightHudOpen = true;
  trackFeatureUse("flight");
  el.flightHud?.classList.remove("hidden");
  el.btnFlightSim?.classList.add("active");
  el.app.classList.add("flight-sim-open");

  globe3D.setCameraView({ altMeters, pitch, duration: 680 });
  const c = globe3D.getCenter() || getCurrentCenter();
  updateFlightHudReadouts({ altMeters, pitch, speedKmh: 0, lat: c.lat, lng: c.lng });

  if (autoPlay) {
    setTimeout(() => {
      if (!state.flightHudOpen || !state.is3D) return;
      globe3D.startFlightSim({
        mode: state.flightMode,
        speedMult: state.flightSpeedMult,
        tourPoints: LANDMARKS.slice(1)
      });
    }, 620);
  }
  showToast("🚁 Đã bật Bay Giả Lập Độ Cao 3D nhìn từ trên xuống · Chỉnh độ cao 80m–15km trực tiếp!", 3200);
}

function closeFlightSimHud(notify = true) {
  globe3D.stopFlightSim(true);
  state.flightHudOpen = false;
  state.flightRunning = false;
  el.flightHud?.classList.add("hidden");
  el.flightReticle?.classList.add("hidden");
  el.btnFlightSim?.classList.remove("active");
  el.app.classList.remove("flight-sim-open");
  if (notify) showToast("Đã thoát chế độ Bay Giả Lập 3D");
}

function setGmapSplit(isSplit) {
  state.gmSplit = Boolean(isSplit);
  if (!el.gmapPlacesPanel) return;
  el.gmapPlacesPanel.classList.toggle("sv-split", state.gmSplit);
  el.gmapPlacesPanel.classList.toggle("sv-full", !state.gmSplit);
  el.gmSplitHint?.classList.toggle("hidden", !state.gmSplit);
  if (el.btnGmSplitToggle) {
    el.btnGmSplitToggle.textContent = state.gmSplit ? "⛶ Toàn màn" : "◫ Chia đôi";
  }
  setTimeout(() => { try { map?.invalidateSize(); } catch {} }, 220);
}

function renderGmCategoryBar() {
  if (el.gmGroupTabs) {
    el.gmGroupTabs.innerHTML = "";
    const gFrag = document.createDocumentFragment();

    const makeMod = (label, active, onClick) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `gm-chip mod-chip ${active ? "active" : ""}`;
      b.textContent = label;
      b.addEventListener("click", onClick);
      return b;
    };
    gFrag.appendChild(makeMod("🟢 Đang mở cửa", state.gmModOpenNow, () => {
      state.gmModOpenNow = !state.gmModOpenNow;
      renderGmCategoryBar();
      if (state.gmActive) {
        const c = state.gmCoords || getDistanceOrigin(true);
        openGoogleMapsPlaces(parseNearbyQuery(state.gmQuery).cleanQuery || state.gmQuery, c.lat, c.lng);
      }
    }));
    gFrag.appendChild(makeMod("⭐ Đánh giá cao", state.gmModTopRated, () => {
      state.gmModTopRated = !state.gmModTopRated;
      renderGmCategoryBar();
      if (state.gmActive) {
        const c = state.gmCoords || getDistanceOrigin(true);
        openGoogleMapsPlaces(parseNearbyQuery(state.gmQuery).cleanQuery || state.gmQuery, c.lat, c.lng);
      }
    }));

    const allTab = document.createElement("button");
    allTab.type = "button";
    allTab.className = `gm-chip ${state.gmActiveGroup === "all" ? "active" : ""}`;
    allTab.textContent = "📋 Phổ biến";
    allTab.addEventListener("click", () => { state.gmActiveGroup = "all"; renderGmCategoryBar(); });
    gFrag.appendChild(allTab);

    GM_CATEGORY_GROUPS.forEach((grp) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `gm-chip ${state.gmActiveGroup === grp.id ? "active" : ""}`;
      b.textContent = `${grp.icon} ${grp.short}`;
      b.addEventListener("click", () => { state.gmActiveGroup = grp.id; renderGmCategoryBar(); });
      gFrag.appendChild(b);
    });
    el.gmGroupTabs.appendChild(gFrag);
  }

  if (el.gmQuickRow) {
    el.gmQuickRow.innerHTML = "";
    const POPULAR_GM = [
      { q: "tạp hóa", lbl: "🛒 Tạp hóa" },
      { q: "nhà nghỉ", lbl: "🛏️ Nhà nghỉ" },
      { q: "khách sạn", lbl: "🏨 Khách sạn" },
      { q: "quán cafe trà sữa", lbl: "☕ Cafe/Trà sữa" },
      { q: "nhà hàng quán ăn", lbl: "🍜 Nhà hàng" },
      { q: "nhà thuốc", lbl: "💊 Nhà thuốc" },
      { q: "trạm xăng trạm sạc xe điện", lbl: "⛽ Xăng/Sạc EV" },
      { q: "ngân hàng cây ATM", lbl: "🏧 ATM/NH" },
      { q: "sửa xe sửa điện lạnh", lbl: "🔧 Sửa chữa" },
      { q: "tiệm giặt ủi", lbl: "🧺 Giặt ủi" },
      { q: "bãi đậu xe", lbl: "🅿️ Bãi đậu xe" },
      { q: "bệnh viện phòng khám nha khoa", lbl: "🏥 BV/Nha khoa" },
      { q: "phòng gym sân thể thao", lbl: "🏋️ Gym/Thể thao" },
      { q: "rạp chiếu phim karaoke", lbl: "🎬 Phim/Karaoke" }
    ];
    const items = state.gmActiveGroup === "all"
      ? POPULAR_GM
      : POI_LAYERS.filter((l) => l.groupId === state.gmActiveGroup && l.id !== "other").map((l) => ({
          q: l.gmQuery || l.short,
          lbl: `${l.icon} ${l.short}`
        }));

    const baseCur = normalizeVi(parseNearbyQuery(state.gmQuery).cleanQuery || state.gmQuery);
    const frag = document.createDocumentFragment();
    items.forEach((it) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `gm-chip ${normalizeVi(it.q) === baseCur ? "active" : ""}`;
      btn.dataset.gmQ = it.q;
      btn.textContent = it.lbl;
      btn.addEventListener("click", () => {
        const c = state.gmCoords || getDistanceOrigin(true);
        openGoogleMapsPlaces(it.q, c.lat, c.lng);
      });
      frag.appendChild(btn);
    });
    el.gmQuickRow.appendChild(frag);
  }
}

function openGoogleMapsPlaces(query = "tạp hóa", lat = null, lng = null) {
  if (!el.gmapPlacesPanel || !el.gmapPlacesFrame) return;
  closePanels();
  closeStreetView();
  closeMapActionSheet();
  el.detailCard.classList.add("hidden");

  const origin = Number.isFinite(lat) && Number.isFinite(lng)
    ? { lat, lng, isGps: false }
    : getDistanceOrigin(true);
  const parsedQ = parseNearbyQuery(query);
  const baseQ = parsedQ.cleanQuery || String(query || "tạp hóa").trim() || "tạp hóa";
  const finalQ = buildGoogleMapsQueryWithFilters(baseQ, {
    isOpenNow: parsedQ.isOpenNow || state.gmModOpenNow || state.searchModOpenNow,
    isTopRated: parsedQ.isTopRated || state.gmModTopRated || state.searchModTopRated,
    isNearby: parsedQ.isNearby
  });
  const unit = findMergedUnitAt(origin.lat, origin.lng);
  const zoom = 16;

  state.gmActive = true;
  state.gmQuery = finalQ;
  state.gmCoords = { lat: origin.lat, lng: origin.lng };
  trackFeatureUse("gmap");

  el.gmapPlacesPanel.classList.remove("hidden");
  el.gmPlaceTitle.textContent = `🗺️ "${finalQ}" · Dữ liệu Google Maps`;
  el.gmPlaceCoord.textContent = `${unit ? unit.name : "Tỉnh Cà Mau"} · ${origin.isGps ? "Quanh GPS của bạn" : `${origin.lat.toFixed(4)}°N, ${origin.lng.toFixed(4)}°E`}`;
  el.btnGmOpenExternal.href = buildGoogleMapsSearchExternalUrl(finalQ, origin.lat, origin.lng, zoom);
  el.gmLoadingMask?.classList.remove("hidden");

  renderGmCategoryBar();

  setGmapSplit(state.gmSplit);
  el.gmapPlacesFrame.src = buildGoogleMapsSearchEmbedUrl(finalQ, origin.lat, origin.lng, zoom);
}

function closeGoogleMapsPlaces() {
  if (!state.gmActive) return;
  state.gmActive = false;
  el.gmapPlacesPanel?.classList.add("hidden");
  if (el.gmapPlacesFrame) el.gmapPlacesFrame.src = "about:blank";
  setTimeout(() => { try { map?.invalidateSize(); } catch {} }, 180);
}

function closeStreetView() {
  if (!state.svActive) return;
  state.svActive = false;
  state.svTarget = null;
  el.btnStreetView?.classList.remove("active");
  el.streetViewPanel?.classList.add("hidden");
  el.app.classList.remove("sv-split-open");
  if (el.streetViewFrame) el.streetViewFrame.src = "about:blank";
  svMarkerLayer?.clearLayers();
  setTimeout(() => { try { map?.invalidateSize(); } catch {} }, 180);
}

function closeAreaHighlights() {
  state.areaExploreActive = false;
  state.areaExplorePinned = false;
  state.areaExploreLoadingOsm = false;
  state.areaExploreReqId++;
  renderAreaHighlightsBar();
  renderAreaHighlightsOnMap();
}

function focusPlace(place, openCard = true) {
  state.activeLandmarkId = place.id;
  if (state.is3D && !state.cssTiltFallback) globe3D.flyTo(place.lat, place.lng, place.zoom || 16);
  else map.flyTo([place.lat, place.lng], place.zoom || 16, { duration: 1.2, easeLinearity: 0.25 });
  document.querySelectorAll(".landmark-pill").forEach((p) => { const active = p.dataset.id === place.id; p.classList.toggle("active", active); if (active) p.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); });
  markerMap.forEach((marker, id) => { const node = marker.getElement()?.querySelector(".sat-marker"); if (node) node.classList.toggle("is-active", id === place.id); });
  responsivePro?.renderSidebarPlaces();
  if (openCard) openDetailCard(place);
}

function renderUserGpsOnMaps(lat, lng, accuracy = 35) {
  state.userGpsPos = { lat, lng, accuracy: Math.round(accuracy || 35), at: Date.now() };
  gpsLayer.clearLayers();
  L.circle([lat, lng], {
    radius: Math.min(Math.max(accuracy || 35, 18), 450),
    color: "#38bdf8",
    weight: 1.8,
    fillColor: "#38bdf8",
    fillOpacity: 0.18,
    interactive: false
  }).addTo(gpsLayer);
  L.marker([lat, lng], {
    icon: L.divIcon({
      className: "",
      html: '<div class="gps-dot gps-dot-live" title="Vị trí hiện tại của bạn"></div>',
      iconSize: [18, 18],
      iconAnchor: [9, 9]
    })
  })
    .bindTooltip(`📍 Vị trí của bạn (±${Math.round(accuracy || 35)} m)`, { direction: "top", offset: [0, -10], className: "corridor-label" })
    .addTo(gpsLayer);

  if (state.is3D && !state.cssTiltFallback) {
    globe3D.setUserGpsMarker(lat, lng);
  }
}

function getCurrentPositionResilient(highAccTimeout = 6500, lowAccTimeout = 8000) {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject({ code: -1, message: "Trình duyệt không hỗ trợ định vị GPS" });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve(pos),
      (err) => {
        // Nếu người dùng từ chối quyền (code === 1) thì trả lỗi ngay để hướng dẫn bật quyền
        if (err && err.code === 1) { reject(err); return; }
        // Nếu hết giờ / không khóa được vệ tinh trong nhà -> tự chuyển sang định vị Wi-Fi / 4G nhanh
        navigator.geolocation.getCurrentPosition(
          (pos2) => resolve(pos2),
          (err2) => reject(err2 || err),
          { enableHighAccuracy: false, timeout: lowAccTimeout, maximumAge: 180000 }
        );
      },
      { enableHighAccuracy: true, timeout: highAccTimeout, maximumAge: 30000 }
    );
  });
}

function startPassiveGpsWatch() {
  if (!navigator.geolocation || state.gpsWatchId !== null) return;
  state.gpsLiveTracking = true;
  el.btnGPS?.classList.add("gps-locked");
  el.btnQuickGps?.classList.add("active");
  try {
    state.gpsWatchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude: lat, longitude: lng, accuracy } = pos.coords;
        renderUserGpsOnMaps(lat, lng, accuracy);
      },
      () => {},
      { enableHighAccuracy: true, maximumAge: 15000, timeout: 15000 }
    );
  } catch {}
}

async function fetchApproxIpPosition() {
  const tryUrl = async (url, parseFn) => {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const tid = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
    try {
      const res = await fetch(url, { signal: ctrl?.signal });
      if (!res.ok) return null;
      return parseFn(await res.json());
    } catch {
      return null;
    } finally {
      if (tid) clearTimeout(tid);
    }
  };
  const first = await tryUrl("https://get.geojs.io/v1/ip/geo.json", (d) => {
    const lat = parseFloat(d?.latitude), lng = parseFloat(d?.longitude);
    return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng, accuracy: 3500, city: d.city || "", source: "ip" } : null;
  });
  if (first) return first;
  return tryUrl("https://ipwho.is/", (d) => {
    if (d?.success === false) return null;
    const lat = parseFloat(d?.latitude), lng = parseFloat(d?.longitude);
    return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng, accuracy: 3500, city: d.city || "", source: "ip" } : null;
  });
}

function getDeviceGpsHelpSteps(err) {
  const ua = navigator.userAgent || "";
  if (!window.isSecureContext) {
    return "Trang đang mở ở chế độ không phải HTTPS. Bấm nút 'Mở bản Web HTTPS' bên dưới để bật GPS.";
  }
  if (window.self !== window.top) {
    return "Trang đang nằm trong khung nhúng bị chặn GPS — hãy mở trực tiếp đường link trên trình duyệt Chrome/Safari.";
  }
  if (/Zalo|FBAN|FBAV|Messenger|Instagram/i.test(ua)) {
    return "Trình duyệt trong Zalo/Facebook thường chặn GPS. Bấm dấu ⋯ góc trên phải → chọn 'Mở bằng trình duyệt' (Chrome/Safari).";
  }
  if (/iPhone|iPad|iPod/i.test(ua)) {
    return "iPhone/iPad: Vào Cài đặt → Quyền riêng tư & Bảo mật → Dịch vụ định vị → Safari → chọn 'Khi dùng ứng dụng', rồi bấm Thử lại.";
  }
  if (/Android/i.test(ua)) {
    return "Android Chrome: Bấm biểu tượng khóa/cài đặt bên trái thanh địa chỉ → Quyền → Vị trí → chọn 'Cho phép', hoặc bật Vị trí (GPS) trên thanh trạng thái.";
  }
  if (err?.code === 1) {
    return "Chrome/Edge máy tính: Bấm biểu tượng cài đặt (⚙️ / 🔒) ngay bên trái thanh địa chỉ → bật 'Vị trí (Location)' → tải lại. Nếu vẫn chặn trên Windows: vào Settings → Privacy & security → Location → bật Location services.";
  }
  return "Bật Dịch vụ Vị trí (GPS/Wi-Fi) trên thiết bị rồi bấm Thử lại, hoặc chọn 'Chấm vị trí trên bản đồ' / 'Định vị theo IP' bên dưới.";
}

function showGpsErrorHelp(err, { ipUsed = false } = {}) {
  let msg = "Không lấy được GPS chuẩn — bạn có thể chấm tay hoặc dùng vị trí mạng IP.";
  if (!window.isSecureContext) {
    msg = "Cần kết nối HTTPS để bật GPS chính xác.";
  } else if (err?.code === 1) {
    msg = ipUsed
      ? "GPS trình duyệt đang bị chặn — đã định vị tạm theo mạng IP."
      : "Quyền Vị trí (GPS) đang bị chặn trên trình duyệt hoặc hệ điều hành.";
  } else if (err?.code === 2) {
    msg = ipUsed
      ? "Không bắt được tín hiệu GPS — đã định vị tạm theo mạng IP."
      : "Không bắt được tín hiệu GPS/Wi-Fi — hãy bật Vị trí (Location) trên máy.";
  } else if (err?.code === 3) {
    msg = "Tín hiệu GPS trong nhà hơi yếu — thử lại hoặc dùng Chấm vị trí trên bản đồ.";
  }
  if (el.gpsPermMsg) el.gpsPermMsg.textContent = msg;
  if (el.gpsPermSteps) el.gpsPermSteps.textContent = getDeviceGpsHelpSteps(err);
  el.btnOpenHttpsGps?.classList.toggle("hidden", Boolean(window.isSecureContext));
  el.gpsPermBanner?.classList.remove("hidden");
  showToast(msg, 3800);
}

async function locateByIpFallback({ fly = true, silent = false } = {}) {
  const ipPos = await fetchApproxIpPosition();
  if (!ipPos) {
    if (!silent) showToast("Không lấy được vị trí mạng IP lúc này — hãy dùng 'Chấm vị trí trên bản đồ'.", 3200);
    return null;
  }
  renderUserGpsOnMaps(ipPos.lat, ipPos.lng, ipPos.accuracy);
  const unit = findMergedUnitAt(ipPos.lat, ipPos.lng);
  if (fly) {
    const z = unit ? 14 : 12;
    if (state.is3D && !state.cssTiltFallback) globe3D.flyTo(ipPos.lat, ipPos.lng, z);
    else map.flyTo([ipPos.lat, ipPos.lng], z, { duration: 0.9 });
  }
  if (!silent) {
    const whereTxt = unit ? `~${unit.name}` : (ipPos.city || `${ipPos.lat.toFixed(3)}, ${ipPos.lng.toFixed(3)}`);
    showToast(`🌐 Đã định vị gần đúng theo IP: ${whereTxt} (bật GPS để chính xác từng mét)`, 3800);
  }
  return { ...ipPos, unit };
}

async function locateUserGPS(opts = {}) {
  const silent = Boolean(opts.silent);
  const fly = opts.fly !== false;
  if (!navigator.geolocation) {
    const ipRes = !silent ? await locateByIpFallback({ fly, silent: true }) : null;
    if (!silent) showGpsErrorHelp({ code: -1 }, { ipUsed: Boolean(ipRes) });
    return ipRes;
  }
  el.gpsPermBanner?.classList.add("hidden");
  el.btnGPS?.classList.add("active");
  if (!silent) showToast("📍 Đang dò vị trí hiện tại (GPS)…", 2200);

  try {
    const pos = await getCurrentPositionResilient(6500, 8000);
    el.btnGPS?.classList.remove("active");
    const { latitude: lat, longitude: lng, accuracy } = pos.coords;
    renderUserGpsOnMaps(lat, lng, accuracy);
    startPassiveGpsWatch();

    const unit = findMergedUnitAt(lat, lng);
    if (fly) {
      if (state.is3D && !state.cssTiltFallback) globe3D.flyTo(lat, lng, 17);
      else map.flyTo([lat, lng], 17, { duration: 0.95 });
    }
    if (!silent) {
      const distCenter = formatDistance(haversineMeters(lat, lng, CAMAU_OVERVIEW.center[0], CAMAU_OVERVIEW.center[1]));
      const whereTxt = unit ? `Bạn đang ở ${unit.name}` : `Cách trung tâm Cà Mau ${distCenter}`;
      showToast(`📍 ${whereTxt} (±${Math.round(accuracy || 30)} m)`, 3600);
      if (state.svActive) {
        openStreetViewAt(lat, lng, unit ? `Vị trí tôi · ${unit.name}` : "Vị trí hiện tại của tôi");
      } else {
        exploreAreaAt(lat, lng, { unit, focusLabel: unit ? `Vị trí tôi · ${unit.name}` : "Vị trí hiện tại của tôi" });
      }
    }
    return { lat, lng, accuracy, unit };
  } catch (err) {
    el.btnGPS?.classList.remove("active");
    if (!silent) {
      const ipRes = await locateByIpFallback({ fly, silent: true });
      showGpsErrorHelp(err, { ipUsed: Boolean(ipRes) });
      return ipRes;
    }
    return null;
  }
}

async function autoBootstrapGrantedGps() {
  if (!navigator.geolocation || !navigator.permissions?.query) return;
  try {
    const status = await navigator.permissions.query({ name: "geolocation" });
    if (status.state === "granted") {
      locateUserGPS({ silent: true, fly: false });
    }
    // Tự động định vị ngay khi người dùng vừa chuyển quyền sang 'Cho phép' trên trình duyệt
    status.onchange = () => {
      if (status.state === "granted") {
        el.gpsPermBanner?.classList.add("hidden");
        locateUserGPS({ silent: false, fly: true });
      }
    };
  } catch {}
}

let _lastCoordStr = "";
let _lastAltStr = "";
function renderTelemetry(lat, lng, zoom) {
  const coordStr = `${lat.toFixed(4)}°N · ${lng.toFixed(4)}°E`;
  if (coordStr !== _lastCoordStr) {
    _lastCoordStr = coordStr;
    el.coordReadout.textContent = coordStr;
  }
  const altMeters = ((156543.03392 * Math.cos((lat * Math.PI) / 180)) / Math.pow(2, zoom)) * 240;
  const zTxt = Number(zoom).toFixed(1).replace(/\.0$/, "");
  const altStr = `${altMeters >= 1000 ? `Cao độ ~${(altMeters / 1000).toFixed(altMeters >= 10000 ? 0 : 1)} km` : `Cao độ ~${Math.round(altMeters)} m`} · Z${zTxt}`;
  if (altStr !== _lastAltStr) {
    _lastAltStr = altStr;
    el.altReadout.textContent = altStr;
  }
}

function renderSavedShapesList() {
  el.shapeCountTab.textContent = String(state.savedShapes.length);
  el.shapeCountLabel.textContent = String(state.savedShapes.length);
  el.savedShapesList.innerHTML = "";
  if (!state.savedShapes.length) { el.savedShapesList.innerHTML = '<p class="backup-hint">Chưa có vùng/tuyến đo nào được lưu.</p>'; return; }
  state.savedShapes.forEach((sh) => {
    const row = document.createElement("div"); row.className = "shape-item";
    row.innerHTML = `<button type="button" class="shape-item-main"><strong>${sh.type === "area" ? "⬠" : "📏"} ${sh.name}</strong><span>${sh.summary}</span></button><button type="button" class="ghost-icon sm">✕</button>`;
    row.querySelector(".shape-item-main").addEventListener("click", () => { closePinModal(); if (state.is3D) toggle3D(false); map.fitBounds(L.latLngBounds(sh.coords).pad(0.25), { maxZoom: 18 }); });
    row.querySelector(".ghost-icon").addEventListener("click", () => { state.savedShapes = state.savedShapes.filter((item) => item.id !== sh.id); saveJson(STORAGE_KEYS.shapes, state.savedShapes); renderSavedShapesOnMap(); renderSavedShapesList(); });
    el.savedShapesList.appendChild(row);
  });
}

function openPinModal(tab = "add", customCoords = null) {
  pendingPinCoords = customCoords || getCurrentCenter();
  el.pinModalCoords.textContent = `${pendingPinCoords.lat.toFixed(5)}, ${pendingPinCoords.lng.toFixed(5)} · ${formatDMS(pendingPinCoords.lat, pendingPinCoords.lng)}`;
  el.pinNameInput.value = ""; el.pinCountLabel.textContent = String(state.userPins.length); el.crmBackupCount.textContent = String(state.customers.length);
  el.pinJsonArea.value = JSON.stringify(state.userPins, null, 2);
  renderSavedShapesList(); switchPinTab(tab); el.pinModal.classList.remove("hidden");
  if (tab === "add") setTimeout(() => el.pinNameInput.focus(), 50);
}
function switchPinTab(tab) { document.querySelectorAll("[data-pin-tab]").forEach((b) => b.classList.toggle("active", b.dataset.pinTab === tab)); el.pinAddPane.classList.toggle("hidden", tab !== "add"); el.pinShapesPane.classList.toggle("hidden", tab !== "shapes"); el.pinBackupPane.classList.toggle("hidden", tab !== "backup"); }
function closePinModal() { el.pinModal.classList.add("hidden"); pendingPinCoords = null; }

function saveCurrentPin() {
  if (!pendingPinCoords) return;
  const name = el.pinNameInput.value.trim() || `Điểm ghim #${state.userPins.length + 1}`;
  const pin = { id: `pin_${Date.now()}`, category: "pins", icon: "📌", shortName: name.length > 16 ? `${name.slice(0, 15)}…` : name, name, tag: "GHIM VỆ TINH ĐÃ LƯU", lat: pendingPinCoords.lat, lng: pendingPinCoords.lng, zoom: 17, closeZoom: 19, desc: `Tọa độ DMS: ${formatDMS(pendingPinCoords.lat, pendingPinCoords.lng)}.`, isUser: true };
  state.userPins.unshift(pin); saveJson(STORAGE_KEYS.pins, state.userPins); closePinModal(); renderCategories(); renderLandmarks(); focusPlace(pin, true); showToast(`Đã lưu ghim: ${name}`);
}

function importPinsFromJson() {
  try {
    const parsed = JSON.parse(el.pinJsonArea.value.trim());
    if (!Array.isArray(parsed)) throw new Error();
    state.userPins = parsed.filter((p) => p && typeof p.lat === "number" && typeof p.lng === "number" && p.name).map((p, idx) => ({ id: p.id || `pin_imp_${Date.now()}_${idx}`, category: "pins", icon: p.icon || "📌", shortName: p.shortName || String(p.name).slice(0, 16), name: String(p.name).slice(0, 48), tag: "GHIM ĐÃ KHÔI PHỤC", lat: p.lat, lng: p.lng, zoom: p.zoom || 17, closeZoom: 19, desc: p.desc || `DMS: ${formatDMS(p.lat, p.lng)}`, isUser: true }));
    saveJson(STORAGE_KEYS.pins, state.userPins); renderCategories(); renderLandmarks(); closePinModal(); showToast(`Đã khôi phục ${state.userPins.length} điểm ghim!`);
  } catch { showToast("JSON không hợp lệ"); }
}

function deleteUserPin(id) {
  state.userPins = state.userPins.filter((p) => p.id !== id); saveJson(STORAGE_KEYS.pins, state.userPins);
  if (state.activeLandmarkId === id) el.detailCard.classList.add("hidden");
  renderCategories(); renderLandmarks(); showToast("Đã xóa điểm ghim");
}

/* ---------- TOUR DU LỊCH PRO STUDIO (v15.0) ---------- */
function ensureTourDraft() {
  if (!state.tourDraft) {
    state.tourDraft = resolvePresetTour(TOUR_PRESETS[0].id);
  }
  return state.tourDraft;
}

function initTourStudio() {
  state.tourSavedList = loadSavedTours();
  state.tourDraft = resolvePresetTour(TOUR_PRESETS[0].id);
  updateTourTabBadges();
  renderTourPresets();
  renderTourBuilder();
  renderTourSavedList();
}

function updateTourTabBadges() {
  if (el.tourBuilderCount) el.tourBuilderCount.textContent = String(state.tourDraft?.stops?.length || 0);
  if (el.tourPhotoCount) el.tourPhotoCount.textContent = String(state.tourPhotos.length);
  if (el.tourSavedCount) el.tourSavedCount.textContent = String(state.tourSavedList.length);
}

function openTourPanel(tab = null) {
  closePanels();
  el.tourPanel?.classList.remove("hidden");
  el.btnTourStudio?.classList.add("active");
  trackFeatureUse("tour");
  if (tab) switchTourTab(tab);
  else switchTourTab(state.tourTab || "presets");
}

function switchTourTab(tab) {
  state.tourTab = tab;
  document.querySelectorAll("[data-tour-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tourTab === tab));
  el.tourPresetsPane?.classList.toggle("hidden", tab !== "presets");
  el.tourBuilderPane?.classList.toggle("hidden", tab !== "builder");
  el.tourPhotosPane?.classList.toggle("hidden", tab !== "photos");
  el.tourSavedPane?.classList.toggle("hidden", tab !== "saved");
  if (tab === "presets") renderTourPresets();
  else if (tab === "builder") renderTourBuilder();
  else if (tab === "photos") renderTourPhotosPane();
  else if (tab === "saved") {
    state.tourSavedList = loadSavedTours();
    updateTourTabBadges();
    renderTourSavedList();
  }
}

function loadPresetIntoTour(presetId, { openBuilder = false, autoPlay = false, fly3D = false, showOnMap = true } = {}) {
  const tour = resolvePresetTour(presetId);
  state.tourDraft = tour;
  state.tourRoadCoords = null;
  state.tourRoadDistM = null;
  state.tourRoadDurSec = null;
  state.tourVoiceEnabled = tour.voiceEnabled !== false;
  state.tourDwellSec = tour.dwellSec || 6;
  updateTourTabBadges();
  renderTourBuilder();
  if (showOnMap) renderTourMapOverlay(true);
  if (fly3D) {
    startTourFly3D(tour);
  } else if (autoPlay) {
    startTour(tour);
  } else if (openBuilder) {
    openTourPanel("builder");
    showToast(`✏️ Đang tùy chỉnh: ${tour.name}`);
  } else {
    closePanels();
    showToast(`🗺️ Đã vẽ tuyến Tour: ${tour.name} (${tour.stops.length} điểm)`, 2800);
  }
}

function renderTourPresets() {
  if (!el.tourPresetsList) return;
  el.tourPresetsList.innerHTML = "";
  const frag = document.createDocumentFragment();
  TOUR_PRESETS.forEach((preset) => {
    const resolved = resolvePresetTour(preset.id);
    const sched = computeTourSchedule(resolved);
    const stripStops = resolved.stops.slice(0, 3);
    const stripHtml = stripStops.map((s) => {
      const cov = getPlaceCoverPhoto(s, state.tourPhotos);
      return `<div class="tour-preset-thumb"><img src="${cov.url}" alt="${escHtml(s.shortName)}" loading="lazy" /><span>${escHtml(s.shortName)}</span></div>`;
    }).join("");
    const card = document.createElement("div");
    card.className = "tour-preset-card";
    card.innerHTML = `
      <div class="tour-preset-top">
        <span class="tour-preset-icon">${preset.icon}</span>
        <div class="tour-preset-head">
          <div class="tour-preset-badge">${escHtml(preset.badge)}</div>
          <strong>${escHtml(preset.name)}</strong>
        </div>
      </div>
      <div class="tour-preset-strip">${stripHtml}</div>
      <p class="tour-preset-desc">${escHtml(preset.desc)}</p>
      <div class="tour-preset-meta">
        <span>📍 ${resolved.stops.length} điểm</span>
        <span>🛣 ~${sched.totalDistKm} km</span>
        <span>🕒 ${escHtml(preset.durationLabel)}</span>
        <span>💰 ${escHtml(preset.budgetRange)}</span>
      </div>
      <div class="tour-stop-pills">${resolved.stops.map((s, i) => `<span class="tour-mini-pill">${i + 1}. ${escHtml(s.shortName)}</span>`).join("")}</div>
      <div class="strip-actions tour-card-actions">
        <button type="button" class="mini-btn ok-btn" data-tp-act="play">▶️ Trình chiếu</button>
        <button type="button" class="mini-btn accent" data-tp-act="fly3d">🚁 Bay 3D</button>
        <button type="button" class="mini-btn" data-tp-act="album">🖼️ Album</button>
        <button type="button" class="mini-btn" data-tp-act="view">👁️ Tuyến</button>
        <button type="button" class="mini-btn" data-tp-act="edit">✏️ Sửa</button>
      </div>
    `;
    card.querySelector('[data-tp-act="play"]').addEventListener("click", () => loadPresetIntoTour(preset.id, { autoPlay: true }));
    card.querySelector('[data-tp-act="fly3d"]').addEventListener("click", () => loadPresetIntoTour(preset.id, { fly3D: true }));
    card.querySelector('[data-tp-act="album"]').addEventListener("click", () => openTourAlbumCinema(resolved, false));
    card.querySelector('[data-tp-act="view"]').addEventListener("click", () => loadPresetIntoTour(preset.id, { showOnMap: true }));
    card.querySelector('[data-tp-act="edit"]').addEventListener("click", () => {
      loadPresetIntoTour(preset.id, { openBuilder: true, showOnMap: true });
      state.tourDraft.id = `custom_${Date.now().toString(36)}`;
      state.tourDraft.isPreset = false;
    });
    card.querySelector(".tour-preset-strip").addEventListener("click", () => openTourAlbumCinema(resolved, false));
    frag.appendChild(card);
  });
  el.tourPresetsList.appendChild(frag);
}

function renderTourBuilder() {
  const tour = ensureTourDraft();
  updateTourTabBadges();
  if (el.tourNameInput && document.activeElement !== el.tourNameInput) el.tourNameInput.value = tour.name || "";
  if (el.tourStartTimeInput && document.activeElement !== el.tourStartTimeInput) el.tourStartTimeInput.value = tour.startTime || "07:30";
  if (el.tourVehicleSelect) el.tourVehicleSelect.value = tour.vehicle || "car";
  if (el.tourDwellSelect) el.tourDwellSelect.value = String(tour.dwellSec || 6);
  if (el.chkTourVoice) el.chkTourVoice.checked = tour.voiceEnabled !== false;
  populateTourVoiceSelector();

  const sched = computeTourSchedule(tour, state.tourRoadDistM, state.tourRoadDurSec);
  if (el.tkStops) el.tkStops.textContent = String(sched.stopCount);
  if (el.tkDist) el.tkDist.textContent = `${sched.totalDistKm} km${sched.isRoadAccurate ? " ✓" : ""}`;
  if (el.tkTime) el.tkTime.textContent = `${sched.totalDurationText}`;
  if (el.tkCost) el.tkCost.textContent = sched.estTransportCostVnd > 0 ? formatMoneyVnd(sched.estTransportCostVnd) : "0đ";

  if (el.btnTourGmaps) {
    if (tour.stops.length >= 2) {
      el.btnTourGmaps.href = buildMultiStopGoogleMapsUrl(tour.stops[0], tour.stops.slice(1));
      el.btnTourGmaps.classList.remove("hidden");
    } else {
      el.btnTourGmaps.classList.add("hidden");
    }
  }

  if (!el.tourStopsList) return;
  el.tourStopsList.innerHTML = "";
  if (!tour.stops.length) {
    el.tourStopsList.innerHTML = `<div class="tour-empty-hint">Chưa có điểm dừng nào.<br/>Bấm <strong>+ Chọn từ 44 điểm</strong> hoặc <strong>🎯 Chấm bản đồ</strong> để bắt đầu thiết kế Tour!</div>`;
    return;
  }

  const frag = document.createDocumentFragment();
  sched.timeline.forEach((slot) => {
    const st = slot.stop;
    const idx = slot.index;
    const cov = getPlaceCoverPhoto(st, state.tourPhotos);
    const pKey = makePlacePhotoKey(st);
    const picCount = state.tourPhotos.filter((p) => p.placeKey === pKey).length;
    const row = document.createElement("div");
    row.className = "tour-stop-card";
    row.innerHTML = `
      <div class="tour-stop-top">
        <span class="tour-stop-num">${idx + 1}</span>
        <button type="button" class="tour-stop-thumb" data-st-act="photo-view" title="Xem ảnh điểm dừng này">
          <img src="${cov.url}" alt="${escHtml(st.shortName || st.name)}" loading="lazy" />
          ${picCount > 0 ? `<span class="tour-thumb-cnt">📷${picCount}</span>` : ""}
        </button>
        <div class="tour-stop-main">
          <strong>${st.icon || "📍"} ${escHtml(st.shortName || st.name)}</strong>
          <span class="tour-stop-meta">${escHtml(st.ward || "Tỉnh Cà Mau")}${idx > 0 ? ` · +${slot.legDistKm} km (${slot.legDriveMin}p chạy)` : " · Điểm xuất phát"}</span>
        </div>
        <span class="tour-time-pill">${slot.arriveClock}–${slot.departClock}</span>
      </div>
      <div class="tour-stop-edit-row">
        <select class="tour-stay-sel" aria-label="Thời gian dừng">
          ${[15, 30, 45, 60, 75, 90, 120, 180].map((m) => `<option value="${m}"${st.stayMin === m ? " selected" : ""}>⏱ ${m}p</option>`).join("")}
        </select>
        <input class="tour-note-inp" type="text" maxlength="120" value="${escHtml(st.note || "")}" placeholder="Ghi chú (ăn uống, chụp ảnh…)" />
        <div class="tour-stop-ctrl">
          <button type="button" class="ghost-icon xs" data-st-act="add-photo" title="Chụp/Tải ảnh check-in cho điểm này">📷</button>
          <button type="button" class="ghost-icon xs" data-st-act="up" ${idx === 0 ? "disabled" : ""} title="Đưa lên">↑</button>
          <button type="button" class="ghost-icon xs" data-st-act="down" ${idx === tour.stops.length - 1 ? "disabled" : ""} title="Đưa xuống">↓</button>
          <button type="button" class="ghost-icon xs" data-st-act="focus" title="Xem trên bản đồ">👁</button>
          <button type="button" class="ghost-icon xs danger-txt" data-st-act="del" title="Xóa điểm này">✕</button>
        </div>
      </div>
    `;
    row.querySelector('[data-st-act="photo-view"]').addEventListener("click", () => openPlaceCinema(st));
    row.querySelector('[data-st-act="add-photo"]').addEventListener("click", () => triggerTourPhotoUpload(st));
    row.querySelector(".tour-stay-sel").addEventListener("change", (ev) => {
      st.stayMin = Number(ev.target.value) || 45;
      renderTourBuilder();
    });
    row.querySelector(".tour-note-inp").addEventListener("change", (ev) => {
      st.note = ev.target.value.trim();
    });
    row.querySelector('[data-st-act="up"]').addEventListener("click", () => {
      if (idx <= 0) return;
      [tour.stops[idx - 1], tour.stops[idx]] = [tour.stops[idx], tour.stops[idx - 1]];
      state.tourRoadCoords = null; state.tourRoadDistM = null; state.tourRoadDurSec = null;
      renderTourBuilder(); renderTourMapOverlay(false);
    });
    row.querySelector('[data-st-act="down"]').addEventListener("click", () => {
      if (idx >= tour.stops.length - 1) return;
      [tour.stops[idx + 1], tour.stops[idx]] = [tour.stops[idx], tour.stops[idx + 1]];
      state.tourRoadCoords = null; state.tourRoadDistM = null; state.tourRoadDurSec = null;
      renderTourBuilder(); renderTourMapOverlay(false);
    });
    row.querySelector('[data-st-act="focus"]').addEventListener("click", () => {
      closePanels();
      focusPlace({ ...st, tag: `ĐIỂM ${idx + 1} TRONG TOUR · ${slot.arriveClock}–${slot.departClock}` }, true);
    });
    row.querySelector('[data-st-act="del"]').addEventListener("click", () => {
      tour.stops.splice(idx, 1);
      state.tourRoadCoords = null; state.tourRoadDistM = null; state.tourRoadDurSec = null;
      renderTourBuilder(); renderTourMapOverlay(false);
    });
    frag.appendChild(row);
  });
  el.tourStopsList.appendChild(frag);
}

function renderTourCatalogPicker() {
  if (!el.tourCatalogList) return;
  const q = normalizeVi(el.tourCatalogSearch?.value || "");
  const tour = ensureTourDraft();
  const addedRefIds = new Set(tour.stops.map((s) => s.refId).filter(Boolean));
  const catalog = getTourCatalog().filter((item) => {
    if (!q) return true;
    return normalizeVi(`${item.name} ${item.shortName} ${item.ward} ${item.desc}`).includes(q);
  });
  el.tourCatalogList.innerHTML = "";
  if (!catalog.length) {
    el.tourCatalogList.innerHTML = `<div class="tour-empty-hint">Không tìm thấy điểm phù hợp.</div>`;
    return;
  }
  const frag = document.createDocumentFragment();
  catalog.slice(0, 48).forEach((item) => {
    const exists = addedRefIds.has(item.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tour-cat-item${exists ? " is-added" : ""}`;
    btn.innerHTML = `
      <span class="tour-cat-ico">${item.icon}</span>
      <span class="tour-cat-info">
        <strong>${escHtml(item.shortName)}</strong>
        <small>${escHtml(item.ward)} · ${item.kind === "tourism" ? "Du lịch" : "Công trình"}</small>
      </span>
      <span class="tour-cat-add">${exists ? "✓ Đã thêm" : "+ Thêm"}</span>
    `;
    btn.addEventListener("click", () => {
      addPlaceToTourDraft(item, false);
      renderTourCatalogPicker();
    });
    frag.appendChild(btn);
  });
  el.tourCatalogList.appendChild(frag);
}

function addPlaceToTourDraft(place, openPanelAfter = false) {
  if (!place || !Number.isFinite(Number(place.lat)) || !Number.isFinite(Number(place.lng))) return;
  const tour = ensureTourDraft();
  const st = stopFromPlace(place, 45, "");
  tour.stops.push(st);
  state.tourRoadCoords = null;
  state.tourRoadDistM = null;
  state.tourRoadDurSec = null;
  renderTourBuilder();
  renderTourMapOverlay(false);
  if (openPanelAfter) openTourPanel("builder");
  showToast(`🧳 Đã thêm "${st.shortName}" vào Tour (Điểm #${tour.stops.length})`);
}

function renderTourSavedList() {
  if (!el.tourSavedList) return;
  el.tourSavedList.innerHTML = "";
  if (!state.tourSavedList.length) {
    el.tourSavedList.innerHTML = `<div class="tour-empty-hint">Bạn chưa lưu Tour tùy chỉnh nào.<br/>Hãy sang tab <strong>✏️ Thiết kế</strong> hoặc chọn <strong>Tùy chỉnh</strong> từ Tour gợi ý rồi bấm <strong>💾 Lưu</strong>.</div>`;
    return;
  }
  const frag = document.createDocumentFragment();
  state.tourSavedList.forEach((t) => {
    const sched = computeTourSchedule(t);
    const card = document.createElement("div");
    card.className = "tour-preset-card";
    card.innerHTML = `
      <div class="tour-preset-top">
        <span class="tour-preset-icon">${t.icon || "🧳"}</span>
        <div class="tour-preset-head">
          <div class="tour-preset-badge">TOUR ĐÃ LƯU · ${TOUR_VEHICLES[t.vehicle]?.short || "Ô tô"}</div>
          <strong>${escHtml(t.name)}</strong>
        </div>
      </div>
      <div class="tour-preset-meta">
        <span>📍 ${t.stops.length} điểm</span>
        <span>🛣 ~${sched.totalDistKm} km</span>
        <span>🕒 ${t.startTime || "07:30"} → ${sched.finishClock}</span>
      </div>
      <div class="strip-actions tour-card-actions">
        <button type="button" class="mini-btn ok-btn" data-sv-act="play">▶️ Trình chiếu</button>
        <button type="button" class="mini-btn accent" data-sv-act="fly3d">🚁 Bay 3D</button>
        <button type="button" class="mini-btn" data-sv-act="edit">✏️ Sửa</button>
        <button type="button" class="mini-btn" data-sv-act="share">🔗</button>
        <button type="button" class="mini-btn danger" data-sv-act="del">🗑</button>
      </div>
    `;
    const cloneTour = () => JSON.parse(JSON.stringify(t));
    card.querySelector('[data-sv-act="play"]').addEventListener("click", () => {
      state.tourDraft = cloneTour();
      state.tourRoadCoords = null; state.tourRoadDistM = null; state.tourRoadDurSec = null;
      renderTourMapOverlay(true);
      startTour(state.tourDraft);
    });
    card.querySelector('[data-sv-act="fly3d"]').addEventListener("click", () => {
      state.tourDraft = cloneTour();
      renderTourMapOverlay(false);
      startTourFly3D(state.tourDraft);
    });
    card.querySelector('[data-sv-act="edit"]').addEventListener("click", () => {
      state.tourDraft = cloneTour();
      state.tourRoadCoords = null; state.tourRoadDistM = null; state.tourRoadDurSec = null;
      switchTourTab("builder");
      renderTourMapOverlay(true);
    });
    card.querySelector('[data-sv-act="share"]').addEventListener("click", () => shareTourObject(t));
    card.querySelector('[data-sv-act="del"]').addEventListener("click", () => {
      state.tourSavedList = deleteSavedTour(t.id);
      updateTourTabBadges();
      renderTourSavedList();
      showToast(`Đã xóa Tour: ${t.name}`);
    });
    frag.appendChild(card);
  });
  el.tourSavedList.appendChild(frag);
}

function renderTourMapOverlay(fit = false) {
  if (!tourLayer) return;
  tourLayer.clearLayers();
  const tour = state.tourDraft;
  if (!tour || !tour.stops?.length) return;
  const sched = computeTourSchedule(tour, state.tourRoadDistM, state.tourRoadDurSec);
  const lineCoords = state.tourRoadCoords && state.tourRoadCoords.length >= 2
    ? state.tourRoadCoords
    : tour.stops.map((s) => [s.lat, s.lng]);

  if (lineCoords.length >= 2) {
    L.polyline(lineCoords, { color: "#0b1324", weight: 7, opacity: 0.72, lineCap: "round", lineJoin: "round" }).addTo(tourLayer);
    L.polyline(lineCoords, {
      color: state.tourRoadCoords ? "#f59e0b" : "#38bdf8",
      weight: 4,
      opacity: 0.95,
      dashArray: state.tourRoadCoords ? null : "8 7",
      lineCap: "round",
      lineJoin: "round"
    }).addTo(tourLayer);
  }

  sched.timeline.forEach((slot) => {
    const st = slot.stop;
    const isStart = slot.index === 0;
    const isEnd = slot.index === sched.timeline.length - 1 && sched.timeline.length > 1;
    const cls = isStart ? "is-start" : isEnd ? "is-end" : "";
    const icon = L.divIcon({
      className: "tour-map-pin-wrap",
      html: `<div class="tour-map-pin ${cls}"><span>${slot.index + 1}</span></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
    L.marker([st.lat, st.lng], { icon, zIndexOffset: 720 })
      .addTo(tourLayer)
      .bindTooltip(`${slot.index + 1}. ${st.shortName} (${slot.arriveClock})`, { direction: "top", offset: [0, -14] })
      .on("click", () => {
        focusPlace({ ...st, tag: `TOUR #${slot.index + 1} · ${slot.arriveClock}–${slot.departClock}` }, true);
      });
  });

  if (fit && !state.is3D) {
    const bounds = L.latLngBounds(lineCoords);
    if (bounds.isValid()) map.fitBounds(bounds.pad(0.18), { maxZoom: 15, animate: true });
  }
}

function clearTourMapOverlay() {
  tourLayer?.clearLayers();
  state.tourRoadCoords = null;
  state.tourRoadDistM = null;
  state.tourRoadDurSec = null;
  showToast("Đã ẩn tuyến Tour trên bản đồ");
}

function optimizeCurrentTour() {
  const tour = ensureTourDraft();
  if (tour.stops.length < 3) {
    showToast("Cần ít nhất 3 điểm dừng để tối ưu lộ trình");
    return;
  }
  const beforeKm = computeTourSchedule(tour).totalDistKm;
  tour.stops = optimizeTourStopsOrder(tour.stops, state.userGpsPos || null);
  state.tourRoadCoords = null; state.tourRoadDistM = null; state.tourRoadDurSec = null;
  const afterKm = computeTourSchedule(tour).totalDistKm;
  renderTourBuilder();
  renderTourMapOverlay(true);
  const saved = Math.max(0, Number((beforeKm - afterKm).toFixed(1)));
  showToast(saved > 0.3 ? `⚡ Đã tối ưu lộ trình — tiết kiệm ~${saved} km!` : "⚡ Thứ tự Tour đã tối ưu nhất!", 2800);
}

async function drawCurrentTourRoadRoute() {
  const tour = ensureTourDraft();
  if (tour.stops.length < 2) {
    showToast("Cần ít nhất 2 điểm dừng để vẽ tuyến đường bộ");
    return;
  }
  if (el.btnTourDrawRoad) el.btnTourDrawRoad.textContent = "⏳…";
  try {
    const res = await fetchOsrmRoadRoute(tour.stops[0], tour.stops.slice(1));
    if (res && res.coordsLatLng?.length >= 2) {
      state.tourRoadCoords = res.coordsLatLng;
      state.tourRoadDistM = res.distanceMeters;
      state.tourRoadDurSec = (res.durationMinutes || 1) * 60;
      renderTourBuilder();
      renderTourMapOverlay(true);
      if (state.is3D && !state.cssTiltFallback) globe3D.setRouteLine(res.coordsLatLng);
      showToast(`🛣 Đã vẽ đường bộ thực tế: ${(res.distanceMeters / 1000).toFixed(1)} km`, 2600);
    } else {
      renderTourMapOverlay(true);
      showToast("Đang dùng tuyến nối trực tiếp (OSRM bận)");
    }
  } finally {
    if (el.btnTourDrawRoad) el.btnTourDrawRoad.textContent = "🛣 Đường bộ";
  }
}

function saveCurrentTour() {
  const tour = ensureTourDraft();
  if (!tour.stops.length) {
    showToast("Hãy thêm ít nhất 1 điểm dừng trước khi lưu Tour");
    return;
  }
  tour.name = el.tourNameInput?.value?.trim() || tour.name || "Tour Cà Mau của tôi";
  tour.startTime = el.tourStartTimeInput?.value || tour.startTime || "07:30";
  tour.vehicle = el.tourVehicleSelect?.value || tour.vehicle || "car";
  tour.dwellSec = Number(el.tourDwellSelect?.value) || 6;
  tour.voiceEnabled = Boolean(el.chkTourVoice?.checked);
  const saved = saveTourToStorage(tour);
  state.tourDraft = saved;
  state.tourSavedList = loadSavedTours();
  updateTourTabBadges();
  renderTourSavedList();
  showToast(`💾 Đã lưu Tour "${saved.name}" (${saved.stops.length} điểm)!`);
}

async function shareTourObject(tour) {
  if (!tour?.stops?.length) {
    showToast("Tour chưa có điểm dừng để chia sẻ");
    return;
  }
  const code = encodeTourSharePayload(tour);
  const base = window.location.href.split("?")[0].split("#")[0];
  const url = `${base}?tour=${code}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: tour.name, text: `Lịch trình Tour Du lịch Cà Mau (${tour.stops.length} điểm) — ${tour.name}`, url });
      return;
    } catch (err) {
      if (err?.name === "AbortError") return;
    }
  }
  await copyText(url, "🔗 Đã sao chép link chia sẻ trọn bộ Tour Du lịch!");
}

function populateTourVoiceSelector() {
  if (!el.tourVoiceSelect) return;
  const savedRate = getTourVoiceRate();
  const presets = [
    { val: "1.0", label: "🔒 Nữ Miền Tây chuẩn · 1.0x (Tích hợp mọi máy)" },
    { val: "0.94", label: "🔒 Nữ Miền Tây dịu dàng · 0.94x (Tích hợp)" },
    { val: "1.08", label: "🔒 Nữ Miền Tây nhanh nhẹn · 1.08x (Tích hợp)" }
  ];
  el.tourVoiceSelect.innerHTML = presets
    .map((p) => `<option value="${p.val}">${p.label}</option>`)
    .join("");
  const bestMatch = presets.reduce((best, p) =>
    Math.abs(parseFloat(p.val) - savedRate) < Math.abs(parseFloat(best.val) - savedRate) ? p : best
  , presets[0]);
  el.tourVoiceSelect.value = bestMatch.val;
}

function setTourSpeakingUi(speaking, scriptText = "") {
  el.btnTourPlayVoice?.classList.toggle("is-speaking", Boolean(speaking));
  if (el.tourPlayScript) {
    if (scriptText) {
      el.tourPlayScript.textContent = `🎙️ HDV Miền Tây: “${scriptText}”`;
      el.tourPlayScript.classList.remove("hidden");
    } else {
      el.tourPlayScript.classList.add("hidden");
    }
  }
}

function updateTourPlayHud(stop, idx, total, slot) {
  if (!el.tourPlayBar) return;
  el.tourPlayBar.classList.remove("hidden");
  if (el.tourPlayProgress) {
    el.tourPlayProgress.textContent = `${state.tourCinematic3D ? "🎬 3D TOUR" : "TOUR"} ${idx + 1}/${total}`;
  }
  if (el.tourPlayThumb) {
    const cov = getPlaceCoverPhoto(stop, state.tourPhotos);
    if (cov?.url) {
      el.tourPlayThumb.src = cov.url;
      el.tourPlayThumb.classList.remove("hidden");
    } else {
      el.tourPlayThumb.classList.add("hidden");
    }
  }
  if (el.tourPlayStopName) el.tourPlayStopName.textContent = `${stop.icon || "📍"} ${stop.shortName || stop.name}`;
  if (el.tourPlaySub) {
    const timePart = slot ? `${slot.arriveClock}–${slot.departClock}` : "";
    el.tourPlaySub.textContent = [timePart, stop.ward, stop.note].filter(Boolean).join(" · ");
  }
  if (el.btnTourPlayPause) {
    el.btnTourPlayPause.textContent = state.tourPaused ? "▶ Tiếp" : "⏸ Dừng";
  }
  if (el.btnTourPlayVoice) {
    el.btnTourPlayVoice.textContent = state.tourVoiceEnabled ? "🎙️ HDV Miền Tây" : "🔇 Tắt HDV";
    el.btnTourPlayVoice.classList.toggle("accent", state.tourVoiceEnabled);
  }
  if (el.btnTourPlay3D) {
    el.btnTourPlay3D.textContent = state.tourCinematic3D ? "🗺️ Về 2D" : "🎬 3D";
    el.btnTourPlay3D.classList.toggle("accent", Boolean(state.tourCinematic3D));
  }
}

function openTourCompleteModal(finishedTour) {
  if (!el.tourCompleteModal) return;
  const tour = finishedTour || ensureTourDraft();
  const stopCnt = tour.stops?.length || 0;
  if (el.tourCompleteSummary) {
    el.tourCompleteSummary.textContent = `Bạn vừa tham quan xong ${stopCnt} điểm trong "${tour.name}".`;
  }
  if (el.tourCompleteSuggestions) {
    const others = TOUR_PRESETS.filter((p) => p.id !== tour.id && p.name !== tour.name).slice(0, 3);
    el.tourCompleteSuggestions.innerHTML = "";
    const frag = document.createDocumentFragment();
    others.forEach((preset) => {
      const resolved = resolvePresetTour(preset.id);
      const sched = computeTourSchedule(resolved);
      const cov = getPlaceCoverPhoto(resolved.stops[0], state.tourPhotos);
      const row = document.createElement("div");
      row.className = "tour-next-card";
      row.innerHTML = `
        <img class="tour-next-thumb" src="${cov.url}" alt="${escHtml(preset.name)}" loading="lazy" />
        <div class="tour-next-info">
          <strong>${preset.icon} ${escHtml(preset.name)}</strong>
          <span>📍 ${resolved.stops.length} điểm · ~${sched.totalDistKm} km · ${escHtml(preset.durationLabel)}</span>
        </div>
        <button type="button" class="mini-btn ok-btn">▶ Đi ngay</button>
      `;
      row.querySelector("button").addEventListener("click", () => {
        closeTourCompleteModal();
        loadPresetIntoTour(preset.id, { autoPlay: true });
      });
      frag.appendChild(row);
    });
    el.tourCompleteSuggestions.appendChild(frag);
  }
  el.tourCompleteModal.classList.remove("hidden");
  if (state.tourVoiceEnabled) {
    const closing = buildTourCompleteGuideScript(tour.name, stopCnt);
    speakTourGuide(closing, { tourPhase: "complete" });
  }
}

function closeTourCompleteModal() {
  el.tourCompleteModal?.classList.add("hidden");
}

const WELCOME_SKIP_KEY = "camau_welcome_skip_v166";

function openWelcomeModal() {
  if (!el.welcomeModal) return;
  try {
    if (el.chkWelcomeSkip) {
      el.chkWelcomeSkip.checked = localStorage.getItem(WELCOME_SKIP_KEY) === "1";
    }
  } catch {}
  el.welcomeModal.classList.remove("hidden");
}

function closeWelcomeModal(stopVoice = false) {
  if (!el.welcomeModal) return;
  try {
    if (el.chkWelcomeSkip?.checked) localStorage.setItem(WELCOME_SKIP_KEY, "1");
    else localStorage.removeItem(WELCOME_SKIP_KEY);
  } catch {}
  el.welcomeModal.classList.add("hidden");
  el.btnWelcomeVoice?.classList.remove("is-speaking");
  if (stopVoice) stopTourSpeech();
}

function maybeOpenWelcomeOnStart() {
  const params = new URLSearchParams(window.location.search);
  const forceWelcome = params.get("welcome") === "1";
  const hasDeepLink = Boolean(params.get("tour") || (params.get("lat") && params.get("lng")));
  if (!forceWelcome && hasDeepLink) return;
  let skipped = false;
  try {
    skipped = localStorage.getItem(WELCOME_SKIP_KEY) === "1";
  } catch {}
  if (forceWelcome || !skipped) {
    setTimeout(() => {
      if (!state.tourActive && !state.navLiveActive) openWelcomeModal();
    }, 260);
  }
}

function handleWelcomeFeatureAction(action) {
  unlockGuideAudio();
  closeWelcomeModal(true);
  if (action === "tour") {
    openTourPanel("presets");
  } else if (action === "food") {
    openFoodPanel();
  } else if (action === "legacy") {
    openLegacyPanel();
  } else if (action === "marine") {
    openMarinePanel();
  } else if (action === "wayback") {
    openHistoricalWaybackCompare("wayback_2014", WAYBACK_HOTSPOTS[0]);
  } else if (action === "sos") {
    openSosPanel();
  } else if (action === "wards") {
    if (!state.showWardBounds) el.btnWardBounds?.click();
    showToast("🗺️ Đã bật ranh giới 64 Xã/Phường Tỉnh Cà Mau mới — chạm vào bất kỳ khu vực nào để tra cứu!", 3400);
  } else if (action === "streetview") {
    el.btnStreetView?.click();
  } else if (action === "flight3d") {
    el.btnFlightSim?.click();
  } else if (action === "nav") {
    el.btnNav?.click();
  } else if (action === "civic") {
    el.btnCivic?.click();
  }
}

function finishTourAndAskNext() {
  const finished = state.tourDraft;
  const stops = state.tourPlayingStops || finished?.stops || [];
  let newZones = 0;
  stops.forEach((s) => {
    const res = stampPassportForPlace(s, "tour");
    if (res?.isNewZone) newZones++;
  });
  stopTour(false);
  openTourCompleteModal(finished);
  if (newZones > 0) {
    showToast(`🛂 Hộ chiếu Cực Nam vừa mở khóa +${newZones} dấu mộc vùng mới!`, 3400);
  }
}

function startTour(customTour = null) {
  unlockGuideAudio();
  if (state.measureActive) toggleMeasure(false);
  closePanels();
  closeStreetView();
  closeGoogleMapsPlaces();

  const tourObj = customTour || (state.tourDraft?.stops?.length ? state.tourDraft : resolvePresetTour(TOUR_PRESETS[0].id));
  const stops = tourObj.stops && tourObj.stops.length ? tourObj.stops : LANDMARKS.slice(1);
  state.tourDraft = tourObj;
  state.tourPlayingStops = stops;
  state.tourActive = true;
  state.tourPaused = false;
  state.tourIndex = 0;
  state.tourVoiceEnabled = tourObj.voiceEnabled !== false;
  state.tourDwellSec = Number(tourObj.dwellSec) || 6;

  trackFeatureUse("tour");
  renderTourMapOverlay(false);
  el.btnTour.classList.add("active");
  el.tourIconPlay.classList.add("hidden");
  el.tourIconPause.classList.remove("hidden");
  showToast(`▶️ Bắt đầu Tour: ${tourObj.name} (${stops.length} điểm)`);
  runTourStep(0);
}

function runTourStep(explicitIdx = null) {
  if (!state.tourActive) return;
  const stops = state.tourPlayingStops && state.tourPlayingStops.length ? state.tourPlayingStops : LANDMARKS.slice(1);
  if (!stops.length) { stopTour(false); return; }
  clearTimeout(state.tourTimer);

  const idx = explicitIdx !== null ? ((explicitIdx % stops.length) + stops.length) % stops.length : state.tourIndex % stops.length;
  state.tourIndex = idx;
  const stop = stops[idx];
  const sched = computeTourSchedule(state.tourDraft, state.tourRoadDistM, state.tourRoadDurSec);
  const slot = sched.timeline[idx] || null;

  if (state.tourCinematic3D && state.is3D && !state.cssTiltFallback) {
    // Đồng bộ nền 2D ẩn phía sau + gắn ghim vàng nổi bật trên 3D + bay chuẩn xác tới đúng tọa độ điểm Tour
    try { map.setView([stop.lat, stop.lng], stop.zoom || 15, { animate: false }); } catch {}
    globe3D.setTourActiveMarker(stop, idx + 1, stops.length);
    globe3D.flyToAndOrbit(stop.lat, stop.lng, stop.zoom || 16);
    openDetailCard({
      ...stop,
      tag: `🎬 3D TOUR #${idx + 1}/${stops.length}${slot ? ` · ${slot.arriveClock}–${slot.departClock}` : ""}`,
      desc: stop.note ? `${stop.note}${stop.desc ? ` — ${stop.desc}` : ""}` : stop.desc
    });
  } else {
    focusPlace({
      ...stop,
      tag: `TOUR #${idx + 1}/${stops.length}${slot ? ` · ${slot.arriveClock}–${slot.departClock}` : ""}`,
      desc: stop.note ? `${stop.note}${stop.desc ? ` — ${stop.desc}` : ""}` : stop.desc
    }, true);
  }
  updateTourPlayHud(stop, idx, stops.length, slot);

  let minDwellDone = false;
  let speechDone = !state.tourVoiceEnabled;
  let stepAdvanced = false;
  const tryAdvanceNext = () => {
    if (stepAdvanced || !state.tourActive || state.tourPaused || state.tourIndex !== idx) return;
    if (!minDwellDone || !speechDone) return;
    stepAdvanced = true;
    clearTimeout(state.tourTimer);
    state.tourTimer = setTimeout(() => {
      if (!state.tourActive || state.tourPaused || state.tourIndex !== idx) return;
      if (state.tourIndex >= stops.length - 1) {
        finishTourAndAskNext();
      } else {
        runTourStep(state.tourIndex + 1);
      }
    }, state.tourVoiceEnabled ? 1200 : 120);
  };

  if (state.tourVoiceEnabled) {
    const speech = buildSouthernTourNarration(stop, idx, stops.length, state.tourDraft?.name || "");
    const tourPhase = idx === 0 ? "start" : (idx === stops.length - 1 && stops.length > 1 ? "end" : "mid");
    setTourSpeakingUi(true, speech);
    // Preload sẵn âm thanh trạm kế tiếp để chuyển trạm tức thì không độ trễ
    if (idx + 1 < stops.length) {
      preloadTourStopAudio(stops[idx + 1], idx + 1, stops.length);
    }
    // An toàn tối đa 32s nếu mạng chập chờn hoặc trình duyệt chặn sự kiện onended
    const speechSafetyTimer = setTimeout(() => {
      speechDone = true;
      setTourSpeakingUi(false, speech);
      tryAdvanceNext();
    }, 32000);
    speakTourGuide(speech, {
      place: stop,
      tourPhase,
      stopIndex: idx,
      onBlocked: () => showToast("🔊 Chạm nút HDV Miền Tây hoặc 🔁 để bật tiếng trên trình duyệt này"),
      onEnd: () => {
        clearTimeout(speechSafetyTimer);
        speechDone = true;
        setTourSpeakingUi(false, speech);
        tryAdvanceNext();
      }
    });
  } else {
    stopTourSpeech();
    setTourSpeakingUi(false, "");
  }

  if (!state.tourPaused) {
    state.tourTimer = setTimeout(() => {
      minDwellDone = true;
      tryAdvanceNext();
    }, Math.max(3500, (state.tourDwellSec || 6) * 1000));
  }
}

function toggleTourPause() {
  if (!state.tourActive) return;
  state.tourPaused = !state.tourPaused;
  const stops = state.tourPlayingStops || [];
  const cur = stops[state.tourIndex];
  if (cur) updateTourPlayHud(cur, state.tourIndex, stops.length, null);
  if (state.tourPaused) {
    clearTimeout(state.tourTimer);
    stopTourSpeech();
    setTourSpeakingUi(false, el.tourPlayScript?.textContent?.replace(/^🎙️ HDV Miền Tây:\s*“|”$/g, "") || "");
    showToast("⏸ Đã tạm dừng trình chiếu Tour");
  } else {
    showToast("▶️ Tiếp tục trình chiếu Tour");
    state.tourTimer = setTimeout(() => runTourStep((state.tourIndex + 1) % Math.max(1, stops.length)), 1200);
  }
}

function stopTour(notify = true) {
  state.tourActive = false;
  state.tourPaused = false;
  state.tourCinematic3D = false;
  clearTimeout(state.tourTimer);
  stopTourSpeech();
  setTourSpeakingUi(false, "");
  try { globe3D.stopOrbit?.(); globe3D.clearTourActiveMarker?.(); } catch {}
  el.btnTour.classList.remove("active");
  el.tourIconPlay.classList.remove("hidden");
  el.tourIconPause.classList.add("hidden");
  el.tourPlayBar?.classList.add("hidden");
  if (notify) showToast("Đã dừng trình chiếu Tour");
}

function startTourFly3D(customTour = null) {
  unlockGuideAudio();
  const tourObj = customTour || (state.tourDraft?.stops?.length ? state.tourDraft : resolvePresetTour(TOUR_PRESETS[0].id));
  if (!tourObj.stops?.length) {
    showToast("Tour chưa có điểm dừng để Bay 3D");
    return;
  }
  const resumeIdx = state.tourActive && state.tourDraft?.id === tourObj.id ? state.tourIndex : 0;
  const firstStop = tourObj.stops[resumeIdx] || tourObj.stops[0];
  closePanels();
  closeFlightSimHud(false);
  // Định vị nền 2D tới đúng điểm xuất phát TRƯỚC khi bật 3D để camera 3D khởi đầu ngay đúng địa danh
  if (firstStop && Number.isFinite(firstStop.lat) && Number.isFinite(firstStop.lng)) {
    try { map.setView([firstStop.lat, firstStop.lng], firstStop.zoom || 15, { animate: false }); } catch {}
  }
  if (!state.is3D) toggle3D(true, true);
  state.tourCinematic3D = true;
  state.tourDraft = tourObj;
  const pts = tourObj.stops.map((s) => [s.lat, s.lng]);
  if (!state.cssTiltFallback) {
    if (state.tourRoadCoords?.length >= 2) globe3D.setRouteLine(state.tourRoadCoords);
    else if (pts.length >= 2) globe3D.setRouteLine(pts);
  }
  if (state.tourActive) {
    runTourStep(resumeIdx);
  } else {
    startTour({ ...tourObj, voiceEnabled: true });
  }
  showToast(`🎬 Bay 3D Điện Ảnh + HDV Nữ Miền Tây: ${tourObj.name}`, 3400);
}

function renderSearchQuickChips() {
  // 1. Hàng bộ lọc nhanh chuẩn Google Maps: Gần đây · Đang mở cửa · Đánh giá cao
  if (el.searchFilterRow) {
    el.searchFilterRow.innerHTML = "";
    const fFrag = document.createDocumentFragment();
    const defs = [
      { key: "searchModNearby", label: "📍 Gần đây" },
      { key: "searchModOpenNow", label: "🟢 Đang mở cửa" },
      { key: "searchModTopRated", label: "⭐ Đánh giá cao" }
    ];
    defs.forEach((d) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mod-chip ${state[d.key] ? "active" : ""}`;
      btn.textContent = d.label;
      btn.addEventListener("click", () => {
        state[d.key] = !state[d.key];
        renderSearchQuickChips();
        if (el.searchInput?.value.trim()) handleSearch(new Event("submit"));
      });
      fFrag.appendChild(btn);
    });
    el.searchFilterRow.appendChild(fFrag);
  }

  // 2. Hàng 7 nhóm chuẩn Google Maps
  if (el.searchGroupTabs) {
    el.searchGroupTabs.innerHTML = "";
    const gFrag = document.createDocumentFragment();
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = `recent-chip ${state.searchActiveGroup === "all" ? "active" : ""}`;
    allBtn.textContent = "⚡ Nổi bật";
    allBtn.addEventListener("click", () => { state.searchActiveGroup = "all"; renderSearchQuickChips(); });
    gFrag.appendChild(allBtn);

    GM_CATEGORY_GROUPS.forEach((grp) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `recent-chip ${state.searchActiveGroup === grp.id ? "active" : ""}`;
      b.textContent = `${grp.icon} ${grp.short}`;
      b.addEventListener("click", () => { state.searchActiveGroup = grp.id; renderSearchQuickChips(); });
      gFrag.appendChild(b);
    });
    el.searchGroupTabs.appendChild(gFrag);
  }

  // 3. Hàng hạng mục con theo nhóm đang chọn (hoặc gợi ý hàng đầu)
  if (!el.searchQuickChips) return;
  el.searchQuickChips.innerHTML = "";
  const frag = document.createDocumentFragment();

  if (state.searchActiveGroup === "all") {
    const gmGroceryBtn = document.createElement("button");
    gmGroceryBtn.type = "button";
    gmGroceryBtn.className = "recent-chip gm-quick-accent";
    gmGroceryBtn.textContent = "🛒 Tạp hóa (GMap)";
    gmGroceryBtn.addEventListener("click", () => {
      const o = getDistanceOrigin(true);
      openGoogleMapsPlaces("tạp hóa", o.lat, o.lng);
    });
    frag.appendChild(gmGroceryBtn);

    const gmMotelBtn = document.createElement("button");
    gmMotelBtn.type = "button";
    gmMotelBtn.className = "recent-chip gm-quick-accent";
    gmMotelBtn.textContent = "🛏️ Nhà nghỉ (GMap)";
    gmMotelBtn.addEventListener("click", () => {
      const o = getDistanceOrigin(true);
      openGoogleMapsPlaces("nhà nghỉ", o.lat, o.lng);
    });
    frag.appendChild(gmMotelBtn);

    const topIds = ["food", "cafe", "fuel", "pharmacy", "bank", "repair", "laundry", "parking", "gov", "entertainment"];
    topIds.map((id) => getPoiLayer(id)).forEach((cat) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "recent-chip";
      b.textContent = `${cat.icon} ${cat.short}`;
      b.addEventListener("click", async () => {
        el.searchInput.value = buildGoogleMapsQueryWithFilters(cat.short, {
          isNearby: true,
          isOpenNow: state.searchModOpenNow,
          isTopRated: state.searchModTopRated
        });
        await handleSearch(new Event("submit"));
      });
      frag.appendChild(b);
    });
  } else {
    POI_LAYERS.filter((cat) => cat.groupId === state.searchActiveGroup && cat.id !== "other").forEach((cat) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "recent-chip";
      b.textContent = `${cat.icon} ${cat.short}`;
      b.addEventListener("click", async () => {
        el.searchInput.value = buildGoogleMapsQueryWithFilters(cat.short, {
          isNearby: true,
          isOpenNow: state.searchModOpenNow,
          isTopRated: state.searchModTopRated
        });
        await handleSearch(new Event("submit"));
      });
      frag.appendChild(b);
    });
  }
  el.searchQuickChips.appendChild(frag);
}

function updateSearchIntentBanner(rawQuery) {
  if (!el.searchIntentBanner) return;
  const intent = detectPoiLayerIntent(rawQuery);
  if (!intent) {
    el.searchIntentBanner.classList.add("hidden");
    el.searchIntentBanner.innerHTML = "";
    return;
  }
  const isOn = state.activePoiLayers.includes(intent.id);
  const parsed = parseNearbyQuery(rawQuery);
  const gmBase = intent.gmQuery || intent.short;
  const gmWithFilters = buildGoogleMapsQueryWithFilters(gmBase, {
    isOpenNow: parsed.isOpenNow || state.searchModOpenNow,
    isTopRated: parsed.isTopRated || state.searchModTopRated,
    isNearby: parsed.isNearby || state.searchModNearby
  });
  el.searchIntentBanner.innerHTML = `
    <span>${intent.icon} <strong>${intent.label}</strong> <small style="opacity:.75">(${intent.group})</small></span>
    <div class="inline-links">
      <button type="button" class="mini-btn gmap-live-btn" id="btnSearchOpenGmap" title="Xem đầy đủ 100% dữ liệu Google Maps tại đây">🗺️ Google Maps</button>
      <button type="button" class="mini-btn ${isOn ? "ok-btn" : "accent"}" id="btnSearchToggleIntent">${isOn ? "✅ Đang bật" : "+ Bật lớp"}</button>
    </div>
  `;
  el.searchIntentBanner.querySelector("#btnSearchOpenGmap").addEventListener("click", () => {
    const o = getDistanceOrigin(true);
    openGoogleMapsPlaces(gmWithFilters, o.lat, o.lng);
  });
  el.searchIntentBanner.querySelector("#btnSearchToggleIntent").addEventListener("click", async () => {
    await togglePoiLayer(intent.id, !isOn);
    updateSearchIntentBanner(rawQuery);
  });
  el.searchIntentBanner.classList.remove("hidden");
}

function rankPlacesSmart(items, origin, rawQuery = "", { intentId = null, preferDistance = false, isOpenNow = false, isTopRated = false } = {}) {
  const seen = [];
  const out = [];
  for (const p of items) {
    if (!p || !Number.isFinite(p.lat) || !Number.isFinite(p.lng)) continue;
    const dist = haversineMeters(origin.lat, origin.lng, p.lat, p.lng);
    const nKey = normalizeVi(p.name);
    const isDup = seen.some(
      (s) => (s.nKey === nKey && haversineMeters(s.lat, s.lng, p.lat, p.lng) < 100) || haversineMeters(s.lat, s.lng, p.lat, p.lng) < 25
    );
    if (!isDup) {
      seen.push({ nKey, lat: p.lat, lng: p.lng });
      const enriched = { ...p, dist, distLabel: origin.label };
      enriched._rank = scoreSearchCandidate(enriched, rawQuery, { intentId, preferDistance, isOpenNow, isTopRated });
      out.push(enriched);
    }
  }
  if (preferDistance && !rawQuery && !isTopRated && !isOpenNow) out.sort((a, b) => a.dist - b.dist);
  else out.sort((a, b) => b._rank - a._rank || a.dist - b.dist);
  return out;
}

function sortPlacesNearestFirst(items, origin) {
  return rankPlacesSmart(items, origin, "", { preferDistance: true });
}

function foodSpotToPlace(f) {
  return {
    id: f.id,
    refId: f.clipId,
    layerId: "food",
    icon: f.icon,
    shortName: f.dish,
    name: `${f.dish} — ${f.name}`,
    ward: f.ward,
    tag: `ĐẶC SẢN CÀ MAU · ${f.ward.toUpperCase()}`,
    lat: f.lat,
    lng: f.lng,
    zoom: 16,
    closeZoom: 18,
    desc: `${f.desc} (${f.price} · ${f.hours})`
  };
}

function buildCoordOrGmapHit(rawQuery) {
  const parsed = parseGoogleMapsInput(rawQuery);
  if (!parsed || !Number.isFinite(parsed.lat) || !Number.isFinite(parsed.lng)) return null;
  const unit = typeof findMergedUnitAt === "function" ? findMergedUnitAt(parsed.lat, parsed.lng) : null;
  return {
    id: `coord_${parsed.lat.toFixed(5)}_${parsed.lng.toFixed(5)}`,
    icon: "🎯",
    exactCoordHit: true,
    name: parsed.name || `Tọa độ ${parsed.lat.toFixed(5)}, ${parsed.lng.toFixed(5)}`,
    tag: unit ? `TỌA ĐỘ CHÍNH XÁC · ${unit.name.toUpperCase()}` : "TỌA ĐỘ GPS / GOOGLE MAPS",
    lat: parsed.lat,
    lng: parsed.lng,
    zoom: 17,
    closeZoom: 19,
    desc: unit ? `Thuộc ${unit.name} · ${parsed.lat.toFixed(6)}°N, ${parsed.lng.toFixed(6)}°E` : `${parsed.lat.toFixed(6)}°N, ${parsed.lng.toFixed(6)}°E`
  };
}

let activeSearchSeq = 0;

function renderSearchResultRows(items, sortHeader = "") {
  el.searchResults.innerHTML = "";
  if (sortHeader && items.length) {
    const note = document.createElement("div");
    note.className = "search-sort-note";
    note.textContent = sortHeader;
    el.searchResults.appendChild(note);
  }
  const rawQ = (el.searchInput?.value || "").trim();
  if (!items.length) {
    const fallbackQ = rawQ || "tạp hóa";
    const emptyWrap = document.createElement("div");
    emptyWrap.className = "search-item";
    emptyWrap.innerHTML = `<span>Ít dữ liệu trên bản đồ mở OSM — mở trực tiếp dữ liệu đầy đủ 100% từ Google Maps:</span>`;
    const gmBtn = document.createElement("button");
    gmBtn.type = "button";
    gmBtn.className = "mini-btn gmap-live-btn";
    gmBtn.style.marginTop = "6px";
    gmBtn.textContent = `🗺️ Xem "${fallbackQ}" trên Google Maps ngay`;
    gmBtn.addEventListener("click", () => {
      const o = getDistanceOrigin(true);
      const parsed = parseNearbyQuery(fallbackQ);
      const gmQ = buildGoogleMapsQueryWithFilters(parsed.cleanQuery || fallbackQ, {
        isOpenNow: parsed.isOpenNow || state.searchModOpenNow,
        isTopRated: parsed.isTopRated || state.searchModTopRated,
        isNearby: parsed.isNearby || state.searchModNearby
      });
      openGoogleMapsPlaces(gmQ, o.lat, o.lng);
    });
    emptyWrap.appendChild(gmBtn);
    el.searchResults.appendChild(emptyWrap);
    return;
  }
  const frag = document.createDocumentFragment();
  items.slice(0, 18).forEach((place) => {
    const wrap = document.createElement("div");
    wrap.className = "search-item-row";
    const item = document.createElement("button");
    item.type = "button";
    item.className = "search-item";
    const distHtml = Number.isFinite(place.dist) ? `<span class="dist-pill">${formatDistance(place.dist)}</span>` : "";
    item.innerHTML = `<strong>${place.icon || "📍"} ${escHtml(place.name)} ${distHtml}</strong><span>${escHtml(place.desc || place.tag || "")}</span>`;
    item.addEventListener("click", () => { addRecentPlace(place); closePanels(); focusPlace(place, true); });

    const navBtn = document.createElement("button");
    navBtn.type = "button";
    navBtn.className = "ghost-icon sm";
    navBtn.title = "Chỉ đường tới đây";
    navBtn.textContent = "🧭";
    navBtn.addEventListener("click", () => { addRecentPlace(place); closePanels(); navigateDirectlyTo(place); });

    wrap.appendChild(item);
    wrap.appendChild(navBtn);
    frag.appendChild(wrap);
  });

  if (rawQ.length >= 2) {
    const footBtn = document.createElement("button");
    footBtn.type = "button";
    footBtn.className = "mini-btn gmap-live-btn";
    footBtn.style.width = "100%";
    footBtn.style.marginTop = "6px";
    footBtn.textContent = `🗺️ Đối chiếu "${rawQ}" trực tiếp trên Google Maps (100% đầy đủ)`;
    footBtn.addEventListener("click", () => {
      const o = getDistanceOrigin(true);
      const parsed = parseNearbyQuery(rawQ);
      const gmQ = buildGoogleMapsQueryWithFilters(parsed.cleanQuery || rawQ, {
        isOpenNow: parsed.isOpenNow || state.searchModOpenNow,
        isTopRated: parsed.isTopRated || state.searchModTopRated,
        isNearby: parsed.isNearby || state.searchModNearby
      });
      openGoogleMapsPlaces(gmQ, o.lat, o.lng);
    });
    frag.appendChild(footBtn);
  }
  el.searchResults.appendChild(frag);
}

function collectLocalSearchHits(rawQuery, { isNearby, cleanNorm, intent }) {
  const matchKey = cleanNorm || expandViQueryNorm(rawQuery);
  const filterPool = (arr, getText) => (isNearby && !cleanNorm ? arr : arr.filter((x) => matchVi(getText(x), matchKey)));
  const coordHit = buildCoordOrGmapHit(rawQuery);

  const poiSource = state.discoveredPoiItems.length ? state.discoveredPoiItems : state.poiItems;
  const cachedPoiHits = filterPool(poiSource, (p) => `${p.name} ${p.tag || ""} ${p.desc || ""}`);
  const civicHits = filterPool(getAllCivicPlaces(), (p) => `${p.name} ${p.address || ""} ${p.desc || ""}`).map(civicToPlace);
  const crmHits = state.crmUnlocked ? filterPool(state.customers, (c) => `${c.name} ${c.phone || ""} ${c.address || ""}`).map(customerToPlace) : [];
  const unit64Hits = matchKey ? MERGED_UNITS_64.filter((u) => matchVi(`${u.name} ${u.detail}`, matchKey)).map(unit64ToPlace) : [];
  const legacyHits = matchKey.length >= 2
    ? searchLegacyToMergedUnits(rawQuery).slice(0, 8).map((u) => ({
        ...unit64ToPlace(u),
        name: `${u.name} (Cũ → Mới)`,
        desc: `Sáp nhập từ: ${u.detail || ""}`
      }))
    : [];
  const localHits = filterPool(getAllPlaces(), (p) => `${p.name} ${p.shortName || ""} ${p.desc || ""}`);
  const lodgingHits = (intent?.id === "hotel"
    ? CAMAU_LODGING_SPOTS
    : filterPool(CAMAU_LODGING_SPOTS, (l) => `${l.name} ${l.ward} ${l.addr} ${l.desc} ${l.phone} nhà nghỉ khách sạn homestay`)
  ).map((l) => ({ ...lodgingToPlace(l), layerId: "hotel" }));
  const foodHits = filterPool(CAMAU_FOOD_SPOTS, (f) => `${f.dish} ${f.name} ${f.ward} ${f.desc}`).map(foodSpotToPlace);

  return [
    ...(coordHit ? [coordHit] : []),
    ...lodgingHits,
    ...foodHits,
    ...legacyHits,
    ...unit64Hits,
    ...civicHits,
    ...crmHits,
    ...cachedPoiHits,
    ...localHits
  ];
}

async function handleSearch(ev) {
  ev?.preventDefault?.();
  const q = el.searchInput.value.trim(); if (!q) { renderSearchSuggestions(""); return; }
  const seq = ++activeSearchSeq;
  updateSearchIntentBanner(q);

  const parsed = parseNearbyQuery(q);
  const isNearby = parsed.isNearby || state.searchModNearby;
  const isOpenNow = parsed.isOpenNow || state.searchModOpenNow;
  const isTopRated = parsed.isTopRated || state.searchModTopRated;
  const { cleanQuery, cleanNorm } = parsed;
  const intent = detectPoiLayerIntent(q);
  if (intent && isNearby && !state.activePoiLayers.includes(intent.id)) {
    togglePoiLayer(intent.id, true);
  }
  const preferDistance = isNearby || (Boolean(intent) && (cleanNorm || "").split(" ").length <= 3);
  const origin = preferDistance ? await resolveNearbyOriginAsync() : getDistanceOrigin(true);
  if (seq !== activeSearchSeq) return;

  const modTags = [];
  if (isOpenNow) modTags.push("🟢 Đang mở");
  if (isTopRated) modTags.push("⭐ Đánh giá cao");
  const modSuffix = modTags.length ? ` · ${modTags.join(" · ")}` : "";

  const sortNote = hasGoogleApiKey()
    ? `🔑 Dữ liệu Google Places API thật (${origin.isGps ? "từ GPS của bạn" : "từ tâm bản đồ"})${modSuffix}`
    : preferDistance
      ? `📍 Xếp Gần → Xa (${origin.isGps ? "từ vị trí GPS của bạn" : "từ tâm bản đồ"})${modSuffix}`
      : `🎯 Xếp theo Độ chính xác tên + Khoảng cách (${origin.isGps ? "GPS của bạn" : "tâm bản đồ"})${modSuffix}`;

  const rawLocal = collectLocalSearchHits(q, { isNearby, cleanNorm, intent });
  const instantLocal = rankPlacesSmart(rawLocal, origin, cleanQuery || q, { intentId: intent?.id, preferDistance, isOpenNow, isTopRated });
  if (instantLocal.length) renderSearchResultRows(instantLocal, sortNote);
  else el.searchResults.innerHTML = `<div class="search-item"><span>🔎 Đang tìm chính xác "${escHtml(cleanQuery || "địa điểm gần đây")}" trên toàn Tỉnh Cà Mau…</span></div>`;

  if (instantLocal[0]?.exactCoordHit) return;

  // CÁCH 2: Nếu đã có Google Maps API Key -> kéo 100% dữ liệu thật Google Places API & tự cắm ghim lên bản đồ vệ tinh!
  if (hasGoogleApiKey()) {
    const gpRes = await searchGooglePlacesApi(cleanQuery || q, origin, {
      radiusMeters: preferDistance ? 6000 : 18000,
      maxResults: 20,
      icon: intent?.icon || "📍",
      layerId: intent?.id || null,
      openNow: isOpenNow,
      minRating: isTopRated ? 4.0 : null,
      preferRating: isTopRated && !isNearby
    });
    if (seq !== activeSearchSeq) return;
    if (gpRes.ok && gpRes.items.length) {
      plotGooglePlacesOnMap(gpRes.items);
      const combined = rankPlacesSmart([...gpRes.items, ...instantLocal], origin, cleanQuery || q, { intentId: intent?.id, preferDistance, isOpenNow, isTopRated });
      renderSearchResultRows(combined, `🔑 ${gpRes.items.length} kết quả thật từ Google Maps · ${origin.isGps ? "quanh GPS của bạn" : "quanh tâm bản đồ"}${modSuffix}`);
      return;
    }
  } else if (
    getAutoGmapLivePref() &&
    (intent?.id === "hotel" || intent?.id === "grocery" || isOpenNow || isTopRated || (isNearby && Boolean(intent)))
  ) {
    // CÁCH 1 (Miễn phí 100%): Tự mở thẳng Google Maps Live chia đôi màn hình tại đúng vị trí GPS/tâm bản đồ!
    const gmBase = intent?.gmQuery || cleanQuery || intent?.short || q;
    const gmQ = buildGoogleMapsQueryWithFilters(gmBase, { isOpenNow, isTopRated, isNearby });
    openGoogleMapsPlaces(gmQ, origin.lat, origin.lng);
    showToast(`🗺️ Đang hiện 100% "${gmQ}" thật từ Google Maps quanh ${origin.isGps ? "vị trí GPS của bạn" : "tâm bản đồ"}!`, 3200);
    return;
  }

  const { results: remoteHits } = await searchUniversalOnline(q, origin);
  if (seq !== activeSearchSeq) return;
  const combined = rankPlacesSmart([...instantLocal, ...remoteHits], origin, cleanQuery || q, { intentId: intent?.id, preferDistance, isOpenNow, isTopRated });
  renderSearchResultRows(combined, sortNote);
}

const debouncedOnlineSuggest = debounce(async (rawText, seq) => {
  if (seq !== activeSearchSeq) return;
  const q = String(rawText || "").trim();
  if (q.length < 3 || buildCoordOrGmapHit(q)) return;
  const { isNearby, cleanQuery, cleanNorm } = parseNearbyQuery(q);
  const intent = detectPoiLayerIntent(q);
  const preferDistance = isNearby || (Boolean(intent) && (cleanNorm || "").split(" ").length <= 3);
  const origin = getDistanceOrigin(true);
  const rawLocal = collectLocalSearchHits(q, { isNearby, cleanNorm, intent });
  const { results: remoteHits } = await searchUniversalOnline(q, origin);
  if (seq !== activeSearchSeq) return;
  const combined = rankPlacesSmart([...rawLocal, ...remoteHits], origin, cleanQuery || q, { intentId: intent?.id, preferDistance });
  const note = preferDistance
    ? `📍 Gần → Xa (${origin.isGps ? "từ GPS của bạn" : "từ tâm bản đồ"})`
    : `🎯 Kết quả chính xác nhất toàn Tỉnh Cà Mau`;
  if (combined.length) renderSearchResultRows(combined, note);
}, 420);

function renderSearchSuggestions(filterText) {
  const seq = ++activeSearchSeq;
  updateSearchIntentBanner(filterText);
  const q = String(filterText || "").trim();
  const { isNearby, cleanQuery, cleanNorm } = parseNearbyQuery(q);
  const intent = q ? detectPoiLayerIntent(q) : null;
  const preferDistance = !q || isNearby || (Boolean(intent) && (cleanNorm || "").split(" ").length <= 3);
  const origin = getDistanceOrigin(true);

  const rawLocal = q
    ? collectLocalSearchHits(q, { isNearby, cleanNorm, intent })
    : [
        ...(state.discoveredPoiItems.length ? state.discoveredPoiItems : state.poiItems),
        ...CAMAU_LODGING_SPOTS.map(lodgingToPlace),
        ...CAMAU_FOOD_SPOTS.map(foodSpotToPlace),
        ...getAllCivicPlaces().map(civicToPlace),
        ...MERGED_UNITS_64.map(unit64ToPlace),
        ...getAllPlaces()
      ];
  const sorted = rankPlacesSmart(rawLocal, origin, cleanQuery || q, { intentId: intent?.id, preferDistance }).slice(0, 14);
  const note = preferDistance
    ? `📍 Gần → Xa (${origin.isGps ? "từ GPS của bạn" : "từ tâm bản đồ"})`
    : `🎯 Khớp chính xác nhất (${sorted.length} kết quả tức thì)`;
  renderSearchResultRows(sorted, note);
  if (q.length >= 3 && !sorted[0]?.exactCoordHit) debouncedOnlineSuggest(q, seq);
}

function resolveEffectiveTheme(themePref) {
  if (themePref === "auto") {
    try {
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    } catch {
      return "dark";
    }
  }
  return themePref || "dark";
}

function syncDeviceAdaptiveLayout() {
  const dev = detectDeviceProfile();
  state.deviceProfile = dev;
  el.app.classList.toggle("device-mobile", dev.isMobile);
  el.app.classList.toggle("device-mobile-xs", dev.isXs);
  el.app.classList.toggle("device-tablet", dev.isTablet);
  el.app.classList.toggle("device-pc", Boolean(dev.isPc));
  el.app.classList.toggle("device-tv", Boolean(dev.isTv));
  el.app.classList.toggle("device-desktop", !dev.isMobile && !dev.isTablet);
  el.app.classList.toggle("device-landscape-compact", dev.isLandscapeCompact);
  responsivePro?.syncTierOnResize();

  const densityPref = state.layoutPrefs?.density || "auto";
  const effectiveDensity = densityPref === "auto"
    ? (dev.isMobile ? "compact" : "comfortable")
    : densityPref;
  el.app.classList.toggle("density-compact", effectiveDensity === "compact");
  el.app.classList.toggle("density-spacious", effectiveDensity === "spacious");

  if (el.layoutDeviceBadge) {
    const modeLabel = densityPref === "auto"
      ? (dev.isMobile ? "Tự động · Mobile Siêu Gọn" : dev.isTablet ? "Tự động · Tablet Cân Bằng" : "Tự động · Desktop Đầy Đủ")
      : (LAYOUT_DENSITIES.find((d) => d.id === densityPref)?.label || "Tùy chọn");
    el.layoutDeviceBadge.textContent = `${dev.label} · ${modeLabel}`;
  }
  document.querySelectorAll(".v17-panel[data-v17-resizable]").forEach((p) => {
    if (dev.isMobile) {
      p.style.width = "";
      p.classList.remove("v17-wide-grid");
    } else {
      syncV17WideGridClass(p);
    }
  });
}

function applyLayoutPrefs() {
  const p = state.layoutPrefs;
  const eff = resolveEffectiveTheme(p.theme);
  el.app.classList.toggle("theme-light", eff === "light");
  el.app.classList.toggle("theme-oled", eff === "oled");
  document.documentElement.style.colorScheme = eff === "light" ? "light" : "dark";
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", eff === "light" ? "#f1f5f9" : eff === "oled" ? "#000000" : "#070d17");
  }
  if (el.btnThemeToggle) {
    if (eff === "light") {
      el.btnThemeToggle.textContent = p.theme === "auto" ? "🔄 Sáng" : "🌙 Chế độ Tối";
      el.btnThemeToggle.title = "Đang dùng Giao diện Sáng · Chạm để chuyển sang Giao diện Tối";
    } else {
      el.btnThemeToggle.textContent = p.theme === "auto" ? "🔄 Tối" : "☀️ Chế độ Sáng";
      el.btnThemeToggle.title = "Đang dùng Giao diện Tối · Chạm để chuyển sang Giao diện Sáng";
    }
  }
  el.app.classList.toggle("layout-driving", Boolean(p.largeControls));
  el.app.classList.toggle("hide-bottom-dock", !p.showBottomDock);
  el.app.classList.toggle("hide-telemetry", !p.showTelemetry);
  syncDeviceAdaptiveLayout();

  // Sắp xếp thứ tự & ẩn/hiện chip trên thanh công cụ nhanh theo tùy biến
  const visibleSet = new Set(p.visibleTools || []);
  visibleSet.add("btnCustomize");
  if (el.quickToolsRow) {
    const orderedIds = [...(p.visibleTools || []), ...QUICK_TOOL_DEFS.map((d) => d.id), "btnCustomize", "btnInstallPwa"];
    const uniqueOrder = [...new Set(orderedIds)];
    uniqueOrder.forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn || btn.parentElement !== el.quickToolsRow) return;
      if (id !== "btnInstallPwa") btn.classList.toggle("hidden", !visibleSet.has(id));
      el.quickToolsRow.appendChild(btn);
    });
  }
}

function toggleQuickLightDarkTheme() {
  const eff = resolveEffectiveTheme(state.layoutPrefs.theme);
  const next = eff === "light" ? "dark" : "light";
  state.layoutPrefs.theme = next;
  saveLayoutPrefs(state.layoutPrefs);
  applyLayoutPrefs();
  if (!el.layoutPanel.classList.contains("hidden")) renderLayoutCustomizerUI();
  showToast(next === "light" ? "☀️ Đã chuyển sang Giao diện Sáng dịu mắt" : "🌙 Đã chuyển sang Giao diện Tối vệ tinh");
}

function renderLayoutCustomizerUI() {
  const p = state.layoutPrefs;
  if (el.layoutThemeGrid) {
    el.layoutThemeGrid.innerHTML = "";
    LAYOUT_THEMES.forEach((th) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `filter-chip ${p.theme === th.id ? "active" : ""}`;
      b.textContent = th.label;
      b.title = th.desc;
      b.addEventListener("click", () => {
        state.layoutPrefs.theme = th.id;
        saveLayoutPrefs(state.layoutPrefs);
        applyLayoutPrefs();
        renderLayoutCustomizerUI();
        showToast(`Giao diện: ${th.label}`);
      });
      el.layoutThemeGrid.appendChild(b);
    });
  }

  if (el.layoutDensityGrid) {
    el.layoutDensityGrid.innerHTML = "";
    const curDensity = p.density || "auto";
    LAYOUT_DENSITIES.forEach((dn) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `filter-chip ${curDensity === dn.id ? "active" : ""}`;
      b.textContent = dn.label;
      b.title = dn.desc;
      b.addEventListener("click", () => {
        state.layoutPrefs.density = dn.id;
        saveLayoutPrefs(state.layoutPrefs);
        applyLayoutPrefs();
        renderLayoutCustomizerUI();
        showToast(`Mật độ giao diện: ${dn.label}`);
      });
      el.layoutDensityGrid.appendChild(b);
    });
  }

  if (el.layoutPresetGrid) {
    el.layoutPresetGrid.innerHTML = "";
    LAYOUT_PRESETS.forEach((pr) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `basemap-card ${p.preset === pr.id ? "active" : ""}`;
      card.innerHTML = `<strong>${pr.label}</strong><span>${pr.desc}</span>`;
      card.addEventListener("click", () => {
        state.layoutPrefs = {
          ...state.layoutPrefs,
          preset: pr.id,
          density: pr.density || "auto",
          visibleTools: [...pr.visibleTools],
          showBottomDock: pr.showBottomDock,
          showTelemetry: pr.showTelemetry,
          largeControls: pr.largeControls
        };
        saveLayoutPrefs(state.layoutPrefs);
        applyLayoutPrefs();
        renderLayoutCustomizerUI();
        showToast(`Đã áp dụng bố cục: ${pr.label}`);
      });
      el.layoutPresetGrid.appendChild(card);
    });
  }

  if (el.chkAutoNearbyStart) el.chkAutoNearbyStart.checked = Boolean(p.autoNearbyOnStart);
  if (el.chkShowBottomDock) el.chkShowBottomDock.checked = Boolean(p.showBottomDock);
  if (el.chkShowTelemetry) el.chkShowTelemetry.checked = Boolean(p.showTelemetry);

  if (el.layoutToolsToggleRow) {
    el.layoutToolsToggleRow.innerHTML = "";
    const vis = new Set(p.visibleTools || []);
    QUICK_TOOL_DEFS.forEach((t) => {
      const on = vis.has(t.id);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `filter-chip ${on ? "active" : ""}`;
      chip.textContent = t.label;
      chip.addEventListener("click", () => {
        const cur = new Set(state.layoutPrefs.visibleTools || []);
        if (cur.has(t.id)) cur.delete(t.id);
        else cur.add(t.id);
        state.layoutPrefs.visibleTools = [...cur, "btnCustomize"];
        saveLayoutPrefs(state.layoutPrefs);
        applyLayoutPrefs();
        renderLayoutCustomizerUI();
      });
      el.layoutToolsToggleRow.appendChild(chip);
    });
  }
}

/* Tìm kiếm & Điều khiển bằng Giọng nói Tiếng Việt */
function startVoiceAssistant(mode = "global") {
  if (!isVoiceSupported()) {
    showToast("Trình duyệt này chưa bật Micro — hãy mở link trên Chrome/Safari để nói tiếng Việt!", 4200);
    return;
  }
  const micBtns = [el.btnVoiceSearch, el.btnSearchVoice, el.btnNavVoiceTo].filter(Boolean);
  el.voiceStatusTitle.textContent = mode === "navTo" ? "🎙️ Nói điểm đến bạn muốn đi…" : "🎙️ Đang nghe tiếng Việt…";
  el.voiceLiveTranscript.textContent = mode === "navTo"
    ? 'Ví dụ: "Sân bay Cà Mau", "Chợ Cà Mau", "Bệnh viện Đa khoa"…'
    : 'Thử nói: "Cafe gần đây", "Tạp hóa", "Chỉ đường đi Sân bay", "Bật Công an"…';
  el.voiceOverlay.classList.remove("hidden");
  micBtns.forEach((b) => b.classList.add("is-listening"));

  voiceCtrl.start({
    onInterim: (liveTxt) => {
      el.voiceLiveTranscript.textContent = `“${liveTxt}”`;
    },
    onResult: async (finalTxt) => {
      el.voiceOverlay.classList.add("hidden");
      micBtns.forEach((b) => b.classList.remove("is-listening"));
      await handleVoiceTranscript(finalTxt, mode);
    },
    onError: (err) => {
      el.voiceOverlay.classList.add("hidden");
      micBtns.forEach((b) => b.classList.remove("is-listening"));
      if (err === "not-allowed" || err === "service-not-allowed") {
        showToast("Chưa cấp quyền Micro — bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép Micro", 4200);
      } else if (err !== "no-speech" && err !== "aborted") {
        showToast("Không nhận được giọng nói — thử nói lại rõ hơn nhé");
      }
    },
    onEnd: () => {
      el.voiceOverlay.classList.add("hidden");
      micBtns.forEach((b) => b.classList.remove("is-listening"));
    }
  });
}

async function handleVoiceTranscript(transcript, mode = "global") {
  showToast(`🎙️ Đã nghe: "${transcript}"`, 2600);
  if (mode === "navTo") {
    el.navToInput.value = transcript;
    state.navDestination = null;
    await calculateNavigationRoutes();
    return;
  }

  const cmd = parseVoiceCommandVi(transcript);
  if (cmd.action === "navigate") {
    openNavPanel();
    el.navToInput.value = cmd.query;
    state.navDestination = null;
    await calculateNavigationRoutes();
    return;
  }
  if (cmd.action === "toggle3d") { toggle3D(cmd.value); return; }
  if (cmd.action === "flight") {
    if (cmd.value) openFlightSimHud({ autoPlay: true, altMeters: 350, pitch: 28 });
    else closeFlightSimHud(true);
    return;
  }
  if (cmd.action === "flightAlt") {
    if (cmd.unit) setFlightAltUnit(cmd.unit);
    if (!state.flightHudOpen) {
      openFlightSimHud({ autoPlay: true, altMeters: cmd.altMeters, pitch: state.flightPitch ?? 28 });
    } else {
      globe3D.setAltitudeMeters(cmd.altMeters, { duration: 520 });
      updateFlightHudReadouts({ altMeters: cmd.altMeters });
      syncFlightAltInput(cmd.altMeters, true);
    }
    showToast(`✈️ Đã chỉnh độ cao bay: ${formatFlightAlt(cmd.altMeters, cmd.unit || state.flightAltUnit)}`, 2600);
    return;
  }
  if (cmd.action === "streetview") {
    if (cmd.value) {
      const c = currentDetailPlace || getCurrentCenter();
      openStreetViewAt(c.lat, c.lng, currentDetailPlace?.name || "", cmd.year || null);
    } else {
      closeStreetView();
    }
    return;
  }
  if (cmd.action === "radar") { toggleRadar(cmd.value); return; }
  if (cmd.action === "wards") { toggleWardBounds(cmd.value); return; }
  if (cmd.action === "gps") { locateUserGPS(); return; }
  if (cmd.action === "stats") { openTrafficStatsModal(); return; }
  if (cmd.action === "tour") {
    const matched = matchPresetByVoice(cmd.query || cmd.raw);
    if (matched) {
      loadPresetIntoTour(matched.id, { openBuilder: true, showOnMap: true });
      showToast(`🧳 Đã nạp Tour theo giọng nói: ${matched.name}`);
    } else {
      openTourPanel("presets");
      showToast("🧳 Đã mở Trung tâm Thiết lập Tours Du lịch");
    }
    return;
  }
  if (cmd.action === "civic") {
    const groups = cmd.group === "all" ? CIVIC_GROUPS.map((g) => g.id) : [cmd.group];
    state.activeCivicGroups = [...new Set([...state.activeCivicGroups, ...groups])];
    saveJson(STORAGE_KEYS.civicLayers, state.activeCivicGroups);
    renderCivicControls();
    renderCivicLayer();
    showToast("Đã bật lớp Cơ quan theo lệnh giọng nói!");
    return;
  }
  if (cmd.action === "theme") {
    state.layoutPrefs.theme = cmd.value;
    saveLayoutPrefs(state.layoutPrefs);
    applyLayoutPrefs();
    const label = LAYOUT_THEMES.find((t) => t.id === cmd.value)?.label || cmd.value;
    showToast(`Đã đổi giao diện: ${label}`);
    return;
  }

  // Tìm kiếm + tự bật lớp hạng mục khớp nếu nói tên ngành hàng (cafe, tạp hóa, quán ăn...)
  const intent = detectPoiLayerIntent(cmd.query);
  if (intent && !state.activePoiLayers.includes(intent.id)) {
    togglePoiLayer(intent.id, true);
  }
  closePanels();
  el.searchPanel.classList.remove("hidden");
  el.btnSearch.classList.add("active");
  el.searchInput.value = cmd.query;
  await handleSearch(new Event("submit"));
}

function closePanels() {
  el.searchPanel.classList.add("hidden"); el.layersPanel.classList.add("hidden"); el.layoutPanel.classList.add("hidden"); el.weatherPanel.classList.add("hidden"); el.crmPanel.classList.add("hidden"); el.civicPanel.classList.add("hidden"); el.units64Panel.classList.add("hidden"); el.navPanel.classList.add("hidden"); el.tourPanel?.classList.add("hidden");
  el.foodPanel?.classList.add("hidden"); el.lodgingPanel?.classList.add("hidden"); el.legacyPanel?.classList.add("hidden"); el.marinePanel?.classList.add("hidden"); el.sosPanel?.classList.add("hidden"); el.passportPanel?.classList.add("hidden"); el.mobileHubPanel?.classList.add("hidden");
  el.btnSearch.classList.remove("active"); el.btnLayers.classList.remove("active"); el.btnCustomize.classList.remove("active"); el.btnWeather.classList.remove("active"); el.btnCrm.classList.remove("active"); el.btnNav.classList.remove("active"); el.btnTourStudio?.classList.remove("active");
  el.btnFoodPanel?.classList.remove("active"); el.btnLodgingPanel?.classList.remove("active"); el.btnLegacyPanel?.classList.remove("active"); el.btnMarinePanel?.classList.remove("active"); el.btnSosPanel?.classList.remove("active"); el.btnPassportPanel?.classList.remove("active"); el.btnMobileHub?.classList.remove("active");
  el.btnCivic.classList.toggle("active", state.activeCivicGroups.length > 0);
  el.btnWardBounds.classList.toggle("active", state.showWardBounds);
}

function openMobileHubPanel() {
  const wasOpen = el.mobileHubPanel && !el.mobileHubPanel.classList.contains("hidden");
  closePanels();
  if (!wasOpen) {
    el.mobileHubPanel?.classList.remove("hidden");
    el.btnMobileHub?.classList.add("active");
  }
}

/* ============================================================================
   BỘ TÍNH NĂNG NÂNG CẤP v17.0 (ẨM THỰC, CŨ->MỚI, BIỂN, SOS, WAYBACK, OFFLINE VOICE, QR, HỘ CHIẾU)
   ============================================================================ */

let responsivePro = null;
let foodPinLayer = null;
let foodPinsVisible = false;
let lodgingPinLayer = null;
let lodgingPinsVisible = false;
let activeLodgingCat = "all";
let activeLodgingTab = "live";
let activeLodgingLiveQuery = "nhà nghỉ";
let gmapsPlacesPinLayer = null;
let activeFoodCat = "all";
let activeMarineSpotId = CAMAU_MARINE_POINTS[0].id;
let activeSosTypeId = ROADSIDE_TYPES[0].id;
let currentQrState = { url: "", title: "", sub: "" };

function formatDistShort(m) {
  if (!Number.isFinite(m)) return "";
  return m >= 1000 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m)} m`;
}

// --- Mục 3: So sánh Vệ tinh Lịch sử ESRI Wayback 2014 <-> 2025 ---
function openHistoricalWaybackCompare(compareId = "wayback_2014", hotspot = null) {
  closePanels();
  state.compareBasemapId = compareId;
  renderSwipeSelect();
  if (!state.swipeActive) toggleSwipe(true);
  else mountCompareLayer();
  if (hotspot) {
    map.flyTo([hotspot.lat, hotspot.lng], hotspot.zoom || 15, { duration: 1.0 });
    showToast(`🕰️ Đang đối chiếu ${hotspot.label} (${compareId.replace("wayback_", "")} ↔ Hiện tại)`, 3400);
  } else {
    showToast(`🕰️ Đang so sánh ảnh vệ tinh năm ${compareId.replace("wayback_", "")} ↔ Hiện tại`, 2800);
  }
  updateWaybackActiveChips();
}

function updateWaybackActiveChips() {
  el.swipeWaybackBar?.querySelectorAll("[data-wb-year]")?.forEach((b) => {
    b.classList.toggle("active", b.dataset.wbYear === state.compareBasemapId);
  });
}

// --- Mục 2: Bản đồ 26 Đặc sản & Ẩm thực Cà Mau ---
function openFoodPanel() {
  closePanels();
  el.foodPanel?.classList.remove("hidden");
  el.btnFoodPanel?.classList.add("active");
  renderFoodCategories();
  renderFoodList();
}

function renderFoodCategories() {
  if (!el.foodCatRow) return;
  el.foodCatRow.innerHTML = FOOD_CATEGORIES.map(
    (c) => `<button type="button" class="mini-btn${c.id === activeFoodCat ? " active" : ""}" data-food-cat="${c.id}">${c.icon} ${c.label}</button>`
  ).join("");
  el.foodCatRow.querySelectorAll("[data-food-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFoodCat = btn.dataset.foodCat;
      renderFoodCategories();
      renderFoodList();
    });
  });
}

function renderFoodList() {
  if (!el.foodList) return;
  const origin = getDistanceOrigin(true);
  const items = queryFoodSpots({
    cat: activeFoodCat,
    query: el.foodSearchInput?.value || "",
    originLat: origin.lat,
    originLng: origin.lng
  });
  el.foodList.innerHTML = "";
  if (!items.length) {
    el.foodList.innerHTML = `<p class="v17-sub-note">Không tìm thấy đặc sản phù hợp.</p>`;
    return;
  }
  const frag = document.createDocumentFragment();
  items.forEach((f) => {
    const card = document.createElement("div");
    card.className = "v17-item-card";
    card.innerHTML = `
      <div class="v17-item-top">
        <div class="v17-item-title">${f.icon} ${escHtml(f.dish)}</div>
        <span class="v17-item-badge">${formatDistShort(f.distM)}</span>
      </div>
      <div class="v17-item-meta">📍 ${escHtml(f.name)} · ${escHtml(f.ward)}</div>
      <div class="v17-item-meta">💵 ${escHtml(f.price)} · 🕒 ${escHtml(f.hours)}</div>
      <div class="v17-item-meta">${escHtml(f.desc)}</div>
      <div class="v17-item-actions">
        <button type="button" class="mini-btn accent" data-act="focus">🎯 Xem</button>
        <button type="button" class="mini-btn ok-btn" data-act="nav">🧭 Chỉ đường</button>
        <button type="button" class="mini-btn" data-act="voice">🎙️ HDV kể</button>
      </div>
    `;
    const placeObj = {
      id: f.id,
      refId: f.clipId,
      icon: f.icon,
      shortName: f.dish,
      name: `${f.dish} — ${f.name}`,
      tag: `ĐẶC SẢN CÀ MAU · ${f.ward.toUpperCase()}`,
      ward: f.ward,
      lat: f.lat,
      lng: f.lng,
      zoom: 16,
      desc: `${f.desc} (Giá tham khảo: ${f.price} · ${f.hours})`
    };
    card.querySelector('[data-act="focus"]').addEventListener("click", () => {
      closePanels();
      focusPlace(placeObj, true);
    });
    card.querySelector('[data-act="nav"]').addEventListener("click", () => {
      closePanels();
      openNavigationToPlace(placeObj);
    });
    card.querySelector('[data-act="voice"]').addEventListener("click", () => {
      unlockGuideAudio();
      showToast(`🎙️ HDV Miền Tây giới thiệu vùng đặc sản: ${f.dish}`);
      speakTourGuide(`${f.dish}. ${f.desc}`, { place: placeObj, tourPhase: "single" });
    });
    frag.appendChild(card);
  });
  el.foodList.appendChild(frag);
}

function toggleFoodMapPins(force = null) {
  foodPinsVisible = typeof force === "boolean" ? force : !foodPinsVisible;
  if (!foodPinLayer) foodPinLayer = L.layerGroup().addTo(map);
  foodPinLayer.clearLayers();
  el.btnFoodPinAll?.classList.toggle("ok-btn", foodPinsVisible);
  if (!foodPinsVisible) {
    showToast("Đã ẩn ghim đặc sản trên bản đồ");
    return;
  }
  CAMAU_FOOD_SPOTS.forEach((f) => {
    const icon = L.divIcon({
      className: "",
      html: `<div class="food-map-pin" title="${escHtml(f.dish)}">${f.icon}</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
    L.marker([f.lat, f.lng], { icon, zIndexOffset: 680 })
      .addTo(foodPinLayer)
      .bindTooltip(`${f.icon} ${f.dish} (${f.price})`, { direction: "top", offset: [0, -16] })
      .on("click", () => {
        focusPlace({
          id: f.id,
          refId: f.clipId,
          icon: f.icon,
          shortName: f.dish,
          name: `${f.dish} — ${f.name}`,
          tag: `ĐẶC SẢN CÀ MAU · ${f.ward.toUpperCase()}`,
          ward: f.ward,
          lat: f.lat,
          lng: f.lng,
          zoom: 16,
          desc: `${f.desc} (Giá: ${f.price} · ${f.hours})`
        }, true);
      });
  });
  showToast(`🍽️ Đã ghim ${CAMAU_FOOD_SPOTS.length} điểm đặc sản Cà Mau lên bản đồ!`, 2800);
}

// --- Mục 2B (v17.6): Kho Nhà nghỉ, Khách sạn & Homestay Toàn Tỉnh Cà Mau ---
function lodgingToPlace(l) {
  return {
    id: l.id,
    icon: l.icon,
    shortName: l.name,
    name: l.name,
    phone: l.phone || "",
    address: l.addr,
    tag: `LƯU TRÚ CÀ MAU · ${l.ward.toUpperCase()}`,
    ward: l.ward,
    lat: l.lat,
    lng: l.lng,
    zoom: 17,
    closeZoom: 19,
    desc: `${l.desc} (Giá tham khảo: ${l.price}${l.phone ? ` · ĐT: ${l.phone}` : ""})`
  };
}

function plotGooglePlacesOnMap(items = []) {
  if (!map) return;
  if (!gmapsPlacesPinLayer) gmapsPlacesPinLayer = L.layerGroup().addTo(map);
  gmapsPlacesPinLayer.clearLayers();
  items.forEach((p) => {
    if (!Number.isFinite(p.lat) || !Number.isFinite(p.lng)) return;
    const icon = L.divIcon({
      className: "",
      html: `<div class="food-map-pin" style="background:linear-gradient(135deg,#dc2626,#ea580c);border-color:#fef08a" title="${escHtml(p.name)}">${p.icon || "📍"}</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
    L.marker([p.lat, p.lng], { icon, zIndexOffset: 740 })
      .addTo(gmapsPlacesPinLayer)
      .bindTooltip(`${p.icon || "📍"} ${p.name}${p.rating ? ` ⭐${p.rating.toFixed(1)}` : ""}`, { direction: "top", offset: [0, -16] })
      .on("click", () => focusPlace(p, true));
  });
}

function syncGmapsKeyModalUi() {
  const hasKey = hasGoogleApiKey();
  if (el.gmapsKeyStatusBadge) {
    el.gmapsKeyStatusBadge.innerHTML = hasKey
      ? `✅ <strong>Đã kích hoạt Google Places API Key</strong> — tự động lấy 100% nhà nghỉ, tạp hóa, quán ăn thật &amp; cắm ghim lên bản đồ vệ tinh!`
      : `🆓 Đang dùng <strong>Chế độ Miễn phí 100%</strong> (Google Maps Live nhúng trực tiếp không cần Key).`;
  }
  if (el.chkAutoGmapLive) el.chkAutoGmapLive.checked = getAutoGmapLivePref();
  if (el.gmapsKeyInput) el.gmapsKeyInput.value = getSavedGoogleApiKey();
  if (el.btnOpenGmapsKey) el.btnOpenGmapsKey.classList.toggle("active", hasKey);
  if (el.btnLodgingKey) el.btnLodgingKey.textContent = hasKey ? "🔑 API ON" : "🔑 Key";
}

function openGmapsKeyModal() {
  syncGmapsKeyModalUi();
  if (el.gmapsKeyTestOut) el.gmapsKeyTestOut.textContent = "";
  el.gmapsKeyModal?.classList.remove("hidden");
}

function switchLodgingTab(tab = "live") {
  activeLodgingTab = tab;
  document.querySelectorAll("[data-lodging-tab]").forEach((b) => b.classList.toggle("active", b.dataset.lodgingTab === tab));
  if (el.lodgingLivePane) {
    el.lodgingLivePane.classList.toggle("hidden", tab !== "live");
    el.lodgingLivePane.style.display = tab === "live" ? "flex" : "none";
  }
  if (el.lodgingSavedPane) {
    el.lodgingSavedPane.classList.toggle("hidden", tab !== "saved");
    el.lodgingSavedPane.style.display = tab === "saved" ? "flex" : "none";
  }
  if (tab === "live") renderLodgingLiveMode(activeLodgingLiveQuery);
  else {
    renderLodgingCategories();
    renderLodgingList();
  }
}

async function renderLodgingLiveMode(query = "nhà nghỉ", customOrigin = null) {
  activeLodgingLiveQuery = query || "nhà nghỉ";
  document.querySelectorAll("[data-lg-live-q]").forEach((b) => b.classList.toggle("accent", b.dataset.lgLiveQ === activeLodgingLiveQuery));
  const origin = customOrigin || getDistanceOrigin(true);
  const unit = findMergedUnitAt(origin.lat, origin.lng);
  const whereTxt = origin.isGps ? "quanh vị trí GPS của bạn" : (unit ? `tại ${unit.name}` : "quanh tâm bản đồ");

  // CÁCH 2: Nếu đã có Google Places API Key -> gọi API trả 100% nhà nghỉ thật + cắm ghim trực tiếp lên bản đồ vệ tinh!
  if (hasGoogleApiKey()) {
    el.lodgingGmapWrap?.classList.add("hidden");
    el.lodgingApiList?.classList.remove("hidden");
    if (el.lodgingApiStatus) el.lodgingApiStatus.innerHTML = `⏳ Đang quét 100% <strong>${escHtml(activeLodgingLiveQuery)}</strong> từ Google Places API ${whereTxt}…`;
    if (el.lodgingApiList) el.lodgingApiList.innerHTML = "";
    const res = await searchGooglePlacesApi(activeLodgingLiveQuery, origin, { radiusMeters: 8000, maxResults: 20, icon: "🛏️", layerId: "hotel" });
    if (!res.ok) {
      if (el.lodgingApiStatus) el.lodgingApiStatus.innerHTML = `⚠️ Lỗi Google API (${escHtml(res.error)}) — đang chuyển sang bản đồ Google Maps nhúng miễn phí.`;
      el.lodgingApiList?.classList.add("hidden");
      el.lodgingGmapWrap?.classList.remove("hidden");
      if (el.lodgingGmapFrame) el.lodgingGmapFrame.src = buildGoogleMapsSearchEmbedUrl(activeLodgingLiveQuery, origin.lat, origin.lng, 16);
      return;
    }
    plotGooglePlacesOnMap(res.items);
    if (el.lodgingApiStatus) {
      el.lodgingApiStatus.innerHTML = `🔑 Tìm thấy <strong>${res.items.length} ${escHtml(activeLodgingLiveQuery)} thật từ Google Maps</strong> (${whereTxt}) &amp; đã cắm ghim trên bản đồ!`;
    }
    const frag = document.createDocumentFragment();
    res.items.forEach((p) => {
      const card = document.createElement("div");
      card.className = "v17-item-card";
      card.innerHTML = `
        <div class="v17-item-top">
          <div class="v17-item-title">🛏️ ${escHtml(p.name)}</div>
          <span class="v17-item-badge">${formatDistShort(p.dist)}</span>
        </div>
        <div class="v17-item-meta">${escHtml(p.desc)}</div>
        <div class="v17-item-actions">
          <button type="button" class="mini-btn accent" data-act="focus">🎯 Xem</button>
          <button type="button" class="mini-btn ok-btn" data-act="nav">🧭 Chỉ đường</button>
          <button type="button" class="mini-btn sv-btn" data-act="sv">🚶 Phố 360°</button>
          ${p.phone ? `<a class="mini-btn" href="tel:${escHtml(p.phone.replace(/\s+/g, ""))}">📞 Gọi</a>` : ""}
          ${p.googleMapsUri ? `<a class="mini-btn" href="${escHtml(p.googleMapsUri)}" target="_blank" rel="noopener noreferrer">↗ GMap</a>` : ""}
        </div>
      `;
      card.querySelector('[data-act="focus"]').addEventListener("click", () => { closePanels(); focusPlace(p, true); });
      card.querySelector('[data-act="nav"]').addEventListener("click", () => { closePanels(); openNavigationToPlace(p); });
      card.querySelector('[data-act="sv"]').addEventListener("click", () => { closePanels(); openStreetView(p.lat, p.lng, p.name); });
      frag.appendChild(card);
    });
    el.lodgingApiList?.appendChild(frag);
    return;
  }

  // CÁCH 1 (Miễn phí 100%): Hiển thị ngay khung Google Maps thật chứa 100% nhà nghỉ gần đây!
  el.lodgingApiList?.classList.add("hidden");
  el.lodgingGmapWrap?.classList.remove("hidden");
  if (el.lodgingApiStatus) {
    el.lodgingApiStatus.innerHTML = `🗺️ <strong>Google Maps Thật (100% đầy đủ)</strong>: <em>${escHtml(activeLodgingLiveQuery)}</em> ${whereTxt}. Bấm <strong>📍 Quanh GPS tôi</strong> hoặc <strong>🔑 Key</strong> để cắm ghim trực tiếp.`;
  }
  if (el.lodgingGmapFrame) {
    el.lodgingGmapFrame.src = buildGoogleMapsSearchEmbedUrl(activeLodgingLiveQuery, origin.lat, origin.lng, 16);
  }
}

function openLodgingPanel() {
  closePanels();
  el.lodgingPanel?.classList.remove("hidden");
  el.btnLodgingPanel?.classList.add("active");
  syncGmapsKeyModalUi();
  switchLodgingTab("live");
}

function renderLodgingCategories() {
  if (!el.lodgingCatRow) return;
  el.lodgingCatRow.innerHTML = LODGING_CATEGORIES.map(
    (c) => `<button type="button" class="mini-btn${c.id === activeLodgingCat ? " active" : ""}" data-lodging-cat="${c.id}">${c.icon} ${c.label}</button>`
  ).join("");
  el.lodgingCatRow.querySelectorAll("[data-lodging-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLodgingCat = btn.dataset.lodgingCat;
      renderLodgingCategories();
      renderLodgingList();
    });
  });
}

function renderLodgingList() {
  if (!el.lodgingList) return;
  const origin = getDistanceOrigin(true);
  const items = queryCaMauLodging({
    cat: activeLodgingCat,
    query: el.lodgingSearchInput?.value || "",
    originLat: origin.lat,
    originLng: origin.lng
  });
  el.lodgingList.innerHTML = "";
  if (!items.length) {
    el.lodgingList.innerHTML = `<p class="v17-sub-note">Chưa thấy nhà nghỉ khớp trong danh sách sẵn — bấm <strong>🗺️ Google Maps</strong> ở góc trên để quét toàn bộ nhà nghỉ bình dân quanh đây!</p>`;
    return;
  }
  const frag = document.createDocumentFragment();
  items.forEach((l) => {
    const placeObj = lodgingToPlace(l);
    const card = document.createElement("div");
    card.className = "v17-item-card";
    card.innerHTML = `
      <div class="v17-item-top">
        <div class="v17-item-title">${l.icon} ${escHtml(l.name)}</div>
        <span class="v17-item-badge">${formatDistShort(l.distM)}</span>
      </div>
      <div class="v17-item-meta">📍 ${escHtml(l.addr)} · ${escHtml(l.ward)}</div>
      <div class="v17-item-meta">💵 ${escHtml(l.price)}${l.phone ? ` · 📞 <strong>${escHtml(l.phone)}</strong>` : ""}</div>
      <div class="v17-item-meta">${escHtml(l.desc)}</div>
      <div class="v17-item-actions">
        <button type="button" class="mini-btn accent" data-act="focus">🎯 Xem</button>
        <button type="button" class="mini-btn ok-btn" data-act="nav">🧭 Chỉ đường</button>
        <button type="button" class="mini-btn sv-btn" data-act="sv">🚶 Phố 360°</button>
        ${l.phone ? `<a class="mini-btn" href="tel:${escHtml(l.phone.replace(/\s+/g, ""))}">📞 Gọi</a>` : ""}
      </div>
    `;
    card.querySelector('[data-act="focus"]').addEventListener("click", () => {
      closePanels();
      focusPlace(placeObj, true);
    });
    card.querySelector('[data-act="nav"]').addEventListener("click", () => {
      closePanels();
      openNavigationToPlace(placeObj);
    });
    card.querySelector('[data-act="sv"]').addEventListener("click", () => {
      closePanels();
      openStreetView(l.lat, l.lng, l.name);
    });
    frag.appendChild(card);
  });
  el.lodgingList.appendChild(frag);
}

function toggleLodgingMapPins(force = null) {
  lodgingPinsVisible = typeof force === "boolean" ? force : !lodgingPinsVisible;
  if (!lodgingPinLayer) lodgingPinLayer = L.layerGroup().addTo(map);
  lodgingPinLayer.clearLayers();
  el.btnLodgingPinAll?.classList.toggle("ok-btn", lodgingPinsVisible);
  if (el.chkLodgingLayer) el.chkLodgingLayer.checked = lodgingPinsVisible;
  if (!lodgingPinsVisible) {
    showToast("Đã ẩn ghim nhà nghỉ & khách sạn trên bản đồ");
    return;
  }
  CAMAU_LODGING_SPOTS.forEach((l) => {
    const icon = L.divIcon({
      className: "",
      html: `<div class="food-map-pin" style="background:linear-gradient(135deg,#7e22ce,#9333ea);border-color:#e9d5ff" title="${escHtml(l.name)}">${l.icon}</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
    L.marker([l.lat, l.lng], { icon, zIndexOffset: 690 })
      .addTo(lodgingPinLayer)
      .bindTooltip(`${l.icon} ${l.name} (${l.price})`, { direction: "top", offset: [0, -16] })
      .on("click", () => focusPlace(lodgingToPlace(l), true));
  });
  showToast(`🛏️ Đã ghim ${CAMAU_LODGING_SPOTS.length} Nhà nghỉ, Khách sạn & Homestay Cà Mau!`, 2800);
}

// --- Mục 4: Tra cứu chuyển đổi Địa chỉ Cũ -> Mới 2025 ---
function openLegacyPanel() {
  closePanels();
  el.legacyPanel?.classList.remove("hidden");
  el.btnLegacyPanel?.classList.add("active");
  renderLegacyResults();
  setTimeout(() => el.legacySearchInput?.focus(), 80);
}

function renderLegacyResults() {
  if (!el.legacyResultList) return;
  const q = el.legacySearchInput?.value || "";
  const list = searchLegacyToMergedUnits(q, 24);
  el.legacyResultList.innerHTML = "";
  if (!list.length) {
    el.legacyResultList.innerHTML = `<p class="v17-sub-note">Chưa khớp tên đơn vị cũ nào. Thử gõ ngắn gọn hơn (VD: "Phường 5", "Đất Mũi", "Giá Rai", "Hòa Bình").</p>`;
    return;
  }
  const frag = document.createDocumentFragment();
  list.forEach((u) => {
    const card = document.createElement("div");
    card.className = "v17-item-card";
    const officeHtml = u.offices.length
      ? `<div class="v17-item-meta">🏛️ Trụ sở gần nhất: ${u.offices.map((o) => escHtml(o.name)).join(" · ")}</div>`
      : "";
    card.innerHTML = `
      <div class="v17-item-top">
        <div class="v17-item-title">${u.type === "phuong" ? "🏙️" : "🌿"} ${escHtml(u.name)}</div>
        <span class="v17-item-badge">#${u.no} · ${escHtml(u.oldProvince)}</span>
      </div>
      <div class="v17-item-meta">🔄 <strong>Ghép từ:</strong> ${escHtml(u.mergeNote || u.mergedFrom || "Đơn vị hành chính mới 2025")}</div>
      ${officeHtml}
      <div class="v17-item-actions">
        <button type="button" class="mini-btn ok-btn" data-act="copy">📋 Chép địa chỉ mới</button>
        <button type="button" class="mini-btn accent" data-act="fly">🎯 Xem trên bản đồ</button>
        ${u.offices[0] ? `<button type="button" class="mini-btn" data-act="nav-office">🧭 Tới trụ sở</button>` : ""}
      </div>
    `;
    card.querySelector('[data-act="copy"]').addEventListener("click", () => {
      copyText(u.standardAddress, `✅ Đã sao chép: ${u.standardAddress}`);
    });
    card.querySelector('[data-act="fly"]').addEventListener("click", () => {
      closePanels();
      if (!state.showWardBounds) el.btnWardBounds?.click();
      selectAdminUnit(u, [u.lat, u.lng]);
    });
    const navBtn = card.querySelector('[data-act="nav-office"]');
    if (navBtn && u.offices[0]) {
      navBtn.addEventListener("click", () => {
        closePanels();
        openNavigationToPlace(u.offices[0]);
      });
    }
    frag.appendChild(card);
  });
  el.legacyResultList.appendChild(frag);
}

// --- Mục 5: Biển, Sóng gió, Thủy triều & Giờ Vàng Cà Mau ---
function openMarinePanel() {
  closePanels();
  el.marinePanel?.classList.remove("hidden");
  el.btnMarinePanel?.classList.add("active");
  renderMarineSpotTabs();
  loadMarineSpotUi(activeMarineSpotId);
}

function renderMarineSpotTabs() {
  if (!el.marineSpotTabs) return;
  el.marineSpotTabs.innerHTML = CAMAU_MARINE_POINTS.map(
    (s) => `<button type="button" class="mini-btn${s.id === activeMarineSpotId ? " active" : ""}" data-marine-id="${s.id}">${s.icon} ${escHtml(s.name)}</button>`
  ).join("");
  el.marineSpotTabs.querySelectorAll("[data-marine-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMarineSpotId = btn.dataset.marineId;
      renderMarineSpotTabs();
      loadMarineSpotUi(activeMarineSpotId);
    });
  });
}

async function loadMarineSpotUi(spotId) {
  const spot = CAMAU_MARINE_POINTS.find((s) => s.id === spotId) || CAMAU_MARINE_POINTS[0];
  if (!el.marineBody) return;
  el.marineBody.innerHTML = `<p class="v17-sub-note">🌊 Đang tải sóng gió &amp; giờ vàng tại <strong>${escHtml(spot.name)}</strong>…</p>`;
  const data = await fetchMarineSpotCondition(spot);
  if (!data) {
    el.marineBody.innerHTML = `<p class="v17-sub-note">Không tải được dữ liệu biển lúc này. Kiểm tra kết nối mạng và thử lại.</p>`;
    return;
  }
  const curH = new Date().getHours();
  const maxLv = Math.max(1, data.tide.maxLevel);
  const tideBarsHtml = data.tide.hours
    .map((h) => {
      const pct = Math.max(10, Math.round((h.level / maxLv) * 100));
      return `<div class="tide-bar${h.hour === curH ? " now" : ""}" style="height:${pct}%" title="${String(h.hour).padStart(2, "0")}:00 ~ ${h.level}m"></div>`;
    })
    .join("");

  el.marineBody.innerHTML = `
    <div class="marine-state-banner" style="border-color:${data.seaState.color}">${data.seaState.badge}</div>
    <div class="v17-sub-note">📍 <strong>${escHtml(spot.name)}</strong> (${escHtml(spot.coast)}) — ${escHtml(spot.tip)}</div>
    <div class="marine-kpi-grid">
      <div class="marine-kpi"><span>🌊 Độ cao sóng</span><strong>${data.waveHeight !== null ? `${data.waveHeight.toFixed(2)} m` : "—"}</strong></div>
      <div class="marine-kpi"><span>💨 Gió biển</span><strong>${data.windKmh !== null ? `${Math.round(data.windKmh)} km/h (${data.windDirText})` : "—"}</strong></div>
      <div class="marine-kpi"><span>⏱️ Chu kỳ &amp; hướng sóng</span><strong>${data.wavePeriod !== null ? `${data.wavePeriod.toFixed(1)}s · ${data.waveDirText}` : "—"}</strong></div>
      <div class="marine-kpi"><span>🌡️ Nhiệt độ biển</span><strong>${data.tempC !== null ? `${Math.round(data.tempC)}°C` : "—"}</strong></div>
    </div>
    <div class="marine-golden-box">
      <strong>✨ ${escHtml(data.golden.nextLabel)}</strong>
      <div>🌅 Bình minh Biển Đông: <strong>${data.golden.sunriseText}</strong> (${data.golden.sunriseDiff})</div>
      <div>🌇 Hoàng hôn Biển Tây: <strong>${data.golden.sunsetText}</strong> (${data.golden.sunsetDiff})</div>
    </div>
    <div class="tide-chart-box">
      <div class="v17-item-top">
        <strong style="font-size:12px">🌙 Thủy triều ước tính 24h (Âm lịch ~ngày ${data.tide.lunarDay})</strong>
        <span class="v17-item-badge">${data.tide.rising ? "⬆ Nước đang lên" : "⬇ Nước đang ròng"} · ~${data.tide.nowLevel}m</span>
      </div>
      <div class="tide-bars">${tideBarsHtml}</div>
      <div class="v17-item-meta">Đỉnh triều ~${String(data.tide.highHour).padStart(2, "0")}:00 (${data.tide.maxLevel}m) · Ròng thấp ~${String(data.tide.lowHour).padStart(2, "0")}:00 (${data.tide.minLevel}m)</div>
    </div>
    <div class="v17-item-actions">
      <button id="btnMarineFlySpot" type="button" class="mini-btn accent">🎯 Bay tới điểm biển này</button>
      <button id="btnMarineNavSpot" type="button" class="mini-btn ok-btn">🧭 Chỉ đường tới đây</button>
    </div>
  `;
  el.marineBody.querySelector("#btnMarineFlySpot")?.addEventListener("click", () => {
    closePanels();
    map.flyTo([spot.lat, spot.lng], 14, { duration: 1.0 });
  });
  el.marineBody.querySelector("#btnMarineNavSpot")?.addEventListener("click", () => {
    closePanels();
    openNavigationToPlace({ name: spot.name, lat: spot.lat, lng: spot.lng });
  });
}

// --- Mục 6: Khẩn cấp SOS & Tiện ích đi đường ---
function openSosPanel() {
  closePanels();
  el.sosPanel?.classList.remove("hidden");
  el.btnSosPanel?.classList.add("active");
  renderSosTypeTabs();
  loadSosServices(activeSosTypeId);
}

function renderSosTypeTabs() {
  if (!el.sosTypeRow) return;
  el.sosTypeRow.innerHTML = ROADSIDE_TYPES.map(
    (t) => `<button type="button" class="mini-btn${t.id === activeSosTypeId ? " active" : ""}" data-sos-type="${t.id}">${t.icon} ${t.label}</button>`
  ).join("");
  el.sosTypeRow.querySelectorAll("[data-sos-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSosTypeId = btn.dataset.sosType;
      renderSosTypeTabs();
      loadSosServices(activeSosTypeId);
    });
  });
}

async function loadSosServices(typeId) {
  if (!el.sosResultList) return;
  const origin = getDistanceOrigin(true);
  el.sosResultList.innerHTML = `<p class="v17-sub-note">🔎 Đang tìm tiện ích gần vị trí hiện tại nhất…</p>`;
  const items = await fetchRoadsideServices(typeId, origin.lat, origin.lng, 16000);
  el.sosResultList.innerHTML = "";
  if (!items.length) {
    el.sosResultList.innerHTML = `<p class="v17-sub-note">Chưa thấy điểm nào trong bán kính 16 km. Bạn có thể bấm nút Google Maps ngoài hoặc gọi 113 / 114 / 115 ở trên.</p>`;
    return;
  }
  const frag = document.createDocumentFragment();
  items.forEach((it) => {
    const card = document.createElement("div");
    card.className = "v17-item-card";
    card.innerHTML = `
      <div class="v17-item-top">
        <div class="v17-item-title">${it.icon} ${escHtml(it.name)}</div>
        <span class="v17-item-badge">${formatDistShort(it.distM)}</span>
      </div>
      <div class="v17-item-meta">📍 ${escHtml(it.address)}</div>
      <div class="v17-item-actions">
        <button type="button" class="mini-btn ok-btn" data-act="nav">🧭 Chỉ đường ngay</button>
        <button type="button" class="mini-btn accent" data-act="view">🎯 Xem</button>
        ${it.phone ? `<a class="mini-btn" href="tel:${escHtml(it.phone)}">📞 ${escHtml(it.phone)}</a>` : ""}
      </div>
    `;
    card.querySelector('[data-act="nav"]').addEventListener("click", () => {
      closePanels();
      openNavigationToPlace({ name: it.name, lat: it.lat, lng: it.lng });
    });
    card.querySelector('[data-act="view"]').addEventListener("click", () => {
      closePanels();
      map.flyTo([it.lat, it.lng], 16, { duration: 0.9 });
    });
    frag.appendChild(card);
  });
  el.sosResultList.appendChild(frag);
}

async function shareEmergencyGps() {
  const origin = getDistanceOrigin(true);
  const text = buildSosShareText(origin.lat, origin.lng);
  if (navigator.share) {
    try {
      await navigator.share({ title: "Vị trí khẩn cấp Cà Mau", text });
      return;
    } catch (err) {
      if (err?.name === "AbortError") return;
    }
  }
  await copyText(text, "🆘 Đã sao chép tin nhắn tọa độ khẩn cấp để dán gửi Zalo / SMS!");
}

// --- Mục 7: Tải Offline Trọn Bộ 66 Giọng Nữ Miền Tây ---
async function refreshOfflineVoiceUi() {
  if (!el.voiceOfflineStatus) return;
  const st = await getOfflineVoiceCacheStatus();
  if (!st.supported) {
    el.voiceOfflineStatus.textContent = "🔒 Giọng Nữ Miền Tây tích hợp sẵn (trực tuyến)";
    el.btnDownloadOfflineVoices?.classList.add("hidden");
    return;
  }
  if (st.cached >= st.total) {
    el.voiceOfflineStatus.textContent = `✅ Đã lưu Offline trọn bộ ${st.cached}/${st.total} giọng Nữ Miền Tây`;
    if (el.btnDownloadOfflineVoices) el.btnDownloadOfflineVoices.textContent = "✅ Sẵn sàng Offline";
    el.voiceOfflineTrack?.classList.add("hidden");
  } else {
    el.voiceOfflineStatus.textContent = `📥 Giọng Miền Tây Offline: ${st.cached}/${st.total} file (~2.5 MB)`;
    if (el.btnDownloadOfflineVoices) el.btnDownloadOfflineVoices.textContent = "📥 Tải Offline";
  }
}

async function handleDownloadOfflineVoices() {
  if (!el.btnDownloadOfflineVoices) return;
  el.btnDownloadOfflineVoices.disabled = true;
  el.btnDownloadOfflineVoices.textContent = "⏳ Đang tải…";
  el.voiceOfflineTrack?.classList.remove("hidden");
  try {
    const res = await downloadAllGuideVoicesOffline(({ done, total, pct }) => {
      if (el.voiceOfflineStatus) el.voiceOfflineStatus.textContent = `📥 Đang lưu offline giọng Miền Tây: ${done}/${total} (${pct}%)`;
      if (el.voiceOfflineFill) el.voiceOfflineFill.style.width = `${pct}%`;
    });
    if (res.failed === 0) {
      showToast(`✅ Đã tải xong trọn bộ ${res.total}/${res.total} giọng Nữ Miền Tây — nghe mượt ngay cả khi mất sóng!`, 3600);
    } else {
      showToast(`Đã lưu ${res.total - res.failed}/${res.total} file giọng Miền Tây (bấm lại để bổ sung ${res.failed} file)`);
    }
  } catch {
    showToast("Không tải được bộ giọng offline lúc này");
  } finally {
    el.btnDownloadOfflineVoices.disabled = false;
    await refreshOfflineVoiceUi();
  }
}

// --- Mục 8A: Mã QR Code SVG & PNG 100% Offline ---
function openQrModalFor(mode = "center", place = null) {
  if (!el.qrModal) return;
  const base = window.location.href.split("?")[0].split("#")[0];
  let url = base;
  let title = "Cà Mau Satellite Pro v17";
  let sub = "Quét bằng Camera hoặc Zalo để mở bản đồ Cà Mau";

  if (mode === "place" && place) {
    url = `${base}?lat=${place.lat.toFixed(5)}&lng=${place.lng.toFixed(5)}&z=${place.zoom || 16}&label=${encodeURIComponent(place.shortName || place.name)}`;
    title = place.shortName || place.name;
    sub = `${place.ward || "Tỉnh Cà Mau"} · ${place.lat.toFixed(4)}°N, ${place.lng.toFixed(4)}°E`;
  } else if (mode === "tour") {
    const tour = ensureTourDraft();
    if (tour?.stops?.length) {
      const code = encodeTourSharePayload(tour);
      url = `${base}?tour=${code}`;
      title = `Tour: ${tour.name}`;
      sub = `${tour.stops.length} điểm dừng · Mở ngay lịch trình & HDV Miền Tây`;
    }
  } else {
    const c = getCurrentCenter();
    const z = getCurrentZoom();
    url = `${base}?lat=${c.lat.toFixed(5)}&lng=${c.lng.toFixed(5)}&z=${z}`;
    title = "Vị trí hiện tại trên bản đồ";
    sub = `${c.lat.toFixed(5)}°N, ${c.lng.toFixed(5)}°E · Zoom ${z}`;
  }

  currentQrState = { url, title, sub };
  if (el.qrModalTitle) el.qrModalTitle.textContent = `📲 ${title}`;
  if (el.qrModalSub) el.qrModalSub.textContent = sub;
  if (el.qrSvgWrap) el.qrSvgWrap.innerHTML = renderQrToSvg(url);
  el.qrModal.classList.remove("hidden");
}

function closeQrModal() {
  el.qrModal?.classList.add("hidden");
}

// --- Mục 8B: Hộ Chiếu Du Lịch Cực Nam (5 Vùng Cà Mau) ---
function openPassportPanel() {
  closePanels();
  el.passportPanel?.classList.remove("hidden");
  el.btnPassportPanel?.classList.add("active");
  renderPassportPanel();
}

function renderPassportPanel() {
  const data = loadPassportState();
  const stampedCount = PASSPORT_ZONES.filter((z) => Boolean(data.stamps[z.id])).length;
  const rank = getPassportRank(stampedCount);

  if (el.passportRankTitle) el.passportRankTitle.textContent = `${rank.badge} (${stampedCount}/5)`;
  if (el.passportRankSub) el.passportRankSub.textContent = rank.sub;
  if (el.passportNameInput && document.activeElement !== el.passportNameInput) {
    el.passportNameInput.value = data.holderName;
  }
  if (!el.passportZoneList) return;
  el.passportZoneList.innerHTML = "";
  const frag = document.createDocumentFragment();
  PASSPORT_ZONES.forEach((z) => {
    const st = data.stamps[z.id];
    const card = document.createElement("div");
    card.className = `v17-item-card passport-zone-card${st ? " is-stamped" : ""}`;
    card.innerHTML = `
      <div class="v17-item-top">
        <div class="v17-item-title">${z.icon} ${escHtml(z.name)}</div>
        <span class="v17-item-badge">${st ? "✅ Đã đóng dấu" : "⏳ Chưa đi"}</span>
      </div>
      <div class="v17-item-meta">${escHtml(z.desc)}</div>
      ${st ? `<div class="v17-item-meta">🗓️ Ghi nhận tại: ${escHtml(st.placeName)} (${new Date(st.at).toLocaleDateString("vi-VN")})</div>` : ""}
      <div class="v17-item-actions">
        ${!st ? `<button type="button" class="mini-btn ok-btn" data-stamp="${z.id}">✅ Đóng dấu vùng này</button>` : ""}
      </div>
    `;
    const btn = card.querySelector("[data-stamp]");
    if (btn) {
      btn.addEventListener("click", () => {
        stampPassportZoneDirect(z.id, z.name);
        renderPassportPanel();
        showToast(`🛂 Đã đóng dấu Hộ chiếu vùng: ${z.name}!`);
      });
    }
    frag.appendChild(card);
  });
  el.passportZoneList.appendChild(frag);
}

/* --- Thay đổi kích thước linh hoạt cho các bảng v17 (Ẩm thực, Biển & Giờ vàng, Cũ->Mới, SOS, Hộ chiếu) --- */
const V17_SIZE_STORAGE_KEY = "camau_v17_panel_sizes_v171";

function loadV17PanelSizes() {
  try { return JSON.parse(localStorage.getItem(V17_SIZE_STORAGE_KEY) || "{}"); } catch { return {}; }
}

function saveV17PanelSizes(mapObj) {
  try { localStorage.setItem(V17_SIZE_STORAGE_KEY, JSON.stringify(mapObj)); } catch {}
}

function syncV17WideGridClass(panelEl) {
  if (!panelEl) return;
  const w = panelEl.getBoundingClientRect().width || parseFloat(panelEl.style.width) || 0;
  const isWide = w >= 580 || panelEl.classList.contains("v17-size-wide") || panelEl.classList.contains("v17-size-full");
  panelEl.classList.toggle("v17-wide-grid", isWide);
}

function applyV17PanelPreset(panelEl, preset = "normal", notify = false) {
  if (!panelEl) return;
  panelEl.style.width = "";
  panelEl.style.height = "";
  panelEl.classList.remove("v17-size-wide", "v17-size-full");
  if (preset === "wide") panelEl.classList.add("v17-size-wide");
  else if (preset === "full") panelEl.classList.add("v17-size-full");
  const btn = panelEl.querySelector(".v17-size-cycle");
  if (btn) btn.textContent = preset === "full" ? "⤡" : "⤢";
  requestAnimationFrame(() => syncV17WideGridClass(panelEl));

  const key = panelEl.dataset.v17Resizable;
  if (key) {
    const saved = loadV17PanelSizes();
    saved[key] = { preset };
    saveV17PanelSizes(saved);
  }
  if (notify) {
    const labels = { normal: "Cỡ vừa", wide: "Cỡ rộng (2 cột)", full: "Mở rộng toàn màn hình" };
    showToast(`⤢ Kích thước bảng: ${labels[preset] || "Cỡ vừa"}`);
  }
}

function initV17ResizablePanels() {
  const saved = loadV17PanelSizes();
  document.querySelectorAll(".v17-panel[data-v17-resizable]").forEach((panelEl) => {
    const key = panelEl.dataset.v17Resizable;
    const cfg = saved[key];
    if (cfg?.customW && cfg?.customH) {
      panelEl.style.width = `${Math.min(window.innerWidth - 16, Math.max(310, cfg.customW))}px`;
      panelEl.style.height = `${Math.min(window.innerHeight - 76, Math.max(290, cfg.customH))}px`;
      syncV17WideGridClass(panelEl);
    } else if (cfg?.preset) {
      applyV17PanelPreset(panelEl, cfg.preset, false);
    }
  });

  // Nút xoay vòng 3 kích thước: Vừa -> Rộng -> Toàn màn hình
  document.querySelectorAll(".v17-size-cycle[data-resize-panel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panelEl = document.getElementById(btn.dataset.resizePanel);
      if (!panelEl) return;
      const cur = panelEl.classList.contains("v17-size-full")
        ? "full"
        : panelEl.classList.contains("v17-size-wide")
          ? "wide"
          : "normal";
      const next = cur === "normal" ? "wide" : cur === "wide" ? "full" : "normal";
      applyV17PanelPreset(panelEl, next, true);
    });
  });

  // Tay nắm kéo góc dưới-trái để tùy chỉnh kích thước tự do bằng chuột / cảm ứng
  document.querySelectorAll(".v17-resize-handle[data-drag-panel]").forEach((handle) => {
    let dragging = false;
    let startX = 0, startY = 0, startW = 0, startH = 0;
    const panelEl = document.getElementById(handle.dataset.dragPanel);
    if (!panelEl) return;

    handle.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      dragging = true;
      handle.setPointerCapture(ev.pointerId);
      const rect = panelEl.getBoundingClientRect();
      startX = ev.clientX;
      startY = ev.clientY;
      startW = rect.width;
      startH = rect.height;
      panelEl.classList.remove("v17-size-wide", "v17-size-full");
      panelEl.classList.add("is-resizing");
    });

    handle.addEventListener("pointermove", (ev) => {
      if (!dragging) return;
      // Panel neo mép phải -> kéo sang trái (clientX giảm) sẽ tăng chiều rộng
      const maxW = Math.max(320, window.innerWidth - 16);
      const maxH = Math.max(300, window.innerHeight - 76);
      const newW = Math.round(Math.min(maxW, Math.max(310, startW + (startX - ev.clientX))));
      const newH = Math.round(Math.min(maxH, Math.max(290, startH + (ev.clientY - startY))));
      panelEl.style.width = `${newW}px`;
      panelEl.style.height = `${newH}px`;
      syncV17WideGridClass(panelEl);
    });

    const stopDrag = () => {
      if (!dragging) return;
      dragging = false;
      panelEl.classList.remove("is-resizing");
      const key = panelEl.dataset.v17Resizable;
      if (key) {
        const rect = panelEl.getBoundingClientRect();
        const all = loadV17PanelSizes();
        all[key] = { customW: Math.round(rect.width), customH: Math.round(rect.height) };
        saveV17PanelSizes(all);
      }
    };
    handle.addEventListener("pointerup", stopDrag);
    handle.addEventListener("pointercancel", stopDrag);
  });

  // Thanh kéo đỉnh Bottom-Sheet trên Mobile (kéo ngón tay lên/xuống đổi chiều cao 36% -> 92%)
  document.querySelectorAll(".v17-sheet-grabber[data-sheet-drag]").forEach((grabber) => {
    let dragging = false;
    let startY = 0, startH = 0;
    const panelEl = document.getElementById(grabber.dataset.sheetDrag);
    if (!panelEl) return;

    grabber.addEventListener("pointerdown", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      dragging = true;
      grabber.setPointerCapture(ev.pointerId);
      startY = ev.clientY;
      startH = panelEl.getBoundingClientRect().height;
      panelEl.classList.remove("v17-size-wide", "v17-size-full");
      panelEl.classList.add("is-resizing");
    });

    grabber.addEventListener("pointermove", (ev) => {
      if (!dragging) return;
      const maxH = Math.max(300, window.innerHeight - 66);
      const minH = Math.round(window.innerHeight * 0.34);
      const nextH = Math.round(Math.min(maxH, Math.max(minH, startH + (startY - ev.clientY))));
      panelEl.style.height = `${nextH}px`;
    });

    const stopSheetDrag = () => {
      if (!dragging) return;
      dragging = false;
      panelEl.classList.remove("is-resizing");
      const curH = panelEl.getBoundingClientRect().height;
      if (curH < window.innerHeight * 0.37) {
        closePanels();
        panelEl.style.height = "";
      }
    };
    grabber.addEventListener("pointerup", stopSheetDrag);
    grabber.addEventListener("pointercancel", stopSheetDrag);
  });

  // Sự kiện Ngăn Tiện Ích Nhanh 3 cột
  el.btnMobileHub?.addEventListener("click", openMobileHubPanel);
  el.btnCloseMobileHub?.addEventListener("click", closePanels);
  el.mobileHubPanel?.querySelectorAll("[data-hub-act]")?.forEach((tile) => {
    tile.addEventListener("click", () => {
      const act = tile.dataset.hubAct;
      closePanels();
      if (act === "twin3d") openTwin3D();
      else if (act === "tour") openTourPanel("presets");
      else if (act === "food") openFoodPanel();
      else if (act === "lodging") openLodgingPanel();
      else if (act === "legacy") openLegacyPanel();
      else if (act === "marine") openMarinePanel();
      else if (act === "sos") openSosPanel();
      else if (act === "passport") openPassportPanel();
      else if (act === "nav") el.btnNav?.click();
      else if (act === "streetview") el.btnStreetView?.click();
      else if (act === "wayback") openHistoricalWaybackCompare("wayback_2014", WAYBACK_HOTSPOTS[0]);
      else if (act === "wards") el.btnWardBounds?.click();
      else if (act === "civic") el.btnCivic?.click();
      else if (act === "radar") el.btnRadar?.click();
      else if (act === "flight") el.btnFlightSim?.click();
      else if (act === "crm") el.btnCrm?.click();
      else if (act === "pin") el.btnPinCenter?.click();
      else if (act === "stats") el.btnTrafficStats?.click();
      else if (act === "theme") el.btnThemeToggle?.click();
      else if (act === "welcome") el.btnWelcomeInfo?.click();
      else if (act === "qr") openQrModalFor("center");
      else if (act === "layout") el.btnCustomize?.click();
    });
  });

  window.addEventListener("resize", syncDeviceAdaptiveLayout, { passive: true });
  window.addEventListener("orientationchange", () => setTimeout(syncDeviceAdaptiveLayout, 180), { passive: true });
}

/* ---------- HỆ THỐNG CHỈ ĐƯỜNG & DẪN ĐƯỜNG TRỰC TIẾP (GIỐNG GOOGLE MAPS) ---------- */
function openNavPanel() {
  closePanels();
  el.navPanel.classList.remove("hidden");
  el.btnNav.classList.add("active");
  renderNavRecentChips();
  if (!state.navOrigin) {
    const c = getCurrentCenter();
    state.navOrigin = { lat: c.lat, lng: c.lng, name: "Vị trí đang xem (Tâm bản đồ)" };
    el.navFromInput.value = state.navOrigin.name;
  }
}

async function navigateDirectlyTo(place) {
  if (!place) return;
  el.detailCard.classList.add("hidden");
  state.navDestination = { lat: place.lat, lng: place.lng, name: place.name };
  el.navToInput.value = place.name;

  // Thử lấy GPS nhanh 2.5 giây làm điểm đi A; nếu không có thì dùng tâm bản đồ hoặc Trung tâm Cà Mau
  if (!state.navOrigin || state.navOrigin.name.includes("Tâm bản đồ")) {
    const gpsOrigin = await tryFastGpsOrigin();
    if (gpsOrigin) {
      state.navOrigin = gpsOrigin;
    } else {
      const c = getCurrentCenter();
      const tooClose = haversineMeters(c.lat, c.lng, place.lat, place.lng) < 80;
      state.navOrigin = tooClose
        ? { lat: CAMAU_OVERVIEW.center[0], lng: CAMAU_OVERVIEW.center[1], name: "Trung tâm Cà Mau (P. Tân Thành)" }
        : { lat: c.lat, lng: c.lng, name: "Vị trí đang xem (Tâm bản đồ)" };
    }
    el.navFromInput.value = state.navOrigin.name;
  }

  openNavPanel();
  await calculateNavigationRoutes();
}

function tryFastGpsOrigin(timeoutMs = 5500) {
  if (state.userGpsPos && Date.now() - state.userGpsPos.at < 180000) {
    return Promise.resolve({ lat: state.userGpsPos.lat, lng: state.userGpsPos.lng, name: "Vị trí GPS của tôi" });
  }
  return new Promise((resolve) => {
    if (!navigator.geolocation) { resolve(null); return; }
    let settled = false;
    const timer = setTimeout(() => { if (!settled) { settled = true; resolve(null); } }, timeoutMs);
    getCurrentPositionResilient(Math.min(3500, timeoutMs - 400), Math.max(2500, timeoutMs - 400))
      .then((pos) => {
        if (settled) return;
        settled = true; clearTimeout(timer);
        renderUserGpsOnMaps(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy);
        startPassiveGpsWatch();
        resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude, name: "Vị trí GPS của tôi" });
      })
      .catch(() => {
        if (!settled) { settled = true; clearTimeout(timer); resolve(null); }
      });
  });
}

function renderNavSuggestions(field, queryText) {
  state.navSuggestField = field;
  const raw = queryText.trim();
  const q = normalizeVi(raw);
  const pool = [
    ...MERGED_UNITS_64.map(unit64ToPlace),
    ...getAllCivicPlaces().map(civicToPlace),
    ...(state.crmUnlocked ? state.customers.map(customerToPlace) : []),
    ...getAllPlaces()
  ];
  const matches = pool.filter((p) => !q || matchVi(`${p.name} ${p.shortName || ""} ${p.desc || ""}`, q)).slice(0, 6);

  const renderRows = (rows) => {
    el.navSuggestBox.innerHTML = "";
    if (!rows.length) { el.navSuggestBox.classList.add("hidden"); return; }
    const frag = document.createDocumentFragment();
    rows.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "search-item";
      b.innerHTML = `<strong>${p.icon || "📍"} ${p.name}</strong><span>${p.tag || p.desc || ""}</span>`;
      b.addEventListener("click", () => {
        const pt = { lat: p.lat, lng: p.lng, name: p.name };
        if (field === "A") { state.navOrigin = pt; el.navFromInput.value = p.name; }
        else { state.navDestination = pt; el.navToInput.value = p.name; addRecentPlace(pt); }
        el.navSuggestBox.classList.add("hidden");
        if (state.navOrigin && state.navDestination) calculateNavigationRoutes();
      });
      frag.appendChild(b);
    });
    el.navSuggestBox.appendChild(frag);
    el.navSuggestBox.classList.remove("hidden");
  };

  renderRows(matches);

  // Tự động gợi ý thêm quán ăn, cafe, tạp hóa & tên đường online toàn Tỉnh Cà Mau khi gõ >= 3 ký tự
  clearTimeout(navOnlineTimer);
  if (raw.length >= 3) {
    navOnlineTimer = setTimeout(async () => {
      try {
        const { results: remote } = await searchUniversalOnline(raw, getCurrentCenter());
        if (state.navSuggestField !== field) return;
        const curTxt = (field === "A" ? el.navFromInput.value : el.navToInput.value).trim();
        if (curTxt !== raw) return;
        renderRows([...matches.slice(0, 4), ...remote.slice(0, 5)]);
      } catch {}
    }, 340);
  }
}

async function resolveNavTextIfNeeded(field) {
  const input = field === "A" ? el.navFromInput : el.navToInput;
  const current = field === "A" ? state.navOrigin : state.navDestination;
  const txt = input.value.trim();
  if (!txt) return null;
  if (current && current.name === txt) return current;

  const parsedCoord = parseGoogleMapsInput(txt);
  if (parsedCoord.ok) {
    const pt = { lat: parsedCoord.lat, lng: parsedCoord.lng, name: txt };
    if (field === "A") state.navOrigin = pt; else state.navDestination = pt;
    return pt;
  }

  const lower = normalizeVi(txt);
  const pool = [...MERGED_UNITS_64.map(unit64ToPlace), ...getAllCivicPlaces().map(civicToPlace), ...(state.crmUnlocked ? state.customers.map(customerToPlace) : []), ...getAllPlaces()];
  const hit = pool.find((p) => matchVi(`${p.name} ${p.shortName || ""}`, lower));
  if (hit) {
    const pt = { lat: hit.lat, lng: hit.lng, name: hit.name };
    if (field === "A") state.navOrigin = pt; else { state.navDestination = pt; addRecentPlace(pt); }
    input.value = hit.name;
    return pt;
  }

  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=vn&viewbox=104.65,9.65,105.90,8.50&q=${encodeURIComponent(txt + " Cà Mau")}`, { headers: { "Accept-Language": "vi" } });
    if (res.ok) {
      const arr = await res.json();
      if (arr[0]) {
        const pt = { lat: parseFloat(arr[0].lat), lng: parseFloat(arr[0].lon), name: arr[0].display_name.split(",")[0] };
        if (field === "A") state.navOrigin = pt; else { state.navDestination = pt; addRecentPlace(pt); }
        input.value = pt.name;
        return pt;
      }
    }
  } catch {}
  return current;
}

async function calculateNavigationRoutes(silent = false) {
  el.navSuggestBox.classList.add("hidden");
  const from = await resolveNavTextIfNeeded("A");
  const to = await resolveNavTextIfNeeded("B");
  if (!from || !to) {
    if (!silent) showToast("Vui lòng chọn cả Điểm đi (A) và Điểm đến (B)");
    return;
  }

  el.btnNavCalc.textContent = "⏳…";
  trackFeatureUse("nav");
  try {
    const routes = await fetchTurnByTurnRoutes(from, to, state.navMode);
    state.navRoutes = routes;
    state.navSelectedIdx = 0;
    renderNavRoutesUI();
    drawActiveNavRouteOnMap(true);
    el.btnNavOpenExternal.href = `https://www.google.com/maps/dir/?api=1&origin=${from.lat.toFixed(6)},${from.lng.toFixed(6)}&destination=${to.lat.toFixed(6)},${to.lng.toFixed(6)}`;
    el.navRoutesBox.classList.remove("hidden");
    if (!silent) showToast(`Tìm thấy ${routes.length} tuyến · ${formatNavDist(routes[0].distanceMeters)} (${formatNavDuration(routes[0].durationSec)})`);
  } catch {
    if (!silent) showToast("Không tìm được tuyến đường bộ lúc này");
  }
  el.btnNavCalc.textContent = "Tìm đường";
}

function renderNavRoutesUI() {
  el.navRoutesList.innerHTML = "";
  state.navRoutes.forEach((rt, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `nav-route-card ${idx === state.navSelectedIdx ? "active" : ""}`;
    card.innerHTML = `
      <strong>${formatNavDuration(rt.durationSec)}</strong>
      <span>${formatNavDist(rt.distanceMeters)} · Đến ${computeEtaString(rt.durationSec)}</span>
      <small>${idx === 0 ? "Nhanh nhất · " : "Thay thế · "}${rt.summary}</small>
    `;
    card.addEventListener("click", () => {
      state.navSelectedIdx = idx;
      renderNavRoutesUI();
      drawActiveNavRouteOnMap(false);
    });
    el.navRoutesList.appendChild(card);
  });

  const active = state.navRoutes[state.navSelectedIdx];
  el.navStepsList.innerHTML = "";
  if (!active) return;
  active.steps.forEach((st, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `nav-step-item ${i === state.navCurrentStepIdx && state.navLiveActive ? "active" : ""}`;
    btn.innerHTML = `<span class="nav-step-ico">${st.icon}</span><div class="nav-step-body"><strong>${st.text}</strong><span>${st.distance > 0 ? formatNavDist(st.distance) : "Điểm cuối"}</span></div>`;
    btn.addEventListener("click", () => {
      if (st.latlng) {
        if (state.is3D && !state.cssTiltFallback) globe3D.flyTo(st.latlng[0], st.latlng[1], 18);
        else map.flyTo(st.latlng, 18, { duration: 0.9 });
      }
    });
    el.navStepsList.appendChild(btn);
  });
}

function drawActiveNavRouteOnMap(fit = false) {
  navLayer.clearLayers();
  if (!state.navRoutes.length) return;

  // Vẽ các tuyến thay thế màu xám trước
  state.navRoutes.forEach((rt, idx) => {
    if (idx === state.navSelectedIdx) return;
    const altLine = L.polyline(rt.coordsLatLng, { color: "#94a3b8", weight: 5, opacity: 0.65, dashArray: "6 6" }).addTo(navLayer);
    altLine.on("click", () => {
      state.navSelectedIdx = idx;
      renderNavRoutesUI();
      drawActiveNavRouteOnMap(false);
    });
  });

  // Vẽ tuyến chính chuẩn Google Maps xanh dương nổi bật
  const active = state.navRoutes[state.navSelectedIdx];
  L.polyline(active.coordsLatLng, { color: "#1d4ed8", weight: 9, opacity: 0.45 }).addTo(navLayer);
  L.polyline(active.coordsLatLng, { color: "#3b82f6", weight: 5.5, opacity: 0.98 }).addTo(navLayer);

  if (state.navOrigin) {
    L.marker([state.navOrigin.lat, state.navOrigin.lng], {
      icon: L.divIcon({ className: "", html: '<div class="nav-pin-badge" style="background:#2563eb">A</div>', iconSize: [26, 26], iconAnchor: [13, 13] })
    }).addTo(navLayer);
  }
  if (state.navDestination) {
    L.marker([state.navDestination.lat, state.navDestination.lng], {
      icon: L.divIcon({ className: "", html: '<div class="nav-pin-badge" style="background:#dc2626">B</div>', iconSize: [26, 26], iconAnchor: [13, 13] })
    }).addTo(navLayer);
  }

  if (state.is3D && !state.cssTiltFallback) {
    globe3D.setRouteLine(active.coordsLatLng);
  }

  if (fit && !state.is3D) {
    map.fitBounds(L.latLngBounds(active.coordsLatLng).pad(0.2), { maxZoom: 17 });
  }
}

function clearNavigation() {
  stopLiveNavigation(false);
  navLayer.clearLayers();
  globe3D.clearRouteLine();
  state.navRoutes = [];
  state.navDestination = null;
  el.navToInput.value = "";
  el.navRoutesBox.classList.add("hidden");
}

function updateLiveNavHud(stepIdx, distToNextM, remDistM, remSec, speedKmh = null) {
  const active = state.navRoutes[state.navSelectedIdx];
  if (!active || !active.steps.length) return;
  const st = active.steps[Math.min(stepIdx, active.steps.length - 1)];
  const nextSt = active.steps[stepIdx + 1];

  el.navLiveIcon.textContent = st.icon;
  el.navLiveDist.textContent = distToNextM > 0 ? formatNavDist(distToNextM) : "Ngay tại đây";
  el.navLiveInstruction.textContent = st.text;
  el.navLiveNext.textContent = nextSt ? `Tiếp theo: ${nextSt.icon} ${nextSt.text}` : "Sắp đến điểm đến của bạn";
  el.navLiveRemTime.textContent = formatNavDuration(remSec);
  el.navLiveRemMeta.textContent = `${formatNavDist(remDistM)} · Đến ${computeEtaString(remSec)}`;
  if (el.navSpeedBadge && speedKmh !== null && Number.isFinite(speedKmh)) {
    el.navSpeedBadge.textContent = `${Math.max(0, Math.round(speedKmh))} km/h`;
  }
}

function enterLiveNavUi(firstRoute) {
  closePanels();
  el.detailCard.classList.add("hidden");
  state.navLiveActive = true;
  state.navCurrentStepIdx = 0;
  navLastPos = null;
  navPreAlertStepIdx = -1;
  requestNavWakeLock();
  el.app.classList.add("nav-driving");
  el.navLiveBanner.classList.remove("hidden");
  el.navLiveFooter.classList.remove("hidden");
  const st0 = firstRoute.steps[0];
  updateLiveNavHud(0, st0 ? st0.distance : firstRoute.distanceMeters, firstRoute.distanceMeters, firstRoute.durationSec, 0);
  if (st0) speakVi(`${st0.text}. Quãng đường ${formatNavDist(firstRoute.distanceMeters)}`, state.navVoiceOn, 2600, { maneuver: st0 });
}

function placeOrMoveNavCar(lat, lng, headingDeg = null) {
  let angle = headingDeg;
  if (!Number.isFinite(angle) && navLastPos) {
    const moved = haversineMeters(navLastPos.lat, navLastPos.lng, lat, lng);
    if (moved > 3) angle = computeHeadingDeg(navLastPos.lat, navLastPos.lng, lat, lng);
  }
  navLastPos = { lat, lng };

  if (navCarMarker) {
    navCarMarker.setLatLng([lat, lng]);
  } else {
    navCarMarker = L.marker([lat, lng], {
      zIndexOffset: 900,
      icon: L.divIcon({ className: "", html: '<div class="nav-car-marker">▲</div>', iconSize: [28, 28], iconAnchor: [14, 14] })
    }).addTo(navLayer);
  }

  if (Number.isFinite(angle)) {
    const node = navCarMarker.getElement()?.querySelector(".nav-car-marker");
    if (node) node.style.transform = `rotate(${Math.round(angle)}deg)`;
  }

  if (state.is3D && !state.cssTiltFallback) globe3D.flyTo(lat, lng, 17.5, 60, Number.isFinite(angle) ? angle : null);
  else map.panTo([lat, lng], { animate: true, duration: 0.4 });
}

function startLiveGpsNavigation() {
  unlockGuideAudio();
  const active = state.navRoutes[state.navSelectedIdx];
  if (!active) { showToast("Chưa có tuyến đường"); return; }
  stopLiveNavigation(false);
  enterLiveNavUi(active);

  if (!navigator.geolocation) {
    showToast("Thiết bị không có GPS — chuyển sang Chạy thử mô phỏng");
    startDemoDriveNavigation();
    return;
  }

  let lastRerouteAt = 0;
  state.navWatchId = navigator.geolocation.watchPosition(
    async (pos) => {
      if (!state.navLiveActive) return;
      const lat = pos.coords.latitude, lng = pos.coords.longitude;
      const spdKmh = Number.isFinite(pos.coords.speed) && pos.coords.speed >= 0 ? pos.coords.speed * 3.6 : 0;
      placeOrMoveNavCar(lat, lng, Number.isFinite(pos.coords.heading) ? pos.coords.heading : null);

      const rt = state.navRoutes[state.navSelectedIdx];
      if (!rt) return;

      // Kiểm tra đi lệch tuyến > 90m -> tự tính lại lộ trình
      const offDist = minDistanceToRouteMeters(lat, lng, rt.coordsLatLng);
      if (offDist > 90 && Date.now() - lastRerouteAt > 12000) {
        lastRerouteAt = Date.now();
        state.navOrigin = { lat, lng, name: "Vị trí GPS của tôi" };
        speakVi("Đang tính lại lộ trình", state.navVoiceOn);
        await calculateNavigationRoutes(true);
        return;
      }

      // Cảnh báo sớm 200m & chuyển bước ngã rẽ khi còn <40m
      const curSt = rt.steps[state.navCurrentStepIdx];
      const nextSt = rt.steps[state.navCurrentStepIdx + 1];
      const distToNext = nextSt?.latlng ? haversineMeters(lat, lng, nextSt.latlng[0], nextSt.latlng[1]) : 0;
      if (nextSt && distToNext <= 220 && distToNext > 60 && navPreAlertStepIdx !== state.navCurrentStepIdx + 1) {
        navPreAlertStepIdx = state.navCurrentStepIdx + 1;
        speakVi(`Còn ${formatNavDist(distToNext)}, ${nextSt.text}`, state.navVoiceOn, 2600, { maneuver: nextSt });
      }
      if (nextSt && distToNext < 40) {
        state.navCurrentStepIdx++;
        speakVi(nextSt.text, state.navVoiceOn, 2600, { maneuver: nextSt });
      }

      const remDist = state.navDestination ? haversineMeters(lat, lng, state.navDestination.lat, state.navDestination.lng) : 0;
      const ratio = rt.distanceMeters > 0 ? Math.min(1, remDist / rt.distanceMeters) : 0;
      updateLiveNavHud(state.navCurrentStepIdx, distToNext || (curSt ? curSt.distance : 0), remDist, rt.durationSec * ratio, spdKmh);

      if (remDist < 30) {
        speakVi("Bạn đã đến điểm đến", state.navVoiceOn);
        showToast("🏁 Bạn đã đến điểm đến!", 3500);
        stopLiveNavigation(false);
      }
    },
    () => { showToast("Đang chờ tín hiệu GPS… (bạn có thể dùng nút Chạy thử)"); },
    { enableHighAccuracy: true, maximumAge: 2000, timeout: 10000 }
  );
}

function startDemoDriveNavigation() {
  unlockGuideAudio();
  const active = state.navRoutes[state.navSelectedIdx];
  if (!active || !active.coordsLatLng.length) { showToast("Chưa có tuyến đường"); return; }
  stopLiveNavigation(false);
  enterLiveNavUi(active);

  const pts = active.coordsLatLng;
  const totalPts = pts.length;
  const stepStride = Math.max(1, Math.floor(totalPts / 65));
  const simSpeed = state.navMode === "walk" ? 5 : state.navMode === "car" ? 42 : 36;
  let ptr = 0;

  if (!state.is3D) map.setView(pts[0], 17);
  placeOrMoveNavCar(pts[0][0], pts[0][1]);

  state.navDemoTimer = setInterval(() => {
    if (!state.navLiveActive) return;
    ptr += stepStride;
    if (ptr >= totalPts - 1) {
      const last = pts[totalPts - 1];
      placeOrMoveNavCar(last[0], last[1]);
      updateLiveNavHud(active.steps.length - 1, 0, 0, 0, 0);
      speakVi("Đã đến điểm đến", state.navVoiceOn);
      showToast("🏁 Hoàn tất mô phỏng dẫn đường!", 3200);
      clearInterval(state.navDemoTimer);
      state.navDemoTimer = null;
      releaseNavWakeLock();
      return;
    }

    const [lat, lng] = pts[ptr];
    placeOrMoveNavCar(lat, lng);

    const progress = ptr / (totalPts - 1);
    const remDist = active.distanceMeters * (1 - progress);
    const remSec = active.durationSec * (1 - progress);

    const nextSt = active.steps[state.navCurrentStepIdx + 1];
    let distToTurn = nextSt?.latlng ? haversineMeters(lat, lng, nextSt.latlng[0], nextSt.latlng[1]) : remDist;
    if (nextSt && distToTurn < 55) {
      state.navCurrentStepIdx++;
      speakVi(nextSt.text, state.navVoiceOn, 2600, { maneuver: nextSt });
      const afterSt = active.steps[state.navCurrentStepIdx + 1];
      distToTurn = afterSt?.latlng ? haversineMeters(lat, lng, afterSt.latlng[0], afterSt.latlng[1]) : remDist;
    }
    updateLiveNavHud(state.navCurrentStepIdx, distToTurn, remDist, remSec, simSpeed);
  }, 420);
}

function stopLiveNavigation(notify = true) {
  state.navLiveActive = false;
  releaseNavWakeLock();
  if (state.navWatchId !== null && navigator.geolocation) {
    navigator.geolocation.clearWatch(state.navWatchId);
    state.navWatchId = null;
  }
  clearInterval(state.navDemoTimer);
  state.navDemoTimer = null;
  if (navCarMarker) { navLayer.removeLayer(navCarMarker); navCarMarker = null; }
  el.app.classList.remove("nav-driving");
  el.navLiveBanner.classList.add("hidden");
  el.navLiveFooter.classList.add("hidden");
  stopTourSpeech();
  if (notify) showToast("Đã kết thúc dẫn đường");
}

function toggleCleanView(next) { state.cleanView = typeof next === "boolean" ? next : !state.cleanView; el.app.classList.toggle("clean-view", state.cleanView); el.btnRestoreHud.classList.toggle("hidden", !state.cleanView); }

/* ---------- GẮN SỰ KIỆN ---------- */
function bindEvents() {
  el.btnCancelPick.addEventListener("click", stopPickOnMapForCrm);
  el.btnCloseActionSheet.addEventListener("click", closeMapActionSheet);
  el.btnActNavTo.addEventListener("click", () => {
    if (!state.actionSheetCoords) return;
    const place = { lat: state.actionSheetCoords.lat, lng: state.actionSheetCoords.lng, name: state.actionSheetAddr || `${state.actionSheetCoords.lat.toFixed(4)}, ${state.actionSheetCoords.lng.toFixed(4)}` };
    closeMapActionSheet();
    navigateDirectlyTo(place);
  });
  el.btnActAddCustomer.addEventListener("click", () => {
    if (!state.actionSheetCoords) return;
    const coords = { ...state.actionSheetCoords }, addr = state.actionSheetAddr;
    closeMapActionSheet();
    requireCrmAccess(() => {
      resetCustomerForm(); setCrmFormCoords(coords); if (addr) el.crmAddress.value = addr;
      closePanels(); el.crmPanel.classList.remove("hidden"); el.btnCrm.classList.add("active"); switchCrmTab("form");
      setTimeout(() => el.crmName.focus(), 60);
    });
  });
  el.btnActPin.addEventListener("click", () => { if (!state.actionSheetCoords) return; const c = { ...state.actionSheetCoords }; closeMapActionSheet(); openPinModal("add", c); });
  el.btnActFly3D.addEventListener("click", () => {
    if (!state.actionSheetCoords) return;
    const place = { id: "picked_3d", icon: "🛸", name: state.actionSheetAddr || "Vị trí đã chọn", tag: "KHẢO SÁT 3D", lat: state.actionSheetCoords.lat, lng: state.actionSheetCoords.lng, zoom: 18, closeZoom: 19, desc: `DMS: ${formatDMS(state.actionSheetCoords.lat, state.actionSheetCoords.lng)}` };
    closeMapActionSheet(); fly3DToPlace(place);
  });
  el.btnActTwin3d?.addEventListener("click", () => {
    if (!state.actionSheetCoords) return;
    const coords = { ...state.actionSheetCoords };
    const addr = state.actionSheetAddr || "Vị trí đã chọn";
    closeMapActionSheet();
    openTwin3D({ lat: coords.lat, lng: coords.lng, zoom: 17.4, label: addr });
  });

  /* Zone Drawing & Modal */
  el.btnStartZoneDraw.addEventListener("click", startZoneDrawing);
  el.btnCancelZoneDraw.addEventListener("click", stopZoneDrawing);
  el.btnUndoZonePt.addEventListener("click", () => { state.zoneDraftPoints.pop(); redrawZoneDraft(); });
  el.btnFinishZoneDraw.addEventListener("click", () => { el.zoneNameInput.value = ""; el.zoneModal.classList.remove("hidden"); setTimeout(() => el.zoneNameInput.focus(), 50); });
  el.btnCancelZoneModal.addEventListener("click", () => el.zoneModal.classList.add("hidden"));
  el.btnConfirmSaveZone.addEventListener("click", saveNewZone);
  el.zoneNameInput.addEventListener("keydown", (ev) => { if (ev.key === "Enter") saveNewZone(); });
  el.btnClearZoneFilter.addEventListener("click", () => { state.crmFilterZoneId = null; el.crmZoneFilterBadge.classList.add("hidden"); renderZones(); renderCustomers(); });

  /* Isochrone 5/10/15p */
  el.btnRunIsochrone.addEventListener("click", runIsochroneAnalysis);
  el.btnClearIsochrone.addEventListener("click", clearIsochrone);

  /* PIN Lock */
  el.btnPinSecurity.addEventListener("click", openPinSecuritySetup);
  el.btnClosePinLock.addEventListener("click", () => el.pinLockModal.classList.add("hidden"));
  el.btnSubmitPinLock.addEventListener("click", submitPinLock);
  el.pinLockInput.addEventListener("keydown", (ev) => { if (ev.key === "Enter") submitPinLock(); });
  el.btnRemovePinLock.addEventListener("click", () => { clearCrmPin(); state.crmUnlocked = true; el.pinLockModal.classList.add("hidden"); updatePinLockIndicator(); showToast("Đã tắt khóa PIN bảo mật"); });

  /* Weather */
  el.btnWeather.addEventListener("click", () => { const open = el.weatherPanel.classList.contains("hidden"); closePanels(); if (open) { el.weatherPanel.classList.remove("hidden"); el.btnWeather.classList.add("active"); } });
  el.btnCloseWeather.addEventListener("click", closePanels);

  /* Navigation Events */
  el.btnNav.addEventListener("click", () => {
    const open = el.navPanel.classList.contains("hidden");
    if (open) openNavPanel();
    else closePanels();
  });
  el.btnCloseNav.addEventListener("click", closePanels);
  el.navFromInput.addEventListener("input", debounce(() => renderNavSuggestions("A", el.navFromInput.value), 140));
  el.navToInput.addEventListener("input", debounce(() => renderNavSuggestions("B", el.navToInput.value), 140));
  el.navFromInput.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); calculateNavigationRoutes(); } });
  el.navToInput.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); calculateNavigationRoutes(); } });
  el.btnNavUseGps.addEventListener("click", async () => {
    showToast("Đang lấy vị trí GPS làm điểm đi…");
    const gps = await tryFastGpsOrigin();
    if (gps) {
      state.navOrigin = gps;
      el.navFromInput.value = gps.name;
      showToast("Đã đặt điểm đi: Vị trí GPS của tôi");
      if (state.navDestination) calculateNavigationRoutes();
    } else showToast("Không lấy được GPS — đang dùng tâm bản đồ");
  });
  el.btnNavPickA.addEventListener("click", () => startPickOnMap("navA"));
  el.btnNavPickB.addEventListener("click", () => startPickOnMap("navB"));
  el.btnNavSwap.addEventListener("click", () => {
    const tmp = state.navOrigin;
    state.navOrigin = state.navDestination;
    state.navDestination = tmp;
    el.navFromInput.value = state.navOrigin?.name || "";
    el.navToInput.value = state.navDestination?.name || "";
    if (state.navOrigin && state.navDestination) calculateNavigationRoutes();
  });
  document.querySelectorAll("[data-nav-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.navMode = btn.dataset.navMode;
      document.querySelectorAll("[data-nav-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      if (state.navOrigin && state.navDestination) calculateNavigationRoutes();
    });
  });
  el.btnNavCalc.addEventListener("click", () => calculateNavigationRoutes());
  el.btnNavStartGps.addEventListener("click", startLiveGpsNavigation);
  el.btnNavDemoDrive.addEventListener("click", startDemoDriveNavigation);
  el.btnNavClear.addEventListener("click", clearNavigation);
  el.btnNavStop.addEventListener("click", () => stopLiveNavigation(true));
  el.btnNavVoice.addEventListener("click", () => {
    state.navVoiceOn = !state.navVoiceOn;
    el.btnNavVoice.textContent = state.navVoiceOn ? "🔊" : "🔇";
    showToast(state.navVoiceOn ? "Đã bật giọng nói chỉ đường" : "Đã tắt giọng nói");
  });
  el.btnNavRecenter.addEventListener("click", () => {
    if (navCarMarker) map.flyTo(navCarMarker.getLatLng(), 17, { duration: 0.6 });
  });
  el.btnDetailNavigate.addEventListener("click", () => navigateDirectlyTo(currentDetailPlace));

  /* Civic Layers (Công an, UBND, Tòa án, Y tế, Trường học, Tiện ích công) */
  el.btnCivic.addEventListener("click", () => {
    const open = el.civicPanel.classList.contains("hidden");
    closePanels();
    if (open) {
      el.civicPanel.classList.remove("hidden");
      el.btnCivic.classList.add("active");
      renderCivicControls();
      renderCivicLayer();
    }
  });
  el.btnCloseCivic.addEventListener("click", closePanels);
  el.btnCivicAllOn.addEventListener("click", () => {
    state.activeCivicGroups = CIVIC_GROUPS.map((g) => g.id);
    saveJson(STORAGE_KEYS.civicLayers, state.activeCivicGroups);
    renderCivicControls();
    renderCivicLayer();
    showToast("Đã bật tất cả 6 lớp cơ quan & công cộng");
  });
  el.btnCivicAllOff.addEventListener("click", () => {
    state.activeCivicGroups = [];
    saveJson(STORAGE_KEYS.civicLayers, state.activeCivicGroups);
    renderCivicControls();
    renderCivicLayer();
    showToast("Đã tắt tất cả lớp cơ quan");
  });
  el.btnCivicScanOsm.addEventListener("click", scanExtraCivicFromOsm);

  /* CRM Panel */
  el.btnCrm.addEventListener("click", () => {
    const open = el.crmPanel.classList.contains("hidden");
    if (!open) { closePanels(); return; }
    requireCrmAccess(() => { closePanels(); el.crmPanel.classList.remove("hidden"); el.btnCrm.classList.add("active"); renderCustomers(); renderZones(); });
  });
  el.btnCloseCrm.addEventListener("click", closePanels);
  document.querySelectorAll("[data-crm-tab]").forEach((btn) => btn.addEventListener("click", () => switchCrmTab(btn.dataset.crmTab)));
  el.crmSearchInput.addEventListener("input", debounce(renderCustomers, 150));
  el.btnCrmRoute.addEventListener("click", drawCrmVisitRoute);
  el.btnCrmFly3DRoute.addEventListener("click", startRouteFly3D);
  el.btnStopRouteFly.addEventListener("click", () => stopRouteFly3D(true));
  el.btnRouteFlyNext.addEventListener("click", () => { clearTimeout(state.routeFlyTimer); runRouteFlyStep(); });
  el.btnCrmHeatmap.addEventListener("click", () => toggleHeatmap());
  el.btnToggleHeatFromStats.addEventListener("click", () => { closePanels(); toggleHeatmap(); });
  el.btnPrintReport.addEventListener("click", () => {
    printFieldReport({
      customers: getFilteredCustomers(),
      zoneStats: computeZoneStats(state.zones, state.customers, isDueOrOverdue),
      stats: computeCrmStats(state.customers),
      getLabelFn: getCrmLabel,
      formatMoneyFn: formatMoneyVnd
    });
  });
  el.btnCrmClearRoute.addEventListener("click", clearCrmRoute);

  el.btnPickOnMap.addEventListener("click", startPickOnMapForCrm);
  el.btnAutoAddr.addEventListener("click", fillAddressFromCurrentFormCoords);
  el.btnParseGmap.addEventListener("click", () => {
    const res = parseGoogleMapsInput(el.crmGmapInput.value);
    if (res.ok) { setCrmFormCoords({ lat: res.lat, lng: res.lng }); showToast(`Đã tách tọa độ: ${res.lat.toFixed(5)}, ${res.lng.toFixed(5)}`); }
    else showToast(res.error, res.isShortLink ? 4500 : 3000);
  });
  el.btnUseCenterForCrm.addEventListener("click", () => { setCrmFormCoords(getCurrentCenter()); showToast("Đã lấy tọa độ tâm bản đồ"); });
  el.btnResetCustomerForm.addEventListener("click", resetCustomerForm);
  el.btnSaveCustomer.addEventListener("click", saveCustomerFromForm);

  /* Webhook 2-way, Import, Offline Cache & Export */
  el.btnSaveWebhook.addEventListener("click", () => {
    const u = el.crmWebhookInput.value.trim();
    localStorage.setItem(STORAGE_KEYS.webhookUrl, u);
    el.webhookStatusTxt.textContent = u ? "✅ Đã nối 2 chiều" : "Chưa kết nối";
    showToast(u ? "Đã lưu Webhook đồng bộ 2 chiều!" : "Đã ngắt kết nối Webhook");
  });
  el.btnCopyAppsScript.addEventListener("click", () => copyText(APPS_SCRIPT_TEMPLATE, "Đã chép mã Google Apps Script! Dán vào Tiện ích mở rộng -> Apps Script"));
  el.btnPickCrmFile.addEventListener("click", () => el.crmFileInput.click());
  el.crmFileInput.addEventListener("change", () => { const f = el.crmFileInput.files?.[0]; if (f) handleCrmFileImport(f); el.crmFileInput.value = ""; });
  el.btnDownloadSampleCsv.addEventListener("click", () => { triggerFileDownload(buildSampleCsvTemplate(), "mau-khach-hang-camau.csv", "text/csv;charset=utf-8"); showToast("Đã tải file mẫu Excel/CSV"); });
  el.btnSyncSheet.addEventListener("click", syncFromGoogleSheets);
  el.btnCacheOffline.addEventListener("click", runOfflineTileCaching);

  el.btnExportCrmKml.addEventListener("click", () => { if (!state.customers.length) { showToast("Chưa có khách hàng"); return; } triggerFileDownload(buildCustomersKml(state.customers), `camau-khach-hang-${new Date().toISOString().slice(0, 10)}.kml`, "application/vnd.google-earth.kml+xml;charset=utf-8"); showToast("Đã xuất file KML!"); });
  el.btnExportCrmCsv.addEventListener("click", () => { if (!state.customers.length) { showToast("Chưa có khách hàng"); return; } triggerFileDownload(buildCustomersCsv(state.customers), `camau-khach-hang-${new Date().toISOString().slice(0, 10)}.csv`, "text/csv;charset=utf-8"); showToast("Đã xuất file CSV Excel!"); });
  el.btnExportCrmGeo.addEventListener("click", () => downloadGeoJson(false, true));

  /* Check-in & Photo Viewer */
  el.btnDetailCheckin.addEventListener("click", () => { if (currentDetailPlace?.customerData) openCheckinModal(currentDetailPlace.customerData); });
  el.btnCancelCheckin.addEventListener("click", () => el.checkinModal.classList.add("hidden"));
  el.btnConfirmCheckin.addEventListener("click", confirmCheckin);
  el.btnPickCheckinPhoto.addEventListener("click", () => el.checkinPhotoInput.click());
  el.checkinPhotoInput.addEventListener("change", () => { const f = el.checkinPhotoInput.files?.[0]; if (f) handleCheckinPhotoSelected(f); el.checkinPhotoInput.value = ""; });
  el.btnClearCheckinPhoto.addEventListener("click", () => { state.pendingCheckinPhotoUrl = null; el.checkinPhotoPreview.classList.add("hidden"); el.btnClearCheckinPhoto.classList.add("hidden"); });
  document.querySelectorAll(".next-day-opt").forEach((btn) => btn.addEventListener("click", () => { el.checkinNextDate.value = addDaysIso(Number(btn.dataset.days)); }));
  el.btnClosePhotoViewer.addEventListener("click", () => el.photoViewerModal.classList.add("hidden"));
  el.photoViewerModal.addEventListener("click", (ev) => { if (ev.target === el.photoViewerModal) el.photoViewerModal.classList.add("hidden"); });

  /* Detail Actions */
  el.btnDetailFly3D.addEventListener("click", () => fly3DToPlace(currentDetailPlace));
  el.btnDetailTwin3d?.addEventListener("click", () => {
    if (currentDetailPlace && Number.isFinite(currentDetailPlace.lat) && Number.isFinite(currentDetailPlace.lng)) {
      openTwin3D({
        lat: currentDetailPlace.lat,
        lng: currentDetailPlace.lng,
        zoom: Math.max(16.6, currentDetailPlace.zoom || 17),
        label: currentDetailPlace.name || ""
      });
    } else {
      openTwin3D();
    }
  });
  el.btnDetailEditCrm.addEventListener("click", () => { if (currentDetailPlace?.customerData) openEditCustomerForm(currentDetailPlace.customerData); });
  el.btnDetailDeleteCrm.addEventListener("click", () => { if (currentDetailPlace?.customerData) deleteCustomer(currentDetailPlace.customerData.id); });

  /* 3D Lai & Solar Lighting & Digital Twin 3D Siêu Thực */
  el.btn3D.addEventListener("click", () => toggle3D());
  el.btn3dTwin?.addEventListener("click", () => openTwin3D());
  el.btnOpenTwin3dFrom3D?.addEventListener("click", () => openTwin3D());
  el.btnCancelTwin3d?.addEventListener("click", () => closeTwin3D("2d"));
  el.twin3dFrame?.addEventListener("load", () => {
    setTimeout(() => {
      if (state.twin3dLoaded) el.twin3dLoader?.classList.add("hidden");
    }, 450);
  });
  window.addEventListener("message", (ev) => {
    if (ev.origin !== window.location.origin) return;
    const data = ev.data;
    if (!data || typeof data !== "object" || typeof data.type !== "string") return;
    if (data.type === "CAMAU_3D_READY") {
      state.twin3dReady = true;
      el.twin3dLoader?.classList.add("hidden");
      if (data.camera) state.twin3dLastCamera = data.camera;
    } else if (data.type === "CAMAU_3D_CAMERA") {
      if (data.camera) state.twin3dLastCamera = data.camera;
    } else if (data.type === "CAMAU_3D_CLOSE") {
      closeTwin3D(data.targetMode || "2d", data.camera || null);
    }
  });
  document.querySelectorAll("[data-3d-style]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset["3dStyle"];
      state.style3D = mode;
      document.querySelectorAll("[data-3d-style]").forEach((b) => b.classList.toggle("active", b === btn));
      globe3D.setStyleMode(mode);
      showToast(mode === "hybrid3d" ? "3D Lai: Ảnh Vệ tinh + Khối nhà 3D nổi" : mode === "buildings" ? "Đô thị Khối nhà 3D" : "Ảnh Vệ tinh 3D");
    });
  });
  el.btnCompass.addEventListener("click", () => globe3D.resetNorth());
  el.pitchSlider.addEventListener("input", () => { const v = Number(el.pitchSlider.value); el.pitchReadout.textContent = `${v}°`; globe3D.setPitch(v); });
  el.solarSlider.addEventListener("input", () => {
    const h = Number(el.solarSlider.value);
    el.solarReadout.textContent = `${String(h).padStart(2, "0")}:00`;
    globe3D.applySolarLighting(h);
  });
  el.btnOrbit.addEventListener("click", () => globe3D.toggleOrbit());

  /* Other Tools */
  el.btnPoi.addEventListener("click", () => togglePoi());
  el.btnClosePoi.addEventListener("click", () => togglePoi(false));
  el.btnDiscoverArea.addEventListener("click", () => discoverCurrentAreaCategories(true, true));
  el.btnScanThisArea.addEventListener("click", () => discoverCurrentAreaCategories(false, true));
  el.btnPoiRefresh.addEventListener("click", () => discoverCurrentAreaCategories(false, true));
  el.btnPoiClearAll.addEventListener("click", () => clearAllPoiLayers(true));
  el.btnLayersDiscover.addEventListener("click", () => discoverCurrentAreaCategories(true, true));
  el.layersPoiFilter.addEventListener("input", debounce(renderPoiCategories, 120));
  el.btnLayersEnableDiscovered.addEventListener("click", async () => {
    const found = Object.keys(state.discoveredCounts).filter((id) => state.discoveredCounts[id] > 0);
    if (!found.length) {
      await discoverCurrentAreaCategories(true, false);
      return;
    }
    state.activePoiLayers = [...found];
    saveJson(STORAGE_KEYS.poiLayers, state.activePoiLayers);
    renderPoiCategories();
    syncPoiItemsFromPool();
    showToast(`Đã bật toàn bộ ${found.length} hạng mục có dữ liệu trong khu vực!`);
  });
  el.chkAutoScanPoi.addEventListener("change", () => {
    state.autoScanPoi = el.chkAutoScanPoi.checked;
    localStorage.setItem(STORAGE_KEYS.autoScanPoi, state.autoScanPoi ? "1" : "0");
    showToast(state.autoScanPoi ? "Đã bật tự động quét khi kéo bản đồ sang khu mới" : "Đã tắt tự động quét (chỉ hiện nút Quét khu vực này)");
  });
  el.btnDetailSaveAsCrm.addEventListener("click", () => {
    if (!currentDetailPlace) return;
    const p = currentDetailPlace;
    requireCrmAccess(() => {
      closePanels();
      el.detailCard.classList.add("hidden");
      el.crmPanel.classList.remove("hidden");
      el.btnCrm.classList.add("active");
      resetCustomerForm();
      el.crmName.value = p.name || "";
      el.crmPhone.value = p.phone || "";
      el.crmAddress.value = p.address || "";
      el.crmNote.value = p.tag || "";
      setCrmFormCoords({ lat: p.lat, lng: p.lng });
      switchCrmTab("form");
      showToast("Đã điền sẵn thông tin địa điểm vào form Khách hàng!");
    });
  });
  el.btnLayersResetAux.addEventListener("click", () => {
    clearAllPoiLayers(false);
    state.activeCivicGroups = [];
    saveJson(STORAGE_KEYS.civicLayers, []);
    renderCivicControls();
    renderCivicLayer();
    if (state.showWardBounds) toggleWardBounds(false);
    if (state.showCorridors) toggleCorridors(false);
    if (state.radarActive) toggleRadar(false);
    if (state.showHeatmap) toggleHeatmap(false);
    if (lodgingPinsVisible) toggleLodgingMapPins(false);
    if (gmapsPlacesPinLayer) gmapsPlacesPinLayer.clearLayers();
    showToast("Đã tắt nhanh tất cả các lớp phụ!");
  });
  el.btnRadar.addEventListener("click", () => toggleRadar());
  el.btnCloseRadar.addEventListener("click", () => toggleRadar(false));
  el.btnRadarPlay.addEventListener("click", () => { state.radarPlaying = !state.radarPlaying; if (state.radarPlaying) startRadarPlayback(); else stopRadarPlayback(); });
  el.radarSlider.addEventListener("input", () => { state.radarPlaying = false; stopRadarPlayback(); showRadarFrame(Number(el.radarSlider.value)); });
  el.btnSwipe.addEventListener("click", () => toggleSwipe());
  el.swipeRightSelect.addEventListener("change", () => { state.compareBasemapId = el.swipeRightSelect.value; if (state.swipeActive) mountCompareLayer(); });
  initSwipeDragging();
  el.btnWardBounds.addEventListener("click", () => {
    const open = el.units64Panel.classList.contains("hidden");
    closePanels();
    if (open) {
      el.units64Panel.classList.remove("hidden");
      el.btnWardBounds.classList.add("active");
      if (!state.showWardBounds) toggleWardBounds(true);
      renderUnits64List();
    }
  });
  el.btnCloseUnits64.addEventListener("click", closePanels);
  el.units64SearchInput.addEventListener("input", debounce(renderUnits64List, 140));
  document.querySelectorAll("[data-u64-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.units64Filter = btn.dataset.u64Filter;
      document.querySelectorAll("[data-u64-filter]").forEach((b) => b.classList.toggle("active", b === btn));
      renderUnits64List();
    });
  });
  el.btnToggleWardLayerPanel.addEventListener("click", () => toggleWardBounds());
  el.btnFitAllCaMau.addEventListener("click", () => {
    closePanels();
    if (!state.showWardBounds) toggleWardBounds(true);
    if (state.is3D) toggle3D(false);
    map.fitBounds(L.latLngBounds(MERGED_UNITS_64.map((u) => [u.lat, u.lng])).pad(0.08));
    showToast("Toàn cảnh 64 Xã, Phường Tỉnh Cà Mau mới (7.942 km²)");
  });
  el.chkWardBounds.addEventListener("change", () => toggleWardBounds(el.chkWardBounds.checked));
  el.btnCorridors.addEventListener("click", () => toggleCorridors());
  el.chkCorridors.addEventListener("change", () => toggleCorridors(el.chkCorridors.checked));
  el.btnShare.addEventListener("click", () => shareLocation(null));
  el.btnDetailShare.addEventListener("click", () => shareLocation(currentDetailPlace));
  el.btnInstallPwa.addEventListener("click", async () => { if (!deferredInstallPrompt) return; deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice; deferredInstallPrompt = null; el.btnInstallPwa.classList.add("hidden"); });

  el.btnSearch.addEventListener("click", () => { const open = el.searchPanel.classList.contains("hidden"); closePanels(); if (open) { el.searchPanel.classList.remove("hidden"); el.btnSearch.classList.add("active"); renderSearchSuggestions(el.searchInput.value); setTimeout(() => el.searchInput.focus(), 50); } });
  el.btnVoiceSearch.addEventListener("click", () => startVoiceAssistant("global"));
  el.btnSearchVoice.addEventListener("click", () => startVoiceAssistant("global"));
  el.btnNavVoiceTo.addEventListener("click", () => startVoiceAssistant("navTo"));
  el.btnStopVoice.addEventListener("click", () => { voiceCtrl.stop(); el.voiceOverlay.classList.add("hidden"); });
  el.btnCustomize.addEventListener("click", () => {
    const open = el.layoutPanel.classList.contains("hidden");
    closePanels();
    if (open) { el.layoutPanel.classList.remove("hidden"); el.btnCustomize.classList.add("active"); renderLayoutCustomizerUI(); }
  });
  el.btnThemeToggle?.addEventListener("click", toggleQuickLightDarkTheme);
  try {
    const mqLight = window.matchMedia?.("(prefers-color-scheme: light)");
    mqLight?.addEventListener?.("change", () => {
      if (state.layoutPrefs.theme === "auto") applyLayoutPrefs();
    });
  } catch {}
  el.btnCloseLayout.addEventListener("click", closePanels);
  el.btnResetLayoutPrefs.addEventListener("click", () => {
    state.layoutPrefs = { ...DEFAULT_LAYOUT_PREFS, visibleTools: [...DEFAULT_LAYOUT_PREFS.visibleTools] };
    saveLayoutPrefs(state.layoutPrefs);
    applyLayoutPrefs();
    renderLayoutCustomizerUI();
    showToast("Đã khôi phục bố cục mặc định!");
  });
  el.chkAutoNearbyStart.addEventListener("change", () => {
    state.layoutPrefs.autoNearbyOnStart = el.chkAutoNearbyStart.checked;
    saveLayoutPrefs(state.layoutPrefs);
  });
  el.chkShowBottomDock.addEventListener("change", () => {
    state.layoutPrefs.showBottomDock = el.chkShowBottomDock.checked;
    saveLayoutPrefs(state.layoutPrefs);
    applyLayoutPrefs();
  });
  el.chkShowTelemetry.addEventListener("change", () => {
    state.layoutPrefs.showTelemetry = el.chkShowTelemetry.checked;
    saveLayoutPrefs(state.layoutPrefs);
    applyLayoutPrefs();
  });
  el.btnLayers.addEventListener("click", () => { const open = el.layersPanel.classList.contains("hidden"); closePanels(); if (open) { el.layersPanel.classList.remove("hidden"); el.btnLayers.classList.add("active"); } });
  el.btnCloseSearch.addEventListener("click", closePanels);
  el.btnCloseLayers.addEventListener("click", closePanels);
  el.searchForm.addEventListener("submit", handleSearch);
  el.searchInput.addEventListener("input", debounce(() => renderSearchSuggestions(el.searchInput.value), 140));

  el.chkMarkers.addEventListener("change", () => { state.showMarkers = el.chkMarkers.checked; renderLandmarks(); });
  el.chkCustomers.addEventListener("change", () => { state.showCustomers = el.chkCustomers.checked; renderCustomers(); });
  el.chkZones.addEventListener("change", () => { state.showZones = el.chkZones.checked; renderZones(); });
  el.chkHeatmap.addEventListener("change", () => toggleHeatmap(el.chkHeatmap.checked));
  el.chkRadarLayer.addEventListener("change", () => toggleRadar(el.chkRadarLayer.checked));
  el.chkSavedShapes.addEventListener("change", () => { state.showSavedShapes = el.chkSavedShapes.checked; renderSavedShapesOnMap(); });
  el.chkCrosshair.addEventListener("change", () => { state.showCrosshair = el.chkCrosshair.checked; el.crosshair.classList.toggle("hidden", !state.showCrosshair); });

  el.btnZoomIn.addEventListener("click", () => (state.is3D && !state.cssTiltFallback ? globe3D.zoomIn() : map.zoomIn()));
  el.btnZoomOut.addEventListener("click", () => (state.is3D && !state.cssTiltFallback ? globe3D.zoomOut() : map.zoomOut()));
  el.btnGPS.addEventListener("click", () => locateUserGPS());
  el.btnQuickGps?.addEventListener("click", () => locateUserGPS());
  el.btnRetryGps?.addEventListener("click", () => locateUserGPS());
  el.btnPickMyGps?.addEventListener("click", () => {
    el.gpsPermBanner?.classList.add("hidden");
    startPickOnMap("myGps");
  });
  el.btnIpLocateGps?.addEventListener("click", async () => {
    const res = await locateByIpFallback({ fly: true, silent: false });
    if (res) el.gpsPermBanner?.classList.add("hidden");
  });
  el.btnCloseGpsPerm?.addEventListener("click", () => el.gpsPermBanner?.classList.add("hidden"));
  el.btnSvMyLocation?.addEventListener("click", async () => {
    const pos = await locateUserGPS({ fly: false });
    if (pos) openStreetViewAt(pos.lat, pos.lng, pos.unit ? `Vị trí tôi · ${pos.unit.name}` : "Vị trí hiện tại của tôi");
  });
  el.btnOverview.addEventListener("click", () => { if (state.tourActive) stopTour(false); focusPlace(LANDMARKS[0], false); el.detailCard.classList.add("hidden"); showToast("Trung tâm Tỉnh Cà Mau"); });
  el.btnTour.addEventListener("click", () => {
    if (state.tourActive) stopTour(true);
    else openTourPanel("presets");
  });
  el.btnTourStudio?.addEventListener("click", () => {
    const willOpen = el.tourPanel?.classList.contains("hidden");
    if (willOpen) openTourPanel(state.tourTab || "presets");
    else closePanels();
  });
  el.btnCloseTour?.addEventListener("click", closePanels);
  el.btnTourClearMap?.addEventListener("click", clearTourMapOverlay);
  document.querySelectorAll("[data-tour-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTourTab(btn.dataset.tourTab));
  });
  el.tourNameInput?.addEventListener("input", () => { ensureTourDraft().name = el.tourNameInput.value; });
  el.tourStartTimeInput?.addEventListener("change", () => { ensureTourDraft().startTime = el.tourStartTimeInput.value || "07:30"; renderTourBuilder(); renderTourMapOverlay(false); });
  el.tourVehicleSelect?.addEventListener("change", () => { ensureTourDraft().vehicle = el.tourVehicleSelect.value; renderTourBuilder(); });
  el.tourDwellSelect?.addEventListener("change", () => {
    const sec = Number(el.tourDwellSelect.value) || 6;
    ensureTourDraft().dwellSec = sec;
    state.tourDwellSec = sec;
  });
  el.chkTourVoice?.addEventListener("change", () => {
    const on = Boolean(el.chkTourVoice.checked);
    ensureTourDraft().voiceEnabled = on;
    state.tourVoiceEnabled = on;
  });
  el.btnTourNewEmpty?.addEventListener("click", () => {
    state.tourDraft = createEmptyCustomTour("Tour Cà Mau mới");
    state.tourRoadCoords = null; state.tourRoadDistM = null; state.tourRoadDurSec = null;
    renderTourBuilder();
    tourLayer?.clearLayers();
    showToast("Đã tạo bản thiết kế Tour trống mới");
  });
  el.btnTourToggleCatalog?.addEventListener("click", () => {
    state.tourCatalogOpen = !state.tourCatalogOpen;
    el.tourCatalogBox?.classList.toggle("hidden", !state.tourCatalogOpen);
    if (state.tourCatalogOpen) {
      renderTourCatalogPicker();
      setTimeout(() => el.tourCatalogSearch?.focus(), 60);
    }
  });
  el.btnCloseTourCatalog?.addEventListener("click", () => {
    state.tourCatalogOpen = false;
    el.tourCatalogBox?.classList.add("hidden");
  });
  el.tourCatalogSearch?.addEventListener("input", renderTourCatalogPicker);
  el.btnTourPickMap?.addEventListener("click", () => startPickOnMap("tourStop"));
  el.btnTourOptimize?.addEventListener("click", optimizeCurrentTour);
  el.btnTourDrawRoad?.addEventListener("click", drawCurrentTourRoadRoute);
  el.btnTourPlayStart?.addEventListener("click", () => {
    const t = ensureTourDraft();
    if (!t.stops.length) { showToast("Hãy thêm điểm dừng trước khi trình chiếu!"); return; }
    startTour(t);
  });
  el.btnTourFly3D?.addEventListener("click", () => startTourFly3D(ensureTourDraft()));
  el.btnTourSave?.addEventListener("click", saveCurrentTour);
  el.btnTourShare?.addEventListener("click", () => shareTourObject(ensureTourDraft()));
  el.btnTourPlayPrev?.addEventListener("click", () => {
    const n = state.tourPlayingStops?.length || 1;
    runTourStep((state.tourIndex - 1 + n) % n);
  });
  el.btnTourPlayNext?.addEventListener("click", () => {
    const n = state.tourPlayingStops?.length || 1;
    if (state.tourIndex >= n - 1) finishTourAndAskNext();
    else runTourStep(state.tourIndex + 1);
  });
  el.btnCloseTourComplete?.addEventListener("click", closeTourCompleteModal);
  el.btnTcLater?.addEventListener("click", closeTourCompleteModal);
  el.btnTcBrowseAll?.addEventListener("click", () => {
    closeTourCompleteModal();
    openTourPanel("presets");
  });
  el.btnTcReplay?.addEventListener("click", () => {
    closeTourCompleteModal();
    startTour(state.tourDraft);
  });
  el.btnTcPoster?.addEventListener("click", () => {
    closeTourCompleteModal();
    exportCurrentTourPoster();
  });
  el.tourCompleteModal?.addEventListener("click", (ev) => {
    if (ev.target === el.tourCompleteModal) closeTourCompleteModal();
  });
  el.btnWelcomeInfo?.addEventListener("click", openWelcomeModal);
  el.btnCloseWelcome?.addEventListener("click", () => { unlockGuideAudio(); closeWelcomeModal(true); });
  el.btnWelcomeStart?.addEventListener("click", () => { unlockGuideAudio(); closeWelcomeModal(true); });
  el.btnWelcomeTour?.addEventListener("click", () => handleWelcomeFeatureAction("tour"));
  el.btnWelcomeVoice?.addEventListener("click", () => {
    unlockGuideAudio();
    const isNowSpeaking = el.btnWelcomeVoice.classList.contains("is-speaking");
    if (isNowSpeaking) {
      stopTourSpeech();
      el.btnWelcomeVoice.classList.remove("is-speaking");
      return;
    }
    const sample = "Dạ em xin kính chào quý cô chú, anh chị và cả nhà mình nha! Em là hướng dẫn viên du lịch Cà Mau, rất vui được đồng hành cùng đoàn mình khám phá miền sông nước Đất Mũi hôm nay nè!";
    el.btnWelcomeVoice.classList.add("is-speaking");
    showToast("🎙️ HDV Nữ Miền Tây đang gửi lời chào mừng…");
    speakTourGuide(sample, {
      tourPhase: "sample",
      onEnd: () => el.btnWelcomeVoice?.classList.remove("is-speaking")
    });
  });
  el.welcomeModal?.addEventListener("click", (ev) => {
    if (ev.target === el.welcomeModal) { unlockGuideAudio(); closeWelcomeModal(true); }
  });
  el.welcomeModal?.querySelectorAll("[data-welcome-action]")?.forEach((btn) => {
    btn.addEventListener("click", () => handleWelcomeFeatureAction(btn.dataset.welcomeAction));
  });
  el.btnTourPlayPause?.addEventListener("click", toggleTourPause);
  el.btnTourPlayVoice?.addEventListener("click", () => {
    unlockGuideAudio();
    state.tourVoiceEnabled = !state.tourVoiceEnabled;
    const stops = state.tourPlayingStops || [];
    const cur = stops[state.tourIndex];
    if (!state.tourVoiceEnabled) {
      stopTourSpeech();
      setTourSpeakingUi(false, "");
    } else if (cur) {
      const tourPhase = state.tourIndex === 0 ? "start" : (state.tourIndex === stops.length - 1 && stops.length > 1 ? "end" : "mid");
      const speech = buildSouthernTourNarration(cur, state.tourIndex, stops.length, state.tourDraft?.name || "");
      setTourSpeakingUi(true, speech);
      speakTourGuide(speech, {
        place: cur,
        tourPhase,
        stopIndex: state.tourIndex,
        onEnd: () => setTourSpeakingUi(false, speech)
      });
    }
    if (cur) updateTourPlayHud(cur, state.tourIndex, stops.length, null);
  });
  el.btnTourPlayReplayVoice?.addEventListener("click", () => {
    unlockGuideAudio();
    const stops = state.tourPlayingStops || [];
    const cur = stops[state.tourIndex];
    if (!cur) return;
    state.tourVoiceEnabled = true;
    updateTourPlayHud(cur, state.tourIndex, stops.length, null);
    const tourPhase = state.tourIndex === 0 ? "start" : (state.tourIndex === stops.length - 1 && stops.length > 1 ? "end" : "mid");
    const speech = buildSouthernTourNarration(cur, state.tourIndex, stops.length, state.tourDraft?.name || "");
    setTourSpeakingUi(true, speech);
    speakTourGuide(speech, {
      place: cur,
      tourPhase,
      stopIndex: state.tourIndex,
      onEnd: () => setTourSpeakingUi(false, speech)
    });
  });
  el.tourVoiceSelect?.addEventListener("change", () => {
    const rate = setTourVoiceRate(parseFloat(el.tourVoiceSelect.value || "1.0"));
    showToast(`🔒 ${getGuideVoiceSummary()} · ${rate.toFixed(2)}x`);
  });
  el.btnTourVoiceTest?.addEventListener("click", () => {
    unlockGuideAudio();
    populateTourVoiceSelector();
    const sample = "Dạ em xin kính chào quý cô chú, anh chị và cả nhà mình nha! Em là hướng dẫn viên du lịch Cà Mau, rất vui được đồng hành cùng đoàn mình khám phá miền sông nước Đất Mũi hôm nay nè!";
    showToast("🔒 Đang phát giọng Nữ Miền Tây chuẩn tích hợp…");
    speakTourGuide(sample, { tourPhase: "sample" });
  });
  el.btnDetailNarrate?.addEventListener("click", () => {
    if (!currentDetailPlace) return;
    unlockGuideAudio();
    const script = buildSinglePlaceGuideScript(currentDetailPlace);
    showToast(`🎙️ HDV Miền Tây đang thuyết minh: ${currentDetailPlace.shortName || currentDetailPlace.name}`);
    speakTourGuide(script, { place: currentDetailPlace, tourPhase: "single" });
  });
  el.btnTourPlaySv?.addEventListener("click", () => {
    const stops = state.tourPlayingStops || [];
    const cur = stops[state.tourIndex];
    if (cur) {
      if (!state.tourPaused) toggleTourPause();
      openStreetViewAt(cur.lat, cur.lng, cur.shortName || cur.name);
    }
  });
  el.btnTourPlay3D?.addEventListener("click", () => {
    if (state.tourCinematic3D) {
      state.tourCinematic3D = false;
      try { globe3D.stopOrbit?.(); } catch {}
      if (state.is3D) toggle3D(false);
      const stops = state.tourPlayingStops || [];
      if (stops[state.tourIndex]) updateTourPlayHud(stops[state.tourIndex], state.tourIndex, stops.length, null);
      showToast("🗺️ Đã chuyển trình chiếu Tour về bản đồ 2D");
    } else {
      startTourFly3D(state.tourDraft);
    }
  });
  el.tourPlayThumb?.addEventListener("click", () => {
    const stops = state.tourPlayingStops || [];
    if (stops[state.tourIndex]) openPlaceCinema(stops[state.tourIndex]);
  });
  el.btnTourPlayStop?.addEventListener("click", () => stopTour(true));
  el.btnDownloadOfflineVoices?.addEventListener("click", handleDownloadOfflineVoices);
  el.btnDetailQr?.addEventListener("click", () => {
    if (currentDetailPlace) openQrModalFor("place", currentDetailPlace);
  });

  // Sự kiện 8 tính năng Pro v17.0
  el.btnFoodPanel?.addEventListener("click", openFoodPanel);
  el.btnCloseFood?.addEventListener("click", closePanels);
  el.btnFoodPinAll?.addEventListener("click", () => toggleFoodMapPins());
  el.foodSearchInput?.addEventListener("input", renderFoodList);

  el.btnLodgingPanel?.addEventListener("click", openLodgingPanel);
  el.btnLayersOpenLodging?.addEventListener("click", openLodgingPanel);
  el.btnLayersGmapsKey?.addEventListener("click", () => { closePanels(); openGmapsKeyModal(); });
  el.chkLodgingLayer?.addEventListener("change", () => toggleLodgingMapPins(el.chkLodgingLayer.checked));
  el.btnCloseLodging?.addEventListener("click", closePanels);
  el.btnLodgingPinAll?.addEventListener("click", () => toggleLodgingMapPins());
  el.btnLodgingGmap?.addEventListener("click", () => {
    const o = getDistanceOrigin(true);
    closePanels();
    openGoogleMapsPlaces(activeLodgingLiveQuery || "nhà nghỉ", o.lat, o.lng);
  });
  el.btnLodgingGpsLive?.addEventListener("click", async () => {
    const pos = await locateUserGPS({ fly: true });
    if (pos) renderLodgingLiveMode(activeLodgingLiveQuery, { lat: pos.lat, lng: pos.lng, isGps: true });
  });
  document.querySelectorAll("[data-lodging-tab]").forEach((b) => {
    b.addEventListener("click", () => switchLodgingTab(b.dataset.lodgingTab));
  });
  document.querySelectorAll("[data-lg-live-q]").forEach((b) => {
    b.addEventListener("click", () => renderLodgingLiveMode(b.dataset.lgLiveQ));
  });
  el.lodgingSearchInput?.addEventListener("input", renderLodgingList);

  // Google Maps API Key Modal (Cách 1 + Cách 2)
  el.btnOpenGmapsKey?.addEventListener("click", openGmapsKeyModal);
  el.btnGmKeySetup?.addEventListener("click", openGmapsKeyModal);
  el.btnLodgingKey?.addEventListener("click", openGmapsKeyModal);
  el.btnCloseGmapsKey?.addEventListener("click", () => el.gmapsKeyModal?.classList.add("hidden"));
  el.gmapsKeyModal?.addEventListener("click", (ev) => { if (ev.target === el.gmapsKeyModal) el.gmapsKeyModal.classList.add("hidden"); });
  el.chkAutoGmapLive?.addEventListener("change", () => {
    setAutoGmapLivePref(el.chkAutoGmapLive.checked);
    showToast(el.chkAutoGmapLive.checked ? "✅ Đã bật Tự mở Google Maps thật khi tìm Nhà nghỉ / Tạp hóa" : "Đã tắt tự động mở Google Maps");
  });
  el.btnTestGmapsKey?.addEventListener("click", async () => {
    const key = (el.gmapsKeyInput?.value || "").trim();
    if (!key) { if (el.gmapsKeyTestOut) el.gmapsKeyTestOut.textContent = "⚠️ Vui lòng dán API Key trước khi kiểm tra."; return; }
    if (el.gmapsKeyTestOut) el.gmapsKeyTestOut.textContent = "⏳ Đang kiểm tra kết nối Google Places API (New)…";
    const r = await testGooglePlacesApiKey(key, getDistanceOrigin(true));
    if (el.gmapsKeyTestOut) {
      el.gmapsKeyTestOut.innerHTML = r.ok
        ? `✅ <strong>Key hợp lệ!</strong> Lấy được ${r.count} nhà nghỉ thật (VD: <em>${escHtml(r.sampleName)}</em>). Hãy bấm <strong>💾 Lưu &amp; Kích hoạt</strong>.`
        : `❌ <strong>Chưa kết nối được:</strong> ${escHtml(r.error)} (nhớ bật <em>Places API (New)</em> trên Google Cloud).`;
    }
  });
  el.btnSaveGmapsKey?.addEventListener("click", () => {
    const key = saveGoogleApiKey(el.gmapsKeyInput?.value || "");
    syncGmapsKeyModalUi();
    el.gmapsKeyModal?.classList.add("hidden");
    showToast(key ? "✅ Đã kích hoạt Google Places API Key! Mọi lượt tìm giờ lấy 100% từ Google Maps." : "Đã chuyển về chế độ Miễn phí (Google Maps Live).", 3400);
    if (!el.lodgingPanel?.classList.contains("hidden") && activeLodgingTab === "live") {
      renderLodgingLiveMode(activeLodgingLiveQuery);
    }
  });
  el.btnClearGmapsKey?.addEventListener("click", () => {
    clearGoogleApiKey();
    if (gmapsPlacesPinLayer) gmapsPlacesPinLayer.clearLayers();
    syncGmapsKeyModalUi();
    showToast("🗑️ Đã xóa API Key — chuyển về chế độ Miễn phí 100%");
  });
  syncGmapsKeyModalUi();

  el.btnLegacyPanel?.addEventListener("click", openLegacyPanel);
  el.btnCloseLegacy?.addEventListener("click", closePanels);
  el.legacySearchInput?.addEventListener("input", renderLegacyResults);
  document.querySelectorAll("[data-legacy-q]").forEach((b) => {
    b.addEventListener("click", () => {
      if (el.legacySearchInput) el.legacySearchInput.value = b.dataset.legacyQ || "";
      renderLegacyResults();
    });
  });

  el.btnMarinePanel?.addEventListener("click", openMarinePanel);
  el.btnCloseMarine?.addEventListener("click", closePanels);

  el.btnSosPanel?.addEventListener("click", openSosPanel);
  el.btnCloseSos?.addEventListener("click", closePanels);
  el.btnSosShareGps?.addEventListener("click", shareEmergencyGps);

  el.btnPassportPanel?.addEventListener("click", openPassportPanel);
  el.btnClosePassport?.addEventListener("click", closePanels);
  el.passportNameInput?.addEventListener("input", () => {
    const d = loadPassportState();
    d.holderName = el.passportNameInput.value.trim() || "Du khách Yêu Miền Tây";
    savePassportState(d);
  });
  el.btnExportPassport?.addEventListener("click", () => {
    const png = exportPassportPngDataUrl();
    const a = document.createElement("a");
    a.href = png;
    a.download = `ho-chieu-ca-mau-${new Date().toISOString().slice(0, 10)}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast("🃏 Đã tải Thẻ Hộ Chiếu Du Lịch Cực Nam PNG HD (1080×1350)!", 3000);
  });

  el.btnQrShare?.addEventListener("click", () => openQrModalFor("center"));
  el.btnCloseQrModal?.addEventListener("click", closeQrModal);
  el.qrModal?.addEventListener("click", (ev) => { if (ev.target === el.qrModal) closeQrModal(); });
  el.btnQrModeCenter?.addEventListener("click", () => openQrModalFor("center"));
  el.btnQrModeTour?.addEventListener("click", () => openQrModalFor("tour"));
  el.btnQrCopyUrl?.addEventListener("click", () => copyText(currentQrState.url, "🔗 Đã sao chép link từ mã QR!"));
  el.btnQrDownloadPng?.addEventListener("click", () => {
    if (!currentQrState.url) return;
    const png = renderQrCardPngDataUrl(currentQrState.url, currentQrState.title, currentQrState.sub);
    const a = document.createElement("a");
    a.href = png;
    a.download = `qr-camau-${Date.now().toString(36)}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast("⬇ Đã tải ảnh mã QR chia sẻ PNG!");
  });

  el.swipeWaybackBar?.querySelectorAll("[data-wb-year]")?.forEach((b) => {
    b.addEventListener("click", () => openHistoricalWaybackCompare(b.dataset.wbYear, null));
  });
  el.swipeWaybackBar?.querySelectorAll("[data-wb-spot]")?.forEach((b) => {
    b.addEventListener("click", () => {
      const spot = WAYBACK_HOTSPOTS.find((w) => w.id === b.dataset.wbSpot);
      if (spot) openHistoricalWaybackCompare(spot.compareId, spot);
    });
  });

  initV17ResizablePanels();
  el.btnDetailAddToTour?.addEventListener("click", () => {
    if (!currentDetailPlace) return;
    addPlaceToTourDraft(currentDetailPlace, false);
  });
  el.btnDetailAddPhoto?.addEventListener("click", () => {
    if (!currentDetailPlace) return;
    triggerTourPhotoUpload(currentDetailPlace);
  });
  el.detailCoverWrap?.addEventListener("click", () => {
    if (currentDetailPlace) openPlaceCinema(currentDetailPlace);
  });
  el.btnTourPoster?.addEventListener("click", exportCurrentTourPoster);
  el.btnTourPosterFromVault?.addEventListener("click", exportCurrentTourPoster);
  el.btnTourAddPhoto?.addEventListener("click", () => {
    const tour = ensureTourDraft();
    const target = currentDetailPlace || tour.stops[0] || { name: "Tỉnh Cà Mau", lat: getCurrentCenter().lat, lng: getCurrentCenter().lng };
    triggerTourPhotoUpload(target);
  });
  el.btnTourSlideshow?.addEventListener("click", () => openTourAlbumCinema(ensureTourDraft(), true));
  el.btnTourPhotoMap?.addEventListener("click", () => togglePhotoMapLayer());
  el.btnTourPhotoExport?.addEventListener("click", exportTourPhotosBackup);
  el.btnTourPhotoImport?.addEventListener("click", () => el.tourPhotoImportInput?.click());
  el.tourPhotoFileInput?.addEventListener("change", handleTourPhotoFileSelect);
  el.tourPhotoImportInput?.addEventListener("change", handleTourPhotoImportFile);
  document.querySelectorAll("[data-tp-filter]").forEach((b) => {
    b.addEventListener("click", () => {
      state.tourPhotoFilter = b.dataset.tpFilter || "all";
      document.querySelectorAll("[data-tp-filter]").forEach((x) => x.classList.toggle("active", x === b));
      renderTourPhotosPane();
    });
  });
  el.btnCloseCinema?.addEventListener("click", closeTourCinema);
  el.btnCinemaPrev?.addEventListener("click", () => stepCinema(-1));
  el.btnCinemaNext?.addEventListener("click", () => stepCinema(1));
  el.btnCinemaSlide?.addEventListener("click", toggleCinemaSlideshow);
  el.btnCinemaZoom?.addEventListener("click", () => {
    state.cinemaZoomed = !state.cinemaZoomed;
    el.cinemaImg?.classList.toggle("is-zoomed", state.cinemaZoomed);
    if (el.btnCinemaZoom) el.btnCinemaZoom.textContent = state.cinemaZoomed ? "🔍 1x" : "🔍 2x";
  });
  el.btnCinemaNav?.addEventListener("click", () => {
    const item = state.cinemaItems[state.cinemaIdx];
    if (!item || !Number.isFinite(item.lat)) return;
    closeTourCinema();
    navigateDirectlyTo({ name: item.title, lat: item.lat, lng: item.lng });
  });
  el.btnCinemaSv?.addEventListener("click", () => {
    const item = state.cinemaItems[state.cinemaIdx];
    if (!item || !Number.isFinite(item.lat)) return;
    closeTourCinema();
    openStreetViewAt(item.lat, item.lng, item.title);
  });
  el.btnCinemaDelete?.addEventListener("click", deleteCurrentCinemaPhoto);
  el.tourCinemaModal?.addEventListener("click", (ev) => {
    if (ev.target === el.tourCinemaModal) closeTourCinema();
  });
  // Hỗ trợ vuốt trái/phải đổi ảnh trên điện thoại trong Cinema
  let cinTouchX = 0;
  el.cinemaStage?.addEventListener("touchstart", (ev) => { cinTouchX = ev.touches?.[0]?.clientX || 0; }, { passive: true });
  el.cinemaStage?.addEventListener("touchend", (ev) => {
    const dx = (ev.changedTouches?.[0]?.clientX || 0) - cinTouchX;
    if (Math.abs(dx) > 48 && state.cinemaItems.length > 1) stepCinema(dx < 0 ? 1 : -1);
  }, { passive: true });

  el.btnMeasure.addEventListener("click", () => toggleMeasure());
  el.btnExitMeasure.addEventListener("click", () => toggleMeasure(false));
  document.querySelectorAll("#measureBar .seg-btn").forEach((btn) => btn.addEventListener("click", () => setMeasureMode(btn.dataset.mode)));
  el.btnUndoMeasure.addEventListener("click", () => { state.measurePoints.pop(); redrawMeasure(); });
  el.btnClearMeasure.addEventListener("click", clearMeasurePoints);
  el.btnSaveShape.addEventListener("click", openSaveShapeModal);
  el.btnExportGeoQuick.addEventListener("click", () => downloadGeoJson(true));
  el.btnCancelShape.addEventListener("click", () => el.shapeModal.classList.add("hidden"));
  el.btnConfirmSaveShape.addEventListener("click", confirmSaveShape);
  el.shapeNameInput.addEventListener("keydown", (ev) => { if (ev.key === "Enter") confirmSaveShape(); });
  document.querySelectorAll(".radius-opt").forEach((btn) => btn.addEventListener("click", () => { document.querySelectorAll(".radius-opt").forEach((b) => b.classList.remove("active")); btn.classList.add("active"); state.radiusKm = Number(btn.dataset.km); drawRadiusAt(state.radiusCenter || map.getCenter()); }));
  el.btnClearRadius.addEventListener("click", clearRadiusRings);

  el.btnPinCenter.addEventListener("click", () => openPinModal("add"));
  el.btnCancelPin.addEventListener("click", closePinModal);
  document.querySelectorAll("[data-pin-tab]").forEach((btn) => btn.addEventListener("click", () => switchPinTab(btn.dataset.pinTab)));
  el.btnSavePin.addEventListener("click", saveCurrentPin);
  el.pinNameInput.addEventListener("keydown", (ev) => { if (ev.key === "Enter") saveCurrentPin(); });
  el.btnCopyModalDMS.addEventListener("click", () => { if (pendingPinCoords) copyText(`${pendingPinCoords.lat.toFixed(5)}, ${pendingPinCoords.lng.toFixed(5)} (${formatDMS(pendingPinCoords.lat, pendingPinCoords.lng)})`, "Đã sao chép tọa độ & DMS"); });
  el.btnDownloadGeoJson.addEventListener("click", () => downloadGeoJson(false));
  el.btnCopyJson.addEventListener("click", () => copyText(el.pinJsonArea.value, "Đã sao chép JSON"));
  el.btnImportJson.addEventListener("click", importPinsFromJson);

  el.btnCopyCenterCoord.addEventListener("click", () => { const c = getCurrentCenter(); copyText(`${c.lat.toFixed(5)}, ${c.lng.toFixed(5)} (${formatDMS(c.lat, c.lng)})`, `Đã chép: ${c.lat.toFixed(4)}, ${c.lng.toFixed(4)}`); });
  el.btnCopyDetailCoord.addEventListener("click", () => { if (currentDetailPlace) copyText(`${currentDetailPlace.lat.toFixed(5)}, ${currentDetailPlace.lng.toFixed(5)} (${formatDMS(currentDetailPlace.lat, currentDetailPlace.lng)})`, "Đã sao chép tọa độ"); });
  el.btnCleanView.addEventListener("click", () => toggleCleanView(true));
  el.btnRestoreHud.addEventListener("click", () => toggleCleanView(false));
  el.btnCloseDetail.addEventListener("click", () => el.detailCard.classList.add("hidden"));
  el.btnDetailNext.addEventListener("click", () => { const idx = LANDMARKS.findIndex((l) => l.id === state.activeLandmarkId); focusPlace(LANDMARKS[(idx + 1 + LANDMARKS.length) % LANDMARKS.length], true); });

  document.querySelectorAll("[data-ahl-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.areaExploreFilter = btn.dataset.ahlFilter || "all";
      renderAreaHighlightsBar();
    });
  });
  el.btnAreaHighlightsPin?.addEventListener("click", () => {
    state.areaExplorePinned = !state.areaExplorePinned;
    renderAreaHighlightsBar();
    showToast(state.areaExplorePinned ? `Đã ghim Du lịch & Công trình gần ${state.areaExploreName} lên bản đồ` : "Đã ẩn ghim khu vực");
  });
  el.btnCloseAreaHighlights?.addEventListener("click", closeAreaHighlights);
  el.btnStreetView?.addEventListener("click", () => {
    if (state.svActive) { closeStreetView(); return; }
    const target = (!el.detailCard.classList.contains("hidden") && currentDetailPlace)
      ? currentDetailPlace
      : getCurrentCenter();
    openStreetViewAt(target.lat, target.lng, target.name || "");
  });
  el.btnFlightSim?.addEventListener("click", () => {
    if (state.flightHudOpen) closeFlightSimHud(true);
    else openFlightSimHud({ autoPlay: true, altMeters: state.flightAltMeters || 350, pitch: state.flightPitch ?? 28 });
  });
  el.btnOpenFlightFrom3D?.addEventListener("click", () => {
    if (state.flightHudOpen) closeFlightSimHud(true);
    else openFlightSimHud({ autoPlay: false, altMeters: globe3D.getAltitudeMeters(), pitch: 28 });
  });
  el.btnCloseFlight?.addEventListener("click", () => closeFlightSimHud(true));
  document.querySelectorAll("[data-fl-alt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const alt = Number(btn.dataset.flAlt);
      setFlightAltUnit(alt >= 1000 ? "km" : "m");
      globe3D.setAltitudeMeters(alt, { duration: 550 });
      updateFlightHudReadouts({ altMeters: alt });
      syncFlightAltInput(alt, true);
    });
  });
  document.querySelectorAll("[data-fl-unit]").forEach((btn) => {
    btn.addEventListener("click", () => setFlightAltUnit(btn.dataset.flUnit));
  });
  el.btnFlAltApply?.addEventListener("click", applyFlightAltFromInput);
  el.flAltInput?.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") { ev.preventDefault(); applyFlightAltFromInput(); }
  });
  el.flAltSlider?.addEventListener("input", () => {
    const alt = logSliderToAlt(el.flAltSlider.value);
    globe3D.setAltitudeMeters(alt, { instant: true });
    state.flightAltMeters = alt;
    if (el.flAltVal) el.flAltVal.textContent = formatFlightAlt(alt);
    syncFlightAltInput(alt, true);
  });
  el.btnFlAltDown?.addEventListener("click", () => {
    const step = state.flightAltUnit === "km" ? 250 : 50;
    const cur = globe3D.getAltitudeMeters() || state.flightAltMeters || 350;
    const next = Math.max(FLIGHT_ALT_MIN, Math.round(cur > 1000 ? cur * 0.72 : cur - step));
    globe3D.setAltitudeMeters(next, { duration: 380 });
    updateFlightHudReadouts({ altMeters: next });
    syncFlightAltInput(next, true);
  });
  el.btnFlAltUp?.addEventListener("click", () => {
    const step = state.flightAltUnit === "km" ? 500 : 100;
    const cur = globe3D.getAltitudeMeters() || state.flightAltMeters || 350;
    const next = Math.min(FLIGHT_ALT_MAX, Math.round(cur >= 1000 ? cur * 1.4 : cur + step));
    globe3D.setAltitudeMeters(next, { duration: 380 });
    updateFlightHudReadouts({ altMeters: next });
    syncFlightAltInput(next, true);
  });
  document.querySelectorAll("[data-fl-pitch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pitch = Number(btn.dataset.flPitch);
      globe3D.setCameraView({ pitch, duration: 480 });
      updateFlightHudReadouts({ pitch });
    });
  });
  document.querySelectorAll("[data-fl-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.flMode;
      state.flightMode = mode;
      document.querySelectorAll("[data-fl-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      const flightPts = state.tourDraft?.stops?.length >= 2 ? state.tourDraft.stops : LANDMARKS.slice(1);
      globe3D.setFlightMode(mode, flightPts);
      if (!state.flightRunning) {
        globe3D.startFlightSim({ mode, speedMult: state.flightSpeedMult, tourPoints: flightPts });
      }
      showToast(mode === "glide" ? "✈️ Bay lướt thẳng tự do" : mode === "scan" ? "🛸 Bay quét tròn khảo sát khu vực từ trên cao" : "🗺️ Bay xuyên Cà Mau đa độ cao tự động");
    });
  });
  el.btnFlPlayToggle?.addEventListener("click", () => {
    if (state.flightRunning) {
      globe3D.stopFlightSim(true);
    } else {
      const flightPts = state.tourDraft?.stops?.length >= 2 ? state.tourDraft.stops : LANDMARKS.slice(1);
      globe3D.startFlightSim({ mode: state.flightMode, speedMult: state.flightSpeedMult, tourPoints: flightPts });
    }
  });
  el.btnFlSteerLeft?.addEventListener("click", () => globe3D.steerFlight(-30));
  el.btnFlSteerRight?.addEventListener("click", () => globe3D.steerFlight(30));
  el.btnFlNorth?.addEventListener("click", () => globe3D.resetNorth());
  el.btnFlSpeed?.addEventListener("click", () => {
    const steps = [0.5, 1, 2, 4];
    const next = steps[(steps.indexOf(state.flightSpeedMult) + 1) % steps.length];
    state.flightSpeedMult = next;
    globe3D.setFlightSpeed(next);
    el.btnFlSpeed.textContent = `⚡ ${next}x`;
  });
  el.btnDetailStreetView?.addEventListener("click", () => {
    if (!currentDetailPlace) return;
    openStreetViewAt(currentDetailPlace.lat, currentDetailPlace.lng, currentDetailPlace.name);
  });
  el.btnActStreetView?.addEventListener("click", () => {
    if (!state.actionSheetCoords) return;
    const { lat, lng } = state.actionSheetCoords;
    openStreetViewAt(lat, lng, state.actionSheetAddr || "");
  });
  el.btnSvSplitToggle?.addEventListener("click", () => setStreetViewSplit(!state.svSplit));
  el.btnSvNavTo?.addEventListener("click", () => {
    if (!state.svTarget) return;
    const t = { ...state.svTarget };
    closeStreetView();
    navigateDirectlyTo(t);
  });
  el.btnCloseSv?.addEventListener("click", closeStreetView);
  el.btnSvCompareYear?.addEventListener("click", () => {
    const list = state.svTimeline || [];
    if (list.length < 2) return;
    const newest = list[0];
    const oldest = list[list.length - 1];
    const target = state.svSelectedPano?.panoid === oldest.panoid ? newest : oldest;
    selectStreetViewEntry(target, true);
  });
  el.streetViewFrame?.addEventListener("load", () => {
    if (state.svActive) el.svLoadingMask?.classList.add("hidden");
  });
  el.btnPoiGoogleMaps?.addEventListener("click", () => {
    const activeId = state.activePoiLayers.includes("grocery")
      ? "grocery"
      : state.activePoiLayers[state.activePoiLayers.length - 1] || "grocery";
    const cfg = getPoiLayer(activeId);
    const q = cfg.gmQuery || cfg.short;
    const o = getDistanceOrigin(true);
    openGoogleMapsPlaces(q, o.lat, o.lng);
  });
  renderGmCategoryBar();
  el.btnGmMyLocation?.addEventListener("click", async () => {
    const pos = await locateUserGPS({ fly: false });
    if (pos) openGoogleMapsPlaces(state.gmQuery || "tạp hóa", pos.lat, pos.lng);
  });
  el.btnGmSplitToggle?.addEventListener("click", () => setGmapSplit(!state.gmSplit));
  el.btnCloseGm?.addEventListener("click", closeGoogleMapsPlaces);
  el.gmapPlacesFrame?.addEventListener("load", () => {
    if (state.gmActive) el.gmLoadingMask?.classList.add("hidden");
  });
  el.areaHighlightsTitle?.addEventListener("click", () => {
    if (state.areaExploreUnit) selectAdminUnit(state.areaExploreUnit, state.areaExploreCenter);
  });
  el.btnTrafficStats?.addEventListener("click", () => openTrafficStatsModal(false));
  el.btnCloseTrafficModal?.addEventListener("click", closeTrafficStatsModal);
  el.btnRefreshTraffic?.addEventListener("click", () => loadTrafficModalData(true));
  el.trafficModal?.addEventListener("click", (ev) => {
    if (ev.target === el.trafficModal) closeTrafficStatsModal();
  });

  window.addEventListener("keydown", (ev) => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(ev.target.tagName)) return;
    if (ev.key === "Escape") {
      closePanels(); closePinModal(); closeMapActionSheet(); stopPickOnMapForCrm(); stopZoneDrawing(); closeAreaHighlights(); closeStreetView(); closeGoogleMapsPlaces(); closeTrafficStatsModal(); closeTourCinema(); closeTourCompleteModal(); closeWelcomeModal(true); closeQrModal();
      if (state.flightHudOpen) closeFlightSimHud(false);
      el.shapeModal.classList.add("hidden"); el.checkinModal.classList.add("hidden");
      el.zoneModal.classList.add("hidden"); el.pinLockModal.classList.add("hidden"); el.photoViewerModal.classList.add("hidden");
      if (state.cleanView) toggleCleanView(false);
    } else if (ev.key === " ") { ev.preventDefault(); if (state.tourActive) stopTour(true); else startTour(); }
  });
}

async function initTrafficAnalytics() {
  try {
    const res = await trackVisit();
    if (el.trafficBadge && Number.isFinite(res?.total)) {
      el.trafficBadge.textContent = formatCompactCount(res.total);
    }
  } catch {}
}

function openTrafficStatsModal(force = false) {
  closePanels();
  el.trafficModal?.classList.remove("hidden");
  el.btnTrafficStats?.classList.add("active");
  loadTrafficModalData(force);
}

function closeTrafficStatsModal() {
  el.trafficModal?.classList.add("hidden");
  el.btnTrafficStats?.classList.remove("active");
}

async function loadTrafficModalData(force = false) {
  if (!el.trafficModal) return;
  if (el.trafficStatusMeta) el.trafficStatusMeta.textContent = "Đang đồng bộ số liệu thời gian thực…";
  try {
    const r = await fetchTrafficReport(7, force);
    if (el.trafficBadge) el.trafficBadge.textContent = formatCompactCount(r.total);
    if (el.trKpiTotal) el.trKpiTotal.textContent = r.total.toLocaleString("vi-VN");
    if (el.trKpiToday) el.trKpiToday.textContent = r.today.toLocaleString("vi-VN");
    if (el.trKpiUnique) el.trKpiUnique.textContent = r.unique.toLocaleString("vi-VN");
    const hasDev = r.mobile + r.desktop > 0;
    if (el.trKpiMobile) el.trKpiMobile.textContent = hasDev ? `${r.mobilePct}%` : "—";
    if (el.trPeriodSum) el.trPeriodSum.textContent = `${r.periodTotal.toLocaleString("vi-VN")} lượt`;

    if (el.trafficBars7d) {
      const maxVal = Math.max(1, ...r.days.map((d) => d.value));
      el.trafficBars7d.innerHTML = r.days.map((d) => {
        const pct = Math.max(8, Math.round((d.value / maxVal) * 100));
        return `<div class="tr-bar-col${d.isToday ? " today" : ""}" title="${d.iso}: ${d.value} lượt">
          <span class="tr-bar-num">${d.value}</span>
          <div class="tr-bar-fill" style="height:${pct}%"></div>
          <span class="tr-bar-day">${d.label}</span>
        </div>`;
      }).join("");
    }

    if (el.trMyRegion) {
      el.trMyRegion.textContent = r.myRegion
        ? `Bạn: ${r.myRegion.label}`
        : "Ẩn / Chưa xác định";
    }
    if (el.trafficProvList) {
      const nonZero = r.provinces.filter((p) => p.value > 0);
      const showList = nonZero.length ? nonZero.slice(0, 6) : r.provinces.slice(0, 5);
      const maxProv = Math.max(1, ...showList.map((p) => p.value));
      el.trafficProvList.innerHTML = showList.map((p) => {
        const pctBar = p.value > 0 ? Math.max(8, Math.round((p.value / maxProv) * 100)) : 0;
        const isMe = r.myRegion && r.myRegion.id === p.id;
        return `<div class="tr-feat-row${isMe ? " is-me" : ""}">
          <div class="tr-feat-top">
            <span>${p.icon} ${escHtml(p.label)}${isMe ? ' <em class="tr-me-tag">Bạn</em>' : ""}</span>
            <strong>${p.value.toLocaleString("vi-VN")}${p.pct > 0 ? ` (${p.pct}%)` : ""}</strong>
          </div>
          <div class="tr-feat-track"><div class="tr-feat-bar tr-prov-bar" style="width:${pctBar}%"></div></div>
        </div>`;
      }).join("");
    }

    if (el.trafficFeatList) {
      const maxFeat = Math.max(1, ...r.features.map((f) => f.value));
      el.trafficFeatList.innerHTML = r.features.map((f) => {
        const pct = f.value > 0 ? Math.max(8, Math.round((f.value / maxFeat) * 100)) : 0;
        return `<div class="tr-feat-row">
          <div class="tr-feat-top">
            <span>${f.icon} ${escHtml(f.label)}</span>
            <strong>${f.value.toLocaleString("vi-VN")}</strong>
          </div>
          <div class="tr-feat-track"><div class="tr-feat-bar" style="width:${pct}%"></div></div>
        </div>`;
      }).join("");
    }

    if (el.trafficStatusMeta) {
      const timeStr = r.updatedAt.toLocaleTimeString("vi-VN");
      el.trafficStatusMeta.textContent = r.isPreview
        ? `Chế độ xem thử (không cộng lượt ảo) · Đọc số liệu thật lúc ${timeStr}`
        : `Số liệu trực tiếp lúc ${timeStr} · Hôm qua: ${r.yesterday.toLocaleString("vi-VN")} lượt · Đếm ẩn danh không cookie.`;
    }
  } catch {
    if (el.trafficStatusMeta) el.trafficStatusMeta.textContent = "Không tải được số liệu lúc này (vui lòng kiểm tra kết nối mạng).";
  }
}

function initAdaptivePhoneLayout() {
  const root = document.documentElement;
  const syncMetrics = () => {
    const vv = window.visualViewport;
    const isMobileViewport = window.innerWidth < 768;
    const isNormalScale = !vv || !vv.scale || Math.abs(vv.scale - 1) < 0.05;
    if (isMobileViewport && isNormalScale && vv && vv.height > 200) {
      root.style.setProperty("--app-h", `${Math.round(vv.height)}px`);
    } else {
      root.style.setProperty("--app-h", "100dvh");
    }
    const topEl = document.getElementById("topHud");
    if (topEl) {
      const r = topEl.getBoundingClientRect();
      if (r.height > 20) root.style.setProperty("--top-h", `${Math.round(r.bottom)}px`);
    }
    if (el.bottomDock) {
      const hidden = getComputedStyle(el.bottomDock).display === "none";
      const h = hidden ? 12 : Math.round(el.bottomDock.getBoundingClientRect().height);
      root.style.setProperty("--dock-h", `${Math.max(12, h)}px`);
    }
  };
  syncMetrics();
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => requestAnimationFrame(syncMetrics));
    const topEl = document.getElementById("topHud");
    if (topEl) ro.observe(topEl);
    if (el.bottomDock) ro.observe(el.bottomDock);
  }
  window.addEventListener("resize", syncMetrics, { passive: true });
  window.addEventListener("orientationchange", () => setTimeout(syncMetrics, 180), { passive: true });
  window.visualViewport?.addEventListener("resize", syncMetrics, { passive: true });
}

/* ---------- KHO ẢNH TOUR DU LỊCH PRO (v16.0) ---------- */
async function initTourPhotoVault() {
  state.tourPhotos = await getAllTourPhotos();
  updateTourTabBadges();
  renderTourPresets();
  if (state.tourTab === "photos") renderTourPhotosPane();
  if (state.tourPhotoMapOn) renderPhotoMapLayer();
}

function renderDetailCoverPhoto(place) {
  if (!el.detailCoverWrap || !el.detailCoverImg) return;
  if (!place || !Number.isFinite(place.lat) || !Number.isFinite(place.lng)) {
    el.detailCoverWrap.classList.add("hidden");
    return;
  }
  const cov = getPlaceCoverPhoto(place, state.tourPhotos);
  if (!cov.url) {
    el.detailCoverWrap.classList.add("hidden");
    return;
  }
  el.detailCoverImg.src = cov.url;
  el.detailCoverImg.alt = place.name || "Ảnh địa điểm";
  if (el.detailCoverBadge) el.detailCoverBadge.textContent = cov.credit || "🖼️ Xem ảnh";
  el.detailCoverWrap.classList.remove("hidden");

  // Tải lười ảnh Wikipedia nếu đang là ảnh vệ tinh và địa danh có bài Wiki
  if (cov.source === "satellite") {
    const targetId = place.id;
    fetchWikiLandmarkMedia(place).then((wiki) => {
      if (!wiki?.thumb || currentDetailPlace?.id !== targetId) return;
      el.detailCoverImg.src = wiki.thumb;
      if (el.detailCoverBadge) el.detailCoverBadge.textContent = `Wikipedia · ${wiki.title}`;
    }).catch(() => {});
  }
}

function triggerTourPhotoUpload(place = null) {
  state.tourPhotoUploadTarget = place;
  if (el.tourPhotoFileInput) {
    el.tourPhotoFileInput.value = "";
    el.tourPhotoFileInput.click();
  }
}

async function handleTourPhotoFileSelect(ev) {
  const files = [...(ev.target?.files || [])];
  if (!files.length) return;
  const target = state.tourPhotoUploadTarget || currentDetailPlace || ensureTourDraft().stops[0] || {
    name: "Tỉnh Cà Mau",
    lat: getCurrentCenter().lat,
    lng: getCurrentCenter().lng
  };
  const lat = Number(target.lat) || getCurrentCenter().lat;
  const lng = Number(target.lng) || getCurrentCenter().lng;
  const unit = findMergedUnitAt(lat, lng);
  const ward = target.ward || unit?.name || "Tỉnh Cà Mau";
  const placeName = target.shortName || target.name || "Điểm du lịch Cà Mau";
  const placeKey = makePlacePhotoKey(target);
  const watermark = el.chkTourPhotoWm ? Boolean(el.chkTourPhotoWm.checked) : true;
  const tourId = state.tourDraft?.id || "";

  showToast(`⏳ Đang nén & đóng dấu ${files.length} ảnh…`);
  let savedCnt = 0;
  for (const f of files.slice(0, 12)) {
    try {
      const processed = await processTourPhotoFile(f, { placeName, ward, lat, lng, watermark });
      await saveTourPhotoRecord({
        id: `tph_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        placeKey,
        placeName,
        ward,
        tourId,
        lat,
        lng,
        note: target.note || "",
        createdAt: Date.now(),
        dataUrl: processed.dataUrl
      });
      savedCnt++;
    } catch {}
  }
  state.tourPhotos = await getAllTourPhotos();
  updateTourTabBadges();
  renderTourPresets();
  renderTourBuilder();
  renderTourPhotosPane();
  if (currentDetailPlace) renderDetailCoverPhoto(currentDetailPlace);
  if (state.tourPhotoMapOn) renderPhotoMapLayer();
  showToast(savedCnt > 0 ? `📷 Đã lưu ${savedCnt} ảnh vào Kho Ảnh Tour (${placeName})!` : "Không thể xử lý ảnh vừa chọn");
}

function buildCombinedPhotoItems(filter = state.tourPhotoFilter) {
  const tour = ensureTourDraft();
  const userItems = state.tourPhotos.map((p) => ({
    id: p.id,
    isUser: true,
    url: p.dataUrl,
    title: p.placeName,
    sub: `${p.ward || "Tỉnh Cà Mau"} · ${new Date(p.createdAt).toLocaleString("vi-VN")}`,
    sourceLabel: "📷 Ảnh check-in",
    lat: p.lat,
    lng: p.lng
  }));
  const tourStopItems = (tour.stops || []).map((st, idx) => {
    const cov = getPlaceCoverPhoto(st, []);
    return {
      id: `stop_${idx}_${st.id}`,
      isUser: false,
      url: cov.url,
      title: `${idx + 1}. ${st.shortName || st.name}`,
      sub: `${st.ward || "Tỉnh Cà Mau"}${st.note ? ` · ${st.note}` : ""}`,
      sourceLabel: cov.source === "satellite" ? "🛰️ Vệ tinh HD" : "🌍 Ảnh địa danh",
      lat: st.lat,
      lng: st.lng
    };
  });
  if (filter === "user") return userItems;
  if (filter === "tour") return tourStopItems;
  return [...userItems, ...tourStopItems];
}

function renderTourPhotosPane() {
  if (!el.tourPhotoGrid) return;
  const bytes = estimatePhotosBytes(state.tourPhotos);
  const mb = (bytes / 1048576).toFixed(1);
  if (el.tourPhotoStatsLine) {
    el.tourPhotoStatsLine.textContent = `${state.tourPhotos.length} ảnh của bạn · ${mb} MB`;
  }
  const items = buildCombinedPhotoItems(state.tourPhotoFilter);
  el.tourPhotoGrid.innerHTML = "";
  if (!items.length) {
    el.tourPhotoGrid.innerHTML = `<div class="tour-empty-hint" style="grid-column:1/-1">Chưa có ảnh nào trong mục này.<br/>Bấm <strong>📷 + Chụp/Tải ảnh</strong> để lưu khoảnh khắc hành trình kèm dấu GPS!</div>`;
    return;
  }
  const frag = document.createDocumentFragment();
  items.forEach((it, idx) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = `tour-photo-tile${it.isUser ? " is-user" : ""}`;
    tile.innerHTML = `
      <img src="${it.url}" alt="${escHtml(it.title)}" loading="lazy" />
      <span class="tp-tag">${it.isUser ? "📷" : "🌍"}</span>
      <span class="tp-lbl">${escHtml(it.title)}</span>
    `;
    tile.addEventListener("click", () => openTourCinema(items, idx, false));
    frag.appendChild(tile);
  });
  el.tourPhotoGrid.appendChild(frag);
}

function openPlaceCinema(place) {
  if (!place) return;
  const pKey = makePlacePhotoKey(place);
  const userPics = state.tourPhotos
    .filter((p) => p.placeKey === pKey)
    .map((p) => ({
      id: p.id,
      isUser: true,
      url: p.dataUrl,
      title: p.placeName,
      sub: `${p.ward || "Tỉnh Cà Mau"} · ${new Date(p.createdAt).toLocaleString("vi-VN")}`,
      sourceLabel: "📷 Ảnh check-in",
      lat: p.lat,
      lng: p.lng
    }));
  const curatedList = getCuratedPhotosForPlace(place);
  const items = [...userPics];
  if (curatedList.length) {
    curatedList.forEach((cp, idx) => {
      items.push({
        id: `cov_${pKey}_${idx}`,
        isUser: false,
        url: cp.url,
        title: place.shortName || place.name,
        sub: `${place.ward || findMergedUnitAt(place.lat, place.lng)?.name || "Tỉnh Cà Mau"}${place.desc ? ` · ${place.desc.slice(0, 90)}` : ""}`,
        sourceLabel: cp.credit || "🌍 Ảnh địa danh",
        lat: place.lat,
        lng: place.lng
      });
    });
  } else {
    const cov = getPlaceCoverPhoto(place, []);
    items.push({
      id: `cov_${pKey}`,
      isUser: false,
      url: cov.url,
      title: place.shortName || place.name,
      sub: `${place.ward || findMergedUnitAt(place.lat, place.lng)?.name || "Tỉnh Cà Mau"}${place.desc ? ` · ${place.desc.slice(0, 90)}` : ""}`,
      sourceLabel: cov.credit || "🌍 Ảnh địa danh",
      lat: place.lat,
      lng: place.lng
    });
  }
  // Thêm ảnh vệ tinh HD góc nhìn trên cao làm slide bổ sung nếu ảnh chính là ảnh thật
  if (curatedList.length) {
    items.push({
      id: `sat_${pKey}`,
      isUser: false,
      url: buildSatellitePreviewUrl(place.lat, place.lng, 16, false),
      title: `${place.shortName || place.name} (Góc Vệ tinh)`,
      sub: `${place.lat.toFixed(5)}°N, ${place.lng.toFixed(5)}°E`,
      sourceLabel: "🛰️ Vệ tinh HD",
      lat: place.lat,
      lng: place.lng
    });
  }
  openTourCinema(items, 0, false);
}

function openTourAlbumCinema(tour, autoSlide = false) {
  const stops = tour?.stops || [];
  const stopKeys = new Set(stops.map((s) => makePlacePhotoKey(s)));
  const items = [];
  state.tourPhotos
    .filter((p) => p.tourId === tour?.id || stopKeys.has(p.placeKey))
    .forEach((p) => {
      items.push({
        id: p.id,
        isUser: true,
        url: p.dataUrl,
        title: p.placeName,
        sub: `${p.ward || "Tỉnh Cà Mau"} · ${new Date(p.createdAt).toLocaleString("vi-VN")}`,
        sourceLabel: "📷 Ảnh check-in",
        lat: p.lat,
        lng: p.lng
      });
    });
  stops.forEach((st, i) => {
    const curatedList = getCuratedPhotosForPlace(st);
    if (curatedList.length) {
      curatedList.forEach((cp, j) => {
        items.push({
          id: `alb_${i}_${j}_${st.id}`,
          isUser: false,
          url: cp.url,
          title: `${i + 1}. ${st.shortName || st.name}`,
          sub: `${st.ward || "Tỉnh Cà Mau"}${st.note ? ` · ${st.note}` : ""}`,
          sourceLabel: cp.credit || "🌍 Ảnh địa danh",
          lat: st.lat,
          lng: st.lng
        });
      });
    } else {
      const cov = getPlaceCoverPhoto(st, []);
      items.push({
        id: `alb_${i}_${st.id}`,
        isUser: false,
        url: cov.url,
        title: `${i + 1}. ${st.shortName || st.name}`,
        sub: `${st.ward || "Tỉnh Cà Mau"}${st.note ? ` · ${st.note}` : ""}`,
        sourceLabel: cov.credit || "🌍 Ảnh địa danh",
        lat: st.lat,
        lng: st.lng
      });
    }
  });
  if (!items.length) {
    showToast("Chưa có ảnh nào trong Tour này");
    return;
  }
  openTourCinema(items, 0, autoSlide);
}

function openTourCinema(items, startIdx = 0, autoSlide = false) {
  if (!items?.length || !el.tourCinemaModal) return;
  state.cinemaItems = items;
  state.cinemaIdx = Math.max(0, Math.min(items.length - 1, startIdx));
  state.cinemaZoomed = false;
  clearInterval(state.cinemaTimer);
  state.cinemaTimer = null;
  el.cinemaImg?.classList.remove("is-zoomed");
  if (el.btnCinemaZoom) el.btnCinemaZoom.textContent = "🔍 2x";
  el.tourCinemaModal.classList.remove("hidden");
  renderCinemaSlide();
  if (autoSlide && items.length > 1) toggleCinemaSlideshow();
}

function renderCinemaSlide() {
  const items = state.cinemaItems || [];
  const cur = items[state.cinemaIdx];
  if (!cur) return;
  if (el.cinemaCounter) el.cinemaCounter.textContent = `${state.cinemaIdx + 1} / ${items.length}`;
  if (el.cinemaSourceBadge) el.cinemaSourceBadge.textContent = cur.sourceLabel || "🖼️ Ảnh";
  if (el.cinemaImg) {
    el.cinemaImg.src = cur.url;
    el.cinemaImg.alt = cur.title || "Ảnh du lịch Cà Mau";
  }
  if (el.cinemaTitle) el.cinemaTitle.textContent = cur.title || "Cà Mau";
  if (el.cinemaSub) el.cinemaSub.textContent = cur.sub || "";
  if (el.btnCinemaDownload) {
    el.btnCinemaDownload.href = cur.url;
    el.btnCinemaDownload.download = `${normalizeVi(cur.title || "camau-photo").replace(/\s+/g, "-")}.jpg`;
  }
  el.btnCinemaDelete?.classList.toggle("hidden", !cur.isUser);
  const hasCoord = Number.isFinite(cur.lat) && Number.isFinite(cur.lng);
  el.btnCinemaNav?.classList.toggle("hidden", !hasCoord);
  el.btnCinemaSv?.classList.toggle("hidden", !hasCoord);
  el.btnCinemaPrev?.classList.toggle("hidden", items.length <= 1);
  el.btnCinemaNext?.classList.toggle("hidden", items.length <= 1);
  if (el.btnCinemaSlide) {
    el.btnCinemaSlide.textContent = state.cinemaTimer ? "⏸ Dừng" : "▶ Slideshow";
    el.btnCinemaSlide.classList.toggle("hidden", items.length <= 1);
  }
}

function stepCinema(delta) {
  const n = state.cinemaItems.length;
  if (n <= 1) return;
  state.cinemaIdx = (state.cinemaIdx + delta + n) % n;
  state.cinemaZoomed = false;
  el.cinemaImg?.classList.remove("is-zoomed");
  if (el.btnCinemaZoom) el.btnCinemaZoom.textContent = "🔍 2x";
  renderCinemaSlide();
}

function toggleCinemaSlideshow() {
  if (state.cinemaTimer) {
    clearInterval(state.cinemaTimer);
    state.cinemaTimer = null;
    renderCinemaSlide();
  } else if (state.cinemaItems.length > 1) {
    state.cinemaTimer = setInterval(() => stepCinema(1), 3600);
    renderCinemaSlide();
    showToast("🎞️ Đang phát Slideshow Album Tour (3.6s/ảnh)");
  }
}

function closeTourCinema() {
  clearInterval(state.cinemaTimer);
  state.cinemaTimer = null;
  el.tourCinemaModal?.classList.add("hidden");
}

async function deleteCurrentCinemaPhoto() {
  const cur = state.cinemaItems[state.cinemaIdx];
  if (!cur?.isUser) return;
  await deleteTourPhotoRecord(cur.id);
  state.tourPhotos = await getAllTourPhotos();
  updateTourTabBadges();
  renderTourPresets();
  renderTourBuilder();
  renderTourPhotosPane();
  if (currentDetailPlace) renderDetailCoverPhoto(currentDetailPlace);
  if (state.tourPhotoMapOn) renderPhotoMapLayer();

  state.cinemaItems.splice(state.cinemaIdx, 1);
  if (!state.cinemaItems.length) {
    closeTourCinema();
  } else {
    state.cinemaIdx = state.cinemaIdx % state.cinemaItems.length;
    renderCinemaSlide();
  }
  showToast("🗑 Đã xóa ảnh khỏi Kho Ảnh Tour");
}

function togglePhotoMapLayer(force) {
  state.tourPhotoMapOn = typeof force === "boolean" ? force : !state.tourPhotoMapOn;
  el.btnTourPhotoMap?.classList.toggle("active", state.tourPhotoMapOn);
  renderPhotoMapLayer();
  if (state.tourPhotoMapOn) {
    closePanels();
    showToast("🗺️ Đã bật Bản đồ Ảnh Du lịch — chạm vào khung ảnh trên bản đồ để xem Album!", 3200);
  } else {
    showToast("Đã tắt lớp Bản đồ Ảnh Du lịch");
  }
}

function renderPhotoMapLayer() {
  if (!photoMapLayer) return;
  photoMapLayer.clearLayers();
  if (!state.tourPhotoMapOn) return;

  const grouped = new Map();
  // Ưu tiên nhóm ảnh người dùng đã chụp
  for (const p of state.tourPhotos) {
    if (!grouped.has(p.placeKey)) {
      grouped.set(p.placeKey, { place: { id: p.placeKey, name: p.placeName, shortName: p.placeName, ward: p.ward, lat: p.lat, lng: p.lng }, url: p.dataUrl, count: 0, isUser: true });
    }
    grouped.get(p.placeKey).count++;
  }
  // Thêm các điểm trong Tour hiện tại
  for (const st of ensureTourDraft().stops || []) {
    const k = makePlacePhotoKey(st);
    if (!grouped.has(k)) {
      const cov = getPlaceCoverPhoto(st, []);
      grouped.set(k, { place: st, url: cov.url, count: 1, isUser: false });
    }
  }

  for (const entry of grouped.values()) {
    const icon = L.divIcon({
      className: "photo-map-pin-wrap",
      html: `<div class="photo-map-pin${entry.isUser ? " is-user" : ""}"><img src="${entry.url}" alt="" />${entry.count > 1 ? `<span>${entry.count}</span>` : ""}</div>`,
      iconSize: [44, 44],
      iconAnchor: [22, 22]
    });
    L.marker([entry.place.lat, entry.place.lng], { icon, zIndexOffset: 760 })
      .addTo(photoMapLayer)
      .bindTooltip(`🖼️ ${entry.place.shortName || entry.place.name}`, { direction: "top", offset: [0, -22] })
      .on("click", () => openPlaceCinema(entry.place));
  }
}

async function exportCurrentTourPoster() {
  const tour = ensureTourDraft();
  if (!tour.stops?.length) {
    showToast("Hãy chọn hoặc thêm điểm dừng trước khi tạo Poster!");
    return;
  }
  showToast("🎨 Đang tạo Poster kỷ niệm Tour PNG HD (1080×1350)…");
  try {
    const schedule = computeTourSchedule(tour, state.tourRoadDistM, state.tourRoadDurSec);
    const pngUrl = await generateTourPosterDataUrl({ tour, schedule, userPhotos: state.tourPhotos });
    const slug = normalizeVi(tour.name || "tour-ca-mau").replace(/\s+/g, "-").slice(0, 36);
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = `poster-${slug}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();

    openTourCinema(
      [{
        id: `poster_${Date.now()}`,
        isUser: false,
        url: pngUrl,
        title: `Poster: ${tour.name}`,
        sub: `${schedule.stopCount} điểm · ${schedule.totalDistKm} km · ${schedule.totalDurationText} (PNG HD 1080×1350)`,
        sourceLabel: "🃏 Poster Tour PNG HD",
        lat: null,
        lng: null
      }],
      0,
      false
    );
    showToast("✅ Đã tạo & tải Poster kỷ niệm Tour PNG HD!", 3000);
  } catch {
    showToast("Không tạo được Poster lúc này, vui lòng thử lại");
  }
}

function exportTourPhotosBackup() {
  if (!state.tourPhotos.length) {
    showToast("Chưa có ảnh cá nhân nào để sao lưu");
    return;
  }
  const json = buildPhotosBackupPayload(state.tourPhotos);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `camau-tour-photos-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  showToast(`⬇ Đã xuất tệp sao lưu ${state.tourPhotos.length} ảnh Tour!`);
}

async function handleTourPhotoImportFile(ev) {
  const f = ev.target?.files?.[0];
  if (!f) return;
  try {
    const text = await f.text();
    const count = await importPhotosBackupJson(text);
    state.tourPhotos = await getAllTourPhotos();
    updateTourTabBadges();
    renderTourPresets();
    renderTourBuilder();
    renderTourPhotosPane();
    if (state.tourPhotoMapOn) renderPhotoMapLayer();
    showToast(`✅ Đã khôi phục ${count} ảnh vào Kho Ảnh Tour!`);
  } catch {
    showToast("Tệp sao lưu ảnh không đúng định dạng JSON");
  } finally {
    ev.target.value = "";
  }
}

initMap();
responsivePro = initResponsivePro({
  appEl: el.app,
  sidebarEl: el.mapSidebar,
  bottomDockEl: el.bottomDock,
  getDeviceProfile: detectDeviceProfile,
  getCategories: () => CATEGORIES,
  getActiveCategoryId: () => state.categoryId,
  setCategoryId: (catId) => { state.categoryId = catId; renderCategories(); renderLandmarks(); },
  getPlaces: () => getFilteredPlaces(),
  getActivePlaceId: () => state.activeLandmarkId,
  getUserPinsCount: () => state.userPins.length,
  getDistanceFromOrigin: (lat, lng) => {
    const o = getDistanceOrigin();
    return o ? haversineMeters(o.lat, o.lng, lat, lng) : NaN;
  },
  formatDistance,
  onSelectPlace: (place) => {
    if (state.tourActive) stopTour(false);
    focusPlace(place, true);
  },
  onNavigatePlace: (place) => {
    closePanels();
    navigateDirectlyTo(place);
  },
  onFly3DPlace: (place) => {
    closePanels();
    fly3DToPlace(place);
  },
  onOpenSearch: () => {
    closePanels();
    el.searchPanel.classList.remove("hidden");
    el.btnSearch.classList.add("active");
    renderSearchSuggestions(el.searchInput.value);
    setTimeout(() => el.searchInput.focus(), 40);
  },
  onQuickSearchQuery: (q) => {
    closePanels();
    el.searchPanel.classList.remove("hidden");
    el.btnSearch.classList.add("active");
    el.searchInput.value = q;
    handleSearch(new Event("submit"));
  },
  onOpenAction: (act) => {
    if (act === "twin3d") openTwin3D();
    else if (act === "nav") el.btnNav?.click();
    else if (act === "layers") el.btnLayers?.click();
    else if (act === "tour") openTourPanel("presets");
    else if (act === "wards") el.btnWardBounds?.click();
    else if (act === "food") openFoodPanel();
    else if (act === "lodging") openLodgingPanel();
    else if (act === "civic") el.btnCivic?.click();
    else if (act === "hub") openMobileHubPanel();
  },
  onToggleTheme: () => toggleQuickLightDarkTheme(),
  onOpenWeather: () => el.btnWeather?.click(),
  onOpenVoice: () => el.btnVoiceSearch?.click(),
  onOpenGmapsKey: () => el.btnOpenGmapsKey?.click(),
  onOpenLayers: () => el.btnLayers?.click(),
  onZoomIn: () => el.btnZoomIn?.click(),
  onZoomOut: () => el.btnZoomOut?.click(),
  onPanMap: (dx, dy) => {
    if (state.is3D && !state.cssTiltFallback && globe3D?.map) {
      globe3D.map.panBy([dx, dy], { duration: 240 });
    } else if (map) {
      map.panBy([dx, dy], { animate: true, duration: 0.22 });
    }
  },
  onToggleTour: () => {
    if (state.tourActive) stopTour(true);
    else startTour();
  },
  onMapResize: () => {
    try { map?.invalidateSize({ animate: false }); } catch {}
    try { globe3D?.map?.resize(); } catch {}
    if (state.swipeActive) updateSwipeClip();
  },
  showToast
});
initAdaptivePhoneLayout();
initTourStudio();
initTourPhotoVault();
bindEvents();
autoBootstrapGrantedGps();
initTrafficAnalytics();
