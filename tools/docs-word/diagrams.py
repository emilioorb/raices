"""Dibuja los diagramas del SRS con la marca de Raíces (plano, azul y naranja, Bitter)."""
import math
import os
import sys

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
BLUE, ORANGE, INK, MUTED, LINE, BAND, WHITE = "#1B4154", "#F15B30", "#1F2A30", "#5F6F78", "#B9C4CA", "#F3F6F7", "#FFFFFF"
W = 1800


def font(size, bold=False):
    return ImageFont.truetype(os.path.join(HERE, "fonts", "Bitter-Bold.ttf" if bold else "Bitter-Regular.ttf"), size)


def canvas(height):
    image = Image.new("RGB", (W, height), WHITE)
    return image, ImageDraw.Draw(image)


def save(image, name):
    image.save(os.path.join(OUT, name), dpi=(288, 288))
    print(name)


def label(draw, xy, text, size=28, bold=False, fill=INK, anchor="mm"):
    draw.text(xy, text, font=font(round(size * 1.3), bold), fill=fill, anchor=anchor)


def box(draw, x, y, w, h, fill=WHITE, outline=BLUE, width=3, radius=14):
    draw.rounded_rectangle([x, y, x + w, y + h], radius=radius, fill=fill, outline=outline, width=width)


def arrow(draw, start, end, color=BLUE, width=4, head=18):
    draw.line([start, end], fill=color, width=width)
    angle = math.atan2(end[1] - start[1], end[0] - start[0])
    left = (end[0] - head * math.cos(angle - 0.45), end[1] - head * math.sin(angle - 0.45))
    right = (end[0] - head * math.cos(angle + 0.45), end[1] - head * math.sin(angle + 0.45))
    draw.polygon([end, left, right], fill=color)


def actor(draw, cx, cy, name):
    draw.ellipse([cx - 26, cy - 92, cx + 26, cy - 40], outline=BLUE, width=5)
    draw.line([(cx, cy - 40), (cx, cy + 30)], fill=BLUE, width=5)
    draw.line([(cx - 44, cy - 12), (cx + 44, cy - 12)], fill=BLUE, width=5)
    draw.line([(cx, cy + 30), (cx - 36, cy + 84)], fill=BLUE, width=5)
    draw.line([(cx, cy + 30), (cx + 36, cy + 84)], fill=BLUE, width=5)
    label(draw, (cx, cy + 122), name, 30, bold=True, fill=BLUE)


def use_cases():
    image, draw = canvas(1020)
    box(draw, 500, 40, 800, 940, fill=BAND, outline=LINE)
    label(draw, (900, 86), "Raíces", 34, bold=True, fill=BLUE)
    cases = ["CU-01 · Conducir la sesión de hoy", "CU-02 · Registrar la sesión", "CU-03 · Enviar el Puente a casa",
             "CU-04 · Generar el informe trimestral", "CU-05 · Guardar y recuperar la copia"]
    centers = [(900, 210 + index * 165) for index in range(5)]
    actors = {"Facilitadora": ((210, 300), [0, 1, 2], 540), "Voluntario": ((210, 640), [0, 1, 2], 540),
              "Coordinadora": ((1590, 710), [3, 4], 1260)}
    for name, ((cx, cy), linked, edge) in actors.items():
        for index in linked:
            draw.line([(cx + (70 if cx < 900 else -70), cy - 10), (edge, centers[index][1])], fill=LINE, width=4)
        actor(draw, cx, cy, name)
    for (cx, cy), text in zip(centers, cases):
        draw.ellipse([cx - 370, cy - 62, cx + 370, cy + 62], fill=WHITE, outline=BLUE, width=4)
        label(draw, (cx, cy), text, 27)
    save(image, "casos-de-uso.png")


