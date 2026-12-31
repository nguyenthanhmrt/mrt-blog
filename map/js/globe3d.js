const GOOGLE_3D_TILES = [
  "https://mt0.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi",
  "https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi",
  "https://mt2.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi",
  "https://mt3.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=vi"
];

const SATELLITE_3D_STYLE = {
  version: 8,
  sources: {
    esriSat: {
      type: "raster",
      tiles: GOOGLE_3D_TILES,
      tileSize: 256,
      maxzoom: 19,
      attribution: "3D Satellite HD · Google"
    }
  },
  layers: [
    { id: "esri-sat-layer", type: "raster", source: "esriSat" }
  ]
};

/* Chế độ 3D Lai: Ảnh vệ tinh Google HD mới nhất + Khối nhà 3D bán trong suốt từ OpenFreeMap */
const HYBRID_3D_STYLE = {
  version: 8,
  sources: {
    esriSat: {
      type: "raster",
      tiles: GOOGLE_3D_TILES,
      tileSize: 256,
      maxzoom: 19,
      attribution: "Hybrid 3D HD · Google + OpenFreeMap"
    },
    openmaptiles: {
      type: "vector",
      url: "https://tiles.openfreemap.org/planet"
    }
  },
  layers: [
    { id: "esri-sat-layer", type: "raster", source: "esriSat" },
    {
      id: "hybrid-3d-buildings",
      type: "fill-extrusion",
      source: "openmaptiles",
      "source-layer": "building",
      minzoom: 14,
      paint: {
        "fill-extrusion-color": [
          "interpolate",
          ["linear"],
          ["coalesce", ["get", "render_height"], 10],
          0, "#38bdf8",
          18, "#60a5fa",
          40, "#c084fc"
        ],
        "fill-extrusion-height": ["coalesce", ["get", "render_height"], 10],
        "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
        "fill-extrusion-opacity": 0.45
      }
    }
  ]
};

const BUILDINGS_3D_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

export class Satellite3DController {
  constructor(containerId, callbacks = {}) {
    this.containerId = containerId;
    this.container = document.getElementById(containerId);
    this.callbacks = callbacks;
    this.map = null;
    this.active = false;
    this.styleMode = "hybrid3d"; // satellite | hybrid3d | buildings
    this.solarHour = 10; // 5..22
    this.webglSupported = true;
    this.orbiting = false;
    this.orbitRaf = null;
    this.flySessionId = 0;
    this._orbitDelayTimer = null;
    this.tourActiveMarker = null;
    this.lastFrameTime = 0;
    this.flightActive = false;
    this.flightRaf = null;
    this.flightMode = "glide"; // glide | scan | tour
    this.flightSpeedMult = 1;
    this.flightTargetAlt = 350;
    this.flightTargetPitch = 28;
    this.flightTargetBearing = null;
    this.flightScanCenter = null;
    this.flightScanAngle = 0;
    this.flightTourPoints = [];
    this.flightTourIdx = 0;
    this.flightTourProgress = 0;
    this.flightLastEmit = 0;
    this.flightLastFrame = 0;
    this.markers = [];
    this.poiMarkers = [];
    this.crmMarkers = [];
    this.civicMarkers = [];
    this.pendingRouteLatLng = null;
    this.pendingUnitsGeoJson = null;
    this.units64Visible = false;
  }

  static altitudeFromZoom(zoom, lat = 9.1775) {
    const cosLat = Math.cos((lat * Math.PI) / 180);
    return Math.max(40, Math.round((156543.03392 * cosLat / Math.pow(2, zoom)) * 240));
  }

  static zoomFromAltitude(altMeters, lat = 9.1775) {
    const cosLat = Math.cos((lat * Math.PI) / 180);
    const clampedAlt = Math.max(60, Math.min(25000, Number(altMeters) || 350));
    const z = Math.log2((156543.03392 * cosLat * 240) / clampedAlt);
    return Math.max(9.2, Math.min(19.2, z));
  }

  _resolveStyle(mode) {
    if (mode === "buildings") return BUILDINGS_3D_STYLE_URL;
    if (mode === "hybrid3d") return HYBRID_3D_STYLE;
    return SATELLITE_3D_STYLE;
  }

