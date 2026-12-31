'use strict';
/* ===== 기본 도구 ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pad = n => String(n).padStart(2, '0');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const CIRC = '①②③④⑤⑥⑦⑧';
const POSL = { 동: '동사', 명: '명사', 형: '형용사', 부: '부사', 전: '전치사', 접: '접속사', 숙: '숙어' };
const DAYS = Array.from({ length: 59 }, (_, i) => i + 2); // DAY 02 ~ DAY 60
const DAY_GROUPS = [[2, 10], [11, 20], [21, 30], [31, 40], [41, 50], [51, 60]];
// DAY 01~15: 40개씩(~0600) · 16~35: 30개씩(~1200) · 36~40: 20개씩(~1300) · 41~50: 40개씩(~1700) · 51~60 숙어: 30개씩(~2000)
const dayOf = n => n <= 600 ? Math.floor((n - 1) / 40) + 1 : n <= 1200 ? 16 + Math.floor((n - 601) / 30) : n <= 1300 ? 36 + Math.floor((n - 1201) / 20) : n <= 1700 ? 41 + Math.floor((n - 1301) / 40) : 51 + Math.floor((n - 1701) / 30);
const VERSION = '1.4.0';

/* ===== 뜻 분석 ===== */
const stripParen = s => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
const norm = s => String(s).toLowerCase().replace(/\([^)]*\)/g, '').replace(/[\s~·.,'"!?\-]/g, '');
// "집중하다[시키다]" → 집중하다, 집중시키다 / "인정[승인]하다" → 인정하다, 승인하다
function expandBr(p) {
  const m = p.match(/^(.*?)(\S*)\[([^\]]+)\](\S*)(.*)$/);
  if (!m) return [p];
  const [, pre, P, A, S2, post] = m;
  const outs = new Set([pre + P + S2 + post]);
  const alts = [];
  if (S2) alts.push(A + S2);
  else if (/다$/.test(A)) { if (/(하다|되다)$/.test(P)) alts.push(P.slice(0, -2) + A); else alts.push(A); }
  else { alts.push(A); if (P.length > A.length) alts.push(P.slice(0, P.length - A.length) + A); }
  alts.forEach(a => outs.add(pre + a + post));
  return [...outs].flatMap(expandBr);
}
const W = WORD_DATA.trim().split('\n').map(line => {
  const [id, en, ko, flag] = line.split('|').map(s => s.trim());
  const groups = ko.split(' / ').map(g => {
    const m = g.match(/^(동|명|형|부|전|접)\s+(.*)$/);
    const body = m ? m[2] : g;
    return { pos: m ? m[1] : (/\s/.test(en) ? '숙' : ''), senses: body.split(/\s*\d+\.\s*/).map(s => s.trim()).filter(Boolean) };
  });
  const ans = new Set(), stems = new Set(), pieces = [];
  groups.forEach(g => g.senses.forEach(s => s.split(',').forEach(p => {
    const c = stripParen(p); if (!c) return;
    expandBr(c).forEach(x => {
      const n = norm(x); if (!n) return;
      ans.add(n); pieces.push(x.trim());
      // "~을 경유해서" → "경유해서"도 정답
      // 숙어 "A에게서 B를 빼앗다" → "빼앗다"도 정답
      if (/(^|\s)[AB](에게서|에게|를|을|와|과|의|보다|에|로|이|가)?\s/.test(x)) { const n3 = norm(x.replace(/(^|\s)[AB](에게서|에게|를|을|와|과|의|보다|에|로|이|가)?(?=\s)/g, ' ')); if (n3.length >= 2) ans.add(n3); }
      if (/^~/.test(x.trim())) { const n2 = norm(x.trim().replace(/^~\s*(을|를|이|가|에게|에|의|와|과|으로|로)?\s*/, '')); if (n2.length >= 2) ans.add(n2); }
      const st = n.replace(/(하다|되다|시키다|적인|의|한)$/, '');
      if (st.length >= 2 && st !== n) stems.add(st);
    });
  })));
  const say = groups.map(g => g.senses.map(s => stripParen(s).replace(/\[[^\]]*\]/g, '').replace(/~\s*(을|를|이|가|에게서|에게|에서|에|의|와|과|으로|로)?\s*/g, '').trim()).join(', ')).join('. ');
  const short = stripParen(groups[0].senses[0].split(',')[0]).replace(/\[[^\]]*\]/g, '').trim();
  const n = +id;
  // "ironic(al)" → 읽기는 ironic, 정답은 ironic · ironical 모두
  const spk = en.replace(/\(([a-z]+)\)$/i, ''), alts = [...new Set([en, spk, en.replace(/[()]/g, '')].map(s => s.toLowerCase()))];
  return { id, n, en, ko, day: dayOf(n), guess: flag === '*', spk, alts, idiom: /\s/.test(en), groups, pos: groups.map(g => g.pos), ans, stems, pieces, say, short, nsense: groups.reduce((a, g) => a + g.senses.length, 0) };
});
const MAP = Object.fromEntries(W.map(w => [w.id, w]));
const BYEN = Object.fromEntries(W.map(w => [w.en, w]));
const NMIN = W[0].n, NMAX = W[W.length - 1].n;
const dayWords = d => W.filter(w => w.day === d);
const overlap = (a, b) => { for (const x of a.ans) if (x.length >= 2 && b.ans.has(x)) return true; return false; };

