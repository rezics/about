import type { MiniSite } from '../schema';
import type { GamesStrings } from './games';

const strings: GamesStrings = {
  closingBody: 'Estas herramientas están en desarrollo. Explora las diferencias de contenido y requisitos de instalación entre ediciones.',
  pictures: {
    hero: 'Sobre un fondo blanco cálido, una lámina azul grande se abre en abanico desde una esquina en tonos azules, violetas y verde azulado.',
    store: 'Una hoja azul claro atraviesa una ranura cortada en una lámina azul y se curva suavemente en la parte inferior.',
    library: 'Una caja baja de papel azul tiene una fila de ranuras. Sobresalen hojas azules, celestes, rosas y verdes, y la última ranura está vacía.',
    guides: 'Una tira larga de papel azul está plegada varias veces. Los tres primeros pliegues están abiertos y los demás forman una pila cubierta por una hoja blanca.',
    creators: 'Una lámina azul doblada forma un pequeño puesto. A su lado hay una hoja violeta y otra celeste.',
  },
  example: {
    langNames: { zh: 'Chino tradicional', ja: 'Japonés', en: 'Inglés' },
    platforms: { pc: 'PC', console: 'Consola', handheld: 'Consola portátil', mobile: 'Móvil' },
    editions: { std: 'Edición estándar', deluxe: 'Edición deluxe', complete: 'Edición completa' },
    releases: [
      { id: 'pc-std', platform: 'pc', edition: 'std', langs: ['zh', 'ja', 'en'] },
      { id: 'pc-deluxe', platform: 'pc', edition: 'deluxe', langs: ['zh', 'ja', 'en'] },
      { id: 'console-std', platform: 'console', edition: 'std', langs: ['ja', 'en'] },
      { id: 'console-complete', platform: 'console', edition: 'complete', langs: ['zh', 'ja', 'en'] },
      { id: 'handheld-asia', platform: 'handheld', edition: 'std', region: 'Edición asiática', langs: ['zh', 'ja'] },
      { id: 'handheld-japan', platform: 'handheld', edition: 'std', region: 'Edición japonesa', langs: ['ja'] },
      { id: 'handheld-complete', platform: 'handheld', edition: 'complete', langs: ['ja'] },
      { id: 'mobile-std', platform: 'mobile', edition: 'std', langs: [], state: 'Anunciado' },
    ],
  },

  landing: {
    hero: {
      headline: 'Encuentra la edición adecuada.',
      lede: 'El juego tiene traducción al chino. ¿La incluye tu edición portátil? Prueba el ejemplo de The Tide Ledger.',
    },
    releases: {
      label: 'Una aventura ficticia',
      headline: 'Un juego, varias respuestas.',
      lead: 'Elige idioma y plataforma. Las ediciones resaltadas incluyen ambos. Cambia a inglés en la misma portátil para ver dónde falta la traducción.',
      items: [
        { id: 'handheld-asia', title: 'Portátil', body: 'La edición Asia incluye chino tradicional y japonés. La edición Japón solo indica japonés.' },
        { id: 'pc-std', title: 'PC', body: 'Tanto Standard como Deluxe incluyen inglés, japonés y chino tradicional.' },
        { id: 'console-complete', title: 'Consola', body: 'La edición Complete añade chino tradicional a los idiomas de Standard.' },
        { id: 'mobile-std', title: 'Móvil', body: 'El anuncio no detalla los idiomas. Una coincidencia en PC no dice nada sobre esta versión.' },
      ],
      caption: 'Compara las cuatro plataformas',
      link: 'Prueba la tabla de ediciones',
    },
    versions: {
      text: 'Un paquete de idioma tiene su propia versión.',
      more: 'Comprueba qué versión del juego necesita.',
    },
    store: {
      label: 'Complementos',
      headline: 'El capítulo del faro viene aparte.',
      lead: 'El lote de consola incluye el capítulo extra. La edición de PC lo ofrece como complemento. Comprueba el juego base y la versión necesaria antes de elegir un paquete.',
      link: 'Consulta el contenido del lote',
    },
    pages: {
      label: 'Jugar y contribuir',
      headline: 'De la primera instalación a la reseña.',
      lines: {
        releases: 'Comprueba los detalles de la edición',
        store: 'Busca un paquete para el juego base',
        library: 'Encuentra tus partidas en Launcher',
        reviews: 'Indica qué versión jugaste',
        guides: 'Escribe una pista para una escena',
        creators: 'Da crédito a quien creó un sprite',
      },
    },
    connections: {
      label: 'Por el índice',
      headline: 'Reconoce una escena de otra obra.',
      lead: 'El barco de este juego ficticio apareció primero en una novela. Sigue la música, las ilustraciones o la historia para ver dónde cambió.',
      tiles: [
        { to: 'visual-novels', line: 'Busca una traducción para la edición de PC' },
        { to: 'books', line: 'Elige un camino en un librojuego' },
        { to: 'anime', line: 'Sigue la grabación del piano' },
        { to: 'manga', line: 'Lee el capítulo que falta' },
        { to: 'software', line: 'Consulta los requisitos de una herramienta' },
      ],
    },
    closing: 'Elige una edición y comprueba los complementos.',
  },

  releases: {
    hero: {
      headline: 'Comprueba la plataforma y el idioma a la vez.',
      lead: 'El título de la caja puede llegar más lejos que la traducción del contenido. Compara las ediciones de este juego ficticio.',
    },
    filter: {
      label: 'Tabla de ediciones',
      headline: 'Prueba otra plataforma.',
      lead: 'En portátil, la edición Asia indica chino tradicional. Cambia a consola y busca la edición Complete.',
      groups: { lang: 'Idioma del texto', platform: 'Plataforma' },
      clear: 'Borrar filtros',
      none: 'Sin ediciones registradas',
      result: 'Ediciones coincidentes · {count}',
      resultNone: 'Ninguna edición incluye ambas opciones.',
      corner: 'Edición',
      caption: 'The Tide Ledger · Ejemplos de ediciones e idiomas del texto',
    },
    states: {
      label: 'Pruebas',
      headline: 'Interpreta la fecha en su contexto.',
      lead: 'La fuente de un lanzamiento previsto puede decir poco sobre lo que se puede conseguir hoy.',
      items: [
        { title: 'Anuncio', body: 'Identifica el juego y la plataforma que mencionó la distribuidora.' },
        { title: 'Calendario', body: 'Conserva la fecha propuesta junto al anuncio.' },
        { title: 'Edición', body: 'Comprueba qué edición recibieron los jugadores.' },
        { title: 'Retraso', body: 'Busca una fecha posterior de la misma distribuidora.' },
        { title: 'Retirada de la tienda', body: 'Una tienda puede retirar la ficha aunque un jugador conserve su copia.' },
      ],
    },
    languages: {
      label: 'Idioma',
      headline: 'Mira más allá del título traducido.',
      lead: '¿Puedes leer los menús, escuchar los diálogos o seguir los subtítulos? Comprueba el idioma de cada parte que necesites.',
      items: [
        { title: 'Texto incluido', body: 'Consulta la edición de tu plataforma y región.' },
        { title: 'Parche aparte', body: 'Comprueba la edición de origen, quién tradujo el texto y qué parte de la historia cubre.' },
        { title: 'Actualización posterior', body: 'Confirma qué versión añadió el idioma antes de contar con él.' },
      ],
    },
    bundles: {
      label: 'Índice',
      headline: 'Mira qué incluye la edición Complete.',
      lead: 'En este ejemplo, el lote incluye el juego base, una expansión y una banda sonora. Una nueva adaptación y un mod tienen requisitos propios.',
      tiles: [
        { title: 'Complete', body: 'Un lote para consola' },
        { title: 'Juego base', body: 'La historia del puerto' },
        { title: 'Expansión', body: 'Un nuevo capítulo en el faro' },
        { title: 'Banda sonora', body: 'La grabación del trío' },
        { title: 'Remake', body: 'Otra versión de la historia' },
        { title: 'Módulo', body: 'Requiere la edición original de PC' },
      ],
      caption: 'Ejemplo de contenido de The Tide Ledger. Consulta la ficha de tu edición.',
    },
    requirements: {
      label: 'Compatibilidad',
      headline: 'Comprueba a qué versión corresponden las pruebas.',
      lead: 'Las especificaciones de la distribuidora y la experiencia de un jugador responden a preguntas distintas.',
      tiles: [
        { title: 'Distribuidora', body: 'Plataforma de destino y requisitos' },
        { title: 'Informe de un jugador', body: 'Equipo, ajustes y versión probados' },
        { title: 'Sin confirmar', body: 'Sin pruebas para esta configuración' },
      ],
    },
    offers: {
      text: 'Un mismo título',
      more: 'puede requerir otra instalación.',
      note: 'Contrasta los requisitos del paquete con tu versión antes de elegir un mod.',
    },
    closing: 'Sigue una edición del catálogo a tu dispositivo.',
  },

  store: {
    hero: {
      headline: 'Busca el capítulo extra.',
      lead: 'El faro aparece en el lote de consola. Tu copia de PC termina en el puerto. Comprueba qué necesita una expansión aparte.',
    },
    checkout: {
      label: 'Contenido del lote',
      headline: 'Comprueba qué viene con el juego.',
      lead: 'Empieza por Contenido en la edición de tu plataforma. El nombre del lote solo es una pista.',
      items: [
        { title: 'Juego base', body: 'Busca la historia original en la lista.' },
        { title: 'Expansión', body: 'Comprueba si el capítulo extra funciona por sí solo.' },
        { title: 'Plataforma', body: 'Confirma que el paquete sea para tu dispositivo.' },
        { title: 'Región', body: 'Comprueba la edición distribuida donde obtuviste tu copia.' },
        { title: 'Idioma', body: 'Busca el idioma del capítulo extra además del de la historia principal.' },
        { title: 'Versión del juego', body: 'Compara la versión necesaria con la instalación que usas.' },
        { title: 'Otros paquetes', body: 'Comprueba si falta un entorno de ejecución o un segundo complemento.' },
        { title: 'Fuente', body: 'Busca una referencia a las notas de versión de la distribuidora.' },
      ],
    },
    purchase: {
      label: 'Un ejemplo',
      headline: 'Busca los requisitos de un paquete de idioma.',
      lead: 'El paquete y el juego tienen números de versión distintos. Compruébalos juntos.',
      steps: [
        { title: 'Juego', body: 'The Tide Ledger' },
        { title: 'Edición', body: 'PC Standard' },
        { title: 'Complemento', body: 'Lighthouse' },
        { title: 'Paquete', body: 'Versión 3.1' },
        { title: 'Requiere', body: 'Juego 1.0' },
        { title: 'Comprobar', body: 'Versión instalada' },
      ],
    },
    keep: {
      label: 'Paquetes de idioma',
      headline: 'Busca una traducción que se venda por separado.',
      lead: 'En la guía de juegos, Ediciones muestra los idiomas indicados para cada edición. Una traducción aparte puede faltar en esos resultados.',
      more: 'Usa Mostrar todos los idiomas con tu plataforma seleccionada. Abre la edición y consulta Parches, paquetes de idioma y otros paquetes.',
    },
    privacy: {
      text: 'Una compra puede figurar en Biblioteca',
      more: 'antes de que el juego llegue a este equipo.',
      note: 'Anotar dónde compraste una copia te ayuda a encontrarla de nuevo. La tienda sigue controlando la descarga.',
    },
    refuses: {
      label: 'Cuatro resultados posibles',
      headline: 'Decide qué te falta.',
      items: [
        { title: 'Incluido', body: 'El lote indica el capítulo y el idioma que buscas.' },
        { title: 'Aparte', body: 'El capítulo necesita un paquete para tu edición.' },
        { title: 'Otra versión', body: 'El paquete indica una versión anterior del juego. Consulta las notas de compatibilidad del autor.' },
        { title: 'Sin confirmar', body: 'La ficha omite la versión necesaria. Busca otra fuente.' },
      ],
    },
    closing: 'Comprueba el juego base antes de elegir un paquete.',
  },

  library: {
    hero: {
      headline: 'Un título, dos instalaciones.',
      lead: 'Guardas una versión traducida y la original en el mismo PC. ¿Qué instalación tiene la partida del domingo pasado?',
    },
    status: {
      label: 'Busca el registro adecuado',
      headline: 'Empieza por la pregunta que necesitas responder.',
      items: [
        { title: 'Qué edición', body: 'El catálogo identifica la plataforma y la versión.' },
        { title: 'Qué copia', body: 'Biblioteca guarda un registro personal de la edición y de dónde la obtuviste.' },
        { title: 'Qué instalación', body: 'Launcher guarda el programa, la carpeta de trabajo y las ubicaciones de las partidas de cada copia local.' },
        { title: 'Qué ruta', body: 'El diario de lectura de una novela visual pertenece a una instalación.' },
        { title: 'Cuánto tiempo', body: 'Footprints puede guardar un total de plataforma junto a sesiones individuales.' },
      ],
    },
    slots: {
      label: 'Notas de un jugador',
      headline: 'Dale un lugar a cada copia.',
      lead: 'La misma aventura puede estar en un cartucho y en dos carpetas distintas de un PC.',
      columns: ['Copia', 'Edición', 'Última visita'],
      rows: [
        { slot: 'Cartucho', release: 'Portátil, Asia', state: 'Travesía terminada' },
        { slot: 'Original', release: 'PC, versión 1.0', state: 'Llegada al muelle' },
        { slot: 'Traducción', release: 'PC, versión 1.2', state: 'Llegada al faro' },
      ],
      caption: 'Notas de un jugador ficticio. Un registro de compra por sí solo no dice nada de la última escena.',
    },
    together: {
      label: 'Una colección',
      headline: 'Ten presente el resto de la historia.',
      lead: 'Un grupo de lectura podría leer la novela, ver el episodio y jugar a la adaptación. Cada medio ofrece al grupo un punto de encuentro distinto.',
      tiles: [
        { to: 'games', name: 'Juego', at: 'Capítulo del faro' },
        { to: 'books', name: 'Novela', at: 'La carta' },
        { to: 'anime', name: 'Anime', at: 'Episodio ocho' },
        { to: 'manga', name: 'Manga', at: 'Capítulo 11' },
        { to: 'visual-novels', name: 'Novela visual', at: 'La ruta del pintor' },
      ],
      caption: 'Paradas sugeridas en The Tide Ledger.',
    },
    playtime: {
      label: 'Tiempo de juego',
      headline: 'Busca registros solapados.',
      lead: 'Una plataforma dice que jugaste 90 horas. Tu portátil también registró la sesión del domingo. Quizá la plataforma ya la incluya.',
      items: [
        { title: 'Total de la plataforma', body: 'Conserva el total junto a su fuente.' },
        { title: 'Sesión local', body: 'Anota la instalación y la hora en este dispositivo.' },
        { title: 'Falta la hora de inicio', body: 'Usa un día o una duración si es lo único que recuerdas.' },
        { title: 'Equipo compartido', body: 'Selecciona solo tus propias sesiones terminadas antes de enviarlas a Footprints.' },
      ],
      note: 'El tiempo registrado por sí solo no indica si terminaste la historia.',
    },
    takeout: {
      text: 'Al mover un juego',
      more: 'pueden quedar atrás las partidas.',
      note: 'Launcher está en desarrollo para Windows x64. Su guía explica cómo comprobar las carpetas de una instalación tras moverla.',
    },
    closing: 'Busca la instalación con tu última partida guardada.',
  },

  reviews: {
    hero: {
      headline: 'Di qué versión jugaste.',
      lead: 'Tu reseña describe un problema al guardar. Una actualización lo resolvió una semana después. El número de versión permite que ambos relatos sean válidos.',
    },
    versions: {
      label: 'Historial de versiones',
      headline: 'Una corrección cambia la recomendación.',
      lead: 'Compara qué probó cada jugador antes de suponer que sus informes se contradicen.',
      tiles: [
        { title: '1.0', body: 'Falla el guardado en el muelle' },
        { title: '1.1', body: 'El parche corrige ese fallo' },
        { title: '1.2', body: 'Añade un capítulo' },
        { title: '2.0', body: 'Cambia el mapa' },
        { title: 'Complete', body: 'Incluye la expansión' },
      ],
      caption: 'Historial ficticio de versiones de The Tide Ledger.',
    },
    who: {
      label: 'Público',
      headline: 'Lee la pregunta que motiva la puntuación.',
      lead: 'A un grupo puede importarle la calidad de la traducción. Otro quizá valore la aventura completa.',
      items: [
        { title: 'Objeto de la reseña', body: 'Comprueba qué edición u obra eligió quien escribió la reseña.' },
        { title: 'Grupo', body: 'Busca qué público dio la puntuación.' },
        { title: 'Pruebas', body: 'Lee la reseña adjunta para entender la valoración.' },
      ],
    },
    targets: {
      label: 'Enfoque',
      headline: 'Ofrece a otro jugador un detalle útil.',
      lead: 'Elige qué parte de la experiencia quieres describir.',
      tiles: [
        { title: 'Historia', body: 'La elección en el muelle' },
        { title: 'Traducción', body: 'La redacción de la carta' },
        { title: 'Producción', body: 'El piano y las campanas del puerto' },
        { title: 'Edición', body: 'La corrección del guardado en PC' },
        { title: 'Interpretación', body: 'La voz del capitán en el doblaje' },
      ],
    },
    rules: {
      label: 'Escribir una reseña',
      headline: 'Haz una recomendación que se pueda comprobar.',
      items: [
        { title: 'Indica la configuración', body: 'Di qué plataforma y versión probaste.' },
        { title: 'Nombra los complementos', body: 'Una expansión puede explicar por qué viste otro final.' },
        { title: 'Marca los spoilers', body: 'Avisa antes de comentar la decisión final.' },
        { title: 'Fecha la observación', body: 'Una actualización posterior puede cambiar lo que encuentre el siguiente jugador.' },
      ],
    },
    talk: {
      text: 'Una reseña describe tu experiencia.',
      more: 'Una corrección necesita una fuente.',
      note: 'Usa la wiki para proponer un cambio en los requisitos indicados. Aporta la fuente de la versión corregida.',
    },
    closing: 'Dirige la reseña al público adecuado.',
  },

  guides: {
    hero: {
      headline: 'Una pista para una versión.',
      lead: 'El barco no está en el muelle. Antes de revelar la solución, comprueba el capítulo y la edición del jugador.',
    },
    fog: {
      label: 'Primera pista',
      headline: 'Deja la respuesta para después.',
      lead: 'Indica al jugador hacia dónde mirar. Pon la solución completa en otra sección con un aviso claro.',
    },
    guides: {
      label: 'Versiones',
      headline: 'El mapa ampliado cambia el desembarcadero de lugar.',
      lead: 'Una guía de la versión 1.0 dirige a los jugadores al este. En la versión 2.0 se abre una pasarela al oeste.',
      more: 'Da indicaciones para cada versión y di si usaste la expansión del faro.',
    },
    rules: {
      label: 'Wiki',
      headline: 'Convierte la observación de un jugador en una corrección.',
      items: [
        { title: 'Busca la edición', body: 'Identifica la versión de PC y los complementos implicados.' },
        { title: 'Busca una fuente', body: 'Busca el mapa en las notas de versión.' },
        { title: 'Comprueba la entrada', body: 'Compara la ubicación actual con esa fuente.' },
        { title: 'Propón un cambio', body: 'Incluye la versión y señala el mapa correspondiente.' },
        { title: 'Revisa el resultado', body: 'Sigue la propuesta en Historial y responde a otras pruebas.' },
      ],
    },
    adaptations: {
      label: 'Otras versiones',
      headline: 'Sigue al barco por las adaptaciones.',
      lead: 'La novela original describe una carta. El juego te permite dejarla cerrada. Sigue cada escena hasta la obra que la cuenta.',
      chain: [
        { to: 'books', name: 'Novela', line: 'La carta llega al puerto' },
        { to: 'manga', name: 'Manga', line: 'El pintor viaja al interior', rel: 'De la novela' },
        { to: 'anime', name: 'Anime', line: 'Suena un piano en el muelle', rel: 'De la novela' },
        { to: 'visual-novels', name: 'Novela visual', line: 'La carta abre una ruta', rel: 'De la novela' },
        { to: 'games', name: 'Juego', line: 'El barco zarpa al amanecer', rel: 'Del anime' },
      ],
      note: 'El orden sugerido puede diferir del de publicación. Explica el que elegiste.',
      caption: 'Un ejemplo entre las obras ficticias de The Tide Ledger.',
    },
    zone: {
      text: 'Un club puede comparar rutas',
      more: 'y compartir una guía con quienes llegan.',
      note: 'Usa un Realm para el debate. Una Zone puede presentar la guía y su orden de lectura.',
    },
    closing: 'Cita la versión que respalda la corrección.',
  },

  creators: {
    hero: {
      headline: 'Da crédito a quien dibujó el sprite.',
      lead: 'El farero aparece en una pantalla de título y en un juego. Empieza por la ilustración y comprueba qué versión usa el juego.',
    },
    rights: {
      label: 'Recursos creativos',
      headline: 'Sigue la imagen hasta su origen.',
      items: [
        { title: 'Ilustración', body: 'Identifica la ilustración o la hoja de sprites original.' },
        { title: 'Autor', body: 'Guarda con la obra el nombre y la función que figuran en los créditos.' },
        { title: 'Versión', body: 'Comprueba el formato y el tamaño del archivo usado en esta edición.' },
        { title: 'Condiciones', body: 'Busca las condiciones citadas para el archivo exacto que quieres usar.' },
      ],
    },
    ledger: {
      label: 'Una hoja de sprites',
      headline: 'Contrasta la cuadrícula con el archivo.',
      rows: [
        { label: 'El farero' },
        { label: '128 × 64 px', op: 'Hoja' },
        { label: '4 × 2', op: 'Cuadrícula' },
        { label: '32 × 32 px', op: 'Celda' },
        { label: '8 celdas', op: 'Total', total: true },
        { label: '6 fotogramas en el ciclo de marcha' },
      ],
      note: 'Una hoja de ocho celdas puede contener una animación de seis fotogramas. Dos celdas pueden guardar poses para otra escena.',
      reserve: 'Una revisión más grande con la misma cuadrícula puede usar otro tamaño de celda.',
      caption: 'Ejemplo de ilustración de The Tide Ledger.',
    },
    name: {
      label: 'Créditos',
      headline: 'Sigue un nombre por varias obras.',
      lead: 'La misma persona podría dibujar una cubierta y diseñar un personaje para la adaptación. Cada crédito debe describir qué función desempeñó.',
      tiles: [
        { to: 'games', name: 'Juego', role: 'Dibujo de sprites' },
        { to: 'books', name: 'Novela', role: 'Ilustración de cubierta' },
        { name: 'Banda sonora', role: 'Ilustración de carátula' },
        { to: 'anime', name: 'Anime', role: 'Diseño de personajes' },
      ],
      caption: 'Posibles créditos de un solo artista.',
    },
    home: {
      label: 'Versiones',
      headline: 'Deja una referencia útil para el siguiente artista.',
      lead: 'Pon título a la ilustración, indica quién la creó y enlaza la versión usada en el juego.',
      more: 'Si una edición posterior cambia la cuadrícula, anota las nuevas dimensiones con esa versión y conserva la fuente anterior.',
    },
    rules: {
      text: 'Una vista previa ayuda a identificar la ilustración.',
      more: 'El archivo tiene sus propias condiciones.',
      note: 'Consulta la fuente del propio archivo. La vista previa de una galería puede tener condiciones distintas.',
    },
    closing: 'Compara la ilustración con el archivo que tienes.',
  },
};

