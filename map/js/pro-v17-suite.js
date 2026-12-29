/* ============================================================================
   CÀ MAU SATELLITE PRO v17.0 — BỘ TIỆN ÍCH PRO
   - Mục 4: Tra cứu chuyển đổi Địa chỉ Cũ ↔ Xã/Phường Mới 2025 (64 đơn vị + trụ sở)
   - Mục 7: Tải Offline trọn bộ 66 file giọng Nữ Miền Tây (Cache API, thanh tiến độ)
   - Mục 8a: Bộ sinh mã QR Code chuẩn ISO/IEC 18004 thuần JS (SVG & PNG, 100% offline)
   - Mục 8b: Hộ Chiếu Du Lịch Cực Nam (5 vùng Cà Mau, mở khóa huy hiệu & xuất thẻ PNG HD)
   ============================================================================ */

import { CAMAU_CIVIC_PLACES } from "./civic-layers.js";
import { MERGED_UNITS_64, normalizeVi } from "./merged-admin.js";
import { GUIDE_AUDIO_VER, getAllGuideClipIds, getGuideClipUrl } from "./navigation.js?v=170";
import { UNIT_HAMLETS_MAP } from "./unit-details.js";

/* ============================================================================
   MỤC 4 — TRA CỨU CHUYỂN ĐỔI ĐỊA CHỈ CŨ ↔ MỚI 2025 (NQ 202 & NQ 1655)
   ============================================================================ */

export function searchLegacyToMergedUnits(query = "", limit = 24) {
  const q = normalizeVi(query || "");
  const tokens = q.split(/\s+/).filter(Boolean);

  const enriched = MERGED_UNITS_64.map((u) => {
    const detail = UNIT_HAMLETS_MAP[u.no] || null;
    const hamlets = detail?.hamlets || [];
    const mergeNote = detail?.note || u.mergedFrom || "";
    const oldProvince = u.oldProvince || (u.no >= 37 && u.no <= 59 ? "Bạc Liêu (cũ)" : "Cà Mau (cũ)");
    const hay = normalizeVi(`${u.name} ${u.mergedFrom || ""} ${mergeNote} ${oldProvince} ${hamlets.join(" ")}`);

    let score = 0;
    if (!tokens.length) {
      score = u.type === "phuong" ? 30 : 10;
    } else {
      let matchedAll = true;
      for (const tk of tokens) {
        if (!hay.includes(tk)) { matchedAll = false; break; }
      }
      if (!matchedAll) return null;
      if (normalizeVi(u.name).includes(q)) score += 120;
      if (normalizeVi(u.mergedFrom || "").includes(q)) score += 100;
      if (normalizeVi(mergeNote).includes(q)) score += 80;
      if (hamlets.some((h) => normalizeVi(h).includes(q))) score += 60;
      score += 20;
    }

    // Tìm trụ sở UBND / Công an khớp với đơn vị mới này
    const shortKey = normalizeVi(u.name).replace(/^(phuong|xa)\s+/, "");
    const offices = CAMAU_CIVIC_PLACES.filter((c) => {
      const cw = normalizeVi(`${c.ward || ""} ${c.name || ""}`);
      return shortKey && cw.includes(shortKey);
    }).slice(0, 3);

    return {
      ...u,
      oldProvince,
      mergeNote,
      hamlets,
      offices,
      standardAddress: `${u.name}, Tỉnh Cà Mau`,
      score
    };
  }).filter(Boolean);

  return enriched
    .sort((a, b) => b.score - a.score || a.no - b.no)
    .slice(0, limit);
}

/* ============================================================================
   MỤC 7 — TẢI OFFLINE TRỌN BỘ 66 GIỌNG NỮ MIỀN TÂY (2.55 MB)
   ============================================================================ */

export const AUDIO_OFFLINE_CACHE = "camau-sat-audio-v165";

