const STORAGE_KEY = 'tarayici_dostu_v1';

const LEVELS = [
  { lvl: 1, xp: 0, title: 'Yavru Dost', unlock: '🕶️ Gözlük' },
  { lvl: 2, xp: 80, title: 'Meraklı', unlock: '🧢 Bere' },
  { lvl: 3, xp: 180, title: 'Oyuncu', unlock: '🎧 Kulaklık' },
  { lvl: 4, xp: 320, title: 'Sadık Yoldaş', unlock: '🎀 Papyon' },
  { lvl: 5, xp: 500, title: 'Usta Dost', unlock: '👑 Taç + Aura' },
  { lvl: 6, xp: 750, title: 'Dijital Efsane', unlock: '😇 Hale' },
  { lvl: 7, xp: 1050, title: 'Büyük Büyücü', unlock: '🎩 Büyücü + Yıldız' },
  { lvl: 8, xp: 1400, title: 'Ölümsüz Efsane', unlock: '⚡ Süper Aura' }
];

const CHARACTERS = [
  { id: 'cat', name: 'Mochi', sub: 'Kedi', emoji: '🐱' },
  { id: 'fox', name: 'Kitsu', sub: 'Tilki', emoji: '🦊' },
  { id: 'robot', name: 'Bibo', sub: 'Robot', emoji: '🤖' }
];

const ACCESSORIES = [
  { id: 'none', name: 'Yok', icon: '✨', reqLvl: 1 },
  { id: 'shades', name: 'Gözlük', icon: '🕶️', reqLvl: 1 },
  { id: 'beanie', name: 'Bere', icon: '🧢', reqLvl: 2 },
  { id: 'headphones', name: 'Kulaklık', icon: '🎧', reqLvl: 3 },
  { id: 'bowtie', name: 'Papyon', icon: '🎀', reqLvl: 4 },
  { id: 'crown', name: 'Taç', icon: '👑', reqLvl: 5 },
  { id: 'halo', name: 'Hale', icon: '😇', reqLvl: 6 },
  { id: 'wizard', name: 'Büyücü', icon: '🎩', reqLvl: 7 }
];

const DEFAULT_STATE = {
  character: 'cat',
  name: 'Mochi',
  accessory: 'none',
  visible: true,
  sleeping: false,
  walking: true,
  speech: true,
  size: 'md',
  xp: 0,
  hunger: 85,
  happiness: 88,
  energy: 92,
  petsCount: 0,
  xPercent: 80,
  yPercent: 82,
  streakDays: 1,
  lastVisitDay: '',
  dailyDate: '',
  dailyFeed: 0,
  dailyPlay: 0,
  dailyPet: 0,
  dailyRewarded: { feed: false, play: false, pet: false },
  lastTick: Date.now()
};

let state = { ...DEFAULT_STATE };

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function getLevelInfo(xp) {
  const val = Math.max(0, xp || 0);
  let cur = LEVELS[0];
  let next = LEVELS[1];
  for (let i = 0; i < LEVELS.length; i++) {
    if (val >= LEVELS[i].xp) {
      cur = LEVELS[i];
      next = LEVELS[i + 1] || null;
    }
  }
  if (!next) {
    const extraLvl = Math.floor((val - cur.xp) / 400);
    const base = cur.xp + extraLvl * 400;
    return {
      lvl: cur.lvl + extraLvl,
      title: cur.title,
      curXp: val - base,
      needXp: 400,
      pct: Math.min(100, Math.round(((val - base) / 400) * 100)),
      nextUnlock: 'Maksimum evrim!'
    };
  }
  const span = next.xp - cur.xp;
  const progress = val - cur.xp;
  return {
    lvl: cur.lvl,
    title: cur.title,
    curXp: progress,
    needXp: span,
    pct: Math.min(100, Math.round((progress / span) * 100)),
    nextUnlock: `Sv.${next.lvl}: ${next.unlock}`
  };
}

function ensureDaily() {
  const today = todayStr();
  if (state.dailyDate !== today) {
    state.dailyDate = today;
    state.dailyFeed = 0;
    state.dailyPlay = 0;
    state.dailyPet = 0;
    state.dailyRewarded = { feed: false, play: false, pet: false };
  }
}

