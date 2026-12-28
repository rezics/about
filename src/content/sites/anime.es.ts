import type { MiniSite } from '../schema';
import type { AnimeStrings } from './anime';

const site: MiniSite<AnimeStrings> = {
  id: 'anime',
  base: '/anime/',
  name: 'Anime',
  theme: { kind: 'anime' },
  pages: [
    {
      slug: '',
      label: 'Inicio',
      meta: {
        title: 'El anime y la música de una escena',
        description:
          'Sigue una melodía en un episodio ficticio. Compara dos pasajes, comprueba el montaje y vuelve a la escena desde una grabación.',
      },
    },
    {
      slug: 'seasons',
      label: 'Episodios',
      meta: {
        title: 'Encuentra el montaje del episodio',
        description:
          'Identifica la temporada, el título del episodio, el especial y el montaje para situar un crédito musical.',
      },
    },
    {
      slug: 'tracking',
      label: 'Volver a ver',
      meta: {
        title: 'Vuelve a una escena en otro montaje',
        description:
          'Guarda el episodio y el minuto exacto en una nota de escucha para que otra persona pueda comprobar la escena.',
      },
    },
    {
      slug: 'discussion',
      label: 'Debate',
      meta: {
        title: 'Comenta una escena sin revelar el final',
        description:
          'Abre una conversación con el episodio y el minuto exacto. Separa las teorías sobre una canción de las propuestas para corregir sus créditos.',
      },
    },
    {
      slug: 'ratings',
      label: 'Reseñas',
      meta: {
        title: 'Reseña el episodio que viste',
        description:
          'Compara opiniones sobre una escena, un doblaje y una temporada completa. Mira a qué pregunta responde cada puntuación.',
      },
    },
    {
      slug: 'credits',
      label: 'Créditos',
      meta: {
        title: 'Busca una grabación en los créditos en pantalla',
        description:
          'Consulta la función, el intérprete y la versión del episodio para distinguir la grabación de la composición.',
      },
    },
    {
      slug: 'adaptations',
      label: 'Adaptaciones',
      meta: {
        title: 'Busca el origen de un anime',
        description:
          'Comprueba qué novela o manga citan los créditos y busca lo que la adaptación cambió de lugar u omitió.',
      },
    },
  ],
  strings: {
    common: {
      onward: 'Sigue leyendo',
      example: 'Un ejemplo de la serie ficticia The Tide Ledger.',
    },
    landing: {
      closing: {
        headline: 'Empieza por una escena que recuerdes.',
        body: 'El título de la canción y los intérpretes que figuran en los créditos pueden llevarte a la grabación, incluso sin el vídeo.',
      },
      hero: {
        headline: 'La canción suena dos veces.',
        lede: '¿Es la misma grabación? Sigue dos escenas de un anime ficticio en el catálogo de REZICS, aún en desarrollo.',
        photo: {
          src: 'hero',
          alt: 'Una larga tira de papel rosa, doblada en doce secciones, se alza sobre papel blanco cálido. Una hoja negra y otra malva sujetan un extremo.',
        },
      },
      pages: {
        eyebrow: 'Explora la serie',
        headline: 'Mira el episodio en detalle.',
        lines: [
          { slug: 'seasons', line: 'Identifica el montaje que viste' },
          { slug: 'tracking', line: 'Vuelve a la travesía' },
          { slug: 'discussion', line: 'Pregunta por una escena sin revelar el final' },
          { slug: 'ratings', line: 'Reseña el doblaje o la temporada entera' },
          { slug: 'credits', line: 'Sigue el nombre del intérprete' },
          { slug: 'adaptations', line: 'Busca el capítulo que omitió la adaptación' },
        ],
      },
      schedule: {
        eyebrow: 'Guía de episodios',
        headline: 'Un especial puede cambiar la numeración.',
        body: 'Un amigo recuerda el episodio ocho. En tu copia es el nueve. Compara el título y el montaje antes de comparar los tiempos.',
        link: 'Identifica el episodio',
        photo: {
          src: 'weeks',
          alt: 'Cuatro filas de tiras estrechas de papel rosa forman un calendario semanal. Una es malva y deja un espacio vacío.',
        },
      },
      next: { text: 'La próxima vez, empieza por la grabación.', muted: 'Puede llevar a otro oyente de vuelta al puerto.' },
      spoilers: {
        eyebrow: 'Debate',
        headline: 'Pregunta por la canción sin desvelar la escena.',
        body: 'Comparte el episodio, el montaje y el minuto exacto. Así se puede comprobar quién toca sin saber quién abre la carta.',
        link: 'Escribe una nota sobre la escena',
        photo: {
          src: 'covered',
          alt: 'Una tira de papel rosa, doblada en varias secciones, yace sobre la mesa. Una hoja negra, con una esquina apenas levantada, cubre la parte final.',
        },
      },
      parts: {
        eyebrow: 'Las pruebas',
        headline: 'Qué incluir en una nota sobre la escena.',
        lead: 'Incluso sin vídeo, una referencia precisa puede ayudar a otro oyente a identificar la música.',
        notes: {
          identity: 'Comprueba el título del episodio y el montaje que viste.',
          schedule: 'Anota cuándo empieza la canción en esta versión.',
          credits: 'Distingue entre compositor, intérprete y grabación.',
          relations: 'Busca el álbum y la posición exacta de la pista.',
          progress: 'Guarda una nota de escucha para cuando vuelvas a verlo.',
          ratings: 'Una reseña del doblaje puede indicar el idioma y la versión.',
          discussion: 'Pregunta por el pasaje musical sin revelar el final.',
          wiki: 'Cita el libreto o los créditos finales al proponer un cambio.',
        },
      },
      neighbours: {
        eyebrow: 'Más allá del episodio',
        headline: 'El barco vuelve a aparecer.',
        lead: 'En papel, la carta aparece en otro momento. En el juego, quien lee puede dejarla cerrada.',
        tiles: [
          { to: 'books', label: 'Compara la publicación por entregas y la edición de bolsillo' },
          { to: 'manga', label: 'Lee el capítulo que omitió la temporada' },
          { to: 'visual-novels', label: 'Consulta una ruta traducida' },
          { to: 'games', label: 'Compara las ediciones del juego' },
        ],
      },
    },
    seasons: {
      closing: {
        headline: 'Busca la música de tu montaje.',
        body: 'Cuando sepas qué versión viste, busca la música utilizada en Obras y partes.',
      },
      head: {
        headline: 'El número de un episodio puede cambiar.',
        lede: 'Una edición de The Tide Ledger intercala un especial entre dos episodios. Otra lo deja para el final. Empieza por el título.',
      },
      marks: {
        eyebrow: 'El episodio',
        headline: 'Busca «Crossing» en tu copia.',
        rows: [
          { title: 'Serie', body: 'Comprueba la serie y el año. Una nueva adaptación puede repetir el título.' },
          { title: 'Temporada', body: 'Empieza por la temporada que transcurre en el puerto.' },
          { title: 'Episodio', body: 'Busca «Crossing» y la escena en la que zarpa un barco.' },
          { title: 'Especial', body: 'Comprueba si la distribuidora contó el especial como un episodio más.' },
          { title: 'Montaje', body: 'Al anotar el tiempo, usa la versión que viste.' },
        ],
      },
      zones: {
        eyebrow: 'Distintos montajes',
        headline: 'Cada montaje marca sus tiempos.',
        body: [
          'Un montaje abre con un muelle lleno de gente. Otro empieza con un resumen. El mismo minuto puede llevar a escenas distintas.',
          'Si un amigo ve el montaje más largo, describe las campanas del puerto además de indicar el minuto exacto.',
        ],
        photo: {
          src: 'weeks',
          alt: 'Cuatro filas de tiras estrechas de papel rosa forman un calendario semanal. Una es malva y deja un espacio vacío.',
        },
      },
      known: {
        eyebrow: 'La fuente',
        headline: 'Comprueba qué indican los créditos.',
        rows: [
          {
            title: 'Música utilizada',
            body: 'Busca en Obras y partes del episodio o de la escena.',
          },
          {
            title: 'Citas',
            body: 'Contrasta el minuto y el montaje con la fuente del crédito.',
          },
          {
            title: 'Interpretación',
            body: 'Una melodía puede aparecer en dos grabaciones distintas. Busca una toma identificada.',
          },
        ],
      },
      years: {
        eyebrow: 'Una duda pendiente',
        headline: 'Conocemos el episodio. Quizá aún no sepamos quién toca.',
        lead: 'Si los créditos solo citan la composición, deja la interpretación por confirmar. Otro oyente quizá tenga el libreto de la banda sonora.',
      },
      next: 'Facilita encontrar la escena al volver a verla.',
    },
    tracking: {
      closing: {
        headline: 'Revisa los créditos de nuevo.',
        body: 'La escena, el número de episodio y el minuto exacto ayudan a otros oyentes a identificar la interpretación.',
      },
      head: {
        headline: 'Deja una nota para cuando vuelvas a verlo.',
        lede: '«A los ocho minutos» solo sirve si encuentras el mismo episodio y montaje. Guarda varias pistas juntas para volver a la escena.',
      },
      statuses: {
        eyebrow: 'Nota de escucha',
        headline: 'Anota lo necesario para volver a encontrarla.',
        lead: 'Así podría ser una nota privada para la próxima vez.',
        rows: [
          { title: 'Episodio', body: 'Primera temporada, «Crossing».' },
          { title: 'Versión', body: 'El montaje de emisión, sin resumen.' },
          { title: 'Tiempo', body: '02:14, cuando el barco se aleja.' },
          { title: 'Sonido', body: 'Piano sobre las campanas del puerto. El siguiente pasaje empieza en la otra orilla.' },
          { title: 'Pregunta', body: '¿El segundo pasaje usa la grabación del álbum del trío?' },
        ],
      },
      seasons: {
        eyebrow: 'Orden de visionado',
        headline: 'El orden cambia según la edición.',
        tiles: [
          { title: 'Emisión', body: '«Crossing» es el episodio ocho.' },
          { title: 'Estuche', body: 'El especial va antes. Busca el episodio nueve.' },
          { title: 'Especial', body: 'Una historia independiente ambientada en el puerto.' },
        ],
      },
      rewatch: {
        eyebrow: 'Comparar montajes',
        headline: 'Vuelve a buscar las campanas.',
        lead: 'En el montaje más largo, empieza cuando zarpa el barco. Anota el nuevo tiempo aparte para que ambos podáis comprobarlo.',
      },
      lists: {
        text: 'Una nota personal te ayuda a volver.',
        muted: 'Una referencia a la escena ayuda a otra persona a escucharla.',
      },
      next: 'Comparte las pistas que encontraste con otra persona.',
    },
    discussion: {
      closing: {
        headline: 'Da a quien vea el episodio después una forma de comprobarlo.',
        body: 'Una publicación puede incluir la referencia al episodio e invitar a otro oyente a responder.',
      },
      head: {
        headline: 'Pregunta por el piano.',
        lede: '«¿Qué grabación suena cuando zarpa el barco?» indica qué escena revisar sin contar cómo termina el viaje.',
      },
      spoiler: {
        eyebrow: 'Spoilers',
        headline: 'Evita revelar el final en el título.',
        body: 'Indica el último episodio que comentas. Pon un aviso antes de hablar de hechos posteriores, sobre todo si comparas la serie con el libro.',
        photo: {
          src: 'covered',
          alt: 'Una tira de papel rosa, doblada en varias secciones, yace sobre la mesa. Una hoja negra, con una esquina apenas levantada, cubre la parte final.',
        },
      },
      position: {
        eyebrow: 'Referencia a una escena',
        headline: 'Facilita la respuesta.',
        rows: [
          { title: 'Título y montaje', body: 'Indica la temporada, el título del episodio y el montaje que viste.' },
          { title: 'Tiempo y acción', body: 'En 02:14 el barco deja el muelle. Una breve descripción ayuda a quienes ven otro montaje.' },
          { title: 'Pruebas', body: 'Cita los créditos o el libreto. Di qué detalles te quedan por verificar.' },
        ],
      },
      conversations: {
        eyebrow: 'Tres conversaciones',
        headline: 'Elige dónde plantear tu duda.',
        lead: 'La misma escena puede suscitar tres reacciones distintas.',
        rows: [
          { title: 'Debate', body: 'Pregunta por qué vuelve la melodía cuando el barco se acerca a tierra.' },
          { title: 'Reseña', body: 'Cuenta cómo cambió tu percepción de la escena el silencio previo a la música.' },
          { title: 'Corrección de la wiki', body: 'Si el libreto cita a otro intérprete, menciona esa página en tu propuesta.' },
        ],
      },
      spaces: {
        eyebrow: 'Un cineclub',
        headline: 'Dale al grupo un espacio para hablar.',
        lead: 'Un grupo puede querer una guía pública de episodios y un debate aparte para sus miembros.',
        tiles: [
          { title: 'Comunidad', body: 'Organiza las conversaciones y las normas del club.' },
          { title: 'Zone', body: 'Publica una introducción y el orden de visionado.' },
        ],
      },
      unseen: { text: 'Comparte el momento.', muted: 'Deja que quien lee descubra lo que sigue.' },
      next: 'Explica por qué recuerdas este episodio.',
    },
    ratings: {
      closing: {
        headline: 'Escribe sobre la escena en sí.',
        body: 'Descubre cómo funcionan las reseñas y puntuaciones en REZICS.',
      },
      head: {
        headline: 'La temporada y la escena merecen reseñas distintas.',
        lede: 'A alguien le puede encantar una interpretación y disgustar el final. Antes de comparar puntuaciones, comprueba qué reseñó cada persona.',
      },
      anatomy: {
        eyebrow: 'Ejemplo de un club',
        headline: 'La escena que dividió al grupo.',
        rows: [
          { title: 'Pregunta', body: '¿Qué tal funciona la música en «Crossing»?' },
          { title: 'Escala', body: 'El club usa una escala del uno al cinco.' },
          { title: 'Público', body: 'Estas son las opiniones de un club tras ver el montaje de emisión.' },
          { title: 'Respuestas', body: 'A algunos miembros les encantó que volviera el tema. Otros echaron de menos el silencio del libro.' },
          { title: 'Contexto', body: 'Una puntuación de toda la serie respondería a una pregunta más amplia.' },
        ],
      },
      episodes: {
        text: 'La misma escena',
        muted: 'puede sonar distinta con doblaje.',
        note: 'Al reseñar una interpretación, indica el idioma del audio y la versión.',
      },
      targets: {
        eyebrow: 'Tema de la reseña',
        headline: 'Cuenta qué viste.',
        lead: 'Un detalle de la versión adecuada puede ayudar a alguien a decidir qué ver.',
        rows: [
          { title: 'Historia', body: 'La carta llega antes que en la edición impresa.' },
          { title: 'Música', body: 'Una sola línea de piano vuelve a sonar en la otra orilla.' },
          { title: 'Traducción', body: 'Los subtítulos ocultan una pista que el original revela.' },
          { title: 'Episodio', body: 'La travesía ocupa un episodio.' },
          { title: 'Reparto', body: 'La voz del capitán cambia en el doblaje.' },
        ],
      },
      lists: {
        eyebrow: 'Colecciones',
        headline: 'Sugiere a un amigo por dónde empezar.',
        lead: 'Prepara una selección breve en torno al motivo de tu recomendación. Incluye una nota sobre el montaje elegido.',
        tiles: ['Primera vez', 'Escenas con piano', 'Entrevistas al reparto', 'Libro y pantalla'],
      },
      next: 'Comprueba quién participó en la interpretación.',
    },
    credits: {
      closing: {
        headline: 'Sigue la grabación hasta un álbum.',
        body: 'El orden de las pistas puede cambiar entre ediciones de la banda sonora. Comprueba el de tu copia.',
      },
      head: {
        headline: 'Una melodía puede tener varios intérpretes.',
        lede: 'El compositor escribió «Low Tide». The Quay Trio la grabó. ¿Qué toma se usó en el montaje de «Crossing»?',
      },
      record: {
        eyebrow: 'Créditos finales',
        headline: 'Lee la función junto a cada nombre.',
        rows: [
          { title: 'Composición', body: 'La música puede ser la misma en distintas interpretaciones.' },
          { title: 'Grabación', body: 'Identificar la grabación permite saber qué toma se usó en el episodio.' },
          { title: 'Intérprete', body: 'Comprueba qué músicos figuran en los créditos de la grabación.' },
          { title: 'Edición', body: 'Sigue la toma hasta un álbum. La misma grabación puede aparecer dos veces en la lista de pistas.' },
          { title: 'Pruebas', body: 'Compara los créditos del episodio con el libreto de tu edición del álbum.' },
        ],
      },
      voice: {
        eyebrow: 'Reparto',
        headline: 'El capitán tiene otra voz.',
        body: 'Para identificar una voz, empieza por el papel del personaje en este episodio. Comprueba el idioma del audio antes de buscar al actor en otra obra.',
        photo: {
          src: 'threads',
          alt: 'Una hoja rosa tiene una fila de pequeños orificios en el borde. De ellos salen tres hilos de algodón, cada uno atado a una hoja azul, malva o rosa.',
        },
      },
      studio: {
        eyebrow: 'Otra fuente',
        headline: 'Identifica el álbum que tienes en las manos.',
        lead: 'Comprueba el sello, el número de catálogo, la fecha y el formato. En una reedición, la grabación puede cambiar de pista.',
      },
      next: 'Busca en papel la obra citada en los créditos.',
    },
    adaptations: {
      closing: {
        headline: 'Vuelve a la obra que mencionan los créditos.',
        body: 'Puedes volver de la adaptación a la obra original y desde allí descubrir otras adaptaciones.',
      },
      head: {
        headline: 'Encuentra el libro en el que se basa el episodio.',
        lede: 'La novela, el manga y el anime pueden contar la misma historia. Comprueba cuál citan los créditos en pantalla.',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        headline: 'La carta llega otro día.',
        body: 'Este anime ficticio se basa en una novela. La adaptación al manga dedica un capítulo más al pintor. Una misma escena puede aparecer en distintas partes de cada obra.',
        photo: {
          src: 'sources',
          alt: 'Una hoja vertical verde oscuro, otra negra más pequeña y una rosa horizontal se superponen en capas desalineadas. A su lado hay una pequeña hoja azul.',
        },
      },
      family: {
        eyebrow: 'Obras relacionadas',
        headline: 'Una historia se ramifica en el puerto.',
        lead: 'Un título parecido es una pista. La prueba está en los créditos de la obra original.',
        tiles: [
          { kind: 'books', relation: 'Historia original', name: 'Novela' },
          { kind: 'manga', relation: 'De la novela', name: 'Manga' },
          { kind: 'anime', relation: 'De la novela', name: 'Primera temporada' },
          { kind: 'anime', relation: 'Tras la primera temporada', name: 'Segunda temporada' },
          { kind: 'books', relation: 'Sobre el pintor', name: 'Historia paralela' },
          { kind: 'games', relation: 'Del anime', name: 'Juego de aventuras' },
          { kind: 'visual-novels', relation: 'De la novela', name: 'Novela visual' },
          { kind: null, relation: 'Origen desconocido', name: 'Teatro radiofónico' },
        ],
      },
      scoped: {
        eyebrow: 'Comparar escenas',
        headline: 'Aunque hayas visto el final, quizá te falte un capítulo por leer.',
        lead: 'Anota el capítulo del manga sobre el pintor. Si pasas directamente al siguiente suceso, te perderás el motivo del viaje.',
      },
      relations: {
        eyebrow: 'Relaciones',
        headline: 'Lee el vínculo en ambos sentidos.',
        lead: 'Parte de la novela para buscar adaptaciones. Parte del episodio para comprobar su origen.',
        rows: [
          { title: 'Adaptación', body: 'La serie se basa en la novela.' },
          { title: 'Continuación', body: 'La segunda temporada continúa la primera.' },
          { title: 'Serie', body: 'Las historias del puerto siguen un mismo orden.' },
          { title: 'Remake', body: 'Una nueva producción vuelve a contar el viaje.' },
          { title: 'Historia derivada', body: 'Un personaje secundario pasa a ser protagonista.' },
        ],
      },
      orders: {
        text: 'El orden de publicación te dice cuándo.',
        muted: 'Una guía de lectura te dice por dónde empezar.',
        note: 'Al recomendar un recorrido al club, explica por qué pusiste primero la historia del pintor.',
      },
      next: 'Elige un recorrido por el manga.',
    },
  },
};

export default site;
