---
version: 1.0
name: Raíces
description: Sesiones grupales de estimulación cognitiva para personas adultas mayores. Una proyección que se lee desde la última silla y una libreta para quien conduce. Plana, clara y sin celebraciones.
source: brand-identity/raices/kit/A/tokens/tokens.css
colors:
  proj-fondo: "#f8fbfc"
  proj-texto: "#111e24"
  proj-pregunta: "#1b4154"
  proj-clave: "#8f2a0a"
  proj-secundario: "#4b575f"
  proj-tilde: "#f15b30"
  proj-oscuro-fondo: "#071116"
  proj-oscuro-texto: "#f1f3f5"
  proj-oscuro-pregunta: "#a3cce3"
  proj-oscuro-clave: "#fd7b57"
  proj-oscuro-secundario: "#9aa3a8"
  ui-fondo: "#ffffff"
  ui-superficie: "#f8fbfc"
  ui-texto: "#111e24"
  ui-texto-secundario: "#4b575f"
  ui-borde-campo: "#69757c"
  ui-borde: "#e3e7e9"
  ui-borde-tarjeta: "#d0d5d8"
  primario: "#1b4154"
  sobre-primario: "#ffffff"
  enlace: "#ac350e"
  acento: "#cd441a"
  sobre-acento: "#ffffff"
  foco: "#1b4154"
  exito: "#08795e"
  aviso: "#8f5a06"
  error: "#b4312b"
  exito-fondo: "#ecfcf5"
  exito-texto: "#06644d"
  aviso-fondo: "#fff6ec"
  aviso-texto: "#764a04"
  error-fondo: "#fff5f3"
  error-texto: "#922c27"
  ui-oscuro-fondo: "#071116"
  ui-oscuro-superficie: "#111e24"
  ui-oscuro-texto: "#f1f3f5"
  ui-oscuro-texto-secundario: "#9aa3a8"
  ui-oscuro-borde-campo: "#69757c"
  ui-oscuro-borde: "#36434b"
  oscuro-primario: "#6d9bb4"
  oscuro-sobre-primario: "#071116"
  oscuro-enlace: "#fd7b57"
  oscuro-foco: "#6d9bb4"
  oscuro-exito: "#3fc6a0"
  oscuro-aviso: "#e59b37"
  oscuro-error: "#fe8477"
typography:
  proj-bingo:
    fontFamily: Bitter
    fontSize: 320px
    fontWeight: 700
    lineHeight: 1.0
    letterSpacing: -0.02em
    fontFeature: '"tnum"'
  proj-pregunta:
    fontFamily: Bitter
    fontSize: 96px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.01em
  proj-pista:
    fontFamily: Bitter
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0em
  proj-clave:
    fontFamily: Bitter
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: 0em
  ui-titulo:
    fontFamily: Bitter
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.01em
  ui-seccion:
    fontFamily: Bitter
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 1.2
  ui-subtitulo:
    fontFamily: Bitter
    fontSize: 1.375rem
    fontWeight: 700
    lineHeight: 1.3
  ui-notas:
    fontFamily: Bitter
    fontSize: 1.375rem
    fontWeight: 400
    lineHeight: 1.5
  ui-cuerpo:
    fontFamily: Bitter
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.5
  ui-minimo:
    fontFamily: Bitter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0.01em
  impreso-cuerpo:
    fontFamily: Bitter
    fontSize: 12pt
    fontWeight: 400
    lineHeight: 1.45
  impreso-titulo:
    fontFamily: Bitter
    fontSize: 20pt
    fontWeight: 700
    lineHeight: 1.2
rounded:
  none: 0
  sm: 4px
  md: 8px
spacing:
  1: 4px
  2: 8px
  3: 12px
  4: 16px
  5: 24px
  6: 32px
  7: 48px
  8: 64px
  9: 96px
  toque: 48px
  control-sesion: 64px
motion:
  ease-out: cubic-bezier(0.23, 1, 0.32, 1)
  press: 100ms
  fast: 150ms
  base: 200ms
  pantalla: 240ms
  reducido: 120ms
---

# Diseño

Reglas de interfaz de Raíces. Se cumplen en cada pantalla. La fuente de la marca es el manual de Raíces, versión 1.0 (`brand-identity/raices/kit/A/raices-manual-de-marca.pdf`); los requisitos, el SRS (`docs/srs.md`). Si el manual y el SRS chocan, manda el SRS.

Las reglas salen de cruzar el SRS con las skills de diseño (`impeccable`, `frontend-design`, `anti-ui-slop`, `emil-design-eng`, `apple-design`), de color y accesibilidad (`color-expert`, `accessibility`, `mobile-native`), de lenguaje (`copywriting`, `language-demand-analyser`, `udl-lesson-auditor`) y de ciencias del aprendizaje (`cognitive-load-analyser`, `dual-coding-designer`, `explicit-instruction-sequence-builder`, `worked-example-fading-designer`, `retrieval-practice-generator`, `hinge-question-designer`, `feedback-quality-analyser`). Ninguna está probada todavía con el grupo: la prueba en el salón (RNF-07, DEP-08) puede cambiar cifras.

## Idea madre: «El rótulo y la libreta»

El grupo ve un **rótulo de pulpería**: pocas palabras, letra gruesa, fondo liso y una sola tilde naranja. Se lee desde la acera, que aquí es la última silla del salón.

Quien conduce tiene **la libreta del mostrador**: ordenada, a mano y sin adornos. Ahí están el siguiente paso, las notas y el registro.

En la práctica:

- **Lo sencillo es la regla, no el estilo.** El público tiene memoria de trabajo corta, baja visión frecuente y, a veces, poca escolaridad. Cada elemento que no ayuda a conversar estorba.
- **Raíces no evalúa a nadie.** La proyección nunca dice «correcto», nunca cuenta aciertos y nunca muestra en qué peldaño va el grupo. Quien celebra es la facilitadora, con su voz.
- **Primero la vivencia, después el dato** (RN-04). El dato se le pregunta al grupo, nunca a una persona en pantalla.

## Dos superficies

| Superficie | Quién la ve | Dónde | Reglas que mandan |
|---|---|---|---|
| **Proyección** | El grupo, de 10 a 15 personas | TV o proyector a 1920 × 1080, desde 6 a 8 m | Contraste de 7:1 o más (RNF-07); foto, palabra clave y pregunta a la vez (RF-02); nada solo por color (RNF-08) |
| **Quien conduce** | Facilitadora o voluntario | Laptop, tableta o sobre la proyección; desde 360 px | WCAG 2.2 AA (RNF-09); notas en tres partes (RF-06) |

