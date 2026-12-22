'use strict';
/* 타바타 타이머 — 모든 정보는 이 기기 안(localStorage)에만 저장한다 */
const VERSION = '1.2.0';
const $ = id => document.getElementById(id);
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } }
};
const K = { cfg: 'tb.cfg', prefs: 'tb.prefs', presets: 'tb.presets', hist: 'tb.hist', run: 'tb.run' };

/* ───────── 기본값 ───────── */
const DEF = { prep: 10, work: 20, rest: 10, laps: 8, rounds: 1, rr: 60, cool: 30, names: [], perRound: false, rnames: [], preset: 'classic' };
const PDEF = {
  voice: true, voiceURI: '', vgender: 'female', pitch: 1, rate: 1.05, vvol: 1, myEx: [], count: 'beep', half: true, lastRound: true, segHalf: false, ten: false, cheer: false,
  sound: 'classic', vol: .7, vib: true, haptic: true, flash: true,
  theme: 'dark', accent: 'gold', fmt: 'mmss', ring: 'drain', big: false, calm: false,
  kg: 60, goal: 4, instDismiss: false
};
const FIELDS = [
  { k: 'work', l: '운동', c: '#ff5a4d', step: 5, min: 5, max: 600, t: 1 },
  { k: 'rest', l: '휴식', c: '#34d399', step: 5, min: 0, max: 600, t: 1 },
  { k: 'laps', l: '랩 (라운드당)', c: '#a78bfa', step: 1, min: 1, max: 50, t: 0 },
  { k: 'rounds', l: '라운드', c: '#f472b6', step: 1, min: 1, max: 30, t: 0 },
  { k: 'rr', l: '라운드 사이 휴식', c: '#22d3ee', step: 5, min: 0, max: 900, t: 1 },
  { k: 'prep', l: '준비', c: '#fbbf24', step: 5, min: 3, max: 120, t: 1 },
  { k: 'cool', l: '쿨다운', c: '#60a5fa', step: 5, min: 0, max: 900, t: 1 }
];
const META = {
  prep: { n: '운동 준비', c: '#fbbf24', met: 2.5 },
  work: { n: '운동', c: '#ff5a4d', met: 8 },
  rest: { n: '휴식', c: '#34d399', met: 3.5 },
  rr: { n: '라운드 휴식', c: '#22d3ee', met: 3 },
  cool: { n: '쿨다운', c: '#60a5fa', met: 2.5 }
};
const PRESETS = [
  { id: 'classic', n: '클래식 타바타', c: { prep: 10, work: 20, rest: 10, laps: 8, rounds: 1, rr: 60, cool: 30 } },
  { id: 'beginner', n: '입문자', c: { prep: 15, work: 20, rest: 20, laps: 6, rounds: 1, rr: 60, cool: 60 } },
  { id: 'double', n: '더블 타바타', c: { prep: 10, work: 20, rest: 10, laps: 8, rounds: 2, rr: 60, cool: 60 } },
  { id: 'hiit', n: 'HIIT 40/20', c: { prep: 10, work: 40, rest: 20, laps: 8, rounds: 2, rr: 60, cool: 60 } },
  { id: 'cardio', n: '유산소 30/30', c: { prep: 10, work: 30, rest: 30, laps: 10, rounds: 1, rr: 60, cool: 60 } },
  { id: 'abs', n: '복근 타바타', c: { prep: 10, work: 20, rest: 10, laps: 8, rounds: 1, rr: 60, cool: 30, names: ['크런치', '레그 레이즈', '바이시클 크런치', '플랭크', '러시안 트위스트', '마운틴 클라이머', '힐 터치', '브이업'] } },
  { id: 'circuit', n: '근력 서킷', c: { prep: 15, work: 45, rest: 15, laps: 6, rounds: 3, rr: 90, cool: 60, names: ['스쿼트', '푸시업', '런지', '플랭크', '버피', '마운틴 클라이머'] } },
  { id: 'emom', n: 'EMOM 10분', c: { prep: 10, work: 60, rest: 0, laps: 10, rounds: 1, rr: 60, cool: 0 } },
  { id: 'plank', n: '플랭크 챌린지', c: { prep: 10, work: 60, rest: 30, laps: 4, rounds: 1, rr: 60, cool: 30, names: ['플랭크', '사이드 플랭크 (왼쪽)', '사이드 플랭크 (오른쪽)', '플랭크'] } },
  { id: 'stretch', n: '전신 스트레칭', c: { prep: 5, work: 30, rest: 5, laps: 10, rounds: 1, rr: 60, cool: 0, names: ['목', '어깨', '가슴', '등', '옆구리', '허리', '엉덩이', '허벅지 앞', '허벅지 뒤', '종아리'] } }
];
const EXERCISES = ['스쿼트', '점프 스쿼트', '런지', '버피', '푸시업', '무릎 푸시업', '마운틴 클라이머', '플랭크', '사이드 플랭크', '점핑잭', '하이 니', '크런치',
  '레그 레이즈', '러시안 트위스트', '바이시클 크런치', '글루트 브리지', '스케이터', '박스 점프', '케틀벨 스윙', '줄넘기', '월 싯', '딥스', '슈퍼맨', '버드독', '스텝업', '스프린트', '복싱', '숄더 탭'];
const CHEERS = ['조금만 더!', '잘하고 있어요!', '자세 유지하세요!', '호흡 잊지 마세요!', '끝까지 힘내요!', '좋아요, 그대로!'];
const ACCENTS = { gold: ['샴페인 골드', '#e8c27a'], coral: ['코랄', '#ff7a59'], mint: ['민트', '#43d9a3'], sky: ['스카이', '#5ab0ff'], violet: ['바이올렛', '#a48bff'], rose: ['로즈', '#ff7eb6'], silver: ['실버', '#d6d8de'] };
const RPE = [['😌', '가벼움'], ['🙂', '적당함'], ['😤', '힘듦'], ['🥵', '매우 힘듦'], ['💀', '한계']];
const SOUNDS = {
  classic: { n: '기본', tick: [[660, 0, .12, 'sine', .45]], work: [[880, 0, .38, 'sine', .5]], rest: [[523, 0, .42, 'sine', .45]],
    half: [[660, 0, .16, 'sine', .4], [880, .17, .3, 'sine', .4]], done: [[660, 0, .2, 'sine', .45], [880, .22, .2, 'sine', .45], [1175, .44, .6, 'sine', .45]] },
  soft: { n: '부드럽게', tick: [[520, 0, .16, 'triangle', .5]], work: [[698, 0, .5, 'triangle', .55]], rest: [[440, 0, .55, 'triangle', .5]],
    half: [[523, 0, .2, 'triangle', .45], [698, .2, .4, 'triangle', .45]], done: [[523, 0, .3, 'triangle', .5], [659, .25, .3, 'triangle', .5], [784, .5, .8, 'triangle', .5]] },
  digital: { n: '디지털', tick: [[1000, 0, .07, 'square', .12]], work: [[1200, 0, .09, 'square', .14], [1200, .13, .09, 'square', .14], [1600, .26, .2, 'square', .14]], rest: [[800, 0, .25, 'square', .12]],
    half: [[1000, 0, .08, 'square', .12], [1400, .1, .12, 'square', .12]], done: [[1000, 0, .1, 'square', .13], [1300, .12, .1, 'square', .13], [1600, .24, .1, 'square', .13], [2000, .36, .35, 'square', .13]] },
  bell: { n: '종소리', tick: [[1320, 0, .25, 'sine', .3], [3640, 0, .12, 'sine', .06]], work: [[1047, 0, 1.2, 'sine', .45], [2890, 0, .5, 'sine', .08], [2094, 0, .8, 'sine', .12]], rest: [[784, 0, 1.2, 'sine', .45], [2164, 0, .5, 'sine', .08]],
    half: [[1319, 0, .8, 'sine', .35], [1568, .25, 1, 'sine', .35]], done: [[1047, 0, 1, 'sine', .4], [1319, .3, 1, 'sine', .4], [1568, .6, 1.6, 'sine', .4], [2094, .6, 1.2, 'sine', .1]] },
  none: { n: '끄기' }
};

/* ───────── 상태 ───────── */
let cfg = Object.assign({}, DEF, LS.get(K.cfg, {}));
let P = Object.assign({}, PDEF, LS.get(K.prefs, {}));
let myPresets = LS.get(K.presets, []);
let hist = LS.get(K.hist, []);
if (!Array.isArray(cfg.names)) cfg.names = [];
if (!Array.isArray(cfg.rnames)) cfg.rnames = [];
if (!Array.isArray(P.myEx)) P.myEx = [];
if (!Array.isArray(myPresets)) myPresets = [];
if (!Array.isArray(hist)) hist = [];
const saveCfg = () => LS.set(K.cfg, cfg);
const saveP = () => LS.set(K.prefs, P);
const savePresets = () => LS.set(K.presets, myPresets);
const saveHist = () => { if (hist.length > 1000) hist.length = 1000; LS.set(K.hist, hist); };

/* ───────── 도구 ───────── */
const pad = n => String(n).padStart(2, '0');
const fm = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ':' + pad(m) : pad(m)) + ':' + pad(s % 60); };
const fmS = d => d < 60 ? d + '초' : (d % 60 ? fm(d) : d / 60 + '분');
const fmT = s => P.fmt === 's' && s < 1000 ? String(Math.max(0, s)) : fm(s);
const fmClock = t => { const d = new Date(t), h = d.getHours(); return (h < 12 ? '오전 ' : '오후 ') + ((h % 12) || 12) + ':' + pad(d.getMinutes()); };
const fmMin = s => s < 60 ? (s ? Math.round(s) + '초' : '0분') : s < 3600 ? Math.round(s / 60) + '분' : Math.floor(s / 3600) + '시간 ' + Math.round(s % 3600 / 60) + '분';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pick = a => a[Math.floor(Math.random() * a.length)];
// 라운드마다 다르게 정했으면 그 라운드 이름, 아니면 모든 라운드 공통 이름
const nameOf = (c, l, r = 1) => {
  const per = c.perRound && c.rounds > 1 && Array.isArray(c.rnames) && Array.isArray(c.rnames[r - 1]);
  return String((per ? c.rnames[r - 1] : (c.names || []))[l - 1] || '').trim();
};
const cfgCopy = () => { const c = JSON.parse(JSON.stringify(cfg)); delete c.preset; return c; };
const icon = (id, cls) => `<svg${cls ? ' class="' + cls + '"' : ''}><use href="#i-${id}"/></svg>`;
let toastT = 0;
function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }
function vib(p) { if (P.vib && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { } }

/* ───────── 구간 만들기 ───────── */
function segs(c) {
  const a = [{ type: 'prep', d: c.prep, r: 0, l: 0 }];
  for (let r = 1; r <= c.rounds; r++) {
    for (let l = 1; l <= c.laps; l++) {
      a.push({ type: 'work', d: c.work, r, l });
      if (l < c.laps && c.rest > 0) a.push({ type: 'rest', d: c.rest, r, l });
    }
    if (r < c.rounds && c.rr > 0) a.push({ type: 'rr', d: c.rr, r, l: c.laps });
  }
  if (c.cool > 0) a.push({ type: 'cool', d: c.cool, r: 0, l: c.laps });
  return a;
}
const totalOf = S => S.reduce((a, s) => a + s.d, 0);
const kcalOf = (S, kg) => S.reduce((a, s) => a + META[s.type].met * kg * s.d / 3600, 0);

/* ───────── 소리 · 음성 ───────── */
let AC = null;
function audioInit() {
  try {
    if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; AC = new C(); }
    if (AC.state === 'suspended') AC.resume();
  } catch (e) { }
}
function note(f, t0, dur, type, g) {
  const o = AC.createOscillator(), gn = AC.createGain(), t = AC.currentTime + t0, v = Math.max(.0002, g * P.vol);
  o.type = type; o.frequency.value = f;
  gn.gain.setValueAtTime(.0001, t); gn.gain.exponentialRampToValueAtTime(v, t + .012); gn.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(gn); gn.connect(AC.destination); o.start(t); o.stop(t + dur + .03);
}
function play(k) {
  const s = SOUNDS[P.sound] || SOUNDS.classic;
  if (!s[k] || P.vol <= 0) return;
  audioInit(); if (!AC) return;
  try { s[k].forEach(a => note(...a)); } catch (e) { }
}
let voices = [];
const MALE = /injoon|in-joon|minsu|minjun|jinho|hyunsu|bongjin|gookmin|seojun|junho|daeho|\bmale\b|남성|남자/i;
const FEMALE = /yuna|sora|heami|sunhi|seoyeon|jimin|yujin|female|여성|여자/i;
const isMale = v => MALE.test(v.name) && !/female/i.test(v.name);
function pickVoice() {
  const v = voices.find(v => v.voiceURI === P.voiceURI); if (v) return v;
  if (P.vgender === 'male') return voices.find(isMale) || null;
  return voices.find(v => FEMALE.test(v.name)) || null;
}
const voiceTag = v => isMale(v) ? ' (남)' : FEMALE.test(v.name) ? ' (여)' : '';
function loadVoices() { try { voices = speechSynthesis.getVoices().filter(v => /^ko/i.test(v.lang)); } catch (e) { } }
if ('speechSynthesis' in window) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (e) { } }
function say(t, interrupt = true) {
  if (!P.voice || !t || !('speechSynthesis' in window)) return;
  try {
    if (interrupt) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'ko-KR'; u.rate = P.rate; u.volume = P.vvol;
    const v = pickVoice(); if (v) u.voice = v;
    let pitch = P.pitch;
    // 남자 목소리가 기기에 없으면 기본 목소리를 낮은 톤으로 바꿔 읽는다
    if (P.vgender === 'male' && !(v && isMale(v))) { pitch *= .62; u.rate = P.rate * .96; }
    u.pitch = clamp(pitch, 0, 2);
    speechSynthesis.speak(u);
  } catch (e) { }
}
function hush() { try { speechSynthesis.cancel(); } catch (e) { } }
// 아이폰은 사용자가 처음 누를 때 소리를 깨워 둬야 한다
document.addEventListener('pointerdown', function wake() { audioInit(); document.removeEventListener('pointerdown', wake); }, { once: true });

