# ADR-0002: Vite, React y TypeScript 6.0

- **Estado:** Aceptado
- **Fecha:** 2026-12-20
- **Revisó:** revisión con contexto nuevo (`doubt-driven-development`), 2026-12-20

## Contexto

El SRS fija una aplicación web que se instala y funciona sin conexión, pero no fija el framework. Los estándares de Arclo usan Vite con React para la web (EST-2, REA) y TypeScript en modo estricto con typescript-eslint `strictTypeChecked` (TS). El 2026-12-20, la última versión de TypeScript es la 7.1.2, pero typescript-eslint 8.76.0 (también `canary` 8.76.1-alpha.23) declara como peer `typescript >=4.8.4 <6.1.0`, y su parser lanza un error si encuentra TypeScript 7. No hay typescript-eslint 9 publicado. El soporte de TypeScript 7 se sigue en [typescript-eslint#10940](https://github.com/typescript-eslint/typescript-eslint/issues/10940). No hay servidor, así que un framework con renderizado en el servidor no aporta nada.

## Opciones consideradas

### Vite 8 y React 19, con TypeScript 6.0

- A favor: es el stack por defecto de Arclo para la web; vite-plugin-pwa da el service worker y el manifiesto; el lint con tipos funciona con la versión soportada.
- En contra: TypeScript 6.0 no es la última versión; hay que subir cuando typescript-eslint admita la 7.

### Vite 8 y React 19, con TypeScript 7

- A favor: el compilador más nuevo y más rápido.
- En contra: typescript-eslint no lo admite; el lint con tipos, que pide el estándar TS, quedaría fuera de soporte.

### TypeScript 7 para compilar y TypeScript 6 solo para el lint

`@typescript-eslint/typescript-estree` 8.76.0 tiene un peer opcional `@typescript/native` para un backend experimental con el compilador de TypeScript 7, y el lint puede usar TypeScript 6 instalado al lado.

- A favor: compilación más rápida sin perder el lint con tipos.
- En contra: el backend es experimental y sin soporte; dos compiladores en el mismo repo pueden dar resultados distintos entre `tsc -b` y el lint.

### Next.js con exportación estática

- A favor: rutas por archivos.
- En contra: la generación de páginas no aporta nada a una aplicación de una sola página sin conexión, y la PWA con Next.js necesita una integración aparte; vite-plugin-pwa la trae hecha.

## Decisión

Usaremos Vite 8, React 19 y TypeScript 6.0.3, con versiones exactas en `web/package.json`. Subiremos a TypeScript 7 en un PR propio cuando el peer `typescript` de typescript-eslint incluya la 7 sin backend experimental.

## Consecuencias

- Las rutas, el estado y las pruebas siguen los estándares REA, PRU y EST de Arclo sin excepciones.
- `dependabot.yml` ignora `typescript >=6.1.0`, así que Dependabot no va a avisar. Antes de cada ciclo se revisa a mano typescript-eslint#10940 y el peer de la última versión (`npm view typescript-eslint peerDependencies`).
- Si en el ciclo 1 hace falta navegación con URL, se elige el router en un ADR aparte.
