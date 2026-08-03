const STARTING_LIVES = 3;
const STORAGE_KEY = "humanOrAi_v2";
const IMAGE_RATIO = 0.65; // ~65% of rounds are images, ~35% are text

const MODES = {
  easy: { key: "easy", label: "Easy", emoji: "😊", timerSeconds: 10, hints: 1, lives: 3 },
  medium: { key: "medium", label: "Medium", emoji: "🙂", timerSeconds: 15, hints: 1, lives: 3 },
  hard: { key: "hard", label: "Hard", emoji: "😈", timerSeconds: 20, hints: 1, lives: 3 },
  insane: { key: "insane", label: "Insane", emoji: "💀", timerSeconds: 12, hints: 0, lives: 2, locked: true },
};

// Modes whose content pool is limited to items tagged hard:true.
const HARD_POOL_MODES = new Set(["hard", "insane"]);

const CATEGORY_ICONS = {
  "Product review": "🛍️",
  "Tweet": "🐦",
  "LinkedIn post": "💼",
  "Recipe intro": "🍳",
  "Text message": "💬",
  "Yelp review": "⭐",
  "Wedding toast": "🥂",
  "News blurb": "📰",
  "Blog post": "✍️",
  "Cover letter": "📄",
  "Poem": "🖋️",
  "Support reply": "🎧",
  "Motivational post": "💪",
  "Diary entry": "📔",
  "Sports recap": "🏈",
  "Weather forecast": "🌤️",
  "Apology email": "📧",
  "Instagram caption": "📸",
  "Digital artwork": "🎨",
  "Painting": "🖼️",
  "Portrait photo": "🧑",
  "Documentary photo": "📷",
  "Space photo": "🔭",
  "Voicemail transcript": "📞",
  "Group chat message": "👥",
  "Restaurant menu": "🍽️",
  "First-date bio": "❤️",
  "Error message": "⚠️",
  "Real estate listing": "🏠",
  "Resignation letter": "📤",
  "Birthday card": "🎂",
  "Museum placard": "🏛️",
  "Landlord message": "🔑",
};

// Points aren't flat +1 — they scale with mode difficulty, how fast you
// answered, and how long your current streak is, so a strong Hard-mode run
// can land in the thousands instead of capping out in the teens.
const BASE_POINTS = { easy: 100, medium: 150, hard: 250 };
const SPEED_BONUS_MAX = 100; // full bonus for answering instantly, 0 at the buzzer
const STREAK_BONUS_PER_LEVEL = 25; // grows with each consecutive correct answer
const STREAK_BONUS_CAP_LEVEL = 20; // streak bonus stops growing past this streak length

const RANKS = [
  { min: 7000, title: "Turing Test Terminator", emoji: "👑", blurb: "You are frighteningly good at this." },
  { min: 4000, title: "Bot Detector", emoji: "🤖", blurb: "Sharp eye — most people don't get this far." },
  { min: 2000, title: "Skeptic", emoji: "🧐", blurb: "Not bad. The machines got you eventually." },
  { min: 800, title: "Normal Person", emoji: "🙂", blurb: "Middle of the pack." },
  { min: 250, title: "Unc", emoji: "🧔", blurb: "The machines are winning." },
  { min: 0, title: "Gullible Grandpa", emoji: "🧓", blurb: "The machines have already won." },
];

function getRank(score) {
  return RANKS.find((r) => score >= r.min);
}

// --- Store: Volts economy, boosts, cosmetics, unlocks -----------------

const STORE_STORAGE_KEY = "humanOrAi_store_v1";
const VOLTS_PER_SCORE = 40; // 1 Volt per 40 points scored, earned at game end

const SHOP_ITEMS = {
  extraLife: { name: "Extra Life", emoji: "❤️‍🔥", cost: 200, type: "consumable",
    desc: "Start your next game with 4 lives instead of 3." },
  secondWind: { name: "Second Wind", emoji: "🌬️", cost: 350, type: "consumable",
    desc: "Revive with 1 life instead of game over (once per game)." },
  skipCard: { name: "Skip Card", emoji: "⏭️", cost: 100, type: "consumable",
    desc: "Skip a round in-game with no penalty." },
  streakShield: { name: "Streak Shield", emoji: "🛡️", cost: 150, type: "consumable",
    desc: "Your first wrong answer won't break your streak (once per game)." },
  themeMidnight: { name: "Midnight", emoji: "🌙", cost: 180, type: "cosmetic", group: "theme", value: "midnight",
    desc: "A sleek dark color palette." },
  themeMatrix: { name: "Matrix", emoji: "🟢", cost: 180, type: "cosmetic", group: "theme", value: "matrix",
    desc: "Neon green hacker vibes." },
  heartBattery: { name: "Batteries", emoji: "🔋", cost: 150, type: "cosmetic", group: "heart", value: "battery",
    desc: "Swap hearts for batteries." },
  heartRobot: { name: "Robot heads", emoji: "🤖", cost: 150, type: "cosmetic", group: "heart", value: "robot",
    desc: "Swap hearts for robot heads." },
  confettiNeon: { name: "Neon", emoji: "🎉", cost: 120, type: "cosmetic", group: "confetti", value: "neon",
    desc: "Bright neon victory confetti." },
  confettiPastel: { name: "Pastel", emoji: "🎊", cost: 120, type: "cosmetic", group: "confetti", value: "pastel",
    desc: "Soft pastel victory confetti." },
  insaneMode: { name: "Insane Mode", emoji: "💀", cost: 700, type: "unlock",
    desc: "A 4th difficulty: Hard-tier content, 2 lives, 0 hints, 12s timer." },
  contentPack2: { name: "Old Masters Pack", emoji: "🖼️", cost: 450, type: "unlock",
    desc: "Unlock 56 real Rembrandt-workshop paintings into the image pool." },
};

