const STORAGE_KEY = 'nhipanh_state_v1';

export function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const DEFAULT_STATE = {
  theme: 'light',
  dailyGoalMins: 5,
  selectedMins: 5,
  selectedCategory: 'all',
  history: {},        // { 'YYYY-MM-DD': minutesNumber }
  srs: {},            // { phraseId: { reps, interval, ease, nextReview (timestamp), lastQuality } }
  starred: [],        // [phraseId]
  customPhrases: [],  // [{ id, category, en, ipa, vi, keyChunk, chunkVi, avoid, tip, scenario, distractors }]
  reflexBest: 0,
  reflexTotalRight: 0,
  reflexTotalAsked: 0,
  speakingScores: {},  // { phraseId: bestScore }
  spokenCount: 0
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      history: { ...(parsed.history || {}) },
      srs: { ...(parsed.srs || {}) },
      speakingScores: { ...(parsed.speakingScores || {}) },
      starred: Array.isArray(parsed.starred) ? parsed.starred : [],
      customPhrases: Array.isArray(parsed.customPhrases) ? parsed.customPhrases : []
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota or restricted sandbox; ignore gracefully
  }
}

export function addStudyMinutes(state, mins) {
  const key = todayISO(0);
  state.history[key] = (state.history[key] || 0) + mins;
  saveState(state);
}

export function getTodayMinutes(state) {
  return state.history[todayISO(0)] || 0;
}

export function getStreak(state) {
  let streak = 0;
  let offset = 0;
  if ((state.history[todayISO(0)] || 0) === 0) {
    offset = -1;
  }
  while (true) {
    const mins = state.history[todayISO(offset)] || 0;
    if (mins > 0) {
      streak += 1;
      offset -= 1;
    } else {
      break;
    }
  }
  return streak;
}

/**
 * Lightweight SM-2 SRS scheduler
 * quality: 1 (again), 3 (hesitant), 5 (instant)
 */
export function recordSrsReview(state, phraseId, quality) {
  const now = Date.now();
  const prev = state.srs[phraseId] || { reps: 0, interval: 0, ease: 2.5, nextReview: now };
  let { reps, interval, ease } = prev;

  if (quality <= 1) {
    reps = 0;
    interval = 0;
    ease = Math.max(1.5, ease - 0.2);
  } else if (quality === 3) {
    reps = Math.max(1, reps);
    interval = reps === 1 ? 1 : Math.max(1, Math.round(interval * 1.2));
    ease = Math.max(1.6, ease - 0.05);
  } else {
    reps += 1;
    if (reps === 1) interval = 4;
    else if (reps === 2) interval = 7;
    else interval = Math.round(interval * ease);
    ease = Math.min(2.8, ease + 0.1);
  }

  const nextReview = interval === 0
    ? now + 10 * 60 * 1000 // 10 minutes later
    : now + interval * 24 * 60 * 60 * 1000;

  state.srs[phraseId] = { reps, interval, ease, nextReview, lastQuality: quality };
  saveState(state);
  return state.srs[phraseId];
}

export function isPhraseDue(state, phraseId) {
  const entry = state.srs[phraseId];
  if (!entry) return false;
  return Date.now() >= entry.nextReview;
}

export function isPhraseMastered(state, phraseId) {
  const entry = state.srs[phraseId];
  return Boolean(entry && entry.reps >= 1 && entry.interval >= 4);
}

export function recordSpeakingScore(state, phraseId, score) {
  const prev = state.speakingScores[phraseId] || 0;
  if (score > prev) {
    state.speakingScores[phraseId] = score;
  }
  state.spokenCount = (state.spokenCount || 0) + 1;
  saveState(state);
}
