import type { MiniSite } from '../schema';
import type { MangaStrings } from './manga';

export default {
  id: 'manga',
  base: '/manga/',
  name: 'Manga',
  theme: { kind: 'manga' },
  pages: [
    {
      slug: '',
      label: 'Inicio',
      meta: {
        title: 'El manga tras el final de temporada',
        description:
          'Elige por dónde empezar a leer cuando el anime se salta un capítulo del manga y mueve otro.',
      },
    },
    {
      slug: 'series',
      label: 'Ediciones',
      meta: {
        title: 'Sigue un capítulo de manga hasta la edición impresa',
        description:
          'Compara una entrega de revista, un tomo recopilatorio y una traducción mediante los créditos y el índice.',
      },
    },
    {
      slug: 'progress',
      label: 'Progreso',
      meta: {
        title: 'Localiza dónde te quedaste en otra edición del manga',
        description:
          'Pasa de una revista a una recopilación buscando la historia, el capítulo y la última viñeta que leíste.',
      },
    },
    {
      slug: 'creators',
      label: 'Autores',
      meta: {
        title: 'Busca a quien dibujó una página de manga',
        description:
          'Distingue los créditos de guion, dibujo, cubierta y traducción. Sigue al artista por libros y juegos.',
      },
    },
    {
      slug: 'adaptations',
      label: 'Adaptaciones',
      meta: {
        title: 'Compara el final con el manga',
        description:
          'Relaciona escenas y capítulos y mira cómo cambia el orden de lectura sugerido cuando un episodio mueve una escena.',
      },
    },
    {
      slug: 'community',
      label: 'Debates',
      meta: {
        title: 'Comenta una página con un grupo de lectura',
        description:
          'Indica la edición y el último capítulo del debate para que un amigo pueda participar sin descubrir un giro posterior.',
      },
    },
    {
      slug: 'publish',
      label: 'Listas de lectura',
      meta: {
        title: 'Comparte un orden de lectura tras el anime',
        description:
          'Explica tu recorrido por el manga y comprueba qué puede ver un invitado en una colección compartida.',
      },
    },
  ],
  strings: {
    action: 'Elige una ruta de lectura',
    landing: {
      hero: {
        headline: 'Sigue leyendo tras el final.',
        lede: 'El anime movió un capítulo y se saltó otro. Prueba dos formas de empezar el manga en este ejemplo ficticio para REZICS.',
        picture: {
          name: 'hero',
          alt: 'Una hoja gruesa casi negra, cortada como una página de manga con ventanas de distintos tamaños. Por una de ellas asoma papel rosa.',
        },
      },
      parts: {
        eyebrow: 'Notas de lectura',
        heading: 'Comprueba el tomo de tu estantería.',
        notes: {
          identity: 'Un manga y la novela en que se basa pueden compartir título. Compara quién firma los dibujos.',
          editions: 'Un tomo recopilatorio puede añadir un relato entre capítulos conocidos.',
          credits: 'El crédito de traducción ayuda a identificar el ejemplar que leyó tu amigo.',
          relations: 'El anime puede basarse tanto en la novela original como en el manga.',
          progress: 'Anota la última viñeta que leíste en tu edición.',
          ratings: 'Una reseña de la traducción resulta más útil si indica la edición.',
          discussion: 'Indica hasta qué capítulo llega el debate.',
          offers: 'Comprueba la edición antes de fiarte del número de tomo que da una librería.',
        },
      },
      pages: {
        eyebrow: 'Guía de lectura',
        heading: 'Del lomo a la última viñeta.',
        tiles: [
          { slug: 'series', chapter: 'Entrega 1', line: 'Compara la revista y el tomo recopilatorio' },
          { slug: 'progress', chapter: 'Entrega 2', line: 'Busca dónde te quedaste en una traducción' },
          { slug: 'creators', chapter: 'Entrega 3', line: 'Sigue el crédito de un artista' },
          { slug: 'adaptations', chapter: 'Entrega 4', line: 'Busca el capítulo de una escena' },
          { slug: 'community', chapter: 'Entrega 5', line: 'Comenta la página que leíste' },
          { slug: 'publish', chapter: 'Entrega 6', line: 'Comparte tu orden de lectura' },
        ],
      },
      statement: {
        text: 'La temporada termina en el puerto.',
        muted: 'El capítulo que te perdiste empieza tierra adentro.',
      },
      neighbours: {
        eyebrow: 'Otras adaptaciones',
        heading: 'La carta sigue otro camino.',
        lead: 'Descubre cómo un capítulo, un pasaje musical o una elección del jugador pueden cambiar lo que sabe el público.',
        tiles: [
          { kind: 'books', line: 'Comprueba el orden en papel' },
          { kind: 'anime', line: 'Conoce el sonido de la escena del puerto' },
          { kind: 'games', line: 'Busca la edición con un capítulo extra' },
          { kind: 'visual-novels', line: 'Comprueba el idioma de una ruta' },
        ],
      },
      closing: {
        statement: 'Abre la guía para comparar ediciones.',
        nextLabel: 'Siguiente entrega, 1',
        nextName: 'Ediciones',
      },
    },
    series: {
      intro: {
        eyebrow: 'Capítulo 1  Ediciones',
        headline: 'Un capítulo puede cambiar de tomo.',
        lede: 'Empieza por una escena que recuerdes. La entrega de revista, el tomo recopilatorio y la traducción pueden situarla en distintos lugares.',
      },
      levels: {
        eyebrow: 'La estantería',
        heading: 'Mira dentro del tomo.',
        lead: 'La cubierta puede decirte qué serie tienes. El índice te dice dónde buscar la carta.',
        picture: {
          name: 'series',
          alt: 'Una pila ordenada de cuadernillos delgados casi negros. Una tira verde oscuro sujeta los de arriba.',
        },
        items: [
          { title: 'Serie', body: 'Busca la serie de entregas que incluye la historia del puerto.' },
          {
            title: 'Tomo',
            body: 'Comprueba los títulos de los capítulos y el material extra.',
          },
          {
            title: 'Entrega',
            body: 'Busca el título de la escena. Un número por sí solo puede señalar otro capítulo en otra edición.',
          },
          { title: 'Edición integral', body: 'Un solo libro puede reunir varios tomos. Comprueba si se reinicia la numeración.' },
          {
            title: 'Traducción',
            body: 'Busca el crédito de traducción y la edición de origen.',
          },
        ],
      },
      catalogue: {
        eyebrow: 'Comparar ejemplares',
        heading: 'Lee los datos editoriales además del lomo.',
        items: [
          { title: 'Formato', body: '¿Es un número de revista, un libro de bolsillo o una recopilación?' },
          { title: 'Año de publicación', body: 'Al comprobar una reimpresión, usa el año de esta edición.' },
          { title: 'Número de tomo', body: 'Busca un número de parte o una nueva serie que empiece en uno.' },
          { title: 'Índice', body: 'Comprueba dónde aparecen las páginas extra.' },
        ],
        footnotes: [
          'Conserva la fuente de cada dato que compartas.',
          'Si falta el número de la revista, indica qué recopilación consultaste.',
        ],
      },
      names: {
        eyebrow: 'Títulos',
        heading: 'Una escena conocida con otro nombre.',
        body: [
          'En una traducción, «The Crossing» pasa a llamarse «The Far Shore». Compara la primera viñeta y el lugar donde atraca el barco.',
          'Si las escenas coinciden, incluye ambos títulos en tu recomendación para que se pueda usar cualquiera de las dos ediciones.',
        ],
        items: [
          { title: 'ISBN', body: 'Busca una edición por el número impreso en el libro.' },
          { title: 'Idioma del título', body: 'Comprueba el idioma del interior. Un título traducido solo es una pista.' },
        ],
      },
      closing: {
        statement: 'Deja que el índice aclare el orden.',
        nextLabel: 'Siguiente entrega, 2',
        nextName: 'Progreso',
      },
    },
    progress: {
      intro: {
        eyebrow: 'Entrega 2: progreso',
        headline: 'Empieza por la última viñeta que recuerdes.',
        lede: 'Tu revista termina en el puerto. Una recopilación prestada empieza con el mismo barco, pero han cambiado los números de capítulo.',
      },
      language: {
        eyebrow: 'Una nueva traducción',
        heading: 'Identifica la escena antes de pasar página.',
        lead: 'En The Tide Ledger, la pista es un sobre cerrado en la última viñeta. Búscalo en la nueva edición y localiza el siguiente encabezado. Quizá haya antes un capítulo extra.',
        picture: {
          name: 'progress',
          alt: 'Una larga tira de papel casi negro está doblada en varios segmentos. A la derecha, varios están desplegados y apilados, con un pequeño trozo de papel rosa entre ellos.',
        },
      },
      caught: {
        eyebrow: 'Historial de lectura',
        heading: 'Decide qué te queda por leer.',
        items: [
          { title: 'Al día con la traducción', body: 'Terminaste el último tomo en ese idioma. El original puede ir más adelantado.' },
          { title: 'Al día con la revista', body: 'Llegaste al número más reciente. Una recopilación puede añadir páginas después.' },
          { title: 'Fin de la serie', body: 'La editorial identifica el capítulo final. Comprueba si tu edición lo incluye.' },
          { title: 'Coincidencia dudosa', body: 'Conserva tu posición en la primera edición hasta identificar la escena en la segunda.' },
          { title: 'Historia paralela', body: 'Decide si leerlo ahora o volver después de la historia principal.' },
        ],
      },
      statement: {
        text: 'Un tomo en la estantería',
        muted: 'puede seguir pendiente de su primera lectura.',
      },
      travels: {
        eyebrow: 'Biblioteca',
        heading: 'Guarda una nota de lectura que puedas reutilizar.',
        items: [
          { title: 'Edición', body: 'Indica la editorial y el idioma del tomo.' },
          { title: 'Capítulo', body: 'Anota el título tal como aparece en tu ejemplar.' },
          {
            title: 'Ubicación',
            body: 'Añade la página y el número de viñeta si los sabes.',
          },
          {
            title: 'Última escena',
            body: 'Una breve pista visual puede ayudarte a encontrarla en otro formato.',
          },
          { title: 'Próxima visita', body: 'Anota si debes empezar otro capítulo o terminar la escena actual.' },
        ],
        footnote: 'La primera versión prevista se centra en libros y obras por entregas. Este ejemplo de manga muestra por qué importa la edición para el progreso de lectura.',
      },
      closing: {
        statement: 'Mira cómo gestiona Continuar una relectura.',
        nextLabel: 'Siguiente entrega, 3',
        nextName: 'Autores',
      },
    },
    creators: {
      intro: {
        eyebrow: 'Entrega 3: autores',
        headline: 'Descubre quién dibujó la escena del puerto.',
        lede: 'Reconoces los mismos trazos finos en la cubierta de una novela. Empieza por el crédito de la página que recuerdas.',
      },
      roles: {
        eyebrow: 'Créditos',
        heading: 'Busca la función junto al nombre.',
        items: [
          { title: 'Obra original', body: '¿Quién escribió la escena?' },
          { title: 'Dibujo', body: '¿Quién dibujó las viñetas y sus fondos?' },
          { title: 'Ilustración', body: '¿Quién hizo la cubierta o la lámina en color?' },
          { title: 'Traductor', body: '¿Quién eligió las palabras de la edición que leíste?' },
          { title: 'Supervisión', body: '¿Asesoró el autor original en esta adaptación?' },
        ],
        footnotes: ['Conserva la grafía impresa en el crédito aunque el artista use ahora otro nombre.', 'Un crédito solo de cubierta deja abierta la autoría del dibujo interior.'],
      },
      person: {
        eyebrow: 'Por el índice',
        heading: 'Sigue al artista en otro campo.',
        lead: 'Una misma persona podría dibujar el manga, ilustrar la novela original y diseñar escenarios para un juego. Comprueba una fuente por función antes de vincular los nombres.',
        tiles: [
          { kind: 'books', line: 'Cubierta de una novela' },
          { kind: 'anime', line: 'Diseños para la serie' },
          { kind: 'games', line: 'Fondos de un juego' },
        ],
      },
      statement: {
        text: 'Un nombre en los créditos',
        muted: 'puede llevar a un artista que jamás abrió una cuenta.',
      },
      closing: {
        statement: 'Busca a la persona que figura en el crédito.',
        nextLabel: 'Siguiente entrega, 4',
        nextName: 'Adaptaciones',
      },
    },
    adaptations: {
      intro: {
        eyebrow: 'Entrega 4: adaptaciones',
        headline: 'El anime tomó un atajo.',
        lede: 'Para encontrar tu posición en el manga, compara escenas de antes y después del final de temporada.',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        heading: 'La parada que falta en el viaje.',
        lead: 'En esta historia ficticia, la serie llega a la otra orilla antes de volver a la carta. Por el camino, el manga sigue al pintor tierra adentro.',
        picture: {
          name: 'adaptations',
          alt: 'Tres hojas verde oscuro, casi negra y rosa forman una línea diagonal y se tocan por las esquinas.',
        },
        items: [
          { title: 'Capítulo 9 · El muelle', body: 'En 02:14 del episodio ocho, el barco deja el muelle.' },
          { title: 'Capítulo 10 · La carta', body: 'El anime reserva esta escena para el final del episodio ocho.' },
          { title: 'Capítulo 11 · El pintor', body: 'La temporada omite el viaje al interior. Empieza aquí para leer la historia que falta.' },
          { title: 'Capítulo 12 · El desembarco', body: 'En 18:32 vuelve la melodía cuando el barco llega a la otra orilla.' },
          { title: 'Capítulo 13 · El faro', body: 'El primer suceso posterior a la temporada. Empieza aquí para seguir directamente.' },
        ],
        footnote: 'La última escena en pantalla viene del capítulo 10, aunque la temporada ya ha cubierto el 12.',
      },
      relations: {
        eyebrow: 'Pruebas',
        heading: 'Justifica cada coincidencia.',
        items: [
          { title: 'Fuente', body: 'Comprueba qué obra citan los créditos. Puede que tanto el anime como el manga adapten una novela.' },
          { title: 'Episodio', body: 'Identifica la temporada, el título del episodio y el montaje.' },
          { title: 'Capítulo', body: 'Anota el tomo y el capítulo de la edición que consultaste.' },
          { title: 'Escena compartida', body: 'Usa un detalle reconocible, como el barco que se aleja.' },
          { title: 'Escena nueva', body: 'Describe un añadido de la serie sin asignarle número de capítulo.' },
          { title: 'Orden de lectura', body: 'Explica por qué convendría retroceder un capítulo antes de seguir.' },
        ],
        footnote: 'Deja las coincidencias dudosas pendientes hasta que otra persona pueda comparar la escena.',
      },
      apart: {
        eyebrow: 'Progreso',
        heading: 'Tras ver la serie aún queda una primera lectura.',
        lead: 'Aunque hayas visto toda la temporada, aún puedes descubrir el capítulo del pintor. Guarda tu posición en el libro que piensas leer.',
      },
      statement: {
        text: 'La serie te dice cuándo llega el barco.',
        muted: 'El manga te dice por qué se fue el pintor.',
      },
      closing: {
        statement: 'Compara el montaje con la escena impresa.',
        nextLabel: 'Siguiente entrega, 5',
        nextName: 'Debates',
      },
    },
    community: {
      intro: {
        eyebrow: 'Entrega 5: debates',
        headline: 'Indica una página y hasta dónde leer.',
        lede: 'Quieres comentar una carta del capítulo 10. Alguien que va por el mismo punto en la serie quizá ya sepa qué ocurre en el desembarco.',
      },
      spoilers: {
        eyebrow: 'Un debate del club',
        heading: 'Deja espacio para una primera lectura.',
        items: [
          { title: 'Título', body: 'Nombra el capítulo. Evita desvelar el giro en el asunto.' },
          { title: 'Edición', body: 'Identifica la traducción para que otra persona pueda comprobar la frase.' },
          { title: 'Alcance', body: 'Indica si las respuestas pueden mencionar el anime o capítulos posteriores.' },
          {
            title: 'Sucesos posteriores',
            body: 'Abre otro debate con un aviso claro cuando llegues al final.',
          },
        ],
      },
      ratings: {
        eyebrow: 'Reseñas',
        heading: 'Escribe sobre el tomo que tienes en las manos.',
        lead: 'Quien elige una traducción necesita saber cuál probaste. Una reseña de toda la historia puede servir aunque la rotulación de tu ejemplar sea distinta.',
      },
      gather: {
        eyebrow: 'Fans',
        heading: 'Reúne al grupo de lectura.',
        items: [
          {
            title: 'Comunidad',
            body: 'Acordad las normas del club sobre spoilers y quién modera los debates.',
          },
          { title: 'Zone', body: 'Ofrece a los visitantes una página inicial con el orden que propone el grupo.' },
          {
            title: 'Wiki',
            body: 'Cita los datos editoriales al corregir la fecha de publicación.',
          },
          { title: 'Colección', body: 'Explica por qué la lista vuelve al capítulo 11.' },
          { title: 'Seguir', body: 'Usa Novedades para ver publicaciones nuevas de quienes sigues.' },
        ],
        footnote: 'Compartir el orden de lectura permite mantener en privado el progreso real de cada miembro.',
        tiles: [
          { module: 'community', line: 'Organiza un debate en grupo' },
          { module: 'zones', line: 'Planifica una guía pública de lectura' },
        ],
      },
      closing: {
        statement: 'Lleva el capítulo a tu grupo de lectura.',
        nextLabel: 'Siguiente entrega, 6',
        nextName: 'Listas de lectura',
      },
    },
    publish: {
      intro: {
        eyebrow: 'Capítulo 6  Listas de lectura',
        headline: 'Comparte cómo lo leíste.',
        lede: 'Convierte una recomendación en una breve guía para quien acaba de terminar el anime. Una colección permite ordenar los libros y explicar cada elección.',
      },
      steps: {
        eyebrow: 'Un orden sugerido',
        heading: 'Empieza por el capítulo que falta.',
        lead: 'Toma The Tide Ledger como ejemplo. Un amigo quiere leer lo que se perdió antes de seguir con la historia.',
        picture: {
          name: 'publish',
          alt: 'Una hoja casi negra, doblada en tres paneles, forma un pequeño biombo. Cada panel tiene varias ventanas por las que pasa la luz. Al lado hay varias páginas sueltas.',
        },
        items: [
          { title: 'Elige la edición', body: 'Indica qué traducción consultaste.' },
          { title: 'Añade el tomo', body: 'Incluye el libro que contiene el viaje al interior.' },
          { title: 'Escribir una nota', body: 'Recomienda empezar por el capítulo 11.' },
          { title: 'Continúa la historia', body: 'Señala el capítulo 13 para el siguiente suceso nuevo.' },
          { title: 'Explica el salto', body: 'Menciona que la temporada ya mostró el capítulo 12.' },
        ],
      },
      decides: {
        eyebrow: 'Antes de compartir',
        heading: 'Lee la guía como si acabaras de llegar.',
        items: [
          {
            title: 'Título',
            body: 'Indica a qué temporada sigue la guía.',
          },
          { title: 'Spoilers', body: 'Omite en las notas el motivo de la partida del pintor.' },
          { title: 'Traducciones', body: 'Indica dónde cambia el título de un capítulo.' },
          { title: 'Público', body: 'Comprueba quién puede abrir la colección y ver las entradas de la lista.' },
          { title: 'Una segunda ruta', body: 'Deja que quien tenga prisa por avanzar salte directamente al faro.' },
        ],
      },
      elsewhere: {
        eyebrow: 'Mantener la guía al día',
        heading: 'Comprueba la ruta cuando llegue una nueva edición.',
        lead: 'Una editorial puede unir tomos o añadir una historia paralela. Conserva la ruta antigua vinculada a su edición y explica en qué difiere la nueva.',
      },
      closing: {
        statement: 'Crea una colección para el siguiente lector.',
        nextLabel: 'Siguiente sitio',
        nextName: 'Juegos',
      },
    },
  },
} satisfies MiniSite<MangaStrings>;