// Real-money Volt packs. NOTE: no payment processor is wired up — buying is
// a placeholder until this ships with something like Google Play Billing.
const VOLT_PACKS = [
  { key: "packSmall", volts: 500, price: "$0.99", emoji: "⚡" },
  { key: "packMedium", volts: 1200, price: "$1.99", emoji: "⚡⚡", tag: "+20% bonus" },
  { key: "packLarge", volts: 3000, price: "$4.99", emoji: "💎", tag: "Best value" },
];

const HEART_SKINS = {
  classic: { alive: "❤️", lost: "🖤" },
  battery: { alive: "🔋", lost: "🪫" },
  robot: { alive: "🤖", lost: "💀" },
};

const CONFETTI_PALETTES = {
  classic: ["#6c5ce7", "#2f9e64", "#ff7a3d", "#e5484d", "#22aabf"],
  neon: ["#39ff14", "#ff073a", "#00f0ff", "#ff00ff", "#faed27"],
  pastel: ["#c7b8ff", "#b5f2c8", "#ffd6e8", "#ffe3b3", "#b3e5ff"],
};

function defaultStoreState() {
  return {
    volts: 0,
    muted: false,
    inventory: { extraLife: 0, secondWind: 0, skipCard: 0, streakShield: 0 },
    owned: {
      themeMidnight: false, themeMatrix: false,
      heartBattery: false, heartRobot: false,
      confettiNeon: false, confettiPastel: false,
      insaneMode: false, contentPack2: false,
    },
    active: { theme: "classic", heart: "classic", confetti: "classic" },
  };
}

function loadStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_STORAGE_KEY));
    if (!saved) return defaultStoreState();
    // Merge onto defaults so new fields added later don't crash old saves.
    const base = defaultStoreState();
    return {
      volts: saved.volts || 0,
      muted: saved.muted || false,
      inventory: { ...base.inventory, ...(saved.inventory || {}) },
      owned: { ...base.owned, ...(saved.owned || {}) },
      active: { ...base.active, ...(saved.active || {}) },
    };
  } catch {
    return defaultStoreState();
  }
}

function saveStore() {
  localStorage.setItem(STORE_STORAGE_KEY, JSON.stringify(storeState));
}

const storeState = loadStore();

function applyTheme() {
  document.documentElement.dataset.theme = storeState.active.theme;
}

// --- Sound effects ---------------------------------------------------
// Generated with the Web Audio API (simple oscillators) instead of loading
// external audio files — no assets to download, license, or ship.
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTone({ freq, duration = 0.12, type = "sine", volume = 0.2, delay = 0, freqEnd }) {
  if (storeState.muted) return;
  try {
    const ctx = getAudioCtx();
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, t0 + duration);
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  } catch {
    // Audio isn't available in this context — fail silently, it's just SFX.
  }
}

// Haptic patterns (ms) — mirrors each sound so phones get a physical buzz
// alongside the tone. navigator.vibrate is Android-Chrome only (no-op
// elsewhere, e.g. iOS Safari), so this only ever adds feel, never breaks
// anything where it's unsupported.
const HAPTICS = {
  click: 10,
  correct: 30,
  wrong: [40, 60, 40],
  timeout: 70,
  hint: 15,
  purchase: [20, 40, 20],
  newRecord: [30, 50, 30, 50, 70],
  gameOver: 60,
};

function vibrate(key) {
  if (storeState.muted) return;
  if (!navigator.vibrate) return;
  try {
    navigator.vibrate(HAPTICS[key] || 20);
  } catch {
    // Some browsers throw if called outside a user gesture — SFX is cosmetic, ignore.
  }
}

const SFX = {
  click() {
    vibrate("click");
    playTone({ freq: 700, duration: 0.05, type: "square", volume: 0.07 });
  },
  correct() {
    vibrate("correct");
    playTone({ freq: 660, duration: 0.1, type: "sine", volume: 0.22 });
    playTone({ freq: 880, duration: 0.16, type: "sine", volume: 0.22, delay: 0.08 });
  },
  wrong() {
    vibrate("wrong");
    playTone({ freq: 220, duration: 0.28, type: "sawtooth", volume: 0.16, freqEnd: 100 });
  },
  timeout() {
    vibrate("timeout");
    playTone({ freq: 320, duration: 0.32, type: "triangle", volume: 0.16, freqEnd: 90 });
  },
  hint() {
    vibrate("hint");
    playTone({ freq: 500, duration: 0.08, type: "sine", volume: 0.13 });
    playTone({ freq: 650, duration: 0.08, type: "sine", volume: 0.13, delay: 0.06 });
  },
  purchase() {
    vibrate("purchase");
    playTone({ freq: 523, duration: 0.08, type: "square", volume: 0.16 });
    playTone({ freq: 659, duration: 0.08, type: "square", volume: 0.16, delay: 0.07 });
    playTone({ freq: 784, duration: 0.14, type: "square", volume: 0.16, delay: 0.14 });
  },
  newRecord() {
    vibrate("newRecord");
    [523, 659, 784, 1046].forEach((freq, i) =>
      playTone({ freq, duration: 0.16, type: "sine", volume: 0.2, delay: i * 0.09 })
    );
  },
  gameOver() {
    vibrate("gameOver");
    playTone({ freq: 300, duration: 0.4, type: "sawtooth", volume: 0.15, freqEnd: 80 });
  },
};

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// The bulk-sourced real photo batch is far bigger than the hand-curated AI
// batch (a safety tradeoff — broad "AI-generated" categories on Commons turn
// out to be full of unrelated/sensitive content that isn't safe to bulk
// import). To keep guessing meaningful despite that size gap, images are
// drawn from separate ai/human queues at a fixed 50/50 rate — pool size
// never biases which answer shows up more often.
const ALL_IMAGES_BASE = GAME_DATA_IMAGES.concat(typeof buildBulkImageEntries === "function" ? buildBulkImageEntries() : []);

