// Web Speech API + Subtle Web Audio Sound Effects (offline-safe)

class SpeechEngine {
  constructor() {
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.voices = [];
    this.audioCtx = null;
    this._fallbackTimer = null;

    if (this.supported) {
      this.loadVoices();
      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  loadVoices() {
    if (!this.supported) return;
    try {
      this.voices = window.speechSynthesis.getVoices() || [];
    } catch {
      this.voices = [];
    }
  }

  hasVoicesFor(langPrefix) {
    if (!this.supported) return false;
    if (!this.voices.length) this.loadVoices();
    return this.voices.some(v => (v.lang || '').toLowerCase().startsWith(langPrefix));
  }

  pickVoice(langPrefix) {
    if (!this.voices.length) this.loadVoices();
    const matches = this.voices.filter(v => (v.lang || '').toLowerCase().startsWith(langPrefix));
    if (!matches.length) return null;
    // Prefer natural US English or standard Vietnamese voice
    if (langPrefix === 'en') {
      return (
        matches.find(v => /en-us/i.test(v.lang) && /google|samantha|natural|enhanced/i.test(v.name)) ||
        matches.find(v => /en-us/i.test(v.lang)) ||
        matches[0]
      );
    }
    return matches.find(v => /vi-vn/i.test(v.lang)) || matches[0];
  }

  stop() {
    clearTimeout(this._fallbackTimer);
    this._fallbackTimer = null;
    if (this.supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore sandbox cancel error
      }
    }
  }

  /**
   * Speaks text and resolves when finished.
   * Uses a safety timeout so Android WebViews with missing TTS never hang.
   */
  speak(text, { lang = 'en-US', rate = 0.95 } = {}) {
    this.stop();
    const words = Math.max(2, String(text || '').trim().split(/\s+/).length);
    const estimatedMs = Math.max(1500, Math.round((words / 2.3) * 1000 / Math.max(0.6, rate)) + 600);

    return new Promise((resolve) => {
      if (!this.supported) {
        this._fallbackTimer = setTimeout(() => resolve({ usedTts: false }), estimatedMs);
        return;
      }

      let settled = false;
      const done = (usedTts) => {
        if (settled) return;
        settled = true;
        clearTimeout(this._fallbackTimer);
        this._fallbackTimer = null;
        resolve({ usedTts });
      };

      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang;
        utter.rate = rate;
        utter.pitch = 1.0;

        const prefix = lang.slice(0, 2).toLowerCase();
        const voice = this.pickVoice(prefix);
        if (voice) utter.voice = voice;

        utter.onend = () => done(true);
        utter.onerror = () => done(false);

        // Safety watchdog in case onend never fires on some mobile WebViews
        this._fallbackTimer = setTimeout(() => done(Boolean(voice)), estimatedMs + 2800);
        window.speechSynthesis.speak(utter);
      } catch {
        this._fallbackTimer = setTimeout(() => done(false), estimatedMs);
      }
    });
  }

  ensureAudioCtx() {
    if (!this.audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.audioCtx = new Ctx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  tone(type = 'tap') {
    try {
      const ctx = this.ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'ok') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (type === 'err') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.linearRampToValueAtTime(185, now + 0.16);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === 'done') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.start(now);
        osc.stop(now + 0.4);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    } catch {
      // Audio blocked or unavailable
    }
  }
}

export const speech = new SpeechEngine();

/* ==================== PRONUNCIATION SCORING & SPEECH RECOGNITION ==================== */

const CONTRACTION_MAP = {
  "let's": "let us",
  "i'm": "i am",
  "we're": "we are",
  "you're": "you are",
  "they're": "they are",
  "it's": "it is",
  "that's": "that is",
  "there's": "there is",
  "what's": "what is",
  "how's": "how is",
  "i'll": "i will",
  "i've": "i have",
  "i'd": "i would",
  "don't": "do not",
  "doesn't": "does not",
  "didn't": "did not",
  "won't": "will not",
  "can't": "cannot",
  "couldn't": "could not",
  "wouldn't": "would not",
  "shouldn't": "should not",
  "hasn't": "has not",
  "haven't": "have not",
  "isn't": "is not",
  "aren't": "are not"
};