function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

// 헷갈리는 단어 묶음
const CONF = [
  ['prescribe', 'describe'], ['former', 'latter'], ['offense', 'defense'], ['demand', 'supply'],
  ['reveal', 'conceal'], ['extend', 'extent'], ['attitude', 'altitude'], ['comprehensible', 'comprehensive'],
  ['emerge', 'merge'], ['devote', 'dedicate'], ['interrupt', 'disrupt', 'disturb', 'hinder'], ['organ', 'organism'],
  ['affirm', 'assert'], ['obvious', 'evident', 'apparent', 'plain'], ['vast', 'immense', 'enormous'], ['precise', 'accurate'],
  ['disclose', 'expose', 'reveal'], ['thrive', 'flourish'], ['discard', 'abandon'], ['domain', 'realm', 'sector'],
  ['clue', 'cue'], ['primary', 'secondary'], ['ordinary', 'typical'], ['imaginary', 'virtual'], ['approve', 'disprove'],
  ['explode', 'exploit'], ['elect', 'neglect'], ['diminish', 'impair', 'undermine'], ['spill', 'split'],
  ['nominate', 'designate'], ['grasp', 'grab'], ['revise', 'amend'], ['acquire', 'accomplish'], ['soar', 'swell'],
  ['confident', 'confidential'], ['lie', 'lay'], ['considerable', 'considerate'], ['successful', 'successive'], ['comparative', 'comparable'],
  ['popularity', 'population'], ['construct', 'instruct'], ['prohibit', 'forbid', 'inhibit'], ['geography', 'geology', 'geometry'], ['contrast', 'contrary'],
  ['assure', 'ensure', 'insure'], ['presume', 'resume', 'assume', 'consume'], ['attract', 'distract', 'abstract', 'extract'], ['refine', 'confine', 'define'],
  ['warfare', 'welfare'], ['confer', 'infer'], ['depress', 'impress', 'oppress'], ['recede', 'precede'], ['conceive', 'deceive'], ['deduce', 'deduct'],
  ['sustain', 'retain', 'attain'], ['cite', 'recite'], ['claim', 'exclaim'], ['convert', 'converse', 'reverse', 'diverse'], ['vacant', 'vacuum', 'vain', 'vanish'],
  ['tend', 'intend', 'tender', 'tense'], ['mediate', 'medieval', 'intermediate'], ['notion', 'notify', 'notable'], ['pronounce', 'announce'],
  ['expel', 'propel', 'impulse'], ['impose', 'suppose'], ['component', 'opponent', 'compound'], ['probe', 'probable', 'prove'], ['previous', 'via', 'convey'],
  ['require', 'inquire', 'conquer'], ['consent', 'resent', 'scent'], ['resemble', 'assemble'], ['reside', 'obsess', 'settle'],
  ['introvert', 'extrovert'], ['implicit', 'explicit'], ['superior', 'inferior'], ['relative', 'absolute'], ['interior', 'exterior'], ['active', 'passive'],
  ['attach', 'detach'], ['majority', 'minority'], ['permanent', 'temporary'], ['ancestor', 'descendant'], ['accelerate', 'decelerate'],
  ['complexity', 'simplicity'], ['mental', 'physical'], ['optimistic', 'pessimistic'], ['subjective', 'objective'],
  ['sew', 'sow'], ['revolve', 'evolve'], ['natural', 'neutral', 'neural'], ['flesh', 'flash'], ['leak', 'lick'], ['assess', 'access', 'excess'],
  ['compliment', 'complement'], ['personal', 'personnel'], ['prey', 'pray'], ['region', 'religion'], ['mess', 'mass'], ['meditation', 'medication'],
  ['simulate', 'stimulate', 'simulation'], ['absorb', 'absurd'], ['wander', 'wonder'], ['expand', 'expend'], ['imitate', 'initiate'], ['vacation', 'vocation'],
  ['adapt', 'adopt'], ['through', 'thorough'], ['marvel', 'marble'], ['award', 'reward'], ['eliminate', 'illuminate'], ['statue', 'status'],
  ['hospitality', 'hostility'], ['affect', 'effect'], ['conserve', 'observe', 'reserve', 'deserve'], ['expire', 'inspire', 'aspire'], ['inherent', 'inheritance'],
  ['detect', 'protect'], ['hesitancy', 'consistency'], ['invention', 'convention'], ['compact', 'impact'], ['continual', 'continuous'],
  ['stationary', 'stationery'], ['capability', 'capacity', 'capable'], ['career', 'carrier'], ['momentary', 'momentous'], ['respectful', 'respective', 'respect'],
  ['jealous', 'zealous'], ['competition', 'competence', 'competent'], ['observance', 'observation'], ['disability', 'inability'], ['tempt', 'contempt'],
  ['carve', 'curve'], ['memorable', 'memorial'], ['professor', 'profession', 'profess'], ['physicist', 'physician'], ['occupation', 'occupant', 'occupy'],
  ['conscious', 'conscience'], ['intelligent', 'intellectual'], ['emit', 'omit'], ['attribute', 'contribute'], ['imminent', 'eminent', 'prominent'],
  ['literal', 'literate', 'literary', 'illiterate'], ['numeral', 'numerous'], ['commit', 'commitment', 'commission'], ['contract', 'contact', 'contrast'],
  ['vein', 'artery'], ['chronic', 'acute'], ['deficit', 'surplus'], ['astronomer', 'astronaut'], ['solar', 'lunar'], ['molecule', 'atom'], ['comet', 'meteorite', 'satellite'],
  ['physics', 'physiology', 'physicist', 'physician'], ['naughty', 'nasty'], ['reap', 'ripe'], ['barn', 'barren'], ['legalize', 'legislate'], ['erode', 'erupt'],
  ['anthropology', 'archaeology'], ['linguistics', 'sociolinguistics'], ['intimate', 'intimidating'], ['vain', 'vein'], ['decent', 'descendant'],
  ['succeed in', 'succeed to'], ['deal in', 'deal with'], ['interfere in', 'interfere with'], ['result in', 'result from'], ['consist of', 'consist in'],
  ['wait for', 'wait on'], ['compare A to B', 'compare A with B'], ['be familiar with', 'be familiar to'], ['be possessed by', 'be possessed of'],
  ['be concerned about', 'be concerned with'], ['may well', 'may as well'], ['subject to', 'be subject to'], ['in charge of', 'on charges of'],
  ['take place', 'take the place of'], ['provide for', 'provide A with B'], ['look after', 'look up to', 'look down on', 'look into'],
  ['turn down', 'turn up', 'turn in', 'turn out'], ['give in', 'give off', 'give out', 'give away'], ['break out', 'break down', 'break into', 'break up'],
  ['carry out', 'carry on', 'carry off', 'carry away'], ['come across', 'come up with', 'come down with', 'come by'], ['put off', 'put out', 'put away', 'put down'],
  ['take off', 'take on', 'take after', 'take over'], ['get over', 'get by', 'get rid of', 'get away with'], ['set up', 'set off', 'set about', 'set out']
].map(g => g.map(e => BYEN[e]).filter(Boolean)).filter(g => g.length > 1);