function getAllImages() {
  const pack2 = storeState.owned.contentPack2 && typeof buildPack2Entries === "function" ? buildPack2Entries() : [];
  return ALL_IMAGES_BASE.concat(pack2);
}

const queues = {
  text: { items: [], index: 0 },
  imageAi: { items: [], index: 0 },
  imageHuman: { items: [], index: 0 },
};

function sourceForQueue(key) {
  if (key === "text") return GAME_DATA;
  const images = getAllImages();
  if (key === "imageAi") return images.filter((item) => item.answer === "ai");
  return images.filter((item) => item.answer === "human");
}

function currentPoolMode() {
  return HARD_POOL_MODES.has(state.mode) ? "hard" : "normal";
}

function refillQueue(key) {
  const type = key === "text" ? "text" : "image";
  const source = sourceForQueue(key);
  const filtered = source.filter((item) => (HARD_POOL_MODES.has(state.mode) ? item.hard === true : !item.hard));
  const items = shuffle(filtered.map((r) => ({ ...r, type })));
  // Avoid the same item showing twice in a row across a reshuffle boundary.
  const lastId = queues[key].lastId;
  if (items.length > 1 && lastId !== undefined && items[0].id === lastId) {
    [items[0], items[1]] = [items[1], items[0]];
  }
  queues[key].items = items;
  queues[key].index = 0;
  queues[key].poolMode = currentPoolMode();
}

// Only reshuffle when a queue is brand new or the content pool changed (e.g.
// switching to/from Hard mode). Otherwise leave it alone so a no-repeat
// guarantee spans every game played in this session, not just one game —
// the previous version reshuffled every startGame() call, which could
// resurface the exact same items you'd just seen in the last game.
function ensureQueueReady(key) {
  const q = queues[key];
  if (q.items.length === 0 || q.poolMode !== currentPoolMode()) {
    refillQueue(key);
  }
}

// Fold newly-unlocked content into the untouched portion of the queue
// immediately, instead of waiting for the queue to fully exhaust and
// reshuffle before the new items can ever appear.
function injectIntoQueue(key, newEntries) {
  const q = queues[key];
  if (!q.items.length) return; // not built yet — will include new entries naturally
  const stamped = newEntries.map((r) => ({ ...r, type: key === "text" ? "text" : "image" }));
  const remaining = q.items.slice(q.index);
  const merged = shuffle(remaining.concat(stamped));
  q.items = q.items.slice(0, q.index).concat(merged);
}

function nextFromQueue(key) {
  const q = queues[key];
  if (q.index >= q.items.length) refillQueue(key);
  const item = q.items[q.index++];
  q.lastId = item.id;
  return item;
}

function loadBest() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { best: 0 };
  } catch {
    return { best: 0 };
  }
}

function saveBest(best) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ best }));
}

const state = {
  mode: null,
  lives: STARTING_LIVES,
  maxLives: STARTING_LIVES,
  score: 0,
  streak: 0,
  answered: false,
  imageFailStreak: 0,
  hintsRemaining: 0,
  hintUsedThisRound: false,
  timerHandle: null,
  roundStartTime: null,
  skipsRemaining: 0,
  streakShieldAvailable: false,
};

