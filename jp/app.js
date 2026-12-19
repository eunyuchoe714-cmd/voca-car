'use strict';
/* ===== 기본 도구 ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const pad = n => String(n).padStart(2, '0');
const VERSION = '1.2.0';

/* ===== 가나 · 로마자 ===== */
const toHira = s => String(s).replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const toKata = s => String(s).replace(/[\u3041-\u3096]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
const K2R = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o', か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no', は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo', ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po', ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゔ: 'vu'
};
const SMALL_Y = { ゃ: 'a', ゅ: 'u', ょ: 'o' };
function kana2ro(s) {
  s = toHira(s); let out = '', sok = false;
  const emit = r => { if (sok) { out += r.startsWith('ch') ? 't' : r[0]; sok = false; } out += r; };
  for (let i = 0; i < s.length; i++) {
    const c = s[i], n = s[i + 1];
    if (c === 'っ') { sok = true; continue; }
    if (c === 'ー') { const m = out.match(/[aeiou]$/); out += m ? m[0] : '-'; continue; }
    if (n && SMALL_Y[n] && K2R[c] && /i$/.test(K2R[c]) && c !== 'い') {
      const b = K2R[c].slice(0, -1);
      emit(/^(sh|ch|j)$/.test(b) ? b + SMALL_Y[n] : b + 'y' + SMALL_Y[n]); i++; continue;
    }
    if (n && 'ぁぃぇぉ'.includes(n) && (c === 'ふ' || c === 'て' || c === 'で' || c === 'し' || c === 'じ' || c === 'ち')) {
      const b = { ふ: 'f', て: 't', で: 'd', し: 'sh', じ: 'j', ち: 'ch' }[c]; emit(b + K2R[n]); i++; continue;
    }
    if (K2R[c] !== undefined) emit(K2R[c]); else { sok = false; out += c; }
  }
  return out;
}
const R2K = {};
for (const [k, r] of Object.entries(K2R)) if (!'ぁぃぅぇぉぢづ'.includes(k)) R2K[r] = k;
Object.assign(R2K, {
  o: 'お', si: 'し', ti: 'ち', tu: 'つ', hu: 'ふ', zi: 'じ', di: 'ぢ', du: 'づ', wo: 'を', fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ',
  la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ', xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', ltu: 'っ', xtu: 'っ',
  lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', she: 'しぇ', je: 'じぇ', che: 'ちぇ', ye: 'いぇ', va: 'ゔぁ', vi: 'ゔぃ', ve: 'ゔぇ', vo: 'ゔぉ', thi: 'てぃ', dhi: 'でぃ'
});
for (const [c, k] of Object.entries({ k: 'き', s: 'し', sh: 'し', c: 'ち', ch: 'ち', t: 'ち', n: 'に', h: 'ひ', m: 'み', r: 'り', g: 'ぎ', z: 'じ', j: 'じ', b: 'び', p: 'ぴ', d: 'ぢ' }))
  for (const [sm, v] of [['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']]) {
    if (c === 'sh' || c === 'ch' || c === 'j') R2K[c + v] = k + sm; else R2K[c + 'y' + v] = k + sm;
    if (c === 'j') R2K['jy' + v] = k + sm;
  }
