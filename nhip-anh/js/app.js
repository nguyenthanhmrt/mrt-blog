import { CATEGORIES, CATEGORY_MAP, BUILTIN_PHRASES } from './data.js';
import {
  loadState,
  saveState,
  addStudyMinutes,
  getTodayMinutes,
  getStreak,
  todayISO,
  recordSrsReview,
  isPhraseDue,
  isPhraseMastered,
  recordSpeakingScore
} from './storage.js';
import { speech, recognizer, evaluatePronunciation } from './speech.js';

const state = loadState();
let activeTab = 'today';
let vaultFilter = 'all';
let toastTimer = null;

// Active Micro-Sprint session state
let sprint = {
  cards: [],
  idx: 0,
  step: 1,
  targetWords: [],
  bankWords: [],
  pickedIndices: [],
  minsCredit: 5,
  startTime: 0
};

// Commute Audio Player state
const commute = {
  playing: false,
  runId: 0,
  idx: 0,
  queue: [],
  mode: 'bilingual', // 'bilingual' | 'en-only'
  speed: 0.9,        // 0.75 | 0.9 | 1.0
  timerMins: 5,      // 3 | 5 | 10
  repeat: 1,         // 1 | 2
  remainingSec: 300,
  countdownId: null,
  speakingNow: false,
  waveRaf: null
};

// Speaking Coach state
const speakCoach = {
  category: 'all',
  list: [],
  idx: 0,
  lastResult: null,
  listening: false
};

// 60s Reflex Drill state
const reflex = {
  running: false,
  timeLeft: 60,
  timerId: null,
  score: 0,
  combo: 0,
  asked: 0,
  right: 0,
  current: null,
  locked: false,
  pool: [],
  mistakes: []
};

const $ = (id) => document.getElementById(id);

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getAllPhrases() {
  return [...state.customPhrases, ...BUILTIN_PHRASES];
}

function getFilteredPhrases(cat = state.selectedCategory) {
  const all = getAllPhrases();
  if (cat === 'all') return all;
  return all.filter(p => p.category === cat);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  saveState(state);
}

/* ==================== TAB NAVIGATION ==================== */
function switchTab(tab) {
  if (tab !== 'commute' && commute.playing) {
    stopCommute();
  }
  if (tab !== 'speak' && speakCoach.listening) {
    stopSpeakingCapture();
  }
  if (tab !== 'reflex' && reflex.running) {
    stopReflexTimer();
  }
  activeTab = tab;

  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = $(`view-${tab}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });

  if (tab === 'today') renderToday();
  if (tab === 'speak') renderSpeakView();
  if (tab === 'commute') renderCommuteView();
  if (tab === 'reflex') renderReflexIntro();
  if (tab === 'vault') renderVault();
}

/* ==================== TODAY VIEW ==================== */
function renderToday() {
  const todayMins = getTodayMinutes(state);
  const goal = state.dailyGoalMins;
  const streak = getStreak(state);

  $('streak-count').textContent = streak;
  $('daily-mins-text').textContent = `${todayMins}p`;

  const pct = Math.min(1, todayMins / goal);
  const circumference = 138.23;
  $('daily-ring-fill').style.strokeDashoffset = String(circumference * (1 - pct));

  if (todayMins >= goal) {
    $('daily-headline').textContent = `Đã hoàn thành mục tiêu ${goal} phút hôm nay`;
    $('daily-desc').textContent = 'Giữ nhịp rất tốt. Bạn có thể nghe rảnh tay thêm nếu muốn.';
  } else {
    const left = Math.max(1, goal - todayMins);
    $('daily-headline').textContent = `Còn ${left} phút nữa đạt mục tiêu hôm nay`;
    $('daily-desc').textContent = 'Một phiên ngắn giữa giờ là đủ duy trì chuỗi học.';
  }

  // Due SRS cards
  const dueCards = getAllPhrases().filter(p => isPhraseDue(state, p.id));
  const dueBanner = $('due-banner');
  if (dueCards.length > 0) {
    dueBanner.classList.remove('hidden');
    $('due-banner-title').textContent = `Có ${dueCards.length} mẫu câu đến lịch ôn`;
  } else {
    dueBanner.classList.add('hidden');
  }

  // Time segmented buttons
  document.querySelectorAll('.seg-btn').forEach(btn => {
    const m = Number(btn.dataset.mins);
    const active = m === state.selectedMins;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-checked', String(active));
  });

  const countForMins = state.selectedMins === 2 ? 3 : state.selectedMins === 5 ? 5 : 8;
  $('slot-hint').textContent = `${countForMins} mẫu câu · nghe + ghép`;
  $('btn-start-label').textContent = `Bắt đầu phiên ${state.selectedMins} phút`;

  // Category chips
  const chipWrap = $('category-chips');
  chipWrap.innerHTML = '';
  CATEGORIES.forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip${state.selectedCategory === c.id ? ' active' : ''}`;
    btn.textContent = c.label;
    btn.addEventListener('click', () => {
      state.selectedCategory = c.id;
      saveState(state);
      renderToday();
    });
    chipWrap.appendChild(btn);
  });

  // Preview card
  const pool = getFilteredPhrases(state.selectedCategory);
  const sample = pool[0] || BUILTIN_PHRASES[0];
  $('preview-cat').textContent = CATEGORY_MAP[sample.category] || 'Thực chiến';
  $('preview-en').textContent = `"${sample.en}"`;
  $('preview-vi').textContent = sample.vi;

  // Mastered count + 7-day rhythm chart
  const all = getAllPhrases();
  const mastered = all.filter(p => isPhraseMastered(state, p.id)).length;
  $('mastered-summary').textContent = `${mastered}/${all.length} câu đã thuộc`;

  const weekWrap = $('week-bars');
  weekWrap.innerHTML = '';
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  for (let offset = -6; offset <= 0; offset++) {
    const iso = todayISO(offset);
    const mins = state.history[iso] || 0;
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const label = offset === 0 ? 'Nay' : dayNames[d.getDay()];
    const hPct = mins === 0 ? 6 : Math.min(100, Math.max(20, Math.round((mins / 10) * 100)));

    const col = document.createElement('div');
    col.className = `day-col${offset === 0 ? ' today' : ''}${mins >= goal ? ' goal-met' : ''}`;
    col.title = `${label}: ${mins} phút`;
    col.innerHTML = `
      <div class="day-bar-track">
        <div class="day-bar-fill" style="height:${hPct}%"></div>
      </div>
      <span class="day-label">${label}</span>
    `;
    weekWrap.appendChild(col);
  }
}

