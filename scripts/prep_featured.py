import os
from PIL import Image, ImageChops

SRC = "/tmp/up"
OUT = "/app/frontend/public/photos"
TARGETS = [600, 1000, 1400, 2000]


def autocrop_bands(im):
    """Remove the uniform letterbox bands an Instagram-story screenshot adds."""
    rgb = im.convert("RGB")
    w, h = rgb.size
    px = rgb.load()

    def row_uniform(y):
        base = px[0, y]
        for x in range(0, w, max(1, w // 40)):
            r, g, b = px[x, y]
            if abs(r - base[0]) > 8 or abs(g - base[1]) > 8 or abs(b - base[2]) > 8:
                return False
        return True

    top = 0
    while top < h - 1 and row_uniform(top):
        top += 1
    bottom = h - 1
    while bottom > top and row_uniform(bottom):
        bottom -= 1
    return rgb.crop((0, top, w, bottom + 1))


JOBS = {
    "IMG_1007.webp": "featured-tree-bed-during",
    "IMG_1010.webp": "featured-deck-before",
    "IMG_1006.webp": "featured-deck-after",
    "IMG_1008.JPG": "featured-cedar-hedge-after",
}

report = {}
for src, name in JOBS.items():
    im = Image.open(os.path.join(SRC, src))
    im = autocrop_bands(im) if src.endswith(".webp") else im.convert("RGB")
    w, h = im.size
    long_edge = max(w, h)
    widths = {}
    for t in TARGETS:
        scale = min(1.0, t / long_edge)
        nw, nh = max(1, round(w * scale)), max(1, round(h * scale))
        out = im.resize((nw, nh), Image.LANCZOS)
        path = os.path.join(OUT, f"{name}-{t}.jpg")
        out.save(path, "JPEG", quality=72, progressive=True, optimize=True, subsampling=2)
        widths[t] = nw
        report.setdefault(name, {})[t] = (nw, nh, os.path.getsize(path))
    report[name]["src"] = (w, h)

for k, v in report.items():
    print(k, v)