/* ───────── 테마 ───────── */
function applyTheme() {
  const h = document.documentElement;
  h.dataset.theme = P.theme;
  h.style.setProperty('--ac', (ACCENTS[P.accent] || ACCENTS.gold)[1]);
  h.classList.toggle('big', !!P.big);
  h.classList.toggle('calm', !!P.calm);
  const dark = P.theme === 'dark' || (P.theme === 'auto' && !matchMedia('(prefers-color-scheme: light)').matches);
  document.querySelector('meta[name=theme-color]').content = dark ? '#07080b' : '#f2f0eb';
}
try { matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme); } catch (e) { }

/* ───────── 기록 통계 ───────── */
function daysMap() { const m = {}; hist.forEach(r => { const k = dayKey(r.ts); (m[k] = m[k] || { n: 0, sec: 0 }); m[k].n++; m[k].sec += r.sec; }); return m; }
function streakDays() {
  const m = daysMap(); let d = new Date(); d.setHours(12, 0, 0, 0);
  if (!m[dayKey(d)]) d.setDate(d.getDate() - 1);
  let n = 0; while (m[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function weekStart(t = Date.now()) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }
function weekStats() { const ws = weekStart(); const r = hist.filter(h => h.ts >= ws); return { n: r.length, sec: r.reduce((a, h) => a + h.sec, 0) }; }

/* ───────── 홈 화면 ───────── */
function presetName(id) { const p = PRESETS.find(x => x.id === id) || myPresets.find(x => x.id === id); return p ? p.n : '사용자 설정'; }
const presetSub = c => `${c.work}/${c.rest} × ${c.laps}${c.rounds > 1 ? ' × ' + c.rounds + 'R' : ''}`;
function greet() {
  const today = hist.filter(h => dayKey(h.ts) === dayKey(Date.now())).length;
  if (today) return `오늘 ${today}회 완료, 멋져요`;
  const h = new Date().getHours();
  return h < 5 ? '늦은 시간엔 가볍게' : h < 11 ? '좋은 아침이에요' : h < 17 ? '오후도 힘차게' : h < 22 ? '오늘 하루 마무리 운동' : '늦은 시간엔 가볍게';
}
function buildGrid() {
  $('grid').innerHTML = FIELDS.map(f => `<div class="card"><div class="lb"><span class="dot" style="background:${f.c};color:${f.c}"></span>${f.l}</div>
    <div class="row"><button class="st" data-k="${f.k}" data-d="-1" aria-label="${f.l} 줄이기">−</button><button class="v" data-v="${f.k}" id="v_${f.k}" aria-label="${f.l} 직접 입력"></button><button class="st" data-k="${f.k}" data-d="1" aria-label="${f.l} 늘리기">+</button></div></div>`).join('');
}
function tlHTML(S, layer) { return S.map(s => `<i style="flex:${s.d} 1 0;background:${META[s.type].c}"></i>`).join(''); }
function renderHome() {
  $('greet').textContent = greet();
  FIELDS.forEach(f => {
    const v = cfg[f.k];
    $('v_' + f.k).innerHTML = f.t ? fm(v) : v + '<small>회</small>';
    document.querySelectorAll(`.st[data-k="${f.k}"]`).forEach(b => { b.disabled = b.dataset.d < 0 ? v <= f.min : v >= f.max; });
  });
  const S = segs(cfg), tot = totalOf(S);
  $('sumV').textContent = fm(tot);
  $('sumEnd').textContent = fmClock(Date.now() + tot * 1000);
  $('sumKcal').textContent = '약 ' + Math.round(kcalOf(S, P.kg)) + 'kcal';
  $('sumRatio').textContent = fm(S.filter(s => s.type === 'work').reduce((a, s) => a + s.d, 0));
  $('homeTl').innerHTML = tlHTML(S);
  const used = [...new Set(S.map(s => s.type))];
  $('legend').innerHTML = used.map(t => `<span><i style="background:${META[t].c}"></i>${META[t].n}</span>`).join('');
  // 프리셋
  const all = PRESETS.concat(myPresets);
  $('presets').innerHTML = all.map(p => { const c = Object.assign({}, DEF, p.c); return `<button class="pc${cfg.preset === p.id ? ' on' : ''}" data-p="${esc(p.id)}"><b>${esc(p.n)}</b><span>${presetSub(c)} · ${fm(totalOf(segs(c)))}</span></button>`; }).join('')
    + `<button class="pc add" id="pcAdd" aria-label="현재 설정을 프리셋으로 저장">${icon('plus')}</button>`;
  // 운동 이름 미리보기
  const per = cfg.perRound && cfg.rounds > 1, rs = per ? cfg.rounds : 1;
  const any = Array.from({ length: rs }, (_, r) => Array.from({ length: cfg.laps }, (_, i) => nameOf(cfg, i + 1, r + 1))).flat().some(Boolean);
  $('namesH').textContent = per ? '운동 이름 · 라운드마다 다르게' : '운동 이름 · 랩마다 · 라운드마다';
  $('namesP').innerHTML = !any ? '<em>랩마다 할 운동을 정해 두면 화면과 음성으로 알려 줘요</em>'
    : Array.from({ length: rs }, (_, r) => (per ? `<div class="nr">${r + 1}R</div>` : '') + Array.from({ length: cfg.laps }, (_, i) => {
      const n = nameOf(cfg, i + 1, r + 1);
      return `<span data-nl="${i}" data-nr="${r}"><b>${i + 1}</b>${n ? esc(n) : '<em>비어 있음</em>'}</span>`;
    }).join('')).join(per ? '<i class="nbr"></i>' : '');
  // 연속·주간 목표
  const st = streakDays(), w = weekStats(), g = Math.max(1, P.goal), C = 119.38, fr = Math.min(1, w.n / g);
  $('streak').innerHTML = `<div class="ring"><svg viewBox="0 0 46 46"><circle cx="23" cy="23" r="19" stroke="var(--trk)"/><circle cx="23" cy="23" r="19" stroke="var(--ac)" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - fr)}"/></svg><b>${w.n}/${g}</b></div>
    <div class="st-t"><b>이번 주 ${w.n}회 · ${fmMin(w.sec)}</b><span class="cap">${w.n >= g ? '주간 목표 달성!' : '주간 목표까지 ' + (g - w.n) + '회'}</span></div>
    ${st ? `<div class="fire">${icon('flame')}${st}일 연속</div>` : `<span class="link">기록 ${icon('chev', 'sm')}</span>`}`;
  renderVoiceBtns();
  renderBanners();
}
function renderVoiceBtns() {
  ['bVoice', 'tSound'].forEach(id => { const b = $(id); b.innerHTML = icon(P.voice ? 'vol' : 'mute'); b.classList.toggle('off', !P.voice); });
}
function changed() { cfg.preset = null; saveCfg(); renderHome(); }

// 길게 누르면 빠르게 바뀌는 +/− 버튼
let holdT = 0;
function stepBtn(b) {
  const f = FIELDS.find(x => x.k === b.dataset.k), v = clamp(cfg[f.k] + f.step * b.dataset.d, f.min, f.max);
  if (v === cfg[f.k]) { clearTimeout(holdT); return; }
  cfg[f.k] = v; changed();
}
$('grid').addEventListener('pointerdown', e => {
  const b = e.target.closest('.st'); if (!b || b.disabled) return;
  e.preventDefault(); stepBtn(b); let n = 0;
  clearTimeout(holdT);
  holdT = setTimeout(function rep() { stepBtn(b); n++; holdT = setTimeout(rep, n > 12 ? 45 : 110); }, 420);
});
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, () => clearTimeout(holdT)));
$('grid').addEventListener('contextmenu', e => e.preventDefault());
$('grid').addEventListener('click', e => { const v = e.target.closest('[data-v]'); if (v) numSheet(FIELDS.find(f => f.k === v.dataset.v)); });

/* ───────── 시트 ───────── */
let sheetOpen = false, onSheetClose = null;
function openSheet(title, html, mount) {
  if (!sheetOpen) { try { history.pushState({ sh: 1 }, ''); } catch (e) { } }
  sheetOpen = true;
  $('shT').textContent = title; $('shB').innerHTML = html; $('shB').scrollTop = 0;
  $('sheet').classList.add('on'); $('sheetBg').classList.add('on'); $('sheet').style.transform = '';
  if (mount) mount($('shB'));
}
function hideSheet() {
  if (!sheetOpen) return; sheetOpen = false;
  $('sheet').classList.remove('on'); $('sheetBg').classList.remove('on'); $('sheet').style.transform = '';
  const f = onSheetClose; onSheetClose = null; if (f) f();
}
function closeSheet() { if (!sheetOpen) return; if (history.state && history.state.sh) history.back(); else hideSheet(); }
addEventListener('popstate', () => { if (sheetOpen) hideSheet(); });
$('shX').onclick = closeSheet; $('sheetBg').onclick = closeSheet;
// 손잡이를 아래로 끌어서 닫기
(() => {
  let y0 = null, dy = 0; const sh = $('sheet');
  const down = e => { if (!e.target.closest('.sh-grab,.sh-h') || e.target.closest('button')) return; y0 = e.clientY; dy = 0; sh.style.transition = 'none'; };
  const move = e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); sh.style.transform = `translate(-50%,${dy}px)`; };
  const up = () => { if (y0 == null) return; y0 = null; sh.style.transition = ''; if (dy > 90) closeSheet(); else sh.style.transform = ''; };
  sh.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
})();

