// Directions along a path, and a rider who can follow them.
import { clamp, wrap, lerp } from './util.js';
import { phase, toLine } from './city.js';
export class Guide {
  constructor(graph, path) {
    this.g = graph; this.P = path; const S = this.S = [0]; for (let i = 1; i < path.length; i++) S.push(S[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][2] - path[i - 1][2])); this.L = S[S.length - 1]; this.s = 0; this.off = 0; this.i = 0;
    // a turn is where the heading 15 m before differs from the heading 15 m after; neighbouring bends are one turn
    const H = s => { const a = this.at(s - 5), b = this.at(s + 5); return Math.atan2(b[0] - a[0], b[2] - a[2]); }, T = []; for (let s = 12; s < this.L - 12; s += 4) { const d = wrap(H(s + 13) - H(s - 13)); if (Math.abs(d) < .62) continue; const l = T[T.length - 1]; if (l && s - l.e < 14) { l.e = s; if (Math.abs(d) > Math.abs(l.a)) { l.a = d; l.s = s; } } else T.push({ s, e: s, a: d }); }
    this.T = []; for (const t of T) { t.nm = this.street(t.s + 20); if (t.nm && t.nm === this.street(t.s - 20) && Math.abs(t.a) < 1.0) continue; this.T.push(t); }
  }
  /** Stop lines along the way. */
  lights() { const o = []; for (let i = 1; i < this.P.length; i++) { const a = this.P[i - 1], b = this.P[i], l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, x = (b[0] - a[0]) / l, z = (b[2] - a[2]) / l; if (Math.max(a[1], b[1]) < .3) for (const e of this.g.stops.values()) { const X = e.x - a[0], Z = e.z - a[2], f = X * x + Z * z; if (f >= 0 && f <= l && Math.abs(X * z - Z * x) < .6 && e.s * x + e.c * z > .97) o.push({ s: this.S[i - 1] + f, off: e.off }); } } return o; }
  at(s) { s = clamp(s, 0, this.L); const S = this.S; let i = 1; while (i < S.length - 1 && S[i] < s) i++; const t = (s - S[i - 1]) / (S[i] - S[i - 1] || 1), a = this.P[i - 1], b = this.P[i]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  street(s) { const p = this.at(s), q = this.at(s + 6), h = Math.atan2(q[0] - p[0], q[2] - p[2]); const n = this.g.nearest(p[0], p[2], w => w.c >= 2 && w.c <= 12 && !!this.g.names[w.nm][0], 1); if (!n || n.d > 14 || Math.abs(Math.sin(n.yaw - h)) > .6) return 0; return n.w.nm; }
  /** Where along the path is this point? Looks a little back and well ahead, so crossings do not confuse it. */
  track(x, z) { const P = this.P, S = this.S; let bd = 1e9; for (let i = Math.max(1, this.i - 2); i < P.length && S[i - 1] < this.s + 90; i++) { const a = P[i - 1], b = P[i], dx = b[0] - a[0], dz = b[2] - a[2], t = clamp(((x - a[0]) * dx + (z - a[2]) * dz) / (dx * dx + dz * dz || 1), 0, 1), d = Math.hypot(x - a[0] - dx * t, z - a[2] - dz * t) + Math.abs(S[i - 1] - this.s) * .02; if (d < bd) { bd = d; this.i = i; this.n = S[i - 1] + (S[i] - S[i - 1]) * t; this.off = d; } } this.s = this.n; }
  next() { const t = this.T.find(t => t.s > this.s + 2); return t ? { d: t.s - this.s, a: t.a, nm: t.nm } : { d: this.L - this.s, a: 0, nm: 0, end: 1 }; }
  /** Steer a rider along the kerb side of the path: returns [steer, wanted speed]. */
  drive(b, cruise, time = 0) {
    const lt = (this.E ||= this.lights()).find(q => q.s > this.s + .4); if (lt && lt.s - this.s < 30) { const d = lt.s - this.s - 1.1, st = phase(lt.off, time), t = this.T.find(t => t.s > lt.s && t.s < lt.s + 40); if (st && !(t && t.a < -.6) && (st === 2 || b.v * b.v / 2 / Math.max(.1, d) < 2.2)) cruise = Math.min(cruise, toLine(d)); }
    const v = Math.max(1, b.v), la = 3.2 + v * .55, p = this.at(this.s + la), q = this.at(this.s + la + 3), dx = q[0] - p[0], dz = q[2] - p[2], l = Math.hypot(dx, dz) || 1; this.wt = (this.wt || 0) - 1; if (this.wt <= 0) { this.wt = 12; const n = this.g.nearest(p[0], p[2], w => w.c >= 2 && w.c <= 12, 1), w = n ? n.w : null; this.o = !w || w.c >= 9 ? .6 : clamp(w.w / 2 - 1.5, .6, 7); if (w && this.g.parked(w)) { const f = Math.cos(n.yaw - Math.atan2(dx, dz)) > 0 ? 1 : -1; if (f === this.g.parked(w)) this.o = w.w / 2 - 2.75; } } let want = this.o; for (const e of this.solid?.() || []) { const ax = e.x - p[0], az = e.z - p[2], f = (ax * dx + az * dz) / l; if (f < -9 || f > 13) continue; const r = (-ax * dz + az * dx) / l, q = Math.abs(Math.sin(e.yaw) * dx + Math.cos(e.yaw) * dz) / l, w = e.hw * q + e.hl * Math.sqrt(Math.max(0, 1 - q * q)) + .75; if (Math.abs(f) < e.hl + 9 && Math.abs(r - want) < w) want = r - w; } this.oo = lerp(this.oo ?? want, want, want < this.oo ? .045 : .02);
    const tx = p[0] - dz / l * this.oo, tz = p[2] + dx / l * this.oo, e = wrap(Math.atan2(tx - b.x, tz - b.z) - b.yaw); const n = this.next(), slow = n.end ? Math.max(2.2, n.d * .35) : n.d < 26 && Math.abs(n.a) > .6 ? Math.max(3.3, 3.2 + n.d * .16) : cruise; return [clamp(-e * 2.4, -1, 1), Math.min(cruise, slow, Math.abs(e) > .7 ? 3 : cruise)];
  }
}
