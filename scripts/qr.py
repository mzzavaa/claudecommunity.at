#!/usr/bin/env python3
"""Write the QR codes of the prompt cards and the event page.

Build:  uv run --with segno python3 scripts/qr.py      (make qr)
Check:  python3 scripts/qr.py --check                  (part of make check, no dependencies)

Every code holds an address on this site, never a prompt: a card's code opens
/prompts/#<id>, where the prompt is shown with a copy button. So a prompt can
change without a new code, and the codes stay small enough to scan from a
screen across a room.

The build writes static/qr/<name>.svg and data/qr.json (name to address).
The check fails when a card in data/prompts.json has no code, a code has no
card, or an address changed.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://claudecommunity.at"
OUT = ROOT / "static" / "qr"
MANIFEST = ROOT / "data" / "qr.json"

# Page paths per language. They must match the content files.
PAGES = {
    "en": {"prompts": "/prompts/", "event": "/vienna-conversation/"},
    "de": {"prompts": "/de/prompts/", "event": "/de/vienna-conversation/"},
}


def expected() -> dict:
    cards = json.loads((ROOT / "data" / "prompts.json").read_text(encoding="utf-8"))["cards"]
    codes = {}
    for lang, pages in PAGES.items():
        codes[f"page-prompts-{lang}"] = BASE + pages["prompts"]
        codes[f"page-prompts-read-{lang}"] = BASE + pages["prompts"] + "#read-it-all"
        codes[f"page-event-{lang}"] = BASE + pages["event"]
        codes[f"page-event-resources-{lang}"] = BASE + pages["event"] + "#resources"
        for card in cards:
            codes[f"prompt-{card['id']}-{lang}"] = f"{BASE}{pages['prompts']}#{card['id']}"
    return codes


def check() -> int:
    want = expected()
    have = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}
    problems = []
    for name, url in want.items():
        if have.get(name) != url:
            problems.append(f"{name}: no code for {url}")
        elif not (OUT / f"{name}.svg").exists():
            problems.append(f"{name}: static/qr/{name}.svg is missing")
    for name in have:
        if name not in want:
            problems.append(f"{name}: a code without a card or page")
    if problems:
        print(">> FAIL: the QR codes are out of date. Run `make qr`.")
        for p in problems:
            print("   " + p)
        return 1
    print(f">> OK: {len(want)} QR codes match the prompt cards and pages")
    return 0


def build() -> int:
    import segno  # only needed to draw

    want = expected()
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.svg"):
        old.unlink()
    for name, url in want.items():
        # Error level M, a quiet zone of 2 modules; the page puts the code on a white tile.
        segno.make(url, error="m", micro=False).save(
            str(OUT / f"{name}.svg"), border=2, dark="#141413", light="#ffffff",
            xmldecl=False, svgns=True, nl=False, omitsize=True,
        )
    MANIFEST.write_text(json.dumps(want, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f">> wrote {len(want)} QR codes to static/qr/ and data/qr.json")
    return 0


if __name__ == "__main__":
    sys.exit(check() if "--check" in sys.argv else build())