def session():
    image, draw = canvas(760)
    label(draw, (100, 60), "Una sesión: 45 minutos, cuatro bloques", 34, bold=True, fill=BLUE, anchor="lm")
    blocks = [("Bienvenida", 10), ("Calentamiento", 5), ("Actividad central", 25), ("Cierre", 5)]
    x, unit = 100, 1600 / 45
    central = None
    for name, minutes in blocks:
        width = minutes * unit
        is_central = name == "Actividad central"
        draw.rectangle([x, 120, x + width, 240], fill=BLUE if is_central else BAND, outline=WHITE, width=6)
        label(draw, (x + width / 2, 180), f"{minutes} min", 30, bold=True, fill=WHITE if is_central else BLUE)
        label(draw, (x + width / 2, 280), name, 26, bold=True, fill=INK)
        if is_central:
            central = x + width / 2
        x += width
    label(draw, (100, 400), "La actividad central trabaja un solo dominio, en rotación por grupo", 30, bold=True, fill=BLUE, anchor="lm")
    arrow(draw, (central, 310), (central, 356), color=ORANGE)
    domains = ["Baúl", "Palabras", "Números", "Categorías", "Creatividad", "Caras y\nlugares", "Sonidos"]
    chip, gap, y = 196, 38, 470
    for index, name in enumerate(domains):
        left = 100 + index * (chip + gap)
        box(draw, left, y, chip, 110)
        lines = name.split("\n")
        for row, text in enumerate(lines):
            label(draw, (left + chip / 2, y + 55 + (row - (len(lines) - 1) / 2) * 34), text, 21, bold=True, fill=BLUE)
        if index < len(domains) - 1:
            arrow(draw, (left + chip + 5, y + 55), (left + chip + gap - 5, y + 55), color=ORANGE, head=13)
    last = 100 + (len(domains) - 1) * (chip + gap) + chip / 2
    draw.line([(last, y + 110), (last, y + 170), (100 + chip / 2, y + 170)], fill=ORANGE, width=4)
    arrow(draw, (100 + chip / 2, y + 170), (100 + chip / 2, y + 118), color=ORANGE)
    label(draw, (900, y + 210), "y vuelta a Baúl", 26, fill=MUTED)
    save(image, "sesion.png")


def ladder():
    image, draw = canvas(900)
    steps = ["1 · Pregunta abierta", "2 · Pista", "3 · Dos opciones", "4 · Respuesta"]
    width, height = 400, 110
    for index, text in enumerate(steps):
        x, y = 80 + index * 410, 60 + index * 140
        last = index == 3
        box(draw, x, y, width, height, fill=BLUE if last else WHITE)
        label(draw, (x + width / 2, y + height / 2), text, 25, bold=True, fill=WHITE if last else BLUE)
        if not last:
            corner = (x + width + 205, y + height / 2)
            draw.line([(x + width, y + height / 2), corner], fill=ORANGE, width=4)
            arrow(draw, corner, (corner[0], y + 140 - 8), color=ORANGE)
    notes = ["Todo el grupo ve la misma pregunta; lo que cambia es la ayuda.",
             "Desde cualquier peldaño se puede pasar directo a la respuesta.",
             "No se vuelve a un peldaño anterior.",
             "Saltar una pregunta pasa a la siguiente sin mostrar la respuesta."]
    for index, text in enumerate(notes):
        draw.ellipse([86, 653 + index * 56, 100, 667 + index * 56], fill=ORANGE)
        label(draw, (122, 660 + index * 56), text, 26, fill=INK, anchor="lm")
    save(image, "escalera-de-apoyos.png")


def entity(draw, x, y, title, fields, width=440):
    height = 64 + 46 * len(fields) + 18
    box(draw, x, y, width, height, radius=10)
    draw.rounded_rectangle([x, y, x + width, y + 64], radius=10, fill=BLUE)
    draw.rectangle([x, y + 40, x + width, y + 64], fill=BLUE)
    label(draw, (x + 24, y + 32), title, 28, bold=True, fill=WHITE, anchor="lm")
    for index, text in enumerate(fields):
        label(draw, (x + 24, y + 64 + 32 + index * 46), text, 25, fill=INK, anchor="lm")
    return height