/* ===== 날짜 ===== */
const dnum = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const today = () => dnum();
const dkey = n => new Date(n * 864e5).toISOString().slice(0, 10);
const dlabel = n => { const d = new Date(n * 864e5); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate(); };
const mmss = ms => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + pad(s % 60); };
const INTV = [0, 1, 2, 4, 7, 15];

/* ===== 저장 상태 ===== */
const KEY = 'vocab-car-v1';
const DEF_SET = { theme: 'auto', fs: 1, mlines: false, engine: 'auto', accent: 'en-US', voice: '', rate: 1, cardSpeak: true, qSpeak: false, ansSpeak: true, sound: true, vib: true, awake: true, goal: 50, newPer: 10, grad: true, calm: false, typo: true, stem: true, autoNext: true, instant: true };
function fresh() {
  return {
    v: 1, updated: 0, w: {}, log: {}, tests: [], best: {}, set: { ...DEF_SET },
    scope: { mode: 'day', days: [2], from: 41, to: 80, filter: 'all' }, presets: [],
    tcfg: { dir: 'ek', fmt: 'mc', num: 20, order: 'rand', time: 0 },
    lcfg: { order: 'ek', rep: 1, gap: 1.5, spell: false, shuf: false, loop: true, sleep: 0, showM: true, voice: 'file' },
    ccfg: { front: 'en', order: 'rand', auto: 0, after: true },
    xp: 0, badges: {}, rec: { combo: 0, speed: 0, surv: 0, match: 0, listen: 0, grads: 0 }, last: null, sess: null, csess: null, lsess: null, onb: 0, created: Date.now(), dn: null, ideas: []
  };
}
function merge(r) {
  const f = fresh();
  return { ...f, ...r, set: { ...f.set, ...r.set }, scope: { ...f.scope, ...r.scope }, tcfg: { ...f.tcfg, ...r.tcfg }, lcfg: { ...f.lcfg, ...r.lcfg }, ccfg: { ...f.ccfg, ...r.ccfg }, rec: { ...f.rec, ...r.rec }, w: r.w || {}, log: r.log || {}, badges: r.badges || {} };
}
let lsOK = true;
function loadState() { try { const r = JSON.parse(localStorage.getItem(KEY)); if (r && r.v) return merge(r); } catch (e) { lsOK = false; } return fresh(); }
let S = loadState();
let saveT;
function save() { S.updated = Date.now(); clearTimeout(saveT); saveT = setTimeout(flush, 250); Cloud.push(); }
function flush() { clearTimeout(saveT); try { localStorage.setItem(KEY, JSON.stringify(S)); lsOK = true; } catch (e) { lsOK = false; } }
addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

