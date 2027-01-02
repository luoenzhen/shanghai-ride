"""The music in the rider's earphones: four original pieces, written out below and played with sampled instruments of the Fluid R3 soundfont
(Frank Wen, CC BY 3.0, as packed by gleitz/midi-js-soundfonts). Percussion is synthesised here.   python3 music.py <folder with *-mp3.js> <out folder>"""
import sys, re, base64, subprocess, math, os, tempfile
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
SF, OUT = sys.argv[1], sys.argv[2]; SR = 44100; rng = np.random.default_rng(5); SEM = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11); NM = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"]
def num(s): m = re.match(r"([A-G])([b#]?)(-?\d)", s); return SEM[m[1]]+{"": 0, "b": -1, "#": 1}[m[2]]+12*(int(m[3])+1)
_raw, _pcm, _ref = {}, {}, {}
def level(ins):   # instruments were recorded at different loudness: bring each to the same
    if ins not in _ref: l = [sample(ins, k)[:int(.6*SR)] for k in ((36, 40, 43) if 'bass' in ins else (62, 67, 72, 76))]; _ref[ins] = .085/np.sqrt(np.mean([(a**2).mean() for a in l]))
    return _ref[ins]
def sample(ins, n):
    if (ins, n) in _pcm: return _pcm[ins, n]
    if ins not in _raw: _raw[ins] = dict(re.findall(r'"([A-G]b?\d)": "data:audio/mp3;base64,([^"]+)"', open(f"{SF}/{ins}.js").read()))
    k = NM[n % 12]+str(n//12-1); p = subprocess.run(["ffmpeg", "-v", "error", "-i", "-", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], input=base64.b64decode(_raw[ins][k]), capture_output=True, check=True).stdout
    a = np.frombuffer(p, np.float32).reshape(-1, 2).copy(); e = np.abs(a).max(1); s = int(np.argmax(e > e.max()*.02)); _pcm[ins, n] = a[max(0, s-60):]; return _pcm[ins, n]
class Song:
    def __init__(s, bpm, bars, swing=0., per=4): s.b = 60/bpm; s.sw = swing; s.n = int((bars*per*s.b+5)*SR); s.dry = np.zeros((s.n, 2), np.float32); s.wet = np.zeros((s.n, 2), np.float32); s.per = per; s.stem = {}
    def t(s, beat):
        f = beat % 1; w = s.sw
        return (int(beat)+(f*(1+w) if f <= .5 else .5*(1+w)+(f-.5)*(1-w)))*s.b
    def mix(s, a, at, g, pan, send):
        i = int(max(0, at)*SR); a = a[:max(0, s.n-i)]; th = (pan+1)*math.pi/4; G = np.array([math.cos(th), math.sin(th)], np.float32)*1.414*g; s.dry[i:i+len(a)] += a*G; s.wet[i:i+len(a)] += a*G*send
    def note(s, ins, n, beat, dur, v=.7, pan=0, send=.25, rel=.25, late=0., att=0., tight=.007):
        a = sample(ins, n); L = (s.t(beat+dur)-s.t(beat)); m = min(len(a), int((L+rel)*SR)); a = a[:m].copy(); r = min(m, int(rel*SR)); a[m-r:] *= np.linspace(1, 0, r)[:, None]**1.6
        if att: k = min(m, int(att*SR)); a[:k] *= np.linspace(0, 1, k)[:, None]
        if v < .6: a = sosfilt(butter(1, 1800+v*9000, fs=SR, output="sos"), a, axis=0).astype(np.float32)   # softer notes are darker
        g_ = v**1.4*level(ins); s.stem[ins] = s.stem.get(ins, 0)+float((a**2).sum())*g_*g_; s.mix(a, s.t(beat)+late+rng.normal(0, tight), g_, pan, send)
    def line(s, ins, text, beat, v=.7, oct=0, grace=0., legato=.96, **k):
        """'C5:1.5 D5:.5 -:1 F5:2' — note and length in beats; ~ before a note bends in from the scale tone below, ! accents."""
        for w in text.replace("|", " ").split():
            p, d = w.split(":"); d = float(d)
            if p[0] != "-":
                a = 1.12 if "!" in p else 1.; g = "~" in p; n = num(p.strip("~!"))+12*oct; on = (beat % s.per == 0)*.05
                if g: s.note(ins, n-2, beat-.10, .12, v*.6, **{**k, "rel": .05})
                s.note(ins, n, beat, d*legato, min(1, (v+on)*a*rng.uniform(.93, 1.05)), **k)
            beat += d
        return beat
    def hit(s, kind, beat, v=.5, pan=0, send=.12): s.stem['drums'] = s.stem.get('drums', 0)+float((drum(kind)**2).sum())*v*v; s.mix(drum(kind), s.t(beat)+rng.normal(0, .004), v*rng.uniform(.85, 1.1), pan, send)
    def done(s, name, room=2.2, warm=9000, level=-17.):
        n = int(room*SR); t = np.arange(n)/SR; ir = rng.normal(0, 1, (n, 2))*np.exp(-t*6.0/room)[:, None]; ir = sosfilt(butter(2, [260, 5200], "band", fs=SR, output="sos"), ir, axis=0); ir[:int(.018*SR)] = 0; ir /= np.sqrt((ir**2).sum(0))
        w = np.stack([fftconvolve(s.wet[:, c], ir[:, c])[:s.n] for c in (0, 1)], 1); x = s.dry+w*1.5; x = sosfilt(butter(1, warm, fs=SR, output="sos"), x, axis=0); x = sosfilt(butter(2, 32, "high", fs=SR, output="sos"), x, axis=0)
        k = int(.02*SR); e = np.sqrt(np.convolve((x**2).mean(1), np.ones(k)/k, "same")+1e-9); act = e > e.max()*.03; x *= 10**(level/20)/np.sqrt((x[act]**2).mean()); x = np.tanh(x*1.05)/1.05; end = np.nonzero(np.abs(x).max(1) > 2e-3)[0][-1]+1; x = x[:end]; f = int(1.2*SR); x[-f:] *= np.linspace(1, 0, f)[:, None]
        pk = np.abs(x).max(); x *= min(1, .93/pk); p = f"{OUT}/{name}.mp3"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-c:a", "libmp3lame", "-b:a", "128k", p], input=x.astype(np.float32).tobytes(), check=True); print(name, "%.0f s" % (len(x)/SR), "peak %.2f" % np.abs(x).max(), os.path.getsize(p)//1024, "KB", {k: round(10*math.log10(v/max(s.stem.values()))) for k, v in s.stem.items()})
_dr = {}
def drum(k):
    if k in _dr: return _dr[k]
    t = np.arange(int(.9*SR))/SR; N = rng.normal(0, 1, len(t)); bp = lambda lo, hi, x=N: sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x)
    a = dict(kick=lambda: np.sin(2*np.pi*(48*t+5.5*(1-np.exp(-t*34))))*np.exp(-t*9)*.9, brush=lambda: bp(900, 6500)*np.minimum(t/.012, 1)*np.exp(-t*15)*.33, sweep=lambda: bp(1500, 5200)*np.sin(np.pi*np.minimum(t/.42, 1))**2*.10,
             hat=lambda: bp(7000, 13000)*np.exp(-t*55)*.28, ride=lambda: (bp(5200, 9800)*.14+.035*sum(np.sin(2*np.pi*f*t) for f in (3170, 4230, 5390, 6740)))*np.exp(-t*6.5)*.7, shaker=lambda: bp(5200, 10500)*np.sin(np.pi*np.minimum(t/.085, 1))*.20,
             rim=lambda: (np.sin(2*np.pi*1680*t)*.5+bp(1200, 3600)*.35)*np.exp(-t*70)*.55, snare=lambda: bp(700, 7200)*np.exp(-t*19)*.30+np.sin(2*np.pi*186*t)*np.exp(-t*26)*.25, wood=lambda: np.sin(2*np.pi*870*t)*np.exp(-t*46)*.45)[k]()
    _dr[k] = np.repeat(a[:, None], 2, 1).astype(np.float32); return _dr[k]
