# Tareas

## T6 · Escalera de apoyos y primer tema del Baúl (en curso)

Meta: RF-03, criterios 1 a 6, con RN-03 y RN-04; RF-02 c2 (foto, palabra clave y pregunta a la vez); el modelo del contenido de fábrica y su revisión antes de publicar (RF-13 c2 y c6, RF-06 c4); un primer tema del Baúl, «La pulpería de antes», con fotos de Wikimedia Commons de licencia libre.
No es meta: los otros nueve temas, el sonido del tema (RF-13 c1), la elección entre dos temas (RF-04) y las notas completas sobre la proyección (RF-06).
Parada: `check:task` y `test:e2e` en verde; una prueba nombrada por criterio; la revisión del contenido corre en `check:task` y falla nombrando el recurso.
Evidencia: salida de los dos comandos y capturas de `verify` de la pregunta en cada peldaño (RF-03) en 1920 × 1080 y 1024 × 768, y de la escalera de quien conduce en 360 × 740.
Escala: si una foto no tiene licencia verificable en su página de Commons, no entra.

Decidido (2026-12-21, con Emilio):

- «Repetir» vuelve al peldaño 1: la pregunta se hace otra vez desde cero. RN-03 se lee como que no se baja un peldaño a la vez.
- Las fotos salen de Wikimedia Commons, solo de dominio público, CC0, CC BY o CC BY-SA, verificadas en la página del archivo; se empaquetan con la app y su autor, licencia y enlace quedan en el contenido (RN-09).
- «Siguiente» (y el clicker) sube la escalera peldaño a peldaño y, con la respuesta a la vista, pasa de pregunta: es la única acción principal (DESIGN.md).
- La pregunta y el peldaño se guardan en la sesión en curso sin cambiar el almacén: una sesión guardada antes los lee como 0 y 1, con su prueba.
- Mientras el Baúl tenga un solo tema, la Actividad central lo usa sin pedir elección (RF-04 c4). Los créditos de cada foto los ve quien conduce, no el grupo.

Hecho (auditoría responsive, 2026-12-21, a pedido de Emilio):

- Sesión con la composición de DESIGN.md: dos columnas desde 1024 px (miniatura y barra a la izquierda, notas con scroll propio a la derecha), barra fija abajo por debajo de 1024 px, escalera y «Siguiente» de 64 px, rejilla de 2 × 2 por debajo de 600 px.
- Inicio: logo recortado a su trazo, ancho de 640 px; en teléfono horizontal, marca a la izquierda y acción a la derecha. Grupos: el formulario antes de la lista y, en horizontal, al lado.
- `e2e/responsive.spec.ts`: 7 pantallas × 11 tamaños de quien conduce, sin scroll horizontal, sin texto de menos de 16 px ni controles de menos de 48 px, contenido de 1440 px o menos, la acción principal a la vista en todos (también en 640 × 360) y axe en claro y oscuro. El texto de la miniatura queda fuera de la regla de 16 px: es la proyección reducida y está oculta a lectores de pantalla.
- `check:task` en verde (104 unitarias) y `test:e2e` 137 de 137.

Hecho (`/code-review` del diff, zona amarilla): cuatro hallazgos importantes, corregidos con su prueba.

- El foco se perdía al usar un apoyo (el botón se desmonta): ahora pasa a la acción principal nueva (WCAG 2.4.3).
- `responsive.spec.ts` abría páginas propias sin el vigilante de red y de consola: ahora usa la página del fixture con `test.use`.
- «Proyectar» con una confirmación abierta dejaba el clicker sin efecto: queda desactivado mientras se confirma.
- La barra fija tapaba el foco por debajo de 1024 px: su alto se mide y va a `scroll-padding-bottom`; en teléfono horizontal la barra pasa a la columna derecha. La E2E mide las dos cosas y que ningún control quede cortado por el borde.

Hecho (`security-auditor` del cambio en `sesion-en-curso`, zona roja): 0 críticos, 0 altos, 0 medios, 3 bajos, corregidos con su prueba. Sin migración: los campos son opcionales y sin índice.

- Una pregunta fuera de rango (contenido que cambió con una versión nueva) se ajusta a la última del bloque, al leer y al moverse.
- Una pregunta o un peldaño dañados ya no pierden la sesión: se sigue en la pregunta 0 y el peldaño 1.
- `Number.isSafeInteger` en vez de `Number.isInteger`.

Deuda para RF-04: la pregunta es un índice dentro de un tema que no se guarda. Con la elección entre dos temas, guardar `temaId` en la sesión en curso y validarlo contra `TEMAS` al leer.

## T5 · Proyección a pantalla completa (cerrada)