  ensureInit(center, zoom) {
    if (this.map) return true;
    if (typeof window.maplibregl === "undefined") {
      this.webglSupported = false;
      return false;
    }
    try {
      this.map = new window.maplibregl.Map({
        container: this.containerId,
        style: this._resolveStyle(this.styleMode),
        center: [center.lng, center.lat],
        zoom: Math.max(8, zoom - 1),
        pitch: 58,
        bearing: -18,
        maxPitch: 68,
        fadeDuration: 150,
        maxTileCacheSize: 96,
        refreshExpiredTiles: false,
        attributionControl: true
      });

      this._camRaf = null;
      const scheduleCam = () => this.scheduleEmitCamera();
      this.map.on("move", scheduleCam);
      this.map.on("rotate", scheduleCam);
      this.map.on("pitch", scheduleCam);
      this.map.on("style.load", () => {
        this.applySolarLighting(this.solarHour);
        if (this.pendingRouteLatLng) this._applyRouteLayer(this.pendingRouteLatLng);
        if (this.units64Visible && this.pendingUnitsGeoJson) this._applyUnits64Layer(this.pendingUnitsGeoJson);
      });
      this.map.on("dragstart", () => {
        if (this.orbiting) this.stopOrbit();
        if (this.callbacks.onUserInteract) this.callbacks.onUserInteract();
      });
      this.map.on("click", (e) => {
        if (e.originalEvent?.target?.closest?.(".maplibregl-marker")) return;
        if (this.callbacks.onMapClick && e.lngLat) {
          this.callbacks.onMapClick({ lat: e.lngLat.lat, lng: e.lngLat.lng });
        }
      });
      return true;
    } catch {
      this.webglSupported = false;
      return false;
    }
  }

  enter(center, zoom) {
    this.container.classList.remove("hidden");
    const ok = this.ensureInit(center, zoom);
    if (!ok) {
      this.container.classList.add("hidden");
      return false;
    }
    this.active = true;
    this.map.resize();
    this.map.jumpTo({
      center: [center.lng, center.lat],
      zoom: Math.max(8, zoom - 1),
      pitch: 58
    });
    this.applySolarLighting(this.solarHour);
    this.emitCamera();
    return true;
  }

  exit() {
    this.flySessionId += 1;
    clearTimeout(this._orbitDelayTimer);
    this.stopOrbit();
    this.stopFlightSim(false);
    this.clearTourActiveMarker();
    let state = null;
    if (this.map) {
      const c = this.map.getCenter();
      state = {
        lat: c.lat,
        lng: c.lng,
        zoom: Math.min(20, Math.max(9, Math.round(this.map.getZoom() + 1)))
      };
    }
    this.active = false;
    this.container.classList.add("hidden");
    return state;
  }

  setStyleMode(mode) {
    if (!["satellite", "hybrid3d", "buildings"].includes(mode)) return;
    if (this.styleMode === mode) return;
    this.styleMode = mode;
    if (!this.map) return;

    this.map.setStyle(this._resolveStyle(mode));
    if ((mode === "buildings" || mode === "hybrid3d") && this.map.getZoom() < 14.5) {
      this.map.easeTo({ zoom: 15.2, pitch: 60, duration: 900 });
    }
  }

  /* Ánh sáng Mặt trời theo giờ (5h Bình minh -> 12h Trưa -> 17h Hoàng hôn -> 21h Đêm) */
  applySolarLighting(hour) {
    this.solarHour = hour;
    if (!this.map || !this.map.isStyleLoaded()) return;

    let lightColor = "#ffffff";
    let intensity = 0.55;
    let azimuth = 115;
    let polar = 45;
    let satBright = 1.0;

    if (hour <= 7) {
      lightColor = "#fdba74";
      intensity = 0.65;
      azimuth = 85;
      polar = 70;
      satBright = 0.88;
    } else if (hour <= 15) {
      lightColor = "#f8fafc";
      intensity = 0.52;
      azimuth = 110 + (hour - 8) * 18;
      polar = 26;
      satBright = 1.0;
    } else if (hour <= 18) {
      lightColor = "#fb7185";
      intensity = 0.72;
      azimuth = 265;
      polar = 72;
      satBright = 0.82;
    } else {
      lightColor = "#38bdf8";
      intensity = 0.85;
      azimuth = 310;
      polar = 60;
      satBright = 0.54;
    }

    try {
      this.map.setLight({
        anchor: "viewport",
        color: lightColor,
        intensity,
        position: [1.5, azimuth, polar]
      });
      if (this.map.getLayer("esri-sat-layer")) {
        this.map.setPaintProperty("esri-sat-layer", "raster-brightness-max", satBright);
      }
    } catch {}
  }

