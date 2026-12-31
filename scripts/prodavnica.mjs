// Slike za prodavnicu: pravi ekrani igre sa naslovom iznad, na oba jezika, za iPhone (1320x2868) i iPad (2064x2752).
// Store pictures: real screens of the game with a caption above, in both languages, for iPhone and iPad.
// Short video (886x1920, 30 frames a second, about 27 s): node scripts/prodavnica.mjs <output folder> video   (needs ffmpeg)
// Run: node scripts/prodavnica.mjs [output folder] [only these shot numbers, e.g. 1,4]   (needs a Chromium headless shell from Playwright)
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync, mkdtempSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { homedir, tmpdir } from 'node:os';
import { join, extname } from 'node:path';
const WWW = new URL('../www/', import.meta.url).pathname.replaceAll('%20', ' '), OUT = process.argv[2] || join(WWW, '../../app-store'), VID = process.argv[3] == 'video', ONLY = process.argv[3]?.split(',').map(Number);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json', '.jpg': 'image/jpeg' };
const mem = {}, srv = createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = p == '/' ? '/index.html' : p; if (mem[f]) { r.writeHead(200, { 'content-type': mem[f][0] }); return r.end(mem[f][1]); } const a = join(WWW, f); if (!a.startsWith(WWW) || !existsSync(a)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[extname(a)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(readFileSync(a)); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const URL0 = `http://127.0.0.1:${srv.address().port}/`;
const PW = join(homedir(), 'Library/Caches/ms-playwright'), dir = readdirSync(PW).filter(d => d.startsWith('chromium_headless_shell')).sort().pop(), bin = join(PW, dir, readdirSync(join(PW, dir)).find(d => d.startsWith('chrome-')), 'chrome-headless-shell');
const wait = ms => new Promise(r => setTimeout(r, ms));
/* jedan pregledač po poslu */
export async function browser() {
  const prof = mkdtempSync(join(tmpdir(), 'odd-')), ch = spawn(bin, ['--disk-cache-size=1', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--mute-audio', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const ws = await new Promise((ok, no) => { let s = ''; ch.stderr.on('data', d => { s += d; const m = s.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); setTimeout(() => no(Error('no browser: ' + s)), 9000); });
  const port = new URL(ws).port, tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type == 'page'), so = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => so.onopen = r);
  let n = 0; const w = new Map, on = {}; so.onmessage = e => { const m = JSON.parse(e.data); if (m.method) on[m.method]?.(m.params); if (m.id) { w.get(m.id)?.(m); w.delete(m.id); } };
  const cmd = (method, params = {}) => new Promise((ok, no) => { const id = ++n; w.set(id, m => m.error ? no(Error(method + ' ' + m.error.message)) : ok(m.result)); so.send(JSON.stringify({ id, method, params })); });
  const run = async x => { const r = await cmd('Runtime.evaluate', { expression: `(async()=>{${x}})()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw Error((r.exceptionDetails.exception?.description || r.exceptionDetails.text).slice(0, 400)); return r.result.value; };
  const size = (width, height, k, mobile = true) => cmd('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: k, mobile });
  return { on, cmd, run, size, shot: async (o = {}) => Buffer.from((await cmd('Page.captureScreenshot', { format: 'png', ...o })).data, 'base64'), close: () => { so.close(); ch.kill('SIGKILL'); for (let i = 0; i < 9; i++) try { rmSync(prof, { recursive: true, force: true, maxRetries: 3 }); break; } catch (e) {} } };
}
export const PREP = l => `devSwap(devFull());S.gift.d=today();giftSeen=today();S.lang='${l}';S.nv=VER;S.run=null;S.tut=1;S.coins=1240;S.issue=57;S.trf=trofs();S.fst=1;for(const x of LESSON)S.tips[x[0]]=1;prev=[{t:'menu'}];applyPref();`;
/* [naslov sr, naslov en, priprema, koliko da sačeka, posle čekanja] */
const SHOTS = [
  [['Noćna centrala za čudne pozive', 'The night desk for strange emergencies'], `newGame(0,7);begin();G.gs=1;G.queue.forEach((q,i)=>q.at=i<4?.2+i*.3:900);`, 6500],
  [['Pročitaj poziv. Izaberi pravi tim.', 'Read the call. Pick the right team.'], `newGame(0,2);begin();G.gs=1;G.queue.forEach((q,i)=>q.at=/^zmaj/.test(q.k)||!i?.2:900);`, 3500, `const c=G.calls.find(c=>/^zmaj/.test(c.k))||G.calls[0];show({t:'call',id:c.id});for(const i of ['todorac','ajvar','promaja'].slice(0,CALL[c.k].n))document.querySelector('#ov [data-pick="'+i+'"]')?.click();`, 2500],
  [['Dvanaest velikih protivnika, svaki sa svojim trikom', 'Twelve major foes, each with a trick'], `newGame(0,DNOTOP-1);begin();G.gs=1;G.queue.forEach(q=>q.at=q.k=='koren2'?.2:900);`, 3500, `const c=G.calls[0];c.team=['todorac','luca','ljiljak'];show(newDuel(c));`, 6000],
  [['Sedamnaest likova sa manama i osećanjima', 'Seventeen heroes, all of them flawed'], `show({t:'team',i:'luca'});`, 6500],
  [['Pričaj sa njima. Sve pamte.', 'Talk to them. They remember.'], `show({t:'base'});`, 3000, `S.chat.k.roga=0;S.chat.who=[];talkTo('roga');`, 6500],
  [['Četiri sveta, od krovova do pećina', 'Four worlds, from rooftops to caves'], `show({t:'shifts',ch:3});`, 6500],
  [['Baza koja živi, i slavi', 'A base that lives, and parties'], `S.fete={f:'koren',k:1,s:1};arNow='dvor';show({t:'base'});`, 6500],
  [['Tvoja noć u jutarnjim novinama', 'Your night in the morning paper'], `newGame(0,3);begin();G.gs=1;G.queue.forEach((q,i)=>q.at=i<5?.1:900);`, 2500, `for(const c of [...G.calls]){c.team=['todorac','vule'];c.s='work';try{resolve(c)}catch(e){}}G.over=1;G.paper=makePaper(true);show({t:'news',win:1,st:3});`, 3500]];
const DEV = { iphone: { css: [440, 956, 3], out: [1320, 2868] }, ipad: { css: [1032, 1376, 2], out: [2064, 2752] } };
const frame = (cap, w, h, pad) => `<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="fonts/fonts.css"><link rel="stylesheet" href="css/game.css"><style>html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:radial-gradient(90% 46% at 50% 0,#2c3f73,#121b30 70%,#0a101e)!important;user-select:auto}h1{position:absolute;left:7%;right:7%;top:0;height:${h * .19}px;margin:0;display:grid;place-items:center;text-align:center;text-wrap:balance;font:700 ${w * .079}px/1.08 var(--slab);color:#ffe3a0}img{position:absolute;left:50%;top:${h * .195}px;width:${pad}px;translate:-50% 0;border-radius:${w * .05}px;box-shadow:0 0 0 ${w * .009}px #d9a441,0 0 0 ${w * .018}px #3a2413,0 30px 90px #000}</style><h1>${cap}</h1><img src="shot.png">`;
async function job(dev, l) {
  const b = await browser(), d = DEV[dev], [w, h, k] = d.css, folder = join(OUT, dev, l); mkdirSync(folder, { recursive: true });
  try {
    await b.cmd('Page.enable');
    for (let i = 0; i < SHOTS.length; i++) {
      if (ONLY && !ONLY.includes(i + 1)) continue; const [cap, a, t, c, t2] = SHOTS[i];
      await b.size(w, h, k); await b.cmd('Page.navigate', { url: URL0 }); for (let j = 0; j < 60; j++) { await wait(300); if (await b.run('return typeof V!="undefined"&&!!V.t&&!document.querySelector("#boot")').catch(() => 0)) break; }
      await b.run(PREP(l) + a); await wait(t); if (c) { await b.run(c); await wait(t2); }
      await b.run(`document.querySelectorAll('.toast,#toast>*').forEach(e=>e.remove())`); mem['/shot-' + dev + l + '.png'] = ['image/png', await b.shot()];
      mem['/f-' + dev + l + '.html'] = ['text/html', frame(cap[l == 'sr' ? 0 : 1], ...d.out, d.out[0] * (dev == 'ipad' ? .8 : .79)).replace('shot.png', 'shot-' + dev + l + '.png')];
      await b.size(...d.out, 1, false); await b.cmd('Page.navigate', { url: URL0 + 'f-' + dev + l + '.html' }); await wait(900); await b.run('await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))');
      writeFileSync(join(folder, `${i + 1}.jpg`), await b.shot({ format: 'jpeg', quality: 92 })); console.log(dev, l, i + 1);
    }
  } finally { b.close(); }
}
/* kratak film: [natpis sr, natpis en, priprema, čekanje pre snimanja, trajanje u ms, usred snimanja] */
const CLIPS = [
  [['Telefon opet zvoni.', 'The phone is ringing again.'], `show({t:'menu'});`, 1500, 3500],
  [['Šta grad noćas muči?', 'What is wrong in town tonight?'], SHOTS[0][1], 2500, 4500],
  [['Pošalji prave ljude. Ili konja.', 'Send the right people. Or the horse.'], SHOTS[1][1], 3000, 5000, SHOTS[1][3]],
  [['Veliki protivnici imaju trikove.', 'Major foes have tricks.'], SHOTS[2][1], 3500, 6000, SHOTS[2][3], 44],
  [['Tim pamti svaku tvoju reč.', 'Your team remembers what you say.'], `show({t:'base'});setTimeout(()=>{S.chat.k.roga=0;S.chat.who=[];talkTo('roga')},1500);`, 5000, 4500, '', 46],
  [['A posle, svi u dvorište.', 'And then, everybody to the yard.'], `S.fete={f:'koren',k:0,s:1};arNow='dvor';show({t:'base'});`, 5500, 5000, `ACT.fete();setTimeout(()=>ACT.fete(),2300);`]];
async function video(l) {
  const b = await browser(), li = l == 'sr' ? 0 : 1, out = join(OUT, 'video', `odd-hours-${l}.mp4`); mkdirSync(join(OUT, 'video'), { recursive: true });
  /* slike idu pravo u ffmpeg, da ne pune disk */
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-vf', 'scale=886:1920,setsar=1', '-c:v', 'libx264', '-preset', 'veryfast', '-profile:v', 'high', '-level', '4.0', '-pix_fmt', 'yuv420p', '-b:v', '10M', '-c:a', 'aac', '-b:a', '256k', '-shortest', out], { stdio: ['pipe', 'inherit', 'inherit'] }), end = new Promise(k => ff.on('close', k)); ff.stdin.on('error', () => {});
  try {
    await b.cmd('Page.enable'); await b.size(443, 960, 2);
    for (const [cap, a, t, ms, mid, low = 13] of CLIPS) {
      await b.cmd('Page.navigate', { url: URL0 }); for (let j = 0; j < 60; j++) { await wait(300); if (await b.run('return typeof V!="undefined"&&!!V.t&&!document.querySelector("#boot")').catch(() => 0)) break; }
      await b.run(PREP(l) + a); await wait(t);
      await b.run(`const d=document.createElement('div');d.textContent=${JSON.stringify(cap[li])};d.style.cssText='position:fixed;z-index:9999;left:50%;translate:-50% 0;bottom:${low}%;width:max-content;max-width:84%;padding:12px 20px;border-radius:14px;background:#0a101ee8;box-shadow:0 0 0 2px #d9a441;color:#ffe3a0;font:700 25px/1.15 var(--slab);text-align:center;text-wrap:balance';document.body.append(d);setTimeout(()=>d.remove(),2600)`);
      const fr = []; b.on['Page.screencastFrame'] = p => { fr.push([p.metadata.timestamp, Buffer.from(p.data, 'base64')]); b.cmd('Page.screencastFrameAck', { sessionId: p.sessionId }); };
      await b.cmd('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: 886, maxHeight: 1920 }); if (mid) setTimeout(() => b.run(mid).catch(e => console.error(String(e))), 1200); await wait(ms); await b.cmd('Page.stopScreencast');
      const t0 = fr[0][0], N = Math.round((fr.at(-1)[0] - t0) * 30); for (let i = 0, k = 0; i < N; i++) { while (fr[k + 1]?.[0] <= t0 + i / 30) k++; if (!ff.stdin.write(fr[k][1])) await Promise.race([new Promise(r => ff.stdin.once('drain', r)), end]); } console.log(l, cap[li], fr.length, 'frames in', (fr.at(-1)[0] - fr[0][0]).toFixed(1), 's');
    }
    ff.stdin.end(); if (await end) throw Error('ffmpeg');
  } finally { ff.stdin.destroy(); b.close(); }
}
if (process.argv[1].endsWith('prodavnica.mjs')) { const R = await Promise.allSettled(VID ? [video('en'), video('sr')] : [job('iphone', 'en'), job('iphone', 'sr'), job('ipad', 'en'), job('ipad', 'sr')]); for (const r of R) if (r.reason) console.error(String(r.reason)); srv.close(); process.exit(R.some(r => r.reason) ? 1 : 0); }
