// Extrudes every building footprint into chunked meshes, plus collision walls and shop fronts.
import { ShapeUtils, Vector2 } from 'three';
self.onmessage = async e => {
  const { url, meta } = e.data; let b = await (await fetch(url)).arrayBuffer(); const h = new Uint8Array(b, 0, 2);
  if (h[0] === 31 && h[1] === 139) b = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const d = new DataView(b), n = d.getUint32(0, true), CH = 700, nx = Math.ceil((meta.x1 - meta.x0) / CH), ny = Math.ceil((meta.y1 - meta.y0) / CH);
  const ch = new Map(), seg = [], shops = [], lm = {};
  const chunk = (x, y) => { const k = Math.min(nx - 1, Math.max(0, Math.floor((x - meta.x0) / CH))) + nx * Math.min(ny - 1, Math.max(0, Math.floor((y - meta.y0) / CH))); let c = ch.get(k); if (!c) ch.set(k, c = { p: [], n: [], w: [], s: [], i: [], hm: 0 }); return c; };
  let o = 4;
  for (let k = 0; k < n; k++) {
    const ax = d.getInt32(o, true) / 100 + meta.x0, ay = d.getInt32(o + 4, true) / 100 + meta.y0, H = d.getUint16(o + 8, true) / 20, M = d.getUint16(o + 10, true) / 20, st = d.getUint8(o + 12), nv = d.getUint8(o + 13), cu = d.getUint8(o + 14), sd = d.getUint8(o + 15); o += 16;
    const P = []; for (let i = 0; i < nv; i++) { P.push([ax + d.getInt16(o, true) / 50, ay + d.getInt16(o + 2, true) / 50]); o += 4; }
    const F = new Uint8Array(b, o, nv); o += nv + (4 - nv % 4) % 4;
    if (cu) lm[cu] = { P, H };
    const c = chunk(ax, ay); c.hm = Math.max(c.hm, H);
    const vert = (x, y, z, nx_, ny_, nz_, u, L, fl, roof) => { c.p.push(x, y, z); c.n.push(nx_ * 127, ny_ * 127, nz_ * 127, 0); c.w.push(u, L, M, H); c.s.push(st + (roof << 4), sd, fl, 0); return c.p.length / 3 - 1; };
    // oriented box: used for pitched roofs on simple footprints
    let li = 0, ll = 0, area = 0; for (let i = 0; i < nv; i++) { const a = P[i], q = P[(i + 1) % nv], l = Math.hypot(q[0] - a[0], q[1] - a[1]); if (l > ll) { ll = l; li = i; } area += (a[0] * q[1] - q[0] * a[1]) / 2; }
    const a0 = P[li], a1 = P[(li + 1) % nv], ux = (a1[0] - a0[0]) / ll, uy = (a1[1] - a0[1]) / ll; let s0 = 1e9, s1 = -1e9, t0 = 1e9, t1 = -1e9;
    for (const q of P) { const s = (q[0] - a0[0]) * ux + (q[1] - a0[1]) * uy, t = -(q[0] - a0[0]) * uy + (q[1] - a0[1]) * ux; s0 = Math.min(s0, s); s1 = Math.max(s1, s); t0 = Math.min(t0, t); t1 = Math.max(t1, t); }
    const fill = area / ((s1 - s0) * (t1 - t0) + .01), wd = Math.min(s1 - s0, t1 - t0), gable = fill > .86 && wd < 17 && wd > 3.5 && (st === 0 || (st === 1 && sd % 3 === 0) || (st === 7)) && M < .1;
    const parapet = !gable && st !== 7 && M < 1 && nv < 40 ? .9 : 0, top = H + parapet;
    for (let i = 0; i < nv; i++) {
      const a = P[i], q = P[(i + 1) % nv], L = Math.hypot(q[0] - a[0], q[1] - a[1]); if (L < .05) continue; const nx_ = (q[1] - a[1]) / L, ny_ = -(q[0] - a[0]) / L;
      const v0 = vert(a[0], M, -a[1], nx_, 0, -ny_, 0, L, F[i], 0), v1 = vert(q[0], M, -q[1], nx_, 0, -ny_, L, L, F[i], 0), v2 = vert(q[0], top, -q[1], nx_, 0, -ny_, L, L, F[i], 0), v3 = vert(a[0], top, -a[1], nx_, 0, -ny_, 0, L, F[i], 0);
      c.i.push(v0, v1, v2, v0, v2, v3);
      if (parapet && L > 1.5) { const w0 = vert(a[0] - nx_ * .3, H, -(a[1] - ny_ * .3), -nx_, 0, ny_, 0, L, 0, 2), w1 = vert(q[0] - nx_ * .3, H, -(q[1] - ny_ * .3), -nx_, 0, ny_, L, L, 0, 2), w2 = vert(q[0] - nx_ * .3, top, -(q[1] - ny_ * .3), -nx_, 0, ny_, L, L, 0, 2), w3 = vert(a[0] - nx_ * .3, top, -(a[1] - ny_ * .3), -nx_, 0, ny_, 0, L, 0, 2); c.i.push(w1, w0, w3, w1, w3, w2); const t0_ = vert(a[0], top, -a[1], 0, 1, 0, 0, L, 0, 2), t1_ = vert(q[0], top, -q[1], 0, 1, 0, L, L, 0, 2), t2_ = vert(q[0] - nx_ * .3, top, -(q[1] - ny_ * .3), 0, 1, 0, L, L, 0, 2), t3_ = vert(a[0] - nx_ * .3, top, -(a[1] - ny_ * .3), 0, 1, 0, 0, L, 0, 2); c.i.push(t0_, t1_, t2_, t0_, t2_, t3_); }
      if (M < 3) { seg.push(a[0], -a[1], q[0], -q[1]); if (F[i] === 1 && L > 4 && st !== 7) shops.push((a[0] + q[0]) / 2, -(a[1] + q[1]) / 2, nx_, -ny_, L, sd + st * 256); }
    }
    if (gable) {
      const long = (s1 - s0) >= (t1 - t0), ov = .45, rise = wd * (st === 7 ? .16 : .34), at = (s, t, y) => [a0[0] + s * ux - t * uy, y, -(a0[1] + s * uy + t * ux)];
      const A0 = long ? s0 - ov : t0 - ov, A1 = long ? s1 + ov : t1 + ov, B0 = long ? t0 - ov : s0 - ov, B1 = long ? t1 + ov : s1 + ov, Bm = (B0 + B1) / 2, g = (a_, b_, y) => long ? at(a_, b_, y) : at(b_, a_, y);
      const sl = rise / ((B1 - B0) / 2), nl = Math.hypot(1, sl);
      for (const sg of [0, 1]) {
        const be = sg ? B1 : B0, q0 = g(A0, be, H - .12), q1 = g(A1, be, H - .12), q2 = g(A1, Bm, H + rise), q3 = g(A0, Bm, H + rise), dv = long ? [-uy * (sg ? 1 : -1), ux * (sg ? 1 : -1)] : [ux * (sg ? 1 : -1), uy * (sg ? 1 : -1)];
        const nn = [dv[0] * sl / nl, 1 / nl, -dv[1] * sl / nl], W = (B1 - B0) / 2 * nl, L = A1 - A0; const v = [[q0, 0, 0], [q1, L, 0], [q2, L, W], [q3, 0, W]].map(([q, u, w]) => { const r = vert(q[0], q[1], q[2], ...nn, u, w, 0, 3); return r; });
        const cr = (q1[2] - q0[2]) * (q2[0] - q0[0]) - (q1[0] - q0[0]) * (q2[2] - q0[2]); cr > 0 ? c.i.push(v[0], v[1], v[2], v[0], v[2], v[3]) : c.i.push(v[0], v[2], v[1], v[0], v[3], v[2]);
        const ae = sg ? A1 - ov : A0 + ov, e0 = g(ae, B0 + ov, H), e1 = g(ae, B1 - ov, H), e2 = g(ae, Bm, H + rise - ov * sl), ad = long ? [ux * (sg ? 1 : -1), uy * (sg ? 1 : -1)] : [-uy * (sg ? 1 : -1), ux * (sg ? 1 : -1)];
        const w = [e0, e1, e2].map((q, i) => vert(q[0], q[1], q[2], ad[0], 0, -ad[1], i * 4, 8, 0, 2)); c.i.push(w[0], w[1], w[2], w[0], w[2], w[1]);
      }
    } else {
      const tr = nv === 4 ? [[0, 1, 2], [0, 2, 3]] : ShapeUtils.triangulateShape(P.map(q => new Vector2(q[0], q[1])), []);
      const b0 = c.p.length / 3; for (const q of P) vert(q[0], H, -q[1], 0, 1, 0, q[0] % 500, q[1] % 500, 0, 1);
      for (const t of tr) c.i.push(b0 + t[0], b0 + t[1], b0 + t[2]);
      // plant rooms, stair heads and tanks give flat roofs a believable skyline
      if (H > 11 && area > 160 && M < 1 && wd > 9) {
        const cx = a0[0] + (s0 + s1) / 2 * ux - (t0 + t1) / 2 * uy, cy = a0[1] + (s0 + s1) / 2 * uy + (t0 + t1) / 2 * ux, q = st === 3 || st === 2 ? 1 : 0, m = q ? 1 : Math.min(3, 1 + Math.floor((s1 - s0) / 28));
        for (let j = 0; j < m; j++) { const sx = q ? (s1 - s0) * .27 : 1.9, sy = q ? (t1 - t0) * .27 : 1.7, hh = q ? 4 + sd % 5 + (H > 90 ? 5 : 0) : 2.8, off = m > 1 ? ((j + .5) / m - .5) * (s1 - s0) : 0, C = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i_, j_]) => [cx + (off + i_ * sx) * ux - j_ * sy * uy, cy + (off + i_ * sx) * uy + j_ * sy * ux]);
          for (let i = 0; i < 4; i++) { const a = C[i], r = C[(i + 1) % 4], L = Math.hypot(r[0] - a[0], r[1] - a[1]), nx_ = (r[1] - a[1]) / L, ny_ = -(r[0] - a[0]) / L, v = [[a, H, 0], [r, H, L], [r, H + hh, L], [a, H + hh, 0]].map(([z, y, u]) => vert(z[0], y, -z[1], nx_, 0, -ny_, u, L, 0, 2)); c.i.push(v[0], v[1], v[2], v[0], v[2], v[3]); }
          const v = C.map(z => vert(z[0], H + hh, -z[1], 0, 1, 0, z[0] % 500, z[1] % 500, 0, 1)); c.i.push(v[0], v[1], v[2], v[0], v[2], v[3]); }
      }
    }
  }
  const out = [], tf = []; for (const [k, c] of ch) { const r = { p: new Float32Array(c.p), n: new Int8Array(c.n), w: new Float32Array(c.w), s: new Uint8Array(c.s), i: new Uint32Array(c.i) }; out.push(r); tf.push(r.p.buffer, r.n.buffer, r.w.buffer, r.s.buffer, r.i.buffer); }
  // wall segments in a 16 m hash grid
  const S = new Float32Array(seg), GS = 16, gx = Math.ceil((meta.x1 - meta.x0) / GS) + 1, gz = Math.ceil((meta.y1 - meta.y0) / GS) + 1, X0 = meta.x0, Z0 = -meta.y1, cnt = new Uint32Array(gx * gz + 1), each = f => { for (let i = 0; i < S.length; i += 4) { const xa = Math.max(0, Math.floor((Math.min(S[i], S[i + 2]) - .6 - X0) / GS)), xb = Math.min(gx - 1, Math.floor((Math.max(S[i], S[i + 2]) + .6 - X0) / GS)), za = Math.max(0, Math.floor((Math.min(S[i + 1], S[i + 3]) - .6 - Z0) / GS)), zb = Math.min(gz - 1, Math.floor((Math.max(S[i + 1], S[i + 3]) + .6 - Z0) / GS)); for (let x = xa; x <= xb; x++) for (let z = za; z <= zb; z++) f(x + z * gx, i); } };
  each(k => cnt[k + 1]++); for (let i = 0; i < gx * gz; i++) cnt[i + 1] += cnt[i]; const fillp = cnt.slice(), idx = new Uint32Array(cnt[gx * gz]); each((k, i) => idx[fillp[k]++] = i);
  const sh = new Float32Array(shops); tf.push(S.buffer, cnt.buffer, idx.buffer, sh.buffer);
  self.postMessage({ chunks: out, seg: S, start: cnt, idx, gx, gz, GS, X0, Z0, shops: sh, lm }, tf);
};
