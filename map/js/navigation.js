export const NAV_MODES = [
  { id: "moto", icon: "🛵", label: "Xe máy", osrmProfile: "driving", timeFactor: 1.08, fixedSpeedMps: null },
  { id: "car", icon: "🚗", label: "Ô tô", osrmProfile: "driving", timeFactor: 1.24, fixedSpeedMps: null },
  { id: "walk", icon: "🚶", label: "Đi bộ", osrmProfile: "foot", timeFactor: 1.0, fixedSpeedMps: 1.38 }
];

export function formatNavDist(m) {
  if (!Number.isFinite(m) || m < 0) return "0 m";
  if (m >= 1000) return `${(m / 1000).toFixed(m >= 10000 ? 0 : 1)} km`;
  return `${Math.max(10, Math.round(m / 10) * 10)} m`;
}

export function formatNavDuration(sec) {
  const mins = Math.max(1, Math.round(sec / 60));
  if (mins < 60) return `${mins} phút`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h} giờ ${m} phút` : `${h} giờ`;
}

export function computeEtaString(sec) {
  const eta = new Date(Date.now() + sec * 1000);
  return `${String(eta.getHours()).padStart(2, "0")}:${String(eta.getMinutes()).padStart(2, "0")}`;
}

export function translateManeuverVi(step) {
  const m = step.maneuver || {};
  const type = m.type || "continue";
  const mod = m.modifier || "straight";
  const road = (step.name || "").trim();
  const intoRoad = road ? ` vào ${road}` : "";
  const onRoad = road ? ` theo ${road}` : "";
  const loc = Array.isArray(m.location) ? [m.location[1], m.location[0]] : null;

  let icon = "↑";
  let text = `Đi thẳng${onRoad}`;

  if (type === "depart") {
    icon = "🚩";
    text = road ? `Xuất phát trên ${road}` : "Xuất phát theo tuyến đường";
  } else if (type === "arrive") {
    icon = "🏁";
    if (mod === "left") text = "Đến nơi ở bên trái";
    else if (mod === "right") text = "Đến nơi ở bên phải";
    else text = "Đã đến điểm đến";
  } else if (type === "roundabout" || type === "rotary") {
    icon = "↻";
    const exitStr = m.exit ? `ra lối thứ ${m.exit}` : "đi qua vòng xoay";
    text = `Vào vòng xoay, ${exitStr}${intoRoad}`;
  } else if (mod === "uturn") {
    icon = "↺";
    text = `Quay đầu lại${onRoad}`;
  } else if (mod === "left") {
    icon = "↰";
    text = `Rẽ trái${intoRoad}`;
  } else if (mod === "slight left") {
    icon = "↖";
    text = `Chếch trái${intoRoad}`;
  } else if (mod === "sharp left") {
    icon = "↲";
    text = `Quẹo gắt trái${intoRoad}`;
  } else if (mod === "right") {
    icon = "↱";
    text = `Rẽ phải${intoRoad}`;
  } else if (mod === "slight right") {
    icon = "↗";
    text = `Chếch phải${intoRoad}`;
  } else if (mod === "sharp right") {
    icon = "↳";
    text = `Quẹo gắt phải${intoRoad}`;
  } else if (type === "new name") {
    icon = "↑";
    text = road ? `Tiếp tục đi thẳng vào ${road}` : "Tiếp tục đi thẳng";
  } else {
    icon = "↑";
    text = `Đi thẳng${onRoad}`;
  }

  return {
    icon,
    text,
    road,
    distance: step.distance || 0,
    duration: step.duration || 0,
    latlng: loc
  };
}

function summarizeMainRoad(steps) {
  const byRoad = new Map();
  steps.forEach((s) => {
    if (!s.road) return;
    byRoad.set(s.road, (byRoad.get(s.road) || 0) + s.distance);
  });
  let best = "";
  let maxD = 0;
  byRoad.forEach((d, r) => {
    if (d > maxD) { maxD = d; best = r; }
  });
  return best ? `qua ${best}` : "tuyến ngắn nhất";
}

export async function fetchTurnByTurnRoutes(origin, destination, modeId = "moto") {
  const mode = NAV_MODES.find((m) => m.id === modeId) || NAV_MODES[0];
  const coordStr = `${origin.lng.toFixed(6)},${origin.lat.toFixed(6)};${destination.lng.toFixed(6)},${destination.lat.toFixed(6)}`;

  // Hỗ trợ đúng profile Đi bộ (foot) thật & máy chủ OSRM dự phòng khi server chính bận
  const endpoints = mode.id === "walk"
    ? [
        `https://routing.openstreetmap.de/routed-foot/route/v1/foot/${coordStr}?overview=full&geometries=geojson&steps=true&alternatives=true`,
        `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson&steps=true&alternatives=true`
      ]
    : [
        `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson&steps=true&alternatives=true`,
        `https://routing.openstreetmap.de/routed-car/route/v1/driving/${coordStr}?overview=full&geometries=geojson&steps=true&alternatives=true`
      ];

  let data = null;
  for (const url of endpoints) {
    try {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 9000);
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(tid);
      if (res.ok) {
        const j = await res.json();
        if (j && j.routes && j.routes.length) {
          data = j;
          break;
        }
      }
    } catch {}
  }
  if (!data) throw new Error("No routes");

  return data.routes.slice(0, 3).map((r, idx) => {
    const leg = r.legs && r.legs[0];
    const rawSteps = (leg && leg.steps) || [];
    const steps = rawSteps.map(translateManeuverVi);
    const distM = r.distance || 0;
    const durSec = mode.fixedSpeedMps ? distM / mode.fixedSpeedMps : (r.duration || 60) * mode.timeFactor;

    return {
      index: idx,
      coordsLatLng: r.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
      distanceMeters: distM,
      durationSec: durSec,
      summary: summarizeMainRoad(steps),
      steps
    };
  });
}

