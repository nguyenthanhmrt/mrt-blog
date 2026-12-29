/* ============================================================================
   Việt Nam Satellite Pro 2026 — v4.0 Flagship Module
   Trọn bộ 6 Gói Cao Cấp:
   1. ⛰️ Địa hình Núi 3D DEM (AWS Terrarium) & Biểu đồ Độ cao Tuyến Đường / GIS
   2. 💨 Trung Tâm Khí Tượng: AQI/PM2.5, Dự báo 7 ngày, 24h Chart & Lớp Gió Động Canvas
   3. 🧠 Trợ Lý Lập Kế Hoạch Xuyên Việt Thông Minh + Xuất Ảnh HD/PDF + QR
   4. 📔 Nhật Ký Hành Trình Ảnh Thật (IndexedDB) + Backup .vnmap-backup + Travel Replay
   5. 🔎 Kính Lúp Soi Vệ Tinh Kép (X-Ray) & Chuyển Đổi Tọa Độ Quốc Gia WGS-84 ↔ VN-2000
   6. 🎬 Chế Độ Trình Chiếu Điện Ảnh Cinema / TV & Phím Tắt PC Pro
   ============================================================================ */

import { VN_PROVINCES_34 } from "./vn-provinces.js";
import { VN_LANDMARKS } from "./vn-tours.js";
import { VN_FOOD_34, renderQrSvg } from "./vn-food-passport.js";

/* ============================================================================
   GÓI 1 — ĐỊA HÌNH 3D DEM & BIỂU ĐỒ ĐỘ CAO (ELEVATION PROFILE)
   ============================================================================ */
export const TERRARIUM_DEM_TILES = [
  "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"
];

export function haversineKm(aLat, aLng, bLat, bLng) {
  const R = 6371;
  const dLat = ((bLat - aLat) * Math.PI) / 180;
  const dLng = ((bLng - aLng) * Math.PI) / 180;
  const s1 = Math.sin(dLat / 2);
  const s2 = Math.sin(dLng / 2);
  const q = s1 * s1 + Math.cos((aLat * Math.PI) / 180) * Math.cos((bLat * Math.PI) / 180) * s2 * s2;
  return R * 2 * Math.atan2(Math.sqrt(q), Math.sqrt(Math.max(0, 1 - q)));
}

export function sampleLatLngPath(coordsLatLng = [], maxSamples = 26) {
  if (!Array.isArray(coordsLatLng) || coordsLatLng.length < 2) return [];
  const cum = [0];
  for (let i = 1; i < coordsLatLng.length; i++) {
    const [la1, ln1] = coordsLatLng[i - 1];
    const [la2, ln2] = coordsLatLng[i];
    cum.push(cum[i - 1] + haversineKm(la1, ln1, la2, ln2));
  }
  const totalKm = cum[cum.length - 1];
  const n = Math.max(2, Math.min(maxSamples, Math.max(coordsLatLng.length, 16)));
  const out = [];
  for (let k = 0; k < n; k++) {
    const target = (totalKm * k) / (n - 1);
    let idx = 0;
    while (idx < cum.length - 2 && cum[idx + 1] < target) idx++;
    const segLen = Math.max(1e-9, cum[idx + 1] - cum[idx]);
    const t = Math.max(0, Math.min(1, (target - cum[idx]) / segLen));
    const lat = coordsLatLng[idx][0] + (coordsLatLng[idx + 1][0] - coordsLatLng[idx][0]) * t;
    const lng = coordsLatLng[idx][1] + (coordsLatLng[idx + 1][1] - coordsLatLng[idx][1]) * t;
    out.push({ lat: Number(lat.toFixed(5)), lng: Number(lng.toFixed(5)), distKm: Number(target.toFixed(2)) });
  }
  return out;
}

export async function fetchElevationProfile(coordsLatLng = [], maxSamples = 26) {
  const pts = sampleLatLngPath(coordsLatLng, maxSamples);
  if (pts.length < 2) return null;
  const lats = pts.map((p) => p.lat).join(",");
  const lngs = pts.map((p) => p.lng).join(",");
  const url = `https://api.open-meteo.com/v1/elevation?latitude=${lats}&longitude=${lngs}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Elevation HTTP ${res.status}`);
  const data = await res.json();
  const elevs = Array.isArray(data?.elevation) ? data.elevation : [];
  if (elevs.length !== pts.length) throw new Error("Elevation mismatch");

  let minM = Infinity;
  let maxM = -Infinity;
  let gainM = 0;
  let lossM = 0;
  const profile = pts.map((p, i) => {
    const m = Math.round(Number(elevs[i]) || 0);
    if (m < minM) minM = m;
    if (m > maxM) maxM = m;
    if (i > 0) {
      const diff = m - Math.round(Number(elevs[i - 1]) || 0);
      if (diff > 0) gainM += diff;
      else lossM += Math.abs(diff);
    }
    return { ...p, elevM: m };
  });
  return {
    points: profile,
    minM,
    maxM,
    gainM,
    lossM,
    totalKm: profile[profile.length - 1].distKm
  };
}

