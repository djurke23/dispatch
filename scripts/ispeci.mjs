// Peče vajane likove u www/models/<id>.bin: igra ih samo učita. Pokreće se posle izmena u vajar.js ili glina.js: npm run likovi
// Bakes the sculpted figures into www/models/<id>.bin; the game only loads them.
// Oblik: u32 dužina zaglavlja, JSON {k, w, ..., p:{deo:[prvi, tačaka, uglova]}}, pa tačke po 16 bajtova (i16 x y z slobodno, i8 normala, i8 slobodno, u8 boja, u8 vrsta), pa u32 uglovi.
import { tidy } from './spakuj.mjs';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import { cpus } from 'node:os';
import { fileURLToPath } from 'node:url';
import { simplify } from './skrati.mjs';
const dir = new URL('.', import.meta.url), out = new URL('../www/models/', dir), ctx = vm.createContext({ window: {}, Math, Float32Array, Int32Array });
for (const f of ['vajar', 'gradjani', 'nemani', 'ljudi', 'oblici', 'ekipa', 'bica', 'novi', 'glina']) vm.runInContext(readFileSync(new URL(f + '.js', dir), 'utf8'), ctx);
const hex = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
mkdirSync(out, { recursive: true });
const only = process.argv.slice(2), lib = o => ctx.window.SculptOf({ hex, INK: hex('#1a1530'), ...o }).makes;
/* ramena padaju od vrata naniže: trup i ono što je na njemu spusti se prema ivicama, a ruke kreću niže (sh) */
const step = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, LOW = .07;
const slope = o => { o.sh = .66 - LOW; const f = (x, y) => LOW * step(.1, .36, Math.abs(x)) * step(.3, .62, y); for (const k of ['torso', 'own_n']) { const d = o[k]; if (d) for (let i = 0; i < d.length; i += 10) { const x = d[i], y = d[i + 1], g = -(f(x + .004, y) - f(x - .004, y)) / .008; d[i + 1] = y - f(x, y); const n = [d[i + 3] - g * d[i + 4], d[i + 4], d[i + 5]], l = Math.hypot(...n) || 1; for (let j = 0; j < 3; j++) d[i + 3 + j] = n[j] / l; } } };
/* noge su duže nego što su vajane (LEG u room.js mora da bude isto), a cipela ostaje cela */
const LEG = 1.16, tall = (d, end) => { const cut = end + .11, add = -end * (LEG - 1), g = add / -cut + 1; for (let i = 0; i < d.length; i += 10) { const y = d[i + 1]; if (y < cut) d[i + 1] = y - add; else if (y < 0) { d[i + 1] = y * g; const n = [d[i + 3], d[i + 4] / g, d[i + 5]], l = Math.hypot(...n) || 1; for (let j = 0; j < 3; j++) d[i + 3 + j] = n[j] / l; } } };
/* prsluk i košulja se napred završavaju ravno u pojasu, a ne u jajetu između nogu */
const waist = d => { for (let i = 0; i < d.length; i += 10) { const x = Math.abs(d[i]), y = d[i + 1], z = d[i + 2], k = step(.17, .1, x) * step(-.1, -.02, z); if (y < -.03 && k > 0) { d[i + 1] = y + (-.03 + (y + .03) * .3 - y) * k; d[i + 2] = z - z * .22 * k * step(-.03, -.12, y); } } };
/* glava čoveka je malo šira i kraća; oči samo promene mesto, da ostanu okrugle */
const HX = 1.09, HY = .93, hy = y => .3 + (y - .3) * HY;
const round = o => { for (const k of ['head', 'lid', 'mouth', 'own_h']) { const d = o[k]; if (d) for (let i = 0; i < d.length; i += 10) { d[i] *= HX; d[i + 1] = hy(d[i + 1]); const n = [d[i + 3] / HX, d[i + 4] / HY, d[i + 5]], l = Math.hypot(...n) || 1; for (let j = 0; j < 3; j++) d[i + 3 + j] = n[j] / l; } }
  const e = o.eyes; if (e) for (const s of [-1, 1]) { let x = 0, y = 0, n = 0; for (let i = 0; i < e.length; i += 10) if (e[i] * s > 0) { x += e[i]; y += e[i + 1]; n++; } if (!n) continue; x /= n; y /= n; for (let i = 0; i < e.length; i += 10) if (e[i] * s > 0) { e[i] += x * (HX - 1); e[i + 1] += hy(y) - y; } }
  if (o.my) o.my = hy(o.my); if (o.hat) o.hat = [hy(o.hat[0]), o.hat[1], o.hat[2] * 1.07]; };