/* 숫자 직접 입력 */
function numSheet(f) {
  const v = cfg[f.k];
  const body = f.t
    ? `<div class="num-in"><input class="inp" id="n1" type="number" inputmode="numeric" min="0" max="99" value="${Math.floor(v / 60)}"><span>분</span><input class="inp" id="n2" type="number" inputmode="numeric" min="0" max="59" value="${v % 60}"><span>초</span></div>`
    : `<div class="num-in"><input class="inp" id="n1" type="number" inputmode="numeric" min="${f.min}" max="${f.max}" value="${v}"><span>회</span></div>`;
  openSheet(f.l, body + `<div class="cap" style="text-align:center">${f.t ? fm(f.min) + ' ~ ' + fm(f.max) : f.min + ' ~ ' + f.max + '회'} 사이로 정해요</div><button class="btn pri" id="nOk">확인</button>`, b => {
    const i = $('n1'); setTimeout(() => { i.focus(); i.select(); }, 350);
    const ok = () => {
      let x = f.t ? (+$('n1').value || 0) * 60 + (+$('n2').value || 0) : Math.round(+$('n1').value || 0);
      x = clamp(x, f.min, f.max); cfg[f.k] = x; changed(); closeSheet();
    };
    $('nOk').onclick = ok;
    b.querySelectorAll('input').forEach(x => x.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); }));
  });
}

/* ───────── 프리셋 ───────── */
function applyPreset(id) {
  const p = PRESETS.find(x => x.id === id) || myPresets.find(x => x.id === id); if (!p) return;
  cfg = Object.assign({}, DEF, { names: [], perRound: false, rnames: [] }, JSON.parse(JSON.stringify(p.c)), { preset: p.id });
  if (!Array.isArray(cfg.names)) cfg.names = [];
  if (!Array.isArray(cfg.rnames)) cfg.rnames = [];
  saveCfg(); renderHome(); toast(p.n + ' 불러옴');
}
$('presets').addEventListener('click', e => {
  if (e.target.closest('#pcAdd')) return savePresetSheet();
  const b = e.target.closest('[data-p]'); if (b) applyPreset(b.dataset.p);
});
function savePresetSheet() {
  openSheet('프리셋으로 저장', `<div class="sub">지금 설정(${presetSub(cfg)}, 운동 이름 포함)을 저장해 두고 한 번에 불러와요.</div>
    <input class="inp" id="pnIn" maxlength="20" placeholder="예: 아침 10분 루틴" value="">
    <button class="btn pri" id="pnOk">저장</button>`, () => {
    setTimeout(() => $('pnIn').focus(), 350);
    const ok = () => {
      const n = $('pnIn').value.trim() || '내 프리셋 ' + (myPresets.length + 1);
      const c = cfgCopy();
      const id = 'u' + Date.now(); myPresets.push({ id, n, c }); savePresets();
      cfg.preset = id; saveCfg(); closeSheet(); renderHome(); toast('“' + n + '” 저장됨');
    };
    $('pnOk').onclick = ok; $('pnIn').onkeydown = e => { if (e.key === 'Enter') ok(); };
  });
}
function presetsSheet() {
  const row = (p, mine) => { const c = Object.assign({}, DEF, p.c); return `<div class="it"><button class="t" data-ap="${esc(p.id)}" style="text-align:left"><b>${esc(p.n)}${cfg.preset === p.id ? ' <span class="tag">사용 중</span>' : ''}</b><span>${presetSub(c)} · ${fm(totalOf(segs(c)))}${nameOf(c, 1) ? ' · ' + esc(nameOf(c, 1)) + ' 외' : ''}${c.perRound && c.rounds > 1 ? ' · 라운드별' : ''}</span></button>
    ${mine ? `<div class="r"><button class="ib" style="width:34px;height:34px" data-rn="${p.id}" aria-label="이름 바꾸기">${icon('edit', 'sm')}</button><button class="ib" style="width:34px;height:34px" data-ow="${p.id}" aria-label="현재 설정으로 덮어쓰기">${icon('dl', 'sm')}</button><button class="ib" style="width:34px;height:34px" data-dl="${p.id}" aria-label="삭제">${icon('trash', 'sm')}</button></div>` : ''}</div>`; };
  openSheet('프리셋', `<button class="btn pri" id="psNew">${icon('plus', 'sm')}현재 설정을 프리셋으로 저장</button>
    <div class="grp-t">내 프리셋</div>
    <div class="grp">${myPresets.length ? myPresets.map(p => row(p, true)).join('') : '<div class="empty">아직 없어요. 설정을 맞춘 뒤 위 버튼으로 저장하세요.</div>'}</div>
    <div class="grp-t">기본 프리셋</div><div class="grp">${PRESETS.map(p => row(p, false)).join('')}</div>`, b => {
    $('psNew').onclick = savePresetSheet;
    b.onclick = e => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.ap) { applyPreset(t.dataset.ap); closeSheet(); }
      const find = id => myPresets.find(x => x.id === id);
      if (t.dataset.rn) { const p = find(t.dataset.rn); const n = prompt('새 이름', p.n); if (n && n.trim()) { p.n = n.trim().slice(0, 20); savePresets(); renderHome(); presetsSheet(); } }
      if (t.dataset.ow) { const p = find(t.dataset.ow); if (confirm(`“${p.n}”을(를) 지금 설정으로 바꿀까요?`)) { p.c = cfgCopy(); cfg.preset = p.id; saveCfg(); savePresets(); renderHome(); presetsSheet(); toast('덮어썼어요'); } }
      if (t.dataset.dl) { const p = find(t.dataset.dl); if (confirm(`“${p.n}” 프리셋을 지울까요?`)) { myPresets = myPresets.filter(x => x !== p); if (cfg.preset === p.id) cfg.preset = null; saveCfg(); savePresets(); renderHome(); presetsSheet(); } }
    };
  });
}
$('bPresets').onclick = presetsSheet;

/* ───────── 운동 이름 ───────── */
function namesSheet(startLap = -1, startRound = 0) {
  let focusI = startLap, cur = clamp(startRound, 0, Math.max(0, cfg.rounds - 1)), delMode = false;
  const snap = () => JSON.stringify([cfg.names, cfg.perRound, cfg.rnames, cfg.laps, cfg.rounds]), before = snap();
  const per = () => cfg.perRound && cfg.rounds > 1;
  // 지금 편집하는 목록 (공통 또는 선택한 라운드)
  const arr = () => {
    if (!per()) { cfg.names = (cfg.names || []).slice(); while (cfg.names.length < cfg.laps) cfg.names.push(''); return cfg.names; }
    while (cfg.rnames.length < cfg.rounds) cfg.rnames.push((cfg.names || []).slice(0, cfg.laps));
    const a = cfg.rnames[cur] = (cfg.rnames[cur] || []).slice(); while (a.length < cfg.laps) a.push(''); return a;
  };
  const allEx = () => P.myEx.concat(EXERCISES.filter(x => !P.myEx.includes(x)));
  const draw = () => {
    const a = arr();
    $('nmLaps').textContent = cfg.laps + '랩'; $('nmRounds').textContent = cfg.rounds + '라운드';
    $('nmCnt').querySelectorAll('[data-c]').forEach(x => { const f = FIELDS.find(f => f.k === x.dataset.c), v = cfg[f.k]; x.disabled = +x.dataset.d < 0 ? v <= f.min : v >= f.max; });
    $('nmMode').querySelectorAll('button').forEach(x => x.classList.toggle('on', (x.dataset.m === 'r') === per()));
    $('nmTabs').style.display = per() ? '' : 'none';
    $('nmTabs').innerHTML = per() ? Array.from({ length: cfg.rounds }, (_, r) => `<button data-rt="${r}" class="${r === cur ? 'on' : ''}">${r + 1}라운드</button>`).join('') : '';
    $('nmCopy').style.display = per() ? '' : 'none';
    $('nmHint').textContent = cfg.rounds < 2 ? '지금은 1라운드예요. 랩마다 다른 운동을 정할 수 있고, 라운드를 늘리면 라운드마다 다른 운동도 정할 수 있어요.' : per() ? `${cur + 1}라운드에서 할 운동을 랩마다 정해요. 라운드마다 완전히 다른 운동을 할 수 있어요.`
      : '랩마다 다른 운동을 정할 수 있어요. 모든 라운드에 똑같이 적용돼요. 비워 두면 표시하지 않아요.';
    $('nl').innerHTML = a.slice(0, cfg.laps).map((v, i) => `<label class="ni${i === focusI ? ' f' : ''}"><b>${per() ? (cur + 1) + 'R ' : ''}${i + 1}랩</b><input data-i="${i}" maxlength="20" placeholder="예: ${EXERCISES[i % EXERCISES.length]}" value="${esc(v)}"></label>`).join('');
    $('exChips').innerHTML = `<button class="add" id="exAdd">${icon('plus', 'sm')}직접 추가</button>`
      + P.myEx.map(x => `<button class="mine${delMode ? ' del' : ''}" data-x="${esc(x)}" data-mine="1">${esc(x)}${delMode ? ' ×' : ''}</button>`).join('')
      + (P.myEx.length ? `<button class="add" id="exDel">${delMode ? '완료' : '내 운동 지우기'}</button>` : '')
      + EXERCISES.filter(x => !P.myEx.includes(x)).map(x => `<button data-x="${esc(x)}">${esc(x)}</button>`).join('');
  };
  const set = (i, v) => { arr()[i] = v; saveCfg(); };
  const fill = v => {
    const a = arr();
    let i = focusI >= 0 && focusI < cfg.laps ? focusI : a.slice(0, cfg.laps).findIndex(x => !String(x).trim());
    if (i < 0) i = cfg.laps - 1;
    set(i, v); focusI = i + 1 < cfg.laps ? i + 1 : -1; draw();
    const nx = focusI >= 0 && $('nl').querySelector(`[data-i="${focusI}"]`); if (nx) nx.scrollIntoView({ block: 'nearest' });
  };
  openSheet('운동 이름', `
    <div class="cnt" id="nmCnt">
      <div><span class="cap">랩 수 (라운드당)</span><div class="row"><button class="st" data-c="laps" data-d="-1" aria-label="랩 줄이기">−</button><b id="nmLaps"></b><button class="st" data-c="laps" data-d="1" aria-label="랩 늘리기">+</button></div></div>
      <div><span class="cap">라운드 수</span><div class="row"><button class="st" data-c="rounds" data-d="-1" aria-label="라운드 줄이기">−</button><b id="nmRounds"></b><button class="st" data-c="rounds" data-d="1" aria-label="라운드 늘리기">+</button></div></div>
    </div>
    <div class="seg" id="nmMode"><button data-m="s">모든 라운드 똑같이</button><button data-m="r">라운드마다 다르게</button></div>
    <div class="seg tabs" id="nmTabs"></div>
    <div class="sub" id="nmHint"></div>
    <div class="nl" id="nl"></div>
    <button class="btn" id="nmCopy">${icon('redo', 'sm')}이 라운드 운동을 모든 라운드에 복사</button>
    <div class="grp-t">눌러서 넣기 (선택한 칸 → 다음 칸 순서로)</div>
    <div class="chips" id="exChips"></div>
    <div class="row-b"><button class="btn" id="nmRand">${icon('spark', 'sm')}무작위 채우기</button><button class="btn" id="nmShuf">${icon('shuffle', 'sm')}순서 섞기</button><button class="btn dng" id="nmClr">${icon('trash', 'sm')}지우기</button></div>`, () => {
    draw();
    if (focusI >= 0) setTimeout(() => { const x = $('nl').querySelector(`[data-i="${focusI}"]`); if (x) { x.scrollIntoView({ block: 'center' }); x.focus(); } }, 380);
    $('nl').addEventListener('input', e => { const i = +e.target.dataset.i; if (!isNaN(i)) set(i, e.target.value); });
    $('nl').addEventListener('focusin', e => { const i = +e.target.dataset.i; if (!isNaN(i)) { focusI = i; $('nl').querySelectorAll('.ni').forEach((x, k) => x.classList.toggle('f', k === i)); } });
    $('nmMode').onclick = e => {
      const b = e.target.closest('[data-m]'); if (!b) return;
      const want = b.dataset.m === 'r'; if (want === per()) return;
      if (want && cfg.rounds < 2) {
        if (!confirm('라운드마다 다른 운동을 하려면 라운드가 2개 이상이어야 해요. 라운드를 2개로 늘릴까요?')) return;
        cfg.rounds = 2;
      }
      if (want) {
        // 처음 바꿀 때는 공통 이름을 라운드마다 복사해 두고 고친다
        if (!cfg.rnames.some(a => Array.isArray(a) && a.some(x => String(x).trim()))) cfg.rnames = Array.from({ length: cfg.rounds }, () => (cfg.names || []).slice(0, cfg.laps));
        cur = 0;
      }
      cfg.perRound = want; saveCfg(); focusI = -1; draw();
    };
    $('nmCnt').onclick = e => {
      const b = e.target.closest('[data-c]'); if (!b || b.disabled) return;
      const f = FIELDS.find(f => f.k === b.dataset.c);
      cfg[f.k] = clamp(cfg[f.k] + (+b.dataset.d), f.min, f.max);
      if (f.k === 'rounds' && cur >= cfg.rounds) cur = cfg.rounds - 1;
      if (f.k === 'laps' && focusI >= cfg.laps) focusI = -1;
      saveCfg(); draw();
    };
    $('nmTabs').onclick = e => { const b = e.target.closest('[data-rt]'); if (b) { cur = +b.dataset.rt; focusI = -1; draw(); } };
    $('nmCopy').onclick = () => {
      if (!confirm(`${cur + 1}라운드 운동을 다른 모든 라운드에 똑같이 넣을까요?`)) return;
      const a = arr().slice(0, cfg.laps); cfg.rnames = Array.from({ length: cfg.rounds }, () => a.slice()); saveCfg(); draw(); toast('모든 라운드에 복사했어요');
    };
    $('exChips').onclick = e => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.id === 'exAdd') {
        const n = (prompt('추가할 운동 이름') || '').trim().slice(0, 20); if (!n) return;
        if (!P.myEx.includes(n)) { P.myEx.unshift(n); saveP(); }
        fill(n); return;
      }
      if (t.id === 'exDel') { delMode = !delMode; draw(); return; }
      if (delMode && t.dataset.mine) { P.myEx = P.myEx.filter(x => x !== t.dataset.x); saveP(); if (!P.myEx.length) delMode = false; draw(); return; }
      if (t.dataset.x) fill(t.dataset.x);
    };
    $('nmRand').onclick = () => { const pool = allEx().sort(() => Math.random() - .5), a = arr(); for (let i = 0; i < cfg.laps; i++) a[i] = pool[i % pool.length]; saveCfg(); focusI = -1; draw(); };
    $('nmShuf').onclick = () => { const a = arr(); for (let i = cfg.laps - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } saveCfg(); draw(); };
    $('nmClr').onclick = () => { if (confirm(per() ? `${cur + 1}라운드 운동 이름을 지울까요?` : '운동 이름을 모두 지울까요?')) { const a = arr(); for (let i = 0; i < a.length; i++) a[i] = ''; saveCfg(); focusI = -1; draw(); } };
  });
  onSheetClose = () => { if (snap() !== before) cfg.preset = null; saveCfg(); renderHome(); };
}
$('bNames').addEventListener('click', e => {
  const c = e.target.closest('[data-nl]');
  if (c) { e.stopPropagation(); namesSheet(+c.dataset.nl, +c.dataset.nr); }
});
$('bNames').onclick = e => { if (!e.target.closest('[data-nl]')) namesSheet(); };

