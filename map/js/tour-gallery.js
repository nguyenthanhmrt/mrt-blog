/* ============================================================================
   KHO ẢNH TOUR DU LỊCH PRO (v16.0) — CÀ MAU SATELLITE PRO
   1. Ảnh thực tế (Wikimedia / Wikipedia REST) + Ảnh vệ tinh HD chuẩn tọa độ cho 44+ địa danh
   2. Kho lưu trữ ảnh Check-in Tour Offline (IndexedDB) kèm Watermark GPS / Phường-Xã mới / Ngày giờ
   3. Bản đồ Ảnh (Photo Map) & Trình chiếu Cinema Slideshow
   4. Xuất Poster / Thẻ Kỷ Niệm Hành Trình Tour PNG HD (1080x1350) đăng Facebook / Zalo
   5. Sao lưu & Khôi phục bộ ảnh Tour (.json)
   ============================================================================ */

import { findMergedUnitAt, normalizeVi } from "./merged-admin.js";

const GALLERY_DB_NAME = "camau_tour_gallery_v16";
const GALLERY_STORE = "photos";
const WIKI_CACHE_KEY = "camau_wiki_photo_cache_v16";

/* Ảnh Wikimedia Commons độ phân giải cao đã kiểm chứng cho các biểu tượng nổi bật */
export const CURATED_LANDMARK_PHOTOS = {
  hl_dat_mui: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Tuongdaimuicamau.jpg/640px-Tuongdaimuicamau.jpg",
    credit: "Wikimedia Commons · Tượng đài Mũi Cà Mau"
  },
  hl_vqg_muicamau: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Muicamau.jpg/640px-Muicamau.jpg",
    credit: "Wikimedia Commons · Mũi Cà Mau"
  },
  hl_khai_long: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Sunrise_behind_tree_silhouette_at_Ca_Mau_Cape_on_March_22_2026.jpg/640px-Sunrise_behind_tree_silhouette_at_Ca_Mau_Cape_on_March_22_2026.jpg",
    credit: "Wikimedia Commons · Bình minh Biển Đông Cà Mau"
  },
  hl_san_bay_cm: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Camau_Airport1.jpg/640px-Camau_Airport1.jpg",
    credit: "Wikimedia Commons · Cảng Hàng không Cà Mau"
  },
  hl_dien_gio_bl: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/B%E1%BA%A1c_Li%C3%AAu_windpower_farm.jpg/640px-B%E1%BA%A1c_Li%C3%AAu_windpower_farm.jpg",
    credit: "Wikimedia Commons · Cánh đồng Điện gió Bạc Liêu"
  },
  hl_khu_luu_niem_cvl: {
    url: "https://thumb.wikimedia.org/wikipedia/vi/thumb/5/55/CaoVanLau.JPG/480px-CaoVanLau.JPG",
    credit: "Wikipedia · Nhạc sĩ Cao Văn Lầu"
  }
};

/* Ánh xạ tên bài Wikipedia Tiếng Việt để tải bổ sung ảnh/tóm tắt khi người dùng xem chi tiết */
const WIKI_TITLE_MAP = {
  hl_dat_mui: "Mũi Cà Mau",
  hl_vqg_muicamau: "Vườn quốc gia Mũi Cà Mau",
  hl_hon_khoai: "Hòn Khoai",
  hl_san_bay_cm: "Sân bay Cà Mau",
  hl_u_minh_ha: "Vườn quốc gia U Minh Hạ",
  hl_hon_da_bac: "Hòn Đá Bạc",
  hl_dam_thi_tuong: "Đầm Thị Tường",
  hl_quang_truong_bl: "Nhà hát Cao Văn Lầu",
  hl_cong_tu_bl: "Công tử Bạc Liêu",
  hl_dien_gio_bl: "Nhà máy điện gió Bạc Liêu",
  hl_me_nam_hai: "Quán Âm Phật Đài",
  hl_vuon_chim_bl: "Vườn chim Bạc Liêu",
  hl_chua_xiem_can: "Chùa Xiêm Cán",
  hl_thap_vinh_hung: "Tháp cổ Vĩnh Hưng",
  hl_nha_tho_tac_say: "Nhà thờ Tắc Sậy"
};

