# Raíces

PWA estática para conducir sesiones grupales de estimulación cognitiva en el Centro Diurno Coraje y Esperanza (TCU). Sin servidor, sin cuentas, sin IA y sin costo: todo vive en el dispositivo (IndexedDB).

- Requisitos firmados: @docs/srs.md. Nada fuera del SRS se construye sin un cambio aprobado por el centro.
- Stack y comandos: @STACK.md · Arquitectura: @ARCHITECTURE.md · Límites de calidad: @CONSTRAINTS.md · Diseño: @DESIGN.md
- Tarea en curso y su estado: @tasks/todo.md (léalo antes de tocar código y actualícelo al cerrar cada paso).
- Zonas de riesgo: @docs/zonas.md · Decisiones: `docs/adr/`.

## Reglas que no son obvias

- Antes de cerrar una tarea: `npm run check:task` y muestre la salida; después, la skill `verify`.
- `npm install`, `check:task`, `check:full`, builds y E2E son tareas pesadas: siga el turno de `E:\.claude-turno\pesado.lock`.
- Ningún dato del registro sale por la red (RNF-04). Nada de analítica, Sentry, fuentes ni imágenes de un CDN: todo se empaqueta.
- Participantes solo con alias; ningún campo de nombre, cédula, teléfono, diagnóstico ni observación por persona (RF-09, RN-06).
- Textos en español de Costa Rica, con «usted». Ningún texto promete mejorar la memoria; Raíces es «inspirado en los principios de la CST» (RN-08).
- Cada foto y sonido lleva su origen y licencia anotados (RN-09).
- Sin sombras, degradados, confeti ni animaciones de celebración (RNF-12).
- Commits con gitmoji y Conventional Commits: `✨ feat(sesion): …`.
