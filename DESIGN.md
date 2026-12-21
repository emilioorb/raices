# Diseño

La fuente de verdad es el manual de marca de Raíces, versión 1.0: `brand-identity/raices/kit/A/raices-manual-de-marca.pdf`. Esta página resume lo que el código tiene que respetar.

## Marca

- Set A, «Rótulo de pulpería».
- Colores: azul Coraje `#1b4154` y naranja Esperanza `#f15b30`, con sus escalas en `brand-identity/raices/kit/A/tokens/tokens.css`. Los tokens se copian a `web/src/` cuando entra la primera pantalla; se editan en la paleta del kit, no a mano.
- Tipografía: Bitter para titulares y texto, y Caprasimo solo para el logotipo. Las fuentes (OFL-1.1) se empaquetan con la aplicación; no se cargan de Google Fonts.
- Íconos de la aplicación: `web/public/icons/`, copiados de `brand-identity/raices/kit/A/logo/`.

## Dos superficies

| Superficie | Quién la ve | Requisitos |
| --- | --- | --- |
| Proyección | El grupo, desde la última silla del salón, en TV o proyector a 1920 × 1080 | Contraste 7:1 o más (RNF-07); foto, palabra clave y pregunta a la vez (RF-02); nada se distingue solo por color ni con azul y verde o azul y morado (RNF-08) |
| Quien conduce | Facilitadora o voluntario, en la laptop, tableta o sobre la proyección | WCAG 2.2 AA (RNF-09); se usa desde 360 px de ancho (RNF-06); notas en tres partes (RF-06) |

## Lo que no se hace

- Sombras, degradados, confeti, rachas, puntos, mascotas o animaciones de celebración (RNF-12; SRS, sección 2).
- Sonidos que empiecen solos o que suenen dos a la vez (RNF-10).
- Textos que prometan mejoras cognitivas o respaldo clínico (RN-08).
