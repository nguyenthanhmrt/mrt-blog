import { findMergedUnitAt, normalizeVi } from "./merged-admin.js";

/* Bảng màu ĐẬM & TƯƠNG PHẢN CAO cho 64 Xã, Phường trên nền ảnh vệ tinh */
const BOLD_WARD_COLORS = {
  55: "#ff2d55", // P. Bạc Liêu (đỏ hồng rực)
  56: "#f97316", // P. Vĩnh Trạch (cam đậm)
  57: "#00e5ff", // P. Hiệp Thành (xanh cyan sáng)
  58: "#facc15", // P. Giá Rai (vàng rực)
  59: "#d946ef", // P. Láng Tròn (tím magenta)
  60: "#00c2ff", // P. An Xuyên (xanh lam đậm)
  61: "#10f58c", // P. Lý Văn Lâm (xanh ngọc rực)
  62: "#ff9f0a", // P. Tân Thành (vàng cam đậm)
  63: "#b76cff"  // P. Hòa Thành (tím sáng đậm)
};

const BOLD_COMMUNE_PALETTE = [
  "#ff5c5c",
  "#ff9f1c",
  "#ffd60a",
  "#22e584",
  "#00d4ff",
  "#3b82f6",
  "#c084fc",
  "#f472b6",
  "#2dd4bf",
  "#fb7185"
];

export function getUnitBoldColor(unit) {
  if (!unit) return "#38bdf8";
  if (BOLD_WARD_COLORS[unit.no]) return BOLD_WARD_COLORS[unit.no];
  return BOLD_COMMUNE_PALETTE[(unit.no - 1) % BOLD_COMMUNE_PALETTE.length];
}

