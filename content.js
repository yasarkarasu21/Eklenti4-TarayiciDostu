(() => {
  if (window.top !== window) return;

  const STORAGE_KEY = 'tarayici_dostu_v1';
  const ROOT_ID = 'tarayici-dostu-root';

  const LEVELS = [
    { lvl: 1, xp: 0, title: 'Yavru Dost', unlock: '🕶️ Gözlük' },
    { lvl: 2, xp: 80, title: 'Meraklı', unlock: '🧢 Bere' },
    { lvl: 3, xp: 180, title: 'Oyuncu', unlock: '🎧 Kulaklık' },
    { lvl: 4, xp: 320, title: 'Sadık Yoldaş', unlock: '🎀 Papyon' },
    { lvl: 5, xp: 500, title: 'Usta Dost', unlock: '👑 Altın Taç + Aura' },
    { lvl: 6, xp: 750, title: 'Dijital Efsane', unlock: '😇 Altın Hale' },
    { lvl: 7, xp: 1050, title: 'Büyük Büyücü', unlock: '🎩 Büyücü + Yıldız İzi' },
    { lvl: 8, xp: 1400, title: 'Ölümsüz Efsane', unlock: '⚡ Süper Aura' }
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

  const SIZE_MAP = { sm: 66, md: 84, lg: 104 };

  const SPEECH = {
    code: [
      'Kod akıyor, kahvem hazır! ☕',
      'Commit atmayı unutma, sonra üzülme!',
      'Bug yok gibi duruyor... şimdilik 👀',
      'Temiz mimari, mutlu pati!',
      'Derleniyor mu? Bir top at da bekleyelim 🎾',
      'Bu fonksiyon bayağı zarif olmuş!',
      'Ctrl + S alışkanlığı hayat kurtarır.',
      'StackOverflow bizi büyüttü be...',
      'Refactor zamanı gelmiş sanki 🔧',
      'Console.log unutma sakın!',
      'Testler yeşilse keyifler yerinde 💚',
      'Bir kahve daha mı? Ben varım! ☕',
      'Kod okunaklıysa kafalar rahat.',
      'Production cuma günü deploy edilmez! 😅',
      'Harika gidiyorsun, hız kesme!'
    ],
    video: [
      'Patlamış mısır hazır! 🍿',
      'Keyifli seyirler, ben sessizim.',
      'En iyi sahne geliyor gibi!',
      'Bir bölüm daha mı izleyeceğiz?',
      'Ses güzel geliyor, kulaklık takayım 🎧',
      'Bu kanal gerçekten kaliteliymiş.',
      'İzlemesi keyifli ama mola da ver!',
      'Mısır bitti, biraz daha mı alsak?',
      'Güzel seçim, beğendim! 👍',
      'Ekranın köşesinden ben de izliyorum 👀'
    ],
    shop: [
      'Fırsat mı bulduk yoksa? 🔍',
      'Fiyatları iyi karşılaştır dostum!',
      'Bütçeyi koruyoruz değil mi? 😅',
      'Bu ilan/ürün fena durmuyor!',
      'Sepete atmadan önce iki kere düşün.',
      'İndirim gerçek mi acaba?',
      'Yorumlara mutlaka göz at!',
      'Pazarlık payı var mıdır? 🤔',
      'Aynı ürün başka yerde daha ucuz olabilir.',
      'Favoriye ekle, biraz bekle bence!'
    ],
    read: [
      'İlginç şeyler okuyoruz bugün 📖',
      'Gündem yine bayağı yoğun.',
      'Bunu aklımda tuttum, güzel bilgi!',
      'Okumak gibisi yok gerçekten.',
      'Bu yazıyı kaydetmeye değer!',
      'Yeni bir şey daha öğrendik ✨',
      'Güzel yakaladın, devamını oku!',
      'Kısa ama öz bilgi candır.',
      'Başlık dikkat çekiciymiş 👀',
      'Ben de yanından okuyorum sessizce.'
    ],
    night: [
      'Gece geç oldu, biraz dinlen... 🌙',
      'Uykum geldi sanki... Zzz',
      'Gece kuşu modu aktif 🦉',
      'Gözlerin yorulmasın, ışığı kıs biraz.',
      'Saat bayağı ilerlemiş, su içtin mi?',
      'Gece sessizliğinde ekran başında biz ikimiz.',
      'Yarın sabah zor kalkmayalım 😅',
      'Birazdan kıvrılıp uyuyacağım...',
      'Gece mesaisi ağır olur, dikkat et.',
      'Yıldızlar çıktı, ben esniyorum 🌙'
    ],
    idle: [
      'Selam! Çift tıkla top atayım 🎾',
      'Lazer oyununa var mısın? 🔴',
      'Ekranda biraz turlayayım mı?',
      'Bugün harika bir gün olacak ✨',
      'Beni tutup istediğin yere taşıyabilirsin!',
      'Alt + P ile anında saklanırım.',
      'Üstüme tıkla, 12 farklı hareketim var!',
      'Biraz su içmeyi unutma 💧',
      'Omuzlarını dik tut, kambur durma!',
      'Köpük üflememi ister misin? 🫧',
      'Roket modunu denedin mi? 🚀',
      'Saklambaç oynayalım mı? 👀',
      'Sürpriz kutuda ne var acaba? 🎁',
      'Canın sıkıldıysa bir şaka patlatayım!',
      'Seviye atladıkça yeni aksesuar açılıyor 👑'
    ],
    inspect: [
      'Hmm, burası ilginçmiş 👀',
      'Ne yazıyor bakalım burada...',
      'Burayı dikkatli oku bence! 📖',
      'Güzel yakaladın, ben de baktım!',
      'Bu satır önemli gibi duruyor 🔍',
      'Burada ince bir detay var sanki!',
      'Vay, bu kısmı beğendim!',
      'Gözümden kaçmadı, okudum bile 👓',
      'Burası bayağı mantıklı yazılmış.',
      'Şu cümleye bir daha bak istersen!'
    ],
    tired: [
      'Çok koşturdum, yoruldum... 😮‍💨',
      'Biraz uyumam lazım sanki... 😴',
      'Gözlerim kapanıyor, biraz kestireyim...',
      'Enerjim düştü, kahve ya da uyku lazım ☕',
      'Patilerim ağrıdı, mola verelim mi?',
      'Şarjım %20 altına indi resmen 🔋',
      'Bir esneyip uyusam süper olur...',
      'Hızım kesildi, biraz dinleneyim 💤'
    ],
    jokes: [
      'Yazılımcı neden doğayı sevmez? Çok fazla bug var! 🐛',
      'Benim bilgisayarda çalışıyordu ama! 🤷',
      'Kahve biterse kod da biter, doğa kanunu ☕',
      '99 küçük bug vardı, 1ini düzelttim, 127 bug oldu 😅',
      'Bilgisayarım yavaş değil, sadece derin düşünüyor.',
      'Şifremi unuttum deyince "eski şifrenle aynı olamaz" dedi... 🙃',
      'Veritabanına giren kedi ne demiş? SELECT * FROM mama! 🐟',
      'CSS ortalamak mı? O işi bana bırakma 😂',
      'Uyku modu benim en sevdiğim özellik 💤',
      'Wi-Fi kopunca insanın gözü açılıyor resmen.',
      'Bir yazılımcının en kısa yalanı: "5 dakikaya biter!"',
      'Dark mode açmayan gözüne acımıyordur 🕶️'
    ],
    motivate: [
      'Harika iş çıkarıyorsun, pes etme! 💪',
      'Küçük adımlar büyük işler doğurur ✨',
      'Bugünkü emeğin yarının rahatlığı olacak!',
      'Odaklandığında önünde kimse duramaz 🔥',
      'Bir işi bitirmek, mükemmel olmasından iyidir.',
      'Senin tempona hayranım, devam! 🚀',
      'Zor görünen iş başlayınca kolaylaşır.',
      'Kendine 2 dakika nefes molası ver, sonra tam gaz!',
      'Her yeni gün yeni bir seviye demek 🏆',
      'Yaptığın her şey birikiyor, değerini bil 💛',
      'Bugün dünden bir adım ileridesin!',
      'Sakin kal, adım adım çözersin!'
    ],
    reactions: [
      'Nefis! Enerjim tavan yaptı 💛',
      'Mırrr... Çok iyi geldi! ♥',
      'Yakaladım! Reflekslerim hâlâ sağlam 🎾',
      'Süper oyundu, bir daha oynayalım! ✨',
      'Oh be, dinlendim! Devam edelim ⚡',
      'Dans zamanı, ritmi hissediyorum! 💃',
      'Havada 360 derece takla! 10 puan! 🤸',
      'Ohhh şöyle bir esneyince açıldım 🧘',
      'Taze kahve gibisi yok, zihin açıldı ☕',
      'Köpükler uçuyor, yakala bakalım! 🫧',
      'Roket motorları ateşlendi! 🚀',
      'Böö! Buldun beni! 👀',
      'Başım döndüüü... dünya dönüyor! 🌀',
      'Fareni yakaladım! Kaçamazsın 🎯',
      'Sürpriz kutu açıldı! Şanslı günün 🎁'
    ]
  };

  let state = { ...DEFAULT_STATE };
  let hostEl = null;
  let shadow = null;
  let els = null;
  let menuOpen = false;
  let menuTab = 'care';
  let currentX = Math.round(window.innerWidth * 0.78);
  let currentY = Math.round(window.innerHeight * 0.78);
  let targetX = currentX;
  let targetY = currentY;
  let facing = -1;
  let isWalking = false;
  let isSprinting = false;
  let isInspecting = false;
  let inspectUntil = 0;
  let isDragging = false;
  let jumpY = 0;
  let jumpVy = 0;
  let happyUntil = 0;
  let eatUntil = 0;
  let celebrateUntil = 0;
  let animMode = '';
  let animUntil = 0;
  let pounceTarget = null;
  let rocketTarget = null;
  let speechText = '';
  let speechUntil = 0;
  let speechGold = false;
  let ball = null;
  let laserUntil = 0;
  let laserTimerId = null;
  let hideSeekTimerId = null;
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let mouseDirty = false;
  let lastDustAt = 0;
  let lastTiredWarnAt = 0;
  let lastEnergySaveAt = 0;
  let lastFrame = performance.now();
  let lastRenderedKey = '';
  let lastClassKey = '';
  let walkDecisionTimer = null;
  let speechTimer = null;
  let passiveXpTimer = null;

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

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
        unlock: cur.unlock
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
      unlock: next.unlock
    };
  }

  function detectSiteContext() {
    const h = new Date().getHours();
    if (h >= 0 && h < 6) return 'night';
    const host = (window.location.hostname || '').toLowerCase();
    if (/github|gitlab|stackoverflow|localhost|127\.0\.0\.1|vercel|netlify|azure|learn\.microsoft|chatgpt|claude|aistudio|codepen|codesandbox|npmjs|linkedin/.test(host)) {
      return 'code';
    }
    if (/youtube|netflix|twitch|disneyplus|primevideo|kick\.com|blutv|exxen|gain|vimeo/.test(host)) {
      return 'video';
    }
    if (/sahibinden|trendyol|hepsiburada|amazon|n11|arabam|hepsiemlak|emlakjet|cimri|akakce|getir|migros/.test(host)) {
      return 'shop';
    }
    if (/wikipedia|medium|eksisozluk|reddit|x\.com|twitter|bundle|bbc|ntv|sozcu|hurriyet|webtekno|shiftdelete|donanimhaber/.test(host)) {
      return 'read';
    }
    return 'idle';
  }

  const siteCtx = detectSiteContext();

  function getPetSize() {
    return SIZE_MAP[state.size] || 84;
  }

  function isSleepingNow() {
    const now = Date.now();
    return Boolean(state.sleeping || (siteCtx === 'night' && !isWalking && now > happyUntil && now > laserUntil && now > animUntil && !ball));
  }

  function isTiredNow() {
    return (state.energy ?? 90) < 28 && !isSleepingNow();
  }

  function cancelActiveMotions() {
    clearTimeout(laserTimerId);
    clearTimeout(hideSeekTimerId);
    laserUntil = 0;
    ball = null;
    rocketTarget = null;
    pounceTarget = null;
    animMode = '';
    animUntil = 0;
    isWalking = false;
    isSprinting = false;
    isInspecting = false;
    inspectUntil = 0;
    if (els) {
      els.ball.style.display = 'none';
      els.laser.style.display = 'none';
    }
  }

  function positionBubble() {
    if (!els?.bubble) return;
    const sz = getPetSize();
    const below = currentY < 96;
    els.bubble.classList.toggle('below', below);
    const halfW = Math.min(130, (els.bubble.offsetWidth || 180) / 2);
    const center = currentX + sz / 2;
    const minC = halfW + 12;
    const maxC = Math.max(minC, window.innerWidth - halfW - 12);
    const shift = center < minC ? (minC - center) : center > maxC ? (maxC - center) : 0;
    els.bubble.style.setProperty('--td-bshift', `${Math.round(shift)}px`);
  }

  function updateBubble() {
    if (!els?.bubble) return;
    const show = Boolean(speechText && Date.now() < speechUntil && !menuOpen && state.visible);
    if (show) {
      if (els.bubble.textContent !== speechText) els.bubble.textContent = speechText;
      els.bubble.classList.toggle('gold', speechGold);
      els.bubble.classList.add('show');
      positionBubble();
    } else {
      els.bubble.classList.remove('show');
    }
  }

  function showSpeech(text, ms = 3600, gold = false) {
    if (!state.speech && !gold) return;
    speechText = text;
    speechUntil = Date.now() + ms;
    speechGold = gold;
    updateBubble();
  }

  function spawnParticle(symbol, color = '#ef4444', spread = 46) {
    if (!els?.particles) return;
    if (els.particles.childElementCount > 10) return;
    const p = document.createElement('span');
    p.className = 'td-particle';
    p.textContent = symbol;
    p.style.color = color;
    p.style.left = `${(Math.random() - 0.5) * spread}px`;
    els.particles.appendChild(p);
    setTimeout(() => p.remove(), 1100);
  }

  function spawnTrail(kind) {
    if (!els?.trails || !state.visible) return;
    if (els.trails.childElementCount > 14) return;
    const el = document.createElement('span');
    const sz = getPetSize();
    const offset = facing > 0 ? 10 : sz - 18;
    if (kind === 'fire') {
      el.className = 'td-trail-fire';
      el.textContent = Math.random() < 0.5 ? '🔥' : '✨';
    } else if (kind === 'bubble') {
      el.className = 'td-trail-bubble';
      el.textContent = '🫧';
    } else if (kind === 'star') {
      el.className = 'td-trail-star';
      el.textContent = '✦';
    } else {
      el.className = 'td-trail-dust';
    }
    el.style.left = `${Math.round(currentX + offset + (kind === 'bubble' ? (Math.random() - 0.5) * 40 : 0))}px`;
    el.style.top = `${Math.round(currentY + sz - (kind === 'bubble' ? 42 : kind === 'star' ? 22 : 12))}px`;
    els.trails.appendChild(el);
    setTimeout(() => el.remove(), kind === 'bubble' ? 1750 : 600);
  }

  function triggerHop(power = 7.4) {
    if (jumpY <= 1) jumpVy = power;
  }

  function findInterestingTextTarget() {
    const sz = getPetSize();
    const nodes = document.querySelectorAll('h1, h2, h3, p');
    const matches = [];
    const limit = Math.min(nodes.length, 45);
    for (let i = 0; i < limit; i++) {
      const el = nodes[i];
      if (!el || el.closest(`#${ROOT_ID}`)) continue;
      const txt = (el.textContent || '').trim();
      if (txt.length < 16 || txt.length > 240) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 90 && r.height > 14 && r.top > 95 && r.bottom < window.innerHeight - 65 && r.left >= 0 && r.right <= window.innerWidth) {
        matches.push(r);
        if (matches.length >= 10) break;
      }
    }
    if (matches.length === 0) return null;
    const r = pick(matches);
    const standOnLeft = r.left > sz + 20;
    const tx = standOnLeft
      ? clamp(r.left - sz * 0.72, 16, window.innerWidth - sz - 16)
      : clamp(r.right - sz * 0.25, 16, window.innerWidth - sz - 16);
    const ty = clamp(r.top + r.height * 0.5 - sz * 0.65, 64, window.innerHeight - sz - 12);
    return { x: tx, y: ty };
  }

  function buildAccessorySvg(acc) {
    if (acc === 'shades') {
      return `
        <g class="td-acc">
          <rect x="25" y="38" width="19" height="10.5" rx="3.5" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
          <rect x="52" y="38" width="19" height="10.5" rx="3.5" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
          <line x1="44" y1="42.5" x2="52" y2="42.5" stroke="#475569" stroke-width="2"/>
          <line x1="28.5" y1="41" x2="34.5" y2="45.5" stroke="rgba(255,255,255,0.5)" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="55.5" y1="41" x2="61.5" y2="45.5" stroke="rgba(255,255,255,0.5)" stroke-width="1.6" stroke-linecap="round"/>
        </g>`;
    }
    if (acc === 'beanie') {
      return `
        <g class="td-acc">
          <path d="M26 29 C26 11, 70 11, 70 29 Z" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.4"/>
          <rect x="23" y="25" width="50" height="7.5" rx="3.7" fill="#1e40af"/>
          <circle cx="48" cy="10.5" r="5" fill="#93c5fd"/>
        </g>`;
    }
    if (acc === 'headphones') {
      return `
        <g class="td-acc">
          <path d="M21 44 C21 13, 75 13, 75 44" fill="none" stroke="#1e293b" stroke-width="4.8" stroke-linecap="round"/>
          <rect x="15" y="36" width="9.5" height="18" rx="4.5" fill="#ef4444" stroke="#991b1b" stroke-width="1.3"/>
          <rect x="71.5" y="36" width="9.5" height="18" rx="4.5" fill="#ef4444" stroke="#991b1b" stroke-width="1.3"/>
        </g>`;
    }
    if (acc === 'bowtie') {
      return `
        <g class="td-acc">
          <polygon points="48,65 34,58.5 34,71.5" fill="#e11d48" stroke="#9f1239" stroke-width="1"/>
          <polygon points="48,65 62,58.5 62,71.5" fill="#e11d48" stroke="#9f1239" stroke-width="1"/>
          <circle cx="48" cy="65" r="3.8" fill="#fb7185" stroke="#9f1239" stroke-width="1"/>
        </g>`;
    }
    if (acc === 'crown') {
      return `
        <g class="td-acc">
          <polygon points="30,26 33,10 42,18.5 48,7 54,18.5 63,10 66,26" fill="url(#tdGoldGrad)" stroke="#b45309" stroke-width="1.4" stroke-linejoin="round"/>
          <circle cx="48" cy="19.5" r="2.3" fill="#ef4444"/>
          <circle cx="38" cy="21.5" r="1.8" fill="#3b82f6"/>
          <circle cx="58" cy="21.5" r="1.8" fill="#10b981"/>
        </g>`;
    }
    if (acc === 'halo') {
      return `
        <g class="td-acc td-halo-float">
          <ellipse cx="48" cy="9.5" rx="19" ry="4.8" fill="none" stroke="#facc15" stroke-width="3.6"/>
          <ellipse cx="48" cy="9.5" rx="19" ry="4.8" fill="none" stroke="#fef9c3" stroke-width="1.4"/>
        </g>`;
    }
    if (acc === 'wizard') {
      return `
        <g class="td-acc">
          <ellipse cx="48" cy="26" rx="27" ry="5.2" fill="#4c1d95"/>
          <polygon points="31,26 49,2 65,26" fill="#6d28d9" stroke="#4c1d95" stroke-width="1.4" stroke-linejoin="round"/>
          <rect x="33.5" y="21.5" width="29" height="4" rx="2" fill="#f59e0b"/>
          <circle cx="46" cy="15.5" r="2" fill="#fde047"/>
          <circle cx="54" cy="18.5" r="1.4" fill="#fde047"/>
        </g>`;
    }
    return '';
  }

  function buildPropSvg(ctx, sleeping, inspecting, coffeeBoost) {
    if (sleeping) {
      return `
        <g class="td-zzz-group">
          <text x="72" y="27" font-size="10" font-weight="800" fill="#818cf8" class="td-z1">z</text>
          <text x="78" y="19" font-size="13" font-weight="800" fill="#6366f1" class="td-z2">Z</text>
          <text x="85" y="11" font-size="15" font-weight="800" fill="#4f46e5" class="td-z3">Z</text>
        </g>`;
    }
    if (inspecting) {
      return `
        <g class="td-prop td-inspect-lens" transform="translate(72, 46)">
          <circle cx="10" cy="10" r="8" fill="rgba(186,230,253,0.78)" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="15.5" y1="15.5" x2="22" y2="22" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>
        </g>`;
    }
    if (ctx === 'code' || coffeeBoost) {
      const codingGlasses = ctx === 'code' && state.accessory !== 'shades' ? `
        <rect x="27.5" y="38.5" width="15.5" height="9.5" rx="2.8" fill="rgba(59,130,246,0.14)" stroke="#1e293b" stroke-width="1.7"/>
        <rect x="53" y="38.5" width="15.5" height="9.5" rx="2.8" fill="rgba(59,130,246,0.14)" stroke="#1e293b" stroke-width="1.7"/>
        <line x1="43" y1="43" x2="53" y2="43" stroke="#1e293b" stroke-width="1.7"/>` : '';
      return `
        ${codingGlasses}
        <g class="td-prop" transform="translate(72, 57)">
          <rect x="0" y="6" width="15" height="14.5" rx="3.2" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
          <path d="M15 9.5 C20 9.5, 20 17, 15 17" fill="none" stroke="#334155" stroke-width="1.6"/>
          <rect x="2" y="8" width="11" height="4" rx="1" fill="#78350f"/>
          <path d="M5 3 Q6.5 0 5 -3" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-linecap="round" class="td-steam"/>
          <path d="M10 3 Q11.5 0 10 -3" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-linecap="round" class="td-steam"/>
        </g>`;
    }
    if (ctx === 'video') {
      return `
        <g class="td-prop" transform="translate(73, 55)">
          <polygon points="2,8 17,8 14.5,22.5 4.5,22.5" fill="#ef4444" stroke="#b91c1c" stroke-width="1.2"/>
          <line x1="7.2" y1="8" x2="7.8" y2="22.5" stroke="#ffffff" stroke-width="2.1"/>
          <line x1="11.8" y1="8" x2="11.2" y2="22.5" stroke="#ffffff" stroke-width="2.1"/>
          <circle cx="5.2" cy="6" r="3.3" fill="#fef08a"/>
          <circle cx="9.6" cy="4.4" r="3.6" fill="#fde047"/>
          <circle cx="13.8" cy="6.2" r="3.1" fill="#fef08a"/>
        </g>`;
    }
    if (ctx === 'shop') {
      return `
        <g class="td-prop" transform="translate(73, 55)">
          <circle cx="9" cy="9" r="7" fill="rgba(186,230,253,0.7)" stroke="#0f172a" stroke-width="2"/>
          <line x1="14" y1="14" x2="20" y2="20" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round"/>
        </g>`;
    }
    if (ctx === 'read') {
      return `
        <g class="td-prop" transform="translate(71, 60)">
          <path d="M1 4 Q9 1 11 5 L11 18.5 Q7 15.5 1 17.5 Z" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
          <path d="M21 4 Q13 1 11 5 L11 18.5 Q15 15.5 21 17.5 Z" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
        </g>`;
    }
    return '';
  }

  function buildEyesSvg(mood, isRobot) {
    if (mood === 'happy') {
      const col = isRobot ? '#38bdf8' : '#1c1917';
      return `
        <path d="M31 45 Q36 38.5 41 45" fill="none" stroke="${col}" stroke-width="2.7" stroke-linecap="round"/>
        <path d="M55 45 Q60 38.5 65 45" fill="none" stroke="${col}" stroke-width="2.7" stroke-linecap="round"/>`;
    }
    if (mood === 'sleep') {
      const col = isRobot ? '#94a3b8' : '#1c1917';
      return `
        <path d="M31 44 Q36 46.5 41 44" fill="none" stroke="${col}" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M55 44 Q60 46.5 65 44" fill="none" stroke="${col}" stroke-width="2.3" stroke-linecap="round"/>`;
    }
    if (mood === 'tired') {
      const col = isRobot ? '#38bdf8' : '#1c1917';
      return `
        <path d="M31 42 L41 44" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="36" cy="45.5" r="2.6" fill="${col}"/>
        <path d="M65 42 L55 44" stroke="${col}" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="60" cy="45.5" r="2.6" fill="${col}"/>`;
    }
    if (isRobot) {
      return `
        <g class="td-eyes">
          <rect x="30.5" y="38.5" width="10" height="10" rx="3" fill="#0ea5e9"/>
          <rect x="55.5" y="38.5" width="10" height="10" rx="3" fill="#0ea5e9"/>
          <g class="td-pupils">
            <circle cx="35.5" cy="43.5" r="2.4" fill="#e0f2fe"/>
            <circle cx="60.5" cy="43.5" r="2.4" fill="#e0f2fe"/>
          </g>
        </g>`;
    }
    return `
      <g class="td-eyes">
        <circle cx="36" cy="44" r="5" fill="#ffffff"/>
        <circle cx="60" cy="44" r="5" fill="#ffffff"/>
        <g class="td-pupils">
          <circle cx="36" cy="44" r="3.4" fill="#1c1917"/>
          <circle cx="60" cy="44" r="3.4" fill="#1c1917"/>
          <circle cx="34.8" cy="42.4" r="1.25" fill="#ffffff"/>
          <circle cx="58.8" cy="42.4" r="1.25" fill="#ffffff"/>
        </g>
      </g>`;
  }

  function buildPetSvg() {
    const sleeping = isSleepingNow();
    const tired = isTiredNow();
    const now = Date.now();
    const happy = now < happyUntil || now < celebrateUntil || (animMode === 'dance' && now < animUntil);
    const eating = now < eatUntil;
    const inspecting = isInspecting && !isWalking && now < inspectUntil;
    const coffeeBoost = animMode === 'coffee' && now < animUntil;
    const mood = happy ? 'happy' : sleeping ? 'sleep' : tired ? 'tired' : 'normal';
    const lvlInfo = getLevelInfo(state.xp);
    const hasAura = lvlInfo.lvl >= 5;
    const hasSuperAura = lvlInfo.lvl >= 8;
    const accSvg = buildAccessorySvg(state.accessory);
    const propSvg = buildPropSvg(siteCtx, sleeping, inspecting, coffeeBoost);

    const defs = `
      <defs>
        <linearGradient id="tdCatGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fcd34d"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
        <linearGradient id="tdFoxGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#ea580c"/>
        </linearGradient>
        <linearGradient id="tdBotGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
        <linearGradient id="tdGoldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#eab308"/>
        </linearGradient>
        <radialGradient id="tdAuraGrad" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="${hasSuperAura ? 'rgba(168,85,247,0.34)' : 'rgba(250,204,21,0.3)'}"/>
          <stop offset="100%" stop-color="rgba(250,204,21,0)"/>
        </radialGradient>
      </defs>`;

    const auraSvg = hasAura ? `<circle cx="48" cy="54" r="44" fill="url(#tdAuraGrad)" class="td-aura"/>` : '';
    const mouthAnim = eating ? 'class="td-chomp"' : '';

    if (state.character === 'fox') {
      return `
        <svg viewBox="0 0 96 96" class="td-svg" aria-hidden="true">
          ${defs}
          ${auraSvg}
          <g class="td-tail-wrap">
            <path d="M24 72 C5 68, 4 44, 18 42 C27 41, 29 56, 26 67 Z" fill="url(#tdFoxGrad)" stroke="#c2410c" stroke-width="1.2"/>
            <path d="M11 51 C9 44, 15 41, 20.5 43.5 C18.5 49, 14.5 51.5, 11 51 Z" fill="#fff7ed"/>
          </g>
          <g class="td-body-anim">
            <ellipse cx="48" cy="70" rx="21.5" ry="16" fill="url(#tdFoxGrad)" stroke="#c2410c" stroke-width="1.2"/>
            <ellipse cx="48" cy="73" rx="12.5" ry="10" fill="#fff7ed"/>
            <ellipse class="td-paw-l" cx="37" cy="84" rx="6.2" ry="4.6" fill="#431407"/>
            <ellipse class="td-paw-r" cx="59" cy="84" rx="6.2" ry="4.6" fill="#431407"/>
            <g class="td-head-anim">
              <g class="td-ear-l">
                <polygon points="24,38 19,11 41,27" fill="#ea580c" stroke="#c2410c" stroke-width="1.2" stroke-linejoin="round"/>
                <polygon points="26,33 23.5,18 36,27" fill="#fed7aa"/>
              </g>
              <g class="td-ear-r">
                <polygon points="72,38 77,11 55,27" fill="#ea580c" stroke="#c2410c" stroke-width="1.2" stroke-linejoin="round"/>
                <polygon points="70,33 72.5,18 60,27" fill="#fed7aa"/>
              </g>
              <ellipse cx="48" cy="44" rx="25" ry="20" fill="url(#tdFoxGrad)" stroke="#c2410c" stroke-width="1.2"/>
              <path d="M24 47 C30 44, 38 49, 48 56 C58 49, 66 44, 72 47 C68 59, 58 64, 48 64 C38 64, 28 59, 24 47 Z" fill="#fff7ed"/>
              ${buildEyesSvg(mood, false)}
              <ellipse cx="48" cy="52" rx="3.4" ry="2.4" fill="#1c1917"/>
              <path ${mouthAnim} d="M44 56 Q48 59.5 52 56" fill="none" stroke="#431407" stroke-width="1.7" stroke-linecap="round"/>
              ${accSvg}
            </g>
            ${propSvg}
          </g>
        </svg>`;
    }

    if (state.character === 'robot') {
      return `
        <svg viewBox="0 0 96 96" class="td-svg" aria-hidden="true">
          ${defs}
          ${auraSvg}
          <g class="td-body-anim">
            <rect x="29" y="59" width="38" height="23" rx="9" fill="url(#tdBotGrad)" stroke="#475569" stroke-width="2"/>
            <rect x="38" y="65" width="20" height="10" rx="4" fill="#0f172a"/>
            <circle cx="43" cy="70" r="2.1" fill="#22c55e" class="td-led1"/>
            <circle cx="48" cy="70" r="2.1" fill="#facc15" class="td-led2"/>
            <circle cx="53" cy="70" r="2.1" fill="#38bdf8" class="td-led3"/>
            <rect class="td-paw-l" x="34" y="81" width="9.5" height="6" rx="3" fill="#475569"/>
            <rect class="td-paw-r" x="52.5" y="81" width="9.5" height="6" rx="3" fill="#475569"/>
            <g class="td-head-anim">
              <line x1="48" y1="22" x2="48" y2="12" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
              <circle cx="48" cy="10" r="4.4" fill="#f97316" class="td-antenna"/>
              <rect x="21.5" y="22.5" width="53" height="38.5" rx="13.5" fill="url(#tdBotGrad)" stroke="#475569" stroke-width="2"/>
              <rect x="27" y="28.5" width="42" height="26.5" rx="8.5" fill="#0f172a"/>
              ${buildEyesSvg(mood, true)}
              <path ${mouthAnim} d="M43 51 Q48 54.5 53 51" fill="none" stroke="#38bdf8" stroke-width="1.9" stroke-linecap="round"/>
              ${accSvg}
            </g>
            ${propSvg}
          </g>
        </svg>`;
    }

    return `
      <svg viewBox="0 0 96 96" class="td-svg" aria-hidden="true">
        ${defs}
        ${auraSvg}
        <g class="td-tail-wrap">
          <path d="M26 73 C9 70, 8 49, 19 48" fill="none" stroke="#f59e0b" stroke-width="7.8" stroke-linecap="round"/>
          <path d="M16 50 C14 48, 17 47, 19 48" fill="none" stroke="#fef3c7" stroke-width="4.2" stroke-linecap="round"/>
        </g>
        <g class="td-body-anim">
          <ellipse cx="48" cy="70" rx="21.5" ry="16" fill="url(#tdCatGrad)" stroke="#d97706" stroke-width="1.2"/>
          <ellipse cx="48" cy="73" rx="13" ry="10" fill="#fef3c7"/>
          <ellipse class="td-paw-l" cx="37" cy="84" rx="6.2" ry="4.6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
          <ellipse class="td-paw-r" cx="59" cy="84" rx="6.2" ry="4.6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
          <g class="td-head-anim">
            <g class="td-ear-l">
              <polygon points="25,38 22.5,13 42,27" fill="#f59e0b" stroke="#d97706" stroke-width="1.2" stroke-linejoin="round"/>
              <polygon points="28,33 26.5,20 38,28" fill="#fda4af"/>
            </g>
            <g class="td-ear-r">
              <polygon points="71,38 73.5,13 54,27" fill="#f59e0b" stroke="#d97706" stroke-width="1.2" stroke-linejoin="round"/>
              <polygon points="68,33 69.5,20 58,28" fill="#fda4af"/>
            </g>
            <ellipse cx="48" cy="44" rx="25" ry="20" fill="url(#tdCatGrad)" stroke="#d97706" stroke-width="1.2"/>
            <path d="M44 25 L46 31 M48 24 L48 31 M52 25 L50 31" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
            <ellipse cx="29.5" cy="49.5" rx="4.2" ry="2.2" fill="rgba(251,113,133,0.48)"/>
            <ellipse cx="66.5" cy="49.5" rx="4.2" ry="2.2" fill="rgba(251,113,133,0.48)"/>
            ${buildEyesSvg(mood, false)}
            <polygon points="45,50 51,50 48,53.5" fill="#fb7185"/>
            <path ${mouthAnim} d="M43 55 Q45.5 58.5 48 55 Q50.5 58.5 53 55" fill="none" stroke="#78350f" stroke-width="1.7" stroke-linecap="round"/>
            ${accSvg}
          </g>
          ${propSvg}
        </g>
      </svg>`;
  }

  function mountShadow() {
    if (hostEl) return;
    hostEl = document.createElement('div');
    hostEl.id = ROOT_ID;
    hostEl.style.cssText = 'position:fixed;inset:0;z-index:2147483645;pointer-events:none;';
    shadow = hostEl.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", Roboto, sans-serif; }
        .td-trail-layer { position: fixed; inset: 0; pointer-events: none; overflow: hidden; contain: layout style; }
        .td-trail-dust {
          position: fixed;
          width: 7px;
          height: 7px;
          border-radius: 99px;
          background: rgba(148, 163, 184, 0.48);
          animation: tdDust 0.52s ease-out forwards;
        }
        .td-trail-star {
          position: fixed;
          font-size: 11px;
          color: #f59e0b;
          animation: tdStarTrail 0.6s ease-out forwards;
        }
        .td-trail-fire {
          position: fixed;
          font-size: 15px;
          animation: tdStarTrail 0.52s ease-out forwards;
        }
        .td-trail-bubble {
          position: fixed;
          font-size: 18px;
          animation: tdBubbleFloat 1.7s ease-out forwards;
        }
        @keyframes tdDust {
          0% { opacity: 0.72; transform: scale(0.7) translateY(0); }
          100% { opacity: 0; transform: scale(1.7) translateY(-10px); }
        }
        @keyframes tdStarTrail {
          0% { opacity: 0.95; transform: scale(0.8) translateY(0) rotate(0deg); }
          100% { opacity: 0; transform: scale(1.3) translateY(-16px) rotate(45deg); }
        }
        @keyframes tdBubbleFloat {
          0% { opacity: 0.95; transform: translate(0, 0) scale(0.7); }
          50% { opacity: 0.9; transform: translate(14px, -55px) scale(1.1); }
          100% { opacity: 0; transform: translate(-10px, -120px) scale(1.35); }
        }

        .td-wrap {
          position: fixed;
          top: 0;
          left: 0;
          pointer-events: auto;
          user-select: none;
          will-change: transform;
        }
        .td-shadow {
          position: absolute;
          bottom: 2px;
          left: 50%;
          width: 56%;
          height: 8px;
          transform: translateX(-50%);
          border-radius: 99px;
          background: rgba(15, 23, 42, 0.18);
          pointer-events: none;
        }
        .td-pet {
          position: relative;
          cursor: pointer;
          will-change: transform;
          transition: opacity 0.22s ease;
        }
        .td-pet.stealth { opacity: 0.12; }
        .td-pet.dragging { cursor: grabbing; }
        .td-pet.dragging .td-body-anim { animation: tdDangle 0.4s ease-in-out infinite; transform-origin: 48px 20px; }
        .td-svg { width: 100%; height: 100%; display: block; overflow: visible; }
        .td-pet.flip .td-svg { transform: scaleX(-1); }
        .td-pet.flip .td-zzz-group { transform: scaleX(-1); transform-origin: 80px 20px; }

        .td-pet.idle .td-body-anim { transform-origin: 48px 86px; animation: tdBreathe 2.8s ease-in-out infinite; }
        .td-pet.inspect .td-head-anim { transform-origin: 48px 58px; animation: tdCurious 1.8s ease-in-out infinite; }
        .td-pet.sleep .td-body-anim { transform-origin: 48px 86px; animation: tdSleepBreathe 4s ease-in-out infinite; }
        .td-pet.walk .td-body-anim { transform-origin: 48px 86px; animation: tdWalk 0.32s ease-in-out infinite; }
        .td-pet.sprint .td-body-anim { transform-origin: 48px 86px; animation: tdWalk 0.18s ease-in-out infinite; }
        .td-pet.dance .td-body-anim { transform-origin: 48px 86px; animation: tdDance 0.42s ease-in-out infinite; }
        .td-pet.somersault .td-body-anim { transform-origin: 48px 54px; animation: tdFlip360 0.65s ease-in-out infinite; }
        .td-pet.stretch .td-body-anim { transform-origin: 48px 86px; animation: tdStretch 1.4s ease-in-out infinite; }
        .td-pet.spin .td-body-anim { transform-origin: 48px 54px; animation: tdSpin720 0.45s linear infinite; }
        .td-pet.walk .td-paw-l, .td-pet.sprint .td-paw-l { animation: tdPawL 0.26s ease-in-out infinite; }
        .td-pet.walk .td-paw-r, .td-pet.sprint .td-paw-r { animation: tdPawR 0.26s ease-in-out infinite; }

        .td-tail-wrap { transform-origin: 25px 70px; animation: tdTail 2s ease-in-out infinite; }
        .td-ear-l { transform-origin: 32px 32px; animation: tdEarL 5s ease-in-out infinite; }
        .td-ear-r { transform-origin: 64px 32px; animation: tdEarR 6.2s ease-in-out infinite; }
        .td-eyes { transform-origin: 48px 44px; animation: tdBlink 4.6s infinite; }
        .td-chomp { transform-origin: 48px 56px; animation: tdChomp 0.22s ease-in-out infinite; }
        .td-inspect-lens { animation: tdLens 1.6s ease-in-out infinite; }
        .td-steam { animation: tdSteam 1.6s ease-in-out infinite; }
        .td-aura { transform-origin: 48px 54px; animation: tdAura 3s ease-in-out infinite; }
        .td-halo-float { animation: tdHalo 2.2s ease-in-out infinite; }
        .td-antenna { animation: tdGlow 1.6s ease-in-out infinite; }
        .td-led1 { animation: tdGlow 1.1s ease-in-out infinite; }
        .td-led2 { animation: tdGlow 1.1s ease-in-out 0.3s infinite; }
        .td-led3 { animation: tdGlow 1.1s ease-in-out 0.6s infinite; }
        .td-z1 { animation: tdZzz 2.2s ease-in-out infinite; }
        .td-z2 { animation: tdZzz 2.2s ease-in-out 0.4s infinite; }
        .td-z3 { animation: tdZzz 2.2s ease-in-out 0.8s infinite; }

        @keyframes tdBreathe { 0%,100% { transform: scaleY(1) translateY(0); } 50% { transform: scaleY(1.035) scaleX(0.985) translateY(-1.5px); } }
        @keyframes tdDance { 0%,100% { transform: rotate(-9deg) translateY(0) scaleY(1); } 25% { transform: rotate(0deg) translateY(-7px) scaleY(1.06); } 50% { transform: rotate(9deg) translateY(0) scaleY(0.95); } 75% { transform: rotate(0deg) translateY(-7px) scaleY(1.06); } }
        @keyframes tdFlip360 { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes tdSpin720 { 0% { transform: rotate(0deg) scale(1.04); } 100% { transform: rotate(360deg) scale(1.04); } }
        @keyframes tdStretch { 0%,100% { transform: scaleX(1) scaleY(1); } 45% { transform: scaleX(1.22) scaleY(0.84) translateY(4px); } 75% { transform: scaleX(0.92) scaleY(1.14) translateY(-4px); } }
        @keyframes tdCurious { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(7deg); } }
        @keyframes tdLens { 0%,100% { transform: translate(72px, 46px) rotate(0deg); } 50% { transform: translate(75px, 43px) rotate(-8deg); } }
        @keyframes tdSleepBreathe { 0%,100% { transform: scaleY(0.94) scaleX(1.04) translateY(3px); } 50% { transform: scaleY(0.98) scaleX(1.01) translateY(1.5px); } }
        @keyframes tdWalk { 0%,100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(-5px) scaleY(1.05); } }
        @keyframes tdDangle { 0%,100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
        @keyframes tdPawL { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4.5px); } }
        @keyframes tdPawR { 0%,100% { transform: translateY(-4.5px); } 50% { transform: translateY(0); } }
        @keyframes tdTail { 0%,100% { transform: rotate(-5deg); } 50% { transform: rotate(12deg); } }
        @keyframes tdEarL { 0%,88%,100% { transform: rotate(0deg); } 92% { transform: rotate(-9deg); } 96% { transform: rotate(2deg); } }
        @keyframes tdEarR { 0%,86%,100% { transform: rotate(0deg); } 91% { transform: rotate(9deg); } 95% { transform: rotate(-2deg); } }
        @keyframes tdBlink { 0%,93%,100% { transform: scaleY(1); } 96.5% { transform: scaleY(0.08); } }
        @keyframes tdChomp { 0%,100% { transform: scaleY(1); } 50% { transform: scaleY(1.45); } }
        @keyframes tdSteam { 0%,100% { opacity: 0.25; transform: translateY(0); } 50% { opacity: 0.92; transform: translateY(-2.5px); } }
        @keyframes tdAura { 0%,100% { opacity: 0.65; transform: scale(0.96); } 50% { opacity: 1; transform: scale(1.05); } }
        @keyframes tdHalo { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2.2px); } }
        @keyframes tdZzz { 0%,100% { opacity: 0.25; transform: translate(0, 2px); } 50% { opacity: 1; transform: translate(4px, -6px); } }
        @keyframes tdGlow { 0%,100% { opacity: 0.55; } 50% { opacity: 1; } }

        .td-bubble {
          position: absolute;
          bottom: calc(100% + 8px);
          left: 50%;
          transform: translateX(calc(-50% + var(--td-bshift, 0px)));
          width: max-content;
          min-width: 130px;
          max-width: 260px;
          background: rgba(255, 255, 255, 0.98);
          color: #1c1917;
          border: 1px solid #fed7aa;
          border-radius: 11px;
          padding: 7px 12px;
          font-size: 12px;
          font-weight: 600;
          white-space: normal;
          word-break: normal;
          overflow-wrap: break-word;
          text-align: center;
          line-height: 1.38;
          box-shadow: 0 8px 22px rgba(15, 23, 42, 0.16);
          pointer-events: none;
          opacity: 0;
          transition: opacity .16s ease;
        }
        .td-bubble.below {
          bottom: auto;
          top: calc(100% + 8px);
        }
        .td-bubble.gold {
          background: linear-gradient(135deg, #fef9c3, #fde047);
          border-color: #eab308;
          color: #713f12;
          font-weight: 800;
        }
        .td-bubble.show { opacity: 1; }
        .td-bubble::after {
          content: "";
          position: absolute;
          top: 100%;
          left: 50%;
          margin-left: -5px;
          border-width: 5px;
          border-style: solid;
          border-color: #ffffff transparent transparent transparent;
        }
        .td-bubble.below::after {
          top: auto;
          bottom: 100%;
          border-color: transparent transparent #ffffff transparent;
        }
        .td-bubble.gold::after { border-top-color: #fde047; }
        .td-bubble.gold.below::after { border-top-color: transparent; border-bottom-color: #fde047; }

        .td-particles { position: absolute; top: 0; left: 50%; pointer-events: none; }
        .td-particle {
          position: absolute;
          font-size: 15px;
          font-weight: 800;
          animation: tdFloatUp 1.05s ease-out forwards;
        }
        @keyframes tdFloatUp {
          0% { opacity: 1; transform: translateY(0) scale(0.75); }
          100% { opacity: 0; transform: translateY(-48px) scale(1.25); }
        }

        .td-menu {
          position: absolute;
          bottom: calc(100% + 12px);
          left: 50%;
          transform: translateX(-50%);
          width: 256px;
          background: #ffffff;
          border: 1px solid #f1e6d8;
          border-top: 3px solid #f97316;
          border-radius: 13px;
          box-shadow: 0 18px 44px rgba(15, 23, 42, 0.22);
          padding: 10px 11px;
          color: #1c1917;
          pointer-events: auto;
          display: none;
        }
        .td-menu.open { display: block; }
        .td-menu.below { bottom: auto; top: calc(100% + 12px); }
        .td-mhead { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 4px; }
        .td-mname { font-size: 13px; font-weight: 800; color: #1c1917; }
        .td-mlvl { font-size: 10px; font-weight: 700; background: #fff7ed; color: #c2410c; border: 1px solid #fed7aa; padding: 1.5px 7px; border-radius: 99px; }
        .td-mrank { font-size: 10.5px; color: #78716c; margin-bottom: 7px; display: flex; justify-content: space-between; }
        .td-mbars { display: flex; flex-direction: column; gap: 3.5px; margin-bottom: 8px; }
        .td-mbrow { display: flex; align-items: center; gap: 6px; font-size: 10.5px; font-weight: 600; color: #57534e; }
        .td-mbrow span:first-child { width: 48px; }
        .td-track { flex: 1; height: 5.5px; background: #f5efe6; border-radius: 99px; overflow: hidden; }
        .td-fill { height: 100%; border-radius: 99px; transition: width .2s ease; }
        .td-fill.h { background: linear-gradient(90deg, #f59e0b, #ea580c); }
        .td-fill.m { background: linear-gradient(90deg, #10b981, #059669); }
        .td-fill.e { background: linear-gradient(90deg, #0ea5e9, #2563eb); }
        .td-mtabs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; background: #f5efe6; padding: 2px; border-radius: 8px; margin-bottom: 7px; }
        .td-mtab { border: none; background: transparent; color: #57534e; font-size: 10.5px; font-weight: 700; padding: 4px; border-radius: 6px; cursor: pointer; }
        .td-mtab.active { background: #ffffff; color: #1c1917; box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
        .td-mgrid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 4.5px; max-height: 175px; overflow-y: auto; }
        .td-mbtn {
          border: 1px solid #ede2d4;
          background: #fffaf3;
          color: #292524;
          font-size: 10.8px;
          font-weight: 700;
          padding: 6px 5px;
          border-radius: 7px;
          cursor: pointer;
          transition: all .12s ease;
        }
        .td-mbtn:hover { background: #ffedd5; border-color: #fdba74; color: #9a3412; }
        .td-mbtn.full { grid-column: span 2; background: #f8fafc; border-color: #e2e8f0; color: #64748b; font-weight: 600; margin-top: 4px; }
        .td-mbtn.full:hover { background: #f1f5f9; color: #0f172a; }

        .td-ball {
          position: fixed;
          top: 0;
          left: 0;
          width: 20px;
          height: 20px;
          border-radius: 99px;
          background: radial-gradient(circle at 32% 32%, #d9f99d, #65a30d);
          border: 1.5px solid #3f6212;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.28);
          pointer-events: none;
          display: none;
          will-change: transform;
        }
        .td-laser {
          position: fixed;
          top: 0;
          left: 0;
          width: 16px;
          height: 16px;
          border-radius: 99px;
          background: radial-gradient(circle, #ffffff 0%, #ef4444 45%, rgba(239,68,68,0) 75%);
          box-shadow: 0 0 16px 5px rgba(239, 68, 68, 0.75);
          pointer-events: none;
          display: none;
          margin-left: -8px;
          margin-top: -8px;
          will-change: transform;
        }
        @media print {
          .td-wrap, .td-trail-layer, .td-ball, .td-laser { display: none !important; }
        }
      </style>
      <div id="tdTrailLayer" class="td-trail-layer"></div>
      <div id="tdBall" class="td-ball"></div>
      <div id="tdLaser" class="td-laser"></div>
      <div id="tdWrap" class="td-wrap">
        <div id="tdBubble" class="td-bubble"></div>
        <div id="tdMenu" class="td-menu"></div>
        <div id="tdParticles" class="td-particles"></div>
        <div id="tdShadow" class="td-shadow"></div>
        <div id="tdPet" class="td-pet idle"></div>
      </div>
    `;
    document.documentElement.appendChild(hostEl);
    els = {
      trails: shadow.getElementById('tdTrailLayer'),
      ball: shadow.getElementById('tdBall'),
      laser: shadow.getElementById('tdLaser'),
      wrap: shadow.getElementById('tdWrap'),
      bubble: shadow.getElementById('tdBubble'),
      menu: shadow.getElementById('tdMenu'),
      particles: shadow.getElementById('tdParticles'),
      shadow: shadow.getElementById('tdShadow'),
      pet: shadow.getElementById('tdPet'),
      pupils: null
    };
    bindPetEvents();
  }

  function renderMenu() {
    if (!els?.menu) return;
    if (!menuOpen) {
      els.menu.classList.remove('open');
      return;
    }
    const info = getLevelInfo(state.xp);
    const h = Math.round(clamp(state.hunger, 0, 100));
    const hp = Math.round(clamp(state.happiness, 0, 100));
    const en = Math.round(clamp(state.energy ?? 90, 0, 100));
    els.menu.classList.add('open');
    els.menu.classList.toggle('below', currentY < 290);

    const gridHtml = menuTab === 'care' ? `
      <button type="button" class="td-mbtn" data-act="feed">🍖 Besle</button>
      <button type="button" class="td-mbtn" data-act="pet">♥ Sev</button>
      <button type="button" class="td-mbtn" data-act="ball">🎾 Top At</button>
      <button type="button" class="td-mbtn" data-act="laser">🔴 Lazer</button>
      <button type="button" class="td-mbtn" data-act="inspect">👀 Yazı Bak</button>
      <button type="button" class="td-mbtn" data-act="sleep">${state.sleeping ? '☀️ Uyandır' : '💤 Uyut'}</button>
    ` : `
      <button type="button" class="td-mbtn" data-act="dance">💃 Dans Et</button>
      <button type="button" class="td-mbtn" data-act="flip">🤸 Takla At</button>
      <button type="button" class="td-mbtn" data-act="stretch">🧘 Esne</button>
      <button type="button" class="td-mbtn" data-act="coffee">☕ Kahve İç</button>
      <button type="button" class="td-mbtn" data-act="bubbles">🫧 Köpük</button>
      <button type="button" class="td-mbtn" data-act="gift">🎁 Sürpriz</button>
      <button type="button" class="td-mbtn" data-act="rocket">🚀 Roket</button>
      <button type="button" class="td-mbtn" data-act="joke">🎭 Şaka Yap</button>
      <button type="button" class="td-mbtn" data-act="motivate">💪 Motive Et</button>
      <button type="button" class="td-mbtn" data-act="hideSeek">🫥 Saklambaç</button>
      <button type="button" class="td-mbtn" data-act="spin">🌀 Dön</button>
      <button type="button" class="td-mbtn" data-act="pounce">🎯 Fare Kap</button>
    `;

    els.menu.innerHTML = `
      <div class="td-mhead">
        <span class="td-mname">${state.name || 'Mochi'}</span>
        <span class="td-mlvl">Sv. ${info.lvl} • ${info.title}</span>
      </div>
      <div class="td-mrank">
        <span>🔥 ${state.streakDays || 1} gün seri</span>
        <span>${info.curXp}/${info.needXp} XP</span>
      </div>
      <div class="td-mbars">
        <div class="td-mbrow"><span>Tokluk</span><div class="td-track"><div class="td-fill h" style="width:${h}%"></div></div><span>${h}%</span></div>
        <div class="td-mbrow"><span>Mutluluk</span><div class="td-track"><div class="td-fill m" style="width:${hp}%"></div></div><span>${hp}%</span></div>
        <div class="td-mbrow"><span>Enerji</span><div class="td-track"><div class="td-fill e" style="width:${en}%"></div></div><span>${en}%</span></div>
      </div>
      <div class="td-mtabs">
        <button type="button" class="td-mtab ${menuTab === 'care' ? 'active' : ''}" data-mtab="care">Bakım & Oyun</button>
        <button type="button" class="td-mtab ${menuTab === 'fun' ? 'active' : ''}" data-mtab="fun">Aksiyonlar (12)</button>
      </div>
      <div class="td-mgrid">${gridHtml}</div>
      <button type="button" class="td-mbtn full" data-act="hide">👁️ Sakla (Alt + P)</button>
    `;

    const petW = getPetSize();
    const minLeft = 136;
    const maxLeft = Math.max(minLeft, window.innerWidth - 136);
    const center = currentX + petW / 2;
    const shift = center < minLeft ? (minLeft - center) : center > maxLeft ? (maxLeft - center) : 0;
    els.menu.style.transform = `translateX(calc(-50% + ${Math.round(shift)}px))`;

    els.menu.querySelectorAll('[data-mtab]').forEach((t) => {
      t.addEventListener('click', (e) => {
        e.stopPropagation();
        menuTab = t.dataset.mtab;
        renderMenu();
      });
    });

    els.menu.querySelectorAll('[data-act]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        handleAction(b.dataset.act);
      });
    });
  }

  function ensureDailyReset() {
    const today = todayStr();
    if (state.dailyDate !== today) {
      if (state.lastVisitDay) {
        const prev = new Date(state.lastVisitDay + 'T00:00:00');
        const cur = new Date(today + 'T00:00:00');
        const diffDays = Math.round((cur - prev) / 86400000);
        if (diffDays === 1) state.streakDays = (state.streakDays || 1) + 1;
        else if (diffDays > 1) state.streakDays = 1;
      } else {
        state.streakDays = 1;
      }
      state.lastVisitDay = today;
      state.dailyDate = today;
      state.dailyFeed = 0;
      state.dailyPlay = 0;
      state.dailyPet = 0;
      state.dailyRewarded = { feed: false, play: false, pet: false };
    }
  }

  function isContextValid() {
    try {
      return typeof chrome !== 'undefined' && Boolean(chrome?.runtime?.id && chrome?.storage?.local);
    } catch (_) {
      return false;
    }
  }

  async function saveState() {
    if (!isContextValid()) {
      clearInterval(passiveXpTimer);
      clearTimeout(walkDecisionTimer);
      clearTimeout(speechTimer);
      return;
    }
    state.lastTick = Date.now();
    try {
      await chrome.storage.local.set({ [STORAGE_KEY]: state });
    } catch (_) {}
  }

  function gainXp(amount) {
    const prev = getLevelInfo(state.xp);
    state.xp += amount;
    const next = getLevelInfo(state.xp);
    if (next.lvl > prev.lvl) {
      celebrateUntil = Date.now() + 3400;
      triggerHop(10.5);
      ['🎉', '✨', '⭐', '💛'].forEach((sym, i) => {
        setTimeout(() => spawnParticle(sym, '#eab308', 66), i * 130);
      });
      const lvlEntry = LEVELS.find((l) => l.lvl === next.lvl);
      const unlockTxt = lvlEntry ? ` • ${lvlEntry.unlock} açıldı!` : '!';
      showSpeech(`🎉 Seviye ${next.lvl}: ${next.title}${unlockTxt}`, 5200, true);
    }
  }

  function checkDailyBonus(kind) {
    ensureDailyReset();
    if (!state.dailyRewarded) state.dailyRewarded = { feed: false, play: false, pet: false };
    if (kind === 'feed' && state.dailyFeed >= 1 && !state.dailyRewarded.feed) {
      state.dailyRewarded.feed = true;
      gainXp(30);
      showSpeech('🎯 Günlük görev: Besleme (+30 XP)', 3400, true);
    } else if (kind === 'play' && state.dailyPlay >= 1 && !state.dailyRewarded.play) {
      state.dailyRewarded.play = true;
      gainXp(30);
      showSpeech('🎯 Günlük görev: Oyun (+30 XP)', 3400, true);
    } else if (kind === 'pet' && state.dailyPet >= 3 && !state.dailyRewarded.pet) {
      state.dailyRewarded.pet = true;
      gainXp(25);
      showSpeech('🎯 Günlük görev: 3x Sevgi (+25 XP)', 3400, true);
    }
  }

  function drainEnergy(amount) {
    state.energy = clamp((state.energy ?? 90) - amount, 0, 100);
    const now = Date.now();
    if (state.energy <= 10 && !state.sleeping) {
      cancelActiveMotions();
      state.sleeping = true;
      showSpeech('Çok yoruldum, biraz uyumam lazım... 😴', 4200);
      saveState();
      renderPet(true);
      return true;
    }
    if (state.energy < 28 && now - lastTiredWarnAt > 18000) {
      lastTiredWarnAt = now;
      showSpeech(pick(SPEECH.tired), 3800);
    }
    return false;
  }

  function launchBall() {
    cancelActiveMotions();
    if ((state.energy ?? 90) < 12) {
      showSpeech('Çok yorgunum, biraz uyuyayım ya da kahve ver ☕', 3200);
      renderPet(true);
      return;
    }
    const sz = getPetSize();
    const pad = 48;
    const tx = clamp(pad + Math.random() * (window.innerWidth - pad * 2), pad, window.innerWidth - pad);
    const ty = clamp(90 + Math.random() * (window.innerHeight - 170), 90, window.innerHeight - 70);
    ball = {
      x: currentX + sz / 2,
      y: currentY + sz / 2,
      targetX: tx,
      targetY: ty,
      arc: 0,
      arcV: 9,
      rot: 0
    };
    state.sleeping = false;
    menuOpen = false;
    renderMenu();
    triggerHop(6);
    showSpeech('Yakalıyoooorum! 🎾', 2000);
    renderPet(true);
  }

  function startLaserGame() {
    cancelActiveMotions();
    if ((state.energy ?? 90) < 12) {
      showSpeech('Çok yorgunum, önce biraz uyuyayım 😴', 3200);
      renderPet(true);
      return;
    }
    laserUntil = Date.now() + 10000;
    state.sleeping = false;
    menuOpen = false;
    renderMenu();
    triggerHop(6.5);
    showSpeech('Lazer! Fareni ekranda gezdir! 🔴', 2800);
    renderPet(true);
    laserTimerId = setTimeout(async () => {
      if (laserUntil > 0 && Date.now() >= laserUntil) {
        laserUntil = 0;
        isWalking = false;
        isSprinting = false;
        if (els?.laser) els.laser.style.display = 'none';
        state.dailyPlay = (state.dailyPlay || 0) + 1;
        state.happiness = clamp(state.happiness + 15, 0, 100);
        happyUntil = Date.now() + 2400;
        gainXp(20);
        checkDailyBonus('play');
        drainEnergy(14);
        spawnParticle('🔴', '#ef4444');
        if (!state.sleeping) showSpeech(SPEECH.reactions[3], 2600);
        await saveState();
        renderPet(true);
      }
    }, 10100);
  }

  function goInspectText() {
    cancelActiveMotions();
    const spot = findInterestingTextTarget();
    if (!spot) {
      showSpeech('Burada okuyacak başlık bulamadım 👀', 2400);
      renderPet(true);
      return;
    }
    targetX = spot.x;
    targetY = spot.y;
    isWalking = true;
    isInspecting = true;
    inspectUntil = Date.now() + 7500;
    state.sleeping = false;
    menuOpen = false;
    renderMenu();
    facing = targetX >= currentX ? 1 : -1;
    showSpeech('Bakalım burada ne yazıyor... 👀', 2400);
    renderPet(true);
  }

  async function handleAction(act) {
    ensureDailyReset();
    const now = Date.now();
    if (act === 'ball') {
      launchBall();
      return;
    }
    if (act === 'laser') {
      startLaserGame();
      return;
    }
    if (act === 'inspect') {
      goInspectText();
      return;
    }

    cancelActiveMotions();

    if (act === 'feed') {
      state.hunger = clamp(state.hunger + 24, 0, 100);
      state.happiness = clamp(state.happiness + 8, 0, 100);
      state.energy = clamp((state.energy ?? 90) + 15, 0, 100);
      state.dailyFeed = (state.dailyFeed || 0) + 1;
      state.sleeping = false;
      eatUntil = now + 2000;
      happyUntil = now + 2400;
      triggerHop(5.5);
      gainXp(15);
      checkDailyBonus('feed');
      const foodSym = state.character === 'robot' ? '⚡' : state.character === 'fox' ? '🍗' : '🐟';
      spawnParticle(foodSym, '#f97316');
      showSpeech(SPEECH.reactions[0], 2600);
      await saveState();
      renderPet(true);
    } else if (act === 'pet') {
      state.happiness = clamp(state.happiness + 14, 0, 100);
      state.petsCount = (state.petsCount || 0) + 1;
      state.dailyPet = (state.dailyPet || 0) + 1;
      state.sleeping = false;
      happyUntil = now + 2400;
      triggerHop(6.2);
      gainXp(10);
      checkDailyBonus('pet');
      spawnParticle('♥', '#ef4444');
      showSpeech(SPEECH.reactions[1], 2400);
      await saveState();
      renderPet(true);
    } else if (act === 'dance') {
      state.sleeping = false;
      menuOpen = false;
      animMode = 'dance';
      animUntil = now + 3200;
      state.happiness = clamp(state.happiness + 12, 0, 100);
      gainXp(12);
      drainEnergy(6);
      ['🎵', '🎶', '✨'].forEach((s, i) => setTimeout(() => spawnParticle(s, '#8b5cf6', 54), i * 300));
      showSpeech(SPEECH.reactions[5], 3000);
      await saveState();
      renderPet(true);
    } else if (act === 'flip') {
      state.sleeping = false;
      menuOpen = false;
      animMode = 'somersault';
      animUntil = now + 1300;
      triggerHop(11.5);
      state.happiness = clamp(state.happiness + 10, 0, 100);
      gainXp(12);
      drainEnergy(7);
      spawnParticle('⭐', '#eab308');
      showSpeech(SPEECH.reactions[6], 2600);
      await saveState();
      renderPet(true);
    } else if (act === 'stretch') {
      state.sleeping = false;
      menuOpen = false;
      animMode = 'stretch';
      animUntil = now + 2600;
      state.energy = clamp((state.energy ?? 80) + 10, 0, 100);
      gainXp(8);
      spawnParticle('✨', '#10b981');
      showSpeech(SPEECH.reactions[7], 2600);
      await saveState();
      renderPet(true);
    } else if (act === 'coffee') {
      state.sleeping = false;
      menuOpen = false;
      animMode = 'coffee';
      animUntil = now + 3600;
      state.energy = clamp((state.energy ?? 70) + 25, 0, 100);
      state.happiness = clamp(state.happiness + 10, 0, 100);
      happyUntil = now + 2600;
      gainXp(12);
      spawnParticle('☕', '#78350f');
      showSpeech(SPEECH.reactions[8], 3000);
      await saveState();
      renderPet(true);
    } else if (act === 'bubbles') {
      state.sleeping = false;
      menuOpen = false;
      happyUntil = now + 2400;
      state.happiness = clamp(state.happiness + 10, 0, 100);
      gainXp(10);
      for (let i = 0; i < 6; i++) {
        setTimeout(() => spawnTrail('bubble'), i * 160);
      }
      showSpeech(SPEECH.reactions[9], 2800);
      await saveState();
      renderPet(true);
    } else if (act === 'gift') {
      state.sleeping = false;
      menuOpen = false;
      happyUntil = now + 2800;
      triggerHop(9);
      const reward = Math.floor(Math.random() * 3);
      if (reward === 0) {
        gainXp(35);
        showSpeech('🎁 Sürpriz Kutu: +35 Bonus XP!', 3600, true);
      } else if (reward === 1) {
        state.energy = 100;
        state.hunger = 100;
        gainXp(15);
        showSpeech('🎁 Sürpriz Kutu: Enerji & Tokluk %100!', 3600, true);
      } else {
        state.happiness = 100;
        gainXp(25);
        showSpeech('🎁 Sürpriz Kutu: Altın Konfeti +25 XP!', 3600, true);
      }
      ['🎁', '✨', '🎉'].forEach((s, i) => setTimeout(() => spawnParticle(s, '#f59e0b', 60), i * 140));
      await saveState();
      renderPet(true);
    } else if (act === 'rocket') {
      if ((state.energy ?? 90) < 12) {
        showSpeech('Roket için yakıtım yok, biraz uyuyayım 😴', 2800);
        renderPet(true);
        return;
      }
      state.sleeping = false;
      menuOpen = false;
      const sz = getPetSize();
      rocketTarget = {
        x: clamp(currentX > window.innerWidth / 2 ? 40 : window.innerWidth - sz - 40, 20, window.innerWidth - sz - 20),
        y: clamp(80 + Math.random() * (window.innerHeight - 180), 80, window.innerHeight - sz - 20)
      };
      facing = rocketTarget.x >= currentX ? 1 : -1;
      showSpeech(SPEECH.reactions[10], 2400);
      renderPet(true);
    } else if (act === 'joke') {
      state.sleeping = false;
      menuOpen = false;
      happyUntil = now + 3000;
      triggerHop(5);
      gainXp(8);
      spawnParticle('😂', '#f59e0b');
      showSpeech(pick(SPEECH.jokes), 5200);
      await saveState();
      renderPet(true);
    } else if (act === 'motivate') {
      state.sleeping = false;
      menuOpen = false;
      happyUntil = now + 3000;
      triggerHop(6);
      gainXp(8);
      spawnParticle('💪', '#10b981');
      showSpeech(pick(SPEECH.motivate), 4600, true);
      await saveState();
      renderPet(true);
    } else if (act === 'hideSeek') {
      state.sleeping = false;
      menuOpen = false;
      animMode = 'stealth';
      animUntil = now + 1500;
      showSpeech('1... 2... 3... Saklandım! 🫥', 1400);
      renderPet(true);
      hideSeekTimerId = setTimeout(async () => {
        const sz = getPetSize();
        currentX = clamp(40 + Math.random() * (window.innerWidth - sz - 80), 20, window.innerWidth - sz - 20);
        currentY = clamp(90 + Math.random() * (window.innerHeight - sz - 140), 70, window.innerHeight - sz - 20);
        targetX = currentX;
        targetY = currentY;
        animMode = '';
        animUntil = 0;
        happyUntil = Date.now() + 2400;
        triggerHop(9);
        gainXp(12);
        spawnParticle('👀', '#6366f1');
        showSpeech(SPEECH.reactions[11], 2800);
        await saveState();
        renderPet(true);
      }, 1500);
    } else if (act === 'spin') {
      state.sleeping = false;
      menuOpen = false;
      animMode = 'spin';
      animUntil = now + 1400;
      gainXp(10);
      drainEnergy(5);
      spawnParticle('💫', '#8b5cf6');
      showSpeech(SPEECH.reactions[12], 2600);
      await saveState();
      renderPet(true);
    } else if (act === 'pounce') {
      if ((state.energy ?? 90) < 12) {
        showSpeech('Fareyi yakalayacak halim yok, yoruldum 😴', 2800);
        renderPet(true);
        return;
      }
      state.sleeping = false;
      menuOpen = false;
      const sz = getPetSize();
      pounceTarget = {
        x: clamp(mouseX - sz / 2, 16, window.innerWidth - sz - 16),
        y: clamp(mouseY - sz / 2, 56, window.innerHeight - sz - 12)
      };
      facing = pounceTarget.x >= currentX ? 1 : -1;
      showSpeech('Fareyi gözüme kestirdim! 🎯', 1800);
      renderPet(true);
    } else if (act === 'sleep') {
      state.sleeping = !state.sleeping;
      menuOpen = false;
      await saveState();
      renderPet(true);
      if (!state.sleeping) {
        triggerHop(5.5);
        showSpeech('Uyandım, hazırım! ☀️', 2400);
      } else {
        showSpeech('İyi uykular... Zzz 💤', 2400);
      }
    } else if (act === 'hide') {
      state.visible = false;
      menuOpen = false;
      await saveState();
      renderPet(true);
    }
  }

  function updateEyeTracking() {
    if (!els?.pupils || !state.visible || isSleepingNow() || Date.now() < happyUntil) return;
    const sz = getPetSize();
    const cx = currentX + sz / 2;
    const cy = currentY + sz * 0.46 - jumpY;
    const rawDx = mouseX - cx;
    const rawDy = mouseY - cy;
    const dist = Math.hypot(rawDx, rawDy) || 1;
    const maxShift = 2.2;
    let ox = (rawDx / dist) * Math.min(maxShift, dist / 55);
    const oy = (rawDy / dist) * Math.min(maxShift, dist / 55);
    if (facing < 0) ox = -ox;
    els.pupils.setAttribute('transform', `translate(${ox.toFixed(1)}, ${oy.toFixed(1)})`);
  }

  function syncPetClasses() {
    if (!els?.pet) return;
    const sleeping = isSleepingNow();
    const now = Date.now();
    const activeAnim = now < animUntil ? animMode : '';
    const inspecting = isInspecting && !isWalking && now < inspectUntil;
    const key = `${activeAnim}|${isSprinting}|${isWalking}|${inspecting}|${sleeping}|${isDragging}|${facing < 0}`;
    if (key === lastClassKey) return;
    lastClassKey = key;

    els.pet.classList.toggle('dance', activeAnim === 'dance');
    els.pet.classList.toggle('somersault', activeAnim === 'somersault');
    els.pet.classList.toggle('stretch', activeAnim === 'stretch');
    els.pet.classList.toggle('spin', activeAnim === 'spin');
    els.pet.classList.toggle('stealth', activeAnim === 'stealth');
    els.pet.classList.toggle('sprint', !activeAnim && isSprinting && !isDragging && !sleeping);
    els.pet.classList.toggle('walk', !activeAnim && isWalking && !isSprinting && !isDragging && !sleeping);
    els.pet.classList.toggle('inspect', !activeAnim && inspecting && !isDragging && !sleeping);
    els.pet.classList.toggle('sleep', !activeAnim && sleeping && !isDragging);
    els.pet.classList.toggle('idle', !activeAnim && !isWalking && !isSprinting && !inspecting && !sleeping && !isDragging);
    els.pet.classList.toggle('flip', facing < 0);
    els.pet.classList.toggle('dragging', isDragging);
  }

  function updateTransformOnly() {
    if (!els) return;
    const yOffset = isDragging ? 14 : Math.round(jumpY);
    els.pet.style.transform = `translate3d(0, ${-yOffset}px, 0)`;
    const sc = clamp(1 - yOffset / 75, 0.45, 1);
    els.shadow.style.transform = `translateX(-50%) scale(${sc.toFixed(2)})`;
    els.shadow.style.opacity = animMode === 'stealth' && Date.now() < animUntil ? '0.08' : String(sc.toFixed(2));
    els.wrap.style.transform = `translate3d(${Math.round(currentX)}px, ${Math.round(currentY)}px, 0)`;
    if (speechText && Date.now() < speechUntil && !menuOpen) positionBubble();
  }

  function renderPet(force = false) {
    if (!els) return;
    els.wrap.style.display = state.visible ? 'block' : 'none';
    if (!state.visible) {
      els.ball.style.display = 'none';
      els.laser.style.display = 'none';
      return;
    }

    const sz = getPetSize();
    const px = `${sz}px`;
    if (els.pet.style.width !== px) {
      els.pet.style.width = px;
      els.pet.style.height = px;
    }

    const sleeping = isSleepingNow();
    const tired = isTiredNow();
    const now = Date.now();
    const activeAnim = now < animUntil ? animMode : '';
    const happy = now < happyUntil || now < celebrateUntil || activeAnim === 'dance';
    const eating = now < eatUntil;
    const inspecting = isInspecting && !isWalking && now < inspectUntil;
    const coffeeBoost = activeAnim === 'coffee';
    const lvl = getLevelInfo(state.xp).lvl;
    const renderKey = `${state.character}|${state.accessory}|${siteCtx}|${sleeping}|${tired}|${happy}|${eating}|${inspecting}|${coffeeBoost}|${lvl >= 5}|${lvl >= 8}`;
    if (force || renderKey !== lastRenderedKey) {
      lastRenderedKey = renderKey;
      els.pet.innerHTML = buildPetSvg();
      els.pupils = els.pet.querySelector('.td-pupils');
    }

    syncPetClasses();
    updateTransformOnly();
    updateEyeTracking();
    updateBubble();
    renderMenu();
  }

  function bindPetEvents() {
    let downX = 0;
    let downY = 0;
    let startLeft = 0;
    let startTop = 0;
    let moved = false;

    els.pet.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      downX = e.clientX;
      downY = e.clientY;
      startLeft = currentX;
      startTop = currentY;
      moved = false;

      const onMove = (ev) => {
        const dx = ev.clientX - downX;
        const dy = ev.clientY - downY;
        if (!moved && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
          moved = true;
          cancelActiveMotions();
          isDragging = true;
          menuOpen = false;
          renderMenu();
          syncPetClasses();
        }
        if (moved) {
          const sz = getPetSize();
          currentX = clamp(startLeft + dx, 8, Math.max(8, window.innerWidth - sz - 8));
          currentY = clamp(startTop + dy, 48, Math.max(48, window.innerHeight - sz - 6));
          targetX = currentX;
          targetY = currentY;
          if (Math.abs(dx) > 2) facing = dx > 0 ? 1 : -1;
          syncPetClasses();
          updateTransformOnly();
        }
      };

      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        if (moved) {
          isDragging = false;
          jumpY = 10;
          jumpVy = 0;
          state.xPercent = Math.round((currentX / Math.max(1, window.innerWidth)) * 100);
          state.yPercent = Math.round((currentY / Math.max(1, window.innerHeight)) * 100);
          saveState();
          syncPetClasses();
          updateTransformOnly();
        } else {
          menuOpen = !menuOpen;
          if (menuOpen) {
            cancelActiveMotions();
            targetX = currentX;
            targetY = currentY;
            state.happiness = clamp(state.happiness + 3, 0, 100);
            state.petsCount = (state.petsCount || 0) + 1;
            happyUntil = Date.now() + 1400;
            triggerHop(4.5);
            spawnParticle('♥', '#ef4444');
            saveState();
          }
          renderPet(true);
        }
      };

      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });

    els.pet.addEventListener('dblclick', (e) => {
      e.preventDefault();
      e.stopPropagation();
      launchBall();
    });

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      mouseDirty = true;
    }, { passive: true });

    document.addEventListener('click', (e) => {
      if (!menuOpen) return;
      const path = e.composedPath ? e.composedPath() : [];
      if (!path.includes(hostEl)) {
        menuOpen = false;
        renderMenu();
      }
    });
  }

  function scheduleWalkDecision() {
    clearTimeout(walkDecisionTimer);
    walkDecisionTimer = setTimeout(() => {
      const now = Date.now();
      if (!document.hidden && state.visible && state.walking && !state.sleeping && !menuOpen && !isDragging && !ball && !rocketTarget && !pounceTarget && now > laserUntil && now > animUntil && !isSleepingNow()) {
        const roll = Math.random();
        if (roll < 0.42) {
          const spot = findInterestingTextTarget();
          if (spot) {
            targetX = spot.x;
            targetY = spot.y;
            facing = targetX >= currentX ? 1 : -1;
            isWalking = Math.hypot(targetX - currentX, targetY - currentY) > 16;
            isSprinting = false;
            isInspecting = true;
            inspectUntil = now + 7500;
            syncPetClasses();
          }
        } else if (roll < 0.78) {
          const sz = getPetSize();
          const maxX = Math.max(20, window.innerWidth - sz - 20);
          const maxY = Math.max(80, window.innerHeight - sz - 14);
          targetX = clamp(24 + Math.random() * (maxX - 24), 16, maxX);
          targetY = clamp(90 + Math.random() * (maxY - 90), 80, maxY);
          facing = targetX >= currentX ? 1 : -1;
          isWalking = Math.hypot(targetX - currentX, targetY - currentY) > 16;
          isSprinting = false;
          isInspecting = false;
          syncPetClasses();
        } else {
          isWalking = false;
          isSprinting = false;
          isInspecting = false;
          syncPetClasses();
        }
      }
      scheduleWalkDecision();
    }, 2800 + Math.random() * 3400);
  }

  function scheduleSpeech() {
    clearTimeout(speechTimer);
    speechTimer = setTimeout(() => {
      if (!document.hidden && state.visible && state.speech && !menuOpen && !ball && Date.now() > speechUntil && Date.now() > laserUntil) {
        if (isTiredNow()) {
          showSpeech(pick(SPEECH.tired), 3600);
        } else if (!isSleepingNow()) {
          const r = Math.random();
          if (r < 0.55) showSpeech(pick(SPEECH[siteCtx] || SPEECH.idle), 3800);
          else if (r < 0.8) showSpeech(pick(SPEECH.idle), 3800);
          else showSpeech(pick(SPEECH.motivate), 4000);
        }
      }
      scheduleSpeech();
    }, 18000 + Math.random() * 18000);
  }

  function startPassiveXp() {
    clearInterval(passiveXpTimer);
    passiveXpTimer = setInterval(async () => {
      if (!isContextValid()) {
        clearInterval(passiveXpTimer);
        return;
      }
      if (!document.hidden && state.visible) {
        if (state.sleeping) {
          state.energy = clamp((state.energy ?? 50) + 18, 0, 100);
          if (state.energy >= 95) {
            state.sleeping = false;
            triggerHop(7);
            showSpeech(SPEECH.reactions[4], 3200);
          }
          await saveState();
          renderPet(true);
        } else {
          gainXp(5);
          await saveState();
        }
      }
    }, 15000);
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    if (!document.hidden && state.visible && !isDragging && els) {
      const lvl = getLevelInfo(state.xp).lvl;
      const sz = getPetSize();
      const maxX = Math.max(12, window.innerWidth - sz - 12);
      const maxY = Math.max(54, window.innerHeight - sz - 8);
      let movedThisFrame = false;

      if (jumpY > 0 || jumpVy !== 0) {
        jumpVy -= 28 * dt;
        jumpY += jumpVy;
        if (jumpY <= 0) {
          jumpY = 0;
          jumpVy = 0;
        }
        movedThisFrame = true;
      }

      if (now < celebrateUntil && jumpY === 0) {
        jumpVy = 7.8;
        movedThisFrame = true;
      }

      if (rocketTarget) {
        const dx = rocketTarget.x - currentX;
        const dy = rocketTarget.y - currentY;
        const dist = Math.hypot(dx, dy);
        if (dist <= 12) {
          currentX = rocketTarget.x;
          currentY = rocketTarget.y;
          rocketTarget = null;
          isWalking = false;
          isSprinting = false;
          triggerHop(7.5);
          gainXp(15);
          drainEnergy(10);
          spawnParticle('🚀', '#f97316');
          saveState();
          renderPet(true);
        } else {
          facing = dx >= 0 ? 1 : -1;
          isWalking = true;
          isSprinting = true;
          const step = Math.min(dist, 560 * dt);
          currentX = clamp(currentX + (dx / dist) * step, 12, maxX);
          currentY = clamp(currentY + (dy / dist) * step, 54, maxY);
          if (now - lastDustAt > 85) {
            lastDustAt = now;
            spawnTrail('fire');
          }
          syncPetClasses();
          movedThisFrame = true;
        }
      } else if (pounceTarget) {
        const dx = pounceTarget.x - currentX;
        const dy = pounceTarget.y - currentY;
        const dist = Math.hypot(dx, dy);
        if (dist <= 14) {
          currentX = pounceTarget.x;
          currentY = pounceTarget.y;
          pounceTarget = null;
          isWalking = false;
          isSprinting = false;
          happyUntil = now + 2200;
          triggerHop(9);
          gainXp(14);
          drainEnergy(8);
          spawnParticle('🎯', '#ef4444');
          showSpeech(SPEECH.reactions[13], 2600);
          saveState();
          renderPet(true);
        } else {
          facing = dx >= 0 ? 1 : -1;
          isWalking = true;
          isSprinting = true;
          const step = Math.min(dist, 420 * dt);
          currentX = clamp(currentX + (dx / dist) * step, 12, maxX);
          currentY = clamp(currentY + (dy / dist) * step, 54, maxY);
          if (now - lastDustAt > 120) {
            lastDustAt = now;
            spawnTrail(lvl >= 7 ? 'star' : 'dust');
          }
          syncPetClasses();
          movedThisFrame = true;
        }
      } else if (now < laserUntil) {
        els.laser.style.display = 'block';
        els.laser.style.transform = `translate3d(${Math.round(mouseX)}px, ${Math.round(mouseY)}px, 0)`;
        const cx = currentX + sz / 2;
        const cy = currentY + sz / 2;
        const dx = mouseX - cx;
        const dy = mouseY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > 20) {
          facing = dx >= 0 ? 1 : -1;
          isWalking = true;
          isSprinting = true;
          const speed = 350 * dt;
          currentX = clamp(currentX + (dx / dist) * Math.min(dist, speed), 12, maxX);
          currentY = clamp(currentY + (dy / dist) * Math.min(dist, speed), 54, maxY);
          if (now - lastDustAt > 140) {
            lastDustAt = now;
            spawnTrail(lvl >= 7 ? 'star' : 'dust');
          }
          if (now - lastEnergySaveAt > 1600) {
            lastEnergySaveAt = now;
            drainEnergy(2.2);
          }
          syncPetClasses();
          movedThisFrame = true;
        } else {
          isWalking = false;
          isSprinting = false;
          syncPetClasses();
          if (jumpY === 0 && Math.random() < 0.14) triggerHop(7);
        }
      } else if (ball) {
        const bdx = ball.targetX - ball.x;
        const bdy = ball.targetY - ball.y;
        const bdist = Math.hypot(bdx, bdy);
        if (bdist > 5) {
          const bStep = Math.min(bdist, 520 * dt);
          ball.x += (bdx / bdist) * bStep;
          ball.y += (bdy / bdist) * bStep;
          ball.rot += Math.sign(bdx || 1) * 520 * dt;
        }
        ball.arcV -= 28 * dt;
        ball.arc += ball.arcV;
        if (ball.arc < 0) {
          ball.arc = 0;
          ball.arcV = Math.abs(ball.arcV) > 1.8 ? -ball.arcV * 0.56 : 0;
        }
        els.ball.style.display = 'block';
        els.ball.style.transform = `translate3d(${Math.round(ball.x - 10)}px, ${Math.round(ball.y - 10 - ball.arc)}px, 0) rotate(${Math.round(ball.rot)}deg)`;

        const cx = currentX + sz / 2;
        const cy = currentY + sz / 2;
        const dx = ball.x - cx;
        const dy = ball.y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > 20) {
          facing = dx >= 0 ? 1 : -1;
          isWalking = true;
          isSprinting = true;
          const step = Math.min(dist, 330 * dt);
          currentX = clamp(currentX + (dx / dist) * step, 12, maxX);
          currentY = clamp(currentY + (dy / dist) * step, 54, maxY);
          if (now - lastDustAt > 150) {
            lastDustAt = now;
            spawnTrail(lvl >= 7 ? 'star' : 'dust');
          }
          syncPetClasses();
          movedThisFrame = true;
        } else if (bdist <= 8) {
          ball = null;
          isWalking = false;
          isSprinting = false;
          els.ball.style.display = 'none';
          ensureDailyReset();
          state.dailyPlay = (state.dailyPlay || 0) + 1;
          state.happiness = clamp(state.happiness + 12, 0, 100);
          happyUntil = now + 2400;
          triggerHop(8);
          gainXp(15);
          checkDailyBonus('play');
          const slept = drainEnergy(10);
          spawnParticle('✨', '#f59e0b');
          if (!slept) showSpeech(SPEECH.reactions[2], 2400);
          saveState();
          renderPet(true);
        }
      } else if (isWalking && state.walking && !menuOpen && !isSleepingNow() && now >= animUntil) {
        const dx = targetX - currentX;
        const dy = targetY - currentY;
        const dist = Math.hypot(dx, dy);
        if (dist <= 3) {
          currentX = targetX;
          currentY = targetY;
          isWalking = false;
          if (isInspecting) showSpeech(pick(SPEECH.inspect), 3400);
          drainEnergy(2.5);
          renderPet(true);
        } else {
          facing = dx >= 0 ? 1 : -1;
          const speed = isTiredNow() ? 75 : 155;
          const step = Math.min(dist, speed * dt);
          currentX = clamp(currentX + (dx / dist) * step, 12, maxX);
          currentY = clamp(currentY + (dy / dist) * step, 54, maxY);
          if (lvl >= 7 && now - lastDustAt > 280) {
            lastDustAt = now;
            spawnTrail('star');
          }
          syncPetClasses();
          movedThisFrame = true;
        }
      } else {
        if (animMode && now >= animUntil) {
          animMode = '';
          renderPet(true);
        } else if (isInspecting && now >= inspectUntil) {
          isInspecting = false;
          renderPet(true);
        }
      }

      if (movedThisFrame) {
        updateTransformOnly();
        updateEyeTracking();
      } else if (mouseDirty) {
        mouseDirty = false;
        updateEyeTracking();
      }

      if (speechText && now >= speechUntil) {
        speechText = '';
        updateBubble();
      }
    }

    requestAnimationFrame(tick);
  }

  async function loadState() {
    try {
      const res = await chrome.storage.local.get(STORAGE_KEY);
      state = { ...DEFAULT_STATE, ...(res[STORAGE_KEY] || {}) };
      ensureDailyReset();
      const elapsedMins = Math.max(0, (Date.now() - (state.lastTick || Date.now())) / 60000);
      if (elapsedMins > 15) {
        const decay = Math.min(25, Math.floor(elapsedMins / 22));
        state.hunger = clamp(state.hunger - decay, 15, 100);
        state.happiness = clamp(state.happiness - Math.floor(decay * 0.6), 20, 100);
        if (state.sleeping) state.energy = 100;
      }
      const sz = getPetSize();
      currentX = clamp(Math.round(((state.xPercent ?? 80) / 100) * window.innerWidth), 16, Math.max(16, window.innerWidth - sz - 16));
      currentY = clamp(Math.round(((state.yPercent ?? 82) / 100) * window.innerHeight), 60, Math.max(60, window.innerHeight - sz - 12));
      targetX = currentX;
      targetY = currentY;
    } catch (_) {
      state = { ...DEFAULT_STATE };
    }
  }

  if (isContextValid()) {
    chrome.runtime.onMessage.addListener((msg) => {
      if (!msg || msg.type !== 'TD_COMMAND') return;
      if (!state.visible) {
        state.visible = true;
        saveState();
        renderPet(true);
      }
      handleAction(msg.action);
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === 'local' && changes[STORAGE_KEY]?.newValue) {
        const prevLvl = getLevelInfo(state.xp).lvl;
        const prevXp = state.xp;
        state = { ...DEFAULT_STATE, ...changes[STORAGE_KEY].newValue };
        const nextLvl = getLevelInfo(state.xp).lvl;
        if (nextLvl > prevLvl) {
          celebrateUntil = Date.now() + 3400;
          triggerHop(10);
          spawnParticle('🎉', '#eab308');
        } else if (state.xp > prevXp) {
          happyUntil = Date.now() + 1800;
          triggerHop(5);
          spawnParticle('✨', '#f59e0b');
        }
        renderPet(true);
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.altKey && (e.key === 'p' || e.key === 'P')) {
      e.preventDefault();
      state.visible = !state.visible;
      menuOpen = false;
      saveState();
      renderPet(true);
    }
  });

  window.addEventListener('resize', () => {
    const sz = getPetSize();
    currentX = clamp(currentX, 12, Math.max(12, window.innerWidth - sz - 12));
    currentY = clamp(currentY, 54, Math.max(54, window.innerHeight - sz - 8));
    targetX = clamp(targetX, 12, Math.max(12, window.innerWidth - sz - 12));
    targetY = clamp(targetY, 54, Math.max(54, window.innerHeight - sz - 8));
    updateTransformOnly();
  });

  async function init() {
    await loadState();
    mountShadow();
    renderPet(true);
    scheduleWalkDecision();
    scheduleSpeech();
    startPassiveXp();
    if (state.visible && state.speech && siteCtx !== 'idle') {
      setTimeout(() => {
        showSpeech(pick(SPEECH[siteCtx] || SPEECH.idle), 3600);
      }, 1200);
    }
    requestAnimationFrame(tick);
  }

  init();
})();
