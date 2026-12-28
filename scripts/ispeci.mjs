// Peče vajane likove u www/models/<id>.bin: igra ih samo učita. Pokreće se posle izmena u vajar.js ili glina.js: npm run likovi
// Bakes the sculpted figures into www/models/<id>.bin; the game only loads them.
// Oblik: u32 dužina zaglavlja, JSON {k, w, ..., p:{deo:[prvi, tačaka, uglova]}}, pa tačke po 16 bajtova (i16 x y z slobodno, i8 normala, i8 slobodno, u8 boja, u8 vrsta), pa u32 uglovi.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import vm from 'node:vm';
const dir = new URL('.', import.meta.url), out = new URL('../www/models/', dir), ctx = vm.createContext({ window: {}, Math, Float32Array, Int32Array });
for (const f of ['vajar', 'glina']) vm.runInContext(readFileSync(new URL(f + '.js', dir), 'utf8'), ctx);
const hex = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
mkdirSync(out, { recursive: true });
const makes = ctx.window.SculptOf({ hex, INK: hex('#1a1530'), coarse: 1.12 }).makes, only = process.argv.slice(2);
for (const id of only.length ? only : Object.keys(makes)) {
  const o = makes[id](), head = { p: {} }, vb = [], ib = []; let nv = 0;
  for (const [k, d] of Object.entries(o)) {
    if (!d.BYTES_PER_ELEMENT) { head[k] = d; continue; }
    const map = new Map(), start = ib.length, first = nv;
    for (let i = 0; i < d.length; i += 10) {
      const b = Buffer.alloc(16), c = v => Math.max(0, Math.min(255, Math.round(Math.max(0, v) ** (1 / 2.2) * 200)));
      for (let j = 0; j < 3; j++) { if (!Number.isFinite(d[i + j])) throw Error(id + ' ' + k); b.writeInt16LE(Math.round(d[i + j] * 16000), j * 2); b.writeInt8(Math.round(Math.max(-1, Math.min(1, d[i + 3 + j])) * 127), 8 + j); b[12 + j] = c(d[i + 6 + j]); }
      b[15] = d[i + 9] > 0 ? Math.round(d[i + 9] * 100) : 0;
      const s = b.toString('latin1'); let n = map.get(s); if (n === undefined) { map.set(s, n = nv++); vb.push(b); } ib.push(n);
    }
    head.p[k] = [start, ib.length - start]; void first;
  }
  head.nv = nv; head.ni = ib.length; let js = JSON.stringify(head); while ((js.length + 4) % 4) js += ' ';
  const l = Buffer.alloc(4); l.writeUInt32LE(js.length);
  /* razlike umesto brojeva: bolje se sabijaju */ const z = Buffer.concat(vb), q = Buffer.alloc(z.length); for (let c = 0; c < 16; c++) for (let i = 0; i < nv; i++) q[c * nv + i] = z[i * 16 + c] - (i ? z[i * 16 - 16 + c] : 0) & 255;
  const di = Buffer.alloc(ib.length * 4); for (let i = 0; i < ib.length; i++) di.writeInt32LE(ib[i] - (i ? ib[i - 1] : 0), i * 4);
  const g = gzipSync(Buffer.concat([l, Buffer.from(js), q, di]), { level: 9 }); writeFileSync(new URL(id + '.bin', out), g);
  console.log(id, ib.length / 3, 'triangles', nv, 'points', (g.length / 1024 | 0) + ' KB');
}
