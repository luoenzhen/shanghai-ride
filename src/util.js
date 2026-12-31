export const BASE = new URL('./', document.baseURI).href;
export const V = (typeof __VER__ !== 'undefined' ? __VER__ : 'dev');
const url = p => BASE + p + '?v=' + V;
export let bytes = { got: 0 };
export async function buf(p, gz = false) {
  const r = await fetch(url(p)); if (!r.ok) throw new Error(p + ' ' + r.status);
  if (gz) { const b = await r.arrayBuffer(); bytes.got += b.byteLength; const h = new Uint8Array(b, 0, 2); if (h[0] !== 31 || h[1] !== 139) return b; return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
  const b = await r.arrayBuffer(); bytes.got += b.byteLength; return b;
}
export const json = async p => (await fetch(url(p))).json();
export async function img(p) { const r = await fetch(url(p)); if (!r.ok) throw new Error(p); const b = await r.blob(); bytes.got += b.size; return createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); }
export const assetUrl = url;
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t, damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
