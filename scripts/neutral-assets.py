"""Neutral images for params.brand_plates = false (hugo.toml).

Writes, into static/images/neutral/:
  og.png               1200x630 Open Graph and Twitter image
  apple-touch-icon.png 180x180 Apple touch icon

Plain Lora lettering (the site's own font, static/fonts, SIL OFL 1.1) on the
site terracotta. No brand-kit plate, no arched "CLAUDE COMMUNITY" mark.

Run: make neutral-assets   (uv run --with pillow python3 scripts/neutral-assets.py)
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "static" / "fonts" / "lora-variable.woff2"
OUT = ROOT / "static" / "images" / "neutral"

TERRACOTTA = (0xD9, 0x77, 0x57)
INK = (0x14, 0x14, 0x13)


def lora(size: int, weight: int) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(str(FONT), size)
    font.set_variation_by_axes([weight])
    return font


def og_image() -> Image.Image:
    img = Image.new("RGB", (1200, 630), TERRACOTTA)
    d = ImageDraw.Draw(img)
    left = 88
    d.text((left, 196), "Claude Community", font=lora(104, 500), fill=INK, anchor="ls")
    d.text((left, 312), "Austria", font=lora(104, 500), fill=INK, anchor="ls")
    d.text((left, 410), "Vienna · Wien", font=lora(54, 400), fill=INK, anchor="ls")
    d.line((left, 474, 1200 - left, 474), fill=INK, width=3)
    d.text((left, 548), "claudecommunity.at", font=lora(38, 600), fill=INK, anchor="ls")
    return img


def touch_icon() -> Image.Image:
    # iOS rounds the corners itself, so the square stays square.
    img = Image.new("RGB", (180, 180), TERRACOTTA)
    d = ImageDraw.Draw(img)
    d.text((90, 94), "C", font=lora(128, 500), fill=INK, anchor="mm")
    return img


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    og_image().save(OUT / "og.png", optimize=True)
    touch_icon().save(OUT / "apple-touch-icon.png", optimize=True)
    for f in sorted(OUT.iterdir()):
        print(f.relative_to(ROOT))


if __name__ == "__main__":
    main()
