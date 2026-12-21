# Zonas de riesgo

Mapa de zonas que pide AGE-2, clasificado con la tabla de riesgo de REV-2, que fija el nivel de revisión. Si un cambio toca dos zonas, manda la más alta.

**Roja** (riesgo alto: `security-auditor`, duda metódica con contexto nuevo y aprobación de la persona responsable):

- `web/src/features/registro/`: datos personales sensibles (Ley 8968).
- `web/src/features/copia-de-seguridad/`: exporta y reemplaza todo el registro; un error borra datos.
- `web/src/features/puente-a-casa/`: la única salida a la red permitida (RN-07, RF-10 criterio 4).
- `web/src/features/informe/`: lee el registro y no puede mostrar alias ni datos de una persona (RF-11 criterio 4).
- El acceso a IndexedDB y sus migraciones (`web/src/lib/` o donde quede): una actualización no puede borrar datos (RF-12).
- `web/vite.config.ts` completo: manifiesto, service worker y su caché.
- `web/index.html` y el archivo de cabeceras del hosting cuando exista: la CSP `'self'` (ARCHITECTURE.md) y HTTPS (RNF-05) deciden qué puede salir del dispositivo (RNF-04).
- Licencias de recursos y fotos de personas en `web/src/contenido/`: RN-09 y RF-16 criterio 5 (ninguna foto de un participante ni de su familia).
- Cadena de suministro: `package.json` (raíz y `web/`), `package-lock.json` y `.npmrc`, que lleva `ignore-scripts=true`. Un lockfile que cambia sin su `package.json` es una alerta.
- `.github/`: workflows, `dependabot.yml` (decide qué dependencias entran) y `CODEOWNERS` (decide quién revisa).
- `.claude/`: la negación de lectura de `.env` y la skill `verify`, que cierra cada tarea.

**Amarilla** (riesgo medio: `/code-review` del diff y aprobación sobre la evidencia):

- `web/src/features/sesion/`, `grupos/`, `temas/` y `canciones/`: lógica de producto sin datos sensibles.
- Textos y preguntas de `web/src/contenido/`: recuerdos sensibles y RN-08.
- `web/public/`: lo que se sirve sin pasar por `contenido/` también revisa licencia (RN-09).
- `web/e2e/`: la prueba que vigila la red (RNF-04) y la de axe (RNF-09) son límites de CONSTRAINTS.md.

**Verde** (riesgo bajo: chequeos automáticos):

- `web/src/components/ui/`, estilos, documentación y `tools/docs-word/`.

Clasificó: agente, según AGE-2 y REV-2 · validó: revisión con contexto nuevo (`doubt-driven-development`), 2026-12-20.