/* ===== 단어 상태 / 간격 반복 ===== */
const EMPTY = Object.freeze({ b: 0, d: 0, s: 0, c: 0, x: 0 });
const ws0 = w => S.w[w.id] || EMPTY;
const ws = w => S.w[w.id] || (S.w[w.id] = { b: 0, d: 0, s: 0, c: 0, x: 0 });
function status(w) { const s = ws0(w); if (!s.s && !s.b) return 'new'; if (s.b >= 5) return 'master'; if (s.b >= 3) return 'review'; return 'learn'; }
const STL = { new: '새 단어', learn: '학습 중', review: '복습', master: '암기 완료' };
const isDue = w => { const s = ws0(w); return s.s > 0 && s.d <= today(); };
function tlog() { const k = dkey(today()); return S.log[k] || (S.log[k] = { q: 0, c: 0, ms: 0, cards: 0, lis: 0 }); }
const actOf = l => l ? (l.q || 0) + (l.cards || 0) + (l.lis || 0) : 0;
// 오늘 누른 학습 버튼 기록
function markDone(k) { const t = today(); if (!S.dn || S.dn.d !== t) S.dn = { d: t, a: {} }; S.dn.a[k] = (S.dn.a[k] || 0) + 1; }
const doneN = k => S.dn && S.dn.d === today() ? (S.dn.a[k] || 0) : 0;
function addXP(n) { S.xp = (S.xp || 0) + n; }
function levelInfo() { const xp = S.xp || 0; const lv = Math.floor(Math.sqrt(xp / 50)) + 1; const a = 50 * (lv - 1) ** 2, b = 50 * lv ** 2; return { lv, xp, pct: (xp - a) / (b - a), need: b - xp }; }

