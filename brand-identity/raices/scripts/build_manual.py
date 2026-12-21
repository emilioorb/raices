"""Manual de marca de Raíces: amplía el kit de la skill brand-identity.

Uso (después de `brand.py kit raices/sets/A --full`): python scripts/build_manual.py
Sigue el método de los manuales de Rige y Tiku. Agrega contenido, voz y tono, convivencia con la asociación y la
pantalla de sesión; quita íconos e imágenes. Diseño plano: sin sombras ni degradados.
"""
import base64
import html as H
import json
import os
import re
import shutil
import sys

SKILL = os.path.join(os.path.expanduser("~"), ".claude", "skills", "brand-identity", "scripts")
sys.path.insert(0, SKILL)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KIT = os.path.join(ROOT, "kit", "A")
SRC_HTML = os.path.join(ROOT, ".cache", "kit-A.html")
OUT_HTML = os.path.join(ROOT, ".cache", "kit-A-raices.html")
SEAL = os.path.join(os.path.dirname(ROOT), "_site", "site", "logo.png")

AZUL = "#1b4154"
NARANJA = "#f15b30"
NARANJA_TEXTO = "#cd441a"
MUTED = "#4a5a63"

e = H.escape
HEADER = FOOTER = ""


def page(name, subs, title, lede, body):
    sub_html = "".join(f'<li class="{"on" if i == 0 else ""}">{e(s)}</li>' for i, s in enumerate(subs))
    head = re.sub(r"<ol>.*?</ol>", f'<ol><li class="num">[ X ]</li>{sub_html}</ol>', HEADER, flags=re.S)
    return (f'<section class="page " data-name="{name}">\n  {head}\n'
            f'  <div class="head g12"><p class="lede">{lede}</p>'
            f'<h1 class="title" data-role="display" data-fit>{e(title)}</h1></div>{body}\n  {FOOTER}\n</section>')


def spec(rows):
    return '<dl class="spec">' + "".join(f"<dt>{e(a)}</dt><dd>{e(b)}</dd>" for a, b in rows) + "</dl>"


def logo_svg():
    svg = open(os.path.join(KIT, "logo", "full-color.svg"), encoding="utf-8").read()
    ink = [float(v) for v in re.search(r'data-ink="([^"]+)"', svg).group(1).split()]
    box = f'{ink[0]} {ink[1]} {ink[2] - ink[0]} {ink[3] - ink[1]}'
    return re.sub(r'viewBox="[^"]+"', f'viewBox="{box}"', svg, count=1)


def p_contenido(entries):
    half = (len(entries) + 1) // 2
    lists = "".join('<ol class="toc">' + "".join(f"<li><span>{e(t)}</span><b>{n:02d}</b></li>" for t, n in c)
                    + "</ol>" for c in (entries[:half], entries[half:]))
    body = f'<div class="body g12"><div class="side"></div><div class="tocs">{lists}</div></div>'
    return page("contenido", ["Contenido", "Índice"], "Contenido",
                "Manual de marca de Raíces, versión 1.0, diciembre de 2026.", body)