Meta: RF-02, criterios 1, 3 y 4, en modo de una pantalla, con el lienzo de DESIGN.md («Proyección», «Pantalla completa», «Teclado, control remoto y clicker»).
No es meta: el criterio 2 (foto, palabra clave y pregunta) llega con el contenido de RF-13; el modo de dos pantallas y las notas sobre la proyección, con RF-06 c5 y c6.
Parada: `check:task` y `test:e2e` en verde; una prueba nombrada por criterio; el lienzo sin scroll en los tamaños de proyección de DESIGN.md.
Evidencia: salida de los dos comandos y capturas de `verify` de la proyección en 1920 × 1080, 1280 × 800 (16:10), 1024 × 768 (4:3) y 800 × 600, y del aviso «Pulse F11 para ampliar».
Escala: si la pantalla completa no se puede probar en Playwright, pare y avise.

Decidido:

- La pantalla completa se pide sobre el documento dentro del mismo clic y la proyección es una capa fija; cambiar de bloque no recarga ni navega, así no se sale de pantalla completa.
- Mientras se proyecta, se avanza con teclado o clicker. Los botones de la sesión vuelven al salir con Esc; en una pantalla táctil, quedan en la capa de notas de RF-06 c6.

Hecho:

- `lib/pantalla-completa.ts` (pedir, salir y saber si hay pantalla completa, también en navegadores sin la API) y `features/sesion/proyeccion/`: lienzo de 1920 × 1080 escalado con `--u`, zona segura del 5 %, tilde y bloque a 96 px; teclas de DESIGN.md (B, «.» y F5 no mueven nada; Espacio y Enter no avanzan sobre un control).
- «Proyectar» en la sesión; si el navegador no deja ampliar, la proyección sigue en la ventana con «Pulse F11 para ampliar»; al salir con Esc, «Volver a pantalla completa» recibe el foco.
- Pruebas nombradas por criterio: RF-02 c1 (E2E con pantalla completa real en Chrome y Edge), c3 (unitaria y E2E) y c4 (unitaria y E2E); el lienzo 16:9, entero y sin scroll en los nueve tamaños de proyección.
- `/code-review` del diff (zona amarilla): cuatro hallazgos, todos corregidos con su prueba. El foco vive en la capa y no en un botón (Espacio y Enter del clicker avanzan, no cierran ni reabren); la capa va en un portal y deja inerte el resto de la página, y sale de pantalla completa al desmontarse; una guarda síncrona impide que el rebote de un clicker se salte un bloque.
- `check:task` en verde (80 unitarias) y `test:e2e` 60 de 60. `verify`: capturas 9 a 11 en `tmp/verify/` (proyección en 1920 × 1080, 1280 × 800, 1024 × 768 y 800 × 600; aviso F11 en 1920 × 1080 y 360 × 740; «Volver a pantalla completa»), sin peticiones fuera del origen.

## T4 · CSP y cabeceras de seguridad (cerrada)

Meta: el hallazgo medio de `security-auditor` en T3. CSP estricta (`'self'`), HSTS, `nosniff`, `Referrer-Policy`, `COOP` y `Permissions-Policy` que deje `fullscreen` y `window-management` a la propia app (RNF-04, RNF-05, ARCHITECTURE.md).
No es meta: elegir el hosting (SRS, sección 12).
Parada: `check:task` y `test:e2e` en verde; un E2E que lee las cabeceras, la `<meta>` y el `_headers`, y otro que prueba que la CSP bloquea una conexión a otro origen; ningún E2E con errores de consola ni violaciones de CSP.
Evidencia: salida de los dos comandos.
Escala: si la CSP obliga a `'unsafe-inline'` o `'unsafe-eval'`, pare y avise.

Decidido:

- Una sola fuente, `web/seguridad.ts`: de ahí salen `dist/_headers` (formato de Netlify y Cloudflare Pages, los dos gratuitos), una `<meta>` de respaldo solo en el build y las cabeceras de `vite preview`. Si el hosting elegido usa otro formato, se traduce el mismo objeto.
- La `<meta>` no lleva `frame-ancestors` ni `upgrade-insecure-requests`: el navegador las ignora ahí. Por eso la cabecera del hosting sigue haciendo falta.

Hecho:

- `web/seguridad.ts`, el plugin `raices-seguridad` en `vite.config.ts` y las cabeceras de `vite preview`. Sin `'unsafe-inline'` ni `'unsafe-eval'`: el build no tiene scripts ni estilos en línea.
- El fixture de E2E ahora falla también ante errores de consola o violaciones de CSP. `e2e/seguridad.spec.ts` lee las cabeceras, la `<meta>` y el `_headers`, y prueba que un `fetch` a otro origen queda bloqueado.
- `check:task` en verde (62 unitarias) y `test:e2e` 48 de 48. Sin cambios de pantalla: `verify` no aplica.
- SECURITY.md: sección «Defensas» y corregido que la app «se actualiza sola» (ADR-0005).

