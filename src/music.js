// The music in the rider's earphones. Four original pieces (tools/music.py), streamed only when wanted; one is picked to suit the place and the weather, then they take turns.
import { assetUrl as url } from './util.js';
export const TUNES = [
  { id: 'bund', zh: '外滩的早晨', en: 'Morning on the Bund' }, { id: 'plane', zh: '梧桐树下', en: 'Under the Plane Trees' },
  { id: 'lane', zh: '弄堂雨声', en: 'Rain in the Lane' }, { id: 'neon', zh: '霓虹', en: 'Neon' } ];
export class Music {
  /** `say(tune)` shows the title when a piece begins. */
  constructor(opt, say) { this.o = opt; this.say = say; this.on = false; this.muf = false; this.wait = 0; addEventListener('visibilitychange', () => { if (!this.a) return; if (document.hidden) { this.held = !this.a.paused; this.a.pause(); } else if (this.held && this.on) this.go(); }); for (const k of ['pointerdown', 'keydown', 'touchend']) addEventListener(k, () => { if (this.stuck) { this.stuck = false; this.go(); } }, true); }
  pick() { const o = this.o; return o.mode === 'night' ? 'neon' : o.mode === 'rainday' ? 'lane' : o.place === 'bund' || o.place === 'lujiazui' || o.place === 'beiwaitan' || o.place === 'nanjing' ? 'bund' : 'plane'; }
  /** Needs the running sound context; call it from a click or a key press. */
  start(c) {
    if (!this.o.music || !c) return this.stop(); if (!this.a) { const a = this.a = new Audio(); a.preload = 'auto'; const s = c.createMediaElementSource(a); this.c = c; this.f = c.createBiquadFilter(); this.f.type = 'lowpass'; this.f.frequency.value = 18000; this.f.Q.value = .3; this.g = c.createGain(); this.g.gain.value = 0; s.connect(this.f).connect(this.g).connect(c.destination); a.onended = () => { this.wait = setTimeout(() => this.on && this.play(this.next()), 5000); }; a.onerror = () => { this.on = false; this.say(null); }; }
    if (!this.on) { this.on = true; if (this.id) this.go(); else this.play(this.pick()); } this.level();
  }
  next() { const i = TUNES.findIndex(t => t.id === this.id); return TUNES[(i + 1) % TUNES.length].id; }
  play(id) { clearTimeout(this.wait); this.id = id; this.a.src = url('assets/music/' + id + '.mp3'); this.go(); this.say(TUNES.find(t => t.id === id)); }
  go() { const p = this.a.play(); p && p.catch(e => { if (e.name === 'NotAllowedError') this.stuck = true; }); }
  skip() { if (this.on) this.play(this.next()); }
  stop() { this.on = false; clearTimeout(this.wait); this.say(null); if (!this.a) return; const t = this.c.currentTime; this.g.gain.setTargetAtTime(0, t, .12); setTimeout(() => { if (!this.on) this.a.pause(); }, 500); }
  /** Behind a menu the music goes on, far away. */
  level(muf = this.muf) { this.muf = muf; if (!this.a || !this.on) return; const t = this.c.currentTime, v = this.o.musicVol ** 1.5 * (muf ? .5 : 1); this.g.gain.setTargetAtTime(v, t, .25); this.f.frequency.setTargetAtTime(muf ? 620 : 18000, t, .18); }
}