async function sendToActiveTab(action, closeAfter = false) {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab?.id) {
      await chrome.tabs.sendMessage(tab.id, { type: 'TD_COMMAND', action });
      if (closeAfter) window.close();
      return true;
    }
  } catch (_) {}
  return false;
}

async function loadState() {
  const res = await chrome.storage.local.get(STORAGE_KEY);
  state = { ...DEFAULT_STATE, ...(res[STORAGE_KEY] || {}) };
  ensureDaily();
  render();
}

async function saveState() {
  state.lastTick = Date.now();
  await chrome.storage.local.set({ [STORAGE_KEY]: state });
  render();
}

function render() {
  const info = getLevelInfo(state.xp);
  const ch = CHARACTERS.find((c) => c.id === state.character) || CHARACTERS[0];

  document.getElementById('avatarPill').textContent = ch.emoji;
  const nameIn = document.getElementById('petName');
  if (document.activeElement !== nameIn) nameIn.value = state.name || ch.name;
  document.getElementById('lvlTag').textContent = `Sv. ${info.lvl}`;
  document.getElementById('rankMeta').textContent = `${info.title} • 🔥 ${state.streakDays || 1} gün seri`;

  const visBtn = document.getElementById('btnToggleVis');
  visBtn.textContent = state.visible ? 'Gizle' : 'Göster';
  visBtn.classList.toggle('off', !state.visible);

  const moodBadge = document.getElementById('moodBadge');
  const en = Math.round(clamp(state.energy ?? 92, 0, 100));
  if (!state.visible) moodBadge.textContent = 'Saklandı';
  else if (state.sleeping) moodBadge.textContent = 'Uyuyor 💤';
  else if (en < 28) moodBadge.textContent = 'Yorgun 😴';
  else if (state.hunger < 30) moodBadge.textContent = 'Acıktı 🍖';
  else if (state.happiness >= 80) moodBadge.textContent = 'Çok Mutlu ✨';
  else moodBadge.textContent = 'Keyifli';

  const h = Math.round(clamp(state.hunger, 0, 100));
  const hp = Math.round(clamp(state.happiness, 0, 100));
  document.getElementById('barHunger').style.width = `${h}%`;
  document.getElementById('valHunger').textContent = `${h}%`;
  document.getElementById('barHappy').style.width = `${hp}%`;
  document.getElementById('valHappy').textContent = `${hp}%`;
  document.getElementById('barEnergy').style.width = `${en}%`;
  document.getElementById('valEnergy').textContent = `${en}%`;
  document.getElementById('barXp').style.width = `${info.pct}%`;
  document.getElementById('valXp').textContent = `${info.curXp}/${info.needXp}`;
  document.getElementById('nextUnlock').textContent = info.nextUnlock;

  const sleepBtn = document.getElementById('btnSleep');
  sleepBtn.textContent = state.sleeping ? '☀️ Uyandır' : '💤 Uyut';

  const qList = document.getElementById('questList');
  const quests = [
    { label: 'Dostunu besle', done: (state.dailyFeed || 0) >= 1, prog: `${Math.min(1, state.dailyFeed || 0)}/1`, xp: '+30 XP' },
    { label: 'Top veya lazer oyna', done: (state.dailyPlay || 0) >= 1, prog: `${Math.min(1, state.dailyPlay || 0)}/1`, xp: '+30 XP' },
    { label: '3 kez sev', done: (state.dailyPet || 0) >= 3, prog: `${Math.min(3, state.dailyPet || 0)}/3`, xp: '+25 XP' }
  ];
  qList.innerHTML = quests.map((q) => `
    <div class="quest ${q.done ? 'done' : ''}">
      <span>${q.done ? '✓' : '○'} ${q.label} (${q.prog})</span>
      <span class="quest-xp">${q.done ? 'Tamam' : q.xp}</span>
    </div>
  `).join('');

  const charGrid = document.getElementById('charGrid');
  charGrid.innerHTML = '';
  CHARACTERS.forEach((c) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `char-btn ${state.character === c.id ? 'active' : ''}`;
    b.innerHTML = `<span class="char-emoji">${c.emoji}</span><span class="char-name">${c.name}</span><span class="char-sub">${c.sub}</span>`;
    b.addEventListener('click', () => {
      const wasDefaultName = CHARACTERS.some((x) => x.name === state.name);
      state.character = c.id;
      if (wasDefaultName) state.name = c.name;
      saveState();
    });
    charGrid.appendChild(b);
  });

  const accGrid = document.getElementById('accGrid');
  accGrid.innerHTML = '';
  ACCESSORIES.forEach((a) => {
    const unlocked = info.lvl >= a.reqLvl;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `acc-btn ${state.accessory === a.id ? 'active' : ''}`;
    b.disabled = !unlocked;
    b.title = unlocked ? a.name : `Seviye ${a.reqLvl} ile açılır`;
    b.innerHTML = `<span class="acc-ic">${a.icon}</span><span class="acc-nm">${a.name}</span>${!unlocked ? `<span class="acc-lock">Sv.${a.reqLvl}</span>` : ''}`;
    b.addEventListener('click', () => {
      if (!unlocked) return;
      state.accessory = a.id;
      saveState();
    });
    accGrid.appendChild(b);
  });

  const perks = [
    { label: '✨ Altın Aura (Sv.5)', on: info.lvl >= 5 },
    { label: '✦ Yıldız İzi (Sv.7)', on: info.lvl >= 7 },
    { label: '⚡ Süper Aura (Sv.8)', on: info.lvl >= 8 }
  ];
  document.getElementById('perkList').innerHTML = perks
    .map((p) => `<span class="perk ${p.on ? 'on' : ''}">${p.label}</span>`)
    .join('');

  document.getElementById('cbWalk').checked = Boolean(state.walking);
  document.getElementById('cbSpeech').checked = Boolean(state.speech);
  document.querySelectorAll('#sizeSeg .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.size === (state.size || 'md'));
  });
}

