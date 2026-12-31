'use strict';
/* ===== 아이콘 ===== */
const P = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  book: '<path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h11"/>',
  check: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  check2: '<path d="M4 12l5 5L20 6"/>',
  head: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  vol: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  play: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',
  next: '<path d="M5 4l10 8-10 8zM19 5v14"/>', prev: '<path d="M19 20L9 12l10-8zM5 19V5"/>',
  back: '<path d="M15 18l-6-6 6-6"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  cards: '<rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  bolt: '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>',
  match: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><path d="M13 7h8M3 17h8"/>',
  type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  save: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  layers: '<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>',
  shuffle: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  fire: '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8a7 7 0 0 0 7 7z"/>',
  ear: '<path d="M6 8.5a6 6 0 1 1 12 0c0 6-6 6-6 11a3 3 0 0 1-6 0"/><path d="M9 9a3 3 0 0 1 6 0"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'
};
const ic = (n, c = 'i') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

/* ===== 개선 아이디어 ===== */
const IDEAS = []; const IDEA_G = [];
IDEA_DATA.trim().split('\n').forEach(l => {
  l = l.trim(); if (!l) return;
  if (l[0] === '#') { IDEA_G.push(l.slice(1).trim()); return; }
  const m = l.match(/^([✓★]*)(새|개선|빼기)\s+(.*)$/);
  if (m) IDEAS.push({ g: IDEA_G.length - 1, done: m[1].includes('✓'), rec: m[1].includes('★'), k: m[2], t: m[3] });
});
/* ===== 화면 상태 ===== */
const V = { ideaF: 'all', tab: 'home', scr: 'home', scopeOpen: false, list: { q: '', pos: '', sort: 'num', hideEn: false, hideKo: false, shown: new Set() }, noteSort: 'cnt', review: false, onb: 0 };
let T = null, C = null, L = null, M = null, R = null;
const TM = { q: null, n: null, sp: null, card: [], match: null, mini: null };
const main = $('#main');
const TABS = [['home', '홈', 'home'], ['study', '학습', 'book'], ['test', '시험', 'check'], ['listen', '듣기', 'head'], ['more', '더보기', 'grid']];
const FOCUS = new Set(['card', 'quiz', 'player', 'match']);
const TITLES = { list: '단어 목록', stats: '통계', note: '오답노트', fav: '즐겨찾기', memo: '메모한 단어', badges: '업적', settings: '설정', backup: '백업 · 복원', help: '사용법', feats: '기능 200가지', ideas: '개선 아이디어 200', about: '앱 정보', confuse: '헷갈리는 단어', result: '시험 결과', card: '플래시카드', quiz: '시험', player: '듣기', match: '짝 맞추기' };
const DIRL = { ek: '영어→뜻', ke: '뜻→영어', mix: '방향 섞기' };
const FMTL = { mc: '4지선다', input: '직접 입력', ox: 'O/X', listen: '듣기', spell: '철자 빈칸', tiles: '철자 배열', mix: '형식 섞기', conf: '헷갈리는 단어', mcox: '서바이벌' };
const CHEER = ['오늘도 한 단어씩, 꾸준함이 이겨요.', '이동 시간 10분이면 단어 20개!', '틀린 단어가 곧 내 단어가 돼요.', '어제의 나보다 한 단어 더.', '듣기만 해도 머리에 남아요. 귀로 복습해요.', '복습 예정 단어부터 처리하면 효율 최고!', '짧게 자주가 길게 한 번보다 좋아요.', '헷갈리는 단어는 짝으로 외우면 쉬워요.', '별표 단어만 모아 다시 보기!', '오늘의 목표, 충분히 할 수 있어요.'];

/* ===== 공통 조각 ===== */
const mHTML = w => w.groups.map(g => `<span class="g">${g.pos ? `<span class="pos pos-${g.pos}">${g.pos}</span>` : ''}${g.senses.map((s, i) => `<span class="s">${g.senses.length > 1 ? `<span class="n">${CIRC[i]}</span>` : ''}${esc(s)} </span>`).join('')}</span>`).join('');
const starBtn = w => `<button class="ib star ${ws0(w).f ? 'on' : ''}" data-a="star" data-x="${w.id}" aria-label="즐겨찾기" aria-pressed="${!!ws0(w).f}">${ic('star')}</button>`;
const sayBtn = w => `<button class="ib" data-a="say" data-x="${w.id}" aria-label="발음 듣기">${ic('vol')}</button>`;
const infoBtn = w => `<button class="ib" data-a="word" data-x="${w.id}" aria-label="단어 자세히">${ic('info')}</button>`;
const stBadge = w => { const s = status(w); return `<span class="st st-${s}">${STL[s]}</span>`; };
function getK(path) { const [a, b] = path.split('.'); return S[a][b]; }
function segBtns(key, opts, cur = getK(key)) {
  return `<div class="seg" role="group">${opts.map(([v, l]) => `<button type="button" data-a="seg" data-k="${key}" data-x="${v}" ${typeof v === 'number' ? 'data-n="1"' : ''} class="${String(v) === String(cur) ? 'on' : ''}" aria-pressed="${String(v) === String(cur)}">${l}</button>`).join('')}</div>`;
}
const field = (label, inner) => `<div class="field"><span class="lab">${label}</span>${inner}</div>`;
const tog = (key, label, sub = '') => `<label class="tog"><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" class="sw" data-k="${key}" ${getK(key) ? 'checked' : ''}></label>`;
const doneTag = k => { const n = doneN(k); return n ? `<span class="tag done">${ic('check2', 'i')} 오늘 ${n}번</span>` : ''; };
const modeBtn = (act, icon, title, desc, x = '', blue = false, dk = act) => `<button class="mode" data-a="${act}" ${x !== '' ? `data-x="${x}"` : ''}><span class="ic ${blue ? 'b' : ''}">${ic(icon)}</span><div><h3>${title}${doneTag(dk)}</h3><p>${desc}</p></div></button>`;
const sec = (t, r = '') => `<div class="sec"><h2>${t}</h2>${r ? `<span class="mut sm">${r}</span>` : ''}</div>`;
const empty = m => `<div class="card" style="text-align:center;padding:28px 16px"><p class="mut">${m}</p></div>`;