let lastSpokenText = "";
let lastSpokenAt = 0;
let cachedVoices = [];
let speechSessionId = 0;
let speechChainTimer = null;
const VOICE_PREF_KEY = "camau_tour_guide_voice_v164";

function refreshVoicesList() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const v = window.speechSynthesis.getVoices() || [];
  if (v.length) cachedVoices = v;
  return cachedVoices;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  refreshVoicesList();
  try {
    window.speechSynthesis.addEventListener?.("voiceschanged", refreshVoicesList);
  } catch {}
}

export function getPreferredTourVoiceName() {
  try {
    return localStorage.getItem(VOICE_PREF_KEY) || "";
  } catch {
    return "";
  }
}

export function setPreferredTourVoiceName(voiceName = "") {
  try {
    if (voiceName) localStorage.setItem(VOICE_PREF_KEY, voiceName);
    else localStorage.removeItem(VOICE_PREF_KEY);
  } catch {}
}

export function isMaleVietnameseVoice(voice) {
  const name = `${voice?.name || ""} ${voice?.voiceURI || ""}`.toLowerCase();
  return /namminh|nam\s*minh|\bmale\b|vi-vn-x-vid|vi-vn-x-vif|microsoft\s*an\b|\bminh\b|giong\s*nam|giọng\s*nam/.test(name);
}

/**
 * Ưu tiên chọn giọng NỮ Tiếng Việt Miền Nam / Miền Tây ấm áp, truyền cảm
 * - Tuyệt đối hạ điểm giọng nam (NamMinh, An, Google vid/vif…)
 * - Ưu tiên cao nhất: Apple Linh (Nữ Miền Nam), Microsoft HoaiMy (Nữ Neural), Google Nữ (vie/vic/gft)
 */
