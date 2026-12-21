# Límites de calidad

Un cambio que baja cualquiera de estas cifras no entra. Subir una cifra se hace en un PR propio.

| Dimensión | Límite | Lo verifica | Origen |
| --- | --- | --- | --- |
| Tipos | Cero errores de `tsc -b` en modo estricto, sin `any`, sin `as` ni `!`, sin `@ts-ignore` ni `@ts-expect-error` | `check:fast` | TS |
| Lint | Cero errores y cero avisos (`--max-warnings=0`), sin `eslint-disable` | `check:fast` | TS, NOM |
| Pruebas | Cada criterio de aceptación del SRS tiene al menos una prueba automática que lo nombra (`RF-NN, criterio N`) | revisión (REV-3) | RNF-13, PRU |
| Pruebas saltadas | Ninguna prueba con `skip`, `only` ni `todo` en `main` | revisión (AGE-7) | PRU |
| Accesibilidad | Cero violaciones de axe (WCAG 2.2 AA) en cada pantalla de quien conduce | E2E con `@axe-core/playwright` | RNF-09 |
| Contraste de la proyección | 7:1 o más entre texto y fondo | revisión con el manual de marca | RNF-07 |
| Rendimiento | Abre en menos de 3 s y cambia de pantalla en menos de 1 s, sin conexión, en el equipo del centro | medición en el equipo del centro | RNF-01 |
| Capacidad | Cumple el rendimiento con 900 sesiones y 40 alias | prueba con datos simulados | RNF-02 |
| Privacidad | Ninguna petición de red lleva datos del registro | E2E que vigila la red durante una sesión, su registro y su informe | RNF-04 |
| Dependencias | Ninguna vulnerabilidad alta o crítica en producción | `npm audit --omit=dev --audit-level=high` en `check:full` | DEP-3 |
| Costo | Ningún servicio de pago | revisión de STACK.md | RNF-03 |
