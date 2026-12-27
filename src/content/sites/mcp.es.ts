import type { MiniSite } from '../schema';
import type { McpStrings } from './mcp';

const strings: McpStrings = {
  next: { page: 'Página siguiente', site: 'Siguiente sitio' },

  pictures: {
    hero: 'Varias hojas ocres se conectan con una cuerda de papel que pasa por agujeros redondos. De ellas cuelgan también una hoja azul claro y otra verde pálido.',
    records: 'Una hoja ocre tiene varios agujeros en el borde, con pequeñas etiquetas en blanco atadas con una cuerda de papel. Un agujero queda vacío.',
    identity: 'Una hoja dividida en cuatro partes, ligeramente separadas: dos ocres, una verde azulado oscuro y otra azul claro.',
    versions: 'Cinco hojas del mismo tamaño forman una fila, de oscuro a claro. La última es blanca.',
    zone: 'Una hoja ocre doblada forma un pequeño biombo tridimensional, junto a varias hojas pequeñas.',
  },

  pageLines: {
    directory: 'Busca las herramientas de esta sesión',
    evidence: 'Lee un informe de tarea de ejemplo',
    versions: 'Compara dos configuraciones del host',
    community: 'Comparte un ejemplo reproducible',
    maintainers: 'Documenta un cambio de acceso',
  },

  landing: {
    hero: {
      label: 'Model Context Protocol',
      headline: 'Comprueba las herramientas del asistente.',
      lede: 'Un asistente local puede leer un chat exportado. Conéctalo a REZICS para comprobar quién creó el modelo. Mira qué herramientas ofrece cada configuración en desarrollo.',
    },
    record: {
      label: 'Compara el acceso',
      headline: 'De un chat local a la autoría de un modelo',
      body: 'Imagina dos respuestas a la misma pregunta. Tu exportación indica una versión del modelo para una y solo el nombre de la aplicación para la otra. Pide al asistente que compruebe ambas sin guardar nada.',
      fields: [
        { title: 'Lee la exportación', body: 'Usa conversation_import con un intercambio seleccionado. Conserva los nombres de los interlocutores y las etiquetas de modelo registradas. Una herramienta local aún puede enviar su resultado al modelo mediante el cliente.' },
        { title: 'Examina esta sesión', body: 'Llama a rezics_capabilities para ver las guías, herramientas y niveles de acceso que ofrece el host.' },
        { title: 'Consulta la versión', body: 'En un host conectado, usa subject_search y subject_inspect para contrastar la versión y el desarrollador registrados con el catálogo.' },
        { title: 'Deja un dato en blanco', body: 'Si la segunda respuesta solo indica la aplicación, conserva ese nombre y deja el modelo sin identificar.' },
        { title: 'Detente antes de guardar', body: 'Muestra los resultados al lector. Guardar una nota requiere un destino privado y acceso draft. Publicarla requiere aprobación aparte.' },
      ],
      link: 'Lee un ejemplo de informe de tarea',
    },
    statement: {
      text: 'Una misma aplicación puede usar varios modelos.',
      sub: 'Aquí solo una respuesta indica la versión.',
    },
    pages: {
      label: 'Guía de MCP',
      headline: 'Comprueba el host y luego el resultado',
    },
    neighbours: {
      label: 'Detrás de las herramientas',
      headline: 'Sigue la solicitud',
      body: 'El host decide qué herramientas ofrecer. Una guía describe cómo usarlas y el servicio conectado comprueba la solicitud.',
      tiles: [
        { kind: 'software', line: 'Compara versiones del cliente' },
        { kind: 'apis', line: 'Examina una operación del Kernel' },
        { kind: 'skills', line: 'Lee la guía de Conversaciones' },
      ],
      developers: { name: 'Desarrolladores', line: 'Configura el host local con Bun', href: '/developers/mcp-server/' },
    },
    closing: {
      title: 'Da al asistente solo el acceso que necesita.',
      body: 'Empieza por una tarea local y revisa el resultado antes de conectar un cuaderno o autorizar la publicación.',
    },
  },

  directory: {
    hero: {
      headline: 'Busca las herramientas de esta sesión.',
      lede: 'Dos personas pueden ejecutar el mismo código y ver herramientas distintas. Comprueba los ajustes del host y la sesión actual antes de atribuir una ausencia a un fallo de software.',
    },
    records: {
      label: 'Configuración',
      headline: 'Identifica qué inició tu cliente',
      body: 'El ejemplo de REZICS usa un proceso local. Puede ofrecer guías desde una copia de trabajo y conectarse a otra instalación cuando se configura para ello.',
      items: [
        { title: 'Fuente', body: 'Empieza por una copia de trabajo fiable de REZICS y sus dependencias del espacio de trabajo de Bun. Anota la revisión para que un colega pueda consultar el mismo código.' },
        { title: 'Comando', body: 'Usa bun con los argumentos ["examples/agents/cli.ts","mcp"] y la raíz de la copia como directorio de trabajo.' },
        { title: 'Conexión', body: 'Sin un origen del Kernel, el proceso puede trabajar en local. Quien lo gestione puede indicar REZICS_ORIGIN para habilitar lecturas con conexión.' },
        { title: 'Lista de herramientas', body: 'Pide al cliente que enumere las herramientas de esta sesión. Cada herramienta en la lista tiene un esquema de entrada. Una guía puede describir herramientas adicionales.' },
      ],
    },
    filters: {
      label: 'Exploración',
      headline: 'Elige el tipo de ayuda adecuado',
      body: 'Un cliente compatible puede leer instrucciones como recurso o pedirlas mediante una herramienta. Comprueba qué opción admite tu cliente.',
      rows: [
        { title: 'tools/list', body: 'Lee los nombres y esquemas de entrada que ofrece el host.' },
        { title: 'rezics_capabilities', body: 'Llama con un objeto vacío para ver los niveles de acceso y los temas de las guías.' },
        { title: 'resources/list', body: 'Busca los URI de guías disponibles y elige uno para resources/read.' },
        { title: 'rezics_guide', body: 'Si el cliente solo admite herramientas, usa el tema conversations para obtener la guía de importación de chats.' },
      ],
      caption: 'Una guía local se puede leer aunque el host omita las herramientas correspondientes. ',
      note: 'Vuelve a consultar la lista de herramientas antes de actuar.',
    },
    traversal: {
      label: 'Acceso',
      headline: 'Elige la conexión mínima útil',
      facts: [
        { title: 'Solo local', body: 'Prepara un extracto o lee la guía sin configurar una cuenta ni un servicio.' },
        { title: 'Lectura con conexión', body: 'Usa el origen del Kernel de la instalación para consultar un Subject público. Las lecturas privadas necesitan la cuenta elegida y su token en el host.' },
        { title: 'Cambios', body: 'Habilita el acceso draft o publish solo cuando la tarea lo requiera. Revisa el destino y el cambio exacto antes de enviar nada.' },
      ],
    },
    parts: {
      label: 'Notas del proyecto',
      headline: 'Deja un registro que otra persona pueda seguir',
      body: 'Al comparar dos informes sobre un servidor, empieza por estas preguntas. Ayudan a distinguir un proyecto distinto de otra configuración del mismo código.',
      notes: {
        identity: 'Confirma el repositorio de origen y el comando del host.',
        editions: 'Compara las revisiones exactas de cada ejecución.',
        specs: 'Lee el esquema de entrada de la herramienta en prueba.',
        credits: 'Identifica quién mantiene el host y quién configuró esta sesión.',
        ratings: 'Comprueba qué intentaba conseguir quien hizo la revisión.',
        discussion: 'Busca el informe original y las correcciones posteriores.',
        lists: 'Guarda juntos el cliente, el host y la guía en las notas del proyecto.',
        follow: 'Vuelve a consultar las notas de versión de quien mantiene el proyecto cuando cambie una herramienta.',
      },
    },
    statement: {
      text: 'La guía puede mencionar una herramienta útil.',
      sub: 'La sesión te indica si puedes llamarla.',
      note: 'Un host puede limitar la lista por temas. El servicio conectado también puede denegar el acceso a una ficha concreta.',
    },
    next: 'Lee un informe de ejemplo de una sesión local.',
    closing: 'Comprueba qué ofrece tu sesión.',
  },

  evidence: {
    hero: {
      headline: 'Describe la tarea que funcionó.',
      lede: 'Un asistente importó dos respuestas y conservó las etiquetas de los interlocutores. ¿Qué podría concluir con certeza otra persona de ese resultado?',
    },
    specimen: {
      label: 'Informe ilustrativo',
      headline: 'Un intercambio leído en local',
      fields: {
        server: { label: 'Servidor', value: 'Host de ejemplo de REZICS', note: 'La prueba se hizo con una copia local y las herramientas de Conversaciones habilitadas.' },
        client: { label: 'Cliente', value: 'Editor de ejemplo 3.2', note: 'Este cliente ficticio se comunicó por la entrada y salida estándar.' },
        task: { label: 'Tarea', value: 'Importar un chat con dos respuestas', note: 'La prueba usó una muestra breve con dos etiquetas de interlocutor.' },
        language: { label: 'Idioma', value: 'Inglés', note: 'La prueba solo cubrió las etiquetas de esta muestra.' },
        result: { label: 'Resultado', value: 'Importado', note: 'El lector pudo distinguir las dos respuestas.' },
        date: { label: 'Fecha', value: '2026/10/12', note: 'Una versión posterior requiere otra comprobación.' },
        submitter: { label: 'Responsable de la prueba', value: 'Un miembro del club de lectura', note: 'El miembro contrastó el orden de los mensajes importados con la muestra.' },
        review: { label: 'Revisión', value: 'Solo local', note: 'Se detuvo antes de guardar nada.' },
      },
      caption: 'Informe de prueba ficticio. La fecha y el cliente ilustran una configuración. No garantiza la compatibilidad.',
    },
    compare: {
      label: 'Alcance',
      headline: 'Distingue lo ocurrido de lo que queda por saber',
      says: {
        heading: 'Observado en este ejemplo',
        items: [
          'El cliente inició el host local.',
          'La sesión ofreció conversation_import.',
          'La importación conservó ambas etiquetas de interlocutor.',
          'El lector contrastó el orden con la muestra.',
        ],
      },
      not: {
        heading: 'Aún se desconoce',
        items: [
          'Si funcionaría otro formato de exportación.',
          'Qué modelo generó cada respuesta.',
          'Si un servicio conectado aceptaría un borrador.',
          'Cómo mostraría el resultado un segundo cliente.',
        ],
      },
    },
    states: {
      label: 'Resultados',
      headline: 'Interpreta un segundo informe',
      body: 'Otra persona puede obtener una respuesta distinta. Mantén visibles ambas configuraciones mientras comparas las pruebas.',
      names: { ok: 'Completado', fail: 'No se completó', disputed: 'En disputa', none: 'Sin probar' },
      items: {
        ok: 'Quien hizo la prueba vio a los interlocutores previstos en el orden correcto.',
        fail: 'La misma comprobación devolvió un error u otro resultado. Conserva los pasos originales para repetirla.',
        disputed: 'Dos relatos discrepan. Compara la exportación, el cliente, la revisión del host y las herramientas antes de sacar conclusiones.',
        none: 'Nadie aportó un resultado para esta configuración. Una afirmación de una guía no suple ese dato.',
      },
    },
    statement: {
      text: 'Importar un chat conserva lo que dice.',
      sub: 'Atribuir una respuesta exige más pruebas.',
    },
    layers: {
      label: 'Fuentes',
      headline: 'Sigue cada afirmación hasta la fuente adecuada',
      chapters: [
        { title: 'Guía', body: 'La habilidad de Conversaciones describe las entradas admitidas y cómo revisar una importación.' },
        { title: 'Lista de herramientas', body: 'El cliente muestra si este host ofrece la herramienta de importación.' },
        { title: 'Resultado', body: 'La conversación, los interlocutores y los avisos devueltos muestran qué leyó la herramienta de la muestra.' },
        { title: 'Reseña', body: 'Compara el texto recibido con el original antes de fiarte de una etiqueta de interlocutor o modelo.' },
      ],
    },
    client: {
      label: 'Repite la comprobación',
      headline: 'Empieza con una muestra pequeña',
      body: [
        'Elige el mismo cliente y revisión del host. Usa un intercambio breve que puedas compartir y elimina los datos personales antes de recurrir a un modelo remoto.',
        'Si el resultado difiere, anota qué paso cambió y qué entrada produjo ese resultado. Excluye credenciales y transcripciones privadas de cualquier informe.',
      ],
    },
    next: 'Mira qué cambia cuando se conecta el host.',
    closing: 'Conserva la fuente junto a tu conclusión.',
  },

  versions: {
    hero: {
      headline: 'Compara dos listas de herramientas.',
      lede: 'Si falta una herramienta, quizá el cliente haya iniciado otra versión. También puede que alguien haya cambiado el acceso del host. Prueba un cambio cada vez.',
    },
    start: {
      label: 'Configuración',
      headline: 'Mantén fija la versión del software',
      body: 'Inicia dos veces la misma copia de REZICS. Deja el primer host en local. Da al segundo un origen del Kernel y acceso de lectura, sin cuenta. Conserva los temas predeterminados en ambas sesiones.',
      note: 'La comparación siguiente muestra algunos nombres de herramientas del ejemplo de desarrollo. No hace solicitudes de red.',
    },
    diff: {
      label: 'Herramientas',
      headline: 'Qué cambia al conectar',
      body: 'Ambos hosts pueden importar un chat local. Solo el conectado ofrece la consulta de Subject públicos.',
      columns: ['Herramienta', 'Local', 'Conectado'],
      rows: [
        { tool: 'rezics_guide', before: 'Sí', after: 'En la lista' },
        { tool: 'conversation_import', before: 'Sí', after: 'En la lista' },
        { tool: 'subject_search', before: 'Ausente', after: 'En la lista' },
        { tool: 'subject_inspect', before: 'Ausente', after: 'En la lista' },
        { tool: 'knowledge_create', before: 'Ausente', after: 'Ausente' },
      ],
      consequence: 'Ninguna configuración puede guardar una nota privada. Eso requiere una cuenta conectada y un permiso aparte para cambiar borradores.',
      caption: 'Selección de herramientas del ejemplo de REZICS. Ambos hosts usan la misma copia, los temas predeterminados y ninguna cuenta. Solo el segundo tiene conexión al Kernel.',
    },
    ledger: {
      label: 'Revisiones',
      headline: 'Ahora compara dos versiones del software',
      body: 'Vuelve a usar la misma configuración en ambos lados. Si las herramientas difieren, revisa estos detalles antes de cambiar tu forma de trabajar.',
      rows: [
        { title: 'Copia de trabajo', body: 'Anota el repositorio de origen y la revisión exacta instalada en cada equipo.' },
        { title: 'Cliente', body: 'Anota la aplicación, la compilación y el directorio de trabajo elegido.' },
        { title: 'Ajustes del host', body: 'Registra los temas y el nivel de acceso. Excluye datos de cuenta, orígenes privados y tokens de los informes compartidos.' },
        { title: 'Transporte', body: 'El host de ejemplo usa JSON-RPC por la entrada y salida estándar. Confirma que el cliente pueda iniciarlo.' },
        { title: 'Guía', body: 'Comprueba si las instrucciones proceden de la misma copia de trabajo que la herramienta en ejecución.' },
        { title: 'Esquema de entrada', body: 'Vuelve a leer los campos obligatorios. Una herramienta puede conservar el nombre y cambiar la entrada que admite.' },
      ],
    },
    follow: {
      label: 'Nueva prueba',
      headline: 'Repite una tarea',
      body: 'Usa una transcripción ficticia breve y guarda un registro de lo que devolvió cada versión.',
      levels: [
        { title: 'Importación', body: 'Compara el número de mensajes, su orden y los avisos.' },
        { title: 'Selección', body: 'Comprueba qué respuestas conserva el extracto elegido y cómo las identifica el resultado.' },
        { title: 'Atribución', body: 'Busca las etiquetas originales de los modelos. Indica las identidades sin resolver sin hacer suposiciones.' },
        { title: 'Exportación', body: 'Abre el archivo local resultante y comprueba si contiene el texto que querías conservar.' },
      ],
      channels: 'Una exportación local correcta no indica si tienes permiso para subir un borrador.',
    },
    statement: {
      text: 'Mantén fijo el acceso al comparar versiones.',
      sub: 'Mantén fija la versión al comparar accesos.',
      note: 'Incluye ambos datos en el informe para que otra persona pueda repetir la comprobación.',
    },
    next: 'Comparte un caso que otra persona pueda repetir.',
    closing: 'Lee la configuración del agente antes de cambiar el acceso.',
  },

  community: {
    hero: {
      headline: 'Comparte el ejemplo útil más pequeño.',
      lede: 'Dos grupos de lectura discrepan sobre una importación de chat. Uno pegó una conversación y el otro usó un archivo exportado. Un breve ejemplo público puede explicar la diferencia.',
    },
    score: {
      label: 'Reseña',
      headline: 'Explica qué probó tu grupo',
      items: [
        { title: 'Pregunta', body: '¿Podría un miembro nuevo mantener separadas dos respuestas alternativas?' },
        { title: 'Entrada', body: 'Indica el formato y describe la estructura de los mensajes. Deja los chats privados fuera de la publicación.' },
        { title: 'Versiones', body: 'Anota la versión del cliente y la revisión exacta del host. Incluye el nombre de la herramienta y el nivel de acceso.' },
        { title: 'Resultado', body: 'Describe qué esperaba el grupo y qué apareció en su lugar. Incluye los avisos si no contienen datos privados.' },
        { title: 'Público', body: 'Indica a qué lectores les importa la diferencia. Una persona que archiva puede necesitar detalles que un lector ocasional pasaría por alto.' },
      ],
      note: 'Ejemplo de pregunta para una reseña en grupo.',
    },
    discussion: {
      label: 'Debate',
      headline: 'Permite reproducir la discrepancia',
      body: 'Publica un intercambio breve inventado con la misma estructura de mensajes. Invita a alguien que use el otro cliente a repetir la comprobación y describir el resultado.',
      agents: 'Un bot con cuenta propia tiene un operador identificado y permisos propios. Quien usa un asistente en una sesión sigue decidiendo qué compartir.',
    },
    list: {
      label: 'Lista del proyecto',
      headline: 'Reúne las herramientas',
      body: 'En una guía de lectura, indica la finalidad de cada componente para que un miembro nuevo pueda localizar el posible origen de una diferencia.',
      title: 'Revisión de un intercambio breve',
      items: [
        { kind: 'mcp', name: 'Host de REZICS', note: 'Ejecuta la importación local.' },
        { kind: 'skills', name: 'Guía de Conversaciones', note: 'Explica cómo seleccionar una respuesta.' },
        { kind: 'apis', name: 'API del Kernel', note: 'Puede ofrecer fichas públicas de modelos cuando está conectada.' },
        { kind: 'software', name: 'Editor', note: 'Muestra el texto importado a quien lo revisa.' },
      ],
      caption: 'Ejemplo de lista de proyecto para un grupo de lectura.',
    },
    zone: {
      label: 'Sitio',
      headline: 'Escribe una breve guía de bienvenida',
      body: 'Un club puede explicar su configuración en una Zone y enlazar a un Realm para debatir. El Realm controla quién puede unirse o responder.',
      routes: 'Empieza con una página de bienvenida, el intercambio de ejemplo y una página de diferencias conocidas entre clientes.',
    },
    next: 'Escribe la guía de configuración de tu host.',
    closing: 'Comprueba el acceso de cada resultado comunicado.',
  },

  maintainers: {
    hero: {
      headline: 'Explica qué ofrece tu servidor.',
      lede: 'Quien acaba de llegar debería poder iniciar el host, encontrar un ejemplo inocuo y entender qué cambiaría al conectar una cuenta.',
    },
    steps: {
      label: 'Guía de configuración',
      headline: 'Escribe los cuatro primeros pasos',
      items: [
        { title: 'Indica la fuente', body: 'Identifica el repositorio, la versión compatible y el directorio de trabajo. Menciona qué dependencias deben estar ya instaladas.' },
        { title: 'Muestra una lectura local', body: 'Da un ejemplo sin cuenta. En el host de REZICS se puede empezar por enumerar las guías locales.' },
        { title: 'Describe la conexión', body: 'Explica qué permite un origen de servicio y qué tareas exigen cuenta. Mantén la configuración privada en el host.' },
        { title: 'Indica dónde parar', body: 'Explica cómo comprobar un resultado y terminar sin guardar, publicar ni descartar nada.' },
      ],
    },
    rules: {
      label: 'Reseña',
      headline: 'Delimita lo que demuestran las pruebas',
      can: {
        heading: 'Incluye',
        items: ['Una entrada ficticia breve con el resultado esperado.', 'El cliente, la revisión del host y los ajustes de temas que probaste.', 'Una nota sobre las dudas pendientes.'],
      },
      cannot: {
        heading: 'Omite',
        items: ['Credenciales y material de origen privado.', 'Afirmaciones de compatibilidad con clientes sin probar.', 'Instrucciones que equiparen la presencia de una herramienta con el permiso para publicar.'],
      },
    },
    licence: {
      label: 'Licencias',
      headline: 'Asocia las condiciones a los archivos correctos',
      body: 'Un host puede incluir guías y depender de código que se mantiene aparte. Identifica las condiciones de los componentes que distribuyes.',
      rows: [
        { title: 'Licencia', body: 'Enlaza las condiciones originales y su versión.' },
        { title: 'Distribuidora', body: 'Identifica quién aportó el archivo o la declaración.' },
        { title: 'Fecha', body: 'Anota la versión o fecha que comprobaste.' },
        { title: 'Alcance', body: 'Enumera los archivos y versiones que cubre la declaración.' },
        { title: 'Pruebas', body: 'Permite rastrear el registro hasta la versión y su fuente.' },
      ],
    },
    agent: {
      text: 'Un asistente puede ayudar a reproducir un informe.',
      sub: 'Tú decides qué sale del equipo.',
      note: 'Revisa el ejemplo exacto y el destino público. Una herramienta local puede devolver texto que llegue a ver un modelo remoto.',
      link: 'Configura el host de REZICS',
      href: '/developers/mcp-server/',
    },
    next: {
      headline: 'Revisa la guía que leerá el asistente a continuación.',
      lines: {
        skills: 'Examina una habilidad y sus instrucciones',
        apis: 'Busca el contrato instalado',
        software: 'Compara versiones del cliente',
      },
    },
    closing: 'Deja que un lector nuevo empiece por una tarea local.',
  },
};