/* Chi tiết Khóm / Ấp ghép lại & trực thuộc cho các Phường và Xã trọng điểm Tỉnh Cà Mau mới (NQ 1655/NQ-UBTVQH15) */
export const UNIT_HAMLETS_MAP = {
  // === 09 PHƯỜNG MỚI (ĐỦ 100%) ===
  55: {
    note: "Gộp toàn bộ các khóm của 5 phường nội ô TP. Bạc Liêu cũ (P.1, P.2, P.3, P.7, P.8)",
    hamlets: ["Khóm 1 (P.1 cũ)", "Khóm 2 (P.1 cũ)", "Khóm 3 (P.1 cũ)", "Khóm 4", "Khóm 5", "Khóm 6", "Khóm 7", "Khóm 8", "Khóm 9", "Khóm 10", "Khu vực P.2 cũ", "Khu vực P.3 cũ", "Khu vực P.7 cũ", "Khu vực P.8 cũ"]
  },
  56: {
    note: "Gộp toàn bộ 8 khóm Phường 5 cũ và 8 ấp xã Vĩnh Trạch cũ chuyển thành khóm",
    hamlets: ["Khóm 1", "Khóm 2", "Khóm 3", "Khóm 4", "Khóm 5", "Khóm 6", "Khóm 7", "Khóm 8", "Khóm An Trạch Đông", "Khóm Bờ Xáng", "Khóm Công Điền", "Khóm Giáp Nước", "Khóm Kim Cấu", "Khóm Rạch Thăng", "Khóm Thào Lạng", "Khóm Vĩnh An"]
  },
  57: {
    note: "Gộp 16 khóm từ phường Nhà Mát, xã Hiệp Thành và xã Vĩnh Trạch Đông cũ",
    hamlets: ["Khóm Nhà Mát", "Khóm Đầu Lộ", "Khóm Chòm Xoài", "Khóm Giồng Nhãn", "Khóm Giồng Nhãn A", "Khóm Gò Cát", "Khóm Biển Đông A", "Khóm Biển Đông B", "Khóm Cái Dày", "Khóm Vĩnh Trạch Đông", "Khóm Tràm Một", "Khóm Xóm Lớn"]
  },
  58: {
    note: "Gộp 16 khóm/ấp từ Phường 1, phường Hộ Phòng, xã Phong Thạnh và xã Phong Thạnh A cũ",
    hamlets: ["Khóm 1", "Khóm 1A", "Khóm 2", "Khóm 4", "Khóm 4A", "Khóm 5", "Khóm 5A", "Khóm 18", "Khóm 21", "Khóm 22", "Khóm 23", "Khóm 24", "Khóm 25", "Khu Hộ Phòng", "Khu Phong Thạnh", "Khu Phong Thạnh A"]
  },
  59: {
    note: "Gộp 13 khóm/ấp từ phường Láng Tròn, xã Phong Tân và xã Phong Thạnh Đông cũ",
    hamlets: ["Khóm 2", "Khóm 3", "Khóm 5", "Khóm 7", "Khóm 9", "Khóm 13 (Ấp 13)", "Khóm 15", "Khóm 16", "Khóm 19", "Khóm 21", "Khu Phong Tân", "Khu Phong Thạnh Đông", "Khóm Xóm Lung"]
  },
  60: {
    note: "Sắp xếp thành 21 Khóm (Khóm 1–21) từ các khóm P.1, P.2, P.9, Tân Xuyên & các ấp xã An Xuyên cũ",
    hamlets: ["Khóm 1", "Khóm 2", "Khóm 3", "Khóm 4 (KĐT tái định cư)", "Khóm 5", "Khóm 6", "Khóm 7", "Khóm 8", "Khóm 9", "Khóm 10", "Khóm 11", "Khóm 12", "Khóm 13", "Khóm 14", "Khóm 15", "Khóm 16", "Khóm 17", "Khóm 18", "Khóm 19", "Khóm 20", "Khóm 21"]
  },
  61: {
    note: "Gộp các khóm Phường 8, các ấp xã Lý Văn Lâm và phần còn lại xã Lợi An cũ thành 12 khóm",
    hamlets: ["Khóm 1", "Khóm 2", "Khóm 4", "Khóm 5", "Khóm 7", "Khóm 8", "Khóm Bà Điều", "Khóm Bào Sơn", "Khóm Lung Dừa", "Khóm Tắc Thủ", "Khóm Tân Hưng", "Khóm Thạnh Điền"]
  },
  62: {
    note: "Tổ chức thành 21 Khóm (Khóm 1–21) từ P.5, Tân Thành và một phần P.6, P.7, Định Bình, Tắc Vân (vd: K1 từ K31–32 cũ; K2 từ K28–30 cũ; K7 KĐT Happy Home; K21 từ Cây Trâm & Cây Trâm A)",
    hamlets: ["Khóm 1", "Khóm 2", "Khóm 3", "Khóm 4", "Khóm 5", "Khóm 6", "Khóm 7 (Happy Home)", "Khóm 8", "Khóm 9", "Khóm 10", "Khóm 11", "Khóm 12", "Khóm 13", "Khóm 14", "Khóm 15", "Khóm 16", "Khóm 17", "Khóm 18", "Khóm 19", "Khóm 20", "Khóm 21 (Cây Trâm)"]
  },
  63: {
    note: "Gộp các ấp xã Hòa Tân, xã Hòa Thành và phần còn lại của P.6, P.7, xã Định Bình, xã Tắc Vân chuyển thành khóm",
    hamlets: ["Khóm Cái Nai", "Khóm Bùng Binh 1", "Khóm Cái Su", "Khóm Xóm Lẫm", "Khóm Gành Hào", "Khóm Hòa Đông", "Khóm Hòa Trung", "Khóm Tân Trung", "Khóm Tân Hóa", "Khóm Tân Phong", "Khóm Ba Dinh", "Khóm Cái Ngang", "Khóm 4", "Khóm 6", "Khóm 7"]
  },

  // === CÁC XÃ CÓ DANH SÁCH ẤP / KHÓM CỤ THỂ ===
  10: {
    note: "Gộp các ấp xã Khánh Hội, một phần xã Nguyễn Phích và phần còn lại xã Khánh Lâm",
    hamlets: ["Ấp 1", "Ấp 2", "Ấp 3", "Ấp 4", "Ấp 5", "Ấp 6", "Ấp 7", "Ấp 8", "Ấp 9", "Ấp 10", "Ấp 11", "Ấp 12", "Ấp 13", "Ấp 14", "Ấp 15", "Ấp 16", "Ấp 17"]
  },
  11: {
    note: "Gộp toàn bộ các ấp xã Khánh An và phần còn lại của xã Nguyễn Phích (vùng KCN Khánh An)",
    hamlets: ["Ấp 1", "Ấp 2", "Ấp 3", "Ấp 4", "Ấp 5", "Ấp 6", "Ấp 7", "Ấp 8", "Ấp 9", "Ấp 10"]
  },
  13: {
    note: "Gộp toàn bộ các ấp xã Đất Mũi, một phần xã Viên An và phần còn lại xã Tân Ân",
    hamlets: ["Ấp Mũi", "Ấp Cồn Mũi", "Ấp Rạch Tàu", "Ấp Rạch Tàu Đông", "Ấp Khai Long", "Ấp Kinh Đào", "Ấp Ông Trang", "Ấp Bãi Lớn"]
  },
  16: {
    note: "Gộp các ấp xã Khánh Bình Tây (gồm cụm đảo Hòn Đá Bạc), xã Khánh Bình Tây Bắc và một phần xã Trần Hợi",
    hamlets: ["Ấp Đá Bạc", "Ấp Kinh Hòn", "Ấp Kinh Hòn Bắc", "Ấp Cơi 5", "Ấp Cơi 6", "Ấp Mũi Tràm", "Ấp Lung Tràm"]
  },
  18: {
    note: "Gộp toàn bộ khóm thị trấn Sông Đốc (gồm cụm đảo Hòn Chuối) và một phần các ấp xã Phong Điền",
    hamlets: ["Khóm 1", "Khóm 2", "Khóm 3", "Khóm 4", "Khóm 5", "Khóm 6", "Khóm 7", "Khóm 8", "Khóm 9", "Khóm 10", "Đảo Hòn Chuối"]
  },
  20: {
    note: "Gộp các khóm thị trấn Thới Bình và toàn bộ các ấp xã Thới Bình cũ",
    hamlets: ["Khóm 1", "Khóm 2", "Khóm 3", "Ấp 1", "Ấp 2", "Ấp 3", "Ấp 4", "Ấp 5", "Ấp 6", "Ấp 7", "Ấp 8", "Ấp 9"]
  },
  23: {
    note: "Gộp toàn bộ các ấp của 3 xã Tân Bằng, Biển Bạch Đông và Biển Bạch",
    hamlets: ["Ấp Cái Sắn", "Ấp Hà Phúc Ứng", "Ấp Huỳnh Nuôi", "Ấp Lê Giáo", "Ấp Nguyễn Huế", "Ấp Nguyễn Tòng", "Ấp Phước Hòa", "Ấp Quyền Thiện", "Ấp Tân Bằng", "Ấp Tấn Công", "Ấp Thanh Tùng", "Ấp Trương Thoại", "Ấp Sông Trẹm"]
  },
  24: {
    note: "Gộp các ấp xã Lâm Hải, xã Đất Mới, một phần TT Năm Căn, xã Hàm Rồng và phần còn lại xã Viên An",
    hamlets: ["Ấp Bù Mắt", "Ấp Cây Thơ", "Ấp Cồn Cát", "Ấp Kênh Tắc", "Ấp Lâm Hải", "Ấp Nà Chim", "Ấp Ông Do", "Ấp Sa Phô", "Ấp Tắc Năm Căn", "Ấp Trại Lưới", "Ấp Trường Đức", "Ấp Xẻo Sao", "Ấp Xẻo Thùng", "Ấp Xóm Mới"]
  },
  25: {
    note: "Gộp toàn bộ xã Hàng Vịnh cùng phần còn lại thị trấn Năm Căn và xã Hàm Rồng",
    hamlets: ["Khóm 1", "Khóm 2", "Khóm 3", "Khóm 4", "Khóm 5", "Khóm 6", "Khóm 7", "Khóm 8", "Ấp Hàng Vịnh", "Ấp Xóm Lớn"]
  },
  38: {
    note: "Gộp toàn bộ các ấp xã Ninh Thạnh Lợi A và xã Ninh Thạnh Lợi",
    hamlets: ["Ấp Cai Giảng", "Ấp Cây Cui", "Ấp Chòm Cao", "Ấp Chủ Chọt", "Ấp Kos Thum", "Ấp Ngô Kim", "Ấp Nhà Lầu I", "Ấp Nhà Lầu II", "Ấp Ninh Thạnh Đông", "Ấp Ninh Thạnh Tây", "Ấp Thống Nhất", "Ấp Xẻo Dừng", "Ấp Xẻo Gừa"]
  },
  48: {
    note: "Gộp toàn bộ các khóm thị trấn Phước Long và các ấp xã Vĩnh Phú Đông",
    hamlets: ["Khóm Long Đức", "Khóm Long Hải", "Khóm Long Hậu", "Khóm Long Hòa", "Khóm Long Thành", "Khóm Phước Hậu", "Khóm Phước Mỹ", "Khóm Phước Thành", "Khóm Phước Thuận", "Khóm Phước Tường", "Ấp Vĩnh Lộc", "Ấp Vĩnh Phú"]
  },
  51: {
    note: "Gộp toàn bộ các ấp xã Hưng Phú và xã Vĩnh Thanh",
    hamlets: ["Ấp Bình Thiện", "Ấp Mỹ Hòa", "Ấp Mỹ Phú Đông", "Ấp Mỹ Phú Tây", "Ấp Mỹ Trinh", "Ấp Mỹ Tường", "Ấp Tường Thắng", "Ấp Vĩnh Bình", "Ấp Vĩnh Đông", "Ấp Vĩnh Hòa", "Ấp Vĩnh Hồng", "Ấp Vĩnh Tường"]
  },
  54: {
    note: "Gộp toàn bộ các ấp của 3 xã Vĩnh Hưng, Vĩnh Hưng A và Châu Thới",
    hamlets: ["Ấp Bà Chăng", "Ấp Bào Sen", "Ấp Bắc Hưng", "Ấp Công Điền", "Ấp Đông Hưng", "Ấp Giồng Bướm", "Ấp Mỹ Phú Đông", "Ấp Mỹ Trung", "Ấp Nam Hưng", "Ấp Tam Hưng", "Ấp Thạnh Hưng 1", "Ấp Thạnh Hưng 2", "Ấp Thới Chiến", "Ấp Trà Hất", "Ấp Tràm 1", "Ấp Trung Hưng", "Ấp Vĩnh Hưng", "Ấp Xóm Lớn"]
  },
  64: {
    note: "Xã duy nhất giữ nguyên toàn bộ địa giới và hệ thống ấp hiện hữu theo NQ 1655/NQ-UBTVQH15",
    hamlets: ["Ấp Bào Nhàn", "Ấp Đường Đào", "Ấp Tắc Thủ", "Ấp Cái Bát", "Ấp Cây Khô", "Ấp Tân Lợi", "Ấp Xóm Mới"]
  }
};