// 시험 채점 결과 반영
function grade(w, ok) {
  const s = ws(w), t = today(), L = tlog();
  s.s++; s.l = t; L.q++;
  if (ok) {
    s.c++; L.c++; s.b = Math.min(5, s.b + 1); s.d = t + INTV[s.b]; addXP(10);
    if (s.n) { s.ns = (s.ns || 0) + 1; if (S.set.grad && s.ns >= 3) { s.n = 0; s.ns = 0; S.rec.grads++; toast(`'${w.en}' 오답노트 졸업!`); } }
  } else {
    s.x++; s.b = 1; s.d = t; s.n = 1; s.ns = 0; s.lw = t; addXP(2);
  }
}
// 카드 알아요/몰라요
function cardMark(w, know) {
  const s = ws(w), t = today(); s.s++; s.l = t; tlog().cards++; addXP(2);
  if (know) { s.b = Math.min(5, s.b + 1); s.d = t + INTV[s.b]; } else { s.b = 1; s.d = t; }
}
function streak() {
  let n = today(); if (!actOf(S.log[dkey(n)])) n--;
  let c = 0; while (actOf(S.log[dkey(n)])) { c++; n--; }
  return c;
}
const totalQ = () => Object.values(S.log).reduce((a, l) => a + (l.q || 0), 0);
const totalC = () => Object.values(S.log).reduce((a, l) => a + (l.c || 0), 0);
const totalMs = () => Object.values(S.log).reduce((a, l) => a + (l.ms || 0), 0);

