# Especificación de requisitos (SRS): Raíces

## 0. Control del documento

| Campo | Valor |
| --- | --- |
| Proyecto | Raíces |
| Cliente | Centro Diurno Asociación Coraje y Esperanza |
| Cédula jurídica | 3-002-489289 |
| Dirección | 500 m norte del Polideportivo, San Juan de San Ramón, Alajuela |
| Teléfono | 2445-6208 |
| Correo | contacto@corajeyesperanza.org |
| Desarrolla | Emilio José Rodríguez Briceño |
| Carrera | Licenciatura en Ingeniería en Tecnologías de la Información y Comunicación Empresarial |
| Universidad | Universidad Invenio |
| Modalidad | Trabajo Comunal Universitario (TCU), sin costo para el centro |
| Referencias | `raices.md` (documento de la idea, 2026-12-04); `docs/evaluacion.md` (2026-12-04); manual de marca de Raíces, versión 1.0 (2026-12-04) |
| Versión | 1.0 |
| Fecha | 2026-12-04 |
| Estado | Propuesta para aprobación del centro |

| Versión | Fecha | Cambio | Autor |
| --- | --- | --- | --- |
| 1.0 | 2026-12-04 | Versión que se presenta al centro para su aprobación | Emilio José Rodríguez Briceño |

Después de aprobado, el SRS solo cambia con un cambio escrito y aprobado por el centro, y cada cambio aprobado sube la versión.

## 1. Objetivos de negocio

| ID | Objetivo | Cómo se mide |
| --- | --- | --- |
| OBJ-01 | Que el personal conduzca una sesión de estimulación cognitiva sin preparar nada | La facilitadora conduce sola 4 sesiones seguidas sin preparar material digital, durante el primer mes de uso |
| OBJ-02 | Que las personas mayores participen y quieran volver | En los primeros 3 meses de uso, la participación observada promedio por sesión es de 2 o más en la escala de 1 a 3, y el grupo pide repetir al menos un tema por mes |
| OBJ-03 | Que la junta rinda cuentas de la actividad sin armar el informe a mano | El informe trimestral sale del registro en menos de 5 minutos, en el primer cierre de trimestre |
| OBJ-04 | Que el centro no gaste nada | ₡0 de costo inicial y ₡0 de costo mensual para el centro |
| OBJ-05 | Que la conversación siga en casa | Se envía al menos un mensaje a familias en la mitad o más de las sesiones de los primeros 3 meses |

## 2. Alcance

**Incluye:**

- «Sesión de hoy»: una sesión grupal de 45 minutos en cuatro bloques, lista para proyectar.
- Proyección a pantalla completa en TV o proyector.
- Escalera de apoyos en cada pregunta: dar pista, mostrar opciones y mostrar respuesta.
- Elección del grupo entre dos temas.
- Lista de canciones del grupo y lista de canciones que se evitan.
- Notas para quien conduce en cada pantalla.
- Ficha imprimible «Las 8 reglas» y hoja de observación para formar voluntarios.
- Diez temas completos del Baúl, generadores de orientación, números, palabras y categorías, y actividades de Creatividad.
- Dos dominios más: Caras y lugares, y Sonidos.
- Juegos de letras dentro de Palabras y bingo dentro de Números.
- Registro de cada sesión con iniciales o alias.
- Botón «Puente a casa», que abre WhatsApp con un mensaje para la familia.
- Informe trimestral en PDF.
- Copia de seguridad del registro en un archivo, y su recuperación en otro dispositivo.
- Funcionamiento sin conexión e instalación en TV, laptop o tableta.

**No incluye:**

- Diagnóstico, evaluación clínica ni promesas de mejora cognitiva.
- Uso individual de la aplicación por las personas mayores.
- Cuentas de usuario, contraseñas, servidor ni sincronización automática entre dispositivos.
- Guardar nombres completos, cédulas, teléfonos, diagnósticos o fotos de las personas del centro.
- Inteligencia artificial y personalización con fotos familiares.
- Niveles de dificultad por grupo.
- Mascotas, rachas, puntos, confeti o animaciones de celebración.
- Envío automático de mensajes: quien conduce elige el contacto en WhatsApp y envía.
- El archivo de historias «Los abuelos enseñan».
- Uso en otros centros diurnos.
- Los ejercicios de movimiento: los define y aprueba un profesional del centro; Raíces solo los muestra.

## 3. Interesados, usuarios y roles

**Interesados:**

| Rol en el proyecto | Parte | Nombre | Contacto | Qué decide |
| --- | --- | --- | --- | --- |
| Encargada | Asociación Coraje y Esperanza | Grettel Cruz Ramírez | Tel. 2445-6208 | Firma el SRS, prueba y aprueba cada ciclo por escrito, pide cambios |
| Revisión profesional | Profesional que designe el centro (gerontología, terapia ocupacional o fisioterapia) | Lo designa el centro | Por medio de la encargada | Revisa la estructura de la sesión y los ejercicios de movimiento |
| Líder del proyecto | Universidad Invenio | Emilio José Rodríguez Briceño | Estudiante de TCU | Planifica los ciclos, registra las aprobaciones |

**Usuarios del sistema:** no hay cuentas ni permisos; quien abre la aplicación puede hacer todo.

| Rol | Quién es | Cuántos | Qué puede hacer |
| --- | --- | --- | --- |
| Facilitadora | Personal del centro que conduce los talleres | El personal del centro | Conducir la sesión, registrar, enviar el Puente a casa, gestionar temas y canciones |
| Voluntario | Persona voluntaria o estudiante de TCU en formación | 2: el estudiante de TCU y la persona del centro que escoja la encargada | Lo mismo que la facilitadora, según su etapa de formación |
| Coordinadora | Persona de la administración o de la junta | 1 | Generar el informe trimestral, y guardar y recuperar la copia de seguridad |

El centro atiende a 33 personas adultas mayores, de lunes a viernes de 9:00 a. m. a 3:00 p. m. Con ese número, las sesiones se hacen por grupos, y el centro crea los que necesite. Las personas mayores no usan la aplicación: ven la proyección y participan con la voz, con tarjetas o con gestos.

## 4. Glosario

