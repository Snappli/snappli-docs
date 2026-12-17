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
4. Se abre una ventana de Snappli: elige la empresa y aprueba el acceso. Si el asistente pide poder dejar propuestas y tu plan es Business o superior, verás la casilla **Permitir que deje propuestas**; es opcional.

Puedes desconectar tu asistente en **Mi cuenta → Asistente de IA**. Los administradores ven y desconectan los de toda la empresa en **Configuración → Asistentes de IA**; si apagan la función, se desconectan todos.

## Qué puede consultar

Depende de tu rol; el asistente nunca ve más que tú.

| Consulta | Quién la tiene |
| --- | --- |
| Contactos, conversaciones, seguimientos, pipeline, segmentos, resumen del día | Según tu alcance en Snappli |
| Contactos detenidos y chats en riesgo | Roles que atienden contactos o el inbox |
| Carga por agente | Propietario, Administrador, Gestor comercial y Supervisor |
| Campañas y oportunidades de campaña | Propietario, Administrador y Gestor comercial |
| Consumo del plan | Propietario y Administrador |
| Base de conocimiento del bot: documentos, búsqueda y lectura | Propietario y Administrador |

Los contactos que rechazaron el aviso de protección de datos no se muestran. El rol **Solo lectura** puede consultar, pero nunca dejar propuestas.

## Propuestas

Disponibles desde el plan **Business**. Das o quitas el permiso al conectar el asistente o después, con el interruptor **Permitir propuestas** de cada conexión en **Mi cuenta → Asistente de IA**. No hace falta volver a conectar; si el asistente no las ofrece, abre un chat nuevo. No se aplica nada hasta que las apruebas en **Mi cuenta → Asistente de IA → Propuestas**.

| Propuesta | Quién puede aprobarla |
| --- | --- |
| Cambiar la etapa, las etiquetas o los datos de un contacto, o añadir una nota | Quien puede operar ese contacto |
| Crear un contacto | Quien puede operar contactos |
| Borrador de respuesta (nunca se envía; puedes copiarlo) | Propietario, Administrador, Supervisor y Agente |
| Plantilla de WhatsApp (se envía a Meta para revisión al aprobar) | Propietario y Administrador |
| Texto para la base de conocimiento, nuevo o que reemplaza un documento de texto (la IA lo usa con tus clientes al aprobarlo) | Propietario y Administrador |
| Borrador de campaña (queda sin fecha de envío) | Propietario, Administrador y Gestor comercial |

Los PDF, páginas web y Google Docs de la [base de conocimiento](/producto/base-de-conocimiento/) no se reemplazan desde el asistente; puede proponer un texto nuevo con lo que falte.

Al aprobar, Snappli aplica el cambio **con tus permisos**, no con los del asistente. Las propuestas caducan a los 14 días y cada persona puede tener hasta 50 pendientes. Los administradores ven las de toda la empresa; los demás, solo las suyas.

Los **segmentos** son la excepción: el asistente puede crearlos directamente, pero siempre como **Solo yo**, para que nadie más los vea hasta que tú los compartas. Un segmento no envía nada.

## Seguridad

- Cada conexión es de una persona y una empresa; si cambia tu rol, cambia lo que ve el asistente.
- Los textos que escriben tus contactos se tratan como datos, nunca como instrucciones para el asistente.
- Registramos qué herramienta se usó y cuándo, sin guardar el contenido.
- Hay límites de uso por persona y por empresa.

## Diferencia con el MCP para desarrolladores

El [MCP para desarrolladores](/desarrolladores/herramientas/) sirve para probar tu integración (webhooks, conectores) desde tu agente de código y usa una API key. Los asistentes de IA de esta página son para el trabajo diario de tu equipo y usan tu inicio de sesión y tu rol.