export async function getOfflineVoiceCacheStatus() {
  const allIds = getAllGuideClipIds();
  if (typeof caches === "undefined") {
    return { supported: false, cached: 0, total: allIds.length };
  }
  try {
    const cache = await caches.open(AUDIO_OFFLINE_CACHE);
    const keys = await cache.keys();
    const cachedSet = new Set();
    for (const req of keys) {
      const m = req.url.match(/\/audio\/guide\/([^/?#]+)\.mp3/i);
      if (m) cachedSet.add(decodeURIComponent(m[1]));
    }
    const cached = allIds.filter((id) => cachedSet.has(id)).length;
    return { supported: true, cached, total: allIds.length };
  } catch {
    return { supported: false, cached: 0, total: allIds.length };
  }
}

export async function downloadAllGuideVoicesOffline(onProgress = null) {
  const allIds = getAllGuideClipIds();
  if (typeof caches === "undefined") {
    throw new Error("Trình duyệt không hỗ trợ Cache API offline");
  }
  const cache = await caches.open(AUDIO_OFFLINE_CACHE);
  let done = 0;
  let failed = 0;
  const total = allIds.length;
  const batchSize = 6;

  for (let i = 0; i < total; i += batchSize) {
    const slice = allIds.slice(i, i + batchSize);
    await Promise.all(
      slice.map(async (id) => {
        const url = getGuideClipUrl(id);
        try {
          const hit = await cache.match(url);
          if (!hit) {
            const res = await fetch(url, { cache: "no-cache" });
            if (res && res.ok) await cache.put(url, res.clone());
            else failed++;
          }
        } catch {
          failed++;
        } finally {
          done++;
          onProgress?.({ done, total, failed, pct: Math.round((done / total) * 100) });
        }
      })
    );
  }
  return { done, total, failed, version: GUIDE_AUDIO_VER };
}

export async function clearOfflineVoiceCache() {
  if (typeof caches === "undefined") return false;
  return caches.delete(AUDIO_OFFLINE_CACHE);
}

/* ============================================================================
   MỤC 8A — BỘ SINH MÃ QR CODE CHUẨN ISO/IEC 18004 THUẦN JS (100% OFFLINE)
   Hỗ trợ Byte mode (UTF-8), ECC Level L, tự động chọn Version 1..10 (tối đa 271 bytes)
   ============================================================================ */

const QR_EXP = new Uint8Array(512);
const QR_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    QR_EXP[i] = x;
    QR_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) QR_EXP[i] = QR_EXP[i - 255];
})();

function gfMul(a, b) {
  return a === 0 || b === 0 ? 0 : QR_EXP[QR_LOG[a] + QR_LOG[b]];
}