function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400); }
function flash(msg, kind) { const f = $('#flash'); f.textContent = msg; f.className = 'on ' + kind; clearTimeout(flash.t); flash.t = setTimeout(() => f.className = kind, 450); }
function speakBtn(t, p) { $$('.speaking').forEach(b => b.classList.remove('speaking')); if (!Speech.available()) toast('음성을 쓸 수 없어요. 설정 → 음성 엔진을 확인하세요.'); if (t) { t.classList.add('speaking'); Promise.resolve(p).finally(() => t.classList.remove('speaking')); } }
function confetti() {
  if (S.set.calm || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const fx = $('#fx'), cols = ['#ffe14d', '#2348e6', '#d1291c', '#0f7a57', '#ff8a00'];
  fx.innerHTML = Array.from({ length: 70 }, () => `<i style="left:${rnd(100)}%;background:${pick(cols)};animation-delay:${Math.random() * .5}s;transform:rotate(${rnd(360)}deg)"></i>`).join('');
  clearTimeout(confetti.t); confetti.t = setTimeout(() => fx.innerHTML = '', 2600);
}
function applySettings() {
  const b = document.body;
  b.classList.toggle('t-dark', S.set.theme === 'dark'); b.classList.toggle('t-light', S.set.theme === 'light');
  document.documentElement.style.setProperty('--fs', S.set.fs);
  b.classList.toggle('mlines', !!S.set.mlines); b.classList.toggle('calm', !!S.set.calm);
}

/* ===== 오버레이 ===== */
const ovl = $('#ovl');
function sheet(html, center = false) { ovl.className = center ? 'c' : ''; ovl.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`; ovl.classList.remove('hide'); }
function closeOvl() {
  if (ovl.classList.contains('hide')) return;
  ovl.classList.add('hide'); ovl.innerHTML = '';
  if (V.askRes) { const r = V.askRes; V.askRes = null; r(V.askInput ? null : false); }
  if (V.sheetDirty && ['note', 'fav', 'memo', 'list', 'stats', 'confuse', 'result'].includes(V.scr)) rerender();
  V.sheetDirty = false;
}
ovl.addEventListener('click', e => { if (e.target === ovl) closeOvl(); });
function ask(msg, o = {}) {
  return new Promise(res => {
    const hasIn = o.input !== undefined;
    sheet(`<h2 style="margin-bottom:8px">${esc(msg)}</h2>${o.sub ? `<p class="mut sm">${esc(o.sub)}</p>` : ''}${hasIn ? `<input type="text" id="askIn" value="${esc(o.input)}" aria-label="이름" style="margin-top:10px">` : ''}
    <div class="grid2" style="margin-top:16px"><button class="btn" id="askNo">${o.cancel || '취소'}</button><button class="btn ${o.danger ? 'bad' : 'pri'}" id="askYes">${o.ok || '확인'}</button></div>`, true);
    V.askRes = res; V.askInput = hasIn;
    $('#askYes').onclick = () => { const v = hasIn ? $('#askIn').value.trim() : true; V.askRes = null; closeOvl(); res(v); };
    $('#askNo').onclick = () => { V.askRes = null; closeOvl(); res(hasIn ? null : false); };
    if (hasIn) setTimeout(() => $('#askIn')?.select(), 50);
  });
}

/* ===== 이동 / 렌더 ===== */
function cleanup(next) {
  clearTimeout(TM.q); clearTimeout(TM.n); TM.card.forEach(clearTimeout); TM.card = []; clearTimeout(TM.mini);
  if (V.scr === 'quiz' && next !== 'quiz') { clearInterval(TM.sp); }
  if (V.scr === 'player' && next !== 'player' && L) { L.playing = false; L.run++; AP.stop(); }
  if (V.scr === 'match' && next !== 'match') clearInterval(TM.match);
  Speech.stop();
  if (!FOCUS.has(next)) Wake.off();
}
function go(scr, opt = {}) {
  cleanup(scr);
  V.scr = scr;
  if (TABS.some(t => t[0] === scr)) { V.tab = scr; try { if (location.hash !== '#' + scr) history.replaceState(null, '', '#' + scr); } catch (e) { } }
  render(); if (!opt.keep) scrollTo(0, 0);
}
function render() {
  const f = SCR[V.scr] || SCR.home;
  document.body.classList.toggle('focus', FOCUS.has(V.scr));
  main.innerHTML = f();
  renderTop(); renderTabs();
  AFTER[V.scr]?.();
}
function rerender() { const y = scrollY; render(); scrollTo(0, y); }
function renderTop() {
  const isTab = TABS.some(t => t[0] === V.scr);
  const lv = levelInfo(), st = streak();
  const sync = Cloud.state === 'on' ? '<span class="dot on" title="동기화됨"></span>' : '';
  $('#top').innerHTML = isTab
    ? `<button class="logo" data-a="gotab" data-x="home" aria-label="홈으로"><i>VOCA</i> 차에서 단어</button><span class="chip" title="연속 학습일">${ic('fire', 'i')}${st}일</span><span class="chip" title="레벨">Lv.${lv.lv}${sync}</span>`
    : `<button class="ib" data-a="back" aria-label="뒤로">${ic('back')}</button><h3 style="flex:1">${TITLES[V.scr] || ''}</h3>${V.scr === 'quiz' && T ? `<span class="chip">${esc(FMTL[T.cfg.fmt] || '')}</span>` : ''}`;
}
function renderTabs() {
  $('#tabs').innerHTML = TABS.map(([k, l, i]) => `<button data-a="gotab" data-x="${k}" class="${V.tab === k && TABS.some(t => t[0] === V.scr) ? 'on' : ''}" aria-label="${l}">${ic(i)}<span>${l}</span></button>`).join('');
}

/* ===== 범위 카드 ===== */
function scopeCard() {
  const sc = S.scope, n = scopeList().length;
  const days = sc.mode === 'day'
    ? `<div class="seg dgsel">${DAY_GROUPS.map(([a, b]) => { const ds = DAYS.filter(d => d >= a && d <= b), all = ds.every(d => sc.days.includes(d)); return `<button data-a="dayg" data-x="${a}-${b}" class="${all ? 'on' : ''}" aria-pressed="${all}">${pad(a)}–${pad(b)}</button>`; }).join('')}</div>
      ${DAY_GROUPS.map(([a, b]) => `<p class="dgh">DAY ${pad(a)}–${pad(b)}</p><div class="days">${DAYS.filter(d => d >= a && d <= b).map(d => { const dw = dayWords(d), m = dw.filter(w => status(w) === 'master').length; return `<button data-a="day" data-x="${d}" class="${sc.days.includes(d) ? 'on' : ''}" aria-pressed="${sc.days.includes(d)}">DAY ${pad(d)}<small>${m}/${dw.length}</small></button>`; }).join('')}</div>`).join('')}
      <div class="row" style="margin-top:8px"><button class="btn ghost" data-a="dayall">전체 선택</button><button class="btn ghost" data-a="daynone">선택 해제</button></div>`
    : `<div class="grid2"><div class="field"><label for="sfrom">시작 번호</label><input id="sfrom" type="number" inputmode="numeric" min="${NMIN}" max="${NMAX}" value="${sc.from}" data-k="scope.from" data-num="1"></div><div class="field"><label for="sto">끝 번호</label><input id="sto" type="number" inputmode="numeric" min="${NMIN}" max="${NMAX}" value="${sc.to}" data-k="scope.to" data-num="1"></div></div><p class="note">${W[0].id} ~ ${W[W.length - 1].id} 사이 번호를 넣으세요.</p>`;
  return `<details class="scope" id="scope" ${V.scopeOpen ? 'open' : ''}><summary>${ic('target')}<span class="lbl">${esc(scopeLabel())}</span><span class="cnt">${n}단어</span></summary>
  ${field('범위 고르는 방법', segBtns('scope.mode', [['day', 'DAY 선택'], ['range', '번호 범위']]))}
  ${days}
  <div style="margin-top:14px">${field('단어 필터', segBtns('scope.filter', Object.entries(FILTL)))}</div>
  <div class="row"><button class="btn ghost" data-a="presetSave">${ic('save')} 이 범위 저장</button></div>
  ${S.presets.length ? `<div class="row" style="margin-top:10px">${S.presets.map((p, i) => `<span class="chip" style="padding:0 4px 0 12px"><button style="background:none;border:0;font-weight:800;min-height:40px" data-a="presetLoad" data-x="${i}">${esc(p.name)}</button><button class="ib" style="width:36px;height:36px" data-a="presetDel" data-x="${i}" aria-label="${esc(p.name)} 삭제">${ic('x')}</button></span>`).join('')}</div>` : ''}
  </details>`;
}

/* ===== 화면들 ===== */
const SCR = {}, AFTER = {};

function recommend() {
  const due = W.filter(isDue).sort((a, b) => ws0(a).d - ws0(b).d).slice(0, 30);
  const base = scopeBase().filter(w => status(w) === 'new');
  const rest = W.filter(w => status(w) === 'new' && !base.includes(w));
  const nw = [...base, ...rest].slice(0, S.set.newPer);
  return { due: due.length, nw: nw.length, words: [...due, ...nw] };
}

SCR.home = () => {
  const t = today(), act = actOf(S.log[dkey(t)]), goal = S.set.goal, pct = Math.min(1, act / goal);
  const dw = W[(t * 7) % W.length];
  const due = W.filter(isDue).length, notes = W.filter(w => ws0(w).n).length, favs = W.filter(w => ws0(w).f).length;
  const st = streak(), lv = levelInfo(), rec = recommend();
  const circ = 2 * Math.PI * 40;
  const heat = [];
  const start = t - 34 - ((new Date().getDay() + 6) % 7 > 6 ? 0 : 0);
  for (let n = start; n <= t; n++) { const a = actOf(S.log[dkey(n)]); const lvl = !a ? '' : a < 15 ? 'l1' : a < 40 ? 'l2' : 'l3'; heat.push(`<i class="${lvl} ${n === t ? 'td' : ''}" title="${dkey(n)} · ${a}"></i>`); }
  return `
  ${resumeBox(['card', 'quiz', 'listen'])}
  <section class="hero" aria-label="오늘의 단어">
    <div class="row nw"><span class="k">오늘의 단어 · No.${dw.id} · DAY ${pad(dw.day)}</span><span class="sp"></span>${sayBtn(dw)}${infoBtn(dw)}</div>
    <div class="w">${esc(dw.en)}</div><div class="m mean">${mHTML(dw)}</div>
  </section>
  <div class="card ring" style="margin-top:12px">
    <svg viewBox="0 0 100 100" role="img" aria-label="오늘 목표 ${Math.round(pct * 100)}%"><circle cx="50" cy="50" r="40" fill="none" stroke="var(--card2)" stroke-width="12"/><circle cx="50" cy="50" r="40" fill="none" stroke="${pct >= 1 ? 'var(--ok)' : 'var(--blue)'}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${circ * pct} ${circ}" transform="rotate(-90 50 50)"/><text x="50" y="56" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">${Math.round(pct * 100)}%</text></svg>
    <div class="t"><b>${act} / ${goal}</b>오늘 학습량 <span class="mut sm">(문제+카드+듣기)</span><p class="mut sm" style="margin-top:4px">${pct >= 1 ? '오늘 목표 달성! 대단해요.' : esc(CHEER[t % CHEER.length])}</p></div>
  </div>
  <div class="grid3" style="margin-top:10px">
    <button class="tile" data-a="go" data-x="stats"><b>${st}일</b><span>연속 학습</span></button>
    <button class="tile" data-a="go" data-x="badges"><b>Lv.${lv.lv}</b><span>다음 레벨까지 ${lv.need}XP</span><div class="bar" style="margin-top:6px;height:6px"><i style="width:${lv.pct * 100}%;background:var(--blue)"></i></div></button>
    <button class="tile" data-a="dueReview"><b>${due}</b><span>오늘 복습</span></button>
  </div>
  ${sec('바로 시작')}
  <div class="stack">
    ${S.last ? modeBtn('continue', 'play', '이어서 하기', esc(S.last.label), '', true) : ''}
    ${modeBtn('recommend', 'target', '오늘의 추천 학습', `복습 ${rec.due}개 + 새 단어 ${rec.nw}개 → 카드로 보고 미니 테스트`)}
    ${modeBtn('gotab', 'head', '차에서 듣기', '영어 → 뜻을 자동으로 읽어 줘요. 화면 안 봐도 OK', 'listen', true, 'startListen')}
    ${modeBtn('quick10', 'bolt', '빠른 10문제', esc(scopeLabel()) + '에서 무작위 4지선다')}
  </div>
  <div class="grid3" style="margin-top:10px">
    <button class="tile" data-a="go" data-x="note"><b>${notes}</b><span>오답노트</span></button>
    <button class="tile" data-a="go" data-x="fav"><b>${favs}</b><span>즐겨찾기</span></button>
    <button class="tile" data-a="go" data-x="test"><b>${S.tests.length}</b><span>본 시험</span></button>
  </div>
  ${sec('DAY별 암기율', '눌러서 바로 학습')}
  <div class="card">${dayBlock()}
    <div class="legend" style="margin-top:8px"><span style="--c:var(--ok)">암기 완료</span><span style="--c:var(--blue)">복습</span><span style="--c:var(--bad)">학습 중</span></div></div>
  ${sec('최근 5주', '진할수록 많이 공부한 날')}
  <div class="card"><div class="heat">${heat.join('')}</div></div>`;
};
function dayRow(d) {
  const dw = dayWords(d), N = dw.length || 1, c = { master: 0, review: 0, learn: 0 };
  dw.forEach(w => { const s = status(w); if (c[s] !== undefined) c[s]++; });
  return `<button class="brow" style="width:100%;background:none;border:0;padding:4px 0;text-align:start" data-a="dayStudy" data-x="${d}"><span class="b">DAY ${pad(d)}</span><span class="bar"><i style="width:${c.master / N * 100}%;background:var(--ok)"></i><i style="width:${c.review / N * 100}%;background:var(--blue)"></i><i style="width:${c.learn / N * 100}%;background:var(--bad)"></i></span><b>${Math.round(c.master / N * 100)}%</b></button>`;
}
// DAY 묶음별로 접었다 펼 수 있는 암기율 목록 (지금 범위가 들어 있는 묶음만 펼침)
function dayBlock() {
  const cur = (S.scope.mode === 'day' && S.scope.days[0]) || (MAP[String(S.scope.from).padStart(4, '0')] || W[0]).day;
  return DAY_GROUPS.map(([a, b]) => {
    const ws = W.filter(w => w.day >= a && w.day <= b), m = ws.filter(w => status(w) === 'master').length, st = ws.filter(w => status(w) !== 'new').length;
    return `<details class="dgrp" ${cur >= a && cur <= b ? 'open' : ''}><summary><b>DAY ${pad(a)}–${pad(b)}</b><span class="sp"></span><span class="mut sm">학습 ${st} · 암기 ${m} / ${ws.length}</span></summary>${DAYS.filter(d => d >= a && d <= b).map(dayRow).join('')}</details>`;
  }).join('');
}

SCR.study = () => `${resumeBox(['card'])}${scopeCard()}
  <div class="stack">
    ${modeBtn('startCards', 'cards', '플래시카드', '탭해서 뒤집고, 오른쪽으로 밀면 알아요 · 왼쪽은 몰라요', '', true)}
    ${modeBtn('go', 'list', '단어 목록', '영어·뜻 가리기, 검색, 품사·정렬', 'list', false, '_')}
    ${modeBtn('recommend', 'target', '오늘의 추천 학습', '복습할 단어 + 새 단어를 자동으로 골라 줘요')}
    ${modeBtn('go', 'layers', '헷갈리는 단어 모음', `former/latter, extend/extent 같은 ${CONF.length}묶음`, 'confuse', false, '_')}
  </div>
  ${sec('카드 설정')}
  <div class="card">
    ${field('카드 앞면', segBtns('ccfg.front', [['en', '영어'], ['ko', '뜻'], ['mix', '랜덤']]))}
    ${field('순서', segBtns('ccfg.order', [['rand', '무작위'], ['seq', '번호순']]))}
    ${field('자동 넘김', segBtns('ccfg.auto', [[0, '끔'], [3, '3초'], [5, '5초'], [8, '8초']]))}
    ${tog('set.cardSpeak', '카드 자동 발음', '영어 면이 보일 때 읽어 줘요')}
    ${tog('ccfg.after', '끝나면 미니 테스트 자동 시작', '본 단어로 10문제')}
  </div>`;

/* ----- 플래시카드 ----- */
function startCards(words, label, opt = {}) {
  if (!words.length) { toast('이 범위에 단어가 없어요. 범위나 필터를 바꿔 보세요.'); return; }
  let ids = words.map(w => w.id);
  ids = S.ccfg.order === 'seq' && !opt.keepOrder ? ids.sort() : shuffle(ids);
  C = { ids, n0: ids.length, i: 0, know: [], dont: [], hist: [], rq: {}, fr: {}, flip: false, label: label || scopeLabel(), spoke: -1, noAuto: false };
  if (!opt.noLast) S.last = { kind: 'card', label: '카드 · ' + (label || scopeLabel()), scope: JSON.parse(JSON.stringify(S.scope)) };
  save(); go('card');
}
const cardFront = () => C.fr[C.i] || (C.fr[C.i] = S.ccfg.front === 'mix' ? pick(['en', 'ko']) : S.ccfg.front);
SCR.card = () => {
  if (!C) return SCR.home();
  if (C.i >= C.ids.length) return cardSummary();
  const w = MAP[C.ids[C.i]], fr = cardFront();
  const enFace = `<div class="big">${esc(w.en)}</div><div class="mut sm">No.${w.id} · DAY ${pad(w.day)}</div>`;
  const koFace = `<div class="mean">${mHTML(w)}</div>`;
  return `<div class="qtop"><div class="prog"><i style="width:${C.i / C.ids.length * 100}%"></i></div><span class="cnt">${C.i + 1} / ${C.ids.length}</span></div>
  <div class="fc-wrap" id="fcw" style="position:relative">
    <span class="swipe-hint l" id="hl">몰라요</span><span class="swipe-hint r" id="hr">알아요</span>
    <div class="fc ${C.flip ? 'flip' : ''}" id="fc" data-a="flip" role="button" tabindex="0" aria-label="카드 뒤집기">
      <div class="face front"><span class="tl">${fr === 'en' ? '영어' : '뜻'}</span><div class="tr">${starBtn(w)}${sayBtn(w)}</div>${fr === 'en' ? enFace : koFace}</div>
      <div class="face back"><span class="tl">${fr === 'en' ? '뜻' : '영어'}</span><div class="tr">${starBtn(w)}${sayBtn(w)}</div>${fr === 'en' ? koFace + `<div style="font-weight:800;margin-top:6px">${esc(w.en)}</div>` : enFace + `<div class="mean sm" style="margin-top:6px">${mHTML(w)}</div>`}</div>
    </div>
  </div>
  <div class="grid2"><button class="btn big bad" data-a="cmark" data-x="0">${ic('x')} 몰라요</button><button class="btn big ok" data-a="cmark" data-x="1">${ic('check2')} 알아요</button></div>
  <div class="row" style="margin-top:10px"><button class="btn ghost" data-a="cundo" ${C.hist.length ? '' : 'disabled'}>${ic('undo')} 되돌리기</button>${infoBtn(w)}<span class="sp"></span><span class="mut sm">탭: 뒤집기 · 밀기: 판정</span></div>`;
};
function cardSummary() {
  const dont = [...new Set(C.dont)], know = [...new Set(C.know)].filter(id => !dont.includes(id));
  const auto = S.ccfg.after && !C.noAuto && !C.miniDone && C.n0 >= 2;
  return `<div class="score"><div class="g">${know.length}</div><div><div class="n">알아요 ${know.length} · 몰라요 ${dont.length}</div><div>${esc(C.label)} · ${C.n0}장${C.autoN ? ` · 자동 넘김 ${C.autoN}장` : ''}</div></div></div>
  ${auto ? `<div class="card" style="margin-top:12px;display:flex;align-items:center;gap:10px"><span style="flex:1">잠시 후 미니 테스트가 시작돼요…</span><button class="btn ghost" data-a="miniCancel">취소</button></div>` : ''}
  <div class="stack" style="margin-top:14px">
    <button class="btn pri big" data-a="mini">${ic('check')} 미니 테스트 (${Math.min(10, C.n0)}문제)</button>
    <button class="btn big" data-a="cardsDont" ${dont.length ? '' : 'disabled'}>${ic('cards')} 몰라요 ${dont.length}개만 다시 보기</button>
    <button class="btn" data-a="startCardsAgain">${ic('shuffle')} 같은 카드 처음부터</button>
  </div>
  ${dont.length ? sec('몰라요 단어') + `<div class="wl">${dont.map(id => wordRow(MAP[id])).join('')}</div>` : ''}`;
}
AFTER.card = () => {
  if (!C) return;
  saveCSess();
  if (C.i >= C.ids.length) {
    clearTimeout(TM.mini);
    if (S.ccfg.after && !C.noAuto && !C.miniDone && C.n0 >= 2) TM.mini = setTimeout(() => { if (V.scr === 'card' && C && !C.noAuto) startMini(); }, 2200);
    return;
  }
  Wake.on();
  const w = MAP[C.ids[C.i]], fr = cardFront();
  if (S.set.cardSpeak && C.spoke !== C.i && fr === 'en') { C.spoke = C.i; sayEn(w); }
  // 스와이프
  const wrap = $('#fcw'); let x0 = null, y0 = 0, dx = 0, moved = false;
  wrap.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; x0 = e.clientX; y0 = e.clientY; dx = 0; moved = false; });
  wrap.addEventListener('pointermove', e => {
    if (x0 === null) return; dx = e.clientX - x0;
    if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) { moved = true; wrap.style.transform = `translateX(${dx}px) rotate(${dx / 25}deg)`; $('#hl').style.opacity = dx < 0 ? Math.min(1, -dx / 90) : 0; $('#hr').style.opacity = dx > 0 ? Math.min(1, dx / 90) : 0; }
  });
  const end = () => {
    if (x0 === null) return; x0 = null;
    if (moved) { V.noClick = Date.now(); if (Math.abs(dx) > 85) { cmark(dx > 0); return; } }
    wrap.style.transform = ''; $('#hl').style.opacity = 0; $('#hr').style.opacity = 0;
  };
  wrap.addEventListener('pointerup', end); wrap.addEventListener('pointercancel', end); wrap.addEventListener('pointerleave', end);
  if (S.ccfg.auto > 0) {
    const ms = S.ccfg.auto * 1000;
    if (!C.flip) TM.card.push(setTimeout(() => flipCard(), ms));
    TM.card.push(setTimeout(() => {
      if (V.scr !== 'card' || !C || C.i >= C.ids.length) return;
      const w2 = MAP[C.ids[C.i]], prev = S.w[w2.id] ? { ...S.w[w2.id] } : null, s = ws(w2);
      s.s++; s.l = today(); tlog().cards++;
      C.hist.push({ i: C.i, id: w2.id, prev, auto: true }); C.autoN = (C.autoN || 0) + 1;
      C.i++; C.flip = false; save(); render();
    }, C.flip ? ms : ms * 2));
  }
};
function flipCard() {
  if (!C || C.i >= C.ids.length) return;
  C.flip = !C.flip; $('#fc')?.classList.toggle('flip', C.flip);
  const w = MAP[C.ids[C.i]];
  if (C.flip && S.set.cardSpeak && cardFront() === 'ko') sayEn(w);
}
function cmark(know) {
  if (!C || C.i >= C.ids.length) return;
  TM.card.forEach(clearTimeout); TM.card = [];
  const id = C.ids[C.i], w = MAP[id];
  const prev = S.w[id] ? { ...S.w[id] } : null;
  cardMark(w, know);
  let rq = false;
  if (!know && (C.rq[id] || 0) < 2) { C.rq[id] = (C.rq[id] || 0) + 1; C.ids.push(id); rq = true; }
  C.hist.push({ i: C.i, id, know, prev, rq });
  (know ? C.know : C.dont).push(id);
  C.i++; C.flip = false; save(); vib(know ? 10 : [20, 40, 20]); flash(know ? '알아요' : '몰라요', know ? 'ok' : 'bad');
  if (tlog().cards % 10 === 0) checkBadges();
  render();
}
function cundo() {
  if (!C || !C.hist.length) return;
  TM.card.forEach(clearTimeout); TM.card = [];
  const h = C.hist.pop();
  if (h.prev) S.w[h.id] = h.prev; else delete S.w[h.id];
  const L0 = tlog(); L0.cards = Math.max(0, L0.cards - 1);
  if (h.rq) { const k = C.ids.lastIndexOf(h.id); if (k > h.i) C.ids.splice(k, 1); C.rq[h.id]--; }
  if (h.auto) C.autoN--; else { const arr = h.know ? C.know : C.dont; const k2 = arr.lastIndexOf(h.id); if (k2 >= 0) arr.splice(k2, 1); }
  C.i = h.i; C.flip = false; C.spoke = -1; save(); render();
}
function startMini() {
  clearTimeout(TM.mini);
  if (!C) return; C.miniDone = true;
  const ws = [...new Set(C.ids)].map(id => MAP[id]);
  startQuiz(ws, { dir: 'ek', fmt: 'mc', num: 10, order: 'rand', time: 0 }, '미니 테스트 · ' + C.label, 'quiz', { noLast: true });
}

/* ----- 단어 목록 ----- */
function wordRow(w, extra = '') {
  const s = ws0(w), ls = V.list;
  const hideEn = V.scr === 'list' && ls.hideEn && !ls.shown.has(w.id + 'e');
  const hideKo = V.scr === 'list' && ls.hideKo && !ls.shown.has(w.id + 'k');
  return `<div class="wr"><span class="no">${w.id}</span>
  <button class="en" data-a="${hideEn ? 'reveal' : 'say'}" data-x="${w.id}" data-r="e"><span class="${hideEn ? 'mask' : ''}">${esc(w.en)}</span>${hideEn ? '' : ic('vol', 'i')}</button>
  <div class="acts">${starBtn(w)}${infoBtn(w)}</div>
  <div class="ko"><div class="mean ${hideKo ? 'mask' : ''}" ${hideKo ? `data-a="reveal" data-x="${w.id}" data-r="k" role="button" tabindex="0" aria-label="뜻 보기"` : ''}>${mHTML(w)}</div>
  <div class="row" style="gap:6px;margin-top:4px">${stBadge(w)}${s.m ? `<span class="tag">${ic('edit', 'i')} 메모</span>` : ''}${s.n ? `<span class="tag" style="color:var(--bad)">오답 ${s.x}회</span>` : ''}${extra}</div></div></div>`;
}
function listWords() {
  const ls = V.list; let a = scopeList();
  if (ls.q) { const q = ls.q.trim().toLowerCase(), nq = norm(q); a = a.filter(w => w.en.includes(q) || w.ko.includes(ls.q.trim()) || (nq && norm(w.ko).includes(nq))); }
  if (ls.pos) a = a.filter(w => w.pos.includes(ls.pos));
  const so = { num: (x, y) => x.n - y.n, abc: (x, y) => x.en.localeCompare(y.en), wrong: (x, y) => ws0(y).x - ws0(x).x || x.n - y.n, weak: (x, y) => ws0(x).b - ws0(y).b || x.n - y.n }[ls.sort];
  return [...a].sort(so);
}
function listBody() {
  const a = listWords();
  return `<p class="mut sm" style="margin:6px 0">${a.length}개 단어</p>` + (a.length ? `<div class="wl">${a.map(w => wordRow(w)).join('')}</div>` : empty('조건에 맞는 단어가 없어요.'));
}
SCR.list = () => {
  const ls = V.list, base = scopeList(), cnt = {};
  base.forEach(w => new Set(w.pos).forEach(p => cnt[p] = (cnt[p] || 0) + 1));
  return `${scopeCard()}
  <input type="search" id="lq" placeholder="영어나 뜻으로 검색" value="${esc(ls.q)}" aria-label="단어 검색" autocomplete="off">
  <div class="seg" style="margin-top:10px"><button data-a="lpos" data-x="" class="${!ls.pos ? 'on' : ''}">전체 ${base.length}</button>${Object.keys(POSL).filter(p => cnt[p]).map(p => `<button data-a="lpos" data-x="${p}" class="${ls.pos === p ? 'on' : ''}">${POSL[p]} ${cnt[p]}</button>`).join('')}</div>
  <div class="row" style="margin-top:10px">
    <select id="lsort" aria-label="정렬" style="flex:1"><option value="num" ${ls.sort === 'num' ? 'selected' : ''}>번호순</option><option value="abc" ${ls.sort === 'abc' ? 'selected' : ''}>알파벳순</option><option value="wrong" ${ls.sort === 'wrong' ? 'selected' : ''}>많이 틀린 순</option><option value="weak" ${ls.sort === 'weak' ? 'selected' : ''}>숙련도 낮은 순</option></select>
    <button class="btn ${ls.hideEn ? 'hl' : 'ghost'}" data-a="lhide" data-x="hideEn">영어 가리기</button>
    <button class="btn ${ls.hideKo ? 'hl' : 'ghost'}" data-a="lhide" data-x="hideKo">뜻 가리기</button>
  </div>
  <div id="lbody">${listBody()}</div>`;
};
AFTER.list = () => {
  $('#lq').addEventListener('input', e => { V.list.q = e.target.value; $('#lbody').innerHTML = listBody(); });
  $('#lsort').addEventListener('change', e => { V.list.sort = e.target.value; $('#lbody').innerHTML = listBody(); });
};

/* ----- 단어 상세 ----- */
function wordSheet(w) {
  const s = ws0(w), st = status(w), t = today();
  const sim = W.filter(o => o !== w && overlap(w, o)).slice(0, 8);
  const spl = W.filter(o => o !== w && Math.abs(o.en.length - w.en.length) <= 2 && lev(o.en, w.en) <= 2).slice(0, 6);
  const conf = [...new Set(CONF.filter(g => g.includes(w)).flat())].filter(o => o !== w);
  const dw = dayWords(w.day), idx = dw.indexOf(w), pv = dw[idx - 1], nx = dw[idx + 1];
  const chips = a => a.map(o => `<button class="chip" style="min-height:40px" data-a="word" data-x="${o.id}"><b>${esc(o.en)}</b><span class="mut">${esc(o.short)}</span></button>`).join('');
  return `<div class="grab"></div>
  <div class="row nw"><span class="mut sm b">No.${w.id} · DAY ${pad(w.day)}</span><span class="sp"></span>${starBtn(w)}<button class="ib" data-a="closeOvl" aria-label="닫기">${ic('x')}</button></div>
  <h1 style="margin:2px 0 10px;overflow-wrap:anywhere;font-size:36px">${esc(w.en)}</h1>
  <div class="row"><button class="btn" data-a="say" data-x="${w.id}">${ic('vol')} 발음</button><button class="btn" data-a="sayko" data-x="${w.id}">뜻 듣기</button><button class="btn" data-a="spell" data-x="${w.id}">${ic('type')} 철자 읽기</button></div>
  <div class="mean" style="font-size:18px;margin:14px 0 6px;line-height:1.65">${mHTML(w)}</div>
  <p class="mut sm">품사: ${w.pos.map(p => POSL[p]).join(' · ')} · 뜻 ${w.nsense}개</p>
  ${w.guess ? `<p class="note" style="margin-top:6px">사진에서 글자가 잘려 일부 뜻을 추정해 채운 단어예요. 단어장과 한 번 대조해 보세요.</p>` : ''}
  <div class="card" style="margin-top:12px">
    <div class="row">${stBadge(w)}<span class="sm b">숙련도 ${s.b} / 5</span></div>
    <div class="bar" style="margin:8px 0"><i style="width:${s.b * 20}%;background:var(--blue)"></i></div>
    <div class="grid3" style="text-align:center"><div><b>${s.s}</b><div class="mut sm">본 횟수</div></div><div><b style="color:var(--ok)">${s.c}</b><div class="mut sm">맞힘</div></div><div><b style="color:var(--bad)">${s.x}</b><div class="mut sm">틀림</div></div></div>
    <p class="sm mut" style="margin-top:8px">마지막 학습: ${s.l ? dkey(s.l) : '아직 없음'} · 다음 복습: ${s.s ? (s.d <= t ? '오늘' : dkey(s.d)) : '-'}${s.lw ? ' · 최근 틀린 날: ' + dkey(s.lw) : ''}</p>
  </div>
  <div class="row" style="margin-top:10px"><button class="btn ${s.n ? 'bad' : 'ghost'}" data-a="noteTog" data-x="${w.id}">${ic('alert')} ${s.n ? '오답노트에서 빼기' : '오답노트에 넣기'}</button></div>
  <div class="field" style="margin-top:14px"><label for="memo">내 메모 (자동 저장)</label><textarea id="memo" data-id="${w.id}" placeholder="예문, 외우는 요령, 헷갈리는 점…">${esc(s.m || '')}</textarea></div>
  ${conf.length ? `<h3 style="margin:14px 0 8px">헷갈리기 쉬운 짝</h3><div class="row">${chips(conf)}</div>` : ''}
  ${sim.length ? `<h3 style="margin:14px 0 8px">뜻이 비슷한 단어</h3><div class="row">${chips(sim)}</div>` : ''}
  ${spl.length ? `<h3 style="margin:14px 0 8px">철자가 비슷한 단어</h3><div class="row">${chips(spl)}</div>` : ''}
  <div class="row" style="margin-top:18px">${pv ? `<button class="btn ghost" data-a="word" data-x="${pv.id}">${ic('back')} ${esc(pv.en)}</button>` : ''}${nx ? `<button class="btn ghost" data-a="word" data-x="${nx.id}">${esc(nx.en)} ›</button>` : ''}<span class="sp"></span><a class="btn ghost" href="https://en.dict.naver.com/#/search?query=${encodeURIComponent(w.en)}" target="_blank" rel="noopener">${ic('ext')} 네이버 사전</a></div>`;
}
function openWord(id) {
  const w = MAP[id]; if (!w) return;
  sheet(wordSheet(w)); $('#ovl .sheet').scrollTop = 0;
  const m = $('#memo'); let t;
  m.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { const s = ws(w), v = m.value.trim(); if (v) s.m = m.value; else delete s.m; V.sheetDirty = true; save(); }, 400); });
}

/* ----- 시험 탭 ----- */
SCR.test = () => {
  const n = scopeList().length, c = S.tcfg;
  return `${resumeBox(['quiz'])}${scopeCard()}
  <div class="card">
    ${field('문제 방향', segBtns('tcfg.dir', Object.entries(DIRL)))}
    ${field('문제 형식', segBtns('tcfg.fmt', [['mc', '4지선다'], ['input', '직접 입력'], ['ox', 'O/X'], ['listen', '듣기'], ['spell', '철자 빈칸'], ['tiles', '철자 배열'], ['mix', '모두 섞기']]))}
    ${field('문항 수', segBtns('tcfg.num', [[10, '10'], [20, '20'], [30, '30'], [40, '40'], [0, '전체']]))}
    ${field('출제 순서', segBtns('tcfg.order', [['rand', '무작위'], ['seq', '번호순']]))}
    ${field('문항당 제한 시간', segBtns('tcfg.time', [[0, '없음'], [5, '5초'], [10, '10초'], [15, '15초']]))}
    <button class="btn pri big wide" data-a="startTest" ${n ? '' : 'disabled'}>${ic('play')} 시험 시작 · ${c.num ? Math.min(n, c.num) : n}문제</button>
    ${doneN('startTest') ? `<p class="note" style="margin-top:6px;text-align:center">${doneTag('startTest')} 시험을 봤어요</p>` : ''}
    ${c.fmt === 'listen' && !Speech.available() ? '<p class="note" style="margin-top:8px">음성을 쓸 수 없어 듣기 문제는 4지선다로 바뀌어요.</p>' : ''}
  </div>
  ${sec('게임 · 빠른 시험')}
  <div class="grid2">
    ${gameTile('quick10', 'bolt', '빠른 10문제', '현재 범위 4지선다')}
    ${gameTile('speed', 'timer', '60초 스피드', `최고 ${S.rec.speed}개`)}
    ${gameTile('surv', 'heart', '서바이벌', `하트 3개 · 최고 ${S.rec.surv}개`)}
    ${gameTile('match', 'match', '짝 맞추기', S.rec.match ? `최단 ${(S.rec.match / 1000).toFixed(1)}초` : '영어-뜻 6쌍')}
    ${gameTile('confQuiz', 'layers', '헷갈리는 단어', '비슷한 단어 중 고르기')}
    ${gameTile('dueReview', 'calendar', '오늘 복습', `${W.filter(isDue).length}개 남음`)}
    ${gameTile('noteTest', 'alert', '오답노트 시험', `${W.filter(w => ws0(w).n).length}개`)}
    ${gameTile('favTest', 'star', '즐겨찾기 시험', `${W.filter(w => ws0(w).f).length}개`)}
  </div>
  ${sec('채점 · 진행 옵션')}
  <div class="card">
    ${tog('set.instant', '바로 채점 보기', '끄면 끝까지 푼 뒤 한꺼번에 확인')}
    ${tog('set.autoNext', '맞히면 자동으로 다음 문제')}
    ${tog('set.qSpeak', '문제 자동으로 읽기')}
    ${tog('set.ansSpeak', '채점 후 정답 발음 들려주기')}
    ${tog('set.typo', '영어 철자 1글자 오타 인정', '5글자 이상 단어')}
    ${tog('set.stem', '어미 생략 인정', "'주장하다' 대신 '주장'도 정답")}
    ${tog('set.grad', '오답노트 자동 졸업', '3번 연속 맞히면 빠져요')}
  </div>`;
};
const gameTile = (a, i, t, d) => `<button class="tile" data-a="${a}" style="min-height:104px;gap:4px"><span style="color:var(--blue)">${ic(i)}</span><h3>${t}</h3><span>${d}</span>${doneTag(a)}</button>`;

/* ----- 시험 엔진 ----- */
function distract(w, k, pool) {
  let c = pool.filter(o => o !== w && !overlap(w, o));
  if (c.length < k + 3) c = W.filter(o => o !== w && !overlap(w, o));
  const res = shuffle(c.filter(o => o.pos[0] === w.pos[0])).slice(0, k);
  if (res.length < k) res.push(...shuffle(c.filter(o => !res.includes(o))).slice(0, k - res.length));
  return res;
}
function blankOf(en) {
  const idx = [...en].map((c, i) => i).filter(i => i > 0 && /[a-z]/.test(en[i]));
  const k = Math.max(1, Math.round(idx.length * .45)); const hide = new Set(shuffle(idx).slice(0, k));
  return [...en].map((c, i) => hide.has(i) ? '_' : c).join('');
}
function makeQ(w, cfg, poolIds) {
  const pool = (poolIds || []).map(id => MAP[id]);
  const FM = ['mc', 'input', 'ox', 'listen', 'spell', 'tiles'];
  let t = cfg.fmt === 'mix' ? pick(FM) : cfg.fmt === 'mcox' ? pick(['mc', 'mc', 'ox']) : cfg.fmt;
  if (t === 'listen' && !Speech.available()) t = 'mc';
  let dir = cfg.dir === 'mix' ? pick(['ek', 'ke']) : cfg.dir;
  if ((t === 'spell' || t === 'tiles') && /[^a-z]/i.test(w.en)) t = 'input'; // 숙어·하이픈 등은 직접 입력으로
  if (t === 'spell' || t === 'tiles') dir = 'ke';
  if (t === 'listen') dir = 'ek';
  const q = { id: w.id, t, dir };
  if (t === 'mc' || t === 'listen') { const o = distract(w, 3, pool).map(x => x.id); o.splice(rnd(4), 0, w.id); q.o = o; }
  if (t === 'ox') q.ox = Math.random() < .5 ? w.id : distract(w, 1, pool)[0].id;
  if (t === 'spell') q.bl = blankOf(w.en);
  if (t === 'tiles') { let s = w.en, k = 0; while ((s === w.en) && k++ < 8) s = shuffle([...w.en]).join(''); q.tl = s; }
  return q;
}
function startQuiz(words, cfg, label, kind = 'quiz', opt = {}) {
  if (!words.length) { toast('이 범위에 단어가 없어요. 범위나 필터를 바꿔 보세요.'); return; }
  const pool = words.map(w => w.id);
  T = { kind, label, cfg: { ...cfg }, pool, qs: [], i: 0, ans: [], t0: Date.now(), combo: 0, max: 0, lives: 3, fb: null, tu: [] };
  if (kind === 'quiz') {
    let list = shuffle(words); if (cfg.num) list = list.slice(0, cfg.num);
    if (cfg.order === 'seq') list.sort((a, b) => a.n - b.n);
    T.qs = list.map(w => makeQ(w, cfg, pool));
  } else if (kind === 'conf') {
    T.qs = shuffle(CONF.flatMap(g => g.map(w => ({ g, w })))).slice(0, cfg.num || 20).map(({ g, w }) => ({ id: w.id, t: 'conf', dir: 'ke', o: shuffle(g.map(x => x.id)) }));
  } else {
    T.qs = [makeQ(pick(words), cfg, pool)];
    if (kind === 'speed') T.end = Date.now() + 60000;
  }
  if ((kind === 'quiz' || kind === 'conf') && !opt.noLast) S.last = { kind: kind === 'conf' ? 'conf' : 'test', label: label, scope: JSON.parse(JSON.stringify(S.scope)), cfg: { ...cfg } };
  saveSess(); go('quiz');
  clearInterval(TM.sp);
  if (kind === 'speed') TM.sp = setInterval(tickSpeed, 200);
}
/* ----- 중간에 나가도 이어서 하기 (카드 · 시험 · 듣기) ----- */
function saveCSess() { S.csess = C && C.i < C.ids.length ? { ...JSON.parse(JSON.stringify(C)), flip: false, t: Date.now() } : null; save(); }
function saveLSess() { S.lsess = L && !L.done ? { ids: L.ids, i: L.i, label: L.label, t: Date.now() } : null; save(); }
function resumeBox(kinds) {
  const ago = t => { if (!t) return ''; const m = Math.round((Date.now() - t) / 60000); return m < 1 ? ' · 방금' : m < 60 ? ` · ${m}분 전` : m < 1440 ? ` · ${Math.round(m / 60)}시간 전` : ` · ${Math.round(m / 1440)}일 전`; };
  const it = [];
  if (kinds.includes('card') && S.csess) it.push(['resumeCard', 'dropCSess', '보던 카드가 있어요', `${S.csess.label} · ${S.csess.i}/${S.csess.ids.length}장 봤어요${ago(S.csess.t)}`, '이어서 보기']);
  if (kinds.includes('quiz') && S.sess) it.push(['resume', 'dropSess', '풀던 시험이 있어요', `${S.sess.label} · ${S.sess.ans.filter(Boolean).length}/${S.sess.qs.length}문제 풀었어요${ago(S.sess.t)}`, '이어서 풀기']);
  if (kinds.includes('listen') && S.lsess) it.push(['resumeListen', 'dropLSess', '듣던 단어가 있어요', `${S.lsess.label} · ${S.lsess.i + 1}/${S.lsess.ids.length}번째부터${ago(S.lsess.t)}`, '이어서 듣기']);
  return it.map(([a, d, h, p, b]) => `<div class="card" style="margin-bottom:12px;border:2px solid var(--blue)"><h3>${h}</h3><p class="mut sm">${esc(p)}</p><div class="row" style="margin-top:10px"><button class="btn pri" data-a="${a}">${ic('play')} ${b}</button><button class="btn ghost" data-a="${d}">버리기</button></div></div>`).join('');
}
function saveSess() { if (T && (T.kind === 'quiz' || T.kind === 'conf')) { S.sess = { ...JSON.parse(JSON.stringify(T)), t: Date.now() }; } else S.sess = null; save(); }
function tickSpeed() {
  if (!T || T.kind !== 'speed' || V.scr !== 'quiz') { clearInterval(TM.sp); return; }
  const left = T.end - Date.now();
  const e = $('#spd'); if (e) e.textContent = Math.max(0, Math.ceil(left / 1000)) + '초';
  const b = $('#tb'); if (b) b.style.width = Math.max(0, left / 600) + '%';
  if (left <= 0) { clearInterval(TM.sp); finish(); }
}
const qTitle = q => ({ mc: q.dir === 'ek' ? '알맞은 뜻을 고르세요' : '알맞은 영어 단어를 고르세요', input: q.dir === 'ek' ? '뜻을 입력하세요' : '영어 단어를 입력하세요', ox: q.dir === 'ek' ? '이 뜻이 맞나요?' : '이 단어가 맞나요?', listen: '발음을 듣고 뜻을 고르세요', spell: '빈칸을 채워 단어를 완성하세요', tiles: '글자를 순서대로 눌러 단어를 만드세요', conf: '이 뜻에 맞는 단어는?' }[q.t]);
function hintText(q, w) {
  if (!q.hint) return '';
  if (q.t === 'input' && q.dir === 'ek') { const p = w.pieces[0]; return `${p[0]}${'○'.repeat(Math.max(0, p.replace(/\s/g, '').length - 1))} (${p.replace(/\s/g, '').length}글자)`; }
  if (q.t === 'input') return w.en.slice(0, q.hint) + '_'.repeat(w.en.length - q.hint) + ` (${w.en.length}글자)`;
  return '';
}
SCR.quiz = () => {
  if (!T) return SCR.home();
  const q = T.qs[T.i], w = MAP[q.id], f = T.fb;
  const score = T.ans.filter(a => a && a.ok).length;
  let cnt;
  if (T.kind === 'speed') cnt = `<span id="spd">${Math.max(0, Math.ceil((T.end - Date.now()) / 1000))}초</span> · ${score}점`;
  else if (T.kind === 'surv') cnt = `<span class="lives" aria-label="남은 하트 ${T.lives}개">${'♥'.repeat(Math.max(0, T.lives))}${'♡'.repeat(Math.max(0, 3 - T.lives))}</span> · ${score}점`;
  else cnt = `${T.i + 1} / ${T.qs.length}`;
  const prog = T.kind === 'quiz' || T.kind === 'conf' ? T.i / T.qs.length * 100 : 0;
  const showBar = (T.kind === 'quiz' && T.cfg.time) || T.kind === 'speed';
  // 문제
  let prompt;
  const enBig = `<div class="qw">${esc(w.en)}</div>`;
  const koBig = `<div class="qm mean">${mHTML(w)}</div>`;
  if (q.t === 'listen') prompt = `<button class="btn hl big" data-a="qsay" style="margin:6px auto">${ic('vol')} 다시 듣기</button>${f ? enBig : ''}`;
  else if (q.t === 'ox') { const o = MAP[q.ox]; prompt = q.dir === 'ek' ? `${enBig}<div style="margin-top:14px;padding:12px;border-radius:14px;background:var(--bg)"><div class="qm mean">${mHTML(o)}</div></div>` : `${koBig}<div style="margin-top:14px;padding:12px;border-radius:14px;background:var(--bg)"><div class="qw">${esc(o.en)}</div></div>`; }
  else if (q.t === 'spell') prompt = `${koBig}<div class="slot blank" style="margin-top:12px">${esc(q.bl)}</div>`;
  else if (q.t === 'tiles') prompt = `${koBig}<div class="slot" style="margin-top:12px">${esc(T.tu.map(i => q.tl[i]).join('')) || '&nbsp;'}<span class="mut" style="letter-spacing:0;font-size:14px"> ${T.tu.length}/${w.en.length}</span></div>`;
  else prompt = q.dir === 'ek' ? enBig : koBig;
  const canSay = q.dir === 'ek' && q.t !== 'listen';
  // 답
  let ans = '';
  if (q.o) {
    const enOpt = q.dir === 'ke' || q.t === 'conf';
    ans = `<div class="opts">${q.o.map((id, i) => {
      let cls = enOpt ? 'en' : '';
      if (f) { if (id === q.id) cls += ' right'; else if (i === f.pick) cls += ' wrong'; }
      if (!f && q.gone?.includes(i)) cls += ' gone';
      return `<button class="opt ${cls}" data-a="pick" data-x="${i}" ${f ? 'disabled' : ''}><span class="k">${i + 1}</span><span class="${enOpt ? '' : 'mean'}">${enOpt ? esc(MAP[id].en) : mHTML(MAP[id])}</span></button>`;
    }).join('')}</div>`;
  } else if (q.t === 'ox') {
    const oc = yes => !f || f.ox === undefined || f.ox !== yes ? '' : ` chosen ${f.ok ? 'right' : 'wrong'}`;
    ans = `<div class="ox"><button class="o${oc(true)}" data-a="ox" data-x="1" aria-label="맞아요" ${f ? 'disabled' : ''}>O</button><button class="x${oc(false)}" data-a="ox" data-x="0" aria-label="틀려요" ${f ? 'disabled' : ''}>X</button></div>`;
  } else if (q.t === 'input' || q.t === 'spell') {
    const en = q.t === 'spell' || q.dir === 'ke';
    ans = `<form id="af"><input type="text" id="ans" ${en ? 'lang="en" autocapitalize="off" autocorrect="off" spellcheck="false"' : 'lang="ko"'} autocomplete="off" enterkeyhint="done" placeholder="${en ? '영어 단어 입력' : '뜻 입력 (여러 뜻 중 하나만 맞아도 정답)'}" aria-label="답 입력" value="${f ? esc(f.given || '') : esc(T.draft || '')}" ${f ? 'disabled' : ''}>
      <button class="btn pri wide" style="margin-top:8px" ${f ? 'disabled' : ''}>확인</button></form>${q.hint && hintText(q, w) ? `<p class="sm" style="margin-top:8px">힌트: <b>${esc(hintText(q, w))}</b></p>` : ''}`;
  } else if (q.t === 'tiles') {
    ans = `<div class="tiles">${[...q.tl].map((ch, i) => `<button data-a="tile" data-x="${i}" class="${T.tu.includes(i) ? 'used' : ''}" ${f ? 'disabled' : ''}>${esc(ch)}</button>`).join('')}</div>
    <div class="row" style="justify-content:center;margin-top:10px"><button class="btn" data-a="tileBack" ${f ? 'disabled' : ''}>${ic('undo')} 한 글자 지우기</button><button class="btn" data-a="tileClear" ${f ? 'disabled' : ''}>다시</button></div>`;
  }
  // 피드백
  let fb = '';
  if (f) {
    const pickedW = f.pick != null && q.o ? MAP[q.o[f.pick]] : null;
    fb = `<div class="fb ${f.ok ? 'ok' : 'bad'}" role="status"><h3>${f.ok ? ic('check2') + ' 정답!' : ic('x') + ' 오답'}${f.note ? ` <span class="sm" style="font-weight:600">· ${esc(f.note)}</span>` : ''}</h3>
      ${!f.ok && f.given ? `<p class="sm" style="margin-top:4px">내 답: ${esc(f.given)}</p>` : ''}
      ${!f.ok && pickedW && pickedW !== w ? `<p class="sm" style="margin-top:4px">고른 보기: <b>${esc(pickedW.en)}</b> = ${esc(pickedW.short)}</p>` : ''}
      ${q.t === 'ox' && q.ox !== q.id ? `<p class="sm" style="margin-top:4px">보기로 나온 것: <b>${esc(MAP[q.ox].en)}</b> = ${esc(MAP[q.ox].short)}</p>` : ''}
      <div class="row nw" style="margin-top:8px"><b style="font-size:24px;overflow-wrap:anywhere">${esc(w.en)}</b><span class="sp"></span>${sayBtn(w)}${starBtn(w)}${infoBtn(w)}</div>
      <div class="mean">${mHTML(w)}</div>
      <div class="row" style="margin-top:12px">${!f.ok && ['input', 'spell', 'tiles'].includes(q.t) && f.given && !/^\(/.test(f.given) ? `<button class="btn" data-a="override">내 답도 맞아요</button>` : ''}<button class="btn pri" style="flex:1" data-a="next" id="nextBtn">다음 ${ic('next')}</button></div></div>`;
  }
  const maxHint = q.o ? (q.o.length > 2 ? 1 : 0) : q.t === 'ox' ? 0 : q.t === 'input' ? (q.dir === 'ek' ? 1 : w.en.length - 1) : q.t === 'spell' ? (q.bl.split('_').length - 2) : w.en.length - 1;
  return `<div class="qtop"><div class="prog"><i style="width:${prog}%"></i></div><span class="cnt">${cnt}</span>${T.combo >= 3 ? `<span class="combo">${T.combo} 콤보</span>` : ''}</div>
  ${showBar ? `<div class="tbar"><i id="tb" style="width:${T.kind === 'speed' ? Math.max(0, (T.end - Date.now()) / 600) : 100}%"></i></div>` : ''}
  <div class="qcard"><div class="lab2">${qTitle(q)}${T.kind === 'quiz' || T.kind === 'conf' ? ` · DAY ${pad(w.day)}` : ''}</div>${prompt}${canSay && !f ? `<div class="tr">${sayBtn(w)}</div>` : ''}</div>
  ${ans}${fb}
  ${!f ? `<div class="row" style="margin-top:14px"><button class="btn ghost" data-a="hint" ${(q.hint || 0) >= maxHint ? 'disabled' : ''}>${ic('bulb')} 힌트</button><button class="btn ghost" data-a="skip">모르겠어요</button><span class="sp"></span>${starBtn(w)}</div>` : ''}`;
};
AFTER.quiz = () => {
  if (!T) return;
  Wake.on();
  const q = T.qs[T.i], w = MAP[q.id];
  if (T.fb) { $('#nextBtn')?.focus({ preventScroll: true }); return; }
  if (T.spoke !== T.i) {
    T.spoke = T.i;
    if (q.t === 'listen') sayEn(w);
    else if (S.set.qSpeak && q.t !== 'ox') (q.dir === 'ek' ? sayEn(w) : sayKo(w));
  }
  const inp = $('#ans');
  if (inp) { inp.focus({ preventScroll: true }); inp.addEventListener('input', () => T.draft = inp.value); }
  if (T.kind === 'quiz' && T.cfg.time) {
    const ms = T.cfg.time * 1000 * (['input', 'spell', 'tiles'].includes(q.t) ? 2 : 1);
    if (!q.dl) q.dl = Date.now() + ms;
    const left = q.dl - Date.now(), tb = $('#tb');
    if (tb) { tb.style.width = Math.max(0, left / ms * 100) + '%'; requestAnimationFrame(() => requestAnimationFrame(() => { tb.style.transition = `width ${Math.max(0, left)}ms linear`; tb.style.width = '0%'; })); }
    clearTimeout(TM.q); TM.q = setTimeout(() => answer(false, '(시간 초과)'), Math.max(0, left));
  }
};
function answer(ok, given, ex = {}) {
  if (!T || T.fb) return;
  clearTimeout(TM.q);
  const q = T.qs[T.i], w = MAP[q.id];
  q.prev = S.w[w.id] ? { ...S.w[w.id] } : null;
  grade(w, ok);
  if (ok) { T.combo++; T.max = Math.max(T.max, T.combo); if (T.combo > S.rec.combo) S.rec.combo = T.combo; }
  else { T.combo = 0; if (T.kind === 'surv') T.lives--; }
  T.ans[T.i] = { id: w.id, ok, g: given ?? '', h: !!q.hint, t: q.t, dir: q.dir, pick: ex.pick };
  T.fb = { ok, given: given ?? '', note: ex.note || (q.hint && ok ? '힌트 사용' : ''), pick: ex.pick, ox: ex.ox };
  T.draft = '';
  Sfx.play(ok ? 'ok' : 'bad'); vib(ok ? 8 : [30, 50, 30]);
  saveSess();
  const fast = T.kind === 'speed' || T.kind === 'surv';
  if (!S.set.instant && !fast) { next(); return; }
  rerender();
  if (S.set.ansSpeak && !fast) sayEn(w);
  if (fast) TM.n = setTimeout(next, ok ? 450 : 1300);
  else if (ok && S.set.autoNext) TM.n = setTimeout(next, 1200);
}
function next() {
  if (!T) return;
  clearTimeout(TM.n); clearTimeout(TM.q);
  T.fb = null; T.i++; T.tu = []; T.draft = '';
  if ((T.kind === 'quiz' || T.kind === 'conf') && T.i >= T.qs.length) return finish();
  if (T.kind === 'surv' && T.lives <= 0) return finish();
  if (T.kind === 'speed' && Date.now() >= T.end) return finish();
  if (T.i >= T.qs.length) T.qs.push(makeQ(MAP[pick(T.pool)], T.cfg, T.pool));
  saveSess(); render(); scrollTo(0, 0);
}
function finish() {
  clearTimeout(TM.q); clearTimeout(TM.n); clearInterval(TM.sp);
  if (!T) return;
  const done = T.ans.filter(Boolean), n = done.length, c = done.filter(a => a.ok).length, ms = Date.now() - T.t0;
  const pct = n ? Math.round(c / n * 100) : 0;
  let best = null, key = null;
  if (T.kind === 'quiz' || T.kind === 'conf') {
    key = T.label + '|' + T.cfg.dir + '|' + T.cfg.fmt; best = S.best[key] ?? null;
    if (n && (best === null || pct > best)) S.best[key] = pct;
    if (n) { S.tests.unshift({ t: Date.now(), label: T.label, dir: T.cfg.dir, fmt: T.cfg.fmt, n, c, ms }); S.tests = S.tests.slice(0, 100); }
  }
  if (T.kind === 'speed') { best = S.rec.speed; if (c > S.rec.speed) S.rec.speed = c; }
  if (T.kind === 'surv') { best = S.rec.surv; if (c > S.rec.surv) S.rec.surv = c; }
  S.sess = null; R = { T, n, c, pct, ms, best }; V.review = !S.set.instant;
  save();
  const perfect = (T.kind === 'quiz' || T.kind === 'conf') && n >= 10 && c === n;
  checkBadges({ perfect });
  if (n && c === n) { confetti(); Sfx.play('win'); }
  go('result');
}
function pickOpt(i) {
  if (!T || T.fb) return; const q = T.qs[T.i]; if (!q.o || q.gone?.includes(i) || i >= q.o.length) return;
  answer(q.o[i] === q.id, undefined, { pick: i });
}
function oxAns(yes) { if (!T || T.fb) return; const q = T.qs[T.i]; if (q.t !== 'ox') return; answer((q.ox === q.id) === yes, undefined, { ox: yes }); }
function submitAns() {
  if (!T || T.fb) return; const q = T.qs[T.i], w = MAP[q.id], v = $('#ans')?.value || '';
  if (!v.trim()) { toast('답을 입력해 주세요'); return; }
  const r = (q.t === 'spell' || q.dir === 'ke') ? checkEn(w, v) : checkKo(w, v);
  answer(r.ok, v.trim(), { note: r.note });
}
function tileTap(i) {
  if (!T || T.fb) return; const q = T.qs[T.i], w = MAP[q.id];
  if (T.tu.includes(i)) return; T.tu.push(i);
  const built = T.tu.map(k => q.tl[k]).join('');
  if (built.length >= w.en.length) { answer(built === w.en, built); return; }
  rerender();
}
function useHint() {
  if (!T || T.fb) return; const q = T.qs[T.i], w = MAP[q.id];
  if (q.o) { const wrong = q.o.map((id, i) => i).filter(i => q.o[i] !== q.id); q.gone = shuffle(wrong).slice(0, Math.min(2, q.o.length - 2)); q.hint = 1; }
  else if (q.t === 'spell') { const k = q.bl.indexOf('_'); if (k >= 0) q.bl = q.bl.slice(0, k) + w.en[k] + q.bl.slice(k + 1); q.hint = (q.hint || 0) + 1; }
  else if (q.t === 'tiles') {
    const built = T.tu.map(k => q.tl[k]).join('');
    if (!w.en.startsWith(built)) T.tu = [];
    const need = w.en[T.tu.length]; const k = [...q.tl].findIndex((ch, i) => ch === need && !T.tu.includes(i));
    q.hint = (q.hint || 0) + 1; if (k >= 0) { tileTap(k); return; }
  }
  else q.hint = (q.hint || 0) + 1;
  rerender();
}
function override() {
  if (!T) return; const a = T.ans[T.i], q = T.qs[T.i], w = MAP[q.id]; if (!a || a.ok) return;
  if (q.prev) S.w[w.id] = q.prev; else delete S.w[w.id];
  const L0 = tlog(); L0.q = Math.max(0, L0.q - 1);
  grade(w, true); if (T.kind === 'surv') T.lives++;
  a.ok = true; a.ov = true; T.fb.ok = true; T.fb.note = '직접 정답 처리';
  saveSess(); rerender();
}

/* ----- 결과 ----- */
SCR.result = () => {
  if (!R) return SCR.home();
  const { T: t, n, c, pct, ms, best } = R;
  const game = t.kind === 'speed' || t.kind === 'surv';
  const g = pct >= 95 ? 'S' : pct >= 85 ? 'A' : pct >= 70 ? 'B' : pct >= 50 ? 'C' : 'D';
  const done = t.ans.filter(Boolean);
  const wrong = [...new Set(done.filter(a => !a.ok).map(a => a.id))].map(id => MAP[id]);
  const byDay = {}; done.forEach(a => { const d = MAP[a.id].day; (byDay[d] = byDay[d] || { n: 0, c: 0 }).n++; if (a.ok) byDay[d].c++; });
  let bestTxt;
  if (game) bestTxt = best === null || c > best ? `최고 기록 경신!${best ? ` (이전 ${best}개)` : ''}` : `최고 기록 ${best}개`;
  else bestTxt = best === null ? '이 범위·설정의 첫 기록이에요' : pct > best ? `최고 기록 경신! (이전 ${best}%)` : `이 범위·설정 최고 기록 ${best}%`;
  return `<div class="score"><div class="g">${game ? c : g}</div><div><div class="n">${c} / ${n} · ${pct}%</div><div class="sm b">${esc(t.label)}</div><div class="sm">걸린 시간 ${mmss(ms)} · 최고 콤보 ${t.max}</div></div></div>
  <p class="b" style="margin:12px 2px">${bestTxt}</p>
  <div class="grid2">
    <button class="btn pri" data-a="retryWrong" ${wrong.length && !game ? '' : 'disabled'}>틀린 문제만 다시</button>
    <button class="btn" data-a="retrySame">같은 설정 다시</button>
    <button class="btn" data-a="wrongCards" ${wrong.length ? '' : 'disabled'}>${ic('cards')} 틀린 단어 카드</button>
    <button class="btn" data-a="copyRes">${ic('copy')} 결과 복사</button>
  </div>
  ${Object.keys(byDay).length > 1 ? sec('DAY별 정답률') + `<div class="card">${Object.entries(byDay).sort((a, b) => a[0] - b[0]).map(([d, v]) => `<div class="brow"><span class="b">DAY ${pad(d)}</span><span class="bar"><i style="width:${v.c / v.n * 100}%;background:${v.c / v.n >= .7 ? 'var(--ok)' : 'var(--bad)'}"></i></span><b>${Math.round(v.c / v.n * 100)}%</b></div>`).join('')}</div>` : ''}
  ${wrong.length ? sec(`틀린 단어 ${wrong.length}개`, '오답노트에 자동 저장됨') + `<div class="wl">${wrong.map(w => wordRow(w)).join('')}</div>` : `<div class="card" style="margin-top:14px;text-align:center"><b>틀린 단어가 없어요!</b></div>`}
  <div class="row" style="margin-top:16px"><button class="btn ghost wide" data-a="toggleReview">${V.review ? '문제별 리뷰 접기' : '문제별 리뷰 보기 (내 답 vs 정답)'}</button></div>
  ${V.review ? `<div>${done.map((a, i) => { const w = MAP[a.id]; const pw = a.pick != null ? MAP[t.qs[i]?.o?.[a.pick]] : null; return `<div class="rv"><span class="mk ${a.ok ? 'o' : 'x'}">${a.ok ? 'O' : 'X'}</span><div style="flex:1"><b>${i + 1}. ${esc(w.en)}</b> <span class="tag">${FMTL[a.t] || ''} ${a.dir === 'ek' ? '영→뜻' : '뜻→영'}</span><div class="sm">${esc(w.short)}${a.ov ? ' · 직접 정답 처리' : ''}${a.h ? ' · 힌트' : ''}</div>${!a.ok ? `<div class="sm" style="color:var(--bad)">내 답: ${esc(a.g || (pw ? pw.en + ' / ' + pw.short : '(선택)'))}</div>` : ''}</div>${infoBtn(w)}</div>`; }).join('')}</div>` : ''}
  <button class="btn ghost wide" style="margin-top:16px" data-a="gotab" data-x="home">홈으로</button>`;
};

/* ----- 듣기 ----- */
SCR.listen = () => {
  const n = scopeList().length;
  return `${resumeBox(['listen'])}${scopeCard()}
  <div class="card">
    ${field('음성', segBtns('lcfg.voice', [['file', '음성 파일'], ['auto', '자동'], ['device', '기기 음성']]))}
    <p class="note" style="margin:-4px 0 10px">${{ file: '화면이 꺼지거나 다른 앱을 써도 계속 들려요. 잠금 화면에서 재생·다음 버튼도 돼요.', auto: '화면이 켜져 있으면 기기 음성, 화면이 꺼지면 음성 파일로 이어서 읽어요.', device: '더 자연스러운 기기 음성이에요. 대신 화면을 켜 두어야 해요.' }[S.lcfg.voice || 'file']}</p>
    ${field('읽는 순서', segBtns('lcfg.order', [['ek', '영어 → 뜻'], ['ke', '뜻 → 영어'], ['en', '영어만']]))}
    ${field('한 단어 반복', segBtns('lcfg.rep', [[1, '1번'], [2, '2번'], [3, '3번']]))}
    ${field('단어 사이 간격', segBtns('lcfg.gap', [[0.8, '짧게'], [1.5, '보통'], [2.5, '길게'], [4, '아주 길게']]))}
    ${field('자동 종료 타이머', segBtns('lcfg.sleep', [[0, '끔'], [10, '10분'], [20, '20분'], [30, '30분'], [60, '60분']]))}
    <div class="field"><label for="rate" class="lab">말하기 속도 <b id="rateV">${S.set.rate.toFixed(1)}x</b></label><input type="range" id="rate" min="0.6" max="1.5" step="0.1" value="${S.set.rate}" data-k="set.rate"></div>
    ${tog('lcfg.spell', '철자도 읽어 주기', 'strive → S. T. R. I. V. E.')}
    ${tog('lcfg.shuf', '섞어서 듣기')}
    ${tog('lcfg.loop', '끝나면 처음부터 반복')}
    ${tog('lcfg.showM', '뜻 미리 보이기', '끄면 뜻을 읽을 때 화면에 나타나요')}
    <button class="btn pri big wide" style="margin-top:12px" data-a="startListen" ${n ? '' : 'disabled'}>${ic('play')} 듣기 시작 · ${n}단어</button>
    ${doneN('startListen') ? `<p class="note" style="margin-top:6px;text-align:center">${doneTag('startListen')} 들었어요</p>` : ''}
    ${!Speech.available() ? '<p class="note" style="margin-top:8px">이 기기에서 음성을 쓸 수 없어요. 글자만 넘어가요. 설정에서 음성 엔진을 바꿔 보세요.</p>' : ''}
  </div>
  ${AP.ok !== false ? `<div class="card" style="margin-top:10px"><h3>인터넷 없이 백그라운드로 듣기</h3><p class="mut sm" style="margin:4px 0 10px">들은 단어의 음성은 저절로 저장돼요. 지금 범위(${n}단어, 약 ${Math.max(1, Math.round(n * 13 / 1024))}MB)를 미리 받아 두면 터널이나 데이터가 없을 때도 이어서 들려요.</p><button class="btn wide" data-a="audioGet" ${n ? '' : 'disabled'}>${ic('save')} 이 범위 음성 미리 받기</button></div>` : ''}
  <p class="note" style="margin-top:10px">운전 중에는 화면을 조작하지 마세요. 시작해 두고 소리로만 들어요. '음성 파일'로 들으면 화면을 꺼도 계속 나와요.</p>`;
};
function startListen(words, label) {
  if (!words.length) { toast('이 범위에 단어가 없어요.'); return; }
  AP.unlock();
  let ids = words.map(w => w.id).sort();
  if (S.lcfg.shuf) ids = shuffle(ids);
  L = { ids, i: 0, playing: true, run: 0, count: 0, durs: [], show: false, label: label || scopeLabel(), sleepAt: S.lcfg.sleep ? Date.now() + S.lcfg.sleep * 60000 : 0 };
  S.last = { kind: 'listen', label: '듣기 · ' + L.label, scope: JSON.parse(JSON.stringify(S.scope)) };
  saveLSess(); go('player'); lloop();
}
SCR.player = () => {
  if (!L) return SCR.home();
  const w = MAP[L.ids[L.i]], c = S.lcfg;
  const est = c.rep * (2600 + c.gap * 2000 * (c.order === 'en' ? 1 : 2)) / S.set.rate;
  const avg = L.durs.length ? L.durs.reduce((a, b) => a + b, 0) / L.durs.length : est;
  const remain = (L.ids.length - L.i) * avg;
  const show = c.showM || L.show || c.order === 'ke';
  return `<div class="player" id="pl">
    <div class="meta">${L.i + 1} / ${L.ids.length} · No.${w.id} · DAY ${pad(w.day)}${L.playing ? '' : ' · 일시정지'}</div>
    <div class="pw">${esc(w.en)}</div>
    <div class="pm mean ${show ? '' : 'mask'}" id="pm">${mHTML(w)}</div>
    <div class="meta">들은 단어 ${L.count}개 · 한 바퀴 남은 시간 약 ${Math.max(1, Math.ceil(remain / 60000))}분${L.sleepAt ? ` · <span id="slp">${mmss(Math.max(0, L.sleepAt - Date.now()))}</span> 후 자동 종료` : ''}</div>
  </div>
  <div class="ctrl"><button data-a="lprev" aria-label="이전 단어">${ic('prev')}</button><button class="pp" data-a="lpp" aria-label="${L.playing ? '일시정지' : '재생'}">${ic(L.playing ? 'pause' : 'play')}</button><button data-a="lnext" aria-label="다음 단어">${ic('next')}</button></div>
  <div class="row" style="margin-top:12px;justify-content:center">${starBtn(w)}<button class="btn ghost" data-a="lrate" data-x="-1">느리게</button><span class="b">${S.set.rate.toFixed(1)}x</span><button class="btn ghost" data-a="lrate" data-x="1">빠르게</button>${infoBtn(w)}</div>
  <p class="note" style="text-align:center;margin-top:8px">${esc(L.label)} · ${{ ek: '영어 → 뜻', ke: '뜻 → 영어', en: '영어만' }[c.order]} · ${c.rep}번씩${c.spell ? ' · 철자' : ''}${c.loop ? ' · 반복' : ''}</p>
  ${!Speech.available() ? '<p class="note" style="text-align:center">음성을 쓸 수 없어 화면만 넘어가요.</p>' : ''}`;
};
AFTER.player = () => { if (L?.playing) Wake.on(); };
async function lloop() {
  if (!L) return;
  const my = ++L.run;
  while (L && L.playing && my === L.run) {
    if (L.sleepAt && Date.now() >= L.sleepAt) { L.playing = false; Speech.stop(); AP.stop(); toast('타이머가 끝나 듣기를 멈췄어요'); if (V.scr === 'player') render(); Wake.off(); break; }
    const w = MAP[L.ids[L.i]]; L.show = false; AP.meta(w); if (V.scr === 'player') render();
    const t0 = Date.now();
    const ok = await lplay(w, my);
    if (!ok || !L || my !== L.run) return;
    L.durs.push(Date.now() - t0); if (L.durs.length > 20) L.durs.shift();
    L.count++; tlog().lis++; S.rec.listen++; addXP(1); save();
    if (L.count % 10 === 0) checkBadges();
    L.i++;
    if (L.i >= L.ids.length) {
      if (S.lcfg.loop) { L.i = 0; if (S.lcfg.shuf) L.ids = shuffle(L.ids); }
      else { L.i = L.ids.length - 1; L.playing = false; L.done = true; saveLSess(); AP.stop(); toast('끝까지 다 들었어요'); if (V.scr === 'player') render(); Wake.off(); break; }
    }
    saveLSess();
  }
}
/* ----- 백그라운드 듣기: 미리 만든 음성 파일(a/en, a/ko, a/sp)을 <audio>로 재생 -----
   기기 음성(speechSynthesis)은 화면이 꺼지면 멈추지만, 오디오 파일 재생은 백그라운드에서도 이어진다. */
const AP = {
  el: null, ok: location.protocol === 'file:' ? false : null, wait: null, cache: null, url: null, speaking: false,
  get a() {
    if (!this.el) { const a = this.el = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', ''); a.setAttribute('webkit-playsinline', ''); }
    return this.el;
  },
  // 파일 재생을 쓸지: 설정이 '음성 파일'이거나, '자동'인데 화면이 꺼졌거나 기기 음성이 없을 때
  useFile() {
    if (this.ok === false) return false;
    const v = S.lcfg.voice || 'file';
    if (v === 'file') return true;
    if (v === 'device') return false;
    return document.visibilityState === 'hidden' || Speech.engine() !== 'device';
  },
  // 버튼을 누른 그 순간에 한 번 재생해 둬야 iPhone이 이후 재생(백그라운드 포함)을 허락한다
  unlock() {
    if (this.ok === false) return;
    const a = this.a; try { a.loop = true; a.src = SIL; a.play().catch(() => { }); } catch (e) { }
  },
  async blob(path) {
    try {
      this.cache = this.cache || await caches.open(AUD_CACHE);
      let r = await this.cache.match(path);
      if (!r) {
        r = await fetch(path);
        if (r.status === 404) { this.ok = false; return null; }
        if (!r.ok) return null;
        try { await this.cache.put(path, r.clone()); } catch (e) { }
      }
      return URL.createObjectURL(await r.blob());
    } catch (e) {
      try { const r = await fetch(path); if (r.status === 404) this.ok = false; return r.ok ? URL.createObjectURL(await r.blob()) : null; } catch (e2) { if (navigator.onLine) this.ok = false; return null; }
    }
  },
  // 'ok' 끝까지 재생 · 'stop' 중간에 멈춤 · 'fail' 파일 없음(→ 기기 음성으로 대신)
  async play(path) {
    this.abort();
    const tk = {}; this.cur = tk;
    const url = path.startsWith('data:') ? path : await this.blob(path);
    if (this.cur !== tk) { if (url) URL.revokeObjectURL(url); return 'stop'; }
    if (!url) return 'fail';
    const a = this.a;
    if (this.url) URL.revokeObjectURL(this.url); this.url = url.startsWith('blob:') ? url : null;
    return new Promise(res => {
      const done = v => { if (this.wait !== fin) return; this.wait = null; a.onended = a.onerror = null; res(v); };
      const fin = done; this.wait = fin;
      a.onended = () => done('ok'); a.onerror = () => done('fail');
      a.loop = false; a.src = url;
      try { a.playbackRate = S.set.rate; a.defaultPlaybackRate = S.set.rate; } catch (e) { }
      a.play().catch(() => done('fail'));
    });
  },
  abort() { this.cur = null; const w = this.wait; if (w) w('stop'); },
  // 무음 파일을 반복해서 간격을 만든다 (백그라운드에서는 setTimeout이 늦게 돌 수 있어서)
  async gap(sec) {
    for (let k = Math.max(1, Math.round(sec / .5)); k > 0; k--) { const r = await this.play(SIL); if (r !== 'ok') return r !== 'stop'; }
    return true;
  },
  // 기기 음성으로 읽는 동안에도 무음을 틀어 두어 오디오 세션과 잠금 화면 조작을 유지
  keep() { if (this.ok === false || !this.el || this.wait) return; const a = this.a; if (!a.paused && a.loop) return; try { a.loop = true; a.src = SIL; a.play().catch(() => { }); } catch (e) { } },
  stop() { this.abort(); try { this.el && this.el.pause(); } catch (e) { } this.state('paused'); },
  meta(w) {
    if (!('mediaSession' in navigator)) return;
    try { navigator.mediaSession.metadata = new MediaMetadata({ title: w.en, artist: w.short, album: '차에서 단어 · ' + (L ? L.label : ''), artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] }); } catch (e) { }
    this.state('playing');
  },
  state(s) { try { if ('mediaSession' in navigator) navigator.mediaSession.playbackState = s; } catch (e) { } }
};
const AUD_CACHE = 'vocaudio-1';
const SIL = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAAFgAABTQALCwsLDc3Nzc3QUFBQUtLS0tLVVVVVV9fX19faWlpaXNzc3NzfX19fYeHh4eHkZGRkZubm5ubpaWlpaWvr6+vubm5ubnDw8PDzc3Nzc3X19fX4eHh4eHr6+vr9fX19fX/////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQELwAAAAAAAAU0bbRwgwAAAAAAAAAAAAAAAAD/8yDEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV//MixCcAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVX/8yDETwAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVV//MgxHYAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVf/zIMSdAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVX/8yLExAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVf/zIMTYAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVX/8yDE2AAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV//MgxNgAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVf/zIsTXAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVV//MgxNgAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVf/zIMTYAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVX/8yDE2AAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVV//MixNcAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVX/8yDE2AAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVV//MgxNgAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVf/zIMTYAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8yLE1wAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zIMTYAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8yDE2AAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MgxNgAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zIsTXAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'; // 0.5초 무음
if ('mediaSession' in navigator) {
  const h = (k, f) => { try { navigator.mediaSession.setActionHandler(k, f); } catch (e) { } };
  h('play', () => { if (L && !L.playing) lpp(); }); h('pause', () => { if (L && L.playing) lpp(); });
  h('nexttrack', () => lmove(1)); h('previoustrack', () => lmove(-1));
}
// '자동'일 때 기기 음성으로 읽던 중 화면이 꺼지면 같은 단어부터 음성 파일로 이어서
document.addEventListener('visibilitychange', () => {
  if (!L || !L.playing || document.visibilityState !== 'hidden' || !AP.speaking || !AP.useFile()) return;
  L.run++; Speech.stop(); AP.speaking = false; lloop();
});
// 범위의 음성 파일을 미리 받아 두기 (인터넷 없을 때도 백그라운드 듣기)
async function audioPrefetch(btn) {
  const ids = scopeList().map(w => w.id), paths = [...'abcdefghijklmnopqrstuvwxyz'.split('').map(c => `a/sp/${c}.mp3`), ...ids.flatMap(id => [`a/en/${id}.mp3`, `a/ko/${id}.mp3`])];
  let c; try { c = await caches.open(AUD_CACHE); } catch (e) { toast('이 브라우저에서는 미리 받기를 쓸 수 없어요'); return; }
  let done = 0, fail = 0, i = 0; const lab = () => { if (btn) btn.textContent = `받는 중… ${Math.round(done / paths.length * 100)}%`; };
  if (btn) btn.disabled = true; lab();
  const worker = async () => { while (i < paths.length) { const p = paths[i++]; try { if (!(await c.match(p))) { const r = await fetch(p); if (r.ok) await c.put(p, r); else fail++; } } catch (e) { fail++; } done++; if (done % 20 === 0) lab(); } };
  await Promise.all(Array.from({ length: 6 }, worker));
  if (btn) { btn.disabled = false; btn.textContent = fail ? `다시 받기 (${fail}개 실패)` : '받아 두었어요 ✓'; }
  toast(fail ? `${fail}개를 못 받았어요. 인터넷을 확인하고 다시 눌러 주세요.` : `${ids.length}단어 음성을 받아 두었어요. 이제 인터넷 없이도 백그라운드로 들을 수 있어요.`);
}
async function lplay(w, my) {
  const c = S.lcfg, alive = () => L && my === L.run && L.playing;
  // 파일로 재생, 실패하면(파일 없음·인터넷 없음) 기기 음성으로 대신
  const clip = async (path, parts, o) => {
    if (AP.useFile()) { AP.speaking = false; const r = await AP.play(path); if (r === 'ok') return alive(); if (r === 'stop' || !alive()) return false; }
    AP.speaking = true; AP.keep(); const ok = await Speech.say(parts, o); AP.speaking = false; return ok && alive();
  };
  const en = async () => {
    if (!await clip(`a/en/${w.id}.mp3`, [{ t: w.spk, l: 'en' }])) return false;
    if (c.spell) {
      if (AP.useFile()) { for (const ch of w.spk.toLowerCase().replace(/[^a-z]/g, '')) { if (!await clip(`a/sp/${ch}.mp3`, [{ t: ch.toUpperCase(), l: 'en' }])) return false; } }
      else if (!await clip('', [{ t: w.spk.toUpperCase().split('').join('. '), l: 'en' }], { rate: Math.min(S.set.rate, .9) })) return false;
    }
    return true;
  };
  const ko = async () => { L.show = true; $('#pm')?.classList.remove('mask'); return clip(`a/ko/${w.id}.mp3`, [{ t: w.say, l: 'ko' }]); };
  const gap = async () => { if (AP.useFile()) return (await AP.gap(c.gap)) && alive(); AP.keep(); await sleep(c.gap * 1000); return alive(); };
  for (let r = 0; r < c.rep; r++) {
    if (c.order === 'ek') { if (!await en() || !await gap() || !await ko()) return false; }
    else if (c.order === 'ke') { if (!await ko() || !await gap() || !await en()) return false; }
    else { if (!await en()) return false; }
    if (!await gap()) return false;
  }
  return true;
}
function lpp() { if (!L) return; if (L.playing) { L.playing = false; L.run++; Speech.stop(); AP.stop(); Wake.off(); render(); } else { AP.unlock(); L.playing = true; if (L.sleepAt && Date.now() >= L.sleepAt) L.sleepAt = S.lcfg.sleep ? Date.now() + S.lcfg.sleep * 60000 : 0; Wake.on(); lloop(); } }
function lmove(d) { if (!L) return; Speech.stop(); AP.abort(); L.run++; L.i = (L.i + d + L.ids.length) % L.ids.length; L.show = false; L.done = false; saveLSess(); if (L.playing) lloop(); else render(); }
setInterval(() => { const e = $('#slp'); if (e && L?.sleepAt) e.textContent = mmss(Math.max(0, L.sleepAt - Date.now())); }, 1000);

/* ----- 짝 맞추기 ----- */
function startMatch() {
  const src = scopeList().length >= 6 ? scopeList() : W, chosen = [];
  for (const w of shuffle(src)) { if (chosen.every(o => !overlap(o, w) && o.short !== w.short)) chosen.push(w); if (chosen.length === 6) break; }
  M = { ids: chosen.map(w => w.id), tiles: shuffle([...chosen.map(w => ({ id: w.id, s: 'e' })), ...chosen.map(w => ({ id: w.id, s: 'k' }))]), sel: null, done: [], miss: 0, t0: Date.now(), bad: null, end: 0 };
  go('match');
  clearInterval(TM.match); TM.match = setInterval(() => { const e = $('#mtime'); if (e && M && !M.end) e.textContent = ((Date.now() - M.t0) / 1000).toFixed(1) + '초'; }, 100);
}
SCR.match = () => {
  if (!M) return SCR.home();
  if (M.end) return `<div class="score"><div class="g">${(M.end / 1000).toFixed(1)}</div><div><div class="n">초 만에 완료!</div><div>실수 ${M.miss}번 · 최단 기록 ${(S.rec.match / 1000).toFixed(1)}초</div></div></div>
    <div class="stack" style="margin-top:14px"><button class="btn pri big" data-a="match">${ic('shuffle')} 다시 하기</button><button class="btn" data-a="gotab" data-x="test">시험 탭으로</button></div>
    ${sec('이번 단어')}<div class="wl">${M.ids.map(id => wordRow(MAP[id])).join('')}</div>`;
  return `<div class="qtop"><div class="prog"><i style="width:${M.done.length / 6 * 100}%"></i></div><span class="cnt" id="mtime">${((Date.now() - M.t0) / 1000).toFixed(1)}초</span><span class="combo">실수 ${M.miss}</span></div>
  <p class="mut sm" style="margin-bottom:10px">영어와 뜻을 하나씩 눌러 짝을 맞추세요.</p>
  <div class="mgrid">${M.tiles.map((t, i) => { const w = MAP[t.id]; return `<button class="${t.s === 'e' ? 'en' : ''} ${M.sel === i ? 'sel' : ''} ${M.done.includes(t.id) ? 'done' : ''} ${M.bad?.includes(i) ? 'no' : ''}" data-a="mt" data-x="${i}">${t.s === 'e' ? esc(w.en) : esc(w.short)}</button>`; }).join('')}</div>`;
};
function matchTap(i) {
  if (!M || M.end || M.bad) return; const t = M.tiles[i]; if (M.done.includes(t.id)) return;
  if (M.sel === null || M.sel === i) { M.sel = M.sel === i ? null : i; render(); return; }
  const a = M.tiles[M.sel];
  if (a.s === t.s) { M.sel = i; render(); return; }
  if (a.id === t.id) {
    M.done.push(t.id); M.sel = null; Sfx.play('ok'); vib(8);
    const L0 = tlog(); L0.q++; L0.c++; addXP(5);
    if (M.done.length === M.ids.length) {
      M.end = Date.now() - M.t0; clearInterval(TM.match);
      if (!S.rec.match || M.end < S.rec.match) S.rec.match = M.end;
      save(); checkBadges(); confetti(); Sfx.play('win');
    } else save();
    render();
  } else {
    M.miss++; M.bad = [M.sel, i]; M.sel = null; Sfx.play('bad'); vib([30, 40, 30]); tlog().q++; save(); render();
    setTimeout(() => { if (M) { M.bad = null; if (V.scr === 'match') render(); } }, 550);
  }
}

/* ----- 헷갈리는 단어 ----- */
SCR.confuse = () => `<p class="mut">철자나 뜻이 비슷해서 헷갈리기 쉬운 단어 ${CONF.length}묶음이에요. 단어를 누르면 발음해요.</p>
  <button class="btn pri big wide" style="margin-top:12px" data-a="confQuiz">${ic('layers')} 헷갈리는 단어 퀴즈 (20문제)</button>
  ${CONF.map(g => `<div class="card" style="margin-top:10px">${g.map(w => `<div class="row nw" style="padding:6px 0;align-items:flex-start"><button class="b" style="background:none;border:0;padding:4px 0;font-size:18px;min-width:7.5em;text-align:start" data-a="say" data-x="${w.id}">${esc(w.en)}</button><span class="sp mean sm" style="padding-top:5px">${mHTML(w)}</span>${infoBtn(w)}</div>`).join('')}</div>`).join('')}`;

/* ----- 더보기 ----- */
SCR.more = () => {
  const nN = W.filter(w => ws0(w).n).length, nF = W.filter(w => ws0(w).f).length, nM = W.filter(w => ws0(w).m).length, nB = Object.keys(S.badges).length;
  const it = (a, i, t, s = '') => `<button data-a="go" data-x="${a}">${ic(i)}<span>${t}</span><small>${s}</small></button>`;
  return `<div class="menu" style="margin-bottom:12px">${it('ideas', 'bulb', '개선 아이디어 200 · 골라 주세요', (S.ideas || []).length + '개 고름')}</div><div class="menu">${it('stats', 'chart', '통계', streak() + '일 연속')}${it('note', 'alert', '오답노트', nN + '개')}${it('fav', 'star', '즐겨찾기', nF + '개')}${it('memo', 'edit', '메모한 단어', nM + '개')}${it('confuse', 'layers', '헷갈리는 단어', CONF.length + '묶음')}${it('badges', 'trophy', '업적', nB + '/' + BADGES.length)}</div>
  <div class="menu" style="margin-top:12px">${it('settings', 'gear', '설정')}${it('backup', 'save', '백업 · 복원')}${it('help', 'help', '사용법')}${it('feats', 'list', '기능 200가지', '전체 보기')}${it('about', 'info', '앱 정보', 'v' + VERSION)}</div>`;
};

/* ----- 통계 ----- */
SCR.stats = () => {
  const q = totalQ(), c = totalC(), ms = totalMs(), lv = levelInfo(), t = today();
  const learned = W.filter(w => ws0(w).s > 0).length;
  const cnt = { new: 0, learn: 0, review: 0, master: 0 }; W.forEach(w => cnt[status(w)]++);
  const days = []; for (let n = t - 13; n <= t; n++) days.push([n, actOf(S.log[dkey(n)])]);
  const mx = Math.max(1, ...days.map(d => d[1]));
  const hard = W.filter(w => ws0(w).x > 0).sort((a, b) => ws0(b).x - ws0(a).x || ws0(a).c - ws0(b).c).slice(0, 10);
  const tl = S.log[dkey(t)] || {};
  const tile = (v, l) => `<div class="tile"><b>${v}</b><span>${l}</span></div>`;
  return `<div class="grid2">${tile(learned + '<span class="mut" style="font-size:15px"> / ' + W.length + '</span>', '학습한 단어')}${tile(q ? Math.round(c / q * 100) + '%' : '-', `전체 정답률 (${c}/${q})`)}${tile(streak() + '일', '연속 학습일')}${tile(Math.floor(ms / 3600000) + '시간 ' + Math.floor(ms % 3600000 / 60000) + '분', '누적 학습 시간')}${tile((tl.q || 0) + '문제', '오늘 푼 문제')}${tile('Lv.' + lv.lv, `경험치 ${lv.xp}XP`)}</div>
  ${sec('최근 14일 학습량')}
  <div class="card"><div class="cols">${days.map(([n, a]) => `<div class="${n === t ? 'td' : ''}"><span>${a || ''}</span><i style="height:${a / mx * 90}%"></i><span>${dlabel(n).split('/')[1]}</span></div>`).join('')}</div></div>
  ${sec('암기 상태')}
  <div class="card"><div class="bar" style="height:16px">${['master', 'review', 'learn'].map(k => `<i style="width:${cnt[k] / W.length * 100}%;background:var(--${k === 'master' ? 'ok' : k === 'review' ? 'blue' : 'bad'})"></i>`).join('')}</div>
  <div class="legend" style="margin-top:8px"><span style="--c:var(--ok)">암기 완료 ${cnt.master}</span><span style="--c:var(--blue)">복습 ${cnt.review}</span><span style="--c:var(--bad)">학습 중 ${cnt.learn}</span><span style="--c:var(--card2)">새 단어 ${cnt.new}</span></div></div>
  ${sec('DAY별 암기율')}<div class="card">${dayBlock()}</div>
  ${sec('기록')}
  <div class="grid2">${tile(S.rec.combo, '최고 콤보')}${tile(S.rec.speed + '개', '60초 스피드 최고')}${tile(S.rec.surv + '개', '서바이벌 최고')}${tile(S.rec.match ? (S.rec.match / 1000).toFixed(1) + '초' : '-', '짝 맞추기 최단')}${tile(S.rec.listen + '개', '누적 들은 단어')}${tile(S.rec.grads + '개', '오답노트 졸업')}</div>
  ${sec('가장 많이 틀린 단어 TOP 10')}
  ${hard.length ? `<div class="wl">${hard.map(w => wordRow(w)).join('')}</div>` : empty('아직 틀린 단어가 없어요.')}
  ${sec('시험 기록', `최근 ${Math.min(30, S.tests.length)}개`)}
  ${S.tests.length ? `<div class="card">${S.tests.slice(0, 30).map(x => `<div class="rv"><div style="flex:1"><b>${esc(x.label)}</b><div class="sm mut">${new Date(x.t).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })} · ${DIRL[x.dir] || ''} · ${FMTL[x.fmt] || ''} · ${mmss(x.ms)}</div></div><b style="color:${x.c / x.n >= .8 ? 'var(--ok)' : x.c / x.n >= .5 ? 'var(--ink)' : 'var(--bad)'}">${x.c}/${x.n}</b></div>`).join('')}</div>` : empty('아직 본 시험이 없어요.')}`;
};

/* ----- 오답노트 / 즐겨찾기 / 메모 ----- */
SCR.note = () => {
  const so = V.noteSort;
  const a = W.filter(w => ws0(w).n).sort(so === 'cnt' ? (x, y) => ws0(y).x - ws0(x).x || x.n - y.n : so === 'recent' ? (x, y) => (ws0(y).lw || 0) - (ws0(x).lw || 0) : (x, y) => x.n - y.n);
  const top = W.filter(w => ws0(w).x > 0).sort((x, y) => ws0(y).x - ws0(x).x).slice(0, 10);
  return `<p class="mut">시험에서 틀린 단어가 자동으로 들어와요.${S.set.grad ? ' 3번 연속 맞히면 졸업해요.' : ''}</p>
  ${top.length ? `<div class="card" style="margin-top:12px"><h3 style="margin-bottom:8px">많이 틀린 TOP 10</h3><div class="row">${top.map(w => `<button class="chip" style="min-height:40px" data-a="word" data-x="${w.id}"><b>${esc(w.en)}</b><span style="color:var(--bad)">${ws0(w).x}회</span></button>`).join('')}</div></div>` : ''}
  <div class="grid3" style="margin-top:12px"><button class="btn pri" data-a="noteTest" ${a.length ? '' : 'disabled'}>시험</button><button class="btn" data-a="noteCards" ${a.length ? '' : 'disabled'}>카드</button><button class="btn" data-a="noteListen" ${a.length ? '' : 'disabled'}>듣기</button></div>
  <div class="row" style="margin-top:12px">${segBtns('_noteSort', [['cnt', '많이 틀린 순'], ['recent', '최근 틀린 순'], ['num', '번호순']], so)}</div>
  ${a.length ? `<div class="wl" style="margin-top:6px">${a.map(w => wordRow(w, `<span class="tag">최근 ${ws0(w).lw ? dlabel(ws0(w).lw) : '-'}</span><button class="tag" style="border:0;min-height:30px" data-a="noteRm" data-x="${w.id}">빼기</button>`)).join('')}</div>
  <button class="btn ghost wide" style="margin-top:16px" data-a="noteClear">오답노트 비우기</button>` : empty('오답노트가 비어 있어요. 멋져요!')}`;
};
SCR.fav = () => {
  const a = W.filter(w => ws0(w).f);
  return `<p class="mut">별표를 누른 단어가 여기에 모여요. 목록·카드·시험·듣기 어디서나 별표를 누를 수 있어요.</p>
  <div class="grid3" style="margin-top:12px"><button class="btn pri" data-a="favTest" ${a.length ? '' : 'disabled'}>시험</button><button class="btn" data-a="favCards" ${a.length ? '' : 'disabled'}>카드</button><button class="btn" data-a="favListen" ${a.length ? '' : 'disabled'}>듣기</button></div>
  ${a.length ? `<div class="wl" style="margin-top:6px">${a.map(w => wordRow(w)).join('')}</div><button class="btn ghost wide" style="margin-top:16px" data-a="favClear">즐겨찾기 전체 해제</button>` : empty('아직 즐겨찾기한 단어가 없어요.')}`;
};
SCR.memo = () => {
  const a = W.filter(w => ws0(w).m);
  return `<p class="mut">단어 상세 화면에서 쓴 메모를 모아 보여 줘요.</p>${a.length ? `<div class="wl" style="margin-top:6px">${a.map(w => wordRow(w, `<div class="sm" style="width:100%;background:var(--card);padding:8px 10px;border-radius:10px;white-space:pre-wrap">${esc(ws0(w).m)}</div>`)).join('')}</div>` : empty('메모한 단어가 없어요. 단어의 ⓘ 버튼을 눌러 메모를 남겨 보세요.')}`;
};
SCR.badges = () => `<p class="mut">${Object.keys(S.badges).length} / ${BADGES.length}개 달성 · 업적마다 50XP</p>
  <div class="stack" style="margin-top:12px">${BADGES.map(([id, n, d], i) => `<div class="badge ${S.badges[id] ? 'on' : ''}"><span class="bi">${S.badges[id] ? ic('trophy') : i + 1}</span><div><h3>${n}</h3><p class="sm mut">${d}${S.badges[id] ? ' · ' + new Date(S.badges[id]).toLocaleDateString('ko-KR') : ''}</p></div></div>`).join('')}</div>`;

/* ----- 설정 ----- */
SCR.settings = () => {
  const enVoices = Speech.voices.filter(v => /^en/i.test(v.lang));
  const eng = Speech.engine();
  return `${sec('화면')}<div class="card">
    ${field('테마', segBtns('set.theme', [['auto', '자동'], ['light', '밝게'], ['dark', '어둡게']]))}
    ${field('글자 크기', segBtns('set.fs', [[0.9, '작게'], [1, '보통'], [1.15, '크게']]))}
    ${tog('set.mlines', '뜻 번호마다 줄바꿈')}
    ${tog('set.calm', '애니메이션 줄이기')}
  </div>
  ${sec('음성')}<div class="card">
    ${field('음성 엔진', segBtns('set.engine', [['auto', '자동'], ['device', '기기 음성'], ['claude', 'Claude 음성'], ['off', '끄기']]))}
    <p class="note" style="margin:-6px 0 12px">지금 사용 중: ${{ device: '기기 음성', claude: 'Claude 음성', off: '음성 없음' }[eng]}${Speech.tts ? '' : ' · Claude 음성은 이 화면에서 쓸 수 없어요'}${Speech.dev ? ` · 기기 목소리 ${Speech.voices.length}개` : ' · 기기 음성 미지원'}</p>
    ${field('영어 발음', segBtns('set.accent', [['en-US', '미국식'], ['en-GB', '영국식']]))}
    ${enVoices.length ? `<div class="field"><label for="voiceSel" class="lab">영어 목소리 (기기)</label><select id="voiceSel" data-k="set.voice"><option value="">자동 선택</option>${enVoices.map(v => `<option value="${esc(v.name)}" ${S.set.voice === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></div>` : ''}
    <div class="field"><label for="rate" class="lab">말하기 속도 <b id="rateV">${S.set.rate.toFixed(1)}x</b></label><input type="range" id="rate" min="0.6" max="1.5" step="0.1" value="${S.set.rate}" data-k="set.rate"></div>
    <div class="row" style="margin-bottom:8px"><button class="btn" data-a="testVoice">${ic('vol')} 발음 테스트</button></div>
    ${tog('set.cardSpeak', '카드 자동 발음')}${tog('set.qSpeak', '시험 문제 자동 읽기')}${tog('set.ansSpeak', '채점 후 정답 발음')}
  </div>
  ${sec('피드백')}<div class="card">${tog('set.sound', '효과음')}${tog('set.vib', '진동', '지원하는 휴대폰만')}${tog('set.awake', '학습 중 화면 켜짐 유지', Wake.ok ? '지원됨' : '이 화면에서는 지원되지 않을 수 있어요')}</div>
  ${sec('목표')}<div class="card">${field('하루 목표 학습량 (문제+카드+듣기)', segBtns('set.goal', [[20, '20'], [50, '50'], [100, '100'], [150, '150'], [200, '200']]))}${field('추천 학습의 하루 새 단어 수', segBtns('set.newPer', [[5, '5개'], [10, '10개'], [20, '20개'], [40, '40개']]))}</div>
  ${sec('채점')}<div class="card">${tog('set.instant', '바로 채점 보기')}${tog('set.autoNext', '맞히면 자동으로 다음')}${tog('set.typo', '영어 1글자 오타 인정')}${tog('set.stem', '어미 생략 인정')}${tog('set.grad', '오답노트 자동 졸업 (3연속 정답)')}</div>
  ${sec('데이터')}<div class="card">
    <p class="sm">기기 저장: <b>${lsOK ? '정상' : '저장 안 됨 (이 화면을 닫으면 기록이 사라질 수 있어요. 백업 코드를 복사해 두세요)'}</b></p>
    <p class="sm" style="margin-top:4px">계정 동기화: <b>${{ on: '켜짐' + (Cloud.last ? ' · 마지막 ' + new Date(Cloud.last).toLocaleTimeString('ko-KR') : ''), load: '불러오는 중', err: '오류 (기기에는 저장돼요)', off: '사용 안 함' }[Cloud.state]}</b></p>
    <div class="stack" style="margin-top:12px"><button class="btn" data-a="go" data-x="backup">${ic('save')} 백업 · 복원</button><button class="btn" data-a="replayOnb">첫 실행 안내 다시 보기</button><button class="btn ghost" data-a="noteClear">오답노트 비우기</button><button class="btn bad" data-a="resetAll">학습 기록 전체 초기화</button></div>
  </div>`;
};
AFTER.settings = AFTER.listen = () => { const r = $('#rate'); if (r) r.addEventListener('input', () => { $('#rateV').textContent = (+r.value).toFixed(1) + 'x'; }); };

const backupCode = () => { try { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) { return ''; } };
SCR.backup = () => `<p class="mut">다른 기기로 옮기거나 혹시 모를 때를 위해 학습 기록을 글자 코드로 보관할 수 있어요.</p>
  ${sec('1. 백업 코드 복사')}
  <div class="card"><textarea id="bk" readonly aria-label="백업 코드" style="min-height:110px;font-size:12px">${esc(backupCode())}</textarea>
  <button class="btn pri wide" style="margin-top:8px" data-a="copyBk">${ic('copy')} 코드 복사</button><p class="note" style="margin-top:6px">복사한 코드를 메모장이나 카톡 나에게 보내기에 붙여 두세요. (${(backupCode().length / 1024).toFixed(1)}KB)</p></div>
  ${sec('2. 코드로 복원')}
  <div class="card"><textarea id="rs" placeholder="백업 코드를 여기에 붙여 넣으세요" aria-label="복원할 코드" style="min-height:110px"></textarea>
  <button class="btn wide" style="margin-top:8px" data-a="restore">복원하기</button><p class="note" style="margin-top:6px">복원하면 지금 기록은 코드의 기록으로 바뀌어요.</p></div>`;

SCR.help = () => `<div class="stack">
  ${[['1. 범위 고르기', '학습·시험·듣기 화면 맨 위의 범위 상자를 눌러 DAY를 하나 또는 여러 개 고르세요. 번호 범위(예: 0041~0060)나 필터(새 단어, 오답노트, 즐겨찾기 등)도 쓸 수 있고, 자주 쓰는 범위는 저장해 두면 편해요.'],
    ['2. 학습', '플래시카드는 탭하면 뒤집혀요. 오른쪽으로 밀면 "알아요", 왼쪽은 "몰라요". 몰라요 카드는 세트 끝에 다시 나와요. 단어 목록에서는 영어나 뜻을 가리고 하나씩 눌러 확인할 수 있어요.'],
    ['3. 시험', '방향(영어→뜻, 뜻→영어, 섞기)과 형식(4지선다, 직접 입력, O/X, 듣기, 철자 빈칸, 철자 배열, 모두 섞기)을 고르고 시작하세요. 직접 입력은 여러 뜻 중 하나만 맞아도 정답이에요. 괄호 속 설명은 몰라도 되고, [ ] 안 표현도 모두 인정해요.'],
    ['4. 차에서 듣기', '듣기 탭에서 시작하면 영어 → 뜻을 계속 읽어 줘요. 반복 횟수, 간격, 철자 읽기, 자동 종료 타이머를 정할 수 있어요. 운전 중에는 화면을 만지지 말고 소리로만 들어 주세요.'],
    ['5. 복습 시스템', '맞힐 때마다 숙련도가 한 단계 오르고(최대 5) 1·2·4·7·15일 뒤에 다시 복습하도록 잡혀요. 틀리면 1단계로 돌아가고 오답노트에 들어가요. 홈의 "오늘 복습" 숫자부터 처리하면 가장 효율적이에요.'],
    ['6. 기록 지키기', '기록은 이 기기에 자동 저장되고, Claude에서 열면 계정에도 동기화돼요. 더보기 → 백업 · 복원에서 코드를 복사해 두면 안전해요.'],
    ['휴대폰 앱처럼 쓰기 (인터넷 없이)', '설치용 주소를 휴대폰에서 열고 아이폰은 Safari의 공유 버튼 → "홈 화면에 추가", 안드로이드는 Chrome 메뉴(⋮) → "홈 화면에 추가" 또는 "앱 설치"를 누르세요. 한 번 연 뒤에는 와이파이·데이터 없이도 홈 화면 아이콘으로 열려요. Claude에서 쓰던 기록은 더보기 → 백업 · 복원에서 코드를 복사해 설치한 앱에 붙여 넣으면 옮겨져요.'],
    ['단축키 (PC)', '카드: 스페이스 뒤집기, ← 몰라요, → 알아요, Backspace 되돌리기 · 시험: 1~4 보기 선택, O/X, Enter 다음 · 듣기: 스페이스 재생/정지, ←/→ 이전/다음']]
    .map(([h, p]) => `<div class="card"><h3 style="margin-bottom:6px">${h}</h3><p>${p}</p></div>`).join('')}</div>`;

SCR.feats = () => `<input type="search" id="fq" placeholder="기능 검색 (예: 듣기, 오답)" aria-label="기능 검색" autocomplete="off">
  <div class="feat" id="fl">${FEATS.map(([g, items], gi) => `<section data-g><h3>${gi + 1}. ${g}</h3><ol start="${gi * 10 + 1}">${items.map(t => `<li>${esc(t)}</li>`).join('')}</ol></section>`).join('')}</div>`;
AFTER.feats = () => {
  $('#fq').addEventListener('input', e => {
    const q = e.target.value.trim();
    $$('#fl section').forEach(s => { let any = false; $$('li', s).forEach(li => { const m = !q || li.textContent.includes(q) || s.querySelector('h3').textContent.includes(q); li.classList.toggle('hide', !m); any = any || m; }); s.classList.toggle('hide', !any); });
  });
};
SCR.about = () => `<div class="card"><h2>차에서 단어</h2><p class="mut" style="margin-top:4px">버전 ${VERSION}</p>
  <div class="stack sm" style="margin-top:12px">
  <p>단어: ${W.length}개 · No.${W[0].id} ~ ${W[W.length - 1].id} · DAY ${pad(DAYS[0])} ~ DAY ${pad(DAYS[DAYS.length - 1])} (DAY 02~15·41~50은 40개, 16~35는 30개, 36~40은 20개, 51~60은 숙어 30개)</p>
  <p>사진에서 글자가 잘려 일부 뜻을 추정해 채운 단어: ${W.filter(w => w.guess).length}개 (단어 화면에 표시)</p>
  <p>헷갈리는 단어 묶음: ${CONF.length}개 · 업적: ${BADGES.length}개 · 기능: 200가지</p>
  <p>저장된 학습 데이터: ${(JSON.stringify(S).length / 1024).toFixed(1)}KB · 학습 기록 ${Object.keys(S.w).length}단어 · 시험 ${S.tests.length}회</p>
  <p>처음 사용: ${new Date(S.created || Date.now()).toLocaleDateString('ko-KR')}</p>
  <p>음성: ${{ device: '기기 음성', claude: 'Claude 음성', off: '없음' }[Speech.engine()]} · 동기화: ${Cloud.state === 'on' ? '켜짐' : '꺼짐'}</p>
  <p>외부 파일을 불러오지 않아 인터넷이 약해도 동작해요.</p></div></div>
  <p class="note" style="margin-top:12px">원본 사진에서 잘려 보인 0090 delicate, 0149 arrange의 3번 뜻은 일반적인 뜻으로 보충되어 있어요.</p>`;

function ideaSet(i, on) {
  const a = new Set(S.ideas || []); on ? a.add(i) : a.delete(i);
  S.ideas = [...a].sort((p, q) => p - q); save(); Cloud.picks();
  const c = $('#ideaCnt'); if (c) c.textContent = S.ideas.length;
}
const IDEAF = { all: '전체', rec: '추천', done: '이번에 반영', '새': '새 기능', '개선': '개선', '빼기': '빼기', mine: '내가 고른 것' };
function ideaShow(it, i) { const f = V.ideaF; return f === 'all' || (f === 'rec' && it.rec) || (f === 'done' && it.done) || (f === 'mine' && S.ideas.includes(i)) || f === it.k; }
SCR.ideas = () => {
  const picked = new Set(S.ideas || []);
  const kc = { '새': 'k-new', '개선': 'k-fix', '빼기': 'k-cut' };
  const groups = IDEA_G.map((g, gi) => {
    const rows = IDEAS.map((it, i) => [it, i]).filter(([it, i]) => it.g === gi && ideaShow(it, i));
    if (!rows.length) return '';
    return `<h3 style="margin:20px 0 4px">${gi + 1}. ${esc(g)}</h3>${rows.map(([it, i]) => `<label class="idea ${picked.has(i) ? 'on' : ''}"><input type="checkbox" data-idea="${i}" ${picked.has(i) ? 'checked' : ''} ${it.done ? 'disabled checked' : ''}><span class="tx"><span class="mut sm b">${i + 1}.</span> ${esc(it.t)}<br><span class="tag ${kc[it.k]}">${it.k === '새' ? '새 기능' : it.k}</span>${it.rec ? ' <span class="tag k-rec">추천</span>' : ''}${it.done ? ' <span class="tag k-done">이번에 반영</span>' : ''}</span></label>`).join('')}`;
  }).join('');
  const nRec = IDEAS.filter(x => x.rec).length, nCut = IDEAS.filter(x => x.k === '빼기').length, nDone = IDEAS.filter(x => x.done).length;
  return `<div class="card"><p>다음에 바꾸거나 더할 것 ${IDEAS.length}가지예요. 원하는 것에 체크하고 ${Cloud.ready ? 'Claude에게 <b>"골랐어"</b>라고 말해 주세요.' : '<b>고른 것 복사</b>를 눌러 Claude에게 붙여 넣어 주세요.'}</p>
    <p class="mut sm" style="margin-top:6px">추천 ${nRec}개 · 빼기 제안 ${nCut}개 · 이번에 반영 ${nDone}개 · 지금 <b id="ideaCnt">${picked.size}</b>개 고름</p>
    <div class="row" style="margin-top:12px"><button class="btn" data-a="ideaRec">${ic('star')} 추천만 모두 고르기</button><button class="btn ghost" data-a="ideaNone">선택 해제</button><button class="btn ghost" data-a="ideaCopy">${ic('copy')} 고른 것 복사</button></div></div>
  <div style="margin-top:12px">${segBtns('_ideaF', Object.entries(IDEAF), V.ideaF)}</div>
  ${groups || empty('조건에 맞는 아이디어가 없어요.')}`;
};

/* ===== 첫 실행 안내 ===== */
const ONB = [
  ['반가워요!', `DAY 02 ~ DAY 60의 ${W.length}단어·숙어를 휴대폰으로 학습하고 시험 보는 앱이에요. 아래 탭에서 홈 · 학습 · 시험 · 듣기 · 더보기로 이동해요.`],
  ['범위부터 고르세요', '학습·시험·듣기 화면 맨 위 노란 숫자가 있는 상자를 누르면 DAY를 여러 개 골라 묶을 수 있어요.'],
  ['차에서는 듣기 탭', '시작만 눌러 두면 영어 → 뜻을 계속 읽어 줘요. 운전 중에는 화면을 만지지 마세요!']
];
function onboarding() {
  const [h, p] = ONB[V.onb];
  sheet(`<div class="grab"></div><p class="mut sm b">${V.onb + 1} / ${ONB.length}</p><h1 style="margin:6px 0 10px">${h}</h1><p>${p}</p>
  <div class="grid2" style="margin-top:20px"><button class="btn" data-a="onbSkip">건너뛰기</button><button class="btn pri" data-a="onbNext">${V.onb < ONB.length - 1 ? '다음' : '시작하기'}</button></div>`, true);
}

/* ===== 동작 ===== */
function setK(path, v) {
  const [a, b] = path.split('.');
  if (a === '_noteSort') { V.noteSort = v; rerender(); return; }
  if (a === '_ideaF') { V.ideaF = v; rerender(); return; }
  S[a][b] = v;
  if (a === 'scope' && b === 'mode' && v === 'day' && !S.scope.days.length) S.scope.days = [2];
  save();
  if (a === 'set') applySettings();
  if (path === 'set.rate') return;
  rerender();
}
const ACT = {
  gotab: (x) => go(x), go: (x) => { V.review = false; go(x); },
  back: async () => {
    if (V.scr === 'quiz' && T && (T.kind === 'quiz' || T.kind === 'conf')) {
      if (!await ask('시험을 그만둘까요?', { sub: '지금까지 푼 문제는 저장돼요. 홈에서 이어서 풀 수 있어요.', ok: '그만두기', cancel: '계속 풀기' })) return;
    } else if (V.scr === 'quiz' && T) { finish(); return; }
    go(V.tab);
  },
  seg: (x, el) => setK(el.dataset.k, el.dataset.n ? +x : x),
  day: (x) => { const d = +x, a = S.scope.days; S.scope.days = a.includes(d) ? a.filter(v => v !== d) : [...a, d].sort((p, q) => p - q); save(); rerender(); },
  dayall: () => { S.scope.days = [...DAYS]; save(); rerender(); },
  daynone: () => { S.scope.days = []; save(); rerender(); },
  dayg: (x) => { const [a, b] = x.split('-').map(Number), ds = DAYS.filter(d => d >= a && d <= b), all = ds.every(d => S.scope.days.includes(d)); S.scope.days = all ? S.scope.days.filter(d => !ds.includes(d)) : [...new Set([...S.scope.days, ...ds])].sort((p, q) => p - q); save(); rerender(); },
  dayStudy: (x) => { S.scope = { ...S.scope, mode: 'day', days: [+x], filter: 'all' }; V.scopeOpen = false; save(); go('study'); toast(`DAY ${pad(x)}로 범위를 바꿨어요`); },
  presetSave: async () => { const n = await ask('이 범위를 어떤 이름으로 저장할까요?', { input: scopeLabel(), ok: '저장' }); if (n) { S.presets.push({ name: n.slice(0, 20), sc: JSON.parse(JSON.stringify(S.scope)) }); save(); rerender(); toast('범위를 저장했어요'); } },
  presetLoad: (x) => { const p = S.presets[+x]; if (!p) return; S.scope = { ...S.scope, ...JSON.parse(JSON.stringify(p.sc)) }; save(); rerender(); toast(`'${p.name}' 범위를 불러왔어요`); },
  presetDel: async (x) => { const p = S.presets[+x]; if (p && await ask(`'${p.name}' 범위를 지울까요?`, { ok: '지우기', danger: true })) { S.presets.splice(+x, 1); save(); rerender(); } },
  say: (x, t) => { const w = MAP[x]; if (w) speakBtn(t, sayEn(w)); },
  sayko: (x, t) => { const w = MAP[x]; if (w) speakBtn(t, sayKo(w)); },
  spell: (x, t) => { const w = MAP[x]; if (w) speakBtn(t, saySpell(w)); },
  word: (x) => openWord(x), closeOvl: () => closeOvl(),
  star: (x) => {
    const w = MAP[x], s = ws(w); s.f = s.f ? 0 : 1; save(); vib(8);
    $$(`[data-a="star"][data-x="${x}"]`).forEach(b => { b.classList.toggle('on', !!s.f); b.setAttribute('aria-pressed', !!s.f); b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 400); });
    toast(s.f ? '즐겨찾기에 추가했어요' : '즐겨찾기에서 뺐어요'); V.sheetDirty = true;
    if (V.scr === 'fav' && ovl.classList.contains('hide')) rerender();
  },
  noteTog: (x) => { const w = MAP[x], s = ws(w); s.n = s.n ? 0 : 1; s.ns = 0; save(); V.sheetDirty = true; openWord(x); toast(s.n ? '오답노트에 넣었어요' : '오답노트에서 뺐어요'); },
  noteRm: (x) => { const s = ws(MAP[x]); s.n = 0; s.ns = 0; save(); rerender(); },
  noteClear: async () => { if (await ask('오답노트를 모두 비울까요?', { ok: '비우기', danger: true })) { Object.values(S.w).forEach(s => { s.n = 0; s.ns = 0; }); save(); rerender(); toast('오답노트를 비웠어요'); } },
  favClear: async () => { if (await ask('즐겨찾기를 모두 해제할까요?', { ok: '해제', danger: true })) { Object.values(S.w).forEach(s => s.f = 0); save(); rerender(); } },
  reveal: (x, el) => { V.list.shown.add(x + el.dataset.r); const y = scrollY; $('#lbody').innerHTML = listBody(); scrollTo(0, y); },
  lpos: (x) => { V.list.pos = x; rerender(); },
  lhide: (x) => { V.list[x] = !V.list[x]; V.list.shown.clear(); rerender(); },
  // 카드
  startCards: () => startCards(scopeList()),
  startCardsAgain: () => startCards([...new Set(C.ids)].map(id => MAP[id]), C.label, { noLast: true }),
  cardsDont: () => startCards([...new Set(C.dont)].map(id => MAP[id]), '몰라요 다시 · ' + C.label, { noLast: true }),
  flip: () => { if (V.noClick && Date.now() - V.noClick < 400) return; flipCard(); },
  cmark: (x) => cmark(x === '1'), cundo: () => cundo(),
  mini: () => startMini(), miniCancel: () => { C.noAuto = true; clearTimeout(TM.mini); rerender(); },
  recommend: () => { const r = recommend(); if (!r.words.length) { toast('추천할 단어가 없어요. 모두 외웠어요!'); return; } startCards(r.words, '오늘의 추천 학습', { keepOrder: true }); },
  // 시험
  startTest: () => startQuiz(scopeList(), S.tcfg, `${scopeLabel()} · ${DIRL[S.tcfg.dir]} ${FMTL[S.tcfg.fmt]}`),
  quick10: () => { let a = scopeList(); if (!a.length) { a = W; toast('범위가 비어 있어서 전체에서 냈어요'); } startQuiz(a, { ...S.tcfg, fmt: 'mc', num: 10, order: 'rand', time: 0 }, `빠른 10문제 · ${scopeLabel()}`); },
  speed: () => { let a = scopeList(); if (a.length < 4) a = W; startQuiz(a, { dir: 'mix', fmt: 'mc', num: 0, order: 'rand', time: 0 }, '60초 스피드 퀴즈', 'speed'); },
  surv: () => { let a = scopeList(); if (a.length < 4) a = W; startQuiz(a, { dir: 'mix', fmt: 'mcox', num: 0, order: 'rand', time: 0 }, '서바이벌', 'surv'); },
  match: () => startMatch(), mt: (x) => matchTap(+x),
  confQuiz: () => startQuiz(W, { dir: 'ke', fmt: 'conf', num: 20, order: 'rand', time: 0 }, '헷갈리는 단어 퀴즈', 'conf'),
  dueReview: () => { const a = W.filter(isDue); if (!a.length) { toast('오늘 복습할 단어가 없어요. 새 단어를 학습해 보세요!'); return; } startQuiz(a, { ...S.tcfg, num: 0 }, '오늘 복습'); },
  noteTest: () => { const a = W.filter(w => ws0(w).n); if (!a.length) { toast('오답노트가 비어 있어요'); return; } startQuiz(a, { ...S.tcfg, num: 0 }, '오답노트 시험'); },
  favTest: () => { const a = W.filter(w => ws0(w).f); if (!a.length) { toast('즐겨찾기한 단어가 없어요'); return; } startQuiz(a, { ...S.tcfg, num: 0 }, '즐겨찾기 시험'); },
  noteCards: () => startCards(W.filter(w => ws0(w).n), '오답노트'), favCards: () => startCards(W.filter(w => ws0(w).f), '즐겨찾기'),
  noteListen: () => startListen(W.filter(w => ws0(w).n), '오답노트'), favListen: () => startListen(W.filter(w => ws0(w).f), '즐겨찾기'),
  pick: (x) => pickOpt(+x), ox: (x) => oxAns(x === '1'), next: () => next(), hint: () => useHint(), skip: () => answer(false, '(모르겠어요)'), override: () => override(),
  qsay: (x, t) => { if (T) speakBtn(t, sayEn(MAP[T.qs[T.i].id])); },
  tile: (x) => tileTap(+x), tileBack: () => { if (T) { T.tu.pop(); rerender(); } }, tileClear: () => { if (T) { T.tu = []; rerender(); } },
  resume: () => { T = S.sess; if (!T) return; T.qs.forEach(q => delete q.dl); T.fb = null; T.tu = []; T.spoke = -1; if (T.ans[T.i]) T.i++; if (T.i >= T.qs.length) { finish(); return; } go('quiz'); },
  resumeCard: () => { const c = S.csess; if (!c) return; C = { ...c, flip: false, spoke: -1, noAuto: false }; delete C.t; markDone('startCards'); go('card'); },
  dropCSess: async () => { if (await ask('보던 카드를 버릴까요?', { ok: '버리기', danger: true })) { S.csess = null; save(); rerender(); } },
  resumeListen: () => { const s = S.lsess; if (!s) return; AP.unlock(); L = { ids: s.ids.filter(id => MAP[id]), i: Math.min(s.i, s.ids.length - 1), playing: true, run: 0, count: 0, durs: [], show: false, label: s.label, sleepAt: S.lcfg.sleep ? Date.now() + S.lcfg.sleep * 60000 : 0 }; markDone('startListen'); go('player'); lloop(); },
  dropLSess: async () => { if (await ask('듣던 위치를 버릴까요?', { ok: '버리기', danger: true })) { S.lsess = null; save(); rerender(); } },
  dropSess: async () => { if (await ask('풀던 시험을 버릴까요?', { ok: '버리기', danger: true })) { S.sess = null; save(); rerender(); } },
  continue: () => {
    const l = S.last; if (!l) return; if (l.scope) S.scope = { ...S.scope, ...l.scope };
    if (l.kind === 'card') startCards(scopeList());
    else if (l.kind === 'listen') startListen(scopeList());
    else if (l.kind === 'conf') ACT.confQuiz();
    else startQuiz(scopeList(), { ...S.tcfg, ...(l.cfg || {}) }, l.label);
  },
  // 결과
  retryWrong: () => { const t = R.T, ws2 = [...new Set(t.ans.filter(a => a && !a.ok).map(a => a.id))].map(id => MAP[id]); if (t.kind === 'conf') startQuiz(W, t.cfg, t.label, 'conf'); else startQuiz(ws2, { ...t.cfg, num: 0 }, '틀린 문제 다시 · ' + t.label.replace(/^틀린 문제 다시 · /, ''), 'quiz', { noLast: true }); },
  retrySame: () => { const t = R.T; startQuiz(t.pool.map(id => MAP[id]), t.cfg, t.label, t.kind); },
  wrongCards: () => { const ws2 = [...new Set(R.T.ans.filter(a => a && !a.ok).map(a => a.id))].map(id => MAP[id]); startCards(ws2, '틀린 단어', { noLast: true }); },
  toggleReview: () => { V.review = !V.review; rerender(); },
  copyRes: (x, btn) => {
    const { T: t, n, c, pct, ms } = R; const wrong = [...new Set(t.ans.filter(a => a && !a.ok).map(a => a.id))].map(id => MAP[id]);
    const txt = `[단어 시험] ${t.label}\n${c}/${n} (${pct}%) · ${mmss(ms)}\n${wrong.length ? '틀린 단어: ' + wrong.map(w => `${w.en}(${w.short})`).join(', ') : '틀린 단어 없음!'}`;
    copyText(txt, btn);
  },
  // 듣기
  startListen: () => startListen(scopeList()),
  lpp: () => lpp(), lnext: () => lmove(1), lprev: () => lmove(-1),
  audioGet: (x, el) => audioPrefetch(el),
  lrate: (x) => { S.set.rate = Math.round(Math.min(1.5, Math.max(.6, S.set.rate + (+x) * .1)) * 10) / 10; save(); render(); },
  // 설정
  testVoice: (x, t) => speakBtn(t, Speech.say([{ t: 'Practice makes perfect.', l: 'en' }, { t: '연습하면 완벽해져요.', l: 'ko' }])),
  copyBk: (x, btn) => copyText(backupCode(), btn),
  restore: async () => {
    const v = ($('#rs').value || '').trim(); if (!v) { toast('코드를 붙여 넣어 주세요'); return; }
    let r; try { r = JSON.parse(decodeURIComponent(escape(atob(v.replace(/\s/g, ''))))); } catch (e) { toast('코드가 올바르지 않아요'); return; }
    if (!r || !r.v || !r.w) { toast('코드가 올바르지 않아요'); return; }
    if (!await ask('이 코드로 복원할까요?', { sub: `학습 기록 ${Object.keys(r.w).length}단어 · 시험 ${(r.tests || []).length}회`, ok: '복원' })) return;
    S = merge(r); save(); flush(); applySettings(); go('home'); toast('복원했어요');
  },
  resetAll: async () => {
    if (!await ask('학습 기록을 모두 지울까요?', { sub: '숙련도, 오답노트, 즐겨찾기, 메모, 통계, 업적이 모두 사라져요. 설정은 남아요.', ok: '모두 지우기', danger: true })) return;
    if (!await ask('정말로 지울까요? 되돌릴 수 없어요.', { ok: '네, 지울게요', danger: true })) return;
    const f = fresh(); S = { ...f, set: S.set, onb: 1, updated: Date.now() }; save(); go('home'); toast('초기화했어요');
  },
  replayOnb: () => { V.onb = 0; onboarding(); },
  ideaRec: () => { S.ideas = [...new Set([...(S.ideas || []), ...IDEAS.map((x, i) => x.rec && !x.done ? i : -1).filter(i => i >= 0)])].sort((p, q) => p - q); save(); Cloud.picks(); rerender(); toast('추천 아이디어를 모두 골랐어요'); },
  ideaNone: async () => { if (await ask('고른 아이디어를 모두 해제할까요?', { ok: '해제' })) { S.ideas = []; save(); Cloud.picks(); rerender(); } },
  ideaCopy: (x, btn) => { if (!S.ideas.length) { toast('아직 고른 아이디어가 없어요'); return; } copyText('[고른 개선 아이디어]\n' + S.ideas.map(i => `${i + 1}. ${IDEAS[i].t}`).join('\n'), btn); },
  onbNext: () => { if (V.onb < ONB.length - 1) { V.onb++; onboarding(); } else ACT.onbSkip(); },
  onbSkip: () => { S.onb = 1; save(); closeOvl(); }
};
async function copyText(txt, btn) {
  try {
    await navigator.clipboard.writeText(txt); toast('복사했어요');
    if (btn) { const h = btn.innerHTML; btn.innerHTML = ic('check2') + ' 복사됨'; btn.classList.add('done-ok'); setTimeout(() => { btn.innerHTML = h; btn.classList.remove('done-ok'); }, 2000); }
  }
  catch (e) {
    sheet(`<div class="grab"></div><h3>아래 글을 길게 눌러 복사하세요</h3><textarea id="cpy" readonly style="margin-top:10px;min-height:160px;font-size:13px">${esc(txt)}</textarea><button class="btn wide" style="margin-top:10px" data-a="closeOvl">닫기</button>`);
    setTimeout(() => { const t = $('#cpy'); t?.focus(); t?.select(); }, 60);
  }
}

/* ===== 이벤트 ===== */
const NAV = new Set(['go', 'gotab', 'back', 'word', 'dayStudy']);
const TRACK = new Set(['recommend', 'startCards', 'startTest', 'startListen', 'quick10', 'speed', 'surv', 'match', 'confQuiz', 'dueReview', 'noteTest', 'favTest', 'noteCards', 'favCards', 'noteListen', 'favListen', 'continue']);
document.addEventListener('touchstart', () => { }, { passive: true }); // 아이폰에서 눌림 효과가 보이게
document.addEventListener('click', e => {
  const t = e.target.closest('[data-a]'); if (!t || t.disabled) return;
  const a = t.dataset.a, f = ACT[a]; if (!f) return;
  if (t.tagName === 'A') return;
  e.preventDefault();
  if (a !== 'flip' && a !== 'reveal') { t.classList.remove('pressed'); void t.offsetWidth; t.classList.add('pressed'); setTimeout(() => t.classList.remove('pressed'), 450); }
  const run = () => {
    const before = V.scr;
    f(t.dataset.x, t, e);
    if (TRACK.has(a) && FOCUS.has(V.scr) && V.scr !== before) { markDone(a); save(); }
  };
  if (NAV.has(a)) setTimeout(run, 120); else run();
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.idea !== undefined) { ideaSet(+el.dataset.idea, el.checked); el.closest('.idea')?.classList.toggle('on', el.checked); return; }
  if (!el.dataset.k || el.id === 'memo') return;
  let v = el.type === 'checkbox' ? el.checked : el.value;
  if (el.type === 'range' || el.dataset.num) v = +v;
  if (el.dataset.num && (isNaN(v) || v < NMIN || v > NMAX)) { v = Math.min(NMAX, Math.max(NMIN, v || NMIN)); }
  setK(el.dataset.k, v);
});
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'af') submitAns(); });
document.addEventListener('toggle', e => { if (e.target.id === 'scope') V.scopeOpen = e.target.open; }, true);
document.addEventListener('keydown', e => {
  if (!ovl.classList.contains('hide')) { if (e.key === 'Escape') closeOvl(); return; }
  if (e.target.matches('input,textarea,select')) return;
  if (e.target.matches('button') && (e.key === 'Enter' || e.key === ' ') && !(V.scr === 'quiz' && T?.fb)) return;
  const k = e.key;
  if (V.scr === 'card' && C && C.i < C.ids.length) {
    if (k === ' ' || k === 'Enter') { e.preventDefault(); flipCard(); } else if (k === 'ArrowRight') cmark(true); else if (k === 'ArrowLeft') cmark(false); else if (k === 'Backspace') cundo();
  } else if (V.scr === 'quiz' && T) {
    const q = T.qs[T.i];
    if (T.fb) { if (k === 'Enter' || k === ' ' || k === 'ArrowRight') { e.preventDefault(); next(); } }
    else if (/^[1-4]$/.test(k) && q.o) pickOpt(+k - 1);
    else if (q.t === 'ox' && /^[ox]$/i.test(k)) oxAns(k.toLowerCase() === 'o');
    else if (q.t === 'tiles' && /^[a-z]$/i.test(k)) { const i = [...q.tl].findIndex((ch, j) => ch === k.toLowerCase() && !T.tu.includes(j)); if (i >= 0) tileTap(i); }
    else if (q.t === 'tiles' && k === 'Backspace') { T.tu.pop(); rerender(); }
  } else if (V.scr === 'player' && L) {
    if (k === ' ') { e.preventDefault(); lpp(); } else if (k === 'ArrowRight') lmove(1); else if (k === 'ArrowLeft') lmove(-1);
  }
});
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TABS.some(t => t[0] === h) && V.scr !== h && !FOCUS.has(V.scr)) go(h); });
addEventListener('claude:export', e => { try { e.detail.setRows('#main', W.map(w => ({ '번호': w.id, '단어': w.en, '뜻': w.ko, 'DAY': 'DAY ' + pad(w.day), '상태': STL[status(w)], '즐겨찾기': ws0(w).f ? '★' : '', '틀린 횟수': ws0(w).x, '메모': ws0(w).m || '' }))); } catch (er) { } });
// 학습 시간 누적
setInterval(() => { if (document.visibilityState === 'visible' && FOCUS.has(V.scr) && (V.scr !== 'player' || L?.playing)) tlog().ms += 5000; }, 5000);
function onCaps() { renderTop(); if (['settings', 'about', 'test', 'listen'].includes(V.scr)) rerender(); }
function onCloudLoad() { applySettings(); if (!FOCUS.has(V.scr)) rerender(); toast('계정에 저장된 학습 기록을 불러왔어요'); }