function ro2kana(s) {
  s = String(s).toLowerCase(); let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '-' || c === 'ー') { out += 'ー'; i++; continue; }
    if (c === "'") { i++; continue; }
    if (c === 'n') {
      const nx = s[i + 1];
      if (nx === 'n') { out += 'ん'; i += (s[i + 2] && /[aiueoy]/.test(s[i + 2])) ? 1 : 2; continue; }
      if (!nx || !/[aiueoy]/.test(nx)) { out += 'ん'; i++; continue; }
    }
    if (c === s[i + 1] && /[bcdfghjkmpqrstvwxz]/.test(c)) { out += 'っ'; i++; continue; }
    if (c === 't' && s[i + 1] === 'c' && s[i + 2] === 'h') { out += 'っ'; i++; continue; }
    let hit = false;
    for (let L = 3; L >= 1; L--) { const k = s.substr(i, L); if (R2K[k]) { out += R2K[k]; i += L; hit = true; break; } }
    if (!hit) { out += c; i++; }
  }
  return out;
}
const VOWEL_KANA = { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お' };
// 비교용: 히라가나로, 장음(ー)은 앞 모음으로, 공백·기호 제거
function normKana(s) {
  let h = toHira(String(s).trim());
  if (/[a-z]/i.test(h)) h = ro2kana(h.replace(/[^a-z\-'ー\u3040-\u30ff]/gi, ''));
  h = h.replace(/[\s、。・,.!?！？~〜「」]/g, '');
  let out = '';
  for (const ch of h) {
    if (ch === 'ー' && out) { const r = kana2ro(out.slice(-1)); out += VOWEL_KANA[r.slice(-1)] || ''; }
    else out += ch;
  }
  return out;
}
const EQV = { は: 'わ', へ: 'え', を: 'お', ぢ: 'じ', づ: 'ず' };
function sameKana(given, correct) {
  const a = normKana(given), b = normKana(correct);
  if (!a) return false;
  if (a === b) return true;
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i] && EQV[b[i]] !== a[i]) return false;
  return true;
}

/* ===== 단어 데이터 ===== */
const POSL = { 명: '명사', 대: '대명사', 수: '수사', 동1: '1그룹 동사', 동2: '2그룹 동사', 동3: '3그룹 동사', い형: 'い형용사', な형: 'な형용사', 부: '부사', 의: '의문사', 표: '회화 표현', 접: '접속사' };
const POS_SHORT = { 명: '명', 대: '대', 수: '수', 동1: '동', 동2: '동', 동3: '동', い형: 'い형', な형: 'な형', 부: '부', 의: '의', 표: '표현', 접: '접' };
const DAYS = [], WORDS = [];
window.JP_DATA.split('\n').forEach(line => {
  line = line.trim(); if (!line) return;
  if (line[0] === '#') { const [n, t] = line.slice(1).trim().split('|'); DAYS.push({ n: +n, t, words: [] }); return; }
  const [w, r, p, m] = line.split('|');
  const d = DAYS[DAYS.length - 1];
  const rd = (r || w).trim();
  const o = { id: w, w, r: rd.replace(/\s+/g, ''), p, m, day: d.n };
  o.kanji = /[\u4e00-\u9fff々]/.test(w);
  o.kata = /^[\u30a0-\u30ffー]+$/.test(w);
  // 로마자: 읽기의 띄어쓰기를 살리고, 따로 떨어진 조사 は·へ는 wa·e로
  o.ro = rd.split(/\s+/).map(t => t === 'は' ? 'wa' : t === 'へ' ? 'e' : kana2ro(t)).join(' ');
  if (p === '표' && /[^は]は$/.test(o.r)) o.ro = o.ro.replace(/ha$/, 'wa'); // こんにちは → konnichiwa
  o.roN = o.ro.replace(/\s/g, '');
  o.mShort = m.replace(/\s*\([^)]*\)/g, '').trim();
  WORDS.push(o); d.words.push(o);
});
const BYID = Object.fromEntries(WORDS.map(w => [w.id, w]));
// 예문: 읽기의 띄어쓰기를 살려 로마자로 (따로 떨어진 は·へ는 wa·e)
const PUNC = { '、': ',', '。': '.', '！': '!', '？': '?', '・': ' ', '―': ' - ', '「': '"', '」': '"' };
const sentRo = r => r.split(/\s+/).map(t => { const m = t.match(/^(は|へ)([、。！？]?)$/); if (m) return (m[1] === 'は' ? 'wa' : 'e') + m[2]; const o = t.match(/^(.+)を([、。！？]?)$/); return o ? kana2ro(o[1]) + ' o' + o[2] : kana2ro(t); }).join(' ').replace(/[、。！？・―「」]/g, c => PUNC[c]).replace(/\s+([,.!?])/g, '$1').replace(/\s+/g, ' ').trim();
(window.JP_EX || '').split('\n').forEach(line => {
  const [id, sj, sr, sk] = line.trim().split('|'); const w = BYID[id];
  if (w && sj) w.ex = { s: sj, r: sr.replace(/\s+/g, ''), rs: sr.replace(/\s+/g, ' '), ro: sentRo(sr), k: sk };
});
const exHTML = (w, big) => w.ex ? `<div class="ex ${big ? 'big' : ''}"><div class="row"><span class="sp"><div class="es ja">${esc(w.ex.s)}</div>${S.set.furi ? `<div class="er ja">${esc(w.ex.r)}</div>` : ''}${S.set.romaji ? `<div class="eo">${esc(w.ex.ro)}</div>` : ''}<div class="ek">${esc(w.ex.k)}</div></span><button class="ib" data-act="sayEx" data-id="${esc(w.id)}" aria-label="예문 듣기">${'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>'}</button></div></div>` : '';
const dayName = n => 'DAY ' + pad(n);
// 긴 문장은 글자를 줄인다
const jwCls = w => { const n = w.w.length; return n > 12 ? 'len5' : n > 10 ? 'len4' : n > 8 ? 'len3' : n > 6 ? 'len2' : n > 4 ? 'len1' : ''; };

// 후리가나: 한자 덩어리 위에만 읽기를 단다 (食べる → 食(た)べる)
function ruby(w, show = true) {
  if (!w.kanji || !show) return `<span class="ja">${esc(w.w)}</span>`;
  const segs = w.w.match(/[\u4e00-\u9fff々]+|[^\u4e00-\u9fff々]+/g);
  const re = new RegExp('^' + segs.map(s => /[\u4e00-\u9fff々]/.test(s) ? '(.+?)' : toHira(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + '$');
  const m = toHira(w.r).match(re);
  if (!m) return `<ruby class="ja">${esc(w.w)}<rt>${esc(w.r)}</rt></ruby>`;
  let k = 1;
  return '<span class="ja">' + segs.map(s => /[\u4e00-\u9fff々]/.test(s) ? `<ruby>${esc(s)}<rt>${esc(m[k++])}</rt></ruby>` : esc(s)).join('') + '</span>';
}

/* ===== 활용형 ===== */
const GODAN = { う: 'いわっっ', く: 'きかいい', ぐ: 'ぎがいい', す: 'しさしし', つ: 'ちたっっ', ぬ: 'になんん', ぶ: 'びばんん', む: 'みまんん', る: 'りらっっ' };
function conjugate(w) {
  const both = f => ({ w: f(w.w, false), r: f(w.r, true) });
  const cut = (s, n = 1) => s.slice(0, -n);
  if (w.p === '동3') {
    if (w.r.endsWith('くる')) {
      const mk = (kanjiTail, kanaTail) => ({ w: w.w.replace(/来る$/, '来' + kanjiTail).replace(/くる$/, kanaTail), r: cut(w.r, 2) + kanaTail });
      return [['정중형 (ます)', mk('ます', 'きます')], ['て형', mk('て', 'きて')], ['부정형 (ない)', mk('ない', 'こない')], ['과거형 (た)', mk('た', 'きた')]];
    }
    const s = t => both(x => cut(x, 2) + t);
    return [['정중형 (ます)', s('します')], ['て형', s('して')], ['부정형 (ない)', s('しない')], ['과거형 (た)', s('した')]];
  }
  if (w.p === '동2') {
    const s = t => both(x => cut(x) + t);
    return [['정중형 (ます)', s('ます')], ['て형', s('て')], ['부정형 (ない)', s('ない')], ['과거형 (た)', s('た')]];
  }
  if (w.p === '동1') {
    const last = w.r.slice(-1), g = GODAN[last]; if (!g) return [];
    const voiced = 'ぐぬぶむ'.includes(last);
    const iku = /いく$/.test(w.r) && /行く$/.test(w.w);
    const masu = both(x => cut(x) + g[0] + 'ます');
    const te = both(x => cut(x) + (iku ? 'っ' : g[2]) + (voiced ? 'で' : 'て'));
    const ta = both(x => cut(x) + (iku ? 'っ' : g[3]) + (voiced ? 'だ' : 'た'));
    const nai = w.r === 'ある' ? { w: 'ない', r: 'ない' } : both(x => cut(x) + g[1] + 'ない');
    return [['정중형 (ます)', masu], ['て형', te], ['부정형 (ない)', nai], ['과거형 (た)', ta]];
  }
  if (w.p === 'い형') {
    const base = /いい$/.test(w.r) && /いい$/.test(w.w) ? { w: w.w.replace(/いい$/, 'よい'), r: w.r.replace(/いい$/, 'よい') } : w; // いい・かっこいい → よくない
    const s = t => ({ w: cut(base.w) + t, r: cut(base.r) + t });
    return [['정중형', both(x => x + 'です')], ['부정형', s('くない')], ['과거형', s('かった')], ['과거 부정형', s('くなかった')], ['て형 (~하고)', s('くて')]];
  }
  if (w.p === 'な형') {
    const s = t => both(x => x + t);
    return [['명사 수식 (~한)', s('な')], ['정중형', s('です')], ['부정형', s('じゃない')], ['과거형', s('だった')]];
  }
  return [];
}

/* ===== 저장 ===== */
const KEY = 'jvoca-v1';
const DEF_SET = { theme: 'auto', fs: 1, furi: true, romaji: true, rate: 0.9, autoSpeak: true, sound: true, vib: true, goal: 30, newPer: 10, dir: 'jk', shuf: false, cardEx: true, lEx: true, autoNext: true, lOrder: 'jk', lRep: 2, lGap: 1.2, qType: 'jk', qCount: 10, kScript: 'h', kSet: 'base', kType: 'kr' };
let S;
function load() {
  try { S = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { S = {}; }
  S.w ||= {}; S.star ||= {}; S.wrong ||= {}; S.log ||= {}; S.hist ||= []; S.kana ||= {}; S.sc ||= {};
  S.set = Object.assign({}, DEF_SET, S.set || {});
  // 단어장에서 빠진 단어는 오답노트·즐겨찾기에서 정리
  for (const k of ['wrong', 'star']) for (const id of Object.keys(S[k])) if (!BYID[id]) delete S[k][id];
}
let saveT;
function save() { clearTimeout(saveT); saveT = setTimeout(saveNow, 150); }
function saveNow() { clearTimeout(saveT); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('저장 공간이 부족해요'); } }
addEventListener('pagehide', saveNow);
document.addEventListener('visibilitychange', () => { if (document.hidden) saveNow(); });

const dayNum = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 6e4) / 864e5);
const dateKey = (n = dayNum()) => new Date(n * 864e5).toISOString().slice(0, 10);
const IV = [0, 1, 2, 4, 7, 15, 30, 60];
const st = w => S.w[w.id];
const level = w => { const s = st(w); return !s ? 0 : s.b >= 3 ? 3 : s.b >= 1 ? 2 : 1; };
const isKnown = w => (st(w)?.b || 0) >= 3;
const isDue = w => { const s = st(w); return s && s.d <= dayNum(); };
function logToday(k, n = 1) { const d = dateKey(); const L = S.log[d] ||= { n: 0, c: 0, x: 0 }; L[k] = (L[k] || 0) + n; }
function grade(w, ok, soft = false) {
  const s = S.w[w.id] ||= { b: 0, d: 0, r: 0, x: 0 };
  const t = dayNum();
  if (ok) {
    s.r++;
    if (!soft || s.d <= t || !s.l) { s.b = Math.min(IV.length - 1, s.b + 1); s.d = t + IV[s.b]; }
    if (S.wrong[w.id]) { S.wrong[w.id]--; if (S.wrong[w.id] <= 0) delete S.wrong[w.id]; }
    logToday('c');
  } else {
    s.x++; s.b = 0; s.d = t; S.wrong[w.id] = Math.min(3, (S.wrong[w.id] || 0) + 1); logToday('x');
  }
  s.l = t; logToday('n'); save();
}
function streak() {
  let n = 0, d = dayNum();
  if (!S.log[dateKey(d)]) d--;
  while (S.log[dateKey(d)]?.n) { n++; d--; }
  return n;
}
const todayCount = () => S.log[dateKey()]?.n || 0;

/* ===== 범위 ===== */
const SCOPES = {
  all: ['전체 단어', () => WORDS],
  due: ['오늘 복습할 단어', () => WORDS.filter(isDue)],
  fresh: ['새 단어', () => WORDS.filter(w => !st(w)).slice(0, S.set.newPer)],
  weak: ['아직 못 외운 단어', () => WORDS.filter(w => st(w) && !isKnown(w))],
  wrong: ['오답노트', () => WORDS.filter(w => S.wrong[w.id])],
  star: ['즐겨찾기', () => WORDS.filter(w => S.star[w.id])]
};
function scopeOf(key) { return S.sc[key] || { t: 'days', d: [firstUnfinishedDay()] }; }
function scopeWords(sc) {
  if (sc.t === 'days') return DAYS.filter(d => sc.d.includes(d.n)).flatMap(d => d.words);
  if (sc.t === 'list') return sc.ids.map(id => BYID[id]).filter(Boolean);
  return SCOPES[sc.t] ? SCOPES[sc.t][1]() : [];
}
function scopeLabel(sc) {
  if (sc.t === 'days') {
    const d = [...sc.d].sort((a, b) => a - b);
    if (!d.length) return '선택 안 함';
    if (d.length === DAYS.length) return '전체 DAY';
    const contiguous = d.every((x, i) => !i || x === d[i - 1] + 1);
    return d.length === 1 ? dayName(d[0]) + ' ' + DAYS[d[0] - 1].t : contiguous ? `${dayName(d[0])} ~ ${pad(d[d.length - 1])}` : d.map(pad).join(', ');
  }
  if (sc.t === 'list') return sc.label || '선택한 단어';
  return SCOPES[sc.t][0];
}
function firstUnfinishedDay() { const d = DAYS.find(d => d.words.some(w => !isKnown(w))); return d ? d.n : 1; }

/* ===== 음성 ===== */
const Speech = {
  ok: 'speechSynthesis' in window, voices: [], tok: 0,
  init() {
    if (!this.ok) return;
    const lv = () => { try { this.voices = speechSynthesis.getVoices() || []; } catch (e) { this.voices = []; } };
    lv(); try { speechSynthesis.addEventListener('voiceschanged', () => { lv(); if (V.name === 'settings') render(); }); } catch (e) { }
  },
  voice(lang) {
    const L = lang.toLowerCase();
    const list = this.voices.filter(v => v.lang.replace('_', '-').toLowerCase() === L || v.lang.slice(0, 2).toLowerCase() === L.slice(0, 2));
    if (lang === 'ja-JP' && S.set.voice) { const v = list.find(v => v.name === S.set.voice); if (v) return v; }
    return list.find(v => /kyoko|o-ren|google|natural|premium|enhanced/i.test(v.name)) || list[0] || null;
  },
  hasJa() { return !this.voices.length || !!this.voice('ja-JP'); },
  stop() { this.tok++; $$('.speaking').forEach(e => e.classList.remove('speaking')); try { if (this.ok) speechSynthesis.cancel(); } catch (e) { } },
  async say(parts, rate = S.set.rate) {
    if (!Array.isArray(parts)) parts = [parts];
    let was = false; try { was = this.ok && (speechSynthesis.speaking || speechSynthesis.pending); } catch (e) { }
    this.stop(); const my = this.tok;
    if (!this.ok) { await sleep(800); return my === this.tok; }
    if (was) { await sleep(80); if (my !== this.tok) return false; }
    for (const p of parts) { if (my !== this.tok) return false; await this.one(p, rate, my); }
    return my === this.tok;
  },
  one(p, rate, my) {
    return new Promise(res => {
      let done = false, to;
      const fin = () => { if (!done) { done = true; clearTimeout(to); res(); } };
      try {
        const lang = p.l === 'ko' ? 'ko-KR' : 'ja-JP';
        const u = new SpeechSynthesisUtterance(p.t);
        u.lang = lang; const v = this.voice(lang); if (v) u.voice = v;
        u.rate = p.l === 'ko' ? Math.max(1, rate) : rate;
        u.onend = fin; u.onerror = fin;
        to = setTimeout(fin, 2500 + p.t.length * 250 / rate);
        if (my !== this.tok) return fin();
        speechSynthesis.speak(u);
      } catch (e) { fin(); }
    });
  }
};
const sayJa = (w, btn) => { if (btn) btn.classList.add('speaking'); return Speech.say({ t: w.r, l: 'ja' }).then(r => { btn?.classList.remove('speaking'); return r; }); };

/* ===== 효과음 · 진동 ===== */
const Sfx = {
  ctx: null,
  play(kind) {
    if (!S.set.sound) return;
    try {
      this.ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      const c = this.ctx, t = c.currentTime;
      const notes = kind === 'ok' ? [[880, 0], [1320, .09]] : kind === 'bad' ? [[220, 0], [180, .12]] : [[660, 0], [880, .1], [1320, .2]];
      notes.forEach(([f, d]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = kind === 'bad' ? 'square' : 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(kind === 'bad' ? .05 : .12, t + d + .01); g.gain.exponentialRampToValueAtTime(0.0001, t + d + .18);
        o.connect(g).connect(c.destination); o.start(t + d); o.stop(t + d + .2);
      });
    } catch (e) { }
  }
};
const vib = p => { if (S.set.vib) try { navigator.vibrate?.(p); } catch (e) { } };
let wake = null;
async function keepAwake(on) {
  try {
    if (on && !wake && navigator.wakeLock) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); }
    if (!on && wake) { await wake.release(); wake = null; }
  } catch (e) { wake = null; }
}