/* ==================== MICRO-SPRINT OVERLAY ==================== */
function startSprint({ dueOnly = false } = {}) {
  const cardLimit = state.selectedMins === 2 ? 3 : state.selectedMins === 5 ? 5 : 8;
  let candidates = dueOnly
    ? getAllPhrases().filter(p => isPhraseDue(state, p.id))
    : getFilteredPhrases(state.selectedCategory);

  if (!candidates.length) candidates = getAllPhrases();

  // Prioritize due -> unlearned -> rest
  const due = candidates.filter(p => isPhraseDue(state, p.id));
  const fresh = candidates.filter(p => !state.srs[p.id]);
  const others = candidates.filter(p => state.srs[p.id] && !isPhraseDue(state, p.id));

  const ordered = [...shuffle(due), ...shuffle(fresh), ...shuffle(others)].slice(0, cardLimit);

  sprint = {
    cards: ordered,
    idx: 0,
    step: 1,
    targetWords: [],
    bankWords: [],
    pickedIndices: [],
    minsCredit: dueOnly ? Math.max(2, Math.min(5, ordered.length)) : state.selectedMins,
    startTime: Date.now()
  };

  $('sprint-done').classList.add('hidden');
  $('sprint-card-stage').classList.remove('hidden');
  $('sprint-overlay').classList.remove('hidden');
  renderSprintCard();
}

function closeSprint() {
  speech.stop();
  $('sprint-overlay').classList.add('hidden');
  renderToday();
  if (activeTab === 'vault') renderVault();
}

function renderSprintCard() {
  const card = sprint.cards[sprint.idx];
  const total = sprint.cards.length;
  const pct = Math.round(((sprint.idx + (sprint.step - 1) / 3) / total) * 100);
  $('sprint-bar').style.width = `${Math.max(8, pct)}%`;
  $('sprint-count-text').textContent = `${sprint.idx + 1}/${total}`;

  $('sprint-step-1').classList.toggle('hidden', sprint.step !== 1);
  $('sprint-step-2').classList.toggle('hidden', sprint.step !== 2);
  $('sprint-step-3').classList.toggle('hidden', sprint.step !== 3);

  if (sprint.step === 1) {
    $('sp-cat').textContent = CATEGORY_MAP[card.category] || 'Thực chiến';
    $('sp-en').textContent = card.en;
    $('sp-ipa').textContent = card.ipa || '';
    $('sp-vi').textContent = card.vi;
    $('sp-chunk').textContent = card.keyChunk || card.en.split(' ').slice(0, 3).join(' ');
    $('sp-chunk-vi').textContent = card.chunkVi || card.vi;

    const avoidRow = $('sp-avoid-row');
    if (card.avoid) {
      avoidRow.classList.remove('hidden');
      $('sp-avoid').textContent = card.avoid;
    } else {
      avoidRow.classList.add('hidden');
    }
    $('sp-tip').textContent = card.tip || 'Đọc to thành tiếng 2 lần để quen khẩu hình.';

    const isStarred = state.starred.includes(card.id);
    $('sp-star').classList.toggle('starred', isStarred);

    // Auto-speak once smoothly
    speech.speak(card.en, { lang: 'en-US', rate: 0.94 });
  } else if (sprint.step === 2) {
    setupWordAssembly(card);
  } else if (sprint.step === 3) {
    $('sp-srs-en').textContent = card.en;
    $('sp-srs-vi').textContent = card.vi;
  }
}

function setupWordAssembly(card) {
  const chunk = (card.keyChunk || '').trim();
  const escapedChunk = chunk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = chunk ? card.en.match(new RegExp(escapedChunk, 'i')) : null;

  let targetText = match ? match[0] : card.en.split(' ').slice(0, 3).join(' ');
  const targetWords = targetText.split(/\s+/).filter(Boolean);
  const fillerPool = ['back', 'quickly', 'really', 'over', 'time', 'about', 'for', 'just', 'make']
    .filter(w => !targetWords.map(t => t.toLowerCase()).includes(w));
  const distractors = shuffle(fillerPool).slice(0, Math.min(2, Math.max(1, 5 - targetWords.length)));

  sprint.targetWords = targetWords;
  sprint.bankWords = shuffle([...targetWords, ...distractors]);
  sprint.pickedIndices = [];
  sprint.matchRegex = match ? new RegExp(escapedChunk, 'i') : null;

  $('sp-quiz-vi').textContent = card.vi;
  $('sp-quiz-feedback').classList.add('hidden');
  $('btn-sp-check-words').textContent = 'Kiểm tra';
  $('btn-sp-check-words').dataset.checked = 'false';

  renderWordAssemblyUI(card);
}

function renderWordAssemblyUI(card) {
  const slotsBox = $('sp-sentence-slots');
  const pickedWords = sprint.pickedIndices.map(i => sprint.bankWords[i]);

  const slotsHtml = sprint.targetWords.map((_, idx) => {
    const word = pickedWords[idx];
    return `<span class="blank-slot${word ? ' filled' : ''}" data-slot="${idx}">${word ? escHtml(word) : '___'}</span>`;
  }).join(' ');

  if (sprint.matchRegex) {
    slotsBox.innerHTML = escHtml(card.en).replace(sprint.matchRegex, slotsHtml);
  } else {
    slotsBox.innerHTML = `${slotsHtml} …`;
  }

  // Allow tapping a filled slot to remove it
  slotsBox.querySelectorAll('.blank-slot.filled').forEach(el => {
    el.addEventListener('click', () => {
      const slotIdx = Number(el.dataset.slot);
      sprint.pickedIndices.splice(slotIdx, 1);
      speech.tone('tap');
      renderWordAssemblyUI(card);
    });
  });

  const bank = $('sp-word-bank');
  bank.innerHTML = '';
  sprint.bankWords.forEach((word, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `word-chip${sprint.pickedIndices.includes(i) ? ' used' : ''}`;
    btn.textContent = word;
    btn.addEventListener('click', () => {
      if (sprint.pickedIndices.length >= sprint.targetWords.length) return;
      sprint.pickedIndices.push(i);
      speech.tone('tap');
      renderWordAssemblyUI(card);
    });
    bank.appendChild(btn);
  });
}

