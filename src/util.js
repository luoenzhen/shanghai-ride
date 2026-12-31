export const BASE = new URL('./', document.baseURI).href;
export const V = (typeof __VER__ !== 'undefined' ? __VER__ : 'dev');
const Q_ = typeof location === 'object' ? new URLSearchParams(location.search) : null, ls = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { return null; } };
/** Phones and tablets: the browser closes a page that takes too much memory, so they get smaller pictures and copies are dropped once the graphics chip has them. */
export const LITE = !!Q_ && !Q_.has('full') && (Q_.has('lite') || Q_.has('touch') || typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches);
/** How many times in a row the page was closed on us while loading or soon after: each time the next try asks for less. */
export const TRIES = LITE ? Math.min(2, +(Q_.get('tries') ?? ls('shr.tries')) || 0) : 0;
export const tried = ok => LITE && ls('shr.tries', String(ok ? TRIES : TRIES + 1));
const LG = new Set(['assets/rider.bin', 'assets/carts.bin', 'assets/props.glb']);
const url = p => BASE + (LITE ? p === 'data/sky.webp' ? 'assets/lite/vis.webp' : LG.has(p) || /^assets\/.*\.webp$/.test(p) ? p.replace('assets/', 'assets/lite/') : p : p) + '?v=' + V;
export let bytes = { got: 0 };
export async function buf(p, gz = false) {
  const r = await fetch(url(p)); if (!r.ok) throw new Error(p + ' ' + r.status);
  if (gz) { const b = await r.arrayBuffer(); bytes.got += b.byteLength; const h = new Uint8Array(b, 0, 2); if (h[0] !== 31 || h[1] !== 139) return b; return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
  const b = await r.arrayBuffer(); bytes.got += b.byteLength; return b;
}
export const json = async p => (await fetch(url(p))).json();
let busy = 0; const line = [], turn = () => busy < 5 ? (busy++, null) : new Promise(r => line.push(r)), next = () => { const r = line.shift(); r ? r() : busy--; };
export async function img(p) { if (LITE) await turn(); try { const r = await fetch(url(p)); if (!r.ok) throw new Error(p); const b = await r.blob(); bytes.got += b.size; return await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } finally { if (LITE) next(); } }
/** Forget the page's own copy of a picture or array once it has been handed to the graphics chip. */
export const once = x => { if (LITE) x.onUpdate = () => { x.onUpdate = null; const i = x.image; i.close ? i.close() : i.data && (i.data = null); }; return x; };
export const drop = g => { if (LITE) for (const a of [...Object.values(g.attributes), g.index]) a && a.onUpload(function () { this.array = null; }); return g; };
export const assetUrl = url;
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t, damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/** A canvas for painted signs, drawn in full-size units whatever its real size. */
export function sheet(cv, w, h) { const k = LITE ? .5 : 1; cv.width = w * k; cv.height = h * k; const c = cv.getContext('2d'); c.scale(k, k); return c; }
