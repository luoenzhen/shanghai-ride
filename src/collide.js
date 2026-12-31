// Solid bodies: every vehicle is an oriented box, and no move may end with two boxes sharing space.
import { clamp } from './util.js';
/** How deep box A sits in box B (0 = apart). The way out for A is left in `out` as [x, z]. */
export const out = [0, 0];
export function depth(ax, az, aS, aC, al, aw, bx, bz, bS, bC, bl, bw) {
  const dx = ax - bx, dz = az - bz, R = al + aw + bl + bw; if (dx > R || dx < -R || dz > R || dz < -R) return 0; let m = 1e9;
  for (let i = 0; i < 4; i++) { const u = i === 0 ? aS : i === 1 ? aC : i === 2 ? bS : bC, v = i === 0 ? aC : i === 1 ? -aS : i === 2 ? bC : -bS, t = dx * u + dz * v, p = al * Math.abs(aS * u + aC * v) + aw * Math.abs(aC * u - aS * v) + bl * Math.abs(bS * u + bC * v) + bw * Math.abs(bC * u - bS * v) - Math.abs(t); if (p <= 0) return 0; if (p < m) { m = p; const s = t < 0 ? -1 : 1; out[0] = u * s; out[1] = v * s; } }
  return m;
}
/** Two bodies, with A imagined at another pose. Bodies are {x,z,y,yaw,hl,hw}. */
export const over = (a, x, z, S, C, b, pad = 0) => Math.abs(a.y - b.y) > 2.2 ? 0 : depth(x, z, S, C, a.hl + pad, a.hw + pad, b.x, b.z, Math.sin(b.yaw), Math.cos(b.yaw), b.hl, b.hw);
/** The first body that would be entered (or entered more deeply than now) by moving A to this pose. */
export function blocker(a, x, z, yaw, list, pad = .05) {
  const S = Math.sin(yaw), C = Math.cos(yaw), S0 = Math.sin(a.yaw), C0 = Math.cos(a.yaw);
  for (const b of list) { if (b === a || b.own === a) continue; const R = a.hl + b.hl + 3; if (Math.abs(b.x - x) > R || Math.abs(b.z - z) > R) continue; const d = over(a, x, z, S, C, b, pad); if (d > 0 && d > over(a, a.x, a.z, S0, C0, b, pad) + 1e-5) return b; }
  return null;
}
/** The space taken by the player: the machine, tilted or lying on its side, and the person when not in the saddle. */
export function playerBodies(p) {
  const S = Math.sin(p.yaw), C = Math.cos(p.yaw), l = Math.sin(p.lean) * .55, w = .36 + Math.abs(Math.sin(p.lean)) * .30, o = [{ x: p.x - C * l + S * .04, z: p.z + S * l + C * .04, y: p.y, yaw: p.yaw, hl: .90, hw: w, v: p.v, own: p, me: 1 }];
  if (p.mode !== 'ride') { const a = p.av, down = p.mode === 'fall' || p.mode === 'getup'; const f = down ? .6 : 0; o.push({ x: a.x + Math.sin(a.yaw) * f, z: a.z + Math.cos(a.yaw) * f, y: a.y, yaw: a.yaw, hl: down ? .80 : .25, hw: down ? .34 : .28, v: 0, own: p, me: 1 }); } return o;
}
export const along = (o, S, C) => o.v ? o.v * (Math.sin(o.yaw) * S + Math.cos(o.yaw) * C) : 0;
export { clamp };