const el = {
  intro: document.getElementById("screen-intro"),
  game: document.getElementById("screen-game"),
  result: document.getElementById("screen-result"),
  store: document.getElementById("screen-store"),
  introBest: document.getElementById("intro-best"),
  hudVolts: document.getElementById("hud-volts"),
  hudCurrencyBtn: document.getElementById("hud-currency-btn"),
  hudMuteBtn: document.getElementById("hud-mute-btn"),
  storeBackBtn: document.getElementById("store-back-btn"),
  storeTabs: document.getElementById("store-tabs"),
  storePanelVolts: document.getElementById("store-panel-volts"),
  storePanelBoosts: document.getElementById("store-panel-boosts"),
  storePanelUnlocks: document.getElementById("store-panel-unlocks"),
  storeVoltPacks: document.getElementById("store-volt-packs"),
  storeBoosts: document.getElementById("store-boosts"),
  storeThemes: document.getElementById("store-themes"),
  storeHearts: document.getElementById("store-hearts"),
  storeConfetti: document.getElementById("store-confetti"),
  storeUnlocks: document.getElementById("store-unlocks"),
  modeSelect: document.getElementById("mode-select"),
  lives: document.getElementById("lives"),
  scoreLine: document.getElementById("score-line"),
  streakBadge: document.getElementById("streak-badge"),
  boostBanner: document.getElementById("boost-banner"),
  timerBarWrap: document.getElementById("timer-bar-wrap"),
  timerBar: document.getElementById("timer-bar"),
  categoryTag: document.getElementById("category-tag"),
  snippet: document.getElementById("snippet"),
  imageWrap: document.getElementById("image-wrap"),
  snippetImage: document.getElementById("snippet-image"),
  imageError: document.getElementById("image-error"),
  imageRetryBtn: document.getElementById("image-retry-btn"),
  hintBtn: document.getElementById("hint-btn"),
  hintCount: document.getElementById("hint-count"),
  hintText: document.getElementById("hint-text"),
  skipBtn: document.getElementById("skip-btn"),
  skipCount: document.getElementById("skip-count"),
  humanBtn: document.getElementById("choice-human"),
  aiBtn: document.getElementById("choice-ai"),
  reveal: document.getElementById("reveal"),
  verdict: document.getElementById("verdict"),
  pointsEarned: document.getElementById("points-earned"),
  tell: document.getElementById("tell"),
  nextBtn: document.getElementById("next-btn"),
  resultMode: document.getElementById("result-mode"),
  resultRank: document.getElementById("result-rank"),
  resultScore: document.getElementById("result-score"),
  resultSub: document.getElementById("result-sub"),
  bestLine: document.getElementById("best-line"),
  voltsEarned: document.getElementById("volts-earned"),
  playAgainBtn: document.getElementById("play-again-btn"),
  changeModeBtn: document.getElementById("change-mode-btn"),
  shareBtn: document.getElementById("share-btn"),
};

function buildModeSelect() {
  el.modeSelect.innerHTML = "";
  Object.values(MODES).forEach((mode) => {
    if (mode.locked && !storeState.owned.insaneMode) return;
    const btn = document.createElement("button");
    btn.className = "mode-btn";
    btn.dataset.mode = mode.key;
    const hintText = mode.hints === 0 ? "no hints" : `${mode.hints} hint${mode.hints === 1 ? "" : "s"}`;
    btn.innerHTML = `
      <span class="mode-emoji">${mode.emoji}</span>
      <span class="mode-label">${mode.label}</span>
      <span class="mode-meta">${mode.timerSeconds}s · ${mode.lives} lives · ${hintText}</span>
    `;
    btn.addEventListener("click", () => {
      SFX.click();
      state.mode = mode.key;
      startGame();
    });
    el.modeSelect.appendChild(btn);
  });
}

function nextItem() {
  if (Math.random() >= IMAGE_RATIO) return nextFromQueue("text");
  return nextFromQueue(Math.random() < 0.5 ? "imageAi" : "imageHuman");
}

function renderLives(prevLives) {
  const skin = HEART_SKINS[storeState.active.heart] || HEART_SKINS.classic;
  el.lives.innerHTML = "";
  for (let i = 0; i < state.maxLives; i++) {
    const span = document.createElement("span");
    span.className = "heart";
    const alive = i < state.lives;
    span.textContent = alive ? skin.alive : skin.lost;
    if (!alive && prevLives !== undefined && i === state.lives) {
      span.classList.add("breaking");
    }
    el.lives.appendChild(span);
  }
  el.lives.classList.toggle("danger", state.lives === 1);
  el.game.classList.toggle("danger", state.lives === 1);
}

function renderHud(prevLives, scoreIncreased) {
  renderLives(prevLives);
  el.scoreLine.textContent = `${MODES[state.mode].emoji} Score: ${state.score.toLocaleString()}`;

  if (scoreIncreased) {
    el.scoreLine.classList.remove("pop");
    void el.scoreLine.offsetWidth; // restart animation
    el.scoreLine.classList.add("pop");
  }

  if (state.streak >= 2) {
    el.streakBadge.textContent = `🔥 ${state.streak} in a row`;
    el.streakBadge.classList.add("show");
  } else {
    el.streakBadge.classList.remove("show");
  }
}

function renderHintUi() {
  el.hintText.classList.add("hidden");
  el.hintText.textContent = "";
  const canHint = state.hintsRemaining > 0 && !state.hintUsedThisRound;
  el.hintBtn.disabled = !canHint;
  el.hintBtn.classList.toggle("hidden", state.hintsRemaining <= 0);
  el.hintCount.textContent = state.hintsRemaining;

  el.skipBtn.classList.toggle("hidden", state.skipsRemaining <= 0);
  el.skipBtn.disabled = state.skipsRemaining <= 0;
  el.skipCount.textContent = state.skipsRemaining;
}

function useHint() {
  if (state.hintsRemaining <= 0 || state.hintUsedThisRound || state.answered) return;
  state.hintsRemaining--;
  state.hintUsedThisRound = true;
  el.hintText.textContent = `💡 ${state.current.hint}`;
  el.hintText.classList.remove("hidden");
  el.hintBtn.disabled = true;
  el.hintCount.textContent = state.hintsRemaining;
  SFX.hint();
}

function useSkipCard() {
  if (state.skipsRemaining <= 0 || state.answered) return;
  state.skipsRemaining--;
  storeState.inventory.skipCard--;
  saveStore();
  renderRound();
}

function clearRoundTimer() {
  if (state.timerHandle) {
    clearTimeout(state.timerHandle);
    state.timerHandle = null;
  }
}