| Término | Definición |
| --- | --- |
| Participante | Persona adulta mayor que asiste al centro y forma parte de un grupo |
| Grupo | Conjunto de participantes que hace la sesión junto. El centro crea los grupos que necesite |
| Sesión | Encuentro grupal de 45 minutos con cuatro bloques: Bienvenida, Calentamiento, Actividad central y Cierre |
| Bloque | Cada una de las cuatro partes de una sesión |
| Dominio | Tipo de actividad central: Baúl, Palabras, Números, Categorías, Creatividad, Caras y lugares o Sonidos |
| Caras y lugares | Dominio con fotos de personajes y sitios conocidos de Costa Rica y de San Ramón, para opinar y reconocer |
| Sonidos | Dominio con sonidos conocidos para reconocer y conversar sobre lo que recuerdan |
| Creatividad | Dominio en que el grupo hace algo junto: una receta, una canción o un dibujo colectivo |
| Copia de seguridad | Archivo con el registro, las canciones y las marcas de temas, que el centro guarda fuera del dispositivo |
| Baúl | Dominio de reminiscencia con fotos y sonido |
| Tema | Unidad de contenido de un dominio (por ejemplo, «La pulpería de antes»), con sus fotos, su sonido y sus preguntas |
| Generador | Parte del sistema que arma contenido a partir de parámetros: la fecha del día, precios y vueltos, refranes, grupos de objetos |
| Escalera de apoyos | Los cuatro peldaños de ayuda de una pregunta: pregunta abierta, pista, opciones con imagen y respuesta |
| Notas | Guion para quien conduce: qué decir, qué preguntar primero y qué hacer si nadie responde |
| Canción que se evita | Canción que entristece a alguien del grupo y que el sistema nunca propone |
| Alias | Iniciales o apodo con que se registra a un participante, sin nombre completo |
| Participación | Valor de 1 a 3 que quien conduce anota por participante en una sesión: 1 presente, 2 responde cuando se le invita, 3 aporta por iniciativa propia |
| Puente a casa | Mensaje para la familia con el tema del día y tres preguntas para conversar |
| CST | Terapia de Estimulación Cognitiva. Raíces se inspira en sus principios; no es el protocolo |
| TCU | Trabajo Comunal Universitario |
| SRS | Especificación de requisitos de software: este documento |
| MVP | Producto mínimo viable: los requisitos con prioridad MVP |
| OBJ, CU, RF, RN, RNF, DEP | Objetivo, caso de uso, requisito funcional, regla de negocio, requisito no funcional y dependencia |

## 5. Casos de uso

![Figura 1. Casos de uso y actores de Raíces](diagramas/casos-de-uso.png)

**CU-01 · Conducir la sesión de hoy**

| Campo | Contenido |
| --- | --- |
| Actor | Facilitadora |
| Objetivo | OBJ-01, OBJ-02, OBJ-04 |
| Disparador | Llega la hora del taller y el grupo está reunido frente a la TV |
| Precondición | La aplicación se abrió al menos una vez con conexión en ese dispositivo |
| Resultado | El grupo recorrió los cuatro bloques y la sesión queda lista para registrarse |
| Requisitos | RF-01, RF-02, RF-03, RF-04, RF-05, RF-06, RF-07, RF-08, RF-12, RF-13, RF-14, RF-16, RF-17, RN-01, RN-02, RN-03, RN-04, RN-05, RN-11 |

Flujo principal:

1. La Facilitadora indica que quiere empezar la sesión de hoy y con qué grupo.
2. El sistema arma la sesión con los cuatro bloques y el dominio que le toca a ese grupo.
3. El sistema proyecta la Bienvenida: la canción del día y la orientación del día.
4. La Facilitadora avanza al Calentamiento y luego a la Actividad central.
5. El sistema muestra dos temas del dominio y la Facilitadora marca el que eligió el grupo.
6. El sistema muestra la primera pregunta del tema, en el peldaño 1.
7. La Facilitadora pide apoyos si hacen falta y avanza pregunta por pregunta.
8. El sistema muestra el Cierre con las fotos del tema y un refrán o una canción.
9. La Facilitadora termina la sesión.

Flujos alternos:

- 5b. El grupo no quiere ninguno de los dos temas: la Facilitadora pide otros dos y vuelve al paso 5.
- 7b. Una pregunta no funciona con el grupo: la Facilitadora la salta y sigue con la siguiente.

Excepciones:

- 2a. El dispositivo no tiene conexión: el sistema arma la sesión igual (RF-12, criterio 1).
- 3a. La lista de canciones está vacía: el sistema muestra la Bienvenida sin canción y lo dice en las notas (RF-05, criterio 4).
- 3b. El navegador no permite la pantalla completa: la sesión sigue en la ventana (RF-02, criterio 3).

**CU-02 · Registrar la sesión**

| Campo | Contenido |
| --- | --- |
| Actor | Facilitadora |
| Objetivo | OBJ-02, OBJ-03 |
| Disparador | Termina una sesión |
| Precondición | Ninguna |
| Resultado | La sesión queda guardada con su fecha, grupo, dominio, tema, asistentes y participación |
| Requisitos | RF-09, RN-06, RN-11 |

Flujo principal:

1. El sistema muestra el registro con la fecha, el grupo, el dominio y el tema ya puestos, y la lista de alias de ese grupo.
2. La Facilitadora marca quiénes asistieron, por alias.
3. La Facilitadora anota la participación de cada asistente y si el tema gustó.
4. La Facilitadora guarda.
5. El sistema confirma que la sesión quedó guardada.

Flujos alternos:

- 2b. Asiste alguien nuevo: la Facilitadora agrega su alias sin salir del registro y vuelve al paso 2.

Excepciones:

- 4a. No hay ningún asistente marcado: el sistema no guarda y lo señala (RF-09, criterio 3).
- 4b. La Facilitadora cierra sin guardar: el sistema conserva lo escrito y lo ofrece al volver (RF-09, criterio 4).

**CU-03 · Enviar el Puente a casa**

| Campo | Contenido |
| --- | --- |
| Actor | Facilitadora |
| Objetivo | OBJ-05 |
| Disparador | Termina una sesión y la Facilitadora quiere avisar a las familias |
| Precondición | La sesión tiene un tema |
| Resultado | WhatsApp queda abierto con el mensaje del tema, listo para elegir a quién enviarlo |
| Requisitos | RF-10, RN-07, RN-08 |

Flujo principal:

1. La Facilitadora indica que quiere enviar el Puente a casa.
2. El sistema muestra el mensaje del tema del día.
3. La Facilitadora confirma.
4. El sistema abre WhatsApp con el mensaje escrito y sin destinatario.
5. La Facilitadora elige el contacto o el grupo en WhatsApp y envía.

Excepciones:

- 4a. WhatsApp no se abre: el sistema deja copiar el mensaje (RF-10, criterio 3).

**CU-04 · Generar el informe trimestral**

| Campo | Contenido |
| --- | --- |
| Actor | Coordinadora |
| Objetivo | OBJ-03 |
| Disparador | Cierra un trimestre o la junta pide el informe |
| Precondición | Ninguna |
| Resultado | Un PDF con la actividad del trimestre |
| Requisitos | RF-11, RN-08 |

Flujo principal:

1. La Coordinadora indica el trimestre.
2. El sistema calcula los datos del trimestre con las sesiones registradas.
3. El sistema muestra el informe.
4. La Coordinadora lo guarda como PDF.

Excepciones:

- 2a. No hay sesiones en ese trimestre: el sistema genera el informe y dice que no hubo sesiones (RF-11, criterio 3).

**CU-05 · Guardar y recuperar la copia de seguridad**

| Campo | Contenido |
| --- | --- |
| Actor | Coordinadora |
| Objetivo | OBJ-03 |
| Disparador | Cierra el mes, o el centro cambia de equipo |
| Precondición | Ninguna |
| Resultado | El centro tiene un archivo con todo el registro, o el dispositivo nuevo tiene el registro recuperado |
| Requisitos | RF-15, RN-10 |

Flujo principal:

1. La Coordinadora pide la copia de seguridad.
2. El sistema avisa que el archivo contiene el registro del centro y dónde conviene guardarlo.
3. La Coordinadora confirma.
4. El sistema entrega el archivo con la fecha en el nombre.

Flujos alternos (otro camino que también termina bien):

- 1b. La Coordinadora quiere recuperar una copia: elige el archivo, el sistema muestra qué contiene y qué va a reemplazar, ella confirma y el sistema lo carga.

Excepciones:

- 1c. El archivo elegido no es una copia de Raíces o está dañado: el sistema lo rechaza y no cambia nada (RF-15, criterio 4).
- 1d. Pasaron más de 30 días desde la última copia: el sistema lo recuerda al abrir (RF-15, criterio 6).

## 6. Requisitos funcionales

**RF-01 · Armar la sesión de hoy**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe armar, a pedido de quien conduce, una sesión para un grupo, con los cuatro bloques y el dominio que le toca a ese grupo. |
| Roles | Facilitadora y Voluntario |
| Datos | Entran: la fecha del día, el grupo y el dominio de la última sesión registrada de ese grupo. Sale: la sesión con sus cuatro bloques |
| Reglas | RN-01, RN-02, RN-11 |
| Objetivo | OBJ-01 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «Estructura de la sesión» y «MVP Scope», 2026-12-04 |
| Depende de | RF-13 |

Criterios de aceptación:

1. Dada la aplicación abierta, cuando quien conduce pide la sesión de hoy y elige el grupo, entonces el sistema muestra una sesión con Bienvenida, Calentamiento, Actividad central y Cierre, en ese orden; elegir el grupo es la única acción antes de empezar.
2. Dado un grupo cuya última sesión registrada fue del dominio Baúl, cuando se arma su sesión siguiente, entonces el dominio es Palabras, como fija RN-02.
3. Dado un grupo sin ninguna sesión registrada, cuando se arma su primera sesión, entonces el dominio es Baúl.
4. Dada una sesión armada y no terminada, cuando quien conduce cierra la aplicación y la vuelve a abrir el mismo día, entonces el sistema ofrece seguir donde quedó.
5. Dados dos grupos con sesión el mismo día, cuando se arma la sesión del segundo, entonces su dominio sale de la última sesión de ese grupo y no de la del primero.
6. Dada la aplicación recién instalada, cuando se abre por primera vez, entonces pide crear el primer grupo; después quien conduce puede crear los grupos que quiera, cambiarles el nombre y quitar uno que no tenga sesiones.

**RF-02 · Proyectar la sesión a pantalla completa**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe mostrar cada pantalla de la sesión a pantalla completa, y dejar avanzar y retroceder. |
| Roles | Facilitadora y Voluntario |
| Datos | Entra: la sesión armada. Sale: una pantalla a la vez |
| Reglas | RN-01 |
| Objetivo | OBJ-01, OBJ-02 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «La proyección», 2026-12-04 |
| Depende de | RF-01 |

Criterios de aceptación:

1. Dada una sesión armada, cuando quien conduce la empieza, entonces la pantalla ocupa toda la TV, sin barras del navegador.
2. Dada una pantalla de la Actividad central, cuando se proyecta, entonces muestra a la vez la foto, la palabra clave y la pregunta activa, y las tres siguen visibles hasta que quien conduce avanza.
3. Dado un navegador que no permite la pantalla completa, cuando quien conduce empieza la sesión, entonces la sesión sigue en la ventana y el sistema avisa cómo ampliarla.
4. Dada la primera pantalla de la sesión, cuando quien conduce pide retroceder, entonces el sistema se queda en esa pantalla.

**RF-03 · Dar apoyos en cada pregunta**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe ofrecer, en cada pregunta, los apoyos de la escalera en su orden, y dejar saltar o repetir la pregunta. |
| Roles | Facilitadora y Voluntario |
| Datos | Entra: la pregunta con su pista, sus dos opciones con imagen y su respuesta. Sale: el peldaño que se muestra |
| Reglas | RN-03 |
| Objetivo | OBJ-02 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «Escalera de apoyos», 2026-12-04 |
| Depende de | RF-02 |

Criterios de aceptación:

1. Dada una pregunta nueva, cuando se muestra, entonces aparece en el peldaño 1, sin pista, opciones ni respuesta.
2. Dada una pregunta en el peldaño 1, cuando quien conduce pide una pista, entonces el sistema muestra la pista y la pregunta sigue visible.
3. Dada una pregunta en el peldaño 2, cuando quien conduce pide opciones, entonces el sistema muestra dos imágenes, una de ellas la respuesta.
4. Dada una pregunta en cualquier peldaño, cuando quien conduce pide la respuesta, entonces el sistema la muestra con su imagen.
5. Dada una pregunta con la respuesta a la vista, cuando se muestra, entonces el sistema ya no ofrece más apoyos y solo deja avanzar, repetir o retroceder.
6. Dada una pregunta en cualquier peldaño, cuando quien conduce la salta, entonces el sistema pasa a la siguiente sin mostrar la respuesta.

**RF-04 · Dejar que el grupo elija entre dos temas**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe proponer dos temas del dominio del día al empezar la Actividad central, y usar el que elija el grupo. |
| Roles | Facilitadora y Voluntario |
| Datos | Entran: los temas del dominio y sus marcas (RF-08). Sale: el tema de la sesión |
| Reglas | RN-04 |
| Objetivo | OBJ-02 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «Contenido de fábrica», 2026-12-04 |
| Depende de | RF-08, RF-13 |

Criterios de aceptación:

1. Dado el inicio de la Actividad central, cuando el sistema la muestra, entonces propone dos temas distintos del dominio del día, cada uno con su foto y su nombre.
2. Dadas dos propuestas, cuando quien conduce marca una, entonces la Actividad central sigue con ese tema.
3. Dadas dos propuestas que el grupo no quiere, cuando quien conduce pide otras, entonces el sistema propone dos temas distintos de los anteriores.
4. Dado un dominio con un solo tema sin saltar, cuando empieza la Actividad central, entonces el sistema muestra ese tema sin pedir elección.

