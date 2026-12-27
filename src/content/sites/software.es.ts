import type { MiniSite } from '../schema';
import type { SoftwareStrings } from './software';

const site = {
  id: 'software',
  base: '/software/',
  name: 'Software',
  theme: { kind: 'software' },
  next: 'visual-novels',
  pages: [
    {
      slug: '',
      label: 'Resumen',
      meta: {
        title: 'Compara versiones de software',
        description:
          'Contrasta una versión con tus dispositivos, consulta las pruebas de una función y distingue una aplicación de la copia que tienes en el equipo.',
      },
    },
    {
      slug: 'catalogue',
      label: 'Ediciones',
      meta: {
        title: 'Elige la versión de software adecuada',
        description:
          'Compara notas de versión, fechas y plataformas de cinco versiones ficticias de un editor. Descubre qué datos corresponden a la aplicación.',
      },
    },
    {
      slug: 'compatibility',
      label: 'Compatibilidad',
      meta: {
        title: 'Comprueba la compatibilidad en tu dispositivo',
        description:
          'Consulta un ejemplo resuelto y descubre por qué una prueba satisfactoria en beta puede dejar sin confirmar una versión estable.',
      },
    },
    {
      slug: 'reviews',
      label: 'Valoraciones',
      meta: {
        title: 'Escribe una reseña que indique la versión del software',
        description:
          'Describe una tarea de publicación, la versión probada, su entorno y la parte que otra persona puede reproducir.',
      },
    },
    {
      slug: 'updates',
      label: 'Cambios',
      meta: {
        title: 'Lee las notas de versión antes de actualizar',
        description:
          'Sigue los cambios entre el editor instalado y la actualización propuesta. Comprueba si falta algún complemento antes de cambiar.',
      },
    },
    {
      slug: 'publishing',
      label: 'Paquetes',
      meta: {
        title: 'Planifica la actualización de un paquete',
        description:
          'Comprueba dependencias y pruebas de licencia, conserva la selección en una instantánea del proyecto y compara la siguiente versión.',
      },
    },
    {
      slug: 'connections',
      label: 'Conexiones',
      meta: {
        title: 'Sigue las dependencias del software',
        description:
          'Sigue un paquete de traducción hasta la versión que necesita y distingue el contenido incluido, el software obligatorio y las herramientas opcionales.',
      },
    },
  ],
  strings: {
    common: { nextPage: 'Página siguiente', nextSite: 'Siguiente sitio', sample: 'Proofroom es ficticio. Selecciona cada sistema para comparar las mismas tres versiones. Las fechas indican cuándo se abrió un capítulo de muestra en una prueba.', go: 'Compara versiones' },
    pictures: {
      hero: { name: 'hero', alt: 'Hojas azul petróleo se superponen en abanico, desplazadas una tras otra. La hoja superior es celeste.' },
      versions: { name: 'versions', alt: 'Tres sobres azul petróleo alineados, cada uno atado con una tira azul grisácea.' },
      holes: { name: 'holes', alt: 'Una hoja azul petróleo tiene filas regulares de agujeros redondos, algunos sin perforar.' },
      slit: { name: 'slit', alt: 'Una hoja azul petróleo atraviesa una ranura en un papel azul grisáceo.' },
      tabs: { name: 'tabs', alt: 'Una hoja azul petróleo une, con dos tiras de papel, una hoja mostaza y otra verde claro.' },
    },
    states: { compatible: 'Compatible', incompatible: 'Incompatible', unknown: 'Desconocido', stale: 'Desactualizado', unavailable: 'No disponible' },
    channels: { stable: 'Versión estable', beta: 'Versión beta' },
    sample: {
      program: 'Proofroom',
      releases: [
        { version: '4.1', channel: 'beta', date: '2026-10-06', platforms: 'Sistemas A, B y C', note: 'Añade una vista dividida para contrastar una traducción con el original.' },
        { version: '4.0', channel: 'stable', date: '2026-08-25', platforms: 'Sistemas A, B y C', note: 'Añade espacios de trabajo por proyecto y deja de admitir el formato anterior de complementos de anotación.' },
        { version: '3.2', channel: 'stable', date: '2026-03-17', platforms: 'Sistemas A, B y C', note: 'Añade una edición móvil y mejora la búsqueda en capítulos largos.' },
        { version: '3.1', channel: 'stable', date: '2025-11-04', platforms: 'Sistemas A y B' },
        { version: '3.0', channel: 'stable', date: '2025-06-10', platforms: 'Sistemas A y B' },
      ],
      environments: [
        { name: 'Sistema A · 64 bits', short: 'A 64 bits' },
        { name: 'Sistema A · 32 bits', short: 'A 32 bits' },
        { name: 'Sistema B · 64 bits', short: 'B 64 bits' },
        { name: 'Sistema C, móvil', short: 'C móvil' },
      ],
      // Columns follow `releases` (4.1, 4.0, 3.2, 3.1, 3.0).
      cells: [
        [['unknown'], ['compatible', '2026-08-29'], ['compatible', '2026-03-20'], ['compatible', '2025-11-09'], ['compatible', '2025-06-14']],
        [['unavailable'], ['unavailable'], ['incompatible', '2026-03-22'], ['compatible', '2025-11-10'], ['stale', '2025-06-15']],
        [['compatible', '2026-10-09'], ['unknown'], ['compatible', '2026-03-20'], ['compatible', '2025-11-12'], ['unknown']],
        [['unknown'], ['compatible', '2026-09-02'], ['stale', '2026-03-25'], ['unavailable'], ['unavailable']],
      ],
    },

    landing: {
      hero: {
        label: 'Software',
        headline: 'Elige una versión para tu proyecto.',
        lede: 'Tu equipo de traducción necesita un editor estable para los sistemas A y B de 64 bits. Solo una de las tres últimas versiones tiene resultados de pruebas en ambos. Explora una comparación de software en desarrollo.',
      },
      pages: {
        label: 'Guía de versiones',
        headline: 'Comprueba qué cambiaría al actualizar',
        lines: {
          catalogue: 'Elige la aplicación o una versión concreta',
          compatibility: 'Lee los resultados con fecha de prueba',
          reviews: 'Describe una tarea que probaste',
          updates: 'Consulta qué cambia después de 3.2',
          publishing: 'Revisa un plan de dependencias',
          connections: 'Sigue un paquete hasta el software que necesita',
        },
      },
      compatibility: {
        label: 'Compatibilidad',
        headline: 'Una prueba solo resuelve una parte de la duda',
        lead: 'De estas tres versiones, solo 3.2 es estable y pasó la prueba en ambos sistemas de 64 bits. El equipo puede seguir usándola mientras alguien prueba 4.0 en el sistema B. El complemento de anotación aún requiere una prueba propia.',
        link: 'Lee los registros de pruebas',
      },
      statement: {
        text: 'La falta de un resultado deja una duda pendiente.',
        sub: 'Hace falta otra prueba para resolverla.',
      },
      program: {
        label: 'Comparar entradas',
        headline: 'Revisa las pruebas en paralelo',
        items: [
          { title: 'Empieza con dos entradas', body: 'En Comparar, escribe un nombre o pega un enlace público o ID de entrada a cada lado. Comprueba el editor y la versión antes de elegir el par.' },
          { title: 'Elige el nivel adecuado', body: 'Compara aplicaciones para ver licencias y servicios. Elige versiones exactas para consultar números de versión, componentes y notas de versión.' },
          { title: 'Fija los requisitos', body: 'Elige Comparar valores para un campo de interés o selecciona un valor necesario. Deja los campos ajenos en Omitir.' },
          { title: 'Lee la fuente', body: 'Elige Mostrar fuentes y después Por qué este valor. Una ficha de tienda puede indicar la plataforma. Busca la función en la documentación de la versión exacta.' },
          { title: 'Comparte la pregunta', body: 'Copiar enlace conserva el orden, la vista y los requisitos. Cada visita consulta las fichas públicas actuales, así que un colega podría ver una respuesta más reciente.' },
          { title: 'Conserva lo que leíste', body: 'Exporta el texto para conservar los valores revisados. Un enlace a una fuente en ese archivo aún puede cambiar o dejar de funcionar.' },
        ],
      },
      neighbours: {
        label: 'Herramientas conectadas',
        headline: 'Sigue una dependencia en ambos sentidos',
        lead: 'Empieza por una extensión y comprueba qué programa necesita. Empieza por el programa para averiguar qué extensiones podrían dejar de funcionar al actualizar.',
        link: 'Sigue las dependencias',
        tiles: [
          { kind: 'games', line: 'Busca un mod para una edición del juego' },
          { kind: 'mcp', line: 'Comprueba las herramientas de un asistente' },
          { kind: 'skills', line: 'Lee una guía de tareas' },
          { kind: 'apis', line: 'Compara versiones de API' },
        ],
      },
      closing: 'Lleva la comparación a tu proyecto.',
    },

    catalogue: {
      hero: {
        headline: 'Elige una versión por su contenido.',
        lede: 'Un equipo de traducción necesita su complemento de anotación y acceso móvil. El número de versión por sí solo no indica si dispone de ambos.',
      },
      releases: {
        label: 'Historial de versiones',
        headline: 'Cinco versiones de un editor',
        lead: 'El editor ficticio Proofroom añadió soporte móvil en 3.2. La versión 4.0 tiene un espacio de trabajo más reciente, pero dejó de admitir el formato del complemento del equipo. Lee una fila entera antes de combinar datos.',
      },
      list: {
        caption: 'Proofroom es ficticio. La tabla indica las plataformas citadas en cada anuncio de lanzamiento.',
        columns: ['Versión', 'Canal', 'Fecha', 'Plataformas'],
        points: [
          { title: 'Canal', body: 'El equipo necesita una versión estable. La beta 4.1 puede mostrar una función que aún falta en una compilación estable.' },
          { title: 'Versión', body: 'El equipo usaba 3.2. Empieza por sus notas de cambios y avanza, incluidos los cambios que retiraron compatibilidad.' },
          { title: 'Plataforma', body: 'El sistema A aparece en todas las filas. Comprueba la arquitectura del procesador y la tarea probada antes de elegir una compilación concreta.' },
        ],
      },
      statement: {
        text: 'El editor indica una plataforma.',
        sub: 'El equipo aún debe probar su complemento.',
      },
      identity: {
        label: 'Identidad',
        headline: 'Decide qué entrada abrir',
        rows: [
          { title: 'Aplicación', body: 'Empieza en Proofroom para consultar el nombre, el desarrollador y la licencia del proyecto. Un nombre parecido en otro registro necesita sus propias pruebas.' },
          {
            title: 'Edición',
            body: 'Abre 3.2 para consultar la primera edición móvil y sus archivos disponibles. Otra compilación puede incluir componentes distintos.',
          },
          { title: 'Copia personal', body: 'Usa Biblioteca para recordar qué versión tienes o quieres. Una entrada guardada no indica qué archivos hay instalados hoy.' },
          { title: 'Instalación', body: 'Para el software compatible, Launcher gestiona la instalación en este equipo. Dos carpetas de trabajo pueden apuntar a la misma entrada del catálogo.' },
        ],
      },
      browse: {
        label: 'Requisitos',
        headline: 'Comprueba el par en Comparar',
        lead: 'Usa enlaces exactos a las versiones 3.2 y 4.0. Elige Requisitos y selecciona los campos que podrían afectar al trabajo del equipo.',
        points: [
          { title: 'Compara componentes', body: 'Revisa en paralelo las listas de componentes y las etiquetas de versión. Si un complemento se distribuye aparte, consulta sus propios requisitos.' },
          { title: 'Lee ambas notas', body: 'Usa Ambas entradas para ver los datos comunes. Elige Valores distintos para centrarte en los cambios. Un campo visible en un lado puede faltar en la otra ficha.' },
          { title: 'Confirma la decisión', body: 'Lee las notas de versión que respaldan cada afirmación. Prueba el complemento aparte antes de trasladar el trabajo del equipo.' },
        ],
      },
      closing: 'Busca pruebas para la versión exacta.',
    },

    compatibility: {
      hero: {
        headline: 'Comprueba el sistema que usas.',
        lede: 'Una página de versión indica el sistema A. Un colega dice que pudo iniciar la aplicación. Antes de fiarte, comprueba si probó la misma compilación en el mismo procesador.',
      },
      anatomy: {
        label: 'Una prueba',
        headline: 'Describe un resultado reproducible',
        lead: 'En este ejemplo, alguien inicia el editor ficticio Proofroom y abre un capítulo de muestra en el sistema A. Todos los resultados siguientes se limitan a esa tarea.',
        rows: [
          { title: 'Tarea', body: 'Abre el capítulo facilitado y comprueba que el primer párrafo aparezca en el editor.' },
          { title: 'Método', body: 'Empieza con un perfil limpio. Abre el mismo documento y anota cualquier aviso antes de volver a intentarlo.' },
          { title: 'Entorno', body: 'Registra la versión del sistema, el procesador y los ajustes pertinentes. Un éxito en 64 bits deja sin probar la compilación de 32 bits.' },
          { title: 'Archivo', body: 'Anota la versión y la procedencia del instalador. Si hay una suma de comprobación, otra persona puede verificar los bytes usados.' },
          { title: 'Fecha', body: 'Una actualización del sistema operativo puede cambiar el resultado. Incluye la fecha de prueba junto a la de lanzamiento.' },
          { title: 'Límite', body: 'Quien hizo la prueba nunca abrió el complemento de anotación. Pruébalo aparte antes de asegurar que funciona.' },
        ],
      },
      states: {
        label: 'Registro de pruebas',
        headline: 'Interpreta los huecos de la tabla',
        lead: 'Empieza por la fila del sistema B. La versión más reciente tiene un resultado positivo. La estable de al lado no tiene resultado en este ejemplo.',
        body: {
          compatible: 'El editor abrió el capítulo de muestra en ese entorno en la fecha indicada.',
          incompatible: 'Se pudo reproducir un fallo con esta versión y configuración.',
          unknown: 'El ejemplo no incluye resultados para esta combinación.',
          stale: 'El sistema cambió tras esta prueba. Vuelve a comprobarlo antes de fiarte del resultado anterior.',
          unavailable: 'El ejemplo no ofrece una compilación para esta combinación.',
        },
        caption: 'Proofroom es ficticio. Las fechas corresponden a las pruebas del capítulo de muestra y no a su publicación.',
        corner: 'Entorno',
      },
      conditions: {
        label: 'Elegir una versión',
        headline: 'Exige todos los requisitos en una misma versión',
        lead: 'El equipo quiere una versión estable, 4.0 o posterior, con una prueba satisfactoria en el sistema B de 64 bits.',
        example: 'Dos candidatas llegan a la comprobación final.',
        candidates: [
          { title: 'Versión beta 4.1', body: 'El capítulo se abrió en el sistema B. Esta versión aún es beta.' },
          { title: 'Versión estable 4.0', body: 'La versión es estable. Una prueba satisfactoria en el sistema A no resuelve la duda sobre el B.' },
        ],
        result: 'Ninguna candidata cumple los tres requisitos. Prueba 4.0 en el sistema B o sigue con 3.2 si el equipo puede aplazar la actualización.',
      },
      statement: {
        text: 'La falta de un dato puede cambiar tu elección',
        sub: 'sin demostrar que el software falló.',
        note: 'Conserva las pruebas que respaldan la decisión. Si el equipo prueba 4.0 después, contrasta el resultado con los requisitos originales.',
      },
      closing: 'Compara datos de versiones y sigue sus fuentes.',
    },

    reviews: {
      hero: {
        headline: 'Reseña la versión que usaste.',
        lede: 'Quien elige un editor para una traducción larga necesita saber qué versión abrió tu manuscrito y si se conservaron tus anotaciones.',
      },
      rules: {
        label: 'Destino',
        headline: 'Coloca la reseña donde sea útil',
        facts: [
          { title: 'La aplicación', body: 'Comenta el editor en conjunto si sigues el proyecto desde hace años. Identifica las versiones que has probado.' },
          { title: 'Una versión', body: 'Elige 3.2 si comentas su edición móvil. Su puntuación puede seguir siendo útil tras la llegada de 4.0.' },
          { title: 'Un público', body: 'Un club puede valorar una herramienta según las necesidades de su equipo de traducción. Comprueba la pregunta y el público antes de comparar la puntuación con otra más general.' },
        ],
      },
      anatomy: {
        label: 'Ejemplo',
        headline: 'Una reseña útil para otra persona que traduce',
        lead: 'Imagina que alguien prueba el editor ficticio Proofroom con un capítulo de práctica.',
        points: [
          { title: 'Configuración', body: '«Abrí Proofroom 3.2 en un equipo con el sistema A de 64 bits y el antiguo complemento de anotación activado».' },
          { title: 'Tarea', body: '«Comenté dos párrafos, cerré el capítulo y lo volví a abrir. Ambos comentarios seguían apuntando a las líneas correctas».' },
          { title: 'Valoración', body: '«Eso bastó para nuestra revisión de escritorio. Aún probaría la edición móvil antes de usarla en un tren».' },
        ],
      },
      statement: {
        text: 'El resultado cubre dos comentarios en un equipo de escritorio.',
        sub: 'La duda sobre el móvil sigue pendiente.',
      },
      picks: {
        label: 'Leer una reseña',
        headline: 'Decide si se aplica a tu trabajo',
        rows: [
          { title: 'Qué edición', body: 'Busca la versión exacta, el canal y la plataforma.' },
          { title: 'Qué tarea', body: 'Que la aplicación arranque no indica cómo fue el guardado de anotaciones.' },
          { title: 'Qué comparación', body: 'Una reseña de 4.0 puede describir un cambio respecto a 3.2. Comprueba qué parte se probó dos veces.' },
          { title: 'Qué pregunta', body: 'Una puntuación sobre facilidad de uso y una medición de tiempo responden a preguntas distintas.' },
          { title: 'Qué lectores', body: 'Busca el grupo y el número de puntuaciones si están disponibles. Una media oculta no implica que nadie haya votado.' },
        ],
      },
      closing: 'Elige una versión antes de valorar las reseñas.',
    },

    updates: {
      hero: {
        headline: 'Lee los cambios desde tu versión instalada.',
        lede: 'Una actualización puede añadir una función y retirar otra a la vez. Sigue lo que ocurre con el complemento de anotación que ya usa tu equipo.',
      },
      levels: {
        label: 'Plan de actualización',
        headline: 'Compara 3.2 con 4.0',
        lead: 'Practica con el editor ficticio Proofroom. El equipo quiere espacios de trabajo por proyecto, pero depende de un complemento creado para 3.2.',
        rows: [
          { title: 'Identifica la instalación', body: 'Comprueba la versión que muestra la aplicación. La página de la tienda quizá ya describa la siguiente.' },
          { title: 'Busca el cambio', body: 'Lee qué dicen las notas de 4.0 sobre el formato de complementos. El nuevo espacio de trabajo parece útil hasta que descubres qué retira la versión.' },
          { title: 'Comprueba la dependencia', body: 'Busca las notas de versión del complemento. Busca una versión que admita el nuevo formato y conserve los comentarios existentes.' },
          { title: 'Elige una prueba', body: 'Abre una copia de un capítulo de muestra con la combinación propuesta. Comprueba los comentarios y sus posiciones antes de trasladar el proyecto.' },
        ],
      },
      targets: {
        label: 'Pruebas',
        headline: 'Distingue estas fechas',
        rows: [
          { title: 'Anuncio', body: 'Una actualización prevista indica al equipo cuándo empezar a comprobar.' },
          { title: 'Edición', body: 'El editor indica qué se distribuyó en cada plataforma.' },
          { title: 'Prueba', body: 'Un miembro del equipo puede verificar que un complemento concreto se cargó en el equipo que probó.' },
          { title: 'Instalación', body: 'Cada persona elige cuándo cambiar su copia. Dos personas pueden trabajar con versiones distintas.' },
        ],
      },
      changelog: {
        label: 'Notas de actualización',
        headline: 'Lee el historial del propio editor',
        lead: 'Empieza en 3.2 y lee hacia arriba. Las notas de 4.0 explican por qué el equipo necesita comprobar el complemento aparte.',
        more: 'La beta añade una vista dividida. Aquí no menciona que vuelva a admitir el formato del complemento.',
        caption: 'Notas de versión ilustrativas del editor ficticio Proofroom.',
        start: 'Versión instalada',
      },
      statement: {
        text: 'La vista dividida puede esperar.',
        sub: 'El equipo necesita conservar sus anotaciones.',
      },
      closing: 'Contrasta la siguiente versión con los mismos requisitos.',
    },

    publishing: {
      hero: {
        headline: 'Planifica la actualización de un paquete.',
        lede: 'Un equipo de traducción quiere sustituir su complemento de anotación. Un plan de dependencias puede mostrar qué versión del editor exige el nuevo paquete antes de que nadie cambie una instalación.',
      },
      record: {
        label: 'Paquete de ejemplo',
        headline: 'Comprueba el reemplazo propuesto',
        lead: 'Supón que Proofroom 4.0 exige un nuevo formato de complementos. Alguien que mantiene el proyecto ofrece un sustituto llamado Margins. Lee juntos los requisitos y los datos de archivos del editor.',
        caption: 'El software, el paquete, los archivos y las condiciones de este ejemplo son ficticios.',
        fields: [
          { title: 'Paquete', body: 'Margins' },
          { title: 'Edición', body: '2.1' },
          { title: 'Finalidad', body: 'Añadir comentarios a los párrafos de una traducción' },
          { title: 'Requisito del host', body: 'Proofroom 4.0' },
          { title: 'Incluido', body: 'Panel de anotaciones y capítulo de ejemplo' },
          { title: 'Opcional', body: 'Un segundo diccionario' },
          { title: 'Pruebas del editor', body: 'Notas de versión y lista de archivos de 2.1' },
          { title: 'Pruebas que faltan', body: 'Una suma de comprobación del diccionario' },
          { title: 'Duda pendiente', body: '¿Puede el complemento reabrir las notas escritas en el formato anterior?' },
        ],
      },
      steps: {
        label: 'Plan de dependencias',
        headline: 'Revisa la selección antes de descargar',
        steps: [
          { title: 'Abre el paquete', body: 'En el catálogo, consulta la versión elegida. Distingue lo que incluye de lo que necesitas obtener.' },
          { title: 'Resuelve las dependencias', body: 'En Plan de dependencias, compara las versiones disponibles con el software que tienes. Confirma personalmente las versiones instaladas.' },
          { title: 'Decide los extras', body: 'Selecciona componentes opcionales. Fija una versión exacta cuando el proyecto lo requiera. Permite alternativas solo si quieres valorar sustitutos.' },
          {
            title: 'Vuelve a resolver',
            body: 'Revisa conflictos, dependencias ausentes y componentes omitidos. Guardar bloqueo de versiones conserva los ID de paquete y versión elegidos.',
          },
          { title: 'Guarda una instantánea', body: 'Revisa Archivos y licencias cuando esté disponible. Descarga una instantánea del proyecto para guardar juntas la selección y las pruebas disponibles de archivos y licencias.' },
        ],
        note: 'La planificación está en desarrollo. Deja intacta la instalación. La distribución de pago queda fuera de la primera versión pública.',
      },
      licence: {
        label: 'Archivos y licencias',
        headline: 'Guarda las condiciones con cada componente',
        lead: 'Un diccionario puede tener su propio editor y sus propias condiciones aunque el complemento incluya un enlace a él.',
        points: [
          { title: 'Lee cada licencia', body: 'Comprueba la versión exacta, el alcance y la fuente. Anota lo que falte antes de decidir cómo distribuir el proyecto.' },
          { title: 'Revisa los créditos', body: 'Elige Revisar créditos en un proyecto resuelto. Contrasta cada línea con la fuente original e incluye solo las que revisaste.' },
          { title: 'Guarda los archivos juntos', body: 'Guarda la hoja de créditos junto a la instantánea del proyecto. Un cambio de condiciones puede exigir otra revisión aunque todos los archivos coincidan.' },
        ],
      },
      lock: {
        label: 'Historial del proyecto',
        headline: 'Compara la siguiente propuesta',
        lead: 'Abre el proyecto anterior en el mismo paquete o en otra versión de este dentro del mismo contexto del catálogo.',
        points: [
          { title: 'Selecciona la instantánea anterior', body: 'Usa el archivo JSON original. Permanece en tu dispositivo.' },
          { title: 'Confirma las versiones locales', body: 'La instantánea conserva el intervalo de versiones requerido para el entorno de ejecución. Comprueba qué hay instalado ahora en el equipo.' },
          { title: 'Resuelve la nueva selección', body: 'Si el nuevo entorno de ejecución entra en conflicto con el editor, conserva el registro anterior y decide qué cambiar.' },
          { title: 'Revisa los archivos modificados', body: 'Compara las sumas de comprobación disponibles. La coincidencia de nombres y tamaños no basta para confirmar que los archivos sean idénticos.' },
        ],
      },
      statement: {
        text: 'Un plan guardado registra una elección.',
        sub: 'El equipo aún puede ejecutar la compilación de ayer.',
        note: 'Tras revisar la propuesta, prueba el nuevo complemento en una copia del capítulo antes de cambiar la instalación del equipo.',
      },
      maintenance: {
        label: 'Mantenimiento',
        headline: 'Deja pruebas útiles para la próxima actualización',
        rows: [
          { title: 'Versiones', body: 'Publica por separado los cambios del paquete y los del host.' },
          { title: 'Dependencias', body: 'Especifica qué componentes vienen juntos, cuáles son obligatorios y cuáles opcionales.' },
          { title: 'Archivos', body: 'Indica los archivos exactos, añade sumas de comprobación cuando sea posible e identifica los servidores espejo.' },
          { title: 'Créditos', body: 'Conserva el creador, la versión y la fuente junto a cada licencia. Completa los datos que falten antes de publicar créditos.' },
        ],
      },
      closing: 'Revisa el plan completo del paquete.',
    },

    connections: {
      hero: {
        headline: 'Sigue un paquete de traducción hasta su host.',
        lede: 'Un paquete 3.1 puede exigir la versión 1.0 del juego. Para decidir si sirve, busca primero la edición exacta del juego.',
      },
      relations: {
        label: 'Requisitos',
        headline: 'Empieza por la plataforma y el idioma',
        lead: 'Consulta Ediciones del juego para buscar una traducción incluida. Si no aparece, mantén la plataforma seleccionada, muestra todos los idiomas y revisa los paquetes de tu edición.',
        rows: [
          { title: 'Software obligatorio', body: 'Una traducción puede necesitar una versión concreta del juego y un cargador. Sigue los requisitos del paquete hasta ambos.' },
          { title: 'Archivos incluidos', body: 'Si el paquete ya contiene una fuente tipográfica, identifica a su creador y sus condiciones antes de redistribuirla.' },
          { title: 'Extras opcionales', body: 'Un diccionario puede ayudar al lector sin ser necesario para iniciar el juego.' },
          { title: 'Conflictos', body: 'Dos parches pueden sustituir el mismo archivo. Examina las pruebas para esa combinación y versión.' },
          { title: 'Alternativas', body: 'Una edición más reciente del juego quizá ya incluya el idioma. Comprueba el contenido antes de añadir una traducción aparte.' },
        ],
      },
      kinds: {
        label: 'Más allá del juego',
        headline: 'Pregunta qué aporta cada herramienta',
        rows: [
          {
            kind: 'games',
            line: 'Busca el juego correspondiente',
            body: 'Comprueba la edición, la plataforma y los idiomas incluidos. Un parche puede tener su propio número de versión.',
          },
          {
            kind: 'mcp',
            line: 'Examina las herramientas disponibles',
            body: 'Un asistente puede usar un host para consultar una ficha de catálogo si el host ofrece esa herramienta.',
          },
          { kind: 'skills', line: 'Lee la guía de la tarea', body: 'Las instrucciones pueden explicar qué versión buscar y dónde parar si faltan pruebas.' },
          { kind: 'apis', line: 'Examina un contrato', body: 'Un cliente y la API que usa pueden tener historiales de versiones distintos. Comprueba ambos antes de cambiar de versión.' },
        ],
      },
      people: {
        label: 'Créditos',
        headline: 'Busca a quienes hicieron la traducción',
        lead: 'Una persona puede traducir varios juegos y una novela. Sigue el crédito y comprueba su fuente antes de suponer que dos nombres corresponden a la misma persona.',
      },
      statement: {
        text: 'Una misma persona puede vincular dos obras al traducirlas.',
        sub: 'Un parche sigue correspondiendo a una versión concreta.',
      },
      closing: 'Empieza la siguiente comprobación por la edición exacta.',
    },
  },
} satisfies MiniSite<SoftwareStrings>;

export default site;