function checkWordAssembly() {
  const btn = $('btn-sp-check-words');
  if (btn.dataset.checked === 'true') {
    sprint.step = 3;
    renderSprintCard();
    return;
  }

  const picked = sprint.pickedIndices.map(i => sprint.bankWords[i]);
  const fb = $('sp-quiz-feedback');
  fb.classList.remove('hidden', 'ok', 'err');

  if (picked.length < sprint.targetWords.length) {
    fb.classList.add('err');
    fb.textContent = 'Bạn chọn đủ các ô trống trước khi kiểm tra nhé.';
    return;
  }

  const isCorrect = picked.join(' ').toLowerCase() === sprint.targetWords.join(' ').toLowerCase();
  const card = sprint.cards[sprint.idx];

  if (isCorrect) {
    speech.tone('ok');
    fb.classList.add('ok');
    fb.textContent = `Chuẩn xác! "${card.en}"`;
    speech.speak(card.en, { lang: 'en-US', rate: 0.95 });
  } else {
    speech.tone('err');
    fb.classList.add('err');
    fb.textContent = `Đáp án đúng: "${sprint.targetWords.join(' ')}"`;
  }

  btn.dataset.checked = 'true';
  btn.textContent = 'Tiếp tục';
}

function rateCurrentCard(quality) {
  const card = sprint.cards[sprint.idx];
  recordSrsReview(state, card.id, quality);
  speech.tone('tap');

  if (sprint.idx + 1 < sprint.cards.length) {
    sprint.idx += 1;
    sprint.step = 1;
    renderSprintCard();
  } else {
    // Finish sprint!
    speech.stop();
    speech.tone('done');
    addStudyMinutes(state, sprint.minsCredit);
    const elapsedSec = Math.max(25, Math.round((Date.now() - sprint.startTime) / 1000));
    const minStr = elapsedSec < 60 ? `${elapsedSec} giây` : `${Math.round(elapsedSec / 60)} phút`;

    $('sprint-bar').style.width = '100%';
    $('sprint-card-stage').classList.add('hidden');
    $('sprint-done').classList.remove('hidden');
    $('sprint-done-sub').textContent = `Bạn vừa nạp xong ${sprint.cards.length} mẫu câu thực chiến trong ${minStr}.`;
    $('done-cards').textContent = `${sprint.cards.length} câu`;
    $('done-mins').textContent = `+${sprint.minsCredit} phút`;
  }
}

/* ==================== SPEAKING & PRONUNCIATION COACH ==================== */
function openSpeakForPhrase(phrase) {
  speakCoach.category = phrase.category || 'all';
  speakCoach.list = getFilteredPhrases(speakCoach.category);
  const foundIdx = speakCoach.list.findIndex(p => p.id === phrase.id);
  speakCoach.idx = foundIdx >= 0 ? foundIdx : 0;
  speakCoach.lastResult = null;
  switchTab('speak');
}