  setRouteLine(coordsLatLng) {
    this.pendingRouteLatLng = coordsLatLng;
    if (!this.map) return;
    if (this.map.isStyleLoaded()) this._applyRouteLayer(coordsLatLng);
  }

  clearRouteLine() {
    this.pendingRouteLatLng = null;
    if (!this.map || !this.map.isStyleLoaded()) return;
    if (this.map.getLayer("crm-route-line")) this.map.removeLayer("crm-route-line");
    if (this.map.getLayer("crm-route-glow")) this.map.removeLayer("crm-route-glow");
    if (this.map.getSource("crm-route-src")) this.map.removeSource("crm-route-src");
  }

  _applyRouteLayer(coordsLatLng) {
    if (!this.map || !coordsLatLng || coordsLatLng.length < 2) return;
    const geojson = {
      type: "Feature",
      geometry: {
        type: "LineString",
        coordinates: coordsLatLng.map(([lat, lng]) => [lng, lat])
      }
    };
    const src = this.map.getSource("crm-route-src");
    if (src) { src.setData(geojson); return; }
    this.map.addSource("crm-route-src", { type: "geojson", data: geojson });
    this.map.addLayer({ id: "crm-route-glow", type: "line", source: "crm-route-src", paint: { "line-color": "#fb7185", "line-width": 9, "line-opacity": 0.35 } });
    this.map.addLayer({ id: "crm-route-line", type: "line", source: "crm-route-src", paint: { "line-color": "#f43f5e", "line-width": 4, "line-opacity": 0.95 } });
  }

  /* Vẽ lớp ranh giới 64 Xã/Phường trực tiếp bằng WebGL 60fps trên nền 3D */
  setUnits64Layer(geojson, visible = true) {
    this.pendingUnitsGeoJson = geojson;
    this.units64Visible = visible;
    if (!this.map) return;
    if (!visible) { this.clearUnits64Layer(); return; }
    if (this.map.isStyleLoaded()) this._applyUnits64Layer(geojson);
  }

  clearUnits64Layer() {
    this.units64Visible = false;
    if (!this.map || !this.map.isStyleLoaded()) return;
    if (this.map.getLayer("units64-selected-outline")) this.map.removeLayer("units64-selected-outline");
    if (this.map.getLayer("units64-outline")) this.map.removeLayer("units64-outline");
    if (this.map.getLayer("units64-casing")) this.map.removeLayer("units64-casing");
    if (this.map.getLayer("units64-fill")) this.map.removeLayer("units64-fill");
    if (this.map.getSource("units64-src")) this.map.removeSource("units64-src");
  }

  setSelectedUnitNo(unitNo) {
    this.selectedUnitNo = unitNo || -1;
    if (!this.map || !this.map.isStyleLoaded()) return;
    if (this.map.getLayer("units64-selected-outline")) {
      this.map.setFilter("units64-selected-outline", ["==", ["get", "no"], this.selectedUnitNo]);
    }
  }

  _applyUnits64Layer(geojson) {
    if (!this.map || !geojson) return;
    const src = this.map.getSource("units64-src");
    if (src) { src.setData(geojson); return; }
    this.map.addSource("units64-src", { type: "geojson", data: geojson });
    this.map.addLayer({
      id: "units64-fill",
      type: "fill",
      source: "units64-src",
      paint: {
        "fill-color": ["get", "color"],
        "fill-opacity": ["case", ["get", "isWard"], 0.32, 0.2]
      }
    });
    this.map.addLayer({
      id: "units64-casing",
      type: "line",
      source: "units64-src",
      paint: {
        "line-color": "#020617",
        "line-width": ["case", ["get", "isWard"], 6.4, 4.4],
        "line-opacity": 0.85
      }
    });
    this.map.addLayer({
      id: "units64-outline",
      type: "line",
      source: "units64-src",
      paint: {
        "line-color": ["get", "color"],
        "line-width": ["case", ["get", "isWard"], 3.6, 2.6],
        "line-opacity": 1
      }
    });
    this.map.addLayer({
      id: "units64-selected-outline",
      type: "line",
      source: "units64-src",
      filter: ["==", ["get", "no"], this.selectedUnitNo || -1],
      paint: {
        "line-color": "#fde047",
        "line-width": 5.2,
        "line-opacity": 1
      }
    });
  }