/* ===== 학습 범위 ===== */
function scopeBase(sc = S.scope) {
  if (sc.mode === 'range') { const a = Math.min(+sc.from || NMIN, +sc.to || NMAX), b = Math.max(+sc.from || NMIN, +sc.to || NMAX); return W.filter(w => w.n >= a && w.n <= b); }
  return W.filter(w => sc.days.includes(w.day));
}
function filt(a, f) {
  switch (f) {
    case 'fav': return a.filter(w => ws0(w).f);
    case 'note': return a.filter(w => ws0(w).n);
    case 'unmastered': return a.filter(w => status(w) !== 'master');
    case 'due': return a.filter(isDue);
    case 'new': return a.filter(w => status(w) === 'new');
    default: return a;
  }
}
const FILTL = { all: '전체', new: '새 단어', unmastered: '미암기', due: '복습 예정', note: '오답노트', fav: '즐겨찾기' };
const scopeList = (sc = S.scope) => filt(scopeBase(sc), sc.filter);
// [2,3,4,7] → "02–04·07"
function dayRuns(ds) {
  const a = [...ds].sort((x, y) => x - y), out = [];
  for (let i = 0; i < a.length; i++) { let j = i; while (j + 1 < a.length && a[j + 1] === a[j] + 1) j++; out.push(j - i >= 2 ? pad(a[i]) + '–' + pad(a[j]) : a.slice(i, j + 1).map(pad).join('·')); i = j; }
  return out.join('·');
}
function scopeLabel(sc = S.scope) {
  let s;
  if (sc.mode === 'range') s = `No.${pad4(Math.min(sc.from, sc.to))}~${pad4(Math.max(sc.from, sc.to))}`;
  else if (!sc.days.length) s = '범위 없음';
  else if (sc.days.length === DAYS.length) s = 'DAY 전체';
  else s = 'DAY ' + dayRuns(sc.days);
  return sc.filter && sc.filter !== 'all' ? s + ' · ' + FILTL[sc.filter] : s;
}
function pad4(n) { return String(n).padStart(4, '0'); }

/* ===== 채점 (주관식) ===== */
function checkKo(w, input) {
  const parts = String(input).split(/[,/]|그리고/).map(norm).filter(Boolean);
  const all = [norm(input), ...parts];
  for (const p of all) {
    if (!p) continue;
    if (w.ans.has(p)) return { ok: true };
    if (S.set.stem) {
      if (w.stems.has(p)) return { ok: true, note: '어미 생략 인정' };
      const ps = p.replace(/(하다|되다|시키다|적인|의|한)$/, '');
      if (ps.length >= 2 && (w.stems.has(ps) || w.ans.has(ps))) return { ok: true, note: '어미 차이 인정' };
    }
  }
  return { ok: false };
}
function checkEn(w, input) {
  const a = String(input).trim().toLowerCase().replace(/\s+/g, ' ');
  if (!a) return { ok: false };
  if (w.alts.includes(a)) return { ok: true };
  if (S.set.typo && w.en.length >= 5 && w.alts.some(x => lev(a, x) === 1)) return { ok: true, note: '오타 1글자 인정 (정확한 철자: ' + w.en + ')' };
  return { ok: false };
}