function rsGeneratorPoly(deg) {
  let poly = [1];
  for (let i = 0; i < deg; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = QR_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Array(ecLen).fill(0);
  for (const b of data) {
    const factor = b ^ res.shift();
    res.push(0);
    if (factor !== 0) {
      for (let i = 0; i < ecLen; i++) res[i] ^= gfMul(gen[i + 1], factor);
    }
  }
  return res;
}

// Bảng Version 1..10, ECC Level L: [totalDataCodewords, ecPerBlock, blocksG1, dataG1, blocksG2, dataG2, alignCoords]
const QR_VERSIONS_L = [
  null,
  [19, 7, 1, 19, 0, 0, []],
  [34, 10, 1, 34, 0, 0, [6, 18]],
  [55, 15, 1, 55, 0, 0, [6, 22]],
  [80, 20, 1, 80, 0, 0, [6, 26]],
  [108, 26, 1, 108, 0, 0, [6, 30]],
  [136, 18, 2, 68, 0, 0, [6, 34]],
  [156, 20, 2, 78, 0, 0, [6, 22, 38]],
  [194, 24, 2, 97, 0, 0, [6, 24, 42]],
  [232, 30, 2, 116, 0, 0, [6, 26, 46]],
  [274, 18, 2, 68, 2, 69, [6, 28, 50]]
];

export function generateQrMatrix(text) {
  const bytes = new TextEncoder().encode(String(text || ""));
  let ver = 1;
  for (; ver <= 10; ver++) {
    const lenBits = ver <= 9 ? 8 : 16;
    const capBits = QR_VERSIONS_L[ver][0] * 8;
    if (4 + lenBits + bytes.length * 8 <= capBits) break;
  }
  if (ver > 10) {
    // Rút gọn an toàn nếu URL quá dài (>271 bytes)
    return generateQrMatrix(String(text).slice(0, 240));
  }

  const [totalData, ecPerBlock, b1, d1, b2, d2, align] = QR_VERSIONS_L[ver];
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, ver <= 9 ? 8 : 16);
  for (const b of bytes) pushBits(b, 8);
  const capBits = totalData * 8;
  for (let i = 0; i < 4 && bits.length < capBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  let padToggle = true;
  while (bits.length < capBits) {
    pushBits(padToggle ? 0xec : 0x11, 8);
    padToggle = !padToggle;
  }

  const dataCw = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    dataCw.push(b);
  }

  // Chia block & tính Reed-Solomon ECC
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let i = 0; i < b1; i++) {
    const blk = dataCw.slice(offset, offset + d1);
    offset += d1;
    dataBlocks.push(blk);
    ecBlocks.push(rsRemainder(blk, ecPerBlock));
  }
  for (let i = 0; i < b2; i++) {
    const blk = dataCw.slice(offset, offset + d2);
    offset += d2;
    dataBlocks.push(blk);
    ecBlocks.push(rsRemainder(blk, ecPerBlock));
  }

  const interleaved = [];
  const maxD = Math.max(d1, d2);
  for (let i = 0; i < maxD; i++) {
    for (const blk of dataBlocks) if (i < blk.length) interleaved.push(blk[i]);
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (const blk of ecBlocks) interleaved.push(blk[i]);
  }

  const size = ver * 4 + 17;
  const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

  const setMod = (r, c, dark, fn = true) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    mat[r][c] = dark ? 1 : 0;
    if (fn) isFunc[r][c] = 1;
  };

  const drawFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr, c = c0 + dc;
        if (r < 0 || c < 0 || r >= size || c >= size) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark = inOuter && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setMod(r, c, dark, true);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    setMod(6, i, i % 2 === 0, true);
    setMod(i, 6, i % 2 === 0, true);
  }

  // Alignment patterns
  for (const r of align) {
    for (const c of align) {
      if (isFunc[r][c]) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setMod(r + dr, c + dc, dark, true);
        }
      }
    }
  }

  // Reserve format info + dark module
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      setMod(8, i, false, true);
      setMod(i, 8, false, true);
    }
  }
  for (let i = size - 8; i < size; i++) {
    setMod(8, i, false, true);
    setMod(i, 8, false, true);
  }
  setMod(size - 8, 8, true, true);

  // Version info (>=7)
  if (ver >= 7) {
    let rem = ver;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
    const vbits = (ver << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = ((vbits >> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setMod(a, b, bit, true);
      setMod(b, a, bit, true);
    }
  }

  // Fill data bits zigzag + mask 0 ((r + c) % 2 === 0)
  const allBits = [];
  for (const cw of interleaved) {
    for (let i = 7; i >= 0; i--) allBits.push((cw >> i) & 1);
  }
  let bitIdx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (!isFunc[r][c]) {
          const raw = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          const masked = ((r + c) % 2 === 0) ? (raw ^ 1) : raw;
          mat[r][c] = masked;
        }
      }
    }
    upward = !upward;
  }

  // Write format info for ECC L (01) + Mask 0 (000) -> data=0b01000
  const fmtData = (0b01 << 3) | 0b000;
  let rem = fmtData;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
  const fmtBits = ((fmtData << 10) | rem) ^ 0x5412;

  for (let i = 0; i <= 5; i++) setMod(i, 8, ((fmtBits >> i) & 1) === 1, true);
  setMod(7, 8, ((fmtBits >> 6) & 1) === 1, true);
  setMod(8, 8, ((fmtBits >> 7) & 1) === 1, true);
  setMod(8, 7, ((fmtBits >> 8) & 1) === 1, true);
  for (let i = 9; i < 15; i++) setMod(8, 14 - i, ((fmtBits >> i) & 1) === 1, true);

  for (let i = 0; i < 8; i++) setMod(8, size - 1 - i, ((fmtBits >> i) & 1) === 1, true);
  for (let i = 8; i < 15; i++) setMod(size - 15 + i, 8, ((fmtBits >> i) & 1) === 1, true);

  return mat;
}

export function renderQrToSvg(text, quietZone = 3) {
  const mat = generateQrMatrix(text);
  const n = mat.length;
  const full = n + quietZone * 2;
  let path = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c] === 1) {
        path += `M${c + quietZone},${r + quietZone}h1v1h-1z`;
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" shape-rendering="crispEdges"><rect width="${full}" height="${full}" fill="#ffffff"/><path d="${path}" fill="#0f172a"/></svg>`;
}