/* ───────── 앱 설정 ───────── */
const swRow = (k, t, d) => `<button class="it" data-sw="${k}"><div class="t"><b>${t}</b>${d ? `<span>${d}</span>` : ''}</div><span class="sw${P[k] ? ' on' : ''}"></span></button>`;
const segRow = (k, t, opts, d) => `<div class="it col"><div class="t"><b>${t}</b>${d ? `<span>${d}</span>` : ''}</div><div class="seg">${opts.map(([v, n]) => `<button data-sg="${k}" data-val="${v}" class="${String(P[k]) === String(v) ? 'on' : ''}">${n}</button>`).join('')}</div></div>`;
const rangeRow = (k, t, min, max, st, fmt) => `<div class="it col"><div class="t" style="display:flex;justify-content:space-between"><b>${t}</b><span class="r" id="rv_${k}">${fmt(P[k])}</span></div><input type="range" data-rg="${k}" min="${min}" max="${max}" step="${st}" value="${P[k]}"></div>`;
function prefsSheet() {
  const vOpts = `<option value="">자동 (${P.vgender === 'male' ? '남자' : '여자'} 목소리)</option>` + voices.map(v => `<option value="${esc(v.voiceURI)}"${v.voiceURI === P.voiceURI ? ' selected' : ''}>${esc(v.name)}${voiceTag(v)}</option>`).join('');
  const hasMale = voices.some(isMale);
  const gDesc = P.vgender === 'male' ? (hasMale ? '이 기기의 남자 목소리로 안내해요' : '이 기기에는 남자 목소리가 없어서, 기본 목소리를 낮은 톤으로 바꿔 읽어요') : '';
  const keep = $('shB').scrollTop;
  openSheet('설정', `
    <div class="grp-t">음성 안내</div>
    <div class="grp">
      ${swRow('voice', '음성 안내', '구간이 바뀔 때마다 말로 알려 줘요')}
      ${swRow('half', '중간 지점 알림', '전체 운동의 절반에 “절반 왔어요”라고 알려 줘요')}
      ${swRow('lastRound', '마지막 라운드 · 마지막 운동 알림', '마지막 라운드와 마지막 랩을 미리 알려 줘요')}
      ${swRow('segHalf', '구간 절반 알림', '운동 구간마다 절반이 지나면 “절반”')}
      ${swRow('ten', '10초 남음 알림', '20초 이상인 구간에서 10초 남았을 때')}
      ${swRow('cheer', '응원 멘트', '운동 중 “조금만 더!” 같은 응원을 해 줘요')}
      ${segRow('count', '마지막 3초 카운트다운', [['beep', '삐 소리'], ['voice', '셋 둘 하나'], ['both', '둘 다']])}
      ${segRow('vgender', '목소리', [['female', '여자'], ['male', '남자']], gDesc)}
      <div class="it col"><div class="t"><b>목소리 직접 고르기</b><span>이 기기에 있는 한국어 목소리 ${voices.length}개</span></div><select class="inp" id="vSel">${vOpts}</select></div>
      ${rangeRow('pitch', '목소리 높낮이', .5, 1.5, .05, v => (+v).toFixed(2))}
      ${rangeRow('rate', '말하기 속도', .6, 1.6, .05, v => (+v).toFixed(2) + '배')}
      ${rangeRow('vvol', '음성 크기', .1, 1, .05, v => Math.round(v * 100) + '%')}
      <button class="it" id="vTest"><div class="t"><b>음성 · 소리 들어 보기</b></div><span class="r">${icon('vol', 'sm')}</span></button>
    </div>
    <div class="grp-t">소리 · 진동</div>
    <div class="grp">
      ${segRow('sound', '알림음', Object.entries(SOUNDS).map(([k, s]) => [k, s.n]))}
      ${rangeRow('vol', '알림음 크기', 0, 1, .05, v => Math.round(v * 100) + '%')}
      ${swRow('vib', '진동', '구간이 바뀔 때 진동 (안드로이드)')}
      ${swRow('haptic', '버튼 진동', '버튼을 누를 때 짧게 (안드로이드)')}
    </div>
    <div class="grp-t">화면</div>
    <div class="grp">
      ${segRow('theme', '테마', [['dark', '어둡게'], ['light', '밝게'], ['auto', '기기 설정']])}
      <div class="it col"><div class="t"><b>강조색</b><span>${ACCENTS[P.accent] ? ACCENTS[P.accent][0] : ''}</span></div><div class="sw-c">${Object.entries(ACCENTS).map(([k, [n, c]]) => `<button data-ac="${k}" class="${P.accent === k ? 'on' : ''}" style="background:${c}" aria-label="${n}"></button>`).join('')}</div></div>
      ${segRow('fmt', '타이머 숫자', [['mmss', '00:20'], ['s', '20']])}
      ${segRow('ring', '진행 링', [['drain', '줄어들기'], ['fill', '채워지기']])}
      ${swRow('flash', '구간 전환 번쩍임', '구간이 바뀔 때 화면이 한 번 빛나요')}
      ${swRow('big', '큰 글씨', '멀리서도 잘 보이게')}
      ${swRow('calm', '움직임 줄이기', '애니메이션을 끕니다')}
    </div>
    <div class="grp-t">나</div>
    <div class="grp">
      ${rangeRow('kg', '몸무게 (칼로리 계산용)', 30, 150, 1, v => v + 'kg')}
      ${rangeRow('goal', '주간 목표', 1, 14, 1, v => '주 ' + v + '회')}
    </div>
    <div class="grp-t">데이터</div>
    <div class="grp">
      <button class="it" id="dExp"><div class="t"><b>백업 파일 내보내기</b><span>설정 · 프리셋 · 기록을 파일로 저장</span></div><span class="r">${icon('dl', 'sm')}</span></button>
      <button class="it" id="dImp"><div class="t"><b>백업 파일 가져오기</b><span>다른 기기에서 옮겨 오기</span></div><span class="r">${icon('ul', 'sm')}</span></button>
      <button class="it" id="dReset"><div class="t"><b>운동 설정 처음으로</b><span>시간 · 횟수를 클래식 타바타로 되돌려요</span></div><span class="r">${icon('redo', 'sm')}</span></button>
      <button class="it" id="dWipe"><div class="t"><b style="color:#ff6b6b">모든 데이터 지우기</b><span>기록 · 프리셋 · 설정 전부</span></div></button>
    </div>
    <div class="grp">
      <button class="it" id="gFeat"><div class="t"><b>기능 전체 보기</b></div><span class="r">${icon('chev', 'sm')}</span></button>
      <button class="it" id="gHelp"><div class="t"><b>사용법 · 홈 화면에 설치하기</b></div><span class="r">${icon('chev', 'sm')}</span></button>
    </div>
    <div class="cap" style="text-align:center">타바타 타이머 ${VERSION} · 모든 정보는 이 기기에만 저장돼요</div>`, b => {
    $('shB').scrollTop = keep;
    b.onclick = e => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.sw) { P[t.dataset.sw] = !P[t.dataset.sw]; saveP(); t.querySelector('.sw').classList.toggle('on', P[t.dataset.sw]); applyTheme(); renderVoiceBtns(); if (t.dataset.sw === 'voice' && P.voice) say('음성 안내를 켰어요'); return; }
      if (t.dataset.sg) {
        const k = t.dataset.sg, v = t.dataset.val; P[k] = v; saveP(); t.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === t)); applyTheme();
        if (k === 'sound') play('work');
        if (k === 'vgender') { P.voiceURI = ''; saveP(); prefsSheet(); say(v === 'male' ? '남자 목소리로 안내할게요' : '여자 목소리로 안내할게요'); }
        return;
      }
      if (t.dataset.ac) { P.accent = t.dataset.ac; saveP(); applyTheme(); prefsSheet(); return; }
      if (t.id === 'vTest') { audioInit(); play('work'); say('셋, 둘, 하나. ' + (nameOf(cfg, 1) || '스쿼트') + ', 시작. 절반 왔어요'); }
      if (t.id === 'dExp') exportBackup();
      if (t.id === 'dImp') $('fileIn').click();
      if (t.id === 'dReset') { if (confirm('시간과 횟수를 클래식 타바타로 되돌릴까요? (운동 이름은 그대로)')) { const { names, perRound, rnames } = cfg; cfg = Object.assign({}, DEF, { names, perRound, rnames }); saveCfg(); renderHome(); toast('되돌렸어요'); } }
      if (t.id === 'dWipe') { if (confirm('기록·프리셋·설정을 모두 지울까요? 되돌릴 수 없어요.')) { Object.values(K).forEach(LS.del); location.reload(); } }
      if (t.id === 'gFeat') featuresSheet();
      if (t.id === 'gHelp') helpSheet();
    };
    b.oninput = e => {
      const r = e.target.dataset && e.target.dataset.rg; if (!r) return;
      P[r] = +e.target.value; saveP();
      const f = { pitch: v => (+v).toFixed(2), rate: v => (+v).toFixed(2) + '배', vvol: v => Math.round(v * 100) + '%', vol: v => Math.round(v * 100) + '%', kg: v => v + 'kg', goal: v => '주 ' + v + '회' }[r];
      $('rv_' + r).textContent = f(P[r]);
    };
    b.onchange = e => {
      if (e.target.id === 'vSel') { P.voiceURI = e.target.value; saveP(); say('이 목소리로 안내할게요'); }
      if (e.target.dataset && e.target.dataset.rg === 'vol') play('tick');
      if (e.target.dataset && e.target.dataset.rg === 'rate') say('이 속도로 말할게요');
      if (e.target.dataset && e.target.dataset.rg === 'pitch') say('이 높이로 말할게요');
    };
  });
  onSheetClose = renderHome;
}
$('bPrefs').onclick = prefsSheet;
$('bVoice').onclick = () => { P.voice = !P.voice; saveP(); renderVoiceBtns(); toast(P.voice ? '음성 안내 켬' : '음성 안내 끔'); if (P.voice) say('음성 안내를 켰어요'); };
$('tSound').onclick = () => { P.voice = !P.voice; saveP(); renderVoiceBtns(); if (!P.voice) hush(); toast(P.voice ? '음성 안내 켬' : '음성 안내 끔'); };

