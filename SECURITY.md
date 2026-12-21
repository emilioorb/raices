# Política de seguridad

## Versiones con soporte

| Versión | Recibe correcciones |
| --- | --- |
| La última publicada | Sí |
| Anteriores | No. Con conexión, Inicio ofrece «Actualizar»; nunca se actualiza en medio de una sesión (RF-12, ADR-0005). |

## Defensas

- El registro vive solo en IndexedDB del dispositivo; la app no hace peticiones con datos (RNF-04). Todos los E2E fallan si sale una petición fuera del origen.
- CSP estricta `'self'`, HSTS, `nosniff`, `Referrer-Policy: no-referrer`, `COOP` y `Permissions-Policy`. La fuente única es `web/seguridad.ts`: genera `dist/_headers`, una `<meta>` de respaldo y las cabeceras del preview, y un E2E comprueba las tres.
- El hosting que se elija tiene que servir esas cabeceras y solo HTTPS (RNF-05).

## Cómo reportar una vulnerabilidad

No abra un issue público. Repórtela en privado con el botón «Report a vulnerability» de la pestaña [Security](https://github.com/emilioorb/raices/security/advisories/new) del repositorio.

Incluya, si puede:

- Qué pantalla o qué archivo está afectado, y en qué versión.
- Los pasos para reproducirla.
- Qué puede hacer alguien que la aproveche.
- Si piensa publicarla, en qué fecha.

No incluya alias, notas ni copias de seguridad reales del centro en el reporte.

## Qué pasa después

1. Confirmamos que recibimos el reporte en 5 días hábiles.
2. En 10 días hábiles le decimos si es una vulnerabilidad y qué tan grave es.
3. Publicamos la corrección y le damos crédito, salvo que prefiera no aparecer.

Si la vulnerabilidad expuso datos del registro, se avisa a la asociación, que es la responsable de la base de datos (Ley 8968).

## Fuera de alcance

- El equipo, el navegador y la red del centro.
- WhatsApp y el hosting del sitio estático.
- Ingeniería social contra el personal del centro.