/* ===== 아이콘 ===== */
const P = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  book: '<path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h11"/>',
  check: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  head: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',
  kana: '<path d="M4 7h9M8.5 4c-.5 6-2 10-4.5 13M7 11c3 0 6 1.5 6 4.5S10 20 7.5 19"/><path d="M16 6c2 1.5 4 4 4 7"/>',
  vol: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  play: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',
  next: '<path d="M5 4l10 8-10 8zM19 5v14"/>', prev: '<path d="M19 20L9 12l10-8zM5 19V5"/>',
  back: '<path d="M15 18l-6-6 6-6"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  cards: '<rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', fire: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 8 0 4 3 7 7 7z"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>', shuffle: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'
};
const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const spk = (id, extra = '') => `<button class="ib" data-act="say" data-id="${esc(id)}" aria-label="발음 듣기" ${extra}>${ic('vol')}</button>`;
const starBtn = id => `<button class="ib star ${S.star[id] ? 'on' : ''}" data-act="star" data-id="${esc(id)}" aria-label="즐겨찾기" aria-pressed="${!!S.star[id]}">${ic('star')}</button>`;
const seg = (k, opts) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button data-act="set" data-k="${k}" data-v="${v}" class="${String(S.set[k]) === String(v) ? 'on' : ''}" aria-pressed="${String(S.set[k]) === String(v)}">${l}</button>`).join('')}</div>`;
const tog = (k, label, sub = '') => `<button class="tog ${S.set[k] ? 'on' : ''}" data-act="tog" data-k="${k}" role="switch" aria-checked="${!!S.set[k]}"><span class="sp"><b>${label}</b>${sub ? `<br><span class="sm mut">${sub}</span>` : ''}</span><span class="sw"></span></button>`;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2200); }

/* ===== 화면 이동 ===== */
let V = { name: 'home' };
const TABS = [['home', '홈', 'home'], ['words', '단어장', 'book'], ['quiz', '시험', 'check'], ['listen', '듣기', 'head'], ['kana', '가나', 'kana']];
let pushed = false, ignorePop = false;
function go(name, params = {}) {
  cleanup();
  V = { name, ...params };
  if (V.focus && !pushed) { history.pushState({ j: 1 }, ''); pushed = true; }
  render(); window.scrollTo(0, 0);
}
function leave(to) {
  to ||= V.back || 'home';
  const params = V.backParams || {};
  if (params.focus) return go(to, params); // 같은 기록 칸 안에서 이동
  if (pushed) { pushed = false; ignorePop = true; history.back(); }
  go(to, params);
}
// 집중 화면을 닫으면 돌아갈 곳 (단어 목록에서 시작했으면 그 목록으로)
function backOf() { return V.name === 'list' ? { back: 'list', backParams: { ...V } } : { back: V.back || V.name, backParams: V.backParams || null }; }
addEventListener('popstate', () => {
  if (ignorePop) { ignorePop = false; return; }
  pushed = false;
  if (!$('#ovl').classList.contains('hide')) { closeOvl(); if (V.focus) { history.pushState({ j: 1 }, ''); pushed = true; } return; }
  if (V.focus) leave();
});
function cleanup() { Speech.stop(); Listen.stopLoop(); keepAwake(false); closeOvl(); }
function render() {
  document.body.classList.toggle('focus', !!V.focus);
  const R = { home: rHome, words: rWords, list: rList, quiz: rQuiz, listen: rListen, kana: rKana, settings: rSettings, study: rStudy, qrun: rQRun, qres: rQRes, lrun: rLRun, krun: rKRun, sres: rSRes };
  renderTop(); renderTabs();
  $('#main').innerHTML = (R[V.name] || rHome)();
  if (V.after) { const f = V.after; V.after = null; f(); }
}
function renderTop() {
  const t = $('#top');
  if (V.focus) {
    t.innerHTML = `<button class="ib" data-act="leave" aria-label="닫기">${ic(V.name === 'list' ? 'back' : 'x')}</button><div class="ttl">${esc(V.title || '')}</div><div style="width:44px"></div>`;
  } else {
    const sk = streak();
    t.innerHTML = `<button class="logo" data-act="tab" data-v="home"><i class="ja">あ</i>일본어 단어</button>${sk ? `<span class="chip" title="연속 학습">${ic('fire')}${sk}일</span>` : ''}<button class="ib" data-act="tab" data-v="settings" aria-label="설정">${ic('gear')}</button>`;
  }
}
function renderTabs() {
  $('#tabs').innerHTML = TABS.map(([k, l, i]) => `<button data-act="tab" data-v="${k}" class="${V.name === k || (k === 'words' && V.name === 'list') ? 'on' : ''}" aria-current="${V.name === k ? 'page' : 'false'}">${ic(i)}<span>${l}</span></button>`).join('');
}

/* ===== 시트(아래에서 올라오는 창) ===== */
function sheet(html, onOpen) {
  const o = $('#ovl'), cur = $('.sheet', o);
  if (!o.classList.contains('hide') && cur) { cur.innerHTML = `<div class="grab"></div>${html}`; onOpen?.(o); return; } // 열린 창은 내용만 바꿈
  o.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  o.classList.remove('hide');
  onOpen?.(o);
}
function closeOvl() { const o = $('#ovl'); if (o && !o.classList.contains('hide')) { o.classList.add('hide'); o.innerHTML = ''; } }

/* ===== 홈 ===== */
function rHome() {
  const due = WORDS.filter(isDue).length, known = WORDS.filter(isKnown).length, seen = WORDS.filter(w => st(w)).length;
  const today = todayCount(), goal = S.set.goal, pct = Math.min(1, today / goal);
  const C = 2 * Math.PI * 36;
  const freshN = Math.min(S.set.newPer, WORDS.length - seen);
  const wd = WORDS[(dayNum() * 37) % WORDS.length];
  const fd = firstUnfinishedDay();
  return `
  <div class="hero">
    <div class="ring"><svg viewBox="0 0 84 84"><circle class="bg" cx="42" cy="42" r="36"/><circle class="fg" cx="42" cy="42" r="36" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}"/></svg><b>${today}<small>/ ${goal}</small></b></div>
    <div><h1>${today >= goal ? '오늘 목표 달성! 🎉' : today ? '좋아요, 계속해요!' : '오늘도 조금씩 ✍️'}</h1><p class="sm">오늘 ${today}번 학습 · 하루 목표 ${goal}번</p></div>
  </div>
  <div class="stack" style="margin-top:14px">
    ${due ? `<button class="big ink" data-act="startStudy" data-sc="due"><span class="ico">${ic('repeat')}</span><span class="sp"><b>복습하기 · ${due}개</b><small>잊어버리기 전에 다시 볼 단어</small></span></button>` : ''}
    ${freshN ? `<button class="big hl" data-act="startStudy" data-sc="fresh"><span class="ico">${ic('plus')}</span><span class="sp"><b>새 단어 ${freshN}개 배우기</b><small>아직 안 본 단어부터 차례대로</small></span></button>` : ''}
    <button class="big" data-act="openDay" data-d="${fd}"><span class="ico">${ic('book')}</span><span class="sp"><b>${dayName(fd)} · ${esc(DAYS[fd - 1].t)}</b><small>지금 공부할 차례인 DAY</small></span></button>
  </div>
  <div class="grid2" style="margin-top:14px">
    <div class="stat"><b>${known}<small class="mut sm"> / ${WORDS.length}</small></b><span>외운 단어</span><div class="bar thin" style="margin-top:8px"><i style="width:${known / WORDS.length * 100}%"></i></div></div>
    <div class="stat"><b>${streak()}일</b><span>연속 학습</span></div>
    <button class="stat" style="border:0;text-align:start" data-act="openFilter" data-f="wrong"><b>${Object.keys(S.wrong).length}</b><span>오답노트 ›</span></button>
    <button class="stat" style="border:0;text-align:start" data-act="openFilter" data-f="star"><b>${Object.keys(S.star).length}</b><span>즐겨찾기 ›</span></button>
  </div>
  <div class="sec"><h2>오늘의 단어</h2></div>
  <div class="card wotd" data-act="word" data-id="${esc(wd.id)}" style="cursor:pointer">
    <div class="sp"><div class="jw">${ruby(wd)}</div><div class="b">${esc(wd.m)}</div>${S.set.romaji ? `<div class="sm mut">${esc(wd.ro)}</div>` : ''}</div>
    ${spk(wd.id)}
  </div>
  ${!Speech.hasJa() ? `<div class="warn" style="margin-top:14px">이 기기에 일본어 음성이 없어 발음이 안 나올 수 있어요. 설정에서 방법을 확인하세요.</div>` : ''}
  <div class="sec"><h2>DAY별 진도</h2><button class="link" data-act="tab" data-v="words">전체 보기</button></div>
  <div class="stack">${DAYS.slice(Math.max(0, fd - 2), Math.max(0, fd - 2) + 4).map(dayRow).join('')}</div>`;
}
function dayRow(d) {
  const k = d.words.filter(isKnown).length, s = d.words.filter(w => st(w)).length;
  return `<button class="day ${k === d.words.length ? 'done' : ''}" data-act="openDay" data-d="${d.n}"><span class="n"><small>DAY</small>${pad(d.n)}</span><span class="t"><b>${esc(d.t)}</b><span class="bar thin"><i style="width:${k / d.words.length * 100}%"></i></span><span class="sm mut">외움 ${k} · 본 단어 ${s} / ${d.words.length}</span></span></button>`;
}

