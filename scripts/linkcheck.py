#!/usr/bin/env python3
"""Check that every internal link in the built site resolves.

Usage: python3 scripts/linkcheck.py [public]

For every .html file under the build directory it collects:
  - href and src attributes
  - every URL in srcset
  - content of og:image / twitter:image meta tags
  - href of <link rel="alternate|canonical|icon|...">

A URL is internal when it is relative, root-relative, or absolute on the
site's own host (taken from hugo.toml baseURL). External URLs, mailto:, tel:,
data: and javascript: are skipped.

An internal URL passes when the target file exists:
  /path/       -> public/path/index.html
  /path        -> public/path, public/path.html or public/path/index.html
  /file.ext    -> public/file.ext
and, when it has a #fragment, the target HTML page has an element with that id
(or an <a name="...">). Exit code 1 lists every broken link.

Plain Python 3 standard library only.
"""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

SKIP_SCHEMES = ("mailto:", "tel:", "data:", "javascript:", "sms:")


def site_host(root: Path) -> str:
    """Read the host from baseURL in hugo.toml next to the build dir."""
    config = root.parent / "hugo.toml"
    if config.is_file():
        m = re.search(r'^\s*baseURL\s*=\s*"([^"]+)"', config.read_text("utf-8"), re.M)
        if m:
            return urlsplit(m.group(1)).netloc.lower()
    return ""


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.links: list[tuple[str, str]] = []  # (attribute, url)
        self.ids: set[str] = set()

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "a" and "name" in a:
            self.ids.add(a["name"])
        for attr in ("href", "src"):
            if attr in a and a[attr].strip():
                self.links.append((f"{tag}[{attr}]", a[attr].strip()))
        if "srcset" in a:
            for part in a["srcset"].split(","):
                url = part.strip().split(" ")[0]
                if url:
                    self.links.append((f"{tag}[srcset]", url))
        if tag == "meta":
            key = a.get("property") or a.get("name") or ""
            if key in ("og:image", "twitter:image", "og:url") and a.get("content"):
                self.links.append((f"meta[{key}]", a["content"].strip()))

    handle_startendtag = handle_starttag


def resolve(root: Path, path: str) -> Path | None:
    """Map a URL path to a file in the build directory, or None."""
    rel = unquote(path).lstrip("/")
    target = root / rel
    candidates = []
    if path.endswith("/") or rel == "":
        candidates.append(target / "index.html")
    else:
        candidates += [target, target.with_name(target.name + ".html"), target / "index.html"]
    for c in candidates:
        try:
            c.resolve().relative_to(root.resolve())
        except ValueError:
            continue  # path escapes the build dir
        if c.is_file():
            return c
    return None


def main() -> int:
    root = Path(sys.argv[1] if len(sys.argv) > 1 else "public")
    if not root.is_dir():
        print(f"linkcheck: build directory '{root}' not found. Run `make build` first.")
        return 2
    host = site_host(root)

    pages = sorted(root.rglob("*.html"))
    parsed: dict[Path, PageParser] = {}

    def parse(p: Path) -> PageParser:
        if p not in parsed:
            pp = PageParser()
            pp.feed(p.read_text("utf-8", errors="replace"))
            parsed[p] = pp
        return parsed[p]

    broken: list[str] = []
    checked = 0
    for page in pages:
        page_url = "/" + page.relative_to(root).as_posix()
        for attr, url in parse(page).links:
            low = url.lower()
            if low.startswith(SKIP_SCHEMES):
                continue
            parts = urlsplit(url)
            if parts.scheme in ("http", "https") or url.startswith("//"):
                if not host or parts.netloc.lower() != host:
                    continue  # external
                path, frag = parts.path or "/", parts.fragment
            else:
                joined = urlsplit(urljoin(page_url, url))
                path, frag = joined.path or "/", joined.fragment
            checked += 1
            target = resolve(root, path)
            where = f"{page.relative_to(root)}: {attr} -> {url}"
            if target is None:
                broken.append(f"{where}  (missing file)")
                continue
            if frag and target.suffix == ".html":
                if unquote(frag) not in parse(target).ids:
                    broken.append(f"{where}  (no element with id '{frag}')")

    if broken:
        print(f"linkcheck: {len(broken)} broken internal link(s) in {len(pages)} pages:")
        for b in broken:
            print("  " + b)
        return 1
    print(f"linkcheck: OK, {checked} internal links in {len(pages)} pages resolve")
    return 0


if __name__ == "__main__":
    sys.exit(main())