function renderSpeakView() {
  if (!speakCoach.list.length) {
    speakCoach.category = state.selectedCategory || 'all';
    speakCoach.list = getFilteredPhrases(speakCoach.category);
    if (!speakCoach.list.length) speakCoach.list = getAllPhrases();
    speakCoach.idx = 0;
  }

  // Category chips
  const chipWrap = $('speak-category-chips');
  chipWrap.innerHTML = '';
  CATEGORIES.forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip${speakCoach.category === c.id ? ' active' : ''}`;
    btn.textContent = c.label;
    btn.addEventListener('click', () => {
      stopSpeakingCapture();
      speakCoach.category = c.id;
      speakCoach.list = getFilteredPhrases(c.id);
      if (!speakCoach.list.length) speakCoach.list = getAllPhrases();
      speakCoach.idx = 0;
      speakCoach.lastResult = null;
      renderSpeakView();
    });
    chipWrap.appendChild(btn);
  });

  const item = speakCoach.list[speakCoach.idx] || BUILTIN_PHRASES[0];
  $('speak-cat-tag').textContent = CATEGORY_MAP[item.category] || 'Thực chiến';
  $('speak-counter').textContent = `${speakCoach.idx + 1} / ${speakCoach.list.length}`;
  $('speak-ipa').textContent = item.ipa || '';
  $('speak-vi').textContent = item.vi;

  const best = state.speakingScores[item.id];
  $('speak-best-badge').textContent = best ? `Cao nhất: ${best}%` : 'Chưa chấm';

  // Render clickable words (with graded colors if evaluated)
  const wordsWrap = $('speak-words');
  wordsWrap.innerHTML = '';
  const tokens = speakCoach.lastResult
    ? speakCoach.lastResult.words
    : item.en.trim().split(/\s+/).map(w => ({ display: w, status: '' }));

  tokens.forEach(tok => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `sp-word${tok.status ? ` ${tok.status}` : ''}`;
    btn.textContent = tok.display;
    btn.title = 'Chạm để nghe chậm từ này';
    btn.addEventListener('click', () => {
      const cleanWord = tok.display.replace(/[^a-zA-Z0-9'-]/g, '');
      if (cleanWord) speech.speak(cleanWord, { lang: 'en-US', rate: 0.72 });
    });
    wordsWrap.appendChild(btn);
  });

  // Result panel
  const resBox = $('speak-result');
  if (speakCoach.lastResult) {
    resBox.classList.remove('hidden');
    const { score, transcript, missedWords } = speakCoach.lastResult;
    const scoreEl = $('speak-score-val');
    scoreEl.textContent = `${score}%`;
    scoreEl.style.color = score >= 80 ? 'var(--teal)' : score >= 55 ? 'var(--amber)' : 'var(--danger)';

    const bar = $('speak-score-bar');
    bar.style.width = `${Math.max(4, score)}%`;
    bar.style.background = score >= 80 ? 'var(--teal)' : score >= 55 ? 'var(--amber)' : 'var(--danger)';

    $('speak-transcript').textContent = transcript;
    if (score >= 88) {
      $('speak-coach-tip').textContent = `Rất tự nhiên! Cụm "${item.keyChunk || item.en}" nghe rõ ràng, sẵn sàng dùng ngay.`;
    } else if (score >= 65) {
      $('speak-coach-tip').textContent = missedWords.length
        ? `Khá tốt rồi! Chạm để nghe lại và bật rõ hơn các từ: ${missedWords.slice(0, 3).join(', ')}.`
        : 'Khá tốt rồi! Thử đọc liền mạch hơn một chút nữa nhé.';
    } else {
      $('speak-coach-tip').textContent = missedWords.length
        ? `Hãy nghe bản 0.75x rồi đọc chậm lại các từ màu đỏ: ${missedWords.slice(0, 4).join(', ')}.`
        : 'Chưa khớp nhiều với câu mẫu. Nghe lại 0.75x rồi đọc lại từng cụm nhé.';
    }
  } else {
    resBox.classList.add('hidden');
  }

  // Open keyboard dictation helper automatically if browser lacks Web SpeechRecognition
  if (!recognizer.supported) {
    $('voice-fallback').open = true;
    $('mic-status').textContent = 'Khung này chưa mở sẵn micro web — dùng micro bàn phím ở khung dưới nhé.';
  } else if (!speakCoach.listening) {
    $('mic-status').textContent = 'Chạm micro rồi đọc to câu tiếng Anh phía trên';
  }
}

function setMicVisual(listening) {
  speakCoach.listening = listening;
  const btn = $('btn-mic-toggle');
  btn.classList.toggle('listening', listening);
  btn.querySelector('.mic-icon').classList.toggle('hidden', listening);
  btn.querySelector('.stop-icon').classList.toggle('hidden', !listening);
}

function stopSpeakingCapture() {
  recognizer.stop();
  setMicVisual(false);
}

function applyPronunciationTranscript(transcript) {
  const clean = String(transcript || '').trim();
  if (!clean) return;
  const item = speakCoach.list[speakCoach.idx] || BUILTIN_PHRASES[0];
  const evalRes = evaluatePronunciation(item.en, clean);

  speakCoach.lastResult = { ...evalRes, transcript: clean };
  recordSpeakingScore(state, item.id, evalRes.score);
  if (evalRes.score >= 70) {
    speech.tone('ok');
    // Every 3 good spoken attempts adds 1 minute to daily goal
    if (state.spokenCount % 3 === 0) {
      addStudyMinutes(state, 1);
      showToast('Tốt lắm! +1 phút vào mục tiêu hôm nay');
    }
  } else {
    speech.tone('err');
  }
  renderSpeakView();
}

function toggleSpeakingCapture() {
  if (speakCoach.listening) {
    stopSpeakingCapture();
    $('mic-status').textContent = 'Đang chấm điểm...';
    return;
  }

  speech.stop();
  if (!recognizer.supported) {
    $('voice-fallback').open = true;
    $('inp-manual-speech').focus();
    showToast('Dùng micro trên bàn phím Gboard ở ô dưới để đọc nhé');
    return;
  }

  setMicVisual(true);
  $('mic-status').textContent = 'Đang nghe... Hãy đọc câu tiếng Anh';

  const started = recognizer.start({
    onInterim: (txt) => {
      $('mic-status').textContent = txt ? `Đang nghe: "${txt}"` : 'Đang nghe...';
    },
    onFinal: (txt) => {
      applyPronunciationTranscript(txt);
    },
    onError: (_code, msg) => {
      setMicVisual(false);
      $('mic-status').textContent = msg;
      $('voice-fallback').open = true;
    },
    onEnd: (txt) => {
      setMicVisual(false);
      if (!txt && !speakCoach.lastResult) {
        $('mic-status').textContent = 'Chạm micro để thử đọc lại';
      }
    }
  });

  if (!started) {
    setMicVisual(false);
    $('voice-fallback').open = true;
  }
}

/* ==================== COMMUTE HANDS-FREE AUDIO ==================== */
function renderCommuteView(customQueue = null) {
  if (customQueue && customQueue.length) {
    commute.queue = customQueue;
    commute.idx = 0;
  } else if (!commute.queue.length) {
    commute.queue = getFilteredPhrases(state.selectedCategory);
    if (!commute.queue.length) commute.queue = BUILTIN_PHRASES;
    commute.idx = 0;
  }

  $('commute-cat-label').textContent = CATEGORY_MAP[state.selectedCategory] || 'Tất cả';
  updateCommuteLabels();
  renderCommuteActiveCard();
  renderCommuteQueue();
  drawWaveIdle();
}

function updateCommuteLabels() {
  $('btn-commute-mode').textContent = commute.mode === 'bilingual' ? 'Anh → Việt → Anh' : 'Chỉ tiếng Anh';
  $('btn-commute-speed').textContent = commute.speed === 0.75 ? '0.75x chậm' : commute.speed === 0.9 ? '0.9x rõ chữ' : '1.0x tự nhiên';
  $('btn-commute-timer').textContent = `${commute.timerMins} phút`;
  $('btn-commute-repeat').textContent = `${commute.repeat} lần`;

  const m = String(Math.floor(commute.remainingSec / 60)).padStart(2, '0');
  const s = String(commute.remainingSec % 60).padStart(2, '0');
  $('commute-timer-display').textContent = `${m}:${s}`;
}

function renderCommuteActiveCard() {
  const item = commute.queue[commute.idx] || BUILTIN_PHRASES[0];
  $('commute-counter').textContent = `${commute.idx + 1} / ${commute.queue.length}`;
  $('commute-en').textContent = item.en;
  $('commute-ipa').textContent = item.ipa || '';
  $('commute-vi').textContent = item.vi;
}

function renderCommuteQueue() {
  const wrap = $('commute-queue');
  wrap.innerHTML = '';
  commute.queue.forEach((item, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `queue-item${i === commute.idx ? ' playing' : ''}`;
    btn.innerHTML = `
      <div>
        <span class="queue-item-en">${escHtml(item.en)}</span>
        <span class="queue-item-vi">${escHtml(item.vi)}</span>
      </div>
    `;
    btn.addEventListener('click', () => {
      commute.idx = i;
      renderCommuteActiveCard();
      renderCommuteQueue();
      if (commute.playing) {
        startCommuteLoop();
      } else {
        speech.speak(item.en, { lang: 'en-US', rate: commute.speed });
      }
    });
    wrap.appendChild(btn);
  });
}

function setCommutePlayUI(isPlaying) {
  const playBtn = $('btn-commute-play');
  playBtn.querySelector('.play-icon').classList.toggle('hidden', isPlaying);
  playBtn.querySelector('.pause-icon').classList.toggle('hidden', !isPlaying);
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function startCommuteLoop() {
  commute.playing = true;
  commute.runId += 1;
  const myRun = commute.runId;
  setCommutePlayUI(true);
  startWaveAnim();

  if (!commute.countdownId) {
    commute.countdownId = setInterval(() => {
      if (!commute.playing) return;
      commute.remainingSec -= 1;
      updateCommuteLabels();
      if (commute.remainingSec <= 0) {
        addStudyMinutes(state, commute.timerMins);
        stopCommute();
        showToast(`Đã hết ${commute.timerMins} phút nghe rảnh tay (+${commute.timerMins} phút)`);
      }
    }, 1000);
  }

  while (commute.playing && commute.runId === myRun) {
    const item = commute.queue[commute.idx];
    if (!item) break;

    renderCommuteActiveCard();
    renderCommuteQueue();

    for (let r = 0; r < commute.repeat; r++) {
      if (!commute.playing || commute.runId !== myRun) return;

      // Phase 1: English
      $('commute-phase-pill').textContent = 'Đang đọc tiếng Anh';
      commute.speakingNow = true;
      const res1 = await speech.speak(item.en, { lang: 'en-US', rate: commute.speed });
      commute.speakingNow = false;
      if (!res1.usedTts) $('tts-notice').classList.remove('hidden');
      if (!commute.playing || commute.runId !== myRun) return;

      await sleep(550);
      if (!commute.playing || commute.runId !== myRun) return;

      // Phase 2: Vietnamese (if bilingual)
      if (commute.mode === 'bilingual') {
        $('commute-phase-pill').textContent = 'Nghĩa tiếng Việt';
        commute.speakingNow = true;
        await speech.speak(item.vi, { lang: 'vi-VN', rate: 1.0 });
        commute.speakingNow = false;
        if (!commute.playing || commute.runId !== myRun) return;

        await sleep(450);
        if (!commute.playing || commute.runId !== myRun) return;

        // Phase 3: Clear English repeat for shadowing
        $('commute-phase-pill').textContent = 'Lặp lại để nhẩm theo';
        commute.speakingNow = true;
        await speech.speak(item.en, { lang: 'en-US', rate: Math.max(0.75, commute.speed - 0.1) });
        commute.speakingNow = false;
        if (!commute.playing || commute.runId !== myRun) return;
      }

      // Shadowing pause
      $('commute-phase-pill').textContent = 'Nhẩm lại trong 2 giây...';
      await sleep(1800);
    }

    if (!commute.playing || commute.runId !== myRun) return;
    speech.tone('tap');
    commute.idx = (commute.idx + 1) % commute.queue.length;
  }
}

function stopCommute() {
  commute.playing = false;
  commute.speakingNow = false;
  commute.runId += 1;
  speech.stop();
  clearInterval(commute.countdownId);
  commute.countdownId = null;
  cancelAnimationFrame(commute.waveRaf);
  setCommutePlayUI(false);
  $('commute-phase-pill').textContent = 'Đã tạm dừng';
  drawWaveIdle();
}

function drawWaveIdle() {
  const canvas = $('wave-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const bars = 28;
  const gap = w / bars;
  const style = getComputedStyle(document.documentElement);
  ctx.fillStyle = style.getPropertyValue('--border-strong').trim() || '#CBD3E1';

  for (let i = 0; i < bars; i++) {
    const bh = 6;
    const x = i * gap + gap * 0.25;
    const y = (h - bh) / 2;
    const bw = gap * 0.5;
    if (ctx.roundRect) {
      ctx.beginPath();
      ctx.roundRect(x, y, bw, bh, 3);
      ctx.fill();
    } else {
      ctx.fillRect(x, y, bw, bh);
    }
  }
}

function startWaveAnim() {
  const canvas = $('wave-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const bars = 28;
  const gap = w / bars;

  const tick = (t) => {
    if (!commute.playing) return;
    ctx.clearRect(0, 0, w, h);
    const style = getComputedStyle(document.documentElement);
    ctx.fillStyle = commute.speakingNow
      ? (style.getPropertyValue('--teal').trim() || '#0D9488')
      : (style.getPropertyValue('--accent').trim() || '#0F4C81');

    for (let i = 0; i < bars; i++) {
      const amp = commute.speakingNow ? 0.85 : 0.28;
      const wave = (Math.sin(t * 0.008 + i * 0.55) + 1) * 0.5;
      const bh = Math.max(5, Math.round(6 + wave * (h - 10) * amp));
      const x = i * gap + gap * 0.25;
      const y = (h - bh) / 2;
      const bw = gap * 0.5;
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, 3);
        ctx.fill();
      } else {
        ctx.fillRect(x, y, bw, bh);
      }
    }
    commute.waveRaf = requestAnimationFrame(tick);
  };
  commute.waveRaf = requestAnimationFrame(tick);
}

/* ==================== 60s REFLEX DRILL ==================== */
function renderReflexIntro() {
  $('reflex-intro').classList.remove('hidden');
  $('reflex-game').classList.add('hidden');
  $('reflex-summary').classList.add('hidden');

  $('reflex-best').textContent = `${state.reflexBest} điểm`;
  $('reflex-acc').textContent = state.reflexTotalAsked > 0
    ? `${Math.round((state.reflexTotalRight / state.reflexTotalAsked) * 100)}%`
    : '—';
}

function startReflexGame() {
  reflex.running = true;
  reflex.timeLeft = 60;
  reflex.score = 0;
  reflex.combo = 0;
  reflex.asked = 0;
  reflex.right = 0;
  reflex.mistakes = [];
  reflex.pool = shuffle(BUILTIN_PHRASES);

  $('reflex-intro').classList.add('hidden');
  $('reflex-summary').classList.add('hidden');
  $('reflex-game').classList.remove('hidden');

  updateReflexHud();
  nextReflexQuestion();

  stopReflexTimer();
  reflex.timerId = setInterval(() => {
    reflex.timeLeft -= 1;
    updateReflexHud();
    if (reflex.timeLeft <= 0) {
      finishReflexGame();
    }
  }, 1000);
}

function stopReflexTimer() {
  clearInterval(reflex.timerId);
  reflex.timerId = null;
  reflex.running = false;
}

function updateReflexHud() {
  $('reflex-time').textContent = Math.max(0, reflex.timeLeft);
  $('reflex-score').textContent = reflex.score;
  const comboEl = $('reflex-combo');
  comboEl.textContent = `Chuỗi x${reflex.combo}`;
  comboEl.classList.toggle('hot', reflex.combo >= 3);
  $('reflex-bar').style.width = `${Math.max(0, (reflex.timeLeft / 60) * 100)}%`;
}

function nextReflexQuestion() {
  if (!reflex.pool.length) reflex.pool = shuffle(BUILTIN_PHRASES);
  const q = reflex.pool.pop();
  reflex.current = q;
  reflex.locked = false;

  $('reflex-cat').textContent = CATEGORY_MAP[q.category] || 'Tình huống';
  $('reflex-prompt').textContent = q.scenario;
  $('reflex-feedback').classList.add('hidden');

  const opts = shuffle([
    { text: q.en, ok: true },
    ...q.distractors.map(d => ({ text: d, ok: false }))
  ]);

  const container = $('reflex-options');
  container.innerHTML = '';
  opts.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'reflex-opt';
    btn.textContent = opt.text;
    btn.addEventListener('click', () => handleReflexPick(btn, opt, opts));
    container.appendChild(btn);
  });
}

function handleReflexPick(btn, opt) {
  if (reflex.locked) return;
  reflex.locked = true;
  reflex.asked += 1;
  state.reflexTotalAsked += 1;

  const q = reflex.current;
  const allBtns = Array.from($('reflex-options').querySelectorAll('.reflex-opt'));
  allBtns.forEach(b => {
    if (b.textContent === q.en) b.classList.add('correct');
  });

  const fb = $('reflex-feedback');
  fb.classList.remove('hidden');

  if (opt.ok) {
    reflex.right += 1;
    state.reflexTotalRight += 1;
    reflex.combo += 1;
    reflex.score += 10 + Math.min(15, reflex.combo * 2);
    speech.tone('ok');
    $('reflex-feedback-text').textContent = `Chuẩn tự nhiên! Cụm khóa: "${q.keyChunk}" (${q.chunkVi}).`;
    speech.speak(q.en, { lang: 'en-US', rate: 1.0 });
  } else {
    btn.classList.add('wrong');
    reflex.combo = 0;
    reflex.mistakes.push(q);
    speech.tone('err');
    $('reflex-feedback-text').textContent = `Câu tự nhiên hơn: "${q.en}"`;
  }

  updateReflexHud();
  saveState(state);
}

function finishReflexGame() {
  stopReflexTimer();
  speech.tone('done');
  addStudyMinutes(state, 1);

  if (reflex.score > state.reflexBest) {
    state.reflexBest = reflex.score;
    saveState(state);
  }

  $('reflex-game').classList.add('hidden');
  $('reflex-summary').classList.remove('hidden');
  $('reflex-final-score').textContent = `${reflex.score} điểm`;
  $('reflex-final-detail').textContent = `Bạn phản xạ đúng ${reflex.right}/${reflex.asked} tình huống (+1 phút vào mục tiêu hôm nay).`;

  const mWrap = $('reflex-mistakes-wrap');
  const mList = $('reflex-mistakes-list');
  mList.innerHTML = '';

  if (reflex.mistakes.length > 0) {
    mWrap.classList.remove('hidden');
    reflex.mistakes.slice(0, 5).forEach(m => {
      const div = document.createElement('div');
      div.className = 'mistake-item';
      div.innerHTML = `<strong>${m.en}</strong><span>${m.vi}</span>`;
      mList.appendChild(div);
    });
  } else {
    mWrap.classList.add('hidden');
  }
}

/* ==================== VAULT / SRS VIEW ==================== */
function renderVault() {
  const query = ($('vault-search').value || '').trim().toLowerCase();
  const all = getAllPhrases();
  const dueCount = all.filter(p => isPhraseDue(state, p.id)).length;
  $('vault-subtitle').textContent = `${all.length} mẫu câu · ${dueCount} cần ôn hôm nay`;

  let list = all;
  if (vaultFilter === 'due') {
    list = list.filter(p => isPhraseDue(state, p.id));
  } else if (vaultFilter === 'saved') {
    list = list.filter(p => state.starred.includes(p.id));
  } else if (vaultFilter === 'custom') {
    list = list.filter(p => p.isCustom);
  }

  if (query) {
    list = list.filter(p =>
      p.en.toLowerCase().includes(query) ||
      p.vi.toLowerCase().includes(query) ||
      (p.keyChunk || '').toLowerCase().includes(query)
    );
  }

  const wrap = $('vault-list');
  wrap.innerHTML = '';

  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state">Chưa có mẫu câu nào trong mục này. Bạn có thể bấm "+ Thêm câu" để lưu cụm gặp trong công việc.</div>`;
    return;
  }

  list.forEach(item => {
    const srs = state.srs[item.id];
    let srsTag = `<span class="srs-tag new">Chưa học</span>`;
    if (srs) {
      if (isPhraseDue(state, item.id)) {
        srsTag = `<span class="srs-tag due">Đến lịch ôn</span>`;
      } else {
        srsTag = `<span class="srs-tag good">Ôn sau ${srs.interval} ngày</span>`;
      }
    }

    const starred = state.starred.includes(item.id);
    const card = document.createElement('article');
    card.className = 'vault-card';
    card.innerHTML = `
      <div class="vault-top">
        <div>
          <p class="vault-en">${escHtml(item.en)}</p>
          <p class="vault-vi">${escHtml(item.vi)}</p>
        </div>
        <div class="vault-actions">
          <button type="button" class="vault-icon-btn btn-speak" aria-label="Nghe câu này">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          </button>
          <button type="button" class="vault-icon-btn btn-mic-jump" aria-label="Luyện nói câu này">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/></svg>
          </button>
          <button type="button" class="vault-icon-btn btn-star${starred ? ' starred' : ''}" aria-label="Lưu dấu sao">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="${starred ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </button>
          ${item.isCustom ? `
          <button type="button" class="vault-icon-btn btn-del" aria-label="Xóa câu tự tạo">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
          </button>` : ''}
        </div>
      </div>
      <div class="vault-foot">
        <span>${escHtml(CATEGORY_MAP[item.category] || 'Thực chiến')}${item.keyChunk ? ` · ${escHtml(item.keyChunk)}` : ''}</span>
        ${srsTag}
      </div>
    `;

    card.querySelector('.btn-speak').addEventListener('click', () => {
      speech.speak(item.en, { lang: 'en-US', rate: 0.92 });
    });

    card.querySelector('.btn-mic-jump').addEventListener('click', () => {
      openSpeakForPhrase(item);
    });

    card.querySelector('.btn-star').addEventListener('click', () => {
      toggleStar(item.id);
      renderVault();
    });

    const delBtn = card.querySelector('.btn-del');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        state.customPhrases = state.customPhrases.filter(p => p.id !== item.id);
        state.starred = state.starred.filter(id => id !== item.id);
        delete state.srs[item.id];
        saveState(state);
        renderVault();
        showToast('Đã xóa mẫu câu tự tạo');
      });
    }

    wrap.appendChild(card);
  });
}

