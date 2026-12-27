import type { MiniSite } from '../schema';
import { site as shared } from '../site';
import type { DevelopersStrings } from './developers';

const lines = (...l: string[]) => l.join('\n');

const edition = '01a17a3b-0884-721b-91ef-d7ffd7bb58e4';
const saveLink = (language: string, label: string) => lines(
  `<a href="https://rezics.com/${language}/subjects/${edition}?slot=save"`,
  `   lang="${language}" target="_blank" rel="noopener noreferrer">`,
  `  ${label}`,
  '</a>',
);

const strings: DevelopersStrings = {
  common: {
    nextSite: 'Siguiente sitio',
    more: { label: 'Desarrolladores', headline: 'Elige otra integración' },
    closing: {
      title: 'Empieza por la decisión del lector.',
      body: 'Comprueba los campos exactos, los permisos y el alcance de la versión antes de conectar tus herramientas.',
    },
  },
  alts: {
    hero: 'Sobre un fondo blanco cálido, tres tiras de papel llegan desde arriba, la derecha y abajo, y terminan bajo una misma hoja cuadrada azul grisácea.',
    mcp: 'Una tira celeste pasa en zigzag por una fila de orificios en una hoja azul grisácea.',
    apps: 'Cuatro hojas cuadradas se apilan de mayor a menor. La exterior es azul grisácea y la más pequeña, en la parte superior, es celeste.',
    wiki: 'Una pila ordenada de hojas gruesas color crema y celeste, junto a tres tiras largas de papel azul grisáceo.',
    zones: 'Una hoja azul grisácea forma un pequeño marco con una ventana. Detrás hay una hoja celeste.',
  },

  landing: {
    hero: {
      headline: 'Añade un enlace para guardar un libro.',
      lede: 'Ayuda al lector a guardar la edición exacta que ve. El lector confirma en REZICS y la tienda no recibe ninguna notificación de retorno. Esta integración está en desarrollo.',
    },
    ways: {
      label: 'Compara enlaces para guardar',
      headline: 'La misma edición en distintas interfaces',
      lead: 'Imagina que vendes la edición de bolsillo en francés a lectores de dos idiomas. En la guía de desarrollo, elige Crear un enlace para guardar en REZICS. Contrasta el idioma, la editorial y el ISBN con tu ejemplar.',
      person: { label: 'Idioma del enlace', body: 'Cambia el idioma para comparar el HTML. Sustituye el ID de ejemplo por el ID de Subject verificado del generador.' },
      calls: [
        {
          label: 'Inglés',
          sample: { language: 'html', code: saveLink('en', 'Save to REZICS') },
        },
        {
          label: 'Francés',
          sample: {
            language: 'html',
            code: saveLink('fr', 'Enregistrer dans REZICS'),
          },
          caption: 'Cambia el idioma de destino. El libro sigue en francés.',
        },
      ],
      shared: {
        label: 'ID de edición de ejemplo',
        sample: { language: 'text', code: edition },
      },
    },
    pages: {
      label: 'Integraciones',
      headline: 'Elige cuánto acceso necesitas',
      lead: 'Un enlace para guardar no requiere registro. El inicio de sesión, las herramientas para agentes y la API de desarrollo tienen requisitos propios. La primera versión pública no incluye una API general para socios.',
      lines: {
        api: 'Lee una edición con el cliente tipado',
        'mcp-server': 'Conecta un asistente a un host local',
        apps: 'Pide compartir un estado de lectura',
        'wiki-toolkit': 'Propón un crédito con una fuente',
        zones: 'Publica una guía de lectura para un club',
        'open-source': 'Ejecuta los ejemplos locales',
      },
    },
    statement: {
      text: 'Un clic indica que alguien siguió un enlace.',
      sub: 'El enlace nunca informa a la tienda de si el lector guardó el libro.',
    },
    rules: {
      label: 'Revisión del enlace',
      headline: 'Antes de añadir el botón',
      rows: [
        { title: 'Verifica la edición exacta', code: 'subjectId', body: 'Busca un título o pega una dirección pública de Subject. Usa el UUID de la edición correspondiente. Dos traducciones pueden compartir cubierta.' },
        { title: 'Elige la interfaz', code: '/en/ · /fr/', body: 'Ajusta el idioma para el lector. Previsualiza el resultado y comprueba que siga indicando la misma edición.' },
        { title: 'Abre la revisión', code: '?slot=save', body: 'Usa un enlace normal que abra la página directamente. El lector puede iniciar sesión, elegir un estado y su visibilidad y después confirmar o salir.' },
        { title: 'Mantén la decisión en privado', code: 'rel="noopener noreferrer"', body: 'Al guardar no se envía ninguna notificación a la tienda. Si un grupo de lectura necesita el estado de un miembro, pídelo aparte mediante un cliente registrado.' },
      ],
    },
    hubs: {
      label: 'Herramientas para agentes',
      headline: 'Rastrea una herramienta hasta su origen',
      lead: 'Busca la guía que sugiere una acción, el host que ofrece la herramienta y la API que comprueba el acceso. Cada uno puede cambiar por separado.',
      items: [
        { kind: 'mcp', line: 'Consulta las herramientas de un host' },
        { kind: 'skills', line: 'Lee las instrucciones de una tarea' },
        { kind: 'apis', line: 'Comprueba una operación concreta' },
      ],
    },
  },

  api: {
    hero: {
      headline: 'Lee la edición a la que lleva un enlace.',
      lede: 'Empieza por el ID de Subject de una edición. El cliente tipado puede leer esa entrada en una instalación de REZICS. Estos contratos de desarrollo describen el Kernel, el servicio que sustenta el sitio. La API general para socios queda para más adelante.',
    },
    anatomy: {
      label: 'Exploración',
      headline: 'Consulta primero la operación',
      request: {
        language: 'http',
        code: lines('GET /v1/openapi.json?view=index', 'GET /v1/openapi.json?operationId=subject.get'),
      },
      caption: 'Dos solicitudes separadas al origen del Kernel configurado para tu instalación. Usa el mismo usuario para ambas.',
      rows: [
        { code: 'view=index', title: 'Busca la operación', body: 'Busca en el índice la operación que lee un Subject. La versión instalada y el usuario actual determinan qué aparece.' },
        { code: 'operationId=subject.get', title: 'Lee el contrato', body: 'Comprueba los parámetros y las respuestas. Si no hay rutas, la operación es desconocida o no está disponible para este usuario.' },
        { code: 'subject:read', title: 'Comprueba el acceso', body: 'Una operación del índice aún puede rechazar una solicitud concreta. Comprueba el destino con la misma identidad.' },
        { code: 'GET /v1/subjects/{id}', title: 'Usa el ID de edición', body: 'Sustituye el marcador por el UUID público que verificaste. Un libro y su edición de bolsillo tienen ID distintos.' },
        { code: 'application/problem+json', title: 'Lee el código de error', body: 'Elige cómo responder según el código del problema. Un mensaje traducido puede cambiar aunque el código siga igual.' },
      ],
    },
    replay: {
      label: 'La perspectiva del agente',
      headline: 'Consulta el mismo contrato desde un asistente',
      lead: 'Un host conectado puede ofrecer dos herramientas de exploración. Usa rezics_operations para buscar y después rezics_operation para consultar el ID exacto o una sección. Estas entradas leen documentación sin ejecutar la operación.',
      responses: [
        {
          label: 'Buscar',
          sample: { language: 'json', code: lines('{', '  "query": "subject get",', '  "method": "GET"', '}') },
        },
        {
          label: 'Inspeccionar',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get"', '}') },
        },
        {
          label: 'Comprobar respuestas',
          sample: { language: 'json', code: lines('{', '  "operationId": "subject.get",', '  "section": ["responses"]', '}') },
        },
      ],
    },
    sdk: {
      label: 'TypeScript',
      headline: 'Lee un solo Subject',
      lead: 'El repositorio incluye @rezics/client. Desde tu aplicación, pasa el origen del Kernel y el UUID elegido a esta función. Compara el Subject recibido con la edición que seleccionó el lector.',
      sample: {
        language: 'ts',
        code: lines('import {', '  createKernelClient, decodeKernelFailure,', "} from '@rezics/client';", '', 'async function readEdition(origin: string, id: string) {', '  const client = createKernelClient(origin);', '  const result = await client.subjects({ id }).get();', '  if (result.error) throw decodeKernelFailure(result);', '  return result.data.subject;', '}'),
      },
      caption: 'Adaptado del ejemplo de cliente del espacio de trabajo. El código que llama a la función gestiona el fallo decodificado.',
      openapi: 'El cliente generado y los documentos OpenAPI describen las mismas operaciones montadas. Consulta el contrato de tu instalación si las versiones difieren.',
      code: { path: 'packages/client/README.md' },
    },
    reads: {
      label: 'Recuperación',
      headline: 'Elige el siguiente paso según el resultado',
      rows: [
        { code: 'problem', body: 'Un error verificado incluye un código y un ID de solicitud. Excluye los datos privados de los mensajes a usuarios.' },
        { code: 'http · malformed · transport', body: 'Una respuesta puede llegar en otro formato, fallar la validación o no llegar. Indica que el resultado no está disponible sin inventar un motivo.' },
        { code: 'effect_status', body: 'Si una escritura figura como aplicada, vuelve a leer el estado. Si dudas de la entrega, conserva la entrada y la clave originales mientras compruebas qué pasó.' },
        { code: 'Retry-After', body: 'Respeta el tiempo de espera antes de reintentar. Si la revisión está desactualizada, lee la última versión y vuelve a revisar el cambio.' },
      ],
    },
  },

  mcp: {
    hero: {
      headline: 'Dale a un asistente una guía local.',
      lede: 'Inicia el host de Model Context Protocol de REZICS desde una copia de trabajo fiable. Puede explicar cómo identificar una edición antes de conectar un servicio o iniciar sesión.',
    },
    adapter: {
      label: 'Herramientas locales',
      headline: 'Empieza por una pregunta sobre un libro',
      body: [
        'Pide al asistente la guía para asociar dos traducciones a sus ediciones correctas. Sin conexión, puede explicar las comprobaciones y enumerar los campos necesarios.',
        'Para buscar un libro real, el host necesita un origen del Kernel y acceso a las herramientas adecuadas. Deja la identificación pendiente si las pruebas disponibles no distinguen las ediciones.',
      ],
    },
    connect: {
      label: 'Configuración',
      headline: 'Conecta un cliente compatible',
      rows: [
        { title: 'Comprueba el espacio de trabajo', code: 'bun examples/agents/cli.ts tools', body: 'Desde la raíz del repositorio, con las dependencias de Bun instaladas, revisa las herramientas habilitadas y los esquemas de entrada.' },
        { title: 'Define el directorio de trabajo', code: 'bun examples/agents/cli.ts mcp', body: 'Usa la raíz de la copia de trabajo. Configura bun como comando del cliente y ["examples/agents/cli.ts","mcp"] como argumentos. El host usa la entrada y salida estándar para leer y escribir.' },
        { title: 'Revisa la sesión', code: 'tools/list', body: 'Pide al cliente que enumere las herramientas disponibles. Llama a rezics_capabilities con un objeto vacío para obtener sus niveles de acceso y la lista de guías.' },
        { title: 'Lee las instrucciones', code: 'resources/read', body: 'Elige un URI devuelto por resources/list. Un cliente que solo admite llamadas a herramientas puede usar rezics_guide con el mismo tema.' },
      ],
    },
    same: {
      label: 'Consulta del contrato',
      headline: 'Contrasta una herramienta conectada con la API',
      calls: [
        { label: 'Solicitud al Kernel', sample: { language: 'http', code: 'GET /v1/openapi.json?operationId=subject.get' } },
        {
          label: 'Llamada a herramienta MCP',
          sample: {
            language: 'json',
            code: lines('{', '  "name": "rezics_operation",', '  "arguments": {', '    "operationId": "subject.get"', '  }', '}'),
          },
          caption: 'Usa estos parámetros para tools/call en un host con la exploración de API habilitada.',
        },
      ],
      shared: {
        label: 'Campos que comparar',
        sample: { language: 'text', code: lines('subject.get', 'GET /v1/subjects/{id}', 'subject:read') },
      },
      caption: 'Este ejemplo lee la definición. Para consultar una edición real, usa subject_inspect con su ID de Subject verificado en un host que ofrezca la herramienta.',
    },
    tools: {
      label: 'Referencia de herramientas',
      headline: 'De una transcripción a una nota con citas',
      lead: 'Cada fila muestra el nivel de acceso de una herramienta y algunos campos de entrada. Consulta el esquema completo en las herramientas de la sesión. Un host puede ofrecer solo algunas.',
      scopes: 'Nivel de acceso',
      groups: [
        {
          name: 'Identificar un Subject',
          tools: [
            { title: 'Enumera las guías y niveles de acceso disponibles aquí.', code: { tool: 'rezics_capabilities', op: 'local', scopes: ['{}'] } },
            { title: 'Busca un libro por título e idioma.', code: { tool: 'subject_search', op: 'read', scopes: ['text', 'language'] } },
            { title: 'Consulta un campo de un tipo concreto.', code: { tool: 'subject_describe', op: 'read', scopes: ['typeId', 'propertyId'] } },
            { title: 'Lee las pruebas actuales de una edición.', code: { tool: 'subject_inspect', op: 'read', scopes: ['subjectId'] } },
            { title: 'Consulta la decisión sobre una propuesta anterior con su comprobante guardado.', code: { tool: 'subject_proposal_status', op: 'read', scopes: ['candidate'] } },
          ],
        },
        {
          name: 'Revisar una conversación',
          tools: [
            { title: 'Conserva solo los mensajes seleccionados de una importación local.', code: { tool: 'conversation_project', op: 'local', scopes: ['conversation', 'selection'] } },
            { title: 'Guarda una copia local en el formato elegido.', code: { tool: 'conversation_export', op: 'local', scopes: ['conversation', 'format'] } },
            { title: 'Comprueba una exportación y revisa los avisos en este dispositivo.', code: { tool: 'conversation_import', op: 'local', scopes: ['source'] } },
            { title: 'Lee una versión pública para citarla.', code: { tool: 'conversation_get', op: 'read', scopes: ['id', 'revisionId'] } },
            { title: 'Revisa la selección exacta de un borrador privado.', code: { tool: 'conversation_preview', op: 'private', scopes: ['id', 'expectedRevisionId', 'selection'] } },
            { title: 'Publica la selección revisada solo con permiso del autor.', code: { tool: 'conversation_publish', op: 'publish', scopes: ['id', 'selection', 'previewSha256', 'permissionConfirmed', 'key'] } },
            { title: 'Vuelve a abrir un borrador privado para revisarlo.', code: { tool: 'conversation_draft', op: 'private', scopes: ['id'] } },
            { title: 'Guarda en privado la conversación revisada.', code: { tool: 'conversation_create', op: 'draft', scopes: ['conversation', 'key'] } },
          ],
        },
        {
          name: 'Escribir una nota',
          tools: [
            { title: 'Genera la vista del texto y las citas en local.', code: { tool: 'knowledge_prepare', op: 'local', scopes: ['content'] } },
            { title: 'Enumera los cuadernos privados de un Subject.', code: { tool: 'knowledge_notebooks', op: 'private', scopes: ['subjectId'] } },
            { title: 'Guarda un borrador en el cuaderno elegido.', code: { tool: 'knowledge_create', op: 'draft', scopes: ['notebookId'] } },
            { title: 'Si el autor la publica, consulta aparte la revisión pública.', code: { tool: 'knowledge_get', op: 'read', scopes: ['documentId'] } },
          ],
        },
      ],
    },
    limits: {
      label: 'Permisos',
      headline: 'Elige el acceso para esta sesión',
      rows: [
        { title: 'Local', body: 'Las herramientas de guías e importación funcionan sin un origen. Un modelo remoto aún puede ver las instrucciones y los resultados de herramientas que le envíes.' },
        { title: 'Conectado', body: 'REZICS_ORIGIN selecciona el Kernel. Las lecturas privadas también requieren la cuenta y su token en el host de confianza. Excluye las credenciales de mensajes y argumentos de herramientas.' },
        { title: 'Cambios', body: 'REZICS_AGENT_ACCESS usa read por defecto. Usa draft para cambios privados o publish para trabajo público aprobado. El servicio comprueba cada acción.' },
      ],
    },
  },

  apps: {
    hero: {
      headline: 'Pregunta por un libro.',
      lede: 'Un grupo de lectura quiere saber quién terminó la edición de este mes. Los miembros pueden iniciar sesión con REZICS y decidir por separado si comparten su estado.',
    },
    layers: {
      label: 'Elección del lector',
      headline: 'Permite participar en ambos casos',
      body: ['Un miembro comparte una instantánea. Otro inicia sesión y omite todos los campos opcionales. Ambos deben poder acceder al debate. Ninguna decisión permite al grupo ver la biblioteca del miembro.'],
    },
    each: {
      label: 'Registro',
      headline: 'Prueba un cliente con el editor adecuado',
      rows: [
        { title: 'Elige el editor', body: 'Abre Consola de desarrollo en Cuenta. Elige Aplicaciones personales o Gestionar aplicaciones de la organización. El registro queda ligado al editor original.' },
        { title: 'Añade el cliente', body: 'En Nueva aplicación, selecciona la plataforma, registra la dirección de retorno exacta y habilita solo los campos opcionales necesarios. Añade otro cliente para permisos distintos.' },
        { title: 'Prueba un inicio de sesión local', body: 'Usa el ejemplo de la guía. Haz la prueba como propietario o miembro actual de la organización editora. Comprueba tanto la aprobación como el rechazo.' },
        { title: 'Solicita revisión', body: 'Para uso público, envía cada cliente con su página de inicio, política de privacidad y página de ayuda en el mismo origen HTTPS que la dirección de retorno. Aparecer en el directorio es opcional.' },
      ],
    },
    authorize: {
      label: 'OpenID Connect',
      headline: 'Lee la instantánea aprobada',
      sample: {
        language: 'http',
        code: lines('GET /connect/.well-known/openid-configuration', 'GET /connect/userinfo'),
      },
      caption: 'Usa la exploración para el inicio de sesión. Tras la autorización, lee UserInfo con el token de acceso emitido. El token de ID no contiene datos opcionales del perfil ni de lectura.',
    },
    consent: {
      label: 'Compartir',
      headline: 'Prevé que falten campos',
      rows: [
        { text: 'El inicio de sesión identifica a un miembro dentro de esta aplicación. Usa juntos el emisor y el sujeto verificados.', code: 'openid · sub' },
        { text: 'Pide el nombre visible o el nombre de usuario público solo si hace falta.', code: 'profile' },
        { text: 'El correo y su estado de verificación requieren aprobación aparte del miembro.', code: 'email' },
        { text: 'Para este permiso, envía con la solicitud el UUID en minúsculas de un único libro o edición guardados. Omite el ID en otras solicitudes.', code: 'reading_status · subject_id' },
        { text: 'Contrasta el ID y el tipo recibidos con tu solicitud. Trata el estado como un valor opaco. El progreso, las notas y el historial siguen en privado.', code: 'subject_id · subject_type · state' },
      ],
      note: 'Un miembro puede rechazar todas las solicitudes opcionales e iniciar sesión igualmente. Si falta el estado, la aplicación no tiene respuesta.',
    },
    revoke: {
      label: 'Tras iniciar sesión',
      headline: 'Qué pasa cuando termina el acceso',
      rows: [
        { title: 'Cinco minutos', body: 'La aplicación puede obtener los campos aprobados durante un máximo de cinco minutos. La instantánea nunca reflejará los cambios posteriores del lector.' },
        { title: 'Gestionar datos compartidos', body: 'El lector puede dejar de compartir una categoría antes. El servicio quizá conserve una copia de la información ya recibida.' },
        { title: 'Seguridad', body: 'El lector puede desconectar una aplicación desde Cuenta. Los registros de cuenta propios de la aplicación son independientes.' },
        { title: 'Directorio', body: 'Retirar una ficha cambia dónde se descubre el cliente. Las conexiones existentes se mantienen.' },
      ],
    },
  },

  wiki: {
    hero: {
      headline: 'Comprueba un crédito de traducción.',
      lede: 'Dos ediciones pueden compartir título, cubierta y editorial. Antes de que tu asistente proponga una corrección, vincula el crédito a la edición exacta y a una fuente que se pueda consultar.',
    },
    boundary: {
      label: 'Pruebas',
      headline: 'Empieza por la portada interior',
      body: [
        'Supón que la editorial anuncia una traducción nueva para la edición de bolsillo y la de tapa dura aún acredita al traductor original. Busca ambas fichas y compara fechas, formatos e identificadores.',
        'Pide el ID de la edición de bolsillo, las pruebas del crédito actual y los motivos para dudar de la coincidencia. Deja intacta la edición de tapa dura.',
      ],
    },
    steps: {
      label: 'Subjects y wiki',
      headline: 'Lee la guía y comprueba las pruebas',
      sample: {
        language: 'sh',
        code: lines('echo \'{"topic":"subjects"}\' |', '  bun examples/agents/cli.ts rezics_guide'),
      },
      caption: 'Desde una copia de trabajo fiable con las dependencias instaladas, esto lee la guía local de Subjects. Las herramientas siguientes necesitan una conexión configurada.',
      rows: [
        { code: 'subject_search', title: 'Busca la edición', body: 'Prueba el título original, la traducción y los alias. Sigue el cursor siguiente si quedan resultados tras la primera página.' },
        { code: 'subject_inspect', title: 'Compara las candidatas', body: 'Contrasta cada ID exacto con los datos de la editorial. Consulta aparte a la persona acreditada para distinguir nombres parecidos.' },
        { code: 'subject_describe', title: 'Busca la propiedad', body: 'Comprueba los campos y tipos de destino disponibles. Usa el editor del catálogo para créditos que necesiten calificadores adicionales.' },
        { code: 'subject_propose', title: 'Pregunta antes de enviar', body: 'Revisa la edición exacta, la propiedad, el valor y la fuente pública. Una propuesta requiere permiso, acceso publish y una clave nueva.' },
        { code: 'subject_proposal_status', title: 'Conserva el comprobante', body: 'Usa el comprobante original para consultar la decisión sobre la propuesta, si se seleccionó el valor y qué pruebas puede ver un lector.' },
      ],
    },
    limits: {
      label: 'Reseña',
      headline: 'Tres motivos para parar',
      rows: [
        { title: 'El título coincide dos veces', body: 'Conserva los nombres y explica la ambigüedad. Pide la fecha de publicación o el ISBN antes de elegir un ID.' },
        { title: 'La fuente es privada', body: 'Evita compartir URL o archivos privados. Busca una referencia pública que respalde ese crédito exacto.' },
        { title: 'Falta la respuesta', body: 'Conserva la solicitud y la clave originales. Comprueba el resultado antes de volver a enviar la misma solicitud.' },
      ],
    },
    statement: {
      text: 'Una propuesta puede aceptarse',
      sub: 'antes de que los lectores vean el crédito.',
      licence: 'La decisión actual, la selección del valor y las pruebas visibles para este lector se comprueban por separado. La ausencia de un resultado de búsqueda no resuelve ninguna de esas cuestiones.',
    },
  },

  zones: {
    hero: {
      headline: 'Dale un espacio a un club de lectura.',
      lede: 'Una Zone puede presentar al club y explicar el orden de lectura. La primera versión pública se centra en páginas redactadas por editores. Las listas en vivo y las fuentes del catálogo requieren acceso aparte.',
    },
    theme: {
      label: 'Diseño del sitio',
      headline: 'Empieza con dos páginas',
      body: ['Elige Página sencilla en Mis Zones. Pon una bienvenida en Inicio y el orden de lectura en una segunda página. Incluye ambas en la navegación. Quien abra directamente el orden de lectura debe saber qué club lo escribió.'],
    },
    settings: {
      label: 'Inicio',
      headline: 'Usa el ID de Zone guardado',
      tokens: {
        language: 'ts',
        code: lines('const home = (id: string) =>', '  `/en/zones/${id}`;'),
      },
      caption: 'La ruta de inicio del sitio incluye el idioma de la interfaz y el ID de Zone. Indica el ID de una Zone guardada.',
    },
    slots: {
      label: 'Enlaces a páginas',
      headline: 'Comparte directamente el orden de lectura',
      lead: 'Guarda la página con una ruta como reading-order. Copia el enlace desde la vista previa guardada y comprueba que coincida con la ruta prevista.',
      pkg: {
        language: 'ts',
        code: lines('const readingOrder = (id: string) =>', '  `${home(id)}/reading-order`;'),
      },
      caption: 'Ejemplo de función auxiliar de rutas para el sitio en inglés. Si la ruta guardada es distinta, usa la real.',
    },
    rules: {
      label: 'Titularidad',
      headline: 'A qué puede enlazar la guía',
      rows: [
        { title: 'Un libro', body: 'Enlaza a un Subject para ver la edición, los datos de publicación y los créditos. Un lector puede usar la misma página desde otro club.' },
        { title: 'Una colección', body: 'Quien la organiza controla su orden y visibilidad. Dar una dirección pública a la guía mantiene esos controles.' },
        { title: 'Un Realm', body: 'Un enlace lleva a los visitantes al debate. La comunidad controla quién puede unirse y publicar.' },
        { title: 'Una posición de lectura', body: 'Cada lector conserva su posición. La guía de un club puede recomendar el próximo capítulo sin saber quién lo terminó.' },
        { title: 'Una lista en vivo', body: 'La instalación necesita acceso explícito para usar fuentes dinámicas. Una guía estática también puede explicar el orden de lectura.' },
      ],
    },
    review: {
      label: 'Publicación',
      headline: 'Prueba la primera visita como invitado',
      rows: [
        { title: 'Previsualiza la página guardada', body: 'Abre cada página desde la navegación y copia el segundo enlace. Una ruta en borrador aún no tiene destino público.' },
        { title: 'Elige el público', body: 'Los sitios privados exigen acceso. Los sitios no listados admiten a visitantes autorizados con enlace directo. Los públicos también pueden aparecer en el directorio.' },
        { title: 'Comprueba ambos enlaces', body: 'Prueba la guía como invitado desde Inicio y desde su propia dirección. Confirma que los destinos privados sigan en privado.' },
        { title: 'Revisa el siguiente cambio', body: 'Al guardar cambios en una Zone pública o no listada, se ven de inmediato. Pásala a privada antes de redactar cambios confidenciales.' },
      ],
    },
    statement: {
      text: 'Un enlace puede presentar un club.',
      sub: 'Unirse es otra decisión.',
      note: 'Seguir se aplica a toda la Zone. El Realm gestiona quién participa en los debates y el ejemplar del lector sigue en Biblioteca.',
    },
  },

  open: {
    hero: {
      headline: 'Lee el código en que se basa la guía.',
      lede: 'El repositorio de REZICS incluye el sitio web, los servicios, el cliente tipado y ejemplos funcionales. Prueba una guía local para agentes sin cuenta y sigue una solicitud por el código.',
      link: 'Explora el repositorio',
      href: shared.footer.sourceUrl,
    },
    licences: {
      label: 'Fuente',
      headline: 'Consulta el proyecto y sus condiciones',
      rows: [
        { code: { name: 'AGPL-3.0', paths: 'LICENSE' }, line: 'La licencia raíz del proyecto es GNU Affero General Public License, versión 3.' },
        { code: { name: 'Examples', paths: 'examples/agents/README.md' }, line: 'Lee los requisitos de configuración y acceso de cada ejemplo antes de conectar un servicio.' },
      ],
    },
    map: {
      label: 'Repositorio',
      headline: 'Sigue una solicitud por el espacio de trabajo',
      rows: [
        { code: 'services/kernel/', licence: 'AGPL-3.0', body: 'Busca la operación que lee un Subject y comprueba su visibilidad.' },
        { code: 'apps/web/', licence: 'AGPL-3.0', body: 'Mira cómo una página de edición inicia la revisión antes de guardar.' },
        { code: 'apps/web/public/agents/', licence: 'AGPL-3.0', body: 'Busca el índice de habilidades y lee las instrucciones para comprobar una edición.' },
        { code: 'apps/auth/', licence: 'AGPL-3.0', body: 'Revisa el registro de clientes y el intercambio opcional de datos en Consola de desarrollo.' },
        { code: 'packages/client/', licence: 'AGPL-3.0', body: 'Sigue una solicitud tipada o el distribuidor de herramientas del agente.' },
        { code: 'examples/agents/', licence: 'AGPL-3.0', body: 'Inicia la CLI o el host MCP local desde la raíz del repositorio.' },
        { code: 'examples/connect/', licence: 'AGPL-3.0', body: 'Prueba el inicio de sesión local o abre el ejemplo sin conexión de estado de lectura.' },
        { code: 'docs/', licence: 'AGPL-3.0', body: 'Consulta la guía del producto, el alcance de la primera versión pública y la referencia técnica.' },
      ],
    },
    run: {
      label: 'Ejemplo local',
      headline: 'Lee una guía sin iniciar sesión',
      lead: 'Usa una copia de trabajo fiable con la versión fijada de Bun y las dependencias del espacio de trabajo instaladas. Deja sin definir el origen y la cuenta para trabajar en local.',
      blocks: [
        { sample: { language: 'sh', code: lines('bun examples/agents/cli.ts tools', 'echo \'{}\' | bun examples/agents/cli.ts rezics_capabilities') }, caption: 'El primer comando muestra esquemas de entrada. El segundo indica las guías y niveles de acceso disponibles en esta sesión.' },
        {
          sample: {
            language: 'ts',
            code: lines("import { rezicsAgent } from '@rezics/client/agent';", "import { guides } from './cli.ts';", '', 'const host = rezicsAgent({ guides });', "const guide = await host.call('rezics_guide', {", "  topic: 'subjects',", '});', 'console.log(guide);'),
          },
          caption: 'Para un ejemplo de TypeScript en el directorio examples/agents, pasa los mismos lectores de guías al distribuidor y revisa el resultado.',
        },
      ],
    },
    statement: {
      text: 'El código muestra cómo funciona una herramienta.',
      sub: 'El host decide cuándo aparece.',
      note: 'Un servicio conectado aún comprueba el lector y la acción solicitada. Consulta el alcance de la primera versión pública antes de dar por hecho que una instalación la ofrece.',
    },
  },
};

