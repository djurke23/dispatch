# Closed eyes for the portraits on the cards: the skin above each eye is stretched down over it, with a dark line of lashes.
# Run: python3 scripts/trepni.py [id ...]   (needs Pillow; no id = everyone). A new hero needs a row: [x, y, half width, half height, tilt] in the 384 px portrait,
# and where that square sits in the big picture (<id>-full.webp, 640x800): CROP = [size, x, y].
from PIL import Image, ImageDraw, ImageFilter
import math, os, sys
EYES = {
 'todorac': [[156, 153, 21, 12, 0], [40, 171, 9, 11, 0]], 'promaja': [[159, 158, 18, 9, 0], [241, 153, 17, 9, 0]],
 'roga': [[203, 208, 18, 9, 3], [269, 212, 17, 9, 0]], 'ajvar': [[176, 197, 23, 10, -3], [92, 210, 15, 10, 0]],
 'drekavka': [[107, 228, 21, 20, 12], [207, 208, 25, 19, -14, 16]], 'moruna': [[182, 133, 23, 10, 22], [248, 164, 15, 9, 18]],
 'mrak': [[103, 167, 17, 9, 0], [161, 166, 15, 9, 0]], 'kvar': [[178, 156, 16, 10, -8], [103, 179, 14, 9, -8]],
 'bezimeni': [[150, 194, 12, 8, 0], [205, 196, 12, 8, 0]], 'vule': [[86, 236, 19, 15, 8], [196, 222, 25, 18, -4]],
 'osma': [[175, 188, 18, 10, -14], [265, 159, 18, 10, -14]], 'dubina': [[195, 177, 19, 10, -8], [116, 195, 15, 9, -8]],
 'soljana': [[122, 166, 18, 10, 14], [195, 186, 15, 9, 14]], 'hush': [[177, 140, 17, 9, 6], [257, 152, 15, 9, 6]],
 'ljiljak': [[136, 266, 22, 13, 0], [221, 266, 22, 13, 0]],
 'luca': [[133, 230, 19, 10, 0], [203, 229, 19, 10, 0]],
 'strmka': [[129, 200, 18, 10, 0], [204, 197, 18, 10, 0]], 'vule-wolf': [[199, 129, 13, 9, 14], [256, 140, 12, 8, 14]]}
CROP = {'todorac': [492, 136, 0], 'promaja': [454, 78, 32], 'roga': [482, 68, 0], 'ajvar': [456, 90, 0], 'drekavka': [546, 46, 36], 'moruna': [502, 122, 12], 'mrak': [508, 110, 60], 'kvar': [454, 96, 28], 'bezimeni': [436, 150, 4], 'vule': [492, 86, 8], 'osma': [512, 0, 20], 'dubina': [512, 64, 0], 'soljana': [512, 76, 0], 'hush': [500, 82, 0], 'strmka': [512, 68, 24], 'luca': [456, 98, 8], 'ljiljak': [504, 68, 72]}
img = os.path.join(os.path.dirname(__file__), '..', 'www', 'img')
for i, eyes in EYES.items():
    if len(sys.argv) > 1 and i not in sys.argv[1:]: continue
    f = f'{img}/{i}-full.webp'; a = Image.open(f if os.path.exists(f) else f'{img}/{i}.webp').convert('RGB'); out = Image.new('RGBA', a.size, (0, 0, 0, 0))
    z, X, Y = CROP.get(i, [0, 0, 0]); kx, ky = (z / 384, z / 384) if z else (a.size[0] / 384, a.size[1] / 384)
    for x, y, w, h, t, *more in eyes:
        x, y, w, h, up = round(X + x * kx), round(Y + y * ky), round(w * kx), round(h * ky), round((more or [0])[0] * ky)
        p = int(max(w, h) * 2.4); c = a.crop((x - p, y - p, x + p, y + p)).rotate(t, Image.BICUBIC)
        lid = c.crop((p - w - 5, p - h - max(5, h // 2) - up, p + w + 5, p - h + 2 - up)).resize((w * 2 + 10, int(h * 1.95)), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.5))
        tile = Image.new('RGBA', c.size, (0, 0, 0, 0)); tile.paste(lid, (p - w - 5, p - h - 1))
        m = Image.new('L', c.size, 0); ImageDraw.Draw(m).ellipse((p - w - 2, p - h - 2, p + w + 2, p + h), fill=255)
        tile.putalpha(m.filter(ImageFilter.GaussianBlur(2.2)))
        s = lid.resize((1, 1)).getpixel((0, 0)); k = tuple(int(v * .32) for v in s[:3])
        ImageDraw.Draw(tile).arc((p - w, p - h * 1.1, p + w, p + h * .72), 18, 162, fill=k + (235,), width=max(2, h // 4))
        tile = tile.rotate(-t, Image.BICUBIC); l, u = max(0, p - x), max(0, p - y)
        out.alpha_composite(tile.crop((l, u, 2 * p, 2 * p)), (x - p + l, y - p + u))
    out.resize((320, 400), Image.LANCZOS).save(f'{img}/{i}-zmur.webp', quality=82, method=6)
