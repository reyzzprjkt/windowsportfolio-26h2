#!/usr/bin/env python3
"""
Convert win11React PNG icons (CC0-1.0) to REAL vector SVG via colour tracing.

Source PNGs are staged in icon-sources/ (copied from
github.com/blueedgetechno/win11React, public/img/icon/ + public/img/icon/win/).
Output goes to public/icons/*.svg — traced <path> elements only, no embedded
raster (<image>/base64). Verify with: grep -l "<image" public/icons/*.svg

Usage (vtracer + Pillow needed, e.g. in a venv):
    pip install vtracer pillow
    python3 scripts/convert-icons.py

Method: each 64x64 PNG is upscaled 4x with Lanczos (smooths the pixel steps so
the spline tracer produces clean curves), converted to RGBA, then traced with
vtracer in colour/spline mode. The SVG keeps the upscaled viewBox; browsers
scale it down via CSS, so it stays crisp at any size.
"""
import os
import sys

from PIL import Image
import vtracer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "icon-sources")
OUT = os.path.join(ROOT, "public", "icons")
TMP = os.path.join(ROOT, "icon-sources", ".trace-tmp")
UPSCALE = 4

# output name -> source png (relative to icon-sources/)
MAPPING = {
    "explorer": "explorer.png",
    "edge": "edge.png",
    "store": "store.png",
    "settings": "settings.png",
    "terminal": "terminal.png",
    "notepad": "notepad.png",
    "calculator": "calculator.png",
    "photos": "photos.png",
    "about": "win/user.png",
    "user": "win/user.png",
    "recyclebin": "win/bin.png",
    "recyclebin-empty": "win/bin-em.png",
    "thispc": "win/thispc.png",
    "folder": "win/folder.png",
    "pics": "win/pics.png",
    "docs": "win/docs.png",
    "downloads": "win/down.png",
    "music": "win/music.png",
    "video": "win/vid.png",
    "shield": "win/shield.png",
    "onedrive": "win/onedrive.png",
    "spotify": "spotify.png",
    "github": "github.png",
    "mail": "mail.png",
    "calendar": "calendar.png",
    "camera": "camera.png",
    "code": "code.png",
    "search": "search.png",
    "widget": "widget.png",
    "weather": "weather.png",
    "news": "news.png",
    "people": "people.png",
    "paint": "paint.png",
    "defender": "defender.png",
}

def make_config(**over):
    kw = dict(
        clustering="color-cluster",
        hierarchical="stacked",
        mode="spline",
        filter_speckle=8,
        color_precision=6,
        layer_difference=20,
        corner_threshold=60,
        length_threshold=3.5,
        max_iterations=10,
        splice_threshold=45,
        path_precision=2,
    )
    kw.update(over)
    return vtracer.Config(**kw)


CONFIG = make_config()
# win/* system icons are gradient-heavy; trace them a bit harder so the SVGs
# stay small (verified visually on the contact sheet — still recognisable).
CONFIG_WIN = make_config(filter_speckle=10, layer_difference=24)


def convert(name, rel_src):
    src = os.path.join(SRC, rel_src)
    if not os.path.exists(src):
        print(f"  SKIP {name}: missing {rel_src}")
        return False
    im = Image.open(src).convert("RGBA")
    scale = 3 if rel_src.startswith("win/") else UPSCALE
    big = im.resize((im.width * scale, im.height * scale), Image.LANCZOS)
    tmp_png = os.path.join(TMP, f"{name}.png")
    big.save(tmp_png)
    out_svg = os.path.join(OUT, f"{name}.svg")
    vtracer.convert_file(tmp_png, out_svg, CONFIG_WIN if rel_src.startswith("win/") else CONFIG)
    size = os.path.getsize(out_svg)
    print(f"  {name:18s} <- {rel_src:18s} {size/1024:7.1f} KB")
    return True


def main():
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(TMP, exist_ok=True)
    only = sys.argv[1:] or None
    ok = 0
    for name, rel in MAPPING.items():
        if only and name not in only:
            continue
        if convert(name, rel):
            ok += 1
    print(f"Done: {ok} icons -> {OUT}")


if __name__ == "__main__":
    main()