export default {
  id: 'developers',
  base: '/developers/',
  name: 'Desarrolladores',
  theme: { field: '#3b4a5a', on: 'paper' },
  next: 'books',
  pages: [
    {
      slug: '',
      label: 'Resumen',
      meta: {
        title: 'Crea un enlace para guardar en REZICS',
        description: 'Ayuda a guardar una edición exacta, compara dos idiomas y decide si tu integración necesita un cliente registrado para iniciar sesión.',
      },
    },
    {
      slug: 'api',
      label: 'API y SDK',
      meta: {
        title: 'Lee un Subject con la API y el SDK de REZICS',
        description: 'Busca subject.get en el índice OpenAPI de una instalación de desarrollo, consulta sus requisitos y lee la edición elegida con el cliente tipado.',
      },
    },
    {
      slug: 'mcp-server',
      label: 'Servidor MCP',
      meta: {
        title: 'Ejecuta el host MCP local de REZICS',
        description: 'Inicia el host local con Bun, revisa las herramientas disponibles para un asistente y elige el acceso para una tarea.',
      },
    },
    {
      slug: 'apps',
      label: 'Aplicaciones conectadas',
      meta: {
        title: 'Inicia sesión con REZICS y comparte el estado de un libro',
        description: 'Registra un cliente, prueba el inicio de sesión y respeta la decisión del lector de compartir o reservar un único estado de lectura.',
      },
    },
    {
      slug: 'wiki-toolkit',
      label: 'Créditos de la wiki',
      meta: {
        title: 'Propón un crédito con fuente en la wiki',
        description: 'Usa la guía de Subjects para distinguir dos ediciones, verificar un crédito de traducción y consultar el comprobante de una propuesta.',
      },
    },
    {
      slug: 'zones',
      label: 'Páginas de Zone',
      meta: {
        title: 'Comparte la guía de lectura de un club',
        description: 'Crea una Zone de dos páginas, comparte su orden de lectura y comprueba qué puede ver un visitante sin unirse al club.',
      },
    },
    {
      slug: 'open-source',
      label: 'Código abierto',
      meta: {
        title: 'Explora el código de REZICS',
        description: 'Encuentra el sitio web, los servicios, el cliente tipado y los ejemplos locales para agentes en el repositorio de REZICS.',
      },
    },
  ],
  strings,
} satisfies MiniSite<DevelopersStrings>;