/* ===== 단어장 ===== */
function rWords() {
  const q = V.q || '';
  const res = q ? search(q) : null;
  return `
  <h1>단어장</h1>
  <div class="toolbar"><input type="search" id="q" placeholder="한자·히라가나·로마자·뜻으로 찾기" value="${esc(q)}" aria-label="단어 검색" autocomplete="off" lang="ja"></div>
  <div id="wbody">${res ? listHTML(res, { empty: '찾는 단어가 없어요' }) : wordsHome()}</div>`;
}
function wordsHome() {
  return `<div class="grid2" style="margin-bottom:6px">
    ${[['wrong', '오답노트', 'alert'], ['star', '즐겨찾기', 'star'], ['weak', '못 외운 단어', 'bulb'], ['all', '전체 단어', 'book']].map(([f, l, i]) => `<button class="big" style="padding:12px" data-act="openFilter" data-f="${f}"><span class="sp"><b style="font-size:15px">${l}</b><small>${SCOPES[f][1]().length}개</small></span>${ic(i)}</button>`).join('')}
  </div>
  <div class="sec"><h2>DAY</h2><span class="sm mut">회화 필수 ${WORDS.length}단어</span></div>
  <div class="stack">${DAYS.map(dayRow).join('')}</div>`;
}
function search(q) {
  const n = q.trim().toLowerCase(); if (!n) return [];
  const kana = /[a-z]/.test(n) ? normKana(n) : toHira(n);
  return WORDS.filter(w => w.w.includes(q.trim()) || toHira(w.r).includes(kana) || w.roN.includes(n.replace(/\s/g, '')) || w.m.includes(q.trim()));
}
function listHTML(ws, o = {}) {
  if (!ws.length) return `<div class="empty">${o.empty || '단어가 없어요'}</div>`;
  const hide = V.hide || '';
  return `<div class="wl">${ws.map(w => `<div class="wr" data-act="word" data-id="${esc(w.id)}">
    <span class="lv l${level(w)}" title="${['안 봄', '학습 중', '익히는 중', '외움'][level(w)]}"></span>
    <span class="jw ${hide === 'ja' ? 'cover' : ''}" data-act="reveal">${ruby(w, S.set.furi)}</span>
    <span class="mn ${hide === 'mn' ? 'cover' : ''}" data-act="reveal">${esc(w.m)}${S.set.romaji ? `<small>${esc(w.ro)} · ${POS_SHORT[w.p]}</small>` : `<small>${POS_SHORT[w.p]}</small>`}</span>
    ${starBtn(w.id)}${spk(w.id)}</div>`).join('')}</div>`;
}
function rList() {
  const ws = V.ws();
  return `
  ${V.sub ? `<p class="mut b" style="margin-bottom:10px">${esc(V.sub)}</p>` : ''}
  <div class="grid3" style="margin-bottom:12px">
    <button class="btn sm" data-act="listStudy" ${ws.length ? '' : 'disabled'}>${ic('cards')}카드</button>
    <button class="btn sm" data-act="listQuiz" ${ws.length >= 4 ? '' : 'disabled'}>${ic('check')}시험</button>
    <button class="btn sm" data-act="listListen" ${ws.length ? '' : 'disabled'}>${ic('head')}듣기</button>
  </div>
  <div class="toolbar" style="top:calc(65px + env(safe-area-inset-top))">${seg2('hide', [['', '모두 보기'], ['mn', '뜻 가리기'], ['ja', '일본어 가리기']])}</div>
  ${listHTML(ws, { empty: V.empty })}`;
}
const seg2 = (k, opts) => `<div class="seg">${opts.map(([v, l]) => `<button data-act="vset" data-k="${k}" data-v="${v}" class="${(V[k] || '') === v ? 'on' : ''}">${l}</button>`).join('')}</div>`;
function openList(title, ws, sc, extra = {}) { go('list', { focus: true, title, ws, sc, back: V.name === 'list' ? V.back : V.name, ...extra }); }

/* ===== 단어 상세 ===== */
function openWord(id) {
  const w = BYID[id]; if (!w) return;
  const s = st(w), cj = conjugate(w);
  sheet(`<div class="wd">
    <div class="row"><span class="pill">${dayName(w.day)}</span><span class="pill g">${POSL[w.p]}</span><span class="sp"></span>${starBtn(w.id)}${spk(w.id)}</div>
    <div class="jw ${jwCls(w)}" style="margin-top:6px">${ruby(w)}</div>
    ${w.kanji || w.kata ? `<div class="ja b" style="color:var(--blue);font-size:20px">${esc(w.r)}${w.kata ? ` <span class="mut sm">(${esc(toHira(w.r))})</span>` : ''}</div>` : ''}
    <div class="mut b">${esc(w.ro)}</div>
    <h2 style="margin:12px 0 4px">${esc(w.m)}</h2>
    ${w.ex ? `<div class="sec" style="margin-top:16px"><h3>예문</h3></div>${exHTML(w, true)}` : ''}
    ${cj.length ? `<div class="sec" style="margin-top:16px"><h3>활용</h3><span class="sm mut">눌러서 듣기</span></div>
      <table class="ctab">${cj.map(([l, f]) => `<tr data-act="sayText" data-t="${esc(f.r)}" style="cursor:pointer"><td>${l}</td><td><span class="ja">${esc(f.w)}</span>${f.w !== f.r ? `<small class="ja">${esc(f.r)}</small>` : ''}</td></tr>`).join('')}</table>` : ''}
    <p class="sm mut" style="margin-top:14px">${s ? `맞힘 ${s.r} · 틀림 ${s.x} · ${isKnown(w) ? '외운 단어' : '학습 중'} · 다음 복습 ${s.d <= dayNum() ? '오늘' : (s.d - dayNum()) + '일 뒤'}` : '아직 학습하지 않은 단어'}${S.wrong[w.id] ? ' · 오답노트' : ''}</p>
    <div class="grid2" style="margin-top:14px">
      <button class="btn" data-act="markKnown" data-id="${esc(w.id)}">이미 알아요</button>
      <button class="btn" data-act="close">닫기</button>
    </div></div>`);
  if (S.set.autoSpeak) sayJa(w);
}

/* ===== 카드 학습 ===== */
let C = null;
function startStudy(ws, label) {
  if (!ws.length) return toast('학습할 단어가 없어요');
  const list = S.set.shuf ? shuffle(ws) : [...ws];
  C = { q: list, i: 0, flip: false, known: [], unknown: [], again: new Set(), total: list.length, label, hist: [] };
  go('study', { focus: true, title: label, ...backOf() });
}
function rStudy() {
  const w = C.q[C.i]; if (!w) return '';
  const dir = S.set.dir;
  const front = dir === 'jk'
    ? `<div class="jw ${jwCls(w)}">${ruby(w, false)}</div><div class="tip">눌러서 뜻 보기</div>`
    : `<div class="mn">${esc(w.m)}</div><div class="mut b">${POSL[w.p]}</div><div class="tip">눌러서 일본어 보기</div>`;
  const back = `<div class="jw ${jwCls(w)}">${ruby(w)}</div>${w.kanji || w.kata ? `<div class="rd ja">${esc(w.r)}</div>` : ''}${S.set.romaji ? `<div class="ro">${esc(w.ro)}</div>` : ''}<div class="mn" style="margin-top:6px">${esc(w.m)}</div><div class="mut sm b">${POSL[w.p]}</div>${S.set.cardEx ? exHTML(w) : ''}`;
  return `
  <div class="prog"><span class="b">${C.i + 1} / ${C.q.length}</span><div class="bar"><i style="width:${C.i / C.q.length * 100}%"></i></div><span class="pill ok">${C.known.length}</span><span class="pill bad">${C.unknown.length}</span></div>
  <div class="fc-wrap"><div class="fc ${C.flip ? 'flip' : ''}" id="fc" data-act="flip" role="button" aria-label="카드 뒤집기">
    <div class="face front">${front}<div class="corner">${starBtn(w.id)}${spk(w.id)}</div></div>
    <div class="face back">${back}<div class="corner">${starBtn(w.id)}${spk(w.id)}</div></div>
  </div></div>
  <div class="judge"><button class="btn bad" data-act="cmark" data-v="0">${ic('x')}몰라요</button><button class="btn ok" data-act="cmark" data-v="1">알아요 ✓</button></div>
  <div class="row" style="justify-content:space-between;margin-top:12px">
    <button class="btn sm" data-act="cundo" ${C.hist.length ? '' : 'disabled'}>↶ 되돌리기</button>
    ${seg('dir', [['jk', '일→한'], ['kj', '한→일']])}
  </div>
  <p class="sm mut" style="text-align:center;margin-top:10px">카드를 옆으로 밀어도 돼요 (← 몰라요 · 알아요 →)</p>`;
}
function studyAfter() {
  const w = C.q[C.i];
  if (w && S.set.autoSpeak && (S.set.dir === 'jk' || C.flip)) sayJa(w);
  const fc = $('#fc'); if (!fc) return;
  let x0 = null, y0 = 0;
  fc.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
  fc.addEventListener('pointermove', e => { if (x0 == null) return; const dx = e.clientX - x0; fc.classList.toggle('swl', dx < -40); fc.classList.toggle('swr', dx > 40); });
  const end = e => {
    if (x0 == null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; fc.classList.remove('swl', 'swr');
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy)) { fc.dataset.swiped = '1'; cmark(dx > 0); setTimeout(() => { if (fc) delete fc.dataset.swiped; }, 50); }
  };
  fc.addEventListener('pointerup', end); fc.addEventListener('pointercancel', () => { x0 = null; fc.classList.remove('swl', 'swr'); });
}
function flipCard() {
  C.flip = !C.flip; $('#fc')?.classList.toggle('flip', C.flip);
  const w = C.q[C.i];
  if (C.flip && S.set.autoSpeak && S.set.dir === 'kj') sayJa(w);
}
function cmark(ok) {
  const w = C.q[C.i]; if (!w) return;
  C.hist.push({ i: C.i, id: w.id, ok, prev: S.w[w.id] ? { ...S.w[w.id] } : null, wrong: S.wrong[w.id], qlen: C.q.length });
  grade(w, ok);
  if (ok) { C.known.push(w); vib(8); }
  else {
    C.unknown.push(w); vib([20, 40, 20]);
    if (!C.again.has(w.id)) { C.again.add(w.id); C.q.push(w); }
  }
  C.i++; C.flip = false;
  if (C.i >= C.q.length) return finishStudy();
  render();
}
function cundo() {
  const h = C.hist.pop(); if (!h) return;
  const w = BYID[h.id];
  if (h.prev) S.w[w.id] = h.prev; else delete S.w[w.id];
  if (h.wrong) S.wrong[w.id] = h.wrong; else delete S.wrong[w.id];
  const L = S.log[dateKey()]; if (L) { L.n = Math.max(0, L.n - 1); L[h.ok ? 'c' : 'x'] = Math.max(0, (L[h.ok ? 'c' : 'x'] || 1) - 1); }
  (h.ok ? C.known : C.unknown).pop();
  if (C.q.length > h.qlen) { C.q.pop(); C.again.delete(w.id); }
  C.i = h.i; C.flip = false; save();
  render();
}
function finishStudy() {
  Sfx.play('done');
  const uniqUnknown = [...new Map(C.unknown.map(w => [w.id, w])).values()];
  V = { ...V, name: 'sres', title: '학습 결과', res: { known: new Set(C.known.map(w => w.id)).size, unknown: uniqUnknown, total: C.total, label: C.label } };
  render(); window.scrollTo(0, 0);
}
function rSRes() {
  const r = V.res;
  return `<div class="card" style="text-align:center;padding:26px 16px">
    <div style="font-size:44px">${r.unknown.length ? '💪' : '🎉'}</div>
    <h1 style="margin-top:6px">${r.total}개 학습 완료</h1>
    <p class="mut b" style="margin-top:6px">${esc(r.label)}</p>
    <div class="grid2" style="margin-top:16px"><div class="stat" style="background:var(--okSoft)"><b style="color:var(--ok)">${r.known}</b><span>알았어요</span></div><div class="stat" style="background:var(--badSoft)"><b style="color:var(--bad)">${r.unknown.length}</b><span>몰랐어요</span></div></div>
  </div>
  <div class="stack" style="margin-top:14px">
    ${r.unknown.length ? `<button class="btn hl w" data-act="studyAgain">몰랐던 ${r.unknown.length}개 다시 보기</button>` : ''}
    <button class="btn w" data-act="studyQuiz">이 단어들로 시험 보기</button>
    <button class="btn pri w" data-act="leave">끝내기</button>
  </div>
  ${r.unknown.length ? `<div class="sec"><h2>몰랐던 단어</h2></div>${listHTML(r.unknown)}` : ''}`;
}

