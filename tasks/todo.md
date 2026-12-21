# Tareas

## T0 · Estructura del repositorio (estado)

Meta: dejar el repositorio con la estructura, los documentos y la configuración que piden los estándares EST, AGE, REV, DEP e IAS de Arclo.
No es meta: escribir funcionalidades del SRS, elegir la librería de IndexedDB ni el hosting.
Parada: `npm ci` y `npm run check:task` sin fallas, y el primer commit hecho.
Evidencia: la salida de `check:task` y de `npm run test:e2e`.
Escala: si una versión de la lista no instala o un peer choca, pare y avise.

Hecho:

- Raíz: `package.json` con workspaces (`web`, `tools/docs-word`), `.gitignore`, `.npmrc` (`ignore-scripts`, `save-exact`).
- Documentos: CLAUDE.md, STACK.md, ARCHITECTURE.md, CONSTRAINTS.md, DESIGN.md, REVIEW.md, SECURITY.md, CHANGELOG.md, `docs/zonas.md`, `docs/adr/0001` y `0002`, `docs/intent/`.
- `web/`: Vite 8, React 19, TypeScript 6.0 estricto, vite-plugin-pwa, Vitest, Playwright con axe, ESLint `strictTypeChecked`; una pantalla mínima con su prueba unitaria y su E2E.
- `.claude/settings.json` (lectura de `.env` negada) y `.claude/skills/verify/`.
- `.github/`: plantilla de PR, Dependabot y CI.

Decidido:

- TypeScript 6.0.3 y no 7.x, porque typescript-eslint 8.76 admite hasta < 6.1 (ADR-0002).
- `raices.md` se queda en la raíz porque el SRS firmado la cita con esa ruta.
- `registerType: 'prompt'` en la PWA: una actualización no recarga la página en medio de una sesión. Falta decidir cuándo se aplica.

- `npm install` con un solo lockfile en la raíz; se borró `tools/docs-word/package-lock.json`.
- `check:task` en verde (lint, tipos, 1 prueba unitaria, build con service worker) y E2E con axe en verde en tv-chrome, tv-edge y conduce-360.
- `git init -b main`, sin commits.

No funcionó:

- jsdom 31 y 30 pedían Node 24.15 o más nuevo y esta máquina tenía 24.13. Resuelto el 2026-12-20: Node 26.15.1 LTS y jsdom 31.3.0.

Pendiente de vigilar:

- `npm audit` marca 4 vulnerabilidades moderadas en `glob` y `minimatch`, solo de desarrollo (dependencias de las herramientas de build). `npm audit --omit=dev --audit-level=high` pasa.

Sigue:

1. Hecho: primer commit y repositorio en GitHub.
2. Hecho el 2026-12-20: `docs/zonas.md` y ADR-0002 revisados con contexto nuevo; ADR-0002 aceptado.
3. Propuestos el 2026-12-20: ADR-0003 (idb), ADR-0004 (TanStack Router) y ADR-0005 (actualización fuera de la sesión). Revisados con contexto nuevo y corregidos (migraciones con `if`, una sola ventana abre IndexedDB, `onNeedReload` en cada ventana, `basepath`). Se aceptan al empezar el ciclo 1 (2027-01-05), tras la primera prueba en código.
4. Hecho el 2026-12-20: iconos de 192 y 180 px (PR #11).
5. `scripts/` como workspace cuando entre la revisión del contenido antes de publicar (RF-06 c4, RF-13 c6, RF-14 c6, RF-16 c5, RF-17 c7).

GitHub (https://github.com/emilioorb/raices, público):

- Activo: secret scanning y push protection (SEC-2), reporte privado de vulnerabilidades, alertas y actualizaciones de seguridad de Dependabot.
- Ruleset `main`: sin borrado ni force push, historia lineal (solo squash), PR obligatorio con conversaciones resueltas, check `check` de CI obligatorio y al día con `main`, sin excepciones.
- Aprobaciones requeridas: 0, porque hay una sola persona y GitHub no deja aprobar el PR propio. CODEOWNERS pide la revisión, no la exige. Cuando haya una segunda persona, subir a 1 con aprobación del último push (REV-9).
