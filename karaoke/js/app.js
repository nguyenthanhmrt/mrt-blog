/* X200 Pro Audio & Karaoke Studio Web App Controller */
(function () {
  const { NOTE_NAMES, SCALES, EQ_FREQS, VANG_BANKS, DRILLS, freqToMidi, midiToFreq, midiToNote, formatMs, classifyVocalRange, engine } = window.X200DSP;
  const { renderQrToCanvas, bridge } = window.X200Remote;

  const $ = (id) => document.getElementById(id);
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ===== 10 BÀI KARAOKE VIỆT ĐÃ KIỂM CHỨNG PLAYABLE-IN-EMBED 100% =====
  const STARTER_KARAOKE = [
    { videoId: 'Cg-h1CjS1bY', title: 'Duyên Phận (Karaoke Beat Gốc) - Dương Hồng Loan', channel: 'Dương Hồng Loan Official', duration: '5:22' },
    { videoId: 'LPrOVzOHgZQ', title: 'Sầu Tím Thiệp Hồng (Karaoke Song Ca) - Quang Lê & Lệ Quyên', channel: 'Quang Lê Official', duration: '4:48' },
    { videoId: 'el-ZEAoJqpM', title: 'Vùng Lá Me Bay (Karaoke HD Beat Gốc Như Quỳnh)', channel: 'Karaoke Bolero', duration: '4:56' },
    { videoId: 'cdk2mDuKm38', title: 'Bạc Phận (Karaoke Beat Chuẩn) - K-ICM ft. JACK', channel: 'ICM Studio', duration: '4:09' },
    { videoId: 'kaZj3varrNc', title: 'Yêu Lại Từ Đầu (Karaoke Beat Chuẩn) - Khắc Việt', channel: 'KHẮC VIỆT', duration: '4:28' },
    { videoId: 't4rjaYhmazo', title: 'Nơi Này Có Anh (Karaoke Beat Gốc Hạ Tông Dễ Hát)', channel: 'NTV Music Karaoke', duration: '4:20' },
    { videoId: '2SyqfT06Tk0', title: 'Về Đâu Mái Tóc Người Thương (Karaoke Beat Chuẩn) - Quang Lê', channel: 'Quang Lê Official', duration: '5:02' },
    { videoId: 'm9BXorEGHGo', title: 'Ánh Trăng Nói Hộ Lòng Tôi (Karaoke) - Đặng Lệ Quân', channel: 'Chinese KTV', duration: '3:38' },
    { videoId: 'yqbBUnSKm9o', title: 'Chờ Đông (Karaoke Phối Mới Tone Nam) - Tỷ Ngô', channel: 'Tỷ Ngô Karaoke', duration: '4:45' },
    { videoId: 'iIsfYYw4b2A', title: 'Cắt Đôi Nỗi Sầu (Official Karaoke Tone Nam) - Tăng Duy Tân', channel: 'Big Arts Entertainment', duration: '3:12' },
  ];

  // ===== 9 HI-FI THEME PRESETS =====
  const THEME_PRESETS = [
    { id: 'jarguar', name: 'Jarguar K580', primary: '#E4BF62', secondary: '#4BC8DE', surface: 'dark' },
    { id: 'onkyo', name: 'Onkyo RZ VFD', primary: '#4CFF9B', secondary: '#E4BF62', surface: 'dark' },
    { id: 'marantz', name: 'Marantz Champagne', primary: '#D8B467', secondary: '#8FB8DE', surface: 'dark' },
    { id: 'mcintosh', name: 'McIntosh Blue', primary: '#3FA4FF', secondary: '#48E5A2', surface: 'oled' },
    { id: 'accuphase', name: 'Accuphase Gold', primary: '#F0C44E', secondary: '#55D6BE', surface: 'dark' },
    { id: 'yamaha', name: 'Yamaha Studio', primary: '#F28B3C', secondary: '#59C7E8', surface: 'dark' },
    { id: 'sony', name: 'Sony ES Carbon', primary: '#D2DAE6', secondary: '#56B6F7', surface: 'oled' },
    { id: 'denon', name: 'Denon Copper', primary: '#D98657', secondary: '#65C8BA', surface: 'dark' },
    { id: 'silver', name: 'Bạc Hi-Fi Sáng', primary: '#B37E18', secondary: '#0F7FA1', surface: 'light' },
  ];

  const EQ_PRESETS = [
    { name: 'Phẳng (0dB)', gains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { name: 'Karaoke Nổi Lời', gains: [1, 1, -1, -2, 0, 2, 3.5, 3, 2, 1.5] },
    { name: 'Bolero Ấm', gains: [2.5, 2, 1, -1, 0.5, 2, 2.5, 1.5, 1, 1] },
    { name: 'Bass Loa Kéo', gains: [5, 4.5, 2.5, 0, -1, 1, 2.5, 3, 2, 1] },
    { name: 'Hi-Res Chi Tiết', gains: [1.5, 1, 0, -0.5, 0, 1, 2, 3, 4, 4.5] },
    { name: 'Chống Hú Phòng Nhỏ', gains: [-2, -1, 0, -1.5, 0, 1, -2, -2.5, 0, 1] },
  ];

  const HELP_MAP = {
    mic_toggle: { cat: 'Micro Live', title: 'Bật / Tắt Micro Hát Live (Web Audio 48kHz)', body: 'Mở micro trên điện thoại/máy tính và chạy qua toàn bộ bàn Vang Cơ / Vang Số / Auto-Tune theo thời gian thực.<br><br><b>Mẹo:</b> Nên đeo tai nghe hoặc kết nối loa ngoài, giữ mức MIC VOL 100–130% và bật FBX cấp 2 để tránh hú.' },
    rec_wav: { cat: 'Thu Âm', title: 'Ghi Âm WAV Stereo 48kHz', body: 'Thu trực tiếp giọng hát đã qua Vang + nhạc Beat mở từ máy thành tệp WAV không nén, lưu ngay trong tab Bài Tủ & Thu để bấm <b>🔬 Soi</b> phân tích hoặc tải về máy.' },
    tone_autosync: { cat: 'Gói 1 — Tone & Auto-Sync', title: 'Đổi Tone Nhanh (±6) & Đồng Bộ Auto-Tune Key', body: 'Chọn nhanh <b>Nam -3 / Gốc 0 / Nữ +3</b> cho nhạc Beat mở từ máy. Khi bật <b>🔗 Sync AT</b>, Key của Auto-Tune tự động dịch đúng số nửa cung tương ứng để giọng không bao giờ lạc tông.<br><br><b>Lưu ý YouTube Web:</b> Do chính sách CORS của trình duyệt, YouTube chỉ hỗ trợ chỉnh Tempo (0.85x–1.1x) & Âm lượng; đổi Tone YouTube trực tiếp có trên App Android MRT Super App.' },
    favorite_songs_book: { cat: 'Gói 6 — Sổ Bài Tủ', title: 'Sổ Bài Tủ Thông Minh (Tự Nhớ Tone & Vang)', body: 'Lưu bài đang hát kèm toàn bộ cấu hình <b>Tone + Tempo + Bank Vang Số (M1–M5) + Auto-Tune + Echo</b>. Lần sau mở lại từ Sổ Bài Tủ, Hàng Chờ hay Remote QR, máy tự động nạp lại đúng cấu hình đã nhớ!' },
    ktv_wifi_remote: { cat: 'Gói 2 — Remote QR', title: 'KTV Remote Qua Mã QR & PIN 4 Số', body: 'Bật phòng đồng bộ trực tuyến qua WebSocket WSS → hiện Mã QR. Điện thoại thứ 2 (iPhone/Android) quét QR để <b>Tìm & Chọn bài vào Hàng Chờ</b> không cần PIN, còn <b>Chủ Máy nhập PIN 4 số</b> để chỉnh Phát/Dừng, Qua bài, Tone, Echo, Mic, Bank Vang & Auto-Tune kể cả qua 4G/5G!' },
    console_mode: { cat: 'Bàn Vang', title: 'Chuyển 3 Chế Độ: Vang Cơ / Vang Số / Hiện Đại', body: '<b>Vang Cơ Jarguar:</b> Núm vặn cổ điển (kéo dọc để xoay, chạm đúp về mặc định).<br><b>Vang Số VFD:</b> Màn hình xanh lục + LED 16 đoạn + 5 Bank M1–M5 + PEQ 5 băng + Compressor.<br><b>Hiện Đại:</b> Thanh trượt chi tiết cho tất cả tham số.' },
    autotune_main: { cat: 'Auto-Tune', title: 'Auto-Tune Live 48kHz (12 Key & 5 Scale)', body: 'Phát hiện cao độ giọng hát thời gian thực và kéo mượt về nốt chuẩn trong Tông (Key) + Thang âm đã chọn. Để hát Bolero/Trữ tình tự nhiên, chỉnh Retune Speed 40–60%.' },
    echo_st_mo: { cat: 'Vang Cơ', title: 'ECHO ST / MO (Stereo Ping-Pong vs Mono)', body: '<b>ST (Stereo):</b> Tiếng vang dội qua lại trái-phải rộng thoáng.<br><b>MO (Mono):</b> Tiếng vang tập trung gọn gàng, rất hợp loa kéo 1 thùng ngoài trời.' },
    fbx_antifeedback: { cat: 'Chống Hú', title: 'Khiên Chống Hú FBX (Cấp 0–3)', body: 'Bật tối đa 4 bộ lọc Notch hẹp tại các dải tần hay hú rít nhất (1.9k / 2.85k / 4.25k / 5.6kHz) giúp hát gần loa tự tin hơn.' },
    exciter: { cat: 'Vang Cơ', title: 'EXCITER — Nâng Tiếng Sáng Giọng', body: 'Tạo họa âm bậc cao tinh tế giúp giọng thoát lời và bay hơn mà không cần kéo Treble quá chói.' },
    aec_phone: { cat: 'Micro', title: 'AEC — Khử Vọng Loa Nội Bộ', body: 'Bật khử vọng phần cứng của trình duyệt khi hát trực tiếp bằng loa ngoài điện thoại/laptop (cần tắt và bật lại Micro để áp dụng).' },
    vocal_coach_drill: { cat: 'Tập Hát', title: '5 Bài Tập Luyện Thanh & Live Pitch Ribbon', body: 'Chạy chuỗi nốt Piano mẫu chuẩn A4=440Hz và vẽ đường cao độ giọng bạn theo thời gian thực. Giữ đường vẽ trong dải xanh ±20 cents là chuẩn nốt!' },
    vocal_piano_ref: { cat: 'Tập Hát', title: 'Nốt Mẫu Piano PCM', body: 'Chạm từng phím nốt trên hàng bài tập hoặc nút 🎹 để nghe nốt chuẩn rồi ngân lại theo.' },
    vocal_range_scan: { cat: 'Tập Hát', title: 'Đo Quãng Giọng (Bass → Soprano)', body: 'Hát nhẹ nhàng từ nốt thấp nhất lên cao nhất bạn thấy thoải mái — máy lọc nhiễu và xác định chất giọng + tư vấn Tone beat phù hợp nhất.' },
    recording_analyzer: { cat: 'Phân Tích Thu Âm', title: 'Phân Tích Bản Thu WAV / MP3 20ms', body: 'Chấm 4 tiêu chí thật (Cao độ, Đều hơi, Sạch tiếng, Màu giọng 4 dải tần), chỉ rõ từng mốc giây bị lệch nốt/vỡ tiếng/hụt hơi kèm nút nghe lại đúng đoạn đó.' },
    recording_auto_master: { cat: 'Hậu Kỳ', title: 'Auto-Master Bản Thu (-14 dBFS)', body: 'Xử lý offline tệp âm thanh qua HPF + cắt ồm 340Hz + sáng lời 3.2kHz + Compressor + Soft Gate + Soft Limiter trần -1.0 dBFS và tải về file *_Master.wav mới.' },
    compact_page_mode: { cat: 'Giao Diện', title: 'Chế Độ Thu Gọn: 1 Mục = 1 Trang', body: 'Chia gọn các khu vực lớn trong tab Karaoke và Tập & Soi thành từng trang chuyển 1 chạm, giúp màn hình điện thoại thoáng sạch không phải cuộn dài.' },
    color_picker: { cat: 'Tông Màu', title: '9 Tông Màu Hi-Fi & Tự Chỉnh HSV', body: 'Đổi nhanh phong cách màu sắc theo các hãng âm thanh Hi-Fi hoặc tự kéo thanh Sắc độ / Độ rực & chọn nền Kim loại tối / OLED / Sáng Bạc.' },
    stage_actions: { cat: 'Sân Khấu', title: 'Vỗ Tay Sân Khấu & Chấm Điểm DSP 4 Tiêu Chí', body: 'Chấm điểm trung thực từ giọng hát thật (Cao độ /35, Đều hơi /25, Bám nhịp /25, Biểu cảm /15 — 0 bịa điểm nếu chưa hát >= 3 giây).' },
    fullscreen: { cat: 'Sân Khấu', title: 'Phóng To Toàn Màn Hình Video Karaoke', body: 'Phóng to khung sân khấu phủ kín màn hình để xem lời karaoke rõ nét từ xa.' },
  };

  // ===== APP STATE =====
  const state = {
    compactMode: localStorage.getItem('x200_compact') === '1',
    karaokePage: 0,
    coachPage: 0,
    consoleMode: 'vangco',
    currentTrack: null, // { videoId, title, channel, duration, isLocal, localUrl }
    isPlaying: false,
    pitchSemitones: 0,
    tempoSpeed: 1.0,
    syncAt: true,
    baseAtKey: 0,
    queue: [],
    favorites: JSON.parse(localStorage.getItem('x200_favorites') || '[]'),
    recordings: [], // { name, blob, url, durationMs, createdAt }
    lyrics: [],
    selectedDrillId: DRILLS[1].id,
    drillBaseMidi: 60,
    drillRunning: false,
    drillStepIdx: 0,
    drillHit: 0,
    drillTot: 0,
    drillAbsSum: 0,
    pitchHistory: [],
    rangeActive: false,
    rangeMin: 127,
    rangeMax: 0,
    rangeStableM: -1,
    rangeStableCnt: 0,
    rangeSummary: null,
    lastAnalysis: null, // { report, audioBuf }
    remoteHostRunning: false,
    roomId: '',
    hostPin: '',
    ytPlayer: null,
    ytReady: false,
    pendingYtId: null,
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toastEl');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function escHtml(s) {
    return String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  function parseYoutubeId(input) {
    const s = (input || '').trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
    const m = s.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  // ===== YOUTUBE IFRAME API =====
  window.onYouTubeIframeAPIReady = function () {
    state.ytReady = true;
    if (state.pendingYtId) {
      const id = state.pendingYtId;
      state.pendingYtId = null;
      mountYoutubeVideo(id);
    }
  };
  (function loadYtScript() {
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(s);
  })();

  function mountYoutubeVideo(videoId) {
    const mount = $('ytPlayerMount');
    mount.style.display = 'block';
    $('stagePlaceholder').style.display = 'none';
    const localEl = $('localBeatAudio');
    localEl.pause();

    if (!state.ytReady || !window.YT || !window.YT.Player) {
      state.pendingYtId = videoId;
      const orig = encodeURIComponent(window.location.origin);
      mount.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&rel=0&playsinline=1&origin=${orig}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      state.isPlaying = true;
      updatePlayUi();
      return;
    }
    if (state.ytPlayer && typeof state.ytPlayer.loadVideoById === 'function') {
      state.ytPlayer.loadVideoById(videoId);
      state.ytPlayer.setPlaybackRate(state.tempoSpeed);
      state.ytPlayer.setVolume(Math.round(engine.config.musicVol * 100));
      return;
    }
    mount.innerHTML = '<div id="ytInnerTarget" style="width:100%;height:100%"></div>';
    state.ytPlayer = new window.YT.Player('ytInnerTarget', {
      videoId,
      width: '100%',
      height: '100%',
      playerVars: {
        autoplay: 1,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        origin: window.location.origin,
      },
      events: {
        onReady: (e) => {
          e.target.setPlaybackRate(state.tempoSpeed);
          e.target.setVolume(Math.round(engine.config.musicVol * 100));
          e.target.playVideo();
        },
        onStateChange: (e) => {
          state.isPlaying = e.data === 1;
          updatePlayUi();
          if (e.data === 0) playNextFromQueue();
          broadcastHostState();
        },
        onError: (e) => {
          state.isPlaying = false;
          updatePlayUi();
          const code = e.data;
          const msg = (code === 101 || code === 150)
            ? 'Chủ kênh chặn nhúng bài này trên web — hãy chọn bản Karaoke khác!'
            : 'Video YouTube này không khả dụng — hãy chọn bản Karaoke khác!';
          $('nowTrackMeta').innerHTML = `<span style="color:var(--warn)">⚠️ ${msg}</span>`;
          showToast('⚠️ ' + msg);
        },
      },
    });
  }

  function applyLocalPlaybackParams() {
    const el = $('localBeatAudio');
    if (!el) return;
    const pitchRatio = Math.pow(2, state.pitchSemitones / 12);
    const hasPitchShift = state.pitchSemitones !== 0;
    if ('preservesPitch' in el) el.preservesPitch = !hasPitchShift;
    if ('webkitPreservesPitch' in el) el.webkitPreservesPitch = !hasPitchShift;
    el.playbackRate = Math.max(0.5, Math.min(2.0, state.tempoSpeed * (hasPitchShift ? pitchRatio : 1)));
  }

  function playTrack(track) {
    engine.resetScoreSession();
    $('scoreCardMount').style.display = 'none';
    state.currentTrack = track;

    // Auto-apply saved favorite config if exists
    const fav = !track.isLocal ? state.favorites.find((f) => f.videoId === track.videoId) : null;
    if (fav) {
      if (fav.bank) engine.applyVangBank(fav.bank);
      engine.config.echoMix = fav.echoMix ?? engine.config.echoMix;
      engine.config.autoTuneOn = !!fav.atOn;
      engine.config.autoTuneKey = fav.atKey ?? 0;
      engine.applyConfig();
      state.tempoSpeed = fav.tempo || 1;
      setPitchSemitones(fav.pitch || 0, true);
      syncAllConsoleUi();
      showToast(`★ Đã nạp Bài Tủ (${fav.pitch > 0 ? '+' + fav.pitch : fav.pitch} tone • ${fav.bank || 'M1'})`);
    }

    $('nowTrackTitle').textContent = track.title || 'Bài Karaoke';
    $('nowTrackMeta').textContent = track.isLocal ? 'Tệp nhạc nội bộ • Hỗ trợ Đổi Tone ±6 + Tách lời + EQ' : `${track.channel || 'YouTube'} • Karaoke HD`;

    if (track.isLocal) {
      if (state.ytPlayer && typeof state.ytPlayer.stopVideo === 'function') state.ytPlayer.stopVideo();
      $('ytPlayerMount').style.display = 'none';
      $('stagePlaceholder').style.display = 'flex';
      const el = $('localBeatAudio');
      engine.attachLocalAudioElement(el);
      el.src = track.localUrl;
      applyLocalPlaybackParams();
      el.play().then(() => {
        state.isPlaying = true;
        updatePlayUi();
      }).catch(() => {});
    } else {
      mountYoutubeVideo(track.videoId);
    }

    updateFavButtonState();
    broadcastHostState();
    if (state.compactMode) setKaraokePage(0);
  }

  function playNextFromQueue() {
    if (!state.queue.length) {
      showToast('Hàng chờ Karaoke đang trống');
      return;
    }
    const next = state.queue.shift();
    renderQueue();
    playTrack(next);
  }

  function updatePlayUi() {
    $('btnPlayPause').textContent = state.isPlaying ? '⏸ Tạm dừng' : '▶ Phát';
  }

  function setPitchSemitones(semi, silent = false) {
    const clamped = Math.max(-6, Math.min(6, semi));
    const prev = state.pitchSemitones;
    state.pitchSemitones = clamped;
    if (state.syncAt) {
      const expectedPrev = ((state.baseAtKey + prev) % 12 + 12) % 12;
      if (engine.config.autoTuneKey !== expectedPrev) {
        state.baseAtKey = ((engine.config.autoTuneKey - prev) % 12 + 12) % 12;
      }
      engine.config.autoTuneKey = ((state.baseAtKey + clamped) % 12 + 12) % 12;
      $('selAtKey').value = String(engine.config.autoTuneKey);
      $('syncAtLabel').textContent = `🔗 Sync AT (${NOTE_NAMES[engine.config.autoTuneKey]})`;
    }
    applyLocalPlaybackParams();
    $('toneTempoLbl').textContent = `🎼 Tone ${clamped > 0 ? '+' + clamped : clamped} • Nhịp ${state.tempoSpeed.toFixed(2)}x`;
    qsa('#toneQuickRow [data-tone]').forEach((b) => b.classList.toggle('active', Number(b.dataset.tone) === clamped));
    if (!silent && state.currentTrack && !state.currentTrack.isLocal && clamped !== 0) {
      showToast('Đã đồng bộ Auto-Tune Key (Đổi Tone nhạc trực tiếp áp dụng cho Beat MP3/WAV tải từ máy)');
    }
    broadcastHostState();
  }

  function setTempoSpeed(sp) {
    state.tempoSpeed = Math.max(0.75, Math.min(1.25, sp));
    applyLocalPlaybackParams();
    if (state.ytPlayer && typeof state.ytPlayer.setPlaybackRate === 'function') {
      try { state.ytPlayer.setPlaybackRate(state.tempoSpeed); } catch (_) {}
    }
    $('toneTempoLbl').textContent = `🎼 Tone ${state.pitchSemitones > 0 ? '+' + state.pitchSemitones : state.pitchSemitones} • Nhịp ${state.tempoSpeed.toFixed(2)}x`;
    qsa('#tempoQuickRow [data-tempo]').forEach((b) => b.classList.toggle('active', Math.abs(Number(b.dataset.tempo) - state.tempoSpeed) < 0.02));
    broadcastHostState();
  }

  // ===== FAVORITES & QUEUE =====
  function saveFavorites() {
    localStorage.setItem('x200_favorites', JSON.stringify(state.favorites.slice(0, 100)));
    renderFavorites();
    updateFavButtonState();
    broadcastHostState();
  }

  function updateFavButtonState() {
    const t = state.currentTrack;
    const isFav = t && !t.isLocal && state.favorites.some((f) => f.videoId === t.videoId);
    $('btnSaveFav').textContent = isFav ? '★ Cập nhật Bài Tủ' : '☆ Lưu Bài Tủ';
    $('btnSaveFav').classList.toggle('active', !!isFav);
  }

  function renderFavorites() {
    $('favCountLbl').textContent = state.favorites.length;
    const box = $('favSongsList');
    if (!state.favorites.length) {
      box.innerHTML = '<div class="item-meta">Chưa có bài tủ. Khi đang hát bài ưng ý, nhấn "☆ Lưu Bài Tủ" trên Sân Khấu!</div>';
      return;
    }
    box.innerHTML = state.favorites.map((f) => {
      const badge = `Tone ${f.pitch > 0 ? '+' + f.pitch : f.pitch} • ${f.bank || 'M1'}${f.atOn ? ' • AT:' + NOTE_NAMES[f.atKey || 0] : ''}`;
      return `<div class="list-item">
        <div class="item-info">
          <div class="item-title">★ ${escHtml(f.title)}</div>
          <div class="item-meta" style="color:var(--primary)">${badge}</div>
        </div>
        <div class="row" style="gap:4px">
          <button class="btn sm primary" data-favplay="${escHtml(f.videoId)}">▶</button>
          <button class="btn sm" data-favq="${escHtml(f.videoId)}">+Chờ</button>
          <button class="btn sm ghost" data-favdel="${escHtml(f.videoId)}">✕</button>
        </div>
      </div>`;
    }).join('');
    qsa('[data-favplay]', box).forEach((b) => b.onclick = () => {
      const f = state.favorites.find((x) => x.videoId === b.dataset.favplay);
      if (f) playTrack({ videoId: f.videoId, title: f.title, channel: f.channel, duration: f.duration, isLocal: false });
    });
    qsa('[data-favq]', box).forEach((b) => b.onclick = () => {
      const f = state.favorites.find((x) => x.videoId === b.dataset.favq);
      if (f) addToQueue({ videoId: f.videoId, title: f.title, channel: f.channel, duration: f.duration, isLocal: false }, false);
    });
    qsa('[data-favdel]', box).forEach((b) => b.onclick = () => {
      state.favorites = state.favorites.filter((x) => x.videoId !== b.dataset.favdel);
      saveFavorites();
    });
  }

  function addToQueue(item, top = false) {
    state.queue = state.queue.filter((x) => x.videoId !== item.videoId);
    if (top) state.queue.unshift(item);
    else state.queue.push(item);
    renderQueue();
    broadcastHostState();
    showToast(top ? `⬆ Ưu tiên lên đầu: ${item.title}` : `+ Đã thêm vào hàng chờ: ${item.title}`);
  }

  function renderQueue() {
    $('queueCountLbl').textContent = state.queue.length;
    const box = $('ktvQueueList');
    if (!state.queue.length) {
      box.innerHTML = '<div class="item-meta">Chưa có bài chờ. Hãy tìm bài hoặc chọn từ danh sách trên!</div>';
      return;
    }
    box.innerHTML = state.queue.map((it, idx) => `
      <div class="list-item">
        <span style="font-weight:800;color:var(--primary);min-width:22px">#${idx + 1}</span>
        <div class="item-info">
          <div class="item-title">${escHtml(it.title)}</div>
          <div class="item-meta">${escHtml(it.channel || '')} ${escHtml(it.duration || '')}</div>
        </div>
        <div class="row" style="gap:4px">
          ${idx > 0 ? `<button class="btn sm" data-qtop="${idx}" title="Lên đầu">⬆</button><button class="btn sm" data-qup="${idx}">▲</button>` : ''}
          ${idx < state.queue.length - 1 ? `<button class="btn sm" data-qdn="${idx}">▼</button>` : ''}
          <button class="btn sm primary" data-qplay="${idx}">▶</button>
          <button class="btn sm ghost" data-qdel="${idx}">✕</button>
        </div>
      </div>`).join('');
    qsa('[data-qtop]', box).forEach((b) => b.onclick = () => {
      const i = Number(b.dataset.qtop);
      const [it] = state.queue.splice(i, 1);
      state.queue.unshift(it);
      renderQueue(); broadcastHostState();
    });
    qsa('[data-qup]', box).forEach((b) => b.onclick = () => {
      const i = Number(b.dataset.qup);
      [state.queue[i - 1], state.queue[i]] = [state.queue[i], state.queue[i - 1]];
      renderQueue(); broadcastHostState();
    });
    qsa('[data-qdn]', box).forEach((b) => b.onclick = () => {
      const i = Number(b.dataset.qdn);
      [state.queue[i + 1], state.queue[i]] = [state.queue[i], state.queue[i + 1]];
      renderQueue(); broadcastHostState();
    });
    qsa('[data-qplay]', box).forEach((b) => b.onclick = () => {
      const [it] = state.queue.splice(Number(b.dataset.qplay), 1);
      renderQueue();
      if (it) playTrack(it);
    });
    qsa('[data-qdel]', box).forEach((b) => b.onclick = () => {
      state.queue.splice(Number(b.dataset.qdel), 1);
      renderQueue(); broadcastHostState();
    });
  }

  function stripVn(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  }

  // ===== YOUTUBE SEARCH (PIPED + INVIDIOUS MIRRORS + DIRECT URL + BUILT-IN STARTER) =====
  async function searchYoutube(query) {
    const q = (query || '').trim();
    const directId = parseYoutubeId(q);
    if (directId) {
      let title = `YouTube Karaoke (${directId})`;
      let channel = 'Link trực tiếp';
      try {
        const oe = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${directId}&format=json`);
        if (oe.ok) {
          const m = await oe.json();
          if (m.title) title = m.title;
          if (m.author_name) channel = m.author_name;
        }
      } catch (_) {}
      return [{ videoId: directId, title, channel, duration: 'HD' }];
    }
    if (!q) return STARTER_KARAOKE;

    const searchQ = /karaoke|beat/i.test(q) ? q : `${q} karaoke beat`;
    const pipedUrls = [
      `https://pipedapi.kavin.rocks/search?q=${encodeURIComponent(searchQ)}&filter=videos`,
      `https://pipedapi.adminforge.de/search?q=${encodeURIComponent(searchQ)}&filter=videos`,
      `https://api.piped.private.coffee/search?q=${encodeURIComponent(searchQ)}&filter=videos`,
    ];
    for (const url of pipedUrls) {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 4500);
        const r = await fetch(url, { signal: ctrl.signal });
        clearTimeout(t);
        if (!r.ok) continue;
        const data = await r.json();
        const items = (data.items || []).filter((x) => x.url && x.url.includes('v=')).slice(0, 12).map((x) => ({
          videoId: x.url.split('v=')[1].slice(0, 11),
          title: x.title || 'Karaoke Video',
          channel: x.uploaderName || 'YouTube',
          duration: x.duration > 0 ? formatMs(x.duration * 1000) : '',
        }));
        if (items.length) return items;
      } catch (_) {}
    }

    const invidiousUrls = [
      `https://inv.nadeko.net/api/v1/search?q=${encodeURIComponent(searchQ)}&type=video`,
      `https://yewtu.be/api/v1/search?q=${encodeURIComponent(searchQ)}&type=video`,
    ];
    for (const url of invidiousUrls) {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 4500);
        const r = await fetch(url, { signal: ctrl.signal });
        clearTimeout(t);
        if (!r.ok) continue;
        const data = await r.json();
        if (Array.isArray(data) && data.length) {
          return data.filter((x) => x.videoId).slice(0, 12).map((x) => ({
            videoId: x.videoId,
            title: x.title || 'Karaoke Video',
            channel: x.author || 'YouTube',
            duration: x.lengthSeconds > 0 ? formatMs(x.lengthSeconds * 1000) : '',
          }));
        }
      } catch (_) {}
    }

    // Lọc tiếng Việt không dấu trên kho 10 bài đã kiểm chứng sống
    const nq = stripVn(q);
    const matched = STARTER_KARAOKE.filter((x) => stripVn(x.title + ' ' + x.channel).includes(nq));
    return matched;
  }

  function renderSearchResults(list, container, isRemoteClient = false) {
    if (!list.length) {
      const q = encodeURIComponent((isRemoteClient ? $('rcSearchInput').value : $('ytSearchInput').value) + ' karaoke');
      container.innerHTML = `<div class="list-item"><div class="item-info"><div class="item-title">Không tải được API tìm kiếm (mạng chặn Piped)</div><div class="item-meta">Mở YouTube copy link bài hát rồi dán vào ô trên để phát ngay 100%!</div></div><a class="btn sm primary" href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">Mở YouTube</a></div>`;
      return;
    }
    container.innerHTML = list.map((it, idx) => `
      <div class="list-item">
        <div class="item-info">
          <div class="item-title">${escHtml(it.title)}</div>
          <div class="item-meta">${escHtml(it.channel)} ${it.duration ? '• ' + escHtml(it.duration) : ''}</div>
        </div>
        <div class="row" style="gap:4px">
          ${isRemoteClient
            ? `<button class="btn sm ok" data-sidx="${idx}" data-stop="1">Ưu tiên</button><button class="btn sm" data-sidx="${idx}" data-stop="0">+Chờ</button>`
            : `<button class="btn sm primary" data-splay="${idx}">▶ Hát</button><button class="btn sm ok" data-stop="${idx}">⬆</button><button class="btn sm" data-sadd="${idx}">+Chờ</button>`}
        </div>
      </div>`).join('');

    if (isRemoteClient) {
      qsa('[data-sidx]', container).forEach((b) => b.onclick = () => {
        const it = list[Number(b.dataset.sidx)];
        bridge.publishCmd({ cmd: 'queueAdd', item: it, top: b.dataset.stop === '1' });
        showToast(b.dataset.stop === '1' ? '⬆ Đã ưu tiên lên máy chủ!' : '+ Đã gửi vào hàng chờ!');
      });
    } else {
      qsa('[data-splay]', container).forEach((b) => b.onclick = () => playTrack({ ...list[Number(b.dataset.splay)], isLocal: false }));
      qsa('[data-stop]', container).forEach((b) => b.onclick = () => addToQueue({ ...list[Number(b.dataset.stop)], isLocal: false }, true));
      qsa('[data-sadd]', container).forEach((b) => b.onclick = () => addToQueue({ ...list[Number(b.dataset.sadd)], isLocal: false }, false));
    }
  }

  // ===== BUILD VANG CO ROTARY KNOBS & VANG SO / MODERN SLIDERS =====
  const MIC_KNOBS = [
    { key: 'micVol', label: 'MIC VOL', min: 0.2, max: 2.2, def: 1.25, cap: 'red', fmt: (v) => Math.round(v * 100) + '%', help: 'mic_toggle' },
    { key: 'lo', label: 'MIC LO', min: -10, max: 10, def: 1.8, cap: 'blue', fmt: (v) => (v >= 0 ? '+' : '') + v.toFixed(1) + 'dB' },
    { key: 'mid', label: 'MIC MID', min: -10, max: 10, def: 2.4, cap: 'blue', fmt: (v) => (v >= 0 ? '+' : '') + v.toFixed(1) + 'dB' },
    { key: 'hi', label: 'MIC HI', min: -10, max: 10, def: 2.4, cap: 'blue', fmt: (v) => (v >= 0 ? '+' : '') + v.toFixed(1) + 'dB' },
    { key: 'musicVol', label: 'MUSIC', min: 0, max: 1.2, def: 0.90, cap: 'yellow', fmt: (v) => Math.round(v * 100) + '%' },
  ];

  const ECHO_KNOBS = [
    { key: 'echoMix', label: 'ECHO VOL', min: 0, max: 1, def: 0.36, cap: 'red', fmt: (v) => Math.round(v * 100) + '%' },
    { key: 'echoDelayMs', label: 'DELAY', min: 80, max: 420, def: 220, cap: 'blue', fmt: (v) => Math.round(v) + 'ms' },
    { key: 'echoRepeat', label: 'REPEAT', min: 0, max: 0.72, def: 0.38, cap: 'blue', fmt: (v) => Math.round(v * 100) + '%' },
    { key: 'reverbWet', label: 'REVERB', min: 0, max: 0.9, def: 0.32, cap: 'yellow', fmt: (v) => Math.round(v * 100) + '%' },
    { key: 'vocalRemover', label: 'TÁCH LỜI', min: 0, max: 1, def: 0, cap: 'dark', fmt: (v) => Math.round(v * 100) + '%' },
  ];

  const knobUpdaters = {};
  function mountKnobs(container, defs) {
    container.innerHTML = '';
    defs.forEach((d) => {
      const unit = document.createElement('div');
      unit.className = 'knob-unit';
      if (d.help) unit.dataset.help = d.help;
      unit.innerHTML = `
        <div class="knob-label">${d.label}</div>
        <div class="knob-dial"><div class="knob-cap ${d.cap}"><div class="knob-pointer"></div></div></div>
        <div class="knob-val"></div>`;
      const cap = qs('.knob-cap', unit);
      const valEl = qs('.knob-val', unit);

      const updateVis = () => {
        const v = engine.config[d.key];
        const norm = (v - d.min) / (d.max - d.min);
        const deg = -135 + norm * 270;
        cap.style.transform = `rotate(${deg.toFixed(1)}deg)`;
        valEl.textContent = d.fmt(v);
      };
      knobUpdaters[d.key] = updateVis;
      updateVis();

      let dragging = false, startY = 0, startVal = 0;
      unit.addEventListener('pointerdown', (e) => {
        dragging = true;
        startY = e.clientY;
        startVal = engine.config[d.key];
        unit.setPointerCapture(e.pointerId);
      });
      unit.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dy = startY - e.clientY;
        const next = Math.max(d.min, Math.min(d.max, startVal + (dy / 120) * (d.max - d.min)));
        engine.config[d.key] = next;
        engine.applyConfig();
        if (d.key === 'musicVol' && state.ytPlayer && typeof state.ytPlayer.setVolume === 'function') {
          try { state.ytPlayer.setVolume(Math.round(next * 100)); } catch (_) {}
        }
        syncAllConsoleUi();
      });
      unit.addEventListener('pointerup', () => { dragging = false; });
      unit.addEventListener('dblclick', () => {
        engine.config[d.key] = d.def;
        engine.applyConfig();
        syncAllConsoleUi();
        showToast(`Đã đặt ${d.label} về mặc định`);
      });
      container.appendChild(unit);
    });
  }

  const VANGSO_SLIDERS = [
    { key: 'preDelayMs', label: 'Pre-Delay (Tách lời)', min: 0, max: 100, step: 1, fmt: (v) => Math.round(v) + ' ms' },
    { key: 'reverbWet', label: 'Reverb Wet', min: 0, max: 0.9, step: 0.01, fmt: (v) => Math.round(v * 100) + '%' },
    { key: 'hpf', label: 'HPF Cắt ù trầm', min: 60, max: 180, step: 5, fmt: (v) => Math.round(v) + ' Hz' },
    { key: 'lowMid', label: 'PEQ 350Hz (Cắt đục)', min: -8, max: 6, step: 0.2, fmt: (v) => v.toFixed(1) + ' dB' },
    { key: 'pres', label: 'PEQ 3.2kHz (Thoát lời)', min: -6, max: 8, step: 0.2, fmt: (v) => v.toFixed(1) + ' dB' },
    { key: 'compThresh', label: 'Comp Threshold', min: -30, max: -4, step: 1, fmt: (v) => Math.round(v) + ' dB' },
    { key: 'compRatio', label: 'Comp Ratio', min: 1, max: 8, step: 0.2, fmt: (v) => v.toFixed(1) + ':1' },
    { key: 'noiseGate', label: 'Noise Gate (Cắt ồn)', min: 0, max: 0.06, step: 0.002, fmt: (v) => Math.round(v * 1000) },
  ];

  const MODERN_SLIDERS = [
    { key: 'micVol', label: 'Âm lượng Micro', min: 0.2, max: 2.2, step: 0.05, fmt: (v) => Math.round(v * 100) + '%' },
    { key: 'musicVol', label: 'Âm lượng Nhạc', min: 0, max: 1.2, step: 0.02, fmt: (v) => Math.round(v * 100) + '%' },
    { key: 'echoMix', label: 'Echo Mix', min: 0, max: 1, step: 0.02, fmt: (v) => Math.round(v * 100) + '%' },
    { key: 'echoDelayMs', label: 'Echo Delay', min: 80, max: 420, step: 5, fmt: (v) => Math.round(v) + ' ms' },
    { key: 'echoRepeat', label: 'Echo Repeat', min: 0, max: 0.72, step: 0.02, fmt: (v) => Math.round(v * 100) + '%' },
    { key: 'reverbWet', label: 'Reverb Vang Phòng', min: 0, max: 0.9, step: 0.02, fmt: (v) => Math.round(v * 100) + '%' },
    { key: 'vocalRemover', label: 'Tách Lời Ca Sĩ (Beat máy)', min: 0, max: 1, step: 0.02, fmt: (v) => Math.round(v * 100) + '%' },
    { key: 'noiseGate', label: 'Noise Gate Cắt Ồn', min: 0, max: 0.06, step: 0.002, fmt: (v) => Math.round(v * 1000) },
  ];

  const sliderUpdaters = [];
  function mountSliders(container, defs) {
    container.innerHTML = '';
    defs.forEach((d) => {
      const row = document.createElement('div');
      row.className = 'slider-row';
      row.innerHTML = `<div class="slider-head"><span>${d.label}</span><span class="slider-val"></span></div><input type="range" min="${d.min}" max="${d.max}" step="${d.step}">`;
      const rng = qs('input', row);
      const valEl = qs('.slider-val', row);
      const upd = () => {
        rng.value = engine.config[d.key];
        valEl.textContent = d.fmt(engine.config[d.key]);
      };
      sliderUpdaters.push(upd);
      upd();
      rng.oninput = () => {
        engine.config[d.key] = Number(rng.value);
        engine.applyConfig();
        if (d.key === 'musicVol' && state.ytPlayer && typeof state.ytPlayer.setVolume === 'function') {
          try { state.ytPlayer.setVolume(Math.round(engine.config.musicVol * 100)); } catch (_) {}
        }
        syncAllConsoleUi();
      };
      container.appendChild(row);
    });
  }

  function syncAllConsoleUi() {
    const c = engine.config;
    Object.values(knobUpdaters).forEach((fn) => fn());
    sliderUpdaters.forEach((fn) => fn());

    $('ampEchoModeLbl').textContent = c.echoStereo ? 'STEREO' : 'MONO';
    $('swEchoStMo').textContent = c.echoStereo ? 'ECHO: ST' : 'ECHO: MO';
    $('swEchoStMo').classList.toggle('active', c.echoStereo);
    $('swFbx').textContent = c.fbx === 0 ? 'FBX: TẮT' : `FBX CẤP ${c.fbx}`;
    $('swFbx').classList.toggle('active', c.fbx > 0);
    $('swExciter').textContent = `EXCITER ${Math.round(c.exciter * 100)}%`;
    $('swExciter').classList.toggle('active', c.exciter > 0.05);
    $('swAutoTuneAmp').textContent = c.autoTuneOn ? `AUTO-TUNE: ${NOTE_NAMES[c.autoTuneKey]}` : 'AUTO-TUNE: OFF';
    $('swAutoTuneAmp').classList.toggle('active', c.autoTuneOn);
    $('swAec').textContent = c.aec ? 'AEC: ON' : 'AEC: OFF';
    $('swAec').classList.toggle('active', c.aec);

    $('chkAutoTune').checked = c.autoTuneOn;
    $('selAtKey').value = String(c.autoTuneKey);
    $('selAtScale').value = c.autoTuneScale;
    $('rngAtSpeed').value = Math.round(c.autoTuneSpeed * 100);
    $('valAtSpeed').textContent = Math.round(c.autoTuneSpeed * 100) + '%';
    $('rngAtMix').value = Math.round(c.autoTuneMix * 100);
    $('valAtMix').textContent = Math.round(c.autoTuneMix * 100) + '%';
    $('livePitchBadge').textContent = c.autoTuneOn ? `AT: ${NOTE_NAMES[c.autoTuneKey]}` : 'AT: TẮT';
    $('syncAtLabel').textContent = `🔗 Sync AT (${NOTE_NAMES[c.autoTuneKey]})`;

    const bankObj = VANG_BANKS[c.bank] || VANG_BANKS.M1;
    $('vfdMainLine').textContent = `BANK ${bankObj.code} • ${bankObj.name.toUpperCase()}`;
    $('vfdSubLine').textContent = `REV:${c.reverbStyle} ${Math.round(c.reverbWet * 100)}% • PRE:${Math.round(c.preDelayMs)}ms • HPF:${Math.round(c.hpf)}Hz • COMP:${Math.round(c.compThresh)}dB ${c.compRatio.toFixed(1)}:1`;
    qsa('#vangBankRow [data-bank]').forEach((b) => b.classList.toggle('active', b.dataset.bank === c.bank));
    qsa('[data-revstyle]').forEach((b) => b.classList.toggle('active', b.dataset.revstyle === c.reverbStyle));
  }

  // ===== MIC & RECORDING =====
  async function toggleMic() {
    if (engine.micActive) {
      engine.stopMic();
      $('btnMicMain').textContent = '🎤 Bật Micro Hát Live';
      $('btnMicMain').classList.remove('warn');
      $('btnMicMain').classList.add('primary');
      $('btnQuickMic').textContent = '🎤 Mic: TẮT';
      $('btnQuickMic').classList.remove('ok');
      showToast('Đã tắt Micro Live');
    } else {
      try {
        await engine.startMic();
        $('btnMicMain').textContent = '⏹ Tắt Micro (Đang Live)';
        $('btnMicMain').classList.remove('primary');
        $('btnMicMain').classList.add('warn');
        $('btnQuickMic').textContent = '🎤 Mic: LIVE';
        $('btnQuickMic').classList.add('ok');
        showToast('🎤 Micro Live 48kHz đã bật!');
      } catch (err) {
        showToast('Không mở được Micro: ' + (err.message || 'Hãy cấp quyền Micro trên trình duyệt'));
      }
    }
  }

  function renderRecordings() {
    $('recCountLbl').textContent = state.recordings.length;
    const box = $('recordingsList');
    if (!state.recordings.length) {
      box.innerHTML = '<div class="item-meta">Chưa có bản thu nào trong phiên này. Nhấn ⏺ Ghi Âm WAV ở Sân Khấu!</div>';
      return;
    }
    box.innerHTML = state.recordings.map((r, i) => `
      <div class="list-item">
        <div class="item-info">
          <div class="item-title">${escHtml(r.name)}</div>
          <div class="item-meta">${formatMs(r.durationMs)} • ${(r.blob.size / 1048576).toFixed(2)} MB WAV</div>
        </div>
        <div class="row" style="gap:4px">
          <button class="btn sm primary" data-recplay="${i}">▶</button>
          <button class="btn sm cyan" data-recsoi="${i}">🔬 Soi</button>
          <a class="btn sm" href="${r.url}" download="${escHtml(r.name)}">⬇️</a>
        </div>
      </div>`).join('');
    qsa('[data-recplay]', box).forEach((b) => b.onclick = () => {
      const r = state.recordings[Number(b.dataset.recplay)];
      playTrack({ title: r.name, isLocal: true, localUrl: r.url });
    });
    qsa('[data-recsoi]', box).forEach((b) => b.onclick = () => {
      const r = state.recordings[Number(b.dataset.recsoi)];
      switchTab('coach');
      if (state.compactMode) setCoachPage(1);
      runAnalyzeBlob(r.blob, r.name);
    });
  }

  // ===== VOCAL COACH & RECORDING ANALYZER =====
  function renderDrillUi() {
    const drill = DRILLS.find((d) => d.id === state.selectedDrillId) || DRILLS[0];
    $('drillGoalText').textContent = drill.goal;
    $('drillListRow').innerHTML = DRILLS.map((d) => `<button class="btn sm ${d.id === drill.id ? 'active' : ''}" data-did="${d.id}">${d.title}</button>`).join('');
    qsa('[data-did]', $('drillListRow')).forEach((b) => b.onclick = () => {
      state.selectedDrillId = b.dataset.did;
      state.drillRunning = false;
      state.drillStepIdx = 0;
      renderDrillUi();
    });

    $('drillNotesRow').innerHTML = drill.offsets.map((off, idx) => {
      const m = Math.max(40, Math.min(82, state.drillBaseMidi + off));
      return `<button class="btn sm ${idx === state.drillStepIdx ? 'primary' : ''}" data-nidx="${idx}" data-midi="${m}">${midiToNote(m)}</button>`;
    }).join('');
    qsa('[data-nidx]', $('drillNotesRow')).forEach((b) => b.onclick = () => {
      state.drillStepIdx = Number(b.dataset.nidx);
      engine.playPianoMidi(Number(b.dataset.midi), 850);
      renderDrillUi();
    });

    const tgtMidi = Math.max(40, Math.min(82, state.drillBaseMidi + drill.offsets[Math.min(state.drillStepIdx, drill.offsets.length - 1)]));
    $('coachTargetLbl').textContent = `Mục tiêu: ${midiToNote(tgtMidi)} (${Math.round(midiToFreq(tgtMidi))} Hz)`;
    $('btnPlayRefNote').textContent = `🎹 Nghe ${midiToNote(tgtMidi)}`;
    $('btnRunDrill').textContent = state.drillRunning ? '⏹ Dừng Tập' : '▶ Chạy Bài Tập';
    $('btnRunDrill').className = `btn ${state.drillRunning ? 'warn' : 'primary'}`;
    $('drillStatusBadge').textContent = state.drillRunning ? 'ĐANG LUYỆN' : 'PIANO MẪU';
  }

  async function startDrillSequence() {
    if (!engine.micActive) await toggleMic();
    if (!engine.micActive) return;
    state.drillRunning = true;
    state.drillHit = 0;
    state.drillTot = 0;
    state.drillAbsSum = 0;
    state.pitchHistory = [];
    const drill = DRILLS.find((d) => d.id === state.selectedDrillId) || DRILLS[0];
    for (let i = 0; i < drill.offsets.length; i++) {
      if (!state.drillRunning) break;
      state.drillStepIdx = i;
      renderDrillUi();
      const m = Math.max(40, Math.min(82, state.drillBaseMidi + drill.offsets[i]));
      engine.playPianoMidi(m, 700);
      await new Promise((r) => setTimeout(r, drill.ms));
    }
    state.drillRunning = false;
    renderDrillUi();
  }

  async function runAnalyzeBlob(blob, fileName) {
    $('analysisResultMount').innerHTML = '<div class="item-meta">⏳ Đang quét phổ tần &amp; cao độ từng 20ms...</div>';
    try {
      const res = await engine.decodeAndAnalyzeFile(blob, fileName);
      state.lastAnalysis = { ...res, blobUrl: URL.createObjectURL(blob) };
      renderAnalysisReport(res.report);
    } catch (err) {
      $('analysisResultMount').innerHTML = `<div style="color:var(--warn)">⚠️ Không giải mã được tệp âm thanh: ${escHtml(err.message)}</div>`;
    }
  }

  function renderAnalysisReport(rep) {
    $('anaScoreBadge').textContent = `${rep.overallScore}/100`;
    $('fixCountBadge').textContent = `${rep.suggestions.length} GỢI Ý`;

    const issuesHtml = rep.issues.length ? `
      <div style="margin-top:10px;font-weight:800;font-size:12px;color:var(--primary)">📍 Các mốc giây cần sửa (${rep.issues.length}):</div>
      ${rep.issues.map((seg) => `
        <div class="list-item" style="margin-top:6px">
          <div class="item-info">
            <div class="item-title" style="color:${seg.code === 3 ? 'var(--warn)' : 'var(--primary)'}">${formatMs(seg.startMs)}–${formatMs(seg.endMs)} • ${escHtml(seg.label)}</div>
            <div class="item-meta">${escHtml(seg.detail)}</div>
          </div>
          <button class="btn sm" data-seekseg="${seg.startMs}">▶ Nghe</button>
        </div>`).join('')}` : '<div class="item-meta" style="margin-top:8px;color:var(--ok)">✓ Không phát hiện đoạn lỗi nghiêm trọng nào!</div>';

    $('analysisResultMount').innerHTML = `
      <div class="between" style="margin-bottom:8px">
        <div>
          <div class="item-title">${escHtml(rep.fileName)}</div>
          <div class="item-meta">${formatMs(rep.durationMs)} • ${Math.round(rep.sampleRate / 1000)}kHz • Quãng ${rep.lowestNote}–${rep.highestNote} • Tông ${rep.estKeyName}</div>
        </div>
        <div style="font-size:28px;font-weight:900;font-family:monospace;color:${rep.overallScore >= 85 ? 'var(--ok)' : rep.overallScore >= 68 ? 'var(--primary)' : 'var(--warn)'}">${rep.overallScore}</div>
      </div>
      <div class="grid-4" style="margin-bottom:8px">
        <div class="score-pill"><div class="score-num">${rep.pitchScore}</div><div class="score-lbl">Cao độ</div></div>
        <div class="score-pill"><div class="score-num" style="color:var(--secondary)">${rep.breathScore}</div><div class="score-lbl">Đều hơi</div></div>
        <div class="score-pill"><div class="score-num" style="color:var(--ok)">${rep.cleanScore}</div><div class="score-lbl">Sạch tiếng</div></div>
        <div class="score-pill"><div class="score-num" style="color:var(--violet)">${rep.toneScore}</div><div class="score-lbl">Màu giọng</div></div>
      </div>
      <div class="item-meta" style="margin-bottom:6px">Đúng nốt ${rep.inTunePct}% (±${Math.round(rep.avgAbsCents)} cents) • Peak ${rep.peakDbfs.toFixed(1)} dBFS • Ồn nền ${Math.round(rep.noiseFloorDbfs)} dBFS • Câu dài nhất ${rep.longestPhraseSec.toFixed(1)}s</div>
      <canvas id="diagWaveCanvas" class="viz-canvas" width="560" height="72" style="height:68px;margin-bottom:8px"></canvas>
      <div style="font-size:12px;font-weight:700;margin-bottom:4px">Phổ Màu Giọng: ${escHtml(rep.toneVerdict)}</div>
      <div class="grid-4">
        <div class="score-pill"><div class="score-num" style="font-size:13px">${Math.round(rep.rBass * 100)}%</div><div class="score-lbl">Trầm</div></div>
        <div class="score-pill"><div class="score-num" style="font-size:13px;color:var(--warn)">${Math.round(rep.rLowMid * 100)}%</div><div class="score-lbl">Ồm 350Hz</div></div>
        <div class="score-pill"><div class="score-num" style="font-size:13px;color:var(--secondary)">${Math.round(rep.rPres * 100)}%</div><div class="score-lbl">Thoát lời</div></div>
        <div class="score-pill"><div class="score-num" style="font-size:13px;color:var(--ok)">${Math.round(rep.rAir * 100)}%</div><div class="score-lbl">Bay sáng</div></div>
      </div>
      ${issuesHtml}
    `;

    // Draw diagnostic waveform
    const cv = $('diagWaveCanvas');
    if (cv) {
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#080B10';
      ctx.fillRect(0, 0, cv.width, cv.height);
      const n = rep.peaks.length;
      const gap = cv.width / n;
      for (let i = 0; i < n; i++) {
        const h = Math.max(4, rep.peaks[i] * cv.height * 0.88);
        ctx.fillStyle = rep.markers[i] === 2 ? '#E25864' : rep.markers[i] === 1 ? '#E4BF62' : '#2FD28C';
        ctx.fillRect(i * gap + 1, (cv.height - h) / 2, Math.max(2, gap - 2), h);
      }
    }

    qsa('[data-seekseg]', $('analysisResultMount')).forEach((b) => b.onclick = () => {
      if (!state.lastAnalysis || !state.lastAnalysis.blobUrl) return;
      const ms = Number(b.dataset.seekseg);
      const el = $('localBeatAudio');
      engine.attachLocalAudioElement(el);
      el.src = state.lastAnalysis.blobUrl;
      el.currentTime = ms / 1000;
      el.play().catch(() => {});
      showToast(`▶ Đang phát lại đoạn ${formatMs(ms)}`);
    });

    // Render suggestions
    const dspFixes = rep.suggestions.filter((s) => s.type !== 'DRILL');
    $('suggestionsMount').innerHTML = `
      ${dspFixes.length ? `<button class="btn primary full" id="btnApplyAllFixes" style="margin-bottom:10px">✨ Áp Dụng Tất Cả ${dspFixes.length} Đề Xuất Vào Bàn Vang</button>` : ''}
      ${rep.suggestions.map((s, idx) => `
        <div class="list-item" style="flex-direction:column;align-items:stretch">
          <div class="between">
            <strong style="font-size:12.5px">${escHtml(s.title)}</strong>
            <span class="badge ${s.sev === 'HIGH' ? 'warn' : s.sev === 'MEDIUM' ? '' : 'cyan'}">${s.sev === 'HIGH' ? 'ƯU TIÊN CAO' : s.sev === 'MEDIUM' ? 'NÊN SỬA' : 'TỐI ƯU'}</span>
          </div>
          <div class="item-meta" style="white-space:normal">${escHtml(s.reason)}</div>
          <div style="text-align:right"><button class="btn sm active" data-fixidx="${idx}">${escHtml(s.actionLabel)}</button></div>
        </div>`).join('')}
    `;
    if ($('btnApplyAllFixes')) {
      $('btnApplyAllFixes').onclick = () => {
        dspFixes.forEach(applyFixSuggestion);
        showToast(`✨ Đã áp dụng toàn bộ ${dspFixes.length} tối ưu vào Bàn Vang!`);
      };
    }
    qsa('[data-fixidx]', $('suggestionsMount')).forEach((b) => b.onclick = () => applyFixSuggestion(rep.suggestions[Number(b.dataset.fixidx)]));
  }

  function applyFixSuggestion(s) {
    if (s.type === 'COMP') {
      engine.config.micVol = Math.min(engine.config.micVol, s.payload.micVol);
      engine.config.compThresh = s.payload.compThresh;
      engine.config.compRatio = s.payload.compRatio;
      engine.config.fbx = Math.max(engine.config.fbx, s.payload.fbx);
    } else if (s.type === 'AUTOTUNE') {
      engine.config.autoTuneOn = true;
      engine.config.autoTuneKey = s.payload.key;
      engine.config.autoTuneSpeed = s.payload.speed;
      engine.config.autoTuneMix = s.payload.mix;
    } else if (s.type === 'EQ') {
      Object.assign(engine.config, s.payload);
    } else if (s.type === 'GATE') {
      engine.config.noiseGate = s.payload;
    } else if (s.type === 'DRILL') {
      state.selectedDrillId = s.payload;
      renderDrillUi();
      if (state.compactMode) setCoachPage(0);
    }
    engine.applyConfig();
    syncAllConsoleUi();
    showToast(`✓ Đã áp dụng: ${s.actionLabel}`);
  }

  // ===== EQ 10-BAND =====
  function buildEqTab() {
    $('eqPresetRow').innerHTML = EQ_PRESETS.map((p, i) => `<button class="btn sm" data-eqp="${i}">${p.name}</button>`).join('');
    qsa('[data-eqp]', $('eqPresetRow')).forEach((b) => b.onclick = () => {
      const p = EQ_PRESETS[Number(b.dataset.eqp)];
      engine.config.eqGains = [...p.gains];
      engine.applyConfig();
      syncEqFaders();
      showToast(`Đã nạp EQ: ${p.name}`);
    });
    $('eqRack').innerHTML = EQ_FREQS.map((f, i) => `
      <div class="eq-col">
        <div class="eq-db" id="eqDb${i}">0</div>
        <input type="range" min="-12" max="12" step="0.5" value="0" data-eqi="${i}">
        <div class="eq-freq">${f >= 1000 ? (f / 1000) + 'k' : f}</div>
      </div>`).join('');
    qsa('[data-eqi]', $('eqRack')).forEach((r) => r.oninput = () => {
      const idx = Number(r.dataset.eqi);
      engine.config.eqGains[idx] = Number(r.value);
      $('eqDb' + idx).textContent = (engine.config.eqGains[idx] > 0 ? '+' : '') + engine.config.eqGains[idx];
      engine.applyConfig();
    });
  }
  function syncEqFaders() {
    EQ_FREQS.forEach((_, i) => {
      const r = qs(`[data-eqi="${i}"]`, $('eqRack'));
      if (r) r.value = engine.config.eqGains[i];
      $('eqDb' + i).textContent = (engine.config.eqGains[i] > 0 ? '+' : '') + engine.config.eqGains[i];
    });
  }

  // ===== THEME & LAYOUT =====
  function applyTheme(primary, secondary, surface) {
    document.documentElement.style.setProperty('--primary', primary);
    document.documentElement.style.setProperty('--secondary', secondary);
    document.documentElement.style.setProperty('--border-accent', primary + '88');
    document.body.classList.toggle('theme-light', surface === 'light');
    if (surface === 'oled') document.documentElement.style.setProperty('--bg', '#000000');
    else if (surface === 'dark') document.documentElement.style.setProperty('--bg', '#0B0D12');
    else document.documentElement.style.setProperty('--bg', '#ECEFF4');
    localStorage.setItem('x200_theme', JSON.stringify({ primary, secondary, surface }));
  }

  function hslToHex(h, s, l) {
    s /= 100; l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))))).toString(16).padStart(2, '0');
    return `#${f(0)}${f(8)}${f(4)}`;
  }

  function applyCompactMode(on) {
    state.compactMode = !!on;
    localStorage.setItem('x200_compact', on ? '1' : '0');
    document.body.classList.toggle('compact-mode', state.compactMode);
    $('chkCompactMode').checked = state.compactMode;
    $('karaokeCompactBar').style.display = state.compactMode ? 'flex' : 'none';
    $('coachCompactBar').style.display = state.compactMode ? 'flex' : 'none';
    setKaraokePage(state.karaokePage);
    setCoachPage(state.coachPage);
  }

  function setKaraokePage(idx) {
    state.karaokePage = idx;
    qsa('#karaokeCompactBar [data-kpage]').forEach((b) => b.classList.toggle('active', Number(b.dataset.kpage) === idx));
    qsa('.k-page').forEach((p) => { p.style.display = (!state.compactMode || Number(p.dataset.kpageIdx) === idx) ? 'block' : 'none'; });
  }

  function setCoachPage(idx) {
    state.coachPage = idx;
    qsa('#coachCompactBar [data-cpage]').forEach((b) => b.classList.toggle('active', Number(b.dataset.cpage) === idx));
    qsa('.c-page').forEach((p) => { p.style.display = (!state.compactMode || Number(p.dataset.cpageIdx) === idx) ? 'block' : 'none'; });
  }

  function switchTab(tab) {
    qsa('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === 'tab-' + tab));
    qsa('#mainBottomNav .nav-item').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  }

  // ===== KTV REMOTE HOST & CLIENT (MQTT WSS) =====
  function broadcastHostState() {
    if (!state.remoteHostRunning || !bridge.connected) return;
    bridge.publishState({
      nowTitle: state.currentTrack ? state.currentTrack.title : 'Chưa phát bài',
      isPlaying: state.isPlaying,
      pitch: state.pitchSemitones,
      echoMix: engine.config.echoMix,
      micVol: engine.config.micVol,
      musicVol: engine.config.musicVol,
      autoTuneOn: engine.config.autoTuneOn,
      bank: engine.config.bank,
      queue: state.queue.slice(0, 25),
      favorites: state.favorites.slice(0, 25),
    });
  }

  function handleRemoteCommand(msg) {
    if (!msg || !msg.cmd) return;
    if (msg.cmd === 'queueAdd' && msg.item) {
      addToQueue({ ...msg.item, isLocal: false }, !!msg.top);
      $('hostRemoteLog').textContent = `• Khách ${msg.top ? 'ưu tiên' : 'thêm'} bài: ${msg.item.title}`;
      return;
    }
    if (msg.cmd === 'ping') {
      broadcastHostState();
      return;
    }
    // Host-only commands require matching 4-digit PIN
    if (String(msg.pin || '') !== state.hostPin) {
      $('hostRemoteLog').textContent = '• Chặn 1 lệnh chỉnh vang sai mã PIN Chủ Máy';
      return;
    }
    if (msg.cmd === 'togglePlay') $('btnPlayPause').click();
    else if (msg.cmd === 'next') playNextFromQueue();
    else if (msg.cmd === 'tone') setPitchSemitones(Number(msg.value) || 0, true);
    else if (msg.cmd === 'echo') { engine.config.echoMix = Math.max(0, Math.min(1, Number(msg.value))); engine.applyConfig(); syncAllConsoleUi(); }
    else if (msg.cmd === 'micVol') { engine.config.micVol = Math.max(0.2, Math.min(2.2, Number(msg.value))); engine.applyConfig(); syncAllConsoleUi(); }
    else if (msg.cmd === 'musicVol') { engine.config.musicVol = Math.max(0, Math.min(1.2, Number(msg.value))); engine.applyConfig(); syncAllConsoleUi(); }
    else if (msg.cmd === 'bank') { engine.applyVangBank(msg.value); syncAllConsoleUi(); }
    else if (msg.cmd === 'toggleAutoTune') { engine.config.autoTuneOn = !engine.config.autoTuneOn; engine.applyConfig(); syncAllConsoleUi(); }
    $('hostRemoteLog').textContent = `• Chủ máy thực thi: ${msg.cmd}`;
    broadcastHostState();
  }

  function initRemoteClientMode(roomId) {
    $('mainStudioView').style.display = 'none';
    $('mainBottomNav').style.display = 'none';
    $('remoteClientView').style.display = 'block';
    $('rcRoomCode').textContent = roomId;
    $('rcPinInput').value = localStorage.getItem('x200_rc_pin') || '';
    $('rcPinInput').oninput = () => localStorage.setItem('x200_rc_pin', $('rcPinInput').value);

    qsa('[data-rctab]').forEach((b) => b.onclick = () => {
      qsa('[data-rctab]').forEach((x) => x.classList.toggle('active', x === b));
      $('rcPanelSearch').style.display = b.dataset.rctab === 'search' ? 'block' : 'none';
      $('rcPanelQueue').style.display = b.dataset.rctab === 'queue' ? 'block' : 'none';
      $('rcPanelHost').style.display = b.dataset.rctab === 'host' ? 'block' : 'none';
    });

    renderSearchResults(STARTER_KARAOKE, $('rcSearchResults'), true);
    $('rcSearchBtn').onclick = async () => {
      $('rcSearchResults').innerHTML = '<div class="item-meta">Đang tìm...</div>';
      renderSearchResults(await searchYoutube($('rcSearchInput').value), $('rcSearchResults'), true);
    };

    const sendHost = (cmd, value) => {
      const pin = $('rcPinInput').value.trim();
      if (!pin) { showToast('Hãy nhập mã PIN 4 số trên máy chủ!'); return; }
      bridge.publishCmd({ cmd, value, pin });
      showToast('Đã gửi lệnh tới máy chủ!');
    };
    qsa('[data-rccmd]').forEach((b) => b.onclick = () => sendHost(b.dataset.rccmd));
    qsa('[data-rctone]').forEach((b) => b.onclick = () => sendHost('tone', Number(b.dataset.rctone)));
    qsa('[data-rcbank]').forEach((b) => b.onclick = () => sendHost('bank', b.dataset.rcbank));
    $('rcEchoSlider').onchange = () => { $('rcEchoVal').textContent = $('rcEchoSlider').value + '%'; sendHost('echo', Number($('rcEchoSlider').value) / 100); };
    $('rcMicSlider').onchange = () => { $('rcMicVal').textContent = $('rcMicSlider').value + '%'; sendHost('micVol', Number($('rcMicSlider').value) / 100); };
    $('rcMusSlider').onchange = () => { $('rcMusVal').textContent = $('rcMusSlider').value + '%'; sendHost('musicVol', Number($('rcMusSlider').value) / 100); };

    bridge.connect(roomId, 'client', (st) => {
      $('rcNowPlaying').textContent = st.nowTitle || 'Chưa phát bài';
      $('rcNowMeta').textContent = `${st.isPlaying ? '▶ Đang phát' : '⏸ Tạm dừng'} • Tone ${st.pitch > 0 ? '+' + st.pitch : st.pitch} • Hàng chờ: ${(st.queue || []).length}`;
      $('rcQueueList').innerHTML = (st.queue || []).length
        ? st.queue.map((it, i) => `<div class="list-item"><div class="item-info"><div class="item-title">#${i + 1} ${escHtml(it.title)}</div><div class="item-meta">${escHtml(it.channel || '')}</div></div></div>`).join('')
        : '<div class="item-meta">Hàng chờ đang trống</div>';
      $('rcFavList').innerHTML = (st.favorites || []).length
        ? st.favorites.map((f, idx) => `<div class="list-item"><div class="item-info"><div class="item-title">★ ${escHtml(f.title)}</div><div class="item-meta">Tone ${f.pitch || 0} • ${f.bank || 'M1'}</div></div><button class="btn sm ok" data-rcfav="${idx}">Ưu tiên</button></div>`).join('')
        : '<div class="item-meta">Máy chủ chưa lưu bài tủ</div>';
      qsa('[data-rcfav]', $('rcFavList')).forEach((b) => b.onclick = () => {
        const f = st.favorites[Number(b.dataset.rcfav)];
        bridge.publishCmd({ cmd: 'queueAdd', item: f, top: true });
        showToast('⬆ Đã gửi Bài Tủ lên đầu hàng chờ!');
      });
    }, (status) => {
      $('rcConnStatus').textContent = status === 'connected' ? '🟢 Đã kết nối phòng hát trực tuyến' : status === 'connecting' ? '⏳ Đang kết nối máy chủ...' : '🔴 Mất kết nối';
      if (status === 'connected') bridge.publishCmd({ cmd: 'ping' });
    });
  }

  // ===== LONG-PRESS HELP SYSTEM =====
  function openHelpModal(key) {
    const item = HELP_MAP[key];
    if (!item) return;
    $('helpModalCat').textContent = 'ℹ️ ' + item.cat.toUpperCase();
    $('helpModalTitle').textContent = item.title;
    $('helpModalBody').innerHTML = item.body;
    $('helpModal').classList.add('open');
  }
  function openFullGuideModal() {
    $('helpModalCat').textContent = '📖 SỔ TAY X200 PRO WEB';
    $('helpModalTitle').textContent = 'Hướng Dẫn Nhanh Mọi Phím, Núm Vặn & Tính Năng';
    $('helpModalBody').innerHTML = Object.values(HELP_MAP).map((h) => `<div style="margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid var(--border)"><strong style="color:var(--primary)">${h.title}</strong><div style="margin-top:2px">${h.body}</div></div>`).join('');
    $('helpModal').classList.add('open');
  }

  let lpTimer = null;
  document.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('[data-help]');
    if (!target) return;
    lpTimer = setTimeout(() => {
      openHelpModal(target.dataset.help);
      if (navigator.vibrate) navigator.vibrate(25);
    }, 520);
  });
  ['pointerup', 'pointercancel', 'pointermove'].forEach((ev) => document.addEventListener(ev, () => { clearTimeout(lpTimer); }));

  // ===== REALTIME VISUALIZATION & TELEMETRY LOOP =====
  function buildLedSegments(el) {
    el.innerHTML = Array.from({ length: 16 }, () => '<div class="led-seg"></div>').join('');
  }
  function updateLedMeter(el, level) {
    const segs = el.children;
    const active = Math.round(level * segs.length);
    for (let i = 0; i < segs.length; i++) {
      segs[i].className = 'led-seg' + (i < active ? (i >= 13 ? ' on-red' : i >= 10 ? ' on-yellow' : ' on-green') : '');
    }
  }

  let lastScoreTick = 0;
  function animationLoop(ts) {
    const bins = engine.getSpectrumBins(32);
    const t = engine.telemetry;

    // Update VFD LEDs & Pitch display
    updateLedMeter($('vfdMicMeter'), t.micVu);
    updateLedMeter($('vfdMusMeter'), t.musicVu);
    $('vfdPitchLine').textContent = t.detectedHz > 0 ? `NOTE: ${t.detectedNote} (${t.centsError >= 0 ? '+' : ''}${Math.round(t.centsError)}c)` : 'NOTE: --';
    $('atTelemetryText').textContent = t.detectedHz > 0
      ? `Nốt hát: ${t.detectedNote} (${Math.round(t.detectedHz)} Hz) → Khóa: ${t.targetNote} • Sai số: ${Math.round(t.centsError)} cents`
      : 'Nốt hát: -- → Khóa: -- • Hãy bật Micro Live';

    // Stage Mini Spectrum
    const sc = $('stageSpectrumCanvas');
    if (sc && sc.offsetParent !== null) {
      const ctx = sc.getContext('2d');
      ctx.fillStyle = '#080B10';
      ctx.fillRect(0, 0, sc.width, sc.height);
      const bw = sc.width / bins.length;
      for (let i = 0; i < bins.length; i++) {
        const h = Math.max(4, bins[i] * sc.height * 0.92);
        ctx.fillStyle = i % 2 === 0 ? '#E4BF62' : '#4BC8DE';
        ctx.fillRect(i * bw + 2, sc.height - h, bw - 4, h);
      }
    }

    // Big FFT Spectrum on EQ Tab
    const fc = $('fftBigCanvas');
    if (fc && fc.offsetParent !== null) {
      const ctx = fc.getContext('2d');
      ctx.fillStyle = '#080B10';
      ctx.fillRect(0, 0, fc.width, fc.height);
      const bw = fc.width / bins.length;
      for (let i = 0; i < bins.length; i++) {
        const h = Math.max(4, bins[i] * fc.height * 0.95);
        const grad = ctx.createLinearGradient(0, fc.height - h, 0, fc.height);
        grad.addColorStop(0, '#E4BF62');
        grad.addColorStop(1, '#4BC8DE');
        ctx.fillStyle = grad;
        ctx.fillRect(i * bw + 2, fc.height - h, bw - 4, h);
      }
    }

    // Synced .LRC highlight for local audio
    if (state.lyrics.length && state.currentTrack && state.currentTrack.isLocal) {
      const posMs = $('localBeatAudio').currentTime * 1000;
      let idx = -1;
      for (let i = 0; i < state.lyrics.length; i++) {
        if (state.lyrics[i].ms <= posMs) idx = i;
        else break;
      }
      if (idx >= 0) {
        $('lyricsCur').textContent = state.lyrics[idx].text;
        $('lyricsNext').textContent = state.lyrics[idx + 1] ? state.lyrics[idx + 1].text : '';
      }
    }

    // Score & Vocal Coach 6fps tick (~160ms)
    if (ts - lastScoreTick >= 160) {
      lastScoreTick = ts;
      engine.recordScoreFrame(state.isPlaying);

      const drill = DRILLS.find((d) => d.id === state.selectedDrillId) || DRILLS[0];
      const tgtMidi = Math.max(40, Math.min(82, state.drillBaseMidi + drill.offsets[Math.min(state.drillStepIdx, drill.offsets.length - 1)]));
      const hasV = engine.micActive && t.micVu > 0.05 && t.detectedHz >= 82 && t.detectedHz <= 880 && t.pitchConfidence >= 0.56;

      if (hasV) {
        const mf = freqToMidi(t.detectedHz);
        const relCents = Math.max(-100, Math.min(100, (mf - tgtMidi) * 100));
        state.pitchHistory.push(relCents);
        if (state.pitchHistory.length > 64) state.pitchHistory.shift();

        $('coachLiveLbl').textContent = `Bạn hát: ${t.detectedNote} (${Math.round(t.detectedHz)} Hz)`;
        const gb = $('coachGuideBadge');
        if (Math.abs(relCents) <= 20) { gb.textContent = '✓ CHUẨN NỐT'; gb.className = 'badge ok'; }
        else if (relCents < -20) { gb.textContent = '↑ HÁT CAO LÊN'; gb.className = 'badge'; }
        else { gb.textContent = '↓ HẠ NHẸ XUỐNG'; gb.className = 'badge warn'; }

        if (state.drillRunning) {
          state.drillTot++;
          state.drillAbsSum += Math.abs(relCents);
          if (Math.abs(relCents) <= 25) state.drillHit++;
          $('coachDrillStats').textContent = `Phiên tập: Trúng nốt ${Math.round((state.drillHit * 100) / state.drillTot)}% • Sai số ±${Math.round(state.drillAbsSum / state.drillTot)} cents`;
        }

        if (state.rangeActive) {
          const m = Math.round(mf);
          if (Math.abs(m - state.rangeStableM) <= 1) {
            state.rangeStableCnt++;
            if (state.rangeStableCnt >= 2) {
              if (m < state.rangeMin) state.rangeMin = m;
              if (m > state.rangeMax) state.rangeMax = m;
              if (state.rangeMin <= state.rangeMax) {
                state.rangeSummary = classifyVocalRange(state.rangeMin, state.rangeMax);
                $('rangeClassBadge').textContent = state.rangeSummary.label.split(' (')[0];
                $('rangeResultBox').style.display = 'block';
                $('rangeResultBox').innerHTML = `<strong style="color:var(--secondary)">${state.rangeSummary.label} • Quãng: ${state.rangeSummary.lowestNote} → ${state.rangeSummary.highestNote} (${state.rangeSummary.span} nửa cung)</strong><div class="item-meta" style="white-space:normal;margin-top:3px">${state.rangeSummary.advice}</div>`;
                $('btnApplyRangeTone').style.display = 'inline-flex';
                $('btnApplyRangeTone').textContent = `Áp Tone ${state.rangeSummary.shift > 0 ? '+' + state.rangeSummary.shift : state.rangeSummary.shift}`;
              }
            }
          } else {
            state.rangeStableM = m;
            state.rangeStableCnt = 1;
          }
        }
      } else {
        state.pitchHistory.push(NaN);
        if (state.pitchHistory.length > 64) state.pitchHistory.shift();
      }

      // Draw Live Pitch Ribbon
      const prc = $('pitchRibbonCanvas');
      if (prc && prc.offsetParent !== null) {
        const ctx = prc.getContext('2d');
        const w = prc.width, h = prc.height, cy = h / 2;
        ctx.fillStyle = '#080B10';
        ctx.fillRect(0, 0, w, h);
        const bandH = (20 / 100) * (h * 0.44);
        ctx.fillStyle = 'rgba(47,210,140,0.14)';
        ctx.fillRect(0, cy - bandH, w, bandH * 2);
        ctx.strokeStyle = 'rgba(228,191,98,0.65)';
        ctx.setLineDash([6, 5]);
        ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
        ctx.setLineDash([]);

        if (state.pitchHistory.length >= 2) {
          const stepX = w / (state.pitchHistory.length - 1);
          ctx.lineWidth = 3;
          let started = false, lastX = 0, lastY = cy, lastV = NaN;
          ctx.beginPath();
          state.pitchHistory.forEach((v, idx) => {
            if (Number.isNaN(v)) { started = false; return; }
            const x = idx * stepX;
            const y = cy - (v / 100) * (h * 0.42);
            if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
            lastX = x; lastY = y; lastV = v;
          });
          const col = Number.isNaN(lastV) ? '#E4BF62' : Math.abs(lastV) <= 20 ? '#2FD28C' : Math.abs(lastV) <= 45 ? '#E4BF62' : '#E25864';
          ctx.strokeStyle = col;
          ctx.stroke();
          if (!Number.isNaN(lastV)) {
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(lastX, lastY, 5, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
    }

    requestAnimationFrame(animationLoop);
  }

  // ===== INITIALIZE EVERYTHING =====
  function init() {
    // Check if opened as Remote Client (?room=XXXX)
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get('room');
    if (roomParam) {
      initRemoteClientMode(roomParam.toUpperCase());
      return;
    }

    // Populate Auto-Tune selects
    $('selAtKey').innerHTML = NOTE_NAMES.map((n, i) => `<option value="${i}">${n}</option>`).join('');
    $('selAtScale').innerHTML = Object.entries(SCALES).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('');

    buildLedSegments($('vfdMicMeter'));
    buildLedSegments($('vfdMusMeter'));
    mountKnobs($('knobsMicRow'), MIC_KNOBS);
    mountKnobs($('knobsEchoRow'), ECHO_KNOBS);
    mountSliders($('vangSoSliders'), VANGSO_SLIDERS);
    mountSliders($('modernSliders'), MODERN_SLIDERS);
    buildEqTab();
    renderDrillUi();
    renderFavorites();
    renderQueue();
    renderRecordings();
    renderSearchResults(STARTER_KARAOKE, $('ytResultsList'), false);

    // Restore saved theme
    try {
      const savedT = JSON.parse(localStorage.getItem('x200_theme') || 'null');
      if (savedT) applyTheme(savedT.primary, savedT.secondary, savedT.surface);
    } catch (_) {}

    // Theme preset buttons
    $('themePresetRow').innerHTML = THEME_PRESETS.map((t, i) => `<button class="btn sm" data-tidx="${i}"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${t.primary}"></span>${t.name}</button>`).join('');
    qsa('[data-tidx]', $('themePresetRow')).forEach((b) => b.onclick = () => {
      const t = THEME_PRESETS[Number(b.dataset.tidx)];
      applyTheme(t.primary, t.secondary, t.surface);
      showToast(`🎨 Đã đổi tông màu: ${t.name}`);
    });

    const onHsvChange = () => {
      const h = Number($('rngHue').value);
      const s = Number($('rngSat').value);
      $('valHue').textContent = h + '°';
      $('valSat').textContent = s + '%';
      const surf = document.body.classList.contains('theme-light') ? 'light' : 'dark';
      applyTheme(hslToHex(h, s, surf === 'light' ? 40 : 62), hslToHex((h + 150) % 360, s, surf === 'light' ? 38 : 60), surf);
    };
    $('rngHue').oninput = onHsvChange;
    $('rngSat').oninput = onHsvChange;
    qsa('[data-surface]').forEach((b) => b.onclick = () => {
      qsa('[data-surface]').forEach((x) => x.classList.toggle('active', x === b));
      const curP = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
      const curS = getComputedStyle(document.documentElement).getPropertyValue('--secondary').trim();
      applyTheme(curP, curS, b.dataset.surface);
    });
    $('btnResetTheme').onclick = () => { applyTheme('#E4BF62', '#4BC8DE', 'dark'); showToast('Đã đặt lại tông Jarguar K580'); };

    // Bottom Navigation & Compact Mode
    qsa('#mainBottomNav .nav-item').forEach((b) => b.onclick = () => switchTab(b.dataset.tab));
    qsa('#karaokeCompactBar [data-kpage]').forEach((b) => b.onclick = () => setKaraokePage(Number(b.dataset.kpage)));
    qsa('#coachCompactBar [data-cpage]').forEach((b) => b.onclick = () => setCoachPage(Number(b.dataset.cpage)));
    $('chkCompactMode').onchange = () => applyCompactMode($('chkCompactMode').checked);
    applyCompactMode(state.compactMode);

    // Header actions
    $('btnQuickMic').onclick = toggleMic;
    $('btnMicMain').onclick = toggleMic;
    $('btnOpenColor').onclick = () => switchTab('settings');
    $('btnOpenGuide').onclick = openFullGuideModal;
    $('btnCloseHelp').onclick = () => $('helpModal').classList.remove('open');
    $('helpModal').onclick = (e) => { if (e.target === $('helpModal')) $('helpModal').classList.remove('open'); };

    // Stage Size Cycle (16:9 Tràn mép -> Cao -> Rạp Hát) & Native Fullscreen
    let stageSizeMode = Number(localStorage.getItem('x200_stage_size') || '1'); // Mặc định mở khung Cao rộng sẵn
    const applyStageSize = () => {
      const f = $('stageFrame');
      f.classList.remove('size-tall', 'size-cinema');
      if (stageSizeMode === 1) {
        f.classList.add('size-tall');
        $('btnStageSize').textContent = '⤢ Cỡ Lớn';
        $('btnStageSize').classList.add('active');
      } else if (stageSizeMode === 2) {
        f.classList.add('size-cinema');
        $('btnStageSize').textContent = '⤢ Rạp Hát';
        $('btnStageSize').classList.add('active');
      } else {
        $('btnStageSize').textContent = '⤢ 16:9';
        $('btnStageSize').classList.remove('active');
      }
      localStorage.setItem('x200_stage_size', String(stageSizeMode));
    };
    applyStageSize();
    $('btnStageSize').onclick = () => {
      stageSizeMode = (stageSizeMode + 1) % 3;
      applyStageSize();
      showToast(stageSizeMode === 2 ? '🎬 Khung Rạp Hát cực đại' : stageSizeMode === 1 ? '⤢ Khung Sân Khấu lớn' : '▭ Khung 16:9 chuẩn');
    };

    const enterFullscreen = () => {
      const f = $('stageFrame');
      f.classList.add('fullscreen');
      $('fsExitWrap').style.display = 'flex';
      if (f.requestFullscreen) f.requestFullscreen().catch(() => {});
      else if (f.webkitRequestFullscreen) try { f.webkitRequestFullscreen(); } catch (_) {}
    };
    const exitFullscreen = () => {
      const f = $('stageFrame');
      f.classList.remove('fullscreen');
      $('fsExitWrap').style.display = 'none';
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    };
    $('btnFullscreen').onclick = enterFullscreen;
    $('btnExitFullscreen').onclick = exitFullscreen;
    $('btnFsExit2').onclick = exitFullscreen;
    $('btnFsPlay').onclick = () => $('btnPlayPause').click();
    $('btnFsMic').onclick = toggleMic;
    $('btnFsNext').onclick = playNextFromQueue;
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement) {
        $('stageFrame').classList.remove('fullscreen');
        $('fsExitWrap').style.display = 'none';
      }
    });
    $('btnJumpSearch').onclick = () => {
      if (state.compactMode) setKaraokePage(2);
      $('ytSearchInput').focus();
    };
    $('btnPlayPause').onclick = () => {
      if (!state.currentTrack) { showToast('Hãy chọn một bài Karaoke trước!'); return; }
      if (state.currentTrack.isLocal) {
        const el = $('localBeatAudio');
        if (el.paused) { el.play(); state.isPlaying = true; } else { el.pause(); state.isPlaying = false; }
        updatePlayUi();
      } else if (state.ytPlayer && typeof state.ytPlayer.getPlayerState === 'function') {
        if (state.ytPlayer.getPlayerState() === 1) state.ytPlayer.pauseVideo();
        else state.ytPlayer.playVideo();
      }
      broadcastHostState();
    };
    $('btnSeekBack').onclick = () => {
      if (state.currentTrack?.isLocal) $('localBeatAudio').currentTime = Math.max(0, $('localBeatAudio').currentTime - 10);
      else if (state.ytPlayer?.seekTo) state.ytPlayer.seekTo(Math.max(0, state.ytPlayer.getCurrentTime() - 10), true);
    };
    $('btnSeekFwd').onclick = () => {
      if (state.currentTrack?.isLocal) $('localBeatAudio').currentTime += 10;
      else if (state.ytPlayer?.seekTo) state.ytPlayer.seekTo(state.ytPlayer.getCurrentTime() + 10, true);
    };
    $('btnNextSong').onclick = playNextFromQueue;
    $('localBeatAudio').onended = () => { state.isPlaying = false; updatePlayUi(); playNextFromQueue(); };

    // Tone, Tempo, Auto-Sync, Save Favorite
    qsa('#toneQuickRow [data-tone]').forEach((b) => b.onclick = () => setPitchSemitones(Number(b.dataset.tone)));
    qsa('#tempoQuickRow [data-tempo]').forEach((b) => b.onclick = () => setTempoSpeed(Number(b.dataset.tempo)));
    $('chkSyncAt').onchange = () => {
      state.syncAt = $('chkSyncAt').checked;
      if (state.syncAt) state.baseAtKey = ((engine.config.autoTuneKey - state.pitchSemitones) % 12 + 12) % 12;
    };
    $('btnSaveFav').onclick = () => {
      const t = state.currentTrack;
      if (!t || t.isLocal) { showToast('Chỉ lưu Bài Tủ cho bài YouTube Karaoke'); return; }
      const entry = {
        videoId: t.videoId, title: t.title, channel: t.channel, duration: t.duration,
        pitch: state.pitchSemitones, tempo: state.tempoSpeed, bank: engine.config.bank,
        echoMix: engine.config.echoMix, atOn: engine.config.autoTuneOn, atKey: engine.config.autoTuneKey,
      };
      state.favorites = [entry, ...state.favorites.filter((x) => x.videoId !== t.videoId)];
      saveFavorites();
      showToast(`★ Đã lưu Bài Tủ: ${t.title}`);
    };

    // Recording WAV
    $('btnRecWav').onclick = () => {
      if (!engine.recording) {
        engine.startRecording();
        $('btnRecWav').textContent = '⏹ Dừng & Lưu WAV';
        $('btnRecWav').classList.add('warn');
        showToast('⏺ Đang ghi âm Stereo WAV 48kHz...');
      } else {
        const res = engine.stopRecording();
        $('btnRecWav').textContent = '⏺ Ghi Âm WAV';
        $('btnRecWav').classList.remove('warn');
        if (res) {
          const name = `X200_${new Date().toTimeString().slice(0, 8).replace(/:/g, '')}.wav`;
          state.recordings.unshift({ name, blob: res.blob, url: URL.createObjectURL(res.blob), durationMs: res.durationMs });
          renderRecordings();
          showToast(`✅ Đã lưu bản thu ${name} — sang mục Tập & Soi để phân tích!`);
        }
      }
    };

    $('btnClap').onclick = () => { engine.playApplause(); showToast('👏 Vỗ tay sân khấu!'); };
    $('btnScoreNow').onclick = () => {
      const res = engine.evaluateScore(state.currentTrack?.title);
      const box = $('scoreCardMount');
      box.style.display = 'block';
      box.innerHTML = `<div style="padding:10px;border-radius:11px;background:var(--elevated);border:1px solid var(--border-accent)">
        <div class="between"><strong style="color:var(--primary)">${res.rank}</strong><strong style="font-size:22px;font-family:monospace;color:var(--primary)">${res.score}/100</strong></div>
        <div class="item-meta" style="white-space:normal;margin:4px 0">${res.comment}</div>
        ${res.hasEnoughData ? `<div class="grid-4" style="margin-top:6px"><div class="score-pill"><div class="score-num" style="font-size:13px">${res.pitchScore}/35</div><div class="score-lbl">Cao độ</div></div><div class="score-pill"><div class="score-num" style="font-size:13px">${res.breathScore}/25</div><div class="score-lbl">Đều hơi</div></div><div class="score-pill"><div class="score-num" style="font-size:13px">${res.coverageScore}/25</div><div class="score-lbl">Bám nhịp</div></div><div class="score-pill"><div class="score-num" style="font-size:13px">${res.expressionScore}/15</div><div class="score-lbl">Biểu cảm</div></div></div>` : ''}
      </div>`;
    };

    // Console mode switch & Amp switches
    qsa('[data-cmode]').forEach((b) => b.onclick = () => {
      state.consoleMode = b.dataset.cmode;
      qsa('[data-cmode]').forEach((x) => x.classList.toggle('active', x === b));
      $('consoleVangCo').style.display = state.consoleMode === 'vangco' ? 'block' : 'none';
      $('consoleVangSo').style.display = state.consoleMode === 'vangso' ? 'block' : 'none';
      $('consoleModern').style.display = state.consoleMode === 'modern' ? 'block' : 'none';
    });
    $('ampSkinSelect').onchange = () => { $('ampChassis').className = 'amp-chassis ' + $('ampSkinSelect').value; };
    $('swEchoStMo').onclick = () => { engine.config.echoStereo = !engine.config.echoStereo; engine.applyConfig(); syncAllConsoleUi(); };
    $('swFbx').onclick = () => { engine.config.fbx = (engine.config.fbx + 1) % 4; engine.applyConfig(); syncAllConsoleUi(); };
    $('swExciter').onclick = () => { engine.config.exciter = engine.config.exciter < 0.1 ? 0.35 : engine.config.exciter < 0.55 ? 0.70 : 0; engine.applyConfig(); syncAllConsoleUi(); };
    $('swAutoTuneAmp').onclick = () => { engine.config.autoTuneOn = !engine.config.autoTuneOn; engine.applyConfig(); syncAllConsoleUi(); };
    $('swAec').onclick = () => { engine.config.aec = !engine.config.aec; syncAllConsoleUi(); showToast('Tắt & bật lại Micro để áp dụng AEC'); };

    qsa('#vangBankRow [data-bank]').forEach((b) => b.onclick = () => { engine.applyVangBank(b.dataset.bank); syncAllConsoleUi(); showToast(`Đã nạp Bank ${b.textContent}`); });
    qsa('[data-revstyle]').forEach((b) => b.onclick = () => { engine.config.reverbStyle = b.dataset.revstyle; engine.rebuildReverb(); syncAllConsoleUi(); });

    $('chkAutoTune').onchange = () => { engine.config.autoTuneOn = $('chkAutoTune').checked; syncAllConsoleUi(); };
    $('selAtKey').onchange = () => { engine.config.autoTuneKey = Number($('selAtKey').value); syncAllConsoleUi(); };
    $('selAtScale').onchange = () => { engine.config.autoTuneScale = $('selAtScale').value; syncAllConsoleUi(); };
    $('rngAtSpeed').oninput = () => { engine.config.autoTuneSpeed = Number($('rngAtSpeed').value) / 100; syncAllConsoleUi(); };
    $('rngAtMix').oninput = () => { engine.config.autoTuneMix = Number($('rngAtMix').value) / 100; syncAllConsoleUi(); };

    // Local Beat & LRC Pickers
    const onPickBeat = (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      playTrack({ title: f.name, isLocal: true, localUrl: URL.createObjectURL(f) });
      showToast(`🎵 Đã mở beat nội bộ: ${f.name}`);
    };
    $('localBeatFile').onchange = onPickBeat;
    $('localBeatFile2').onchange = onPickBeat;

    $('lrcFileInput').onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const txt = await f.text();
      const cues = [];
      txt.split(/\r?\n/).forEach((line) => {
        const m = line.match(/\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\](.*)/);
        if (m) {
          const ms = Number(m[1]) * 60000 + Number(m[2]) * 1000 + Number((m[3] || '0').padEnd(3, '0'));
          const t = m[4].trim();
          if (t) cues.push({ ms, text: t });
        }
      });
      cues.sort((a, b) => a.ms - b.ms);
      state.lyrics = cues;
      $('lyricsStrip').style.display = cues.length ? 'flex' : 'none';
      showToast(`Đã nạp ${cues.length} câu lời .LRC!`);
    };

    // YouTube search & Clear Queue
    $('btnYtSearch').onclick = async () => {
      $('ytResultsList').innerHTML = '<div class="item-meta">⏳ Đang tìm bài Karaoke...</div>';
      const list = await searchYoutube($('ytSearchInput').value);
      renderSearchResults(list, $('ytResultsList'), false);
    };
    $('ytSearchInput').onkeydown = (e) => { if (e.key === 'Enter') $('btnYtSearch').click(); };
    $('btnClearQueue').onclick = () => { state.queue = []; renderQueue(); broadcastHostState(); };

    // Coach controls
    qsa('#drillBaseRow [data-bmidi]').forEach((b) => b.onclick = () => {
      qsa('#drillBaseRow [data-bmidi]').forEach((x) => x.classList.toggle('active', x === b));
      state.drillBaseMidi = Number(b.dataset.bmidi);
      engine.playPianoMidi(state.drillBaseMidi, 550);
      renderDrillUi();
    });
    $('btnPlayRefNote').onclick = () => {
      const drill = DRILLS.find((d) => d.id === state.selectedDrillId) || DRILLS[0];
      const m = Math.max(40, Math.min(82, state.drillBaseMidi + drill.offsets[Math.min(state.drillStepIdx, drill.offsets.length - 1)]));
      engine.playPianoMidi(m, 950);
    };
    $('btnRunDrill').onclick = () => {
      if (state.drillRunning) { state.drillRunning = false; renderDrillUi(); }
      else startDrillSequence();
    };
    $('btnRangeScan').onclick = async () => {
      if (!state.rangeActive) {
        if (!engine.micActive) await toggleMic();
        if (!engine.micActive) return;
        state.rangeMin = 127; state.rangeMax = 0; state.rangeStableM = -1; state.rangeStableCnt = 0;
        state.rangeActive = true;
        $('btnRangeScan').textContent = '⏹ Chốt Quãng Giọng';
        $('btnRangeScan').classList.replace('cyan', 'warn');
      } else {
        state.rangeActive = false;
        $('btnRangeScan').textContent = '🎙️ Bắt Đầu Đo Quãng';
        $('btnRangeScan').classList.replace('warn', 'cyan');
      }
    };
    $('btnApplyRangeTone').onclick = () => {
      if (state.rangeSummary) {
        setPitchSemitones(state.rangeSummary.shift);
        showToast(`Đã áp Tone gợi ý ${state.rangeSummary.shift} cho giọng ${state.rangeSummary.label}`);
      }
    };

    // Analyzer & Auto-Master
    $('analyzeFileInput').onchange = (e) => {
      const f = e.target.files?.[0];
      if (f) runAnalyzeBlob(f, f.name);
    };
    $('btnAnalyzeLatest').onclick = () => {
      if (!state.recordings.length) { showToast('Chưa có bản thu nào — bấm ⏺ Ghi Âm WAV hoặc chọn tệp từ máy!'); return; }
      runAnalyzeBlob(state.recordings[0].blob, state.recordings[0].name);
    };
    $('btnRunAutoMaster').onclick = async () => {
      if (!state.lastAnalysis || !state.lastAnalysis.audioBuf) {
        showToast('Hãy phân tích 1 bản thu trước khi chạy Auto-Master!');
        return;
      }
      $('btnRunAutoMaster').textContent = '⏳ Đang xử lý Master DSP...';
      try {
        const res = await engine.renderMasterWav(state.lastAnalysis.audioBuf, {
          cutMud: $('mstMud').checked,
          brighten: $('mstBright').checked,
          compress: $('mstComp').checked,
          cutNoise: $('mstNoise').checked,
          normalize: $('mstNorm').checked,
        });
        const url = URL.createObjectURL(res.blob);
        const outName = (state.lastAnalysis.report.fileName || 'X200').replace(/\.[^.]+$/, '') + '_Master.wav';
        $('masterResultBox').innerHTML = `<div class="list-item" style="border-color:var(--ok)">
          <div class="item-info"><div class="item-title" style="color:var(--ok)">✅ ${escHtml(outName)}</div>
          <div class="item-meta">Peak trần ${res.afterPeakDbfs.toFixed(1)} dBFS • Lực âm ${res.afterRmsDbfs.toFixed(1)} dBFS</div></div>
          <div class="row" style="gap:4px">
            <button class="btn sm primary" id="btnPlayMaster">▶ Nghe</button>
            <a class="btn sm ok" href="${url}" download="${escHtml(outName)}">⬇️ Tải WAV</a>
          </div></div>`;
        $('btnPlayMaster').onclick = () => playTrack({ title: outName, isLocal: true, localUrl: url });
        showToast('✅ Đã xuất bản thu Master thành công!');
      } catch (err) {
        showToast('Lỗi Auto-Master: ' + err.message);
      }
      $('btnRunAutoMaster').textContent = '⚡ Sửa & Tải Về Bản Thu Master (.WAV)';
    };

    // EQ Reset & Speaker Lab
    $('btnResetEq').onclick = () => { engine.config.eqGains = EQ_FREQS.map(() => 0); engine.applyConfig(); syncEqFaders(); };
    qsa('[data-tonegen]').forEach((b) => b.onclick = () => {
      const on = engine.toggleSpeakerTone(b.dataset.tonegen);
      showToast(on ? `🔊 Đang phát sóng thử loa: ${b.textContent}` : 'Đã dừng phát sóng');
    });

    // KTV Remote Host Toggle
    $('btnToggleRemoteHost').onclick = () => {
      if (state.remoteHostRunning) {
        bridge.disconnect();
        state.remoteHostRunning = false;
        $('btnToggleRemoteHost').textContent = '📡 Bật Phòng KTV Remote QR';
        $('btnToggleRemoteHost').classList.replace('warn', 'primary');
        $('remoteHostBadge').textContent = 'TẮT';
        $('remoteHostBadge').className = 'badge';
        $('remoteHostActiveBox').style.display = 'none';
        $('btnRegenPin').style.display = 'none';
      } else {
        state.roomId = 'X200-' + Math.random().toString(36).slice(2, 6).toUpperCase();
        state.hostPin = String(1000 + Math.floor(Math.random() * 9000));
        const shareUrl = `${window.location.origin}/karaoke/?room=${state.roomId}`;
        state.remoteHostRunning = true;
        $('btnToggleRemoteHost').textContent = '⏹ Tắt Phòng KTV Remote';
        $('btnToggleRemoteHost').classList.replace('primary', 'warn');
        $('btnRegenPin').style.display = 'inline-flex';
        $('remoteHostActiveBox').style.display = 'block';
        $('hostRoomLbl').textContent = state.roomId;
        $('hostPinLbl').textContent = state.hostPin;
        $('hostUrlLbl').textContent = shareUrl;
        renderQrToCanvas($('remoteQrCanvas'), shareUrl);
        bridge.connect(state.roomId, 'host', handleRemoteCommand, (st) => {
          $('remoteHostBadge').textContent = st === 'connected' ? 'TRỰC TUYẾN' : st === 'connecting' ? 'ĐANG NỐI' : 'LỖI';
          $('remoteHostBadge').className = 'badge ' + (st === 'connected' ? 'ok' : st === 'error' ? 'warn' : '');
          if (st === 'connected') broadcastHostState();
        });
      }
    };
    $('btnRegenPin').onclick = () => {
      state.hostPin = String(1000 + Math.floor(Math.random() * 9000));
      $('hostPinLbl').textContent = state.hostPin;
      showToast('Đã đổi PIN Chủ Máy: ' + state.hostPin);
    };
    $('btnCopyRemoteUrl').onclick = () => {
      navigator.clipboard?.writeText($('hostUrlLbl').textContent).then(() => showToast('Đã sao chép link KTV Remote!'));
    };

    // PWA Install prompt & Service Worker
    let deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      $('btnInstallPwa').style.display = 'inline-flex';
    });
    $('btnInstallPwa').onclick = async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
    };
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/karaoke/sw.js').catch(() => {});
    }

    syncAllConsoleUi();
    requestAnimationFrame(animationLoop);
  }

  init();
})();
