---
title: Asistentes de IA (ChatGPT, Claude, Gemini)
description: Conecta tu asistente de IA a Snappli para consultar tu información y dejar propuestas que tú apruebas.
---

Puedes conectar **Claude**, **ChatGPT** o **Gemini** a tu cuenta de Snappli y preguntarle en una conversación cosas como «¿qué contactos llevan una semana detenidos?» o «¿cómo van mis campañas?». Consultar está disponible desde el plan **Pro**; que el asistente deje propuestas o cree segmentos, desde **Business**.

El asistente **nunca envía mensajes ni cambia datos por sí solo**. Solo ve lo que tu rol ya te permite ver, y todo lo que quiera cambiar lo deja como una **propuesta** que una persona aprueba en Snappli.

## Conectar un asistente

1. Un administrador activa **Configuración → Asistentes de IA → Permitir en tu empresa** (solo la primera vez).
2. Cada persona abre **Mi cuenta → Asistente de IA** y copia el enlace. También se llega desde el menú de tu avatar.
3. En tu asistente, añade un conector personalizado con ese enlace:
   - **Claude:** Ajustes → Conectores → Añadir conector personalizado.
   - **ChatGPT:** Ajustes → Apps → Modo desarrollador → Crear app (autenticación OAuth).
   - **Gemini:** Personalizar → Conectores → Añadir conector personalizado.
4. Se abre una ventana de Snappli: elige la empresa y aprueba el acceso. Si el asistente pide poder dejar propuestas y tu plan es Business o superior, verás la casilla **Permitir que deje propuestas**; es opcional. También puedes ponerle un **nombre** a la conexión, por ejemplo «Claude del trabajo».

### Si tienes varias conexiones

Snappli no recibe la cuenta con la que entraste a Claude, ChatGPT o Gemini. Para distinguirlas, cada conexión muestra su nombre (cámbialo con el lápiz), el navegador desde el que la aprobaste, la fecha y el último uso. Si hay varias del mismo asistente, las que llevan más de 30 días sin uso aparecen marcadas para que decidas si desconectarlas.

Puedes desconectar tu asistente en **Mi cuenta → Asistente de IA**. Los administradores ven y desconectan los de toda la empresa en **Configuración → Asistentes de IA**; si apagan la función, se desconectan todos.

## Qué puedes pedirle

En **Mi cuenta → Asistente de IA → Qué puedes pedirle** tienes ejemplos listos para copiar, agrupados por tarea. Solo se copian los que ya puedes usar; en los demás ves qué falta: un plan superior, que tu empresa lo active, conectar tu asistente o permitirle propuestas. Lo reservado a otros roles aparece al final. La pestaña se ve en todos los planes.

## Qué puede consultar

Depende de tu rol; el asistente nunca ve más que tú.

| Consulta | Quién la tiene |
| --- | --- |
| Contactos, conversaciones, seguimientos, pipeline, segmentos, resumen del día | Según tu alcance en Snappli |
| Contactos detenidos y chats en riesgo | Roles que atienden contactos o el inbox |
| Carga por agente | Propietario, Administrador, Gestor comercial y Supervisor |
| Campañas, oportunidades de campaña y quién respondió, quién no y a quién no le llegó | Propietario, Administrador y Gestor comercial |
| Consumo del plan | Propietario y Administrador |
| Base de conocimiento del bot: documentos, búsqueda y lectura | Propietario y Administrador |
| Preguntas que el bot no supo responder, agrupadas por las más repetidas | Propietario y Administrador |

Los contactos que rechazaron el aviso de protección de datos no se muestran. El rol **Solo lectura** puede consultar, pero nunca dejar propuestas.

## Propuestas

Disponibles desde el plan **Business**. Das o quitas el permiso al conectar el asistente o después, con el interruptor **Permitir propuestas** de cada conexión en **Mi cuenta → Asistente de IA**. No hace falta volver a conectar; si el asistente no las ofrece, abre un chat nuevo. No se aplica nada hasta que las apruebas en **Mi cuenta → Asistente de IA → Propuestas**.

