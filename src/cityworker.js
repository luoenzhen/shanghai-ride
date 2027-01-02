// Extrudes every building footprint into chunked meshes, plus collision walls and shop fronts.
import { ShapeUtils, Vector2 } from 'three';
import { frame, cover, roofOf, family, familySeed, pitched, chinese, inset, FULL, inPoly } from './arch.js';
import { detail } from './relief.js';
class Grow { constructor(A) { this.A = A; this.a = new A(6144); this.length = 0; } push(a, b, c, d, e, f) { const n = arguments.length, o = this.length; if (o + n > this.a.length) { const t = new this.A(Math.ceil(this.a.length * 1.6)); t.set(this.a); this.a = t; } const q = this.a; q[o] = a; q[o + 1] = b; q[o + 2] = c; if (n > 3) q[o + 3] = d; if (n > 4) { q[o + 4] = e; q[o + 5] = f; } this.length = o + n; } done() { const r = this.a.slice(0, this.length); this.a = null; return r; } }
const CELL = 48, recs = [], cells = new Map(); let ready = null;
const near = (x, y) => { const out = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) out.push(...(cells.get((Math.floor(x / CELL) + i) + '_' + (Math.floor(-y / CELL) + j)) || [])); return out; };
self.onmessage = async e => {
  if (e.data.cell) { const [i, j] = e.data.cell, r = detail((cells.get(i + '_' + j) || []).map(k => recs[k]), e.data.lod, k => near(k[0], k[1]).map(q => recs[q])); self.postMessage({ cell: e.data.cell, lod: e.data.lod, r }, r ? [r.p.buffer, r.n.buffer, r.c.buffer, r.u.buffer, r.i.buffer] : []); return; }
  const { url, meta, lite } = e.data, WS = lite ? 50 : 1; let b = await (await fetch(url)).arrayBuffer(); const h = new Uint8Array(b, 0, 2);
  if (h[0] === 31 && h[1] === 139) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const d = new DataView(b), n = d.getUint32(0, true), CH = 700, nx = Math.ceil((meta.x1 - meta.x0) / CH), ny = Math.ceil((meta.y1 - meta.y0) / CH);
  const ch = new Map(), seg = [], shops = [], lm = {};
  const chunk = (x, y) => { const k = Math.min(nx - 1, Math.max(0, Math.floor((x - meta.x0) / CH))) + nx * Math.min(ny - 1, Math.max(0, Math.floor((y - meta.y0) / CH))); let c = ch.get(k); if (!c) ch.set(k, c = { p: new Grow(Float32Array), n: new Grow(Int8Array), w: new Grow(lite ? Int16Array : Float32Array), s: new Grow(Uint8Array), i: new Grow(Uint32Array), hm: 0 }); return c; };
  let o = 4;
  for (let k = 0; k < n; k++) {
    const ax = d.getInt32(o, true) / 100 + meta.x0, ay = d.getInt32(o + 4, true) / 100 + meta.y0, H = d.getUint16(o + 8, true) / 20, M = d.getUint16(o + 10, true) / 20, st = d.getUint8(o + 12) & 15, pn = d.getUint8(o + 12) >> 4, nv = d.getUint8(o + 13), cu = d.getUint8(o + 14); let sd = d.getUint8(o + 15); o += 16;
    const P = []; for (let i = 0; i < nv; i++) { P.push([ax + d.getInt16(o, true) / 50, ay + d.getInt16(o + 2, true) / 50]); o += 4; }
    const F = new Uint8Array(b, o, nv); o += nv + (4 - nv % 4) % 4;
    const f = frame(P), fam = family(st, H, M, f, cu); if (fam) sd = familySeed(fam, sd, ax, ay); if (cu) lm[cu] = { P, H, sd };
    const c = chunk(ax, ay); c.hm = Math.max(c.hm, H);
    const vert = (x, y, z, nx_, ny_, nz_, u, L, fl, roof) => { c.p.push(x, y, z); c.n.push(nx_ * 127, ny_ * 127, nz_ * 127, 0); c.w.push(u * WS, L * WS, M * WS, H * WS); c.s.push(st + (roof << 4), sd, fl, pn); return c.p.length / 3 - 1; };
    const R = nv < 41 && M < .1 && st !== 2 && st !== 3 && st !== 4 ? cover(f) : null, rf = roofOf(st, sd, H, M, f, R, nv, fam), { ux, uy, s0, s1, t0, t1, area } = f, a0 = f.o, wd = Math.min(s1 - s0, t1 - t0);
    recs.push({ P, H, M, st, sd, F, cu, t: fam }); { const gk = Math.floor(ax / CELL) + '_' + Math.floor(-ay / CELL); let l = cells.get(gk); if (!l) cells.set(gk, l = []); l.push(recs.length - 1); }
    let parapet = rf.k === 'flat' && st !== 7 && M < 1 && nv < 40 && area > 46 ? (st === 5 || st === 9 ? 1.15 : .9) : 0;  const top = H + parapet;
    for (let i = 0; i < nv; i++) {
      const a = P[i], q = P[(i + 1) % nv], L = Math.hypot(q[0] - a[0], q[1] - a[1]); if (L < .05) continue; const nx_ = (q[1] - a[1]) / L, ny_ = -(q[0] - a[0]) / L;
      if (M < 3) seg.push(a[0], -a[1], q[0], -q[1]); if (FULL.has(cu)) continue;
      const v0 = vert(a[0], M, -a[1], nx_, 0, -ny_, 0, L, F[i], 0), v1 = vert(q[0], M, -q[1], nx_, 0, -ny_, L, L, F[i], 0), v2 = vert(q[0], top, -q[1], nx_, 0, -ny_, L, L, F[i], 0), v3 = vert(a[0], top, -a[1], nx_, 0, -ny_, 0, L, F[i], 0);
      c.i.push(v0, v1, v2, v0, v2, v3);
      if (parapet && L > 1.5 && !lite) { const w0 = vert(a[0] - nx_ * .3, H, -(a[1] - ny_ * .3), -nx_, 0, ny_, 0, L, 0, 2), w1 = vert(q[0] - nx_ * .3, H, -(q[1] - ny_ * .3), -nx_, 0, ny_, L, L, 0, 2), w2 = vert(q[0] - nx_ * .3, top, -(q[1] - ny_ * .3), -nx_, 0, ny_, L, L, 0, 2), w3 = vert(a[0] - nx_ * .3, top, -(a[1] - ny_ * .3), -nx_, 0, ny_, 0, L, 0, 2); c.i.push(w1, w0, w3, w1, w3, w2); const t0_ = vert(a[0], top, -a[1], 0, 1, 0, 0, L, 0, 2), t1_ = vert(q[0], top, -q[1], 0, 1, 0, L, L, 0, 2), t2_ = vert(q[0] - nx_ * .3, top, -(q[1] - ny_ * .3), 0, 1, 0, L, L, 0, 2), t3_ = vert(a[0] - nx_ * .3, top, -(a[1] - ny_ * .3), 0, 1, 0, 0, L, 0, 2); c.i.push(t0_, t1_, t2_, t0_, t2_, t3_); }
      if (M < 3) { if (F[i] === 1 && L > 4 && st !== 7 && cu !== 50) shops.push((a[0] + q[0]) / 2, -(a[1] + q[1]) / 2, nx_, -ny_, L, sd + st * 256); }
    }
    if (FULL.has(cu)) continue;
    const Q = (roof) => (p0, p1, p2, p3, nn, uv) => { const v = [p0, p1, p2, p3].map((q, i) => vert(q[0], q[2], -q[1], nn[0], nn[2], -nn[1], uv[i][0], uv[i][1], 0, roof)), cr = (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]); cr > 0 ? c.i.push(v[0], v[1], v[2], v[0], v[2], v[3]) : c.i.push(v[0], v[2], v[1], v[0], v[3], v[2]); };
    const TR = (p0, p1, p2, nn, uv, roof) => { const v = [p0, p1, p2].map((q, i) => vert(q[0], q[2], -q[1], nn[0], nn[2], -nn[1], uv[i][0], roof === 2 ? 8 : uv[i][1], 0, roof)); const e = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], h_ = [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]], m = [e[1] * h_[2] - e[2] * h_[1], e[2] * h_[0] - e[0] * h_[2], e[0] * h_[1] - e[1] * h_[0]]; m[0] * nn[0] + m[1] * nn[1] + m[2] * nn[2] > 0 ? c.i.push(v[0], v[1], v[2]) : c.i.push(v[0], v[2], v[1]); };
    const BX = (q, d, hl, hw, hh) => { const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [q[0] + d[0] * i * hl - d[1] * j * hw, q[1] + d[1] * i * hl + d[0] * j * hw]); for (let i = 0; i < 4; i++) { const a = C[i], r = C[(i + 1) % 4], L = Math.hypot(r[0] - a[0], r[1] - a[1]), nx_ = (r[1] - a[1]) / L, ny_ = -(r[0] - a[0]) / L, v = [[a, q[2], 0], [r, q[2], L], [r, q[2] + hh, L], [a, q[2] + hh, 0]].map(([z, y, u]) => vert(z[0], y, -z[1], nx_, 0, -ny_, u, L, 0, 2)); c.i.push(v[0], v[1], v[2], v[0], v[2], v[3]); } const v = C.map(z => vert(z[0], q[2] + hh, -z[1], 0, 1, 0, 0, 1, 0, 2)); c.i.push(v[0], v[1], v[2], v[0], v[2], v[3]); };
    let ins = null, d_ = 0; if (rf.k === 'mansard') { d_ = Math.min(3.2, wd * .3); ins = inset(P, d_); }
    if (rf.k === 'tile' || rf.k === 'shed') pitched(f, R, H, rf, Q(3), TR);
    else if (rf.k === 'china') chinese(f, R, H, Q(cu === 40 ? 4 : 3), BX);
    else if (ins) { const zt = H + d_ * rf.p, sl = rf.p, nl = Math.hypot(1, sl), q3 = Q(3); for (let i = 0; i < nv; i++) { const a = P[i], q = P[(i + 1) % nv], L = Math.hypot(q[0] - a[0], q[1] - a[1]); if (L < .05) continue; const nx_ = (q[1] - a[1]) / L, ny_ = -(q[0] - a[0]) / L; q3([a[0] + nx_ * .3, a[1] + ny_ * .3, H - .3 * sl], [q[0] + nx_ * .3, q[1] + ny_ * .3, H - .3 * sl], [...ins[(i + 1) % nv], zt], [...ins[i], zt], [nx_ * sl / nl, ny_ * sl / nl, 1 / nl], [[0, 0], [L, 0], [L, d_ * nl], [0, d_ * nl]]); } const tr = ShapeUtils.triangulateShape(ins.map(q => new Vector2(q[0], q[1])), []), b0 = c.p.length / 3; for (const q of ins) vert(q[0], zt, -q[1], 0, 1, 0, q[0] % 500, q[1] % 500, 0, 1); for (const t of tr) c.i.push(b0 + t[0], b0 + t[1], b0 + t[2]);
    } else {
      const tr = nv === 4 ? [[0, 1, 2], [0, 2, 3]] : ShapeUtils.triangulateShape(P.map(q => new Vector2(q[0], q[1])), []);
      const b0 = c.p.length / 3; for (const q of P) vert(q[0], H, -q[1], 0, 1, 0, q[0] % 500, q[1] % 500, 0, 1);
      for (const t of tr) c.i.push(b0 + t[0], b0 + t[1], b0 + t[2]);
      // plant rooms, stair heads and tanks give flat roofs a believable skyline
      if (H > 11 && area > 160 && M < 1 && wd > 9) {
        const cx = a0[0] + (s0 + s1) / 2 * ux - (t0 + t1) / 2 * uy, cy = a0[1] + (s0 + s1) / 2 * uy + (t0 + t1) / 2 * ux, q = st === 3 || st === 2 ? 1 : 0, m = q ? 1 : Math.min(3, 1 + Math.floor((s1 - s0) / 28));
        for (let j = 0; j < m; j++) { const sx = q ? (s1 - s0) * .27 : 1.9, sy = q ? (t1 - t0) * .27 : 1.7, hh = q ? 4 + sd % 5 + (H > 90 ? 5 : 0) : 2.8, off = m > 1 ? ((j + .5) / m - .5) * (s1 - s0) : 0, C = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i_, j_]) => [cx + (off + i_ * sx) * ux - j_ * sy * uy, cy + (off + i_ * sx) * uy + j_ * sy * ux]); if (!C.every(z => inPoly(P, z[0], z[1]))) continue;
          for (let i = 0; i < 4; i++) { const a = C[i], r = C[(i + 1) % 4], L = Math.hypot(r[0] - a[0], r[1] - a[1]), nx_ = (r[1] - a[1]) / L, ny_ = -(r[0] - a[0]) / L, v = [[a, H, 0], [r, H, L], [r, H + hh, L], [a, H + hh, 0]].map(([z, y, u]) => vert(z[0], y, -z[1], nx_, 0, -ny_, u, L, 0, 2)); c.i.push(v[0], v[1], v[2], v[0], v[2], v[3]); }
          const v = C.map(z => vert(z[0], H + hh, -z[1], 0, 1, 0, z[0] % 500, z[1] % 500, 0, 1)); c.i.push(v[0], v[1], v[2], v[0], v[2], v[3]); }
      }
    }
  }
  const out = [], tf = []; for (const [k, c] of ch) { const r = { p: c.p.done(), n: c.n.done(), w: c.w.done(), s: c.s.done(), i: c.i.done() }; out.push(r); tf.push(r.p.buffer, r.n.buffer, r.w.buffer, r.s.buffer, r.i.buffer); }
  // wall segments in a 16 m hash grid
  const S = new Float32Array(seg), GS = 16, gx = Math.ceil((meta.x1 - meta.x0) / GS) + 1, gz = Math.ceil((meta.y1 - meta.y0) / GS) + 1, X0 = meta.x0, Z0 = -meta.y1, cnt = new Uint32Array(gx * gz + 1), each = f => { for (let i = 0; i < S.length; i += 4) { const xa = Math.max(0, Math.floor((Math.min(S[i], S[i + 2]) - .6 - X0) / GS)), xb = Math.min(gx - 1, Math.floor((Math.max(S[i], S[i + 2]) + .6 - X0) / GS)), za = Math.max(0, Math.floor((Math.min(S[i + 1], S[i + 3]) - .6 - Z0) / GS)), zb = Math.min(gz - 1, Math.floor((Math.max(S[i + 1], S[i + 3]) + .6 - Z0) / GS)); for (let x = xa; x <= xb; x++) for (let z = za; z <= zb; z++) f(x + z * gx, i); } };
  each(k => cnt[k + 1]++); for (let i = 0; i < gx * gz; i++) cnt[i + 1] += cnt[i]; const fillp = cnt.slice(), idx = new Uint32Array(cnt[gx * gz]); each((k, i) => idx[fillp[k]++] = i);
  const sh = new Float32Array(shops); tf.push(S.buffer, cnt.buffer, idx.buffer, sh.buffer);
  self.postMessage({ chunks: out, seg: S, start: cnt, idx, gx, gz, GS, X0, Z0, shops: sh, lm }, tf);
};
