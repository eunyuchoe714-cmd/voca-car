'use strict';
// 내 브라우저: 휴대폰 홈 화면용 시작 페이지.
// 검색·즐겨찾기·탭 보관함·방문 기록·테마. 모든 데이터는 이 기기의 localStorage에만 저장된다.

const KEY = 'myweb-v1';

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
  ddg: { n: '덕덕고', s: 'Du', c: '#de5833', bang: 'dd', home: 'https://duckduckgo.com', u: 'https://duckduckgo.com/?q=%s' },
};

const ACCENTS = [
  { k: 'yellow', n: '노랑', c: '#ffe14d', on: '#141414' },
  { k: 'blue', n: '파랑', c: '#2f6bff', on: '#ffffff' },
  { k: 'green', n: '초록', c: '#12a36b', on: '#ffffff' },
  { k: 'pink', n: '분홍', c: '#ff5c8a', on: '#ffffff' },
  { k: 'purple', n: '보라', c: '#7b4dff', on: '#ffffff' },
  { k: 'orange', n: '주황', c: '#ff8a1f', on: '#141414' },
  { k: 'mint', n: '민트', c: '#3fd6c4', on: '#141414' },
  { k: 'gray', n: '먹색', c: '#3b3f46', on: '#ffffff' },
];

const EMOJIS = ['', '⭐', '📚', '🎵', '🎬', '🛒', '📰', '💬', '🗺️', '☀️', '💼', '🎮', '🍳', '✈️', '💰', '🏥', '🐶', '❤️'];

const WORD_APPS = [
  { n: '차에서 단어', d: '영어 단어 1260개', url: '../', img: '../icons/icon-192.png' },
  { n: '일본어 단어', d: '회화 단어 500개', url: '../jp/', img: '../jp/icons/icon-192.png' },
];

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const fav = (name, url, group, emoji) => ({ id: uid(), name, url, group: group || '', emoji: emoji || '' });

function defaults() {
  return {
    favs: [
      fav('네이버', 'https://www.naver.com', '검색'),
      fav('구글', 'https://www.google.com', '검색'),
      fav('유튜브', 'https://www.youtube.com', '검색'),
      fav('다음', 'https://www.daum.net', '검색'),
      fav('나무위키', 'https://namu.wiki', '검색'),
      fav('파파고', 'https://papago.naver.com', '공부'),
      fav('영어사전', 'https://en.dict.naver.com', '공부'),
      fav('일본어사전', 'https://ja.dict.naver.com', '공부'),
      fav('날씨', 'https://weather.naver.com', '생활', '☀️'),
      fav('지도', 'https://map.naver.com', '생활', '🗺️'),
      fav('뉴스', 'https://news.naver.com', '생활', '📰'),
    ],
    tabs: [],
    hist: [],
    set: { theme: 'auto', accent: 'yellow', fs: 1, engine: 'naver', clock: true, apps: true, hist: true, newWin: true, icons: true, group: '' },
  };
}

function load() {
  const d = defaults();
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s === 'object') return {
      favs: Array.isArray(s.favs) ? s.favs : d.favs,
      tabs: Array.isArray(s.tabs) ? s.tabs : [],
      hist: Array.isArray(s.hist) ? s.hist : [],
      set: Object.assign(d.set, s.set || {}),
    };
  } catch (e) { }
  return d;
}
let S = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('저장 공간이 가득 찼어요. 기록을 지워 주세요.'); }
}