export function renderElevationSvg(profile) {
  if (!profile || !profile.points?.length) return "";
  const W = 320;
  const H = 104;
  const padL = 32;
  const padR = 10;
  const padT = 14;
  const padB = 20;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const pts = profile.points;
  const minY = Math.min(0, profile.minM);
  const maxY = Math.max(minY + 20, profile.maxM);
  const spanY = maxY - minY;
  const maxX = Math.max(0.01, profile.totalKm);

  const xy = pts.map((p) => {
    const x = padL + (p.distKm / maxX) * plotW;
    const y = padT + plotH - ((p.elevM - minY) / spanY) * plotH;
    return [Number(x.toFixed(1)), Number(y.toFixed(1)), p.elevM];
  });
  const lineD = xy.map((c, i) => `${i === 0 ? "M" : "L"}${c[0]},${c[1]}`).join(" ");
  const areaD = `${lineD} L${xy[xy.length - 1][0]},${padT + plotH} L${xy[0][0]},${padT + plotH} Z`;
  const peak = xy.reduce((best, cur) => (cur[2] > best[2] ? cur : best), xy[0]);

  return `
    <div class="elev-box">
      <div class="elev-stats">
        <span>⛰️ Cao nhất: <strong>${profile.maxM}m</strong></span>
        <span>↗ Leo: <strong>+${profile.gainM}m</strong></span>
        <span>↘ Xuống: <strong>-${profile.lossM}m</strong></span>
      </div>
      <svg viewBox="0 0 ${W} ${H}" class="elev-svg" aria-label="Biểu đồ mặt cắt độ cao địa hình">
        <defs>
          <linearGradient id="elevFillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.65"/>
            <stop offset="60%" stop-color="#10b981" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.06"/>
          </linearGradient>
        </defs>
        <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="rgba(148,163,184,0.22)" stroke-dasharray="3 3"/>
        <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="rgba(148,163,184,0.35)"/>
        <path d="${areaD}" fill="url(#elevFillGrad)"/>
        <path d="${lineD}" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="${peak[0]}" cy="${peak[1]}" r="3.6" fill="#fbbf24" stroke="#0f172a" stroke-width="1.2"/>
        <text x="${padL - 4}" y="${padT + 4}" text-anchor="end" fill="#94a3b8" font-size="9">${maxY}m</text>
        <text x="${padL - 4}" y="${padT + plotH}" text-anchor="end" fill="#94a3b8" font-size="9">${minY}m</text>
        <text x="${padL}" y="${H - 5}" fill="#94a3b8" font-size="9">0 km</text>
        <text x="${W - padR}" y="${H - 5}" text-anchor="end" fill="#94a3b8" font-size="9">${profile.totalKm >= 10 ? Math.round(profile.totalKm) : profile.totalKm} km</text>
      </svg>
    </div>
  `;
}

/* ============================================================================
   GÓI 2 — TRUNG TÂM KHÍ TƯỢNG: AQI/PM2.5 · DỰ BÁO 7 NGÀY · LỚP GIÓ ĐỘNG
   ============================================================================ */
export function classifyAqiVi(aqi) {
  const n = Number(aqi);
  if (!Number.isFinite(n)) return { label: "Chưa rõ", color: "#94a3b8", advice: "Đang cập nhật dữ liệu quan trắc." };
  if (n <= 50) return { label: "Tốt · Trong lành", color: "#10b981", advice: "Không khí rất sạch, lý tưởng cho du lịch & hoạt động ngoài trời." };
  if (n <= 100) return { label: "Trung bình", color: "#eab308", advice: "Chấp nhận được; người nhạy cảm hô hấp nên lưu ý khi vận động mạnh." };
  if (n <= 150) return { label: "Kém (nhạy cảm)", color: "#f97316", advice: "Nên đeo khẩu trang lọc bụi mịn PM2.5 khi ra đường." };
  if (n <= 200) return { label: "Xấu · Ô nhiễm", color: "#ef4444", advice: "Hạn chế hoạt động ngoài trời kéo dài, đeo khẩu trang chống bụi mịn." };
  return { label: "Rất xấu · Cảnh báo", color: "#a855f7", advice: "Tránh vận động ngoài trời, đóng cửa và dùng máy lọc không khí." };
}

export function weatherCodeToIconVi(code) {
  const c = Number(code);
  if (c === 0) return { emoji: "☀️", text: "Quang đãng" };
  if (c <= 3) return { emoji: "⛅", text: "Ít mây" };
  if (c === 45 || c === 48) return { emoji: "🌫️", text: "Sương mù" };
  if (c >= 51 && c <= 67) return { emoji: "🌧️", text: "Mưa rào" };
  if (c >= 80 && c <= 82) return { emoji: "🌦️", text: "Mưa rào rải rác" };
  if (c >= 95) return { emoji: "⛈️", text: "Dông sét" };
  return { emoji: "🌤️", text: "Có mây" };
}

