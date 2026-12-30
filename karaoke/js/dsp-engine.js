/* X200 Pro Audio & Karaoke Studio — Real Web Audio DSP + Pitch/Auto-Tune + WAV Analyzer & Auto-Master */
(function () {
  const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const SCALES = {
    CHROMATIC: { label: 'Tự do (12 nốt)', intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
    MAJOR: { label: 'Trưởng (Major)', intervals: [0, 2, 4, 5, 7, 9, 11] },
    MINOR: { label: 'Thứ (Minor)', intervals: [0, 2, 3, 5, 7, 8, 10] },
    BOLERO: { label: 'Bolero / Ngũ cung', intervals: [0, 2, 3, 5, 7, 9, 10] },
    POP: { label: 'Nhạc trẻ (Pentatonic)', intervals: [0, 2, 4, 7, 9] },
  };
  const EQ_FREQS = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];

  const VANG_BANKS = {
    M1: { code: 'M1', name: 'Bolero Mượt', echoMix: 0.42, echoDelayMs: 225, echoRepeat: 0.42, preDelayMs: 28, stereo: true, reverbWet: 0.34, reverbStyle: 'ROOM', hpf: 95, lo: 2.2, lowMid: -2.0, mid: 2.4, pres: 2.2, hi: 2.5, compThresh: -15, compRatio: 2.8, exciter: 0.25, fbx: 2 },
    M2: { code: 'M2', name: 'Nhạc Trẻ Sáng', echoMix: 0.32, echoDelayMs: 185, echoRepeat: 0.34, preDelayMs: 18, stereo: true, reverbWet: 0.40, reverbStyle: 'PLATE', hpf: 110, lo: 1.0, lowMid: -2.4, mid: 2.6, pres: 3.4, hi: 3.2, compThresh: -14, compRatio: 3.2, exciter: 0.38, fbx: 2 },
    M3: { code: 'M3', name: 'Loa Kéo Ngoài Trời', echoMix: 0.46, echoDelayMs: 240, echoRepeat: 0.45, preDelayMs: 32, stereo: false, reverbWet: 0.24, reverbStyle: 'ROOM', hpf: 125, lo: 1.6, lowMid: -2.8, mid: 3.6, pres: 3.0, hi: 2.2, compThresh: -16, compRatio: 4.0, exciter: 0.42, fbx: 3 },
    M4: { code: 'M4', name: 'Phòng Thu Studio', echoMix: 0.16, echoDelayMs: 165, echoRepeat: 0.22, preDelayMs: 14, stereo: true, reverbWet: 0.28, reverbStyle: 'PLATE', hpf: 90, lo: 1.2, lowMid: -1.4, mid: 1.6, pres: 2.0, hi: 2.4, compThresh: -18, compRatio: 3.5, exciter: 0.18, fbx: 1 },
    M5: { code: 'M5', name: 'Sân Khấu Hall', echoMix: 0.40, echoDelayMs: 255, echoRepeat: 0.40, preDelayMs: 40, stereo: true, reverbWet: 0.62, reverbStyle: 'HALL', hpf: 100, lo: 2.0, lowMid: -1.8, mid: 3.0, pres: 3.2, hi: 3.6, compThresh: -15, compRatio: 3.0, exciter: 0.36, fbx: 2 },
  };

  const DRILLS = [
    { id: 'SUSTAIN_HOLD', title: 'Giữ Hơi & Khóa Nốt', offsets: [0, 0, 2, 2, 0], ms: 2200, goal: 'Giữ đường cao độ nằm trong dải xanh ±20 cents và lực hơi ổn định.' },
    { id: 'SCALE_5', title: 'Thang 5 Nốt (Đô–Sol)', offsets: [0, 2, 4, 5, 7, 5, 4, 2, 0], ms: 1450, goal: 'Chuyển giữa các bậc âm sạch sẽ, không trượt quá đà khi lên cao.' },
    { id: 'ARPEGGIO', title: 'Mở Quãng & Nốt Cao', offsets: [0, 4, 7, 12, 7, 4, 0], ms: 1750, goal: 'Mở khẩu hình ở nốt quãng 8, giữ lực đều không gào vỡ tiếng.' },
    { id: 'BOLERO_RUNS', title: 'Luyến Láy Bolero', offsets: [0, 2, 3, 5, 7, 5, 3, 2, 0], ms: 1400, goal: 'Luyến mềm ngũ cung nhạc Việt, khóa chuẩn cao độ ở cuối câu.' },
    { id: 'RANGE_SCAN', title: 'Đo Quãng Giọng Thật', offsets: [-5, -3, 0, 4, 7, 10, 12], ms: 1750, goal: 'Hát nhẹ từ nốt thấp nhất lên nốt cao thoải mái nhất để tư vấn Tone.' },
  ];

  function freqToMidi(hz) {
    return hz <= 1 ? 69 : 69 + 12 * Math.log2(hz / 440);
  }
  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }
  function midiToNote(m) {
    const s = Math.max(24, Math.min(108, Math.round(m)));
    return NOTE_NAMES[s % 12] + (Math.floor(s / 12) - 1);
  }
  function linearToDbfs(v) {
    return 20 * Math.log10(Math.max(1e-5, v));
  }
  function formatMs(ms) {
    const t = Math.max(0, Math.floor(ms / 1000));
    return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
  }

  function quantizeFrequency(hz, keyIdx, scaleKey) {
    const midiFloat = freqToMidi(hz);
    const base = Math.round(midiFloat);
    const intervals = (SCALES[scaleKey] || SCALES.MAJOR).intervals;
    let bestMidi = base;
    let minDist = 999;
    for (let cand = base - 6; cand <= base + 6; cand++) {
      const rel = ((cand - keyIdx) % 12 + 12) % 12;
      if (intervals.includes(rel)) {
        const d = Math.abs(cand - midiFloat);
        if (d < minDist) {
          minDist = d;
          bestMidi = cand;
        }
      }
    }
    return {
      targetMidi: bestMidi,
      targetHz: midiToFreq(bestMidi),
      centsError: (midiFloat - bestMidi) * 100,
    };
  }

  function detectPitchAcf(buf, offset, size, sr) {
    const minLag = Math.max(18, Math.floor(sr / 880));
    const maxLag = Math.min(size - 64, Math.floor(sr / 82));
    const win = size - maxLag;
    if (win < 64) return { hz: 0, conf: 0 };

    const steps = Math.floor((maxLag - minLag) / 2) + 1;
    const corrArr = new Float32Array(steps);
    let maxCorr = 0;
    let idx = 0;
    for (let lag = minLag; lag <= maxLag && idx < steps; lag += 2, idx++) {
      let num = 0, dA = 0, dB = 0;
      for (let i = 0; i < win; i += 2) {
        const a = buf[offset + i];
        const b = buf[offset + i + lag];
        num += a * b;
        dA += a * a;
        dB += b * b;
      }
      const c = num / (Math.sqrt(dA * dB) + 1e-9);
      corrArr[idx] = c;
      if (c > maxCorr) maxCorr = c;
    }
    if (maxCorr < 0.52) return { hz: 0, conf: Math.max(0, maxCorr) };

    const thresh = maxCorr * 0.90;
    let bestLag = -1;
    let bestCorr = 0;
    for (let k = 0; k < idx; k++) {
      const c = corrArr[k];
      if (c >= thresh) {
        const prev = k > 0 ? corrArr[k - 1] : -1;
        const next = k + 1 < idx ? corrArr[k + 1] : -1;
        if (c >= prev && c >= next) {
          bestLag = minLag + k * 2;
          bestCorr = c;
          break;
        }
      }
    }
    if (bestLag <= 0) {
      for (let k = 0; k < idx; k++) {
        if (corrArr[k] === maxCorr) {
          bestLag = minLag + k * 2;
          bestCorr = maxCorr;
          break;
        }
      }
    }
    if (bestLag <= 0) return { hz: 0, conf: 0 };

    // Refine ±1 sample
    let refinedLag = bestLag;
    let refinedCorr = bestCorr;
    for (const delta of [-1, 1]) {
      const cand = bestLag + delta;
      if (cand >= minLag && cand <= maxLag) {
        let num = 0, dA = 0, dB = 0;
        for (let i = 0; i < win; i += 2) {
          const a = buf[offset + i];
          const b = buf[offset + i + cand];
          num += a * b;
          dA += a * a;
          dB += b * b;
        }
        const c = num / (Math.sqrt(dA * dB) + 1e-9);
        if (c > refinedCorr) {
          refinedCorr = c;
          refinedLag = cand;
        }
      }
    }
    return { hz: sr / refinedLag, conf: Math.min(1, Math.max(0, refinedCorr)) };
  }

  function classifyVocalRange(loMidi, hiMidi) {
    const lo = Math.max(36, Math.min(84, Math.min(loMidi, hiMidi)));
    const hi = Math.max(36, Math.min(84, Math.max(loMidi, hiMidi)));
    const mid = (lo + hi) / 2;
    let cls;
    if (mid < 53) cls = { label: 'Nam Trầm (Bass)', shift: -2, advice: 'Giọng dày ấm, hợp hạ Tone beat -2 đến -3 và giữ HPF 85–95Hz.' };
    else if (mid < 58.5) cls = { label: 'Nam Trung (Baritone)', shift: -1, advice: 'Hợp Bolero & Ballad, giữ Tone gốc hoặc hạ -1 ở đoạn điệp khúc cao.' };
    else if (mid < 63) cls = { label: 'Nam Cao (Tenor)', shift: 0, advice: 'Sáng giọng, lên cao khỏe — hát tốt Tone gốc và hợp tăng nhẹ Presence 3.2kHz.' };
    else if (mid < 67.5) cls = { label: 'Nữ Trầm (Alto)', shift: 0, advice: 'Giọng trầm ấm truyền cảm, hợp Tone gốc hoặc hạ -1 với các bài nữ cao.' };
    else if (mid < 72) cls = { label: 'Nữ Trung (Mezzo-Soprano)', shift: 1, advice: 'Dải giọng cân bằng dễ hát nhạc trẻ & trữ tình, có thể tăng +1 khi hát beat Nam.' };
    else cls = { label: 'Nữ Cao (Soprano)', shift: 2, advice: 'Giọng bay cao sáng rõ, hợp nâng +2 khi hát beat Nam và bật Compressor nhẹ.' };
    return { lowestMidi: lo, highestMidi: hi, lowestNote: midiToNote(lo), highestNote: midiToNote(hi), span: hi - lo, ...cls };
  }

  function buildWavBlob(leftArr, rightArr, sampleRate) {
    const ch = rightArr ? 2 : 1;
    const len = leftArr.length;
    const dataSize = len * ch * 2;
    const buf = new ArrayBuffer(44 + dataSize);
    const v = new DataView(buf);
    const putStr = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    putStr(0, 'RIFF');
    v.setUint32(4, 36 + dataSize, true);
    putStr(8, 'WAVE');
    putStr(12, 'fmt ');
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true);
    v.setUint16(22, ch, true);
    v.setUint32(24, sampleRate, true);
    v.setUint32(28, sampleRate * ch * 2, true);
    v.setUint16(32, ch * 2, true);
    v.setUint16(34, 16, true);
    putStr(36, 'data');
    v.setUint32(40, dataSize, true);
    let off = 44;
    for (let i = 0; i < len; i++) {
      const l = Math.max(-1, Math.min(1, leftArr[i]));
      v.setInt16(off, Math.round(l * 32767), true);
      off += 2;
      if (ch === 2) {
        const r = Math.max(-1, Math.min(1, rightArr[i]));
        v.setInt16(off, Math.round(r * 32767), true);
        off += 2;
      }
    }
    return new Blob([buf], { type: 'audio/wav' });
  }

  function makeExciterCurve(amount) {
    const n = 512;
    const curve = new Float32Array(n);
    const k = 1 + amount * 10;
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / (n - 1) - 1;
      curve[i] = Math.tanh(x * k) / Math.tanh(k);
    }
    return curve;
  }

  function makeReverbImpulse(ctx, style, roomSize) {
    const sr = ctx.sampleRate;
    const dur = style === 'HALL' ? 1.8 + roomSize * 1.4 : style === 'PLATE' ? 1.2 + roomSize * 0.9 : 0.7 + roomSize * 0.7;
    const len = Math.floor(sr * dur);
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      const decay = style === 'HALL' ? 2.4 : style === 'PLATE' ? 3.2 : 4.1;
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const n = Math.random() * 2 - 1;
        lp = lp * (style === 'PLATE' ? 0.35 : 0.58) + n * (style === 'PLATE' ? 0.65 : 0.42);
        d[i] = lp * Math.pow(1 - t, decay);
      }
    }
    return buf;
  }

  class X200AudioEngine {
    constructor() {
      this.ctx = null;
      this.micStream = null;
      this.micActive = false;
      this.recording = false;
      this.recChunksL = [];
      this.recChunksR = [];
      this.recStartMs = 0;
      this.masterAnalyser = null;
      this.micAnalyser = null;
      this.musicAnalyser = null;
      this.testOsc = null;
      this.testGain = null;

      this.config = {
        micVol: 1.25,
        musicVol: 0.90,
        echoMix: 0.36,
        echoDelayMs: 220,
        echoRepeat: 0.38,
        preDelayMs: 24,
        echoStereo: true,
        reverbWet: 0.32,
        reverbRoom: 0.55,
        reverbStyle: 'ROOM',
        hpf: 100,
        lo: 1.8,
        lowMid: -1.8,
        mid: 2.4,
        pres: 2.4,
        hi: 2.4,
        compThresh: -15,
        compRatio: 3.0,
        exciter: 0.25,
        fbx: 2,
        noiseGate: 0.012,
        aec: false,
        autoTuneOn: false,
        autoTuneKey: 0, // C
        autoTuneScale: 'MAJOR',
        autoTuneSpeed: 0.55,
        autoTuneMix: 0.82,
        bank: 'M1',
        vocalRemover: 0,
        eqGains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      };

      this.telemetry = {
        micVu: 0,
        musicVu: 0,
        detectedHz: 0,
        detectedNote: '--',
        targetNote: '--',
        centsError: 0,
        pitchConfidence: 0,
        clipping: false,
      };

      // Karaoke scoring session
      this.scoreStats = this._freshScoreStats();
      this.nodes = {};
      this.localAudioEl = null;
      this.localSource = null;
      this.localConnected = false;
    }

    _freshScoreStats() {
      return { total: 0, voiced: 0, steady: 0, clips: 0, absCentsSum: 0, vuSum: 0, vuSqSum: 0, lastVu: 0, notes: new Set() };
    }

    resetScoreSession() {
      this.scoreStats = this._freshScoreStats();
    }

    recordScoreFrame(musicPlaying) {
      if (!musicPlaying) return;
      this.scoreStats.total++;
      if (!this.micActive) return;
      const t = this.telemetry;
      const real = t.micVu > 0.05 && t.detectedHz >= 82 && t.detectedHz <= 880 && t.pitchConfidence >= 0.58;
      if (real) {
        this.scoreStats.voiced++;
        this.scoreStats.absCentsSum += Math.min(50, Math.abs(t.centsError));
        this.scoreStats.vuSum += t.micVu;
        this.scoreStats.vuSqSum += t.micVu * t.micVu;
        if (this.scoreStats.lastVu > 0.04 && Math.abs(t.micVu - this.scoreStats.lastVu) < 0.22) this.scoreStats.steady++;
        if (t.clipping || t.micVu > 0.93) this.scoreStats.clips++;
        if (t.detectedNote && t.detectedNote !== '--') this.scoreStats.notes.add(t.detectedNote);
      }
      this.scoreStats.lastVu = t.micVu;
    }

    evaluateScore(songTitle) {
      const s = this.scoreStats;
      const activeSec = Math.floor(s.voiced / 6);
      if (s.voiced < 18) {
        return {
          hasEnoughData: false,
          score: 0,
          pitchScore: 0,
          breathScore: 0,
          coverageScore: 0,
          expressionScore: 0,
          avgAbsCents: 0,
          activeSec,
          rank: '🎤 CHƯA ĐỦ DỮ LIỆU',
          comment: `Chưa ghi nhận đủ giọng hát thật (${activeSec}s). Hãy bật Micro Live và hát ít nhất 3 giây cùng nhạc rồi bấm Chấm điểm lại!`,
          songTitle: songTitle || 'Bài Karaoke',
        };
      }
      const avgAbsCents = Math.min(50, s.absCentsSum / s.voiced);
      const pitchFactor = avgAbsCents <= 10 ? 1 : avgAbsCents <= 25 ? 1 - ((avgAbsCents - 10) / 15) * 0.24 : Math.max(0.15, 0.76 - ((avgAbsCents - 25) / 25) * 0.56);
      const pitchScore = Math.round(pitchFactor * 35);
      const steadyRatio = s.steady / Math.max(1, s.voiced);
      const clipPen = Math.min(8, (s.clips / Math.max(1, s.voiced)) * 12);
      const breathScore = Math.max(0, Math.min(25, Math.round(steadyRatio * 25 - clipPen)));
      const ratio = s.voiced / Math.max(s.voiced, s.total);
      const covBase = ratio < 0.08 ? (ratio / 0.08) * 0.35 : ratio < 0.35 ? 0.35 + ((ratio - 0.08) / 0.27) * 0.65 : ratio <= 0.85 ? 1 : Math.max(0.8, 1 - (ratio - 0.85) * 0.8);
      const durW = Math.max(0.35, Math.min(1, activeSec / 20));
      const coverageScore = Math.round(covBase * durW * 25);
      const noteDiv = Math.min(10, s.notes.size) / 10;
      const meanVu = s.vuSum / s.voiced;
      const stdVu = Math.sqrt(Math.max(0, s.vuSqSum / s.voiced - meanVu * meanVu));
      const dynF = stdVu < 0.03 ? (stdVu / 0.03) * 0.4 : stdVu <= 0.26 ? 0.4 + ((stdVu - 0.03) / 0.23) * 0.6 : 0.85;
      const expressionScore = Math.round(noteDiv * 9 + dynF * 6);
      const score = Math.max(1, Math.min(100, pitchScore + breathScore + coverageScore + expressionScore));
      const rank = score >= 94 ? '🏆 S+ SIÊU SAO' : score >= 86 ? '🌟 A+ CA SĨ' : score >= 76 ? '🎤 A TUYỆT VỜI' : score >= 65 ? '🎶 B+ KHÁ TỐT' : score >= 50 ? '🎵 B CẦN LUYỆN' : '🎯 C TẬP THÊM';
      const comment = score >= 92 ? `Chuẩn cao độ (±${Math.round(avgAbsCents)} cents), hơi chắc và biểu cảm rất mượt!`
        : pitchScore < 22 ? `Cao độ lệch trung bình ±${Math.round(avgAbsCents)} cents — thử bật Auto-Tune 50% hoặc đổi Tone beat.`
        : s.clips > s.voiced / 5 ? 'Giọng bị quá tải đỉnh — hạ nhẹ MIC VOL hoặc tăng Comp Ratio.'
        : `Giọng ấm, bắt nốt khá tốt (±${Math.round(avgAbsCents)} cents) — thêm chút Reverb sẽ càng bay!`;
      if (score >= 65) this.playApplause();
      return { hasEnoughData: true, score, pitchScore, breathScore, coverageScore, expressionScore, avgAbsCents, activeSec, rank, comment, songTitle: songTitle || 'Bài Karaoke' };
    }

    ensureContext() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AC({ latencyHint: 'interactive' });
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 1;
        this.masterAnalyser = this.ctx.createAnalyser();
        this.masterAnalyser.fftSize = 1024;
        this.masterAnalyser.smoothingTimeConstant = 0.78;

        this.eqNodes = EQ_FREQS.map((freq, idx) => {
          const f = this.ctx.createBiquadFilter();
          f.type = idx === 0 ? 'lowshelf' : idx === EQ_FREQS.length - 1 ? 'highshelf' : 'peaking';
          f.frequency.value = freq;
          f.Q.value = 1.1;
          f.gain.value = this.config.eqGains[idx] || 0;
          return f;
        });
        for (let i = 0; i < this.eqNodes.length - 1; i++) this.eqNodes[i].connect(this.eqNodes[i + 1]);
        this.eqNodes[this.eqNodes.length - 1].connect(this.masterGain);
        this.masterGain.connect(this.masterAnalyser);
        this.masterAnalyser.connect(this.ctx.destination);

        // Stereo recorder tap (ScriptProcessor is widely supported across Safari iOS/Chrome/Firefox)
        this.recTap = this.ctx.createScriptProcessor(2048, 2, 2);
        this.recSilent = this.ctx.createGain();
        this.recSilent.gain.value = 0;
        this.masterGain.connect(this.recTap);
        this.recTap.connect(this.recSilent);
        this.recSilent.connect(this.ctx.destination);
        this.recTap.onaudioprocess = (ev) => {
          if (!this.recording) return;
          this.recChunksL.push(new Float32Array(ev.inputBuffer.getChannelData(0)));
          this.recChunksR.push(new Float32Array(ev.inputBuffer.getChannelData(1)));
        };
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    }

    attachLocalAudioElement(audioEl) {
      const ctx = this.ensureContext();
      if (this.localConnected && this.localAudioEl === audioEl) return;
      this.localAudioEl = audioEl;
      const src = ctx.createMediaElementSource(audioEl);
      const gain = ctx.createGain();
      gain.gain.value = this.config.musicVol;

      // Mid-Side Vocal Remover node (giữ Bass < 180Hz)
      const splitter = ctx.createChannelSplitter(2);
      const merger = ctx.createChannelMerger(2);
      const dryGain = ctx.createGain();
      const wetGain = ctx.createGain();
      const invR = ctx.createGain();
      invR.gain.value = -1;
      const bassKeep = ctx.createBiquadFilter();
      bassKeep.type = 'lowpass';
      bassKeep.frequency.value = 180;
      const diffSum = ctx.createGain();
      diffSum.gain.value = 0.72;

      src.connect(dryGain);
      src.connect(splitter);
      splitter.connect(diffSum, 0);
      splitter.connect(invR, 1);
      invR.connect(diffSum);
      src.connect(bassKeep);
      bassKeep.connect(wetGain);
      diffSum.connect(wetGain);

      const musicBus = ctx.createGain();
      dryGain.connect(musicBus);
      wetGain.connect(musicBus);
      musicBus.connect(gain);

      this.musicAnalyser = ctx.createAnalyser();
      this.musicAnalyser.fftSize = 512;
      gain.connect(this.musicAnalyser);
      this.musicAnalyser.connect(this.eqNodes[0]);

      this.nodes.musicGain = gain;
      this.nodes.vrDry = dryGain;
      this.nodes.vrWet = wetGain;
      this.localSource = src;
      this.localConnected = true;
      this.applyConfig();
    }

    async startMic() {
      const ctx = this.ensureContext();
      if (this.micActive) return true;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: !!this.config.aec,
          noiseSuppression: false,
          autoGainControl: false,
          channelCount: 1,
        },
      });
      this.micStream = stream;
      const src = ctx.createMediaStreamSource(stream);

      const hpf = ctx.createBiquadFilter();
      hpf.type = 'highpass';
      hpf.frequency.value = this.config.hpf;

      // 4 Notch Anti-Feedback (FBX)
      const fbxFreqs = [1900, 2850, 4250, 5600];
      const fbxNodes = fbxFreqs.map((f) => {
        const n = ctx.createBiquadFilter();
        n.type = 'notch';
        n.frequency.value = f;
        n.Q.value = 14;
        return n;
      });

      // 5-Band PEQ
      const peqLo = ctx.createBiquadFilter(); peqLo.type = 'lowshelf'; peqLo.frequency.value = 160;
      const peqLowMid = ctx.createBiquadFilter(); peqLowMid.type = 'peaking'; peqLowMid.frequency.value = 350; peqLowMid.Q.value = 1.15;
      const peqMid = ctx.createBiquadFilter(); peqMid.type = 'peaking'; peqMid.frequency.value = 1250; peqMid.Q.value = 1.0;
      const peqPres = ctx.createBiquadFilter(); peqPres.type = 'peaking'; peqPres.frequency.value = 3200; peqPres.Q.value = 1.1;
      const peqHi = ctx.createBiquadFilter(); peqHi.type = 'highshelf'; peqHi.frequency.value = 8000;

      // Exciter
      const exciter = ctx.createWaveShaper();
      exciter.oversample = '2x';
      exciter.curve = makeExciterCurve(this.config.exciter);

      // Pitch Analysis + Dual-Tap Auto-Tune + Noise Gate Processor
      const atNode = ctx.createScriptProcessor(1024, 1, 1);
      const delayBuf = new Float32Array(4096);
      const mask = 4095;
      let dWrite = 0, phase = 0, curRatio = 1, tgtRatio = 1, gateEnv = 0;
      const winSamples = 1536;

      atNode.onaudioprocess = (ev) => {
        const inp = ev.inputBuffer.getChannelData(0);
        const out = ev.outputBuffer.getChannelData(0);
        const sr = ctx.sampleRate;
        let sq = 0, pk = 0;
        for (let i = 0; i < inp.length; i++) {
          const x = inp[i];
          sq += x * x;
          const ax = Math.abs(x);
          if (ax > pk) pk = ax;
        }
        const rms = Math.sqrt(sq / inp.length);
        this.telemetry.micVu = Math.min(1, rms * 3.8);
        this.telemetry.clipping = pk >= 0.96;

        if (rms >= Math.max(0.014, this.config.noiseGate)) {
          const { hz, conf } = detectPitchAcf(inp, 0, inp.length, sr);
          if (hz >= 82 && hz <= 880 && conf >= 0.54) {
            const evalScale = this.config.autoTuneOn ? this.config.autoTuneScale : 'CHROMATIC';
            const q = quantizeFrequency(hz, this.config.autoTuneKey, evalScale);
            this.telemetry.detectedHz = hz;
            this.telemetry.detectedNote = midiToNote(freqToMidi(hz));
            this.telemetry.targetNote = midiToNote(q.targetMidi);
            this.telemetry.centsError = q.centsError;
            this.telemetry.pitchConfidence = conf;
            tgtRatio = Math.max(0.75, Math.min(1.35, q.targetHz / hz));
          } else {
            this.telemetry.pitchConfidence = conf;
            tgtRatio = 1;
          }
        } else {
          this.telemetry.detectedHz = 0;
          this.telemetry.detectedNote = '--';
          this.telemetry.targetNote = '--';
          this.telemetry.centsError = 0;
          this.telemetry.pitchConfidence = 0;
          tgtRatio = 1;
        }

        const gateTh = this.config.noiseGate;
        const atOn = this.config.autoTuneOn;
        const spd = this.config.autoTuneSpeed;
        const coeff = 0.0005 + spd * spd * 0.014;
        const wet = this.config.autoTuneMix;

        for (let i = 0; i < inp.length; i++) {
          const raw = inp[i];
          const ax = Math.abs(raw);
          gateEnv += (ax - gateEnv) * (ax > gateEnv ? 0.08 : 0.004);
          const gateG = gateEnv >= gateTh ? 1 : Math.max(0.04, gateEnv / Math.max(1e-4, gateTh));
          const x = raw * gateG;
          delayBuf[dWrite] = x;
          const wp = dWrite;
          dWrite = (dWrite + 1) & mask;

          if (!atOn) {
            curRatio += (1 - curRatio) * 0.02;
            out[i] = x;
          } else {
            curRatio += (tgtRatio - curRatio) * coeff;
            const ratio = Math.max(0.70, Math.min(1.42, curRatio));
            phase += (1 - ratio) / winSamples;
            while (phase >= 1) phase -= 1;
            while (phase < 0) phase += 1;
            const phB = phase >= 0.5 ? phase - 0.5 : phase + 0.5;
            const readAt = (d) => {
              let rp = wp - d;
              while (rp < 0) rp += 4096;
              const i0 = Math.floor(rp) & mask;
              const i1 = (i0 + 1) & mask;
              const fr = rp - Math.floor(rp);
              return delayBuf[i0] * (1 - fr) + delayBuf[i1] * fr;
            };
            const sA = readAt(16 + phase * winSamples);
            const sB = readAt(16 + phB * winSamples);
            const wA = Math.sin(Math.PI * phase) ** 2;
            const wB = Math.sin(Math.PI * phB) ** 2;
            const shifted = sA * wA + sB * wB;
            out[i] = x * (1 - wet) + shifted * wet;
          }
        }
      };

      // Compressor
      const comp = ctx.createDynamicsCompressor();
      comp.attack.value = 0.005;
      comp.release.value = 0.14;
      comp.knee.value = 10;

      // Echo (Pre-Delay + Stereo/Mono Ping-Pong Delay + Feedback)
      const preDelay = ctx.createDelay(0.2);
      const echoL = ctx.createDelay(0.8);
      const echoR = ctx.createDelay(0.8);
      const echoFbL = ctx.createGain();
      const echoFbR = ctx.createGain();
      const echoTone = ctx.createBiquadFilter();
      echoTone.type = 'lowpass';
      echoTone.frequency.value = 4600;
      const echoSend = ctx.createGain();
      const echoMerger = ctx.createChannelMerger(2);

      preDelay.connect(echoL);
      echoL.connect(echoTone);
      echoTone.connect(echoFbL);
      echoFbL.connect(echoR);
      echoR.connect(echoFbR);
      echoFbR.connect(echoL);
      echoL.connect(echoMerger, 0, 0);
      echoR.connect(echoMerger, 0, 1);

      // Reverb Convolver
      const reverb = ctx.createConvolver();
      reverb.buffer = makeReverbImpulse(ctx, this.config.reverbStyle, this.config.reverbRoom);
      const reverbSend = ctx.createGain();

      // Mic Master
      const micMaster = ctx.createGain();

      // Chain
      src.connect(hpf);
      let cur = hpf;
      for (const n of fbxNodes) { cur.connect(n); cur = n; }
      cur.connect(peqLo);
      peqLo.connect(peqLowMid);
      peqLowMid.connect(peqMid);
      peqMid.connect(peqPres);
      peqPres.connect(peqHi);
      peqHi.connect(exciter);
      exciter.connect(atNode);
      atNode.connect(comp);

      comp.connect(micMaster);
      comp.connect(echoSend);
      echoSend.connect(preDelay);
      echoMerger.connect(micMaster);
      comp.connect(reverbSend);
      reverbSend.connect(reverb);
      reverb.connect(micMaster);

      micMaster.connect(this.masterGain);

      this.nodes = {
        ...this.nodes,
        src, hpf, fbxNodes, peqLo, peqLowMid, peqMid, peqPres, peqHi,
        exciter, atNode, comp, preDelay, echoL, echoR, echoFbL, echoFbR, echoSend,
        reverb, reverbSend, micMaster,
      };
      this.micActive = true;
      this.applyConfig();
      return true;
    }

    stopMic() {
      if (this.micStream) {
        this.micStream.getTracks().forEach((t) => t.stop());
        this.micStream = null;
      }
      if (this.nodes.src) {
        try { this.nodes.src.disconnect(); } catch (_) {}
      }
      if (this.nodes.atNode) {
        this.nodes.atNode.onaudioprocess = null;
        try { this.nodes.atNode.disconnect(); } catch (_) {}
      }
      this.micActive = false;
      this.telemetry.micVu = 0;
      this.telemetry.detectedHz = 0;
      this.telemetry.detectedNote = '--';
    }

    applyConfig() {
      const c = this.config;
      const n = this.nodes;
      if (this.eqNodes) {
        this.eqNodes.forEach((f, i) => { f.gain.value = c.eqGains[i] || 0; });
      }
      if (n.musicGain) n.musicGain.gain.value = c.musicVol;
      if (n.vrDry && n.vrWet) {
        n.vrDry.gain.value = 1 - c.vocalRemover * 0.92;
        n.vrWet.gain.value = c.vocalRemover * 0.98;
      }
      if (!this.micActive || !n.hpf) return;

      n.hpf.frequency.value = c.hpf;
      n.fbxNodes.forEach((f, idx) => {
        f.Q.value = idx < c.fbx ? 12 : 1000;
      });
      n.peqLo.gain.value = c.lo;
      n.peqLowMid.gain.value = c.lowMid;
      n.peqMid.gain.value = c.mid;
      n.peqPres.gain.value = c.pres;
      n.peqHi.gain.value = c.hi;
      n.exciter.curve = makeExciterCurve(c.exciter);
      n.comp.threshold.value = c.compThresh;
      n.comp.ratio.value = c.compRatio;
      n.preDelay.delayTime.value = c.preDelayMs / 1000;
      const dSec = c.echoDelayMs / 1000;
      n.echoL.delayTime.value = dSec;
      n.echoR.delayTime.value = c.echoStereo ? dSec * 1.18 : dSec;
      n.echoFbL.gain.value = Math.min(0.75, c.echoRepeat);
      n.echoFbR.gain.value = Math.min(0.72, c.echoRepeat * 0.92);
      n.echoSend.gain.value = c.echoMix * 0.95;
      n.reverbSend.gain.value = c.reverbWet * 0.95;
      n.micMaster.gain.value = c.micVol;
    }

    rebuildReverb() {
      if (this.ctx && this.nodes.reverb) {
        this.nodes.reverb.buffer = makeReverbImpulse(this.ctx, this.config.reverbStyle, this.config.reverbRoom);
      }
    }

    applyVangBank(bankCode) {
      const b = VANG_BANKS[bankCode];
      if (!b) return;
      Object.assign(this.config, {
        bank: b.code,
        echoMix: b.echoMix,
        echoDelayMs: b.echoDelayMs,
        echoRepeat: b.echoRepeat,
        preDelayMs: b.preDelayMs,
        echoStereo: b.stereo,
        reverbWet: b.reverbWet,
        reverbStyle: b.reverbStyle,
        hpf: b.hpf,
        lo: b.lo,
        lowMid: b.lowMid,
        mid: b.mid,
        pres: b.pres,
        hi: b.hi,
        compThresh: b.compThresh,
        compRatio: b.compRatio,
        exciter: b.exciter,
        fbx: b.fbx,
      });
      this.applyConfig();
      this.rebuildReverb();
    }

    startRecording() {
      this.ensureContext();
      this.recChunksL = [];
      this.recChunksR = [];
      this.recStartMs = Date.now();
      this.recording = true;
    }

    stopRecording() {
      this.recording = false;
      const total = this.recChunksL.reduce((a, b) => a + b.length, 0);
      if (total < 1024) return null;
      const L = new Float32Array(total);
      const R = new Float32Array(total);
      let off = 0;
      for (let i = 0; i < this.recChunksL.length; i++) {
        L.set(this.recChunksL[i], off);
        R.set(this.recChunksR[i], off);
        off += this.recChunksL[i].length;
      }
      const sr = this.ctx ? this.ctx.sampleRate : 48000;
      const blob = buildWavBlob(L, R, sr);
      return { blob, sampleRate: sr, durationMs: Math.round((total / sr) * 1000), left: L, right: R };
    }

    getSpectrumBins(count = 32) {
      const out = new Float32Array(count);
      if (!this.masterAnalyser) return out;
      const raw = new Uint8Array(this.masterAnalyser.frequencyBinCount);
      this.masterAnalyser.getByteFrequencyData(raw);
      const step = Math.max(1, Math.floor(raw.length / count));
      let mSum = 0;
      for (let i = 0; i < count; i++) {
        let s = 0;
        for (let k = 0; k < step; k++) s += raw[i * step + k] || 0;
        out[i] = s / (step * 255);
        mSum += out[i];
      }
      this.telemetry.musicVu = Math.min(1, (mSum / count) * 2.4);
      return out;
    }

    playPianoMidi(midi, durationMs = 850) {
      const ctx = this.ensureContext();
      const freq = midiToFreq(midi);
      const now = ctx.currentTime;
      const dur = durationMs / 1000;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.34, now + 0.018);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      g.connect(ctx.destination);
      [1, 2, 3].forEach((mult, idx) => {
        const osc = ctx.createOscillator();
        const hg = ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.value = freq * mult;
        hg.gain.value = idx === 0 ? 0.72 : idx === 1 ? 0.22 : 0.08;
        osc.connect(hg);
        hg.connect(g);
        osc.start(now);
        osc.stop(now + dur + 0.04);
      });
    }

    playApplause() {
      const ctx = this.ensureContext();
      const sr = ctx.sampleRate;
      const len = Math.floor(sr * 2.0);
      const buf = ctx.createBuffer(2, len, sr);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let c = 0; c < 34; c++) {
          const st = Math.floor(Math.random() * (len - sr * 0.2));
          const cl = Math.floor(sr * (0.04 + Math.random() * 0.05));
          const g = 0.22 + Math.random() * 0.25;
          for (let k = 0; k < cl && st + k < len; k++) {
            d[st + k] += (Math.random() * 2 - 1) * Math.exp((-k / cl) * 6.5) * g;
          }
        }
        for (let i = 0; i < len; i++) {
          const f = i / len;
          const env = f < 0.08 ? f / 0.08 : f > 0.72 ? (1 - f) / 0.28 : 1;
          d[i] = Math.max(-0.9, Math.min(0.9, d[i] * env * 0.45));
        }
      }
      const s = ctx.createBufferSource();
      s.buffer = buf;
      s.connect(ctx.destination);
      s.start();
    }

    toggleSpeakerTone(mode) {
      const ctx = this.ensureContext();
      if (this.testOsc) {
        try { this.testOsc.stop(); } catch (_) {}
        this.testOsc = null;
        if (!mode) return false;
      }
      if (!mode) return false;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      g.gain.value = 0.28;
      if (mode === 'water') {
        osc.type = 'sine';
        osc.frequency.value = 165;
      } else if (mode === 'sweep') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(60, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(12000, ctx.currentTime + 6);
      } else {
        osc.type = 'sine';
        osc.frequency.value = Number(mode) || 440;
      }
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      this.testOsc = osc;
      this.testGain = g;
      return true;
    }

    async decodeAndAnalyzeFile(fileOrBlob, fileName) {
      const ctx = this.ensureContext();
      const ab = await fileOrBlob.arrayBuffer();
      const audioBuf = await ctx.decodeAudioData(ab.slice(0));
      const sr = audioBuf.sampleRate;
      const ch = audioBuf.numberOfChannels;
      const len = audioBuf.length;
      const L = audioBuf.getChannelData(0);
      const R = ch > 1 ? audioBuf.getChannelData(1) : L;
      const mono = new Float32Array(len);
      for (let i = 0; i < len; i++) mono[i] = (L[i] + R[i]) * 0.5;
      return { report: this.analyzePcm(mono, sr, ch, fileName || 'ban_thu.wav'), audioBuf, left: L, right: R, sampleRate: sr };
    }

    analyzePcm(mono, sr, channels, fileName) {
      const durationMs = Math.round((mono.length / sr) * 1000);
      const frameSize = Math.max(512, Math.min(2048, Math.floor(sr * 0.032)));
      const hopSize = Math.max(256, Math.min(1024, Math.floor(sr * 0.020)));
      const numFrames = Math.max(1, Math.floor((mono.length - frameSize) / hopSize));

      const frameRms = new Float32Array(numFrames);
      const framePeak = new Float32Array(numFrames);
      const frameClip = new Int32Array(numFrames);
      const frameCents = new Float32Array(numFrames).fill(NaN);
      const frameMidi = new Int32Array(numFrames).fill(-1);
      const frameConf = new Float32Array(numFrames);

      let globalPeak = 1e-5, globalSq = 0, totalClip = 0;
      let lp240 = 0, lp950 = 0, lp2k = 0, lp5k = 0;
      const a240 = 1 - Math.exp(-2 * Math.PI * 240 / sr);
      const a950 = 1 - Math.exp(-2 * Math.PI * 950 / sr);
      const a2k = 1 - Math.exp(-2 * Math.PI * 2000 / sr);
      const a5k = 1 - Math.exp(-2 * Math.PI * 5000 / sr);
      let eBass = 0, eLowMid = 0, ePres = 0, eAir = 0;

      for (let i = 0; i < mono.length; i++) {
        const x = mono[i];
        const ax = Math.abs(x);
        if (ax > globalPeak) globalPeak = ax;
        if (ax >= 0.985) totalClip++;
        globalSq += x * x;

        lp240 += (x - lp240) * a240;
        lp950 += (x - lp950) * a950;
        lp2k += (x - lp2k) * a2k;
        lp5k += (x - lp5k) * a5k;
        const bass = lp240;
        const lowMid = lp950 - lp240;
        const pres = lp5k - lp2k;
        const air = x - lp5k;
        eBass += bass * bass;
        eLowMid += lowMid * lowMid;
        ePres += pres * pres;
        eAir += air * air;
      }

      for (let f = 0; f < numFrames; f++) {
        const st = f * hopSize;
        let sq = 0, pk = 0, cl = 0;
        for (let k = 0; k < frameSize; k++) {
          const x = mono[st + k];
          const ax = Math.abs(x);
          if (ax > pk) pk = ax;
          if (ax >= 0.985) cl++;
          sq += x * x;
        }
        const rms = Math.sqrt(sq / frameSize);
        frameRms[f] = rms;
        framePeak[f] = pk;
        frameClip[f] = cl;
        if (rms >= 0.016) {
          const { hz, conf } = detectPitchAcf(mono, st, frameSize, sr);
          frameConf[f] = conf;
          if (hz >= 82 && hz <= 880 && conf >= 0.56) {
            const mf = freqToMidi(hz);
            const m = Math.round(mf);
            frameMidi[f] = m;
            frameCents[f] = Math.max(-50, Math.min(50, (mf - m) * 100));
          }
        }
      }

      const quiet = Array.from(frameRms).filter((v) => v < 0.045).sort((a, b) => a - b);
      const noiseFloorRms = quiet.length >= 5 ? Math.max(1e-5, quiet[Math.floor(quiet.length * 0.45)]) : 0.0012;
      const noiseFloorDbfs = linearToDbfs(noiseFloorRms);
      const voiceGate = quiet.length >= 5 ? Math.max(0.018, Math.min(0.055, noiseFloorRms * 1.55)) : 0.018;

      let voiced = 0, inTune = 0, absSum = 0, signedSum = 0, steady = 0, drops = 0, prevRms = 0, curPhrase = 0, maxPhrase = 0;
      let minM = 127, maxM = 0;
      const pcHist = new Int32Array(12);
      const frameIssue = new Int32Array(numFrames);

      for (let f = 0; f < numFrames; f++) {
        if (frameClip[f] >= 3 || framePeak[f] >= 0.985) frameIssue[f] = 3;
        const okVoice = frameRms[f] >= voiceGate && frameMidi[f] >= 36 && frameMidi[f] <= 84 && frameConf[f] >= 0.56 && !Number.isNaN(frameCents[f]);
        if (okVoice) {
          voiced++;
          curPhrase++;
          if (curPhrase > maxPhrase) maxPhrase = curPhrase;
          const c = frameCents[f];
          absSum += Math.abs(c);
          signedSum += c;
          if (Math.abs(c) <= 20) inTune++;
          if (frameIssue[f] === 0) {
            if (c < -23) frameIssue[f] = 1;
            else if (c > 23) frameIssue[f] = 2;
          }
          if (prevRms > 0.03) {
            const d = Math.abs(frameRms[f] - prevRms) / prevRms;
            if (d < 0.28) steady++;
            else if (frameRms[f] < prevRms * 0.48) {
              drops++;
              if (frameIssue[f] === 0) frameIssue[f] = 4;
            }
          } else steady++;
          prevRms = frameRms[f];
          if (frameMidi[f] < minM) minM = frameMidi[f];
          if (frameMidi[f] > maxM) maxM = frameMidi[f];
          pcHist[((frameMidi[f] % 12) + 12) % 12]++;
        } else {
          curPhrase = 0;
          prevRms = 0;
        }
      }

      const hasVoice = voiced >= 25;
      const peakDbfs = linearToDbfs(globalPeak);
      const avgRmsDbfs = linearToDbfs(Math.sqrt(globalSq / Math.max(1, mono.length)));
      const totE = Math.max(1e-9, eBass + eLowMid + ePres + eAir);
      const rBass = eBass / totE, rLowMid = eLowMid / totE, rPres = ePres / totE, rAir = eAir / totE;

      const avgAbsCents = voiced ? absSum / voiced : 0;
      const avgSignedCents = voiced ? signedSum / voiced : 0;
      const inTunePct = voiced ? Math.round((inTune * 100) / voiced) : 0;
      const longestPhraseSec = maxPhrase * (hopSize / sr);

      const pitchScore = !hasVoice ? 0 : avgAbsCents <= 8 ? 98 : avgAbsCents <= 18 ? Math.round(98 - (avgAbsCents - 8) * 1.4) : avgAbsCents <= 32 ? Math.round(84 - (avgAbsCents - 18) * 2.1) : Math.max(18, Math.round(55 - (avgAbsCents - 32) * 1.7));
      const breathScore = !hasVoice ? 0 : Math.max(15, Math.min(100, Math.round((steady / Math.max(1, voiced)) * 88 + Math.min(14, (longestPhraseSec / 5) * 14) - Math.min(22, drops * 1.6))));
      const clipRatio = totalClip / Math.max(1, mono.length);
      const clipDed = totalClip === 0 ? 0 : totalClip < 15 ? 8 : clipRatio < 0.002 ? 22 : clipRatio < 0.01 ? 38 : 55;
      const noiseDed = noiseFloorDbfs <= -46 ? 0 : noiseFloorDbfs <= -36 ? (noiseFloorDbfs + 46) * 1.2 : Math.min(35, 12 + (noiseFloorDbfs + 36) * 2.2);
      const cleanScore = Math.max(10, Math.min(100, Math.round(100 - clipDed - noiseDed)));
      const mudEx = Math.max(0, rBass + rLowMid - 0.72);
      const harshEx = Math.max(0, rPres + rAir - 0.42);
      const dullDef = Math.max(0, 0.09 - (rPres + rAir));
      const toneScore = Math.max(30, Math.min(100, Math.round(100 - mudEx * 150 - harshEx * 140 - dullDef * 220)));
      const overallScore = !hasVoice ? 0 : Math.max(1, Math.min(100, Math.round(pitchScore * 0.40 + breathScore * 0.25 + cleanScore * 0.20 + toneScore * 0.15)));

      const toneVerdict = mudEx > 0.08 ? 'Giọng hơi ồm / dày trầm (dư Bass & Low-Mid 350Hz)'
        : harshEx > 0.08 ? 'Giọng hơi chói / gắt (dư >2kHz)'
        : dullDef > 0.03 ? 'Giọng hơi tối / thiếu độ thoát lời (2–5kHz)'
        : 'Màu giọng cân bằng, ấm rõ và thoát lời tốt';

      // Estimate Key
      let estKey = 0, bestKScore = -1;
      const maj = [0, 2, 4, 5, 7, 9, 11];
      for (let k = 0; k < 12; k++) {
        let sc = 0;
        for (const iv of maj) sc += pcHist[(k + iv) % 12] * (iv === 0 || iv === 7 ? 2 : 1);
        if (sc > bestKScore) { bestKScore = sc; estKey = k; }
      }

      // Extract Issue Segments
      const hopMs = (hopSize * 1000) / sr;
      const issues = [];
      for (let f = 0; f < numFrames;) {
        const code = frameIssue[f];
        if (!code) { f++; continue; }
        const sF = f;
        let cS = 0, cN = 0, mPk = 0;
        while (f < numFrames && frameIssue[f] === code) {
          if (!Number.isNaN(frameCents[f])) { cS += frameCents[f]; cN++; }
          if (framePeak[f] > mPk) mPk = framePeak[f];
          f++;
        }
        const minL = code === 3 ? 2 : 10;
        if (f - sF >= minL) {
          const stMs = Math.round(sF * hopMs);
          const enMs = Math.min(durationMs, Math.max(stMs + 250, Math.round(f * hopMs)));
          const avgC = cN ? cS / cN : 0;
          const map = {
            1: { label: 'Hát thấp hơn nốt chuẩn (Flat)', sev: Math.abs(avgC) > 32 ? 3 : 2, detail: `Thấp trung bình ${Math.round(avgC)} cents — lấy hơi sâu hơn hoặc hạ nhẹ Tone.` },
            2: { label: 'Hát cao hơn nốt chuẩn (Sharp)', sev: Math.abs(avgC) > 32 ? 3 : 2, detail: `Cao hơn chuẩn +${Math.round(avgC)} cents — thả lỏng cổ họng.` },
            3: { label: 'Vỡ tiếng / Quá tải đỉnh (Clip)', sev: 3, detail: `Chạm trần ${linearToDbfs(mPk).toFixed(1)} dBFS — hạ nhẹ MIC VOL hoặc bật Compressor.` },
            4: { label: 'Hụt hơi / Đuối lực cuối câu', sev: 2, detail: 'Lực giọng tụt nhanh — luyện bài Giữ Hơi hoặc tăng Comp Ratio.' },
          };
          issues.push({ startMs: stMs, endMs: enMs, code, ...map[code] });
        }
      }
      if (noiseFloorDbfs > -36 && durationMs >= 1500) {
        issues.push({ startMs: 0, endMs: Math.min(2000, durationMs), code: 5, label: 'Ồn nền cao ở đoạn nghỉ', sev: 2, detail: `Ồn nền đạt ${Math.round(noiseFloorDbfs)} dBFS — nâng Noise Gate để cắt tiếng quạt.` });
      }
      issues.sort((a, b) => b.sev - a.sev);

      // Suggestions
      const suggestions = [];
      if (!hasVoice) {
        suggestions.push({ id: 'need', sev: 'HIGH', title: 'Chưa ghi nhận đủ giọng hát', reason: 'Hãy bật Micro Live và hát tối thiểu 5 giây rồi soi lại.', actionLabel: 'Luyện Khởi Động', type: 'DRILL', payload: 'SUSTAIN_HOLD' });
      } else {
        if (totalClip >= 12 || peakDbfs >= -0.4) {
          suggestions.push({ id: 'clip', sev: 'HIGH', title: 'Chống vỡ tiếng & Hãm đỉnh điệp khúc', reason: `Phát hiện ${totalClip} mẫu chạm trần (${peakDbfs.toFixed(1)} dBFS). Hạ MIC VOL & bật Compressor 3.5:1.`, actionLabel: 'Bật Bảo Vệ Vỡ Tiếng', type: 'COMP', payload: { micVol: 1.12, compThresh: -16, compRatio: 3.5, fbx: 2 } });
        }
        if (avgAbsCents > 18 || inTunePct < 68) {
          suggestions.push({ id: 'at', sev: avgAbsCents > 25 ? 'HIGH' : 'MEDIUM', title: `Bật Auto-Tune mượt tông ${NOTE_NAMES[estKey]}`, reason: `Độ lệch trung bình ±${Math.round(avgAbsCents)} cents (đúng nốt ${inTunePct}%). Khóa mượt giữ luyến láy tự nhiên.`, actionLabel: `Bật Auto-Tune (${NOTE_NAMES[estKey]})`, type: 'AUTOTUNE', payload: { key: estKey, speed: avgAbsCents > 28 ? 0.68 : 0.50, mix: 0.78 } });
        }
        if (mudEx > 0.06) {
          suggestions.push({ id: 'mud', sev: 'MEDIUM', title: 'Cắt ồm trầm 350Hz & Nâng HPF 120Hz', reason: 'Năng lượng dải trầm/trung-trầm dư khiến tiếng hơi đục. Cắt 350Hz -2.8dB sẽ trong ngay.', actionLabel: 'Cắt Ồm PEQ Ngay', type: 'EQ', payload: { hpf: 120, lowMid: -2.8, pres: 2.8, hi: 2.4, exciter: 0.34 } });
        } else if (harshEx > 0.06) {
          suggestions.push({ id: 'harsh', sev: 'MEDIUM', title: 'Làm dịu độ chói gắt dải cao', reason: 'Dải >2kHz đang hơi gắt dễ chói tai hoặc hú mic. Hạ nhẹ Presence/Treble.', actionLabel: 'Làm Dịu Giọng', type: 'EQ', payload: { hpf: 95, lowMid: -0.6, pres: 0.8, hi: 0.4, exciter: 0.14 } });
        } else if (dullDef > 0.03) {
          suggestions.push({ id: 'bright', sev: 'TIP', title: 'Tăng độ thoát & Bay lời (3.2kHz)', reason: 'Dải sáng lời đang thấp khiến giọng dễ chìm sau nhạc. Tăng Presence +3.2dB.', actionLabel: 'Làm Sáng Giọng', type: 'EQ', payload: { hpf: 110, lowMid: -1.8, pres: 3.2, hi: 2.8, exciter: 0.38 } });
        }
        if (noiseFloorDbfs > -38) {
          const g = Math.max(0.014, Math.min(0.055, noiseFloorRms * 1.65));
          suggestions.push({ id: 'gate', sev: 'MEDIUM', title: 'Tăng Noise Gate chặn tiếng quạt', reason: `Ồn nền đoạn nghỉ ${Math.round(noiseFloorDbfs)} dBFS. Nâng Gate lên ${Math.round(g * 1000)}.`, actionLabel: 'Cắt Ồn Nền Ngay', type: 'GATE', payload: g });
        }
        const drillId = breathScore < 72 ? 'SUSTAIN_HOLD' : avgAbsCents > 20 ? 'SCALE_5' : 'BOLERO_RUNS';
        const dObj = DRILLS.find((d) => d.id === drillId) || DRILLS[0];
        suggestions.push({ id: 'drill', sev: 'TIP', title: `Bài tập đề xuất: ${dObj.title}`, reason: breathScore < 72 ? `Điểm đều hơi ${breathScore}/100 — luyện giữ nốt 2 phút giúp cuối câu vững hơn.` : `Luyện thang mẫu 3 phút giúp khóa cao độ ổn định hơn (±${Math.round(avgAbsCents)} cents).`, actionLabel: 'Mở Bài Tập Này', type: 'DRILL', payload: drillId });
      }

      // 96 waveform bins
      const bins = 96;
      const peaks = [], markers = [];
      for (let b = 0; b < bins; b++) {
        const f0 = Math.floor((b * numFrames) / bins);
        const f1 = Math.min(numFrames, Math.max(f0 + 1, Math.floor(((b + 1) * numFrames) / bins)));
        let pk = 0, mk = 0;
        for (let f = f0; f < f1; f++) {
          if (framePeak[f] > pk) pk = framePeak[f];
          if (frameIssue[f] === 3 || frameIssue[f] === 4) mk = 2;
          else if ((frameIssue[f] === 1 || frameIssue[f] === 2) && mk === 0) mk = 1;
        }
        peaks.push(pk);
        markers.push(mk);
      }

      return {
        fileName, durationMs, sampleRate: sr, channels, hasVoice,
        overallScore, pitchScore, breathScore, cleanScore, toneScore,
        avgAbsCents, avgSignedCents, inTunePct, peakDbfs, avgRmsDbfs, noiseFloorDbfs,
        totalClip, longestPhraseSec,
        lowestNote: minM <= maxM ? midiToNote(minM) : '--',
        highestNote: minM <= maxM ? midiToNote(maxM) : '--',
        estKey, estKeyName: NOTE_NAMES[estKey],
        rBass, rLowMid, rPres, rAir, toneVerdict,
        peaks, markers, issues: issues.slice(0, 8), suggestions,
      };
    }

    async renderMasterWav(audioBuf, opts) {
      const sr = audioBuf.sampleRate;
      const ch = Math.min(2, audioBuf.numberOfChannels);
      const len = audioBuf.length;
      const offCtx = new OfflineAudioContext(ch, len, sr);
      const src = offCtx.createBufferSource();
      src.buffer = audioBuf;
      let cur = src;

      if (opts.cutMud) {
        const hpf = offCtx.createBiquadFilter(); hpf.type = 'highpass'; hpf.frequency.value = 110;
        const mud = offCtx.createBiquadFilter(); mud.type = 'peaking'; mud.frequency.value = 340; mud.Q.value = 1.15; mud.gain.value = -2.8;
        cur.connect(hpf); hpf.connect(mud); cur = mud;
      }
      if (opts.brighten) {
        const pres = offCtx.createBiquadFilter(); pres.type = 'peaking'; pres.frequency.value = 3200; pres.Q.value = 1.1; pres.gain.value = 2.6;
        const air = offCtx.createBiquadFilter(); air.type = 'highshelf'; air.frequency.value = 7800; air.gain.value = 1.5;
        cur.connect(pres); pres.connect(air); cur = air;
      }
      if (opts.compress) {
        const comp = offCtx.createDynamicsCompressor();
        comp.threshold.value = -16; comp.ratio.value = 3.2; comp.attack.value = 0.006; comp.release.value = 0.14;
        cur.connect(comp); cur = comp;
      }
      cur.connect(offCtx.destination);
      src.start(0);
      const rendered = await offCtx.startRendering();

      const L = new Float32Array(rendered.getChannelData(0));
      const R = ch > 1 ? new Float32Array(rendered.getChannelData(1)) : new Float32Array(L);

      // Soft Gate + Normalize -14 dBFS RMS & Soft Limiter -1.0 dBFS ceiling
      let env = 0, gateG = 1, sq = 0, pk = 1e-5;
      for (let i = 0; i < L.length; i++) {
        const a = Math.max(Math.abs(L[i]), Math.abs(R[i]));
        env += (a - env) * (a > env ? 0.02 : 0.002);
        const tg = !opts.cutNoise || env >= 0.015 ? 1 : Math.max(0.16, env / 0.015);
        gateG += (tg - gateG) * 0.005;
        L[i] *= gateG;
        R[i] *= gateG;
        sq += (L[i] * L[i] + R[i] * R[i]) * 0.5;
        pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
      }
      const rms = Math.sqrt(sq / Math.max(1, L.length));
      const targetRms = Math.pow(10, -14 / 20);
      const ceiling = 0.891; // -1.0 dBFS
      const gain = opts.normalize ? Math.max(0.35, Math.min(3.2, Math.min(targetRms / Math.max(1e-5, rms), (ceiling * 1.15) / pk))) : Math.min(1, ceiling / pk);

      let afterPk = 1e-5, afterSq = 0;
      const limit = (x) => {
        let y = x * gain;
        if (Math.abs(y) > 0.78) {
          const s = y >= 0 ? 1 : -1;
          y = s * (0.78 + 0.11 * Math.tanh((Math.abs(y) - 0.78) / 0.14));
        }
        return Math.max(-ceiling, Math.min(ceiling, y));
      };
      for (let i = 0; i < L.length; i++) {
        L[i] = limit(L[i]);
        R[i] = limit(R[i]);
        afterPk = Math.max(afterPk, Math.abs(L[i]), Math.abs(R[i]));
        afterSq += (L[i] * L[i] + R[i] * R[i]) * 0.5;
      }

      const blob = buildWavBlob(L, R, sr);
      return {
        blob,
        afterPeakDbfs: linearToDbfs(afterPk),
        afterRmsDbfs: linearToDbfs(Math.sqrt(afterSq / Math.max(1, L.length))),
      };
    }
  }

  window.X200DSP = {
    NOTE_NAMES, SCALES, EQ_FREQS, VANG_BANKS, DRILLS,
    freqToMidi, midiToFreq, midiToNote, linearToDbfs, formatMs,
    classifyVocalRange,
    engine: new X200AudioEngine(),
  };
})();
