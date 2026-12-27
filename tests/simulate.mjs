// Checks the content, then plays the whole campaign with a good, an average and a careless bot.
// Runs the real game scripts in Node with a stand-in page, so no browser is needed. Run: npm test
import vm from 'node:vm';
import { readFileSync, existsSync } from 'node:fs';
const at = p => new URL('../www/' + p, import.meta.url);
// a stand-in element: every property and call returns another stand-in
const fake = () => { const own = {}; const p = new Proxy(function () {}, {
  get: (_, k) => k in own ? own[k] : k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? function* () {} : k === 'forEach' ? () => {} : p,
  set: (_, k, v) => (own[k] = v, true), apply: () => p }); return p; };
const ctx = vm.createContext({ console, document: fake(), window: {}, localStorage: { getItem: () => null, setItem() {} },
  addEventListener() {}, setInterval() {}, setTimeout() {}, clearTimeout() {}, requestAnimationFrame() {}, matchMedia: () => ({ matches: true }) });
for (const f of ['art', 'data', 'game']) vm.runInContext(readFileSync(at(`js/${f}.js`), 'utf8'), ctx, { filename: f + '.js' });
const run = fn => vm.runInContext(`(${fn})()`, ctx);

const { problems, images } = run(() => {
  const problems = [], ok = (v, m) => v || problems.push(m), pair = (p, m) => ok(p?.length == 2 && p[0] && p[1], 'missing translation: ' + m);
  for (const k in CALL) { ok(LOC[CALL[k].loc], 'unknown place: ' + k); ok(CALL[k].x.length == 4, 'call texts: ' + k); CALL[k].x.forEach(p => pair(p, k)); }
  LEVEL.forEach((l, i) => { for (const v of [1, -1]) for (const k of typeof l.list == 'function' ? l.list({ vuk: v, vodenjak: v }) : l.list) ok(CALL[k], `shift ${i + 1}: unknown call ${k}`); });
  for (const i of IDS) { ok(CALL['p_' + i], 'no mission: ' + i); pair(PLUS[i], 'PLUS ' + i); ok(TAL[i]?.length == 2, 'no talents: ' + i); TAL[i]?.flat().forEach(p => pair(p, 'TAL ' + i)); }
  // every event: texts, a free option, and a consequence that returns a translated outcome
  for (const k in EVT) { const e = EVT[k]; ok(e.who == 'radoje' || HERO[e.who], 'unknown speaker: ' + k); pair(e.n, k); pair(e.x, k); ok(e.o.some(o => !o[2]), 'no free option: ' + k);
    e.o.forEach((o, j) => { pair(o[0], k); pair(o[1], k); for (let n = 0; n < 30; n++) { S = fresh(); S.flags.vuk = 1; S.coins = 99; newGame(0, 8); step(3); pair(doEvt(k, j), k + ' outcome'); ok(S.coins >= 0 && G.trust > 0 && G.trust < 6, 'bad state: ' + k); } }); }
  // showdowns: every foe has texts and an answer for each stat, and the bonus stays in range
  for (const k of Object.keys(CALL).filter(k => BOSS.test(k))) { const F = FOE[foeOf(k)]; ok(F, 'no showdown: ' + k); if (!F) continue; pair(F.n, k); pair(F.hit, k); pair(F.miss, k);
    for (let s = 0; s < 4; s++) ok(F.mv.some(m => m[0] == s), `showdown ${k}: no move for stat ${s}`); F.mv.forEach(m => pair(m.slice(1), k + ' move'));
    for (const q of [0, 1, 2]) { S = fresh(); newGame(0, 9); G.queue = []; G.calls = [{ id: 1, k, s: 'duel', t: 20, T: 20, go: 3, team: G.team.slice(0, CALL[k].n) }]; const c = G.calls[0]; V = newDuel(c);
      for (let r = 0; r < 3; r++) { aim(c.team[r % c.team.length]); ok(V.w > .1 && V.c - V.w / 2 >= 0 && V.c + V.w / 2 <= 1, 'bad zone: ' + k); V.x = q == 2 ? V.c : q ? V.c + V.w * .4 : V.c > .5 ? 0 : 1; strike(); ok(c.bonus == [-2, 5, 8][q] * (r + 1), `showdown bonus: ${k}`); duelNext(); }
      ok(V.t == (CALL[k].ch ? 'ask' : 'res'), 'showdown does not end: ' + k); ok(S.duels == 1 && S.ace == (q == 2 ? 1 : 0), 'showdown is not counted'); } }
  // scenes: texts, known people and places, and every answer plays through to the next shift
  ok(new Set(SCN.map(s => s.id)).size == SCN.length, 'scene ids repeat');
  for (const s of SCN) { const m = 'scene ' + s.id, line = (l, w) => { ok(l[0] == 'radoje' || HERO[l[0]], m + ': unknown speaker'); pair(l.slice(1, 3), m + w); }; pair(s.n, m); ok(s.loc == 'hq' || LOC[s.loc], m + ': unknown place'); ok(!s.s[0].w && !s.s[0][3], m + ': must open with a plain line');
    for (const c of s.s) if (!c.w) line(c, ' line'); else { line(c.w, ' question'); ok(c.o.length == 3, m + ': three answers'); c.o.forEach(o => { pair(o[0], m + ' answer'); line(o[2], ' reply'); }); line(c.s[1], ' silence'); for (const d of [c.s[0], ...c.o.map(o => o[1])]) for (const i in d) ok(HERO[i], m + ': trust for unknown ' + i); }
    for (const j of [-1, 0, 1, 2]) { S = fresh(); S.flags.vuk = 1; S.stars.fill(1); S.lv = LAST; for (const x of SCN) if (x != s) S.scn[x.id] = [j, j]; start(0, s.at + 1); ok(V.t == 'scn' && V.id == s.id, m + ' does not start'); let n = 0; while (V.t == 'scn' && n++ < 40) { VIEW.scn(); if (stepOf().w && !V.rep) answer(j); else sceneNext(); }
      ok(G && G.lvl == s.at + 1 && V.t == 'say', m + ' does not lead to the shift'); ok(S.scn[s.id].length == s.s.filter(c => c.w).length, m + ': answers not kept'); ok(IDS.every(i => bond(i) >= 0 && bond(i) <= 100), m + ': trust out of range'); ok(!pending(s.at + 1), m + ' plays twice'); } }
  { const o = fresh(); delete o.scn; delete o.bond; const n = load(o); ok(n.scn && n.bond.todorac == 50, 'old save has no trust'); }
  S = fresh(); G = null; V = { t: 'menu' };
  // an old save, from before talents and chapter two
  const old = fresh(); delete old.tal; delete old.ev; delete old.cat; delete old.echo; old.stars = Array(10).fill(3); old.lv = 9; const s = load(old);
  ok(s.lv == 10 && s.stars.length == LEVEL.length && s.tal && s.ev && s.cat === 0 && s.echo === 0, 'old save does not load');
  return { problems, images: [...IDS.flatMap(i => [i, i + '-full']), ...new Set(Object.keys(CALL).map(PIC).filter(Boolean))] };
});
for (const i of images) if (!existsSync(at(`img/${i}.webp`))) problems.push('missing image: ' + i);