document.getElementById('petName').addEventListener('change', (e) => {
  const val = e.target.value.trim();
  if (val) {
    state.name = val;
    saveState();
  }
});

document.getElementById('btnToggleVis').addEventListener('click', () => {
  state.visible = !state.visible;
  saveState();
});

document.getElementById('btnFeed').addEventListener('click', async () => {
  const sent = await sendToActiveTab('feed', false);
  if (!sent) {
    ensureDaily();
    state.hunger = clamp(state.hunger + 24, 0, 100);
    state.happiness = clamp(state.happiness + 8, 0, 100);
    state.energy = clamp((state.energy ?? 90) + 15, 0, 100);
    state.dailyFeed = (state.dailyFeed || 0) + 1;
    state.xp += 15;
    if (!state.dailyRewarded.feed) {
      state.dailyRewarded.feed = true;
      state.xp += 30;
    }
    state.sleeping = false;
    saveState();
  }
});

document.getElementById('btnBall').addEventListener('click', () => {
  sendToActiveTab('ball', true);
});

document.getElementById('btnLaser').addEventListener('click', () => {
  sendToActiveTab('laser', true);
});

document.getElementById('btnInspect').addEventListener('click', () => {
  sendToActiveTab('inspect', true);
});

document.getElementById('btnPet').addEventListener('click', async () => {
  const sent = await sendToActiveTab('pet', false);
  if (!sent) {
    ensureDaily();
    state.happiness = clamp(state.happiness + 14, 0, 100);
    state.xp += 10;
    state.petsCount = (state.petsCount || 0) + 1;
    state.dailyPet = (state.dailyPet || 0) + 1;
    if (state.dailyPet >= 3 && !state.dailyRewarded.pet) {
      state.dailyRewarded.pet = true;
      state.xp += 25;
    }
    state.sleeping = false;
    saveState();
  }
});

document.getElementById('btnSleep').addEventListener('click', async () => {
  const sent = await sendToActiveTab('sleep', false);
  if (!sent) {
    state.sleeping = !state.sleeping;
    saveState();
  }
});

document.querySelectorAll('[data-cmd]').forEach((btn) => {
  btn.addEventListener('click', () => {
    sendToActiveTab(btn.dataset.cmd, true);
  });
});

document.getElementById('cbWalk').addEventListener('change', (e) => {
  state.walking = e.target.checked;
  saveState();
});

document.getElementById('cbSpeech').addEventListener('change', (e) => {
  state.speech = e.target.checked;
  saveState();
});

document.querySelectorAll('#sizeSeg .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.size = btn.dataset.size;
    saveState();
  });
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes[STORAGE_KEY]?.newValue) {
    state = { ...DEFAULT_STATE, ...changes[STORAGE_KEY].newValue };
    render();
  }
});

loadState();