def p_voz():
    rules = [("De usted, con don y doña.", "A las personas mayores, a las familias y al personal."),
             ("Opiniones y vivencias, no datos.", "Se pregunta qué le gustaba, no cómo se llamaba."),
             ("Una consigna a la vez.", "Una oración, una acción y una pausa."),
             ("Trato adulto.", "Sin «abuelito», diminutivos ni voz aniñada."),
             ("Sin promesas clínicas.", "Raíces estimula y acompaña; no diagnostica ni promete mejoras.")]
    rl = "".join(f'<li><b>{i}. {e(a)}</b><span>{e(b)}</span></li>' for i, (a, b) in enumerate(rules, 1))
    tone = [("Saludo", "Buenos días, doña Rosa.", "¡Hola, abuelita linda!"),
            ("Pregunta", "¿Qué compraba usted en la pulpería?", "¿Se acuerda de lo que vimos ayer?"),
            ("Aporte", "Gracias, don Carlos, no sabía eso.", "¡Muy bien, campeón!"),
            ("A la familia", "Pregúntele cómo eran las cosas.", "Pregúntele si se acuerda de hoy."),
            ("Qué es Raíces", "Un programa de estimulación cognitiva inspirado en los principios de la CST.",
             "Una terapia que mejora la memoria.")]
    trs = "".join(f'<tr><th>{e(a)}</th><td>{e(b)}</td><td class="no">{e(c)}</td></tr>' for a, b, c in tone)
    body = ('<div class="body g12"><div class="side"><p class="p">Cálida, respetuosa y costarricense: habla como '
            'una vecina de confianza y trata a cada persona como adulta.</p></div>'
            '<div style="grid-column:5/13;display:flex;flex-direction:column;gap:20px">'
            f'<ol class="rules">{rl}</ol>'
            f'<table class="tbl"><tr><th></th><th>Así sí</th><th>Así no</th></tr>{trs}</table></div></div>')
    return page("voz", ["Voz y tono", "Cinco reglas", "Tono por momento"], "Voz y tono",
                "Cómo habla Raíces en la pantalla, en el guion y en WhatsApp.", body)


def p_convivencia():
    seal = base64.b64encode(open(SEAL, "rb").read()).decode()
    rows = [("Quién firma", "Raíces es un proyecto para el Centro Diurno Asociación Coraje y Esperanza. El escudo "
                            "de la asociación acompaña al logotipo; nunca lo reemplaza."),
            ("Orden", "Primero Raíces, después el escudo, separados por una línea fina."),
            ("Tamaño", "El escudo mide de alto el doble de la altura de las letras de Raíces."),
            ("Colores", "Raíces usa el azul y el naranja de la asociación; por eso conviven sin ajustes."),
            ("No haga", "No meta la palabra dentro del escudo ni use partes del escudo como adorno.")]
    lock = (f'<div class="conv"><div class="cl">{logo_svg()}</div><i></i>'
            f'<img src="data:image/png;base64,{seal}" alt="Escudo de la Asociación Coraje y Esperanza"></div>'
            '<p class="small muted" style="margin-top:12px">El escudo pertenece a la Asociación Coraje y Esperanza; '
            'úselo con su permiso y sin modificarlo.</p>')
    body = ('<div class="body g12"><div class="side">' + spec(rows) + '</div>'
            f'<div style="grid-column:5/13">{lock}</div></div>')
    return page("convivencia", ["Convivencia", "Con la asociación"], "Convivencia",
                "Cómo aparece Raíces junto al escudo de la asociación.", body)


def p_grid():
    frames = [("wide", 12, "TV y computadora", "Desde 1024 px", "12 columnas · medianil 24 · margen 48"),
              ("tab", 8, "Tableta", "De 600 a 1023 px", "8 columnas · medianil 16 · margen 32"),
              ("cel", 4, "Celular", "Menos de 600 px", "4 columnas · medianil 16 · margen 16")]
    out = ""
    for cls, n, name, width, specs in frames:
        out += (f'<figure class="fr-w"><div class="fr {cls}"><div class="c">{"<i></i>" * n}</div>'
                '<div class="c t"><div class="tx"><span class="kw">LA PULPERÍA</span>'
                '<b>¿Qué compraba usted con cinco céntimos?</b></div><div class="ph"></div></div></div>'
                f'<figcaption><b>{e(name)}</b><span>{e(width)}</span><span>{e(specs)}</span></figcaption></figure>')
    body = f'<div class="body g12"><div class="rg">{out}</div></div>'
    return page("grid", ["Retícula", "TV y computadora", "Tableta", "Celular"], "Retícula",
                "La misma pantalla se reacomoda según el ancho: 12, 8 o 4 columnas. "
                "En tableta y celular la foto pasa debajo del texto.", body)


