# Arquitectura

Raíces es una sola aplicación web estática. No hay API ni servidor: el navegador sirve la aplicación desde la caché del service worker, guarda el registro en IndexedDB y entrega los archivos (copia de seguridad, informe, imprimibles) por descarga o impresión. La razón está en [ADR-0001](docs/adr/0001-pwa-estatica-sin-servidor.md).

## Capas

```text
web/src/
  app/            arranque, proveedores y navegación entre pantallas
  features/       una carpeta por funcionalidad del negocio (ARQ-2, EST-7)
  contenido/      el contenido de fábrica: temas, fotos, sonidos, preguntas y notas (RF-13 a RF-17)
  components/ui/  componentes de interfaz que usa más de una funcionalidad
  lib/            utilidades sin negocio que usa más de una funcionalidad
```

Las dependencias van hacia adentro: `features/` usa `contenido/`, `components/ui/` y `lib/`; nada de eso importa de `features/`. Una funcionalidad no importa los archivos internos de otra.

## Funcionalidades previstas

Cada carpeta se crea cuando entra su primer requisito, empieza plana y crece hacia adentro (EST-7).

| Carpeta | Requisitos | Ciclo |
| --- | --- | --- |
| `features/grupos/` | RF-01 (criterio 6), RN-11 | 1 |
| `features/sesion/` | RF-01, RF-02, RF-03, RF-04, RF-06 | 1 |
| `features/temas/` | RF-08 | 1 |
| `features/canciones/` | RF-05 | 2 |
| `features/imprimibles/` | RF-07 y bingo de RF-13 | 2 |
| `features/registro/` | RF-09 | 2 |
| `features/puente-a-casa/` | RF-10 | 2 |
| `features/informe/` | RF-11 | 2 |
| `features/copia-de-seguridad/` | RF-15 | 2 |

El contenido de fábrica (`contenido/`) es dato versionado con la aplicación, no registro del centro: no va en IndexedDB ni en la copia de seguridad.

## Datos

- Las entidades del registro son las de la sección 10 del SRS: grupo, sesión, asistente, asistencia, canción, marca de tema y envío del Puente a casa.
- Todo lo que entra desde afuera (el archivo de una copia de seguridad, lo leído de IndexedDB de una versión anterior) se valida en el borde antes de usarse (TS, ERR).
- Los errores esperados (archivo de copia inválido, almacenamiento lleno) son resultados tipados; solo lo inesperado lanza (ERR).
- Una versión nueva no borra datos (RF-12, criterio 3): cada cambio en la forma de lo guardado lleva su migración de IndexedDB y su prueba.

## Lo que la arquitectura prohíbe

- Peticiones de red con datos del registro (RNF-04). La única salida es el enlace `wa.me/?text=` sin número (RN-07).
- Recursos desde un CDN: fuentes, imágenes y sonidos se empaquetan, para que funcionen sin conexión y la CSP quede en `'self'`.
- Cuentas, sesiones de usuario o sincronización entre dispositivos (SRS, sección 2).