function toggleStar(phraseId) {
  if (state.starred.includes(phraseId)) {
    state.starred = state.starred.filter(id => id !== phraseId);
    showToast('Đã bỏ lưu khỏi mục Đã lưu');
  } else {
    state.starred.push(phraseId);
    showToast('Đã lưu vào Sổ tay');
  }
  saveState(state);
}

/* ==================== EVENT WIRING ==================== */
function bindEvents() {
  // Theme toggle
  $('theme-toggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    if (activeTab === 'commute' && !commute.playing) drawWaveIdle();
  });

  // Bottom navigation
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Today controls
  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedMins = Number(btn.dataset.mins);
      saveState(state);
      renderToday();
    });
  });

  $('btn-start-sprint').addEventListener('click', () => startSprint({ dueOnly: false }));
  $('due-banner').addEventListener('click', () => startSprint({ dueOnly: true }));
  $('btn-jump-speak').addEventListener('click', () => {
    speakCoach.category = state.selectedCategory || 'all';
    speakCoach.list = getFilteredPhrases(speakCoach.category);
    speakCoach.idx = 0;
    speakCoach.lastResult = null;
    switchTab('speak');
  });
  $('btn-jump-commute').addEventListener('click', () => {
    commute.queue = getFilteredPhrases(state.selectedCategory);
    commute.idx = 0;
    switchTab('commute');
  });
  $('btn-jump-reflex').addEventListener('click', () => switchTab('reflex'));

  // Speaking Coach controls
  $('btn-speak-listen').addEventListener('click', () => {
    const item = speakCoach.list[speakCoach.idx] || BUILTIN_PHRASES[0];
    speech.speak(item.en, { lang: 'en-US', rate: 0.94 });
  });
  $('btn-speak-slow').addEventListener('click', () => {
    const item = speakCoach.list[speakCoach.idx] || BUILTIN_PHRASES[0];
    speech.speak(item.en, { lang: 'en-US', rate: 0.72 });
  });
  $('btn-mic-toggle').addEventListener('click', toggleSpeakingCapture);
  $('btn-speak-prev').addEventListener('click', () => {
    stopSpeakingCapture();
    speakCoach.idx = (speakCoach.idx - 1 + speakCoach.list.length) % speakCoach.list.length;
    speakCoach.lastResult = null;
    renderSpeakView();
  });
  $('btn-speak-next').addEventListener('click', () => {
    stopSpeakingCapture();
    speakCoach.idx = (speakCoach.idx + 1) % speakCoach.list.length;
    speakCoach.lastResult = null;
    renderSpeakView();
  });
  $('btn-manual-score').addEventListener('click', () => {
    const val = $('inp-manual-speech').value.trim();
    if (!val) {
      showToast('Hãy nói qua micro bàn phím hoặc nhập câu trước');
      return;
    }
    applyPronunciationTranscript(val);
    $('inp-manual-speech').value = '';
  });
  $('inp-manual-speech').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      $('btn-manual-score').click();
    }
  });

  // Sprint controls
  $('btn-sprint-close').addEventListener('click', closeSprint);
  $('btn-done-close').addEventListener('click', closeSprint);
  $('btn-done-commute').addEventListener('click', () => {
    const cards = [...sprint.cards];
    closeSprint();
    switchTab('commute');
    renderCommuteView(cards);
    startCommuteLoop();
  });

  $('sp-star').addEventListener('click', () => {
    const card = sprint.cards[sprint.idx];
    toggleStar(card.id);
    $('sp-star').classList.toggle('starred', state.starred.includes(card.id));
  });

  $('btn-sp-speak').addEventListener('click', () => {
    const card = sprint.cards[sprint.idx];
    speech.speak(card.en, { lang: 'en-US', rate: 0.95 });
  });

  $('btn-sp-slow').addEventListener('click', () => {
    const card = sprint.cards[sprint.idx];
    speech.speak(card.en, { lang: 'en-US', rate: 0.72 });
  });

  $('btn-sp-practice-mic').addEventListener('click', () => {
    const card = sprint.cards[sprint.idx];
    closeSprint();
    openSpeakForPhrase(card);
  });

  $('btn-to-step-2').addEventListener('click', () => {
    speech.stop();
    sprint.step = 2;
    renderSprintCard();
  });

  $('btn-sp-reset-words').addEventListener('click', () => {
    sprint.pickedIndices = [];
    $('sp-quiz-feedback').classList.add('hidden');
    $('btn-sp-check-words').dataset.checked = 'false';
    $('btn-sp-check-words').textContent = 'Kiểm tra';
    renderWordAssemblyUI(sprint.cards[sprint.idx]);
  });

  $('btn-sp-check-words').addEventListener('click', checkWordAssembly);

  document.querySelectorAll('.srs-btn').forEach(btn => {
    btn.addEventListener('click', () => rateCurrentCard(Number(btn.dataset.quality)));
  });

  // Commute controls
  $('btn-commute-play').addEventListener('click', () => {
    if (commute.playing) {
      stopCommute();
    } else {
      if (commute.remainingSec <= 0) commute.remainingSec = commute.timerMins * 60;
      startCommuteLoop();
    }
  });

  $('btn-commute-prev').addEventListener('click', () => {
    commute.idx = (commute.idx - 1 + commute.queue.length) % commute.queue.length;
    renderCommuteActiveCard();
    renderCommuteQueue();
    if (commute.playing) startCommuteLoop();
  });

  $('btn-commute-next').addEventListener('click', () => {
    commute.idx = (commute.idx + 1) % commute.queue.length;
    renderCommuteActiveCard();
    renderCommuteQueue();
    if (commute.playing) startCommuteLoop();
  });

  $('btn-commute-mode').addEventListener('click', () => {
    commute.mode = commute.mode === 'bilingual' ? 'en-only' : 'bilingual';
    updateCommuteLabels();
  });

  $('btn-commute-speed').addEventListener('click', () => {
    const order = [0.75, 0.9, 1.0];
    commute.speed = order[(order.indexOf(commute.speed) + 1) % order.length];
    updateCommuteLabels();
  });

  $('btn-commute-timer').addEventListener('click', () => {
    const order = [3, 5, 10];
    commute.timerMins = order[(order.indexOf(commute.timerMins) + 1) % order.length];
    commute.remainingSec = commute.timerMins * 60;
    updateCommuteLabels();
  });

  $('btn-commute-repeat').addEventListener('click', () => {
    commute.repeat = commute.repeat === 1 ? 2 : 1;
    updateCommuteLabels();
  });

  // Reflex controls
  $('btn-reflex-start').addEventListener('click', startReflexGame);
  $('btn-reflex-retry').addEventListener('click', startReflexGame);
  $('btn-reflex-next').addEventListener('click', nextReflexQuestion);
  $('btn-reflex-home').addEventListener('click', () => switchTab('today'));

  // Vault controls
  $('vault-search').addEventListener('input', renderVault);
  document.querySelectorAll('#vault-filters .ftab').forEach(btn => {
    btn.addEventListener('click', () => {
      vaultFilter = btn.dataset.filter;
      document.querySelectorAll('#vault-filters .ftab').forEach(b => b.classList.toggle('active', b === btn));
      renderVault();
    });
  });

  // Add custom phrase modal
  const openModal = () => {
    $('add-modal').classList.remove('hidden');
    $('inp-en').focus();
  };
  const closeModal = () => {
    $('add-modal').classList.add('hidden');
    $('add-phrase-form').reset();
  };

  $('btn-open-add').addEventListener('click', openModal);
  $('btn-close-add').addEventListener('click', closeModal);
  $('btn-cancel-add').addEventListener('click', closeModal);
  $('add-modal').addEventListener('click', (e) => {
    if (e.target === $('add-modal')) closeModal();
  });

  $('add-phrase-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const en = $('inp-en').value.trim();
    const vi = $('inp-vi').value.trim();
    const chunk = $('inp-chunk').value.trim();
    const cat = $('inp-cat').value;
    const tip = $('inp-tip').value.trim();

    if (!en || !vi) return;

    const newItem = {
      id: `custom_${Date.now()}`,
      category: cat,
      en,
      ipa: '',
      vi,
      keyChunk: chunk || en.split(/\s+/).slice(0, 3).join(' '),
      chunkVi: vi,
      avoid: '',
      tip: tip || 'Mẫu câu thực tế bạn tự thêm từ công việc hằng ngày.',
      scenario: vi,
      distractors: [
        "I will try to explain this later.",
        "Could you help me check this message?",
        "Let's discuss this topic again soon."
      ],
      isCustom: true
    };

    state.customPhrases.unshift(newItem);
    saveState(state);
    closeModal();
    renderVault();
    showToast('Đã lưu mẫu câu vào Sổ tay');
  });

  // Keyboard Escape closes overlays/modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('add-modal').classList.contains('hidden')) closeModal();
      else if (!$('sprint-overlay').classList.contains('hidden')) closeSprint();
    }
  });
}

/* ==================== INIT ==================== */
function init() {
  // Respect system preference on first visit
  if (!localStorage.getItem('nhipanh_state_v1') && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    state.theme = 'dark';
  }
  applyTheme(state.theme);
  bindEvents();
  renderToday();
}

init();
