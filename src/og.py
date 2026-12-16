"""OG image + touch icon for The Tape: a cassette drawn in code on a black shell ground. No brand marks."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("TAPE_OUT", "/home/claude/tape")
T = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", s)
W, Hh = 1200, 630
BG, INK, GOLD, RED, TEAL, MUTED, CREAM, SHELL = (20, 18, 16), (241, 233, 216), (242, 182, 50), (240, 86, 44), (31, 143, 134), (167, 159, 144), (244, 236, 216), (30, 27, 24)


def cassette(d, x, y, w, hand="for the drive home", side="A"):
    k = w / 400.0; P = lambda a, b: (x + a * k, y + b * k)
    R = lambda a, b, c, e, **kw: d.rounded_rectangle([P(a, b), P(a + c, b + e)], **kw)
    R(4, 4, 392, 244, radius=14 * k, fill=SHELL, outline=(70, 64, 56), width=max(1, int(2 * k)))
    R(26, 22, 348, 150, radius=8 * k, fill=CREAM)
    for i, col in enumerate((GOLD, RED, TEAL)):
        d.rectangle([P(26, 128 + 12 * i), P(374, 140 + 12 * i)], fill=col)
    if k > .5:
        d.text(P(44, 24), side, font=T("krona-one-latin-400-normal", int(26 * k)), fill=(27, 24, 20))
        f = T("permanent-marker-latin-400-normal", int(19 * k)); tw = d.textlength(hand, font=f)
        d.text((x + 200 * k - tw / 2, y + 38 * k), hand, font=f, fill=(28, 42, 107))
        d.line([P(44, 62), P(356, 62)], fill=(150, 142, 126), width=1)
    R(104, 78, 192, 68, radius=34 * k, fill=(14, 13, 12))
    for cx, r in ((144, 31), (256, 19)):
        d.ellipse([P(cx - r, 112 - r), P(cx + r, 112 + r)], fill=(59, 42, 28))
        d.ellipse([P(cx - 14.5, 112 - 14.5), P(cx + 14.5, 112 + 14.5)], fill=(239, 231, 214))
        d.ellipse([P(cx - 6, 112 - 6), P(cx + 6, 112 + 6)], fill=(14, 13, 12))
    d.polygon([P(74, 248), P(92, 190), P(308, 190), P(326, 248)], fill=(33, 30, 27), outline=(70, 64, 56))
    for cx in (128, 272):
        d.ellipse([P(cx - 7, 219), P(cx + 7, 233)], fill=(14, 13, 12))


im = Image.new("RGB", (W, Hh), BG); d = ImageDraw.Draw(im)
cassette(d, 640, 150, 500)
n_src = sys.argv[1] if len(sys.argv) > 1 else ""
d.text((60, 92), "COLD.FYI DEEP DIVE NO. 21", font=T("ibm-plex-mono-latin-600-normal", 20), fill=MUTED)
d.text((56, 130), "THE", font=T("krona-one-latin-400-normal", 92), fill=INK)
d.text((56, 232), "TAPE", font=T("krona-one-latin-400-normal", 92), fill=GOLD)
d.text((60, 400), "How magnetic tape works: reels, cassettes,", font=T("source-serif-4-latin-400-italic", 28), fill=INK)
d.text((60, 438), "mixtapes, the Walkman, VHS and the revival.", font=T("source-serif-4-latin-400-italic", 28), fill=INK)
d.text((60, 530), "TAPE.COLD.FYI" + (f"  ·  {n_src} SOURCES" if n_src else ""), font=T("ibm-plex-mono-latin-600-normal", 20), fill=MUTED)
for i, col in enumerate((TEAL, RED, GOLD)):
    d.rectangle([0, Hh - 8 * (i + 1), W, Hh - 8 * i], fill=col)
im.save(f"{OUT}/og.png", optimize=True)
ic = Image.new("RGB", (180, 180), BG); cassette(ImageDraw.Draw(ic), 14, 42, 152)
ic.save(f"{OUT}/apple-touch-icon.png")
print("og ok")