let wikiMemCache = null;

function loadWikiCache() {
  if (wikiMemCache) return wikiMemCache;
  try {
    const raw = localStorage.getItem(WIKI_CACHE_KEY);
    wikiMemCache = raw ? JSON.parse(raw) : {};
  } catch {
    wikiMemCache = {};
  }
  return wikiMemCache;
}

function saveWikiCache() {
  try {
    localStorage.setItem(WIKI_CACHE_KEY, JSON.stringify(wikiMemCache || {}));
  } catch {}
}

/**
 * Chuyển tọa độ (lat, lng, zoom) sang tọa độ ô bản đồ Slippy Tile (x, y)
 */
export function latLngToTile(lat, lng, zoom = 16) {
  const z = Math.max(10, Math.min(18, Math.round(zoom)));
  const n = 2 ** z;
  const x = Math.floor(((lng + 180) / 360) * n);
  const latRad = (lat * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n);
  return { x, y, z };
}

/**
 * Ảnh vệ tinh HD chuẩn tọa độ cho bất kỳ điểm nào (Esri hỗ trợ CORS * để vẽ Poster Canvas)
 */
export function buildSatellitePreviewUrl(lat, lng, zoom = 16, corsSafe = false) {
  if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lng))) return "";
  const { x, y, z } = latLngToTile(Number(lat), Number(lng), zoom);
  if (corsSafe) {
    return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
  }
  return `https://mt1.google.com/vt/lyrs=y&x=${x}&y=${y}&z=${z}&hl=vi`;
}

export function makePlacePhotoKey(place) {
  if (!place) return "unknown";
  if (place.refId) return place.refId;
  if (place.id && !String(place.id).startsWith("st_") && !String(place.id).startsWith("sh_")) return String(place.id);
  const lat = Number(place.lat || 0).toFixed(4);
  const lng = Number(place.lng || 0).toFixed(4);
  return `coord_${lat}_${lng}`;
}

/**
 * Lấy URL ảnh bìa tốt nhất cho một điểm du lịch (Ưu tiên: Ảnh người dùng chụp -> Ảnh Wikimedia -> Vệ tinh HD)
 */
export function getPlaceCoverPhoto(place, userPhotos = []) {
  if (!place) return { url: "", source: "none", credit: "" };
  const key = makePlacePhotoKey(place);
  const userHit = userPhotos.find((p) => p.placeKey === key);
  if (userHit?.dataUrl) {
    return {
      url: userHit.dataUrl,
      source: "user",
      credit: `📷 Ảnh check-in (${new Date(userHit.createdAt).toLocaleDateString("vi-VN")})`
    };
  }
  const ref = place.refId || place.id;
  if (ref && CURATED_LANDMARK_PHOTOS[ref]) {
    return {
      url: CURATED_LANDMARK_PHOTOS[ref].url,
      source: "curated",
      credit: CURATED_LANDMARK_PHOTOS[ref].credit
    };
  }
  const cache = loadWikiCache();
  if (ref && cache[ref]?.thumb) {
    return {
      url: cache[ref].thumb,
      source: "wiki",
      credit: `Wikipedia · ${cache[ref].title || place.shortName || place.name}`
    };
  }
  return {
    url: buildSatellitePreviewUrl(place.lat, place.lng, Math.min(16, place.zoom || 16), false),
    source: "satellite",
    credit: "🛰️ Ảnh Vệ tinh HD thực địa"
  };
}

/**
 * Tải lười (on-demand) ảnh & tóm tắt từ Wikipedia Tiếng Việt cho 1 địa danh cụ thể
 */
