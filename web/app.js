'use strict';
// 내 브라우저: 휴대폰 홈 화면용 시작 페이지.
// 검색·즐겨찾기·탭 보관함·방문 기록·비공개 모드·위젯·테마.
// 모든 데이터는 이 기기의 localStorage에만 저장되고 어디에도 보내지 않는다.

const VERSION = '2.0.0';
const KEY = 'myweb-v1', PKEY = 'myweb-priv', WALLKEY = 'myweb-wall', WOTDKEY = 'myweb-wotd', PRIVON = 'myweb-privon';

// 검색 엔진: %s 자리에 검색어가 들어간다. bang은 "!n 검색어"처럼 쓰는 단축키.
const ENGINES = {
  naver: { n: '네이버', s: 'N', c: '#03c75a', bang: 'n', home: 'https://www.naver.com', u: 'https://search.naver.com/search.naver?query=%s' },
  google: { n: '구글', s: 'G', c: '#4285f4', bang: 'g', home: 'https://www.google.com', u: 'https://www.google.com/search?q=%s' },
  daum: { n: '다음', s: 'D', c: '#ff5a1f', bang: 'd', home: 'https://www.daum.net', u: 'https://search.daum.net/search?q=%s' },
  youtube: { n: '유튜브', s: '▶', c: '#ff0000', bang: 'y', home: 'https://www.youtube.com', u: 'https://www.youtube.com/results?search_query=%s' },
  namu: { n: '나무위키', s: '나', c: '#00a495', bang: 'w', home: 'https://namu.wiki', u: 'https://namu.wiki/Search?q=%s' },
  papago: { n: '파파고 번역', s: '파', c: '#1ec800', bang: 'p', home: 'https://papago.naver.com', u: 'https://papago.naver.com/?sk=auto&tk=ko&st=%s' },
  endic: { n: '영어사전', s: 'En', c: '#2348e6', bang: 'e', home: 'https://en.dict.naver.com', u: 'https://en.dict.naver.com/#/search?query=%s' },
  jadic: { n: '일본어사전', s: '日', c: '#d1291c', bang: 'j', home: 'https://ja.dict.naver.com', u: 'https://ja.dict.naver.com/#/search?query=%s' },
  map: { n: '네이버 지도', s: '지', c: '#00b843', bang: 'm', home: 'https://map.naver.com', u: 'https://map.naver.com/p/search/%s' },
  shop: { n: '쇼핑', s: '쇼', c: '#ff6f0f', bang: 's', home: 'https://search.shopping.naver.com', u: 'https://search.shopping.naver.com/search/all?query=%s' },
  news: { n: '뉴스', s: '뉴', c: '#4a5568', bang: 'news', home: 'https://news.naver.com', u: 'https://search.naver.com/search.naver?where=news&query=%s' },
  image: { n: '이미지', s: '🖼', c: '#7b4dff', bang: 'i', home: 'https://www.google.com/imghp', u: 'https://www.google.com/search?tbm=isch&q=%s' },
  ddg: { n: '덕덕고', s: 'Du', c: '#de5833', bang: 'dd', home: 'https://duckduckgo.com', u: 'https://duckduckgo.com/?q=%s' },
};

const ACCENTS = [
  { k: 'yellow', n: '노랑', c: '#ffe14d', on: '#141414' }, { k: 'blue', n: '파랑', c: '#2f6bff', on: '#ffffff' },
  { k: 'green', n: '초록', c: '#12a36b', on: '#ffffff' }, { k: 'pink', n: '분홍', c: '#ff5c8a', on: '#ffffff' },
  { k: 'purple', n: '보라', c: '#7b4dff', on: '#ffffff' }, { k: 'orange', n: '주황', c: '#ff8a1f', on: '#141414' },
  { k: 'mint', n: '민트', c: '#3fd6c4', on: '#141414' }, { k: 'gray', n: '먹색', c: '#3b3f46', on: '#ffffff' },
];
const TILE_COLORS = ['', '#e5484d', '#f76b15', '#e2a400', '#30a46c', '#12a594', '#0090ff', '#3e63dd', '#8e4ec6', '#d6409f', '#6f6e77'];
// 시작 화면 배경: dark = 글자를 흰색으로
const WALLS = {
  none: { n: '기본', bg: '' },
  sunset: { n: '노을', bg: 'linear-gradient(135deg,#ff9a6b,#ff5c8a 55%,#7b4dff)', dark: 1 },
  sea: { n: '바다', bg: 'linear-gradient(135deg,#43c6e8,#2f6bff 60%,#1c2c7a)', dark: 1 },
  forest: { n: '숲', bg: 'linear-gradient(135deg,#7bd88f,#12a36b 55%,#0b4f3c)', dark: 1 },
  night: { n: '밤하늘', bg: 'radial-gradient(circle at 80% 10%,#5a4bd1,#1b1d3f 55%,#0b0c18)', dark: 1 },
  peach: { n: '복숭아', bg: 'linear-gradient(135deg,#ffe3d3,#ffc2c7 60%,#ffd9a0)' },
  lemon: { n: '레몬', bg: 'linear-gradient(135deg,#fff7c2,#ffe14d 70%,#ffc93d)' },
  img: { n: '내 사진', bg: '', dark: 1 },
};
const EMOJIS = ['', '⭐', '📚', '🎵', '🎬', '🛒', '📰', '💬', '🗺️', '☀️', '💼', '🎮', '🍳', '✈️', '💰', '🏥', '🐶', '❤️', '📺', '📷', '🏠', '🚗', '⚽', '🎨'];
const WORD_APPS = [
  { n: '차에서 단어', d: '영어 단어 1260개', url: '../', img: '../icons/icon-192.png' },
  { n: '일본어 단어', d: '회화 단어 500개', url: '../jp/', img: '../jp/icons/icon-192.png' },
];

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const fav = (name, url, group, emoji) => ({ id: uid(), name, url, group: group || '', emoji: emoji || '', color: '' });

function defSet() {
  return {
    theme: 'auto', accent: 'yellow', fs: 1, engine: 'naver', clock: true, clock24: false, secs: false, greet: true, nick: '',
    apps: true, hist: true, newWin: true, icons: true, group: '', cols: 4, labels: true, sort: 'manual', freq: true,
    suggest: true, recentQ: true, voice: true, calc: true, closeOnOpen: false, tabSort: 'new', histDays: 0, vib: true,
    wall: 'none', memo: true, todo: true, dday: true, wotd: true, engHide: [], privClear: true, pinHash: '', seen: '',
  };
}
function defaults() {
  return {
    favs: [
      fav('네이버', 'https://www.naver.com', '검색'), fav('구글', 'https://www.google.com', '검색'),
      fav('유튜브', 'https://www.youtube.com', '검색'), fav('다음', 'https://www.daum.net', '검색'),
      fav('나무위키', 'https://namu.wiki', '검색'), fav('파파고', 'https://papago.naver.com', '공부'),
      fav('영어사전', 'https://en.dict.naver.com', '공부'), fav('일본어사전', 'https://ja.dict.naver.com', '공부'),
      fav('날씨', 'https://weather.naver.com', '생활', '☀️'), fav('지도', 'https://map.naver.com', '생활', '🗺️'),
      fav('뉴스', 'https://news.naver.com', '생활', '📰'),
    ],
    tabs: [], hist: [], cnt: {}, engs: [], memo: '', todos: [], ddays: [], grpOrder: [],
    set: defSet(),
  };
}
function load() {
  const d = defaults();
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s === 'object') {
      const arr = (k) => Array.isArray(s[k]) ? s[k] : d[k];
      return {
        favs: arr('favs'), tabs: arr('tabs'), hist: arr('hist'), engs: arr('engs'), todos: arr('todos'), ddays: arr('ddays'), grpOrder: arr('grpOrder'),
        cnt: s.cnt && typeof s.cnt === 'object' ? s.cnt : {}, memo: typeof s.memo === 'string' ? s.memo : '',
        set: Object.assign(d.set, s.set || {}),
      };
    }
  } catch (e) { }
  return d;
}
let S = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('저장 공간이 가득 찼어요. 기록이나 배경 사진을 지워 주세요.'); }
}

// ---------- 비공개 모드 ----------
// 켜져 있는 동안 기록·자주 간 사이트·최근 검색어를 남기지 않고, 탭은 비공개 탭 보관함에 따로 모은다.
// 켜짐 상태는 sessionStorage에만 두어 앱을 다시 열면 일반 모드로 시작한다.
let priv = sessionStorage.getItem(PRIVON) === '1';
let P = { tabs: [] };
try { const p = JSON.parse(localStorage.getItem(PKEY)); if (p && Array.isArray(p.tabs)) P = p; } catch (e) { }
function saveP() { try { if (P.tabs.length) localStorage.setItem(PKEY, JSON.stringify(P)); else localStorage.removeItem(PKEY); } catch (e) { } }
// 지난번에 비공개 모드를 끝내지 않고 앱을 닫았다면, 설정에 따라 그때의 비공개 탭을 지운다
if (!priv && S.set.privClear && P.tabs.length) { P.tabs = []; saveP(); }

async function hashPin(pin) {
  const txt = 'myweb:' + pin;
  try {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
    return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
  } catch (e) { let x = 5381; for (const c of txt) x = ((x * 33) ^ c.charCodeAt(0)) >>> 0; return 'f' + x.toString(16); }
}
let pinFails = 0, pinLockUntil = 0;
function enterPriv() {
  if (S.set.pinHash) return pinSheet('비공개 모드 열기', '비밀번호를 입력하세요', async pin => {
    if (Date.now() < pinLockUntil) { toast('잠시 뒤에 다시 해 주세요'); return false; }
    if (await hashPin(pin) !== S.set.pinHash) {
      if (++pinFails >= 5) { pinLockUntil = Date.now() + 30000; pinFails = 0; toast('5번 틀렸어요. 30초 뒤에 다시 해 주세요'); }
      else toast('비밀번호가 달라요'); buzz(30); return false;
    }
    pinFails = 0; setPriv(true); return true;
  });
  setPriv(true);
}
function setPriv(on) {
  priv = on;
  if (on) sessionStorage.setItem(PRIVON, '1');
  else { sessionStorage.removeItem(PRIVON); if (S.set.privClear) { P.tabs = []; saveP(); } }
  applyTheme(); render(); buzz();
  toast(on ? '비공개 모드를 켰어요. 기록이 남지 않아요.' : (S.set.privClear ? '비공개 모드를 끝내고 비공개 탭을 지웠어요' : '비공개 모드를 껐어요'));
}
const tabList = () => priv ? P.tabs : S.tabs;
const saveTabs = () => priv ? saveP() : save();