/* Làm sạch câu mô tả ghép xã/phường và tách thành mảng từng đơn vị cũ dễ đọc */
export function parseMergedSources(rawDetail) {
  let clean = String(rawDetail || "")
    .replace(/\s*sau khi sắp xếp theo quy định tại khoản[^,.;)]+/gi, "")
    .replace(/\s*\(phần còn lại\)/gi, "")
    .replace(/\bcác xã\s+/gi, "")
    .replace(/\bcác phường\s+/gi, "")
    .replace(/\s+/g, " ")
    .replace(/,\s*$/, "")
    .trim();

  if (!clean) return { cleanText: "", items: [] };
  if (/giữ nguyên/i.test(clean)) {
    return { cleanText: clean, items: ["Giữ nguyên hiện trạng (không sáp nhập)"] };
  }

  const parts = clean
    .split(/\s*,\s*|\s+và\s+/i)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2);

  return { cleanText: clean, items: parts };
}

/**
 * Tạo gói thông tin ghi chú đầy đủ khi người dùng chọn 1 xã hoặc phường:
 * - Ghép từ xã/phường/thị trấn nào
 * - Ghép từ các ấp/khóm nào
 */
export function getUnitMergeInfo(unit, wardExtra = null, extraOsmHamlets = []) {
  const rawDetail = wardExtra?.mergedFrom || unit?.detail || "";
  const { cleanText, items: mergedUnits } = parseMergedSources(rawDetail);
  const preset = UNIT_HAMLETS_MAP[unit?.no];

  // Khử trùng danh sách ấp/khóm (giữa bảng chuẩn và bổ sung OSM)
  const seen = new Set();
  const hamlets = [];
  for (const h of [...(preset?.hamlets || []), ...(extraOsmHamlets || [])]) {
    const cleanH = String(h || "").trim();
    if (!cleanH) continue;
    const key = normalizeVi(cleanH).replace(/^(ap|khom)\s+/, "");
    if (!seen.has(key)) {
      seen.add(key);
      hamlets.push(cleanH);
    }
  }

  const hamletsNote = preset?.note
    || (hamlets.length
      ? `Gồm các ấp/khóm thuộc ${cleanText}`
      : unit?.no === 64
        ? "Giữ nguyên toàn bộ hệ thống ấp hiện hữu."
        : `Gộp toàn bộ các ấp/khóm của ${cleanText} theo NQ 1655/NQ-UBTVQH15.`);

  return {
    no: unit?.no,
    name: unit?.name || "",
    type: unit?.type || "xa",
    color: getUnitBoldColor(unit),
    mergedFromText: cleanText,
    mergedUnits,
    hamletsNote,
    hamlets
  };
}

