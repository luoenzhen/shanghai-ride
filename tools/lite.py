"""Half-size pictures for phones: site/assets/lite/** mirrors site/assets/** (see LITE in src/util.js). Run after changing any texture."""
import glob, gzip, io, json, os, shutil, struct
from PIL import Image
R = "site/assets/"; O = R + "lite/"; shutil.rmtree(O, ignore_errors=True)
def size(p, w, h):
    b = os.path.basename(p)
    if b == "map.webp": k = .5
    elif b[0] in "gw" and b[1].isdigit(): k = (512 if "_c" in b else 256) / w
    elif b.startswith("veh_"): k = (768 if "_c" in b else 384) / w
    elif b[0] == "p" and b[1].isdigit(): k = (1024 if "_c" in b else 512) / w
    elif b == "vis.webp": k = .66
    else: k = .5 if max(w, h) > 600 else 1
    return max(1, round(w * min(k, 1))), max(1, round(h * min(k, 1)))
def save(i, q): f = io.BytesIO(); i.save(f, "WEBP", quality=q, method=6, exact=True); return f.getvalue()
n0 = n1 = 0
def one(src, dst):
    global n0, n1
    i = Image.open(src); i = i.convert("RGBA" if i.mode in ("RGBA", "LA", "P") else "RGB"); s = size(dst, *i.size); d = save(i.resize(s, Image.LANCZOS) if s != i.size else i, 88 if "_n" in dst or "_m" in dst or "vis" in dst else 82)
    os.makedirs(os.path.dirname(dst), exist_ok=True); open(dst, "wb").write(d); n0 += os.path.getsize(src); n1 += len(d)
for f in sorted(glob.glob(R + "**/*.webp", recursive=True)): one(f, O + f[len(R):])
one("site/data/sky.webp", O + "vis.webp")
def glb(name, mx):  # the same model with smaller pictures inside
    global n0, n1
    d = open(R + name, "rb").read(); z = d[:2] == b"\x1f\x8b"; b = gzip.decompress(d) if z else d
    n = struct.unpack("<I", b[12:16])[0]; j = json.loads(b[20:20 + n]); o = 28 + n; V = j["bufferViews"]; im = {i["bufferView"] for i in j["images"]}; out = bytearray()
    for k, v in enumerate(V):
        c = b[o + v.get("byteOffset", 0):][:v["byteLength"]]
        if k in im:
            i = Image.open(io.BytesIO(c)); s = min(1, mx / max(i.size))
            if s < 1: c = save(i.resize((round(i.width * s), round(i.height * s)), Image.LANCZOS), 86)
        while len(out) % 4: out.append(0)
        v["byteOffset"] = len(out); v["byteLength"] = len(c); out += c
    while len(out) % 4: out.append(0)
    j["buffers"][0]["byteLength"] = len(out); s = json.dumps(j, separators=(",", ":")).encode(); s += b" " * (-len(s) % 4)
    r = struct.pack("<4sIII4s", b"glTF", 2, 28 + len(s) + len(out), len(s), b"JSON") + s + struct.pack("<I4s", len(out), b"BIN\0") + out
    r = gzip.compress(r, 9) if z else r; open(O + name, "wb").write(r); n0 += len(d); n1 += len(r)
glb("rider.bin", 1024); glb("carts.bin", 512); glb("props.glb", 256)
print(f"{n0/1e6:.1f} MB -> {n1/1e6:.1f} MB")