/* 백업 */
function download(name, text, type) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function exportBackup() {
  download('tabata-backup-' + dayKey(Date.now()).replace(/-/g, '') + '.json', JSON.stringify({ app: 'tabata', v: 1, cfg, prefs: P, presets: myPresets, hist }, null, 1), 'application/json');
  toast('백업 파일을 저장했어요');
}
$('fileIn').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const o = JSON.parse(rd.result); if (o.app !== 'tabata') throw 0;
      if (!confirm(`기록 ${(o.hist || []).length}개, 프리셋 ${(o.presets || []).length}개를 가져올까요? 지금 데이터는 바뀌어요.`)) return;
      cfg = Object.assign({}, DEF, o.cfg); P = Object.assign({}, PDEF, o.prefs); myPresets = o.presets || []; hist = o.hist || [];
      saveCfg(); saveP(); savePresets(); saveHist(); applyTheme(); closeSheet(); renderHome(); toast('가져왔어요');
    } catch (err) { toast('타바타 타이머 백업 파일이 아니에요'); }
  };
  rd.readAsText(f); e.target.value = '';
};

/* ───────── 기록 · 통계 ───────── */
let calOff = 0, barSel = -1;
function historySheet() {
  const st = streakDays(), w = weekStats(), tot = hist.reduce((a, h) => a + h.sec, 0), kc = hist.reduce((a, h) => a + (h.kcal || 0), 0);
  const m = daysMap();
  // 최근 7일
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - 6 + i); const k = dayKey(d); return { d, k, min: Math.round(((m[k] || {}).sec || 0) / 60), n: (m[k] || {}).n || 0 }; });
  const mx = Math.max(1, ...days.map(d => d.min)), mxI = days.findIndex(d => d.min === mx && d.min > 0);
  const WD = ['일', '월', '화', '수', '목', '금', '토'];
  // 달력
  const base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + calOff);
  const y = base.getFullYear(), mo = base.getMonth(), first = (new Date(y, mo, 1).getDay() + 6) % 7, nd = new Date(y, mo + 1, 0).getDate();
  let cal = ['월', '화', '수', '목', '금', '토', '일'].map(x => `<span>${x}</span>`).join('') + '<i class="e"></i>'.repeat(first);
  for (let dd = 1; dd <= nd; dd++) {
    const k = y + '-' + pad(mo + 1) + '-' + pad(dd), v = m[k], mn = v ? v.sec / 60 : 0;
    const lv = !v ? '' : mn < 8 ? 'l1' : mn < 20 ? 'l2' : 'l3';
    cal += `<i class="${lv}${k === dayKey(Date.now()) ? ' td' : ''}" data-day="${k}">${dd}</i>`;
  }
  const monthN = hist.filter(h => { const d = new Date(h.ts); return d.getFullYear() === y && d.getMonth() === mo; }).length;
  const recs = hist.slice(0, 60).map(r => {
    const d = new Date(r.ts);
    return `<div class="rec"><div class="t"><b>${esc(r.name)}</b>${r.done ? '<span class="tag">완료</span>' : '<span class="tag p">중간 종료</span>'}${r.rpe != null ? ' ' + RPE[r.rpe][0] : ''}
      <span>${d.getMonth() + 1}월 ${d.getDate()}일 (${WD[d.getDay()]}) ${fmClock(r.ts)} · ${fm(r.sec)} · ${r.lapsDone}/${r.lapsAll}랩 · ${Math.round(r.kcal || 0)}kcal</span>${r.memo ? `<q>${esc(r.memo)}</q>` : ''}</div>
      <button class="x" data-del="${r.id}" aria-label="이 기록 지우기">${icon('trash', 'sm')}</button></div>`;
  }).join('');
  openSheet('운동 기록', `
    <div class="tiles">
      <div class="tile"><span class="cap">연속 운동</span><b>${st}<small>일</small></b></div>
      <div class="tile"><span class="cap">이번 주</span><b>${w.n}<small>회 · ${Math.round(w.sec / 60)}분</small></b></div>
      <div class="tile"><span class="cap">전체 운동</span><b>${hist.length}<small>회</small></b></div>
      <div class="tile"><span class="cap">전체 시간 · 칼로리</span><b>${Math.round(tot / 60)}<small>분 · ${Math.round(kc)}kcal</small></b></div>
    </div>
    <div class="chart"><div class="cap">최근 7일 운동 시간 (분) · 막대를 누르면 자세히</div>
      <div class="bars" id="bars">${days.map((d, i) => `<button data-b="${i}" class="${i === mxI ? 'mx' : ''}${i === barSel ? ' sel' : ''}" aria-label="${d.d.getMonth() + 1}월 ${d.d.getDate()}일 ${d.min}분 ${d.n}회"><span class="val">${d.min}</span><span class="bar${d.min ? '' : ' z'}" style="height:${d.min / mx * 100}%"></span></button>`).join('')}</div>
      <div class="bx">${days.map((d, i) => `<span class="${i === 6 ? 'td' : ''}">${i === 6 ? '오늘' : WD[d.d.getDay()]}</span>`).join('')}</div>
    </div>
    <div class="chart"><div class="cal-h"><button class="ib" id="calP" aria-label="지난달">${icon('chevl')}</button><b>${y}년 ${mo + 1}월 · ${monthN}회</b><button class="ib" id="calN" aria-label="다음달" ${calOff >= 0 ? 'disabled style="opacity:.3"' : ''}>${icon('chev')}</button></div>
      <div class="cal" id="cal">${cal}</div>
      <div class="cal-l">적게<i style="background:var(--trk)"></i><i class="l1" style="background:color-mix(in srgb,var(--ac) 30%,var(--trk))"></i><i style="background:color-mix(in srgb,var(--ac) 60%,var(--trk))"></i><i style="background:var(--ac)"></i>많이</div>
    </div>
    <div class="grp-t" style="display:flex;justify-content:space-between;align-items:center"><span>지난 운동</span><span class="row-b" style="gap:6px"><button class="btn sm" id="hCsv">${icon('dl', 'sm')}CSV</button>${hist.length ? `<button class="btn sm dng" id="hClr">모두 지우기</button>` : ''}</span></div>
    <div class="grp">${recs || '<div class="empty">아직 기록이 없어요.<br>첫 운동을 시작해 보세요!</div>'}</div>
    ${hist.length > 60 ? `<div class="cap" style="text-align:center">최근 60개만 보여요. 전체는 CSV로 내보내세요.</div>` : ''}`, b => {
    b.onclick = e => {
      const t = e.target.closest('button,[data-day]'); if (!t) return;
      if (t.id === 'calP') { calOff--; historySheet(); }
      if (t.id === 'calN' && calOff < 0) { calOff++; historySheet(); }
      if (t.dataset.b != null) { barSel = +t.dataset.b; const d = days[barSel]; b.querySelectorAll('#bars button').forEach((x, i) => x.classList.toggle('sel', i === barSel)); toast(`${d.d.getMonth() + 1}월 ${d.d.getDate()}일 · ${d.n}회 · ${d.min}분`); }
      if (t.dataset.day) { const v = m[t.dataset.day]; const [, mm, dd] = t.dataset.day.split('-'); toast(`${+mm}월 ${+dd}일 · ` + (v ? `${v.n}회 · ${fmMin(v.sec)}` : '운동 안 함')); }
      if (t.dataset.del) { if (confirm('이 기록을 지울까요?')) { hist = hist.filter(h => String(h.id) !== t.dataset.del); saveHist(); historySheet(); renderHome(); } }
      if (t.id === 'hCsv') exportCsv();
      if (t.id === 'hClr') { if (confirm('운동 기록을 모두 지울까요?')) { hist = []; saveHist(); historySheet(); renderHome(); } }
    };
  });
}
function exportCsv() {
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const rows = [['날짜', '시작', '프리셋', '운동 시간(초)', '순수 운동(초)', '완료', '완료 랩', '전체 랩', '운동/휴식(초)', 'kcal', '난이도', '메모']]
    .concat(hist.map(r => [dayKey(r.ts), fmClock(r.ts), r.name, r.sec, r.workSec, r.done ? '완료' : '중간 종료', r.lapsDone, r.lapsAll, r.work + '/' + r.rest, Math.round(r.kcal || 0), r.rpe != null ? RPE[r.rpe][1] : '', r.memo || '']));
  download('tabata-records-' + dayKey(Date.now()).replace(/-/g, '') + '.csv', '\ufeff' + rows.map(r => r.map(q).join(',')).join('\n'), 'text/csv');
  toast('CSV 파일을 저장했어요');
}
$('bHist').onclick = historySheet;
$('streak').onclick = historySheet;