Las personas mayores nunca tocan la aplicación (SRS, sección 2).

## Color

Todos los hex salen de `brand-identity/raices/kit/A/tokens/tokens.css`. Los tokens se copian a `web/src/` cuando entra la primera pantalla y se editan en la paleta del kit, nunca a mano. Superficies planas: sin sombras ni degradados (RNF-12); la elevación se marca con borde.

### Proyección

Clara por defecto, porque el taller es de día. Tiene un **modo «Salón oscuro»** para cuando se apagan las luces: lo cambia quien conduce a mano y no sigue `prefers-color-scheme`, que es preferencia del equipo y no del salón.

| Token | Claro | Oscuro | Uso | Contraste medido (claro · oscuro) |
|---|---|---|---|---|
| `proj-fondo` | `#f8fbfc` | `#071116` | Fondo | — |
| `proj-texto` | `#111e24` | `#f1f3f5` | Pista, letra de canción | 16,35 · 17,15 |
| `proj-pregunta` | `#1b4154` | `#a3cce3` | Pregunta y respuesta | 10,46 · 11,18 |
| `proj-clave` | `#8f2a0a` | `#fd7b57` | Palabra clave, siempre en 700 | 8,07 · 7,40 |
| `proj-secundario` | `#4b575f` | `#9aa3a8` | Créditos de foto, «Paso 2 de 4» | 7,14 · 7,43 |
| `proj-tilde` | `#f15b30` | `#f15b30` | La tilde: barra de 96 × 12 px sobre la palabra clave. Nunca texto | 3,22 · 5,70 (gráfico) |

El blanco puro no se usa de fondo en proyección: deslumbra con el proyector.

### Quien conduce

Clara por defecto. Respeta `prefers-color-scheme` y tiene interruptor manual (`data-theme` en `<html>`), como `tokens.css`.

| Token | Claro | Oscuro | Uso | Contraste (claro · oscuro) |
|---|---|---|---|---|
| `ui-fondo` | `#ffffff` | `#071116` | Página | — |
| `ui-superficie` | `#f8fbfc` | `#111e24` | Paneles, notas | — |
| `ui-texto` | `#111e24` | `#f1f3f5` | Texto | 17,00 · 17,15 |
| `ui-texto-secundario` | `#4b575f` | `#9aa3a8` | Texto secundario | 7,43 · 7,43 (6,62 sobre superficie) |
| `ui-borde-campo` | `#69757c` | `#69757c` | Borde de campos, casillas y controles | 4,73 · 4,03 |
| `ui-borde` | `#e3e7e9` | `#36434b` | Separadores. **Nunca en controles** | decorativo |
| `primario` / `sobre-primario` | `#1b4154` / `#ffffff` | `#6d9bb4` / `#071116` | El botón del siguiente paso | 10,88 · 6,36 |
| `enlace` | `#ac350e` | `#fd7b57` | Enlaces | 6,42 · 7,40 |
| `acento` / `sobre-acento` | `#cd441a` / `#ffffff` | `#f15b30` / `#071116` | Como mucho un botón de acento por pantalla | 4,73 · 5,70 |
| `foco` | `#1b4154` | `#6d9bb4` | Anillo de foco | 10,88 · 6,36 |
| `exito` · `aviso` · `error` | `#08795e` · `#8f5a06` · `#b4312b` | `#3fc6a0` · `#e59b37` · `#fe8477` | Estados, siempre con ícono y palabra | 5,38 · 5,78 · 6,15 sobre blanco |
| Avisos en línea | fondo `#ecfcf5` · `#fff6ec` · `#fff5f3` con texto `#06644d` · `#764a04` · `#922c27` | — | Mensajes de éxito, aviso y error | 6,74 · 7,14 · 7,51 |

### Combinaciones prohibidas

| Par | Contraste | Por qué no |
|---|---|---|
| Blanco sobre `#f15b30` y al revés | 3,34 | No llega a AA. El naranja de marca es para el logo y la tilde |
| `#1b4154` sobre `#f15b30` | 3,25 | Ídem |
| `#cd441a` o `#fd7b57` sobre `#1b4154` | 2,30 · 4,22 | Naranja sobre azul no se lee |
| `#ac350e` en proyección | 6,42 | No llega a 7:1: en proyección la clave es `#8f2a0a` |
| `#9aa3a8` sobre blanco | 2,57 | Ni texto ni borde |
| `#e3e7e9` o `#36434b` como borde de campo | 1,24 · 1,87 | Un campo necesita 3:1: se usa `#69757c` |

El manual (página 12) pone la palabra clave en `#f15b30`. Eso da 3,22:1 y viola RNF-07: en Raíces la clave va en `#8f2a0a` y el naranja de marca queda en la tilde.

### Daltonismo y significado

Medido con las matrices de Machado, Oliveira y Fernandes (2009) a severidad 1,0 y diferencia en OKLab [C1]: el naranja `#f15b30` y el azul `#1b4154` siguen distinguiéndose por tono, pero en protán su contraste baja a 2,30. Los estados entre sí casi no se distinguen (éxito contra error en deután: 1,07). Por eso:

- **Nada se distingue solo por color** (RNF-08). Un estado lleva ícono y palabra; la palabra clave lleva peso 700 y la tilde; una opción se distingue por su número y su nombre.
- **Nunca azul con verde ni azul con morado** como pareja de significado: éxito `#08795e` contra info `#196aaf` da 1,05.
- Los tintes al 80, 50 y 20 % son para fondos y gráficos, nunca para texto.

### Foco

`:focus-visible` con `outline: 3px solid var(--foco)` y `outline-offset: 2px`, para que el anillo se mida contra el fondo y se vea también en el botón primario azul. Nunca se quita el contorno sin reemplazo, y ningún elemento con foco queda tapado por una barra fija (WCAG 2.4.11): `scroll-padding` con la altura de las barras.

## Tipografía

Bitter para todo el texto; Caprasimo solo en el logotipo. Las fuentes (OFL-1.1) se empaquetan con la aplicación, con `font-display: block` en proyección para que nunca se vea una letra de reemplazo frente al grupo.

### Por qué tan grande

Bitter Bold tiene altura de x de 0,534 em (medida en el archivo de la fuente, `tools/docs-word/fonts`).

