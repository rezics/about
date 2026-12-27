import type { MiniSite } from '../schema';
import type { BooksStrings } from './books';

const strings: BooksStrings = {
  common: {
    contents: 'Contenido de esta página',
    nextPage: 'Página siguiente',
    nextSite: 'Por el índice',
    closing: {
      title: 'Sigue un libro del borrador al lector.',
      body: 'Empieza por un título o ISBN. Compara el índice con la edición que tienes en las manos.',
    },
  },

  landing: {
    hero: {
      headline: 'Encuentra el capítulo que cambió de lugar.',
      lede: 'Recuerdas la escena de una novela por entregas. Un amigo tiene la edición de bolsillo. Compara las dos ediciones para encontrar el mismo pasaje.',
      alt: 'Una fila de hojas verde oscuro se despliega con una tira verde claro en el centro, como un marcapáginas.',
    },
    editions: {
      label: 'Dos ediciones',
      headline: 'En papel, la carta llega después.',
      lead: 'En la novela por entregas, la carta llega antes de la travesía. En la edición de bolsillo llega en la otra orilla. Ambos lectores recuerdan bien el capítulo.',
      caption: 'Un ejemplo de la novela ficticia The Tide Ledger.',
      link: 'Compara las ediciones',
      alt: 'Hojas verdes de distintos tamaños se apilan alineadas en la esquina inferior izquierda. Una de ellas es azul claro.',
    },
    progress: {
      label: 'Lectura en compañía',
      headline: 'Dile a tu amigo por dónde empezar.',
      lead: 'El título del capítulo te orienta. La edición y la página te llevan a la frase.',
      steps: [
        { title: 'Elige el libro', body: 'Busca en Libros por título o ISBN. Comprueba el autor si varias obras tienen el mismo título.' },
        { title: 'Compara los índices', body: 'Abre Ediciones, elige la versión por entregas y la de bolsillo y compara los capítulos en el orden del índice.' },
        { title: 'Busca la carta', body: 'Sigue su entrada en cada edición. Si el texto está disponible, ábrelo en el lector.' },
        { title: 'Cita la edición de bolsillo', body: 'Usa el título, la edición y la página de tu ejemplar. La referencia sirve aunque el texto del capítulo no esté en línea.' },
        { title: 'Guarda tu posición', body: 'Guarda la edición en Mi biblioteca. Continuar te devuelve a la sesión de lectura en ese idioma.' },
      ],
    },
    reading: {
      text: 'Un capítulo tiene su sitio en el índice',
      sub: 'incluso antes de que se pueda leer en línea.',
    },
    writing: {
      label: 'Studio',
      headline: 'Escribe la próxima travesía.',
      body: [
        'Empieza un manuscrito privado. Guarda un capítulo, ponle título en el esquema y previsualiza lo que verá quien lo lea.',
        '¿Quieres que el lector decida si abre la carta? Prueba ambos caminos en un librojuego antes de publicar.',
      ],
      link: 'Escribe por entregas en Studio',
      alt: 'Una larga tira de papel verde oscuro está doblada en páginas y se extiende plana en la segunda mitad. Una hoja pequeña verde claro descansa en un pliegue.',
    },
    pages: {
      label: 'Libros',
      headline: 'Del título al capítulo publicado.',
      rows: [
        { slug: 'work', line: 'Encuentra el libro tras un título traducido' },
        { slug: 'wiki', line: 'Cita una página de tu ejemplar' },
        { slug: 'editions', line: 'Consulta dónde quedó un capítulo' },
        { slug: 'library', line: 'Vuelve a un pasaje guardado' },
        { slug: 'serial', line: 'Prueba una opción en un borrador' },
        { slug: 'publish', line: 'Publica capítulo a capítulo' },
      ],
    },
    parts: {
      label: 'Dentro de Libros',
      headline: 'Qué conecta el catálogo.',
      lead: 'Sigue un crédito, contrasta una fuente o lleva tu propio registro de lectura.',
    },
    connections: {
      label: 'Adaptaciones',
      headline: 'Sigue la historia fuera del papel.',
      lead: 'La primera versión se centra en los libros. Estos ejemplos exploran adónde podrían llevar las mismas pistas más adelante.',
      tiles: [
        { kind: 'anime', line: 'Identifica una canción de la adaptación' },
        { kind: 'manga', line: 'Busca un capítulo que omitió la temporada' },
        { kind: 'visual-novels', line: 'Comprueba la traducción de una ruta' },
        { kind: 'games', line: 'Rastrea un capítulo extra hasta una edición del juego' },
      ],
    },
  },

  work: {
    hero: {
      headline: 'Empieza por el título que recuerdas.',
      lede: 'Una obra reúne todas sus ediciones. Empieza por ella para explorar la historia y elige la publicación que coincida con tu ejemplar.',
    },
    example: {
      title: 'The Tide Ledger',
      original: 'Una novela epistolar',
      author: 'Mira Vale',
      caption: 'Un ejemplo ficticio. Un amigo tiene la edición de bolsillo y tú recuerdas la versión por entregas en línea.',
    },
    sections: {
      label: 'El catálogo',
      headline: 'Encuentra un pasaje con una pista.',
      lead: 'Recuerdas un sobre cerrado. Tu amigo sabe el nombre de quien tradujo el libro.',
      rows: [
        {
          title: 'Título',
          body: 'Comprueba el autor además del título.',
          example: 'Dos libros tienen el mismo nombre. Solo uno menciona a Mira Vale en los créditos.',
        },
        {
          title: 'Serie',
          body: 'Busca las obras relacionadas y su orden.',
          example: 'La historia del puerto abre la serie.',
        },
        {
          title: 'Edición',
          body: 'Compara el idioma, la editorial y el formato.',
          example: 'La portada interior de la edición de bolsillo indica quién hizo la traducción.',
        },
        {
          title: 'Índice',
          body: 'Lee los encabezados de cada edición.',
          example: 'En la edición de bolsillo, «The Letter» va después de «Crossing».',
        },
        {
          title: 'Capítulo',
          body: 'Abre la entrada y busca un enlace de lectura.',
          example: 'La versión por entregas tiene texto. El capítulo impreso tiene una referencia de página.',
        },
        {
          title: 'Crédito',
          body: 'Respeta la grafía de esa edición.',
          example: 'Quien hizo la traducción firma el epílogo con seudónimo.',
        },
        {
          title: 'Fuente',
          body: 'Comprueba qué pruebas respaldan el crédito.',
          example: 'Una nota de la editorial identifica el seudónimo.',
        },
        {
          title: 'Colección',
          body: 'Propón un orden de lectura a tu grupo.',
          example: 'Lee primero «The Letter» para seguir el orden original de las entregas.',
        },
      ],
    },
    action: {
      label: 'Tres puntos de partida',
      headline: 'Empieza con lo que tengas.',
      lead: 'Una ficha de catálogo y un ejemplar que puedes leer responden a preguntas distintas.',
      rows: [
        { title: 'Un ISBN', body: 'Busca la edición correspondiente y comprueba el idioma.' },
        { title: 'Un título', body: 'Elige la obra y abre Ediciones para comparar publicaciones.' },
        { title: 'Un libro abierto', body: 'Usa Continuar para volver a tu sesión de lectura.' },
      ],
      caption: 'Basta con un ejemplar en papel para comprobar un crédito o citar un pasaje.',
    },
    ratings: {
      label: 'Reseñas',
      headline: 'Indica qué edición leíste.',
      lead: 'Una reseña de la traducción ayuda a elegir entre ediciones de bolsillo.',
      rows: [
        { title: 'Objeto de la reseña', body: 'Elige la edición si importa una traducción concreta.' },
        { title: 'Público', body: 'Comprueba si la puntuación representa a un Realm o a un grupo más amplio.' },
        { title: 'Alcance', body: 'Un primer volumen difícil puede abrir una de tus series favoritas.' },
      ],
    },
    edit: {
      label: 'Correcciones',
      headline: 'Dirige la corrección a quien corresponda.',
      rows: [
        { title: 'Tu estantería', body: 'Cambia el estado o el ejemplar en Mi biblioteca.' },
        { title: 'Datos compartidos', body: 'Revisa Fuentes y propón una corrección de la ficha del catálogo.' },
      ],
    },
    languages: {
      text: 'Un título conocido',
      sub: 'puede llevarte a otro idioma.',
      note: 'Quizá solo se haya traducido el título que buscaste. Comprueba el idioma de la edición antes de empezar.',
    },
    finaleLead: 'Sigue una discrepancia de tu ejemplar hasta la wiki.',
  },

  wiki: {
    hero: {
      headline: 'Tu ejemplar es una fuente.',
      lede: 'El catálogo indica otro año de publicación. Comprueba la impresión que tienes en las manos antes de proponer un cambio.',
      alt: 'Una hoja verde oscuro tiene cortes de distintas longitudes. Los fragmentos están ordenados junto a ella sobre una cartulina azul claro.',
    },
    flow: {
      label: 'Una corrección',
      headline: 'Busca el año en los datos editoriales.',
      steps: [
        { title: 'Identifica la edición', body: 'Contrasta la editorial, el idioma y el ISBN con tu ejemplar.' },
        {
          title: 'Examina la fuente',
          body: 'Abre Detalles y elige Por qué este valor para ver las pruebas que respaldan la fecha.',
        },
        {
          title: 'Propón el cambio',
          body: 'Cita los datos editoriales. Si solo indican el año, deja el mes y el día en blanco.',
        },
        {
          title: 'Sigue el resultado',
          body: 'Revisa la comparación antes de enviarla. Abre Historial para seguir la propuesta.',
        },
      ],
    },
    position: {
      label: 'Referencias a capítulos',
      headline: 'Descubre qué revela una fuente.',
      lead: 'Elige un capítulo en esta guía de lectura ficticia. Las notas de abajo llegan hasta el capítulo elegido.',
      control: 'Leer hasta',
      positions: [
        { label: 'Capítulo 1', chapter: 1 },
        { label: 'Capítulo 3', chapter: 3 },
        { label: 'Capítulo 9', chapter: 9 },
        { label: 'Capítulo 16', chapter: 16 },
        { label: 'Capítulo 22', chapter: 22 },
        { label: 'Todo', chapter: 30 },
      ],
      groups: { people: 'Personajes', events: 'Eventos' },
      source: 'Capítulo {n}',
      aliases: 'Otro nombre · ',
      entries: [
        { group: 'people', name: 'Mira', aliases: 'M.', chapter: 1, note: 'La narradora creció en una ciudad portuaria.' },
        { group: 'people', name: 'Ada', chapter: 1, note: 'La hermana de Mira trabaja en la librería.' },
        { group: 'people', name: 'El nuevo vecino', chapter: 3, note: 'Un desconocido se muda a la casa de enfrente.' },
        { group: 'people', name: 'El pintor', chapter: 16, note: 'Un huésped de la posada del puerto recuerda a las hermanas.' },
        { group: 'events', name: 'La librería reabre', chapter: 1, note: 'Ada cuelga un cartel nuevo.' },
        { group: 'events', name: 'El banquete del puerto', chapter: 9, note: 'Mira habla por primera vez con su vecino.' },
        { group: 'events', name: 'Llega la carta', chapter: 16, note: 'Una carta revela por qué volvió el pintor.' },
        { group: 'events', name: 'Zarpa un barco', chapter: 22, note: 'Ada avisa de su partida.' },
      ],
      later: 'Desde el capítulo {n}',
      status: 'Se muestran notas hasta el capítulo {n}.',
      statusAll: 'Todas las notas están visibles.',
      rail: 'Ejemplo de guía para una novela de 30 capítulos.',
      rules: [
        'Compara el capítulo 9 con el 16 para ver cuándo aparece la carta.',
        'Una fuente sobre el banquete no explica por qué volvió el pintor.',
        'Cita el capítulo que respalda cada afirmación, incluso si el personaje apareció antes.',
        'Los cambios en este ejemplo no afectan a tu historial de lectura.',
      ],
    },
    text: {
      text: 'Un número de página ayuda',
      sub: 'si quien lee después sabe qué edición es.',
      facts: [
        { title: 'Obra', body: 'Indica título y autor.' },
        { title: 'Edición', body: 'Indica idioma, formato y editorial.' },
        { title: 'Capítulo', body: 'Incluye el título y, si se repite, la posición.' },
        { title: 'Pasaje', body: 'Anota la página o elige el texto publicado exacto que usaste.' },
      ],
    },
    zone: {
      label: 'Seguir una referencia',
      headline: 'Un capítulo puede responder a varias preguntas.',
      lead: 'En un grupo de lectura, una cita puede llevar a un personaje, un lugar o un suceso.',
      tiles: [
        { name: 'The Tide Ledger', line: 'La novela' },
        { name: 'Ada' },
        { name: 'El puerto' },
        { name: 'El banquete' },
        { name: 'La carta' },
        { name: 'Las hermanas' },
      ],
      caption: 'Posibles entradas de una guía del libro ficticio.',
    },
    review: {
      label: 'Pruebas',
      headline: 'Comprueba qué demuestra la página.',
      lead: 'Los datos editoriales pueden confirmar una fecha y dejar dudas sobre quién tradujo el libro.',
      states: [
        { title: 'Misma impresión', body: 'Usa la página que identifica la edición.' },
        { title: 'Otra impresión', body: 'Comprueba si ambas fechas podrían ser correctas.' },
        { title: 'Dos nombres', body: 'Busca un crédito que vincule un seudónimo con la misma persona.' },
        { title: 'Falta la fuente', body: 'Deja el dato en blanco hasta que otra persona pueda comprobarlo.' },
      ],
      rules: [
        'Revisa las pruebas disponibles antes de proponer un reemplazo.',
        'Explica la diferencia entre las dos impresiones.',
        'Conserva la grafía original del nombre en la cita.',
        'Una comunidad puede elegir otro valor bien documentado para sus lectores.',
        'Una propuesta aceptada puede estar pendiente de selección para mostrarse.',
      ],
    },
    finaleLead: 'Compara las dos ediciones en el orden del índice.',
  },

  editions: {
    hero: {
      headline: 'Abre los dos índices.',
      lede: 'El mismo capítulo puede aparecer antes, después o dos veces. Compara sus posiciones antes de decidir qué cambió la editorial.',
      alt: 'Hojas verdes de distintos tamaños se apilan alineadas en la esquina inferior izquierda. Una de ellas es azul claro.',
    },
    releases: {
      label: 'Busca las ediciones',
      headline: 'Empieza por el ejemplar que conoces.',
      lead: 'Desde una obra, abre Ediciones. Elige dos o tres publicaciones, selecciona Comparar y abre Capítulos.',
      kinds: [
        { title: 'Edición de bolsillo', body: 'Comprueba el ISBN, la editorial y el idioma en los datos editoriales.' },
        { title: 'Por entregas en línea', body: 'Comprueba la serie y el autor. Busca un enlace de lectura en el capítulo publicado.' },
        { title: 'Traducción', body: 'Comprueba el crédito de traducción y el idioma del texto.' },
        { title: 'Edición recopilatoria', body: 'Busca las obras incluidas y los capítulos añadidos en papel.' },
      ],
    },
    translations: {
      label: 'Créditos',
      headline: 'Sigue el nombre de quien tradujo el libro.',
      rows: [
        { title: 'Portada interior', body: 'Copia el nombre tal como figura en los créditos, aunque sea un seudónimo.' },
        { title: 'Idioma', body: 'Comprueba el idioma del texto del libro.' },
        { title: 'Fuente', body: 'Busca pruebas de qué publicación sirvió como base para la traducción.' },
        { title: 'Otras obras', body: 'Sigue el crédito hasta otros libros de quien hizo la traducción.' },
      ],
      stateLabel: 'Un recorrido por el catálogo',
      states: ['Libro', 'Edición', 'Crédito', 'Persona'],
      notes: [
        'Un título traducido puede aparecer antes de que exista una edición traducida.',
        'Una editorial puede publicar una traducción nueva con un título antiguo.',
        'Una reimpresión puede conservar la traducción anterior y añadir un prólogo nuevo.',
        'Consulta los datos editoriales de tu ejemplar antes de corregir un crédito.',
      ],
    },
    sameWork: {
      label: 'Comparación',
      headline: 'Lee ambas listas antes de dar por perdido un capítulo.',
      lead: 'Elige Orden del índice. Si un capítulo no tiene correspondencia en las entradas visibles, carga más en el lado más corto.',
      rows: [
        { title: 'Mismo título', body: 'Comprueba la entrada correspondiente. Dos capítulos pueden compartir nombre.' },
        { title: 'Título nuevo', body: 'Quien traduce puede elegir otro nombre para un capítulo conocido.' },
        { title: 'Nueva posición', body: 'Busca el mismo capítulo antes o después en el libro.' },
        { title: 'Capítulo repetido', body: 'Conserva ambas posiciones. Una carta podría abrir el libro y reaparecer en la escena final.' },
        { title: 'Capítulo extra', body: 'La edición impresa puede incluir una coda ausente en la versión por entregas.' },
        { title: 'Sin coincidencias visibles', body: 'Revisa el resto del índice y un ejemplar del libro antes de sacar conclusiones.' },
      ],
      caption: 'Si falta un capítulo en el catálogo, cita el índice al proponer la entrada que falta.',
    },
    orders: {
      label: 'Ejemplo',
      headline: 'La carta cruza el agua.',
      lead: 'Sigue «The Letter» por dos ediciones de una novela ficticia.',
      rows: ['Por entregas en línea', 'Edición de bolsillo'],
      tiles: ['The Port', 'The Letter', 'Crossing', 'Landfall'],
      reading: [0, 2, 1, 3],
      notes: [
        { title: 'Por entregas', body: 'El lector sabe qué dice la carta antes de que zarpe el barco.' },
        { title: 'En papel', body: 'El lector descubre el secreto tras la travesía.' },
        { title: 'En el debate', body: 'Quizá un grupo quiera seguir el orden original. Explica tu elección en una colección.' },
        { title: 'En una cita', body: 'Indica la edición, el capítulo y la página para que un amigo encuentre el pasaje.' },
      ],
    },
    isbn: {
      text: 'Empieza por un ISBN.',
      sub: 'Comprueba qué libro encuentra.',
      note: 'Un ISBN puede llevarte a una edición. Compara la editorial, el idioma y el índice con tu ejemplar antes de añadirla a Mi biblioteca.',
    },
    finaleLead: 'Distingue el ejemplar de bolsillo de tu sesión de lectura.',
  },

  library: {
    hero: {
      headline: 'Vuelve a tu edición.',
      lede: 'Mi biblioteca guarda tu relación con el libro. Continuar te devuelve a la edición y al idioma en que leías.',
      alt: 'Tres tiras verde oscuro de distintas longitudes están colocadas en paralelo. Junto a la más corta hay una hoja verde claro.',
    },
    reads: {
      label: 'Sesiones de lectura',
      headline: 'Vuelve a leer la misma historia.',
      lead: 'Cada relectura inicia otra sesión. Al terminarla, la anterior sigue intacta.',
      rows: [
        { title: 'Primera lectura', body: 'Un ejemplar de bolsillo prestado, en pausa en la travesía.', share: 0.62 },
        { title: 'Segunda lectura', body: 'Traducción digital terminada.', share: 1 },
        { title: 'Tercera lectura', body: 'De vuelta al puerto en el idioma original.', share: 0.24 },
      ],
      caption: 'Tres posibles lecturas de la misma novela. Cada franja indica hasta dónde llegó esta persona.',
    },
    move: {
      label: 'Guardar una edición',
      headline: 'Conserva el libro que te envió un amigo.',
      steps: [
        { title: 'Comprueba el enlace', body: 'Compara el idioma, el formato y el crédito de traducción con el ejemplar de tu amigo.' },
        { title: 'Añadir a la biblioteca', body: 'Inicia sesión si hace falta. Comprueba la cuenta junto a Mi biblioteca.' },
        { title: 'Elige un estado', body: 'Selecciona Quiero leer, revisa la visibilidad y confirma.' },
        { title: 'Revisa la estantería', body: 'Abre Mi biblioteca y busca la edición. Consulta los detalles en Registro de estantería.' },
      ],
      retention: 'Al guardar la edición, tendrás dónde encontrarla. La sesión de lectura empieza por separado.',
    },
    continue: {
      text: 'Vuelve a una frase.',
      sub: 'Conserva tu posición.',
      note: 'Abre Marcadores de la cuenta en Continuar para consultar un pasaje sin cambiar tu posición actual.',
    },
    shelf: {
      label: 'En la estantería',
      headline: 'Un libro puede seguir en tu estantería aunque regales un ejemplar.',
      rows: [
        { title: 'Ejemplares', body: 'Registra por separado la edición de bolsillo y el libro electrónico.' },
        { title: 'Préstamos dados y recibidos', body: 'Un libro de bolsillo que prestaste puede figurar junto a la copia digital que sigues usando.' },
        { title: 'Etiquetas', body: 'Guarda un deseo en una etiqueta privada antes de tener un ejemplar.' },
        { title: 'Seguimiento', body: 'Sigue a un autor para ver sus nuevas publicaciones en Novedades.' },
        { title: 'Colecciones', body: 'Ordena las ediciones que debería leer tu grupo y explica por qué.' },
      ],
    },
    privacy: {
      label: 'Compartir',
      headline: 'Elige qué compartir.',
      rows: [
        { title: 'Ejemplares', body: 'Al compartir tu estado de lectura, tus ejemplares siguen siendo privados.' },
        { title: 'Progreso', body: 'Tu posición exacta y tu historial de sesiones siguen siendo privados.' },
        { title: 'Reseña', body: 'Una reseña publicada tiene su propio público.' },
        { title: 'Ejemplares antiguos', body: 'Al eliminar un ejemplar se conservan tus notas, etiquetas y progreso.' },
      ],
    },
    finaleLead: 'Empieza el siguiente capítulo como autor.',
  },

  serial: {
    hero: {
      headline: 'Escribe el siguiente capítulo en Studio.',
      lede: 'Empieza con un manuscrito privado. La ficha del catálogo puede esperar.',
      alt: 'Una larga tira de papel verde oscuro está doblada en páginas y se extiende plana en la segunda mitad. Una hoja pequeña verde claro descansa en un pliegue.',
    },
    safe: {
      label: 'Un esquema privado',
      headline: 'Elige qué incluir en el libro.',
      rows: [
        { title: 'Nuevo libro', body: 'Escribe un título y una introducción, revisa la licencia y crea el libro privado.' },
        { title: 'Nuevo capítulo', body: 'Escribe la escena del muelle y guarda un borrador.' },
        { title: 'Revisar incorporación al esquema', body: 'Revisa el texto y elige un título para el índice.' },
        { title: 'Vista previa', body: 'Relee el pasaje. Si guardas otra versión, el esquema seguirá igual hasta que la selecciones.' },
      ],
    },
    mirror: {
      label: 'Dos vistas',
      headline: 'Sigue escribiendo mientras tus lectores se ponen al día.',
      rows: [
        { title: 'Guarda una corrección', body: 'Un cambio en el capítulo tres se queda en tu borrador.' },
        { title: 'Revisa el esquema', body: 'Selecciona el texto corregido para una publicación futura.' },
        { title: 'Publica el capítulo doce', body: 'Usa la opción de un solo capítulo para mantener intacta la versión pública del capítulo tres.' },
        { title: 'Lee el resultado', body: 'Abre la versión publicada y sigue el enlace del capítulo hasta el lector.' },
      ],
      notes: [
        'Revisa la nueva escena en su lugar dentro del libro.',
        'Compara el capítulo publicado con la corrección antes de sustituirlo.',
        'Usa Historial de versiones para recuperar una versión anterior en un borrador de trabajo.',
      ],
    },
    ai: {
      label: 'Librojuegos',
      headline: 'Deja elegir a quien lee.',
      rows: [
        { title: 'Elección del lector', body: 'En el muelle, el lector puede abrir una carta o dejarla cerrada.' },
        { title: 'Recordar esta opción', body: 'Guarda la decisión para una escena posterior.' },
        { title: 'Pasaje condicional', body: 'Muestra otra frase al desembarcar si el lector abrió la carta.' },
      ],
      notes: ['Prueba ambos caminos en Jugar al borrador. Retrocede hasta la elección y cambia tu respuesta.', 'Tras editar una regla, vuelve a jugar la escena y guarda en el esquema la versión que quieras.'],
    },
    world: {
      label: 'Traducción',
      headline: 'Lleva una decisión a otro idioma.',
      lead: 'Traduce un capítulo desde un borrador original para conservar sus opciones y reglas.',
      items: [
        'Completa las frases que quedan por traducir.',
        'Comprueba el capítulo de destino de cada opción, sobre todo si se repiten los títulos.',
        'Guarda la traducción y adjúntala en Idiomas del texto del capítulo.',
        'Revisa cada idioma antes de publicar el librojuego.',
      ],
    },
    backup: {
      text: 'Comparte la introducción',
      sub: 'mientras el primer capítulo sigue en privado.',
      note: 'Publica la introducción y comparte el enlace. Vuelve a Studio cuando los capítulos estén listos.',
    },
    finaleLead: 'Elige la versión exacta que abrirán los lectores.',
  },

  publish: {
    hero: {
      headline: 'Publica capítulo a capítulo.',
      lede: 'El capítulo doce está listo. Hay una corrección del capítulo tres que quieres reservar. Studio te permite revisar solo lo que añades.',
    },
    buy: {
      label: 'Nueva entrega',
      headline: 'Añade el capítulo doce.',
      steps: [
        { title: 'Prepara el esquema', body: 'Guarda el capítulo y añade esa versión a tu esquema privado.' },
        { title: 'Elige un capítulo', body: 'Abre Revisar un capítulo para publicar y elige Añadir un capítulo público.' },
        { title: 'Verifica la versión', body: 'Selecciona el capítulo guardado, relee el texto y revisa los idiomas disponibles.' },
        { title: 'Confirma la ubicación', body: 'Comprueba la sección superior y la posición. Revisa el cambio antes de confirmar la publicación.' },
      ],
      caption: 'Para la primera publicación, publica primero la introducción. Después elige los capítulos que quieras mostrar.',
    },
    statement: {
      label: 'Publicación completa',
      headline: 'Sustituir el índice cambia todo el libro.',
      rows: [
        { title: 'Selección', body: 'Incluye en la nueva versión todos los capítulos que quieras mantener públicos.' },
        { title: 'Versiones', body: 'Revisa el texto. Si seleccionas todo el esquema, podrías incluir la corrección del capítulo tres.' },
        { title: 'Orden', body: 'Comprueba la secuencia de partes y capítulos, incluidos los títulos repetidos.' },
        { title: 'Idiomas', body: 'Revisa cada traducción adjunta.' },
        { title: 'Librojuego', body: 'Elige un capítulo inicial e incluye los destinos a los que llevan las opciones.' },
      ],
      note: 'Abre la publicación en el lector para comprobar el resultado. El borrador de trabajo aún puede diferir de lo que ven los lectores.',
    },
    distributed: {
      label: 'Cambios posteriores',
      headline: 'Haz el cambio mínimo necesario.',
      rows: [
        { title: 'Corrige un pasaje', body: 'Sustituye una revisión pública para conservar su título y posición actuales.' },
        { title: 'Mueve un capítulo', body: 'Revisa el índice que sustituirá al actual.' },
        { title: 'Actualiza la introducción', body: 'Publica una actualización de la introducción sin mover los capítulos.' },
        { title: 'Comparte un capítulo', body: 'Ábrelo desde la versión publicada y comparte ese enlace de lectura.' },
      ],
      policy: [
        { title: 'Reutiliza una publicación', body: 'Selecciona la revisión exacta. Se conserva el crédito de autoría.' },
        { title: 'Comprueba el permiso', body: 'Quien escribió una publicación privada puede revocar el acceso al texto más adelante.' },
      ],
    },
    community: {
      text: 'Un ensayo puede ser un prefacio',
      sub: 'y el capítulo cuatro de otro libro.',
      note: 'Cada editor elige dónde colocar la publicación y qué versión usar. Actualizar un libro no cambia la elección del otro editor.',
    },
    finaleLead: 'Sigue una pista de una adaptación audiovisual hasta su grabación.',
  },
};

