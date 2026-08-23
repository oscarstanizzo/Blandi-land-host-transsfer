import os
import pillow_heif
from PIL import Image

pillow_heif.register_heif_opener()

SRC = "/tmp/zipup"
OUT = "/app/frontend/public/photos"
TARGETS = [600, 1000, 1400, 2000]

JOBS = {
    "IMG_0543.heic": "river-rock-shed-tree",
    "IMG_8324.HEIC": "mulch-bed-spruce-timber-wall",
    "IMG_8347.HEIC": "mulch-bed-picket-fence",
    "IMG_8741.HEIC": "foundation-bed-before",
    "IMG_8769.HEIC": "foundation-bed-after",
    "IMG_9232.heic": "foundation-bed-hydrangeas",
    "IMG_9292.heic": "cedars-rock-strip-fence-line",
    "IMG_9332.heic": "front-bed-hydrangeas-street",
    "IMG_9337.heic": "front-beds-hostas-river-rock",
}

widths, heights = {}, {}
for src, name in JOBS.items():
    im = Image.open(os.path.join(SRC, src)).convert("RGB")
    w, h = im.size
    long_edge = max(w, h)
    per = {}
    for t in TARGETS:
        scale = min(1.0, t / long_edge)
        nw, nh = max(1, round(w * scale)), max(1, round(h * scale))
        out = im.resize((nw, nh), Image.LANCZOS)
        path = os.path.join(OUT, f"{name}-{t}.jpg")
        out.save(path, "JPEG", quality=72, progressive=True, optimize=True, subsampling=2)
        per[t] = (nw, os.path.getsize(path) // 1024)
    widths[name] = {t: per[t][0] for t in TARGETS}
    heights[name] = round(h * min(1.0, 2000 / long_edge))
    print(name, per, "H2000:", heights[name])

print()
for n, w in widths.items():
    print(f'  "{n}": {{ 600: {w[600]}, 1000: {w[1000]}, 1400: {w[1400]}, 2000: {w[2000]} }},')
print()
for n, h in heights.items():
    print(f'  "{n}": {h},')
