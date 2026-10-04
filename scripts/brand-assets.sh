#!/usr/bin/env bash
# Regenerate the Vienna brand plates with the city-community-assets skill and
# write the web versions the site uses into static/images/brand/.
#
#   assets-src/vienna/        the six 1080x1080 PNGs straight from the skill
#   static/images/brand/      WebP at 540 and 1080 px wide for the page,
#                             plus lossless PNGs of the City plate for
#                             Open Graph previews and the Apple touch icon
#
# The plates are brand-exact. This script only resizes and re-encodes them
# losslessly; it never changes colour, crop or proportion.
#
# Needs: uv (runs the generator with Pillow), cwebp (brew install webp).
# Override the skill location with SKILL_DIR=/path/to/city-community-assets.
set -euo pipefail

CITY="${CITY:-Vienna}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/assets-src/$(echo "$CITY" | tr '[:upper:]' '[:lower:]')"
OUT="$ROOT/static/images/brand"

if [ -z "${SKILL_DIR:-}" ]; then
  SKILL_DIR="$(find "$HOME/.claude/skills" -type f -path '*city-community-assets/scripts/generate.py' 2>/dev/null | head -n 1 | xargs -I{} dirname {} | xargs -I{} dirname {})"
fi
if [ -z "$SKILL_DIR" ] || [ ! -f "$SKILL_DIR/scripts/generate.py" ]; then
  echo ">> city-community-assets skill not found. Set SKILL_DIR=/path/to/city-community-assets" >&2
  exit 1
fi
command -v uv >/dev/null || { echo ">> uv is required (brew install uv)" >&2; exit 1; }
command -v cwebp >/dev/null || { echo ">> cwebp is required (brew install webp)" >&2; exit 1; }

echo ">> generating $CITY plates from $SKILL_DIR"
(cd "$SKILL_DIR" && uv run --quiet --with pillow python3 scripts/generate.py "$CITY" --out "$SRC")

mkdir -p "$OUT"
slug_city="$(echo "$CITY" | tr '[:upper:]' '[:lower:]' | tr ' ' '-')"
for type in "City" "Meetup" "Workshop" "Conversation" "Impact Lab" "Build Day"; do
  slug_type="$(echo "$type" | tr '[:upper:]' '[:lower:]' | tr ' ' '-')"
  in="$SRC/$CITY - $type.png"
  for w in 540 1080; do
    cwebp -quiet -lossless -z 9 -resize "$w" 0 "$in" -o "$OUT/$slug_city-$slug_type-$w.webp"
  done
done

# Open Graph image: PNG is the most widely supported format for link previews.
# Apple touch icon: the same City plate, resized to 180 px (no crop).
uv run --quiet --with pillow python3 - "$SRC/$CITY - City.png" "$OUT/$slug_city-city-og.png" "$OUT/apple-touch-icon.png" <<'PY'
import sys
from PIL import Image
src = Image.open(sys.argv[1]).convert("RGB")
src.save(sys.argv[2], optimize=True)
src.resize((180, 180), Image.LANCZOS).save(sys.argv[3], optimize=True)
PY

echo ">> web versions written to static/images/brand/"
ls -1 "$OUT"