- **La literatura:** para vista normal, la velocidad de lectura es máxima desde una altura de x de unos 0,2° (el «tamaño crítico de letra») hasta 2° [L1]. En personas mayores y con baja visión el tamaño crítico sube [L2].
- **La meta de Raíces: 0,35° desde la última silla.** Es un margen de diseño sobre el 0,2° de vista normal, no una cifra de la literatura; se confirma en el salón con el grupo (RNF-07).

Con una imagen de proyector de 2,0 m de ancho (1,04 mm por px; supuesto hasta medir el salón):

| Tamaño | Altura de x | A 6 m | A 8 m |
|---|---|---|---|
| 72 px (el del manual) | 40 mm | 0,38° | 0,29°: pasa el 0,2° de vista normal, no la meta |
| **96 px** | 53 mm | 0,51° | **0,38°** |

Ángulo = `atan(altura de x / distancia)`.

Una TV de 65″ (0,745 mm por px) con 96 px solo cumple hasta unos 6,2 m. La distancia real y el tamaño de la imagen se miden en el salón (pendiente, ver al final).

### Escala de proyección

Se escribe en px de un lienzo de 1920 × 1080 y se escala entero con `--u: min(100vw / 1920, 100dvh / 1080)`. Nunca se usa tipografía fluida por tramos.

| Uso | Tamaño | Peso | Interlineado |
|---|---|---|---|
| Número de bingo | 320 px | 700, cifras tabulares | 1,0 |
| Pregunta y respuesta | 96 px | 700 | 1,08 |
| Pista y letra de canción | 72 px | 400 | 1,25 |
| Palabra clave y nombre de opción | 64 px | 700 | 1,1 |

**Nada en proyección mide menos de 64 px.** La pregunta tiene como máximo 10 palabras y 55 caracteres, y ocupa 3 líneas o menos; la revisión del contenido lo valida.

### Escala de quien conduce

1 rem = 16 px, sin escala fluida.

| Uso | Tamaño | Peso | Interlineado |
|---|---|---|---|
| Título | 2,5 rem (40 px) | 700 | 1,1 |
| Sección | 1,75 rem (28 px) | 700 | 1,2 |
| Subtítulo | 1,375 rem (22 px) | 700 | 1,3 |
| Notas (RF-06) | 1,375 rem (22 px), 60 caracteres por línea como máximo | 400 | 1,5 |
| Cuerpo | 1,125 rem (18 px) | 400 | 1,5 |
| Mínimo | 1 rem (16 px) | 400 o 700 | 1,45 |

Nada en la interfaz mide menos de 16 px: también evita el zoom de iOS en los campos. Los 14 px del manual quedan solo para impresos. Las cifras van con `font-variant-numeric: tabular-nums`.

### Reglas

- Mayúsculas solo donde las pide la ortografía. Nunca etiquetas en mayúsculas espaciadas.
- Sin cursiva en proyección: se lee peor de lejos.
- Sin emoji, ni «→», ni metadatos unidos con «·» en la interfaz.

## Proyección

### Lo que hay en pantalla

**Como máximo tres cosas a la vez:** foto, palabra clave y pregunta (RF-02, criterio 2). Cada peldaño de la escalera suma un solo elemento. La memoria de trabajo de este público es corta: cada elemento extra le quita atención a la conversación (`cognitive-load-analyser`).

- **15 palabras o menos en toda la pantalla.** Las explicaciones van en las notas y las dice quien conduce: lo escrito largo compite con la voz (`cognitive-load-analyser`, redundancia).
- **Toda pregunta lleva una foto real** que permite responder sin leer (`udl-lesson-auditor`). La foto es la pista de recuerdo, no un adorno: nada de fondos fotográficos, marcos ni íconos decorativos (`dual-coding-designer`, coherencia).
- **Quien conduce lee en voz alta** cada pregunta y cada palabra clave, y las notas se lo recuerdan. Así quien no ve bien la recibe por el oído.
- **La proyección nunca muestra** el número de peldaño, contadores de acierto, temporizadores ni nombres de participantes (`feedback-quality-analyser`).

### Retícula

Lienzo de 1920 × 1080 con **zona segura del 5 %**, porque muchos proyectores recortan los bordes: márgenes de 96 px a los lados y 54 px arriba y abajo. Queda un área de 1728 × 972 en 12 columnas de 122 px con medianil de 24 px.

La proyección **nunca tiene scroll**. Si la pantalla no es 16:9 (un proyector 4:3 a 1024 × 768), el lienzo se escala por la dimensión menor y sobran franjas de `proj-fondo`.

| Pantalla | Composición |
|---|---|
| **Pregunta, peldaños 1 y 2** | Texto en las columnas 1–7 (unos 19 caracteres por línea a 96 px), de arriba abajo: tilde, palabra clave, pregunta y pista. Foto en las columnas 8–12 (706 × 972), recortada con el punto focal que declara el contenido. El espacio de la pista está reservado desde el peldaño 1: **la pregunta nunca se mueve** |
| **Peldaño 3, opciones** | Palabra clave y pregunta suben a una franja de 12 columnas de 324 px de alto como máximo. Debajo, dos opciones en las columnas 1–6 y 7–12: foto de 852 × 540, con un número grande (1 y 2) y su nombre a 64 px justo debajo. Las dos del mismo tamaño |
| **Peldaño 4, respuesta** | La opción que no es se va sin marca. Queda la imagen de la respuesta con su nombre a 96 px y una pregunta de vivencia («¿Dónde lo oía usted?»). Sin ✓, ✗, verde ni rojo |
| **Elección de tema** (RF-04) | Dos columnas de 6, cada una con foto de 852 × 560 y el nombre del tema a 96 px |
| **Canción** (RF-05) | Una estrofa de 4 líneas o menos, columnas 2–11, a 72 px. Sin contador de estrofas |
| **Números** (RF-13) | Precio, pago y vuelto en una sola fila de izquierda a derecha, una operación por paso |
| **Bingo** (RF-13) | El número a 320 px, centrado. Debajo, una fila con los últimos 5 cantados a 96 px |
| **Juego de letras** (RF-13) | La palabra con una sola letra oculta, a 96 px, junto a su imagen |
| **Paso de Creatividad** (RF-14) | Un paso por pantalla. Foto en las columnas 1–7; en las 8–12, el verbo a 96 px y «Paso 2 de 4» a 64 px en `proj-secundario` |
| **Sonidos** (RF-17) | La foto aparece hasta el peldaño 4; antes, un símbolo de sonido grande. El sonido solo suena cuando quien conduce lo pide |

### La escalera en pantalla