export function renderQrCardPngDataUrl(url, title = "Cà Mau Satellite Pro", subtitle = "") {
  const mat = generateQrMatrix(url);
  const n = mat.length;
  const W = 720, H = 880;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#0b1325");
  grad.addColorStop(1, "#0f2744");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "700 22px 'Be Vietnam Pro', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("🛰️ CÀ MAU SATELLITE PRO · QR CHIA SẺ", W / 2, 62);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 28px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(String(title || "").slice(0, 36), W / 2, 108);

  if (subtitle) {
    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 18px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(String(subtitle).slice(0, 52), W / 2, 140);
  }

  // Khung trắng QR
  const boxSize = 520;
  const bx = (W - boxSize) / 2;
  const by = 175;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(bx, by, boxSize, boxSize, 26);
  ctx.fill();

  const pad = 34;
  const cell = (boxSize - pad * 2) / n;
  ctx.fillStyle = "#0f172a";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c] === 1) {
        ctx.fillRect(bx + pad + c * cell, by + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "600 19px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("Quét bằng Camera hoặc Zalo để mở ngay trên điện thoại", W / 2, 755);
  ctx.fillStyle = "#38bdf8";
  ctx.font = "500 17px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("nguyenthanhazt.tech/map/", W / 2, 800);

  return canvas.toDataURL("image/png");
}

/* ============================================================================
   MỤC 8B — HỘ CHIẾU DU LỊCH CỰC NAM (5 VÙNG CÀ MAU + XUẤT THẺ PNG HD)
   ============================================================================ */

const PASSPORT_KEY = "camau_passport_v170";

export const PASSPORT_ZONES = [
  {
    id: "zone_dat_mui",
    icon: "🧭",
    name: "Cực Nam Đất Mũi",
    desc: "Mũi Cà Mau GPS 0001, Rừng đước Năm Căn, Biển Khai Long",
    color: "#f59e0b",
    matchers: ["dat_mui", "dat-mui", "nam_can", "khai_long", "vqg_muicamau", "hon_khoai"]
  },
  {
    id: "zone_u_minh",
    icon: "🌲",
    name: "Rừng Tràm & Biển Tây",
    desc: "VQG U Minh Hạ, Sông Trẹm, Hòn Đá Bạc, Đầm Thị Tường, Sông Đốc",
    color: "#10b981",
    matchers: ["u_minh", "u-minh", "song_trem", "hon_da_bac", "hon-da-bac", "dam_thi_tuong", "dam-thi-tuong", "song_doc", "khanh_hoi"]
  },
  {
    id: "zone_trung_tam",
    icon: "🏛️",
    name: "Trung Tâm Cà Mau",
    desc: "Quảng trường Phan Ngọc Hiển, Chợ Cà Mau, Vườn Chim 19/5, Cầu Gành Hào",
    color: "#38bdf8",
    matchers: ["quang_truong_cm", "quang-truong", "cho_cm", "cho-ca-mau", "vuon_chim_cm", "vuon-chim", "ganh_hao", "san_bay"]
  },
  {
    id: "zone_bac_lieu",
    icon: "🎸",
    name: "Di Sản Phía Đông",
    desc: "Nhà Công tử Bạc Liêu, Nhà hát 3 Nón Lá, Cao Văn Lầu, Cánh đồng Điện gió",
    color: "#ec4899",
    matchers: ["cong_tu_bl", "cong-tu-bl", "quang_truong_bl", "bac-lieu-sq", "khu_luu_niem_cvl", "dien_gio", "nha_mat", "vuon_chim_bl"]
  },
  {
    id: "zone_tam_linh",
    icon: "🛕",
    name: "Hành Hương Tâm Linh",
    desc: "Nhà thờ Tắc Sậy, Mẹ Nam Hải, Chùa Xiêm Cán, Ghositaram, Tháp Vĩnh Hưng",
    color: "#a855f7",
    matchers: ["tac_say", "me_nam_hai", "xiem_can", "ghositaram", "vinh_hung", "chua_ba", "chua-ba", "monivongsa", "phat_to", "chau_thoi"]
  }
];

export function loadPassportState() {
  try {
    const raw = JSON.parse(localStorage.getItem(PASSPORT_KEY) || "{}");
    return {
      holderName: raw.holderName || "Du khách Yêu Miền Tây",
      stamps: raw.stamps && typeof raw.stamps === "object" ? raw.stamps : {},
      visitedPlaces: Array.isArray(raw.visitedPlaces) ? raw.visitedPlaces : []
    };
  } catch {
    return { holderName: "Du khách Yêu Miền Tây", stamps: {}, visitedPlaces: [] };
  }
}

export function savePassportState(data) {
  try {
    localStorage.setItem(PASSPORT_KEY, JSON.stringify(data));
  } catch {}
}

export function detectPassportZoneForPlace(place) {
  if (!place) return null;
  const hay = normalizeVi(`${place.refId || ""} ${place.id || ""} ${place.name || ""} ${place.ward || ""}`);
  for (const z of PASSPORT_ZONES) {
    if (z.matchers.some((m) => hay.includes(m.replace(/_/g, " ")) || hay.includes(m))) {
      return z;
    }
  }
  return null;
}

export function stampPassportForPlace(place, via = "check-in") {
  const zone = detectPassportZoneForPlace(place);
  if (!zone) return null;
  const data = loadPassportState();
  const isNewZone = !data.stamps[zone.id];
  if (isNewZone) {
    data.stamps[zone.id] = {
      at: new Date().toISOString(),
      placeName: place.shortName || place.name || zone.name,
      via
    };
  }
  const pname = place.shortName || place.name;
  if (pname && !data.visitedPlaces.includes(pname)) {
    data.visitedPlaces.push(pname);
  }
  savePassportState(data);
  return { zone, isNewZone, data };
}

export function stampPassportZoneDirect(zoneId, placeName = "") {
  const zone = PASSPORT_ZONES.find((z) => z.id === zoneId);
  if (!zone) return null;
  const data = loadPassportState();
  const isNew = !data.stamps[zone.id];
  data.stamps[zone.id] = {
    at: new Date().toISOString(),
    placeName: placeName || zone.name,
    via: "manual"
  };
  savePassportState(data);
  return { zone, isNew, data };
}

export function getPassportRank(stampCount) {
  if (stampCount >= 5) return { badge: "🏆 ĐẠI SỨ DU LỊCH CÀ MAU", sub: "Chinh phục trọn vẹn 5/5 vùng Tỉnh Cà Mau mới!" };
  if (stampCount >= 3) return { badge: "🌟 THỔ ĐỊA ĐẤT MŨI", sub: `Đã đóng ${stampCount}/5 dấu mộc vùng Cà Mau` };
  if (stampCount >= 1) return { badge: "🌸 NGƯỜI THƯƠNG MIỀN TÂY", sub: `Đã đóng ${stampCount}/5 dấu mộc vùng Cà Mau` };
  return { badge: "🧭 KHÁCH PHƯƠNG XA", sub: "Check-in hoặc hoàn thành Tour để nhận dấu mộc đầu tiên!" };
}

export function exportPassportPngDataUrl() {
  const data = loadPassportState();
  const stampedCount = PASSPORT_ZONES.filter((z) => Boolean(data.stamps[z.id])).length;
  const rank = getPassportRank(stampedCount);

  const W = 1080, H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#091224");
  grad.addColorStop(0.55, "#0d2542");
  grad.addColorStop(1, "#07182b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Viền vàng đồng sang trọng
  ctx.strokeStyle = "rgba(250, 204, 21, 0.55)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(38, 38, W - 76, H - 76, 36);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#facc15";
  ctx.font = "700 28px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("🇻🇳 HỘ CHIẾU DU LỊCH CỰC NAM", W / 2, 118);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 50px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("TỈNH CÀ MAU MỚI", W / 2, 184);

  ctx.fillStyle = "#7dd3fc";
  ctx.font = "600 25px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(`${rank.badge} · ${stampedCount}/5 VÙNG`, W / 2, 236);

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "500 22px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(`Chủ hộ chiếu: ${data.holderName} · ${new Date().toLocaleDateString("vi-VN")}`, W / 2, 282);

  // Vẽ 5 ô dấu mộc vùng
  PASSPORT_ZONES.forEach((z, idx) => {
    const stamped = data.stamps[z.id];
    const y = 338 + idx * 168;
    ctx.fillStyle = stamped ? "rgba(16, 185, 129, 0.16)" : "rgba(148, 163, 184, 0.08)";
    ctx.strokeStyle = stamped ? z.color : "rgba(148, 163, 184, 0.25)";
    ctx.lineWidth = stamped ? 3 : 1.5;
    ctx.beginPath();
    ctx.roundRect(84, y, W - 168, 144, 24);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.font = "44px sans-serif";
    ctx.fillText(z.icon, 120, y + 86);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 28px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(z.name, 196, y + 58);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 20px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(z.desc.slice(0, 56), 196, y + 95);

    ctx.fillStyle = stamped ? "#4ade80" : "#64748b";
    ctx.font = "700 20px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(
      stamped ? `✅ ĐÃ ĐÓNG DẤU · ${new Date(stamped.at).toLocaleDateString("vi-VN")}` : "⏳ Chưa khám phá",
      196,
      y + 125
    );
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 22px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("Cà Mau Satellite Pro v17 · nguyenthanhazt.tech/map/", W / 2, 1265);

  return canvas.toDataURL("image/png");
}