Q = {"maj9": (4, 7, 11, 14), "m9": (3, 7, 10, 14), "m7": (3, 7, 10, 12), "13": (4, 10, 14, 21), "7b9": (4, 10, 13, 19), "6": (4, 7, 9, 14), "m6": (3, 7, 9, 14), "sus": (5, 10, 14, 19), "add9": (4, 7, 12, 14), "maj7": (4, 7, 11, 12), "5": (7, 12, 14, 19)}
def chords(text, per=4):
    o, b = [], 0
    for bar in text.split("|"):
        c = bar.split(); d = per/len(c)
        for x in c: m = re.match(r"([A-G]b?)(.*)", x); o.append((b, d, num(m[1]+"2"), Q[m[2]])); b += d
    return o, int(b)
def voice(root, q, lo=52, prev=None):   # nearest inversion to the chord before
    pc = [(root+i) % 12 for i in q]; best = None
    for r in range(4):
        v = []; n = lo
        for p in pc[r:]+pc[:r]:
            while n % 12 != p: n += 1
            v.append(n); n += 1
        c = sum(abs(a-b) for a, b in zip(v, prev)) if prev else abs(sum(v)/4-61)
        if best is None or c < best[0]: best = (c, v)
    return best[1]
def part(names): return [num(n) for n in names.split()]