| Propuesta | Quién puede aprobarla |
| --- | --- |
| Cambiar la etapa, las etiquetas o los datos de un contacto, o añadir una nota | Quien puede operar ese contacto |
| Poner o quitar las mismas etiquetas a varios contactos a la vez (hasta 300, una lista o un segmento) | Quien puede operar contactos; se aplica solo a los que esa persona ve |
| Crear una etiqueta nueva y, si quieres, ponérsela a varios contactos | Propietario y Administrador |
| Crear un contacto | Quien puede operar contactos |
| Seguimiento en la agenda | Quien puede operar ese contacto |
| Asignar un chat a alguien del mismo equipo | Propietario, Administrador, Gestor comercial y Supervisor (solo a sus agentes) |
| Borrador de respuesta (nunca se envía; puedes copiarlo) | Propietario, Administrador, Supervisor y Agente |
| Plantilla de WhatsApp (se envía a Meta para revisión al aprobar) | Propietario y Administrador |
| Texto para la base de conocimiento, nuevo o que reemplaza un documento de texto (la IA lo usa con tus clientes al aprobarlo) | Propietario y Administrador |
| Borrador de campaña (queda sin fecha de envío) | Propietario, Administrador y Gestor comercial |

Los PDF, páginas web y Google Docs de la [base de conocimiento](/producto/base-de-conocimiento/) no se reemplazan desde el asistente; puede proponer un texto nuevo con lo que falte.

Antes de aprobar ves exactamente qué cambia: en un contacto, el valor actual y el nuevo; en una plantilla, el mensaje con sus ejemplos, el pie y los botones. Puedes aprobar varias a la vez, menos las plantillas, que se aprueban de una en una porque se envían a Meta.

Al aprobar, Snappli aplica el cambio **con tus permisos**, no con los del asistente. Las propuestas caducan a los 14 días y cada persona puede tener hasta 50 pendientes. Los administradores ven las de toda la empresa; los demás, solo las suyas.

Los **segmentos** son la excepción: el asistente puede crearlos directamente, pero siempre como **Solo yo**, para que nadie más los vea hasta que tú los compartas. Un segmento no envía nada. Antes de crearlo puede decirte cuántos contactos entran, y puede filtrar también por tus campos de contacto. Después puede cambiar o borrar los segmentos tuyos que sigan en **Solo yo** (no los compartidos ni los que usa una campaña); borrar un segmento no borra contactos.

### Mejorar tu bot con las preguntas sin respuesta

Pídele «Ayúdame a responder las preguntas que el bot no supo contestar». El asistente revisa las más repetidas, te pide los datos que faltan y deja una propuesta por cada texto, que indica qué preguntas responde. Cuando la apruebas y el bot ya puede usar el texto, esas preguntas y sus repetidas pasan solas a **Atendidas**. Si el texto no se puede procesar, siguen pendientes; y si una se marcó por error, puedes reabrirla en **Preguntas sin respuesta**.

### Seguimientos y reparto de chats

- **Seguimientos:** «Recuérdame llamar a Ana el jueves a las 10» deja un seguimiento para la [Agenda](/producto/agenda/). La hora es la de tu zona horaria y queda a tu nombre, aunque lo apruebe otra persona. Quienes dirigen un equipo pueden ponerlo a nombre de otro miembro.
- **Reparto de chats:** «Reparte los chats sin responder entre mi equipo» deja una propuesta por chat, siempre entre personas del mismo equipo. Si el chat se cierra o cambia de encargado antes de aprobarla, no se aplica y te lo indica.

## Seguridad

- Cada conexión es de una persona y una empresa; si cambia tu rol, cambia lo que ve el asistente.
- Los textos que escriben tus contactos se tratan como datos, nunca como instrucciones para el asistente.
- Registramos qué herramienta se usó y cuándo, sin guardar el contenido.
- Hay límites de uso por persona y por empresa.

## Diferencia con el MCP para desarrolladores

El [MCP para desarrolladores](/desarrolladores/herramientas/) sirve para probar tu integración (webhooks, conectores) desde tu agente de código y usa una API key. Los asistentes de IA de esta página son para el trabajo diario de tu equipo y usan tu inicio de sesión y tu rol.
