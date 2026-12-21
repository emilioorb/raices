# ADR-0004: Rutas con TanStack Router

- **Estado:** Propuesto
- **Fecha:** 2026-12-20
- **Revisó:** revisión con contexto nuevo (`doubt-driven-development`), 2026-12-20

## Contexto

Raíces necesita URL propias por tres motivos:

- **Dos pantallas** (RF-06, criterio 5): la ventana de quien conduce se abre en su propia ruta y la proyección queda en otra (DESIGN.md, «Una pantalla o dos»).
- **Volver donde quedó** (RF-01, criterio 4; RF-09, criterio 4): el botón Atrás y una recarga tienen que llevar a la misma vista.
- **Imprimibles** (RF-06, RF-07, RF-11): guion, ficha, hoja de observación, cartones de bingo e informe son vistas propias para imprimir.

Funciona sin conexión: vite-plugin-pwa con `generateSW` usa `index.html` como `navigateFallback` por omisión, así que cualquier ruta abre la app desde la caché.

Los estándares de Arclo no fijan un router. El ERP de Arclo, T-Ledger y Tilarán 2028 usan TanStack Router.

## Opciones consideradas

### TanStack Router 1.171.0, con rutas en código

- A favor: rutas, parámetros y búsquedas con tipos que revisa el compilador (con `Register`), lo que sirve con `strictTypeChecked`; la misma librería que los otros proyectos web de Arclo; rutas en código con `createRootRoute` y `createRoute`, sin plugin de Vite ni archivo generado.
- En contra: más grande que un router mínimo; trae `isbot` como dependencia, que aquí no se usa.

### React Router 8.5.5

- A favor: el más usado.
- En contra: distinto de los otros proyectos de Arclo; los tipos de parámetros dependen de su modo framework, que Raíces no usa.

### wouter 3.13.0

- A favor: mínimo (80 KB sin comprimir).
- En contra: sin tipos para parámetros ni búsquedas; licencia Unlicense.

### Sin router: dos páginas de Vite

- A favor: ninguna dependencia; `index.html` y `conducir.html`.
- En contra: dentro de cada página habría que llevar la vista a mano con `history`, que es reescribir un router.

## Decisión

Usaremos `@tanstack/react-router` 1.171.0, con versión exacta, rutas definidas en código y el router registrado con `declare module '@tanstack/react-router'`. Historia del navegador (no `#`). Sin `@tanstack/router-plugin`: pocas rutas no justifican la generación de archivos.

El hosting todavía no se elige y puede servir la app bajo una subruta: el router recibe `basepath: import.meta.env.BASE_URL`, y la ventana de quien conduce se abre con una URL armada con ese mismo valor, nunca con una ruta absoluta escrita a mano.

## Consecuencias

- Las rutas viven en `web/src/app/` (ARCHITECTURE.md). Cada funcionalidad exporta su pantalla; el árbol de rutas las une.
- El estado de la sesión no va en la URL: vive en IndexedDB (ADR-0003) y la URL solo dice qué vista se ve. Así una recarga o un clicker que manda F5 vuelve al mismo peldaño, pero fuera de pantalla completa: el navegador pide un gesto para volver, y aparece «Volver a pantalla completa» (DESIGN.md, «Pantalla completa»).
- El hosting tiene que servir `index.html` para cualquier ruta en la primera carga con conexión; se verifica al elegir el hosting.
- La CSP no cambia: el router no carga nada de afuera.