**RF-05 · Llevar las canciones del grupo**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe guardar la lista de canciones del grupo y la de canciones que se evitan, y proponer la canción del día. |
| Roles | Facilitadora y Voluntario |
| Datos | Entran: título de la canción, su letra y si se evita. Sale: la canción del día con su letra |
| Reglas | RN-05 |
| Objetivo | OBJ-02 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «Contenido de fábrica», 2026-12-04 |
| Depende de | Ninguno |

Criterios de aceptación:

1. Dada la lista de canciones, cuando quien conduce agrega una con su título, entonces queda en la lista del grupo.
2. Dada una canción de la lista, cuando quien conduce la marca como canción que se evita, entonces el sistema no la vuelve a proponer como canción del día.
3. Dada una canción del día con letra, cuando se proyecta la Bienvenida, entonces la letra aparece en estrofas de cuatro líneas o menos.
4. Dada una lista sin canciones disponibles, cuando se arma la Bienvenida, entonces el sistema la muestra sin canción y lo dice en las notas.

**RF-06 · Mostrar las notas de cada pantalla a quien conduce**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe dar a quien conduce, para cada pantalla, qué decir, qué preguntar primero y qué hacer si nadie responde. |
| Roles | Facilitadora y Voluntario |
| Datos | Entra: la pantalla. Salen: sus notas |
| Reglas | RN-04 |
| Objetivo | OBJ-01 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «Formación de facilitadores», 2026-12-04 |
| Depende de | RF-13 |

Criterios de aceptación:

1. Dada cualquier pantalla de la sesión, cuando quien conduce pide las notas, entonces el sistema muestra las tres partes: qué decir, qué preguntar primero y qué hacer si nadie responde.
2. Dada una sesión armada, cuando quien conduce pide el guion, entonces el sistema entrega las notas de todas las pantallas en una versión para imprimir.
3. Dado un tema con recuerdos sensibles, cuando se muestran sus notas, entonces incluyen la lista de recuerdos sensibles y la salida preparada.
4. Dada una pantalla sin notas escritas, cuando se revisa el contenido antes de publicar, entonces la revisión falla y nombra la pantalla.
5. Dado un equipo con dos pantallas (laptop conectada a la TV), cuando quien conduce empieza la sesión, entonces la TV muestra solo la proyección y la pantalla de quien conduce muestra las notas de la pantalla activa y los botones de la sesión.
6. Dado un equipo con una sola pantalla, cuando quien conduce pide las notas, entonces se abren sobre la proyección y se cierran con una sola acción, sin cambiar de pantalla ni de peldaño.

**RF-07 · Imprimir la ficha de reglas y la hoja de observación**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe entregar, listas para imprimir, la ficha «Las 8 reglas» y la hoja de observación de una sesión. |
| Roles | Facilitadora, Voluntario y Coordinadora |
| Datos | Salen: dos documentos de una página cada uno |
| Reglas | Ninguna |
| Objetivo | OBJ-01 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «Las 8 reglas de conducción» y «Formación de facilitadores», 2026-12-04 |
| Depende de | Ninguno |

Criterios de aceptación:

1. Dada la aplicación abierta, cuando alguien pide la ficha «Las 8 reglas», entonces el sistema entrega una página tamaño carta con las ocho reglas.
2. Dada la aplicación abierta, cuando alguien pide la hoja de observación, entonces el sistema entrega una página tamaño carta con un espacio por bloque para aportes espontáneos, señales de malestar o fatiga y el minuto en que aparecen.
3. Dado un dispositivo sin conexión, cuando alguien pide cualquiera de las dos, entonces el sistema las entrega igual.

**RF-08 · Marcar temas**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe permitir marcar un tema como favorito, como «Lo pidió el grupo» o como tema que se salta. |
| Roles | Facilitadora y Voluntario |
| Datos | Entran: el tema y la marca. Sale: el tema con su marca |
| Reglas | Ninguna |
| Objetivo | OBJ-02 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «Contenido de fábrica», 2026-12-04 |
| Depende de | RF-13 |

Criterios de aceptación:

1. Dado un tema, cuando quien conduce lo marca como tema que se salta, entonces el sistema no lo propone en RF-04.
2. Dado un tema marcado como «Lo pidió el grupo», cuando se generan las propuestas de su dominio, entonces ese tema es una de las dos.
3. Dado un tema que se salta, cuando quien conduce le quita la marca, entonces el sistema lo vuelve a proponer.
4. Dado un tema que ya se usó en una sesión, cuando se generan las propuestas, entonces el sistema lo puede proponer otra vez.

**RF-09 · Registrar la sesión**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe guardar, por sesión, la fecha, el grupo, el dominio, el tema, los asistentes por alias, la participación de cada uno, si el tema gustó y una nota sobre la sesión. |
| Roles | Facilitadora y Voluntario |
| Datos | Entran: asistentes, participación, si el tema gustó, nota. Sale: la sesión guardada |
| Reglas | RN-06, RN-11 |
| Objetivo | OBJ-02, OBJ-03 |
| Caso de uso | CU-02 |
| Prioridad | MVP |
| Origen | `raices.md`, «Técnica» y «MVP Scope», 2026-12-04 |
| Depende de | RF-01 |

Criterios de aceptación:

1. Dada una sesión terminada, cuando quien conduce abre el registro, entonces la fecha, el grupo, el dominio y el tema ya están puestos, y la lista muestra primero los alias de ese grupo.
2. Dado un registro con al menos un asistente y su participación, cuando quien conduce guarda, entonces la sesión queda guardada en el dispositivo y el sistema lo confirma.
3. Dado un registro sin asistentes, cuando quien conduce intenta guardar, entonces el sistema no guarda y señala qué falta.
4. Dado un registro a medio llenar, cuando quien conduce cierra la aplicación y vuelve, entonces el sistema ofrece lo que ya había escrito.
5. Dado el registro, cuando se revisa, entonces no tiene campos para nombre completo, cédula, teléfono, diagnóstico ni observaciones por persona; el único texto libre es la nota de la sesión, que lleva a la vista el aviso «Sobre la sesión, no sobre las personas».
6. Dado un alias, cuando quien conduce lo elimina, entonces el sistema borra también su asistencia y su participación de todas las sesiones.

**RF-10 · Enviar el Puente a casa**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe abrir WhatsApp con el mensaje del tema del día, sin destinatario, para que quien conduce elija a quién enviarlo. |
| Roles | Facilitadora y Voluntario |
| Datos | Entra: el tema de la sesión. Sale: el mensaje |
| Reglas | RN-07, RN-08 |
| Objetivo | OBJ-05 |
| Caso de uso | CU-03 |
| Prioridad | MVP |
| Origen | `raices.md`, «Lo que sale de cada sesión sin trabajo extra», 2026-12-04 |
| Depende de | RF-01, RF-13 |

Criterios de aceptación:

1. Dada una sesión con tema, cuando quien conduce pide el Puente a casa, entonces el sistema muestra el mensaje con el nombre del tema, tres preguntas y el consejo para la familia.
2. Dado el mensaje a la vista, cuando quien conduce confirma, entonces se abre WhatsApp con el mensaje escrito y sin número de destino.
3. Dado un dispositivo donde WhatsApp no se abre, cuando quien conduce confirma, entonces el sistema deja copiar el mensaje.
4. Dado un envío confirmado, cuando el sistema lo registra, entonces guarda solo la fecha y el tema, sin teléfonos ni nombres de contactos.

**RF-11 · Generar el informe trimestral**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe generar un informe del trimestre con la actividad registrada, que se pueda guardar como PDF. |
| Roles | Coordinadora, Facilitadora y Voluntario |
| Datos | Entran: el trimestre y las sesiones registradas. Sale: el informe |
| Reglas | RN-08 |
| Objetivo | OBJ-03 |
| Caso de uso | CU-04 |
| Prioridad | MVP |
| Origen | `raices.md`, «Lo que sale de cada sesión sin trabajo extra», 2026-12-04 |
| Depende de | RF-09, RF-10 |

Criterios de aceptación:

1. Dado un trimestre con sesiones, cuando la Coordinadora pide el informe, entonces muestra: sesiones realizadas, sesiones por grupo, sesiones por dominio, asistencia promedio por sesión, participación promedio, temas marcados «Lo pidió el grupo» y mensajes del Puente a casa confirmados.
2. Dado el informe a la vista, cuando la Coordinadora lo guarda, entonces obtiene un PDF tamaño carta.
3. Dado un trimestre sin sesiones, cuando se pide el informe, entonces el sistema lo genera y dice que no hubo sesiones.
4. Dado cualquier informe, cuando se revisa, entonces no muestra alias ni datos de un participante en particular, y lleva la frase de RN-08.

**RF-12 · Funcionar sin conexión e instalarse**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe funcionar sin conexión después de la primera carga y poder instalarse como aplicación en el dispositivo. |
| Roles | Todos |
| Datos | Ninguno |
| Reglas | Ninguna |
| Objetivo | OBJ-01, OBJ-04 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «Técnica» y «MVP Scope», 2026-12-04 |
| Depende de | Ninguno |

Criterios de aceptación:

1. Dado un dispositivo que abrió la aplicación una vez con conexión, cuando se abre sin conexión, entonces se puede conducir una sesión completa, con fotos, sonido y notas, y registrarla.
2. Dado un navegador compatible (RNF-06), cuando alguien instala la aplicación, entonces queda un acceso en el dispositivo que la abre sin barras del navegador.
3. Dada una versión nueva publicada, cuando el dispositivo vuelve a tener conexión, entonces la aplicación se actualiza sin borrar las sesiones registradas, las canciones ni las marcas de temas.
4. Dado un dispositivo que nunca abrió la aplicación, cuando se intenta abrir sin conexión, entonces el navegador muestra su error de conexión; este caso se explica en el manual.

**RF-13 · Contenido de fábrica**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe traer diez temas completos del Baúl y generadores de orientación, números, palabras y categorías, con juegos de letras en Palabras y bingo en Números. Las actividades de Creatividad están en RF-14. |
| Roles | Todos |
| Datos | Por tema: nombre, década, fotos, sonido, preguntas con su escalera, recuerdos sensibles con su salida, variantes y notas |
| Reglas | RN-03, RN-04, RN-09 |
| Objetivo | OBJ-01, OBJ-02 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «Contenido de fábrica» y «MVP Scope», 2026-12-04 |
| Depende de | DEP-02, DEP-03 |

Criterios de aceptación:

1. Dada la aplicación instalada, cuando se cuentan los temas del Baúl, entonces hay diez, y cada uno tiene década, al menos tres fotos, un sonido, preguntas con sus cuatro peldaños, lista de recuerdos sensibles con su salida y notas en cada pantalla.
2. Dado cualquier tema, cuando se revisa su primera pregunta, entonces es de opinión o de vivencia, como fija RN-04.
3. Dada la Bienvenida, cuando se proyecta, entonces el generador de orientación muestra el día de la semana y la fecha del dispositivo.
4. Dado el dominio Números, cuando se genera un ejercicio, entonces el precio, el pago y el vuelto están en la misma pantalla, con una sola operación por paso.
5. Dadas veinte sesiones armadas una tras otra, cuando se comparan, entonces ningún ejercicio de Palabras, Números o Categorías se repite dentro de las cinco sesiones siguientes de su mismo dominio.
6. Dado un recurso de imagen o sonido sin licencia o permiso anotado, cuando se revisa el contenido antes de publicar, entonces la revisión falla y nombra el recurso.
7. Dado el dominio Palabras, cuando se genera un juego de letras, entonces la palabra aparece con una sola letra oculta junto a su imagen, y las notas piden a quien conduce leerla en voz alta.
8. Dado el dominio Números, cuando quien conduce elige el bingo, entonces el sistema entrega cartones tamaño carta para imprimir y muestra los números uno a uno, cada uno hasta que quien conduce avanza, con los ya cantados a la vista.

**RF-14 · Actividades de Creatividad**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe traer actividades de Creatividad de tres tipos (una receta, una canción y un dibujo colectivo) y guiarlas paso a paso. |
| Roles | Facilitadora y Voluntario |
| Datos | Por actividad: nombre, tipo, materiales, pasos con su foto, preguntas de opinión y notas |
| Reglas | RN-02, RN-04, RN-09 |
| Objetivo | OBJ-02 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | `raices.md`, «Estructura de la sesión», 2026-12-04; decisión de Emilio del 2026-12-04 de incluirlo en el MVP |
| Depende de | RF-01, RF-02, RF-06, DEP-03 |

Criterios de aceptación:

1. Dada la aplicación instalada, cuando se cuentan las actividades de Creatividad, entonces hay al menos seis: dos recetas, dos canciones y dos dibujos colectivos.
2. Dada una sesión cuyo dominio es Creatividad, cuando empieza la Actividad central, entonces el sistema propone dos actividades de tipos distintos para que el grupo elija.
3. Dada una actividad elegida, cuando se proyecta, entonces cada pantalla muestra un solo paso con su foto, y el paso sigue visible hasta que quien conduce avanza.
4. Dada cualquier actividad, cuando se revisan sus notas, entonces la primera pantalla lista los materiales que hay que tener a mano antes de empezar.
5. Dada una receta, cuando se revisa, entonces ningún paso pide fuego, cuchillos ni ingredientes crudos que no se puedan comer, y sus notas piden confirmar alergias y dietas con el personal.
6. Dada una actividad sin lista de materiales o con un paso sin foto, cuando se revisa el contenido antes de publicar, entonces la revisión falla y nombra la actividad.