export default {
  id: 'games',
  base: '/games/',
  name: 'Juego',
  theme: { kind: 'games' },
  next: 'software',
  pages: [
    {
      slug: '',
      label: 'Resumen',
      meta: {
        title: 'Juegos por edición y plataforma',
        description:
          'Prueba la tabla de ediciones de una aventura ficticia. Combina un idioma y una plataforma y comprueba el contenido de esa edición.',
      },
    },
    {
      slug: 'releases',
      label: 'Ediciones',
      meta: {
        title: 'Elige una edición a la que puedas jugar',
        description:
          'Comprueba la región, la plataforma, el idioma y los capítulos incluidos en una misma edición antes de buscar un parche.',
      },
    },
    {
      slug: 'store',
      label: 'Complementos',
      meta: {
        title: 'Consulta el contenido de un lote de juegos',
        description:
          'Mira qué incluye el juego base, si una expansión necesita otro paquete y qué versión requiere un paquete de idioma.',
      },
    },
    {
      slug: 'library',
      label: 'Biblioteca de juegos',
      meta: {
        title: 'Encuentra la copia adecuada de un juego',
        description:
          'Distingue una compra en Biblioteca de las instalaciones locales, partidas y mods de Launcher.',
      },
    },
    {
      slug: 'reviews',
      label: 'Reseñas',
      meta: {
        title: 'Reseña la versión que jugaste',
        description:
          'Indica la plataforma y la versión de tu reseña para que otro jugador pueda comprobar si un cambio le afecta.',
      },
    },
    {
      slug: 'guides',
      label: 'Guías',
      meta: {
        title: 'Escribe una guía para una versión concreta del juego',
        description:
          'Identifica la escena, la edición y el contenido opcional antes de dar una pista o proponer una corrección.',
      },
    },
    {
      slug: 'creators',
      label: 'Creadores',
      meta: {
        title: 'Reconoce la autoría del arte de un juego',
        description:
          'Sigue un sprite desde una escena hasta su autor, la versión del archivo y su fuente.',
      },
    },
  ],
  strings,
} satisfies MiniSite<GamesStrings>;