export async function fetchClimateCenter(lat, lng) {
  const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,wind_direction_10m,weather_code&hourly=temperature_2m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset&forecast_days=7&timezone=Asia%2FHo_Chi_Minh`;
  const aUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&current=us_aqi,pm2_5,pm10,nitrogen_dioxide,ozone&timezone=Asia%2FHo_Chi_Minh`;
  const [wRes, aRes] = await Promise.allSettled([fetch(wUrl).then((r) => r.json()), fetch(aUrl).then((r) => r.json())]);
  const w = wRes.status === "fulfilled" ? wRes.value : {};
  const a = aRes.status === "fulfilled" ? aRes.value : {};

  const cur = w?.current || {};
  const aq = a?.current || {};
  const aqiVal = Number.isFinite(aq.us_aqi) ? Math.round(aq.us_aqi) : null;
  const aqiMeta = classifyAqiVi(aqiVal);
  const wMeta = weatherCodeToIconVi(cur.weather_code);

  const dailyTimes = w?.daily?.time || [];
  const days = dailyTimes.map((iso, i) => {
    const dt = new Date(`${iso}T00:00:00`);
    const wd = i === 0 ? "Hôm nay" : ["CN", "T2", "T3", "T4", "T5", "T6", "T7"][dt.getDay()];
    const wi = weatherCodeToIconVi(w.daily.weather_code?.[i]);
    return {
      iso,
      dayLabel: `${wd} ${iso.slice(8, 10)}/${iso.slice(5, 7)}`,
      emoji: wi.emoji,
      text: wi.text,
      tMin: Math.round(w.daily.temperature_2m_min?.[i] ?? 22),
      tMax: Math.round(w.daily.temperature_2m_max?.[i] ?? 30),
      rainPct: Math.round(w.daily.precipitation_probability_max?.[i] ?? 0)
    };
  });

  const hourlyTemps = (w?.hourly?.temperature_2m || []).slice(0, 24).map((t) => Math.round(Number(t) || 25));
  const hourlyRain = (w?.hourly?.precipitation_probability || []).slice(0, 24).map((p) => Math.round(Number(p) || 0));

  return {
    temp: cur.temperature_2m != null ? Math.round(cur.temperature_2m) : null,
    feelsLike: cur.apparent_temperature != null ? Math.round(cur.apparent_temperature) : null,
    humidity: cur.relative_humidity_2m != null ? Math.round(cur.relative_humidity_2m) : null,
    windKmh: cur.wind_speed_10m != null ? Math.round(cur.wind_speed_10m) : 12,
    windDeg: cur.wind_direction_10m != null ? Math.round(cur.wind_direction_10m) : 120,
    weatherEmoji: wMeta.emoji,
    weatherText: wMeta.text,
    aqi: aqiVal,
    aqiMeta,
    pm25: aq.pm2_5 != null ? Number(aq.pm2_5).toFixed(1) : "—",
    pm10: aq.pm10 != null ? Number(aq.pm10).toFixed(1) : "—",
    uvMax: w?.daily?.uv_index_max?.[0] != null ? Number(w.daily.uv_index_max[0]).toFixed(1) : "—",
    sunrise: (w?.daily?.sunrise?.[0] || "—").slice(11, 16),
    sunset: (w?.daily?.sunset?.[0] || "—").slice(11, 16),
    hourlyTemps,
    hourlyRain,
    days
  };
}