  syncMarkers(places, activeId, onSelect) {
    this.markers.forEach((m) => m.remove());
    this.markers = [];
    if (!this.map || !places.length) return;
    places.forEach((place) => {
      if (place.id === "overview") return;
      const node = document.createElement("button");
      node.type = "button";
      node.className = `sat-marker marker-3d ${place.id === activeId ? "is-active" : ""} ${place.isUser ? "is-user" : ""}`;
      node.textContent = place.icon || "📍";
      node.title = place.name;
      node.addEventListener("click", (ev) => { ev.stopPropagation(); if (onSelect) onSelect(place); });
      const marker = new window.maplibregl.Marker({ element: node, anchor: "center" })
        .setLngLat([place.lng, place.lat])
        .addTo(this.map);
      this.markers.push(marker);
    });
  }

  syncPoiMarkers(pois, color, onSelect) {
    this.poiMarkers.forEach((m) => m.remove());
    this.poiMarkers = [];
    if (!this.map || !pois.length) return;
    pois.forEach((poi) => {
      const node = document.createElement("button");
      node.type = "button";
      node.className = "poi-marker";
      node.style.background = poi.color || color || "#38bdf8";
      node.textContent = poi.icon || "📍";
      node.title = poi.name;
      node.addEventListener("click", (ev) => { ev.stopPropagation(); if (onSelect) onSelect(poi); });
      const marker = new window.maplibregl.Marker({ element: node, anchor: "center" })
        .setLngLat([poi.lng, poi.lat])
        .addTo(this.map);
      this.poiMarkers.push(marker);
    });
  }

  setUserGpsMarker(lat, lng) {
    if (this.userGpsMarker) {
      this.userGpsMarker.remove();
      this.userGpsMarker = null;
    }
    if (!this.map || !Number.isFinite(lat) || !Number.isFinite(lng)) return;
    const node = document.createElement("div");
    node.className = "gps-dot gps-dot-3d";
    node.title = "Vị trí hiện tại của bạn";
    this.userGpsMarker = new window.maplibregl.Marker({ element: node, anchor: "center" })
      .setLngLat([lng, lat])
      .addTo(this.map);
  }

  syncCustomerMarkers(customers, getLabelFn, onSelect) {
    this.crmMarkers.forEach((m) => m.remove());
    this.crmMarkers = [];
    if (!this.map || !customers.length) return;
    customers.forEach((cust) => {
      const lbl = getLabelFn(cust.labelId);
      const node = document.createElement("button");
      node.type = "button";
      node.className = "crm-marker";
      node.style.borderColor = lbl.color;
      node.innerHTML = `<span class="crm-dot" style="background:${lbl.color}"></span><span class="crm-tag-txt">${cust.name.slice(0, 14)}</span>`;
      node.title = `${cust.name} (${lbl.name})`;
      node.addEventListener("click", (ev) => { ev.stopPropagation(); if (onSelect) onSelect(cust); });
      const marker = new window.maplibregl.Marker({ element: node, anchor: "bottom" })
        .setLngLat([cust.lng, cust.lat])
        .addTo(this.map);
      this.crmMarkers.push(marker);
    });
  }

  syncCivicMarkers(places, getGroupFn, onSelect) {
    this.civicMarkers.forEach((m) => m.remove());
    this.civicMarkers = [];
    if (!this.map || !places.length) return;
    places.forEach((item) => {
      const grp = getGroupFn(item.groupId);
      const node = document.createElement("button");
      node.type = "button";
      node.className = "civic-marker";
      node.style.borderColor = grp.color;
      node.style.background = `${grp.color}e6`;
      node.innerHTML = `<span>${grp.icon}</span><span class="civic-txt">${item.name.slice(0, 15)}</span>`;
      node.title = `${item.name} (${grp.name})`;
      node.addEventListener("click", (ev) => { ev.stopPropagation(); if (onSelect) onSelect(item); });
      const marker = new window.maplibregl.Marker({ element: node, anchor: "bottom" })
        .setLngLat([item.lng, item.lat])
        .addTo(this.map);
      this.civicMarkers.push(marker);
    });
  }