/* ───────── 타이머 엔진 ───────── */
const C = 282.74;
const E = { S: [], before: [], total: 0, idx: 0, endAt: 0, rem: 0, run: false, done: false, active: 0, lastT: 0, startTs: 0, halfAt: 0, mainLen: 0, halfSaid: false, f: {}, lastSec: null, cfg: null, pname: '', savedAt: 0, locked: false, rec: null };
let raf = 0, iv = 0, wl = null, badgeT = 0;

function recalc() {
  E.before = []; let a = 0; E.S.forEach(s => { E.before.push(a); a += s.d; }); E.total = a;
  const ws = E.S.map((s, i) => s.type === 'work' ? i : -1).filter(i => i >= 0);
  const ms = E.before[ws[0]], me = E.before[ws[ws.length - 1]] + E.S[ws[ws.length - 1]].d;
  E.mainLen = me - ms; E.halfAt = (ms + me) / 2;
}
const nowRem = () => E.run ? Math.max(0, E.endAt - Date.now()) : E.rem;
const elapsedS = () => { const s = E.S[E.idx]; return s ? E.before[E.idx] + s.d - nowRem() / 1000 : E.total; };

async function wakeLock() { try { if ('wakeLock' in navigator && !wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } } catch (e) { } }
function wakeUnlock() { try { if (wl) wl.release(); } catch (e) { } wl = null; }

function show(id) { document.querySelectorAll('.page').forEach(p => p.classList.toggle('on', p.id === id)); }

function buildTimerStatic() {
  $('tDots').innerHTML = E.cfg.laps <= 30 ? Array.from({ length: E.cfg.laps }, () => '<i></i>').join('') : '';
  drawTl();
  $('tFull').style.display = (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen) ? '' : 'none';
  setLock(false);
}
function drawTl() {
  const h = tlHTML(E.S);
  $('tTl').innerHTML = `<div class="ly dim">${h}</div><div class="ly" id="tTlOn">${h}</div>` + (E.mainLen >= 40 ? `<span class="hm" style="left:${E.halfAt / E.total * 100}%" title="절반"></span>` : '');
}
function startWorkout(c) {
  audioInit();
  if ('speechSynthesis' in window && P.voice) { try { speechSynthesis.cancel(); } catch (e) { } }
  E.cfg = JSON.parse(JSON.stringify(c)); E.pname = presetName(c.preset);
  E.S = segs(E.cfg); recalc();
  Object.assign(E, { idx: 0, active: 0, done: false, halfSaid: false, startTs: Date.now(), rec: null });
  show('timer'); buildTimerStatic();
  E.rem = E.S[0].d * 1000; E.run = true; E.lastT = Date.now(); E.endAt = E.lastT + E.rem;
  enterSeg(true); updatePP(); startLoop(); wakeLock(); saveRun();
}
function startLoop() {
  stopLoop(); iv = setInterval(tick, 200);
  const f = () => { tick(); draw(); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f);
}
function stopLoop() { clearInterval(iv); cancelAnimationFrame(raf); }

function annText(i) {
  const c = E.cfg, s = E.S[i], L = P.lastRound, nm = (l, r = s.r || 1) => nameOf(c, l, r);
  switch (s.type) {
    case 'prep': { const x = nm(1, 1); return '운동 준비' + (x ? '. 첫 운동은 ' + x : ''); }
    case 'work': {
      const p = [], lastR = c.rounds > 1 && s.r === c.rounds, lastL = c.laps > 1 && s.l === c.laps && s.r === c.rounds;
      if (s.l === 1 && c.rounds > 1) p.push(L && lastR ? '마지막 라운드' : s.r + '라운드');
      if (L && lastL) p.push('마지막 운동');
      if (nm(s.l)) p.push(nm(s.l));
      p.push('시작'); return p.join(', ');
    }
    case 'rest': {
      const nx = nm(s.l + 1), nl = L && c.laps > 1 && s.r === c.rounds && s.l + 1 === c.laps;
      return nl ? '휴식. 다음이 마지막이에요' + (nx ? '. ' + nx : '') : '휴식' + (nx ? '. 다음은 ' + nx : '');
    }
    case 'rr': { const left = c.rounds - s.r, x = nm(1, s.r + 1); return '라운드 휴식. ' + (L && left === 1 ? '다음이 마지막 라운드예요' : left + '라운드 남았어요') + (x ? '. 첫 운동은 ' + x : ''); }
    case 'cool': return '쿨다운. 수고했어요. 천천히 호흡하세요';
  }
  return '';
}
function badge(t, ms = 2600) { const b = $('tBadge'); b.textContent = t; b.classList.add('on'); clearTimeout(badgeT); badgeT = setTimeout(() => b.classList.remove('on'), ms); }