export default {
  id: 'books',
  base: '/books/',
  name: 'Libros',
  theme: { kind: 'books' },
  next: 'anime',
  pages: [
    {
      slug: '',
      label: 'Resumen',
      meta: {
        title: 'Libros y novelas alojadas',
        description:
          'Compara una edición de bolsillo con una novela por entregas, abre un capítulo en el lector y descubre cómo se publica la siguiente entrega en Studio.',
      },
    },
    {
      slug: 'work',
      label: 'Obra',
      meta: {
        title: 'Busca un libro por título o ISBN',
        description:
          'Usa el autor, la serie y el crédito de traducción para distinguir títulos y encontrar la edición que buscas.',
      },
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: {
        title: 'Corrige una ficha de libro en la wiki',
        description:
          'Contrasta un dato con tu ejemplar y cita la edición y la página para que otra persona pueda verificar tu corrección.',
      },
    },
    {
      slug: 'editions',
      label: 'Ediciones',
      meta: {
        title: 'Compara dos índices',
        description:
          'Sigue un capítulo de la versión por entregas a la de bolsillo, aunque la editorial lo haya movido o incluido dos veces.',
      },
    },
    {
      slug: 'library',
      label: 'Mi biblioteca',
      meta: {
        title: 'Vuelve a una edición en Mi biblioteca',
        description:
          'Al volver a un libro, distingue entre un ejemplar prestado, una sesión de lectura y el marcador de un pasaje.',
      },
    },
    {
      slug: 'serial',
      label: 'Publicación por entregas',
      meta: {
        title: 'Escribe una novela por entregas o un librojuego en Studio',
        description:
          'Prepara un capítulo, prueba una opción y selecciona un borrador guardado para el esquema privado.',
      },
    },
    {
      slug: 'publish',
      label: 'Publicación',
      meta: {
        title: 'Publica un capítulo en Studio',
        description:
          'Publica un solo capítulo o sustituye el índice de un libro y abre el resultado como lector.',
      },
    },
  ],
  strings,
} satisfies MiniSite<BooksStrings>;
