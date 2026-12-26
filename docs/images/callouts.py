#!/usr/bin/env -S uv run --script
# /// script
# dependencies = ["pillow"]
# ///
"""Puts the numbered callouts on the clean pictures and writes the WebP files the docs pages show.

  docs/images/callouts.py                 every picture in callouts.json
  docs/images/callouts.py topaz/menu      only these

callouts.json maps "<set>/<name>" to:
  from    the clean picture, "<mod>/<name>" (default: the key itself)
  crop    [x, y, width, height] in the clean picture's pixels, or from one text to another:
          {"from": text, "to": text, "pad": [left, top, right, bottom]}; default: all of it
  width   the most pixels across (default 1600)
  dot     the radius of the numbers (default 19); smaller for a crop under 800 px
  marks   the callouts, numbered from 1. Each is one of
          {"text": "Stats", "nth": 0, "side": "left"}   beside that text (left, right, above, below; dx, dy to nudge)
          {"box": ["Overlay", "Misc"], "side": "left"}  a frame around both texts, the number on its side
          {"xy": [x, y]}                                a place in the clean picture, for a game capture
The places of the texts come from the .json beside each clean picture. A text that is gone stops the script,
and so does a picture that another page already shows.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
BLUE, WHITE = (47, 111, 237, 255), (255, 255, 255, 255)
OVER = 3   # drawn larger and scaled down, for smooth edges


def fail(name, what):
    sys.exit(f"{name}: {what}")


def find(texts, name, want, nth=0):
    hits = sorted((t for t in texts if t[0] == want), key=lambda t: (t[2], t[1]))
    if len(hits) <= nth:
        fail(name, f'no text "{want}" ({nth}) in the clean picture; it has {sorted({t[0] for t in texts})}')
    return hits[nth][1:5]


def around(texts, name, wants, pad):
    rs = [find(texts, name, *(w if isinstance(w, list) else [w])) for w in wants]
    l, t = min(r[0] for r in rs) - pad[0], min(r[1] for r in rs) - pad[1]
    return [l, t, max(r[0] + r[2] for r in rs) + pad[2] - l, max(r[1] + r[3] for r in rs) + pad[3] - t]


def make(name, spec):
    clean = os.path.join(HERE, "clean", spec.get("from", name))
    im = Image.open(clean + ".png").convert("RGBA")
    texts = json.load(open(clean + ".json", encoding="utf-8"))["texts"] if os.path.exists(clean + ".json") else []
    crop = spec.get("crop", [0, 0, im.width, im.height])
    if isinstance(crop, dict):
        crop = around(texts, name, [crop["from"], crop["to"]], crop.get("pad", [40, 40, 40, 40]))
    x, y = max(0, crop[0]), max(0, crop[1])
    im = im.crop((x, y, min(im.width, crop[0] + crop[2]), min(im.height, crop[1] + crop[3])))
    k = min(1.0, spec.get("width", 1600) / im.width)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)

    top = Image.new("RGBA", (im.width * OVER, im.height * OVER), (0, 0, 0, 0))
    draw = ImageDraw.Draw(top)
    r = spec.get("dot", 19) * OVER   # the number's circle: about 11 px across on a page 800 px wide, at any crop
    font = ImageFont.load_default(r * 24 // 19)
    for i, m in enumerate(spec.get("marks", []), 1):
        side, gap = m.get("side", "left"), m.get("gap", 14)
        if "xy" in m:
            box, side = [*m["xy"], 0, 0], "on"
        elif "box" in m:
            box = around(texts, name, m["box"], m.get("pad", [16, 12, 16, 12]))
        else:
            box = find(texts, name, m["text"], m.get("nth", 0))
        if not (x <= box[0] + box[2] / 2 <= x + crop[2] and y <= box[1] + box[3] / 2 <= y + crop[3]):
            fail(name, f"callout {i} is outside the picture")
        l, t, w, h = ((box[0] - x) * k * OVER, (box[1] - y) * k * OVER, box[2] * k * OVER, box[3] * k * OVER)
        if "box" in m:
            draw.rounded_rectangle((l, t, l + w, t + h), 8 * OVER, outline=BLUE, width=3 * OVER)
            gap = -19   # the number sits on the frame
        reach = r + gap * OVER
        cx, cy = {"left": (l - reach, t + h / 2), "right": (l + w + reach, t + h / 2), "above": (l + w / 2, t - reach),
                  "below": (l + w / 2, t + h + reach), "on": (l, t)}[side]
        cx, cy = cx + m.get("dx", 0) * k * OVER, cy + m.get("dy", 0) * k * OVER
        if not (r <= cx <= top.width - r and r <= cy <= top.height - r):
            cx, cy = min(max(cx, r + 2 * OVER), top.width - r - 2 * OVER), min(max(cy, r + 2 * OVER), top.height - r - 2 * OVER)
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=BLUE, outline=WHITE, width=2 * OVER)
        draw.text((cx, cy), str(i), WHITE, font, anchor="mm")
    im.alpha_composite(top.resize(im.size, Image.LANCZOS))

    docs, file = name.split("/")
    # QuartzWebsite is a repo of its own beside this one; "page" is the Celestine page.
    out = os.path.join(HERE, {"quartz": "../../../Quartz/QuartzWebsite/docs/assets", "page": "../../celestine/app"}.get(docs, f"../{docs}/docs/assets"))
    path = os.path.normpath(os.path.join(out, file + ".webp"))
    im.convert("RGB").save(path, "WEBP", quality=88, method=6)
    print(f"{os.path.relpath(path, os.path.join(HERE, '../..'))}  {im.width}x{im.height}  {os.path.getsize(path) // 1024} KB")


if __name__ == "__main__":
    specs = json.load(open(os.path.join(HERE, "callouts.json"), encoding="utf-8"))
    shown = {}   # every page has a picture of its own: the same shot twice only as two different crops
    for n, s in specs.items():
        first = shown.setdefault((s.get("from", n), json.dumps(s.get("crop"))), n)
        if first != n:
            fail(n, f"the same picture as {first}")
    for n in sys.argv[1:] or specs:
        make(n, specs[n])