def p_pantalla():
    rules = ["Un solo foco por pantalla: una foto, una palabra clave y una pregunta.",
             "La pregunta y la palabra clave quedan visibles mientras dura la actividad.",
             "Fotos reales y de época. Sin mascotas, confeti ni animaciones de celebración.",
             "Todo plano: sin sombras, degradados ni brillos.",
             "El naranja aparece una vez por pantalla.",
             "Nada depende de leer: cada pantalla tiene su guion hablado y una imagen que permite responder.",
             "Contraste de 7:1 o más entre el texto y el fondo.",
             "No distinga información con azul y verde ni con azul y morado."]
    sizes = [("Pregunta", "Bitter 700", "72 px"), ("Palabra clave", "Bitter 700", "40 px"),
             ("Apoyo", "Bitter 400", "36 px"), ("Botones", "Bitter 700", "28 px")]
    slide = ('<div class="tv"><div class="tvt"><span class="kw">LA PULPERÍA</span>'
             '<h2>¿Qué compraba usted con cinco céntimos?</h2>'
             '<p>Mire la foto y cuéntenos.</p></div>'
             '<div class="ph"><span>Aquí va una foto real<br>(muestra sin imagen)</span></div></div>')
    body = ('<div class="body g12"><div class="side"><ul class="rule-list">'
            + "".join(f"<li>{e(r)}</li>" for r in rules) + '</ul></div>'
            f'<div style="grid-column:5/13;display:flex;flex-direction:column;gap:24px">{slide}'
            '<div><span class="lab">Tamaños en una TV de 1920 × 1080 · punto de partida, se comprueba desde la '
            'última silla</span><div class="tsc">'
            + "".join(f'<div><b>{e(a)}</b><span>{e(b)}</span><span>{e(c)}</span></div>' for a, b, c in sizes)
            + '</div></div></div></div>')
    return page("pantalla", ["Pantalla de sesión", "Reglas", "Tamaños"], "Pantalla de sesión",
                "Lo que el grupo ve en la TV durante la sesión.", body)


