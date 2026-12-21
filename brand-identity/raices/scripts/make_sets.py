"""Genera sets.json de Raíces: tres rutas solo con la palabra, sin símbolo."""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.dirname(HERE)

AZUL = {"id": "brand-1", "name": "Azul Coraje", "hex": "#1b4154", "source": "measured", "locked": True,
        "usage": "la palabra, títulos, superficies oscuras", "print": {"lab_d50": None, "cmyk": None, "pantone_ref": None}}
NARANJA = {"id": "brand-2", "name": "Naranja Esperanza", "hex": "#f15b30", "source": "measured", "locked": True,
           "usage": "un solo acento: el detalle del logotipo y el botón principal",
           "print": {"lab_d50": None, "cmyk": None, "pantone_ref": None}}
KEPT = {"id": "kept-palette", "why": "Los dos colores son de la Asociación Coraje y Esperanza, por pedido del usuario."}
SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'


def face(family, weights, location, case="as-is", tracking=0, fallback="system-ui, sans-serif"):
    return {"family": family, "source": "google", "license": "OFL-1.1", "weights": weights, "location": location,
            "features": [], "case": case, "tracking": tracking, "fallback": fallback, "file": None}


def palette(name, direction, feels):
    return {"schema": "brand-identity/palette@1", "name": name, "direction": direction,
            "brand": [AZUL, NARANJA], "feels": feels}


def logo(concept, tracking, case):
    return {"type": "wordmark", "concept": concept, "symbol": None,
            "wordmark": {"text": "raíces" if case == "lower" else "Raíces", "role": "display", "location": None,
                         "tracking": tracking, "case": case},
            "monogram": None, "lockups": ["horizontal"], "colors": {"wordmark": "brand-1"}, "tags": ["letterform"],
            "clear_space": {"unit": "cap-height", "multiple": 1, "inferred": True}, "min_size": {"px": 24, "mm": 8}}


def make(sid, name, rec, mechanism, move, differs, axes, mode, display, text, concept, feels, direction, rationale,
         detail, small):
    return {"identity": {
        "set": {"id": sid, "name": name, "recommended": rec, "mechanism": mechanism, "expression_move": move,
                "differs_by": differs},
        "axes": axes, "type": {"pairing_mode": mode, "display": display, "text": text, "mono": None},
        "logo": logo(concept, display["tracking"], display["case"]),
        "palette_build": {"light_bg": "#ffffff"}, "defaults_used": [KEPT], "rationale": rationale},
        "palette": palette(name, direction, feels), "symbol_svg": None, "symbol_small_svg": small,
        "wordmark_detail_svg": detail}


DETAILS = json.load(open(os.path.join(HERE, "details.json"), encoding="utf-8")) if os.path.isfile(
    os.path.join(HERE, "details.json")) else {}


def small(letter, cap=70):
    return (SVG + f'<path id="letra" data-glyphs="{letter}" data-cap="{cap}" data-x="50" data-baseline="85" '
            'data-anchor="middle" data-color="brand-1"/></svg>')


BITTER_T = face("Bitter", [700], {"wght": 700}, tracking=-10, fallback="Rockwell, Georgia, serif")
BITTER = face("Bitter", [400, 700], {"wght": 400}, fallback="Rockwell, Georgia, serif")
CAPRASIMO = face("Caprasimo", [400], {}, case="lower", tracking=-10, fallback="Cooper Black, Georgia, serif")

a = make("A", "Rótulo de pulpería", True,
         "El rótulo pintado a mano de la pulpería: la palabra en letras gordas y blandas con la tilde en naranja, y una letra de remates gruesos, hermana del rótulo, para todo lo que se lee.",
         "La letra de rótulo del logotipo es lo único que suena; se usa solo en el logotipo.",
         "iN2L, Tovertafel y NeuronUP usan sans de software; ninguno tiene una letra de rótulo de barrio.",
         {"warm_cool": -2, "classic_contemporary": -1, "quiet_loud": 1, "friend_authority": -2}, "single-family",
         BITTER_T, BITTER,
         "La palabra pintada como el rótulo de una pulpería, con la tilde en naranja.",
         ["cercana", "de barrio", "digna"], "Azul Coraje en las letras y Naranja Esperanza solo en la tilde y en un acento por pantalla.",
         [{"claim": "Caprasimo sigue la tradición de las letras gruesas de rótulo comercial; evoca la pulpería, que es un tema del programa.", "evidence": "judgement", "source": "https://fonts.google.com/specimen/Caprasimo"},
          {"claim": "Bitter se diseñó para leer en pantalla; sus remates gruesos aguantan la lectura a distancia en la TV.", "evidence": "practice", "source": "https://fonts.google.com/specimen/Bitter"},
          {"claim": "Diseño plano: sin sombras, degradados ni efectos, por decisión del proyecto.", "evidence": "judgement", "source": None}],
         DETAILS.get("A"), small("r"))
a["identity"]["type"]["mono"] = CAPRASIMO
a["identity"]["logo"]["wordmark"].update({"role": "mono", "case": "lower", "tracking": -10, "text": "raíces"})
a["identity"]["logo"]["misuse"] = [{"do": "stretch"}, {"do": "rotate"}, {"do": "effects"}, {"do": "low-contrast"},
                                  {"svg": "logo/misuse-1.svg", "label": "No quite la tilde"},
                                  {"svg": "logo/misuse-2.svg", "label": "No invierta los colores: la tilde es lo único naranja"}]
a["misuse_svgs"] = json.load(open(os.path.join(HERE, "misuse.json"), encoding="utf-8"))
sets = [a]

with open(os.path.join(WORK, "sets.json"), "w", encoding="utf-8") as fh:
    json.dump({"schema": "brand-identity/sets@1", "sets": sets}, fh, ensure_ascii=False, indent=2)
print("sets.json escrito")
