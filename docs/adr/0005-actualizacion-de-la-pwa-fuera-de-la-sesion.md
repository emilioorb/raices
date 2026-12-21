# ADR-0005: La PWA se actualiza fuera de la sesión

- **Estado:** Propuesto
- **Fecha:** 2026-12-20
- **Revisó:** revisión con contexto nuevo (`doubt-driven-development`) y lectura del código de vite-plugin-pwa 2.0.0, 2026-12-20

## Contexto

Una versión nueva se publica y el dispositivo la baja cuando tiene conexión (RF-12, criterio 3). Si la aplicación se recarga sola en medio de una sesión, el grupo ve la pantalla cambiar y quien conduce pierde el hilo; si pasa con el registro a medio llenar, el borrador tiene que sobrevivir (RF-09, criterio 4). La configuración ya usa `registerType: 'prompt'` (T0).

Cómo se comporta vite-plugin-pwa 2.0.0 (leído en `dist/client/build/register.js`):

- En modo `prompt`, el service worker nuevo queda en espera hasta que la app llama a `updateServiceWorker`; si nunca se llama, no se activa. `useRegisterSW` avisa con `needRefresh`.
- `updateServiceWorker` ignora su argumento (`_reloadPage`): solo le pide al service worker en espera que se active.
- Al activarse, **cada ventana** que ya estaba controlada recibe el evento `controlling` y se recarga, salvo que se haya pasado `onNeedReload`, que reemplaza esa recarga. Esto incluye la proyección y cualquier pestaña con un imprimible o el registro.
- Con `cleanupOutdatedCaches` (activo por omisión), el precache viejo se borra al activarse: una ventana que siga con el código viejo puede pedir un archivo que ya no está.
- El navegador busca versiones nuevas al registrar el service worker y al navegar de verdad, no al cambiar de ruta dentro de la app.

## Opciones consideradas

### `autoUpdate`

- A favor: nadie tiene que tocar nada.
- En contra: recarga sin avisar, también en medio de una sesión.

### `prompt` con el aviso en cualquier momento

- A favor: nada se recarga sin permiso.
- En contra: el aviso aparece sobre la proyección o mientras se registra; tocarlo por error recarga frente al grupo.

### `prompt` con el aviso solo fuera de la sesión

- A favor: la actualización llega sola a la próxima vez que se abre Inicio, sin cortar nada.
- En contra: si nadie vuelve a Inicio, el dispositivo sigue en la versión vieja hasta cerrar la app.

## Decisión

`registerType: 'prompt'` con `useRegisterSW` en la raíz de la app, y estas reglas:

- **Buscar:** al llegar a Inicio se llama a `registration.update()` (la registración llega en `onRegisteredSW`), porque cambiar de ruta no la dispara.
- **Ofrecer:** cuando `needRefresh` es verdadero, el aviso «Hay una versión nueva · Actualizar» se muestra solo en Inicio de la ventana de quien conduce, y solo si no hay una sesión en curso ni un registro a medio llenar (los dos viven en IndexedDB, ADR-0003). Durante la sesión no se muestra nada.
- **Activar:** «Actualizar» avisa por `BroadcastChannel` a las demás ventanas, que se preparan para recargar, y llama a `updateServiceWorker()`. Nunca se llama desde un temporizador ni desde un efecto (REA-3).
- **Recargar:** cada ventana pasa `onNeedReload`. Si no hay sesión en curso, recarga. Si por error hubiera una, no recarga: guarda el estado, muestra «Hay que recargar al terminar» a quien conduce y recarga al terminar la sesión. Como la activación solo se ofrece sin sesión, ese caso no debería darse.
- **Al abrir la app:** si todas las ventanas estaban cerradas, el service worker en espera se activa solo al abrir y la app ya arranca en la versión nueva, sin sesión de por medio. Si quedó otra ventana abierta, `workbox-window` avisa del que espera y se ofrece en Inicio.

## Consecuencias

- La actualización nunca borra datos: el service worker no toca IndexedDB, y cada cambio de forma va con su migración (ADR-0003).
- Tres pruebas E2E:
  1. Registrar una sesión, publicar una versión nueva, actualizar y comprobar que el registro sigue.
  2. Con dos ventanas en sesión y una versión nueva en espera, ninguna se recarga ni muestra el aviso.
  3. Una migración de la versión N a la N+1 con la proyección abierta, que no queda bloqueada.
- Lo que no está en el precache (si algún día hay archivos que se cargan aparte) puede faltar en una ventana que siga con el código viejo: por eso fotos, sonidos y fuentes van en el precache (DESIGN.md, «PWA»).