**RF-15 · Guardar y recuperar la copia de seguridad**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe guardar en un archivo todo lo que el centro registró, y recuperarlo desde ese archivo en el mismo dispositivo o en otro. |
| Roles | Coordinadora, Facilitadora y Voluntario |
| Datos | Entran o salen: sesiones, alias, asistencia y participación, canciones, marcas de temas y envíos del Puente a casa |
| Reglas | RN-10 |
| Objetivo | OBJ-03 |
| Caso de uso | CU-05 |
| Prioridad | MVP |
| Origen | Decisión de Emilio del 2026-12-04 de incluirlo en el MVP |
| Depende de | RF-09 |

Criterios de aceptación:

1. Dado un dispositivo con sesiones registradas, cuando alguien pide la copia de seguridad y confirma, entonces el sistema entrega un archivo en un formato abierto (JSON) con la fecha en el nombre, que contiene todos los datos de la fila «Datos».
2. Dado un archivo de copia válido, cuando alguien lo elige para recuperar, entonces el sistema muestra cuántas sesiones trae y de qué fechas, y avisa que va a reemplazar lo que hay en el dispositivo, antes de cargar nada.
3. Dada una recuperación confirmada en un dispositivo nuevo, cuando termina, entonces el informe del mismo trimestre da las mismas cifras que en el dispositivo original.
4. Dado un archivo que no es una copia de Raíces o que está dañado, cuando alguien lo elige, entonces el sistema lo rechaza, dice por qué y no cambia ningún dato del dispositivo.
5. Dada una copia pedida, cuando el sistema la va a entregar, entonces avisa que el archivo contiene el registro del centro y que se guarda en un lugar al que solo el personal autorizado tenga acceso.
6. Dado un dispositivo cuya última copia tiene más de 30 días, o que nunca hizo una, cuando alguien abre la aplicación, entonces el sistema lo recuerda con un aviso que se puede cerrar.
7. Dado un dispositivo sin conexión, cuando alguien guarda o recupera una copia, entonces funciona igual.

**RF-16 · Caras y lugares**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe traer el dominio Caras y lugares: fotos de personajes y sitios conocidos de Costa Rica y de San Ramón, de distintas épocas, con preguntas de opinión antes que de nombre. |
| Roles | Facilitadora y Voluntario |
| Datos | Por foto: imagen, nombre, época, preguntas con su escalera y notas |
| Reglas | RN-02, RN-03, RN-04, RN-09 |
| Objetivo | OBJ-02 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | Decisión de Emilio del 2026-12-04, con base en `docs/investigacion/actividades-otros-productos.md` |
| Depende de | RF-01, RF-02, RF-03, DEP-03 |

Criterios de aceptación:

1. Dada la aplicación instalada, cuando se cuentan las fotos de Caras y lugares, entonces hay al menos doce: seis de lugares y seis de personajes.
2. Dada cualquier foto, cuando se revisa su primera pregunta, entonces es de opinión o de vivencia («¿Ha estado aquí?»); la pregunta por el nombre va después y se dirige al grupo, como fija RN-04.
3. Dada una pregunta por el nombre en el peldaño 2, cuando quien conduce pide opciones, entonces el sistema muestra dos nombres, uno de ellos el correcto.
4. Dada una sesión cuyo dominio es Caras y lugares, cuando empieza la Actividad central, entonces el sistema propone dos series de fotos, una de lugares y una de personajes, para que el grupo elija.
5. Dada una foto de una persona, cuando se revisa el contenido antes de publicar, entonces tiene anotada su licencia o permiso (RN-09) y no es de un participante ni de su familia; si no, la revisión falla y nombra la foto.

**RF-17 · Sonidos**

| Campo | Contenido |
| --- | --- |
| Descripción | El sistema debe traer el dominio Sonidos: sonidos conocidos que el grupo reconoce y sobre los que conversa. |
| Roles | Facilitadora y Voluntario |
| Datos | Por sonido: audio, imagen de la respuesta, nombre, pista, preguntas de vivencia y notas |
| Reglas | RN-02, RN-03, RN-04, RN-09 |
| Objetivo | OBJ-02 |
| Caso de uso | CU-01 |
| Prioridad | MVP |
| Origen | Decisión de Emilio del 2026-12-04, con base en `docs/investigacion/actividades-otros-productos.md` |
| Depende de | RF-01, RF-02, RF-03, DEP-03, DEP-08 |

Criterios de aceptación:

1. Dada la aplicación instalada, cuando se cuentan los sonidos, entonces hay al menos doce, y cada uno tiene imagen de la respuesta, pista, una pregunta de vivencia y notas.
2. Dada una pantalla de Sonidos, cuando se muestra, entonces el sonido no empieza solo: suena cuando quien conduce lo pide y se puede repetir las veces que haga falta.
3. Dado un sonido en el peldaño 1, cuando quien conduce pide una pista, entonces la pista es una frase en pantalla y no otro sonido.
4. Dado un sonido en el peldaño 2, cuando quien conduce pide opciones, entonces el sistema muestra dos imágenes, una de ellas la respuesta.
5. Dada la respuesta a la vista, cuando se muestra, entonces aparece la imagen con su nombre y la pregunta de vivencia («¿Dónde lo oía usted?»).
6. Dado cualquier sonido, cuando se mide, entonces dura 15 segundos o menos.
7. Dado un sonido sin licencia o permiso anotado, cuando se revisa el contenido antes de publicar, entonces la revisión falla y nombra el sonido.

**Fase siguiente**

| ID | Requisito | Prioridad |
| --- | --- | --- |
| RF-18 | «Los abuelos enseñan»: archivo de historias grabadas que alimentan el Baúl | Fase siguiente |
| RF-19 | Treinta temas más del Baúl, hasta llegar a cuarenta | Fase siguiente |

## 7. Reglas de negocio

![Figura 2. Estructura de la sesión y rotación de dominios](diagramas/sesion.png)

![Figura 3. Escalera de apoyos de una pregunta](diagramas/escalera-de-apoyos.png)