/* ===== 범위 고르기 ===== */
function scopeCard(key) {
  const sc = scopeOf(key), n = scopeWords(sc).length;
  return `<button class="big" data-act="scope" data-k="${key}"><span class="ico">${ic('book')}</span><span class="sp"><small>범위</small><b>${esc(scopeLabel(sc))}</b><small>${n}개 단어</small></span><span class="link">바꾸기</span></button>`;
}
function openScope(key) {
  const sc = scopeOf(key);
  let sel = new Set(sc.t === 'days' ? sc.d : []);
  const draw = () => {
    sheet(`<h2>범위 고르기</h2>
    <div class="sec" style="margin-top:14px"><h3>모아 보기</h3></div>
    <div class="chips">${Object.entries(SCOPES).map(([k, [l, f]]) => { const n = f().length; return `<button class="ch ${sc.t === k ? 'on' : ''}" data-act="scPick" data-k="${key}" data-t="${k}" ${n ? '' : 'disabled style="opacity:.4"'}>${l} ${n}</button>`; }).join('')}</div>
    <div class="sec"><h3>DAY 고르기 (여러 개 가능)</h3><button class="link" data-act="scAll">${sel.size === DAYS.length ? '모두 해제' : '모두 선택'}</button></div>
    <div class="chips">${DAYS.map(d => `<button class="ch ${sel.has(d.n) ? 'on' : ''}" data-act="scDay" data-d="${d.n}" title="${esc(d.t)}">${pad(d.n)}</button>`).join('')}</div>
    <p class="sm mut" style="margin-top:10px">${sel.size ? [...sel].sort((a, b) => a - b).slice(0, 4).map(n => `${pad(n)} ${DAYS[n - 1].t}`).join(' · ') + (sel.size > 4 ? ' …' : '') : 'DAY를 눌러 고르세요'}</p>
    <button class="btn pri w" style="margin-top:14px" data-act="scOk" ${sel.size ? '' : 'disabled'}>DAY ${sel.size}개 · ${DAYS.filter(d => sel.has(d.n)).reduce((a, d) => a + d.words.length, 0)}단어로 하기</button>`);
  };
  Scope = { key, sel, draw }; draw();
}
let Scope = null;

/* ===== 시험 ===== */
const QTYPES = {
  jk: ['일본어 → 뜻', '단어를 보고 뜻 고르기'],
  kj: ['뜻 → 일본어', '뜻을 보고 단어 고르기'],
  rd: ['한자 읽기', '한자를 보고 히라가나 고르기'],
  ls: ['듣기', '발음을 듣고 뜻 고르기'],
  wr: ['읽기 쓰기', '히라가나나 로마자로 직접 입력'],
  mx: ['섞어서', '여러 유형을 골고루']
};
function rQuiz() {
  const sc = scopeOf('quiz'), n = scopeWords(sc).length;
  return `<h1>시험</h1>
  <div class="sec"><h3>유형</h3></div>
  <div class="qtypes">${Object.entries(QTYPES).map(([k, [l, d]]) => `<button class="qt ${S.set.qType === k ? 'on' : ''}" data-act="set" data-k="qType" data-v="${k}"><b>${l}</b><small>${d}</small></button>`).join('')}</div>
  <div class="sec"><h3>범위</h3></div>${scopeCard('quiz')}
  <div class="sec"><h3>문제 수</h3></div>${seg('qCount', [[10, '10'], [20, '20'], [30, '30'], [0, '전부']])}
  <button class="btn pri w" style="margin-top:18px" data-act="startQuiz" ${n >= 4 ? '' : 'disabled'}>시험 시작</button>
  ${n < 4 ? '<p class="sm mut" style="margin-top:8px;text-align:center">단어가 4개 이상 있어야 시험을 볼 수 있어요</p>' : ''}
  ${S.hist.length ? `<div class="sec"><h2>최근 기록</h2></div><div class="stack">${S.hist.slice(0, 6).map(h => `<div class="card row" style="padding:12px 14px"><span class="sp"><b>${QTYPES[h.t]?.[0] || ''}</b><br><span class="sm mut">${esc(h.l)} · ${h.d.slice(5).replace('-', '/')}</span></span><span class="pill ${h.c / h.n >= .8 ? 'ok' : h.c / h.n < .5 ? 'bad' : ''}">${h.c} / ${h.n}</span></div>`).join('')}</div>` : ''}`;
}
let Q = null;
function startQuiz(ws, label, type = S.set.qType) {
  const types = type === 'mx' ? ['jk', 'kj', 'rd', 'ls', 'wr'] : [type];
  let pool = shuffle(ws);
  if (type === 'rd') pool = pool.filter(w => w.kanji);
  if (!pool.length) return toast(type === 'rd' ? '이 범위에는 한자 단어가 없어요' : '단어가 없어요');
  const cnt = S.set.qCount ? Math.min(S.set.qCount, pool.length) : pool.length;
  const items = pool.slice(0, cnt).map(w => {
    let t = types[rnd(types.length)];
    if (t === 'rd' && !w.kanji) t = 'jk';
    if (t === 'ls' && !Speech.ok) t = 'jk';
    return makeQ(w, t);
  });
  Q = { items, i: 0, c: 0, wrong: [], label, type, ans: null };
  go('qrun', { focus: true, title: QTYPES[type][0], ...backOf() });
}
function distract(w, t, n = 3) {
  const key = x => t === 'rd' ? toHira(x.r) : t === 'kj' ? x.w : x.mShort;
  const used = new Set([key(w)]);
  const same = shuffle(WORDS.filter(x => x !== w && x.p === w.p && (t !== 'rd' || x.kanji)));
  const near = shuffle(WORDS.filter(x => x !== w && Math.abs(x.day - w.day) <= 2));
  const rest = shuffle(WORDS.filter(x => x !== w));
  const out = [];
  for (const x of [...same.slice(0, 6), ...near.slice(0, 4), ...rest]) {
    if (out.length >= n) break;
    const k = key(x);
    if (used.has(k) || x.m === w.m || (t !== 'rd' && x.r === w.r)) continue;
    used.add(k); out.push(x);
  }
  return out;
}
function makeQ(w, t) { return { w, t, opts: t === 'wr' ? null : shuffle([w, ...distract(w, t)]) }; }
function rQRun() {
  const it = Q.items[Q.i], w = it.w, a = Q.ans;
  let prompt = '';
  if (it.t === 'jk') prompt = `<div class="q">이 말의 뜻은?</div><div class="jw ${jwCls(w)}">${ruby(w, S.set.furi)}</div>`;
  else if (it.t === 'kj') prompt = `<div class="q">알맞은 일본어는?</div><div class="mn">${esc(w.m)}</div><div class="sm mut b">${POSL[w.p]}</div>`;
  else if (it.t === 'rd') prompt = `<div class="q">어떻게 읽을까요?</div><div class="jw ${jwCls(w)} ja">${esc(w.w)}</div><div class="sm mut b">${esc(w.m)}</div>`;
  else if (it.t === 'ls') prompt = `<div class="q">잘 듣고 뜻을 고르세요</div><button class="btn blue" data-act="say" data-id="${esc(w.id)}" style="width:90px;height:90px;border-radius:50%">${ic('vol')}</button>${a ? `<div class="jw" style="font-size:34px">${ruby(w)}</div>` : ''}`;
  else prompt = `<div class="q">읽는 법을 쓰세요</div>${w.kanji ? `<div class="jw ${jwCls(w)} ja">${esc(w.w)}</div>` : ''}<div class="mn" style="font-size:${w.kanji ? 18 : 25}px">${esc(w.m)}</div>${w.kata ? '<div class="sm mut b">가타카나 단어 (히라가나로 써도 돼요)</div>' : ''}`;
  const optLabel = x => it.t === 'kj' ? ruby(x, S.set.furi) : it.t === 'rd' ? `<span class="ja">${esc(toHira(x.r))}</span>` : esc(x.m);
  let body;
  if (it.t === 'wr') {
    body = `<form id="wf" data-act="none"><input type="text" id="ans" lang="ja" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="예: taberu 또는 たべる" aria-label="답 입력" ${a ? 'disabled' : ''} value="${a ? esc(a.given) : ''}"><div class="kana-prev ja" id="kp"></div>
      ${a ? '' : `<div class="grid2" style="margin-top:8px"><button type="button" class="btn" data-act="hint">힌트</button><button class="btn pri" type="submit">확인</button></div>`}</form>`;
  } else {
    body = `<div class="opts ${it.t === 'kj' ? '' : 'g2'}">${it.opts.map((x, k) => {
      let cls = '';
      if (a) cls = x === w ? 'ok' : x === a.pick ? 'bad' : 'dim';
      return `<button class="opt ${it.t === 'kj' || it.t === 'rd' ? 'jaopt' : ''} ${cls}" data-act="pick" data-k="${k}" ${a ? 'disabled' : ''}><span class="k">${k + 1}</span><span>${optLabel(x)}</span></button>`;
    }).join('')}</div>`;
  }
  const fb = a ? `<div class="fb ${a.ok ? 'ok' : 'bad'}"><span class="sp"><b>${a.ok ? '정답! ' + (a.note || '') : '오답'}</b><div class="jw">${ruby(w)} <span class="ja sm mut">${w.kanji ? esc(w.r) : ''}</span></div><div class="sm">${esc(w.m)} · ${esc(w.ro)}</div>${w.ex ? `<div class="sm ja" style="margin-top:6px">${esc(w.ex.s)}</div><div class="sm mut">${esc(w.ex.k)}</div>` : ''}</span>${spk(w.id)}</div>
    <button class="btn pri w" style="margin-top:12px" data-act="qnext" id="qn">${Q.i + 1 >= Q.items.length ? '결과 보기' : '다음 문제'} →</button>` : '';
  return `<div class="prog"><span class="b">${Q.i + 1} / ${Q.items.length}</span><div class="bar"><i style="width:${(Q.i + (a ? 1 : 0)) / Q.items.length * 100}%"></i></div><span class="pill ok">${Q.c}</span></div>
  <div class="qbox">${prompt}</div>${body}${fb}`;
}
function qAfter() {
  const it = Q.items[Q.i];
  if (!Q.ans) {
    if (it.t === 'ls' || (it.t === 'jk' && S.set.autoSpeak)) setTimeout(() => sayJa(it.w), 200);
    const inp = $('#ans');
    if (inp) {
      inp.focus();
      inp.addEventListener('input', () => { const v = inp.value; $('#kp').textContent = /[a-z]/i.test(v) ? ro2kana(v) : ''; });
      $('#wf').addEventListener('submit', e => { e.preventDefault(); if (inp.value.trim()) answer(inp.value); });
    }
  } else {
    if (S.set.autoSpeak && it.t !== 'ls') sayJa(it.w);
    $('#qn')?.focus({ preventScroll: true });
  }
}
function answer(given) {
  const it = Q.items[Q.i], w = it.w;
  let ok, note = '';
  if (it.t === 'wr') {
    ok = sameKana(given, w.r) || given.trim() === w.w;
    Q.ans = { given, ok };
  } else {
    const pick = it.opts[given]; ok = pick === w; Q.ans = { pick, ok };
  }
  Q.ans.note = note;
  if (ok) { Q.c++; Sfx.play('ok'); vib(10); } else { Q.wrong.push(w); Sfx.play('bad'); vib([30, 50, 30]); }
  grade(w, ok, true);
  render();
  if (ok && S.set.autoNext && it.t !== 'ls') { const my = Q.i; setTimeout(() => { if (Q && Q.i === my && Q.ans && V.name === 'qrun') qnext(); }, 1100); }
}
function qnext() {
  if (!Q.ans) return;
  Speech.stop(); Q.i++; Q.ans = null;
  if (Q.i >= Q.items.length) return finishQuiz();
  render();
}
function finishQuiz() {
  const n = Q.items.length;
  S.hist.unshift({ t: Q.type, n, c: Q.c, l: Q.label, d: dateKey() }); S.hist.length = Math.min(S.hist.length, 30); save();
  Sfx.play('done');
  V = { ...V, name: 'qres', title: '시험 결과' }; render(); window.scrollTo(0, 0);
}
function rQRes() {
  const n = Q.items.length, p = Math.round(Q.c / n * 100);
  return `<div class="card" style="text-align:center;padding:26px 16px">
    <div style="font-size:44px">${p === 100 ? '🏆' : p >= 80 ? '🎉' : p >= 50 ? '👍' : '💪'}</div>
    <div class="score" style="margin-top:6px">${Q.c}<span class="mut" style="font-size:28px"> / ${n}</span></div>
    <p class="b" style="margin-top:8px">${p === 100 ? '만점이에요!' : p >= 80 ? '아주 잘했어요' : p >= 50 ? '조금만 더!' : '틀린 단어를 다시 봐요'}</p>
    <p class="sm mut">${esc(QTYPES[Q.type][0])} · ${esc(Q.label)}</p>
  </div>
  <div class="stack" style="margin-top:14px">
    ${Q.wrong.length ? `<button class="btn hl w" data-act="qRetry">틀린 ${Q.wrong.length}개 다시 풀기</button><button class="btn w" data-act="qWrongCards">틀린 단어 카드로 보기</button>` : ''}
    <button class="btn w" data-act="qAgain">같은 범위로 한 번 더</button>
    <button class="btn pri w" data-act="leave">끝내기</button>
  </div>
  ${Q.wrong.length ? `<div class="sec"><h2>틀린 단어</h2><span class="sm mut">오답노트에 저장됨</span></div>${listHTML(Q.wrong)}` : ''}`;
}