function startRoundTimer() {
  const seconds = MODES[state.mode].timerSeconds;
  state.roundStartTime = Date.now();
  el.timerBarWrap.classList.remove("hidden");
  el.timerBar.style.transition = "none";
  el.timerBar.style.width = "100%";
  void el.timerBar.offsetWidth; // force reflow so the transition below actually animates
  el.timerBar.style.transition = `width ${seconds}s linear`;
  el.timerBar.style.width = "0%";
  state.timerHandle = setTimeout(handleTimeout, seconds * 1000);
}

function renderRound() {
  clearRoundTimer();
  state.answered = false;
  state.hintUsedThisRound = false;
  state.current = nextItem();

  el.reveal.classList.add("hidden");
  el.nextBtn.classList.add("hidden");
  el.humanBtn.className = "choice-btn";
  el.aiBtn.className = "choice-btn";
  el.humanBtn.disabled = false;
  el.aiBtn.disabled = false;

  const icon = CATEGORY_ICONS[state.current.category] || (state.current.type === "image" ? "🖼️" : "📝");
  el.categoryTag.textContent = `${icon} ${state.current.category}`;

  if (state.current.type === "image") {
    el.snippet.classList.add("hidden");
    el.imageWrap.classList.remove("hidden");
    el.imageError.classList.add("hidden");
    el.snippetImage.classList.remove("hidden", "loaded");
    el.snippetImage.alt = state.current.alt || "";
    el.snippetImage.onload = () => {
      state.imageFailStreak = 0;
      el.snippetImage.classList.add("loaded");
    };
    el.snippetImage.onerror = handleImageError;
    el.snippetImage.src = state.current.imageUrl;
  } else {
    el.imageWrap.classList.add("hidden");
    el.snippetImage.src = "";
    el.snippet.textContent = state.current.text;
    el.snippet.classList.remove("hidden");
  }

  renderHud();
  renderHintUi();
  startRoundTimer();
}

// A failed image load would otherwise leave the shimmer spinning forever,
// which reads as the app being stuck. Auto-skip a couple of times, then
// hand control back to the player instead of retrying forever.
function handleImageError() {
  state.imageFailStreak++;

  if (state.imageFailStreak >= 3) {
    el.snippetImage.classList.add("hidden");
    el.imageError.classList.remove("hidden");
    return;
  }

  setTimeout(() => {
    if (!state.answered) renderRound();
  }, 400);
}

function calculatePoints() {
  const seconds = MODES[state.mode].timerSeconds;
  const elapsed = (Date.now() - state.roundStartTime) / 1000;
  const timeLeftFraction = Math.max(0, Math.min(1, (seconds - elapsed) / seconds));
  const speedBonus = Math.round(timeLeftFraction * SPEED_BONUS_MAX);
  const base = BASE_POINTS[state.mode];
  const streakBonus = Math.max(0, Math.min(state.streak, STREAK_BONUS_CAP_LEVEL) - 1) * STREAK_BONUS_PER_LEVEL;
  return { base, speedBonus, streakBonus, total: base + speedBonus + streakBonus };
}

function finishRound(guess, correct) {
  clearRoundTimer();
  el.timerBarWrap.classList.add("hidden");
  const round = state.current;
  const prevLives = state.lives;
  const prevScore = state.score;

  el.boostBanner.classList.add("hidden");
  el.boostBanner.textContent = "";

  let points = null;
  if (correct) {
    state.streak++;
    points = calculatePoints();
    state.score += points.total;
  } else {
    let shieldUsed = false;
    if (state.streakShieldAvailable && state.streak > 0) {
      shieldUsed = true;
      state.streakShieldAvailable = false;
      storeState.inventory.streakShield--;
    } else {
      state.streak = 0;
    }

    state.lives--;

    let revived = false;
    if (state.lives <= 0 && storeState.inventory.secondWind > 0) {
      storeState.inventory.secondWind--;
      state.lives = 1;
      revived = true;
    }

    if (revived || shieldUsed) saveStore();

    if (revived && shieldUsed) {
      el.boostBanner.textContent = "🌬️ Second Wind revived you — and 🛡️ your streak held!";
      el.boostBanner.classList.remove("hidden");
    } else if (revived) {
      el.boostBanner.textContent = "🌬️ Second Wind! Back in with 1 life.";
      el.boostBanner.classList.remove("hidden");
    } else if (shieldUsed) {
      el.boostBanner.textContent = "🛡️ Streak Shield protected your streak!";
      el.boostBanner.classList.remove("hidden");
    }
  }

  el.humanBtn.disabled = true;
  el.aiBtn.disabled = true;
  el.hintBtn.disabled = true;
  el.skipBtn.disabled = true;

  if (guess) {
    const guessBtn = guess === "human" ? el.humanBtn : el.aiBtn;
    const otherBtn = guess === "human" ? el.aiBtn : el.humanBtn;
    guessBtn.classList.add(correct ? "correct" : "wrong");
    if (!correct) otherBtn.classList.add("correct");
    el.verdict.textContent = correct ? "Correct!" : "Not quite.";
    correct ? SFX.correct() : SFX.wrong();
  } else {
    const correctBtn = round.answer === "human" ? el.humanBtn : el.aiBtn;
    correctBtn.classList.add("correct");
    el.verdict.textContent = "Time's up!";
    SFX.timeout();
  }

  el.verdict.className = "verdict " + (correct ? "correct" : "wrong");

  if (points) {
    const parts = [`${points.base} base`];
    if (points.speedBonus > 0) parts.push(`+${points.speedBonus} speed`);
    if (points.streakBonus > 0) parts.push(`+${points.streakBonus} streak`);
    el.pointsEarned.textContent = `+${points.total} pts (${parts.join(", ")})`;
    el.pointsEarned.classList.remove("hidden");
  } else {
    el.pointsEarned.classList.add("hidden");
  }

  const framingPrefix = correct ? "🎯 Nice catch — " : "📌 Tip: ";
  el.tell.textContent = framingPrefix + round.tell;
  el.reveal.classList.remove("hidden");
  renderHud(prevLives, state.score > prevScore);

  el.nextBtn.textContent = state.lives <= 0 ? "See final score" : "Next round";
  el.nextBtn.classList.remove("hidden");
}