| ID | Regla | Ejemplo |
| --- | --- | --- |
| RN-01 | Una sesión tiene cuatro bloques en este orden y con esta duración: Bienvenida 10 min, Calentamiento 5 min, Actividad central 25 min, Cierre 5 min | Total: 45 minutos |
| RN-02 | Cada sesión trabaja un solo dominio. Los dominios rotan en este orden: Baúl, Palabras, Números, Categorías, Creatividad, Caras y lugares, Sonidos, y vuelta a Baúl | Última sesión registrada: Creatividad. Hoy toca Caras y lugares |
| RN-03 | Los apoyos de una pregunta van en este orden: 1 pregunta abierta, 2 pista, 3 dos opciones con imagen, 4 respuesta. Se puede pasar directo a la respuesta, pero no volver a un peldaño anterior | Del peldaño 2 se pasa al 3 o al 4, no al 1 |
| RN-04 | La primera pregunta de cada tema es de opinión o de vivencia; las de dato van después y se dirigen al grupo | «¿Qué compraba usted en la pulpería?» va antes de «¿Cuánto costaba la tapa de dulce?» |
| RN-05 | Una canción marcada como canción que se evita nunca sale como canción del día, en ningún grupo | Una canción entristece a un participante: se marca y no vuelve a salir |
| RN-06 | Un participante se registra solo con un alias. La participación es 1, 2 o 3 | «R. M.», participación 2 |
| RN-07 | El sistema no guarda teléfonos ni contactos, y no envía mensajes por su cuenta | El Puente a casa abre WhatsApp sin destinatario |
| RN-08 | Todo texto que describa a Raíces dice «programa de estimulación cognitiva inspirado en los principios de la CST». Ningún texto dice que mejora la memoria ni que tiene respaldo clínico | El pie del informe lleva esa frase |
| RN-09 | Cada foto y cada sonido lleva anotados su origen y su licencia o el permiso escrito de quien lo cedió | Foto de Wikimedia Commons: autor, licencia y enlace |
| RN-10 | La copia de seguridad es un archivo que el centro guarda por su cuenta; el sistema no lo sube a ningún servicio | La Coordinadora lo guarda en una llave USB del centro |
| RN-11 | Cada sesión es de un solo grupo y cada alias pertenece a un grupo. La rotación de dominios (RN-02) y la regla de no repetir ejercicios (RF-13, criterio 5) se llevan por grupo | El grupo 1 hizo Baúl y el grupo 2 hizo Números: en su siguiente sesión les toca Palabras y Categorías |

## 8. Requisitos no funcionales

| ID | Tipo | Requisito | Cómo se comprueba |
| --- | --- | --- | --- |
| RNF-01 | Rendimiento | Después de la primera carga, la aplicación abre en menos de 3 segundos y cada pantalla de la sesión aparece en menos de 1 segundo, sin conexión, en el equipo del centro | Medición en el equipo del centro, 10 aperturas y 10 cambios de pantalla |
| RNF-02 | Capacidad | Soporta 3 años de registro (900 sesiones y 40 alias, repartidos en los grupos que el centro cree) sin dejar de cumplir RNF-01 | Prueba con datos simulados |
| RNF-03 | Costo | El centro no paga nada: ningún servicio de pago, ni al instalar ni cada mes | Revisión de la lista de servicios de la sección 12 |
| RNF-04 | Privacidad | Las sesiones, los alias, la participación y las notas se guardan solo en el dispositivo. La aplicación no envía ningún dato del registro por la red; la copia de seguridad es un archivo local (RN-10) | Revisión del tráfico de red durante una sesión completa, su registro y su informe: ninguna petición lleva datos del registro |
| RNF-05 | Protección de datos | La aplicación se sirve solo por HTTPS | Revisión técnica |
| RNF-06 | Compatibilidad | Funciona en las dos últimas versiones de Chrome y Edge, en una pantalla de 1920 × 1080 conectada a la TV, y la interfaz de quien conduce se usa desde 360 px de ancho | Prueba en cada navegador y tamaño, y en el equipo del centro |
| RNF-07 | Legibilidad de la proyección | En el proyector del centro, la pregunta se lee desde la última silla del salón, a la hora real del taller. El contraste entre texto y fondo es de 7:1 o más | Prueba en el salón con tres personas del grupo; medición del contraste |
| RNF-08 | Color | Ninguna pantalla distingue información solo con color, ni con las parejas azul y verde o azul y morado | Revisión de cada pantalla |
| RNF-09 | Accesibilidad | La interfaz de quien conduce cumple WCAG 2.2 nivel AA | Herramienta automática y prueba solo con teclado |
| RNF-10 | Sonido | Ningún sonido suena al mismo tiempo que otro, y ninguno empieza solo al cambiar de pantalla | Revisión de una sesión de cada dominio |
| RNF-11 | Localización | Español de Costa Rica, con «usted»; fechas DD/MM/AAAA; hora de Costa Rica (UTC−6); montos en colones (₡) | Revisión de pantallas, mensajes e informe |
| RNF-12 | Marca | Las pantallas siguen el manual de marca de Raíces, versión 1.0: sin sombras, degradados ni animaciones de celebración | Revisión de cada pantalla contra el manual |
| RNF-13 | Mantenibilidad | El código se entrega con instrucciones de instalación y pruebas automáticas de los flujos del MVP | Revisión en la entrega |

No hay requisitos de autenticación, autorización ni bitácora porque no hay cuentas ni servidor (sección 2).

## 9. Integraciones

| Sistema | Qué se intercambia y cuándo | Cómo | Si falla | Ambiente de pruebas | Quién da el acceso y para cuándo |
| --- | --- | --- | --- | --- | --- |
| WhatsApp | Sale el texto del Puente a casa cuando quien conduce confirma | Enlace `wa.me/?text=`, sin número y sin API | El sistema deja copiar el mensaje (RF-10, criterio 3) | Un teléfono o una computadora con WhatsApp | No requiere acceso |

## 10. Datos y migración

![Figura 4. Entidades que guarda el dispositivo](diagramas/modelo-de-datos.png)

- **Entidades principales:** grupo (nombre), sesión (fecha, grupo, dominio, tema, si gustó, nota), asistente (alias, grupo), asistencia (sesión, alias, participación), canción (título, letra, si se evita), marca de tema, envío del Puente a casa (fecha, tema). El contenido de fábrica (temas, fotos, sonidos, preguntas, notas) viene con la aplicación.
- **Volumen:** 33 participantes, en los grupos que el centro cree. Con seis sesiones por semana entre todos los grupos serían unas 300 al año.
- **Migración:** no hay migración.
- **Retención:** el registro se conserva en el dispositivo hasta que el centro lo borre. La aplicación permite borrar un alias con todo su historial (RF-09, criterio 6). El plazo de retención lo fija el centro.
- **Dónde viven:** en el dispositivo del centro. Si el dispositivo se pierde, se daña o se borran los datos del navegador, el registro se recupera desde la última copia de seguridad (RF-15); lo registrado después de esa copia se pierde.
- **Copia de seguridad:** un archivo que el centro guarda por su cuenta, al menos una vez al mes. Contiene datos sensibles con alias: se guarda donde solo el personal autorizado tenga acceso.
- **Propiedad:** los datos son del centro. Solo salen del dispositivo en la copia de seguridad, que queda en manos del centro, en formato abierto (JSON).

## 11. Normativa

| Norma | Aplica si | Requisitos que la cumplen |
| --- | --- | --- |
| Ley 8968 de Protección de la Persona frente al Tratamiento de sus Datos Personales y su reglamento (Decreto 37554-JP) | Sí: el registro de asistencia y participación de personas de un centro diurno es información de salud, un dato sensible (art. 3, inciso e) | RN-06, RN-07, RN-10, RF-09 (criterios 5 y 6), RF-11 (criterio 4), RF-15 (criterio 5), RNF-04, RNF-05 |