export function renderHourlyTempSvg(temps = [], rain = []) {
  if (temps.length < 4) return "";
  const W = 310;
  const H = 82;
  const padL = 24;
  const padR = 8;
  const padT = 12;
  const padB = 18;
  const minT = Math.min(...temps) - 1;
  const maxT = Math.max(...temps) + 1;
  const span = Math.max(2, maxT - minT);
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const pts = temps.map((t, i) => {
    const x = padL + (i / (temps.length - 1)) * plotW;
    const y = padT + plotH - ((t - minT) / span) * plotH;
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const bars = rain.slice(0, temps.length).map((r, i) => {
    const x = padL + (i / (temps.length - 1)) * plotW;
    const bh = (Math.min(100, r) / 100) * (plotH * 0.55);
    return `<rect x="${(x - 2.5).toFixed(1)}" y="${(padT + plotH - bh).toFixed(1)}" width="5" height="${bh.toFixed(1)}" rx="2" fill="rgba(56,189,248,0.35)"/>`;
  }).join("");
  return `
    <svg viewBox="0 0 ${W} ${H}" class="elev-svg" aria-label="Biểu đồ nhiệt độ và xác suất mưa 24 giờ">
      ${bars}
      <path d="${path}" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linejoin="round"/>
      <text x="${padL - 4}" y="${padT + 4}" text-anchor="end" fill="#94a3b8" font-size="9">${Math.round(maxT)}°</text>
      <text x="${padL - 4}" y="${padT + plotH}" text-anchor="end" fill="#94a3b8" font-size="9">${Math.round(minT)}°</text>
      <text x="${padL}" y="${H - 4}" fill="#94a3b8" font-size="9">00h</text>
      <text x="${padL + plotW * 0.5}" y="${H - 4}" text-anchor="middle" fill="#94a3b8" font-size="9">12h</text>
      <text x="${W - padR}" y="${H - 4}" text-anchor="end" fill="#94a3b8" font-size="9">23h · 💧Mưa</text>
    </svg>
  `;
}

export class WindFlowOverlay {
  constructor(canvasEl) {
    this.canvas = canvasEl;
    this.ctx = canvasEl ? canvasEl.getContext("2d") : null;
    this.active = false;
    this.raf = null;
    this.particles = [];
    this.windDeg = 135;
    this.windKmh = 18;
  }

  setWind(windDeg = 135, windKmh = 18) {
    this.windDeg = Number(windDeg) || 135;
    this.windKmh = Math.max(4, Math.min(80, Number(windKmh) || 16));
  }

  resize() {
    if (!this.canvas) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    if (this.ctx) this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    if (!this.canvas || !this.ctx) return;
    this.active = true;
    this.canvas.classList.remove("hidden");
    this.resize();
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    const count = w < 600 ? 78 : 130;
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      age: Math.random() * 90,
      maxAge: 60 + Math.random() * 70
    }));
    const tick = () => {
      if (!this.active) return;
      const cw = this.canvas.clientWidth || window.innerWidth;
      const ch = this.canvas.clientHeight || window.innerHeight;
      const ctx = this.ctx;
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = "rgba(0,0,0,0.9)";
      ctx.fillRect(0, 0, cw, ch);
      ctx.globalCompositeOperation = "source-over";

      // Hướng gió thổi TỚI = (windDeg + 180)
      const rad = (((this.windDeg + 180) - 90) * Math.PI) / 180;
      const baseSpeed = 0.7 + (this.windKmh / 24) * 1.4;

      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      for (const p of this.particles) {
        const swirl = Math.sin(p.x * 0.008 + p.y * 0.008) * 0.28;
        const vx = Math.cos(rad + swirl) * baseSpeed;
        const vy = Math.sin(rad + swirl) * baseSpeed;
        const nx = p.x + vx;
        const ny = p.y + vy;
        ctx.strokeStyle = this.windKmh >= 30 ? "rgba(251,191,36,0.72)" : "rgba(56,189,248,0.68)";
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        p.x = nx;
        p.y = ny;
        p.age += 1;
        if (p.age > p.maxAge || p.x < -10 || p.x > cw + 10 || p.y < -10 || p.y > ch + 10) {
          p.x = Math.random() * cw;
          p.y = Math.random() * ch;
          p.age = 0;
        }
      }
      this.raf = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(tick);
  }

  stop() {
    this.active = false;
    cancelAnimationFrame(this.raf);
    this.raf = null;
    if (this.ctx && this.canvas) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.canvas.classList.add("hidden");
    }
  }
}

/* ============================================================================
   GÓI 3 — TRỢ LÝ LẬP KẾ HOẠCH DU LỊCH XUYÊN VIỆT THÔNG MINH
   ============================================================================ */
const STYLE_PROVINCE_POOLS = {
  all: ["ha-noi", "quang-ninh", "ninh-binh", "lao-cai", "hue", "da-nang", "khanh-hoa", "lam-dong", "tp-hcm", "can-tho", "an-giang", "ca-mau"],
  sea: ["quang-ninh", "hai-phong", "thanh-hoa", "da-nang", "gia-lai", "khanh-hoa", "lam-dong", "an-giang", "ca-mau"],
  mountain: ["lao-cai", "tuyen-quang", "cao-bang", "son-la", "lai-chau", "dien-bien", "thai-nguyen", "dak-lak", "lam-dong", "quang-ngai"],
  heritage: ["ha-noi", "phu-tho", "ninh-binh", "bac-ninh", "thanh-hoa", "nghe-an", "quang-tri", "hue", "da-nang", "tp-hcm", "tay-ninh"],
  food: ["ha-noi", "hai-phong", "nghe-an", "hue", "da-nang", "khanh-hoa", "tp-hcm", "dong-thap", "can-tho", "vinh-long", "ca-mau"]
};

const BUDGET_RATES_VND = {
  economy: { label: "Tiết kiệm", hotel: 450000, food: 300000, ticket: 180000 },
  standard: { label: "Tiêu chuẩn", hotel: 1050000, food: 550000, ticket: 320000 },
  luxury: { label: "Cao cấp", hotel: 2600000, food: 1100000, ticket: 650000 }
};

export function formatVnd(amount) {
  const m = Math.round(amount / 10000) * 10000;
  return `${m.toLocaleString("vi-VN")}đ`;
}