- **Los peldaños se suman, no se reemplazan:** la pista aparece debajo de la pregunta y las opciones debajo de ella. Si algo se mueve, el grupo tiene que volver a buscarlo (`cognitive-load-analyser`, atención dividida).
- **La opción que no es se distingue de la respuesta a simple vista:** otra forma, otra categoría. Nunca un distractor «trampa»: se busca que nadie se equivoque en público (`hinge-question-designer`, usado al revés).
- **Las opciones se nombran «1» y «2», no A y B,** para que el grupo pueda alzar un dedo o señalar sin hablar (`udl-lesson-auditor`).
- **La pista de Sonidos es una frase en pantalla,** nunca otro sonido (RF-17, criterio 3).

### Sonido

- Nada suena solo al cambiar de pantalla, y nunca dos sonidos a la vez (RNF-10). Un sonido nuevo detiene al anterior.
- Sin música de fondo bajo la voz: la mezcla excluye a quien usa audífono.
- Ningún sonido de interfaz: ni clics, ni aciertos, ni aplausos.

## Quien conduce

### Pantalla de la sesión

- **Una sola acción principal a la vez:** el siguiente peldaño o «Siguiente». Es el único botón con relleno `primario`; los demás llevan contorno de 2 px.
- **Escalera** (RF-03): «Dar pista», «Mostrar opciones», «Mostrar respuesta», en ese orden y con esas palabras siempre. «Saltar pregunta» y «Repetir» quedan aparte, a 32 px. Con la respuesta a la vista, los apoyos desaparecen y solo quedan avanzar, repetir y retroceder (RF-03, criterio 5).
- **Lo que solo ve quien conduce:** «Peldaño 2 de 4» con cuatro segmentos de 40 × 8 px, «Actividad central · pantalla 5 de 18» y el reloj del bloque contra su plan (10, 5, 25 y 5 minutos, RN-01).
- **«Si nadie responde» va pegado al botón «Dar pista»,** también a 360 px: la nota aparece justo cuando se necesita (`dual-coding-designer`, contigüidad).
- **«Terminar sesión»** es un enlace discreto con confirmación en línea, no un botón grande.

### Notas (RF-06)

- **Siempre tres partes, en este orden y con estos títulos:** «Qué decir» (literal, en 700), «Qué preguntar primero» y «Si nadie responde». La estructura fija es un andamio para personal no técnico (`language-demand-analyser`).
- Un tema con recuerdos sensibles muestra su lista y la salida preparada antes de la primera pregunta (RF-06, criterio 3).
- **El guion imprimible** (RF-06, criterio 2) agrega en cada pantalla una línea «Por qué»: un ejemplo resuelto anotado enseña el criterio y no solo el paso (`worked-example-fading-designer`).
- Las notas del peldaño 1 recuerdan invitar primero a quien ve u oye menos, sentado cerca de la pantalla.

### Registro (RF-09)

- Una fila por alias, de 64 px como mínimo, con divisor `ui-borde`.
- Asistencia: casilla con área de toque de 48 px.
- Participación: control segmentado 1, 2 y 3, cada botón de 48 × 48 px con `aria-pressed` y su significado escrito («Presente», «Responde si se le invita», «Aporta por su cuenta»). Queda desactivado hasta marcar la asistencia.
- A 360 px el alias va en una línea y los controles en la siguiente.
- La nota de la sesión lleva encima, siempre visible y no como placeholder, «Sobre la sesión, no sobre las personas», con un ejemplo: «Ej.: El tema gustó; el sonido se oyó bajo».
- «Guardar» queda fijo abajo, de 56 px. Un error va en línea, dice qué falta y recibe el foco: «Falta marcar quién vino. Toque cada alias que asistió».
- La confirmación de guardado se queda en pantalla; no desaparece sola.

### Tarjeta de tema (RF-04, RF-08)

Borde de 1 px `ui-borde-tarjeta`, radio de 8 px, foto 16:9 a sangre y relleno de 16 px. Nombre a 22 px en 700. Las marcas («Favorito», «Lo pidió el grupo», «Saltar este tema») son conmutadores de 48 px con su texto. Elegida: borde `primario` de 3 px, ícono y la palabra «Elegido». Rejilla con `repeat(auto-fill, minmax(280px, 1fr))` y espacio de 24 px.

### Componentes base

| Pieza | Medida |
|---|---|
| Radios | 0, 4 px (botones y campos) y 8 px (tarjetas y paneles). Nada más redondo |
| Espaciado | 4, 8, 12, 16, 24, 32, 48, 64 y 96 px. Más espacio entre grupos que dentro de ellos |
| Botón de la escalera y «Siguiente» | 64 px de alto, 160 px de ancho como mínimo (200 px «Siguiente»), relleno lateral de 24 px, texto de 18 px en 700, separados 12 px |
| Área de toque mínima | 48 × 48 px con 8 px de separación. WCAG 2.5.8 (AA) pide 24 px y 2.5.5 (AAA), 44 px [A2]; aquí se pasa el AAA |
| Campo | 48 px de alto, borde `ui-borde-campo`, etiqueta siempre visible encima |

Estados obligatorios en cada vista: cargando, vacío (dice qué va ahí y ofrece crearlo), error (dice qué pasó y ofrece reintentar) y sin conexión.

## Responsive

Cada pantalla de quien conduce funciona completa en cada dispositivo; no hay funciones que desaparezcan en la tableta. La proyección no es responsive: es un lienzo fijo que se escala.

### Cada dispositivo, con sus trampas

El tamaño en px CSS no es la resolución del aparato:

- **Windows escala la pantalla.** En pantallas de 1080 líneas ofrece 100, 125 y 150 % [D1]; 1920 × 1080 a 125 % deja 1536 × 864 px CSS y a 150 %, 1280 × 720 (cálculo: resolución ÷ escala).
- **Las TV recortan los bordes** (overscan) y no hay una cifra estándar. SMPTE ST 2046-1 fija la zona segura de acción en el 93 % y la de títulos en el 90 % del ancho y del alto, o sea 3,5 % y 5 % por lado [D2].
- **En modo duplicado** Windows busca una resolución común a la laptop y al proyector; si el proyector no informa bien sus modos, cae a 1024 × 768 [D3][D4].
- **Los navegadores de TV** reportan viewports chicos con `devicePixelRatio` alto, distinto en cada aparato [D5].

Se prueba en px CSS reales, con su `devicePixelRatio`, y en la app se leen `innerWidth`, `innerHeight` y `devicePixelRatio` en tiempo de ejecución, nunca se suponen.

