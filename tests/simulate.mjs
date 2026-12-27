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
for (const f of ['art', 'data', 'sea', 'chat', 'news', 'voice', 'tactics', 'game']) vm.runInContext(readFileSync(at(`js/${f}.js`), 'utf8'), ctx, { filename: f + '.js' });
const run = fn => vm.runInContext(`(${fn})()`, ctx);

const { problems, images } = run(() => {
  const problems = [], ok = (v, m) => v || problems.push(m), pair = (p, m) => ok(p?.length == 2 && p[0] && p[1], 'missing translation: ' + m);
  for (const k in CALL) { ok(LOC[CALL[k].loc], 'unknown place: ' + k); ok(CALL[k].x.length == 4, 'call texts: ' + k); CALL[k].x.forEach(p => pair(p, k)); }
  LEVEL.forEach((l, i) => { for (const v of [1, -1]) for (const k of typeof l.list == 'function' ? l.list({ vuk: v, vodenjak: v }) : l.list) ok(CALL[k], `shift ${i + 1}: unknown call ${k}`); });
  for (const i of ALL) { ok(CALL['p_' + i], 'no mission: ' + i); pair(PLUS[i], 'PLUS ' + i); ok(TAL[i]?.length == 2, 'no talents: ' + i); TAL[i]?.flat().forEach(p => pair(p, 'TAL ' + i)); }
  // every event: texts, a free option, and a consequence that returns a translated outcome
  for (const k in EVT) { const e = EVT[k]; ok(NPC[e.who] || HERO[e.who], 'unknown speaker: ' + k); pair(e.n, k); pair(e.x, k); ok(e.o.some(o => !o[2]), 'no free option: ' + k);
    e.o.forEach((o, j) => { pair(o[0], k); pair(o[1], k); for (let n = 0; n < 30; n++) { S = fresh(); S.flags.vuk = 1; S.coins = 99; newGame(0, e.sea ? SEA + 2 : 8); step(3); pair(doEvt(k, j), k + ' outcome'); ok(S.coins >= 0 && G.trust > 0 && G.trust < 6, 'bad state: ' + k); } }); }
  // showdowns: every foe has texts and an answer for each stat, and the bonus stays in range
  for (const k of Object.keys(CALL).filter(k => BOSS.test(k))) { const F = FOE[foeOf(k)]; ok(F, 'no showdown: ' + k); if (!F) continue; pair(F.n, k); pair(F.hit, k); pair(F.miss, k);
    for (let s = 0; s < STAT.length; s++) ok(F.mv.some(m => m[0] == s), `showdown ${k}: no move for stat ${s}`); F.mv.forEach(m => pair(m.slice(1), k + ' move'));
    for (const q of [0, 1, 2]) { S = fresh(); newGame(0, 9); G.queue = []; G.calls = [{ id: 1, k, s: 'duel', t: 20, T: 20, go: 3, team: G.team.slice(0, CALL[k].n) }]; const c = G.calls[0]; V = newDuel(c);
      for (let r = 0; r < 3; r++) { aim(c.team[r % c.team.length]); ok(V.w > .1 && V.c - V.w / 2 >= 0 && V.c + V.w / 2 <= 1, 'bad zone: ' + k); V.x = q == 2 ? V.c : q ? V.c + V.w * .4 : V.c > .5 ? 0 : 1; strike(); ok(c.bonus == [-5, 5, 8][q] * (r + 1), `showdown bonus: ${k}`); duelNext(); }
      ok(V.t == (CALL[k].ch ? 'ask' : 'res'), 'showdown does not end: ' + k); ok(S.duels == 1 && S.ace == (q == 2 ? 1 : 0), 'showdown is not counted'); } }
  // every foe has its own trick, and the zone stays on the bar while it works
  ok(new Set(Object.values(FOE).map(f => f.trick)).size == Object.keys(FOE).length, 'foes share a trick');
  for (const k of Object.keys(CALL).filter(k => BOSS.test(k))) { pair(FOE[foeOf(k)].tr, 'trick ' + k); for (let n = 0; n < 30; n++) { S = fresh(); newGame(0, 9); G.queue = []; const c = { id: 1, k, s: 'duel', t: 20, T: 20, go: 3, team: G.team.slice(0, CALL[k].n) }; G.calls = [c]; V = newDuel(c); aim(c.team[0]);
      if (V.f != null) ok(Math.abs(V.f - V.c) >= V.w, 'false zone overlaps: ' + k); for (let s = 0; s < 400 && V.st == 'aim'; s++) { duelTick(.02); if (V.st == 'aim') ok(V.x >= 0 && V.x <= 1 && V.w > .05 && V.c - V.w / 2 > -.001 && V.c + V.w / 2 < 1.001, 'zone off the bar: ' + k); } ok(V.st == 'after', 'aim never ends: ' + k); }
    // the best possible team: strong, but never a sure thing without a showdown
    for (const i of IDS) S.h[i].st = [9, 9, 9, 9, 9]; const c = { id: 2, k, s: 'done', team: G.team.filter(i => i != 'ajvar').slice(0, CALL[k].n) }; ok(chance(c, c.team) <= 94, 'foe too easy: ' + k); if (CALL[k].ch) for (const j of [1, 2]) ok(optP(c, j) <= 94, 'sure win against ' + k); }
  // the fifth stat: every hero and call has it, and old saves gain it without losing anything
  ok(STAT.length == 5 && IP.length == 5 && ALL.every(i => HERO[i].st.length == 5) && Object.values(CALL).every(c => c.req.length == 5), 'five stats'); for (const k in NERVE) ok(CALL[k], 'NERVE for unknown call ' + k); ok(!CALL[LEVEL[0].list[0]].req[4], 'nerve in the guided first call');
  { const o = fresh(); delete o.me; delete o.sv; for (const i of IDS) o.h[i].st = [7, 3, 2, 1]; o.solved = { koza: 12, duh: 3 }; const n = load(o); ok(IDS.every(i => n.h[i].st.join() == [7, 3, 2, 1, HERO[i].st[4]].join()), 'old stats changed'); ok(n.me.l == 2 && n.me.xp == 5 && n.sv === 0, 'old player gets no level of their own'); }
  // levels: experience also from failure, a screen for each new level, talents at 3, a master power at 5
  for (const i of ALL) { ok(MASTER[i]?.length == 2, 'no master power: ' + i); MASTER[i]?.forEach(p => pair(p, 'MASTER ' + i)); } SKILL.forEach(s => { pair(s[0], 'SKILL'); ok(s[1].length == 3, 'SKILL ranks'); s[1].forEach(p => pair(p, 'SKILL')); });
  const call = (k, team, x = {}) => { const c = { id: 1, k, s: 'done', t: 9, T: 9, go: 3, team, ...x }; G.queue = []; G.calls = [c]; return c; };
  for (const lang of ['sr', 'en']) for (const [l, win] of [[1, 1], [2, 0], [4, 1], [5, 1]]) { S = fresh(); S.lang = lang; newGame(0, 3); S.h.roga.l = l; S.h.roga.xp = l * 5 - 1; V = resolve(call('duh', ['roga'], { sure: win ? 100 : 0 })); ok(V.win == !!win && V.lv[0] == 'roga' && S.h.roga.l == l + 1 && S.h.roga.pts == 1, 'no new level at ' + l); VIEW.res(); close(); ok(V.t == 'lvl', 'no level screen'); const a = VIEW.lvl(); ok(!/undefined|NaN/.test(a) && a.includes(tr(MASTER.roga[0])) == (l == 4) && /data-tal/.test(a) == (l > 1), 'level screen ' + l); ACT.lvnext(); ok(V.t == '', 'level screen does not close'); }
  { const M = (i, on = 1) => { S = fresh(); S.flags.vuk = 1; S.lv = 9; S.h[i].l = on ? 5 : 4; newGame(0, 8); G.queue = []; }, both = (i, f, m) => { const v = [0, 1].map(on => (M(i, on), f())); ok(m(v[0], v[1]), `master power does nothing: ${i} ${v}`); };
    both('todorac', () => (resolve(call('ormar', ['todorac'])), G.h.todorac.s), (a, b) => a == 'back' && b == 'ready'); both('promaja', () => { const c = call('ormar', ['todorac']); dispatch(c, ['todorac']); return c.go; }, (a, b) => Math.abs(b / a - .8) < .01);
    both('roga', () => { const c = call('ormar', [], { s: 'wait' }); sel = ['todorac']; V = { t: 'call', id: 1 }; return VIEW.call().includes('class="pc"'); }, (a, b) => !a && b); both('ajvar', () => { G.t = G.dur * .8; return chance(call('racun', ['ajvar']), ['ajvar']); }, (a, b) => b > a + 11);
    both('drekavka', () => { const c = call('ormar', [], { s: 'wait', t: .01 }); step(.1); return G.calls.length; }, (a, b) => a == 0 && b == 1); both('moruna', () => force(['moruna'], 'suma').join(), (a, b) => a == '2,2,1,3,3' && b == '4,4,3,5,5'); both('mrak', () => jamable(call('ormar', ['mrak'])), (a, b) => a && !b);
    both('kvar', () => risk({ team: ['kvar'] }), (a, b) => a == 65 && b == 85); both('bezimeni', () => (hitTrust(), G.trust), (a, b) => b == a + 1); both('vule', () => (G.t = G.dur * .5, moonTick(.1), G.h.vule.beast || 0), (a, b) => a == 2 && !b);
    M('kvar'); newGame(2, 0); ok(risk({ team: ['kvar'] }) == 65 && G.again === undefined, 'master power in the daily shift'); }
  // your own level: skills are picked once per level and do what they say
  { S = fresh(); meUp(10); ok(S.me.l == 2 && meFree() == 1, 'own level'); meUp(9999); ok(S.me.l == 10 && meFree() == 9, 'own level has no top'); for (const lang of ['sr', 'en']) { S.lang = lang; ok(!/undefined|NaN/.test(meBox()), 'own level text'); } S.me.sk = [3, 3, 3]; ok(meFree() == 0 && !/data-me/.test(meBox()), 'skills left over');
    newGame(0, 3); const b = (S.me.sk = [0, 0, 0], newGame(0, 3), { ...G.mods }); S.me.sk = [3, 3, 3]; newGame(0, 3); const m = G.mods; ok(m.wait > b.wait && m.luck > b.luck && m.rest < b.rest && m.heal > b.heal && m.mood > b.mood && G.miss == 1 && G.again == 2, 'skills do nothing');
    const c = call('ormar', [], { s: 'wait', t: .01 }); step(.1); ok(G.trust == 5 && G.bad == 1 && !G.miss, 'missed call is not forgiven'); resolve(call('ormar', ['todorac'], { roll: 99.9, sure: 0 })); ok(G.again == 1, 'no second try'); }
  // powers on a button: texts, a real effect, once a shift, twice after training, never without a use
  { for (const i of ALL) { ok(POWER[i], 'no power: ' + i); pair(POWER[i].n, 'POWER ' + i); pair(POWER[i].x, 'POWER ' + i); ok(LEAD[i] >= 0, 'no leading stat: ' + i); }
    const go = (i, tr = 0) => { S = fresh(); S.lv = 14; S.flags.vuk = 1; S.tr[i] = tr; newGame(0, SEAIDS.includes(i) ? SEAEND : 8); G.queue = []; if (!G.team.includes(i)) G.team.push(i), G.h[i] = { s: 'ready', t: 0, T: 1, hurt: 0, mood: 85, no: 0 }; const [a, b] = G.team.filter(x => x != i); V = { t: '' }; call('ormar', [a], { s: 'go', t: 5 }); G.calls.push({ id: 2, k: 'duh', s: 'wait', t: 5, T: 28, team: [] }); G.h[b].s = 'rest'; G.h[b].t = 9; G.h[b].hurt = 9; G.h[b].mood = 20; G.trust = 3; return [a, b]; };
    const state = () => JSON.stringify([G.calls, G.h, G.trust, G.queue.length]);
    for (const i of ALL) for (const lang of ['sr', 'en']) { go(i); S.lang = lang; const c = targets(i)[0], was = state(); ok(ready4(i), 'power not ready: ' + i); V = { t: 'pow', id: i }; ok(!/undefined|NaN|null/.test(VIEW.pow()), 'power text ' + i); V = { t: '' }; ok(usePower(i, c) && state() != was && S.pows == 1, 'power does nothing: ' + i); if (i != 'vule') ok(!usable(i) && !usePower(i, targets(i)[0]), 'power works twice: ' + i); V = { t: 'pow', id: i }; ok(!/undefined|NaN|null/.test(VIEW.pow()), 'power text after ' + i); V = { t: '' }; }
    for (const i of ALL.filter(i => i != 'vule')) { go(i, 3); ok(charges(i) == 2, 'training gives no second use: ' + i); } go('roga', 3); newGame(2, 0); ok(charges('roga') == 1, 'training counts in the daily shift');
    newGame(0, 0); ok(!usable('roga'), 'powers in the first shift');
    // the beast: stats swap, no wounds, a worse talker, back in the suit after the job; the moon wakes it on its own
    go('vule'); const e = eff('vule'); usePower('vule'); ok(eff('vule')[0] == e[0] + 3 && eff('vule')[2] == Math.max(0, e[2] - 1), 'beast stats'); ok(traits({ k: 'vuk' }, ['vule']).some(x => x.v == -15), 'the beast talks too well'); resolve(call('ormar', ['vule'], { sure: 0 })); ok(!G.h.vule.hurt && !G.h.vule.beast && G.h.vule.cd > 0 && !usable('vule'), 'beast after the job');
    go('vule'); usePower('vule'); usePower('vule'); ok(!G.h.vule.beast && G.h.vule.cd > 0, 'the beast cannot be calmed');
    go('vule'); G.t = G.dur * .5; moonTick(.1); ok(G.h.vule.beast == 2 && can('vule'), 'the moon does not wake the beast'); G.t = G.dur * .7; moonTick(.1); ok(!G.h.vule.beast, 'the beast stays after the moon'); }
  // seats, streaks, pairs, delicate jobs, signature moves
  { S = fresh(); S.lv = 14; newGame(0, 8); const f = t => force(t, 'most'); ok(f(['todorac', 'ajvar'])[0] == f(['ajvar', 'todorac'])[0] + 2, 'the leader brings nothing'); ok(f(['ajvar', 'kvar'])[2] == f(['kvar', 'ajvar'])[2] + 4, 'Dr Breakdown does not double the leader'); ok(f(['todorac'])[0] == eff('todorac')[0], 'a lone hero leads nobody');
    const c = call('ormar', ['todorac']), a = chance(call('riba', []), ['todorac']); G.h.todorac.run = 3; ok(chance(call('riba', []), ['todorac']) == Math.min(98, a + 10), 'streak'); resolve(call('ormar', ['todorac'], { sure: 0 })); ok(!G.h.todorac.run && G.h.todorac.daze, 'a failure keeps the streak');
    for (let n = 0; n < 15; n++) { newGame(0, 8); resolve(call('most2', ['todorac', 'ajvar'], { sure: 100 })); } ok(pairL('todorac', 'ajvar') == 3 && traits({ k: 'most2' }, ['ajvar', 'todorac']).some(x => x.v == 10) && /pips/.test(pairRow('ajvar')), 'pairs do not grow');
    for (const [k, q] of Object.entries(SOFT)) { ok(CALL[k] && q[0] < 5, 'SOFT ' + k); pair(q[2], 'SOFT ' + k); ok(q[2].every(x => x.includes('#')), 'no limit in the text: ' + k); for (const l of [2, 9, 14]) { newGame(0, l); ok(softMax({ k }) >= need({ k })[q[0]] + 2, 'impossible delicate job: ' + k); } }
    for (const [k, o] of Object.entries(TABU)) for (const i in o) { ok(CALL[k] && ALL.includes(i), 'TABU ' + k); pair(o[i], 'TABU ' + k); } for (const i in RASH) { ok(ALL.includes(i), 'RASH ' + i); pair(RASH[i], 'RASH ' + i); }
    for (const [k, s] of Object.entries(STAR)) { ok(CALL[k] && ALL.includes(s[0]) && !HACK[k] && !TABU[k]?.[s[0]], 'STAR ' + k); pair(s[1], 'STAR ' + k); pair(s[2], 'STAR ' + k); } for (const i of ALL) ok(Object.values(STAR).filter(s => s[0] == i).length > 1, 'too few signature moves: ' + i);
    newGame(0, 8); G.queue = []; const w = { id: 4, k: 'ormar', s: 'work', t: .01, T: 5, go: 3, team: ['todorac'] }; G.calls = [w]; step(.1); ok(w.s == 'ask', 'no signature move'); V = { t: 'ask', id: 4 }; ok(/data-opt="9"/.test(VIEW.ask()) && !/undefined/.test(VIEW.ask()), 'signature move is not offered');
    newGame(0, 8); G.queue = [{ at: 1e9, k: 'koza' }]; G.evt = G.off = 0; G.calls = [{ id: 5, k: 'ormar', s: 'wait', t: 10, T: 28, team: [] }]; G.rash = .1; V = { t: '' }; step(.2); ok(V.t == 'rash' && !/undefined/.test(VIEW.rash()), 'nobody sets off alone'); rashDo('go'); ok(G.calls[0].s == 'go' && G.calls[0].aid == 8, 'setting off alone'); }
  // the pentagon of luck: its green part is as large as the odds, and the ball stops on the right side
  for (let n = 0; n < 120; n++) { const ch = 4 + n % 95, win = n % 2, v = { need: [5, 0, 3, 0, n % 5], f: [n % 9, 2, 1, 4, 2], ch, win }, F = makeFate(v); ok(Math.abs(pentArea(F.q) - ch / 100) < .04, `green area ${ch}: ${pentArea(F.q)}`); const p = F.path.at(-1); ok(inPent(p[0], p[1], F.q) == !!win && inPent(p[0], p[1], [1, 1, 1, 1, 1]), 'ball on the wrong side: ' + ch); ok(!/NaN|undefined/.test(fateSVG({ ...v, fate: F }, 1)), 'pentagon picture'); }
  // the maze: always solvable by the moves the player has, reversed or not, and the bug only costs time
  { for (const lvl of [7, 10]) for (let n = 0; n < 40; n++) { S = fresh(); S.hacks = 1; newGame(0, lvl); V = newHack(call('trafo', n % 3 ? ['todorac'] : ['kvar'])); ok(V.maze && V.key.length == 2, 'no maze'); if (!n) ok(!/undefined|NaN/.test(VIEW.hack()), 'maze text');
      let g = 0; while (!V.end && g++ < 3000) { if (!V.mv.length) { const to = V.key.find(k => !V.got.includes(k)) ?? V.to, w = mazeWay(V.m, V.at, to)[0], d = [1, 2, 4, 8].find(d => V.at + DV[d][0] + DV[d][1] * MW == w); mazeGo(V.rev > 0 ? opp(d) : d); } mazeStep(.05); } ok(V.ok, 'maze cannot be solved'); } }
  for (const n of [0, 1]) { S = fresh(); S.hacks = n; newGame(0, 7); const c = call('trafo', ['todorac'], { s: 'hack' }); V = newHack(c); ok(!!V.maze == !!n, 'boards do not alternate'); V.end = .5; V.ok = n; hackTick(.3); ok(V.t == 'hack', 'board closes too soon'); hackTick(.3); ok(c.s == 'done' && c.bonus > 13 && S.hacks == n + 1, 'a solved board brings nothing: ' + n); }
  // training: two hits of three count, at most twice a shift
  { S = fresh(); S.lv = 9; newGame(0, 5); G.queue = [{ at: 1e9, k: 'koza' }]; trainStart('roga'); for (let r = 0; r < 3; r++) { ok(V.st == 'aim' && !/undefined|NaN/.test(VIEW.train()), 'training text'); V.x = r ? V.c : 0; if (!r && V.c - V.w / 2 <= 0) V.x = 1; trainHit(); trainTick(1); } ok(V.st == 'end' && V.ok && S.tr.roga == 1 && G.h.roga.s == 'rest', 'training'); V = { t: '' }; ok(!trainable('roga') && trainable('kvar'), 'training while resting'); G.trn = 2; ok(!trainable('kvar'), 'endless training'); }
  // the crisis night can be lost and won, and pays each star once
  { S = fresh(); S.lv = 9; S.stars[4] = 1; ok(crisisOn(0) && !crisisOn(1), 'crisis levels'); CRISIS.forEach(c => pair(c.n, 'CRISIS')); V = { t: 'nights' }; for (const l of ['sr', 'en']) { S.lang = l; ok(!/undefined|NaN/.test(VIEW.nights()), 'crisis text'); } newGame(3, 0); V = { t: 'bot' }; let n = 0; while (!G.over && n++ < 9000) step(.1); ok(G.city <= 0 && V.t == 'news' && !V.win && !S.cri[0], 'an empty desk survives the crisis'); G.over = 0; G.city = 90; finish(true); ok(S.cri[0] == 3 && crisisOn(1), 'crisis stars'); const v = V; for (const t of ['news', 'end']) { V = { ...v, t }; ok(!/undefined|NaN/.test(VIEW[t]()), 'crisis ' + t); } }
  // achievements: texts, icons, a reachable goal, paid once, and nothing gives the story away
  { ok(new Set(ACH.map(a => a[0])).size == ACH.length && ACH.every(a => GLYPH[a[0]]) && Object.keys(GLYPH).length == ACH.length, 'achievement icons'); for (const a of ACH) { pair(a[1], 'ACH ' + a[0]); pair(a[2], 'ACH ' + a[0]); ok(a[3] > 0 && ACHPAY[a[5]] > 0, 'ACH goal ' + a[0]); }
    const view = () => { let h = ''; for (const l of ['sr', 'en']) for (const tab of ['ach', 'cases', 'more']) { S.lang = l; V = { t: 'album', tab }; h += VIEW.album(); } ok(!/undefined|NaN|null/.test(h), 'album text'); return h; };
    S = fresh(); G = null; popQ = []; ok(!achieve().length, 'achievement on an empty save: ' + S.ach); for (const a of ACH) ok(Number.isFinite(a[4](S)) && a[4](S) < a[3], 'ACH progress ' + a[0]); ok(!/Obrad/.test(ACH.map(achCard).join()), 'achievements name Obrad too early'); view();
    S.stars.fill(3); S.lv = LAST; Object.keys(CALL).forEach(k => S.solved[k] = 1); IDS.forEach(i => { S.pm[i] = 1; S.tal[i] = 0; S.bond[i] = 90; S.h[i].l = 6; }); Object.assign(S, { ace: 1, radio: 5, hacks: 5, jams: 5, cat: 2, dailies: 1, pows: 25, pair: { 'a+b': 15 }, cri: [1, 1, 1], wave: 10, echo: 5, items: Object.keys(ITEM), trin: Object.keys(TRINK), ev: Object.keys(EVT), duos: DUO.map(d => d[0] + d[1]), came: ['roga'], ends: Object.keys(ENDS) }); S.me.l = 6; S.shop.tk = TALKS.length; S.base.garaza = 3; Object.assign(S.flags, { zmaj3: 1, vuk: 1, kvarok: 1, rak3: 1 });
    ok(achieve().length == ACH.length, 'cannot earn: ' + ACH.filter(a => !S.ach.includes(a[0])).map(a => a[0])); ok(!achieve().length && popQ.length == ACH.length, 'earned twice'); view(); const sum = ACH.reduce((a, x) => a + ACHPAY[x[5]], 0); S.coins = 0; ok(claim('prva') == 10 && !claim('prva') && claim('all') == sum - 10 && !claim('all') && S.coins == sum, 'rewards'); view();
    S = fresh(); ok(!claim('prva') && !S.coins, 'reward without earning'); popQ = []; popT = 0; newGame(0, 0); G.queue = []; const c = { id: 1, k: 'koza', s: 'done', t: 9, T: 9, go: 3, team: ['roga'], sure: 100 }; S.stars[0] = 1; G.calls = [c]; V = resolve(c); ok(popQ[0] == 'prva' && G.ach[0] == 'prva', 'not noticed during the shift'); popTick(.1); ok(popQ.length, 'spoils the outcome'); V.seen = 1; popTick(.1); ok(!popQ.length && popT > 0, 'no banner'); popQ = []; popT = 0;
    const o = fresh(); delete o.paid; o.ach = ['prva']; const n = load(o); S = n; ok(unpaid().length == 1, 'old achievements are not paid'); S = fresh(); G = null; V = { t: 'menu' }; }
  // the kiosk: goods, icons and lines exist, every purchase does what it says, talks lead to the key
  { const goods = Object.keys(ITEM).concat(Object.keys(CHARM)); for (const k of goods) { const a = ITEM[k] || CHARM[k]; pair(a[0], k); pair(a[1], k); ok(GOOD[k], 'no icon: ' + k); ok(!ITEM[k]?.[2] || MAG.g[k], 'no line about ' + k); } ok(goods.length == new Set(goods).size, 'goods share a key');
    for (const k in TRINK) pair(TRINK[k], k); for (const k of ['first', 'lost', 'won', 'x', 're', 'pals', 'charm', 'gift']) pair(MAG[k], 'MAG ' + k); for (const l of [...MAG.h, ...MAG.b, ...Object.values(MAG.s), ...Object.values(MAG.g)]) pair(l, 'MAG'); for (const t of TALKS) { pair(t[0], 'talk'); ok(t.length == 3, 'talk answers'); t.slice(1).forEach(a => { pair(a[0], 'talk'); pair(a[1], 'talk'); ok(a[2] > 0, 'talk trust'); }); }
    const open = (coins = 999) => { G = null; prev = []; S.stars[0] = 1; S.coins = coins; V = { t: 'menu' }; ACT.shop(); for (const l of ['sr', 'en']) { S.lang = l; ok(!/undefined|NaN|null/.test(VIEW.shop()), 'kiosk text'); } };
    S = fresh(); ok(!shopOn() && !/data-a="shop"/.test(VIEW.menu()), 'kiosk open too early'); open(); ok(V.line == MAG.first && S.shop.it.length == 3 && S.shop.it.filter(k => ITEM[k]).length == 2, 'first visit'); ok(/data-a="shop"/.test(VIEW.menu()), 'kiosk not in the menu');
    const [a, b, c] = S.shop.it; shopDo(a); ok(S.items.join() == a && S.coins == 999 - ITEM[a][2] && S.shop.sold.join() == a, 'gear not bought'); shopDo(a); ok(S.items.length == 1, 'bought twice'); shopDo(c); ok(S.night.join() == c && S.shop.rel == 1, 'trifle not bought'); shopDo('zz'); shopDo('kljuc'); ok(S.items.length == 1, 'bought what is not for sale');
    const cash = S.coins; shopDo('re'); ok(S.coins == cash - REROLL && S.shop.it.length == 3 && !S.shop.it.includes(b) && !S.shop.it.includes(a), 'new goods'); shopDo('re'); ok(S.coins == cash - REROLL, 'new goods twice'); S.coins = 3; const d = S.shop.it[0]; shopDo(d); ok(S.coins == 3 && !S.items.includes(d) && V.line == MAG.x, 'bought without coins');
    S.shop.last = a; newNight(true); open(); ok(V.line == MAG.g[a] && !S.shop.sold.length && !S.shop.re, 'she forgot what was bought: ' + a);
    for (let r = .02; r < 1; r += .04) { S = fresh(); const w = S.coins; for (const l of [0, 1]) { const u = unwrap(r); pair(u.line, 'surprise'); pair(u.n, 'surprise'); ok(GOOD[u.got], 'surprise icon'); } ok(S.coins > w || S.items.length || S.trin.length || S.night.length, 'empty surprise'); ok(!S.items.includes('kljuc') && new Set(S.items).size == S.items.length && new Set(S.trin).size == S.trin.length, 'surprise repeats'); }
    S = fresh(); S.items = Object.keys(ITEM); S.trin = Object.keys(TRINK); S.night = Object.keys(CHARM); for (let r = 0; r < 1; r += .1) { const w = S.coins; unwrap(r); ok(S.coins > w, 'nothing left to find'); } S.night = []; open(); ok(S.shop.it.length == 3 && S.shop.it.every(k => CHARM[k]), 'goods run out');
    S = fresh(); open(); shopDo('surp'); ok(S.shop.sur && S.coins != 999, 'surprise'); const was = JSON.stringify(S); shopDo('surp'); ok(JSON.stringify(S.items) == JSON.stringify(JSON.parse(was).items) && S.coins == JSON.parse(was).coins, 'surprise twice');
    for (const j of [0, 1]) { S = fresh(); for (let n = 0; n < TALKS.length; n++) { open(0); shopDo('talk'); ok(V.ask, 'no talk'); VIEW.shop(); shopDo('a' + j); ok(S.shop.tk == n + 1 && !V.ask, 'talk stuck'); if (V.then) { VIEW.shop(); shopDo('then'); ok(V.line == MAG.pals, 'friends'); } shopDo('talk'); ok(!V.ask, 'two talks a night'); newNight(true); } ok(S.items.join() == 'kljuc' && price('pajser') == 54, 'no key at the end'); open(0); shopDo('talk'); ok(!V.ask, 'talk after the last one'); }
    const M = k => { S = fresh(); S.night = k ? [k] : []; newGame(0, 3); return { ...G.mods, mood0: G.h.roga.mood, shield: G.shield }; }, m0 = M(); for (const k in CHARM) { const m = M(k); ok(JSON.stringify(m) != JSON.stringify(m0), 'trifle does nothing: ' + k); ok(S.night.length == 1, 'trifle spent too early'); finish(true); ok(!S.night.length && S.shop.n == 1, 'trifle not spent: ' + k); } S = fresh(); S.night = ['list']; newGame(2, 0); ok(!G.mods.luck, 'trifle in the daily shift'); finish(true); ok(S.night.length == 1, 'daily shift spends trifles');
    const E = (k, f) => [0, 1].map(x => { S = fresh(); if (x) S.eq.roga = k; newGame(0, 3); G.queue = []; return f({ id: 1, k: 'duh', s: 'wait', t: 9, T: 9, go: 3, team: ['roga'], sure: 100 }); }); let q = E('sat', c => (dispatch(c, ['roga']), c.go)); ok(Math.abs(q[1] / q[0] - .75) < .01, 'watch'); q = E('naus', c => (dispatch(c, ['roga']), G.h.roga.mood)); ok(q[1] > q[0], 'earring'); q = E('nova', c => (G.calls = [c], resolve(c), G.coins)); ok(q[1] == q[0] + 5, 'wallet'); q = E('kljuc', risk); ok(q[1] == q[0] + 20, 'key');
    const o = fresh(); delete o.shop; delete o.night; delete o.trin; o.items = ['pajser']; const n = load(o); ok(n.shop.rel === 0 && n.night.length == 0 && n.items[0] == 'pajser', 'old save without the kiosk'); S = fresh(); G = null; V = { t: 'menu' }; prev = []; }
  // vibration: right calls to the app plugin, silent when switched off
  { const got = [], C = { isNativePlatform: () => true, isPluginAvailable: () => true, nativePromise: (...a) => (got.push(a), Promise.resolve()) }, hid = document.hidden; window.Capacitor = C; document.hidden = false; S = fresh();
    for (const x in BUZZ) { const n = got.length; buzz(x); ok(got.length == n + 1 && got[n][0] == 'Haptics', 'no vibration: ' + x); BUZZ[x][0].forEach(([t, m, k]) => ok(t < 200 && ({ impact: 'LIGHT MEDIUM HEAVY', notification: 'SUCCESS WARNING ERROR' })[m].split(' ').includes(k), 'bad vibration: ' + x)); }
    ok(/data-a="buzz"/.test(VIEW.set()), 'no vibration switch'); S.nobuzz = true; const n = got.length; buzz('ring'); ok(got.length == n, 'vibrates when off'); delete window.Capacitor; document.hidden = hid; S = fresh(); ok(!/data-a="buzz"/.test(VIEW.set()), 'vibration switch without vibration'); }
  // showdown music: every foe has a theme of its own, whole bars, safe tones, faster as the foe weakens
  ok(Object.keys(FOE).every(k => THEME[k]) && new Set(Object.values(THEME).map(t => t.m.join())).size == Object.keys(FOE).length, 'foes without their own music');
  for (const k in THEME) { const T = THEME[k]; ok(T.m.length % T.d.length == 0 && (T.m.length % T.b.length == 0 || T.b.length % T.m.length == 0), 'uneven bars: ' + k); ok([...T.b, ...T.m].every(x => x == null || Number.isInteger(x)) && T.d.every(x => x == null || 'kshto'.includes(x)), 'bad note: ' + k);
    for (const r of [0, 1, 2]) for (let n = 0; n < 96; n++) { const q = duelStep(k, n, r * 2, r, 3); ok(q.e > .08 && q.l.every(x => typeof x == 'string' || x[0] > 45 && x[0] < 3000 && x[1] > 0 && x[2] > 0 && x[2] < .1), 'bad tone: ' + k); } ok(duelStep(k, 0, 6, 2).e < duelStep(k, 0, 0, 2).e * .8, 'music does not speed up: ' + k); }
  // the guided first call: every step appears in order, time stands still, nothing else rings
  for (const lang of ['sr', 'en']) for (const good of [1, 0]) { S = fresh(); S.lang = lang; for (const x of SCN) S.scn[x.id] = [0, 0]; start(0, 0); ok(G.tut, 'no intro'); begin(); const saw = []; let n = 0;
    while (G.tut && n++ < 4000) { const g = guide(), k = g?.k; if (k && saw.at(-1) != k) saw.push(k); if (g) ok(g.x && !/undefined|null/.test(g.x), 'intro text ' + k); ok(G.calls.length < 2, 'second call during the intro');
      if (k == 'pin' || k == 'done') { openPin(1); if (V.t == 'res') { ok(!good || V.win, 'good first call fails'); V.seen = 1; } } else if (k == 'pick') pick(good ? g.q.match(/"(.+)"/)[1] : G.team.find(i => !g.q.includes(i))); else if (k == 'swap' || k == 'send') { dispatch(G.calls[0], sel); close(); } else if (k == 'res') close(); else if (g?.ok) ACT.tutok(); if (!guide()?.stop) step(.05); }
    ok(saw.join() == `pin,read,pick,${good ? 'send' : 'swap'},go,done,res,trust,team`, 'intro steps: ' + saw); ok(S.tut == 1 && G.trust >= 4 && G.queue.length == LEVEL[0].list.length - 1, 'intro end'); for (let i = 0; i < 400 && G.calls.length < 1; i++) step(.05); ok(G.calls.length, 'phone stays quiet after the intro'); }
  S = fresh(); for (const x of SCN) S.scn[x.id] = [0, 0]; S.tut = 1; start(0, 0); ok(!G.tut, 'intro repeats'); for (const k in TIP) pair(TIP[k], 'tip ' + k);
  { const o = fresh(); delete o.tut; delete o.tips; o.stars[0] = 2; const n = load(o); ok(n.tut && n.tips.ask, 'intro for an old player'); delete o.stars; ok(!load(o).tut, 'no intro for a new player'); }
  // Obrad speaks for himself: on the last line, once, and at the end
  pair(PLEA, 'plea'); for (const k in NPC) pair(NPC[k], k); S = fresh(); newGame(0, LAST); G.queue = []; V = { t: '' }; G.calls = [{ id: 1, k: 'obrad3', s: 'wait', t: 30, T: 30, team: [] }]; openPin(1); ok(V.t == 'plea', 'Obrad is silent'); VIEW.plea(); openPin(1); ok(V.t == 'call', 'plea does not lead to the call'); close(); openPin(1); ok(V.t == 'call', 'plea repeats'); close();
  ok(LEVEL.every((l, i) => NPC[l.out[0]] || HERO[l.out[0]]), 'unknown closing speaker'); ok(LEVEL.slice(0, 10).every(l => !/Obrad/.test(JSON.stringify([l.intro, l.out]))), 'Obrad named too early');
  // scenes: texts, known people and places, and every answer plays through to the next shift
  ok(new Set(SCN.map(s => s.id)).size == SCN.length, 'scene ids repeat');
  for (const s of SCN) { const m = 'scene ' + s.id, line = (l, w) => { ok(NPC[l[0]] || HERO[l[0]], m + ': unknown speaker'); pair(l.slice(1, 3), m + w); }; pair(s.n, m); ok(s.loc == 'hq' || LOC[s.loc], m + ': unknown place'); ok(!s.s[0].w && !s.s[0][3], m + ': must open with a plain line');
    for (const c of s.s) if (!c.w) line(c, ' line'); else { line(c.w, ' question'); ok(c.o.length == 3, m + ': three answers'); c.o.forEach(o => { pair(o[0], m + ' answer'); line(o[2], ' reply'); }); line(c.s[1], ' silence'); for (const d of [c.s[0], ...c.o.map(o => o[1])]) for (const i in d) ok(HERO[i], m + ': trust for unknown ' + i); }
    for (const j of [-1, 0, 1, 2]) { S = fresh(); S.flags.vuk = 1; S.stars.fill(1); S.lv = LAST; S.van = IDS.slice(0, 5); for (const x of SCN) if (x != s) S.scn[x.id] = [j, j]; start(0, s.at + 1); ok(V.t == 'scn' && V.id == s.id, m + ' does not start'); let n = 0; while (V.t == 'scn' && n++ < 40) { VIEW.scn(); if (stepOf().w && !V.rep) answer(j); else sceneNext(); } if (s.at >= SEA) { ok(V.t == 'van', m + ' does not lead to the van'); VIEW.van(); ACT.drive(); }
      ok(G && G.lvl == s.at + 1 && V.t == 'say', m + ' does not lead to the shift'); ok(S.scn[s.id].length == s.s.filter(c => c.w).length, m + ': answers not kept'); ok(IDS.every(i => bond(i) >= 0 && bond(i) <= 100), m + ': trust out of range'); ok(!pending(s.at + 1), m + ' plays twice'); } }
  { const o = fresh(); delete o.scn; delete o.bond; const n = load(o); ok(n.scn && n.bond.todorac == 50, 'old save has no trust'); }
  // rewiring: every board can be solved, never starts solved or with an alarm on, and all outcomes let the team go on
  for (const k in HACK) { ok(CALL[k] && !CALL[k].ch, 'HACK call ' + k); pair(HACK[k], 'HACK ' + k);
    for (const [lvl, team] of [[6, ['roga']], [6, ['kvar', 'mrak']], [12, ['ajvar', 'todorac']], [12, ['kvar', 'ajvar']]]) for (let n = 0; n < 40; n++) { S = fresh(); newGame(0, lvl); G.queue = []; const c = { id: 1, k, s: 'work', t: 0, T: 5, go: 3, team }; G.calls = [c]; step(.01); ok(c.s == 'hack', k + ' has no wiring'); openPin(1); VIEW.hack(); const m = k + ' board';
      ok(!V.ok && !V.b.some(p => p.a && p.on), m + ' bad start'); ok(V.b.filter(p => p.lock).length == (team.includes('kvar') ? 2 : 0), m + ' help'); ok(!team.includes('mrak') || !V.b.some(p => p.a), m + ' alarms'); ok(V.b.every(p => !(p.path && p.a)), m + ' alarm on the path'); ok(V.b.length == HW * (lvl < 7 ? 3 : 4), m + ' size');
      if (n % 4 == 0) { hackTick(99); ok(c.s == 'done' && !c.bonus && V.t == '', m + ' timeout'); } else { V.b.forEach((p, i) => { while (p.path && !p.lock && p.r % 4 && !V.end) hackTurn(i); }); ok(V.ok && V.end, m + ' cannot be solved'); hackTick(2); ok(c.s == 'done' && c.bonus >= 14 && c.bonus <= 22 && S.hacks == 1, m + ' reward'); }
      resolve(c); } }
  { S = fresh(); newGame(0, 4); G.queue = []; const c = { id: 1, k: 'trafo', s: 'work', t: 0, T: 5, go: 3, team: ['roga'] }; G.calls = [c]; for (let n = 0; n < 400 && c.s != 'done'; n++) step(.1); ok(c.s == 'done', 'wiring left alone gets stuck'); }
  // trouble in the field: texts, and what every choice does
  for (const i of ALL) { ok(JAM[i]?.length == 2, 'JAM ' + i); pair(BACK[i], 'BACK ' + i); JAM[i].forEach((m, j) => { for (const k of 'xrwl') pair(m[k], `JAM ${i} ${j} ${k}`); ok(m.k >= 0 && m.k < 5 && m.n > 0, 'JAM stat ' + i);
    for (const x of ['help', 'risk', 'back', 'none']) { S = fresh(); S.flags.vuk = 1; newGame(0, SEAIDS.includes(i) ? SEAEND : 11); G.queue = []; const h = G.team.find(k => k != i), c = { id: 1, k: 'koza', s: 'jam', t: 9, T: 12, go: 3, team: [i], jam: { i, j } }; G.calls = [c]; hero(i, 'out', 99); V = { t: 'jam', id: 1, loc: 'pijaca' }; VIEW.jam();
      if (x == 'none') { c.t = .01; step(.1); ok(V.t == '' && c.s == 'done' && c.bonus == -10, 'jam silence ' + i); }
      else if (x == 'help') { jamPick('help'); VIEW.jam(); jamPick(h); VIEW.jam(); close(); ok(c.s == 'help' && G.h[h].s == 'out', 'jam help ' + i); for (let n = 0; n < 99 && c.s == 'help'; n++) step(.1); ok(c.s == 'done' && c.team.length == 2 && c.bonus == 6, 'help does not arrive ' + i); }
      else { jamPick(x); VIEW.jam(); if (x == 'back') { ok(!G.calls.length && G.queue[0].k == 'koza' && G.h[i].s == 'back' && G.bad == 0, 'jam back ' + i); for (let n = 0; n < 200 && !G.calls.length; n++) step(.1); ok(G.calls[0]?.jam == -1 && !jamable(G.calls[0]), 'call does not return ' + i); } else ok(c.s == 'done' && [15, -20].includes(c.bonus), 'jam risk ' + i); }
      if (x != 'back') { resolve(c); ok(G.team.every(k => G.h[k].s != 'out'), 'left in the field ' + i + x); } } }); }
  // departures: texts, and every choice leads to the shift with the right team
  for (const i of IDS) { const p = PART[i], m = 'PART ' + i; ok(p, m); for (const k of i == 'kvar' ? ['cut', 'bye', 'back'] : ['quit', 'stay', 'bye', 'cut', 'back']) pair(p[k], m + ' ' + k); ok(p.fate.length == 2, m + ' fate'); p.fate.forEach(f => pair(f, m + ' fate')); }
  const at = l => { S = fresh(); S.flags.vuk = 1; S.coins = 100; S.lv = l; for (let n = 0; n < l; n++) S.stars[n] = 1; for (const x of SCN) S.scn[x.id] = [0, 0]; };
  const go = (...a) => { for (const x of a) { VIEW.part(); partDo(x); } ok(V.st == 'end', 'departure does not end: ' + a); VIEW.part(); partDo('go'); };
  for (const i of IDS.filter(i => i != 'kvar')) for (const x of ['sorry', 'pay', 'let']) { at(8); S.bond[i] = 20; start(0, 8); ok(V.t == 'part' && V.id == i, i + ' does not offer to quit'); go(x); ok(V.t == 'say' && G.team.includes(i) == (x == 'pay'), `quit ${i} ${x}: wrong team`); ok(!!S.gone[i] == (x == 'let'), `quit ${i} ${x}`); newGame(0, 9); ok(G.team.includes(i) == (x != 'let'), `quit ${i} ${x}: wrong team next shift`); newGame(1, 0); ok(G.team.includes(i) == (x != 'let'), i + ' in endless'); newGame(2, 0); ok(G.team.length == 6, 'daily team changed'); }
  at(8); S.coins = 0; S.bond.roga = 20; start(0, 8); partDo('pay'); ok(V.st == 'ask' && S.coins == 0, 'raise without coins');
  at(3); S.bond.roga = 5; start(0, 3); ok(V.t == 'say', 'quits too early');
  at(8); S.lv = 9; S.bond.roga = 20; start(0, 8); ok(V.t == 'say', 'quits on a replay');
  for (const i of IDS) { at(CUTAT); start(0, CUTAT); ok(V.k == 'cut', 'no council letter'); go('pick', 'undo', 'pick', i, 'pick', i, 'yes'); ok(S.gone[i] == CUTAT && !G.team.includes(i) && G.trust == 5 && S.coins == 250, 'cut ' + i);
    at(LAST); S.gone[i] = CUTAT; start(0, LAST); ok(V.k == 'back', 'nobody to call back'); go(i); ok(!S.gone[i] && G.team.includes(i) && S.came[0] == i, 'back ' + i); }
  at(CUTAT); start(0, CUTAT); go('sign'); ok(!gone().length && G.trust == 4 && S.bond.roga == 56, 'signature');
  at(LAST); S.gone.roga = 8; start(0, LAST); go('none'); ok(!G.team.includes('roga'), 'none');
  // endings: all four can be reached, and each one plays to the last page
  for (const k in ENDS) { pair(ENDS[k].n, k); ENDS[k].x.forEach(x => pair(x, k)); at(LAST); S.stars[LAST] = 1; const b = { zajedno: 65, tisina: 40 }[k] || 50; for (const i of IDS) S.bond[i] = b; S.loy = b;
    if (k != 'zajedno') { finale(); finDo('share'); ok(V.st == 'ask', 'shared without trust'); } finale(); VIEW.fin(); finDo({ zajedno: 'share', stolica: 'chair' }[k] || 'close'); ok(S.end == k, 'ending ' + k + ' became ' + S.end); let n = 0; while (V.st == 'txt' && n++ < 9) { VIEW.fin(); finDo('next'); } VIEW.fin(); ok(V.st == 'fate', 'ending stops: ' + k); VIEW.album(); VIEW.menu(); }
  // chapter three: a town of its own, opened by chapter one, five seats in the van, the old story untouched
  { const open = n => { S = fresh(); S.flags.vuk = 1; S.lv = 10; for (let i = 0; i < 10; i++) S.stars[i] = 1; for (let i = 0; i < n; i++) S.stars[SEA + i] = 1; for (const x of SCN) S.scn[x.id] = [0, 0]; }, go = l => { start(0, l); ok(V.t == 'van', 'no van'); for (const g of ['sr', 'en']) { S.lang = g; ok(!/undefined|NaN/.test(VIEW.van()), 'van text'); } };
    S = fresh(); S.lv = 9; ok(!unlocked(SEA) && !seaNext() && !/more<|the sea/.test(VIEW.menu()), 'sea opens too early'); open(0); ok(unlocked(SEA) && !unlocked(SEA + 1) && seaNext() == SEA, 'sea does not open'); for (const g of ['sr', 'en']) { S.lang = g; ok(VIEW.menu().includes(`data-lv="${SEA}"`) && !/undefined|NaN/.test(VIEW.menu() + VIEW.shifts() + VIEW.help()), 'sea menu'); }
    ok(LAST == SEA - 1 && LEVEL.length == SEAEND + 1 && IDS.length == 10 && ALL.length == 13, 'chapters');
    for (let l = SEA; l <= SEAEND; l++) { const L = LEVEL[l]; ok(L.list.every(atSea), 'inland call at sea ' + l); ok(L.list.slice(0, 2).every(k => !bed(CALL[k].loc)), 'sea floor call before the tide is out ' + l); [...L.intro, L.out].forEach(x => { ok(NPC[x[0]] || HERO[x[0]], 'speaker ' + l); pair(x.slice(1, 3), 'shift ' + l); }); if (L.dec) { pair(L.dec.q, 'dec'); L.dec.o.forEach(o => { pair(o[0], 'dec'); pair(o[1], 'dec'); }); } }
    LEVEL.slice(0, SEA).forEach((L, l) => ok((typeof L.list == 'function' ? L.list({ vuk: 1 }) : L.list).every(k => !atSea(k)), 'sea call inland ' + l)); for (let n = 0; n < 40; n++) { newGame(1 + n % 2, 0); ok(!G.queue.some(q => atSea(q.k)) && !G.team.some(i => SEAIDS.includes(i)), 'sea in the wrong mode'); }
    for (const [l, n] of [[SEA, 1], [SEA + 1, 2], [SEA + 2, 3]]) { open(l - SEA); go(l); const c = crew(); V.sel = []; for (const i of c.slice(3, 9)) seat(i); ok(V.sel.length == SEATS && !V.sel.includes(c[3]), 'seats'); const t = [...V.sel]; ACT.drive(); ok(V.t == 'say' && G.team.join() == [...t, ...SEAIDS.slice(0, n)].join() && S.sea == n && mine().length == 10 + n, 'sea team ' + G.team); for (const g of ['sr', 'en']) { S.lang = g; V = { t: 'team' }; ok(!/undefined|NaN/.test(VIEW.team()), 'sea team text'); for (const i of SEAIDS.slice(0, n)) { V = { t: 'hero', id: i }; ok(!/undefined|NaN/.test(VIEW.hero()), 'hero text ' + i); } } }
    open(2); S.gone = { roga: 5, mrak: 5, kvar: 5, moruna: 5, ajvar: 5, todorac: 5, promaja: 5 }; go(SEA + 2); ok(V.sel.length == 3, 'small crew'); ACT.drive(); ok(G.team.length == 6, 'small crew at sea');
    open(0); go(SEA); ACT.drive(); G.t = 1; G.trust = 5; G.ok = 9; finish(true); ok(S.lv == 10 && S.stars[SEA] == 3 && unlocked(SEA + 1), 'sea shift moves the old story'); for (const g of ['sr', 'en']) { S.lang = g; ok(/data-a="nextlv"/.test(VIEW.end()), 'no next sea shift'); }
    for (const [j, k] of [[1, 'olupina'], [2, 'setac'], [0, 'setac']]) { open(4); go(SEAEND); ACT.drive(); G.queue = []; S.flags.rak3 = 1; S.flags.rak = j; finish(true); ok(/data-a="dawn"/.test(VIEW.end()), 'no end of the chapter'); ACT.dawn(); let n = 0; while (V.st != 'fate' && n++ < 9) { ok(V.k == k, 'wrong dawn ' + V.k); ok(!/undefined/.test(VIEW.dawn()), 'dawn text'); typing = null; ACT.dawnext(); } ok(V.st == 'fate' && !/undefined/.test(VIEW.dawn()), 'dawn stops'); } for (const k in DAWN) { pair(DAWN[k].n, k); DAWN[k].x.forEach(x => pair(x, k)); }
    open(4); go(SEAEND); ACT.drive(); G.queue = []; finish(true); ok(!/data-a="dawn"/.test(VIEW.end()), 'the crab went home by himself');
    // powers, flaws, talents and master powers of the locals
    const F = (f, x = {}) => { open(4); Object.assign(S, x.s || {}); for (const i in x.l || {}) S.h[i].l = x.l[i]; S.van = ['todorac', 'promaja', 'roga', 'ajvar', 'mrak']; newGame(0, x.w ? SEA + 2 : SEAEND - 1); G.queue = []; G.t = G.dur * (x.t ?? .3); return f(); }, C = (k, team, x = {}) => { const c = { id: 1, k, s: 'done', t: 9, T: 9, go: 10, team, ...x }; G.calls = [c]; return c; }, odds = (k, t) => () => chance(C(k, t), t);
    const D = (m, a, b, f) => ok(f(a, b), `${m}: ${a} ${b}`), S2 = { h: null };
    D('osma rests', F(() => restT('osma')), F(() => restT('roga')), (a, b) => Math.abs(a / b - .5) < .01); D('osma up', F(() => restT('osma'), { s: { pm: { osma: 1 } } }), F(() => restT('roga')), (a, b) => Math.abs(a / b - .3) < .01);
    F(() => { resolve(C('galeb', ['osma', 'roga'], { sure: 0 })); ok(G.h.roga.daze, 'no ink'); }); F(() => { resolve(C('galeb', ['osma', 'roga'], { sure: 0 })); ok(!G.h.roga.daze, 'ink after the mission'); }, { s: { pm: { osma: 1 } } });
    D('osma talent', F(odds('zvonik', ['osma'])), F(odds('zvonik', ['osma']), { s: { tal: { osma: 0 } } }), (a, b) => b == Math.min(98, a + 12)); D('hug', F(() => (G.h.osma.mood = 20, resolve(C('galeb', ['osma'], { sure: 100 })), G.h.osma.mood)), F(() => (G.h.osma.mood = 20, resolve(C('galeb', ['osma'], { sure: 100 })), G.h.osma.mood), { s: { tal: { osma: 1 } } }), (a, b) => b > a + 15); D('osma master', F(() => G.mods.wait), F(() => G.mods.wait, { l: { osma: 5 } }), (a, b) => Math.abs(b - a - .1) < .01);
    D('dubina below', F(() => force(['dubina'], 'riva')[0]), F(() => force(['dubina'], 'sidra')[0]), (a, b) => b == a + 2); D('dubina up', F(() => force(['dubina'], 'riva')[0]), F(() => force(['dubina'], 'sidra')[0], { s: { pm: { dubina: 1 } } }), (a, b) => b == a + 3); D('dubina master', F(() => force(['roga'], 'jama')[0]), F(() => force(['roga'], 'jama')[0], { l: { dubina: 5 } }), (a, b) => b == a + 1);
    D('dubina is late', F(() => (resolve(C('galeb', ['roga'], { sure: 100 })), G.h.roga.T)), F(() => (resolve(C('galeb', ['roga', 'dubina'], { sure: 100 })), G.h.roga.T)), (a, b) => Math.abs(b / a - 1.4) < .01); D('tide', F(odds('tragovi', ['osma'])), F(odds('tragovi', ['osma']), { t: .9 }), (a, b) => b < a); D('tide on land', F(odds('zvonik', ['osma'])), F(odds('zvonik', ['osma']), { t: .9 }), (a, b) => b == a); D('knows the tide', F(odds('sidro', ['dubina'])), F(odds('sidro', ['dubina']), { t: .9, s: { tal: { dubina: 0 } } }), (a, b) => b == a + 10); D('seen bigger', F(odds('rak1', ['dubina'])), F(odds('rak1', ['dubina']), { s: { tal: { dubina: 1 } } }), (a, b) => b == a + 12);
    D('soljana', F(() => traits(C('ronilac', ['roga']), ['roga']).length), F(() => traits(C('ronilac', ['soljana']), ['soljana']).find(x => x.v == 12) ? 1 : 0), (a, b) => b == 1); D('dry night', F(odds('kipovi', ['soljana'])), F(odds('kipovi', ['soljana']), { t: .6, s: { tal: { soljana: 1 } } }), (a, b) => b == a + 12); D('melts', F(() => (resolve(C('galeb', ['soljana'], { sure: 100 })), restT('soljana'))), F(() => (resolve(C('sanduce', ['soljana'], { sure: 100 })), restT('soljana'))), (a, b) => b == a * 2);
    for (let n = 0; n < 20; n++) F(() => { resolve(C('galeb', ['soljana'], { sure: 0 })); ok(!G.h.soljana.hurt, 'white line'); }, { s: { tal: { soljana: 0 } } }); const m = x => () => (dispatch(C('galeb', ['roga'], { s: 'wait' }), ['roga']), G.h.roga.mood); D('pillar', F(m()), F(m(), { l: { soljana: 5 } }), (a, b) => b > a); D('scirocco', F(m()), F(m(), { w: 1 }), (a, b) => b < a);
    { const o = fresh(); delete o.van; delete o.sea; for (const i of SEAIDS) { delete o.h[i]; delete o.bond[i]; } o.stars = Array(15).fill(2); o.lv = 14; const n = load(o); ok(n.lv == 14 && n.stars.length == LEVEL.length && n.stars[14] == 2 && !n.stars[SEA] && n.h.osma.st.length == 5 && n.bond.osma == 50 && n.sea === 0, 'old save without the sea'); } }
  S = fresh(); G = null; V = { t: 'menu' };
  // an old save, from before talents and chapter two
  const old = fresh(); delete old.tal; delete old.ev; delete old.cat; delete old.echo; old.stars = Array(10).fill(3); old.lv = 9; const s = load(old);
  ok(s.lv == 10 && s.stars.length == LEVEL.length && s.tal && s.ev && s.cat === 0 && s.echo === 0, 'old save does not load');
  // master portraits: only from level 5, only where the picture exists, never in the daily shift
  /* poze: bez slike ostaje osnovna, umor se vidi samo dok traje, moć se javlja jednom u smeni */
  ok(Object.values(POSE).flat().every(i => ALL.includes(i)), 'pose for nobody');
  { const keep = POSE.low; POSE.low = ['roga']; S = fresh(); newGame(0, 0); const p = i => pose(i, worn(i));
    ok(p('roga') == 'roga-full', 'tired pose on a fresh hero'); hero('roga', 'rest', 9); ok(p('roga') == 'roga-low', 'no tired pose at rest');
    hero('roga', 'ready', 0); G.h.roga.hurt = 5; ok(p('roga') == 'roga-low', 'no tired pose when hurt'); POSE.low = keep; ok(pose('nona', 'talk') == 'nona-full', 'missing pose has no fallback');
    const l = v => { S.h.todorac.l = v; newGame(0, 0); power('todorac'); power('todorac'); return cutQ.length; };
    ok(l(MLVL - 1) == 0 && l(MLVL) == 1, 'power shown at the wrong level or twice'); newGame(2, 0); power('todorac'); ok(!cutQ.length, 'power shown in the daily shift'); }
  // voices: everyone who speaks has one, and no two sound the same
  for (const i of [...ALL, ...Object.keys(NPC)]) ok(VOICE[i], 'no voice: ' + i); ok(new Set(Object.values(VOICE).map(v => [v.f, v.o, v.fx, v.n].join())).size == Object.keys(VOICE).length, 'two people share a voice');
  // the base: everyone has two chats and something to say after, once a night each, and trust moves
  { const pair = p => ok(Array.isArray(p) && p.length == 2 && p.every(x => typeof x == 'string' && x), 'chat text');
    for (const i of ALL) { ok(CHAT[i]?.length == 2, 'chats: ' + i); for (const t of CHAT[i] || []) { ok(t.length == 3, 'chat shape ' + i); pair(t[0]); for (const o of t.slice(1)) { pair(o[0]); pair(o[2]); ok(Math.abs(o[1]) <= 6 && o[1], 'chat trust ' + i); } ok(t[1][1] > 0 || t[2][1] > 0, 'no kind answer ' + i); } }
    for (const i of [...ALL, 'radoje']) { ok(IDLE[i]?.length, 'idle: ' + i); IDLE[i]?.forEach(pair); } PURR.forEach(pair);
    G = null; S = fresh(); prev = []; const b = bond('roga'); ok(chatty('roga') && !chatty('radoje'), 'who can chat'); talkTo('roga'); ok(V.q?.length == 2, 'chat has answers'); for (const l of ['sr', 'en']) { S.lang = l; ok(!/undefined|NaN/.test(VIEW.chat() + VIEW.gear() + VIEW.base()), 'base text'); }
    reply(0); ok(bond('roga') == b + CHAT.roga[0][1][1] && !chatty('roga') && !V.q, 'chat answer'); reply(0); ok(S.chat.k.roga == 1, 'answered twice'); talkTo('roga'); ok(!V.q, 'a second chat in one night'); S.chat.who = []; talkTo('roga'); ok(V.l == CHAT.roga[1][0], 'second chat'); reply(1); S.chat.who = []; ok(!chatty('roga'), 'chats never end');
    const o = fresh(); delete o.chat; ok(load(o).chat.who.length == 0, 'old save without chats'); S = fresh(); V = { t: 'menu' }; }
  // the morning paper: every call makes news in both languages, with every outcome
  { for (const a of [NEWS.mast, NEWS.sub, NEWS.price, NEWS.mood, NEWS.win, NEWS.bad, NEWS.miss, NEWS.quiet, NEWS.wx, NEWS.seawx]) a.forEach(p => pair(p, 'NEWS')); [...NEWS.ads, ...NEWS.seaads].forEach(a => pair([a[1], a[2]], 'NEWS ad')); ok(NEWS.mood.length == 6, 'NEWS mood');
    const say = () => { let h = ''; for (const l of ['sr', 'en']) { S.lang = l; h += newsHTML(G.paper); } return h; };
    for (const k in CALL) for (const w of [1, 0, -1]) { S = fresh(); newGame(0, atSea(k) ? SEA + 2 : 9); const t = w < 0 ? [] : G.team.slice(0, CALL[k].n), r = jot(w > 0, k, t, w); r.hurt = t[0]; r.cold = t[1]; r.ace = 1; G.did = { k: 'macka', r: ['Prvo. Drugo.', 'First. Second.'] }; V = {}; G.paper = makePaper(w > 0); const h = say();
      ok(!/undefined|NaN|\bnull\b|\.\.|  /.test(h), 'news text: ' + k + ' ' + (/.{30}(undefined|NaN|null|\.\.|  ).{20}/s.exec(h) || [])[0]); G.paper.lead.head.forEach(x => ok(x && x.length < 110, 'news headline: ' + k + ' ' + x)); }
    S = fresh(); newGame(1, 0); G.paper = makePaper(false); ok(!/undefined/.test(say()), 'empty paper'); newGame(0, 2); G.queue = []; jot(1, 'zmaj1', ['roga']); jot(1, 'zmaj3', ['roga', 'todorac']); jot(0, 'koza', ['promaja']); G.trust = 4; finish(true); ok(V.t == 'news' && S.issue == 1 && G.paper.img == 'zmaj' && G.paper.items.length == 1, 'paper after a shift'); ACT.toend(); ok(V.t == 'end' && V.win, 'no result after the paper'); }
  S = fresh(); G = null; V = { t: 'menu' };
  return { problems, images: ['svraka-full', 'obrad-full', 'radoje-full', 'nona-full', ...ALL.flatMap(i => [i, i + '-full']), ...Object.keys(POSE).flatMap(p => POSE[p].map(i => i + '-' + p)), ...new Set(Object.keys(CALL).map(PIC).filter(Boolean))] };
});
// what every call looks like in 3D: a row of known actions, things and people, and no broken numbers in the shapes
for (const f of ['room', 'deeds', 'desk']) vm.runInContext(readFileSync(at(`js/${f}.js`), 'utf8'), ctx, { filename: f + '.js' });
const shapes = run(() => {
  const bad = [], no = () => {}, m = () => new Float32Array(16), P = (...a) => { if (a.flat(3).some(v => typeof v == 'number' && !Number.isFinite(v))) throw Error('NaN'); return [0, 0, 0]; };
  const K = { hex: h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), mul: m, model: m, M: m, look: () => ({ m: m() }), eyeOf: no, own: f => (f(), new Float32Array(10)), mesh: no, set: no, box: P, cone: P, blob: P, quad: P, disc: P, pan: P, Pt: P, px: P, ring: P, ft: no, shade: no, light: no, ground: () => 0, face: () => 0, site: j => (j.van = [3, 3], [0, 0, 0]), WARM: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], WOOD: [1, 1, 1], STONE: [1, 1, 1], INK: [0, 0, 0] };
  K.room = window.RoomOf(K); const X = K.deeds = window.DeedsOf(K), Y = window.DeskOf(K);
  for (const k in Y.PARTS) try { Y.PARTS[k](); } catch (e) { bad.push('desk part ' + k + ': ' + e.message); }
  for (const k in Y.DRAW) try { Y.DRAW[k](1, .5, q => { if (!Y.PARTS[q]) bad.push('no desk part: ' + q); }, [], m()); } catch (e) { bad.push('desk ' + k + ': ' + e.message); }
  for (const [w, h] of [[390, 844], [375, 667], [844, 390], [1200, 800]]) for (let n = 8; n < 11; n++) { const c = Y.grid(n, w, h, h * .3); if (c.length != n + 1 || c.some(q => q[1] + q[3] / 2 > h + 4 || q[0] - q[2] / 2 < -12 || q[0] + q[2] / 2 > w + 12)) bad.push(`desk does not fit: ${n} on ${w}x${h}`); }
  ROAD.flat().forEach(k => { if (!LOC[k]) bad.push('road through an unknown place: ' + k); });
  for (const id of ALL) if (!K.room.MOVE[K.room.TRADE[id]]) bad.push('no work in the field: ' + id);
  for (const k in CALL) { if (!X.D[k]) { if (!foeOf(k)) bad.push('no 3D scene: ' + k); continue; }
    for (const st of ['wait', 'work', 'done', 'win', 'lose']) try { for (let t = 0; t < 3; t++) if (!X.frame([{ id: k, k, loc: CALL[k].loc, foe: false, st, team: st == 'wait' ? [] : ['roga', 'kvar', 'osma'] }], t, .4, false).length) bad.push('empty 3D scene: ' + k); } catch (e) { bad.push(`3D scene ${k} ${st}: ${e.message}`); } }
  return bad;
});
// saves: the permanent copy is never written before it is read, and the newer copy wins
const saves = await vm.runInContext(`(async () => { const bad = [], K = KEY, mk = (sv, coins) => { const o = fresh(); o.sv = sv; o.coins = coins; return o; };
  for (const [name, local, kept0, want] of [['cleared storage', mk(0, 0), mk(5, 77), 77], ['newer permanent copy', mk(3, 1), mk(5, 77), 77], ['newer local copy', mk(9, 33), mk(5, 77), 33], ['first run', mk(4, 12), null, 12], ['broken copy', mk(4, 12), '{oops', 12]]) {
    const log = []; let store = typeof kept0 == 'string' ? kept0 : kept0 && JSON.stringify(kept0); window.Capacitor = { isNativePlatform: () => true, isPluginAvailable: () => true, nativePromise: async (p, m, a) => { log.push(m); if (m == 'get') return { value: store }; if (m == 'set') store = a.value; } };
    kept = false; G = null; S = local; V = { t: 'x' }; if (name == 'cleared storage') { save(); if (log.length) bad.push('writes before reading'); S.sv = 0; } await restore(); if (S.coins != want) bad.push(name + ': wrong save'); S.coins = 5; save(); await 0; if (JSON.parse(store).coins != 5) bad.push(name + ': not kept'); }
  kept = false; const before = S; window.Capacitor.nativePromise = async () => { throw Error('x') }; await restore(); if (S != before || kept) bad.push('failed read changes the save'); delete window.Capacitor; kept = false; S = fresh(); V = { t: 'menu' }; return bad; })()`, ctx);
