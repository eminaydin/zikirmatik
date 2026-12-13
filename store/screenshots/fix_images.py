"""Checks the rendered images and makes the App Store ones acceptable to Apple.

Apple refuses images with an alpha channel, so store images are saved as plain RGB.
Every App Store image must be exactly one of the sizes below.

    python store/screenshots/fix_images.py
"""

from pathlib import Path
import sys

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
STORE = ROOT / "store" / "output" / "ios"
README = ROOT / "docs" / "images"
SIZES = {"1206x2622": (1206, 2622), "1320x2868": (1320, 2868)}

problems = []
count = 0

for path in sorted(STORE.glob("*/*/*.png")):
    expected = SIZES.get(path.parent.name)
    with Image.open(path) as im:
        im.load()
        if im.size != expected:
            problems.append(f"{path.relative_to(ROOT)}: {im.size}, expected {expected}")
        flat = im.convert("RGB")
    flat.save(path, optimize=True)
    count += 1

for path in sorted(README.glob("*/banner.png")):
    with Image.open(path) as im:
        im.load()
        flat = im.convert("RGB")
    flat.save(path, optimize=True)

for path in sorted(README.glob("*/*.png")):
    if path.name == "banner.png":
        continue
    with Image.open(path) as im:
        im.load()
        im.save(path, optimize=True)

print(f"{count} App Store images checked, saved without alpha.")
if problems:
    print("Wrong size:", *problems, sep="\n  ")
    sys.exit(1)