const result = run(() => {
  const best = c => {
    const free = G.team.filter(can), max = CALL[c.k].n, o = own(c.k); let b = [0, null];
    const rec = (s, k) => {
      if (s.length && (!o || s.includes(o))) { const v = chance(c, s) - s.length * 4; if (v > b[0]) b = [v, [...s]]; }
      if (s.length < max) for (let i = k; i < free.length; i++) rec([...s, free[i]], i + 1);
    };
    rec([], 0); return b;
  };
  const spend = () => { for (const i of IDS) while (S.h[i].pts) { S.h[i].pts--; const st = S.h[i].st, order = HERO[i].st.map((v, k) => [v, k]).sort((a, b) => b[0] - a[0]); const k = order.find(x => st[x[1]] < 9)[1]; st[k]++; } };
  const learn = () => { for (const i of IDS) if (S.h[i].l >= TLVL && S.tal[i] == null) S.tal[i] = Math.random() * 2 | 0; };
  const run = (lvl, skill) => {
    newGame(0, lvl); if (LEVEL[lvl].dec && !S.decs[lvl]) decide(0); V = { t: 'bot' }; let n = 0;
    while (!G.over && n++ < 60000) {
      step(.1);
      if (G.evt && G.t > G.evt) { G.evt = 0; const k = pickEvt(); if (k && !doEvt(k, Math.random() * 2 | 0)) doEvt(k, 1) || doEvt(k, 0); }
      if (n % 15) continue;
      for (const c of [...G.calls]) {
        if (/done|ask|mini|duel/.test(c.s)) resolve(c);
        else if (c.s == 'wait') {
          const free = G.team.filter(can); if (!free.length) continue;
          if (Math.random() < skill) { const b = best(c); if (b[1] && (b[0] > 50 || c.t < 8)) dispatch(c, b[1]); }
          else dispatch(c, shuffle(free).slice(0, CALL[c.k].n));
        }
      }
    }
    const trust = G.trust; G = null; clearMap(); return trust;
  };
  const out = [];
  for (const skill of [1, .6, .2]) {
    const rows = LEVEL.map(() => ({ tries: 0, trust: 0 }));
    for (let n = 0; n < 5; n++) { S = fresh(); for (let l = 0; l < LEVEL.length; l++) { let t = 0, r; do { r = run(l, skill); t++; spend(); learn(); } while (r <= 0 && t < 12); rows[l].tries += t / 5; rows[l].trust += r / 5; } }
    out.push({ skill, shifts: rows.map(r => `${r.tries.toFixed(1)} tries / trust ${r.trust.toFixed(1)}`) });
  }
  return out;
});
for (const r of result) { console.log(`\nBot skill ${r.skill}`); r.shifts.forEach((s, i) => console.log(`  shift ${i + 1}: ${s}`)); }
console.log('\nProblems:', problems.length ? problems : 'none');
process.exit(problems.length ? 1 : 0);
