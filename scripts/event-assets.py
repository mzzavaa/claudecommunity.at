#!/usr/bin/env python3
"""Write the slides of an event deck for the event page.

Usage: uv run --with pymupdf --with pillow python3 scripts/event-assets.py EVENT DECK.pdf

EVENT is the name of data/events/EVENT.json. The file lists one alt text per
slide and a "hold" list of slide numbers that are not published. For every
other slide this writes static/events/EVENT/slides/NN.webp (1600 px wide),
and the deck PDF without the held slides. Held slides from an earlier run
are removed.
"""
import json
import sys
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
WIDTH = 1600


def main() -> int:
    if len(sys.argv) != 3:
        print(__doc__)
        return 2
    event, deck = sys.argv[1], Path(sys.argv[2])
    data = json.loads((ROOT / "data" / "events" / f"{event}.json").read_text(encoding="utf-8"))
    hold = set(data.get("hold", []))
    out = ROOT / "static" / "events" / event
    slides = out / "slides"
    slides.mkdir(parents=True, exist_ok=True)

    doc = pymupdf.open(deck)
    if len(doc) != len(data["slides"]):
        print(f"FAIL: the deck has {len(doc)} slides, data/events/{event}.json describes {len(data['slides'])}")
        return 1
    for old in slides.glob("*.webp"):
        old.unlink()
    keep = []
    for i, page in enumerate(doc, 1):
        if i in hold:
            continue
        keep.append(i - 1)
        zoom = WIDTH / page.rect.width
        pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        img.save(slides / f"{i:02d}.webp", "WEBP", quality=82, method=6)

    target = out / data["deck"]
    for old in out.glob("*.pdf"):
        old.unlink()
    if hold:
        doc.select(keep)
    doc.save(target, garbage=4, deflate=True)
    print(f"OK: {len(keep)} slides in {slides.relative_to(ROOT)}, {len(hold)} held, {target.name} written")
    return 0


if __name__ == "__main__":
    sys.exit(main())