function handleChoice(guess) {
  if (state.answered) return;
  state.answered = true;
  finishRound(guess, guess === state.current.answer);
}

function handleTimeout() {
  if (state.answered) return;
  state.answered = true;
  finishRound(null, false);
}

function advance() {
  if (state.lives <= 0) {
    finishGame();
  } else {
    renderRound();
  }
}

function finishGame() {
  const stored = loadBest();
  const previousBest = stored.best || 0;
  const best = Math.max(previousBest, state.score);
  saveBest(best);

  const voltsEarned = Math.floor((state.score || 0) / VOLTS_PER_SCORE);
  storeState.volts = (storeState.volts || 0) + voltsEarned;
  saveStore();
  updateHudVolts();

  showResult(best, state.score > previousBest, voltsEarned);
}

// Called from index.html's service worker registration when a genuinely new
// version has installed (not the first-ever install). Sits until the player
// taps it — never auto-dismisses, since forcing a reload mid-round would
// lose their game.
function showUpdateToast() {
  if (document.getElementById("update-toast")) return; // already showing
  const toast = document.createElement("div");
  toast.className = "update-toast";
  toast.id = "update-toast";
  toast.innerHTML = `
    <span>🔄 New version available</span>
    <button type="button" id="update-toast-reload">Update</button>
    <button type="button" id="update-toast-dismiss" aria-label="Dismiss">✕</button>
  `;
  document.body.appendChild(toast);
  toast.querySelector("#update-toast-reload").addEventListener("click", () => location.reload());
  toast.querySelector("#update-toast-dismiss").addEventListener("click", () => toast.remove());
}

function burstConfetti() {
  const colors = CONFETTI_PALETTES[storeState.active.confetti] || CONFETTI_PALETTES.classic;
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = 1.4 + Math.random() * 1.2 + "s";
    piece.style.animationDelay = Math.random() * 0.3 + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3200);
  }
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let cy = y;
  for (const word of words) {
    const testLine = line + word + " ";
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line.trim(), x, cy);
      line = word + " ";
      cy += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, cy);
  return cy;
}

function shareScoreCard(score, best, rank) {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 750;
  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#6c5ce7");
  gradient.addColorStop(1, "#241d4d");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 26px sans-serif";
  ctx.fillText(`HUMAN OR AI? — ${MODES[state.mode].label.toUpperCase()}`, canvas.width / 2, 90);

  ctx.font = "62px sans-serif";
  ctx.fillText(rank.emoji, canvas.width / 2, 200);

  ctx.font = "600 30px sans-serif";
  wrapText(ctx, rank.title, canvas.width / 2, 250, 480, 36);

  const scoreText = score.toLocaleString();
  const scoreFontSize = scoreText.length <= 3 ? 140 : scoreText.length <= 5 ? 100 : 80;
  ctx.font = `800 ${scoreFontSize}px sans-serif`;
  ctx.fillText(scoreText, canvas.width / 2, 430);

  ctx.font = "400 20px sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  wrapText(ctx, "points before the machines caught me", canvas.width / 2, 475, 440, 26);

  ctx.font = "600 22px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(`Best score: ${best.toLocaleString()}`, canvas.width / 2, 570);

  ctx.font = "400 16px sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.fillText("Can you tell who — or what — made it?", canvas.width / 2, 700);

  canvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "human-or-ai-score.png";
    a.click();
    URL.revokeObjectURL(url);
    el.shareBtn.textContent = "Downloaded!";
    setTimeout(() => (el.shareBtn.textContent = "Share score"), 1500);
  });
}

function showResult(best, isNewRecord, voltsEarned) {
  clearRoundTimer();
  el.game.classList.add("hidden");
  el.game.classList.remove("danger");
  el.intro.classList.add("hidden");
  el.result.classList.remove("hidden");

  const mode = MODES[state.mode];
  const rank = getRank(state.score);
  el.resultMode.textContent = `${mode.emoji} ${mode.label} mode`;
  el.resultRank.textContent = `${rank.emoji} ${rank.title}`;
  el.resultScore.textContent = state.score.toLocaleString();
  el.resultSub.textContent = rank.blurb;

  el.bestLine.innerHTML = `Best score: <b>${best.toLocaleString()}</b>${isNewRecord ? " — new high score! 🎉" : ""}`;
  el.voltsEarned.textContent = `+${voltsEarned}⚡ Volts earned (${storeState.volts.toLocaleString()} total)`;

  if (isNewRecord && state.score > 0) {
    burstConfetti();
    SFX.newRecord();
  } else {
    SFX.gameOver();
  }

  el.shareBtn.onclick = () => shareScoreCard(state.score, best, rank);
}