El responsable de la base de datos es la asociación. Antes de registrar la primera sesión real hacen falta, de parte del centro:

- El consentimiento expreso y por escrito de cada participante o de quien lo represente, y quién firma cuando la persona no puede consentir.
- La decisión de si la base se inscribe ante la PRODHAB.

Este documento no es asesoría legal.

## 12. Restricciones técnicas y ambientes

| Tema | Qué se define |
| --- | --- |
| Hosting y dominio | Sitio estático en un plan gratuito. El proveedor, la dirección y el titular de la cuenta se definen al final del proyecto, antes de la salida a producción |
| Servicios de terceros | Ninguno de pago. WhatsApp, solo por enlace |
| Ambientes | Uno de pruebas, para revisar cada ciclo, y uno de producción |
| Tecnología | Aplicación web que se instala y funciona sin conexión, con los datos guardados en el dispositivo. Sin servidor, sin cuentas y sin IA |
| Dispositivos | Laptop o tableta conectada a la TV (las notas se ven en la pantalla de quien conduce), o TV con navegador (las notas se abren sobre la proyección). El centro pone el salón con mesas, el proyector y el WiFi; la laptop y el cable al proyector los lleva quien desarrolla. Se trabaja sin internet |

## 13. Supuestos y dependencias

| ID | Supuesto o dependencia | Responsable | Fecha límite |
| --- | --- | --- | --- |
| DEP-01 | Un profesional (gerontología, terapia ocupacional o neuropsicología) revisa la estructura de la sesión y aprueba los ejercicios de movimiento | Centro | 2027-01-04 |
| DEP-02 | El personal revisa la lista de los diez primeros temas y señala recuerdos sensibles de cada grupo | Centro | 2027-01-04 |
| DEP-03 | Hay fotos y sonidos con licencia libre o permiso escrito para los diez temas, y para Caras y lugares y Sonidos | Estudiante | 2027-01-20 |
| DEP-04 | El centro tiene un proyector (confirmado) y la sesión se conduce desde un equipo con navegador compatible (RNF-06) | Centro y estudiante | 2027-01-04 |
| DEP-05 | El centro tiene los consentimientos de la sección 11 antes del primer registro real | Centro | 2027-02-05 |
| DEP-06 | Grettel Cruz Ramírez, encargada del centro, prueba cada ciclo | Centro | 2027-01-04 |
| DEP-07 | El BCCR confirma si se pueden usar fotos de billetes; mientras tanto se usan monedas reales y billetes de juguete | Estudiante | 2027-01-20 |
| DEP-08 | Se prueba en el salón, con el grupo presente, que los sonidos se oyen desde la última silla | Centro y estudiante | 2027-01-20 |

Las fechas siguen los dos ciclos de la sección 14: lo que hace falta para empezar va antes del 5 de enero de 2027, y lo demás, al cierre del ciclo en que se usa.

## 14. Aceptación y puesta en marcha

El desarrollo va del 5 de enero al 5 de febrero de 2027, en dos ciclos:

| Ciclo | Desde | Hasta | Requisitos |
| --- | --- | --- | --- |
| 1 | 2027-01-05 | 2027-01-20 | RF-01, RF-02, RF-03, RF-04, RF-06, RF-08, RF-12, RF-13 |
| 2 | 2027-01-21 | 2027-02-05 | RF-05, RF-07, RF-09, RF-10, RF-11, RF-14, RF-15, RF-16, RF-17 |

![Figura 5. Calendario de los dos ciclos](diagramas/ciclos.png)

1. **Pruebas del centro:** al cierre de cada ciclo, la encargada del centro prueba en el ambiente de pruebas con los criterios de aceptación y responde con `docs/aprobaciones/plantilla-ciclo.md`. Tiene de 3 a 5 días hábiles.
2. **Datos de prueba:** alias inventados; ningún dato real de participantes en el ambiente de pruebas.
3. **Capacitación:** la secuencia de cuatro sesiones (observar, conducir un bloque junto a otra persona, conducir con la coordinadora presente y conducir sola) para la primera facilitadora y dos voluntarios.
4. **Manual:** guía de uso para quien conduce, la ficha «Las 8 reglas» y la hoja de observación, entregadas con el MVP.
5. **Salida a producción:** instalación en el equipo del centro y una sesión real acompañada. Fecha: 2027-02-05, al cierre del ciclo 2.
6. **Cierre:** todos los requisitos del MVP en estado «Hecho» y ningún error abierto que impida conducir una sesión.

## 15. Trazabilidad

| Objetivo | Caso de uso | Requisito | Criterios | Ciclo | Estado |
| --- | --- | --- | --- | --- | --- |
| OBJ-01 | CU-01 | RF-01 | 6 | 1 | Pendiente |
| OBJ-01, OBJ-02 | CU-01 | RF-02 | 4 | 1 | Pendiente |
| OBJ-02 | CU-01 | RF-03 | 6 | 1 | Pendiente |
| OBJ-02 | CU-01 | RF-04 | 4 | 1 | Pendiente |
| OBJ-02 | CU-01 | RF-05 | 4 | 2 | Pendiente |
| OBJ-01 | CU-01 | RF-06 | 6 | 1 | Pendiente |
| OBJ-01 | CU-01 | RF-07 | 3 | 2 | Pendiente |
| OBJ-02 | CU-01 | RF-08 | 4 | 1 | Pendiente |
| OBJ-02, OBJ-03 | CU-02 | RF-09 | 6 | 2 | Pendiente |
| OBJ-05 | CU-03 | RF-10 | 4 | 2 | Pendiente |
| OBJ-03 | CU-04 | RF-11 | 4 | 2 | Pendiente |
| OBJ-01, OBJ-04 | CU-01 | RF-12 | 4 | 1 | Pendiente |
| OBJ-01, OBJ-02 | CU-01 | RF-13 | 8 | 1 | Pendiente |
| OBJ-02 | CU-01 | RF-14 | 6 | 2 | Pendiente |
| OBJ-03 | CU-05 | RF-15 | 7 | 2 | Pendiente |
| OBJ-02 | CU-01 | RF-16 | 5 | 2 | Pendiente |
| OBJ-02 | CU-01 | RF-17 | 7 | 2 | Pendiente |

## 16. Aprobación

Lo firma Grettel Cruz Ramírez, encargada del centro.

| Parte | Nombre | Cargo | Firma | Fecha |
| --- | --- | --- | --- | --- |
| Centro Diurno Asociación Coraje y Esperanza | Grettel Cruz Ramírez | Encargada |  |  |
| Universidad Invenio | Emilio José Rodríguez Briceño | Líder del proyecto |  |  |
