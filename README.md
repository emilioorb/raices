<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand-identity/raices/kit/A/logo/full-color-dark.svg">
  <img src="brand-identity/raices/kit/A/logo/full-color.svg" alt="Raíces" width="360">
</picture>

**Sesiones grupales de estimulación cognitiva, listas para proyectar.**

Un programa de estimulación cognitiva inspirado en los principios de la CST,<br>
hecho para el Centro Diurno Asociación Coraje y Esperanza, en San Juan de San Ramón.

[![CI](https://github.com/emilioorb/raices/actions/workflows/ci.yml/badge.svg)](https://github.com/emilioorb/raices/actions/workflows/ci.yml)
![Funciona sin conexión](https://img.shields.io/badge/PWA-sin%20conexi%C3%B3n-1b4154)
![Costo para el centro](https://img.shields.io/badge/costo-%E2%82%A10-f15b30)
![TypeScript estricto](https://img.shields.io/badge/TypeScript-estricto-1b4154)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-1b4154)

</div>

---

## Qué es

Raíces le da al personal del centro una sesión de 45 minutos **sin preparar nada**: la facilitadora elige el grupo, conecta la TV y conduce. Las personas mayores no tocan la aplicación; ven la proyección y participan con la voz, con tarjetas o con gestos.

Al terminar, la sesión se registra con alias, sale un mensaje para la familia por WhatsApp y el centro tiene su informe trimestral para la junta sin armarlo a mano.

## Cómo es una sesión

![Una sesión de 45 minutos en cuatro bloques, con el dominio de la actividad central en rotación por grupo](docs/diagramas/sesion.png)

| Bloque | Qué pasa |
| --- | --- |
| **Bienvenida** · 10 min | La canción del grupo y la fecha del día |
| **Calentamiento** · 5 min | Algo corto para entrar en confianza |
| **Actividad central** · 25 min | El grupo elige entre dos temas del dominio que le toca |
| **Cierre** · 5 min | Las fotos del tema y un refrán o una canción |

Cada pregunta trae una **escalera de apoyos**: pregunta abierta, pista, dos opciones con imagen y respuesta. Nadie se queda sin contestar, y la primera pregunta de cada tema es siempre de opinión o de vivencia, nunca de memoria.

## Lo que Raíces cuida

| | |
| --- | --- |
| 🔒 **Los datos no salen del centro** | Todo se guarda en el dispositivo. Sin cuentas, sin servidor y sin nombres completos: cada participante es un alias. |
| 📴 **Funciona sin internet** | Después de la primera carga, la sesión completa corre sin conexión, con fotos y sonidos. |
| 💸 **No cuesta nada** | Sitio estático en un plan gratuito. Ningún servicio de pago, ni al instalar ni cada mes. |
| 🏠 **La conversación sigue en casa** | El Puente a casa abre WhatsApp con el tema del día y tres preguntas para la familia, sin guardar ningún teléfono. |
| 👀 **Se lee desde la última silla** | Contraste de 7:1 en la proyección, nada que se distinga solo por color y sin animaciones de celebración. |

Raíces no diagnostica, no evalúa y no promete mejorar la memoria.

## Empezar

Requiere Node 26 o más nuevo (`.nvmrc`: 26.15.1 LTS).

```sh
npm ci
npm run dev
```

| Comando | Para qué |
| --- | --- |
| `npm run check:task` | Lint, tipos, pruebas y build. Antes de cerrar cualquier cambio |
| `npm run check:full` | Lo anterior, más las pruebas de punta a punta con axe y la auditoría de dependencias |
| `npm run test:e2e` | Playwright en Chrome y Edge, a 1920 × 1080 y a 360 px |

El stack completo está en [STACK.md](STACK.md).

## Estado

| Ciclo | Fechas | Qué entra |
| --- | --- | --- |
| 0 | diciembre 2026 | ✅ Estructura del repositorio, CI y documentos |
| 1 | 5 al 20 de enero de 2027 | Sesión de hoy, proyección, escalera de apoyos, elección de tema, notas, temas marcados, sin conexión y contenido de fábrica |
| 2 | 21 de enero al 5 de febrero de 2027 | Canciones, imprimibles, registro, Puente a casa, informe trimestral, copia de seguridad, Creatividad, Caras y lugares, y Sonidos |

Salida a producción: **5 de febrero de 2027**, con una sesión real acompañada en el centro.

## Documentos

| | |
| --- | --- |
| 📋 [Requisitos (SRS)](docs/srs.md) | Lo que el sistema hace, firmado por el centro |
| 🏛️ [Arquitectura](ARCHITECTURE.md) y [decisiones](docs/adr/) | Cómo está armado y por qué |
| 📏 [Límites de calidad](CONSTRAINTS.md) | Las cifras que ningún cambio puede bajar |
| 🎨 [Diseño](DESIGN.md) y [manual de marca](brand-identity/raices/kit/A/raices-manual-de-marca.pdf) | Colores, tipografía y lo que no se hace |
| 🛡️ [Seguridad](SECURITY.md) | Cómo reportar una vulnerabilidad |
| 📝 [Cambios](CHANGELOG.md) | Qué cambió en cada versión |

## Créditos

Raíces es un Trabajo Comunal Universitario de **Emilio José Rodríguez Briceño**, de la Licenciatura en Ingeniería en Tecnologías de la Información y Comunicación Empresarial de la **Universidad Invenio**, para el **Centro Diurno Asociación Coraje y Esperanza**. Se desarrolla sin costo para el centro.

<div align="center">
<sub>Programa de estimulación cognitiva inspirado en los principios de la CST.</sub>
</div>
