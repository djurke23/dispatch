// Isti oblik u manjem fajlu: trouglovi idu jedan do drugog, tačke redom kojim se prvi put javljaju, a brojevi se zaokruže na meru koja se ne vidi.
// Same shape, smaller file: triangles follow each other, points are numbered in order of first use, numbers are rounded below what the eye can see.
// z: 16 bajtova po tački, ib: uglovi, parts: { ime: [od, koliko] }. Vraća nove [z, ib].
export function tidy(z, ib, parts, big) {
  const n = z.length / 16, out = new Int32Array(ib.length), num = new Int32Array(n).fill(-1), order = [];
  for (const [start, count] of Object.values(parts).sort((a, b) => a[0] - b[0])) {
    const T = count / 3, at = new Map(), done = new Uint8Array(T), stack = []; let next = 0, w = start;
    for (let t = 0; t < T; t++) for (let k = 0; k < 3; k++) { const v = ib[start + t * 3 + k]; let l = at.get(v); if (!l) at.set(v, l = []); l.push(t); }
    const put = t => { done[t] = 1; const c = [0, 1, 2].map(k => ib[start + t * 3 + k]); /* prvi ugao je onaj koji je najskorije viđen; smer ostaje isti */ let r = 0, best = -2; for (let k = 0; k < 3; k++) if (num[c[k]] > best) { best = num[c[k]]; r = k; } for (let k = 0; k < 3; k++) { const v = c[(r + k) % 3]; if (num[v] < 0) { num[v] = order.length; order.push(v); } out[w++] = num[v]; stack.push(v); } };
    for (let left = T; left > 0; left--) {
      let t = -1; while (stack.length && t < 0) { const v = stack[stack.length - 1]; let s = -1; for (const q of at.get(v)) if (!done[q]) { let k = 0; for (let j = 0; j < 3; j++) if (num[ib[start + q * 3 + j]] >= 0) k++; if (k > s) { s = k; t = q; } } if (t < 0) stack.pop(); }
      if (t < 0) { while (done[next]) next++; t = next; } put(t);
    }
  }
  const o = Buffer.alloc(order.length * 16), s = big ? 3 : 4, r = (v, m, lo, hi) => Math.max(lo, Math.min(hi, Math.round(v / m) * m));
  order.forEach((v, i) => { z.copy(o, i * 16, v * 16, v * 16 + 16); for (let j = 0; j < 3; j++) { const p = i * 16; o.writeInt16LE(r(o.readInt16LE(p + j * 2), s, -32766, 32766), p + j * 2); o.writeInt8(r(o.readInt8(p + 8 + j), 3, -126, 126), p + 8 + j); o[p + 12 + j] = r(o[p + 12 + j], 3, 0, 255); } });
  return [o, out];
}
