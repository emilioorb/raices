# ADR-0001: PWA estática con los datos en el dispositivo

- **Estado:** Aceptado
- **Fecha:** 2026-12-20
- **Revisó:** decisión fijada por el SRS v1.0 firmado por el centro (secciones 2, 10 y 12)

## Contexto

El centro diurno no tiene presupuesto para software: el SRS pide ₡0 de costo inicial y mensual (OBJ-04, RNF-03). El taller se da en un salón donde no siempre hay internet, y la sesión no puede depender de la conexión (RF-12). El registro de asistencia y participación de personas de un centro diurno es información de salud, un dato sensible según la Ley 8968, y el SRS pide que no salga del dispositivo (RNF-04, RN-10). No hay cuentas ni roles: quien abre la aplicación puede hacer todo.

## Opciones consideradas

### Aplicación web estática que se instala, con IndexedDB

- A favor: hosting gratuito; funciona sin conexión con un service worker; los datos nunca salen del equipo; no hay credenciales que proteger.
- En contra: si el equipo se pierde o se borran los datos del navegador, se pierde lo registrado después de la última copia; no hay sincronización entre equipos.

### Aplicación web con servidor y base de datos

- A favor: los datos sobreviven al equipo y se ven desde varios dispositivos.
- En contra: cuesta cada mes, pide cuentas y contraseñas, saca los datos sensibles del centro y deja de funcionar sin conexión.

### Aplicación nativa de escritorio

- A favor: acceso pleno al sistema de archivos.
- En contra: hay que instalarla y actualizarla a mano en cada equipo y no corre en la TV con navegador.

## Decisión

Raíces es una aplicación web estática que se instala como PWA. Guarda el registro en IndexedDB del dispositivo y no hace ninguna petición de red con datos del registro. Para no perder el registro, el centro guarda una copia de seguridad en un archivo JSON, al menos una vez al mes, y el sistema recuerda hacerla cada 30 días (RF-15).

## Consecuencias

- No hay servidor, base de datos, autenticación ni secretos: SES, API, BD, AMB, DES y casi todo OBS y ALE de los estándares de Arclo no aplican.
- El respaldo depende de que el centro haga la copia. El aviso de 30 días y el manual lo cubren, pero no lo garantizan.
- La copia de seguridad contiene datos sensibles con alias: el sistema avisa dónde guardarla (RF-15, criterio 5).
- Cada cambio en la forma de lo guardado necesita una migración de IndexedDB, porque una actualización no puede borrar datos (RF-12, criterio 3).
- Una prueba E2E vigila que ninguna petición lleve datos del registro (RNF-04).