/* ===== 200가지 기능 목록 ===== */
const FEATS = [
  ['학습 범위', ['DAY 하나만 골라 학습', '여러 DAY를 묶어서 학습·시험', 'DAY 전체 선택 / 선택 해제', '번호 범위로 지정 (예: 0041~0060)', '필터: 새 단어만', '필터: 아직 못 외운 단어만', '필터: 오늘 복습할 단어만', '필터: 오답노트 / 즐겨찾기 단어만', '자주 쓰는 범위를 이름 붙여 저장·불러오기·삭제', '범위의 단어 수와 DAY별 암기 수를 바로 표시']],
  ['플래시카드', ['탭해서 카드 뒤집기', '앞면을 영어 / 뜻 / 랜덤으로 선택', '오른쪽으로 밀면 알아요, 왼쪽은 몰라요', '크게 누르는 알아요·몰라요 버튼', '되돌리기 (마지막 판정 취소)', '무작위 / 번호순 순서', '진행 막대와 남은 장수', '자동 넘김 (3·5·8초)', '몰라요 카드는 세트 끝에 다시 나옴 (최대 2번)', '세트가 끝나면 알아요·몰라요 요약']],
  ['단어 목록', ['범위 안 단어를 한눈에 보기', '영어 가리기 (눌러서 하나씩 확인)', '뜻 가리기 (눌러서 하나씩 확인)', '영어·한국어 검색', '품사 필터 (동사·명사·형용사·부사·전치사)', '정렬: 번호순·알파벳순·많이 틀린 순·숙련도 낮은 순', '단어를 누르면 발음', '별표로 즐겨찾기', '암기 상태 배지 (새 단어·학습 중·복습·암기 완료)', '품사별 단어 개수 표시']],
  ['차에서 듣기', ['영어 → 뜻 순서로 자동 낭독', '뜻 → 영어 / 영어만 순서 선택', '한 단어 반복 1~3번', '단어 사이 간격 조절 (짧게~아주 길게)', '철자 읽어 주기 (S. T. R. I. V. E.)', '크게 누르기 쉬운 이전·재생·다음 버튼', '큰 글씨 화면, 뜻은 읽을 때 나타나게 선택', '끝나면 처음부터 무한 반복', '자동 종료 타이머 (10·20·30·60분)', '들은 단어 수와 남은 시간 예상']],
  ['시험 설정', ['영어 보고 뜻 맞히기', '뜻 보고 영어 맞히기', '방향 섞기', '4지선다', '직접 입력 (주관식)', 'O/X 퀴즈', '듣기 시험 (발음 듣고 뜻 고르기)', '문항 수 10·20·30·40·전체', '출제 순서 무작위 / 번호순', '문항당 제한 시간 5·10·15초 (입력형은 2배)']],
  ['시험 진행', ['같은 품사로 헷갈리는 오답 보기 만들기', '뜻이 겹치는 단어는 보기에서 빼서 정답이 둘이 되지 않게', '바로 채점 + 전체 뜻 해설', '맞히면 자동으로 다음 문제', '정답·오답 효과음', '틀리면 진동', '남은 시간 막대', '모르겠어요 버튼', '힌트 (보기 2개 지우기 / 첫 글자 / 철자 한 글자씩)', '연속 정답 콤보 표시']],
  ['채점', ['여러 뜻 중 하나만 맞아도 정답', '띄어쓰기 무시', '괄호 속 보충 설명은 몰라도 정답', '[ ] 바꿔 쓰는 표현 모두 인정 (집중하다·집중시키다)', "'하다'·'의' 같은 어미 생략 인정 (끄기 가능)", '영어 대소문자 무시', '영어 철자 1글자 오타 인정 (끄기 가능)', "'내 답도 맞아요'로 직접 정답 처리", '쉼표로 여러 뜻을 적어도 하나만 맞으면 정답', '정답일 때도 전체 뜻 보여 주기']],
  ['시험 결과', ['점수·정답률·등급 (S~D)', '걸린 시간과 최고 콤보', '틀린 단어 목록', '틀린 문제만 다시 시험', '같은 설정으로 다시 시험', '틀린 단어를 카드로 복습', '결과를 글로 복사 (공유용)', '같은 범위·설정의 이전 최고 기록과 비교', 'DAY별 정답률 분석', '문제별 리뷰 (내 답 vs 정답)']],
  ['오답노트', ['틀린 단어 자동 등록', '틀린 횟수 표시', '3번 연속 맞히면 자동 졸업 (끄기 가능)', '단어 상세에서 직접 넣기·빼기', '오답노트로 바로 시험', '오답노트로 바로 듣기', '오답노트로 카드 학습', '많이 틀린 순·최근 틀린 순·번호순 정렬', '최근 틀린 날짜 표시', '오답노트 한 번에 비우기']],
  ['즐겨찾기 & 메모', ['어디서나 별표 (목록·카드·시험·듣기·상세)', '즐겨찾기 모아 보기', '즐겨찾기만 시험', '즐겨찾기만 듣기', '즐겨찾기 카드 학습', '즐겨찾기 전체 해제', '단어별 내 메모 (자동 저장)', '메모한 단어 모아 보기', '목록에서 메모 있는 단어 표시', '시험 중에도 단어 상세·메모 열기']],
  ['간격 반복 복습', ['5단계 숙련도 (라이트너 방식)', '맞히면 한 단계 위, 틀리면 1단계로', '복습 주기 1·2·4·7·15일', '홈에 오늘 복습할 단어 수', '복습 예정 단어만 바로 시험', '단어별 다음 복습일 표시', '단어별 숙련도 막대', '카드의 알아요·몰라요도 숙련도에 반영', 'DAY별 암기율 막대', '학습 상태 4단계 구분']],
  ['통계', ['학습한 단어 수', '전체 정답률', '연속 학습일', '최근 14일 학습량 그래프', '시험 기록 목록 (최근 30개)', '암기 상태 분포 막대', '누적 학습 시간', '가장 많이 틀린 단어 TOP 10', '오늘 푼 문제 수', '게임·듣기 최고 기록 모음']],
  ['목표 & 동기부여', ['하루 목표 학습량 설정', '홈의 목표 달성 링', '목표 달성 업적', '업적 18개', '경험치와 레벨', '만점·업적 달성 때 축하 효과', '매일 바뀌는 오늘의 단어', '매일 바뀌는 격려 한마디', '최근 5주 학습 달력', '이어서 하기 (마지막 학습 바로 다시)']],
  ['발음 · 음성', ['영어 발음 듣기', '한국어 뜻 읽어 주기', '말하기 속도 조절 (0.6~1.5배)', '미국식 / 영국식 발음 선택', '기기 목소리 직접 선택', '카드가 나올 때 자동 발음', '시험 문제 자동 읽기', '채점 후 정답 발음', '음성 끄기', '기기 음성이 없으면 Claude 음성으로 자동 전환']],
  ['화면 & 편의', ['밝게 / 어둡게 / 자동 테마', '글자 크기 3단계', '한 손으로 쓰는 하단 탭', '44px 이상 큰 터치 영역', '학습 중 화면 꺼짐 방지 (지원 기기)', '진동 켜기·끄기', '애니메이션 줄이기', 'PC 키보드 단축키 (스페이스·화살표·1~4·O/X·Enter)', '품사별 색깔 배지', '뜻 번호마다 줄바꿈 보기']],
  ['데이터', ['자동 저장', 'Claude 계정으로 기기 간 동기화', '백업 코드 복사', '백업 코드로 복원', '학습 기록 전체 초기화 (두 번 확인)', '시험 설정 기억', '듣기·카드 설정 기억', '저장 상태 표시 (기기·계정)', '외부 파일 없이 동작', '진행 중인 시험 이어서 풀기 (앱을 닫아도)']],
  ['게임', ['짝 맞추기 (영어-뜻 6쌍)', '짝 맞추기 최단 기록', '60초 스피드 퀴즈', '하트 3개 서바이벌 (4지선다+O/X)', '철자 빈칸 채우기', '철자 배열 (글자 타일 누르기)', '모든 형식 섞어서 시험', '헷갈리는 단어 묶음 보기', '헷갈리는 단어 퀴즈', '게임 결과도 통계·경험치에 반영']],
  ['단어 정보', ['단어 상세 화면', '품사와 뜻 개수 표시', '뜻이 비슷한 단어 자동 연결', '철자가 비슷한 단어 자동 연결', '헷갈리기 쉬운 짝 표시', '같은 DAY 이전·다음 단어로 이동', '발음·뜻 듣기·철자 읽기 버튼', '본 횟수·맞힘·틀림 기록', '마지막 학습일 표시', '네이버 영어사전 바로가기']],
  ['학습 흐름', ['오늘의 추천 학습 (복습 + 새 단어 자동 구성)', '하루 새 단어 수 설정', '카드 학습 후 미니 테스트 자동 시작', 'DAY 막대를 누르면 그 DAY 학습으로 바로 이동', '잠금 없이 아무 DAY나 자유롭게', '무작위 10문제 빠른 시험', '시험 중 나가기 확인', '카드에서 몰라요 단어만 다시 보기', '처음 쓰는 사람을 위한 안내', '주소 끝 #listen 등으로 탭 바로 열기']],
  ['접근성 & 기타', ['화면 낭독기용 이름표', '키보드 포커스 표시', '가로 화면 대응', '아이폰 노치·홈 바 안전 영역 대응', '글자를 키워도 깨지지 않는 배치', '사용법 화면', '기능 200가지 목록 (검색 가능)', '앱 정보 (버전·데이터 크기)', '전체 단어표 내보내기 지원', '시스템 다크 모드·동작 줄이기 설정 자동 따르기']]
];

/* ===== 시작 ===== */
applySettings();
Speech.init();
{ const h = location.hash.slice(1); if (TABS.some(t => t[0] === h)) { V.tab = V.scr = h; } }
render();
if (!S.onb) onboarding();
Cloud.init();
