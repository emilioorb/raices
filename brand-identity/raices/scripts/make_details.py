"""Calcula los detalles naranjas de cada logotipo a partir del contorno real de la tipografía."""
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.expanduser("~"), ".claude", "skills", "brand-identity", "scripts"))
import pydeps  # noqa: E402

pydeps.ensure()
from fontTools.pens.recordingPen import DecomposingRecordingPen  # noqa: E402
from fontTools.ttLib import TTFont  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.dirname(HERE)
NS = '<svg xmlns="http://www.w3.org/2000/svg">'


def glyphs(sid):
    with open(os.path.join(WORK, "sets", sid, "logo", "build", "wordmark-glyphs.json"), encoding="utf-8") as fh:
        return json.load(fh)["glyphs"]


def font_path(sid):
    with open(os.path.join(WORK, "sets", sid, "logo", "build", "manifest.json"), encoding="utf-8") as fh:
        return json.load(fh)["font"]["path"]


def accent_path(sid):
    """Contorno de la tilde de la í en coordenadas del logotipo (altura de mayúscula = 100, y hacia abajo)."""
    font = TTFont(font_path(sid))
    cap = font["OS/2"].sCapHeight
    xh = font["OS/2"].sxHeight
    gs = font.getGlyphSet()
    pen = DecomposingRecordingPen(gs)
    gs[font.getBestCmap()[ord("í")]].draw(pen)
    pen_x = glyphs(sid)[2]["pen_x"]
    contours, cur = [], []
    for op, args in pen.value:
        cur.append((op, args))
        if op in ("closePath", "endPath"):
            contours.append(cur)
            cur = []
    k = 100.0 / cap
    cmd = {"moveTo": "M", "lineTo": "L", "qCurveTo": "Q", "curveTo": "C"}
    out = []
    for c in contours:
        ys = [p[1] for _op, args in c for p in args]
        if not ys or min(ys) < xh:
            continue
        for op, args in c:
            if op == "closePath":
                out.append("Z")
            elif op == "qCurveTo" and len(args) > 2:
                pts = list(args)
                for i in range(len(pts) - 2):
                    mid = ((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2)
                    out.append("Q" + " ".join(f"{pen_x + x * k:.2f} {100 - y * k:.2f}" for x, y in (pts[i], mid)))
                out.append("Q" + " ".join(f"{pen_x + x * k:.2f} {100 - y * k:.2f}" for x, y in pts[-2:]))
            else:
                out.append(cmd[op] + " ".join(f"{pen_x + x * k:.2f} {100 - y * k:.2f}" for x, y in args))
    return "".join(out), 100 - xh * k


def orange_accent(sid):
    d, x_top = accent_path(sid)
    g = glyphs(sid)[2]
    cut = (f'<rect id="tilde-fuera" data-op="subtract" data-glyph="3" x="{g["x0"] - 20:.2f}" y="-80" '
           f'width="{g["x1"] - g["x0"] + 60:.2f}" height="{80 + x_top - 3:.2f}"/>')
    return NS + cut + f'<path id="tilde" data-color="brand-2" d="{d}"/></svg>'


def period():
    x1 = glyphs("C")[5]["x1"]
    return NS + f'<circle id="punto" data-color="brand-2" cx="{x1 + 19:.2f}" cy="88" r="12"/></svg>'


details = {"A": orange_accent("A"), "B": orange_accent("B"), "C": period()}
with open(os.path.join(HERE, "details.json"), "w", encoding="utf-8") as fh:
    json.dump(details, fh, ensure_ascii=False, indent=2)
print("details.json escrito")
