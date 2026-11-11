#!/usr/bin/env python3
"""Turn a Sessionize export into data/sessions.json for the voting page.

Only sessions whose speakers ticked the consent checkbox are kept, and of
those only the session id, the title and the abstract. Speaker names, emails
and every other column are dropped and never written anywhere.

Usage (from the repo root; `make sessions` wraps this):

  uv run --with openpyxl python3 scripts/sessionize-import.py EXPORT.xlsx \\
      --round 2027-01 [--closed] [--consent-column "community voting"]

EXPORT is the Sessionize export (Excel, sheet with a "Title" column) or a CSV
saved from it. --consent-column matches the column header of the consent
checkbox, case-insensitive, as a substring. --closed writes the round as
closed: the page shows the sessions, the Worker refuses new votes.
"""

from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from datetime import date
from pathlib import Path

ID_HEADERS = ("session id", "id")
TITLE_HEADERS = ("title",)
ABSTRACT_HEADERS = ("description", "abstract")
TRUTHY = {"yes", "true", "1", "x", "ja", "checked", "y"}
OUT = Path("data/sessions.json")


def read_rows(path: Path) -> list[dict[str, str]]:
    if path.suffix.lower() == ".csv":
        with path.open(newline="", encoding="utf-8-sig") as f:
            return [{k.strip(): (v or "").strip() for k, v in row.items() if k} for row in csv.DictReader(f)]
    try:
        from openpyxl import load_workbook
    except ImportError:
        sys.exit("Excel needs openpyxl: uv run --with openpyxl python3 scripts/sessionize-import.py ...")
    wb = load_workbook(path, read_only=True, data_only=True)
    for ws in wb.worksheets:
        rows = list(ws.iter_rows(values_only=True))
        if not rows:
            continue
        headers = [str(h).strip() if h is not None else "" for h in rows[0]]
        if any(h.lower() in TITLE_HEADERS for h in headers):
            return [
                {h: ("" if v is None else str(v).strip()) for h, v in zip(headers, row) if h}
                for row in rows[1:]
                if any(v is not None for v in row)
            ]
    sys.exit(f"No sheet with a 'Title' column in {path}")


def pick(headers: list[str], wanted: tuple[str, ...], label: str) -> str:
    for w in wanted:
        for h in headers:
            if h.lower() == w:
                return h
    sys.exit(f"No {label} column. Columns found: {', '.join(headers)}")


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("export", type=Path)
    ap.add_argument("--round", required=True, help="voting round id, e.g. 2027-01 (letters, digits, - and _)")
    ap.add_argument("--consent-column", default="community voting")
    ap.add_argument("--closed", action="store_true")
    args = ap.parse_args()

    if not re.fullmatch(r"[A-Za-z0-9_-]{1,32}", args.round):
        sys.exit("--round: use letters, digits, - and _ only (max 32)")

    rows = read_rows(args.export)
    if not rows:
        sys.exit("The export has no sessions.")
    headers = list(rows[0].keys())
    id_col = pick(headers, ID_HEADERS, "session id")
    title_col = pick(headers, TITLE_HEADERS, "title")
    abstract_col = pick(headers, ABSTRACT_HEADERS, "description/abstract")
    consent_cols = [h for h in headers if args.consent_column.lower() in h.lower()]
    if len(consent_cols) != 1:
        sys.exit(f"Need exactly one consent column matching {args.consent_column!r}, found {consent_cols or 'none'}. "
                 f"Columns: {', '.join(headers)}")
    consent_col = consent_cols[0]

    sessions, skipped = [], 0
    for row in rows:
        if row.get(consent_col, "").lower() not in TRUTHY:
            skipped += 1
            continue
        sid = re.sub(r"[^A-Za-z0-9_-]", "", row.get(id_col, ""))[:64]
        title = row.get(title_col, "")
        if not sid or not title:
            skipped += 1
            continue
        sessions.append({"id": sid, "title": title, "abstract": row.get(abstract_col, "")})

    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(
        {"round": args.round, "open": not args.closed, "updated": date.today().isoformat(), "sessions": sessions},
        ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{OUT}: {len(sessions)} sessions with consent, {skipped} left out (no consent or no title). "
          f"Round {args.round}, {'closed' if args.closed else 'open'}.")


if __name__ == "__main__":
    main()