export function generateSmartTripPlan({
  originId = "tp-hcm",
  days = 5,
  budget = "standard",
  transport = "car",
  style = "all"
} = {}) {
  const nDays = Math.max(2, Math.min(10, Number(days) || 5));
  const origin = VN_PROVINCES_34.find((p) => p.id === originId) || VN_PROVINCES_34[0];
  const poolIds = STYLE_PROVINCE_POOLS[style] || STYLE_PROVINCE_POOLS.all;
  const candidates = poolIds
    .map((id) => VN_PROVINCES_34.find((p) => p.id === id))
    .filter((p) => p && p.id !== origin.id);

  // Chọn chuỗi tỉnh tối ưu bằng nearest-neighbor từ điểm xuất phát
  const maxStops = Math.min(candidates.length, Math.max(2, Math.min(nDays, Math.ceil(nDays * 0.85))));
  const chosen = [origin];
  const remaining = [...candidates];
  while (chosen.length < maxStops && remaining.length) {
    const last = chosen[chosen.length - 1];
    remaining.sort((a, b) => haversineKm(last.lat, last.lng, a.lat, a.lng) - haversineKm(last.lat, last.lng, b.lat, b.lng));
    // Nếu đi máy bay, cho phép nhảy xa hơn để khám phá liên miền
    const pickIdx = transport === "flight" && remaining.length > 2 && chosen.length === 1
      ? Math.min(remaining.length - 1, Math.floor(remaining.length / 2))
      : 0;
    chosen.push(remaining.splice(pickIdx, 1)[0]);
  }

  let totalKm = 0;
  const itinerary = [];
  for (let d = 0; d < nDays; d++) {
    const stopIdx = Math.min(chosen.length - 1, Math.floor((d / nDays) * chosen.length));
    const prov = chosen[stopIdx];
    const prevProv = d > 0 ? chosen[Math.min(chosen.length - 1, Math.floor(((d - 1) / nDays) * chosen.length))] : null;
    const legKm = prevProv && prevProv.id !== prov.id ? Math.round(haversineKm(prevProv.lat, prevProv.lng, prov.lat, prov.lng) * 1.24) : 0;
    totalKm += legKm;
    const lms = VN_LANDMARKS.filter((l) => l.provinceId === prov.id);
    const foods = VN_FOOD_34.filter((f) => f.prov === prov.id);
    const lm = lms[d % Math.max(1, lms.length)] || {
      id: `p_${prov.id}`,
      name: prov.highlight.split(",")[0].trim(),
      shortName: prov.shortName,
      lat: prov.lat,
      lng: prov.lng,
      region: prov.region
    };
    const food = foods[d % Math.max(1, foods.length)] || null;
    itinerary.push({
      day: d + 1,
      province: prov,
      legKm,
      landmark: lm,
      food,
      summary: legKm > 0
        ? `Di chuyển ~${legKm} km tới ${prov.shortName} · Tham quan ${lm.shortName || lm.name}${food ? ` · Thưởng thức ${food.dish}` : ""}`
        : `Khám phá ${lm.shortName || lm.name} (${prov.shortName})${food ? ` · Ẩm thực: ${food.dish}` : ""}`
    });
  }

  const rate = BUDGET_RATES_VND[budget] || BUDGET_RATES_VND.standard;
  const hotelTotal = Math.max(1, nDays - 1) * rate.hotel;
  const foodTotal = nDays * rate.food;
  const ticketTotal = nDays * rate.ticket;
  const kmRate = transport === "moto" ? 950 : transport === "flight" ? 3200 : 2300;
  const transportTotal = Math.max(350000, Math.round(totalKm * kmRate));
  const grandTotal = hotelTotal + foodTotal + ticketTotal + transportTotal;

  const uniqueProvs = [...new Map(itinerary.map((x) => [x.province.id, x.province])).values()];
  const customStopIds = [...new Set(itinerary.map((x) => x.landmark?.id).filter((id) => id && VN_LANDMARKS.some((l) => l.id === id)))];

  return {
    origin,
    days: nDays,
    budget,
    budgetLabel: rate.label,
    transport,
    style,
    totalKm,
    provinces: uniqueProvs,
    itinerary,
    customStopIds,
    costs: {
      transport: transportTotal,
      hotel: hotelTotal,
      food: foodTotal,
      ticket: ticketTotal,
      total: grandTotal
    }
  };
}