function enterSeg(announce) {
  const s = E.S[E.idx], c = E.cfg, m = META[s.type];
  E.f = {}; E.lastSec = null;
  $('timer').style.setProperty('--ph', m.c);
  $('tPh').textContent = m.n;
  const nm = (l, r = s.r || 1) => nameOf(c, l, r);
  let t = '';
  if (s.type === 'work') t = nm(s.l);
  else if (s.type === 'rest') t = nm(s.l + 1) ? '다음 · ' + nm(s.l + 1) : '';
  else if (s.type === 'prep') t = nm(1, 1) ? '첫 운동 · ' + nm(1, 1) : '';
  else if (s.type === 'rr') t = nm(1, s.r + 1) ? '다음 · ' + nm(1, s.r + 1) : '';
  $('tNm').textContent = t;
  const lastR = s.r === c.rounds && c.rounds > 1;
  const R = c.rounds > 1 ? (lastR ? '마지막 라운드 · ' : `라운드 ${s.r}/${c.rounds} · `) : '';
  $('tRd').textContent = s.type === 'prep' ? `총 ${c.rounds}라운드 × ${c.laps}랩 · ${fm(E.total)}`
    : s.type === 'cool' ? '마무리 스트레칭' : s.type === 'rr' ? `라운드 ${s.r} 끝 · ${c.rounds - s.r === 1 ? '다음이 마지막 라운드' : '다음 라운드 준비'}`
      : `${R}랩 ${s.l} / ${c.laps}`;
  document.querySelectorAll('#tDots i').forEach((d, i) => {
    const n = i + 1, l = s.l || 0;
    d.className = (s.type === 'rr' || s.type === 'cool' || n < l || (n === l && s.type === 'rest')) ? 'd' : (s.type === 'prep' ? '' : (n === l ? 'c' : ''));
  });
  const nx = E.S[E.idx + 1];
  $('tNx').textContent = nx ? `다음 · ${nx.type === 'work' ? (nm(nx.l, nx.r) || '운동') : META[nx.type].n} ${fmS(nx.d)}` : '마지막 구간';
  if (!announce) return;
  // 특별한 순간 표시
  if (P.lastRound) {
    if (s.type === 'work' && lastR && s.l === 1) badge('마지막 라운드');
    else if (s.type === 'work' && c.laps > 1 && s.l === c.laps && s.r === c.rounds) badge('마지막 운동');
    else if (s.type === 'rr' && c.rounds - s.r === 1) badge('다음이 마지막 라운드');
  }
  let tx = annText(E.idx);
  // 구간이 짧아 절반 안내를 따로 할 틈이 없었다면 다음 구간 안내에 붙인다
  if (!E.halfSaid && E.mainLen >= 40 && E.before[E.idx] >= E.halfAt) {
    E.halfSaid = true;
    if (P.half) { tx += '. 절반 지났어요'; badge('절반 통과 · 잘하고 있어요'); }
  }
  say(tx);
  play(s.type === 'work' ? 'work' : 'rest');
  vib(s.type === 'work' ? [180, 80, 180] : [320]);
  if (P.flash) { const f = $('flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
}
function tick() {
  if (!E.run || E.done) return;
  const now = Date.now();
  E.active += Math.max(0, now - E.lastT); E.lastT = now;
  if (now >= E.endAt) {
    while (now >= E.endAt) {
      if (E.idx >= E.S.length - 1) { E.rem = 0; finish(true); return; }
      E.idx++; E.endAt += E.S[E.idx].d * 1000;
      enterSeg(now < E.endAt); // 화면이 꺼져 있다 돌아오면 지나간 구간은 조용히 넘긴다
    }
  }
  E.rem = E.endAt - now;
  cues();
  if (now - E.savedAt > 2000) saveRun();
}
function cues() {
  const s = E.S[E.idx], d = s.d * 1000, rem = E.rem, se = d - rem, sec = Math.ceil(rem / 1000);
  if (sec !== E.lastSec) {
    const prev = E.lastSec; E.lastSec = sec;
    if (prev !== null && sec >= 1 && sec <= 3) {
      if (P.count !== 'voice') play('tick');
      if (P.count !== 'beep') say(['', '하나', '둘', '셋'][sec]);
      vib(40);
    }
    if (P.ten && prev !== null && sec === 10 && s.d >= 20) say('10초 남았어요', false);
  }
  if (s.type === 'work') {
    if (P.segHalf && !E.f.h && s.d >= 10 && se >= d / 2 && rem > 3500) { E.f.h = 1; say('절반', false); }
    if (P.cheer && !E.f.c && s.d >= 15 && se >= d * 2 / 3 && rem > 4200) { E.f.c = 1; say(pick(CHEERS), false); }
  }
  if (!E.halfSaid && E.mainLen >= 40) {
    const el = E.before[E.idx] + se / 1000;
    if (el >= E.halfAt && se >= 1500 && rem > 4500) {
      E.halfSaid = true;
      if (P.half) {
        badge('절반 통과 · 잘하고 있어요');
        play('half'); vib([60, 60, 60]);
        say(pick(['절반 왔어요! 지금처럼만 계속해요', '벌써 절반 왔어요. 잘하고 있어요', '중간 지점이에요. 남은 절반도 힘내요']), false);
      }
    }
  }
}
function draw() {
  const s = E.S[E.idx]; if (!s || E.done) return;
  const rem = nowRem(), sec = Math.ceil(rem / 1000);
  setTxt('tTm', fmT(sec));
  const fr = clamp(rem / (s.d * 1000), 0, 1);
  $('arc').style.strokeDashoffset = C * (P.ring === 'fill' ? fr : 1 - fr);
  $('tRing').classList.toggle('hot', E.run && sec <= 3 && sec >= 1);
  const el = elapsedS(), p = clamp(el / E.total * 100, 0, 100);
  const on = $('tTlOn'); if (on) on.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
  setTxt('tPc', Math.floor(p) + '%'); setTxt('tEl', '경과 ' + fm(el)); setTxt('tLf', '남은 ' + fm(E.total - el));
  const d = new Date(); setTxt('tClock', fmClock(d));
}
function setTxt(id, t) { const e = $(id); if (e.textContent !== t) e.textContent = t; }
function updatePP() {
  $('tPP').innerHTML = icon(E.run ? 'pause' : 'play');
  $('tPP').setAttribute('aria-label', E.run ? '일시정지' : '계속');
  $('timer').classList.toggle('paused', !E.run && !E.done);
}
function togglePause() {
  if (E.done) return;
  if (E.run) { tick(); if (E.done) return; E.run = false; E.rem = Math.max(0, E.endAt - Date.now()); hush(); say('일시정지'); }
  else { audioInit(); E.run = true; E.lastT = Date.now(); E.endAt = E.lastT + E.rem; say('다시 시작'); wakeLock(); }
  updatePP(); saveRun();
}
function jumpTo(i) {
  E.idx = i; E.rem = E.S[i].d * 1000; E.lastT = Date.now(); E.endAt = E.lastT + E.rem;
  enterSeg(true); saveRun();
}
function prevSeg() { if (E.done) return; tick(); const s = E.S[E.idx], se = s.d * 1000 - nowRem(); jumpTo(se < 2500 && E.idx > 0 ? E.idx - 1 : E.idx); }
function nextSeg() { if (E.done) return; tick(); if (E.done) return; if (E.idx >= E.S.length - 1) { finish(true); return; } jumpTo(E.idx + 1); }
function addTime() {
  if (E.done) return;
  E.S[E.idx].d += 10; E.rem += 10000; E.endAt += 10000; recalc(); drawTl(); badge('+10초', 1200);
  saveRun();
}

/* 이어하기 */
function saveRun() {
  if (E.done || !E.S.length) return;
  E.savedAt = Date.now();
  LS.set(K.run, { cfg: E.cfg, S: E.S, idx: E.idx, rem: nowRem(), active: E.active, startTs: E.startTs, halfSaid: E.halfSaid, pname: E.pname, at: Date.now() });
}
const clearRun = () => LS.del(K.run);
function savedRun() { const r = LS.get(K.run, null); return r && r.S && Date.now() - r.at < 6 * 3600e3 ? r : null; }
function resumeRun() {
  const r = savedRun(); if (!r) return;
  audioInit();
  E.cfg = r.cfg; E.S = r.S; E.pname = r.pname; recalc();
  Object.assign(E, { idx: r.idx, active: r.active, startTs: r.startTs, halfSaid: r.halfSaid, done: false, rec: null });
  show('timer'); buildTimerStatic(); enterSeg(false);
  E.rem = r.rem; E.run = true; E.lastT = Date.now(); E.endAt = E.lastT + E.rem;
  say('이어서 시작할게요'); play('work');
  updatePP(); startLoop(); wakeLock();
}

/* 끝내기 */
function askEnd() {
  if (E.done) return;
  const wasRun = E.run; if (E.run) togglePause();
  openSheet('운동을 끝낼까요?', `<div class="sub">지금까지 ${fm(E.active / 1000)} 운동했어요.</div>
    <button class="btn pri" id="eSave">기록하고 끝내기</button>
    <button class="btn" id="eDrop">기록 없이 나가기</button>
    <button class="btn" id="eCont">계속 운동하기</button>`, () => {
    let decided = false;
    $('eSave').onclick = () => { decided = true; closeSheet(); finish(false); };
    $('eDrop').onclick = () => { decided = true; closeSheet(); quit(); };
    $('eCont').onclick = () => { closeSheet(); };
    onSheetClose = () => { if (!decided && wasRun && !E.run && !E.done) togglePause(); };
  });
}
function quit() {
  E.run = false; E.done = true; stopLoop(); wakeUnlock(); hush(); clearRun(); setLock(false);
  show('home'); renderHome();
}
function makeRecord(completed) {
  const S = E.S, c = E.cfg;
  let workSec = 0, lapsDone = 0, kcal = 0;
  S.forEach((s, i) => {
    let part = 0;
    if (completed || i < E.idx) part = s.d;
    else if (i === E.idx) part = s.d - E.rem / 1000;
    part = Math.max(0, part);
    kcal += META[s.type].met * P.kg * part / 3600;
    if (s.type === 'work') { workSec += part; if (part >= s.d - .01) lapsDone++; }
  });
  return {
    id: Date.now(), ts: E.startTs, sec: Math.round(E.active / 1000), workSec: Math.round(workSec), done: completed,
    name: E.pname, work: c.work, rest: c.rest, laps: c.laps, rounds: c.rounds, lapsDone, lapsAll: c.laps * c.rounds,
    kcal: Math.round(kcal * 10) / 10, rpe: null, memo: ''
  };
}
function finish(completed) {
  if (E.done) return;
  if (E.run) { const n = Date.now(); E.active += Math.max(0, n - E.lastT); E.rem = Math.max(0, E.endAt - n); }
  E.done = true; E.run = false; stopLoop(); wakeUnlock(); clearRun(); setLock(false);
  if (completed) E.rem = 0;
  const rec = makeRecord(completed);
  if (rec.sec < 15) { hush(); show('home'); renderHome(); toast('15초보다 짧아서 기록하지 않았어요'); return; }
  hist.unshift(rec); saveHist(); E.rec = rec;
  showDone(rec);
  if (completed) {
    play('done'); vib([100, 60, 100, 60, 300]);
    const mm = Math.floor(rec.sec / 60), ss = rec.sec % 60;
    say(`운동 완료! 총 ${mm ? mm + '분 ' : ''}${ss}초 동안 운동했어요. 수고하셨어요`);
  } else { hush(); }
}
function showDone(r) {
  const st = streakDays();
  $('dnT').textContent = r.done ? '운동 완료' : '여기까지 기록했어요';
  $('dnIc').className = 'dn-ic' + (r.done ? '' : ' part');
  $('dnIc').innerHTML = icon(r.done ? 'check' : 'flame');
  $('dnS').textContent = `${r.name} · ${r.lapsDone}/${r.lapsAll}랩 · ${fmClock(r.ts)} 시작`;
  $('dnGrid').innerHTML = `<div><span class="cap">운동한 시간</span><b>${fm(r.sec)}</b></div><div><span class="cap">순수 운동</span><b>${fm(r.workSec)}</b></div>
    <div><span class="cap">소모 칼로리 (추정)</span><b>${Math.round(r.kcal)}<small style="font-size:.5em;color:var(--mut)"> kcal</small></b></div><div><span class="cap">연속 운동</span><b>${st}<small style="font-size:.5em;color:var(--mut)"> 일</small></b></div>`;
  $('rpe').innerHTML = RPE.map(([e, n], i) => `<button data-r="${i}"><span>${e}</span>${n}</button>`).join('');
  $('dnMemo').value = '';
  show('done');
  if (r.done) confetti();
}
function updRec(f) { if (!E.rec) return; const h = hist.find(x => x.id === E.rec.id); if (h) { f(h); f(E.rec); saveHist(); } }
$('rpe').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; const v = +b.dataset.r; updRec(h => h.rpe = v); $('rpe').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); };
$('dnMemo').oninput = e => updRec(h => h.memo = e.target.value.slice(0, 200));
$('dnHome').onclick = () => { show('home'); renderHome(); };
$('dnAgain').onclick = () => startWorkout(E.cfg);
$('dnShare').onclick = async () => {
  const r = E.rec; if (!r) return;
  const st = streakDays();
  const text = `🔥 타바타 타이머\n${r.name} (${r.work}초/${r.rest}초 × ${r.laps}랩${r.rounds > 1 ? ' × ' + r.rounds + '라운드' : ''})\n운동 ${fm(r.sec)} · 약 ${Math.round(r.kcal)}kcal · ${r.lapsDone}/${r.lapsAll}랩${st > 1 ? '\n' + st + '일 연속 운동 중!' : ''}${r.rpe != null ? '\n난이도: ' + RPE[r.rpe][0] + ' ' + RPE[r.rpe][1] : ''}`;
  try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); toast('복사했어요. 원하는 곳에 붙여 넣으세요'); } catch (e) { toast('공유할 수 없어요'); }
};
function confetti() {
  if (P.calm || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = $('confetti'), x = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
  const W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr;
  const cols = [getComputedStyle(document.documentElement).getPropertyValue('--ac').trim() || '#e8c27a', '#ff5a4d', '#34d399', '#60a5fa', '#f472b6', '#fbbf24'];
  const ps = Array.from({ length: 140 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .3, vx: (Math.random() - .5) * 14 * dpr, vy: (-Math.random() * 14 - 4) * dpr, s: (4 + Math.random() * 5) * dpr, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: pick(cols) }));
  const t0 = performance.now();
  (function fr(t) {
    x.clearRect(0, 0, W, H);
    ps.forEach(p => { p.vy += .35 * dpr; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
    if (t - t0 < 3200 && $('done').classList.contains('on')) requestAnimationFrame(fr); else x.clearRect(0, 0, W, H);
  })(t0);
}

/* 타이머 버튼 */
$('bGo').onclick = () => startWorkout(cfg);
$('tPP').onclick = togglePause;
$('tPrev').onclick = prevSeg;
$('tNext').onclick = nextSeg;
$('tAdd').onclick = addTime;
$('tEnd').onclick = askEnd;
$('tClose').onclick = askEnd;
$('tRing').onclick = togglePause;
$('tFull').onclick = () => {
  const d = document, el = d.documentElement;
  try {
    if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    else (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
  } catch (e) { }
};
// 터치 잠금: 주머니 속 오작동 방지
function setLock(on) { E.locked = on; $('tLockOv').classList.toggle('on', on); }
$('tLock').onclick = () => { setLock(true); toast('화면을 잠갔어요'); };
(() => {
  let t0 = 0, raf2 = 0; const bar = $('tLockBar');
  const stop = () => { cancelAnimationFrame(raf2); t0 = 0; bar.style.width = '0'; };
  $('tLockPill').addEventListener('pointerdown', e => {
    e.preventDefault(); t0 = performance.now();
    const f = t => { const p = (t - t0) / 900; bar.style.width = Math.min(100, p * 100) + '%'; if (p >= 1) { stop(); setLock(false); toast('잠금을 풀었어요'); vib(30); } else raf2 = requestAnimationFrame(f); };
    raf2 = requestAnimationFrame(f);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => $('tLockPill').addEventListener(ev, stop));
  $('tLockOv').addEventListener('contextmenu', e => e.preventDefault());
})();

/* 키보드 (아이패드 키보드 등) */
document.addEventListener('keydown', e => {
  if (e.target.matches && e.target.matches('input,textarea,select')) return;
  if (e.key === 'Escape' && sheetOpen) { closeSheet(); return; }
  if ($('timer').classList.contains('on') && !sheetOpen) {
    if (E.locked) return;
    const k = e.key;
    if (k === ' ' || k === 'k') { e.preventDefault(); togglePause(); }
    else if (k === 'ArrowRight' || k === 'n') nextSeg();
    else if (k === 'ArrowLeft' || k === 'p') prevSeg();
    else if (k === '+' || k === '=') addTime();
    else if (k === 'Escape') askEnd();
    else if (k === 'f') $('tFull').click();
    else if (k === 'm') $('tSound').click();
  } else if ($('home').classList.contains('on') && !sheetOpen && e.key === 'Enter') { startWorkout(cfg); }
});

/* 버튼 진동 */
document.addEventListener('pointerdown', e => { if (P.haptic && e.target.closest('button') && navigator.vibrate) try { navigator.vibrate(8); } catch (er) { } }, { passive: true });

/* 화면 전환 · 닫기 대비 */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (E.S.length && !E.done) saveRun(); }
  else if ($('timer').classList.contains('on') && !E.done) { wakeLock(); tick(); }
  else if ($('home').classList.contains('on')) renderHome();
});
addEventListener('pagehide', () => { if (E.S.length && !E.done) saveRun(); });
addEventListener('beforeunload', e => { if (E.run && !E.done) { saveRun(); e.preventDefault(); e.returnValue = ''; } });
setInterval(() => { if ($('home').classList.contains('on') && !sheetOpen) { $('sumEnd').textContent = fmClock(Date.now() + totalOf(segs(cfg)) * 1000); } }, 30000);

/* ───────── 배너 (이어하기 · 설치) ───────── */
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; renderBanners(); });
addEventListener('appinstalled', () => { installEvt = null; P.instDismiss = true; saveP(); renderBanners(); toast('설치했어요!'); });
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function renderBanners() {
  let h = '';
  const r = savedRun();
  if (r && !$('timer').classList.contains('on')) {
    const s = r.S[r.idx] || {};
    h += `<div class="banner"><div class="bt"><b>진행 중이던 운동이 있어요</b><span>${esc(r.pname || '')} · ${s.type === 'work' || s.type === 'rest' ? '랩 ' + s.l + '/' + r.cfg.laps : META[s.type] ? META[s.type].n : ''}${r.cfg.rounds > 1 && s.r ? ' · 라운드 ' + s.r : ''}</span></div>
      <button class="btn sm" id="rsNo">버리기</button><button class="btn sm pri" id="rsGo">이어하기</button></div>`;
  }
  if (!standalone() && !P.instDismiss) {
    h += `<div class="banner"><div class="bt"><b>홈 화면에 추가해서 앱처럼 쓰세요</b><span>인터넷 없이도 열리고 전체 화면으로 보여요</span></div>
      <button class="btn sm" id="inNo" aria-label="닫기">${icon('x', 'sm')}</button><button class="btn sm pri" id="inGo">${installEvt ? '설치' : '방법'}</button></div>`;
  }
  $('banners').innerHTML = h;
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  on('rsGo', resumeRun);
  on('rsNo', () => { clearRun(); renderBanners(); });
  on('inNo', () => { P.instDismiss = true; saveP(); renderBanners(); });
  on('inGo', async () => { if (installEvt) { installEvt.prompt(); try { await installEvt.userChoice; } catch (e) { } installEvt = null; renderBanners(); } else helpSheet(); });
}