function startGame() {
  ensureQueueReady("text");
  ensureQueueReady("imageAi");
  ensureQueueReady("imageHuman");

  let lives = MODES[state.mode].lives;
  if (storeState.inventory.extraLife > 0) {
    storeState.inventory.extraLife--;
    lives += 1;
    saveStore();
  }

  state.maxLives = lives;
  state.lives = lives;
  state.score = 0;
  state.streak = 0;
  state.imageFailStreak = 0;
  state.hintsRemaining = MODES[state.mode].hints;
  state.skipsRemaining = storeState.inventory.skipCard;
  state.streakShieldAvailable = storeState.inventory.streakShield > 0;

  el.intro.classList.add("hidden");
  el.result.classList.add("hidden");
  el.game.classList.remove("hidden");
  el.game.classList.remove("danger");
  renderRound();
}

function updateHudVolts() {
  el.hudVolts.textContent = storeState.volts.toLocaleString();
}

function updateMuteButton() {
  el.hudMuteBtn.textContent = storeState.muted ? "🔇" : "🔊";
}

function toggleMute() {
  storeState.muted = !storeState.muted;
  saveStore();
  updateMuteButton();
  if (!storeState.muted) SFX.click(); // audible confirmation that sound is back on
}

function showModeSelect() {
  clearRoundTimer();
  el.game.classList.add("hidden");
  el.result.classList.add("hidden");
  el.store.classList.add("hidden");
  el.intro.classList.remove("hidden");
  buildModeSelect(); // refresh in case Insane mode was just unlocked
}

// The shop is reachable from any screen via the top-right HUD (like the
// coin/shop button in most mobile games), so it needs to remember where to
// return to — including resuming an in-progress round's timer if you opened
// the shop mid-game.
let storeReturnScreen = "intro";

function showStore() {
  if (!el.game.classList.contains("hidden")) {
    storeReturnScreen = "game";
    clearRoundTimer();
    el.timerBarWrap.classList.add("hidden");
  } else if (!el.result.classList.contains("hidden")) {
    storeReturnScreen = "result";
  } else {
    storeReturnScreen = "intro";
  }
  el.intro.classList.add("hidden");
  el.game.classList.add("hidden");
  el.result.classList.add("hidden");
  el.store.classList.remove("hidden");
  renderStore();
}

function hideStore() {
  el.store.classList.add("hidden");
  updateHudVolts();

  if (storeReturnScreen === "game") {
    el.game.classList.remove("hidden");
    if (!state.answered) startRoundTimer(); // resume the current round fresh
  } else if (storeReturnScreen === "result") {
    el.result.classList.remove("hidden");
  } else {
    el.intro.classList.remove("hidden");
    buildModeSelect(); // refresh in case Insane mode was just unlocked
  }
}

function buyVoltPack(pack) {
  SFX.click();
  const banner = document.createElement("div");
  banner.className = "store-toast";
  banner.textContent = "💳 Real purchases aren't connected yet — this will work once the game is live with a payment provider.";
  el.storeVoltPacks.after(banner);
  setTimeout(() => banner.remove(), 3200);
}

function buyItem(key) {
  const item = SHOP_ITEMS[key];
  if (!item) return;
  let purchased = false;

  if (item.type === "consumable") {
    if (storeState.volts < item.cost) return;
    storeState.volts -= item.cost;
    storeState.inventory[key]++;
    purchased = true;
  } else if (item.type === "cosmetic") {
    if (!storeState.owned[key]) {
      if (storeState.volts < item.cost) return;
      storeState.volts -= item.cost;
      storeState.owned[key] = true;
      purchased = true;
    }
    storeState.active[item.group] = item.value;
    if (item.group === "theme") applyTheme();
  } else if (item.type === "unlock") {
    if (storeState.owned[key] || storeState.volts < item.cost) return;
    storeState.volts -= item.cost;
    storeState.owned[key] = true;
    purchased = true;
    if (key === "contentPack2" && typeof buildPack2Entries === "function") {
      injectIntoQueue("imageHuman", buildPack2Entries());
    }
  }

  saveStore();
  updateHudVolts();
  renderStore();
  purchased ? SFX.purchase() : SFX.click();
}

function selectCosmetic(group, value) {
  storeState.active[group] = value;
  if (group === "theme") applyTheme();
  saveStore();
  renderStore();
}

function renderCosmeticGroup(container, group, itemKeys, defaultValue, defaultLabel) {
  const classicActive = storeState.active[group] === defaultValue;
  const classicCard = document.createElement("div");
  classicCard.className = "store-item cosmetic-item";
  classicCard.innerHTML = `
    <div class="store-item-info">
      <div class="store-item-title">${defaultLabel}</div>
    </div>
    <button class="store-select-btn ${classicActive ? "active" : ""}" type="button">${classicActive ? "Active" : "Select"}</button>
  `;
  classicCard.querySelector("button").addEventListener("click", () => selectCosmetic(group, defaultValue));
  container.appendChild(classicCard);

  itemKeys.forEach((key) => {
    const item = SHOP_ITEMS[key];
    const owned = storeState.owned[key];
    const active = storeState.active[group] === item.value;
    const card = document.createElement("div");
    card.className = "store-item cosmetic-item";
    const label = active ? "Active" : owned ? "Select" : `${item.cost}⚡`;
    card.innerHTML = `
      <div class="store-item-info">
        <div class="store-item-title">${item.emoji} ${item.name}</div>
        <div class="store-item-desc">${item.desc}</div>
      </div>
      <button class="store-select-btn ${active ? "active" : ""}" type="button" ${!owned && storeState.volts < item.cost ? "disabled" : ""}>${label}</button>
    `;
    card.querySelector("button").addEventListener("click", () => buyItem(key));
    container.appendChild(card);
  });
}