  setMarkersVisible(visible) {
    this.markers.forEach((m) => { const el = m.getElement(); if (el) el.style.display = visible ? "flex" : "none"; });
  }

  setTourActiveMarker(stop, stepNo = 1, total = 1) {
    this.clearTourActiveMarker();
    if (!this.map || !stop || !Number.isFinite(stop.lat) || !Number.isFinite(stop.lng)) return;
    const wrap = document.createElement("div");
    wrap.className = "tour-3d-pin";
    const label = `${stepNo}/${total} · ${stop.shortName || stop.name || "Điểm Tour"}`;
    wrap.innerHTML = `<div class="tour-3d-pin-tag">${stop.icon || "📍"} ${label.replace(/</g, "&lt;")}</div><div class="tour-3d-pin-dot"></div>`;
    this.tourActiveMarker = new window.maplibregl.Marker({ element: wrap, anchor: "bottom" })
      .setLngLat([stop.lng, stop.lat])
      .addTo(this.map);
  }

  clearTourActiveMarker() {
    if (this.tourActiveMarker) {
      try { this.tourActiveMarker.remove(); } catch {}
      this.tourActiveMarker = null;
    }
  }

  flyTo(lat, lng, leafletZoom, pitch = 58, bearing = null) {
    if (!this.map || !this.active) return;
    this.flySessionId += 1;
    clearTimeout(this._orbitDelayTimer);
    this.stopOrbit();
    const opts = { center: [lng, lat], zoom: Math.max(9, (leafletZoom || 16) - 1), pitch, duration: 1350, essential: true };
    if (typeof bearing === "number") opts.bearing = bearing;
    this.map.flyTo(opts);
  }

  flyToAndOrbit(lat, lng, leafletZoom = 16) {
    if (!this.map || !this.active || !Number.isFinite(lat) || !Number.isFinite(lng)) return;
    const sid = ++this.flySessionId;
    clearTimeout(this._orbitDelayTimer);
    this.stopOrbit();
    this.stopFlightSim(false);
    try { this.map.stop(); } catch {}

    // Tôn trọng quy mô cảnh quan từng điểm: vùng sinh thái rộng (z<=14) lấy góc rộng, di tích/chùa/quảng trường lấy góc cận
    const rawZ = Number(leafletZoom) || 16;
    const targetZ = rawZ <= 13 ? 13.3 : rawZ === 14 ? 14.2 : Math.min(16.6, Math.max(14.8, rawZ - 0.5));
    const targetPitch = rawZ <= 14 ? 52 : 60;
    const duration = 1550;

    this.map.flyTo({
      center: [lng, lat],
      zoom: targetZ,
      pitch: targetPitch,
      bearing: -18,
      curve: 1.35,
      duration,
      essential: true
    });

    // Đợi bay hoàn tất + khóa chắc tâm đúng tọa độ rồi mới xoay 360° (tránh lỗi once('moveend') cắt ngang bay giữa chừng)
    this._orbitDelayTimer = setTimeout(() => {
      if (sid !== this.flySessionId || !this.active || !this.map) return;
      const cur = this.map.getCenter();
      const dLatM = (cur.lat - lat) * 111320;
      const dLngM = (cur.lng - lng) * 111320 * Math.cos((lat * Math.PI) / 180);
      if (Math.hypot(dLatM, dLngM) > 120) {
        this.map.jumpTo({ center: [lng, lat], zoom: targetZ, pitch: targetPitch });
      }
      this.startOrbit();
    }, duration + 180);
  }

  zoomIn() { if (this.map) this.map.zoomIn({ duration: 280 }); }
  zoomOut() { if (this.map) this.map.zoomOut({ duration: 280 }); }
  setPitch(deg) { if (this.map) this.map.setPitch(Math.max(0, Math.min(68, deg))); }
  resetNorth() {
    this.flightTargetBearing = 0;
    if (this.map && !this.flightActive) this.map.easeTo({ bearing: 0, duration: 500 });
  }