/* ===== 듣기 ===== */
function rListen() {
  return `<h1>듣기</h1>
  <p class="mut" style="margin-top:4px">화면을 보지 않아도 일본어와 뜻을 차례로 읽어 줘요. 운전·산책 중에 좋아요.</p>
  <div class="sec"><h3>범위</h3></div>${scopeCard('listen')}
  <div class="sec"><h3>읽는 순서</h3></div>${seg('lOrder', [['jk', '일본어 → 뜻'], ['kj', '뜻 → 일본어'], ['j', '일본어만']])}
  <div class="sec"><h3>일본어 반복</h3></div>${seg('lRep', [[1, '1번'], [2, '2번'], [3, '3번']])}
  <div class="sec"><h3>단어 사이 쉬는 시간</h3></div>${seg('lGap', [[0.6, '짧게'], [1.2, '보통'], [2.5, '길게']])}
  <div class="sec"><h3>말하기 속도</h3></div>${seg('rate', [[0.7, '느리게'], [0.9, '보통'], [1.1, '빠르게']])}
  <div class="card" style="margin-top:14px;padding:4px 16px">${tog('lEx', '예문도 듣기', '단어와 뜻 다음에 예문과 해석을 읽어 줘요')}${tog('shuf', '섞어서 듣기')}</div>
  ${!Speech.hasJa() ? `<div class="warn" style="margin-top:14px">이 기기에 일본어 음성이 없어요. 설정 → 발음 안내를 확인하세요.</div>` : ''}
  <button class="btn pri w" style="margin-top:18px" data-act="startListen">${ic('play')}듣기 시작</button>`;
}
const Listen = {
  on: false, run: 0,
  start(ws, label) {
    if (!ws.length) return toast('들을 단어가 없어요');
    this.ws = S.set.shuf ? shuffle(ws) : [...ws];
    this.i = 0; this.label = label; this.on = true; this.showM = S.set.lOrder !== 'kj';
    go('lrun', { focus: true, title: '듣기 · ' + label, ...backOf(), after: () => this.loop() });
    keepAwake(true);
  },
  stopLoop() { this.run++; this.on = false; },
  async loop() {
    const my = ++this.run; this.on = true; this.draw();
    while (my === this.run && this.i < this.ws.length) {
      const w = this.ws[this.i];
      const ja = Array.from({ length: +S.set.lRep }, () => ({ t: w.r, l: 'ja' }));
      const ko = { t: w.mShort.replace(/[~·]/g, ' '), l: 'ko' };
      const o = S.set.lOrder;
      if (o === 'jk') { this.showM = false; this.draw(); if (!await Speech.say(ja)) break; this.showM = true; this.draw(); if (!await Speech.say(ko)) break; }
      else { this.showM = true; this.draw(); if (!await Speech.say(o === 'kj' ? [ko, ...ja] : ja)) break; }
      if (my !== this.run) break;
      if (S.set.lEx && w.ex) {
        this.showEx = true; this.draw(); await sleep(400);
        if (!await Speech.say([{ t: w.ex.r, l: 'ja' }, { t: w.ex.k, l: 'ko' }])) break;
      }
      this.showEx = false;
      if (my !== this.run) break;
      logToday('n'); save();
      await sleep(S.set.lGap * 1000);
      if (my !== this.run) break;
      this.i++;
      if (this.i >= this.ws.length) { this.i = 0; if (S.set.shuf) this.ws = shuffle(this.ws); toast('처음부터 다시 들려줄게요'); }
    }
  },
  draw() {
    const w = this.ws[this.i]; const el = $('#lp'); if (!el || !w) return;
    el.innerHTML = `<span class="pill">${dayName(w.day)}</span><div class="jw ${jwCls(w)}">${ruby(w)}</div>${w.kanji ? `<div class="ja b" style="color:var(--blue);font-size:20px">${esc(w.r)}</div>` : ''}<div class="mn ${this.showM ? '' : 'off'}">${esc(w.m)}</div>${w.ex ? `<div class="lex ${this.showEx ? '' : 'off'}"><div class="ja b">${esc(w.ex.s)}</div><div class="sm mut">${esc(w.ex.k)}</div></div>` : ''}`;
    $('#lpos').textContent = `${this.i + 1} / ${this.ws.length}`;
    $('#lbar').style.width = (this.i + 1) / this.ws.length * 100 + '%';
    $('#lpp').innerHTML = ic(this.on ? 'pause' : 'play');
    $('#lstar').outerHTML = starBtn(w.id).replace('class="ib', 'id="lstar" class="ib');
  },
  toggle() { if (this.on) { this.stopLoop(); Speech.stop(); this.draw(); } else this.loop(); },
  move(d) { Speech.stop(); this.i = (this.i + d + this.ws.length) % this.ws.length; if (this.on) this.loop(); else this.draw(); }
};
function rLRun() {
  return `<div class="prog"><span class="b" id="lpos"></span><div class="bar"><i id="lbar"></i></div></div>
  <div class="lp" id="lp"></div>
  <div class="ctrl"><button class="ib" data-act="lmove" data-d="-1" aria-label="이전">${ic('prev')}</button><button class="ib main" id="lpp" data-act="ltog" aria-label="재생/멈춤"></button><button class="ib" data-act="lmove" data-d="1" aria-label="다음">${ic('next')}</button></div>
  <div class="row" style="justify-content:center"><button class="ib" id="lstar"></button></div>
  <p class="sm mut" style="text-align:center;margin-top:10px">화면이 꺼지지 않게 해 두었어요. 휴대폰을 잠그면 소리가 멈출 수 있어요.</p>`;
}