EXTRA_CSS = f"""
.spec{{display:grid;grid-template-columns:max-content 1fr;column-gap:20px;row-gap:12px;font-size:15px;line-height:1.45}}
.spec dt{{font-weight:700}} .spec dd{{color:{MUTED}}}
.cover .bottom h1{{font-size:124px;white-space:nowrap}} .cover .bottom .v{{white-space:nowrap}}
.rg{{grid-column:1/13;display:grid;grid-template-columns:1010px 420px 258px;justify-content:space-between;align-items:start}}
.fr-w{{margin:0}} .fr{{position:relative;background:#fff;border:1px solid var(--line);height:500px;color:{AZUL}}}
.fr .c{{position:absolute;top:0;bottom:0;display:grid}}
.fr .c i{{background:color-mix(in srgb,var(--accent) 14%,transparent)}}
.fr .c.t{{top:26px;bottom:26px}} .fr .kw{{display:block;font-weight:700;letter-spacing:.08em;color:{NARANJA_TEXTO}}}
.fr b{{display:block;font-weight:700;line-height:1.12;margin-top:8px}} .fr .ph{{background:#c9d3d9}}
.fr.wide .c{{left:25px;right:25px;grid-template-columns:repeat(12,1fr);column-gap:13px}}
.fr.wide .tx{{grid-column:1/8;align-self:center}} .fr.wide .ph{{grid-column:8/13}} .fr.wide .kw{{font-size:15px}} .fr.wide b{{font-size:38px}}
.fr.tab .c{{left:17px;right:17px;grid-template-columns:repeat(8,1fr);column-gap:9px}}
.fr.cel .c{{left:11px;right:11px;grid-template-columns:repeat(4,1fr);column-gap:11px}}
.fr.tab .c.t,.fr.cel .c.t{{grid-template-rows:auto 1fr;row-gap:18px}}
.fr.tab .tx,.fr.tab .ph{{grid-column:1/9}} .fr.cel .tx,.fr.cel .ph{{grid-column:1/5}}
.fr.tab .kw{{font-size:13px}} .fr.tab b{{font-size:30px}} .fr.cel .kw{{font-size:11px}} .fr.cel b{{font-size:22px}}
.fr-w figcaption{{display:flex;flex-direction:column;gap:3px;margin-top:14px;font-size:14px;color:var(--muted)}}
.fr-w figcaption b{{font-size:18px;color:var(--ink)}}
.small{{font-size:13px}} .muted{{color:var(--muted)}}
.tocs{{grid-column:5/13;display:grid;grid-template-columns:1fr 1fr;column-gap:48px;align-content:start}}
.toc{{list-style:none;margin:0;padding:0}}
.toc li{{display:flex;justify-content:space-between;border-top:1px solid var(--line);padding:12px 0;font-size:20px}}
.toc b{{font-weight:400;font-feature-settings:"tnum"}}
.rules{{list-style:none;margin:0;padding:0}}
.rules li{{display:flex;flex-direction:column;gap:2px;border-top:1px solid var(--line);padding:9px 0}}
.rules b{{font-size:18px;font-weight:700}} .rules span{{color:var(--muted);font-size:15px}}
.tbl{{border-collapse:collapse;width:100%;font-size:15px;line-height:1.4}}
.tbl th,.tbl td{{text-align:left;padding:7px 14px 7px 0;border-bottom:1px solid var(--line);vertical-align:top}}
.tbl tr:first-child th{{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}}
.tbl th{{font-weight:700;white-space:nowrap}}
.tbl td.no{{color:{MUTED};text-decoration:line-through;text-decoration-color:{NARANJA_TEXTO}}}
.conv{{background:#fff;border:1px solid var(--line);padding:56px 48px;display:flex;align-items:center;justify-content:center;gap:40px}}
.conv .cl svg{{height:84px;width:auto;display:block}}
.conv i{{width:1px;height:150px;background:{AZUL}}}
.conv img{{height:150px;width:150px;display:block}}
.tv{{background:#fff;border:1px solid var(--line);aspect-ratio:16/9;max-height:330px;display:grid;grid-template-columns:1.15fr 1fr;column-gap:32px;padding:32px;color:{AZUL}}}
.tvt{{display:flex;flex-direction:column;justify-content:center;gap:12px}}
.tv .kw{{font-size:17px;font-weight:700;letter-spacing:.08em;color:{NARANJA_TEXTO}}}
.tv h2{{font-size:36px;line-height:1.12;font-weight:700;margin:0}}
.tv p{{font-size:20px;margin:0;color:#111e24}}
.ph{{background:#dfe6ea;display:flex;align-items:center;justify-content:center;text-align:center;font-size:14px;color:{MUTED}}}
.tsc{{display:grid;grid-template-columns:repeat(4,1fr);column-gap:20px;margin-top:12px;border-top:1px solid var(--ink);padding-top:14px}}
.tsc div{{display:flex;flex-direction:column;gap:4px}} .tsc b{{font-weight:700}} .tsc span{{color:var(--muted);font-feature-settings:"tnum"}}
"""

TITLES = {"contenido": "Contenido", "idea": "Idea", "voz": "Voz y tono", "logo": "Logotipo",
          "logo-variations": "Variantes", "logo-on-colour": "Sobre color", "convivencia": "Convivencia",
          "colours": "Colores", "typography": "Tipografía", "grid": "Retícula", "pantalla": "Pantalla de sesión",
          "applications": "En uso", "dark-mode": "Modo oscuro", "accessibility": "Contraste"}
NAMES = ["cover", "contenido", "idea", "voz", "logo", "logo-variations", "logo-on-colour", "convivencia", "colours",
         "typography", "grid", "pantalla", "applications", "dark-mode", "accessibility"]
