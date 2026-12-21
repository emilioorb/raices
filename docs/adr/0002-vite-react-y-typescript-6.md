# ADR-0002: Vite, React y TypeScript 6.0

- **Estado:** Propuesto
- **Fecha:** 2026-12-20
- **Revisó:** pendiente de revisión con contexto nuevo

## Contexto

El SRS fija una aplicación web que se instala y funciona sin conexión, pero no fija el framework. Los estándares de Arclo usan Vite con React para la web (EST-2, REA) y TypeScript en modo estricto con typescript-eslint `strictTypeChecked` (TS). El 2026-12-20, la última versión de TypeScript es la 7.1.2, pero typescript-eslint 8.76.0 declara compatibilidad con TypeScript `>=4.8.4 <6.1.0`. No hay servidor, así que un framework con renderizado en el servidor no aporta nada.

## Opciones consideradas

### Vite 8 y React 19, con TypeScript 6.0

- A favor: es el stack por defecto de Arclo para la web; vite-plugin-pwa da el service worker y el manifiesto; el lint con tipos funciona con la versión soportada.
- En contra: TypeScript 6.0 no es la última versión; hay que subir cuando typescript-eslint admita la 7.

### Vite 8 y React 19, con TypeScript 7

- A favor: el compilador más nuevo y más rápido.
- En contra: typescript-eslint no lo admite; el lint con tipos, que pide el estándar TS, quedaría fuera de soporte.

### Next.js con exportación estática

- A favor: rutas por archivos.
- En contra: el renderizado en el servidor no sirve sin servidor, y la PWA sin conexión es más trabajo que con vite-plugin-pwa.

## Decisión

Usaremos Vite 8, React 19 y TypeScript 6.0.3, con versiones exactas en `web/package.json`. Subiremos a TypeScript 7 en un PR propio cuando typescript-eslint lo admita.

## Consecuencias

- Las rutas, el estado y las pruebas siguen los estándares REA, PRU y EST de Arclo sin excepciones.
- Dependabot va a proponer TypeScript 7: ese PR se rechaza mientras typescript-eslint no lo admita.
- Si en el ciclo 1 hace falta navegación con URL, se elige el router en un ADR aparte.
