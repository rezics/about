import type { MiniSite } from '../schema';
import type { ApisStrings } from './apis';

export default {
  id: 'apis',
  base: '/apis/',
  name: 'API',
  theme: { kind: 'apis' },
  pages: [
    {
      slug: '',
      label: 'Inicio',
      meta: {
        title: 'Comprueba la versión de una API antes de actualizar',
        description:
          'Descubre cómo afecta un cambio de autenticación a una aplicación de horarios y sigue una operación real en el Kernel de REZICS.',
      },
    },
    {
      slug: 'directory',
      label: 'Exploración',
      meta: {
        title: 'Busca una operación de API',
        description:
          'Consulta subject.get en el contrato instalado de REZICS. Comprueba el usuario, la versión y la documentación de una solicitud.',
      },
    },
    {
      slug: 'versions',
      label: 'Versiones',
      meta: {
        title: 'Compara versiones de API y pruebas de lanzamiento',
        description:
          'Un servicio ficticio de horarios cambia sus requisitos de acceso. Averigua qué versión puede seguir usando un panel de estación.',
      },
    },
    {
      slug: 'specs',
      label: 'Especificaciones',
      meta: {
        title: 'Consulta los requisitos y mediciones de una API',
        description:
          'Comprueba el método, la ruta, el acceso y las respuestas de una operación. Aprende qué revela una medición de tiempo sobre una instalación.',
      },
    },
    {
      slug: 'connections',
      label: 'Integraciones',
      meta: {
        title: 'Sigue una API del cliente al servicio',
        description:
          'Sigue una consulta de Subject por una guía para agentes, el host MCP local, un cliente tipado y el Kernel.',
      },
    },
    {
      slug: 'community',
      label: 'Comunidad',
      meta: {
        title: 'Documenta una integración de API',
        description:
          'Comenta una versión concreta, reseña la documentación y enumera las dependencias de un panel de estación.',
      },
    },
    {
      slug: 'publishing',
      label: 'Correcciones',
      meta: {
        title: 'Corrige un ejemplo de API con pruebas',
        description:
          'Identifica la versión afectada y cita la especificación que respalda el cambio. Separa las observaciones de ejecución.',
      },
    },
  ],
  strings: {
    example: 'Ejemplo · ',
    next: { label: 'Página siguiente', aria: 'Otras guías de API' },
    closingBody: 'REZICS está en desarrollo. La primera versión pública se centra en libros y novelas alojadas. La API general para socios queda para más adelante.',
    pictures: {
      hero: 'Varias hojas azul claro se superponen sobre un fondo blanco cálido. Tienen filas ordenadas de agujeros redondos y dejan ver una hoja azul oscuro debajo.',
      request: 'Cinco hojas azul claro forman una fila de compuertas. Una tira de papel azul grisáceo oscuro pasa por las ranuras de cada una.',
      versions: 'Seis tarjetas azul claro se despliegan en abanico, de tonos claros a oscuros, con los agujeros superiores alineados.',
      specs: 'Tres hojas gruesas azul claro se superponen. En cada esquina hay un relieve cuadrado en blanco y debajo asoma papel azul grisáceo oscuro.',
      connections: 'Una hoja azul claro tiene una fila de agujeros en el centro. Tiras ocres, verde claro y verde azulado oscuro llegan desde los bordes y pasan por agujeros distintos.',
    },
    home: {
      hero: {
        headline: 'Comprueba qué versión usa tu aplicación.',
        lede: 'Un panel de estación puede consultar las salidas sin clave. La siguiente versión de la API exige una. Sigue esta actualización ficticia y descubre cómo consultar la API de desarrollo de REZICS.',
      },
      pages: {
        eyebrow: 'Guía de integración',
        headline: 'Sigue una solicitud desde el código hasta las pruebas',
        rows: {
          directory: 'Busca una operación en el contrato instalado',
          versions: 'Compara versiones',
          specs: 'Consulta los requisitos de acceso',
          connections: 'Sigue una consulta de Subject',
          community: 'Explica un resultado a tu equipo',
          publishing: 'Corrige un ejemplo obsoleto',
        },
      },
      directory: {
        eyebrow: 'Kernel de REZICS',
        headline: 'Consulta una operación sin ejecutarla',
        lead: 'En una instalación configurada, empieza por el índice OpenAPI del usuario actual. Busca subject.get y consulta su definición. Aunque la operación aparezca en la lista, se comprueba el acceso cuando el cliente la usa.',
        link: 'Busca una operación de Subject',
      },
      statement: {
        lead: 'La versión dos aún sirve a la estación.',
        rest: 'La versión tres exige una clave que el panel no tiene.',
      },
      parts: {
        eyebrow: 'Revisión de versiones',
        headline: 'Qué comprobar antes de cambiar',
        lead: 'En nuestro ejemplo de horarios, el equipo de la estación debe decidir si el panel actual puede seguir consultando las salidas. Un pequeño cambio en la documentación del proveedor afecta a todo el proyecto.',
        notes: {
          identity: 'Comprueba si la nueva documentación corresponde al mismo proveedor y servicio de horarios.',
          editions: 'Guarda la llamada actual a v2 junto a la propuesta para v3. Anota qué versión usa hoy el panel.',
          specs: 'Compara la autenticación de la operación de salidas. La nueva versión exige una clave de API.',
          credits: 'La autoridad de transporte publica la especificación. Otro equipo mantiene el software del panel.',
          ratings: 'Una puntuación sobre la calidad de la documentación no permite saber si funciona el cliente antiguo.',
          discussion: 'Indica la versión exacta al preguntar a otras estaciones cómo hicieron el cambio.',
          follow: 'Antes de seguir con v2, busca una fecha de retirada en los avisos del proveedor.',
          lists: 'Anota juntos el panel, la biblioteca cliente y la versión de la API para que quien se encargue después del mantenimiento pueda repetir la comprobación.',
        },
      },
      connections: {
        eyebrow: 'Integraciones',
        headline: 'Sigue una solicitud real',
        lead: 'Un asistente puede usar una guía para elegir una herramienta. El host local de REZICS ofrece la herramienta, un cliente envía la solicitud y el Kernel decide qué puede ver quien lee.',
        link: 'Sigue la consulta',
      },
      closing: 'Elige la integración mínima que necesita tu proyecto.',
    },
    directory: {
      hero: {
        headline: 'Consulta una sola operación.',
        lede: 'Tienes el ID de una edición de REZICS y buscas su ficha de catálogo. Empieza por el contrato de tu instalación. Puede diferir de un ejemplo del repositorio.',
      },
      facets: {
        eyebrow: 'Exploración',
        headline: 'Busca subject.get',
        lead: 'Estas lecturas usan el origen del Kernel indicado por quien gestiona la instalación. La primera versión pública no incluye una API general para socios.',
        rows: [
          { title: 'Empieza por el usuario', body: 'Usa el mismo usuario para explorar y para leer después. Otra persona del equipo puede tener permisos distintos.' },
          { title: 'Consulta el índice', body: 'GET /v1/openapi.json?view=index enumera las operaciones visibles para ese usuario en esta instalación.' },
          { title: 'Elige el ID', body: 'Busca subject.get. Comprueba la ruta y el método junto al ID de la operación.' },
          { title: 'Pide la definición', body: 'GET /v1/openapi.json?operationId=subject.get limita el contrato a esta operación.' },
          { title: 'Comprueba la acción', body: 'La lectura de Subject indica subject:read. El servicio también comprueba el acceso al recurso.' },
          { title: 'Identifica la entrada', body: 'GET /v1/subjects/{id} espera un UUID de Subject. Sustituye el marcador entre llaves por el ID de la edición elegida.' },
          { title: 'Consulta las respuestas', body: 'Comprueba la estructura de la respuesta correcta y las variantes de error. Tu aplicación debe prever que la edición no esté disponible.' },
          { title: 'Anota el contexto', body: 'Guarda la versión de la instalación y la fecha junto a tus conclusiones. Excluye credenciales y datos privados de las notas compartidas.' },
        ],
      },
      complete: {
        lead: 'Si no aparecen rutas, hay dos posibilidades.',
        rest: 'La operación puede ser desconocida o estar fuera del alcance de este usuario.',
        note: 'Verifica cómo se escribe y la revisión instalada. Evita sustituirla por una operación distinta solo porque el nombre se parece.',
      },
      identity: {
        eyebrow: 'Herramientas para agentes',
        headline: 'Pide a un asistente que compruebe la misma definición',
        lead: 'Con un host de REZICS conectado, empieza por enumerar las herramientas disponibles. Los pasos siguientes solo leen el contrato.',
        rows: [
          { title: 'rezics_capabilities', body: 'Busca las herramientas de exploración de API de esta sesión. Una guía puede describir herramientas que el host ha desactivado.' },
          { title: 'rezics_operations', body: 'Busca las palabras subject y get con el método GET. Si hay más resultados, usa el siguiente desplazamiento.' },
          { title: 'rezics_operation', body: 'Indica el ID exacto de la operación. Revisa la acción, la visibilidad, los códigos de respuesta y las secciones disponibles.' },
          { title: 'section', body: 'Para ver más detalles, pide la sección de respuestas. Usa las claves recibidas para acotar un resultado extenso.' },
        ],
      },
      views: {
        eyebrow: 'Decisión',
        headline: 'Guarda juntas las cuatro respuestas',
        lead: 'Antes de leer la edición, anota lo que averiguaste en el contrato. Usa el cliente configurado solo cuando coincidan los cuatro datos.',
        tiles: [
          { name: 'Operación', line: 'subject.get' },
          { name: 'Método', line: 'GET' },
          { name: 'Ruta', line: '/v1/subjects/{id}' },
          { name: 'Acción', line: 'subject:read' },
        ],
        caption: 'Campos del contrato de desarrollo de REZICS. La instalación actual determina qué está disponible.',
      },
      closing: 'Elige un cliente tras comprobar el contrato.',
    },
    versions: {
      hero: {
        headline: 'Una actualización de horarios cambia quién puede consultar los datos.',
        lede: 'Nuestra estación ficticia muestra salidas mediante la versión dos de una API de horarios. El equipo estudia una nueva versión con otro requisito de acceso.',
      },
      closed: {
        lead: 'El panel antiguo aún informa a los pasajeros.',
        rest: 'La actualización exige un plan para cumplir el nuevo requisito.',
      },
      sequence: {
        eyebrow: 'Historial de versiones',
        headline: 'Cuatro versiones de un servicio de horarios',
        lead: 'Lee los avisos del proveedor junto a las notas de versión. El panel envía solicitudes anónimas. Aquí solo una versión disponible sigue aceptándolas.',
        tiles: [
          { name: 'v1', rel: 'Retirada', line: 'Las consultas anónimas terminaron el 18 de junio.' },
          { name: 'v2', rel: 'Disponible', line: 'Las notas del 12 de agosto permiten consultas anónimas.' },
          { name: 'v3', rel: 'Disponible', line: 'La especificación del 1 de octubre exige una clave.' },
          { name: 'v4', rel: 'Anunciada', line: 'Un aviso del 19 de octubre propone la misma norma.' },
        ],
        caption: 'El servicio, las versiones, las fechas y las normas de acceso son ficticios.',
      },
      events: {
        eyebrow: 'Pruebas',
        headline: 'Asocia cada fecha a su suceso',
        lead: 'El equipo encuentra un anuncio de v4 y se pregunta si v2 ha dejado de funcionar. Busca pruebas de cada hecho por separado.',
        rows: [
          { title: 'Anuncio', body: 'Un aviso describe los cambios propuestos para v4.' },
          { title: 'Calendario', body: 'Una fecha prevista indica al equipo cuándo volver a comprobarlo. Por sí sola no confirma el lanzamiento.' },
          { title: 'Disponibilidad', body: 'Un aviso de lanzamiento de v3 indica que la operación está disponible para los clientes que cumplen el nuevo requisito.' },
          { title: 'Retraso', body: 'Si el proveedor cambia la fecha de v4, guarda ambos avisos para que otra persona pueda seguir el cambio.' },
          { title: 'Retirada', body: 'El aviso de v1 indica expresamente el fin del servicio. Busca un aviso equivalente antes de concluir lo mismo sobre v2.' },
        ],
      },
      follow: {
        eyebrow: 'Decisión',
        headline: 'Planifica el siguiente paso de la estación',
        lead: 'El panel puede seguir con v2 mientras el equipo estudia alternativas. En este ejemplo, el proveedor no ha dado fecha de retirada para esa versión.',
        rows: [
          { title: 'Comprueba los campos necesarios', body: 'Verifica que el nuevo servicio siga ofreciendo el número de andén y la hora de salida prevista.' },
          { title: 'Lee las condiciones del proveedor', body: 'Comprueba qué clientes acepta el proveedor y para qué se prevé usar los datos.' },
          { title: 'Revisa la biblioteca cliente', body: 'Busca una versión compatible con la versión propuesta de la API. Anota ambos números de versión.' },
          { title: 'Prueba el recorrido completo', body: 'Comprueba la respuesta y luego el panel. Incluso si la solicitud tiene éxito, una salida puede aparecer en el andén equivocado.' },
        ],
        footnote: 'Guarda la fecha de la prueba junto a tu decisión. Vuelve a consultar los avisos del proveedor antes del cambio.',
      },
      closing: 'Averigua qué versión usa tu cliente.',
    },
    specs: {
      hero: {
        headline: 'Consulta los requisitos de una llamada.',
        lede: 'En una API de horarios, consultar las salidas de hoy y modificar el horario pueden exigir distintos permisos. Verifica la operación y la versión exactas antes de comparar informes.',
      },
      facts: {
        eyebrow: 'Especificación',
        headline: 'Lee con atención el documento del proveedor',
        lead: 'En este ejemplo ficticio, la operación de salidas permitía consultas anónimas en v2 y pasó a exigir una clave de API en v3.',
        rows: [
          { title: 'Operación', body: 'Confirma el método y la ruta. Que funcione la consulta de paradas dice poco sobre si el panel puede consultar las salidas.' },
          { title: 'Acceso', body: 'Comprueba los requisitos de esta operación y versión. Evita generalizar a partir del sitio público del servicio.' },
          { title: 'Respuesta', body: 'Busca el campo del número de andén y la regla para cuando falte el valor. Decide qué debe mostrar el panel si se desconoce el andén.' },
          { title: 'Fuente', body: 'Acompaña cada afirmación con la versión, fecha de publicación y sección del documento. Una prueba posterior solo describe la configuración probada.' },
        ],
      },
      measure: {
        lead: 'El proveedor describe qué esperar.',
        rest: 'Una medición registra lo que pasó.',
      },
      fields: {
        eyebrow: 'Mediciones',
        headline: 'Da sentido a una medición de tiempo',
        lead: 'Supón que una estación comunica una mediana de 180 milisegundos. Antes de compararla con la de otra estación, averigua cómo se midió.',
        rows: [
          { title: 'Métrica', body: 'Tiempo desde que se envió la solicitud hasta que llegó la respuesta completa.' },
          { title: 'Método', body: 'La estación tomó el valor central de 21 solicitudes correctas e informó de los fallos aparte.' },
          { title: 'Condiciones', body: 'La prueba usó una estación, su conexión por cable y la misma solicitud a v2 con la caché ya cargada.' },
          { title: 'Unidad', body: 'Registra todo en milisegundos. Convierte los resultados en segundos antes de comparar los valores.' },
          { title: 'Fecha', body: 'Conserva la fecha y la franja horaria. El servicio de la mañana puede generar otra carga para el proveedor.' },
        ],
        footnote: 'Estas cifras ilustran el método. No describen ningún servicio real ni el rendimiento de REZICS.',
      },
      absent: {
        eyebrow: 'Datos ausentes',
        headline: 'Deja visibles los valores desconocidos',
        lead: 'Si falta el número de andén, el pasajero se queda sin respuesta. En otra estación, el cero podría ser un andén real. Comprueba cómo representa el proveedor cada caso antes de elegir un valor por defecto.',
      },
      closing: 'Lee el contrato exacto antes de programar un cliente.',
    },
    connections: {
      hero: {
        headline: 'Sigue una consulta por cuatro herramientas.',
        lede: 'Un lector pregunta en qué edición trabajó un traductor. La guía, el host, el cliente y el servicio cumplen distintas funciones para responder.',
      },
      relations: {
        eyebrow: 'Ejemplo de REZICS',
        headline: 'Del asistente al catálogo',
        lead: 'Examina una instalación de desarrollo conectada con lecturas de Subject habilitadas. Empieza por un enlace público a una edición.',
        rows: [
          { title: 'Habilidad', body: 'La guía de Subjects explica cómo distinguir una obra de una edición y contrastar un crédito con una fuente.' },
          {
            title: 'Host MCP',
            body: 'El host local puede ofrecer subject_inspect en esta sesión. Acepta el ID exacto de Subject y puede limitar la lectura a una propiedad.',
          },
          {
            title: 'Cliente tipado',
            body: 'El host usa el cliente del Kernel configurado para la solicitud. Una actualización del cliente puede cambiar los campos que recibe el asistente.',
          },
          { title: 'Kernel', body: 'El servicio comprueba el acceso antes de devolver la ficha. El asistente debe identificar la edición y citar el crédito que lo justifica.' },
        ],
      },
      both: {
        lead: 'Una herramienta puede devolver un título',
        rest: 'aunque el crédito siga pendiente.',
      },
      provider: {
        eyebrow: 'Atribución',
        headline: 'Comunica la carencia donde corresponda',
        lead: 'Si falta la operación, revisa los temas del host y el contrato de la instalación. Si falta un crédito en la ficha, busca una fuente de la editorial antes de proponerlo.',
        more: 'Distingue la versión de la herramienta de la revisión de la edición. Una actualización de software y una corrección editorial pueden ocurrir en días distintos.',
      },
      neighbours: {
        eyebrow: 'Pasos siguientes',
        headline: 'Examina cada parte de la solicitud',
        lines: {
          mcp: 'Comprueba las herramientas de la sesión',
          skills: 'Lee la guía de Subjects',
          software: 'Compara versiones del cliente',
        },
        developers: { name: 'Desarrolladores', line: 'Consulta la operación del Kernel' },
      },
      closing: 'Empieza por una lectura que tu proyecto necesite.',
    },
    community: {
      hero: {
        headline: 'Prepara un informe de integración útil.',
        lede: 'A un equipo puede parecerle clara la guía de horarios de v3 y a otro costarle actualizar el panel de la estación. Lee la pregunta que motiva cada reseña.',
      },
      rating: {
        eyebrow: 'Ejemplo de reseña',
        headline: 'Valora una guía según su propósito',
        lead: 'Imagina que un equipo puntúa la claridad de una especificación ficticia de horarios. Conserva suficiente contexto para que el siguiente equipo decida si la experiencia le sirve.',
        rows: [
          { title: 'Pregunta', body: '¿Podría alguien nuevo en mantenimiento encontrar los requisitos para consultar salidas?' },
          { title: 'Escala', body: 'Define los extremos de la escala antes de preguntar. Uno podría indicar que falta el requisito y cinco que el ejemplo lo explica por completo.' },
          { title: 'Versión', body: 'Indica la revisión de la guía de v3. Un ejemplo nuevo en una revisión posterior podría cambiar la respuesta.' },
          { title: 'Grupo', body: 'Quienes mantienen el sistema de la estación tienen necesidades distintas de quienes publican la especificación.' },
          { title: 'Cantidad', body: 'Tres colegas que siguieron el ejemplo juntos ofrecen una perspectiva más limitada que varios equipos independientes.' },
        ],
      },
      discussion: {
        lead: 'Describe el problema donde lo observaste.',
        rest: 'Vincula la solución a la versión que lo resolvió.',
      },
      lists: {
        eyebrow: 'Lista del proyecto',
        headline: 'Indica por dónde empezar a quien se ocupe del mantenimiento',
        lead: 'Este proyecto de ejemplo enumera los componentes de un panel de estación y el asistente que revisa su documentación. Cada elemento explica su función.',
        tiles: [
          { kind: 'apis', rel: 'API', name: 'Salidas v2', line: 'Horas y números de andén' },
          { kind: 'apis', rel: 'API', name: 'Consulta de paradas', line: 'Nombres e identificadores de estaciones' },
          { kind: 'software', rel: 'Software', name: 'Cliente del panel', line: 'Convierte cada respuesta en una fila' },
          { kind: 'mcp', rel: 'MCP', name: 'Lector de guías', line: 'Lee la especificación elegida' },
          { kind: 'skills', rel: 'Habilidad', name: 'Revisión de versiones', line: 'Compara dos versiones' },
        ],
        caption: 'Proyecto de estación ficticio. No hay servicios reales conectados.',
      },
      zone: {
        eyebrow: 'Comunidad y Zone',
        headline: 'Separa el debate de la guía',
        lead: 'Un Realm puede acoger el debate sobre la actualización. Una Zone puede presentar una breve guía de lectura cuando haya acuerdo. La primera versión pública se centra en páginas de Zone de autor.',
        link: 'Explora Zones',
      },
      closing: 'Comparte suficientes detalles para que otra persona pueda comprobarlo.',
    },
    publishing: {
      hero: {
        headline: 'Corrige una afirmación sobre una versión.',
        lede: 'Una guía de integración de ejemplo dice que cualquier estación puede consultar las salidas de forma anónima. Describe correctamente v2. La misma frase induce a error a quienes leen sobre v3.',
      },
      path: {
        eyebrow: 'Corrección',
        headline: 'Delimita la afirmación antes de reescribirla',
        rows: [
          { title: 'Busca el documento afectado', body: 'Anota la versión exacta de la guía y el párrafo sobre las salidas.' },
          { title: 'Identifica el servicio', body: 'Compara el proveedor, la operación y la versión de la API con el ejemplo de la guía.' },
          { title: 'Busca una fuente', body: 'Usa la especificación de v3 del proveedor y anota la sección que describe el acceso.' },
          { title: 'Redacta el cambio mínimo', body: 'Explica que v2 permite una consulta anónima y v3 exige una clave. Conserva el ejemplo anterior bajo la versión correcta.' },
          { title: 'Indica qué queda por confirmar', body: 'El equipo aún no tiene un aviso de lanzamiento de v4. Separa los requisitos propuestos de las instrucciones vigentes.' },
          { title: 'Comprueba el resultado', body: 'Vuelve al párrafo corregido y sigue su fuente. Revísalo desde la perspectiva de alguien nuevo en mantenimiento.' },
        ],
      },
      proposal: {
        eyebrow: 'Revisión asistida',
        headline: 'Plantea al asistente una pregunta concreta',
        lead: 'Pide primero un borrador. En REZICS, proponer cambios en el catálogo requiere un Subject disponible, una propiedad adecuada y permiso para contribuir. Este ejemplo trata de una guía ficticia.',
        rows: [
          { title: 'Destino', body: 'Indica el documento y la revisión exactos.' },
          { title: 'Cambio', body: 'Pide que corrija una frase sobre la operación de salidas.' },
          { title: 'Pruebas', body: 'Pide una referencia a la sección exacta de la guía versionada del proveedor.' },
          { title: 'Método', body: 'Pide al asistente que compare las dos versiones y describa cuál cubría el original.' },
          { title: 'Incertidumbre', body: 'Si hay dudas sobre la versión, deja la pregunta abierta y pide otra fuente.' },
          { title: 'Aprobación', body: 'Revisa el texto final y el destino antes de autorizar cualquier contribución pública.' },
        ],
      },
      paid: {
        lead: 'Una prueba satisfactoria puede respaldar una observación.',
        rest: 'Las condiciones publicadas requieren su propia fuente.',
      },
      provider: {
        eyebrow: 'Seguimiento',
        headline: 'Cuando el proveedor revisa su guía',
        lead: 'Anota la fecha de la revisión. Una aclaración posterior puede explicar un resultado anterior sin cambiar lo que decía el documento original.',
        more: 'Conserva la referencia anterior junto al informe original y añade la nueva junto a la corrección. Comprueba que ambas se refieren a la misma operación.',
      },
      closing: 'Usa una fuente que se pueda volver a consultar.',
    },
  },
} satisfies MiniSite<ApisStrings>;