export function renderTripPlanPng(plan, shareUrl = "https://nguyenthanhazt.tech/vnmap/") {
  const W = 1080;
  const H = 1440;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#07101f");
  bg.addColorStop(0.5, "#0d1b33");
  bg.addColorStop(1, "#081224");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(56,189,248,0.4)";
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, W - 56, H - 56);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "800 26px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("🇻🇳 VIỆT NAM SATELLITE PRO 2026 · SMART TRIP PLANNER", 64, 92);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 44px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(`Hành Trình ${plan.days} Ngày Từ ${plan.origin.shortName}`, 64, 154);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 24px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(`${plan.provinces.length} Tỉnh/Thành mới · ~${plan.totalKm.toLocaleString("vi-VN")} km · Hạng ${plan.budgetLabel}`, 64, 198);

  // Itinerary rows
  let y = 250;
  plan.itinerary.slice(0, 10).forEach((step) => {
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(64, y, W - 128, 78);
    ctx.fillStyle = "#fbbf24";
    ctx.font = "800 22px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(`NGÀY ${step.day}`, 84, y + 32);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 22px 'Be Vietnam Pro', sans-serif";
    ctx.fillText(`${step.province.name} — ${step.landmark.shortName || step.landmark.name}`, 206, y + 32);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 18px 'Be Vietnam Pro', sans-serif";
    const sub = `${step.legKm > 0 ? `🚗 ~${step.legKm} km · ` : ""}${step.food ? `🍜 ${step.food.dish} (${step.food.price})` : step.province.highlight.slice(0, 56)}`;
    ctx.fillText(sub.slice(0, 68), 206, y + 60);
    y += 88;
  });

  // Cost summary box
  const cy = Math.max(y + 12, 1140);
  ctx.fillStyle = "rgba(16,185,129,0.14)";
  ctx.fillRect(64, cy, 670, 190);
  ctx.fillStyle = "#34d399";
  ctx.font = "800 26px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(`💰 DỰ TOÁN TỔNG: ${formatVnd(plan.costs.total)}`, 86, cy + 44);
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "600 20px 'Be Vietnam Pro', sans-serif";
  ctx.fillText(`• Di chuyển: ${formatVnd(plan.costs.transport)}   • Lưu trú: ${formatVnd(plan.costs.hotel)}`, 86, cy + 88);
  ctx.fillText(`• Ẩm thực: ${formatVnd(plan.costs.food)}   • Vé tham quan: ${formatVnd(plan.costs.ticket)}`, 86, cy + 124);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 17px 'Be Vietnam Pro', sans-serif";
  ctx.fillText("Quét mã QR để mở tuyến hành trình 3D tại nguyenthanhazt.tech/vnmap", 86, cy + 166);

  // QR block right side
  const qrSvg = renderQrSvg(shareUrl, 190);
  const img = new Image();
  return new Promise((resolve) => {
    img.onload = () => {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(W - 266, cy, 202, 202);
      ctx.drawImage(img, W - 260, cy + 6, 190, 190);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => resolve(canvas.toDataURL("image/png"));
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qrSvg)}`;
  });
}

/* ============================================================================
   GÓI 4 — NHẬT KÝ HÀNH TRÌNH ẢNH THẬT (IndexedDB) + .vnmap-backup + REPLAY
   ============================================================================ */
const JOURNAL_DB = "vn_sat_journal_v1";
const JOURNAL_STORE = "entries";

function openJournalDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") { reject(new Error("No IndexedDB")); return; }
    const req = indexedDB.open(JOURNAL_DB, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(JOURNAL_STORE)) {
        db.createObjectStore(JOURNAL_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function listJournalEntries() {
  try {
    const db = await openJournalDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(JOURNAL_STORE, "readonly");
      const req = tx.objectStore(JOURNAL_STORE).getAll();
      req.onsuccess = () => {
        const list = (req.result || []).sort((a, b) => (b.date || "").localeCompare(a.date || "") || (b.createdAt || 0) - (a.createdAt || 0));
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function saveJournalEntry(entry) {
  const item = {
    id: entry.id || `jn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    provinceId: entry.provinceId || "ha-noi",
    provinceName: entry.provinceName || "Việt Nam",
    date: entry.date || new Date().toISOString().slice(0, 10),
    title: String(entry.title || "Kỷ niệm hành trình").trim(),
    note: String(entry.note || "").trim(),
    rating: Math.max(1, Math.min(5, Number(entry.rating) || 5)),
    lat: Number(entry.lat) || 16.05,
    lng: Number(entry.lng) || 106.2,
    photoDataUrl: entry.photoDataUrl || "",
    createdAt: entry.createdAt || Date.now()
  };
  const db = await openJournalDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(JOURNAL_STORE, "readwrite");
    tx.objectStore(JOURNAL_STORE).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  return item;
}

