#!/usr/bin/env python3
"""Web pictures of an event, with the photographer's credit.

  scripts/event-pictures.py <event> <folder with prepared pictures>

Reads data/events/<event>-pictures.json (file number, descriptions) and writes
static/events/<event>/pictures/<n>.jpg (long side 1600, credit on the picture
and in the metadata) and <n>.webp (small one for the gallery). The folder holds
copies in which name tags of guests are already blurred, never the originals.
"""
import glob, json, re, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

event, src = sys.argv[1:3]
path = f"data/events/{event}-pictures.json"
data = json.load(open(path))
who = data["photographer"]["name"]
out = f"static/events/{event}/pictures"
import os; os.makedirs(out, exist_ok=True)
font_file = next(f for f in ("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf") if os.path.exists(f))
for p in data["pictures"]:
    n = p["n"]
    im = Image.open([f for f in glob.glob(f"{src}/*.jpg") if re.search(rf"{n}(_[A-Za-z]+)?\.jpg$", f)][0]).convert("RGB")
    im.thumbnail((1600, 1600), Image.LANCZOS)
    w, h = im.size
    small = im.copy(); small.thumbnail((10000, 400), Image.LANCZOS)
    small.save(f"{out}/{n}.webp", quality=76, method=6)
    text = f"© {who}"
    font = ImageFont.truetype(font_file, 24)
    x, y = w - 22 - ImageDraw.Draw(im).textlength(text, font=font), h - 44
    shade = Image.new("L", im.size, 0)
    ImageDraw.Draw(shade).text((x, y), text, font=font, fill=255, stroke_width=3)
    shade = shade.filter(ImageFilter.GaussianBlur(4)).point(lambda v: min(200, v * 2))
    im.paste((15, 15, 14), (0, 0), shade)
    ImageDraw.Draw(im).text((x, y), text, font=font, fill=(255, 255, 255))
    exif = Image.Exif()
    exif[0x013B] = who                                   # Artist
    exif[0x8298] = f"(c) {data['year']} {who}. {data['terms']}"  # Copyright
    exif[0x010E] = data["title"]                         # ImageDescription
    im.save(f"{out}/{n}.jpg", quality=82, optimize=True, progressive=True, exif=exif)
    p["w"], p["h"] = w, h
json.dump(data, open(path, "w"), ensure_ascii=False, indent=1); open(path, "a").write("\n")
print(len(data["pictures"]), "pictures")