/* ───────── 도움말 · 기능 목록 ───────── */
function helpSheet() {
  openSheet('사용법 · 설치', `<div class="help">
    <h3>홈 화면에 설치하기</h3>
    <ul><li><b>아이폰 · 아이패드</b>: Safari로 이 페이지를 열고 → 공유 버튼(네모에 화살표) → <b>홈 화면에 추가</b></li>
    <li><b>안드로이드</b>: Chrome으로 열고 → 메뉴(⋮) → <b>앱 설치</b> 또는 <b>홈 화면에 추가</b></li>
    <li>한 번 열어 두면 인터넷이 없어도 실행돼요.</li></ul>
    <h3>운동하기</h3>
    <ul><li><b>운동 이름</b>에서 랩마다 다른 운동을 정하고, 라운드가 2개 이상이면 <b>라운드마다 다르게</b>를 골라 라운드별로 모두 따로 정할 수 있어요.</li>
    <li><b>설정 → 목소리</b>에서 여자/남자 목소리를 고를 수 있어요. 기기에 남자 목소리가 없으면 기본 목소리를 낮은 톤으로 읽어요.</li>
    <li>프리셋을 고르거나 칸마다 <b>− +</b> 로 시간을 맞춰요. 버튼을 <b>길게 누르면</b> 빠르게 바뀌고, <b>숫자를 누르면</b> 직접 입력할 수 있어요.</li>
    <li>운동 중 <b>가운데 원을 누르면</b> 일시정지/계속, <b>+10</b> 은 지금 구간에 10초를 더해요.</li>
    <li>전체 운동의 <b>절반</b>이 되면 “절반 왔어요”, <b>마지막 라운드</b>와 <b>마지막 운동</b> 직전에도 알려 줘요.</li>
    <li>자물쇠 버튼으로 화면을 잠그면 실수로 눌리지 않아요. 아래 알약을 길게 누르면 풀려요.</li>
    <li>앱이 닫혀도 진행 상황이 저장되어, 다시 열면 <b>이어하기</b>를 할 수 있어요.</li></ul>
    <h3>소리가 안 들릴 때</h3>
    <ul><li>아이폰은 옆면 <b>무음 스위치</b>가 켜져 있으면 알림음이 안 들려요. 음성 안내는 들릴 수 있어요.</li>
    <li>처음 한 번은 화면을 눌러야 소리가 나요 (브라우저 규칙). <b>시작</b>을 누르면 자동으로 준비돼요.</li>
    <li>음악 앱과 함께 쓰면 음성 안내 때 음악 소리가 잠깐 줄어들 수 있어요.</li>
    <li>화면이 꺼지면 소리가 멈출 수 있어요. 운동 중에는 화면이 꺼지지 않게 해 두었어요 (지원하는 기기).</li></ul>
    <h3>키보드 단축키 (아이패드 키보드)</h3>
    <ul><li><span class="kbd">Space</span> 일시정지 · <span class="kbd">→</span> 다음 · <span class="kbd">←</span> 이전 · <span class="kbd">+</span> 10초 추가</li>
    <li><span class="kbd">M</span> 음성 켜기/끄기 · <span class="kbd">F</span> 전체 화면 · <span class="kbd">Esc</span> 끝내기 · 홈에서 <span class="kbd">Enter</span> 시작</li></ul>
  </div>`);
}
const FEATURES = [
  ['음성 안내', ['운동 전체의 절반 지점에서 “절반 왔어요” 안내', '마지막 라운드 시작 때 “마지막 라운드” 안내', '마지막 랩 시작 때 “마지막 운동” 안내', '라운드 휴식 중 “다음이 마지막 라운드예요” 예고',
    '마지막 랩 직전 휴식에서 “다음이 마지막이에요” 예고', '라운드 휴식 때 남은 라운드 수 안내', '휴식 중 다음 운동 이름 미리 안내', '준비 시간에 첫 운동 이름 안내',
    '운동 시작 때 운동 이름과 라운드 번호 안내', '마지막 3초 “셋, 둘, 하나” 음성 카운트다운 (선택)', '20초 이상 구간에서 “10초 남았어요” (선택)', '운동 구간마다 “절반” 알림 (선택)',
    '운동 중 응원 멘트 (선택)', '완료 때 총 운동 시간을 읽어 주는 마무리 안내', '일시정지 · 다시 시작 음성 안내', '한국어 목소리 고르기', '말하기 속도 조절', '음성 크기 조절',
    '음성 · 소리 미리 듣기 버튼', '남자 목소리 (기기에 없으면 낮은 톤으로 바꿔 읽기)', '목소리 높낮이 조절', '라운드 휴식 때 다음 라운드 첫 운동 안내', '홈 · 타이머 화면에서 바로 음성 켜고 끄기']],
  ['소리 · 진동', ['알림음 4가지 (기본 · 부드럽게 · 디지털 · 종소리)', '알림음 끄기 (음성만)', '알림음 크기 조절', '운동 / 휴식 시작음 구분', '마지막 3초 삐 소리',
    '절반 지점 알림음', '완료 축하 멜로디', '구간 전환 진동 (안드로이드)', '카운트다운 진동', '버튼 누를 때 짧은 진동 (끄기 가능)']],
  ['타이머 화면', ['구간 색깔이 바뀌는 큰 진행 링', '링이 줄어들기 / 채워지기 선택', '마지막 3초 링이 두근거리는 효과', '구간이 바뀔 때 화면 번쩍임 (끄기 가능)', '운동 이름을 화면에 크게 표시',
    '다음 구간 미리보기 (예: 다음 · 휴식 10초)', '랩 진행 점 표시', '라운드 · 랩 번호와 마지막 라운드 표시', '전체 일정 색깔 타임라인과 진행 표시', '타임라인에 절반 지점 표시',
    '경과 · 남은 시간 · 진행률', '절반 통과 · 마지막 라운드 배지', '원을 눌러 일시정지 / 계속', '이전 구간으로 (구간 처음으로 되돌리기)', '다음 구간 건너뛰기',
    '지금 구간에 10초 더하기', '일시정지 중 화면 흐리게 + 안내', '현재 시각 표시', '터치 잠금 (길게 눌러 해제)', '전체 화면 버튼 (지원 기기)',
    '운동 중 화면 꺼짐 방지', '화면이 꺼졌다 켜져도 정확한 시간 유지', '끝낼 때 기록하고 끝내기 / 기록 없이 나가기 선택', '실수로 창을 닫을 때 확인', '앱이 닫혀도 이어하기',
    '아이패드 가로 화면 전용 배치', '타이머 숫자 00:20 / 20 형식 선택']],
  ['설정 · 프리셋', ['기본 프리셋 10가지 (클래식 · 입문 · 더블 · HIIT · 유산소 · 복근 · 서킷 · EMOM · 플랭크 · 스트레칭)', '내 프리셋 저장', '내 프리셋 이름 바꾸기', '내 프리셋 덮어쓰기', '내 프리셋 삭제',
    '사용 중인 프리셋 표시', '− + 길게 누르면 빠르게 바뀜', '숫자를 눌러 분 · 초 직접 입력', '라운드 사이 휴식 · 준비 · 쿨다운 따로 설정', '전체 소요 시간 자동 계산',
    '종료 예정 시각 표시', '예상 소모 칼로리 표시', '순수 운동 시간 표시', '일정 미리보기 타임라인과 색상 설명', '설정 자동 저장', '운동 설정 처음으로 되돌리기']],
  ['운동 이름', ['랩마다 다른 운동 이름 입력', '라운드마다 완전히 다른 운동 지정 (라운드 × 랩 전부 따로)', '운동 이름 화면에서 랩 수 · 라운드 수 바로 바꾸기', '라운드 탭으로 라운드별 편집', '한 라운드 운동을 모든 라운드에 복사', '내 운동 직접 추가 · 지우기',
    '자주 하는 운동 28가지 눌러서 넣기 (다음 칸으로 자동 이동)', '무작위로 채우기', '순서 섞기', '지우기', '홈에서 이름 한눈에 보기', '홈에서 랩을 누르면 그 칸 바로 편집']],
  ['기록 · 통계', ['운동 자동 기록 (중간에 끝내도 저장)', '연속 운동 일수', '이번 주 횟수 · 시간', '주간 목표와 진행 링', '최근 7일 막대 그래프', '월별 달력 (운동량 색깔 표시)',
    '지난 운동 목록', '기록 하나씩 지우기', '운동 후 난이도 평가 (5단계)', '운동 메모 남기기', '완료 화면 요약 (시간 · 순수 운동 · 칼로리 · 연속)', '완료 축하 꽃가루',
    '운동 결과 공유하기 (공유 · 복사)', '기록 CSV 내보내기 (엑셀)', '몸무게로 칼로리 계산']],
  ['화면 · 디자인', ['고급스러운 다크 테마', '밝은 테마 · 기기 설정 따르기', '강조색 7가지', '큰 글씨 모드', '움직임 줄이기 모드', '시간대별 인사말']],
  ['앱 · 데이터', ['홈 화면에 설치 (아이폰 · 아이패드 · 안드로이드)', '인터넷 없이 실행', '설치 안내 배너', '앱 아이콘 길게 눌러 바로가기 (클래식 · 기록)', '키보드 단축키', '뒤로 가기 · 아래로 끌어서 창 닫기',
    '백업 내보내기 · 가져오기', '모든 정보는 기기에만 저장', '새 버전 알림', '사용법 · 문제 해결 안내']]
];
function featuresSheet() {
  let n = 0;
  openSheet('기능 ' + FEATURES.reduce((a, g) => a + g[1].length, 0) + '가지', `<div class="feat">${FEATURES.map(([g, a]) => `<h3>${g}</h3><ol>${a.map(x => `<li><b>${++n}</b><span>${x}</span></li>`).join('')}</ol>`).join('')}</div>`);
}
$('bFeatures').onclick = featuresSheet;
$('featN').textContent = '기능 ' + FEATURES.reduce((a, g) => a + g[1].length, 0) + '가지';
$('bHelp').onclick = helpSheet;

/* ───────── 시작 ───────── */
applyTheme(); buildGrid(); renderHome();
(() => {
  const q = new URLSearchParams(location.search);
  if (q.get('preset')) applyPreset(q.get('preset'));
  if (q.get('view') === 'history') setTimeout(historySheet, 200);
  if (q.toString()) try { history.replaceState(null, '', location.pathname); } catch (e) { }
})();
