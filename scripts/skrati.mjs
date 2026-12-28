// Manje trouglova za isti oblik: ivice čije spajanje najmanje menja površinu i boju nestaju prve (kvadrike greške).
// Fewer triangles for the same shape: the edges whose collapse changes the surface and the colour least go first (quadric error).
// V: tačke po 10 brojeva (mesto, normala, boja, vrsta), I: uglovi. Vraća nove [V, I]. Krzno i vlasi (otvorene ivice) ostaju kakvi su.
export function simplify(V, I, keep, col = .0012) {
  const n = V.length / 10, T = I.length / 3, tr = Int32Array.from(I), dead = new Uint8Array(T), Q = new Float64Array(n * 10), bd = new Uint8Array(n), dirty = new Uint8Array(T), want = Math.max(4, T * keep | 0);
  const P = (v, j) => V[v * 10 + j], edges = new Map();
  for (let t = 0; t < T; t++) for (let k = 0; k < 3; k++) { const a = tr[t * 3 + k], b = tr[t * 3 + (k + 1) % 3], q = a < b ? a * n + b : b * n + a; edges.set(q, (edges.get(q) || 0) + 1); }
  for (const [q, c] of edges) if (c != 2) { bd[Math.floor(q / n)] = 1; bd[q % n] = 1; } edges.clear();
  const nrm = (a, b, c, o) => { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; o[0] = uy * vz - uz * vy; o[1] = uz * vx - ux * vz; o[2] = ux * vy - uy * vx; const l = Math.hypot(o[0], o[1], o[2]) || 1e-20; o[0] /= l; o[1] /= l; o[2] /= l; return l; };
  const at = v => [V[v * 10], V[v * 10 + 1], V[v * 10 + 2]], N = new Float64Array(T * 3), o = [0, 0, 0];
  for (let t = 0; t < T; t++) { const a = at(tr[t * 3]), b = at(tr[t * 3 + 1]), c = at(tr[t * 3 + 2]); nrm(a, b, c, o); N.set(o, t * 3); const d = -(o[0] * a[0] + o[1] * a[1] + o[2] * a[2]), q = [o[0] * o[0], o[0] * o[1], o[0] * o[2], o[0] * d, o[1] * o[1], o[1] * o[2], o[1] * d, o[2] * o[2], o[2] * d, d * d]; for (let k = 0; k < 3; k++) for (let j = 0; j < 10; j++) Q[tr[t * 3 + k] * 10 + j] += q[j]; }
  const err = (a, b, p) => { const g = j => Q[a * 10 + j] + Q[b * 10 + j], [x, y, z] = p; return Math.abs(g(0) * x * x + 2 * g(1) * x * y + 2 * g(2) * x * z + 2 * g(3) * x + g(4) * y * y + 2 * g(5) * y * z + 2 * g(6) * y + g(7) * z * z + 2 * g(8) * z + g(9)); };
  const cost = (a, b) => { let c = 0; for (let j = 6; j < 9; j++) { const d = Math.sqrt(Math.max(0, P(a, j))) - Math.sqrt(Math.max(0, P(b, j))); c += d * d; } const l = (P(a, 0) - P(b, 0)) ** 2 + (P(a, 1) - P(b, 1)) ** 2 + (P(a, 2) - P(b, 2)) ** 2; let best = 1e9, bt = .5; for (const t of [0, .5, 1]) { const e = err(a, b, [0, 1, 2].map(j => P(a, j) + (P(b, j) - P(a, j)) * t)); if (e < best) { best = e; bt = t; } } return [best + c * col * l * 40 + l * 1e-6 + (P(a, 9) != P(b, 9) ? 1 : 0), bt]; };
  let live = T; let R = null;
  for (let it = 0; it < 120 && live > want; it++) {
    if (it % 4 == 0) { R = Array.from({ length: n }, () => []); for (let t = 0; t < T; t++) if (!dead[t]) for (let k = 0; k < 3; k++) R[tr[t * 3 + k]].push(t); }
    dirty.fill(0); const thr = 1e-11 * (it + 3) ** 4.2;
    for (let t = 0; t < T && live > want; t++) {
      if (dead[t] || dirty[t]) continue;
      for (let k = 0; k < 3; k++) {
        const a = tr[t * 3 + k], b = tr[t * 3 + (k + 1) % 3]; if (bd[a] || bd[b]) continue; const [e, u] = cost(a, b); if (e > thr) continue;
        const p = [0, 1, 2].map(j => P(a, j) + (P(b, j) - P(a, j)) * u);
        const flips = (v, w) => { for (const s of R[v]) { if (dead[s]) continue; const c = [tr[s * 3], tr[s * 3 + 1], tr[s * 3 + 2]], i = c.indexOf(v); if (i < 0) continue; if (c.includes(w)) continue; const r = c.map((q, j) => j == i ? p : at(q)); if (nrm(...r, o) < 1e-12 || o[0] * N[s * 3] + o[1] * N[s * 3 + 1] + o[2] * N[s * 3 + 2] < .35) return true; } return false; };
        if (flips(a, b) || flips(b, a)) continue;
        for (let j = 0; j < 9; j++) V[a * 10 + j] = P(a, j) + (P(b, j) - P(a, j)) * u; const l = Math.hypot(P(a, 3), P(a, 4), P(a, 5)) || 1; for (let j = 3; j < 6; j++) V[a * 10 + j] /= l; for (let j = 0; j < 10; j++) Q[a * 10 + j] += Q[b * 10 + j];
        for (const v of [a, b]) for (const s of R[v]) { if (dead[s]) continue; const i = s * 3; let hit = 0, dup = 0; for (let j = 0; j < 3; j++) { if (tr[i + j] == b) tr[i + j] = a; if (tr[i + j] == a) hit++; } if (!hit) continue; if (hit > 1) { dead[s] = 1; live--; dup = 1; } if (!dup) { nrm(at(tr[i]), at(tr[i + 1]), at(tr[i + 2]), o); N.set(o, i); dirty[s] = 1; } }
        R[a].push(...R[b]); break;
      }
    }
  }
  const id = new Int32Array(n).fill(-1), W = [], J = []; for (let t = 0; t < T; t++) if (!dead[t]) for (let k = 0; k < 3; k++) { const v = tr[t * 3 + k]; if (id[v] < 0) { id[v] = W.length / 10; for (let j = 0; j < 10; j++) W.push(V[v * 10 + j]); } J.push(id[v]); }
  return [W, J];
}