Pendiente para cuando se elija el hosting: confirmar que sirve `_headers` (o traducirlo) y que fuerza HTTPS.

## T3 · Sesión de hoy (cerrada)

Meta: RF-01, criterios 1 a 5, con RN-01, RN-02 y RN-11. Quien conduce elige el grupo y empieza: el sistema arma la sesión con Bienvenida, Calentamiento, Actividad central y Cierre, y el dominio que le toca a ese grupo según su última sesión. Si cierra la app y vuelve el mismo día, se le ofrece seguir donde quedó.
No es meta: el contenido de cada bloque, la proyección a pantalla completa ni la escalera (RF-02, RF-03, RF-13); el registro de asistencia (RF-09).
Parada: `check:task` y `test:e2e` en verde; una prueba nombrada por criterio (`RF-01, criterio N`); migración v1 → v2 probada con datos de v1; revisión de zona roja de `web/src/lib/almacen/`.
Evidencia: salida de los dos comandos y capturas de `verify` (Inicio con grupos para empezar, cada bloque, oferta de seguir).
Escala: si la rotación por grupo pide un dato que el SRS no da, pare y avise.

Decidido:

- «Última sesión registrada» (RF-01 c2): al terminar una sesión se guarda con su fecha, grupo y dominio; RF-09 le suma asistentes y participación en el ciclo 2. Una sesión que no se termina no cuenta para la rotación.
- La sesión en curso es una sola por dispositivo y vive en IndexedDB (store `sesion-en-curso`, migración v2). Solo se ofrece seguirla el mismo día, en hora de Costa Rica (RNF-11). Leerla no borra nada: la de otro día o la de un grupo quitado la reemplaza la siguiente que se empiece. Una vigente no se pisa: se sigue o se descarta.
- Un grupo con una sesión empezada no se puede quitar, y terminar comprueba que el grupo siga existiendo (RN-11).

Deuda anotada (revisión de zona roja):

- Un grupo con una sesión guardada dañada no puede empezar otra hasta recuperar una copia (RF-15, ciclo 2). Es a propósito: no se inventa la rotación.
- La rotación ordena por `terminadaEn`, la hora del dispositivo. Si el equipo pierde la hora, la rotación puede tomar una sesión vieja. Si pasa en el centro, guardar un número de secuencia por grupo.

Hecho:

- `features/sesion/`: rotación de dominios (RN-02) por grupo (RN-11), cuatro bloques (RN-01), sesión en curso con seguir, terminar y descartar, en Inicio y en `/sesion`.
- Migración v1 → v2 (`sesion-en-curso`) probada con la forma real de v1; `lib/fecha.ts` con el día en hora de Costa Rica y su prueba de medianoche.
- Revisión de zona roja con contexto nuevo (un obligatorio: sesión guardada de un grupo quitado) y `security-auditor` (0 críticos, 0 altos): corregidos el obligatorio, los opcionales 2 a 5, 7, 8, 10 a 12 y los cuatro bajos, cada uno con su prueba. El vigilante de red (RNF-04) corre ahora en todos los E2E.
- `check:task` en verde y `test:e2e` en verde; `verify` con 16 capturas en `tmp/verify/` (Inicio para empezar, los cuatro bloques, la oferta de seguir sin conexión, la confirmación y la sesión terminada) en 1920 × 1080 y 360 × 740, sin peticiones fuera del origen.

Sigue:

- T4: CSP y cabeceras de seguridad (hallazgo medio de `security-auditor`): CSP estricta solo en el build, HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy` que deje `fullscreen` y `window-management`, y un E2E que las lea. Antes de RF-09 y RF-15.

## T2 · Grupos (cerrada)

Meta: RF-01, criterio 6, y RN-11. Al abrir la app por primera vez se pide crear el primer grupo; después se pueden crear los grupos que se quiera, cambiarles el nombre y quitar uno sin sesiones. Entran IndexedDB con idb (ADR-0003), el router (ADR-0004) y el aviso de versión nueva (ADR-0005).
No es meta: alias, sesiones, registro (llegan con RF-01 c1 a c5 y RF-09).
Parada: `check:task` y `test:e2e` en verde; una prueba por cada parte del criterio que la nombre (`RF-01, criterio 6`); la migración v0 → v1 probada; revisión de la zona roja (`web/src/lib/`) con contexto nuevo.
Evidencia: salida de los dos comandos y capturas de `verify` (Inicio sin grupos, lista de grupos, error al guardar vacío).
Escala: si idb, el router o el aviso de versión no se comportan como dicen sus ADR, pare y avise.

Decidido:

- Dependencias con al menos 7 días publicadas (la espera de DEP-4): idb 8.0.4, `@tanstack/react-router` 1.171.0, `@tanstack/react-query` 5.108.7 (lecturas de IndexedDB con caché e invalidación, REA-6; la misma librería que los otros proyectos de Arclo) y, para pruebas, `fake-indexeddb` 6.2.9 (ADR-0003, «Consecuencias»).
- Errores esperados de IndexedDB (`QuotaExceededError`, base cerrada o de versión futura) como resultado tipado con `enElAlmacen`; lo leído se valida como `unknown` antes de usarse, también al crear y renombrar.
- Migraciones en `web/src/lib/almacen/migraciones.ts`, una función por versión; REVIEW.md marca como Importante una migración que borre o vacíe un almacén.
- `onNeedReload` recarga siempre: todavía no hay sesiones. La regla «no recargar con sesión en curso» y el aviso por `BroadcastChannel` entran con RF-01 c4 y la ventana de quien conduce (RF-06 c5).

Hecho:

- Capa de datos: `web/src/lib/almacen/` (base con singleton que no guarda rechazos, avisos de cierre con `blocked`, `blocking` y `terminated`, migración v0 → v1, persistencia).
- `features/grupos/`: Inicio pide el primer grupo; la pantalla Grupos crea, renombra y quita (solo sin sesiones, RN-11).
- Rutas con TanStack Router (`/` y `/grupos`) y aviso de versión nueva en Inicio (ADR-0005).
- Revisión de zona roja con contexto nuevo: dos obligatorios (excepciones perdidas, lecturas sin validar) y los opcionales 3 a 5, 7 y 8 corregidos con su prueba.
- `check:task` en verde (30 pruebas unitarias) y `test:e2e` 27 de 27 en verde.
- `verify`: capturas en `tmp/verify/` de Inicio sin grupos, error al guardar vacío, Inicio con grupo, lista de grupos, confirmación de quitar y Grupos sin conexión, en 1920 × 1080 y 360 × 740; ninguna petición fuera del origen.

Pendiente:

- Las tres pruebas E2E de actualización de ADR-0005 piden dos builds distintos del service worker: entran con la ventana de quien conduce. Después se aceptan los ADR-0003 a 0005.

## T1 · Base visual (cerrada)

Meta: que la aplicación use la marca según DESIGN.md: tokens del kit A copiados a `web/src/`, tokens semánticos de Raíces, Bitter empaquetada, la base CSS (foco, táctil, movimiento reducido, temas claro y oscuro) y la pantalla de Inicio con el logo.
No es meta: ninguna funcionalidad del SRS (grupos, sesión, IndexedDB, router); eso va en T2 en adelante.
Parada: `check:task` y `test:e2e` en verde, con axe sin violaciones en tema claro y oscuro, y sin scroll horizontal de 360 a 1920 px.
Evidencia: la salida de los dos comandos y capturas de Inicio en 360, 1366 × 657 y 1920 × 1080.
Escala: si una fuente o un token no llega al contraste de DESIGN.md, pare y avise.

Decidido:

- Bitter con `@fontsource/bitter` 5.3.1 (OFL-1.1): se usan sus woff2 latinos de 400 y 700 con un `@font-face` propio, para fijar `font-display: block` (DESIGN.md, «Tipografía»). Caprasimo no se empaqueta: el logo del kit ya viene en trazos.
- Temas con `light-dark()` y `color-scheme`: cada token se escribe una vez; sigue al sistema salvo que `data-theme` lo fije. La proyección tiene su propio «Salón oscuro» con `data-salon`.

Hecho:

- `web/src/styles/`: `marca.css` (copia del kit), `fuentes.css`, `tema.css` y `base.css`. Logo del kit en `web/src/assets/marca/`.
- Inicio con el logo (claro y oscuro) y la frase de RN-08.
- E2E: axe en claro y oscuro, sin scroll horizontal en 8 tamaños de 360 a 2560 px, Bitter cargada y ninguna petición fuera del origen. `check:task` en verde y `test:e2e` 15 de 15 en verde (tv-chrome, tv-edge, conduce-360).
- Capturas en 360 × 640, 1366 × 657 y 1920 × 1080, claro y oscuro, revisadas.

## T0 · Estructura del repositorio (cerrada)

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
