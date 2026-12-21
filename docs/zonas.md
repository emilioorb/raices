# Zonas de riesgo

Clasificadas con la tabla de riesgo de REV-2. Si un cambio toca dos zonas, manda la más alta.

**Roja** (riesgo alto: `security-auditor`, duda metódica con contexto nuevo y aprobación de la persona responsable):

- `web/src/features/registro/`: datos personales sensibles (Ley 8968).
- `web/src/features/copia-de-seguridad/`: exporta y reemplaza todo el registro; un error borra datos.
- El acceso a IndexedDB y sus migraciones (`web/src/lib/` o donde quede): una actualización no puede borrar datos (RF-12).
- `web/vite.config.ts`, en lo que toca al service worker y su caché.
- `.github/workflows/`.

**Amarilla** (riesgo medio: `/code-review` del diff y aprobación sobre la evidencia):

- `web/src/features/sesion/`, `grupos/`, `temas/`, `canciones/`, `puente-a-casa/` e `informe/`: lógica de producto sin datos sensibles nuevos. El Puente a casa y el informe pasan a rojo si cambian qué datos salen del dispositivo.
- `web/src/contenido/`: cada recurso nuevo revisa licencia (RN-09) y recuerdos sensibles.

**Verde** (riesgo bajo: chequeos automáticos):

- `web/src/components/ui/`, estilos, textos sin promesas clínicas, documentación, `tools/docs-word/`.

Clasificó: agente, según REV-2 · validó: pendiente de `doubt-driven-development`.