| Dispositivo | Resolución del aparato | Px CSS que llegan al navegador | Trampa | Regla |
|---|---|---|---|---|
| **Laptop de quien conduce** | 1366 × 768 · 1920 × 1080 · 1920 × 1200 | 1366 × 768 (DPR 1) · **1536 × 864** (125 %) · **1280 × 720** (150 %) · 1536 × 960 | En 1366 × 768 con la barra del navegador y la de tareas quedan unos **657 px de alto** (estimado: se mide `innerHeight` en el equipo del centro); a 150 %, unos 600 | Desde 1024 px de ancho, dos columnas que caben en 600 px de alto sin scroll de página: la escalera y «Siguiente» siempre visibles; solo las notas hacen scroll dentro de su panel |
| **Escritorio** | 1920 × 1080 · 2560 × 1440 · 2560 × 1080 (21:9) | 1920 × 1080 · 2560 × 1440 o 1707 × 960 (150 %) · 2560 × 1080 | En pantallas anchas la interfaz se estira y las notas pasan de 60 caracteres por línea | Contenido con `max-width: 1440px` centrado; las notas nunca más de 60 caracteres por línea; la miniatura de la proyección crece hasta 16:9 de 960 px y no más |
| **Televisor** con laptop por HDMI | 1920 × 1080 · **3840 × 2160** | 1920 × 1080 (DPR 1) · 1920 × 1080 (DPR 2) o 3840 × 2160 (DPR 1) | **Overscan** sin cifra fija; la zona segura de títulos es el 5 % por lado [D2]. A DPR 1 en 4K, el lienzo crece hasta 3840 px | El lienzo de 1920 × 1080 se escala por `--u`, así 4K se ve igual pero más nítido; la zona segura del 5 % absorbe el overscan; fotos servidas a 2× (hasta 1412 × 1944 en la columna de la foto) para que no se pixelen en 4K |
| **Televisor con navegador** (modo de una pantalla) | 1920 × 1080 o 3840 × 2160 | Reportado **960 × 540** con DPR 2 en Android TV, en HD, 4K y 8K; otros aparatos reportan DPR 4 [D5]. Son reportes de desarrolladores, no documentación oficial | El viewport es chico y cambia por aparato; se maneja con control remoto (flechas y OK) y no siempre tiene pantalla completa | El lienzo se escala igual a cualquier viewport 16:9. Todo se alcanza con flechas y Enter; el foco es visible a 3 m (`outline` de 6 px en proyección). Si la TV no es Chrome o Edge (RNF-06), se avisa en «Preparar proyección» |
| **Proyector** | **1280 × 800 (WXGA, 16:10)**, el más común en aulas · 1024 × 768 (XGA, 4:3), todavía extendido · 1920 × 1080, en aumento · 800 × 600 (SVGA), el que XGA reemplazó [D6][D7] | Los mismos, a DPR 1 | 16:10 y 4:3 no son 16:9; **en duplicado** Windows pone las dos pantallas en una resolución común [D3]; la imagen se escala si la salida no coincide con la resolución nativa [D6]; la luz del salón baja el contraste | El lienzo 16:9 se centra con franjas de `proj-fondo` (en 1280 × 800 sobra una franja de 40 px arriba y abajo; en 1024 × 768, de 96 px). **Prueba mínima: 800 × 600**, donde el lienzo mide 800 × 450 y la pregunta 40 px reales: legible solo de cerca, y por eso «Preparar proyección» avisa si la salida mide menos de 1024 px de ancho. En modo duplicado la interfaz de quien conduce también cabe en 1024 × 768 |
| **Tableta** de quien conduce | 768 × 1024 · 800 × 1280 · 1024 × 1366 | Vertical y horizontal | Táctil sin hover; el teclado en pantalla tapa la mitad al escribir en el registro | Una columna por debajo de 1024 px; «Guardar» se reposiciona sobre el teclado con `visualViewport` |
| **Teléfono** (respaldo de quien conduce) | 360 × 640 y 640 × 360 | DPR 2 a 3 | En horizontal quedan 360 px de alto | En alto < 500 px, la barra de la escalera se reduce a una fila de íconos con etiqueta y las notas pasan a un panel que se abre |

### Tamaños que se prueban

Cada uno en Playwright, con el `deviceScaleFactor` indicado. Los de proyector salen de [D6][D7], los de laptop de [D1] y los de TV con navegador de [D5]:

| Superficie | Viewports (px CSS × DPR) |
|---|---|
| **Proyección** | 1920 × 1080 × 1 · 1920 × 1080 × 2 (TV 4K) · 3840 × 2160 × 1 · 1280 × 800 × 1 · 1280 × 720 × 1 · 1024 × 768 × 1 · 960 × 540 × 2 (TV con navegador) · 800 × 600 × 1 · 2560 × 1080 × 1 (21:9) |
| **Quien conduce** | 1366 × 657 × 1 (laptop con barras) · 1536 × 864 × 1,25 · 1280 × 600 × 1,5 · 1920 × 1080 × 1 · 2560 × 1440 × 1 · 1024 × 768 × 1 (duplicado en proyector) · 1024 × 768 y 768 × 1024 × 2 (tableta) · 1280 × 800 y 800 × 1280 × 2 · 640 × 360 y 360 × 640 × 3 |

- **Proyección:** sin scroll en ninguno; nada de la zona segura queda fuera; la pregunta más larga permitida (55 caracteres) cabe en 3 líneas en todos.
- **Quien conduce:** sin scroll horizontal; la escalera y «Siguiente» visibles sin scroll de página en todos los de 600 px de alto o más; zoom del navegador al 125, 150 y 200 % sin cortes.
- La ventana de quien conduce se puede redimensionar a cualquier ancho entre 360 y 2560 px y nada se rompe en medio: se prueba arrastrando, no solo en los puntos de la tabla.

### Composición de quien conduce

- **Desde 1024 px:** dos columnas. A la izquierda (8 columnas), la miniatura de la proyección y la escalera; a la derecha (4), las notas en sus tres partes.
- **Por debajo de 1024 px:** una columna. Las notas debajo de la miniatura y la escalera en una barra fija abajo, con `env(safe-area-inset-bottom)`.
- **Por debajo de 600 px:** la escalera en rejilla de 2 × 2 con botones de 56 px.
- Las columnas de un formulario se deciden por el ancho de su contenedor (`@container`), no por el de la pantalla.

### Una pantalla o dos (RF-06, criterios 5 y 6)