export function pickSouthernVietnameseVoice(voices = refreshVoicesList()) {
  const viVoices = (voices || []).filter((v) => v.lang && v.lang.toLowerCase().startsWith("vi"));
  if (!viVoices.length) return null;

  const scoreVoice = (v) => {
    const name = `${v.name || ""} ${v.voiceURI || ""}`.toLowerCase();
    let score = 0;
    // Hạ điểm mạnh các giọng nam để luôn ưu tiên giọng nữ hướng dẫn viên
    if (isMaleVietnameseVoice(v)) score -= 220;
    // Ưu tiên cao nhất: giọng nữ Miền Nam chuẩn (Apple Linh, giọng Nam Bộ / Miền Tây / Sài Gòn)
    if (/\blinh\b|mien\s*nam|mien\s*tay|nam\s*bo|southern|sai\s*gon|saigon/.test(name)) score += 180;
    // Giọng nữ truyền cảm, mềm mại trên Edge/Windows/VN TTS
    if (/hoaimy|hoai\s*my|banmai|ngoc\s*lan|lan\s*nhi|my\s*an|ngoc|mai|thao|trinh|huong/.test(name)) score += 135;
    // Google TTS Android: các biến thể giọng nữ ngọt (vie: truyền cảm, vic: dịu ấm, gft: chuẩn nữ)
    if (/vi-vn-x-vie/.test(name)) score += 115;
    if (/vi-vn-x-vic/.test(name)) score += 108;
    if (/vi-vn-x-gft/.test(name)) score += 95;
    if (/female|\bnu\b|nữ/.test(name)) score += 45;
    if (/natural|neural|enhanced|premium/.test(name)) score += 25;
    if (/google/.test(name)) score += 10;
    if (v.localService) score += 5;
    return score;
  };

  return [...viVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

export function getVietnameseVoices() {
  const list = refreshVoicesList().filter((v) => v.lang && v.lang.toLowerCase().startsWith("vi"));
  const best = pickSouthernVietnameseVoice(list);
  return [...list].sort((a, b) => {
    if (best && a.name === best.name) return -1;
    if (best && b.name === best.name) return 1;
    return (isMaleVietnameseVoice(a) ? 1 : 0) - (isMaleVietnameseVoice(b) ? 1 : 0);
  });
}

export function describeVietnameseVoice(v) {
  const raw = `${v?.name || ""} ${v?.voiceURI || ""}`.toLowerCase();
  if (/\blinh\b/.test(raw)) return `🌸 ${v.name} (Nữ Miền Nam chuẩn)`;
  if (/hoaimy|hoai\s*my/.test(raw)) return `🌸 Hoài My (Nữ truyền cảm)`;
  if (/vi-vn-x-vie/.test(raw)) return `🌸 Google Nữ dịu ngọt (vie)`;
  if (/vi-vn-x-vic/.test(raw)) return `🌸 Google Nữ ấm áp (vic)`;
  if (/vi-vn-x-gft/.test(raw)) return `🌸 Google Nữ rõ lời (gft)`;
  if (isMaleVietnameseVoice(v)) return `🎙️ ${v.name} (Giọng nam)`;
  return `🌸 ${v?.name || "Giọng Việt nữ"}`;
}

/**
 * Kho lời thuyết minh Hướng dẫn viên Du lịch Nữ Miền Tây giàu cảm xúc cho các địa danh Cà Mau
 */
export const TOUR_GUIDE_STORIES = {
  hl_quang_truong_cm:
    "Đây là Quảng trường Phan Ngọc Hiển ngay trung tâm Cà Mau, nổi bật với biểu tượng con tôm Cà Mau khổng lồ vươn mình ra biển lớn. Cả nhà nhớ chụp một tấm hình mở màn hành trình thật tươi tắn ở đây nghen!",
  "quang-truong":
    "Đây là Quảng trường Phan Ngọc Hiển, trái tim rộn ràng của vùng đất Cà Mau với biểu tượng con tôm đặc trưng. Buổi sáng hay chiều mát ra đây hóng gió, uống ly cà phê sữa đá là đúng điệu Miền Tây luôn đó!",
  hl_nam_can_eco:
    "Về tới Năm Căn là mình được ngồi vỏ lãi lướt xuyên tán rừng đước xanh mướt, hít thở gió sông Cửa Lớn mát rượi. Nhắc tới Năm Căn là hông thể bỏ qua món cua biển chắc thịt, gạch son ngọt lịm trứ danh xứ mình nha cả nhà!",
  hl_cau_nam_can:
    "Cầu Năm Căn bắc ngang dòng sông Cửa Lớn rộng mênh mông trên tuyến đường Hồ Chí Minh lịch sử. Đứng trên cầu nhìn xuống mặt nước lấp lánh và những rặng đước bạt ngàn hai bên bờ đẹp nao lòng luôn quý khách ơi!",
  hl_vqg_muicamau:
    "Vườn Quốc gia Mũi Cà Mau là khu dự trữ sinh quyển và vùng đất ngập nước Ramsar nổi tiếng thế giới. Nơi đây phù sa mỗi năm vẫn bồi đắp lấn ra biển hàng chục mét, nuôi dưỡng hệ sinh thái rừng ngập mặn trù phú lắm luôn!",
  hl_dat_mui:
    "Đây chính là Đất Mũi Cà Mau thiêng liêng — nơi đất biết nở, rừng biết đi và biển sinh sôi. Cả nhà mình nhớ check-in Mốc tọa độ quốc gia GPS không không không một, Cột cờ Hà Nội uy nghi và tiểu cảnh con tàu hướng thẳng ra biển Đông nghen!",
  "dat-mui":
    "Đặt chân tới Mũi Cà Mau là chạm tới cực Nam thiêng liêng của Tổ quốc mình đó quý cô chú anh chị ơi. Từ Mốc GPS không không không một nhìn ra biển trời bao la, lòng ai cũng thấy tự hào và xúc động lắm luôn!",
  hl_khai_long:
    "Biển Khai Long mang vẻ đẹp hoang sơ yên bình với bờ cát thoai thoải và những rặng phi lao rì rào trong gió. Những buổi chiều trời trong, đứng từ đây mình còn ngắm được cụm đảo Hòn Khoai ẩn hiện ngoài khơi xa nữa nè!",
  hl_vuon_chim_cm:
    "Giữa lòng phố thị nhộn nhịp lại có hẳn một Vườn Chim nguyên sinh xanh mát ngay trong Lâm Viên 19 tháng 5. Chiều chiều hàng ngàn cánh cò, diệc, vạc bay rợp trời về tổ tạo nên khung cảnh thanh bình hiếm nơi nào có được!",
  "vuon-chim":
    "Vườn Chim Cà Mau nằm ngay trung tâm thành phố, kết nối Khu Tưởng niệm Bác Hồ trang nghiêm. Không khí dưới tán cây cổ thụ mát rượi, nghe tiếng chim kêu ríu rít rất là thư thái nha cả nhà!",
  hl_u_minh_ha:
    "Chào mừng cả nhà đến với rừng tràm U Minh Hạ huyền thoại gắn liền với câu chuyện Bác Ba Phi dí dỏm! Mình có thể leo đài quan sát cao 24 mét ngắm biển rừng bạt ngàn, rồi ngồi xuồng ba lá len lỏi kênh rạch và thưởng thức cá lóc nướng trui chấm muối ớt nghen!",
  "u-minh-ha":
    "Vườn Quốc gia U Minh Hạ nổi tiếng với thảm rừng tràm ngập phèn rộng lớn và hương hoa tràm thoang thoảng. Tới đây nhớ thử mật ong rừng U Minh nguyên chất và lẩu mắm bông súng đúng vị quê nhà nha quý khách!",
  hl_song_trem:
    "Khu du lịch sinh thái Sông Trẹm giữ trọn nét mộc mạc miệt vườn Miền Tây với vườn thú bán hoang dã và nghề gác kèo ong truyền thống. Không gian yên ả, cây trái sum suê, rất hợp cho gia đình mình nghỉ trưa thư giãn nè!",
  hl_hon_da_bac:
    "Hòn Đá Bạc là cụm đảo đá hoa cương kỳ thú có tuổi đời khoảng 180 triệu năm nằm sát bờ biển Tây. Đi bộ qua cây cầu nối ra đảo, cả nhà vừa ngắm sóng vỗ trắng xóa vừa ghé thăm Lăng Ông Nam Hải linh thiêng của ngư dân miền biển nha!",
  "hon-da-bac":
    "Hòn Đá Bạc mang vẻ đẹp vừa hùng vĩ vừa nên thơ với những tảng đá xếp chồng tự nhiên giữa làn nước xanh biếc. Hoàng hôn trên biển Tây nhìn từ Hòn Đá Bạc đẹp mê hồn luôn đó cả nhà ơi!",
  hl_dam_thi_tuong:
    "Đầm Thị Tường được mệnh danh là biển hồ giữa lòng đồng bằng sông Cửu Long với mặt nước mênh mông phẳng lặng. Chiều tà ngồi nhà chòi giữa đầm ngắm nắng vàng buông xuống và ăn sò huyết nướng mọi thì còn gì tuyệt bằng nữa nè!",
  "dam-thi-tuong":
    "Đầm Thị Tường rộng lớn, yên bình với những căn nhà lá nhỏ nổi trên mặt nước lấp lánh ánh chiều. Hải sản vùng đầm phá ở đây tươi rói, ngọt thanh, làm nức lòng biết bao du khách phương xa!",
  hl_nha_tho_tac_say:
    "Nhà thờ Tắc Sậy nằm ngay tuyến Quốc lộ 1A là điểm hành hương nổi tiếng khắp miền Nam gắn với Cha Trương Bửu Diệp. Công trình có kiến trúc rộng lớn, khang trang và bầu không khí vô cùng trang nghiêm, ấm áp!",
  hl_cong_tu_bl:
    "Đây là Nhà Công tử Bạc Liêu nổi danh một thời, được xây dựng theo kiến trúc Pháp sang trọng hơn một trăm năm trước. Bước vô bên trong, quý khách sẽ được nghe kể bao giai thoại thú vị về cuộc sống hào hoa của xứ Nam Kỳ lục tỉnh xưa nghen!",
  hl_quang_truong_bl:
    "Quảng trường Hùng Vương nổi bật với biểu tượng cây Đờn Kìm cách điệu vươn cao và Nhà hát Cao Văn Lầu mang dáng ba chiếc Nón Lá duyên dáng. Đây là góc check-in không thể thiếu khi ghé phía Đông tỉnh Cà Mau mới đó cả nhà!",
  hl_khu_luu_niem_cvl:
    "Khu lưu niệm Nghệ thuật Đờn ca Tài tử Nam Bộ và Nhạc sĩ Cao Văn Lầu là nơi tôn vinh tác giả bản Dạ Cổ Hoài Lang bất hủ. Đến đây mình sẽ cảm nhận sâu sắc tâm hồn hào sảng mà chan chứa nghĩa tình của người Miền Tây mình!",
  hl_me_nam_hai:
    "Quán Âm Phật Đài Mẹ Nam Hải tọa lạc bên bờ biển Nhà Mát lộng gió, tượng Đức Mẹ cao uy nghiêm hướng mặt ra biển Đông che chở cho bà con ngư dân. Cả nhà vào dâng hương cầu bình an cho gia đình nghen!",
  hl_chua_xiem_can:
    "Chùa Xiêm Cán được xây dựng từ năm 1887 là một trong những ngôi chùa Khmer lộng lẫy và cổ kính bậc nhất đồng bằng. Những mái vòm chạm khắc tinh xảo rực rỡ sắc vàng hòa cùng vườn nhãn cổ rợp bóng đẹp như tranh vẽ luôn!",
  hl_dien_gio_bl:
    "Cánh đồng Điện gió ven biển với hàng chục trụ tuabin trắng muốt khổng lồ vươn mình giữa trời xanh biển biếc. Đi trên cây cầu dẫn vươn dài ra biển đón gió mát rượi, giơ máy lên góc nào cũng có hình siêu đẹp nha cả nhà!",
  hl_chua_ba_cm:
    "Chùa Bà Thiên Hậu tọa lạc tại đường Lê Lợi mang đậm dấu ấn kiến trúc cổ kính hơn 130 năm của cộng đồng người Hoa tại Cà Mau. Nơi đây lưu giữ nhiều bức hoành phi, liễn đối chạm trổ vô cùng tinh tế!",
  "chua-ba":
    "Chùa Bà Thiên Hậu là di tích văn hóa tâm linh lâu đời ngay trung tâm Cà Mau, nổi tiếng linh thiêng và yên tĩnh giữa nhịp sống phố chợ!",
  hl_monivongsa:
    "Chùa Monivongsa Bopharam rực rỡ sắc vàng với những ngôi tháp uy nghi mang đậm nghệ thuật Phật giáo Nam tông Khmer. Không gian khuôn viên rộng thoáng, thanh tịnh, rất đẹp để cả nhà tham quan và tìm hiểu văn hóa bản địa!",
  "chua-monivongsa":
    "Chùa Monivongsa Bopharam nổi bật với hoa văn phù điêu Khmer sắc sảo và màu vàng son rực rỡ, là điểm nhấn văn hóa đặc sắc giữa lòng Cà Mau!",
  hl_thap_vinh_hung:
    "Tháp cổ Vĩnh Hưng là Di tích Quốc gia Đặc biệt hiếm hoi còn lưu giữ nguyên vẹn dấu tích nền văn hóa Óc Eo rực rỡ từ hơn một ngàn năm trước. Mỗi viên gạch cổ nơi đây đều kể lại câu chuyện lịch sử đầy tự hào của vùng đất phương Nam!",
  hl_chua_ghositaram:
    "Chùa Ghositaram gây choáng ngợp ngay từ ánh nhìn đầu tiên với chánh điện đồ sộ, sắc đỏ vàng rực rỡ và từng đường nét hoa văn đắp nổi cầu kỳ. Đây xứng đáng là tuyệt tác kiến trúc chùa Khmer của vùng đồng bằng sông Cửu Long!",
  hl_cho_cm:
    "Ghé Chợ Cà Mau là chạm ngay nhịp sống rộn ràng, mộc mạc nhất của bà con xứ mình! Quanh chợ có đủ thứ đặc sản trứ danh như bánh tằm cay nóng hổi, tôm khô Rạch Gốc, mắm ba khía và khô cá bổi thơm lừng để cả nhà mua về làm quà nghen!",
  "cho-ca-mau":
    "Chợ Cà Mau nằm bên bờ sông Gành Hào tấp nập ghe xuồng, là thiên đường đặc sản quê hương từ hải sản tươi ngon tới bánh dân gian Miền Tây đậm đà!",
  hl_chua_phat_to:
    "Quan Âm Cổ Tự hay còn gọi là Chùa Phật Tổ được lập từ năm 1842, là ngôi chùa lâu đời gắn bó sâu sắc với bao thế hệ người dân Cà Mau. Không gian trầm mặc, rợp bóng cây xanh giúp lòng người nhẹ nhàng, thanh thản lắm luôn!",
  "chua-phat-to":
    "Chùa Phật Tổ Cà Mau cổ kính từ thế kỷ 19 mang vẻ đẹp trang nghiêm, thanh tịnh giữa lòng đô thị sông nước!"
};

function softenToMekongWording(text = "") {
  return String(text || "")
    .replace(/(^|[\s,.;!?])nhé(?=$|[\s,.;!?])/gi, "$1nha")
    .replace(/(^|[\s,.;!?])vào(?=$|[\s,.;!?])/gi, "$1vô")
    .replace(/(^|[\s,.;!?])đến(?=$|[\s,.;!?])/gi, "$1tới")
    .replace(/(^|[\s,.;!?])không(?=$|[\s,.;!?])/gi, (m, p1) => `${p1}không`)
    .trim();
}

const MEKONG_MID_TRANSITIONS = [
  (idx, name, ward) => `Dạ tiếp theo trong hành trình, em mời quý cô chú anh chị cùng ghé điểm số ${idx + 1}, ${name}${ward} nghen.`,
  (idx, name, ward) => `Cả nhà mình ơi, trước mắt tụi mình bây giờ chính là điểm số ${idx + 1}, ${name}${ward} nè.`,
  (idx, name, ward) => `Đi dọc miền sông nước hữu tình, trạm thứ ${idx + 1} em xin giới thiệu tới quý khách là ${name}${ward} nha.`,
  (idx, name, ward) => `Dạ tới điểm tham quan thứ ${idx + 1} rồi nè cả nhà ơi, đó là ${name}${ward}.`,
  (idx, name, ward) => `Bây giờ em mời đoàn mình dừng chân tham quan và chụp hình lưu niệm tại ${name}${ward} nha.`
];

export function getTourGuideStoryForStop(stop) {
  if (!stop) return "";
  const key = stop.refId || stop.id || "";
  if (key && TOUR_GUIDE_STORIES[key]) return TOUR_GUIDE_STORIES[key];
  const rawNote = softenToMekongWording(stop.note || stop.desc || "");
  return rawNote ? `${rawNote}.` : "";
}

/**
 * Tạo kịch bản thuyết minh theo phong cách Hướng dẫn viên Du lịch Nữ Miền Tây (ngọt ngào, ấm áp, chuyên nghiệp)
 */
export function buildSouthernTourNarration(stop, idx, total, tourName = "") {
  const name = stop?.shortName || stop?.name || "điểm tham quan";
  const wardPart = stop?.ward ? `, thuộc ${stop.ward}` : "";
  const story = getTourGuideStoryForStop(stop);
  const storyPart = story ? ` ${story}` : "";

  if (idx === 0) {
    return `Dạ em xin kính chào quý cô chú, anh chị và cả nhà mình đã đến với hành trình ${tourName || "du lịch Cà Mau"} nghen! Em là hướng dẫn viên du lịch đồng hành cùng đoàn mình hôm nay nè. Điểm dừng đầu tiên em mời cả nhà ghé thăm là ${name}${wardPart}.${storyPart}`;
  }
  if (idx === total - 1 && total > 1) {
    return `Dạ mình đã tới điểm dừng chân cuối cùng của chuyến đi hôm nay rồi nè quý cô chú anh chị ơi: ${name}${wardPart}.${storyPart} Cả nhà tranh thủ lưu lại những tấm hình thật đẹp ở xứ Đất Mũi nghen!`;
  }
  const tpl = MEKONG_MID_TRANSITIONS[idx % MEKONG_MID_TRANSITIONS.length];
  return `${tpl(idx, name, wardPart)}${storyPart}`;
}

export function buildSinglePlaceGuideScript(place) {
  const name = place?.shortName || place?.name || "địa danh Cà Mau";
  const wardPart = place?.ward ? `, thuộc ${place.ward}` : "";
  const story = getTourGuideStoryForStop(place);
  const body = story || (place?.desc ? `${softenToMekongWording(place.desc)}.` : "Đây là một địa điểm thú vị rất đáng ghé trải nghiệm tại vùng đất sông nước Cà Mau.");
  return `Dạ em chào quý khách nghen! Trước mắt mình là ${name}${wardPart}. ${body} Chúc cả nhà có những trải nghiệm thật vui tại đất mũi Cà Mau nha!`;
}

export function buildTourCompleteGuideScript(tourName, stopCount) {
  return `Dạ vậy là đoàn mình vừa tham quan trọn vẹn ${stopCount} điểm tuyệt đẹp trong hành trình ${tourName || "du lịch Cà Mau"} rồi đó cả nhà ơi! Em cảm ơn quý cô chú, anh chị đã đồng hành cùng em nghen. Mình có muốn cùng em khám phá thêm một chuyến du lịch khác ở Cà Mau nữa hông nè?`;
}

export function stopTourSpeech() {
  speechSessionId += 1;
  if (speechChainTimer) {
    clearTimeout(speechChainTimer);
    speechChainTimer = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}

function splitIntoGuideClauses(text) {
  return String(text || "")
    .split(/(?<=[.!?…])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function resolveTourGuideVoiceAndProsody(options = {}) {
  const voices = refreshVoicesList();
  const preferredName = options.voiceName || getPreferredTourVoiceName();
  let chosen = preferredName ? voices.find((v) => v.name === preferredName) : null;
  const southern = options.southern !== false;
  if (!chosen) {
    chosen = southern
      ? pickSouthernVietnameseVoice(voices)
      : voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("vi"));
  }
  const vName = `${chosen?.name || ""} ${chosen?.voiceURI || ""}`.toLowerCase();
  const isNativeSouthernOrNeural = /\blinh\b|hoaimy|hoai\s*my|natural|neural/.test(vName);
  const rate = Number.isFinite(options.rate)
    ? options.rate
    : (southern ? (isNativeSouthernOrNeural ? 0.94 : 0.92) : 1.04);
  const pitch = Number.isFinite(options.pitch)
    ? options.pitch
    : (southern ? (isNativeSouthernOrNeural ? 1.05 : 1.12) : 1.0);
  return { chosen, rate, pitch };
}

/**
 * Thuyết minh phong cách Hướng dẫn viên Du lịch Nữ Miền Tây (ngắt nhịp thở tự nhiên từng câu + callback onEnd)
 */
export function speakTourGuide(text, options = {}) {
  if (!text || typeof window === "undefined" || !("speechSynthesis" in window)) {
    options.onEnd?.();
    return false;
  }
  stopTourSpeech();
  const mySession = speechSessionId;
  const clauses = splitIntoGuideClauses(text);
  if (!clauses.length) {
    options.onEnd?.();
    return false;
  }

  const { chosen, rate, pitch } = resolveTourGuideVoiceAndProsody({ ...options, southern: true });
  let finished = false;
  const done = () => {
    if (finished || mySession !== speechSessionId) return;
    finished = true;
    options.onEnd?.();
  };

  options.onStart?.({ voice: chosen, clauses });

  const speakAt = (i) => {
    if (mySession !== speechSessionId) return;
    if (i >= clauses.length) {
      done();
      return;
    }
    try {
      const utter = new SpeechSynthesisUtterance(clauses[i]);
      utter.lang = "vi-VN";
      // Giọng hướng dẫn viên nữ Miền Tây nhấn nhá nhẹ ở câu chào/kết
      const isWarmHook = i === 0 || i === clauses.length - 1;
      utter.rate = Math.max(0.84, Math.min(1.08, rate + (isWarmHook ? -0.02 : 0)));
      utter.pitch = Math.max(0.95, Math.min(1.22, pitch + (isWarmHook ? 0.02 : 0)));
      if (chosen) utter.voice = chosen;
      utter.onend = () => {
        if (mySession !== speechSessionId) return;
        speechChainTimer = setTimeout(() => speakAt(i + 1), 210);
      };
      utter.onerror = () => {
        if (mySession !== speechSessionId) return;
        speechChainTimer = setTimeout(() => speakAt(i + 1), 120);
      };
      window.speechSynthesis.speak(utter);
    } catch {
      done();
    }
  };

  speakAt(0);
  return true;
}

export function speakVi(text, enabled = true, minGapMs = 2600, options = {}) {
  if (!enabled || !text || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const now = Date.now();
  if (minGapMs > 0 && text === lastSpokenText && now - lastSpokenAt < minGapMs) return;
  lastSpokenText = text;
  lastSpokenAt = now;
  try {
    stopTourSpeech();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "vi-VN";
    const { chosen, rate, pitch } = resolveTourGuideVoiceAndProsody(options);
    utter.rate = rate;
    utter.pitch = pitch;
    if (chosen) utter.voice = chosen;
    window.speechSynthesis.speak(utter);
  } catch {}
}

let wakeLockSentinel = null;

export async function requestNavWakeLock() {
  try {
    if (typeof navigator !== "undefined" && navigator.wakeLock && !wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
      wakeLockSentinel.addEventListener("release", () => { wakeLockSentinel = null; });
    }
  } catch {}
}

export async function releaseNavWakeLock() {
  try {
    if (wakeLockSentinel) {
      await wakeLockSentinel.release();
      wakeLockSentinel = null;
    }
  } catch {}
}

export function computeHeadingDeg(lat1, lng1, lat2, lng2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const y = Math.sin(toRad(lng2 - lng1)) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(toRad(lng2 - lng1));
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

export function minDistanceToRouteMeters(lat, lng, coordsLatLng) {
  if (!coordsLatLng || !coordsLatLng.length) return Infinity;
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  let best = Infinity;
  const step = Math.max(1, Math.floor(coordsLatLng.length / 180));
  for (let i = 0; i < coordsLatLng.length; i += step) {
    const [la, ln] = coordsLatLng[i];
    const dLat = toRad(la - lat);
    const dLng = toRad(ln - lng);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat)) * Math.cos(toRad(la)) * Math.sin(dLng / 2) ** 2;
    const d = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    if (d < best) best = d;
  }
  return best;
}