export function buildUnitTooltipHtml(unit, wardExtra = null) {
  const info = getUnitMergeInfo(unit, wardExtra);
  const hamPreview = info.hamlets.length
    ? `<br/><span class="tt-hamlets">🏘️ Ấp/Khóm: ${info.hamlets.slice(0, 5).join(", ")}${info.hamlets.length > 5 ? ` (+${info.hamlets.length - 5})` : ""}</span>`
    : "";
  return `<strong>${info.type === "phuong" ? "🏙️" : "🌾"} ${info.name}</strong><br/><small>🧩 Ghép từ: ${info.mergedFromText.slice(0, 110)}${info.mergedFromText.length > 110 ? "…" : ""}</small>${hamPreview}`;
}

const unitOsmHamletCache = new Map();

/**
 * Tra cứu bổ sung tự động danh sách Ấp / Khóm từ OSM bên trong ranh giới của 1 xã/phường cụ thể.
 */
export async function fetchUnitHamletsOnline(unit) {
  if (!unit || !Array.isArray(unit.bbox) || unit.bbox.length < 4) return [];
  if (unitOsmHamletCache.has(unit.no)) return unitOsmHamletCache.get(unit.no);

  const [s, w, n, e] = unit.bbox;
  const query = `[out:json][timeout:8];(
    node["place"~"^(hamlet|quarter|neighbourhood|village|suburb)$"]["name"](${s},${w},${n},${e});
    nwr["name"~"^(Ấp |Khóm )",i](${s},${w},${n},${e});
  );out center 50;`;

  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), 7000);
  try {
    const res = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: `data=${encodeURIComponent(query)}`,
      signal: ctrl.signal
    });
    clearTimeout(tid);
    if (!res.ok) return [];
    const json = await res.json();
    const out = [];
    for (const el of json.elements || []) {
      const name = (el.tags?.["name:vi"] || el.tags?.name || "").trim();
      if (!name || name.length > 36) continue;
      if (el.tags?.highway || el.tags?.amenity || el.tags?.shop || el.tags?.building || el.tags?.waterway) continue;
      const lat = el.lat ?? el.center?.lat;
      const lng = el.lon ?? el.center?.lon;
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
      const inside = findMergedUnitAt(lat, lng);
      if (inside && inside.no === unit.no) out.push(name);
    }
    unitOsmHamletCache.set(unit.no, out);
    return out;
  } catch {
    clearTimeout(tid);
    return [];
  }
}