export async function deleteJournalEntry(id) {
  const db = await openJournalDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(JOURNAL_STORE, "readwrite");
    tx.objectStore(JOURNAL_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function compressImageFile(file, maxW = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Read file failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Decode image failed"));
      img.onload = () => {
        const scale = Math.min(1, maxW / Math.max(img.width, img.height, 1));
        const cw = Math.max(1, Math.round(img.width * scale));
        const ch = Math.max(1, Math.round(img.height * scale));
        const c = document.createElement("canvas");
        c.width = cw;
        c.height = ch;
        c.getContext("2d").drawImage(img, 0, 0, cw, ch);
        resolve(c.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export async function exportFullVnBackup() {
  const entries = await listJournalEntries();
  const payload = {
    app: "vietnam-satellite-pro",
    version: "4.0",
    exportedAt: new Date().toISOString(),
    passport: JSON.parse(localStorage.getItem("vn_sat_passport_v2") || "null"),
    crm: JSON.parse(localStorage.getItem("vn_sat_crm_v2") || "[]"),
    customTour: JSON.parse(localStorage.getItem("vn_sat_custom_tour_v2") || "[]"),
    journal: entries
  };
  return JSON.stringify(payload, null, 2);
}

export async function importFullVnBackup(jsonText) {
  const data = JSON.parse(jsonText);
  if (!data || data.app !== "vietnam-satellite-pro") throw new Error("Tệp không phải định dạng .vnmap-backup hợp lệ");
  if (data.passport) localStorage.setItem("vn_sat_passport_v2", JSON.stringify(data.passport));
  if (Array.isArray(data.crm)) localStorage.setItem("vn_sat_crm_v2", JSON.stringify(data.crm));
  if (Array.isArray(data.customTour)) localStorage.setItem("vn_sat_custom_tour_v2", JSON.stringify(data.customTour));
  let journalCount = 0;
  if (Array.isArray(data.journal)) {
    for (const item of data.journal) {
      await saveJournalEntry(item);
      journalCount++;
    }
  }
  return {
    journalCount,
    crmCount: Array.isArray(data.crm) ? data.crm.length : 0,
    stampsCount: Object.keys(data.passport?.stamps || {}).length
  };
}

/* ============================================================================
   GÓI 5 — CHUYỂN ĐỔI TỌA ĐỘ QUỐC GIA WGS-84 ↔ VN-2000 (34 TỈNH MỚI 2026)
   Tham số chính thức theo Quyết định 05/2007/QĐ-BTNMT (Múi 3°, k0 = 0.9999)
   ============================================================================ */
export const VN2000_MERIDIANS_34 = {
  "ha-noi": 105.0,
  "hai-phong": 105.75,
  "quang-ninh": 107.75,
  "bac-ninh": 105.5,
  "hung-yen": 105.5,
  "ninh-binh": 105.0,
  "phu-tho": 104.75,
  "thai-nguyen": 106.5,
  "tuyen-quang": 106.0,
  "lao-cai": 104.75,
  "cao-bang": 105.75,
  "lang-son": 107.25,
  "lai-chau": 103.0,
  "dien-bien": 103.0,
  "son-la": 104.0,
  "thanh-hoa": 105.0,
  "nghe-an": 104.75,
  "ha-tinh": 105.5,
  "quang-tri": 106.25,
  "hue": 107.0,
  "da-nang": 107.75,
  "quang-ngai": 108.0,
  "gia-lai": 108.5,
  "dak-lak": 108.5,
  "khanh-hoa": 108.25,
  "lam-dong": 107.75,
  "dong-nai": 107.75,
  "tp-hcm": 105.75,
  "tay-ninh": 105.5,
  "dong-thap": 105.0,
  "vinh-long": 105.5,
  "an-giang": 104.75,
  "can-tho": 105.0,
  "ca-mau": 104.5
};

const WGS84_A = 6378137.0;
const WGS84_F = 1 / 298.257223563;
const WGS84_E2 = 2 * WGS84_F - WGS84_F * WGS84_F;
const WGS84_EP2 = WGS84_E2 / (1 - WGS84_E2);

// Tham số dịch chuyển tâm Ellipsoid WGS-84 -> VN-2000 (3 tham số chuẩn VN)
const VN_DX = 191.90441429;
const VN_DY = 39.30318279;
const VN_DZ = 111.45032835;

function applyDatumShift(latDeg, lngDeg, sign = 1) {
  const lat = (latDeg * Math.PI) / 180;
  const lng = (lngDeg * Math.PI) / 180;
  const sinLat = Math.sin(lat);
  const cosLat = Math.cos(lat);
  const sinLng = Math.sin(lng);
  const cosLng = Math.cos(lng);
  const N = WGS84_A / Math.sqrt(1 - WGS84_E2 * sinLat * sinLat);
  const X = N * cosLat * cosLng + sign * VN_DX;
  const Y = N * cosLat * sinLng + sign * VN_DY;
  const Z = N * (1 - WGS84_E2) * sinLat + sign * VN_DZ;
  const p = Math.sqrt(X * X + Y * Y);
  let phi = Math.atan2(Z, p * (1 - WGS84_E2));
  for (let i = 0; i < 5; i++) {
    const Np = WGS84_A / Math.sqrt(1 - WGS84_E2 * Math.sin(phi) * Math.sin(phi));
    phi = Math.atan2(Z + WGS84_E2 * Np * Math.sin(phi), p);
  }
  const lam = Math.atan2(Y, X);
  return { lat: (phi * 180) / Math.PI, lng: (lam * 180) / Math.PI };
}

export function wgs84ToVn2000(latDeg, lngDeg, centralMeridianDeg = 105.75, zoneWidth = 3) {
  const k0 = zoneWidth === 6 ? 0.9996 : 0.9999;
  const shifted = applyDatumShift(latDeg, lngDeg, 1);
  const phi = (shifted.lat * Math.PI) / 180;
  const lam = (shifted.lng * Math.PI) / 180;
  const lam0 = (centralMeridianDeg * Math.PI) / 180;

  const sinP = Math.sin(phi);
  const cosP = Math.cos(phi);
  const tanP = Math.tan(phi);
  const N = WGS84_A / Math.sqrt(1 - WGS84_E2 * sinP * sinP);
  const T = tanP * tanP;
  const C = WGS84_EP2 * cosP * cosP;
  const A = cosP * (lam - lam0);

  const e2 = WGS84_E2;
  const e4 = e2 * e2;
  const e6 = e4 * e2;
  const M = WGS84_A * (
    (1 - e2 / 4 - (3 * e4) / 64 - (5 * e6) / 256) * phi
    - ((3 * e2) / 8 + (3 * e4) / 32 + (45 * e6) / 1024) * Math.sin(2 * phi)
    + ((15 * e4) / 256 + (45 * e6) / 1024) * Math.sin(4 * phi)
    - ((35 * e6) / 3072) * Math.sin(6 * phi)
  );

  // Trong trắc địa Việt Nam: X = Bắc (Northing), Y = Đông (Easting)
  const eastingY = 500000 + k0 * N * (
    A + ((1 - T + C) * Math.pow(A, 3)) / 6 + ((5 - 18 * T + T * T + 72 * C - 58 * WGS84_EP2) * Math.pow(A, 5)) / 120
  );
  const northingX = k0 * (
    M + N * tanP * (
      (A * A) / 2
      + ((5 - T + 9 * C + 4 * C * C) * Math.pow(A, 4)) / 24
      + ((61 - 58 * T + T * T + 600 * C - 330 * WGS84_EP2) * Math.pow(A, 6)) / 720
    )
  );
  return {
    x: Number(northingX.toFixed(3)),
    y: Number(eastingY.toFixed(3)),
    centralMeridian: centralMeridianDeg,
    zoneWidth
  };
}

export function vn2000ToWgs84(northingX, eastingY, centralMeridianDeg = 105.75, zoneWidth = 3) {
  const k0 = zoneWidth === 6 ? 0.9996 : 0.9999;
  const x = Number(eastingY) - 500000;
  const y = Number(northingX);
  const e2 = WGS84_E2;
  const e4 = e2 * e2;
  const e6 = e4 * e2;
  const e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));

  const M = y / k0;
  const mu = M / (WGS84_A * (1 - e2 / 4 - (3 * e4) / 64 - (5 * e6) / 256));
  const phi1 = mu
    + ((3 * e1) / 2 - (27 * Math.pow(e1, 3)) / 32) * Math.sin(2 * mu)
    + ((21 * e1 * e1) / 16 - (55 * Math.pow(e1, 4)) / 32) * Math.sin(4 * mu)
    + ((151 * Math.pow(e1, 3)) / 96) * Math.sin(6 * mu)
    + ((1097 * Math.pow(e1, 4)) / 512) * Math.sin(8 * mu);

  const sin1 = Math.sin(phi1);
  const cos1 = Math.cos(phi1);
  const tan1 = Math.tan(phi1);
  const N1 = WGS84_A / Math.sqrt(1 - e2 * sin1 * sin1);
  const T1 = tan1 * tan1;
  const C1 = WGS84_EP2 * cos1 * cos1;
  const R1 = (WGS84_A * (1 - e2)) / Math.pow(1 - e2 * sin1 * sin1, 1.5);
  const D = x / (N1 * k0);

  const phi = phi1 - ((N1 * tan1) / R1) * (
    (D * D) / 2
    - ((5 + 3 * T1 + 10 * C1 - 4 * C1 * C1 - 9 * WGS84_EP2) * Math.pow(D, 4)) / 24
    + ((61 + 90 * T1 + 298 * C1 + 45 * T1 * T1 - 252 * WGS84_EP2 - 3 * C1 * C1) * Math.pow(D, 6)) / 720
  );
  const lam = (centralMeridianDeg * Math.PI) / 180 + (
    D
    - ((1 + 2 * T1 + C1) * Math.pow(D, 3)) / 6
    + ((5 - 2 * C1 + 28 * T1 - 3 * C1 * C1 + 8 * WGS84_EP2 + 24 * T1 * T1) * Math.pow(D, 5)) / 120
  ) / cos1;

  const back = applyDatumShift((phi * 180) / Math.PI, (lam * 180) / Math.PI, -1);
  return {
    lat: Number(back.lat.toFixed(6)),
    lng: Number(back.lng.toFixed(6))
  };
}

export function getCentralMeridianForProvince(provinceId) {
  return VN2000_MERIDIANS_34[provinceId] || 105.75;
}

/* ============================================================================
   GÓI 6 — DANH SÁCH PHÍM TẮT PC PRO
   ============================================================================ */
export const PC_SHORTCUTS = [
  { key: "/", desc: "Mở Tìm kiếm toàn quốc (34 tỉnh, 3.320 xã, biển số)" },
  { key: "3", desc: "Chuyển đổi nhanh 2D ↔ 3D MapLibre" },
  { key: "T", desc: "Bật / tắt Địa hình Núi 3D DEM (Terrarium)" },
  { key: "W", desc: "Bật / tắt So sánh vệ tinh Wayback 2014–2026" },
  { key: "L", desc: "Bật / tắt Kính Lúp Soi Vệ Tinh Kép (X-Ray)" },
  { key: "C", desc: "Bật / tắt Chế độ Trình chiếu Điện ảnh Cinema / TV" },
  { key: "Space", desc: "Tạm dừng / tiếp tục Tour hoặc Bay 3D" },
  { key: "F", desc: "Toàn màn hình (Fullscreen)" },
  { key: "Esc", desc: "Đóng bảng nổi / Thoát Cinema / Tắt Kính lúp" },
  { key: "?", desc: "Mở nhanh bảng Phím tắt PC Pro này" }
];
