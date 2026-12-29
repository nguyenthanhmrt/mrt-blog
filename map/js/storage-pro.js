const DB_NAME = "camau_sat_photos_db";
const DB_VERSION = 1;
const STORE_PHOTOS = "photos";
const PIN_HASH_KEY = "camau_sat_crm_pin_hash_v6";
const TILE_CACHE_NAME = "camau-sat-tiles-v6";

/* ---------- 1. INDEXEDDB LƯU ẢNH CHECK-IN OFFLINE ---------- */
function openPhotoDb() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("No IndexedDB"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
        db.createObjectStore(STORE_PHOTOS, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function savePhotoRecord(id, dataUrl, meta = {}) {
  const db = await openPhotoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PHOTOS, "readwrite");
    tx.objectStore(STORE_PHOTOS).put({ id, dataUrl, meta, savedAt: Date.now() });
    tx.oncomplete = () => resolve(id);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getPhotoRecord(id) {
  try {
    const db = await openPhotoDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_PHOTOS, "readonly");
      const req = tx.objectStore(STORE_PHOTOS).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function deletePhotoRecord(id) {
  try {
    const db = await openPhotoDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_PHOTOS, "readwrite");
      tx.objectStore(STORE_PHOTOS).delete(id);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

export async function processAndWatermarkPhoto(file, { customerName, lat, lng }) {
  const imgUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = imgUrl;
    });

    const maxDim = 960;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);

    // Dải watermark chuyên nghiệp dưới ảnh
    const barH = Math.max(54, Math.round(h * 0.11));
    ctx.fillStyle = "rgba(7, 13, 23, 0.74)";
    ctx.fillRect(0, h - barH, w, barH);

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} · ${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;
    const coordStr = `${Number(lat).toFixed(5)}°N, ${Number(lng).toFixed(5)}°E`;

    const padX = Math.max(12, Math.round(w * 0.025));
    const fontBig = Math.max(13, Math.round(barH * 0.34));
    const fontSmall = Math.max(11, Math.round(barH * 0.27));

    ctx.fillStyle = "#f8fafc";
    ctx.font = `700 ${fontBig}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText(`📍 ${customerName || "TP. Cà Mau"}`, padX, h - barH + fontBig + 7);

    ctx.fillStyle = "#7dd3fc";
    ctx.font = `600 ${fontSmall}px ui-monospace, Menlo, Consolas, monospace`;
    ctx.fillText(`${coordStr}  |  ${timeStr}  |  Cà Mau Satellite Pro`, padX, h - Math.max(9, Math.round(barH * 0.18)));

    return canvas.toDataURL("image/jpeg", 0.78);
  } finally {
    URL.revokeObjectURL(imgUrl);
  }
}

/* ---------- 2. ĐỒNG BỘ 2 CHIỀU GOOGLE SHEETS (APPS SCRIPT WEBHOOK) ---------- */
export const APPS_SCRIPT_TEMPLATE = `// Dán vào Google Sheets -> Tiện ích mở rộng -> Apps Script -> Triển khai Ứng dụng web (Ai cũng có quyền truy cập)
function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var payload = JSON.parse(e.postData.contents);
  if (payload.action === "customer") {
    var sh = ss.getSheetByName("KhachHang") || ss.insertSheet("KhachHang");
    if (sh.getLastRow() === 0) {
      sh.appendRow(["ID","Tên khách hàng","SĐT","Nhãn","Địa chỉ","Ngày hẹn","Ghi chú","Lat","Lng","Cập nhật"]);
    }
    var c = payload.data;
    sh.appendRow([c.id, c.name, c.phone, c.label, c.address, c.nextVisit, c.note, c.lat, c.lng, new Date()]);
  } else if (payload.action === "checkin") {
    var sh2 = ss.getSheetByName("CheckIn") || ss.insertSheet("CheckIn");
    if (sh2.getLastRow() === 0) {
      sh2.appendRow(["Thời gian","Tên khách","SĐT","Nội dung","Doanh số VND","Hẹn lần tới","Lat","Lng"]);
    }
    var k = payload.data;
    sh2.appendRow([k.time, k.customerName, k.phone, k.note, k.amount, k.nextVisit, k.lat, k.lng]);
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}`;

export async function pushWebhookSync(webhookUrl, action, data) {
  const url = String(webhookUrl || "").trim();
  if (!url) return { ok: false, skipped: true };
  try {
    await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action, data, sentAt: new Date().toISOString() })
    });
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

/* ---------- 3. KHÓA PIN 4 SỐ BẢO MẬT CRM ---------- */
async function hashPin(pin) {
  const raw = `camau_sat_salt_v6::${String(pin)}`;
  if (window.crypto && window.crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return String(h >>> 0);
}

export function hasCrmPin() {
  return Boolean(localStorage.getItem(PIN_HASH_KEY));
}

export async function setCrmPin(pin4) {
  const h = await hashPin(pin4);
  localStorage.setItem(PIN_HASH_KEY, h);
}

export async function verifyCrmPin(pin4) {
  const saved = localStorage.getItem(PIN_HASH_KEY);
  if (!saved) return true;
  return (await hashPin(pin4)) === saved;
}

export function clearCrmPin() {
  localStorage.removeItem(PIN_HASH_KEY);
}

/* ---------- 4. ĐỆM TRƯỚC ẢNH VỆ TINH VÙNG SÓNG YẾU (OFFLINE CACHE REGION) ---------- */
function latLngToTileXY(lat, lng, z) {
  const n = Math.pow(2, z);
  const x = Math.floor(((lng + 180) / 360) * n);
  const rad = (lat * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * n);
  return { x, y };
}

export async function cacheOfflineRegion(bounds, currentZoom, urlTemplate, onProgress) {
  if (!("caches" in window)) {
    throw new Error("Trình duyệt không hỗ trợ Cache API");
  }
  const minZ = Math.max(12, Math.min(16, currentZoom));
  const maxZ = Math.min(17, minZ + 2);
  const urls = [];

  for (let z = minZ; z <= maxZ; z++) {
    const nw = latLngToTileXY(bounds.getNorth(), bounds.getWest(), z);
    const se = latLngToTileXY(bounds.getSouth(), bounds.getEast(), z);
    for (let x = nw.x; x <= se.x; x++) {
      for (let y = nw.y; y <= se.y; y++) {
        if (urls.length >= 160) break;
        const u = urlTemplate
          .replace("{z}", String(z))
          .replace("{x}", String(x))
          .replace("{y}", String(y));
        urls.push(u);
      }
      if (urls.length >= 160) break;
    }
    if (urls.length >= 160) break;
  }

  const cache = await caches.open(TILE_CACHE_NAME);
  let done = 0;
  let okCount = 0;

  // Tải từng batch 6 tile để giữ giao diện mượt
  for (let i = 0; i < urls.length; i += 6) {
    const batch = urls.slice(i, i + 6);
    await Promise.all(
      batch.map(async (u) => {
        try {
          const req = new Request(u, { mode: "no-cors" });
          const res = await fetch(req);
          if (res) {
            await cache.put(u, res);
            okCount++;
          }
        } catch {}
        done++;
        if (onProgress) onProgress(done, urls.length);
      })
    );
  }
  return { total: urls.length, cached: okCount, minZ, maxZ };
}