// ---------- 작은 도구들 ----------
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => Array.from(el.querySelectorAll(q));
const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function buzz(ms) { if (S.set.vib && navigator.vibrate) try { navigator.vibrate(ms || 8); } catch (e) { } }
// 알림: undo를 주면 "되돌리기" 버튼이 붙는다
function toast(msg, undo) {
  const t = $('#toast'); if (!t) return;
  t.innerHTML = `<span>${h(msg)}</span>${undo ? '<button type="button" id="undo">되돌리기</button>' : ''}`;
  t.classList.add('on'); t.classList.toggle('act', !!undo);
  toast.undo = undo || null;
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.classList.remove('on', 'act'); toast.undo = null; }, undo ? 4500 : 2200);
}
async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg || '복사했어요'); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast(msg || '복사했어요'); } catch (er) { toast('복사하지 못했어요'); } ta.remove();
  }
}
async function shareLink(url, title) {
  if (navigator.share) { try { await navigator.share({ url, title }); } catch (e) { } }
  else copy(url, '링크를 복사했어요');
}
const ICONS = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  tabs: '<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  hist: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  set: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', down: '<path d="M6 9l6 6 6-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  eyeoff: '<path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10 10 0 0 1 12 5c5 0 9 4.5 10 7a13 13 0 0 1-3 4M6.6 6.6A13 13 0 0 0 2 12c1 2.5 5 7 10 7a10 10 0 0 0 4.4-1"/>',
  mask: '<path d="M3 9c0-1.5 1-2.5 2.5-2.5 2 0 3.5 1.2 6.5 1.2s4.5-1.2 6.5-1.2C20 6.5 21 7.5 21 9c0 4-2.5 7-5 7-1.8 0-2.6-1.6-4-1.6S9.8 16 8 16c-2.5 0-5-3-5-7z"/><circle cx="8.5" cy="10.5" r="1.3"/><circle cx="15.5" cy="10.5" r="1.3"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  paste: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  check: '<path d="M5 12l5 5 9-10"/>', more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  wifi: '<path d="M2 2l20 20M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 5-2.7M14.5 10.3a10 10 0 0 1 4.5 2.6M2 9a15 15 0 0 1 4.4-2.8M11 5a15 15 0 0 1 11 4"/>',
  gift: '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 12h18M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5M12 8s1.5-5 4-5a2.5 2.5 0 0 1 0 5"/>',
};
const ic = (k, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;

// ---------- 주소 ----------
const TLDS = new Set('com net org kr io co me dev app ai info biz tv gg xyz jp cn us uk de fr edu gov wiki site page so ly to fm cc ws shop store blog news online tech link live club ca au in ru es it nl eu ch se tw hk vn th sg ph id my br mx int mobi pro art design studio cloud team work zone one top ac im gl la nz be at dk no fi pl pt ie il tr ae sa ir 한국'.split(' '));
function isUrl(t) {
  if (/\s/.test(t)) return false;
  if (/^https?:\/\//i.test(t)) return true;
  if (/^localhost(:\d+)?([/?#].*)?$/i.test(t)) return true;
  if (/^\d{1,3}(\.\d{1,3}){3}(:\d+)?([/?#].*)?$/.test(t)) return true;
  const m = t.match(/^([\w가-힣-]+\.)+([a-z가-힣]{2,})(:\d+)?([/?#].*)?$/i);
  return !!m && TLDS.has(m[2].toLowerCase());
}
function normUrl(t) { return /^https?:\/\//i.test(t) ? t : (/^(localhost|\d)/.test(t) ? 'http://' : 'https://') + t; }
function hostOf(u) { try { return new URL(u, location.href).hostname.replace(/^www\.|^m\./, ''); } catch (e) { return ''; } }
function safeUrl(u) { // 즐겨찾기·탭에는 웹 주소만 허용 (javascript: 같은 주소 막기)
  u = String(u || '').trim(); if (!u) return '';
  if (!/^[a-z][\w+.-]*:/i.test(u) && !u.startsWith('../') && !u.startsWith('./')) u = normUrl(u);
  try { const p = new URL(u, location.href); return /^https?:$/.test(p.protocol) ? u : ''; } catch (e) { return ''; }
}
const sameUrl = (a, b) => String(a).replace(/^https?:\/\/(www\.|m\.)?/, '').replace(/\/$/, '') === String(b).replace(/^https?:\/\/(www\.|m\.)?/, '').replace(/\/$/, '');

// 사이트 아이콘: 이모지 > 사이트 favicon > 글자
function colorOf(s) { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return `hsl(${x % 360} 55% 45%)`; }
function siteIcon(url, name, emoji, small, color) {
  const cls = 'ic' + (small ? ' s' : '');
  if (emoji) return `<span class="${cls} em" ${color ? `style="background:${h(color)}"` : ''} aria-hidden="true">${h(emoji)}</span>`;
  const host = hostOf(url);
  const letter = (name || host || '?').trim().charAt(0).toUpperCase();
  let full = ''; try { const p = new URL(url); if (/^https?:$/.test(p.protocol) && p.hostname.includes('.')) full = p.hostname; } catch (e) { }
  const img = S.set.icons && !color && full ? `<img src="https://${h(full)}/favicon.ico" alt="" loading="lazy" referrerpolicy="no-referrer" onload="if(this.naturalWidth<8)this.remove()" onerror="this.remove()">` : '';
  return `<span class="${cls}" style="--c:${h(color || colorOf(host || name || ''))}" aria-hidden="true">${h(letter)}${img}</span>`;
}

// ---------- 검색 엔진 ----------
function engines() { const o = Object.assign({}, ENGINES); S.engs.forEach(e => { o[e.k] = e; }); return o; }
const eng = k => engines()[k] || ENGINES.naver;
const engDot = (e, cls = 'dotc') => `<span class="${cls}" style="background:${h(e.c)}">${h(e.s)}</span>`;

// ---------- 계산기 · 단위 변환 ----------
function calc(t) {
  const src = t.replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '').replace(/\s+/g, '');
  if (!/^[\d.+\-*/%^()]+$/.test(src) || !/\d[+\-*/%^]/.test(src.replace(/^-/, '')) && !/\)[+\-*/%^]|[+\-*/%^]\(/.test(src)) return null;
  let i = 0;
  const peek = () => src[i];
  function num() {
    if (peek() === '(') { i++; const v = add(); if (src[i++] !== ')') throw 0; return v; }
    if (peek() === '-') { i++; return -pow(); }
    if (peek() === '+') { i++; return pow(); }
    const m = src.slice(i).match(/^\d*\.?\d+/); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]);
  }
  function pow() { let v = num(); if (peek() === '^') { i++; v = Math.pow(v, pow()); } return v; }
  function mul() { let v = pow(); while ('*/%'.includes(peek()) && peek()) { const o = src[i++], r = pow(); v = o === '*' ? v * r : o === '/' ? v / r : v % r; } return v; }
  function add() { let v = mul(); while ((peek() === '+' || peek() === '-')) { const o = src[i++], r = mul(); v = o === '+' ? v + r : v - r; } return v; }
  try { const v = add(); if (i !== src.length || !isFinite(v)) return null; return +v.toPrecision(12); } catch (e) { return null; }
}
const fmt = n => n.toLocaleString('ko-KR', { maximumFractionDigits: 6 });
const UNITS = [
  [/^(cm|센티|센티미터)$/i, v => [[v / 2.54, '인치'], [v / 100, 'm']]],
  [/^(mm|밀리)$/i, v => [[v / 25.4, '인치'], [v / 10, 'cm']]],
  [/^(m|미터)$/i, v => [[v * 3.28084, '피트'], [v * 100, 'cm']]],
  [/^(km|킬로|킬로미터)$/i, v => [[v * 0.621371, '마일'], [v * 1000, 'm']]],
  [/^(in|inch|인치)$/i, v => [[v * 2.54, 'cm']]],
  [/^(ft|피트)$/i, v => [[v * 30.48, 'cm']]],
  [/^(mi|마일)$/i, v => [[v * 1.609344, 'km']]],
  [/^(kg|킬로그램)$/i, v => [[v * 2.20462, '파운드'], [v * 1000, 'g']]],
  [/^(g|그램)$/i, v => [[v / 28.3495, '온스']]],
  [/^(lb|lbs|파운드)$/i, v => [[v * 0.453592, 'kg']]],
  [/^(oz|온스)$/i, v => [[v * 28.3495, 'g']]],
  [/^(°c|c|도|섭씨)$/i, v => [[v * 9 / 5 + 32, '°F']]],
  [/^(°f|f|화씨)$/i, v => [[(v - 32) * 5 / 9, '°C']]],
  [/^(평)$/i, v => [[v * 3.305785, '㎡']]],
  [/^(㎡|m2|제곱미터)$/i, v => [[v / 3.305785, '평']]],
  [/^(l|리터)$/i, v => [[v * 0.264172, '갤런']]],
  [/^(gal|갤런)$/i, v => [[v * 3.78541, 'L']]],
];
function convert(t) {
  const m = t.trim().match(/^(-?\d+(?:\.\d+)?)\s*([^\d\s]+)$/); if (!m) return [];
  const v = parseFloat(m[1]), u = UNITS.find(([re]) => re.test(m[2]));
  return u ? u[1](v).map(([n, unit]) => `${fmt(+n.toPrecision(8))} ${unit}`) : [];
}

// ---------- 열기 + 기록 ----------
function record(e) {
  if (priv || !S.set.hist) return;
  S.hist.unshift(Object.assign({ t: Date.now() }, e));
  if (S.hist.length > 1000) S.hist.length = 1000;
  if (!e.q && /^https?:/.test(e.url)) {
    const c = S.cnt[e.url] || { n: 0 }; c.n++; c.title = e.title; c.t = Date.now(); S.cnt[e.url] = c;
    const ks = Object.keys(S.cnt); if (ks.length > 300) { ks.sort((a, b) => S.cnt[a].t - S.cnt[b].t).slice(0, ks.length - 300).forEach(k => delete S.cnt[k]); }
  }
  save();
}
function openUrl(url) {
  const a = document.createElement('a');
  a.href = url; a.rel = 'noopener noreferrer'; a.referrerPolicy = 'no-referrer';
  a.target = S.set.newWin ? '_blank' : '_self';
  document.body.appendChild(a); a.click(); a.remove();
}
function go(url, title) { record({ url, title: title || hostOf(url) }); openUrl(url); }
function search(q, ek) {
  const e = eng(ek);
  const url = e.u.replace('%s', encodeURIComponent(q));
  record({ url, title: q, q: 1, eng: engines()[ek] ? ek : 'naver' });
  openUrl(url);
}
// "!y 고양이", "고양이 !y" 처럼 느낌표 단축키로 엔진을 고른다
function parseBang(t) {
  const m = t.match(/^!(\S+)\s+(.+)$/) || t.match(/^(.+)\s+!(\S+)$/);
  if (!m) return null;
  const [b, q] = t.startsWith('!') ? [m[1], m[2]] : [m[2], m[1]];
  const all = engines();
  const ek = Object.keys(all).find(k => all[k].bang === b.toLowerCase());
  return ek ? { ek, q: q.trim() } : null;
}
function run(raw, ek) {
  const t = raw.replace(/\u3000/g, ' ').replace(/\s+/g, ' ').trim(); if (!t) return;
  const b = parseBang(t);
  if (b) return search(b.q, b.ek);
  if (!ek && isUrl(t)) return go(normUrl(t));
  search(t, ek || S.set.engine);
}

// ---------- 테마 ----------
function applyTheme() {
  const r = document.documentElement;
  const theme = priv ? 'dark' : S.set.theme;
  if (theme === 'auto') r.removeAttribute('data-theme'); else r.dataset.theme = theme;
  const a = priv ? { c: '#8b5cf6', on: '#ffffff' } : (ACCENTS.find(x => x.k === S.set.accent) || ACCENTS[0]);
  r.style.setProperty('--acc', a.c); r.style.setProperty('--onacc', a.on);
  r.style.setProperty('--fs', S.set.fs);
  document.body.classList.toggle('priv', priv);
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = priv ? '#1b1530' : a.c;
}

// ---------- 화면 이동 (뒤로 가기 버튼 지원) ----------
const VIEWS = ['home', 'tabs', 'hist', 'set'];
let view = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
let editing = false, clockT = 0;
const NAV = [['home', '홈'], ['tabs', '탭'], ['hist', '기록'], ['set', '설정']];
function nav(v) {
  if (view === v) { scrollTo({ top: 0, behavior: 'smooth' }); return; }
  view = v; editing = false;
  history.pushState(null, '', v === 'home' ? location.pathname : '#' + v);
  render(); scrollTo(0, 0);
}
addEventListener('popstate', () => {
  if (sheet.open) { hideSheet(); const cb = sheet.cb; sheet.cb = null; if (cb) cb(); return; }
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  if (v !== view) { view = v; editing = false; render(); }
});

function renderShell() {
  const off = !navigator.onLine;
  $('#top').innerHTML = `<button class="logo" data-act="nav" data-v="home"><i>${priv ? '비공개' : '내'}</i>브라우저</button>
    ${off ? `<span class="chip off" title="인터넷 연결 없음">${ic('wifi')}오프라인</span>` : ''}
    <button class="ib ${priv ? 'on' : ''}" data-act="priv" aria-pressed="${priv}" aria-label="${priv ? '비공개 모드 끝내기' : '비공개 모드 켜기'}">${ic('mask')}</button>
    <button class="ib" data-act="addTab" aria-label="새 탭 보관">${ic('plus')}</button>`;
  const n = tabList().length;
  $('#tabs').innerHTML = NAV.map(([k, nm]) => `<button data-act="nav" data-v="${k}" class="${view === k ? 'on' : ''}" aria-current="${view === k ? 'page' : 'false'}">${ic(k)}${nm}${k === 'tabs' && n ? `<span class="badge">${n > 99 ? '99+' : n}</span>` : ''}</button>`).join('');
}
function render() {
  clearInterval(clockT);
  renderShell();
  const m = $('#main');
  m.innerHTML = (priv ? privBanner() : '') + (view === 'tabs' ? vTabs() : view === 'hist' ? vHist() : view === 'set' ? vSet() : vHome());
  if (view === 'home') { tick(); if (S.set.clock) clockT = setInterval(tick, 1000); loadWotd(); }
}
function privBanner() {
  return `<div class="pbanner">${ic('mask')}<span class="sp"><b>비공개 모드</b><small>검색어·방문 기록이 남지 않아요${S.set.privClear ? ' · 끝내면 비공개 탭도 지워져요' : ''}</small></span><button class="btn sm" data-act="privOff">끝내기</button></div>`;
}

function tick() {
  const c = $('#clk'); if (!c) return;
  const d = new Date();
  c.textContent = d.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit', second: S.set.secs ? '2-digit' : undefined, hour12: !S.set.clock24 });
  $('#dt').textContent = d.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' });
}
function greeting() {
  const hr = new Date().getHours();
  const g = hr < 5 ? '늦은 밤이에요, 푹 쉬세요' : hr < 11 ? '좋은 아침이에요' : hr < 14 ? '점심 맛있게 드세요' : hr < 18 ? '좋은 오후예요' : hr < 22 ? '좋은 저녁이에요' : '오늘도 수고했어요';
  return (S.set.nick ? S.set.nick + '님, ' : '') + g;
}

function groups() {
  const g = []; S.favs.forEach(f => { if (f.group && !g.includes(f.group)) g.push(f.group); });
  return g.sort((a, b) => { const ia = S.grpOrder.indexOf(a), ib = S.grpOrder.indexOf(b); return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib); });
}
function favCount(f) { let n = 0; Object.keys(S.cnt).forEach(u => { if (sameUrl(u, f.url)) n += S.cnt[u].n; }); return n; }
function sortedFavs() {
  const list = S.favs.filter(f => !S.set.group || f.group === S.set.group);
  if (S.set.sort === 'name') return list.slice().sort((a, b) => a.name.localeCompare(b.name, 'ko'));
  if (S.set.sort === 'freq') return list.map(f => [f, favCount(f)]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  return list;
}

// ---------- 홈 ----------
function vHome() {
  const e = eng(S.set.engine);
  const gs = groups();
  if (S.set.group && !gs.includes(S.set.group)) S.set.group = '';
  const list = sortedFavs();
  const tgt = S.set.newWin ? '_blank' : '_self';
  const all = engines();
  const w = WALLS[S.set.wall] || WALLS.none;
  let wallStyle = '';
  if (S.set.wall === 'img') { const img = localStorage.getItem(WALLKEY); if (img) wallStyle = `background-image:linear-gradient(#0005,#0007),url(${img});background-size:cover;background-position:center`; }
  else if (w.bg) wallStyle = `background:${w.bg}`;
  const darkWall = wallStyle && w.dark;
  const voice = S.set.voice && (window.SpeechRecognition || window.webkitSpeechRecognition);
  const freq = S.set.freq && !priv ? Object.entries(S.cnt).filter(([, c]) => c.n >= 2).sort((a, b) => b[1].n - a[1].n).slice(0, 8) : [];
  return `<section class="hero ${wallStyle ? 'walled' : ''} ${darkWall ? 'dk' : ''}" ${wallStyle ? `style="${wallStyle}"` : ''}>
    ${S.set.greet ? `<p class="greet">${h(greeting())}</p>` : ''}
    ${S.set.clock ? `<div class="clock" id="clk"></div><div class="date" id="dt"></div>` : ''}
    <form class="search" id="sf" role="search" autocomplete="off">
      <button type="button" class="eng" data-act="pickEng" aria-label="검색 엔진 바꾸기: 지금은 ${h(e.n)}">${engDot(e)}${ic('down')}</button>
      <input id="q" type="search" enterkeyhint="go" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${priv ? '비공개로 검색' : '검색어 또는 주소'}" aria-label="검색어 또는 주소" aria-autocomplete="list" aria-controls="sug">
      <button type="button" class="ib clr hide" data-act="clearQ" aria-label="검색어 지우기">${ic('x')}</button>
      ${voice ? `<button type="button" class="ib" data-act="voice" aria-label="말로 검색">${ic('mic')}</button>` : ''}
      <button class="go" type="submit" aria-label="검색">${ic('search')}</button>
    </form>
    <div id="sug" role="listbox"></div>
    <div class="quick" id="quick">
      <button class="qchip" data-act="paste">${ic('paste')}붙여넣고 이동</button>
      ${Object.keys(all).filter(k => k !== S.set.engine && !S.set.engHide.includes(k)).map(k => `<button class="qchip" data-act="qeng" data-v="${h(k)}">${engDot(all[k])}${h(all[k].n)}</button>`).join('')}
    </div>
  </section>
  ${S.set.wotd ? `<div id="wotd"></div>` : ''}
  ${S.set.apps ? `<div class="sec"><h2>내 단어 앱</h2></div>
  <div class="apps">${WORD_APPS.map(a => `<a class="app" href="${h(a.url)}" data-rec="${h(a.n)}"><img src="${h(a.img)}" alt=""><span><b>${h(a.n)}</b><small>${h(a.d)}</small></span></a>`).join('')}</div>` : ''}
  <div class="sec"><h2>즐겨찾기 <small class="mut cnt">${S.favs.length}</small></h2>
    <span class="row nw"><button class="ib" data-act="favMenu" aria-label="즐겨찾기 정렬과 그룹">${ic('more')}</button><button class="btn sm ${editing ? 'acc' : 'ghost'}" data-act="edit">${editing ? '완료' : '편집'}</button></span></div>
  ${gs.length ? `<div class="grps" role="tablist">${['', ...gs].map(g => `<button role="tab" aria-selected="${S.set.group === g}" class="${S.set.group === g ? 'on' : ''}" data-act="grp" data-v="${h(g)}">${g ? h(g) : '전체'}</button>`).join('')}</div>` : ''}
  <div class="favs c${S.set.cols} ${S.set.labels ? '' : 'nolab'} ${editing ? 'editing' : ''}">
    ${list.map(f => `<a class="fav" href="${h(f.url)}" target="${tgt}" rel="noopener noreferrer" referrerpolicy="no-referrer" data-fav="${h(f.id)}" aria-label="${h(f.name)}">${siteIcon(f.url, f.name, f.emoji, false, f.color)}<span class="pen">${ic('pen')}</span><span class="n">${h(f.name)}</span></a>`).join('')}
    <button class="fav" data-act="addFav"><span class="add">${ic('plus')}</span><span class="n mut">추가</span></button>
  </div>
  ${editing ? `<p class="sm mut" style="margin-top:12px">고칠 아이콘을 누르세요. 순서 바꾸기·색·삭제도 거기서 할 수 있어요.${S.set.sort !== 'manual' ? ' (순서 바꾸기는 정렬이 ‘직접’일 때만 돼요)' : ''}</p>` : ''}
  ${freq.length ? `<div class="sec"><h2>자주 가는 사이트</h2></div>
  <div class="favs c${S.set.cols} ${S.set.labels ? '' : 'nolab'}">${freq.map(([u, c]) => `<a class="fav" href="${h(u)}" target="${tgt}" rel="noopener noreferrer" data-freq="${h(u)}">${siteIcon(u, c.title || hostOf(u))}<span class="n">${h(c.title || hostOf(u))}</span></a>`).join('')}</div>` : ''}
  ${S.set.todo ? vTodo() : ''}
  ${S.set.dday ? vDday() : ''}
  ${S.set.memo ? `<div class="sec"><h2>메모</h2><small class="mut" id="memoSt"></small></div>
  <textarea id="memo" class="memo" rows="4" placeholder="여기에 적으면 자동으로 저장돼요">${h(S.memo)}</textarea>` : ''}`;
}

function vTodo() {
  const left = S.todos.filter(t => !t.done).length;
  return `<div class="sec"><h2>할 일 <small class="mut cnt">${left ? left + '개 남음' : S.todos.length ? '모두 끝!' : ''}</small></h2>${S.todos.some(t => t.done) ? `<button class="btn sm ghost" data-act="todoClear">끝낸 일 지우기</button>` : ''}</div>
  <div class="card list">
    ${S.todos.map(t => `<div class="todo ${t.done ? 'done' : ''}"><button class="ck" data-act="todoTog" data-v="${h(t.id)}" aria-pressed="${!!t.done}" aria-label="${h(t.t)} ${t.done ? '안 끝냄으로' : '끝냄으로'}">${t.done ? ic('check') : ''}</button><span class="sp">${h(t.t)}</span><button class="ib" data-act="todoDel" data-v="${h(t.id)}" aria-label="${h(t.t)} 지우기">${ic('x')}</button></div>`).join('')}
    <form id="todoF" class="todoadd"><input id="todoIn" type="text" maxlength="80" placeholder="할 일 추가" aria-label="할 일 추가" enterkeyhint="done"><button class="btn sm acc" type="submit">추가</button></form>
  </div>`;
}
function ddayText(date) {
  const d = new Date(date + 'T00:00:00'), n = new Date(); n.setHours(0, 0, 0, 0);
  const diff = Math.round((d - n) / 864e5);
  return diff === 0 ? 'D-Day' : diff > 0 ? 'D-' + diff : 'D+' + (-diff);
}
function vDday() {
  const list = S.ddays.slice().sort((a, b) => a.date.localeCompare(b.date));
  return `<div class="sec"><h2>디데이</h2><button class="btn sm ghost" data-act="ddayAdd">${ic('plus')}추가</button></div>
  ${list.length ? `<div class="ddays">${list.map(d => `<button class="dday" data-act="ddayEdit" data-v="${h(d.id)}"><b>${ddayText(d.date)}</b><span>${h(d.name)}</span><small>${h(d.date.replace(/-/g, '.'))}</small></button>`).join('')}</div>` : `<p class="sm mut">시험, 여행, 생일 같은 날을 추가해 보세요.</p>`}`;
}

// 오늘의 단어: 같은 사이트의 단어 앱 데이터에서 날짜별로 하나씩 고른다
let WORDS = null, wotdOff = 0;
async function loadWotd() {
  const box = $('#wotd'); if (!box) return;
  try {
    if (!WORDS) {
      const [en, jp] = await Promise.all([
        fetch('../data.js').then(r => r.ok ? r.text() : '').catch(() => ''),
        fetch('../jp/data.js').then(r => r.ok ? r.text() : '').catch(() => ''),
      ]);
      WORDS = {
        en: en.split('\n').map(l => l.match(/^\d{4}\|([^|]+)\|([^|]+)/)).filter(Boolean).map(m => ({ w: m[1].trim(), m: m[2].trim() })),
        jp: jp.split('\n').filter(l => l.includes('|') && !l.startsWith('#') && !l.startsWith('//')).map(l => l.split('|')).filter(p => p.length >= 4).map(p => ({ w: p[0].trim(), r: p[1].trim(), m: p[3].trim() })),
      };
      try { if (WORDS.en.length || WORDS.jp.length) localStorage.setItem(WOTDKEY, JSON.stringify(WORDS)); } catch (e) { }
    }
  } catch (e) { }
  if (!WORDS || (!WORDS.en.length && !WORDS.jp.length)) { try { WORDS = JSON.parse(localStorage.getItem(WOTDKEY)); } catch (e) { WORDS = null; } }
  if (!WORDS || !$('#wotd')) return;
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) + wotdOff;
  const pick = (a, salt) => a.length ? a[(day * 7919 + salt) % a.length] : null;
  const en = pick(WORDS.en, 0), jp = pick(WORDS.jp, 13);
  if (!en && !jp) return;
  $('#wotd').innerHTML = `<div class="sec"><h2>오늘의 단어</h2><button class="btn sm ghost" data-act="wotdNext">다른 단어</button></div>
  <div class="apps">
    ${en ? `<div class="word"><small>영어</small><b lang="en">${h(en.w)}</b><span>${h(en.m)}</span><button class="ib" data-act="say" data-v="${h(en.w)}" data-l="en-US" aria-label="${h(en.w)} 발음 듣기">🔊</button></div>` : ''}
    ${jp ? `<div class="word"><small>일본어</small><b lang="ja">${h(jp.w)}</b><span>${jp.r && jp.r !== jp.w ? `<i lang="ja">${h(jp.r.replace(/\s/g, ''))}</i> · ` : ''}${h(jp.m)}</span><button class="ib" data-act="say" data-v="${h(jp.w)}" data-l="ja-JP" aria-label="${h(jp.w)} 발음 듣기">🔊</button></div>` : ''}
  </div>`;
}

// ---------- 검색 제안 ----------
let sugSel = -1;
function suggest(t) {
  const box = $('#sug'); if (!box) return;
  const clr = $('.search .clr'); if (clr) clr.classList.toggle('hide', !t);
  t = t.trim(); sugSel = -1;
  const out = [], seen = new Set();
  const add = (kind, url, title, sub, extra) => { if (seen.has(url) || out.length >= 8) return; seen.add(url); out.push({ kind, url, title, sub, extra: extra || {} }); };
  if (!t) {
    // 빈 검색창: 최근 검색어
    if (S.set.recentQ && !priv) {
      const qs = []; S.hist.forEach(x => { if (x.q && !qs.includes(x.title)) qs.push(x.title); });
      box.innerHTML = qs.length ? `<div class="recent"><span class="lab">최근 검색어</span>${qs.slice(0, 10).map(q => `<span class="rq"><button type="button" data-act="rq" data-v="${h(q)}">${h(q)}</button><button type="button" class="rqx" data-act="rqDel" data-v="${h(q)}" aria-label="${h(q)} 지우기">×</button></span>`).join('')}</div>` : '';
    } else box.innerHTML = '';
    suggest.items = []; return;
  }
  const low = t.toLowerCase();
  const all = engines();
  if (S.set.calc) {
    const c = calc(t); if (c != null) add('계산', 'calc:' + c, '= ' + fmt(c), '눌러서 결과 복사', { copy: String(c) });
    convert(t).forEach(r => add('변환', 'conv:' + r, '= ' + r, '눌러서 복사', { copy: r }));
  }
  const b = parseBang(t);
  if (b) add('바로', all[b.ek].u.replace('%s', encodeURIComponent(b.q)), b.q, all[b.ek].n + '에서 검색', { q: b.q, ek: b.ek });
  else if (isUrl(t)) add('이동', normUrl(t), normUrl(t), '이 주소로 이동');
  if (S.set.suggest) {
    const hit = s => String(s || '').toLowerCase().includes(low);
    S.favs.forEach(f => { if (hit(f.name) || hit(f.url)) add('즐겨찾기', f.url, f.name, hostOf(f.url), { emoji: f.emoji, color: f.color }); });
    tabList().forEach(x => { if (hit(x.title) || hit(x.url)) add('탭', x.url, x.title, hostOf(x.url)); });
    if (!priv) {
      const qs = new Set();
      S.hist.forEach(x => {
        if (x.q) { if (hit(x.title) && !qs.has(x.title) && x.title !== t) { qs.add(x.title); add('검색', 'q:' + x.title, x.title, '최근 검색어', { q: x.title }); } }
        else if (hit(x.title) || hit(x.url)) add('기록', x.url, x.title, hostOf(x.url));
      });
    }
  }
  if (!b && !isUrl(t)) add('검색', 'q!' + t, t, eng(S.set.engine).n + '에서 검색', { q: t });
  box.innerHTML = out.length ? `<div class="sug">${out.map((o, i) => o.extra.copy
    ? `<button type="button" role="option" data-act="scopy" data-i="${i}"><span class="ic s calc">=</span><span class="t"><b>${h(o.title)}</b><small>${h(o.sub)}</small></span><span class="kind">${h(o.kind)}</span></button>`
    : o.extra.q
      ? `<button type="button" role="option" data-act="sq" data-i="${i}">${ic(o.sub === '최근 검색어' ? 'clock' : 'search')}<span class="t"><b>${h(o.title)}</b><small>${h(o.sub)}</small></span></button>`
      : `<button type="button" role="option" data-act="so" data-i="${i}">${o.kind === '이동' ? ic('globe') : siteIcon(o.url, o.title, o.extra.emoji, true, o.extra.color)}<span class="t"><b>${h(o.title)}</b><small>${h(o.sub)}</small></span><span class="kind">${h(o.kind)}</span></button>`).join('')}</div>` : '';
  suggest.items = out;
}
function pickSug(i) {
  const o = suggest.items && suggest.items[i]; if (!o) return;
  if (o.extra.copy) return copy(o.extra.copy, '결과를 복사했어요');
  if (o.extra.q) search(o.extra.q, o.extra.ek || S.set.engine); else go(o.url, o.title);
  $('#q').value = ''; suggest('');
}

// ---------- 탭 ----------
let tabFilter = '';
function tabGrid() {
  const tgt = S.set.newWin ? '_blank' : '_self';
  const all = tabList();
  const low = tabFilter.trim().toLowerCase();
  let list = all.filter(x => !low || String(x.title).toLowerCase().includes(low) || String(x.url).toLowerCase().includes(low) || String(x.note || '').toLowerCase().includes(low));
  if (S.set.tabSort === 'old') list = list.slice().reverse();
  if (S.set.tabSort === 'name') list = list.slice().sort((a, b) => a.title.localeCompare(b.title, 'ko'));
  return `<div class="tgrid">
    <button class="tcard new" data-act="addTab">${ic('plus')}새 탭</button>
    ${list.map(x => `<div class="tcard"><a href="${h(x.url)}" target="${tgt}" rel="noopener noreferrer" referrerpolicy="no-referrer" data-tab="${h(x.id)}">${siteIcon(x.url, x.title, '', true)}<span class="tt">${h(x.title)}</span>${x.note ? `<span class="tn">📝 ${h(x.note)}</span>` : ''}<small>${h(hostOf(x.url))} · ${h(ago(x.t))}</small></a><button class="ib x" data-act="closeTab" data-v="${h(x.id)}" aria-label="${h(x.title)} 탭 닫기">${ic('x')}</button><button class="ib mo" data-act="tabMenu" data-v="${h(x.id)}" aria-label="${h(x.title)} 탭 메뉴">${ic('more')}</button></div>`).join('')}
  </div>
  ${low && !list.length ? `<div class="empty"><p>찾는 탭이 없어요.</p></div>` : ''}`;
}
function vTabs() {
  const all = tabList();
  return `<div class="sec" style="margin-top:4px"><h2>${priv ? '비공개 탭' : '탭'} ${all.length}개</h2>${all.length ? `<button class="btn sm bad" data-act="closeAll">모두 닫기</button>` : ''}</div>
  <p class="sm mut" style="margin-bottom:12px">${priv ? '비공개 모드에서 모은 탭은 여기에만 보이고, 일반 모드에서는 보이지 않아요.' : '나중에 볼 페이지를 탭처럼 모아 두세요. 다른 앱에서 <b>공유 → 내 브라우저</b>로 보내도 여기에 들어와요(안드로이드).'}</p>
  ${all.length > 3 ? `<div class="row nw" style="margin-bottom:10px"><div class="filter sp" style="margin:0">${ic('search')}<input id="tfil" type="search" placeholder="탭에서 찾기" value="${h(tabFilter)}" aria-label="탭에서 찾기"></div>
    <select id="tsort" aria-label="탭 정렬" style="width:auto">${[['new', '최신순'], ['old', '오래된순'], ['name', '이름순']].map(([v, n]) => `<option value="${v}" ${S.set.tabSort === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div>` : ''}
  <div id="tg">${tabGrid()}</div>`;
}
function addTab(url, title, note) {
  tabList().unshift({ id: uid(), url, title: (title || '').trim() || hostOf(url), note: note || '', t: Date.now() });
  saveTabs(); renderShell();
}
function closeTab(id) {
  const L = tabList(), i = L.findIndex(x => x.id === id); if (i < 0) return;
  const [x] = L.splice(i, 1); saveTabs(); render(); buzz();
  toast('탭을 닫았어요', () => { L.splice(Math.min(i, L.length), 0, x); saveTabs(); render(); });
}

function ago(t) {
  const s = (Date.now() - t) / 1000;
  if (s < 60) return '방금'; if (s < 3600) return Math.floor(s / 60) + '분 전';
  if (s < 86400) return Math.floor(s / 3600) + '시간 전'; if (s < 86400 * 30) return Math.floor(s / 86400) + '일 전';
  return new Date(t).toLocaleDateString('ko-KR');
}
function dayLabel(t) {
  const d = new Date(t), n = new Date();
  const a = new Date(d.getFullYear(), d.getMonth(), d.getDate()), b = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  const diff = Math.round((b - a) / 864e5);
  return diff === 0 ? '오늘' : diff === 1 ? '어제' : d.toLocaleDateString('ko-KR', { year: d.getFullYear() === n.getFullYear() ? undefined : 'numeric', month: 'long', day: 'numeric', weekday: 'short' });
}

// ---------- 기록 ----------
let histFilter = '', histKind = 'all';
function histRows() {
  const low = histFilter.trim().toLowerCase();
  const list = S.hist.map((x, i) => [x, i]).filter(([x]) => (histKind === 'all' || (histKind === 'q' ? x.q : !x.q)) && (!low || String(x.title).toLowerCase().includes(low) || String(x.url).toLowerCase().includes(low)));
  if (!list.length) return `<div class="empty">${ic('hist')}<p>${low || histKind !== 'all' ? '찾는 기록이 없어요.' : '아직 방문 기록이 없어요.'}</p></div>`;
  const tgt = S.set.newWin ? '_blank' : '_self';
  let out = '', cur = '', open = false;
  list.slice(0, 400).forEach(([x, i]) => {
    const dl = dayLabel(x.t);
    if (dl !== cur) { if (open) out += '</div>'; out += `<div class="hday">${h(dl)}</div><div class="hlist">`; cur = dl; open = true; }
    const time = new Date(x.t).toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });
    const e = x.q && eng(x.eng);
    out += `<div class="hrow"><a href="${h(x.url)}" target="${tgt}" rel="noopener noreferrer" referrerpolicy="no-referrer" data-hist="${i}">${e ? `<span class="ic s" style="--c:${h(e.c)}">${h(e.s)}</span>` : siteIcon(x.url, x.title, '', true)}<span class="t"><b>${e ? `‘${h(x.title)}’ 검색` : h(x.title)}</b><small>${e ? h(e.n) : h(hostOf(x.url))} · ${h(time)}</small></span></a><button class="ib" data-act="delHist" data-v="${i}" aria-label="이 기록 지우기">${ic('x')}</button></div>`;
  });
  return out + (open ? '</div>' : '') + (list.length > 400 ? `<p class="sm mut" style="margin-top:10px;text-align:center">최근 400개만 보여요. 찾기로 더 오래된 기록을 찾을 수 있어요.</p>` : '');
}
function vHist() {
  if (priv) return `<div class="empty" style="padding-top:40px">${ic('mask')}<p><b>비공개 모드에서는 기록을 보여 주지 않아요.</b></p><p class="sm" style="margin-top:6px">지금 검색하거나 연 페이지도 기록에 남지 않아요.</p></div>`;
  const top = Object.entries(S.cnt).sort((a, b) => b[1].n - a[1].n).slice(0, 5);
  const today = S.hist.filter(x => dayLabel(x.t) === '오늘');
  return `<div class="sec" style="margin-top:4px"><h2>방문 기록</h2>${S.hist.length ? `<button class="btn sm bad" data-act="clearHist">지우기…</button>` : ''}</div>
  ${S.set.hist ? '' : `<div class="note" style="margin-bottom:12px">${ic('eyeoff')}<span class="sp">기록 남기기가 꺼져 있어요.</span><button class="btn sm ghost" data-act="histOn">켜기</button></div>`}
  ${S.hist.length ? `<div class="stats"><div><b>${today.filter(x => !x.q).length}</b><span>오늘 방문</span></div><div><b>${today.filter(x => x.q).length}</b><span>오늘 검색</span></div><div><b>${S.hist.length}</b><span>전체 기록</span></div></div>` : ''}
  ${top.length ? `<details class="card" style="margin:10px 0"><summary class="b">많이 간 사이트</summary><ol class="top">${top.map(([u, c]) => `<li><span class="sp">${h(c.title || hostOf(u))}</span><b>${c.n}번</b></li>`).join('')}</ol></details>` : ''}
  <div class="filter">${ic('search')}<input id="hf" type="search" placeholder="기록에서 찾기" value="${h(histFilter)}" aria-label="기록에서 찾기"></div>
  <div class="grps">${[['all', '전체'], ['visit', '방문'], ['q', '검색']].map(([k, n]) => `<button class="${histKind === k ? 'on' : ''}" data-act="hkind" data-v="${k}" aria-pressed="${histKind === k}">${n}</button>`).join('')}</div>
  <div id="hrows">${histRows()}</div>`;
}
function pruneHist() {
  if (!S.set.histDays) return;
  const lim = Date.now() - S.set.histDays * 864e5;
  const n = S.hist.length; S.hist = S.hist.filter(x => x.t >= lim);
  if (S.hist.length !== n) save();
}

// ---------- 설정 ----------
function seg(k, opts) { return `<div class="seg">${opts.map(([v, n]) => `<button data-act="setv" data-k="${k}" data-v="${h(v)}" class="${String(S.set[k]) === String(v) ? 'on' : ''}" aria-pressed="${String(S.set[k]) === String(v)}">${n}</button>`).join('')}</div>`; }
function sw(k, title, sub) { return `<label><span class="t"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" class="sw" data-k="${k}" ${S.set[k] ? 'checked' : ''}></label>`; }
function storageKB() { let n = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('myweb')) n += (localStorage.getItem(k) || '').length * 2; } return Math.max(1, Math.round(n / 1024)); }
function vSet() {
  const e = eng(S.set.engine);
  return `<button class="news" data-act="changes">${ic('gift')}<span class="sp"><b>새로 생긴 기능 보기</b><small>버전 ${VERSION}</small></span>${ic('arrow')}</button>
  <h2 class="sh">비공개 모드</h2>
  <div class="set">
    <div><span class="t"><b>비공개 모드</b><small>${priv ? '지금 켜져 있어요' : '위쪽 가면 버튼으로도 켤 수 있어요'}</small></span><button class="btn sm ${priv ? 'bad' : 'acc'}" data-act="${priv ? 'privOff' : 'priv'}">${priv ? '끝내기' : '켜기'}</button></div>
    ${sw('privClear', '끝낼 때 비공개 탭 지우기', '끄면 비공개 탭이 남아 있다가 다음 비공개 모드에서 다시 보여요')}
    <div><span class="t"><b>비밀번호 잠금</b><small>${S.set.pinHash ? '비공개 모드를 열 때 비밀번호를 물어봐요' : '비공개 모드를 비밀번호로 잠가요'}</small></span>${S.set.pinHash ? `<button class="btn sm ghost" data-act="pinChange">바꾸기</button><button class="btn sm bad" data-act="pinOff">해제</button>` : `<button class="btn sm ghost" data-act="pinSet">설정</button>`}</div>
  </div>
  <h2 class="sh">화면</h2>
  <div class="set">
    <div class="col"><span class="lab">화면 모드</span>${seg('theme', [['auto', '휴대폰 설정 따라'], ['light', '밝게'], ['dark', '어둡게']])}</div>
    <div class="col"><span class="lab">강조색</span><div class="swatches">${ACCENTS.map(a => `<button data-act="setv" data-k="accent" data-v="${a.k}" class="${S.set.accent === a.k ? 'on' : ''}" style="background:${a.c}" aria-label="${a.n}" aria-pressed="${S.set.accent === a.k}"></button>`).join('')}</div></div>
    <div class="col"><span class="lab">시작 화면 배경</span><div class="walls">${Object.entries(WALLS).map(([k, w]) => `<button data-act="wall" data-v="${k}" class="${S.set.wall === k ? 'on' : ''}" style="${w.bg ? `background:${w.bg}` : ''}" aria-pressed="${S.set.wall === k}"><span>${w.n}</span></button>`).join('')}</div><input type="file" id="wallIn" accept="image/*" class="hide"></div>
    <div class="col"><span class="lab">글자 크기</span>${seg('fs', [[0.92, '작게'], [1, '보통'], [1.12, '크게'], [1.25, '아주 크게']])}</div>
    <div class="col"><span class="lab">즐겨찾기 한 줄에</span>${seg('cols', [[3, '3개'], [4, '4개'], [5, '5개']])}</div>
    ${sw('labels', '즐겨찾기 이름 보이기')}
    <div class="col"><label class="lab" for="nick">내 이름 (인사말에 써요)</label><input id="nick" type="text" maxlength="12" value="${h(S.set.nick)}" placeholder="예: 은유"></div>
  </div>
  <h2 class="sh">홈에 보일 것</h2>
  <div class="set">
    ${sw('greet', '인사말')}
    ${sw('clock', '시계와 날짜')}
    ${sw('clock24', '24시간제 시계')}
    ${sw('secs', '시계에 초 보이기')}
    ${sw('wotd', '오늘의 단어', '단어 앱에서 영어·일본어 단어를 하루 하나씩')}
    ${sw('apps', '내 단어 앱 바로가기')}
    ${sw('freq', '자주 가는 사이트', '2번 넘게 간 사이트를 모아 보여 줘요')}
    ${sw('todo', '할 일 목록')}
    ${sw('dday', '디데이')}
    ${sw('memo', '메모장')}
    ${sw('icons', '사이트 아이콘 불러오기', '끄면 글자 아이콘만 써요')}
  </div>
  <h2 class="sh">검색과 열기</h2>
  <div class="set">
    <div><span class="t"><b>기본 검색 엔진</b><small>${h(e.n)}</small></span><button class="btn sm ghost" data-act="pickEng">바꾸기</button></div>
    <div><span class="t"><b>검색 엔진 관리</b><small>내 검색 엔진 추가, 빠른 검색 줄에서 숨기기</small></span><button class="btn sm ghost" data-act="engMgr">관리</button></div>
    ${sw('suggest', '검색 제안', '즐겨찾기·탭·기록에서 비슷한 것을 찾아 보여 줘요')}
    ${sw('recentQ', '최근 검색어 보이기')}
    ${sw('calc', '계산기·단위 변환', '검색창에 12*3 이나 10cm, 30평 처럼 쓰면 바로 계산해요')}
    ${sw('voice', '말로 검색 버튼', '지원하는 브라우저에서만 보여요')}
    ${sw('newWin', '새 창으로 열기', '끄면 지금 창에서 바로 열어요')}
    ${sw('closeOnOpen', '탭을 열면 보관함에서 빼기', '읽을거리 목록처럼 써요')}
    ${sw('vib', '누를 때 진동', '안드로이드에서만 돼요')}
  </div>
  <div class="card sm" style="margin-top:12px"><b>느낌표 단축키</b><p class="mut" style="margin-top:4px">검색창에 <b>!y 고양이</b>처럼 쓰면 그 엔진으로 바로 검색해요.</p>
    <p style="margin-top:8px;line-height:1.9">${Object.values(engines()).map(x => `<b>!${h(x.bang)}</b> ${h(x.n)}`).join(' · ')}</p></div>
  <h2 class="sh">기록</h2>
  <div class="set">
    ${sw('hist', '기록 남기기', '끄면 검색·방문 기록을 저장하지 않아요')}
    <div class="col"><span class="lab">오래된 기록 자동 삭제</span>${seg('histDays', [[0, '안 함'], [7, '7일'], [30, '30일'], [90, '90일']])}</div>
  </div>
  <h2 class="sh">데이터</h2>
  <div class="set">
    <div><span class="t"><b>백업 내보내기</b><small>즐겨찾기·탭·위젯·설정을 파일로 저장</small></span><button class="btn sm ghost" data-act="export">내보내기</button></div>
    <div><span class="t"><b>백업 가져오기</b><small>저장한 파일로 되돌리기</small></span><button class="btn sm ghost" data-act="import">가져오기</button></div>
    <div><span class="t"><b>북마크 가져오기</b><small>크롬·삼성 인터넷 등에서 내보낸 북마크 HTML 파일</small></span><button class="btn sm ghost" data-act="importBm">가져오기</button></div>
    <div><span class="t"><b>사용 중인 저장 공간</b><small>약 ${storageKB()} KB</small></span></div>
    <div><span class="t"><b>골라서 지우기</b><small>기록·탭·위젯·자주 간 사이트 중에서</small></span><button class="btn sm bad" data-act="wipe">지우기…</button></div>
    <div><span class="t"><b>처음 상태로</b><small>모든 즐겨찾기·탭·기록·설정을 지워요</small></span><button class="btn sm bad" data-act="reset">초기화</button></div>
  </div>
  <p class="sm mut" style="margin-top:16px">모든 정보는 이 휴대폰 안에만 저장되고 어디에도 보내지 않아요. 홈 화면에 추가하면 앱처럼 쓸 수 있어요. · 버전 ${VERSION}</p>
  <input type="file" id="imp" accept="application/json,.json" class="hide"><input type="file" id="impBm" accept=".html,.htm,text/html" class="hide">`;
}

// ---------- 시트(아래에서 올라오는 창) ----------
// 열 때 history에 한 칸을 넣어, 휴대폰 뒤로 가기 버튼으로 닫을 수 있게 한다
function sheet(html, onOpen) {
  const o = $('#ovl');
  o.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab" aria-hidden="true"></div>${html}</div>`;
  o.classList.remove('hide');
  if (!sheet.open) { sheet.prev = document.activeElement; history.pushState({ sheet: 1 }, ''); }
  sheet.open = true; document.body.classList.add('noscroll');
  if (onOpen) onOpen(o); else { const f = o.querySelector('.sheet input,.sheet button:not(.grab)'); if (f) f.focus({ preventScroll: true }); }
}
function hideSheet() {
  const o = $('#ovl'); o.classList.add('hide'); o.innerHTML = ''; sheet.open = false; document.body.classList.remove('noscroll');
  if (sheet.prev && sheet.prev.isConnected && sheet.prev.focus) try { sheet.prev.focus({ preventScroll: true }); } catch (e) { }
}
// 닫은 뒤에 할 일(cb)은 뒤로 가기가 끝난 다음에 한다
function closeSheet(cb) {
  if (!sheet.open) { if (cb) cb(); return; }
  if (history.state && history.state.sheet) { sheet.cb = cb || null; history.back(); }
  else { hideSheet(); if (cb) cb(); }
}

function pickEngine() {
  const all = engines();
  sheet(`<h2>검색 엔진</h2><div class="elist">${Object.entries(all).map(([k, e]) => `<button data-act="engSel" data-v="${h(k)}" class="${S.set.engine === k ? 'on' : ''}">${engDot(e)}${h(e.n)}<small>!${h(e.bang)}</small></button>`).join('')}</div>
  <button class="btn ghost wide" style="margin-top:10px" data-act="engMgr">검색 엔진 관리</button>`);
}
function engMgr() {
  const all = engines();
  sheet(`<h2>검색 엔진 관리</h2>
  <p class="sm mut" style="margin-bottom:10px">켜 둔 엔진만 홈의 빠른 검색 줄에 보여요.</p>
  <div class="set" style="margin-bottom:16px">${Object.entries(all).map(([k, e]) => `<label>${engDot(e)}<span class="t"><b>${h(e.n)}</b><small>!${h(e.bang)}${k.startsWith('c_') ? ' · 내가 추가함' : ''}</small></span>${k.startsWith('c_') ? `<button type="button" class="ib" data-act="engDel" data-v="${h(k)}" aria-label="${h(e.n)} 지우기">${ic('trash')}</button>` : ''}<input type="checkbox" class="sw" data-eng="${h(k)}" ${S.set.engHide.includes(k) ? '' : 'checked'} aria-label="${h(e.n)} 빠른 검색 줄에 보이기"></label>`).join('')}</div>
  <h3 style="margin-bottom:10px">내 검색 엔진 추가</h3>
  <form id="engF">
    <div class="field"><label for="en1">이름</label><input id="en1" type="text" maxlength="12" placeholder="예: 쿠팡" required></div>
    <div class="field"><label for="en2">검색 주소 (검색어 자리에 %s)</label><input id="en2" type="text" inputmode="url" autocapitalize="off" placeholder="예: https://www.coupang.com/np/search?q=%s" required></div>
    <div class="field"><label for="en3">느낌표 단축키 (선택)</label><input id="en3" type="text" maxlength="8" autocapitalize="off" placeholder="예: c"></div>
    <button class="btn pri wide" type="submit">추가</button>
  </form>`);
}

function pinSheet(title, sub, onPin) {
  sheet(`<h2>${h(title)}</h2><p class="sm mut" style="margin:-6px 0 14px">${h(sub)}</p>
    <form id="pinF"><input id="pinIn" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" autocomplete="off" minlength="4" maxlength="8" placeholder="숫자 4~8자리" aria-label="비밀번호">
    <div class="row" style="margin-top:14px"><button type="button" class="btn ghost" data-act="close">취소</button><button class="btn pri sp" type="submit">확인</button></div></form>`, o => $('#pinIn', o).focus());
  pinSheet.cb = onPin;
}

function favSheet(id) {
  const f = S.favs.find(x => x.id === id);
  const i = f ? S.favs.indexOf(f) : -1;
  const pre = pendingFav || {}; pendingFav = null;
  const gs = groups();
  const manual = S.set.sort === 'manual' && !S.set.group;
  sheet(`<h2>${f ? '즐겨찾기 고치기' : '즐겨찾기 추가'}</h2>
    <form id="ff">
      <div class="field"><label for="fn">이름</label><input id="fn" type="text" maxlength="24" value="${h(f ? f.name : pre.name || '')}" placeholder="예: 네이버 웹툰"></div>
      <div class="field"><label for="fu">주소</label><input id="fu" type="text" inputmode="url" autocapitalize="off" value="${h(f ? f.url : pre.url || '')}" placeholder="예: comic.naver.com" required></div>
      <div class="field"><label for="fg">그룹 (비워 두면 그룹 없음)</label><input id="fg" type="text" maxlength="12" list="gl" value="${h(f ? f.group : S.set.group || '')}" placeholder="예: 공부, 쇼핑"><datalist id="gl">${gs.map(g => `<option value="${h(g)}">`).join('')}</datalist>
        ${gs.length ? `<div class="gquick">${gs.map(g => `<button type="button" data-gq="${h(g)}">${h(g)}</button>`).join('')}</div>` : ''}</div>
      <div class="field"><span class="lab">아이콘</span><div class="emojis" id="em">${EMOJIS.map(x => `<button type="button" data-em="${h(x)}" class="${(f ? f.emoji : '') === x ? 'on' : ''}" aria-label="${x ? x : '사이트 아이콘'}">${x || '🌐'}</button>`).join('')}</div></div>
      <div class="field"><span class="lab">아이콘 색</span><div class="swatches sm" id="tc">${TILE_COLORS.map(c => `<button type="button" data-tc="${c}" class="${((f && f.color) || '') === c ? 'on' : ''}" style="background:${c || 'conic-gradient(#e5484d,#e2a400,#30a46c,#0090ff,#8e4ec6,#e5484d)'}" aria-label="${c ? c : '자동 색'}"></button>`).join('')}</div></div>
      ${f ? `<div class="row" style="margin-top:6px">
        <button type="button" class="btn ghost sp" data-act="favMove" data-v="-1" ${!manual || i <= 0 ? 'disabled' : ''}>◀ 앞으로</button>
        <button type="button" class="btn ghost sp" data-act="favMove" data-v="1" ${!manual || i >= S.favs.length - 1 ? 'disabled' : ''}>뒤로 ▶</button>
        <button type="button" class="ib" data-act="favCopy" aria-label="주소 복사">${ic('copy')}</button>
        <button type="button" class="ib" data-act="favShare" aria-label="공유">${ic('share')}</button></div>
        ${!manual ? `<p class="sm mut" style="margin-top:6px">순서 바꾸기는 ‘전체’ 그룹에서 정렬이 ‘직접’일 때 돼요.</p>` : ''}` : ''}
      <div class="row" style="margin-top:10px">
        ${f ? `<button type="button" class="btn bad" data-act="favDel">삭제</button>` : `<button type="button" class="btn ghost" data-act="close">취소</button>`}
        <button class="btn pri sp" type="submit">저장</button>
      </div>
    </form>`, o => { if (!f) $('#fn', o).focus({ preventScroll: true }); });
  favSheet.id = id || null;
  favSheet.emoji = f ? f.emoji : '';
  favSheet.color = f ? (f.color || '') : '';
}
let pendingFav = null;

function favMenu() {
  const gs = groups();
  sheet(`<h2>즐겨찾기 정렬과 그룹</h2>
  <div class="field"><span class="lab">정렬</span>${seg('sort', [['manual', '직접'], ['name', '이름순'], ['freq', '자주 간 순']])}</div>
  ${gs.length ? `<span class="lab">그룹 (순서 바꾸기 · 이름 바꾸기 · 지우기)</span>
  <div class="set" style="margin-top:6px">${gs.map((g, i) => `<div><span class="t"><b>${h(g)}</b><small>${S.favs.filter(f => f.group === g).length}개</small></span>
    <button class="ib" data-act="grpMove" data-v="${h(g)}" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="${h(g)} 위로">▲</button>
    <button class="ib" data-act="grpMove" data-v="${h(g)}" data-d="1" ${i === gs.length - 1 ? 'disabled' : ''} aria-label="${h(g)} 아래로">▼</button>
    <button class="ib" data-act="grpRen" data-v="${h(g)}" aria-label="${h(g)} 이름 바꾸기">${ic('pen')}</button>
    <button class="ib" data-act="grpDel" data-v="${h(g)}" aria-label="${h(g)} 그룹 지우기">${ic('trash')}</button></div>`).join('')}</div>
  <p class="sm mut" style="margin-top:8px">그룹을 지워도 그 안의 즐겨찾기는 남고, ‘그룹 없음’이 돼요.</p>` : `<p class="sm mut">즐겨찾기를 고칠 때 그룹 이름을 적으면 그룹이 생겨요.</p>`}`);
}

function tabSheet(pre) {
  pre = pre || {};
  sheet(`<h2>${priv ? '비공개 탭 보관' : '새 탭 보관'}</h2>
    <form id="tf">
      <div class="field"><label for="tu">주소</label><input id="tu" type="text" inputmode="url" autocapitalize="off" value="${h(pre.url || '')}" placeholder="예: news.naver.com" required></div>
      <div class="field"><label for="tn">제목 (선택)</label><input id="tn" type="text" maxlength="80" value="${h(pre.title || '')}" placeholder="비워 두면 사이트 이름을 써요"></div>
      <div class="field"><label for="tm">메모 (선택)</label><input id="tm" type="text" maxlength="120" placeholder="예: 주말에 읽기"></div>
      <div class="row"><button type="button" class="btn ghost" data-act="tPaste">${ic('paste')}붙여넣기</button><span class="sp"></span><button type="button" class="btn ghost" data-act="close">취소</button><button class="btn pri" type="submit">탭에 넣기</button></div>
    </form>`, o => $(pre.url ? '#tn' : '#tu', o).focus({ preventScroll: true }));
}
function tabMenu(id) {
  const x = tabList().find(t => t.id === id); if (!x) return;
  sheet(`<h2>탭 고치기</h2>
    <form id="tef">
      <div class="field"><label for="te1">제목</label><input id="te1" type="text" maxlength="80" value="${h(x.title)}"></div>
      <div class="field"><label for="te2">메모</label><input id="te2" type="text" maxlength="120" value="${h(x.note || '')}" placeholder="예: 주말에 읽기"></div>
      <p class="sm mut" style="margin-bottom:12px;word-break:break-all">${h(x.url)}</p>
      <div class="grid2">
        <button type="button" class="btn ghost" data-act="tToFav">${ic('star')}즐겨찾기로</button>
        <button type="button" class="btn ghost" data-act="tCopy">${ic('copy')}링크 복사</button>
        <button type="button" class="btn ghost" data-act="tShare">${ic('share')}공유</button>
        <button type="button" class="btn ghost" data-act="tMove">${ic('mask')}${priv ? '일반 탭으로' : '비공개 탭으로'}</button>
      </div>
      <div class="row" style="margin-top:12px"><button type="button" class="btn bad" data-act="tDel">닫기</button><button class="btn pri sp" type="submit">저장</button></div>
    </form>`);
  tabMenu.id = id;
}

function sharedSheet(url, title) {
  sheet(`<h2>공유받은 페이지</h2>
    <div class="note" style="margin-bottom:14px">${siteIcon(url, title, '', true)}<span class="sp" style="overflow:hidden"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${h(title || hostOf(url))}</b><small class="mut" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${h(url)}</small></span></div>
    <div class="row" style="flex-direction:column;align-items:stretch;gap:8px">
      <button class="btn pri" data-act="shTab">${ic('tabs')}${priv ? '비공개 탭에 넣기' : '탭 보관함에 넣기'}</button>
      <button class="btn ghost" data-act="shFav">${ic('star')}즐겨찾기에 추가</button>
      <button class="btn ghost" data-act="shOpen">${ic('arrow')}지금 열기</button>
      <button class="btn ghost" data-act="shCopy">${ic('copy')}링크 복사</button>
    </div>`);
  sharedSheet.data = { url, title };
}

function ddaySheet(id) {
  const d = S.ddays.find(x => x.id === id);
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  sheet(`<h2>${d ? '디데이 고치기' : '디데이 추가'}</h2>
    <form id="ddF">
      <div class="field"><label for="dd1">이름</label><input id="dd1" type="text" maxlength="20" value="${h(d ? d.name : '')}" placeholder="예: 토익 시험" required></div>
      <div class="field"><label for="dd2">날짜</label><input id="dd2" type="date" value="${h(d ? d.date : today)}" required></div>
      <div class="row">${d ? `<button type="button" class="btn bad" data-act="ddayDel">삭제</button>` : `<button type="button" class="btn ghost" data-act="close">취소</button>`}<button class="btn pri sp" type="submit">저장</button></div>
    </form>`);
  ddaySheet.id = id || null;
}

function wipeSheet() {
  sheet(`<h2>골라서 지우기</h2>
  <div class="set">
    <div><span class="t"><b>지난 1시간 기록</b></span><button class="btn sm bad" data-act="wipeDo" data-v="h1">지우기</button></div>
    <div><span class="t"><b>오늘 기록</b></span><button class="btn sm bad" data-act="wipeDo" data-v="today">지우기</button></div>
    <div><span class="t"><b>지난 7일 기록</b></span><button class="btn sm bad" data-act="wipeDo" data-v="d7">지우기</button></div>
    <div><span class="t"><b>검색어 기록만</b></span><button class="btn sm bad" data-act="wipeDo" data-v="q">지우기</button></div>
    <div><span class="t"><b>모든 기록</b><small>${S.hist.length}개</small></span><button class="btn sm bad" data-act="wipeDo" data-v="all">지우기</button></div>
    <div><span class="t"><b>자주 간 사이트 통계</b></span><button class="btn sm bad" data-act="wipeDo" data-v="cnt">지우기</button></div>
    <div><span class="t"><b>모든 탭</b><small>${S.tabs.length}개</small></span><button class="btn sm bad" data-act="wipeDo" data-v="tabs">지우기</button></div>
    <div><span class="t"><b>할 일 · 디데이 · 메모</b></span><button class="btn sm bad" data-act="wipeDo" data-v="widgets">지우기</button></div>
    <div><span class="t"><b>배경 사진</b></span><button class="btn sm bad" data-act="wipeDo" data-v="wall">지우기</button></div>
  </div>`);
}
function wipe(k) {
  const now = Date.now(), before = { hist: S.hist.slice(), cnt: Object.assign({}, S.cnt), tabs: S.tabs.slice(), todos: S.todos.slice(), ddays: S.ddays.slice(), memo: S.memo };
  const startToday = new Date(); startToday.setHours(0, 0, 0, 0);
  if (k === 'h1') S.hist = S.hist.filter(x => x.t < now - 36e5);
  if (k === 'today') S.hist = S.hist.filter(x => x.t < +startToday);
  if (k === 'd7') S.hist = S.hist.filter(x => x.t < now - 7 * 864e5);
  if (k === 'q') S.hist = S.hist.filter(x => !x.q);
  if (k === 'all') S.hist = [];
  if (k === 'cnt') S.cnt = {};
  if (k === 'tabs') S.tabs = [];
  if (k === 'widgets') { S.todos = []; S.ddays = []; S.memo = ''; }
  if (k === 'wall') { localStorage.removeItem(WALLKEY); if (S.set.wall === 'img') S.set.wall = 'none'; }
  save(); closeSheet(() => { render(); toast('지웠어요', k === 'wall' ? null : () => { Object.assign(S, before); save(); render(); }); });
}

// 새로 생긴 기능 목록 (설정 → 새로 생긴 기능 보기)
const CHANGES = [
  ['비공개 모드', ['위쪽 가면 버튼으로 비공개 모드 켜고 끄기', '비공개 모드에서는 방문 기록을 남기지 않음', '비공개 모드에서는 검색어 기록을 남기지 않음', '비공개 모드에서는 자주 간 사이트 통계에 넣지 않음', '비공개 모드에서는 최근 검색어·기록 제안을 숨김', '비공개 모드 전용 탭 보관함(일반 모드에서는 안 보임)', '끝낼 때 비공개 탭 자동 삭제(설정에서 끌 수 있음)', '앱을 닫았다 열면 일반 모드로 시작', '닫은 채 끝난 비공개 탭도 다음에 열 때 정리', '비공개 모드 비밀번호 잠금(숫자 4~8자리)', '비밀번호 바꾸기·해제', '비밀번호는 원래 숫자 대신 암호화한 값만 저장', '5번 틀리면 30초 잠금', '비공개 모드 동안 어두운 보라 화면으로 바뀜', '비공개 모드 안내 띠와 바로 끝내기 버튼', '비공개 모드에서는 기록 화면 내용 숨김', '탭을 일반 ↔ 비공개 보관함으로 옮기기', '사이트를 열 때 어디서 왔는지(리퍼러) 보내지 않음']],
  ['검색', ['검색 엔진 4개 추가: 네이버 지도, 네이버 쇼핑, 뉴스, 이미지', '느낌표 단축키 추가: !m 지도, !s 쇼핑, !news 뉴스, !i 이미지', '내 검색 엔진 직접 추가(검색 주소에 %s)', '내 검색 엔진에 느낌표 단축키 붙이기', '내가 추가한 검색 엔진 지우기', '빠른 검색 줄에 보일 엔진 고르기', '검색창 지우기(×) 버튼', '말로 검색(음성 인식) 버튼', '빈 검색창을 누르면 최근 검색어 10개', '최근 검색어 하나씩 지우기', '제안 목록 맨 끝에 ‘기본 엔진에서 검색’', '키보드 ↑↓로 제안 고르고 Enter로 열기', 'Esc로 검색어 지우기', '계산기: 12*3+4, (5+3)/2, 2^10, 15% 등', '계산 결과를 눌러 복사', '× ÷ 기호와 천 단위 쉼표도 계산', '단위 변환: cm·mm·m·km ↔ 인치·피트·마일', '단위 변환: kg·g ↔ 파운드·온스', '단위 변환: 섭씨 ↔ 화씨', '단위 변환: 평 ↔ ㎡', '단위 변환: 리터 ↔ 갤런', '변환 결과를 눌러 복사', '‘붙여넣고 이동’: 복사한 주소로 바로 가거나 복사한 글을 검색', '전각 띄어쓰기·여러 칸 띄어쓰기 정리', '.한국 같은 한글 주소도 주소로 알아봄', '검색 제안 켜고 끄기', '최근 검색어 보이기 켜고 끄기', '계산기·단위 변환 켜고 끄기', '말로 검색 버튼 켜고 끄기']],
  ['즐겨찾기', ['정렬: 직접 · 이름순 · 자주 간 순', '그룹 순서 바꾸기', '그룹 이름 바꾸기', '그룹 지우기(즐겨찾기는 남음)', '그룹 이름 빠른 선택 버튼', '아이콘 색 11가지 고르기', '이모지 아이콘 6개 추가(📺📷🏠🚗⚽🎨)', '주소 복사 버튼', '공유 버튼', '같은 주소가 이미 있으면 알려 줌', '지운 즐겨찾기 되돌리기', '한 줄에 3·4·5개 고르기', '이름 숨기기(아이콘만)', '즐겨찾기 개수 표시', '자주 가는 사이트 자동 모음(2번 넘게 간 곳)', '크롬·삼성 인터넷 북마크 HTML 가져오기(폴더 → 그룹)', '북마크 가져올 때 이미 있는 주소는 건너뜀']],
  ['탭 보관함', ['탭에 메모 달기', '탭 제목·메모 고치기', '탭 → 즐겨찾기로 옮기기', '탭 링크 복사', '탭 공유', '탭에서 찾기(4개 넘을 때)', '탭 정렬: 최신순 · 오래된순 · 이름순', '닫은 탭 되돌리기', '모두 닫기 되돌리기', '열면 보관함에서 빼기(읽을거리 목록처럼)', '새 탭 창에서 붙여넣기 버튼', '공유받은 페이지 링크 복사']],
  ['기록', ['기록 종류 거르기: 전체 · 방문 · 검색', '오늘 방문·오늘 검색·전체 기록 수', '많이 간 사이트 5곳', '지운 기록 되돌리기', '골라서 지우기: 1시간 · 오늘 · 7일 · 검색어만 · 전체', '자주 간 사이트 통계 지우기', '오래된 기록 자동 삭제: 7 · 30 · 90일', '기록 최대 1000개까지 보관', '목록은 최근 400개만 그려 빠르게 열림']],
  ['홈 위젯', ['시간대별 인사말', '인사말에 내 이름 넣기', '24시간제 시계', '시계에 초 보이기', '오늘의 영어 단어(차에서 단어 앱에서)', '오늘의 일본어 단어(일본어 단어 앱에서, 읽기 포함)', '단어 발음 듣기(🔊)', '다른 단어 보기', '오늘의 단어는 인터넷 없어도 지난 번 단어장으로 보여 줌', '할 일 목록: 추가 · 체크 · 지우기', '끝낸 일 한 번에 지우기', '남은 할 일 개수', '디데이: 추가 · 고치기 · 지우기', '디데이 날짜순 정렬, D-Day / D-n / D+n 표시', '메모장(쓰는 대로 자동 저장)', '인사말·시계·단어·할 일·디데이·메모 하나씩 켜고 끄기']],
  ['꾸미기', ['시작 화면 배경 6가지: 노을 · 바다 · 숲 · 밤하늘 · 복숭아 · 레몬', '내 사진을 배경으로(휴대폰 용량에 맞게 자동으로 줄임)', '어두운 배경에서는 글자를 흰색으로', '글자 크기 ‘아주 크게’ 추가', '오프라인일 때 위쪽에 ‘오프라인’ 표시', '시트 위쪽 손잡이 모양', '시트가 열려 있을 때 뒤 화면이 스크롤되지 않음']],
  ['편의 · 접근성', ['휴대폰 뒤로 가기 버튼으로 창(시트) 닫기', '뒤로 가기로 홈·탭·기록·설정 화면 이동', '주소 끝 #tabs 등으로 원하는 화면 바로 열기', '같은 메뉴를 한 번 더 누르면 맨 위로', '‘되돌리기’ 버튼이 붙는 알림', '누를 때 짧은 진동(켜고 끄기)', '/ 키로 검색창으로 가기', 'Esc로 창 닫기', '제안 목록에 화면 읽기 프로그램용 역할 표시', '체크·되돌리기 버튼에 화면 읽기용 설명']],
  ['데이터', ['백업에 할 일·디데이·메모·내 검색 엔진·그룹 순서도 포함', '사용 중인 저장 공간 보기', '골라서 지우기: 탭 · 위젯 · 배경 사진', '저장 공간이 가득 차면 알려 줌', '백업 가져올 때 이상한 주소는 걸러 냄']],
  ['고치거나 뺀 것', ['기록 화면 ‘모두 지우기’를 ‘지우기…’(골라서 지우기)로 바꿈', 'm. 으로 시작하는 모바일 주소도 사이트 이름을 깔끔하게 표시', '같은 사이트의 www·m 주소를 같은 곳으로 계산', '시트를 연 채 다시 열 때 뒤로 가기 칸이 겹치지 않게', '즐겨찾기 고칠 때 화면이 위로 튀지 않게', '그룹을 고른 상태에서는 순서 바꾸기를 막아 섞이지 않게', '색을 고른 아이콘은 사이트 아이콘 대신 그 색을 씀', '자주 간 사이트 기록은 300곳까지만 보관']],
];
function changesSheet() {
  const n = CHANGES.reduce((a, [, l]) => a + l.length, 0);
  sheet(`<h2>새로 생긴 기능</h2><p class="sm mut" style="margin:-6px 0 12px">버전 ${VERSION} · 바뀐 점 ${n}가지</p>
  ${CHANGES.map(([t, l]) => `<details class="chg" ${t === '비공개 모드' ? 'open' : ''}><summary><b>${h(t)}</b> <small class="mut">${l.length}</small></summary><ul>${l.map(x => `<li>${h(x)}</li>`).join('')}</ul></details>`).join('')}
  <button class="btn pri wide" style="margin-top:12px" data-act="close">확인</button>`);
  S.set.seen = VERSION; save();
}

// ---------- 동작 ----------
function speak(text, lang) {
  if (!window.speechSynthesis) return toast('이 브라우저는 소리 내어 읽기를 지원하지 않아요');
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = .9; speechSynthesis.speak(u);
}
function voiceSearch() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return;
  const r = new R(); r.lang = 'ko-KR'; r.interimResults = false; r.maxAlternatives = 1;
  const btn = $('[data-act=voice]'); if (btn) btn.classList.add('rec');
  toast('말해 주세요…');
  r.onresult = e => { const t = e.results[0][0].transcript; const q = $('#q'); if (q) { q.value = t; suggest(t); } run(t); };
  r.onerror = () => toast('잘 듣지 못했어요');
  r.onend = () => { const b = $('[data-act=voice]'); if (b) b.classList.remove('rec'); };
  try { r.start(); } catch (e) { toast('마이크를 쓸 수 없어요'); }
}
async function pasteGo() {
  let t = '';
  try { t = (await navigator.clipboard.readText()).trim(); } catch (e) { return toast('붙여넣기를 할 수 없어요. 검색창에 직접 붙여 넣어 주세요.'); }
  if (!t) return toast('복사한 내용이 없어요');
  const m = t.match(/https?:\/\/\S+/);
  if (m) go(m[0]); else run(t);
}
function wallFile(file) {
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const max = 1200, k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    try { localStorage.setItem(WALLKEY, c.toDataURL('image/jpeg', .8)); S.set.wall = 'img'; save(); render(); toast('배경을 바꿨어요'); }
    catch (e) { toast('사진이 너무 커서 저장하지 못했어요'); }
  };
  img.onerror = () => { URL.revokeObjectURL(url); toast('사진을 읽지 못했어요'); };
  img.src = url;
}

document.addEventListener('click', e => {
  if (e.target.id === 'undo') { const u = toast.undo; toast.undo = null; $('#toast').classList.remove('on', 'act'); if (u) { u(); toast('되돌렸어요'); } return; }
  // 링크(즐겨찾기·탭·기록·단어 앱)를 누르면 기록을 남기고 그대로 연다
  const a = e.target.closest('a[data-fav],a[data-tab],a[data-hist],a[data-rec],a[data-freq]');
  if (a) {
    if (a.dataset.fav) {
      if (editing) { e.preventDefault(); return favSheet(a.dataset.fav); }
      const f = S.favs.find(x => x.id === a.dataset.fav); if (f) record({ url: f.url, title: f.name });
    } else if (a.dataset.tab) {
      const x = tabList().find(t => t.id === a.dataset.tab);
      if (x) { record({ url: x.url, title: x.title }); if (S.set.closeOnOpen) { const L = tabList(); L.splice(L.indexOf(x), 1); saveTabs(); setTimeout(render, 300); } }
    } else if (a.dataset.hist) {
      const x = S.hist[+a.dataset.hist]; if (x) record({ url: x.url, title: x.title, q: x.q, eng: x.eng });
    } else if (a.dataset.freq) {
      const c = S.cnt[a.dataset.freq]; record({ url: a.dataset.freq, title: c ? c.title : hostOf(a.dataset.freq) });
    } else if (a.dataset.rec) record({ url: new URL(a.getAttribute('href'), location.href).href, title: a.dataset.rec });
    buzz();
    if (view === 'hist') setTimeout(() => { if (view === 'hist' && $('#hrows')) $('#hrows').innerHTML = histRows(); }, 300);
    return;
  }
  if (e.target === $('#ovl')) return closeSheet();
  const em = e.target.closest('[data-em]');
  if (em) { favSheet.emoji = em.dataset.em; $$('#em button').forEach(b => b.classList.toggle('on', b === em)); return; }
  const tc = e.target.closest('[data-tc]');
  if (tc) { favSheet.color = tc.dataset.tc; $$('#tc button').forEach(b => b.classList.toggle('on', b === tc)); return; }
  const gq = e.target.closest('[data-gq]');
  if (gq) { $('#fg').value = gq.dataset.gq; return; }
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const v = b.dataset.v, act = b.dataset.act;
  switch (act) {
    case 'nav': return nav(v);
    case 'close': return closeSheet();
    case 'priv': return priv ? setPriv(false) : enterPriv();
    case 'privOff': return setPriv(false);
    case 'pinSet': case 'pinChange': {
      const ask = () => pinSheet('새 비밀번호', '숫자 4~8자리. 잊으면 앱을 초기화해야 해요.', async pin => {
        if (!/^\d{4,8}$/.test(pin)) { toast('숫자 4~8자리로 정해 주세요'); return false; }
        pinSheet('한 번 더', '같은 비밀번호를 다시 입력하세요', async pin2 => {
          if (pin2 !== pin) { toast('두 번 입력한 비밀번호가 달라요'); return false; }
          S.set.pinHash = await hashPin(pin); save(); closeSheet(render); toast('비밀번호를 정했어요'); return null;
        });
        return null;
      });
      if (act === 'pinChange') return pinSheet('지금 비밀번호', '바꾸려면 지금 비밀번호를 입력하세요', async pin => {
        if (await hashPin(pin) !== S.set.pinHash) { toast('비밀번호가 달라요'); return false; } ask(); return null;
      });
      return ask();
    }
    case 'pinOff': return pinSheet('비밀번호 해제', '지금 비밀번호를 입력하세요', async pin => {
      if (await hashPin(pin) !== S.set.pinHash) { toast('비밀번호가 달라요'); return false; }
      S.set.pinHash = ''; save(); closeSheet(render); toast('비밀번호 잠금을 풀었어요'); return null;
    });
    case 'pickEng': return pickEngine();
    case 'engMgr': return engMgr();
    case 'engSel': S.set.engine = v; save(); closeSheet(render); return toast(eng(v).n + '(으)로 검색해요');
    case 'engDel': {
      const e2 = S.engs.find(x => x.k === v); if (!e2 || !confirm(`‘${e2.n}’ 검색 엔진을 지울까요?`)) return;
      S.engs = S.engs.filter(x => x.k !== v); if (S.set.engine === v) S.set.engine = 'naver'; save(); return engMgr();
    }
    case 'qeng': { const q = $('#q').value.trim(); if (q) run(q, v); else go(eng(v).home, eng(v).n); return; }
    case 'clearQ': { const q = $('#q'); q.value = ''; suggest(''); q.focus(); return; }
    case 'voice': return voiceSearch();
    case 'paste': return pasteGo();
    case 'rq': return search(v, S.set.engine);
    case 'rqDel': S.hist = S.hist.filter(x => !(x.q && x.title === v)); save(); return suggest('');
    case 'sq': case 'so': case 'scopy': return pickSug(+b.dataset.i);
    case 'edit': editing = !editing; buzz(); return render();
    case 'favMenu': return favMenu();
    case 'grp': S.set.group = v; save(); return render();
    case 'grpMove': {
      const gs = groups(), i = gs.indexOf(v), j = i + +b.dataset.d; if (i < 0 || j < 0 || j >= gs.length) return;
      [gs[i], gs[j]] = [gs[j], gs[i]]; S.grpOrder = gs; save(); render(); return favMenu();
    }
    case 'grpRen': {
      const n = (prompt(`‘${v}’ 그룹의 새 이름`, v) || '').trim().slice(0, 12); if (!n || n === v) return;
      S.favs.forEach(f => { if (f.group === v) f.group = n; }); S.grpOrder = S.grpOrder.map(g => g === v ? n : g);
      if (S.set.group === v) S.set.group = n; save(); render(); return favMenu();
    }
    case 'grpDel': {
      if (!confirm(`‘${v}’ 그룹을 지울까요? 즐겨찾기는 남아요.`)) return;
      S.favs.forEach(f => { if (f.group === v) f.group = ''; }); S.grpOrder = S.grpOrder.filter(g => g !== v); save(); render(); return favMenu();
    }
    case 'addFav': return favSheet();
    case 'favMove': {
      const i = S.favs.findIndex(x => x.id === favSheet.id), j = i + +v;
      if (i < 0 || j < 0 || j >= S.favs.length) return;
      [S.favs[i], S.favs[j]] = [S.favs[j], S.favs[i]]; save(); render(); buzz();
      return favSheet(favSheet.id);
    }
    case 'favCopy': { const f = S.favs.find(x => x.id === favSheet.id); return f && copy(f.url, '주소를 복사했어요'); }
    case 'favShare': { const f = S.favs.find(x => x.id === favSheet.id); return f && shareLink(f.url, f.name); }
    case 'favDel': {
      const i = S.favs.findIndex(x => x.id === favSheet.id); if (i < 0) return;
      const [f] = S.favs.splice(i, 1); save();
      return closeSheet(() => { render(); toast(`‘${f.name}’을(를) 지웠어요`, () => { S.favs.splice(i, 0, f); save(); render(); }); });
    }
    case 'addTab': return tabSheet();
    case 'tPaste': navigator.clipboard && navigator.clipboard.readText().then(t => { const m = t.match(/https?:\/\/\S+/); $('#tu').value = m ? m[0] : t.trim(); }).catch(() => toast('붙여넣기를 할 수 없어요')); return;
    case 'closeTab': return closeTab(v);
    case 'tabMenu': return tabMenu(v);
    case 'tToFav': { const x = tabList().find(t => t.id === tabMenu.id); if (!x) return; pendingFav = { url: x.url, name: x.title.slice(0, 24) }; return favSheet(); }
    case 'tCopy': { const x = tabList().find(t => t.id === tabMenu.id); return x && copy(x.url, '링크를 복사했어요'); }
    case 'tShare': { const x = tabList().find(t => t.id === tabMenu.id); return x && shareLink(x.url, x.title); }
    case 'tMove': {
      const L = tabList(), i = L.findIndex(t => t.id === tabMenu.id); if (i < 0) return;
      const [x] = L.splice(i, 1); (priv ? S.tabs : P.tabs).unshift(x); save(); saveP();
      return closeSheet(() => { render(); toast(priv ? '일반 탭으로 옮겼어요' : '비공개 탭으로 옮겼어요. 비공개 모드에서 보여요.'); });
    }
    case 'tDel': { const id = tabMenu.id; return closeSheet(() => closeTab(id)); }
    case 'closeAll': {
      const L = tabList(), old = L.splice(0, L.length); saveTabs(); render();
      return toast(`탭 ${old.length}개를 닫았어요`, () => { L.push(...old); saveTabs(); render(); });
    }
    case 'delHist': {
      const i = +v, [x] = S.hist.splice(i, 1); save(); $('#hrows').innerHTML = histRows();
      return toast('기록을 지웠어요', () => { S.hist.splice(i, 0, x); save(); if ($('#hrows')) $('#hrows').innerHTML = histRows(); });
    }
    case 'clearHist': case 'wipe': return wipeSheet();
    case 'wipeDo': return wipe(v);
    case 'hkind': histKind = v; return render();
    case 'histOn': S.set.hist = true; save(); return render();
    case 'setv': {
      const k = b.dataset.k; S.set[k] = ['fs', 'cols', 'histDays'].includes(k) ? +v : v; save(); applyTheme();
      if (k === 'histDays') pruneHist();
      if (sheet.open) { render(); return favMenu(); }
      return render();
    }
    case 'wall': if (v === 'img') { if (localStorage.getItem(WALLKEY) && S.set.wall !== 'img') { S.set.wall = 'img'; save(); return render(); } return $('#wallIn').click(); } S.set.wall = v; save(); return render();
    case 'todoTog': { const t = S.todos.find(x => x.id === v); if (t) { t.done = !t.done; save(); buzz(); render(); } return; }
    case 'todoDel': { const i = S.todos.findIndex(x => x.id === v); if (i < 0) return; const [t] = S.todos.splice(i, 1); save(); render(); return toast('할 일을 지웠어요', () => { S.todos.splice(i, 0, t); save(); render(); }); }
    case 'todoClear': { const old = S.todos.slice(); S.todos = S.todos.filter(t => !t.done); save(); render(); return toast('끝낸 일을 지웠어요', () => { S.todos = old; save(); render(); }); }
    case 'ddayAdd': return ddaySheet();
    case 'ddayEdit': return ddaySheet(v);
    case 'ddayDel': { S.ddays = S.ddays.filter(x => x.id !== ddaySheet.id); save(); return closeSheet(render); }
    case 'wotdNext': wotdOff++; return loadWotd();
    case 'say': return speak(v, b.dataset.l);
    case 'shTab': { const d = sharedSheet.data; addTab(d.url, d.title); return closeSheet(() => { toast(priv ? '비공개 탭에 넣었어요' : '탭 보관함에 넣었어요'); nav('tabs'); }); }
    case 'shFav': { const d = sharedSheet.data; pendingFav = { url: d.url, name: (d.title || hostOf(d.url)).slice(0, 24) }; return favSheet(); }
    case 'shOpen': { const d = sharedSheet.data; return closeSheet(() => go(d.url, d.title)); }
    case 'shCopy': return copy(sharedSheet.data.url, '링크를 복사했어요');
    case 'changes': return changesSheet();
    case 'export': return exportData();
    case 'import': return $('#imp').click();
    case 'importBm': return $('#impBm').click();
    case 'reset':
      if (confirm('즐겨찾기·탭·기록·설정을 모두 지우고 처음 상태로 돌릴까요?')) {
        S = defaults(); P = { tabs: [] }; saveP(); localStorage.removeItem(WALLKEY); save();
        priv = false; sessionStorage.removeItem(PRIVON); applyTheme(); editing = false; render(); toast('처음 상태로 돌렸어요');
      }
      return;
  }
});

document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'sf') {
    const q = $('#q');
    if (sugSel >= 0) { pickSug(sugSel); return; }
    run(q.value); q.value = ''; suggest(''); q.blur(); return;
  }
  if (f.id === 'ff') {
    const name = $('#fn').value.trim(), url = safeUrl($('#fu').value), group = $('#fg').value.trim();
    if (!url) return toast('주소를 확인해 주세요 (http:// 또는 https:// 주소만 돼요)');
    const cur = S.favs.find(x => x.id === favSheet.id);
    const dup = S.favs.find(x => x !== cur && sameUrl(x.url, url));
    if (dup && !confirm(`‘${dup.name}’에 같은 주소가 이미 있어요. 그래도 저장할까요?`)) return;
    const data = { name: name || hostOf(url), url, group, emoji: favSheet.emoji || '', color: favSheet.color || '' };
    if (cur) Object.assign(cur, data); else S.favs.push(Object.assign({ id: uid() }, data));
    if (!cur && S.set.group && group !== S.set.group) S.set.group = '';
    save();
    return closeSheet(() => { if (view !== 'home') nav('home'); else render(); toast(cur ? '고쳤어요' : '즐겨찾기에 추가했어요'); });
  }
  if (f.id === 'tf') {
    const url = safeUrl($('#tu').value);
    if (!url) return toast('주소를 확인해 주세요');
    addTab(url, $('#tn').value, $('#tm').value.trim());
    return closeSheet(() => { toast(priv ? '비공개 탭에 넣었어요' : '탭 보관함에 넣었어요'); view === 'tabs' ? render() : nav('tabs'); });
  }
  if (f.id === 'tef') {
    const x = tabList().find(t => t.id === tabMenu.id); if (!x) return closeSheet();
    x.title = $('#te1').value.trim() || hostOf(x.url); x.note = $('#te2').value.trim(); saveTabs();
    return closeSheet(() => { render(); toast('고쳤어요'); });
  }
  if (f.id === 'todoF') {
    const t = $('#todoIn').value.trim(); if (!t) return;
    S.todos.push({ id: uid(), t, done: false }); save(); render(); buzz();
    const inp = $('#todoIn'); if (inp) inp.focus({ preventScroll: true }); return;
  }
  if (f.id === 'ddF') {
    const name = $('#dd1').value.trim(), date = $('#dd2').value;
    if (!name || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return toast('이름과 날짜를 적어 주세요');
    const d = S.ddays.find(x => x.id === ddaySheet.id);
    if (d) Object.assign(d, { name, date }); else S.ddays.push({ id: uid(), name, date });
    save(); return closeSheet(render);
  }
  if (f.id === 'engF') {
    const n = $('#en1').value.trim(), u = $('#en2').value.trim(), bang = $('#en3').value.trim().replace(/^!/, '').toLowerCase();
    if (!n || !/^https?:\/\/\S+$/i.test(u) || !u.includes('%s')) return toast('검색 주소는 https:// 로 시작하고 %s 가 있어야 해요');
    if (bang && Object.values(engines()).some(x => x.bang === bang)) return toast(`!${bang}는 이미 쓰고 있어요`);
    let home = ''; try { home = new URL(u).origin; } catch (er) { return toast('주소를 확인해 주세요'); }
    S.engs.push({ k: 'c_' + uid(), n: n.slice(0, 12), s: n.charAt(0), c: colorOf(n), bang: bang || '', home, u });
    save(); toast(`‘${n}’ 검색 엔진을 추가했어요`); return engMgr();
  }
  if (f.id === 'pinF') {
    const pin = $('#pinIn').value; const cb = pinSheet.cb;
    if (!cb) return;
    const r = await cb(pin);
    if (r === true) closeSheet();
    else if (r === false) { const i = $('#pinIn'); if (i) { i.value = ''; i.focus(); i.classList.add('shake'); setTimeout(() => i.classList.remove('shake'), 400); } }
  }
});

let memoT = 0;
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') return suggest(t.value);
  if (t.id === 'hf') { histFilter = t.value; $('#hrows').innerHTML = histRows(); return; }
  if (t.id === 'tfil') { tabFilter = t.value; $('#tg').innerHTML = tabGrid(); return; }
  if (t.id === 'memo') { S.memo = t.value; clearTimeout(memoT); $('#memoSt').textContent = '쓰는 중…'; memoT = setTimeout(() => { save(); const s = $('#memoSt'); if (s) s.textContent = '저장했어요'; }, 500); return; }
  if (t.id === 'nick') { S.set.nick = t.value.trim().slice(0, 12); save(); }
});
document.addEventListener('focusin', e => { if (e.target.id === 'q' && !e.target.value) suggest(''); });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.classList.contains('sw') && t.dataset.k) {
    S.set[t.dataset.k] = t.checked; save(); applyTheme(); buzz();
    if (!['hist', 'vib'].includes(t.dataset.k)) render(); return;
  }
  if (t.dataset.eng) {
    const k = t.dataset.eng; S.set.engHide = S.set.engHide.filter(x => x !== k); if (!t.checked) S.set.engHide.push(k); save(); render(); return;
  }
  if (t.id === 'tsort') { S.set.tabSort = t.value; save(); $('#tg').innerHTML = tabGrid(); return; }
  if (t.id === 'imp' && t.files && t.files[0]) importData(t.files[0]);
  if (t.id === 'impBm' && t.files && t.files[0]) importBookmarks(t.files[0]);
  if (t.id === 'wallIn' && t.files && t.files[0]) wallFile(t.files[0]);
  if (t.type === 'file') t.value = '';
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (sheet.open) return closeSheet();
    if (document.activeElement && document.activeElement.id === 'q') { e.target.value = ''; suggest(''); return; }
  }
  if (e.target.id === 'q' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    const items = $$('#sug .sug button'); if (!items.length) return;
    e.preventDefault();
    if (e.key === 'ArrowDown') sugSel = sugSel + 1 >= items.length ? -1 : sugSel + 1;
    else sugSel = sugSel - 1 < -1 ? items.length - 1 : sugSel - 1;
    items.forEach((b, i) => { b.classList.toggle('sel', i === sugSel); b.setAttribute('aria-selected', i === sugSel); });
    return;
  }
  if (e.key === '/' && view === 'home' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('#q').focus(); }
});
addEventListener('online', renderShell); addEventListener('offline', renderShell);

