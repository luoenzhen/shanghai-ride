// Grows trees and shrubs. Every visit gets new ones: same species, never the same tree twice.
const TAU = Math.PI * 2, clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t;
const nrm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const perp = d => nrm(crs(d, Math.abs(d[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), rot = (v, k, a) => { const c = Math.cos(a), s = Math.sin(a), x = crs(k, v), d = (k[0] * v[0] + k[1] * v[1] + k[2] * v[2]) * (1 - c); return [v[0] * c + x[0] * s + k[0] * d, v[1] * c + x[1] * s + k[1] * d, v[2] * c + x[2] * s + k[2] * d]; };
/* form: cup = forks into rising limbs, leader = one stem to the top, clump = many canes, palm.  H height, fork, r trunk radius, w crown half width, card leaf-card size, cell in the leaf sheet,
   n leaf cards, tint how far a tree may stray from its leaf colour, bark 0 plane plates .. 1 dark and ridged, up tropism */
export const SPECIES = {
  plane: { form: 'cup', H: [13, 17], fork: [2.5, 3.8], limbs: [3, 5], el: [.42, .72], r: [.17, .24], card: 1.5, cell: 0, n: 2700, tint: 1, bark: 0, up: .10, lv: 3, wob: .16 },
  camphor: { form: 'cup', H: [9, 14], fork: [2.0, 3.4], limbs: [4, 6], el: [.5, .95], r: [.16, .27], card: 1.25, cell: 1, n: 2700, tint: .35, bark: .8, up: .05, lv: 3, wob: .22 },
  ginkgo: { form: 'leader', H: [11, 17], fork: [2.2, 3.2], nb: [30, 42], w: [2.3, 3.3], prof: t => Math.pow(1 - t, .75) * (.55 + .9 * Math.min(1, t * 4)), ang: [1.05, .5], r: [.13, .2], card: 1.0, cell: 2, n: 2500, tint: .5, bark: .65, up: .06, lv: 2, wob: .1 },
  zelkova: { form: 'cup', H: [10, 14], fork: [2.0, 2.9], limbs: [5, 8], el: [.35, .72], r: [.14, .21], card: 1.15, cell: 3, n: 2500, tint: .6, bark: .4, up: .07, lv: 3, wob: .12 },
  goldenrain: { form: 'cup', H: [8, 12], fork: [2.0, 3.0], limbs: [3, 5], el: [.45, .9], r: [.12, .18], card: 1.35, cell: 4, n: 2200, tint: .5, bark: .7, up: .08, lv: 3, wob: .2 },
  redwood: { form: 'leader', H: [14, 21], fork: [1.6, 2.6], nb: [54, 72], w: [1.9, 2.7], prof: t => Math.pow(1 - t, .9), ang: [1.35, .85], r: [.17, .26], card: 1.0, cell: 5, n: 2700, tint: .6, bark: .6, up: .02, lv: 2, wob: .07 },
  willow: { form: 'cup', H: [7, 10], fork: [1.8, 2.6], limbs: [4, 6], el: [.5, .95], r: [.17, .26], card: 2.6, cell: 6, n: 1500, tint: .4, bark: .9, up: .03, lv: 2, wob: .24, hang: 1 },
  bamboo: { form: 'clump', H: [5.5, 8.5], canes: [20, 34], w: [.8, 1.4], r: [.022, .034], card: 1.1, cell: 7, n: 1500, tint: .5, bark: 2 },
  osmanthus: { form: 'cup', H: [3.6, 6], fork: [.6, 1.1], limbs: [6, 9], el: [.3, 1.0], r: [.07, .11], card: .85, cell: 8, n: 1900, tint: .3, bark: .3, up: .12, lv: 2, wob: .15 },
  palm: { form: 'palm', H: [4, 7.5], r: [.11, .15], card: 1.5, cell: 9, n: 44, tint: .4, bark: 1 },
  maple: { form: 'cup', H: [4, 7], fork: [.9, 1.6], limbs: [4, 6], el: [.55, 1.15], r: [.07, .12], card: .9, cell: 13, n: 1900, tint: .7, bark: .5, up: -.01, lv: 3, wob: .2 },
  pine: { form: 'leader', H: [8, 13], fork: [2.4, 4.2], nb: [18, 26], w: [2.4, 3.6], prof: t => .35 + .65 * Math.sin(Math.PI * Math.min(1, .25 + t * .75)), ang: [1.25, .8], r: [.14, .22], card: 1.05, cell: 14, n: 1700, tint: .4, bark: 1, up: .10, lv: 2, wob: .28 },
};
export const SHRUBS = { round: { cell: 10, h: .75, w: .62, n: 210, card: .42 }, hedge: { cell: 10, h: .85, w: .8, n: 300, card: .40, box: 1 }, azalea: { cell: 11, h: .62, w: .72, n: 230, card: .44 }, photinia: { cell: 12, h: 1.25, w: .7, n: 260, card: .5 }, fern: { cell: 15, h: .8, w: .45, n: 26, card: .95, tuft: 1 } };
export function rng(s) { s = Math.floor(s * 2147483646) || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; }
/** Skeleton: tubes (chains of points with radii) and the places where leaves grow. */
function skeleton(P, R) {
  const V = a => Array.isArray(a) ? lerp(a[0], a[1], R()) : a, H = V(P.H), tubes = [], buds = [], N = k => Math.round(V(k));
  const limb = (p, d, len, r, lev, max, trop) => {
    const k = lev === 0 ? 7 : lev === 1 ? 5 : 3, st = len / k, T = { lev, q: [[...p, r]] }; tubes.push(T); let az = R() * TAU; const w = P.wob * (1 + lev * .35);
    for (let i = 1; i <= k; i++) {
      d = nrm([d[0] + (R() - .5) * w * 2, d[1] + (R() - .5) * w + trop * (1 - d[1]), d[2] + (R() - .5) * w * 2]); p = [p[0] + d[0] * st, p[1] + d[1] * st, p[2] + d[2] * st]; const t = i / k, rr = r * (1 - .72 * t); T.q.push([...p, rr]);
      if (lev < max && t > (lev ? .18 : .30)) { const m = lev === 0 ? 2 : R() < .75 ? 2 : 1; for (let j = 0; j < m; j++) { az += 2.4 + (R() - .5); const c = rot(rot(d, perp(d), .55 + R() * .55), d, az), l = len * lerp(.62, .34, t) * (.75 + R() * .5); limb(p, c, l, rr * .62, lev + 1, max, trop * .7); } }
      if (lev >= max || (lev === max - 1 && t > .5)) buds.push([p, d]);
    }
  };
  if (P.form === 'cup') {
    const f = Math.min(V(P.fork), H * .45), r = V(P.r), n = N(P.limbs), lean = [(R() - .5) * .10, 1, (R() - .5) * .10], tr = { lev: -1, q: [] }; let p = [0, -.25, 0]; for (let i = 0; i <= 6; i++) { const t = i / 6; tr.q.push([p[0], p[1], p[2], r * (1 + 1.1 * Math.exp(-t * 9)) * (1 - .22 * t)]); p = [p[0] + lean[0] * (f + .25) / 6 + (R() - .5) * .03, p[1] + (f + .25) / 6, p[2] + lean[2] * (f + .25) / 6 + (R() - .5) * .03]; } tubes.push(tr); const top = tr.q[6]; let a = R() * TAU;
    for (let i = 0; i < n; i++) { a += TAU / n * (.8 + R() * .4); const e = V(P.el) * (.8 + R() * .4), d = [Math.cos(a) * Math.sin(e), Math.cos(e), Math.sin(a) * Math.sin(e)], q = tr.q[R() < .3 ? 5 : 6]; limb([q[0], q[1], q[2]], d, (H - f) * (.62 + R() * .16) / Math.max(.72, Math.cos(e * .8)), top[3] * (.52 + R() * .18), 0, P.lv - 1, P.up); }
  } else if (P.form === 'leader') {
    const r = V(P.r), f = V(P.fork), w = V(P.w), n = N(P.nb), tr = { lev: -1, q: [] }, bx = (R() - .5) * .05, bz = (R() - .5) * .05, ph = R() * TAU; for (let i = 0; i <= 12; i++) { const t = i / 12, y = -.25 + (H + .25) * t, k = P.wob * .8 * t; tr.q.push([bx * y + Math.sin(ph + t * 5) * k, y, bz * y + Math.cos(ph * 1.7 + t * 4) * k, r * (1 + .9 * Math.exp(-t * 16)) * (1 - .93 * t) + .012]); } tubes.push(tr); let a = R() * TAU;
    for (let i = 0; i < n; i++) { a += 2.4 + (R() - .5) * .8; const t = i / (n - 1) + (R() - .5) * .02, y = lerp(f, H * .985, clamp(t, 0, 1)), u = (y + .25) / (H + .25) * 12, j = Math.min(11, Math.floor(u)), A = tr.q[j], B = tr.q[j + 1], s = u - j, p = [lerp(A[0], B[0], s), y, lerp(A[2], B[2], s)], e = lerp(P.ang[0], P.ang[1], t) + (R() - .5) * .25, l = w * P.prof(clamp(t, 0, 1)) * (.7 + R() * .55) + .25; limb(p, [Math.cos(a) * Math.sin(e), Math.cos(e), Math.sin(a) * Math.sin(e)], l, Math.max(.012, lerp(A[3], B[3], s) * .42), 1, P.lv, P.up); } buds.push([[tr.q[12][0], H, tr.q[12][2]], [0, 1, 0]]);
  } else if (P.form === 'clump') {
    const n = N(P.canes), w = V(P.w); for (let i = 0; i < n; i++) { const a = R() * TAU, q = Math.sqrt(R()) * w, h = H * (.65 + .4 * R()), o = (.08 + .32 * R()), T = { lev: 2, q: [] }; for (let k = 0; k <= 7; k++) { const t = k / 7, c = o * t * t * h * .5, p = [Math.cos(a) * (q + c), h * t * (1 - .06 * t * t), Math.sin(a) * (q + c)]; T.q.push([...p, V(P.r) * (1 - .8 * t)]); if (t > .34) for (let m = 0; m < 2; m++) { const b = R() * TAU; buds.push([p, nrm([Math.cos(b), .25 - t * .3, Math.sin(b)])]); } } tubes.push(T); }
  } else if (P.form === 'palm') {
    const r = V(P.r), T = { lev: -1, q: [] }, a = R() * TAU, o = R() * .5; for (let i = 0; i <= 9; i++) { const t = i / 9; T.q.push([Math.cos(a) * o * t * t, -.2 + (H + .2) * t, Math.sin(a) * o * t * t, r * (1 + .5 * Math.exp(-t * 12)) * (.9 + .16 * (i % 2))]); } tubes.push(T); const q = T.q[9]; for (let i = 0; i < P.n; i++) { const b = i * 2.4, e = .25 + 1.75 * i / P.n; buds.push([[q[0], q[1] + .1 - .5 * i / P.n, q[2]], [Math.cos(b) * Math.sin(e), Math.cos(e), Math.sin(b) * Math.sin(e)]]); }
  }
  return { H, tubes, buds };
}
function wood(sk, lod, bark, whole) {
  const p = [], n = [], u = [], ix = [], bk = []; for (const { lev, q } of sk.tubes) {
    if (lev > [2, 1, 0][lod]) continue; const S = [[14, 8, 5, 3], [8, 5, 4], [6, 4]][lod][lev + 1] || 3, step = lod === 2 && q.length > 6 ? 3 : lod ? (q.length > 4 ? 2 : 1) : 1, pts = q.filter((_, i) => i % step === 0 || i === q.length - 1); if (pts[0][3] < [0, .012, .03][lod]) continue; let v = 0, X = null; const b0 = p.length / 3;
    pts.forEach((c, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = nrm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]); X = X ? nrm(crs(crs(d, X), d)) : perp(d); const Y = crs(d, X); if (i) v += Math.hypot(c[0] - pts[i - 1][0], c[1] - pts[i - 1][1], c[2] - pts[i - 1][2]); for (let k = 0; k <= S; k++) { const t = k / S * TAU, x = Math.cos(t), y = Math.sin(t), N = [X[0] * x + Y[0] * y, X[1] * x + Y[1] * y, X[2] * x + Y[2] * y], f = lev < 0 && lod === 0 ? 1 + .07 * Math.sin(t * 3 + v * .8) * Math.exp(-Math.max(0, c[1]) * .7) : 1; p.push(c[0] + N[0] * c[3] * f, c[1] + N[1] * c[3] * f, c[2] + N[2] * c[3] * f); n.push(N[0] * 127, N[1] * 127, N[2] * 127, 0); u.push(k / S * Math.max(1, Math.round(c[3] * 7)), v * .45); bk.push(bark); if (i && k < S) { const m = b0 + i * (S + 1) + k; ix.push(m - S - 1, m, m - S, m - S, m, m + 1); } } });
  } return { p: new Float32Array(p), n: new Int8Array(n), u: new Float32Array(u), i: new Uint32Array(ix), b: new Float32Array(bk) };
}
/** Leaf cards. Normals follow the crown, not the card, so light rolls over the whole tree. */
function leaves(list, C, rad, lod, cell, R, card, hang, tint) {
  const p = [], n = [], u = [], ix = [], dp = [], cu = cell % 4 / 4, cv = Math.floor(cell / 4) / 4; const two = lod === 0;
  for (const [q, d, sz] of list) {
    const e = [(q[0] - C[0]) / rad[0], (q[1] - C[1]) / rad[1], (q[2] - C[2]) / rad[2]], dl = Math.hypot(...e), dep = clamp((dl - .22) / .85 + e[1] * .18, .04, 1); let ax = hang ? nrm([d[0] * .22 + (R() - .5) * .18, -1, d[2] * .22 + (R() - .5) * .18]) : nrm([d[0] + (R() - .5) * 1.0 + e[0] * .5, d[1] + (R() - .35) * .8, d[2] + (R() - .5) * 1.0 + e[2] * .5]); const sd = rot(perp(ax), ax, R() * TAU), nn = crs(sd, ax), s = card * sz * (.8 + R() * .4), w = s * .5, fold = two ? .16 * s : 0, b = p.length / 3, rows = two ? [[0, 0], [.55, fold], [1, -fold * .2]] : [[0, 0], [1, 0]]; const fl = nrm([e[0] + ax[0] * .25, e[1] + .25, e[2] + ax[2] * .25]);
    rows.forEach(([t, o], i) => { for (const g of [-1, 1]) { const x = q[0] + ax[0] * s * t + sd[0] * w * g + nn[0] * o, y = q[1] + ax[1] * s * t + sd[1] * w * g + nn[1] * o, z = q[2] + ax[2] * s * t + sd[2] * w * g + nn[2] * o; p.push(x, y, z); n.push(fl[0] * 127, fl[1] * 127, fl[2] * 127, dep * 127); u.push(cu + (.5 + g * .49) * .25, cv + (1 - t * .985 - .008) * .25); dp.push(dep, tint); } if (i) { const m = b + i * 2; ix.push(m - 2, m - 1, m, m, m - 1, m + 1); } });
  } return { p: new Float32Array(p), n: new Int8Array(n), u: new Float32Array(u), i: new Uint32Array(ix), d: new Float32Array(dp) };
}
export function tree(name, seed) {
  const P = SPECIES[name], R = rng(seed), sk = skeleton(P, R); let C = [0, 0, 0], m = 0; for (const [q] of sk.buds) { C[0] += q[0]; C[1] += q[1]; C[2] += q[2]; m++; } C = C.map(x => x / m); const rad = [.5, .5, .5]; for (const [q] of sk.buds) for (let k = 0; k < 3; k++) rad[k] = Math.max(rad[k], Math.abs(q[k] - C[k])); C[1] -= rad[1] * .12;
  const palm = P.form === 'palm', out = [], full = []; for (let i = 0; i < P.n; i++) { const b = sk.buds[palm ? i % sk.buds.length : R() * sk.buds.length | 0], j = palm ? 0 : P.card * .42; full.push([[b[0][0] + (R() - .5) * j, b[0][1] + (R() - .5) * j, b[0][2] + (R() - .5) * j], b[1], 1]); }
  for (let lod = 0; lod < 3; lod++) { const f = [1, .36, .085][lod], sz = [1, 1.45, 2.35][lod], L = palm ? full : full.filter((_, i) => i < P.n * f).map(q => [q[0], q[1], sz]); out.push({ wood: wood(sk, lod, P.bark), leaf: leaves(L, C, rad, lod, P.cell, R, P.card, P.hang, P.tint) }); } return { H: sk.H, lods: out };
}
export function shrub(name, seed) {
  const P = SHRUBS[name], R = rng(seed), L = [], h = P.h * (.85 + R() * .3), w = P.w * (.85 + R() * .3), lump = [R() * 6, R() * 6]; for (let i = 0; i < P.n; i++) { if (P.tuft) { const a = R() * TAU, q = Math.sqrt(R()) * w * .5; L.push([[Math.cos(a) * q, 0, Math.sin(a) * q], nrm([Math.cos(a) * .5, 1.6, Math.sin(a) * .5]), .8 + R() * .5]); continue; } if (P.box) { const x = (R() - .5) * 2, z = (R() - .5) * 2, f = R(), y = f < .45 ? 1 : R(), k = f < .45 ? [x, z] : R() < .5 ? [x, Math.sign(z)] : [Math.sign(x), z]; L.push([[k[0] * w, y * h - .12, k[1] * w * .55], nrm([f < .45 ? 0 : k[0] === Math.sign(x) ? k[0] : 0, f < .45 ? 1 : .15, f < .45 ? 0 : k[1] === Math.sign(z) ? k[1] : 0]), 1]); continue; } const a = R() * TAU, e = Math.acos(1 - R() * 1.15), r = 1 + .13 * Math.sin(a * 3 + lump[0]) * Math.sin(e * 3 + lump[1]), s = Math.sin(e); L.push([[Math.cos(a) * s * w * r * .88, Math.max(.02, Math.cos(e) * h * r * .88), Math.sin(a) * s * w * r * .88], [Math.cos(a) * s, Math.cos(e) + .2, Math.sin(a) * s], 1]); }
  return { leaf: leaves(L, [0, h * .25, 0], [w, h * .8, w], 1, P.cell, R, P.card, 0, .4) };
}