  getAltitudeMeters() {
    if (!this.map) return this.flightTargetAlt || 350;
    const c = this.map.getCenter();
    return Satellite3DController.altitudeFromZoom(this.map.getZoom(), c.lat);
  }

  setAltitudeMeters(altMeters, opts = {}) {
    this.flightTargetAlt = Math.max(80, Math.min(15000, Math.round(altMeters)));
    if (typeof opts.pitch === "number") this.flightTargetPitch = Math.max(0, Math.min(68, opts.pitch));
    if (typeof opts.bearing === "number") this.flightTargetBearing = ((opts.bearing % 360) + 360) % 360;
    if (!this.map || !this.active) return;
    // Nếu đang chạy vòng bay 60fps: vòng tick sẽ tự nội suy mượt sang flightTargetAlt/Pitch không bị xung đột animation
    if (this.flightActive && !opts.instant) return;
    const c = this.map.getCenter();
    const targetZoom = Satellite3DController.zoomFromAltitude(this.flightTargetAlt, c.lat);
    const easeOpts = { zoom: targetZoom, duration: opts.duration ?? 550, essential: true };
    if (typeof opts.pitch === "number") easeOpts.pitch = this.flightTargetPitch;
    if (typeof opts.bearing === "number") easeOpts.bearing = this.flightTargetBearing;
    if (opts.instant) this.map.jumpTo(easeOpts);
    else this.map.easeTo(easeOpts);
  }

  setCameraView({ pitch, altMeters, bearing, duration = 650 } = {}) {
    if (typeof pitch === "number") this.flightTargetPitch = Math.max(0, Math.min(68, pitch));
    if (typeof altMeters === "number") this.flightTargetAlt = Math.max(80, Math.min(15000, Math.round(altMeters)));
    if (typeof bearing === "number") this.flightTargetBearing = ((bearing % 360) + 360) % 360;
    if (!this.map || !this.active) return;
    if (this.flightActive) return;
    const c = this.map.getCenter();
    const opts = { duration, essential: true };
    if (typeof pitch === "number") opts.pitch = this.flightTargetPitch;
    if (typeof altMeters === "number") opts.zoom = Satellite3DController.zoomFromAltitude(this.flightTargetAlt, c.lat);
    if (typeof bearing === "number") opts.bearing = this.flightTargetBearing;
    this.map.easeTo(opts);
  }

  steerFlight(deltaDeg) {
    if (!this.map || !this.active) return;
    const base = this.flightTargetBearing !== null ? this.flightTargetBearing : this.map.getBearing();
    const nextBearing = (base + deltaDeg + 360) % 360;
    this.flightTargetBearing = nextBearing;
    if (!this.flightActive) this.map.easeTo({ bearing: nextBearing, duration: 240, essential: true });
  }

  setFlightSpeed(mult) {
    this.flightSpeedMult = Math.max(0.5, Math.min(4, Number(mult) || 1));
  }

  setFlightMode(mode, tourPoints = null) {
    if (!["glide", "scan", "tour"].includes(mode)) return;
    this.flightMode = mode;
    if (tourPoints && tourPoints.length) this.flightTourPoints = tourPoints;
    if (this.map && mode === "scan") {
      const c = this.map.getCenter();
      this.flightScanCenter = { lat: c.lat, lng: c.lng };
      this.flightScanAngle = 0;
    }
    if (mode === "tour") {
      this.flightTourProgress = 0;
    }
  }