// ---------- 백업 ----------
function exportData() {
  const data = { app: 'myweb', v: 2, at: new Date().toISOString(), favs: S.favs, tabs: S.tabs, engs: S.engs, todos: S.todos, ddays: S.ddays, memo: S.memo, grpOrder: S.grpOrder, set: Object.assign({}, S.set, { pinHash: '' }) };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `내브라우저-백업-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('백업 파일을 저장했어요 (비공개 탭과 비밀번호는 넣지 않았어요)');
}
function importData(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d || d.app !== 'myweb' || !Array.isArray(d.favs)) throw 0;
      const clean = (arr, fn) => (Array.isArray(arr) ? arr : []).map(fn).filter(Boolean);
      const str = (x, n) => String(x == null ? '' : x).slice(0, n);
      const favs = clean(d.favs, f => { const url = safeUrl(f && f.url); return url && { id: str(f.id || uid(), 40), name: str(f.name || hostOf(url), 24), url, group: str(f.group, 12), emoji: str(f.emoji, 4), color: /^#[0-9a-f]{6}$/i.test(f.color) ? f.color : '' }; });
      const tabs = clean(d.tabs, x => { const url = safeUrl(x && x.url); return url && { id: str(x.id || uid(), 40), url, title: str(x.title || hostOf(url), 200), note: str(x.note, 120), t: +x.t || Date.now() }; });
      const engs = clean(d.engs, x => x && /^https?:\/\/\S+$/i.test(x.u) && String(x.u).includes('%s') && { k: 'c_' + uid(), n: str(x.n, 12), s: str(x.n, 1), c: colorOf(str(x.n, 12)), bang: str(x.bang, 8), home: (() => { try { return new URL(x.u).origin; } catch (er) { return ''; } })(), u: str(x.u, 500) });
      const todos = clean(d.todos, x => x && x.t && { id: uid(), t: str(x.t, 80), done: !!x.done });
      const ddays = clean(d.ddays, x => x && /^\d{4}-\d{2}-\d{2}$/.test(x.date) && { id: uid(), name: str(x.name, 20), date: x.date });
      if (!confirm(`즐겨찾기 ${favs.length}개, 탭 ${tabs.length}개로 바꿀까요? 지금 있는 즐겨찾기와 탭은 사라져요.`)) return;
      Object.assign(S, { favs, tabs, engs, todos, ddays, memo: str(d.memo, 20000), grpOrder: clean(d.grpOrder, g => typeof g === 'string' && g.slice(0, 12)) });
      if (d.set && typeof d.set === 'object') { const ds = defSet(); Object.keys(ds).forEach(k => { if (k !== 'pinHash' && typeof d.set[k] === typeof ds[k] && !Array.isArray(ds[k])) S.set[k] = d.set[k]; }); }
      save(); applyTheme(); render(); toast('백업을 가져왔어요');
    } catch (e) { toast('백업 파일을 읽지 못했어요'); }
  };
  r.readAsText(file);
}
function importBookmarks(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const doc = new DOMParser().parseFromString(r.result, 'text/html');
      let added = 0, skipped = 0;
      $$('a[href]', doc).slice(0, 1000).forEach(a => {
        const url = safeUrl(a.getAttribute('href')); if (!url || /^\.\.?\//.test(url)) { skipped++; return; }
        if (S.favs.some(f => sameUrl(f.url, url))) { skipped++; return; }
        // 바로 위 폴더 이름(H3)을 그룹으로
        let g = '', dl = a.closest('dl');
        if (dl) { let p = dl.previousElementSibling; while (p && p.tagName !== 'H3' && p.tagName !== 'DT') p = p.previousElementSibling; if (p) { const h3 = p.tagName === 'H3' ? p : p.querySelector('h3'); if (h3) g = h3.textContent.trim(); } }
        if (/^(북마크바|북마크 바|bookmarks bar|bookmarks|즐겨찾기 모음)$/i.test(g)) g = '';
        S.favs.push({ id: uid(), name: (a.textContent.trim() || hostOf(url)).slice(0, 24), url, group: g.slice(0, 12), emoji: '', color: '' }); added++;
      });
      save(); render();
      toast(added ? `북마크 ${added}개를 가져왔어요${skipped ? ` (${skipped}개는 건너뜀)` : ''}` : '가져올 새 북마크가 없어요');
    } catch (e) { toast('북마크 파일을 읽지 못했어요'); }
  };
  r.readAsText(file);
}

// ---------- 시작 ----------
pruneHist();
applyTheme();
if (location.hash && !VIEWS.includes(location.hash.slice(1))) history.replaceState(null, '', location.pathname);
render();
// 다른 앱에서 "공유"로 보낸 페이지 받기 (manifest의 share_target)
(function shared() {
  const p = new URLSearchParams(location.search);
  if (!p.has('url') && !p.has('text') && !p.has('title')) return;
  history.replaceState(null, '', location.pathname);
  const text = p.get('text') || '';
  const m = text.match(/https?:\/\/\S+/);
  const url = safeUrl(p.get('url') || (m && m[0]) || '');
  const title = (p.get('title') || (m ? text.replace(m[0], '') : '')).trim();
  if (url) sharedSheet(url, title);
  else if (text.trim()) { const q = $('#q'); if (q) { q.value = text.trim(); suggest(q.value); } }
})();
// 업데이트 후 처음 열면 새 기능 알려 주기
if (S.set.seen !== VERSION && !sheet.open) setTimeout(() => toast('새 기능이 생겼어요! 설정 → 새로 생긴 기능 보기'), 800);
