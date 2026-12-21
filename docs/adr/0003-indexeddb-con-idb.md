# ADR-0003: IndexedDB con idb

- **Estado:** Propuesto
- **Fecha:** 2026-12-20
- **Revisó:** revisión con contexto nuevo (`doubt-driven-development`), 2026-12-20

## Contexto

El registro vive solo en el dispositivo, en IndexedDB (ADR-0001, RNF-04). Las entidades son las de la sección 10 del SRS. Una versión nueva no puede borrar datos (RF-12, criterio 3), así que cada cambio de forma lleva su migración y su prueba (ARCHITECTURE.md), y una migración aplicada no se edita (BD-8). El volumen es chico: 900 sesiones y 40 alias en 3 años (RNF-02). Los estándares de Arclo no fijan una librería para IndexedDB; el ERP de Arclo y Tilarán 2028 usan idb 8.0.4.

La API nativa de IndexedDB trabaja con eventos y no con promesas, y sus errores se pierden fácil.

## Opciones consideradas

### idb 8.0.4

Envoltorio con promesas que copia la API nativa (Jake Archibald, ISC, publicado desde 2015; unos 1,2 KB con brotli según su documentación).

- A favor: tipos del esquema con `DBSchema`, que el compilador revisa en cada `put` y `get`; migraciones en `upgrade(db, oldVersion, newVersion, transaction)`, que es la misma idea de IndexedDB y se prueba caso por caso; callbacks `blocked`, `blocking` y `terminated` para las conexiones que se cruzan o se cortan; la misma librería que otros proyectos de Arclo.
- En contra: no trae consultas por varios índices ni observadores en vivo; si hacen falta, se escriben.

### Dexie 4.4.7

Base de datos sobre IndexedDB con su propio lenguaje de consultas (Apache-2.0; el paquete pesa 3,2 MB sin comprimir contra 82 KB de idb, `npm view … dist.unpackedSize`; el peso en el bundle se mide si se reconsidera).

- A favor: consultas ricas, `liveQuery` y migraciones declaradas con `version(n).stores()` y `upgrade()`.
- En contra: una capa más grande para un volumen de 900 sesiones; las versiones con `upgrade` no se pueden cambiar y las anteriores se mantienen declaradas, igual que en idb pero con su propia sintaxis de índices; su ecosistema empuja a Dexie Cloud, que Raíces no puede usar (sin servidor, RNF-03).

### IndexedDB nativo

- A favor: ninguna dependencia.
- En contra: API de eventos, sin tipos del esquema; más código propio para lo mismo que idb ya resuelve (DEP-1 pide que la dependencia valga la pena, y aquí vale).

## Decisión

Usaremos idb 8.0.4, con versión exacta en `web/package.json`. Todo el acceso a IndexedDB vive en un solo módulo de `web/src/lib/` (zona roja): ninguna funcionalidad llama a `openDB` por su cuenta.

- **Migraciones:** en `upgrade`, un bloque `if (oldVersion < N)` por versión, en orden, como en la documentación de idb, para que un dispositivo que salta varias versiones las aplique todas. Un `switch` con casos que caen al siguiente no compila con `noFallthroughCasesInSwitch` (`web/tsconfig.base.json`). Dentro de `upgrade` no se espera nada que no sea de IndexedDB. Una migración aplicada no se edita (BD-8); cada una lleva su prueba con datos de la versión anterior.
- **Borde:** lo que se lee de IndexedDB se valida antes de usarse, porque pudo escribirlo una versión anterior (ARCHITECTURE.md, «Datos»).
- **Una sola ventana abre la base:** la de quien conduce, que es la dueña del estado (DESIGN.md, «Una pantalla o dos»). La proyección no abre IndexedDB: recibe lo que pinta por `BroadcastChannel`. Así una migración no queda bloqueada por la proyección.
- **Conexiones que se cruzan o se cortan:** `blocking` (otra pestaña abrió una versión nueva) y `terminated` (el navegador cerró la base) cierran la conexión y pasan a un error tipado, «La base se cerró», que pide recargar. Las actualizaciones solo se aplican fuera de la sesión (ADR-0005), así que en una sesión normal no pasa; si pasa, lo escrito en pantalla se conserva en memoria hasta recargar.
- **Persistencia:** al primer registro se pide `navigator.storage.persist()`. Si el navegador lo niega, el respaldo es la copia de seguridad y su recordatorio (RF-15, criterio 6).

## Consecuencias

- Las pruebas de migración necesitan IndexedDB en Vitest: jsdom no lo trae. Se elige cómo simularlo (por ejemplo `fake-indexeddb`) en el PR que agrega el primer almacén, con DEP-1.
- Si un informe o una pantalla necesita consultas que idb no da, se escriben sobre los índices; con el volumen de RNF-02 se puede leer todo y filtrar en memoria.
- La copia de seguridad (RF-15) lee y escribe por el mismo módulo. Al recuperar, el archivo se lee y se valida completo **antes** de abrir la transacción; después se escribe todo en una sola transacción, sin esperar nada externo dentro (una transacción de IndexedDB se cierra sola si espera otra cosa: `TransactionInactiveError`). Así una recuperación fallida no deja datos a medias (RF-15, criterio 4).