/* ===== 가나 ===== */
function rKana() {
  const sc = S.set.kScript === 'k' ? toKata : x => x;
  const cell = k => {
    if (!k) return '<span class="kc blank"></span>';
    const s = S.kana[k], cls = s ? (s[1] > s[0] / 2 ? 'weak' : s[0] >= 3 ? 'good' : '') : '';
    return `<button class="kc ${cls}" data-act="sayKana" data-k="${k}"><b class="ja">${sc(k)}</b><small>${kana2ro(k)}</small></button>`;
  };
  const K = window.KANA_DATA;
  return `<h1>가나</h1>
  <div style="margin:12px 0">${seg('kScript', [['h', 'ひらがな 히라가나'], ['k', 'カタカナ 가타카나']])}</div>
  <button class="big hl" data-act="kanaQuizSetup"><span class="ico">${ic('check')}</span><span class="sp"><b>가나 퀴즈</b><small>글자 ↔ 발음 맞히기 · 틀린 글자는 빨갛게 표시</small></span></button>
  <div class="sec"><h3>기본 (청음)</h3><span class="sm mut">눌러서 듣기</span></div>
  ${K.base.map(r => `<div class="kt c5">${r.map(cell).join('')}</div>`).join('')}
  <div class="sec"><h3>탁음 · 반탁음</h3></div>
  ${K.voiced.map(r => `<div class="kt c5">${r.map(cell).join('')}</div>`).join('')}
  <div class="sec"><h3>요음</h3></div>
  ${K.combo.map(r => `<div class="kt c3">${r.map(cell).join('')}</div>`).join('')}
  <div class="card sm" style="margin-top:16px"><b>작은 っ (촉음)</b> 다음 글자의 첫소리를 한 번 더: きって kitte (우표)<br><b>장음</b> 모음을 길게: おかあさん okaasan, コーヒー koohii<br><b>ん</b> 받침 ㄴ·ㅁ·ㅇ 소리: ほん hon (책)</div>`;
}
function kanaSetup() {
  sheet(`<h2>가나 퀴즈</h2>
  <div class="sec"><h3>글자</h3></div>${seg('kScript', [['h', '히라가나'], ['k', '가타카나'], ['hk', '둘 다']])}
  <div class="sec"><h3>범위</h3></div>${seg('kSet', [['base', '기본'], ['voiced', '+탁음'], ['all', '+요음']])}
  <div class="sec"><h3>방식</h3></div>${seg('kType', [['kr', '글자 → 발음'], ['rk', '발음 → 글자'], ['sk', '소리 → 글자']])}
  <button class="btn pri w" style="margin-top:18px" data-act="startKana">20문제 시작</button>`);
}
let KQ = null;
function startKana() {
  const K = window.KANA_DATA;
  let pool = K.base.flat();
  if (S.set.kSet !== 'base') pool = pool.concat(K.voiced.flat());
  if (S.set.kSet === 'all') pool = pool.concat(K.combo.flat());
  pool = pool.filter(Boolean);
  // 약한 글자를 더 자주
  const weighted = pool.flatMap(k => { const s = S.kana[k]; return s && s[1] > 0 ? [k, k] : [k]; });
  const script = S.set.kScript;
  const items = [];
  for (let n = 0; n < 20; n++) {
    let k; do { k = weighted[rnd(weighted.length)]; } while (items.length && items[items.length - 1].k === k);
    const kata = script === 'k' || (script === 'hk' && Math.random() < .5);
    const ro = kana2ro(k);
    const others = shuffle(pool.filter(x => kana2ro(x) !== ro)).filter((x, i, a) => a.findIndex(y => kana2ro(y) === kana2ro(x)) === i).slice(0, 3);
    items.push({ k, kata, opts: shuffle([k, ...others]) });
  }
  KQ = { items, i: 0, c: 0, ans: null, wrong: [] };
  closeOvl();
  go('krun', { focus: true, title: '가나 퀴즈', back: 'kana' });
}
function rKRun() {
  if (KQ.i >= KQ.items.length) {
    return `<div class="card" style="text-align:center;padding:26px 16px"><div class="score">${KQ.c}<span class="mut" style="font-size:28px"> / ${KQ.items.length}</span></div>
    <p class="b" style="margin-top:8px">${KQ.c === KQ.items.length ? '완벽해요! 🎉' : '틀린 글자는 가나 표에 빨갛게 표시돼요'}</p>
    ${KQ.wrong.length ? `<p class="ja" style="font-size:28px;margin-top:10px">${[...new Set(KQ.wrong)].join(' ')}</p>` : ''}</div>
    <div class="stack" style="margin-top:14px"><button class="btn hl w" data-act="startKana">한 번 더</button><button class="btn pri w" data-act="leave">끝내기</button></div>`;
  }
  const it = KQ.items[KQ.i], a = KQ.ans, t = S.set.kType;
  const show = k => it.kata ? toKata(k) : k;
  const prompt = t === 'kr' ? `<div class="q">이 글자의 발음은?</div><div class="jw ja" style="font-size:80px">${show(it.k)}</div>`
    : t === 'rk' ? `<div class="q">이 발음의 글자는?</div><div class="mn" style="font-size:44px">${kana2ro(it.k)}</div>`
      : `<div class="q">소리를 듣고 글자를 고르세요</div><button class="btn blue" data-act="sayKana" data-k="${it.k}" style="width:90px;height:90px;border-radius:50%">${ic('vol')}</button>`;
  return `<div class="prog"><span class="b">${KQ.i + 1} / ${KQ.items.length}</span><div class="bar"><i style="width:${KQ.i / KQ.items.length * 100}%"></i></div><span class="pill ok">${KQ.c}</span></div>
  <div class="qbox">${prompt}</div>
  <div class="opts g2" style="grid-template-columns:1fr 1fr">${it.opts.map((k, i) => {
    const cls = a ? (k === it.k ? 'ok' : k === a ? 'bad' : 'dim') : '';
    return `<button class="opt ${t === 'kr' ? '' : 'jaopt'} ${cls}" style="justify-content:center;font-size:${t === 'kr' ? 22 : 30}px" data-act="kpick" data-k="${k}" ${a ? 'disabled' : ''}>${t === 'kr' ? kana2ro(k) : `<span class="ja">${show(k)}</span>`}</button>`;
  }).join('')}</div>
  ${a && a !== it.k ? `<div class="fb bad"><span class="sp"><b class="ja" style="font-size:24px">${show(it.k)} = ${kana2ro(it.k)}</b></span><button class="btn sm" data-act="knext">다음 →</button></div>` : ''}`;
}
function kpick(k) {
  const it = KQ.items[KQ.i]; if (KQ.ans) return;
  KQ.ans = k; const ok = k === it.k;
  const s = S.kana[it.k] ||= [0, 0]; s[ok ? 0 : 1]++;
  if (ok && s[1] > 0 && s[0] % 3 === 0) s[1]--; // 맞힐수록 '약함' 표시가 줄어듦
  if (ok) { KQ.c++; Sfx.play('ok'); } else { KQ.wrong.push(it.kata ? toKata(it.k) : it.k); Sfx.play('bad'); vib([30, 50, 30]); }
  save(); Speech.say({ t: it.k, l: 'ja' });
  render();
  if (ok) setTimeout(() => { if (KQ.ans === k && KQ.items[KQ.i] === it) knext(); }, 650);
}
function knext() { KQ.i++; KQ.ans = null; render(); if (KQ.i < KQ.items.length && S.set.kType === 'sk') setTimeout(() => Speech.say({ t: KQ.items[KQ.i].k, l: 'ja' }), 200); }