function cleanToken(w) {
  return String(w || '')
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[^a-z0-9']/g, '')
    .replace(/^'+|'+$/g, '');
}

function expandTokens(text) {
  const raw = String(text || '')
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[-—–]/g, ' ')
    .replace(/[^a-z0-9'\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const out = [];
  for (const w of raw) {
    const mapped = CONTRACTION_MAP[w];
    if (mapped) out.push(...mapped.split(' '));
    else out.push(w.replace(/'/g, ''));
  }
  return out;
}

function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function wordSimilarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const dist = levenshtein(a, b);
  const maxLen = Math.max(a.length, b.length);
  return Math.max(0, 1 - dist / maxLen);
}

/**
 * Evaluates spoken transcript against target English sentence.
 * Returns { score: 0..100, words: [{ display, status: 'exact'|'close'|'missed' }], missedWords: [] }
 */
export function evaluatePronunciation(targetSentence, spokenTranscript) {
  const displayTokens = String(targetSentence || '').trim().split(/\s+/).filter(Boolean);
  const spokenExpanded = expandTokens(spokenTranscript);
  const usedIdx = new Set();

  let totalWeight = 0;
  let earnedWeight = 0;
  const wordResults = [];
  const missedWords = [];

  for (const display of displayTokens) {
    const cleaned = cleanToken(display);
    if (!cleaned) {
      wordResults.push({ display, status: 'exact' });
      continue;
    }

    const parts = CONTRACTION_MAP[cleaned]
      ? CONTRACTION_MAP[cleaned].split(' ')
      : cleaned.split('-').map(p => p.replace(/'/g, '')).filter(Boolean);

    let bestPartAvg = 0;
    const matchedThisWord = [];

    for (const part of parts) {
      let bestSim = 0;
      let bestIndices = [];
      for (let j = 0; j < spokenExpanded.length; j++) {
        if (usedIdx.has(j)) continue;
        const sim = wordSimilarity(part, spokenExpanded[j]);
        if (sim > bestSim) {
          bestSim = sim;
          bestIndices = [j];
        }
        // Handle compound words split by ASR (e.g. "hot fix" for "hotfix")
        if (j + 1 < spokenExpanded.length && !usedIdx.has(j + 1)) {
          const joinedSim = wordSimilarity(part, spokenExpanded[j] + spokenExpanded[j + 1]);
          if (joinedSim > bestSim) {
            bestSim = joinedSim;
            bestIndices = [j, j + 1];
          }
        }
      }
      // Allow re-matching if exact match appeared elsewhere
      if (bestSim < 0.7) {
        for (let j = 0; j < spokenExpanded.length; j++) {
          const sim = wordSimilarity(part, spokenExpanded[j]);
          if (sim > bestSim) {
            bestSim = sim;
            bestIndices = [j];
          }
        }
      }
      if (bestIndices.length && bestSim >= 0.65) {
        matchedThisWord.push(...bestIndices);
      }
      bestPartAvg += bestSim;
    }

    const avgSim = parts.length ? bestPartAvg / parts.length : 0;
    matchedThisWord.forEach(j => usedIdx.add(j));

    const weight = cleaned.length <= 2 ? 0.7 : 1.0;
    totalWeight += weight;

    let status = 'missed';
    if (avgSim >= 0.86) {
      status = 'exact';
      earnedWeight += weight;
    } else if (avgSim >= 0.62) {
      status = 'close';
      earnedWeight += weight * 0.65;
    } else {
      missedWords.push(display.replace(/[.,?!—]+$/g, ''));
    }

    wordResults.push({ display, status });
  }

  const score = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;
  return { score, words: wordResults, missedWords };
}

class PronunciationRecognizer {
  constructor() {
    this.Ctor = typeof window !== 'undefined'
      ? (window.SpeechRecognition || window.webkitSpeechRecognition || null)
      : null;
    this.rec = null;
    this.listening = false;
  }

  get supported() {
    return Boolean(this.Ctor);
  }

  start({ onInterim, onFinal, onError, onEnd } = {}) {
    if (!this.Ctor) {
      onError?.('unsupported', 'Trình duyệt hiện tại chưa bật nhận diện giọng nói trực tiếp.');
      return false;
    }
    this.stop();

    try {
      const rec = new this.Ctor();
      rec.lang = 'en-US';
      rec.interimResults = true;
      rec.maxAlternatives = 2;
      rec.continuous = false;

      let finalText = '';
      let lastInterim = '';

      rec.onstart = () => {
        this.listening = true;
      };

      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const txt = res[0]?.transcript || '';
          if (res.isFinal) {
            finalText += (finalText ? ' ' : '') + txt;
          } else {
            interim += txt;
          }
        }
        lastInterim = interim;
        onInterim?.((finalText + ' ' + interim).trim());
      };

      rec.onerror = (event) => {
        this.listening = false;
        const code = event.error || 'unknown';
        const map = {
          'not-allowed': 'Chưa được cấp quyền micro. Bạn có thể dùng ô micro trên bàn phím bên dưới để chấm phát âm ngay.',
          'service-not-allowed': 'Khung trình duyệt đang giới hạn micro trực tiếp. Hãy dùng micro bàn phím bên dưới để đọc chấm điểm.',
          'no-speech': 'Chưa nghe thấy giọng nói. Hãy bấm lại và đọc rõ gần micro hơn.',
          'audio-capture': 'Không tìm thấy micro trên thiết bị.',
          'network': 'Cần kết nối mạng để nhận diện giọng nói Google/WebView.'
        };
        onError?.(code, map[code] || 'Không thể thu âm lúc này. Bạn vẫn có thể dùng chế độ micro bàn phím bên dưới.');
      };

      rec.onend = () => {
        this.listening = false;
        const combined = (finalText || lastInterim).trim();
        if (combined) onFinal?.(combined);
        onEnd?.(combined);
      };

      this.rec = rec;
      rec.start();
      return true;
    } catch {
      this.listening = false;
      onError?.('failed', 'Không mở được micro trong khung xem trước. Hãy dùng micro trên bàn phím bên dưới.');
      return false;
    }
  }

  stop() {
    if (this.rec) {
      try {
        this.rec.stop();
      } catch {
        // ignore
      }
      this.rec = null;
    }
    this.listening = false;
  }
}

export const recognizer = new PronunciationRecognizer();