/* ===== 음성 ===== */
const Speech = {
  tts: null, dev: typeof window.speechSynthesis !== 'undefined', voices: [], tok: 0,
  init() {
    if (this.dev) {
      const lv = () => { try { this.voices = speechSynthesis.getVoices() || []; } catch (e) { this.voices = []; } };
      lv(); try { speechSynthesis.addEventListener('voiceschanged', lv); } catch (e) { }
    }
    try { window.claude?.use?.('tts')?.then(t => { this.tts = t || null; onCaps(); }).catch(() => { }); } catch (e) { }
  },
  engine() {
    const e = S.set.engine;
    if (e === 'off') return 'off';
    if (e === 'device') return this.dev ? 'device' : (this.tts ? 'claude' : 'off');
    if (e === 'claude') return this.tts ? 'claude' : (this.dev ? 'device' : 'off');
    if (this.dev && this.voices.length) return 'device';
    if (this.tts) return 'claude';
    return this.dev ? 'device' : 'off';
  },
  available() { return this.engine() !== 'off'; },
  stop() { this.tok++; try { if (this.dev) speechSynthesis.cancel(); } catch (e) { } try { this.tts?.stop?.(); } catch (e) { } },
  async say(parts, o = {}) {
    let was = false; try { was = this.dev && speechSynthesis.speaking; } catch (e) { }
    this.stop(); const my = ++this.tok; const eng = this.engine(); const r = o.rate ?? S.set.rate;
    if (was && eng === 'device') { await sleep(60); if (my !== this.tok) return false; }
    if (eng === 'off') { await sleep(Math.min(2500, 600 + parts.reduce((a, p) => a + p.t.length, 0) * 60)); return my === this.tok; }
    if (eng === 'claude') {
      try { await this.tts.speak(parts.map(p => ({ text: p.t, language: p.l === 'en' ? 'en' : 'ko', rate: Math.min(1.5, Math.max(.7, r)) }))); }
      catch (e) { if (e && e.code === 'not_granted') { this.tts = null; } }
      return my === this.tok;
    }
    for (const p of parts) { if (my !== this.tok) return false; await this.one(p, r, my); }
    return my === this.tok;
  },
  one(p, r, my) {
    return new Promise(res => {
      let done = false, to;
      const fin = () => { if (!done) { done = true; clearTimeout(to); res(); } };
      try {
        const u = new SpeechSynthesisUtterance(p.t);
        const lang = p.l === 'en' ? S.set.accent : 'ko-KR'; u.lang = lang;
        let v = null;
        if (p.l === 'en' && S.set.voice) v = this.voices.find(x => x.name === S.set.voice);
        if (!v) v = this.voices.find(x => x.lang.replace('_', '-') === lang) || this.voices.find(x => x.lang.slice(0, 2) === lang.slice(0, 2));
        if (v) u.voice = v;
        u.rate = r; u.onend = fin; u.onerror = fin;
        to = setTimeout(fin, 2000 + p.t.length * 160 / r);
        speechSynthesis.speak(u);
      } catch (e) { fin(); }
    });
  }
};
const sayEn = w => Speech.say([{ t: w.spk, l: 'en' }]);
const sayKo = w => Speech.say([{ t: w.say, l: 'ko' }]);
const saySpell = w => Speech.say([{ t: w.spk, l: 'en' }, { t: w.spk.toUpperCase().split('').join('. '), l: 'en' }], { rate: Math.min(S.set.rate, .9) });

/* ===== 효과음 / 진동 / 화면 켜짐 ===== */
const Sfx = {
  ctx: null,
  play(kind) {
    if (!S.set.sound) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const c = this.ctx; if (c.state === 'suspended') c.resume();
      const notes = kind === 'ok' ? [660, 880] : kind === 'bad' ? [240, 170] : [523, 659, 784, 1047];
      notes.forEach((f, i) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = kind === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
        const t = c.currentTime + i * .09;
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .17);
        o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .2);
      });
    } catch (e) { }
  }
};
const vib = p => { try { if (S.set.vib && navigator.vibrate) navigator.vibrate(p); } catch (e) { } };
const Wake = {
  lock: null, want: false, ok: 'wakeLock' in navigator,
  async on() { this.want = true; if (!S.set.awake || this.lock || !this.ok) return; try { this.lock = await navigator.wakeLock.request('screen'); this.lock.addEventListener('release', () => { this.lock = null; }); } catch (e) { this.lock = null; this.ok = false; } },
  off() { this.want = false; try { this.lock?.release(); } catch (e) { } this.lock = null; }
};
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Wake.want) Wake.on(); });