export default {
  id: 'mcp',
  base: '/mcp/',
  name: 'MCP',
  theme: { kind: 'mcp' },
  next: 'skills',
  pages: [
    {
      slug: '',
      label: 'Inicio',
      meta: {
        title: 'Comprueba qué puede hacer una sesión MCP de REZICS',
        description:
          'Descubre cómo puede revisar una conversación el host local de Model Context Protocol y qué cambia cuando se conecta al catálogo.',
      },
    },
    {
      slug: 'directory',
      label: 'Configuración',
      meta: {
        title: 'Busca las herramientas de una sesión MCP local',
        description:
          'Inicia el host de ejemplo de REZICS, consulta las herramientas disponibles y lee una guía antes de decidir si necesitas conexión.',
      },
    },
    {
      slug: 'evidence',
      label: 'Pruebas',
      meta: {
        title: 'Lee un ejemplo de informe de tarea MCP',
        description:
          'Comprueba el cliente, la entrada y el resultado de una importación local ficticia. Distingue la lectura correcta de la identidad del modelo aún sin resolver.',
      },
    },
    {
      slug: 'versions',
      label: 'Versión',
      meta: {
        title: 'Compara herramientas MCP por acceso y revisión',
        description:
          'Compara listas de herramientas locales y conectadas en la misma copia de REZICS. Aprende a aislar un cambio de configuración o versión.',
      },
    },
    {
      slug: 'community',
      label: 'Comunidad',
      meta: {
        title: 'Comenta un resultado de MCP',
        description:
          'Comparte un ejemplo breve que otro grupo de lectura pueda repetir sin acceder a una transcripción privada.',
      },
    },
    {
      slug: 'maintainers',
      label: 'Responsables',
      meta: {
        title: 'Documenta un servidor MCP',
        description:
          'Explica la configuración, los niveles de acceso y las licencias con un ejemplo reproducible que un usuario nuevo pueda probar en local.',
      },
    },
  ],
  strings,
} satisfies MiniSite<McpStrings>;