def relation(draw, start, end, text):
    draw.line([start, end], fill=ORANGE, width=4)
    middle = ((start[0] + end[0]) / 2, (start[1] + end[1]) / 2)
    horizontal = start[1] == end[1]
    label(draw, (middle[0], middle[1] - 26) if horizontal else (middle[0] + 60, middle[1]), text, 24, bold=True, fill=ORANGE)


def data_model():
    image, draw = canvas(960)
    entity(draw, 80, 70, "Grupo", ["nombre"])
    session_height = entity(draw, 680, 70, "Sesión", ["fecha", "dominio", "tema", "si el tema gustó", "nota de la sesión"])
    entity(draw, 80, 560, "Asistente", ["alias (iniciales o apodo)"])
    entity(draw, 680, 560, "Asistencia", ["participación (1 a 3)"])
    relation(draw, (520, 130), (680, 130), "1 a N")
    relation(draw, (300, 198), (300, 560), "1 a N")
    relation(draw, (900, 70 + session_height), (900, 560), "1 a N")
    relation(draw, (520, 620), (680, 620), "1 a N")
    entity(draw, 1280, 70, "Canción", ["título", "letra", "si se evita"])
    entity(draw, 1280, 330, "Marca de tema", ["tema", "tipo de marca"])
    entity(draw, 1280, 545, "Puente a casa", ["fecha del envío", "tema"])
    draw.ellipse([86, 838, 100, 852], fill=ORANGE)
    label(draw, (122, 845), "Todo se guarda solo en el dispositivo del centro.", 26, anchor="lm")
    draw.ellipse([86, 890, 100, 904], fill=ORANGE)
    label(draw, (122, 897), "No se guardan nombres completos, cédulas, teléfonos, diagnósticos ni fotos de las personas.", 26, anchor="lm")
    save(image, "modelo-de-datos.png")


def cycles():
    image, draw = canvas(560)
    start, days, left, right = 4, 32, 120, 1680
    position = lambda day: left + (day - start) / days * (right - left)
    draw.line([(left, 380), (right, 380)], fill=LINE, width=4)
    bars = [("Ciclo 1", 5, 20.5, "La sesión completa y el contenido de fábrica", "RF-01, 02, 03, 04, 06, 08, 12, 13"),
            ("Ciclo 2", 20.5, 36, "Registro, informe y actividades nuevas", "RF-05, 07, 09, 10, 11, 14, 15, 16, 17")]
    for index, (name, begin, end, summary, requirements) in enumerate(bars):
        x1, x2 = position(begin) + 6, position(end) - 6
        box(draw, x1, 90, x2 - x1, 210, fill=BLUE if index == 0 else WHITE)
        color = WHITE if index == 0 else BLUE
        label(draw, ((x1 + x2) / 2, 140), name, 34, bold=True, fill=color)
        label(draw, ((x1 + x2) / 2, 200), summary, 25, fill=color)
        label(draw, ((x1 + x2) / 2, 250), requirements, 24, fill=color)
    marks = [(4, "4 ene", "Dependencias de arranque"), (5, "5 ene", "Inicio"), (20.5, "20 ene", "Aprobación del ciclo 1"),
             (36, "5 feb", "Aprobación del ciclo 2 y entrega")]
    for day, date, text in marks:
        x = position(day)
        draw.ellipse([x - 11, 369, x + 11, 391], fill=ORANGE)
        if day == 5:
            continue
        anchor = "lm" if day == 4 else "rm" if day == 36 else "mm"
        label(draw, (x, 430), date + " de 2027" if day == 36 else date, 27, bold=True, fill=BLUE, anchor=anchor)
        label(draw, (x, 474), text, 24, fill=MUTED, anchor=anchor)
    save(image, "ciclos.png")


os.makedirs(OUT, exist_ok=True)
for draw_diagram in (use_cases, session, ladder, data_model, cycles):
    draw_diagram()