export async function fetchWikiLandmarkMedia(place) {
  if (!place) return null;
  const ref = place.refId || place.id;
  const title = (ref && WIKI_TITLE_MAP[ref]) || null;
  if (!title) return null;

  const cache = loadWikiCache();
  if (cache[ref] && Date.now() - (cache[ref].ts || 0) < 7 * 86400000) {
    return cache[ref];
  }

  try {
    const res = await fetch(
      `https://vi.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`,
      { cache: "force-cache" }
    );
    if (!res.ok) return null;
    const j = await res.json();
    const entry = {
      title: j.title || title,
      thumb: j.thumbnail?.source || "",
      original: j.originalimage?.source || j.thumbnail?.source || "",
      extract: j.extract || "",
      pageUrl: j.content_urls?.mobile?.page || j.content_urls?.desktop?.page || "",
      ts: Date.now()
    };
    cache[ref] = entry;
    saveWikiCache();
    return entry;
  } catch {
    return null;
  }
}

/* ---------- INDEXEDDB LƯU TRỮ KHO ẢNH CHECK-IN TOUR OFFLINE ---------- */
function openGalleryDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unsupported"));
      return;
    }
    const req = indexedDB.open(GALLERY_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(GALLERY_STORE)) {
        const store = db.createObjectStore(GALLERY_STORE, { keyPath: "id" });
        store.createIndex("placeKey", "placeKey", { unique: false });
        store.createIndex("tourId", "tourId", { unique: false });
        store.createIndex("createdAt", "createdAt", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveTourPhotoRecord(record) {
  const db = await openGalleryDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(GALLERY_STORE, "readwrite");
    tx.objectStore(GALLERY_STORE).put(record);
    tx.oncomplete = () => { db.close(); resolve(record); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

export async function getAllTourPhotos() {
  try {
    const db = await openGalleryDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(GALLERY_STORE, "readonly");
      const req = tx.objectStore(GALLERY_STORE).getAll();
      req.onsuccess = () => {
        db.close();
        const list = (req.result || []).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        resolve(list);
      };
      req.onerror = () => { db.close(); reject(req.error); };
    });
  } catch {
    return [];
  }
}

export async function deleteTourPhotoRecord(id) {
  const db = await openGalleryDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(GALLERY_STORE, "readwrite");
    tx.objectStore(GALLERY_STORE).delete(id);
    tx.oncomplete = () => { db.close(); resolve(true); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

export function estimatePhotosBytes(photos = []) {
  return photos.reduce((sum, p) => sum + Math.round((String(p.dataUrl || "").length * 3) / 4), 0);
}

/**
 * Nén ảnh & tùy chọn đóng dấu Watermark Du lịch đẹp mắt (Tên điểm, Xã/Phường mới, Ngày giờ, GPS)
 */
export function processTourPhotoFile(file, { placeName = "Tỉnh Cà Mau", ward = "", lat = 9.1775, lng = 105.1545, watermark = true } = {}) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Không đọc được file ảnh"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Ảnh không hợp lệ"));
      img.onload = () => {
        const maxSide = 1280;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxSide || h > maxSide) {
          const ratio = Math.min(maxSide / w, maxSide / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);

        if (watermark) {
          const barH = Math.max(58, Math.round(h * 0.12));
          const grad = ctx.createLinearGradient(0, h - barH - 18, 0, h);
          grad.addColorStop(0, "rgba(5, 10, 20, 0)");
          grad.addColorStop(0.32, "rgba(5, 10, 20, 0.72)");
          grad.addColorStop(1, "rgba(5, 10, 20, 0.92)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, h - barH - 18, w, barH + 18);

          const padX = Math.max(14, Math.round(w * 0.025));
          const unitName = ward || findMergedUnitAt(lat, lng)?.name || "Tỉnh Cà Mau";
          const nowStr = new Date().toLocaleString("vi-VN", { hour12: false });
          const coordStr = `${Number(lat).toFixed(5)}°N, ${Number(lng).toFixed(5)}°E`;

          const titleSz = Math.max(15, Math.min(26, Math.round(w * 0.025)));
          const subSz = Math.max(11, Math.min(17, Math.round(w * 0.016)));

          ctx.fillStyle = "#fde68a";
          ctx.font = `700 ${titleSz}px system-ui, -apple-system, sans-serif`;
          ctx.fillText(`📍 ${placeName}`, padX, h - Math.round(barH * 0.52));

          ctx.fillStyle = "#e2e8f0";
          ctx.font = `500 ${subSz}px system-ui, -apple-system, sans-serif`;
          ctx.fillText(`${unitName} · ${nowStr} · ${coordStr}`, padX, h - Math.round(barH * 0.18));

          const brand = "Cà Mau Satellite Pro";
          ctx.font = `700 ${subSz}px system-ui, -apple-system, sans-serif`;
          const bw = ctx.measureText(brand).width;
          if (w > 460) {
            ctx.fillStyle = "rgba(56, 189, 248, 0.92)";
            ctx.fillText(brand, w - padX - bw, h - Math.round(barH * 0.18));
          }
        }

        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        resolve({ dataUrl, width: w, height: h });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- SAO LƯU & KHÔI PHỤC BỘ ẢNH TOUR (.JSON) ---------- */
export function buildPhotosBackupPayload(photos = []) {
  return JSON.stringify(
    {
      app: "CaMauSatellitePro",
      version: 16,
      exportedAt: new Date().toISOString(),
      count: photos.length,
      photos
    },
    null,
    2
  );
}

export async function importPhotosBackupJson(jsonText) {
  const parsed = JSON.parse(jsonText);
  const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.photos) ? parsed.photos : [];
  let imported = 0;
  for (const item of arr) {
    if (!item || !item.id || typeof item.dataUrl !== "string" || !item.dataUrl.startsWith("data:image/")) continue;
    await saveTourPhotoRecord({
      id: String(item.id),
      placeKey: String(item.placeKey || "unknown"),
      placeName: String(item.placeName || "Điểm du lịch Cà Mau"),
      ward: String(item.ward || "Tỉnh Cà Mau"),
      tourId: String(item.tourId || ""),
      lat: Number(item.lat) || 9.1775,
      lng: Number(item.lng) || 105.1545,
      note: String(item.note || ""),
      createdAt: Number(item.createdAt) || Date.now(),
      dataUrl: item.dataUrl
    });
    imported++;
  }
  return imported;
}

/* ---------- XUẤT POSTER / THẺ KỶ NIỆM HÀNH TRÌNH TOUR PNG HD (1080×1350) ---------- */
function loadImageForCanvas(url) {
  return new Promise((resolve) => {
    if (!url) { resolve(null); return; }
    const img = new Image();
    if (!url.startsWith("data:")) img.crossOrigin = "anonymous";
    const timer = setTimeout(() => resolve(null), 5500);
    img.onload = () => { clearTimeout(timer); resolve(img); };
    img.onerror = () => { clearTimeout(timer); resolve(null); };
    img.src = url;
  });
}

function drawCoverImage(ctx, img, x, y, w, h, radius = 18) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.clip();
  if (img) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.max(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  } else {
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, "#1e293b");
    g.addColorStop(1, "#0f172a");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }
  ctx.restore();
}

export async function generateTourPosterDataUrl({ tour, schedule, userPhotos = [] }) {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Nền gradient đêm xanh vệ tinh sang trọng
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#061120");
  bg.addColorStop(0.5, "#0b1a30");
  bg.addColorStop(1, "#071324");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Ánh sáng trang trí tinh tế
  const glow1 = ctx.createRadialGradient(160, 120, 10, 160, 120, 420);
  glow1.addColorStop(0, "rgba(56, 189, 248, 0.22)");
  glow1.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(W - 140, H - 180, 10, W - 140, H - 180, 420);
  glow2.addColorStop(0, "rgba(245, 158, 11, 0.18)");
  glow2.addColorStop(1, "rgba(245, 158, 11, 0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // Header
  const pad = 54;
  ctx.fillStyle = "#fbbf24";
  ctx.font = "800 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("🧳 NHẬT KÝ HÀNH TRÌNH DU LỊCH · TỈNH CÀ MAU", pad, 82);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 44px system-ui, -apple-system, sans-serif";
  const titleStr = String(tour?.name || "Hành Trình Khám Phá Cà Mau").slice(0, 42);
  ctx.fillText(titleStr, pad, 138);

  const subMeta = `📍 ${schedule?.stopCount || 0} điểm đến   ·   🛣 ${schedule?.totalDistKm || 0} km   ·   🕒 ${schedule?.totalDurationText || "1 ngày"}   ·   📅 ${new Date().toLocaleDateString("vi-VN")}`;
  ctx.fillStyle = "#93c5fd";
  ctx.font = "600 23px system-ui, -apple-system, sans-serif";
  ctx.fillText(subMeta, pad, 180);

  // Gom tối đa 6 ảnh đẹp (ưu tiên ảnh người dùng chụp cho tour -> ảnh Wikimedia -> ảnh Esri vệ tinh CORS-safe tại đúng điểm dừng)
  const stops = tour?.stops || [];
  const stopKeys = new Set(stops.map((s) => makePlacePhotoKey(s)));
  const tourUserPics = userPhotos.filter((p) => p.tourId === tour?.id || stopKeys.has(p.placeKey));
  const items = [];
  for (const up of tourUserPics.slice(0, 6)) {
    items.push({ url: up.dataUrl, label: up.placeName });
  }
  for (const st of stops) {
    if (items.length >= 6) break;
    const key = makePlacePhotoKey(st);
    if (items.some((x) => normalizeVi(x.label) === normalizeVi(st.shortName || st.name))) continue;
    const curated = CURATED_LANDMARK_PHOTOS[st.refId || st.id];
    const url = curated ? curated.url : buildSatellitePreviewUrl(st.lat, st.lng, 15, true);
    items.push({ url, label: st.shortName || st.name, fallbackUrl: buildSatellitePreviewUrl(st.lat, st.lng, 15, true) });
  }
  if (!items.length) {
    items.push({ url: buildSatellitePreviewUrl(9.1775, 105.1545, 14, true), label: "Trung tâm Cà Mau" });
  }

  const loadedImgs = await Promise.all(
    items.map(async (it) => {
      let im = await loadImageForCanvas(it.url);
      if (!im && it.fallbackUrl) im = await loadImageForCanvas(it.fallbackUrl);
      return { img: im, label: it.label };
    })
  );

  // Vẽ lưới ảnh 2–6 khung
  const gridTop = 216;
  const gridW = W - pad * 2;
  const gridH = 680;
  const gap = 16;
  const count = loadedImgs.length;
  const rects = [];
  if (count === 1) {
    rects.push([pad, gridTop, gridW, gridH]);
  } else if (count === 2) {
    const hw = (gridW - gap) / 2;
    rects.push([pad, gridTop, hw, gridH], [pad + hw + gap, gridTop, hw, gridH]);
  } else if (count === 3) {
    const topH = 380;
    const botH = gridH - topH - gap;
    const hw = (gridW - gap) / 2;
    rects.push([pad, gridTop, gridW, topH], [pad, gridTop + topH + gap, hw, botH], [pad + hw + gap, gridTop + topH + gap, hw, botH]);
  } else if (count === 4) {
    const hw = (gridW - gap) / 2;
    const hh = (gridH - gap) / 2;
    rects.push(
      [pad, gridTop, hw, hh],
      [pad + hw + gap, gridTop, hw, hh],
      [pad, gridTop + hh + gap, hw, hh],
      [pad + hw + gap, gridTop + hh + gap, hw, hh]
    );
  } else {
    const cols = 3;
    const rows = 2;
    const cw = (gridW - gap * (cols - 1)) / cols;
    const ch = (gridH - gap * (rows - 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rects.length < count) {
          rects.push([pad + c * (cw + gap), gridTop + r * (ch + gap), cw, ch]);
        }
      }
    }
  }

  rects.forEach(([rx, ry, rw, rh], idx) => {
    const entry = loadedImgs[idx];
    drawCoverImage(ctx, entry?.img, rx, ry, rw, rh, 20);
    // Viền sáng mảnh + nhãn tên điểm
    ctx.strokeStyle = "rgba(148, 197, 255, 0.32)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(rx, ry, rw, rh, 20);
    ctx.stroke();

    const lblH = 48;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(rx, ry, rw, rh, 20);
    ctx.clip();
    const lg = ctx.createLinearGradient(0, ry + rh - lblH - 12, 0, ry + rh);
    lg.addColorStop(0, "rgba(0,0,0,0)");
    lg.addColorStop(1, "rgba(4,9,20,0.88)");
    ctx.fillStyle = lg;
    ctx.fillRect(rx, ry + rh - lblH - 12, rw, lblH + 12);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 20px system-ui, -apple-system, sans-serif";
    ctx.fillText(String(entry?.label || "").slice(0, 26), rx + 16, ry + rh - 16);
    ctx.restore();
  });

  // Hộp tuyến đường mini + danh sách điểm dừng
  const mapTop = gridTop + gridH + 26;
  const mapH = 310;
  ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
  ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(pad, mapTop, gridW, mapH, 22);
  ctx.fill();
  ctx.stroke();

  // Vẽ đồ họa tuyến đường mini bên trái (340px)
  const routeBoxX = pad + 24;
  const routeBoxY = mapTop + 24;
  const routeBoxW = 320;
  const routeBoxH = mapH - 48;
  ctx.fillStyle = "rgba(7, 15, 29, 0.9)";
  ctx.beginPath();
  ctx.roundRect(routeBoxX, routeBoxY, routeBoxW, routeBoxH, 16);
  ctx.fill();

  if (stops.length) {
    const lats = stops.map((s) => s.lat);
    const lngs = stops.map((s) => s.lng);
    const minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
    const spanLat = Math.max(0.02, maxLat - minLat);
    const spanLng = Math.max(0.02, maxLng - minLng);
    const pts = stops.map((s) => ({
      x: routeBoxX + 36 + ((s.lng - minLng) / spanLng) * (routeBoxW - 72),
      y: routeBoxY + routeBoxH - 36 - ((s.lat - minLat) / spanLat) * (routeBoxH - 72)
    }));

    if (pts.length >= 2) {
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      pts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.stroke();
    }
    pts.forEach((pt, i) => {
      ctx.fillStyle = i === 0 ? "#10b981" : i === pts.length - 1 ? "#ef4444" : "#f59e0b";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 14px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(i + 1), pt.x, pt.y + 1);
    });
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }

  // Liệt kê hành trình bên phải
  const listX = routeBoxX + routeBoxW + 26;
  ctx.fillStyle = "#38bdf8";
  ctx.font = "800 20px system-ui, sans-serif";
  ctx.fillText("LỊCH TRÌNH CÁC ĐIỂM ĐÃ ĐI", listX, mapTop + 48);

  const timeline = schedule?.timeline || stops.map((s, i) => ({ index: i, stop: s, arriveClock: "" }));
  timeline.slice(0, 7).forEach((slot, i) => {
    const y = mapTop + 86 + i * 32;
    ctx.fillStyle = "#fde68a";
    ctx.font = "700 18px system-ui, sans-serif";
    const prefix = slot.arriveClock ? `${i + 1}. [${slot.arriveClock}] ` : `${i + 1}. `;
    ctx.fillText(prefix, listX, y);
    const pw = ctx.measureText(prefix).width;
    ctx.fillStyle = "#f1f5f9";
    ctx.font = "600 18px system-ui, sans-serif";
    ctx.fillText(String(slot.stop.shortName || slot.stop.name).slice(0, 34), listX + pw, y);
  });
  if (timeline.length > 7) {
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 16px system-ui, sans-serif";
    ctx.fillText(`… và ${timeline.length - 7} điểm dừng khác`, listX, mapTop + 86 + 7 * 30);
  }

  // Footer
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 21px system-ui, sans-serif";
  ctx.fillText("🛰️ Cà Mau Satellite Pro v16 · Bản đồ Vệ tinh 3D & Tours Du lịch", pad, H - 46);
  ctx.fillStyle = "#38bdf8";
  ctx.font = "700 21px system-ui, sans-serif";
  const site = "nguyenthanhazt.tech/map";
  ctx.fillText(site, W - pad - ctx.measureText(site).width, H - 46);

  return canvas.toDataURL("image/png");
}