/* ===== 설정 ===== */
function rSettings() {
  const jv = Speech.voices.filter(v => /^ja/i.test(v.lang));
  return `<h1>설정</h1>
  <div class="card" style="margin-top:14px;padding:4px 16px">
    <div class="field"><span class="lab">화면</span>${seg('theme', [['auto', '자동'], ['light', '밝게'], ['dark', '어둡게']])}</div>
    <div class="field"><span class="lab">글자 크기</span>${seg('fs', [[0.9, '작게'], [1, '보통'], [1.15, '크게'], [1.3, '아주 크게']])}</div>
    ${tog('furi', '후리가나 보기', '한자 위에 읽는 법 표시 (카드 앞면은 항상 숨김)')}
    ${tog('romaji', '로마자 보기', 'taberu 처럼 발음을 영어 글자로')}
  </div>
  <div class="card" style="margin-top:14px;padding:4px 16px">
    <div class="field"><span class="lab">하루 새 단어</span>${seg('newPer', [[5, '5'], [10, '10'], [15, '15'], [25, '25']])}</div>
    <div class="field"><span class="lab">하루 목표 (학습 횟수)</span>${seg('goal', [[20, '20'], [30, '30'], [50, '50'], [100, '100']])}</div>
    ${tog('cardEx', '카드 뒷면에 예문 보기')}
    ${tog('shuf', '카드·듣기 순서 섞기')}
    ${tog('autoNext', '맞히면 자동으로 다음 문제')}
  </div>
  <div class="card" style="margin-top:14px;padding:4px 16px">
    ${tog('autoSpeak', '자동 발음', '카드·단어를 열 때 바로 읽어 주기')}
    <div class="field"><span class="lab">말하기 속도</span>${seg('rate', [[0.7, '느리게'], [0.9, '보통'], [1.1, '빠르게']])}</div>
    ${jv.length > 1 ? `<div class="field"><label class="lab" for="vs">일본어 목소리</label><select id="vs" style="padding:10px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg)"><option value="">자동</option>${jv.map(v => `<option ${S.set.voice === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></div>` : ''}
    ${tog('sound', '효과음')}
    ${tog('vib', '진동')}
    <div class="field"><button class="btn sm" data-act="testVoice">${ic('vol')}발음 시험해 보기</button>
    ${Speech.hasJa() ? '' : `<div class="warn">일본어 음성을 찾지 못했어요.<br>· 아이폰: 설정 → 손쉬운 사용 → 읽기 및 말하기 → 음성 → 일본어 추가<br>· 안드로이드: 설정 → 일반 → 텍스트 음성 변환 → Google 음성 데이터에서 일본어 설치</div>`}</div>
  </div>
  <div class="sec"><h2>기록</h2></div>
  <div class="card" style="padding:4px 16px">
    <div class="field"><span class="lab">백업</span><span class="sm mut">아래 코드를 복사해 두면 다른 기기에서 그대로 이어서 할 수 있어요.</span>
      <div class="grid2"><button class="btn sm" data-act="backup">백업 코드 복사</button><button class="btn sm" data-act="restore">코드로 복원</button></div></div>
    <div class="field"><button class="btn sm bad" data-act="reset">학습 기록 모두 지우기</button></div>
  </div>
  <p class="sm mut" style="text-align:center;margin-top:18px">일본어 단어 ${VERSION} · 단어 ${WORDS.length}개 · 예문 ${WORDS.filter(w => w.ex).length}개 · 인터넷 없이도 실행돼요<br><a class="link" href="../">영어 단어(차에서 단어)로 가기</a></p>`;
}
function applySettings() {
  const r = document.documentElement;
  if (S.set.theme === 'auto') r.removeAttribute('data-theme'); else r.dataset.theme = S.set.theme;
  r.style.setProperty('--fs', S.set.fs);
  const dark = S.set.theme === 'dark' || (S.set.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  $('meta[name=theme-color]')?.setAttribute('content', dark ? '#101114' : '#ffe14d');
}
const toCode = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
function fromCode(c) { const o = JSON.parse(decodeURIComponent(escape(atob(c.trim())))); if (!o || typeof o !== 'object' || !o.set) throw 0; return o; }

/* ===== 동작 ===== */
const ACT = {
  tab: el => { if (el.dataset.v === V.name && el.dataset.v === 'words' && V.q) { V.q = ''; } go(el.dataset.v); },
  leave: () => leave(),
  close: () => closeOvl(),
  say: (el, e) => { e.stopPropagation(); const w = BYID[el.dataset.id]; if (w) sayJa(w, el); },
  sayText: el => Speech.say({ t: el.dataset.t, l: 'ja' }),
  sayEx: (el, e) => { e.stopPropagation(); const w = BYID[el.dataset.id]; if (w?.ex) { el.classList.add('speaking'); Speech.say({ t: w.ex.r, l: 'ja' }).then(() => el.classList.remove('speaking')); } },
  sayKana: el => { Speech.say({ t: el.dataset.k, l: 'ja' }); },
  star: (el, e) => {
    e.stopPropagation(); const id = el.dataset.id;
    if (S.star[id]) delete S.star[id]; else S.star[id] = 1; save();
    $$(`.star[data-id="${CSS.escape(id)}"]`).forEach(b => { b.classList.toggle('on', !!S.star[id]); b.setAttribute('aria-pressed', !!S.star[id]); });
    toast(S.star[id] ? '즐겨찾기에 넣었어요' : '즐겨찾기에서 뺐어요');
  },
  word: el => openWord(el.dataset.id),
  reveal: (el, e) => { if (el.classList.contains('cover')) { e.stopPropagation(); el.classList.remove('cover'); } else ACT.word(el.closest('[data-id]')); },
  set: el => {
    const k = el.dataset.k, raw = el.dataset.v; const v = isNaN(raw) || raw === '' ? raw : +raw;
    S.set[k] = v; save(); applySettings();
    if ($('#ovl').classList.contains('hide')) { const y = scrollY; render(); scrollTo(0, y); }
    else $$(`#ovl [data-k="${k}"]`).forEach(b => b.classList.toggle('on', b.dataset.v === raw));
  },
  tog: el => { const k = el.dataset.k; S.set[k] = !S.set[k]; save(); const y = scrollY; render(); scrollTo(0, y); },
  vset: el => { V[el.dataset.k] = el.dataset.v; const y = scrollY; render(); scrollTo(0, y); },
  openDay: el => { const d = DAYS[+el.dataset.d - 1]; openList(`${dayName(d.n)} · ${d.t}`, () => d.words, { t: 'days', d: [d.n] }, { sub: `${d.words.length}개 단어 · 외움 ${d.words.filter(isKnown).length}` }); },
  openFilter: el => { const f = el.dataset.f; openList(SCOPES[f][0], SCOPES[f][1], { t: f }, { empty: f === 'wrong' ? '틀린 단어가 없어요. 시험에서 틀리면 여기에 모여요.' : f === 'star' ? '별표를 누른 단어가 여기에 모여요.' : '단어가 없어요' }); },
  startStudy: el => { const t = el.dataset.sc; startStudy(SCOPES[t][1](), SCOPES[t][0]); },
  listStudy: () => startStudy(V.ws(), V.title),
  listQuiz: () => { const ws = V.ws(); startQuiz(ws, V.title, S.set.qType === 'rd' && !ws.some(w => w.kanji) ? 'jk' : S.set.qType); },
  listListen: () => Listen.start(V.ws(), V.title),
  flip: (el) => { if (el.dataset.swiped) return; flipCard(); },
  cmark: el => cmark(el.dataset.v === '1'),
  cundo: () => cundo(),
  studyAgain: () => { const r = V.res; startStudy(r.unknown, '몰랐던 단어'); },
  studyQuiz: () => { const ids = C.q.map(w => w.id); startQuiz([...new Set(ids)].map(id => BYID[id]), C.label, 'jk'); },
  markKnown: el => { const w = BYID[el.dataset.id]; const s = S.w[w.id] ||= { b: 0, d: 0, r: 0, x: 0 }; s.b = Math.max(s.b, 4); s.d = dayNum() + IV[s.b]; s.l = dayNum(); delete S.wrong[w.id]; save(); closeOvl(); toast('외운 단어로 표시했어요'); const y = scrollY; render(); scrollTo(0, y); },
  scope: el => openScope(el.dataset.k),
  scPick: el => { S.sc[el.dataset.k] = { t: el.dataset.t }; save(); closeOvl(); render(); },
  scDay: el => { const d = +el.dataset.d; Scope.sel.has(d) ? Scope.sel.delete(d) : Scope.sel.add(d); const y = $('#ovl .sheet').scrollTop; Scope.draw(); $('#ovl .sheet').scrollTop = y; },
  scAll: () => { if (Scope.sel.size === DAYS.length) Scope.sel.clear(); else DAYS.forEach(d => Scope.sel.add(d.n)); Scope.draw(); },
  scOk: () => { S.sc[Scope.key] = { t: 'days', d: [...Scope.sel].sort((a, b) => a - b) }; save(); closeOvl(); render(); },
  startQuiz: () => { const sc = scopeOf('quiz'); startQuiz(scopeWords(sc), scopeLabel(sc)); },
  pick: el => { if (!Q.ans) answer(+el.dataset.k); },
  hint: () => { const w = Q.items[Q.i].w, inp = $('#ans'); const h = toHira(w.r); const cur = normKana(inp.value); let n = 0; while (n < cur.length && cur[n] === h[n]) n++; inp.value = h.slice(0, n + 1); $('#kp').textContent = ''; inp.focus(); },
  qnext: () => qnext(),
  qRetry: () => startQuiz(Q.wrong, '틀린 단어', Q.type === 'rd' ? 'rd' : Q.type),
  qWrongCards: () => startStudy(Q.wrong, '틀린 단어'),
  qAgain: () => { const ws = [...new Set(Q.items.map(i => i.w))]; startQuiz(ws, Q.label, Q.type); },
  startListen: () => { const sc = scopeOf('listen'); Listen.start(scopeWords(sc), scopeLabel(sc)); },
  ltog: () => Listen.toggle(),
  lmove: el => Listen.move(+el.dataset.d),
  kanaQuizSetup: () => kanaSetup(),
  startKana: () => { startKana(); if (S.set.kType === 'sk') setTimeout(() => Speech.say({ t: KQ.items[0].k, l: 'ja' }), 300); },
  kpick: el => kpick(el.dataset.k),
  knext: () => knext(),
  testVoice: () => Speech.say([{ t: 'こんにちは。日本語の勉強を始めましょう。', l: 'ja' }, { t: '안녕하세요. 일본어 공부를 시작해요.', l: 'ko' }]),
  backup: async () => {
    const code = toCode();
    try { await navigator.clipboard.writeText(code); toast('백업 코드를 복사했어요'); }
    catch (e) { sheet(`<h2>백업 코드</h2><p class="sm mut" style="margin:6px 0 10px">아래 글자를 모두 복사해 메모장 등에 저장하세요.</p><textarea rows="6" readonly onclick="this.select()">${esc(code)}</textarea><button class="btn w" style="margin-top:10px" data-act="close">닫기</button>`); }
  },
  restore: () => sheet(`<h2>코드로 복원</h2><p class="sm mut" style="margin:6px 0 10px">복사해 둔 백업 코드를 붙여 넣으세요. 지금 기록은 덮어써져요.</p><textarea id="rc" rows="6" placeholder="백업 코드"></textarea><div class="grid2" style="margin-top:10px"><button class="btn" data-act="close">취소</button><button class="btn pri" data-act="restoreGo">복원</button></div>`),
  restoreGo: () => { try { const o = fromCode($('#rc').value); localStorage.setItem(KEY, JSON.stringify(o)); load(); applySettings(); closeOvl(); toast('복원했어요'); go('home'); } catch (e) { toast('코드가 올바르지 않아요'); } },
  reset: () => sheet(`<h2>기록을 모두 지울까요?</h2><p class="mut" style="margin:8px 0 14px">외운 단어, 오답노트, 즐겨찾기, 시험 기록이 모두 사라져요. 설정은 남아요.</p><div class="grid2"><button class="btn" data-act="close">취소</button><button class="btn bad" data-act="resetGo">모두 지우기</button></div>`),
  resetGo: () => { const set = S.set; try { localStorage.removeItem(KEY); } catch (e) { } load(); S.set = set; saveNow(); closeOvl(); toast('기록을 지웠어요'); go('home'); },
  none: () => { }
};
document.addEventListener('click', e => {
  if (e.target.id === 'ovl') return closeOvl();
  const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
  const f = ACT[el.dataset.act]; if (f) f(el, e);
});
document.addEventListener('input', e => {
  if (e.target.id === 'q') {
    V.q = e.target.value; const b = $('#wbody');
    if (b) b.innerHTML = V.q.trim() ? listHTML(search(V.q), { empty: '찾는 단어가 없어요' }) : wordsHome();
  }
});
document.addEventListener('change', e => { if (e.target.id === 'vs') { S.set.voice = e.target.value; save(); Speech.say({ t: 'こんにちは', l: 'ja' }); } });
document.addEventListener('keydown', e => {
  if (e.target.matches('input,textarea,select')) return;
  if (e.key === 'Escape') { if (!$('#ovl').classList.contains('hide')) closeOvl(); else if (V.focus) leave(); return; }
  if (V.name === 'study') {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipCard(); }
    else if (e.key === 'ArrowRight') cmark(true); else if (e.key === 'ArrowLeft') cmark(false);
  } else if (V.name === 'qrun' && Q) {
    if (!Q.ans && /^[1-4]$/.test(e.key) && Q.items[Q.i].opts) answer(+e.key - 1);
    else if (Q.ans && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); qnext(); }
  } else if (V.name === 'lrun') {
    if (e.key === ' ') { e.preventDefault(); Listen.toggle(); } else if (e.key === 'ArrowRight') Listen.move(1); else if (e.key === 'ArrowLeft') Listen.move(-1);
  }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && V.name === 'lrun' && Listen.on) keepAwake(true); });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applySettings);

/* ===== 시작 ===== */
load(); applySettings(); Speech.init();
const _render = render;
render = function () { _render(); if (V.name === 'study') studyAfter(); else if (V.name === 'qrun') qAfter(); };
go('home');