/* prolaznici i gosti (gradjani.js) imaju samo malu */ const FAR = /^(f\d|bride|guard|spook|doll|vedran|miner|diver|pirate|snow|rovko)$/;
/* dve veličine: blizu (tim, prodavnica, razgovor) i daleko (baza, teren, filmovi) */
/* bez imena se peku svi, svako u svom procesu */
if (!only.length) { const ids = Object.keys(lib({})), self = fileURLToPath(import.meta.url); let bad = 0; await Promise.all(Array.from({ length: Math.max(1, cpus().length - 1) }, async () => { while (ids.length) { const id = ids.shift(); await new Promise(r => spawn(process.execPath, [self, id], { stdio: 'inherit' }).on('exit', c => { if (c) { bad = 1; console.log('NIJE USPEO', id); } r(); })); } })); process.exit(bad); }
const SIZE = [['', { coarse: 1.12 }, .5], ['-m', { coarse: 1.45, thin: 3.2 }, .2]];
for (const [end, opt, keep] of SIZE) { const makes = lib(opt); for (const id of only.length ? only : Object.keys(makes)) {
  if (FAR.test(id) && !end || id[1] == '_' && end) continue; ctx.window.HDN = 0; const o = makes[id](); delete o.far; if (id[1] != '_') { if (ctx.window.HDN) round(o); if (o.legU) { if (ctx.window.HDN) waist(o.torso); tall(o.legU, -.39); tall(o.legF, -.39); } else if (o.legs) tall(o.legs, -.78); } if (id[1] != '_' && !/^(snow|spook|diver|zver)$/.test(id)) slope(o); const head = { p: {} }, vb = [], ib = []; let nv = 0, raw = 0;
  for (const [k, d0] of Object.entries(o)) {
    if (!d0.BYTES_PER_ELEMENT) { head[k] = d0; continue; }
    /* iste tačke postaju jedna, pa se mreža skrati */
    const map = new Map(), V = [], I = []; for (let i = 0; i < d0.length; i += 10) { let s = ''; for (let j = 0; j < 10; j++) s += Math.round(d0[i + j] * 4e4) + ','; let n = map.get(s); if (n === undefined) { map.set(s, n = V.length / 10); for (let j = 0; j < 10; j++) V.push(d0[i + j]); } I.push(n); }
    raw += I.length / 3; const [d, J] = /^eyes$|_e$/.test(k) ? [V, I] : simplify(V, I, id[1] == '_' ? .3 : keep), start = ib.length, first = nv;
    for (let i = 0; i < d.length; i += 10) {
      const b = Buffer.alloc(16), c = v => Math.max(0, Math.min(255, Math.round(Math.max(0, v) ** (1 / 2.2) * 200)));
      for (let j = 0; j < 3; j++) { if (!Number.isFinite(d[i + j])) throw Error(id + ' ' + k); b.writeInt16LE(Math.round(d[i + j] * 16000), j * 2); b.writeInt8(Math.round(Math.max(-1, Math.min(1, d[i + 3 + j])) * 127), 8 + j); b[12 + j] = c(d[i + 6 + j]); }
      /* odelo koje se boji u garderobi */ b[11] = Math.abs(d[i + 9] + .4) < .01 ? 1 : 0; b[15] = d[i + 9] > 0 ? Math.round(d[i + 9] * 100) : 0; vb.push(b); nv++;
    }
    for (const n of J) ib.push(first + n); head.p[k] = [start, ib.length - start];
  }
  const [z, jb] = tidy(Buffer.concat(vb), ib, head.p, id[1] == '_'); nv = z.length / 16;
  head.nv = nv; head.ni = jb.length; let js = JSON.stringify(head); while ((js.length + 4) % 4) js += ' ';
  const l = Buffer.alloc(4); l.writeUInt32LE(js.length);
  /* razlike umesto brojeva: bolje se sabijaju */ const q = Buffer.alloc(z.length); for (let c = 0; c < 16; c++) for (let i = 0; i < nv; i++) q[c * nv + i] = z[i * 16 + c] - (i ? z[i * 16 - 16 + c] : 0) & 255;
  const di = Buffer.alloc(jb.length * 4); for (let i = 0; i < jb.length; i++) di.writeInt32LE(jb[i] - (i ? jb[i - 1] : 0), i * 4);
  const g = gzipSync(Buffer.concat([l, Buffer.from(js), q, di]), { level: 9 }); writeFileSync(new URL(id + end + '.bin', out), g);
  console.log(id + end, raw, '->', ib.length / 3, 'triangles', nv, 'points', (g.length / 1024 | 0) + ' KB');
} }