  startFlightSim(opts = {}) {
    if (!this.map || !this.active) return false;
    this.stopOrbit();
    if (opts.mode) this.flightMode = opts.mode;
    if (opts.tourPoints && opts.tourPoints.length) this.flightTourPoints = opts.tourPoints;
    if (typeof opts.speedMult === "number") this.flightSpeedMult = opts.speedMult;

    const c = this.map.getCenter();
    this.flightTargetAlt = typeof opts.altMeters === "number" ? opts.altMeters : this.flightTargetAlt || this.getAltitudeMeters();
    this.flightTargetPitch = typeof opts.pitch === "number" ? opts.pitch : Math.round(this.map.getPitch());
    this.flightTargetBearing = ((this.map.getBearing() % 360) + 360) % 360;
    this.flightScanCenter = { lat: c.lat, lng: c.lng };
    this.flightScanAngle = 0;
    this.flightTourIdx = 0;
    this.flightTourProgress = 0;
    this.flightActive = true;
    this.flightLastFrame = performance.now();
    this.flightLastEmit = 0;

    cancelAnimationFrame(this.flightRaf);
    const tick = (now) => {
      if (!this.flightActive || !this.map || !this.active) return;
      const dt = Math.min(0.08, Math.max(0.004, (now - this.flightLastFrame) / 1000));
      this.flightLastFrame = now;
      const lerpA = 1 - Math.exp(-dt * 6.5);

      const cur = this.map.getCenter();
      const curZoom = this.map.getZoom();
      const curPitch = this.map.getPitch();
      const curBearing = ((this.map.getBearing() % 360) + 360) % 360;
      const nextPitch = curPitch + (this.flightTargetPitch - curPitch) * lerpA;
      const targetZoom = Satellite3DController.zoomFromAltitude(this.flightTargetAlt, cur.lat);
      const nextZoom = curZoom + (targetZoom - curZoom) * lerpA;

      const altM = Satellite3DController.altitudeFromZoom(nextZoom, cur.lat);
      const cosLat = Math.cos((cur.lat * Math.PI) / 180);
      let speedMps = Math.max(12, altM * 0.085) * this.flightSpeedMult;
      let wpName = "";

      if (this.flightMode === "glide") {
        // Nội suy góc bẻ lái mượt theo đường ngắn nhất (-180..180)
        const targetB = this.flightTargetBearing ?? curBearing;
        let diffB = ((targetB - curBearing + 540) % 360) - 180;
        const nextBearing = (curBearing + diffB * lerpA + 360) % 360;
        const brgRad = (nextBearing * Math.PI) / 180;
        const stepM = speedMps * dt;
        const dLat = (stepM * Math.cos(brgRad)) / 111320;
        const dLng = (stepM * Math.sin(brgRad)) / (111320 * cosLat);
        const nextLat = Math.max(8.42, Math.min(9.62, cur.lat + dLat));
        const nextLng = Math.max(104.66, Math.min(105.88, cur.lng + dLng));
        if (nextLat === 8.42 || nextLat === 9.62 || nextLng === 104.66 || nextLng === 105.88) {
          this.flightTargetBearing = (nextBearing + 120) % 360;
        }
        this.map.jumpTo({ center: [nextLng, nextLat], zoom: nextZoom, pitch: nextPitch, bearing: nextBearing });
      } else if (this.flightMode === "scan") {
        const ctr = this.flightScanCenter || { lat: cur.lat, lng: cur.lng };
        const radiusM = Math.max(180, Math.min(4500, altM * 0.55));
        const omega = 0.28 * this.flightSpeedMult;
        this.flightScanAngle = (this.flightScanAngle + omega * dt) % (Math.PI * 2);
        const targetLat = ctr.lat + (radiusM * Math.cos(this.flightScanAngle)) / 111320;
        const targetLng = ctr.lng + (radiusM * Math.sin(this.flightScanAngle)) / (111320 * cosLat);
        const lookBearing = ((this.flightScanAngle * 180) / Math.PI + 270) % 360;
        speedMps = radiusM * omega;
        this.map.jumpTo({ center: [targetLng, targetLat], zoom: nextZoom, pitch: nextPitch, bearing: lookBearing });
      } else if (this.flightMode === "tour" && this.flightTourPoints.length >= 2) {
        const fromPt = this.flightTourPoints[this.flightTourIdx % this.flightTourPoints.length];
        const toPt = this.flightTourPoints[(this.flightTourIdx + 1) % this.flightTourPoints.length];
        wpName = toPt.shortName || toPt.name || "";
        const dLatM = (toPt.lat - fromPt.lat) * 111320;
        const dLngM = (toPt.lng - fromPt.lng) * 111320 * cosLat;
        const segDistM = Math.max(300, Math.hypot(dLatM, dLngM));
        const cruiseSpeedMps = Math.max(120, Math.min(2600, segDistM / 9)) * this.flightSpeedMult;
        speedMps = cruiseSpeedMps;
        this.flightTourProgress += (cruiseSpeedMps * dt) / segDistM;
        if (this.flightTourProgress >= 1) {
          this.flightTourProgress = 0;
          this.flightTourIdx = (this.flightTourIdx + 1) % this.flightTourPoints.length;
        }
        const t = this.flightTourProgress;
        const easeT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const curLat = fromPt.lat + (toPt.lat - fromPt.lat) * easeT;
        const curLng = fromPt.lng + (toPt.lng - fromPt.lng) * easeT;
        const desiredBrg = ((Math.atan2(dLngM, dLatM) * 180) / Math.PI + 360) % 360;
        const baseAlt = Math.max(180, Math.min(1800, this.flightTargetAlt || 380));
        const peakBoost = Math.min(6500, segDistM * 0.28);
        const arcAlt = baseAlt + Math.sin(Math.PI * t) * peakBoost;
        const arcZoom = Satellite3DController.zoomFromAltitude(arcAlt, curLat);
        this.map.jumpTo({ center: [curLng, curLat], zoom: arcZoom, pitch: nextPitch, bearing: desiredBrg });
      }

      if (now - this.flightLastEmit > 90 && this.callbacks.onFlightTelemetry) {
        this.flightLastEmit = now;
        const cNow = this.map.getCenter();
        this.callbacks.onFlightTelemetry({
          running: true,
          mode: this.flightMode,
          altMeters: Satellite3DController.altitudeFromZoom(this.map.getZoom(), cNow.lat),
          speedKmh: Math.round(speedMps * 3.6),
          pitch: Math.round(this.map.getPitch()),
          bearing: Math.round(((this.map.getBearing() % 360) + 360) % 360),
          lat: cNow.lat,
          lng: cNow.lng,
          waypointName: wpName
        });
      }
      this.flightRaf = requestAnimationFrame(tick);
    };
    this.flightRaf = requestAnimationFrame(tick);
    if (this.callbacks.onFlightStateChange) this.callbacks.onFlightStateChange(true);
    return true;
  }