problems.push(...saves.map(x => 'saves: ' + x));
problems.push(...shapes);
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
  const spend = () => { for (const i of ALL) while (S.h[i].pts) { S.h[i].pts--; const st = S.h[i].st, order = HERO[i].st.map((v, k) => [v, k]).sort((a, b) => b[0] - a[0]); const k = order.find(x => st[x[1]] < 9)[1]; st[k]++; } };
  const learn = () => { while (meFree() > 0) { const k = [0, 1, 2].filter(k => S.me.sk[k] < 3); S.me.sk[k[Math.random() * k.length | 0]]++; } for (const i of ALL) if (S.h[i].l >= TLVL && S.tal[i] == null) S.tal[i] = Math.random() * 2 | 0; };
  const runCrisis = (l, skill) => run(l, skill, 3), run = (lvl, skill, mode = 0) => {
    newGame(mode, lvl); if (!mode && LEVEL[lvl].dec && !S.decs[lvl]) decide(0); V = { t: 'bot' }; let n = 0;
    while (!G.over && n++ < 60000) {
      step(.1);
      if (G.evt && G.t > G.evt) { G.evt = 0; const k = pickEvt(); if (k && !doEvt(k, Math.random() * 2 | 0)) doEvt(k, 1) || doEvt(k, 0); }
      if (n % 15) continue;
      for (const i of G.team) if (Math.random() < skill * .02 && ready4(i)) { const c = targets(i)[0]; if (i != 'kvar' && usePower(i, c)) used++; }
      for (const c of [...G.calls]) {
        if (c.s == 'jam') { seen++; const h = G.team.filter(can).sort((a, b) => jamHelp(c, b) - jamHelp(c, a))[0], x = Math.random() < skill ? jamRisk(c) > 65 ? 'risk' : h ? 'help' : chance(c, c.team) < 45 ? 'back' : 'risk' : pickR(['risk', 'back', 'none']); jamDo(c, x, h); }
        else if (c.s == 'duel') { c.bonus = 0; for (let r = 0; r < 3; r++) c.bonus += PTS[Math.random() < skill * .4 ? 2 : Math.random() < .25 + skill * .6 ? 1 : 0]; odds.push(chance(c, c.team)); resolve(c); }
        else if (/done|ask|mini|hack/.test(c.s)) resolve(c);
        else if (c.s == 'wait') {
          const free = G.team.filter(can); if (!free.length) continue;
          if (Math.random() < skill) { const b = best(c); if (b[1] && (b[0] > 50 || c.t < 8)) dispatch(c, b[1]); }
          else dispatch(c, shuffle(free).slice(0, CALL[c.k].n));
        }
      }
    }
    const trust = mode ? G.city : G.trust; G = null; clearMap(); return trust;
  };
  const out = [], odds = []; let seen = 0, used = 0;
  for (const skill of [1, .6, .2]) {
    odds.length = 0;
    const rows = LEVEL.map(() => ({ tries: 0, trust: 0 }));
    for (let n = 0; n < 5; n++) { S = fresh(); for (let l = 0; l < LEVEL.length; l++) { let t = 0, r; do { r = run(l, skill); t++; spend(); learn(); } while (r <= 0 && t < 12); rows[l].tries += t / 5; rows[l].trust += r / 5; } }
    out.push({ skill, foes: Math.round(odds.reduce((a, b) => a + b, 0) / odds.length), shifts: rows.map(r => `${r.tries.toFixed(1)} tries / trust ${r.trust.toFixed(1)}`) });
  }
  // the crisis night: hard, but a good desk gets through
  for (const [skill, min] of [[1, .8], [.6, .3], [.2, 0]]) { const r = [0, 0, 0], left = [0, 0, 0]; for (let l = 0; l < 3; l++) for (let n = 0; n < 20; n++) { S = fresh(); S.lv = 10; S.flags.vuk = 1; for (const i of ALL) { S.h[i].l = 4; S.h[i].pts = 3; } spend(); const v = runCrisis(l, skill); if (v > 0) r[l] += .05; left[l] += v / 20; } out.push({ skill: skill + ', crisis night', shifts: r.map((x, l) => `${Math.round(x * 100)}% survived, stability ${Math.round(left[l])}%`) }); if (r[0] < min) out.push({ skill: 'ERROR: crisis too hard for ' + skill, shifts: [] }), run.bad = 1; }
  if (!seen) out.push({ skill: 'ERROR: no trouble in the field', shifts: [] });
  
  // the worst case: three people gone, average player
  const rows = []; for (let n = 0; n < 5; n++) { S = fresh(); S.gone = { todorac: 6, moruna: 8, bezimeni: 11 }; LEVEL.forEach((_, l) => { let t = 0, r; do { r = run(l, .6); t++; spend(); learn(); } while (r <= 0 && t < 12); rows[l] = (rows[l] || 0) + t / 5; }); }
  out.push({ skill: '0.6, three people gone', shifts: rows.map(t => t.toFixed(1) + ' tries') });
  // straight to the sea after chapter one, for each kind of player
  for (const skill of [1, .6, .2]) { const rows = []; for (let n = 0; n < 5; n++) { S = fresh(); LEVEL.forEach((_, l) => { if (l > 9 && l < SEA) return; let t = 0, r; do { r = run(l, skill); t++; spend(); learn(); } while (r <= 0 && t < 12); if (l >= SEA) { rows[l - SEA] ??= [0, 0]; rows[l - SEA][0] += t / 5; rows[l - SEA][1] += r / 5; } }); } out.push({ skill: skill + ', to the sea after shift 10', shifts: rows.map(r => `${r[0].toFixed(1)} tries / trust ${r[1].toFixed(1)}`) }); }
  out.trouble = (seen / 300).toFixed(1); return out;
});
for (const r of result) { console.log(`\nBot skill ${r.skill}${r.foes ? `, odds against major foes ${r.foes}%` : ''}`); r.shifts.forEach((s, i) => console.log(`  shift ${i + 1}: ${s}`)); }
console.log(`\nCalls from the field per shift: ${result.trouble}`);
console.log('\nProblems:', problems.length ? problems : 'none');
process.exit(problems.length ? 1 : 0);