let storeActiveTab = "boosts";

function showStoreTab(tab) {
  storeActiveTab = tab;
  el.storePanelVolts.classList.toggle("hidden", tab !== "volts");
  el.storePanelBoosts.classList.toggle("hidden", tab !== "boosts");
  el.storePanelUnlocks.classList.toggle("hidden", tab !== "unlocks");
  el.storeTabs.querySelectorAll(".store-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });
}

function renderStore() {
  showStoreTab(storeActiveTab);

  el.storeVoltPacks.innerHTML = "";
  VOLT_PACKS.forEach((pack) => {
    const card = document.createElement("div");
    card.className = "store-item volt-pack";
    card.innerHTML = `
      <div class="store-item-info">
        <div class="store-item-title">${pack.emoji} ${pack.volts.toLocaleString()} Volts${pack.tag ? ` <span class="store-owned-badge">${pack.tag}</span>` : ""}</div>
      </div>
      <button class="store-buy-btn" type="button">${pack.price}</button>
    `;
    card.querySelector("button").addEventListener("click", () => buyVoltPack(pack));
    el.storeVoltPacks.appendChild(card);
  });

  el.storeBoosts.innerHTML = "";
  ["extraLife", "secondWind", "skipCard", "streakShield"].forEach((key) => {
    const item = SHOP_ITEMS[key];
    const owned = storeState.inventory[key];
    const card = document.createElement("div");
    card.className = "store-item";
    card.innerHTML = `
      <div class="store-item-info">
        <div class="store-item-title">${item.emoji} ${item.name}${owned > 0 ? ` <span class="store-owned-badge">×${owned}</span>` : ""}</div>
        <div class="store-item-desc">${item.desc}</div>
      </div>
      <button class="store-buy-btn" type="button" ${storeState.volts < item.cost ? "disabled" : ""}>${item.cost}⚡</button>
    `;
    card.querySelector("button").addEventListener("click", () => buyItem(key));
    el.storeBoosts.appendChild(card);
  });

  el.storeThemes.innerHTML = "";
  renderCosmeticGroup(el.storeThemes, "theme", ["themeMidnight", "themeMatrix"], "classic", "☀️ Classic");

  el.storeHearts.innerHTML = "";
  renderCosmeticGroup(el.storeHearts, "heart", ["heartBattery", "heartRobot"], "classic", "❤️ Classic");

  el.storeConfetti.innerHTML = "";
  renderCosmeticGroup(el.storeConfetti, "confetti", ["confettiNeon", "confettiPastel"], "classic", "🎨 Classic");

  el.storeUnlocks.innerHTML = "";
  ["insaneMode", "contentPack2"].forEach((key) => {
    const item = SHOP_ITEMS[key];
    const owned = storeState.owned[key];
    const card = document.createElement("div");
    card.className = "store-item";
    card.innerHTML = `
      <div class="store-item-info">
        <div class="store-item-title">${item.emoji} ${item.name}</div>
        <div class="store-item-desc">${item.desc}</div>
      </div>
      <button class="store-buy-btn ${owned ? "owned" : ""}" type="button" ${owned || storeState.volts < item.cost ? "disabled" : ""}>${owned ? "Owned" : item.cost + "⚡"}</button>
    `;
    if (!owned) card.querySelector("button").addEventListener("click", () => buyItem(key));
    el.storeUnlocks.appendChild(card);
  });
}

function init() {
  applyTheme();

  const stored = loadBest();
  if (stored.best) {
    el.introBest.textContent = `Best score so far: ${stored.best.toLocaleString()}`;
  }
  updateHudVolts();
  updateMuteButton();

  buildModeSelect();

  el.hudMuteBtn.addEventListener("click", toggleMute);
  el.playAgainBtn.addEventListener("click", () => { SFX.click(); startGame(); });
  el.changeModeBtn.addEventListener("click", () => { SFX.click(); showModeSelect(); });
  el.hudCurrencyBtn.addEventListener("click", () => { SFX.click(); showStore(); });
  el.storeBackBtn.addEventListener("click", () => { SFX.click(); hideStore(); });
  el.storeTabs.querySelectorAll(".store-tab").forEach((btn) => {
    btn.addEventListener("click", () => { SFX.click(); showStoreTab(btn.dataset.tab); });
  });
  el.humanBtn.addEventListener("click", () => handleChoice("human"));
  el.aiBtn.addEventListener("click", () => handleChoice("ai"));
  el.nextBtn.addEventListener("click", () => { SFX.click(); advance(); });
  el.hintBtn.addEventListener("click", useHint);
  el.skipBtn.addEventListener("click", () => { SFX.click(); useSkipCard(); });
  el.imageRetryBtn.addEventListener("click", () => {
    SFX.click();
    state.imageFailStreak = 0;
    renderRound();
  });
}

init();
