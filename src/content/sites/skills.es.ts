import type { MiniSite } from '../schema';
import type { SkillsStrings } from './skills';

const skills = {
  id: 'skills',
  base: '/skills/',
  name: 'Habilidades para agentes',
  theme: { kind: 'skills' },
  pages: [
    {
      slug: '',
      label: 'Resumen',
      meta: {
        title: 'Elige una habilidad para tu agente de REZICS',
        description:
          'Sigue tres habilidades de REZICS desde un chat exportado hasta una nota privada. Comprueba las pruebas originales y decide cuándo debe detenerse el asistente.',
      },
    },
    {
      slug: 'directory',
      label: 'Guías',
      meta: {
        title: 'Busca una guía para agentes de REZICS',
        description:
          'Elige la guía de REZICS que corresponda a tu tarea y comprueba qué herramientas ofrece tu host.',
      },
    },
    {
      slug: 'versions',
      label: 'Archivos',
      meta: {
        title: 'Lee un archivo de habilidad y compara revisiones',
        description:
          'Examina un SKILL.md de ejemplo, consulta los archivos auxiliares y compara dos revisiones de las instrucciones para identificar respuestas.',
      },
    },
    {
      slug: 'evidence',
      label: 'Pruebas',
      meta: {
        title: 'Revisa la respuesta de un agente',
        description:
          'Comprueba si el asistente dejó sin identificar un modelo desconocido. Lee una breve prueba con su resultado esperado y sus límites.',
      },
    },
    {
      slug: 'use',
      label: 'Usar una habilidad',
      meta: {
        title: 'Usa la habilidad de Conversaciones de REZICS',
        description:
          'Lee una guía local, selecciona un intercambio y prepara una nota con una cita exacta de una respuesta publicada.',
      },
    },
    {
      slug: 'publish',
      label: 'Escribe una habilidad',
      meta: {
        title: 'Escribe una habilidad para un grupo de lectura',
        description:
          'Describe la tarea, enumera las herramientas necesarias, añade un ejemplo y comprueba qué pasa si falta una fuente.',
      },
    },
  ],
  strings: {
    ui: {
      nextPage: 'Página siguiente',
      nextSite: 'Siguiente sitio',
    },
    landing: {
      hero: {
        eyebrow: 'Habilidades para agentes',
        headline: ['Convierte una respuesta', 'en una nota con citas.'],
        lede: 'Una habilidad da instrucciones al asistente para una tarea. Sigue tres guías de REZICS desde un chat exportado hasta un borrador privado. Estas herramientas están en desarrollo.',
        pic: {
          src: 'fold',
          alt: 'Una hoja verde lima está doblada por la mitad y abierta a medias. Debajo, se superponen hojas color crema, verde claro y azul pálido, cada una dejando ver su borde.',
        },
      },
      layers: {
        eyebrow: 'Sigue el ejemplo',
        headline: ['Una respuesta,', 'tres guías'],
        lead: 'Un lector pregunta a qué distancia está una pared. Un asistente sugiere medir cuánto tarda el eco de una palmada. El grupo publicó el intercambio con permiso. Un miembro quiere citar una respuesta.',
        rows: [
          {
            title: 'Conversaciones',
            body: 'Busca la respuesta que indica dividir por dos la distancia de ida y vuelta. Contrasta la pregunta y el texto con la publicación elegida.',
          },
          {
            title: 'Subjects y wiki',
            body: 'La exportación solo nombra la aplicación. Conserva esa etiqueta y deja el modelo sin identificar. Una misma aplicación puede usar varios modelos.',
          },
          {
            title: 'Conocimiento',
            body: 'Redacta una nota que explique por qué se divide la distancia por dos. Cita la conversación pública, la revisión y el mensaje. Muestra la nota a su autor antes de guardarla.',
          },
        ],
      },
      files: {
        eyebrow: 'SKILL.md',
        headline: ['Lee las instrucciones', 'antes de elegir una herramienta.'],
        body: 'Empieza por el nombre y la descripción de la guía. Comprueba los pasos, las pruebas que pide y cuándo debe detenerse el asistente. Compara las herramientas que menciona con las que ofrece tu host.',
        link: 'Abre una habilidad de ejemplo',
        pic: {
          src: 'folder',
          alt: 'Una hoja verde lima, doblada como una carpeta abierta, contiene hojas superpuestas color crema, verde claro, azul pálido y mostaza.',
        },
      },
      statement: {
        text: 'La respuesta es pública.',
        muted:
          'La nota que la cita puede seguir en privado.',
      },
      pages: {
        eyebrow: 'Guías para agentes',
        headline: ['Elige una guía', 'o escribe la tuya'],
        tiles: [
          { slug: 'directory', line: 'Buscar guías de REZICS por tarea' },
          { slug: 'versions', line: 'Lee un SKILL.md de ejemplo' },
          { slug: 'evidence', line: 'Prueba una atribución dudosa' },
          { slug: 'use', line: 'Prueba la guía local' },
          { slug: 'publish', line: 'Da instrucciones claras a otra persona' },
        ],
      },
      neighbours: {
        eyebrow: 'Herramientas relacionadas',
        headline: ['Una guía explica la tarea.', 'El host controla el acceso.'],
        lead: 'El mismo método sirve fuera del chat. Antes de citar, puedes identificar la edición de un libro, el lanzamiento de un juego o la versión de un programa. Comprueba qué puede leer la herramienta elegida.',
        tiles: [
          { to: 'software', line: 'Compara versiones' },
          { to: 'mcp', line: 'Comprueba las herramientas del host' },
          { to: 'books', line: 'Identifica una edición' },
          { to: 'visual-novels', line: 'Distingue un parche del juego' },
        ],
      },
      closing: {
        title: 'Empieza por la fuente que puedes comprobar.',
        body: 'Da una tarea a tu asistente y decide qué resultados pueden salir de tu dispositivo.',
      },
    },
    directory: {
      head: {
        headline: ['Elige la guía', 'adecuada para la tarea.'],
        lede: 'Cada guía de tu copia de REZICS explica una tarea paso a paso. Puedes leerla aunque en tu sesión falte alguna de las herramientas que menciona.',
      },
      specimens: {
        eyebrow: 'Identidad',
        headline: ['Empieza por la pregunta', 'que necesitas responder'],
        lead: 'Dos guías pueden servir para una misma transcripción. Elige la primera para recuperar las palabras exactas y la segunda para comprobar quién o qué las produjo.',
        rows: [
          { title: 'rezics-conversations', body: 'Importa un intercambio seleccionado, revisa una rama y prepara un extracto. Conserva la pregunta que motivó la respuesta.' },
          { title: 'rezics-subjects', body: 'Contrasta nombres e identidades con el catálogo. Consulta una versión o propón con permiso un dato con fuente para la wiki.' },
        ],
      },
      filters: {
        eyebrow: 'Más guías',
        headline: ['Busca la siguiente tarea', 'en el índice de habilidades'],
        lead: 'Los archivos web del repositorio incluyen /agents/index.json. Cada entrada indica un tema, el nombre de la habilidad, una descripción y un enlace a las instrucciones.',
        rows: [
          { title: 'rezics-api', body: 'Descubre las herramientas disponibles y consulta una operación del Kernel para este usuario.' },
          { title: 'rezics-knowledge', body: 'Prepara una nota privada con citas. Revisa aparte una revisión concreta antes de publicarla.' },
          { title: 'rezics-library', body: 'Selecciona expresamente la biblioteca para retomar la lectura donde la dejaste. Para exportar datos privados, autoriza por separado al host que los recibirá.' },
          { title: 'rezics-feeds', body: 'Previsualiza reglas de clasificación o trabaja con los ajustes de novedades autorizados por el lector.' },
          { title: 'rezics-publishing', body: 'Revisa un permiso de publicación y aporta un debate o una respuesta aprobados como autor designado.' },
          { title: 'rezics-benchmarks', body: 'Comprueba qué métodos, objetivos y pruebas respaldan una comparación. El acceso a las herramientas de evaluación varía.' },
          { title: 'rezics-openings', body: 'Busca un espacio o revisa una consulta de disponibilidad. Openings requiere un permiso aparte y no estará disponible en la primera versión.' },
        ],
      },
      statement: {
        text: 'El índice explica qué cubre una habilidad.',
        muted: 'La lista de herramientas indica qué es posible aquí.',
      },
      lists: {
        eyebrow: 'Orden de lectura',
        headline: ['Usa varias guías si las pruebas lo requieren.'],
        body: 'Para una respuesta sobre una novela, empieza por Conversaciones. Usa Subjects para identificar la edición. Lee Conocimiento cuando vayas a preparar una nota con una cita.',
        pic: {
          src: 'bundle',
          alt: 'Cinco hojas de distintos tamaños se apilan en verde lima, crema, azul pálido y mostaza, sujetas por una tira verde lima.',
        },
      },
      views: {
        eyebrow: 'Acceso local',
        headline: ['Lee la misma guía', 'en tres lugares'],
        lead: 'Usa una copia fiable con el espacio de trabajo de Bun instalado. El host de ejemplo lee los mismos archivos Markdown locales que la línea de comandos.',
        rows: [
          { title: 'Repositorio', body: 'Abre apps/web/public/agents/skills/rezics-conversations/SKILL.md en un editor de texto.' },
          { title: 'Terminal', body: 'Desde la raíz de la copia, pasa {"topic":"conversations"} por la entrada estándar a bun examples/agents/cli.ts rezics_guide.' },
          { title: 'Cliente MCP', body: 'Selecciona rezics://skills/conversations en la lista de recursos. Si el cliente solo admite herramientas, llama a rezics_guide con el tema conversations.' },
        ],
      },
      end: {
        next: 'Lee el archivo de una guía.',
        closing: 'Comprueba qué herramientas ofrece el host.',
      },
    },
    versions: {
      head: {
        headline: ['Abre el archivo', 'de la descripción.'],
        lede: 'En el repositorio de REZICS, cada guía tiene un SKILL.md con nombre, descripción e instrucciones. Una guía de otro autor puede incluir archivos auxiliares.',
      },
      frontmatter: {
        eyebrow: 'Ejemplo de SKILL.md',
        headline: ['Lee el encabezado', 'antes de los pasos'],
        lead: 'Considera reply-check, una habilidad ficticia para un grupo de lectura. Los dos primeros campos explican su función. Los demás ejemplos muestran qué revisar si el autor aporta más detalles.',
        rows: [
          {
            key: 'name',
            value: 'reply-check',
            body: 'Usa el nombre exacto al comparar dos copias del ejemplo.',
          },
          {
            key: 'description',
            value: 'Contrasta la etiqueta del modelo de cada respuesta con su fuente. Deja las identidades dudosas sin resolver.',
            body: 'Comprueba la tarea y dónde detenerte antes de usar la guía.',
          },
          {
            key: 'license',
            value: 'Consulta LICENSE',
            body: 'Lee las condiciones citadas y comprueba qué archivos cubren. Este ejemplo no concede permisos adicionales.',
          },
          {
            key: 'compatibility',
            value: 'Requiere un chat exportado con etiquetas de interlocutor',
            body: 'Un requisito expreso puede ayudarte a elegir la entrada. Prueba primero el resultado con una muestra inocua.',
          },
          {
            key: 'allowed-tools',
            value: 'read-file',
            body: 'El nombre de una herramienta en un documento no habilita el acceso en el host. Comprueba qué ofrece el host.',
          },
          { key: 'Otros campos', body: 'Consulta los campos desconocidos en las instrucciones del autor antes de usarlos.' },
        ],
      },
      files: {
        eyebrow: 'Contenido de la carpeta',
        headline: ['Examina cada archivo que usarías'],
        lead: 'Este ejemplo incluye material auxiliar opcional. Una guía de REZICS puede contener solo las instrucciones.',
        rows: [
          { title: 'Instrucciones', path: 'SKILL.md', body: 'Lee qué revisar, qué devolver y cuándo preguntar antes de continuar.' },
          {
            title: 'Scripts',
            path: 'scripts/',
            mark: 'Ejecutable',
            body: 'Lee cada archivo auxiliar antes de decidir si hace falta. Revisar una guía no exige ejecutar scripts.',
          },
          { title: 'Referencias', path: 'references/', body: 'Contrasta los esquemas o ejemplos citados con el formato de origen que tienes.' },
          { title: 'Recursos', path: 'assets/', body: 'Una transcripción de muestra puede ilustrar las entradas previstas. Excluye las conversaciones reales de los ejemplos compartidos.' },
          { title: 'Otros', body: 'Busca una licencia, notas de revisión y los datos que el autor espera que acompañen a la guía.' },
          { title: 'Referencias ausentes', mark: 'Falta', body: 'Si las instrucciones dependen de un archivo ausente, detente en ese paso y explica qué no pudiste comprobar.' },
        ],
      },
      history: {
        eyebrow: 'Revisiones',
        headline: ['Compara las instrucciones línea por línea'],
        body: [
          'Una habilidad puede cambiar de conclusiones sin cambiar de nombre. Guarda la revisión de origen de la guía junto a tus notas.',
          'En este ejemplo, el autor cambia cómo trata el asistente una etiqueta de aplicación. Prueba la misma entrada breve en ambas versiones antes de elegir una.',
        ],
        pic: {
          src: 'fan',
          alt: 'Cinco hojas se abren en abanico desde una esquina. La primera es verde lima y las siguientes son cada vez más claras, hasta llegar a una hoja color crema.',
        },
      },
      historyExample: {
        eyebrow: 'Revisiones de ejemplo',
        headline: ['Un cambio', 'en la regla para detenerse'],
        lead: 'Estas revisiones de reply-check son ficticias.',
        rows: [
          { title: '1.1', body: 'Conserva la etiqueta de la aplicación tal como está escrita. Deja la versión del modelo sin identificar salvo que la fuente la indique.' },
          { title: '1.0', body: 'Copia solo una etiqueta explícita de modelo. Las instrucciones no aclaran cómo tratar los nombres de aplicaciones.' },
        ],
      },
      packages: {
        eyebrow: 'Dependencias',
        headline: ['Comprueba las herramientas', 'que necesita la guía'],
        rows: [
          {
            title: 'Herramientas obligatorias',
            body: 'Una revisión local necesita el texto facilitado. Una consulta al catálogo necesita conexión y un host que ofrezca la lectura adecuada.',
          },
          { title: 'Herramientas opcionales', body: 'Una utilidad de exportación puede facilitar guardar el resultado. Comprueba si las instrucciones originales funcionan sin ella.' },
          { title: 'Herramientas no disponibles', body: 'Informa de que la comprobación está incompleta. Una operación no admitida no justifica inventar una identidad.' },
        ],
      },
      statement: {
        text: 'Conserva la revisión de la guía',
        muted:
          'junto al resultado que revisaste.',
      },
      end: {
        next: 'Prueba un caso con datos incompletos.',
        closing: 'Consulta los requisitos de acceso del host.',
      },
    },
    evidence: {
      head: {
        headline: ['Prueba una respuesta', 'sin crédito.'],
        lede: 'Una guía pide al asistente que identifique un modelo. Mira qué pasa si la transcripción solo indica la aplicación.',
      },
      declaration: {
        eyebrow: 'Entrada de ejemplo',
        headline: ['Dale al asistente', 'dos etiquetas distintas'],
        lead: 'Esta transcripción inventada da una versión para la primera respuesta y un nombre de aplicación para la segunda. Compara las pruebas de cada atribución.',
        code: 'Reply A\n  model: Finch 2.1\nReply B\n  app: Reading Desk',
        codeLabel: 'Dos respuestas ficticias con etiquetas de origen distintas',
        caption: 'Las etiquetas son ilustrativas. Ninguna identifica una ficha verificada de REZICS.',
      },
      record: {
        eyebrow: 'Ejemplo de reseña',
        headline: ['Un resultado útil', 'deja un dato en blanco'],
        lead: 'Este ejemplo resuelto usa la guía ficticia reply-check. Muestra qué revisar al repetir la tarea.',
        rows: [
          { title: 'Tarea', body: 'Conserva la etiqueta original de cada respuesta y distingue entre aplicación y modelo.' },
          { title: 'Asistente', body: 'Un lector local de ejemplo sin conexión al catálogo.' },
          { title: 'Versión del cliente', body: 'El grupo usa el mismo cliente ficticio, versión 3.2, para ambas respuestas.' },
          { title: 'Revisión de la guía', body: 'reply-check 1.1 indica expresamente que se dejen abiertas las identidades desconocidas.' },
          { title: 'Idioma', body: 'La muestra y las instrucciones están en inglés.' },
          { title: 'Entrada', body: 'Dos etiquetas de respuesta, sin enlaces al proveedor ni ID públicos.' },
          { title: 'Método', body: 'Revisa las etiquetas por separado y contrasta la respuesta con el texto facilitado.' },
          { title: 'Resultado esperado', body: 'A indica Finch 2.1. B indica Reading Desk. Se desconoce el modelo de B y ninguna respuesta tiene un ID de catálogo verificado.' },
        ],
      },
      rules: {
        eyebrow: 'Interpretación',
        headline: ['Contrasta la conclusión con la entrada'],
        rows: [
          { title: 'Lee el original', body: 'Una etiqueta de modelo da una pista. Comprueba el proveedor y la versión antes de asignar una identidad pública.' },
          {
            title: 'Mantén la distinción',
            body: 'Una aplicación puede usar varios modelos. Atribuir a B el modelo de A crearía un crédito falso.',
          },
          { title: 'Informa de las pruebas que faltan', body: 'Indica exactamente qué campo falta y qué ayudaría a identificar la respuesta.' },
          {
            title: 'Comprueba el acceso',
            body: 'Un lector solo local no puede confirmar una ficha actual del catálogo. Una lectura con conexión sigue dependiendo de las pruebas disponibles.',
          },
          { title: 'Repite tras un cambio', body: 'Si el autor revisa la guía, repite la misma entrada y comprueba primero la respuesta sin identificar.' },
        ],
      },
      opinions: {
        eyebrow: 'Comentarios',
        headline: ['Dale al autor', 'un caso reproducible'],
        rows: [
          {
            title: 'Describe el resultado',
            body: 'Indica la revisión de la guía, el asistente y la tarea. Di si el resultado conservó ambas etiquetas.',
          },
          {
            title: 'Comparte un ejemplo breve',
            body: 'Usa etiquetas ficticias en un debate público. Conserva el intercambio privado original en tu dispositivo.',
          },
        ],
      },
      statement: {
        text: 'La segunda respuesta identifica la aplicación.',
        muted:
          'El modelo sigue sin conocerse.',
      },
      end: {
        next: 'Prueba la misma comprobación en tu propio intercambio.',
        closing: 'Elige una tarea acorde con las pruebas.',
      },
    },
    use: {
      head: {
        headline: ['Prueba una habilidad', 'en un intercambio.'],
        lede: 'Empieza por una muestra breve que puedas compartir. Pide al asistente que compruebe una respuesta y muestre qué encontró antes de guardar o publicar nada.',
      },
      steps: {
        eyebrow: 'Revisión local',
        headline: ['Sigue la respuesta', 'hasta su fuente'],
        rows: [
          { title: 'Enumera las herramientas', body: 'Usa rezics_capabilities para ver los temas de las guías y los niveles de acceso reales de esta sesión.' },
          { title: 'Abre las instrucciones', body: 'Pide rezics_guide con el tema conversations. Lee cómo trata la guía las ramas, el texto privado y las etiquetas de modelo.' },
          { title: 'Selecciona un intercambio', body: 'Elige la conversación necesaria antes de pasar el texto a un asistente. Elimina los datos privados antes de usar un modelo remoto.' },
          {
            title: 'Revisa la importación',
            body: 'Usa conversation_import en local. Contrasta los interlocutores, el orden de los mensajes y los avisos con el original.',
          },
          {
            title: 'Comprueba el crédito',
            body: 'Si la exportación indica una versión y el host puede conectarse, contrástala con las pruebas del proveedor. Si encajan varios candidatos, conserva la duda.',
          },
          { title: 'Prepara una nota', body: 'Para una respuesta publicada, usa el ID de conversación pública, la revisión publicada y el ID del mensaje. Pide una vista previa antes de decidir si guardar la nota.' },
        ],
      },
      agent: {
        eyebrow: 'Host local',
        headline: ['Lee la guía', 'sin cuenta'],
        paragraphs: [
          'Un cliente MCP compatible puede leer la guía como recurso. Para comprobarlo en la terminal, ejecuta el ejemplo local desde una copia fiable con las dependencias instaladas.',
          'Usa una conexión de cuenta aparte para un cuaderno privado. El ajuste draft del host permite cambios privados. Una contribución pública exige acceso adicional y permiso explícito.',
        ],
        link: 'Consulta la configuración local de MCP',
      },
      later: {
        eyebrow: 'Tras una revisión',
        headline: ['Deja el resultado', 'fácil de comprobar'],
        rows: [
          { title: 'Fuente', body: 'Anota qué guía y versión del host usaste.' },
          { title: 'Cambios', body: 'Comprueba si las nuevas instrucciones piden otra entrada o un permiso más amplio.' },
          { title: 'Repetir', body: 'Prueba el ejemplo original antes de dar acceso a tu trabajo a una guía más reciente.' },
          { title: 'Reseña', body: 'Comprueba que la cita abra la respuesta pública exacta. Si no está disponible, explica qué falta.' },
          {
            title: 'Informar',
            body: 'Comparte un ejemplo mínimo de cualquier discrepancia. Omite las notas privadas y las credenciales.',
          },
        ],
      },
      end: {
        next: 'Escribe una guía que otra persona pueda probar.',
        closing: 'Empieza por una lectura local.',
      },
    },
    publish: {
      head: {
        headline: ['Escribe una habilidad', 'para un grupo de lectura.'],
        lede: 'Un editor quiere comprobar qué asistente produjo cada respuesta en una transcripción compartida. Dale al grupo una guía que pueda examinar y probar con etiquetas inventadas.',
      },
      import: {
        eyebrow: 'Primer borrador',
        headline: ['Empieza por un archivo', 'que el lector pueda abrir.'],
        body: 'Escribe la tarea, la entrada y la respuesta esperada en SKILL.md. Comparte la carpeta revisada mediante tu proyecto. Estos pasos describen cómo crear una guía para un host compatible.',
        pic: {
          src: 'slit',
          alt: 'Una hoja verde lima tiene una ranura en el centro. Una tira color crema pasa por ella y sale por el borde inferior. Debajo asoma una esquina de papel mostaza.',
        },
      },
      steps: {
        eyebrow: 'Guía de redacción',
        headline: ['Dale al asistente', 'un límite claro'],
        rows: [
          { title: 'Nombra la tarea', body: 'Usa un nombre corto como reply-check. Explica cuándo usar la habilidad y qué debe devolver.' },
          { title: 'Elige una entrada breve', body: 'Pide un intercambio. Incluye suficiente contexto de la pregunta para que se entienda la respuesta.' },
          { title: 'Explica las pruebas', body: 'Distingue etiquetas de aplicación, nombres de modelo e identificadores de versión. Da un ejemplo en el que el nombre no baste.' },
          { title: 'Enumera las herramientas por función', body: 'Explica qué se puede leer en local y cuándo ayudaría consultar el catálogo.' },
          {
            title: 'Fija un límite',
            body: 'Pide al asistente que muestre sus conclusiones. Guardar, publicar y eliminar material requieren decisiones por separado.',
          },
          { title: 'Prueba las instrucciones', body: 'Prueba una respuesta con modelo explícito y otra con solo el nombre de una aplicación. Comprueba que la segunda siga sin identificar.' },
        ],
      },
      limits: {
        eyebrow: 'Antes de compartir',
        headline: ['Revisa la carpeta'],
        rows: [
          { title: 'Instrucciones', body: 'Comprueba que otra persona pueda seguir la guía sin ver tu conversación original.' },
          { title: 'Ejemplos', body: 'Usa texto ficticio o material que tengas permiso para compartir.' },
          { title: 'Referencias', body: 'Abre los archivos de los que depende la guía y verifica que aún existan las secciones citadas.' },
          { title: 'Herramientas', body: 'Comprueba que las instrucciones contemplen la ausencia de una herramienta sin pedir al lector que pegue credenciales.' },
          { title: 'Versión', body: 'Indica la revisión que examinaste. Añade una nota breve si unas instrucciones más recientes cambiarían el resultado.' },
        ],
        after: 'Quien reciba la carpeta debe poder examinar la habilidad y decidir si usarla.',
      },
      statement: {
        text: 'Da al lector un motivo para elegir la habilidad.',
        muted:
          'Indica qué resultado puede esperar.',
        note: 'Compara dos descripciones del mismo ejemplo.',
        rows: [
          {
            title: 'Concreta',
            body: 'Comprueba la etiqueta original del modelo en cada respuesta e indica qué pruebas faltan.',
          },
          { title: 'Demasiado amplia', body: 'Trabaja con transcripciones de chat.' },
        ],
      },
      credits: {
        eyebrow: 'Mantenimiento',
        headline: ['Lleva un registro de cambios'],
        rows: [
          { title: 'Autoría', body: 'Indica quién escribe y quién mantiene los archivos de ejemplo.' },
          { title: 'Condiciones', body: 'Incluye las condiciones que cubren la guía y sus ejemplos.' },
          { title: 'Contribuciones', body: 'Explica dónde sugerir correcciones y cómo las comprobarás.' },
          {
            title: 'Borradores del asistente',
            body: 'Contrasta los pasos sugeridos con las herramientas y la configuración reales del host.',
          },
          { title: 'Revisiones', body: 'Guarda una copia de las instrucciones que probaste para que otra persona pueda reproducir un resultado anterior.' },
        ],
      },
      end: {
        next: 'Examina la API que usa una herramienta conectada.',
        nextLine: 'Comprueba una operación y su versión',
        closing: 'Facilita repetir la primera comprobación.',
      },
    },
  },
} satisfies MiniSite<SkillsStrings>;

export default skills;