// ---------- 작은 도구들 ----------
const $ = (q, el = document) => el.querySelector(q);
const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2200); }
const ICONS = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  tabs: '<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  hist: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  set: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  eyeoff: '<path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10 10 0 0 1 12 5c5 0 9 4.5 10 7a13 13 0 0 1-3 4M6.6 6.6A13 13 0 0 0 2 12c1 2.5 5 7 10 7a10 10 0 0 0 4.4-1"/>',
};
const ic = (k, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;

// ---------- 주소 ----------
const TLDS = new Set('com net org kr io co me dev app ai info biz tv gg xyz jp cn us uk de fr edu gov wiki site page so ly to fm cc ws shop store blog news online tech link live club ca au in ru es it nl eu ch se tw hk vn th sg ph id my br mx int mobi pro art design studio cloud team work zone one top ac im gl la nz be at dk no fi pl pt ie il tr ae sa ir'.split(' '));
function isUrl(t) {
  if (/\s/.test(t)) return false;
  if (/^https?:\/\//i.test(t)) return true;
  if (/^localhost(:\d+)?([/?#].*)?$/i.test(t)) return true;
  if (/^\d{1,3}(\.\d{1,3}){3}(:\d+)?([/?#].*)?$/.test(t)) return true;
  const m = t.match(/^([\w-]+\.)+([a-z]{2,})(:\d+)?([/?#].*)?$/i);
  return !!m && TLDS.has(m[2].toLowerCase());
}
function normUrl(t) { return /^https?:\/\//i.test(t) ? t : (/^(localhost|\d)/.test(t) ? 'http://' : 'https://') + t; }
function hostOf(u) { try { return new URL(u, location.href).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
function safeUrl(u) { // 즐겨찾기·탭에는 웹 주소만 허용 (javascript: 같은 주소 막기)
  u = String(u || '').trim(); if (!u) return '';
  if (!/^[a-z][\w+.-]*:/i.test(u) && !u.startsWith('../') && !u.startsWith('./')) u = normUrl(u);
  try { const p = new URL(u, location.href); return /^https?:$/.test(p.protocol) ? u : ''; } catch (e) { return ''; }
}

// 사이트 아이콘: 이모지 > 사이트 favicon > 글자
function colorOf(s) { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return `hsl(${x % 360} 55% 45%)`; }
function siteIcon(url, name, emoji, small) {
  const cls = 'ic' + (small ? ' s' : '');
  if (emoji) return `<span class="${cls} em" aria-hidden="true">${h(emoji)}</span>`;
  const host = hostOf(url);
  const letter = (name || host || '?').trim().charAt(0).toUpperCase();
  let full = ''; try { const p = new URL(url); if (/^https?:$/.test(p.protocol) && p.hostname.includes('.')) full = p.hostname; } catch (e) { }
  const img = S.set.icons && full ? `<img src="https://${h(full)}/favicon.ico" alt="" loading="lazy" referrerpolicy="no-referrer" onload="if(this.naturalWidth<8)this.remove()" onerror="this.remove()">` : '';
  return `<span class="${cls}" style="--c:${colorOf(host || name || '')}" aria-hidden="true">${h(letter)}${img}</span>`;
}
const engDot = (e, cls = 'dotc') => `<span class="${cls}" style="background:${e.c}">${h(e.s)}</span>`;

// ---------- 열기 + 기록 ----------
function record(e) {
  if (!S.set.hist) return;
  S.hist.unshift(Object.assign({ t: Date.now() }, e));
  if (S.hist.length > 500) S.hist.length = 500;
  save();
}
function openUrl(url) {
  const a = document.createElement('a');
  a.href = url; a.rel = 'noopener noreferrer';
  a.target = S.set.newWin ? '_blank' : '_self';
  document.body.appendChild(a); a.click(); a.remove();
}
function go(url, title) { record({ url, title: title || hostOf(url) }); openUrl(url); }
function search(q, ek) {
  const e = ENGINES[ek] || ENGINES.naver;
  const url = e.u.replace('%s', encodeURIComponent(q));
  record({ url, title: q, q: 1, eng: ek in ENGINES ? ek : 'naver' });
  openUrl(url);
}
// "!y 고양이", "고양이 !y" 처럼 느낌표 단축키로 엔진을 고른다
function parseBang(t) {
  const m = t.match(/^!(\w+)\s+(.+)$/) || t.match(/^(.+)\s+!(\w+)$/);
  if (!m) return null;
  const [b, q] = t.startsWith('!') ? [m[1], m[2]] : [m[2], m[1]];
  const ek = Object.keys(ENGINES).find(k => ENGINES[k].bang === b.toLowerCase());
  return ek ? { ek, q: q.trim() } : null;
}
function run(raw, ek) {
  const t = raw.trim(); if (!t) return;
  const b = parseBang(t);
  if (b) return search(b.q, b.ek);
  if (!ek && isUrl(t)) return go(normUrl(t));
  search(t, ek || S.set.engine);
}

// ---------- 테마 ----------
function applyTheme() {
  const r = document.documentElement;
  if (S.set.theme === 'auto') r.removeAttribute('data-theme'); else r.dataset.theme = S.set.theme;
  const a = ACCENTS.find(x => x.k === S.set.accent) || ACCENTS[0];
  r.style.setProperty('--acc', a.c); r.style.setProperty('--onacc', a.on);
  r.style.setProperty('--fs', S.set.fs);
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = a.c;
}

// ---------- 화면 ----------
let view = 'home', editing = false, clockT = 0;
const NAV = [['home', '홈'], ['tabs', '탭'], ['hist', '기록'], ['set', '설정']];

function renderShell() {
  $('#top').innerHTML = `<button class="logo" data-act="nav" data-v="home"><i>내</i>브라우저</button>
    <button class="ib" data-act="addTab" aria-label="새 탭 보관">${ic('plus')}</button>`;
  $('#tabs').innerHTML = NAV.map(([k, n]) => `<button data-act="nav" data-v="${k}" class="${view === k ? 'on' : ''}" aria-current="${view === k ? 'page' : 'false'}">${ic(k)}${n}${k === 'tabs' && S.tabs.length ? `<span class="badge">${S.tabs.length > 99 ? '99+' : S.tabs.length}</span>` : ''}</button>`).join('');
}
function render() {
  clearInterval(clockT);
  renderShell();
  const m = $('#main');
  m.innerHTML = view === 'tabs' ? vTabs() : view === 'hist' ? vHist() : view === 'set' ? vSet() : vHome();
  if (view === 'home') { tick(); if (S.set.clock) clockT = setInterval(tick, 1000); }
}
function nav(v) { if (view !== v) { view = v; editing = false; render(); scrollTo(0, 0); } }

function tick() {
  const c = $('#clk'); if (!c) return;
  const d = new Date();
  c.textContent = d.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });
  $('#dt').textContent = d.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' });
}

function groups() { const g = []; S.favs.forEach(f => { if (f.group && !g.includes(f.group)) g.push(f.group); }); return g; }

function vHome() {
  const e = ENGINES[S.set.engine] || ENGINES.naver;
  const gs = groups();
  if (S.set.group && !gs.includes(S.set.group)) S.set.group = '';
  const list = S.favs.filter(f => !S.set.group || f.group === S.set.group);
  const tgt = S.set.newWin ? '_blank' : '_self';
  return `<section class="hero">
    ${S.set.clock ? `<div class="clock" id="clk"></div><div class="date" id="dt"></div>` : ''}
    <form class="search" id="sf" role="search" autocomplete="off">
      <button type="button" class="eng" data-act="pickEng" aria-label="검색 엔진 바꾸기: 지금은 ${h(e.n)}">${engDot(e)}${ic('down')}</button>
      <input id="q" type="search" enterkeyhint="go" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="검색어 또는 주소" aria-label="검색어 또는 주소">
      <button class="go" type="submit" aria-label="검색">${ic('search')}</button>
    </form>
    <div id="sug"></div>
    <div class="quick" id="quick">${Object.keys(ENGINES).filter(k => k !== S.set.engine).map(k => `<button class="qchip" data-act="qeng" data-v="${k}">${engDot(ENGINES[k])}${h(ENGINES[k].n)}</button>`).join('')}</div>
  </section>
  ${S.set.apps ? `<div class="sec"><h2>내 단어 앱</h2></div>
  <div class="apps">${WORD_APPS.map(a => `<a class="app" href="${h(a.url)}" data-rec="${h(a.n)}"><img src="${h(a.img)}" alt=""><span><b>${h(a.n)}</b><small>${h(a.d)}</small></span></a>`).join('')}</div>` : ''}
  <div class="sec"><h2>즐겨찾기</h2><button class="btn sm ${editing ? 'acc' : 'ghost'}" data-act="edit">${editing ? '완료' : '편집'}</button></div>
  ${gs.length ? `<div class="grps" role="tablist">${['', ...gs].map(g => `<button role="tab" aria-selected="${S.set.group === g}" class="${S.set.group === g ? 'on' : ''}" data-act="grp" data-v="${h(g)}">${g ? h(g) : '전체'}</button>`).join('')}</div>` : ''}
  <div class="favs ${editing ? 'editing' : ''}">
    ${list.map(f => `<a class="fav" href="${h(f.url)}" target="${tgt}" rel="noopener noreferrer" data-fav="${h(f.id)}">${siteIcon(f.url, f.name, f.emoji)}<span class="pen">${ic('pen')}</span><span class="n">${h(f.name)}</span></a>`).join('')}
    <button class="fav" data-act="addFav"><span class="add">${ic('plus')}</span><span class="n mut">추가</span></button>
  </div>
  ${editing ? `<p class="sm mut" style="margin-top:12px">고칠 아이콘을 누르세요. 순서 바꾸기와 삭제도 거기서 할 수 있어요.</p>` : ''}`;
}

function suggest(t) {
  const box = $('#sug'); if (!box) return;
  t = t.trim();
  if (!t) { box.innerHTML = ''; return; }
  const low = t.toLowerCase(), out = [], seen = new Set();
  const add = (kind, url, title, sub, extra) => { if (seen.has(url) || out.length >= 7) return; seen.add(url); out.push({ kind, url, title, sub, extra }); };
  const b = parseBang(t);
  if (b) add('바로', ENGINES[b.ek].u.replace('%s', encodeURIComponent(b.q)), b.q, ENGINES[b.ek].n + '에서 검색', { q: b.q, ek: b.ek });
  else if (isUrl(t)) add('이동', normUrl(t), normUrl(t), '이 주소로 이동');
  const hit = s => String(s || '').toLowerCase().includes(low);
  S.favs.forEach(f => { if (hit(f.name) || hit(f.url)) add('즐겨찾기', f.url, f.name, hostOf(f.url), { emoji: f.emoji }); });
  S.tabs.forEach(x => { if (hit(x.title) || hit(x.url)) add('탭', x.url, x.title, hostOf(x.url)); });
  const qs = new Set();
  S.hist.forEach(x => {
    if (x.q) { if (hit(x.title) && !qs.has(x.title) && x.title !== t) { qs.add(x.title); add('검색', 'q:' + x.title, x.title, '최근 검색어', { q: x.title }); } }
    else if (hit(x.title) || hit(x.url)) add('기록', x.url, x.title, hostOf(x.url));
  });
  box.innerHTML = out.length ? `<div class="sug">${out.map((o, i) => o.extra && o.extra.q
    ? `<button type="button" data-act="sq" data-i="${i}">${ic(o.kind === '검색' ? 'clock' : 'search')}<span class="t"><b>${h(o.title)}</b><small>${h(o.sub)}</small></span></button>`
    : `<button type="button" data-act="so" data-i="${i}">${o.kind === '이동' ? ic('globe') : siteIcon(o.url, o.title, o.extra && o.extra.emoji, true)}<span class="t"><b>${h(o.title)}</b><small>${h(o.sub)}</small></span><span class="kind">${h(o.kind)}</span></button>`).join('')}</div>` : '';
  suggest.items = out;
}

function vTabs() {
  const tgt = S.set.newWin ? '_blank' : '_self';
  return `<div class="sec" style="margin-top:4px"><h2>탭 ${S.tabs.length}개</h2>${S.tabs.length ? `<button class="btn sm bad" data-act="closeAll">모두 닫기</button>` : ''}</div>
  <p class="sm mut" style="margin-bottom:14px">나중에 볼 페이지를 탭처럼 모아 두세요. 다른 앱에서 <b>공유 → 내 브라우저</b>로 보내도 여기에 들어와요(안드로이드).</p>
  <div class="tgrid">
    <button class="tcard new" data-act="addTab">${ic('plus')}새 탭</button>
    ${S.tabs.map(x => `<div class="tcard"><a href="${h(x.url)}" target="${tgt}" rel="noopener noreferrer" data-tab="${h(x.id)}">${siteIcon(x.url, x.title, '', true)}<span class="tt">${h(x.title)}</span><small>${h(hostOf(x.url))} · ${h(ago(x.t))}</small></a><button class="ib x" data-act="closeTab" data-v="${h(x.id)}" aria-label="${h(x.title)} 탭 닫기">${ic('x')}</button></div>`).join('')}
  </div>`;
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

let histFilter = '';
function histRows() {
  const low = histFilter.trim().toLowerCase();
  const list = S.hist.map((x, i) => [x, i]).filter(([x]) => !low || String(x.title).toLowerCase().includes(low) || String(x.url).toLowerCase().includes(low));
  if (!list.length) return `<div class="empty">${ic('hist')}<p>${low ? '찾는 기록이 없어요.' : '아직 방문 기록이 없어요.'}</p></div>`;
  const tgt = S.set.newWin ? '_blank' : '_self';
  let out = '', cur = '', open = false;
  list.forEach(([x, i]) => {
    const dl = dayLabel(x.t);
    if (dl !== cur) { if (open) out += '</div>'; out += `<div class="hday">${h(dl)}</div><div class="hlist">`; cur = dl; open = true; }
    const time = new Date(x.t).toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });
    const e = x.q && (ENGINES[x.eng] || ENGINES.naver);
    out += `<div class="hrow"><a href="${h(x.url)}" target="${tgt}" rel="noopener noreferrer" data-hist="${i}">${e ? `<span class="ic s" style="--c:${e.c}">${h(e.s)}</span>` : siteIcon(x.url, x.title, '', true)}<span class="t"><b>${e ? `‘${h(x.title)}’ 검색` : h(x.title)}</b><small>${e ? h(e.n) : h(hostOf(x.url))} · ${h(time)}</small></span></a><button class="ib" data-act="delHist" data-v="${i}" aria-label="이 기록 지우기">${ic('x')}</button></div>`;
  });
  return out + (open ? '</div>' : '');
}
function vHist() {
  return `<div class="sec" style="margin-top:4px"><h2>방문 기록</h2>${S.hist.length ? `<button class="btn sm bad" data-act="clearHist">모두 지우기</button>` : ''}</div>
  ${S.set.hist ? '' : `<div class="note" style="margin-bottom:12px">${ic('eyeoff')}<span class="sp">기록 남기기가 꺼져 있어요.</span><button class="btn sm ghost" data-act="histOn">켜기</button></div>`}
  <div class="filter">${ic('search')}<input id="hf" type="search" placeholder="기록에서 찾기" value="${h(histFilter)}" aria-label="기록에서 찾기"></div>
  <div id="hrows">${histRows()}</div>`;
}

function seg(k, opts) { return `<div class="seg">${opts.map(([v, n]) => `<button data-act="setv" data-k="${k}" data-v="${h(v)}" class="${String(S.set[k]) === String(v) ? 'on' : ''}" aria-pressed="${String(S.set[k]) === String(v)}">${n}</button>`).join('')}</div>`; }
function sw(k, title, sub) { return `<label><span class="t"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" class="sw" data-k="${k}" ${S.set[k] ? 'checked' : ''}></label>`; }
function vSet() {
  const e = ENGINES[S.set.engine] || ENGINES.naver;
  return `<h2 style="margin:4px 0 12px">화면</h2>
  <div class="set">
    <div class="col"><span class="lab">화면 모드</span>${seg('theme', [['auto', '휴대폰 설정 따라'], ['light', '밝게'], ['dark', '어둡게']])}</div>
    <div class="col"><span class="lab">강조색</span><div class="swatches">${ACCENTS.map(a => `<button data-act="setv" data-k="accent" data-v="${a.k}" class="${S.set.accent === a.k ? 'on' : ''}" style="background:${a.c}" aria-label="${a.n}" aria-pressed="${S.set.accent === a.k}"></button>`).join('')}</div></div>
    <div class="col"><span class="lab">글자 크기</span>${seg('fs', [[0.92, '작게'], [1, '보통'], [1.12, '크게']])}</div>
    ${sw('clock', '시계와 날짜 보이기')}
    ${sw('apps', '내 단어 앱 바로가기', '영어·일본어 단어 앱을 홈에 보여 줘요')}
    ${sw('icons', '사이트 아이콘 불러오기', '끄면 글자 아이콘만 써요')}
  </div>
  <h2 style="margin:24px 0 12px">검색과 열기</h2>
  <div class="set">
    <div><span class="t"><b>기본 검색 엔진</b><small>${h(e.n)}</small></span><button class="btn sm ghost" data-act="pickEng">바꾸기</button></div>
    ${sw('newWin', '새 창으로 열기', '끄면 지금 창에서 바로 열어요')}
    ${sw('hist', '기록 남기기', '끄면 검색·방문 기록을 저장하지 않아요')}
  </div>
  <div class="card sm" style="margin-top:12px"><b>느낌표 단축키</b><p class="mut" style="margin-top:4px">검색창에 <b>!y 고양이</b>처럼 쓰면 그 엔진으로 바로 검색해요.</p>
    <p style="margin-top:8px;line-height:1.9">${Object.values(ENGINES).map(x => `<b>!${h(x.bang)}</b> ${h(x.n)}`).join(' · ')}</p></div>
  <h2 style="margin:24px 0 12px">데이터</h2>
  <div class="set">
    <div><span class="t"><b>백업 내보내기</b><small>즐겨찾기·탭·설정을 파일로 저장</small></span><button class="btn sm ghost" data-act="export">내보내기</button></div>
    <div><span class="t"><b>백업 가져오기</b><small>저장한 파일로 되돌리기</small></span><button class="btn sm ghost" data-act="import">가져오기</button></div>
    <div><span class="t"><b>처음 상태로</b><small>모든 즐겨찾기·탭·기록·설정을 지워요</small></span><button class="btn sm bad" data-act="reset">초기화</button></div>
  </div>
  <p class="sm mut" style="margin-top:16px">모든 정보는 이 휴대폰 안에만 저장되고 어디에도 보내지 않아요. 홈 화면에 추가하면 앱처럼 쓸 수 있어요.</p>
  <input type="file" id="imp" accept="application/json,.json" class="hide">`;
}

// ---------- 시트(아래에서 올라오는 창) ----------
function sheet(html, onOpen) {
  const o = $('#ovl');
  o.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  o.classList.remove('hide');
  sheet.prev = document.activeElement;
  if (onOpen) onOpen(o); else { const f = o.querySelector('input,button'); if (f) f.focus(); }
}
function closeSheet() { const o = $('#ovl'); o.classList.add('hide'); o.innerHTML = ''; if (sheet.prev && sheet.prev.focus) try { sheet.prev.focus(); } catch (e) { } }

function pickEngine(after) {
  sheet(`<h2>검색 엔진</h2><div class="elist">${Object.entries(ENGINES).map(([k, e]) => `<button data-act="engSel" data-v="${k}" class="${S.set.engine === k ? 'on' : ''}">${engDot(e)}${h(e.n)}<small>!${h(e.bang)}</small></button>`).join('')}</div>`);
  pickEngine.after = after;
}

function favSheet(id) {
  const f = S.favs.find(x => x.id === id);
  const i = f ? S.favs.indexOf(f) : -1;
  const pre = pendingFav || {}; pendingFav = null;
  const gs = groups();
  sheet(`<h2>${f ? '즐겨찾기 고치기' : '즐겨찾기 추가'}</h2>
    <form id="ff">
      <div class="field"><label for="fn">이름</label><input id="fn" type="text" maxlength="24" value="${h(f ? f.name : pre.name || '')}" placeholder="예: 네이버 웹툰"></div>
      <div class="field"><label for="fu">주소</label><input id="fu" type="text" inputmode="url" autocapitalize="off" value="${h(f ? f.url : pre.url || '')}" placeholder="예: comic.naver.com" required></div>
      <div class="field"><label for="fg">그룹 (비워 두면 그룹 없음)</label><input id="fg" type="text" maxlength="12" list="gl" value="${h(f ? f.group : S.set.group || '')}" placeholder="예: 공부, 쇼핑"><datalist id="gl">${gs.map(g => `<option value="${h(g)}">`).join('')}</datalist></div>
      <div class="field"><span class="lab">아이콘</span><div class="emojis" id="em">${EMOJIS.map(x => `<button type="button" data-em="${h(x)}" class="${(f ? f.emoji : '') === x ? 'on' : ''}" aria-label="${x ? x : '사이트 아이콘'}">${x || '🌐'}</button>`).join('')}</div></div>
      <div class="row" style="margin-top:6px">
        ${f ? `<button type="button" class="btn ghost" data-act="favMove" data-v="-1" ${i <= 0 ? 'disabled' : ''} aria-label="앞으로">◀ 앞으로</button><button type="button" class="btn ghost" data-act="favMove" data-v="1" ${i >= S.favs.length - 1 ? 'disabled' : ''} aria-label="뒤로">뒤로 ▶</button>` : ''}
      </div>
      <div class="row" style="margin-top:10px">
        ${f ? `<button type="button" class="btn bad" data-act="favDel">삭제</button>` : `<button type="button" class="btn ghost" data-act="close">취소</button>`}
        <button class="btn pri sp" type="submit">저장</button>
      </div>
    </form>`, o => $('#fn', o).focus());
  favSheet.id = id || null;
  favSheet.emoji = f ? f.emoji : '';
}
let pendingFav = null;

function tabSheet(pre) {
  pre = pre || {};
  sheet(`<h2>새 탭 보관</h2>
    <form id="tf">
      <div class="field"><label for="tu">주소</label><input id="tu" type="text" inputmode="url" autocapitalize="off" value="${h(pre.url || '')}" placeholder="예: news.naver.com" required></div>
      <div class="field"><label for="tn">제목 (선택)</label><input id="tn" type="text" maxlength="80" value="${h(pre.title || '')}" placeholder="비워 두면 사이트 이름을 써요"></div>
      <div class="row"><button type="button" class="btn ghost" data-act="close">취소</button><button class="btn pri sp" type="submit">탭에 넣기</button></div>
    </form>`, o => $(pre.url ? '#tn' : '#tu', o).focus());
}

function sharedSheet(url, title) {
  sheet(`<h2>공유받은 페이지</h2>
    <div class="note" style="margin-bottom:14px">${siteIcon(url, title, '', true)}<span class="sp" style="overflow:hidden"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${h(title || hostOf(url))}</b><small class="mut" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${h(url)}</small></span></div>
    <div class="row" style="flex-direction:column;align-items:stretch;gap:8px">
      <button class="btn pri" data-act="shTab">${ic('tabs')}탭 보관함에 넣기</button>
      <button class="btn ghost" data-act="shFav">${ic('star')}즐겨찾기에 추가</button>
      <button class="btn ghost" data-act="shOpen">${ic('arrow')}지금 열기</button>
    </div>`);
  sharedSheet.data = { url, title };
}

// ---------- 동작 ----------
function addTab(url, title) {
  S.tabs.unshift({ id: uid(), url, title: (title || '').trim() || hostOf(url), t: Date.now() });
  save(); renderShell();
}

document.addEventListener('click', e => {
  // 링크(즐겨찾기·탭·기록·단어 앱)를 누르면 기록을 남기고 그대로 연다
  const a = e.target.closest('a[data-fav],a[data-tab],a[data-hist],a[data-rec]');
  if (a) {
    if (a.dataset.fav) {
      if (editing) { e.preventDefault(); return favSheet(a.dataset.fav); }
      const f = S.favs.find(x => x.id === a.dataset.fav); if (f) record({ url: f.url, title: f.name });
    } else if (a.dataset.tab) {
      const x = S.tabs.find(t => t.id === a.dataset.tab); if (x) record({ url: x.url, title: x.title });
    } else if (a.dataset.hist) {
      const x = S.hist[+a.dataset.hist]; if (x) record({ url: x.url, title: x.title, q: x.q, eng: x.eng });
    } else if (a.dataset.rec) record({ url: new URL(a.getAttribute('href'), location.href).href, title: a.dataset.rec });
    if (view === 'hist') setTimeout(() => { if (view === 'hist') $('#hrows').innerHTML = histRows(); }, 300);
    return;
  }
  if (e.target === $('#ovl')) return closeSheet();
  const em = e.target.closest('[data-em]');
  if (em) { favSheet.emoji = em.dataset.em; document.querySelectorAll('#em button').forEach(b => b.classList.toggle('on', b === em)); return; }
  const b = e.target.closest('[data-act]'); if (!b) return;
  const v = b.dataset.v, act = b.dataset.act;
  switch (act) {
    case 'nav': return nav(v);
    case 'close': return closeSheet();
    case 'pickEng': return pickEngine();
    case 'engSel': S.set.engine = v; save(); closeSheet(); render(); return toast(ENGINES[v].n + '(으)로 검색해요');
    case 'qeng': { const q = $('#q').value.trim(); if (q) run(q, v); else go(ENGINES[v].home, ENGINES[v].n); return; }
    case 'sq': case 'so': {
      const o = suggest.items && suggest.items[+b.dataset.i]; if (!o) return;
      if (act === 'sq') search(o.extra.q, o.extra.ek || S.set.engine); else go(o.url, o.title);
      $('#q').value = ''; return suggest('');
    }
    case 'edit': editing = !editing; return render();
    case 'grp': S.set.group = v; save(); return render();
    case 'addFav': return favSheet();
    case 'favMove': {
      const i = S.favs.findIndex(x => x.id === favSheet.id), j = i + +v;
      if (i < 0 || j < 0 || j >= S.favs.length) return;
      [S.favs[i], S.favs[j]] = [S.favs[j], S.favs[i]]; save(); render();
      return favSheet(favSheet.id);
    }
    case 'favDel': {
      const f = S.favs.find(x => x.id === favSheet.id);
      if (!f || !confirm(`‘${f.name}’ 즐겨찾기를 지울까요?`)) return;
      S.favs = S.favs.filter(x => x !== f); save(); closeSheet(); render(); return toast('지웠어요');
    }
    case 'addTab': return tabSheet();
    case 'closeTab': S.tabs = S.tabs.filter(x => x.id !== v); save(); return render();
    case 'closeAll': if (confirm(`탭 ${S.tabs.length}개를 모두 닫을까요?`)) { S.tabs = []; save(); render(); } return;
    case 'delHist': S.hist.splice(+v, 1); save(); $('#hrows').innerHTML = histRows(); return;
    case 'clearHist': if (confirm('방문 기록을 모두 지울까요?')) { S.hist = []; save(); render(); toast('기록을 지웠어요'); } return;
    case 'histOn': S.set.hist = true; save(); return render();
    case 'setv': S.set[b.dataset.k] = b.dataset.k === 'fs' ? +v : v; save(); applyTheme(); return render();
    case 'shTab': { const d = sharedSheet.data; addTab(d.url, d.title); closeSheet(); toast('탭 보관함에 넣었어요'); return nav('tabs'); }
    case 'shFav': { const d = sharedSheet.data; pendingFav = { url: d.url, name: (d.title || hostOf(d.url)).slice(0, 24) }; return favSheet(); }
    case 'shOpen': { const d = sharedSheet.data; closeSheet(); return go(d.url, d.title); }
    case 'export': return exportData();
    case 'import': return $('#imp').click();
    case 'reset':
      if (confirm('즐겨찾기·탭·기록·설정을 모두 지우고 처음 상태로 돌릴까요?')) { S = defaults(); save(); applyTheme(); editing = false; render(); toast('처음 상태로 돌렸어요'); }
      return;
  }
});

document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'sf') { const q = $('#q'); run(q.value); q.value = ''; suggest(''); q.blur(); return; }
  if (f.id === 'ff') {
    const name = $('#fn').value.trim(), url = safeUrl($('#fu').value), group = $('#fg').value.trim();
    if (!url) return toast('주소를 확인해 주세요 (http:// 또는 https:// 주소만 돼요)');
    const data = { name: name || hostOf(url), url, group, emoji: favSheet.emoji || '' };
    const cur = S.favs.find(x => x.id === favSheet.id);
    if (cur) Object.assign(cur, data); else S.favs.push(Object.assign({ id: uid() }, data));
    if (!cur && S.set.group && group !== S.set.group) S.set.group = '';
    save(); closeSheet(); if (view !== 'home') view = 'home'; render(); return toast(cur ? '고쳤어요' : '즐겨찾기에 추가했어요');
  }
  if (f.id === 'tf') {
    const url = safeUrl($('#tu').value);
    if (!url) return toast('주소를 확인해 주세요');
    addTab(url, $('#tn').value); closeSheet(); toast('탭 보관함에 넣었어요');
    return view === 'tabs' ? render() : nav('tabs');
  }
});

document.addEventListener('input', e => {
  if (e.target.id === 'q') return suggest(e.target.value);
  if (e.target.id === 'hf') { histFilter = e.target.value; $('#hrows').innerHTML = histRows(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.classList.contains('sw') && t.dataset.k) { S.set[t.dataset.k] = t.checked; save(); applyTheme(); if (t.dataset.k !== 'hist') render(); return; }
  if (t.id === 'imp' && t.files && t.files[0]) importData(t.files[0]);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#ovl').classList.contains('hide')) return closeSheet();
  if (e.key === '/' && view === 'home' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $('#q').focus(); }
});

// ---------- 백업 ----------
function exportData() {
  const blob = new Blob([JSON.stringify({ app: 'myweb', v: 1, at: new Date().toISOString(), favs: S.favs, tabs: S.tabs, set: S.set }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `내브라우저-백업-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('백업 파일을 저장했어요');
}
function importData(file) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d || d.app !== 'myweb' || !Array.isArray(d.favs)) throw 0;
      const clean = (arr, fn) => (Array.isArray(arr) ? arr : []).map(fn).filter(Boolean);
      const favs = clean(d.favs, f => { const url = safeUrl(f && f.url); return url && { id: String(f.id || uid()), name: String(f.name || hostOf(url)).slice(0, 24), url, group: String(f.group || '').slice(0, 12), emoji: String(f.emoji || '').slice(0, 4) }; });
      const tabs = clean(d.tabs, x => { const url = safeUrl(x && x.url); return url && { id: String(x.id || uid()), url, title: String(x.title || hostOf(url)).slice(0, 200), t: +x.t || Date.now() }; });
      if (!confirm(`즐겨찾기 ${favs.length}개, 탭 ${tabs.length}개로 바꿀까요? 지금 있는 즐겨찾기와 탭은 사라져요.`)) return;
      S.favs = favs; S.tabs = tabs;
      if (d.set && typeof d.set === 'object') { const ds = defaults().set; Object.keys(ds).forEach(k => { if (typeof d.set[k] === typeof ds[k]) S.set[k] = d.set[k]; }); }
      save(); applyTheme(); render(); toast('백업을 가져왔어요');
    } catch (e) { toast('백업 파일을 읽지 못했어요'); }
  };
  r.readAsText(file);
}

// ---------- 시작 ----------
applyTheme();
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