Antes de empezar, un paso **«Preparar proyección»** decide el modo. Se hace fuera de la sesión, para que el permiso del navegador nunca aparezca frente al grupo.

**Dos pantallas** (laptop conectada a la TV en modo extendido):

1. Si existen `window.getScreenDetails` y `screen.isExtended`, el botón «Usar la TV como segunda pantalla» pide el permiso `window-management` (Window Management API, Chrome desde la versión 100, solo con HTTPS) [W1][W2][W3]. Es un borrador del W3C: se vuelve a verificar antes del ciclo 1. En Edge se prueba en el equipo del centro.
2. La TV es la pantalla con `isInternal === false`. Si hay más de dos, quien conduce la elige por su nombre.
3. «Empezar», en un solo clic: la ventana actual pasa a pantalla completa en la TV (`requestFullscreen({ screen: tv })`) y muestra solo la proyección; en el mismo clic se abre la ventana de quien conduce en la laptop (`window.open('/conducir', 'raices-conducir', …)`) con las notas y los botones.
4. Las dos ventanas se hablan por `BroadcastChannel('raices-sesion')` [W4]. La de quien conduce es la dueña del estado (pantalla y peldaño) y lo guarda en IndexedDB; la proyección solo pinta lo que recibe y reenvía las teclas que le lleguen.
5. Si la TV se desconecta a mitad de sesión (`screenschange`), la sesión pasa a una pantalla sin perder el peldaño.

**Una pantalla:** si el permiso se niega, `window.open` devuelve `null`, falta la API o la pantalla está duplicada. La ventana actual pasa a pantalla completa y las notas son una capa sobre la proyección que se abre y se cierra con un botón o con la tecla N, sin cambiar de pantalla ni de peldaño. Con la pantalla duplicada, el paso previo avisa que el grupo verá las notas.

No se usa la Presentation API: es experimental y abre un selector pensado para Cast [W5].

### Pantalla completa (RF-02)

- Se pide solo dentro de un clic: el navegador exige un gesto.
- Esc siempre sale; al salir aparece «Volver a pantalla completa».
- Si `document.fullscreenEnabled` es falso o la llamada falla, la sesión sigue en la ventana con el aviso «Pulse F11 para ampliar» (RF-02, criterio 3).
- El cambio de ruta dentro de la proyección es del lado del cliente: una recarga sale de pantalla completa.

### Teclado, control remoto y clicker

| Tecla | Acción |
|---|---|
| →, PageDown, Espacio, Enter | Siguiente |
| ←, PageUp | Anterior. En la primera pantalla no hace nada (RF-02, criterio 4) |
| N | Abrir o cerrar las notas |
| Esc | Salir de pantalla completa (lo impone el navegador) |

- Son los únicos atajos. Espacio y Enter no actúan como «Siguiente» cuando el foco está en un control o un campo.
- Algunos clickers mandan B, «.» o F5: B y «.» se ignoran; F5 recarga, y por eso el estado vive en IndexedDB y la sesión se retoma en el mismo peldaño.
- **Sin gestos de deslizar para avanzar:** un roce accidental cambiaría de pantalla frente al grupo, y todo arrastre necesita una alternativa de un toque (WCAG 2.5.7) [A3].

### Táctil

- Todo `:hover` va dentro de `@media (hover: hover) and (pointer: fine)`; ninguna acción depende del hover.
- Respuesta al tocar: `:active` propio, `touch-action: manipulation` y `-webkit-tap-highlight-color: transparent`.
- `user-select: none` solo en controles, nunca en el texto de las notas.
- `html, body { overscroll-behavior: none; }`, sin `preventDefault()` en `touchmove`.
- Alturas con `dvh`, nunca con `vh`.

### PWA (RF-12)

- Manifest con `display: "standalone"`; la pantalla completa la da la Fullscreen API, no el manifest [P1].
- `theme-color` uno por esquema, del color de arriba de la página: `#ffffff` en claro y `#071116` en oscuro, con `media="(prefers-color-scheme: …)"`, más `<meta name="color-scheme" content="light dark">`. Con el interruptor manual, el tag se actualiza desde JavaScript. `theme_color` y `background_color` del manifest, `#ffffff` (`mobile-native`, §10).
- `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">`: el teclado de Android achica el viewport y «Guardar» queda visible. Nunca `user-scalable=no` ni `maximum-scale=1` (`mobile-native`, regla 4).
- `html { -webkit-text-size-adjust: 100%; }`, para que el texto no se agrande solo al girar la tableta (`mobile-native`, base).
- `registerType: 'prompt'` [P2]: si hay versión nueva durante una sesión, el aviso espera. «Hay una versión nueva · Actualizar» aparece solo en Inicio o al terminar la sesión.
- El precache incluye fotos, sonidos y fuentes; si un archivo pasa de 2 MiB se ajusta `maximumFileSizeToCacheInBytes`.
- Al primer registro se pide `navigator.storage.persist()`, para que el navegador no borre IndexedDB.

### Impresión (RF-06, RF-07, RF-11, RF-13)

- `@page { size: letter; margin: 0.75in; }` y `@media print` que oculta la interfaz.
- Cuerpo de 12 pt con interlineado 1,45, títulos de 20 pt y la ficha «Las 8 reglas» a 16 pt. Texto negro: nada impreso depende del color.
- `break-inside: avoid` en cada bloque; cada ficha cabe en una página.
- Se prueba con «Guardar como PDF» en Chrome y en Edge, también sin conexión.

## Movimiento

El movimiento es carga ajena a la tarea. Se usa solo para que algo no aparezca de golpe.

| Dónde | Qué | Cómo |
|---|---|---|
| Proyección | Cambio de pantalla, de estrofa, aparición de pista u opciones | Solo opacidad, 240 ms, `ease-out` |
| Quien conduce | Presionar un botón | `:active` con `scale(0.97)`, 100 ms |
| Quien conduce | Cambios de color | 150 ms, solo con mouse |
| Quien conduce | Panel de notas | Opacidad y `translateY(16px → 0)`, 200 ms al entrar y 150 ms al salir. Abierto con teclado, sin animación |

- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`. Nada dura más de 300 ms.
- **Nada avanza solo:** sin carruseles, sin auto-avance, sin Ken Burns, sin ruletas en el bingo, sin ruedas de carga en proyección.
- Con `prefers-reduced-motion: reduce`, sin transformaciones: solo opacidad en 120 ms.

## Textos

Se escriben con la skill `copywriting` y se revisan con `copy-editing`.

### En proyección

- Español de Costa Rica, con «usted». Oraciones simples, en presente o pasado, sin subordinadas ni pasiva: «¿Qué compraba usted en la pulpería?».
- Vocabulario cotidiano: pulpería, tapa de dulce, céntimos, cuadra. Nunca «estimular», «cognitivo», «memoria», «ejercicio».
- **Sin infantilizar:** nada de diminutivos, «abuelito», signos de exclamación ni emoji. El habla aniñada aumenta la resistencia.
- Sin palabras de examen: «correcto», «incorrecto», «error», «puntaje», «¡Muy bien!».
- Nunca preguntas de memoria reciente («¿Qué hicimos ayer?») y el Cierre no repasa («¿Qué vimos hoy?»): sería un examen disfrazado (`retrieval-practice-generator`).

### En la interfaz de quien conduce

- **Botones con verbo y objeto, en 3 palabras o menos,** y siempre el mismo término: «Empezar sesión», «Dar pista», «Guardar copia». Su confirmación usa el mismo verbo: «Guardar» → «Sesión guardada».
- **Palabras de quien conduce, no del sistema:** «Guardar copia», no «Exportar JSON»; «Sin internet», no «Offline».
- **Errores:** qué pasó y qué hacer, en dos oraciones como máximo, sin disculpas ni culpas.
- **Avisos de privacidad concretos** (RF-15): «Este archivo tiene el registro del centro. Guárdelo donde solo el personal lo pueda abrir».
- Ningún texto promete mejoras ni respaldo clínico. Raíces se describe como «programa de estimulación cognitiva inspirado en los principios de la CST» (RN-08). Nunca «terapia», «tratamiento» ni «paciente».
- Fechas en `dd/mm/aaaa` con `Intl.DateTimeFormat('es-CR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Costa_Rica' })`; montos en colones (₡) (RNF-11).

## Formación de voluntarios

La interfaz es la misma para todos; la formación (SRS, sección 14) va retirando apoyo desde el final hacia atrás (`worked-example-fading-designer`, `explicit-instruction-sequence-builder`). Esto es contenido del manual y de los imprimibles, no pantallas nuevas.

| Sesión | Qué hace | Con qué |
|---|---|---|
| 1. Observar | Mira conducir a la facilitadora | Guion impreso con «Por qué» y la hoja de observación (RF-07), que pide explicar dos decisiones de quien conduce |
| 2. Un bloque | Conduce el Cierre, el bloque más rutinario | Notas completas |
| 3. Acompañado | Conduce la sesión completa con la coordinadora presente | Notas completas. Antes, una pregunta bisagra impresa (abajo) |
| 4. Solo | Conduce sin acompañamiento | Notas completas |

**Pregunta bisagra antes de la sesión 3** (`hinge-question-designer`): «Doña R. dice que en la pulpería vendían helados. ¿Qué hace usted?». A) La corrige. B) Le pregunta a ella cuánto costaban. C) Le agradece y lo usa para invitar a otra persona. D) Pasa a la respuesta. Cada respuesta equivocada señala qué regla repasar: A corrige recuerdos, B dirige un dato a una persona, D se salta la escalera.

**La devolución al voluntario** tiene tres partes: una estrategia que funcionó y el minuto en que pasó, el momento en que se perdió al grupo y un siguiente paso concreto. Sin puntaje ni «muy bien» (`feedback-quality-analyser`).

## Verificación de cada pantalla

Una pantalla no está terminada hasta pasar esto:

- [ ] Captura con Playwright en todos los tamaños de «Tamaños que se prueban», en tema claro y oscuro (y «Salón oscuro» en proyección).
- [ ] La proyección no tiene scroll en ningún tamaño, ni en 4:3.
- [ ] Sin scroll horizontal de página en quien conduce; zoom de texto al 200 % sin cortes.
- [ ] Contrastes: 7:1 en todo texto de proyección; 4,5:1 en texto y 3:1 en componentes y foco de la interfaz.
- [ ] axe sin violaciones (WCAG 2.2 AA) y consola limpia.
- [ ] Recorrido completo solo con teclado y con un clicker real.
- [ ] Modo de dos pantallas y sus caídas: permiso negado, ventana bloqueada, TV desconectada a mitad de sesión y pantalla duplicada.
- [ ] Pantalla completa, el aviso cuando no se permite y «Volver a pantalla completa» después de Esc.
- [ ] Estados de carga, vacío, error y sin conexión, todos presentes.
- [ ] Sin conexión: una sesión completa con fotos, sonido, notas, registro e impresión.
- [ ] Una actualización publicada durante la sesión no recarga nada.
- [ ] Ningún dato del registro sale por la red (RNF-04).
- [ ] **Hardware real:** laptop con HDMI a la TV o al proyector del centro, tableta táctil, y Chrome y Edge del centro. La emulación no reproduce el táctil, las dos pantallas ni el clicker.
- [ ] **En el salón** (RNF-07, DEP-08): tres personas del grupo leen la pregunta desde la última silla, a la hora real del taller.

## Sí

- Una sola tilde naranja por pantalla, sobre la palabra clave.
- Una sola acción principal a la vez.
- Fotos reales, grandes, con su origen y licencia anotados (RN-09).
- Etiqueta junto a cada ícono.
- Variar el espacio según la importancia.

## No

- Sombras, blur, degradados, glassmorphism ni bordes laterales de color (RNF-12).
- Confeti, mascotas, rachas, puntos, aplausos ni animaciones de celebración (SRS, sección 2).
- El naranja `#f15b30` como color de texto, en proyección o en la interfaz.
- Texto de menos de 64 px en proyección o de 16 px en la interfaz.
- Más de un botón primario a la vez, ni tarjetas dentro de tarjetas.
- Información que solo existe en audio, solo en texto o solo en color.
- Corregir un recuerdo, o dirigir una pregunta de dato a una persona en pantalla.

## Referencias

Cada regla de este documento sale de una de estas fuentes o de una medición; lo que es supuesto lo dice en su lugar.

### Skills aplicadas

Cada una se invocó con la herramienta Skill y se aplicó al SRS y a `raices.md`. Lo que se descartó de cada una, y por qué:

