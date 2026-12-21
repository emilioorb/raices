---
name: verify
description: Arranca Raíces y la lleva a cada estado que importa antes de un commit, con una captura de cada uno. Úsela antes de cerrar cualquier tarea que cambie una pantalla.
---

# Verificar Raíces en el navegador

1. `npm run build -w web && npm run preview -w web -- --port 4173` (tarea pesada: siga el turno de `E:\.claude-turno\pesado.lock`). Use el build, no `dev`: el service worker solo existe en el build.
2. Abra `http://localhost:4173` con el navegador del agente, en una ventana de 1920 × 1080 y otra de 360 × 740.
3. Use solo alias inventados («A. B.», «Doña Prueba»). Nunca datos reales del centro.
4. Lleve la aplicación a cada estado que exista hoy y deje una captura en `tmp/verify/`:
   - Inicio recién instalada, sin grupos (RF-01, criterio 6).
   - Sesión en cada bloque: Bienvenida, Calentamiento, Actividad central y Cierre (RF-01, RF-02).
   - Una pregunta en cada peldaño de la escalera (RF-03).
   - Notas abiertas sobre la proyección (RF-06, criterio 6).
   - Registro vacío intentando guardar, y registro guardado (RF-09).
   - Sin conexión: en DevTools, Network › Offline, recargue y conduzca una sesión (RF-12).
   - Informe de un trimestre sin sesiones y con sesiones (RF-11).
   - Copia de seguridad: guardar, y recuperar un archivo inválido (RF-15).
5. Durante la sesión, revise en la pestaña Network que ninguna petición lleve datos del registro (RNF-04).
6. Cite cada captura en el resumen de la tarea. Si un estado todavía no existe, dígalo; no lo dé por verificado.