  stopFlightSim(notify = true) {
    if (!this.flightActive) return;
    this.flightActive = false;
    cancelAnimationFrame(this.flightRaf);
    if (notify && this.callbacks.onFlightStateChange) this.callbacks.onFlightStateChange(false);
  }

  getCenter() {
    if (!this.map) return null;
    const c = this.map.getCenter();
    return { lat: c.lat, lng: c.lng };
  }

  getZoomAsLeaflet() { return this.map ? Math.round(this.map.getZoom() + 1) : 14; }

  startOrbit() {
    if (!this.map || !this.active || this.orbiting) return;
    this.orbiting = true;
    this.lastFrameTime = performance.now();
    const tick = (now) => {
      if (!this.orbiting || !this.map) return;
      const dt = Math.min(0.1, (now - this.lastFrameTime) / 1000);
      this.lastFrameTime = now;
      this.map.setBearing((this.map.getBearing() + dt * 15) % 360);
      this.orbitRaf = requestAnimationFrame(tick);
    };
    this.orbitRaf = requestAnimationFrame(tick);
    if (this.callbacks.onOrbitChange) this.callbacks.onOrbitChange(true);
  }

  stopOrbit() {
    if (!this.orbiting) return;
    this.orbiting = false;
    cancelAnimationFrame(this.orbitRaf);
    if (this.callbacks.onOrbitChange) this.callbacks.onOrbitChange(false);
  }

  toggleOrbit() { if (this.orbiting) this.stopOrbit(); else this.startOrbit(); }

  scheduleEmitCamera() {
    if (this._camRaf) return;
    this._camRaf = requestAnimationFrame(() => {
      this._camRaf = null;
      this.emitCamera();
    });
  }

  emitCamera() {
    if (!this.map || !this.callbacks.onCameraChange) return;
    const c = this.map.getCenter();
    const z = this.map.getZoom();
    this.callbacks.onCameraChange({
      lat: c.lat, lng: c.lng, zoom: Math.round(z + 1),
      altMeters: Satellite3DController.altitudeFromZoom(z, c.lat),
      pitch: Math.round(this.map.getPitch()), bearing: Math.round(this.map.getBearing())
    });
  }
}
