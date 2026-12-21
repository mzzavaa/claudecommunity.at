#!/usr/bin/env python3
"""Write kit/claude-community-chapter-site.zip from the skill folder.

Reproducible: fixed timestamps and file order, so the zip only changes when
the skill changes. `--check` exits 1 if the committed zip is out of date.
"""
import io
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "kit"
NAME = "claude-community-chapter-site"
OUT = ROOT / f"{NAME}.zip"


def build() -> bytes:
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted((ROOT / NAME).rglob("*")):
            if f.is_file() and not f.name.startswith("."):
                info = zipfile.ZipInfo(f"{NAME}/{f.relative_to(ROOT / NAME)}", (2026, 1, 1, 0, 0, 0))
                info.external_attr = 0o644 << 16
                info.compress_type = zipfile.ZIP_DEFLATED
                z.writestr(info, f.read_bytes())
    return buf.getvalue()


def contents(raw: bytes) -> list:
    """File names, dates and texts. The compressed bytes differ between zlib builds."""
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        return [(i.filename, i.date_time, i.external_attr, z.read(i)) for i in z.infolist()]


data = build()
if "--check" in sys.argv:
    if not OUT.exists() or contents(OUT.read_bytes()) != contents(data):
        print(">> FAIL: kit zip is out of date. Run `make kit`.")
        sys.exit(1)
    print(">> OK: kit zip matches the skill")
else:
    OUT.write_bytes(data)
    print(f">> wrote {OUT.relative_to(ROOT.parent)} ({len(data)} bytes)")
