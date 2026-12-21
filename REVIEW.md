# Instrucciones de revisión

## Qué es Importante aquí

- Un dato del registro (alias, asistencia, participación, nota) que sale por la red, o una petición a un dominio externo.
- Un campo nuevo que guarde nombre completo, cédula, teléfono, diagnóstico u observaciones por persona.
- Una actualización de la aplicación que borre o deje ilegibles las sesiones, las canciones o las marcas de temas.
- Una migración de IndexedDB que llame a `deleteObjectStore` o `clear()`, que lea algo de afuera con `await` dentro de `upgrade`, o que no traiga su prueba con datos de la versión anterior (ADR-0003).
- Una recuperación de copia de seguridad que cambie datos antes de que la persona confirme, o que acepte un archivo inválido.
- Un texto que prometa mejorar la memoria o diga que Raíces es la CST.
- Una foto o un sonido sin origen ni licencia anotados.
- Una canción que se evita que puede salir como canción del día.
- Una pantalla de quien conduce que no se puede usar solo con teclado.

Nombres y estilo son Detalle como máximo.

## Detalles

Como mucho cinco por revisión.

## No revise

`package-lock.json`, `docs/word/`, `entrega/`, `brand-identity/` y lo que ya revisa el lint.

## Evidencia

Toda afirmación sobre comportamiento cita `archivo:línea`.