| Skill | Dónde se aplica | Qué se descartó |
|---|---|---|
| `cognitive-load-analyser` | Tres elementos en proyección, peldaños que se suman, una decisión a la vez | El efecto sin meta: aquí no se construyen esquemas |
| `dual-coding-designer` | Foto real en cada pregunta, nombre junto a la imagen, nota junto al botón | — |
| `explicit-instruction-sequence-builder` | Formación en 4 sesiones | Reparto 20/30/40 del tiempo, preguntar por sorpresa y votar con el pulgar |
| `worked-example-fading-designer` | Guion con «Por qué», retiro de apoyos | Variar problemas para transferir lo aprendido |
| `retrieval-practice-generator` | Orden libre → pista → reconocimiento; sin repaso en el Cierre | Espaciado calculado |
| `hinge-question-designer` | Pregunta bisagra para voluntarios; opciones sin trampa | Su uso con las personas mayores |
| `feedback-quality-analyser` | Sin veredicto en pantalla; devolución al voluntario en tres partes | Notas y rúbricas |
| `udl-lesson-auditor` | Varias formas de participar, opciones «1» y «2», nada solo en audio o texto | — |
| `language-demand-analyser` | Largo de la pregunta, vocabulario, notas con estructura fija | — |
| `copywriting` | Voz de botones, errores y avisos | Copy de mercadeo |
| `color-expert` | Tokens, contrastes medidos, daltonismo | — |
| `accessibility` | Foco, áreas de toque, teclado, WCAG 2.2 | — |
| `mobile-native` | Táctil, viewport, `theme-color`, `dvh`, impresión en tableta | — |
| `impeccable` | Estrategia «contenida»: neutros y un acento | Tipografía fluida |
| `frontend-design:frontend-design` | Sin mayúsculas espaciadas, sin «→» ni «·» | Elegir otras fuentes: la marca ya las fija |
| `anti-ui-slop` | Un acento, una escala de radios, estados obligatorios | Herramientas de generación de imagen |
| `emil-design-eng` | Duraciones, `ease-out`, `:active`, sin animación con teclado | Muelles, arrastre, aparición escalonada |
| `apple-design` | Interletrado por tamaño, fundido con movimiento reducido | Translucidez y blur (RNF-12) |

### Mediciones

- **Contrastes:** fórmula de luminancia relativa de WCAG 2.x [A1] sobre los hex de `brand-identity/raices/kit/A/tokens/tokens.css`, calculados con Python. Coinciden con las cifras del manual (17,0; 7,4; 10,9 y 4,7).
- **Altura de x de Bitter:** leída del archivo de la fuente en `tools/docs-word/fonts`.

### Fuentes externas

- [L1] Legge, G. E. y Bigelow, C. A. (2011). «Does print size matter for reading? A review of findings from vision science and typography». *Journal of Vision*, 11(5):8. https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264
- [L2] Legge, G. E. (2016). «Reading digital with low vision». *Visible Language*, 50(2). https://legge.dl8.umn.edu/sites/legge.psych.umn.edu/files/2020-08/Legge%202016%20Reading%20with%20Digital%20Low%20Vision.pdf
- [C1] Machado, G. M., Oliveira, M. M. y Fernandes, L. A. F. (2009). «A physiologically-based model for simulation of color vision deficiency». *IEEE TVCG*, 15(6).
- [A1] W3C. *WCAG 2.2*, criterios 1.4.3 y 1.4.6 (contraste) y 1.4.11 (contraste de componentes). https://www.w3.org/TR/WCAG22/
- [A2] W3C. *WCAG 2.2*, criterios 2.5.8 y 2.5.5 (tamaño del objetivo). https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- [A3] W3C. *WCAG 2.2*, criterio 2.5.7 (movimientos de arrastre). https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
- [D1] Microsoft. «High DPI and Windows 8.1» y «DPI-related APIs and registry settings». https://technet.microsoft.com/library/dn528848.aspx · https://technet.microsoft.com/library/dn528846(v=win.10)
- [D2] SMPTE ST 2046-1:2009, *Safe Areas for Widescreen Image Display*. https://pub.smpte.org/doc/st2046-1/20091123-pub/st2046-1-2009.pdf
- [D3] Microsoft. «High DPI projection and multi-monitor configurations». https://technet.microsoft.com/library/dn528845(v=win.10)
- [D4] BCIT. «Problem with duplicate/clone display projector output». https://kb.bcit.ca/student/problem-with-duplicate-clone-display-projector-output-2316/
- [D5] Ionic Forum. «Android TV Webview resolution seems to be 1/2 HD (960x540), for all devices». https://forum.ionicframework.com/t/android-tv-webview-resolution-seems-to-be-1-2-hd-960x540-for-all-devices-hd-4k-8k/246839 · Android Developers, «Support different screens in web apps». https://developer.android.com/guide/webapps/targeting
- [D6] ViewSonic. «Projector Resolution Guide». https://www.viewsonic.com/library/business/choosing-the-right-projector-resolution-for-your-needs/
- [D7] Projector Central. «Education Projectors Buyer's Guide: Resolution». https://www.projectorcentral.com/classroom_projector_buyers_guide_resolution.htm · Epson, «Projector guide: resolution». https://epson.com/projector-guide-how-to-buy-a-projector-resolution
- [W1] W3C. *Window Management* (borrador de trabajo). https://www.w3.org/TR/window-management/
- [W2] Chrome for Developers. «Manage several displays with the Window Management API». https://developer.chrome.com/docs/capabilities/web-apis/window-management
- [W3] MDN. «Using the Window Management API». https://developer.mozilla.org/en-US/docs/Web/API/Window_Management_API/Using
- [W4] MDN. «Broadcast Channel API». https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API
- [W5] MDN. «Presentation API». https://developer.mozilla.org/en-US/docs/Web/API/Presentation_API
- [P1] MDN. «Web app manifest: display». https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/display
- [P2] Vite PWA. «Prompt for update». https://vite-pwa-org.netlify.app/guide/prompt-for-update.html

## Pendiente

**Medir en el salón** (DEP-04, DEP-08): la distancia a la última silla y el ancho real de la imagen del proyector. La escala tipográfica supone 2,0 m de imagen y 8 m de distancia; si cambian, se recalcula la tabla de «Por qué tan grande».

**Propuestas que piden un cambio aprobado al SRS** (no se construyen sin él):

- **Modo «notas breves»** para la cuarta sesión de formación, que muestre solo la primera línea de cada parte de las notas: las notas completas estorban a quien ya domina la sesión (`worked-example-fading-designer`).
- **Tarjetas impresas «1» y «2»** para que el grupo responda el peldaño 3 sin hablar (`udl-lesson-auditor`). RF-07 solo incluye la ficha de reglas y la hoja de observación.