# 1 — 外滩的早晨 / Morning on the Bund: a slow swing with clarinet and vibraphone, the dance-hall Shanghai of old
def bund():
    A = "Fmaj9 | Dm9 | Gm9 | C13 | Am7 | D7b9 | Gm9 C13 | F6"; B = "Bbmaj9 | Bbm6 | Am7 | D7b9 | Gm9 | Gm9 C13 | Fmaj9 | Gm9 C13"; form = [A, A, B, A, A, B, A]; ch, n = chords("|".join(form)); s = Song(86, n//4+2, .28)
    a1 = "C5:1.5 D5:.5 F5:2 | A5:1 G5:.5 F5:.5 D5:2 | D5:.5 F5:.5 G5:1 A5:1.5 G5:.5 | ~E5:3 -:1 | C5:1.5 D5:.5 E5:1 G5:1 | ~A5:1.5 G5:.5 F#5:.5 D5:1.5 | D5:1 F5:.5 D5:.5 C5:1 A4:1 | F4:3 -:1"
    a2 = "-:.5 C5:.5 D5:.5 F5:.5 A5:2 | C6:1 A5:.5 G5:.5 F5:2 | G5:1 A5:.5 G5:.5 F5:1 D5:1 | C5:2.5 -:1.5 | -:.5 E5:.5 G5:.5 A5:.5 C6:1.5 A5:.5 | A5:1 Gb5:.5 E5:.5 D5:2 | F5:1 D5:.5 F5:.5 G5:1 E5:1 | F5:3 -:1"
    b1 = "D5:2 F5:1 A5:1 | Db6:2 Bb5:1 G5:1 | C6:1.5 A5:.5 G5:1 E5:1 | ~Gb5:3 -:1 | Bb5:1.5 A5:.5 G5:1 F5:1 | D5:1 F5:1 E5:1 C5:1 | A4:1 C5:1 E5:1 G5:1 | F5:1.5 D5:.5 E5:1.5 -:.5"
    for i, (m, ins, v) in enumerate([(a1, "clarinet", .60), (a2, "clarinet", .62), (b1, "muted_trumpet", .50), (a1, "vibraphone", .74), (a2, "vibraphone", .74), (b1, "clarinet", .62), (a1, "clarinet", .58)]): s.line(ins, m, i*32, v, pan=-.15 if ins == "clarinet" else .2, send=.34, rel=.9 if ins == "vibraphone" else .16, att=.012, late=.012)
    for i in (1, 5): s.line("vibraphone", "-:7 A5:.5 C6:.5 | -:3 | -:4 | -:1 E5:.5 G5:.5 Bb5:1 -:2", i*32, .46, pan=.35, send=.5, rel=1.2)
    prev = None
    for b, d, r, q in ch:
        prev = voice(r, q, 52, prev); k = b < 64
        for at, l, v in ((0, 1.4, .46), (1.5, .9, .36)) if d > 2 else ((0, 1.2, .44),):
            for j, x in enumerate(prev): s.note("acoustic_grand_piano", x, b+at, l, v*(1 if j else .9), pan=-.25+.12*j, send=.24, rel=.4, tight=.009)
        nx = next((c[2] for c in ch if c[0] == b+d), ch[0][2]); low = lambda x: x if x >= 29 else x+12; r0 = low(r-0 if r < 41 else r-12)
        walk = [r0, r0+q[0], r0+7, low((nx if nx < 41 else nx-12))-1] if d > 2 else [r0, r0+7]
        for j, x in enumerate(walk):
            if b < 32 and j % 2: continue
            s.note("acoustic_bass", x, b+j, .95 if b >= 32 else 1.9, .80, pan=.05, send=.06, rel=.09)
    for b in range(16, n):
        s.hit("ride", b, .26, .3); b % 2 and s.hit("ride", b+.5, .17, .3); b % 2 and s.hit("brush", b, .40, -.1); s.hit("sweep", b, .8, -.15)
        if b % 4 == 0 and b >= 32: s.hit("kick", b, .17)
    for j, x in enumerate(part("F2 C3 A3 C4 E4 G4 C5 F5")): s.note("acoustic_grand_piano", x, n+j*.14, 4, .5, send=.4, rel=1.6)
    s.done("bund", 1.9, 8500)

# 2 — 梧桐树下 / Under the plane trees: guitar, guzheng and flute in D
def plane():
    A = "Dadd9 | Gmaj9 | Bm7 | A6 | Gmaj9 | Dadd9 | Em9 | Asus"; B = "Bm9 | Gmaj9 | Dadd9 | A6 | Bm9 | Gmaj9 | Em9 | Asus"; form = [A, A, B, A, B, A, A]; ch, n = chords("|".join(form)); s = Song(98, n//4+2)
    a1 = "F#5:1 A5:.5 B5:.5 A5:2 | D5:.5 E5:.5 F#5:1 E5:2 | F#5:1 A5:.5 B5:.5 D6:1.5 B5:.5 | A5:3 -:1 | B5:1 A5:.5 F#5:.5 E5:1 D5:1 | F#5:1.5 E5:.5 D5:2 | E5:1 F#5:.5 A5:.5 F#5:1 E5:1 | E5:3 -:1"
    a2 = "A5:1 B5:.5 D6:.5 B5:1 A5:1 | F#5:1 E5:.5 D5:.5 E5:2 | D5:.5 E5:.5 F#5:.5 A5:.5 B5:1.5 A5:.5 | E5:3 -:1 | D5:1 E5:.5 F#5:.5 A5:1 B5:1 | A5:1 F#5:1 D5:2 | E5:.5 F#5:.5 E5:.5 D5:.5 B4:1 D5:1 | D5:3 -:1"
    b1 = "B5:2 D6:1 B5:1 | A5:1.5 F#5:.5 E5:2 | F#5:1 A5:1 D6:1 E6:1 | ~E6:2 D6:.5 B5:.5 A5:1 | B5:2 D6:1 E6:1 | ~F#6:1.5 E6:.5 D6:1 B5:1 | A5:1 B5:.5 A5:.5 F#5:1 E5:1 | E5:2 A5:2"
    for i, (m, ins, v) in enumerate([(a1, "koto", .84), (a2, "koto", .84), (b1, "flute", .56), (a1, "flute", .55), (b1, "koto", .86), (a2, "flute", .56), (a1, "koto", .80)]): s.line(ins, m, i*32, v, pan=.22 if ins == "koto" else -.18, send=.42, rel=1.1 if ins == "koto" else .18, att=0 if ins == "koto" else .02)
    P = part("D5 E5 F#5 A5 B5 D6 E6 F#6 A6")
    for i in (1, 2, 4, 6):   # a sweep across the strings into the phrase
        for j, x in enumerate(P): s.note("koto", x-12, i*32-1+j*.10, 1.5, .34+.04*j, pan=.35-.05*j, send=.5, rel=1.)
    for i in (2, 3, 5): s.line("koto", "-:3 A5:.5 B5:.5 | -:3.5 D5:.5 | -:3 F#5:.5 A5:.5 | E5:.5 F#5:.5 A5:.5 B5:.5 -:2 | -:3 B5:.5 A5:.5 | -:4 | -:3 E5:.5 D5:.5 | -:1 A4:.5 B4:.5 D5:.5 E5:.5 A5:1", i*32, .56, pan=.3, send=.5, rel=1.2)
    prev = None
    for b, d, r, q in ch:
        prev = voice(r, q, 50, prev); r0 = r if r < 43 else r-12; g = [r0+12 if r0+12 < 50 else r0, *prev]
        for j, (k, v) in enumerate([(0, .62), (2, .44), (3, .46), (1, .42), (4, .50), (2, .42), (3, .46), (1, .40)]): s.note("acoustic_guitar_nylon", g[k], b+j*.5, 1.4, v, pan=-.28, send=.22, rel=.5)
        if b >= 32:
            s.note("acoustic_bass", r0, b, 1.9, .74, send=.05, rel=.12); s.note("acoustic_bass", r0+7 if r0 < 38 else r0, b+2.5, 1.3, .60, send=.05, rel=.12)
        if 64 <= b < n-32:
            for x in prev[1:3]: s.note("string_ensemble_1", x+12, b, 4, .30, pan=.1, send=.5, rel=.8, att=.5)
    for b in range(32, n-16):
        for h in (0, .5): s.hit("shaker", b+h, .30 if h == 0 else .46, .4)
        if b % 4 == 0 or b % 8 == 6: s.hit("kick", b, .30)
        if b % 4 == 2: s.hit("rim", b, .26, -.3)
    for j, x in enumerate(part("D3 A3 D4 F#4 A4 E5 A5 D6")): s.note("koto" if j > 3 else "acoustic_guitar_nylon", x, n+j*.16, 4, .55, send=.5, rel=1.6)
    s.done("plane", 2.3, 11000)

# 3 — 弄堂雨声 / Rain in the lane: piano, bamboo flute and strings, in A minor pentatonic
def lane():
    A = "Am9 | Fmaj9 | Cadd9 | G6 | Am9 | Fmaj9 | Dm9 | Em7"; B = "Fmaj9 | G6 | Em7 | Am9 | Fmaj9 | G6 | Cadd9 | Esus"; form = [A, A, B, A, B, A]; ch, n = chords("|".join(form)); s = Song(70, n//4+2)
    a1 = "E5:1.5 G5:.5 A5:2 | G5:1 E5:.5 D5:.5 C5:2 | E5:1 G5:1 C6:1.5 A5:.5 | G5:3 -:1 | A5:1.5 C6:.5 A5:1 G5:1 | E5:1 D5:.5 E5:.5 C5:2 | D5:1 E5:.5 G5:.5 E5:1 D5:1 | ~E5:3 -:1"
    a2 = "A4:1 C5:.5 D5:.5 E5:2 | G5:1.5 E5:.5 D5:1 C5:1 | D5:.5 E5:.5 G5:1 E5:2 | D5:3 -:1 | C5:1 D5:.5 E5:.5 G5:1 A5:1 | G5:1 E5:1 C5:2 | D5:1 C5:.5 D5:.5 A4:2 | B4:2 E5:2"
    b1 = "A5:2 C6:1 D6:1 | ~B5:1.5 A5:.5 G5:2 | G5:1 B5:1 D6:1 B5:1 | ~C6:2 A5:2 | A5:1 C6:.5 D6:.5 E6:2 | D6:1 B5:1 G5:2 | E5:1 G5:.5 A5:.5 G5:1 E5:1 | E5:2 B4:2"
    for i, (m, ins, v, o) in enumerate([(a1, "acoustic_grand_piano", .62, 0), (a2, "shakuhachi", .50, 0), (b1, "shakuhachi", .52, 0), (a1, "koto", .76, 0), (b1, "acoustic_grand_piano", .66, 0), (a1, "shakuhachi", .50, 0)]): s.line(ins, m, i*32, v, o, pan={"koto": .3, "shakuhachi": -.15}.get(ins, .08), send=.55, rel={"shakuhachi": .3}.get(ins, 1.3), att=.03 if ins == "shakuhachi" else 0, late=.01)
    prev = None
    for b, d, r, q in ch:
        prev = voice(r, q, 50, prev); r0 = r if r < 43 else r-12; run = [r0+12, r0+19, *prev[:3], prev[3], prev[2], prev[1]]
        for j, x in enumerate(run): s.note("acoustic_grand_piano", x, b+j*.5, 2.2, .40+.05*(j == 0)-.02*(j % 2), pan=-.18+.04*j, send=.42, rel=.9, tight=.012)
        if b >= 32:
            for j, x in enumerate([r0+12]+prev[1:]): s.note("string_ensemble_1", x, b, 4.1, .34, pan=-.2+.14*j, send=.6, rel=1., att=.8)
            s.note("acoustic_bass", r0, b, 3.4, .56, send=.1, rel=.3)
    for i in range(2, 6): s.line("celesta", "-:3 E6:.5 G6:.5 | -:4 | -:2 C6:.5 D6:.5 E6:1 | -:4 | -:3 A6:.5 G6:.5 | -:4 | -:2 A5:.5 C6:.5 D6:1 | -:4", i*32, .34, pan=.4, send=.7, rel=1.5)
    for b in range(96, n-32): b % 4 == 0 and s.hit("kick", b, .20); b % 4 == 2 and s.hit("rim", b, .13, .25, .4); s.hit("shaker", b+.5, .17, -.35)
    for j, x in enumerate(part("A2 E3 A3 C4 E4 B4 E5 A5")): s.note("acoustic_grand_piano", x, n+j*.2, 5, .44, send=.6, rel=2.2)
    s.done("lane", 3.2, 7500)

# 4 — 霓虹 / Neon: electric piano, warm pad, jazz guitar and saxophone for the lights after dark
def neon():
    A = "Ebmaj9 | Cm9 | Fm9 | Bb13 | Gm7 | C7b9 | Fm9 | Bbsus Bb13"; B = "Abmaj9 | Gm7 | Fm9 | Ebmaj9 | Abmaj9 | Gm7 C7b9 | Fm9 | Bbsus Bb13"; form = [A, A, B, A, B, A, A]; ch, n = chords("|".join(form)); s = Song(92, n//4+2, .12)
    a1 = "-:.5 Bb4:.5 C5:.5 Eb5:.5 G5:2 | F5:.5 Eb5:.5 C5:1 Bb4:1 -:1 | -:.5 C5:.5 Eb5:.5 F5:.5 Ab5:1.5 G5:.5 | F5:2.5 -:1.5 | -:.5 G5:.5 F5:.5 G5:.5 Bb5:2 | ~Bb5:1 G5:.5 E5:.5 Db5:1 -:1 | C5:1 Eb5:.5 F5:.5 G5:1 F5:1 | Eb5:1.5 F5:.5 D5:2"
    a2 = "G5:1.5 F5:.5 Eb5:1 C5:1 | Eb5:3 -:1 | -:1 F5:.5 G5:.5 Ab5:1 C6:1 | Bb5:2 G5:1 -:1 | Bb5:1 C6:.5 Bb5:.5 G5:1 F5:1 | G5:1 E5:1 C5:1 -:1 | Ab5:1 G5:.5 F5:.5 Eb5:1 C5:1 | Eb5:3 -:1"
    b1 = "C6:1.5 Bb5:.5 G5:2 | Bb5:1 G5:.5 F5:.5 D5:1 -:1 | F5:.5 G5:.5 Ab5:1 C6:1 Eb6:1 | ~D6:1.5 Bb5:.5 G5:2 | C6:1 Eb6:1 C6:.5 Bb5:.5 G5:1 | Bb5:1 G5:1 E5:1 G5:1 | Ab5:1.5 G5:.5 F5:1 C5:1 | Eb5:1 F5:1 D5:1 -:1"
    for i, (m, ins, v, o) in enumerate([(a1, "electric_guitar_jazz", .66, 0), (a2, "electric_guitar_jazz", .68, 0), (b1, "tenor_sax", .46, -1), (a2, "tenor_sax", .46, -1), (b1, "vibraphone", .72, 0), (a1, "tenor_sax", .47, -1), (a2, "electric_guitar_jazz", .64, 0)]): s.line(ins, m, i*32, v, o, pan={"tenor_sax": -.12, "vibraphone": .25}.get(ins, .15), send=.42, rel={"vibraphone": 1.}.get(ins, .2), att=.015 if ins == "tenor_sax" else 0, late=.014)
    prev = None
    for b, d, r, q in ch:
        prev = voice(r, q, 53, prev); hits = ((0, 1.3, .54), (1.5, .4, .40), (2.5, 1.2, .46)) if d > 2 else ((0, 1.6, .50),)
        for at, l, v in hits:
            for j, x in enumerate(prev): s.note("electric_piano_1", x, b+at, l, v, pan=(-.3, .3, -.1, .15)[j], send=.28, rel=.35)
        if b >= 32:
            for x in prev[:3]: s.note("pad_2_warm", x, b, d, .30, send=.5, rel=.9, att=.5)
        r0 = r if 27 < r < 40 else r-12 if r >= 40 else r+12
        for at, l, x, v in ((0, 1.2, r0, .78), (1.5, .4, r0, .58), (2.5, .5, r0+12, .56), (3, .9, r0+7, .62)) if d > 2 else ((0, 1.5, r0, .74),): s.note("electric_bass_finger", x, b+at, l, v, send=.04, rel=.08)
    for b in range(16, n-8):
        q = b % 4
        if q in (0,) or (b % 8 == 6): s.hit("kick", b, .38)
        if q == 2 and b % 8 != 6: s.hit("kick", b+.5, .27)
        if q in (1, 3): s.hit("snare", b, .31, -.05, .25)
        s.hit("hat", b, .28, .3); s.hit("hat", b+.5, .42, .3)
        if b % 16 == 15: s.hit("rim", b+.75, .3, -.4)
    for j, x in enumerate(part("Eb2 Bb2 G3 Bb3 D4 F4 Bb4 Eb5")): s.note("electric_piano_1", x, n+j*.13, 4, .5, send=.5, rel=1.8)
    s.done("neon", 1.8, 9500)
for f in (bund, plane, lane, neon):
    if len(sys.argv) < 4 or f.__name__ in sys.argv[3:]: f()
