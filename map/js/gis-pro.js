export const ZONE_COLORS = [
  { id: "blue", name: "Xanh dương", color: "#38bdf8" },
  { id: "emerald", name: "Ngọc lục", color: "#34d399" },
  { id: "purple", name: "Tím", color: "#a855f7" },
  { id: "orange", name: "Cam", color: "#fb923c" },
  { id: "pink", name: "Hồng", color: "#f472b6" },
  { id: "amber", name: "Vàng", color: "#facc15" }
];

/* Thuật toán Ray-Casting kiểm tra điểm có nằm trong đa giác Địa bàn / Vùng phủ không */
export function isPointInPolygon(lat, lng, ringLatLng) {
  if (!Array.isArray(ringLatLng) || ringLatLng.length < 3) return false;
  let inside = false;
  for (let i = 0, j = ringLatLng.length - 1; i < ringLatLng.length; j = i++) {
    const yi = ringLatLng[i][0], xi = ringLatLng[i][1];
    const yj = ringLatLng[j][0], xj = ringLatLng[j][1];
    const intersect = (yi > lat) !== (yj > lat) && lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function computeZoneStats(zones, customers, isDueFn) {
  return zones.map((z) => {
    const members = customers.filter((c) => isPointInPolygon(c.lat, c.lng, z.coords));
    let dueCount = 0;
    let revenue = 0;
    members.forEach((c) => {
      if (isDueFn(c)) dueCount++;
      (c.checkins || []).forEach((ck) => {
        if (Number.isFinite(Number(ck.amount))) revenue += Number(ck.amount);
      });
    });
    return {
      zone: z,
      count: members.length,
      dueCount,
      revenue,
      memberIds: new Set(members.map((m) => m.id))
    };
  });
}

/* Dịch chuyển tọa độ theo phương vị (bearing deg) và khoảng cách (km) */
function destPoint(lat, lng, bearingDeg, distKm) {
  const R = 6371;
  const brng = (bearingDeg * Math.PI) / 180;
  const lat1 = (lat * Math.PI) / 180;
  const lng1 = (lng * Math.PI) / 180;
  const ang = distKm / R;
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(ang) + Math.cos(lat1) * Math.sin(ang) * Math.cos(brng));
  const lng2 =
    lng1 +
    Math.atan2(
      Math.sin(brng) * Math.sin(ang) * Math.cos(lat1),
      Math.cos(ang) - Math.sin(lat1) * Math.sin(lat2)
    );
  return { lat: (lat2 * 180) / Math.PI, lng: (lng2 * 180) / Math.PI };
}

/* Tính vùng phủ Đẳng thời Isochrone 5 / 10 / 15 phút theo mạng đường thật OSRM */
export async function computeIsochroneZones(origin) {
  const bearings = [];
  for (let i = 0; i < 16; i++) bearings.push(i * 22.5);

  // Rải 16 điểm mẫu ở bán kính 4.5 km để đo tốc độ mạng đường thực tế theo từng hướng
  const probeDistKm = 4.5;
  const probes = bearings.map((b) => destPoint(origin.lat, origin.lng, b, probeDistKm));

  let durationsSec = null;
  try {
    const coordsStr = [origin, ...probes].map((p) => `${p.lng.toFixed(6)},${p.lat.toFixed(6)}`).join(";");
    const url = `https://router.project-osrm.org/table/v1/driving/${coordsStr}?sources=0&annotations=duration`;
    const res = await fetch(url);
    if (res.ok) {
      const json = await res.json();
      if (json.durations && Array.isArray(json.durations[0])) {
        durationsSec = json.durations[0].slice(1);
      }
    }
  } catch {
    durationsSec = null;
  }

  const minutesBands = [
    { min: 15, color: "#a855f7", fillOpacity: 0.11 },
    { min: 10, color: "#38bdf8", fillOpacity: 0.14 },
    { min: 5, color: "#34d399", fillOpacity: 0.18 }
  ];

  const rings = minutesBands.map((band) => {
    const targetSec = band.min * 60;
    const rawRadii = bearings.map((_, i) => {
      const dur = durationsSec && typeof durationsSec[i] === "number" && durationsSec[i] > 30 ? durationsSec[i] : null;
      if (!dur) return (band.min / 60) * 26; // fallback ~26 km/h đô thị
      const speedKmPerSec = probeDistKm / dur;
      // Giới hạn hợp lý trong đô thị Cà Mau
      return Math.max(0.6, Math.min(band.min * 0.72, speedKmPerSec * targetSec));
    });

    // Làm mượt vòng 3 điểm liên tiếp để đa giác đẳng thời tự nhiên
    const smoothCoords = bearings.map((b, i) => {
      const prev = rawRadii[(i + rawRadii.length - 1) % rawRadii.length];
      const cur = rawRadii[i];
      const next = rawRadii[(i + 1) % rawRadii.length];
      const rKm = prev * 0.2 + cur * 0.6 + next * 0.2;
      const pt = destPoint(origin.lat, origin.lng, b, rKm);
      return [pt.lat, pt.lng];
    });

    return { ...band, coords: smoothCoords };
  });

  return { origin, isRoadBased: Boolean(durationsSec), rings };
}

/* Tạo Báo cáo Hiện trường chuẩn A4 và kích hoạt In / Lưu PDF không cần mở tab mới */
export function printFieldReport({ customers, zoneStats, stats, getLabelFn, formatMoneyFn }) {
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const nowStr = new Date().toLocaleString("vi-VN");
  const zoneRows = zoneStats.length
    ? zoneStats
        .map(
          (zs) =>
            `<tr><td><strong>${esc(zs.zone.name)}</strong></td><td>${zs.count}</td><td>${zs.dueCount}</td><td>${esc(formatMoneyFn(zs.revenue))}</td></tr>`
        )
        .join("")
    : `<tr><td colspan="4" style="color:#64748b">Chưa tạo địa bàn bán hàng</td></tr>`;

  const custRows = customers.length
    ? customers
        .map((c, idx) => {
          const lbl = getLabelFn(c.labelId);
          const lastCk = (c.checkins || [])[0];
          const ckTxt = lastCk
            ? `${new Date(lastCk.time).toLocaleDateString("vi-VN")}: ${esc(lastCk.note)}${lastCk.amount ? ` (${esc(formatMoneyFn(lastCk.amount))})` : ""}`
            : "—";
          return `<tr>
            <td>${idx + 1}</td>
            <td><strong>${esc(c.name)}</strong><br/><small>${esc(c.address || `${c.lat.toFixed(4)}, ${c.lng.toFixed(4)}`)}</small></td>
            <td>${esc(c.phone || "—")}</td>
            <td>${esc(lbl.name)}</td>
            <td>${esc(c.nextVisit || "—")}</td>
            <td>${ckTxt}</td>
          </tr>`;
        })
        .join("")
    : `<tr><td colspan="6" style="color:#64748b">Chưa có dữ liệu khách hàng</td></tr>`;

  const html = `<!DOCTYPE html>
<html lang="vi"><head><meta charset="UTF-8"><title>Báo cáo Khách hàng Tỉnh Cà Mau</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #0f172a; margin: 20px; font-size: 12px; }
  h1 { margin: 0 0 4px; font-size: 18px; color: #0369a1; }
  .sub { color: #475569; margin: 0 0 14px; font-size: 11px; }
  .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 16px; }
  .kpi { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; background: #f8fafc; }
  .kpi span { display: block; font-size: 10px; color: #475569; }
  .kpi strong { font-size: 16px; color: #0f172a; }
  h2 { font-size: 13px; margin: 14px 0 6px; text-transform: uppercase; letter-spacing: 0.04em; color: #334155; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 14px; }
  th, td { border: 1px solid #cbd5e1; padding: 6px 7px; text-align: left; vertical-align: top; }
  th { background: #e2e8f0; font-size: 11px; }
  small { color: #64748b; }
</style></head><body>
  <h1>BÁO CÁO TUYẾN & KHÁCH HÀNG TỈNH CÀ MAU</h1>
  <p class="sub">Xuất từ Cà Mau Satellite Pro v12 (Bố Cục Thông Minh, Giọng Nói & 64 Xã/Phường) · Thời gian: ${esc(nowStr)}</p>
  <div class="kpis">
    <div class="kpi"><span>Tổng khách hàng</span><strong>${stats.total}</strong></div>
    <div class="kpi"><span>Đến hẹn / Quá hạn</span><strong>${stats.dueCount}</strong></div>
    <div class="kpi"><span>Check-in 7 ngày</span><strong>${stats.weekCheckins}</strong></div>
    <div class="kpi"><span>Doanh số ghi nhận</span><strong>${esc(formatMoneyFn(stats.totalRevenue))}</strong></div>
  </div>
  <h2>1. Thống kê theo Địa bàn bán hàng</h2>
  <table><thead><tr><th>Tên địa bàn</th><th>Số khách</th><th>Đến hẹn</th><th>Doanh số</th></tr></thead><tbody>${zoneRows}</tbody></table>
  <h2>2. Danh sách Khách hàng & Lịch sử Check-in</h2>
  <table><thead><tr><th>#</th><th>Khách hàng & Địa chỉ</th><th>SĐT</th><th>Nhãn</th><th>Hẹn ghé</th><th>Check-in gần nhất</th></tr></thead><tbody>${custRows}</tbody></table>
</body></html>`;

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(html);
  doc.close();

  setTimeout(() => {
    try {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    } finally {
      setTimeout(() => iframe.remove(), 1500);
    }
  }, 250);
}