/* ===== 클라우드 동기화 (Claude 계정) ===== */
const Cloud = {
  ref: null, ready: false, busy: false, pend: false, t: null, state: 'off', last: 0,
  async init() {
    try {
      if (!window.claude?.use) return;
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      this.db = db; this.ref = db.doc('data/users/' + id + '/progress'); this.state = 'load'; onCaps();
      const snap = await Promise.race([this.ref.get(), new Promise((_, rj) => setTimeout(() => rj(new Error('timeout')), 10000))]);
      let remoteUpdated = 0;
      if (snap.exists) {
        const d = snap.data(); remoteUpdated = d?.updated || 0;
        if (d && d.data && remoteUpdated > S.updated) {
          try { S = merge(JSON.parse(d.data)); flush(); onCloudLoad(); } catch (e) { }
        }
        this.ready = true;
      } else if (!snap.metadata || snap.metadata.fromCache === false) this.ready = true;
      this.state = this.ready ? 'on' : 'off';
      if (this.ready && S.updated > remoteUpdated) this.write();
    } catch (e) { this.state = 'err'; }
    onCaps();
  },
  // 고른 개선 아이디어는 Claude가 읽을 수 있게 따로 저장
  picks() { if (!this.ready || !this.db) return; clearTimeout(this.pt); this.pt = setTimeout(async () => { try { await this.db.doc('ideas/picks').set({ updated: Date.now(), picks: S.ideas, items: S.ideas.map(i => IDEAS[i]?.t || '') }); } catch (e) { } }, 1500); },
  push() { if (!this.ready) return; clearTimeout(this.t); this.t = setTimeout(() => this.write(), 4000); },
  async write() {
    if (!this.ready) return;
    if (this.busy) { this.pend = true; return; }
    this.busy = true;
    try { await this.ref.set({ updated: S.updated, data: JSON.stringify(S) }); this.state = 'on'; this.last = Date.now(); }
    catch (e) { this.state = 'err'; }
    this.busy = false; onCaps();
    if (this.pend) { this.pend = false; this.write(); }
  }
};

/* ===== 업적 ===== */
const BADGES = [
  ['first', '첫 시험', '시험을 처음으로 끝까지 풀었어요'],
  ['perfect', '만점', '시험에서 100점을 받았어요 (10문제 이상)'],
  ['q100', '문제 100', '누적 100문제를 풀었어요'],
  ['q500', '문제 500', '누적 500문제를 풀었어요'],
  ['q1000', '문제 1000', '누적 1000문제를 풀었어요'],
  ['s3', '3일 연속', '3일 연속으로 공부했어요'],
  ['s7', '7일 연속', '일주일 연속으로 공부했어요'],
  ['s30', '30일 연속', '한 달 연속으로 공부했어요'],
  ['goal', '목표 달성', '하루 목표를 채웠어요'],
  ['combo20', '콤보 20', '20문제 연속으로 맞혔어요'],
  ['day', 'DAY 정복', '한 DAY의 단어를 모두 암기 완료했어요'],
  ['grad10', '오답 졸업 10', '오답노트에서 10단어를 졸업시켰어요'],
  ['speed20', '스피드 20', '60초 스피드 퀴즈에서 20개 이상 맞혔어요'],
  ['surv30', '서바이벌 30', '서바이벌에서 30개 이상 맞혔어요'],
  ['match30', '번개 매칭', '짝 맞추기를 30초 안에 끝냈어요'],
  ['lis100', '듣기 100', '듣기 모드로 100단어를 들었어요'],
  ['lis1000', '듣기 1000', '듣기 모드로 1000단어를 들었어요'],
  ['all', '전체 정복', '모든 단어를 암기 완료했어요']
];
function checkBadges(ctx = {}) {
  const has = id => S.badges[id];
  const q = totalQ(), st = streak();
  const mastered = W.filter(w => status(w) === 'master').length;
  const cond = {
    first: S.tests.length > 0, perfect: !!ctx.perfect, q100: q >= 100, q500: q >= 500, q1000: q >= 1000,
    s3: st >= 3, s7: st >= 7, s30: st >= 30, goal: actOf(S.log[dkey(today())]) >= S.set.goal,
    combo20: S.rec.combo >= 20, day: DAYS.some(d => dayWords(d).every(w => status(w) === 'master')),
    grad10: S.rec.grads >= 10, speed20: S.rec.speed >= 20, surv30: S.rec.surv >= 30,
    match30: S.rec.match > 0 && S.rec.match <= 30000, lis100: S.rec.listen >= 100, lis1000: S.rec.listen >= 1000, all: mastered === W.length
  };
  const got = [];
  BADGES.forEach(([id, name]) => { if (!has(id) && cond[id]) { S.badges[id] = Date.now(); got.push(name); addXP(50); } });
  if (got.length) { toast('업적 달성: ' + got.join(', ')); confetti(); Sfx.play('win'); }
  return got;
}
