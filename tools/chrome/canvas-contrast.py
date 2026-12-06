"""Contrast of text drawn over Wishpuff's canvas, measured from pixels.

contrast.mjs can't see through a WebGL canvas or the still image, so
captures.mjs (with CONTRAST=1) saves, for each state, the text runs with their
colours and a second capture of the same frame with every glyph transparent.
This reads the pixels behind each run and computes WCAG 2 contrast against
each one. A run passes when its 10th-percentile pixel (the worst tenth of the
backdrop, flames and highlights included) clears 4.5:1, or 3:1 for large text.

    python3 tools/chrome/canvas-contrast.py /tmp/wp/caps [out.md]
"""
import glob
import json
import math
import os
import re
import sys

from PIL import Image


def srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def lin_to_srgb(c):
    c = min(1.0, max(0.0, c))
    return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def oklch_to_rgb(l, c, h):
    return oklab_to_rgb(l, c * math.cos(math.radians(h)), c * math.sin(math.radians(h)))


def oklab_to_rgb(l, a, b):
    l_ = l + 0.3963377774 * a + 0.2158037573 * b
    m_ = l - 0.1055613458 * a - 0.0638541728 * b
    s_ = l - 0.0894841775 * a - 1.2914855480 * b
    L, M, S = l_ ** 3, m_ ** 3, s_ ** 3
    r = 4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S
    g = -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S
    bb = -0.0041960863 * L - 0.7034186147 * M + 1.7076147010 * S
    return [lin_to_srgb(x) * 255 for x in (r, g, bb)]


def lab_to_rgb(L, a, b):
    # CSS Color 4: Lab is D50; adapt to D65 (Bradford) and go to linear sRGB.
    fy = (L + 16) / 116
    fx, fz = fy + a / 500, fy - b / 200
    e, k = 216 / 24389, 24389 / 27
    xr = fx ** 3 if fx ** 3 > e else (116 * fx - 16) / k
    yr = ((L + 16) / 116) ** 3 if L > k * e else L / k
    zr = fz ** 3 if fz ** 3 > e else (116 * fz - 16) / k
    X, Y, Z = xr * 0.3457 / 0.3585, yr, zr * (1 - 0.3457 - 0.3585) / 0.3585
    X, Y, Z = (0.9554734527042182 * X - 0.023098536874261423 * Y + 0.0632593086610217 * Z,
               -0.028369706963208136 * X + 1.0099954580058226 * Y + 0.021041398966943008 * Z,
               0.012314001688319899 * X - 0.020507696433477912 * Y + 1.3303659366080753 * Z)
    r = 3.2409699419045226 * X - 1.537383177570094 * Y - 0.4986107602930034 * Z
    g = -0.9692436362808796 * X + 1.8759675015077202 * Y + 0.04155505740717559 * Z
    bb = 0.05563007969699366 * X - 0.20397695888897652 * Y + 1.0569715142428786 * Z
    return [lin_to_srgb(x) * 255 for x in (r, g, bb)]


def parse_color(s):
    nums = [float(x) for x in re.findall(r"-?[\d.]+", s.replace("%", ""))]
    if s.startswith("oklch"):
        l = nums[0] / 100 if "%" in s.split(" ")[0] else nums[0]
        rgb = oklch_to_rgb(l, nums[1], nums[2])
        alpha = nums[3] if len(nums) > 3 else 1.0
    elif s.startswith("oklab"):
        rgb = oklab_to_rgb(nums[0], nums[1], nums[2])
        alpha = nums[3] if len(nums) > 3 else 1.0
    elif s.startswith("lab"):
        rgb = lab_to_rgb(nums[0], nums[1], nums[2])
        alpha = nums[3] if len(nums) > 3 else 1.0
    elif s.startswith("rgb"):
        rgb = nums[:3]
        alpha = nums[3] if len(nums) > 3 else 1.0
    elif s.startswith("color(srgb"):
        rgb = [x * 255 for x in nums[:3]]
        alpha = nums[3] if len(nums) > 3 else 1.0
    else:
        raise ValueError(s)
    return rgb, alpha


def lum(rgb):
    r, g, b = (srgb_to_lin(x / 255) for x in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def main():
    root = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else None
    rows = []
    for tj in sorted(glob.glob(f"{root}/*/*.text.json")):
        base = tj[: -len(".text.json")]
        bg_path = base + ".bg.png"
        if not os.path.exists(bg_path):
            continue
        data = json.load(open(tj))
        img = Image.open(bg_path).convert("RGB")
        scale = data.get("dpr", 1)
        px = img.load()
        width = base.split("/")[-2]
        state = base.split("/")[-1]
        for run in data["runs"]:
            rgb, alpha = parse_color(run["color"])
            alpha *= run["opacity"]
            vals = []
            for (x, y, w, h) in run["rects"]:
                x0, y0 = max(0, int(x * scale)), max(0, int(y * scale))
                x1, y1 = min(img.width, int((x + w) * scale)), min(img.height, int((y + h) * scale))
                step = max(1, int(min(x1 - x0, y1 - y0) / 24))
                for yy in range(y0, y1, step):
                    for xx in range(x0, x1, step):
                        bgc = px[xx, yy]
                        fg = [alpha * rgb[i] + (1 - alpha) * bgc[i] for i in range(3)]
                        vals.append(ratio(fg, bgc))
            if not vals:
                continue
            vals.sort()
            p10 = vals[int(0.1 * (len(vals) - 1))]
            need = 3.0 if run["large"] else 4.5
            rows.append({"width": width, "state": state, "text": run["text"], "tag": run["tag"], "p10": p10, "min": vals[0], "need": need, "ok": p10 >= need})
    rows.sort(key=lambda r: r["p10"] / r["need"])
    fails = [r for r in rows if not r["ok"]]
    lines = [f"Runs measured: {len(rows)}; failing (10th-percentile pixel under the bar): {len(fails)}", "", "| width | state | text | p10 | min | needs | verdict |", "|---|---|---|---|---|---|---|"]
    for r in rows[:40]:
        lines.append(f"| {r['width']} | {r['state']} | {r['text'].replace('|', '/')} | {r['p10']:.2f} | {r['min']:.2f} | {r['need']} | {'ok' if r['ok'] else 'FAIL'} |")
    text = "\n".join(lines)
    print(text)
    if out:
        open(out, "w").write(text + "\n")
    sys.exit(1 if fails else 0)


main()