CHAPTERS = ["", "0.1", "1.1", "1.2", "2.1", "2.2", "2.3", "2.4", "3.1", "4.1", "5.1", "5.2", "6.1", "7.1", "7.2"]


def polish(doc):
    doc = re.sub(r"box-shadow:0 1px 2px[^;}]*", "box-shadow:none;border:1px solid var(--line)", doc)
    doc = re.sub(r'<div class="bc">.*?</div></div></div>(?=<div class="soc">)', "", doc, flags=re.S)
    doc = doc.replace("Estimulación cognitiva grupal para centros diurnos de personas mayores",
                      "Estimulación cognitiva grupal")
    doc = re.sub(r'(?<=<div class="blk">)<div class="mk".*?</svg></div>', "", doc, count=1, flags=re.S)
    for old, new in (("cambie al símbolo", "use la «r»"), ("El símbolo sobre", "La «r» sobre"),
                     (" · símbolo</figcaption>", " · la «r»</figcaption>"), ('<li class="">Impresión</li>', ""), ('<div class="acc"></div>', ""),
                     (">raices</div>", ">Raíces</div>"), ("<span>raices · ", "<span>Raíces · "),
                     ("©2026 raices", "©2026 Raíces"), ("Monoespaciada", "Logotipo"), ("--font-mono", "--font-logo"),
                     ("(una sola familia).", "(una sola familia). Caprasimo se usa solo en el logotipo.")):
        doc = doc.replace(old, new)
    return doc


def main():
    global HEADER, FOOTER
    src = open(SRC_HTML, encoding="utf-8").read()
    parts = re.split(r'(?=<section class="page[^"]*" data-name=)', src)
    head_html, sections = parts[0], parts[1:]
    last = sections[-1]
    cut = last.rfind("</section>") + len("</section>")
    sections[-1], tail = last[:cut], last[cut:]
    by = {re.search(r'data-name="([^"]+)"', s).group(1): s for s in sections}
    HEADER = re.search(r'<header class="meta g12">.*?</header>', by["grid"], re.S).group(0)
    FOOTER = re.search(r'<footer class="foot">.*?</footer>', by["grid"], re.S).group(0)
    by.update({"grid": p_grid(), "voz": p_voz(), "convivencia": p_convivencia(), "pantalla": p_pantalla()})
    by["contenido"] = p_contenido([(TITLES[n], i) for i, n in enumerate(NAMES, 1) if n in TITLES and n != "contenido"])
    out = []
    for i, (name, ch) in enumerate(zip(NAMES, CHAPTERS), start=1):
        sec = re.sub(r'<div class="no" data-role="display">\d+</div>',
                     f'<div class="no" data-role="display">{i:02d}</div>', by[name], count=1)
        if ch:
            sec = re.sub(r'<li class="num">\[ [^\]]* \]</li>', f'<li class="num">[ {ch} ]</li>', sec, count=1)
        out.append(sec)
    doc = head_html.replace("</style>", EXTRA_CSS + "</style>", 1) + "\n".join(out) + (tail or "\n</body>\n</html>")
    open(OUT_HTML, "w", encoding="utf-8").write(polish(doc))
    import pydeps
    pydeps.ensure()
    import kit_build
    import render_png
    pages_dir = os.path.join(KIT, "pages")
    shutil.rmtree(pages_dir, ignore_errors=True)
    os.makedirs(pages_dir)
    pdf = os.path.join(KIT, "raices-manual-de-marca.pdf")
    res = render_png.render(OUT_HTML, pages_dir, kit_build.W, kit_build.H, pdf=pdf, pages=True, probe=True, scale=1.0)
    print("pdf", res.get("pdf"), "páginas", len(res.get("pages") or []))
    for key in ("overflow", "text_contrast"):
        if res.get(key):
            print(key, json.dumps(res[key], ensure_ascii=False)[:1500])


if __name__ == "__main__":
    main()
