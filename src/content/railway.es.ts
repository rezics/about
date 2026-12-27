export const starts = [
  {
    id: 'work',
    label: 'Obra',
    start: 'Hay algo familiar en los dibujos de uno de tus juegos favoritos. ¿Dónde has visto antes ese trazo?',
    connection: 'Los créditos del juego te llevan a la ilustradora. Entre sus obras encuentras un álbum ilustrado de tu infancia. La portada te lleva de vuelta al juego.',
    opening: 'Todo empezó con un dibujo.',
    line: 'Primero fueron los dibujos.',
    return: 'Abre el juego que guardaste hace años. Alguien ha añadido un enlace a los primeros bocetos de la artista. Ahí, en la esquina de una página, está el primer dibujo de tu personaje favorito.',
  },
  {
    id: 'person',
    label: 'Persona',
    start: 'En el diálogo de una película reconoces la voz de una escritora que te encanta. Pero en el guion figura otro nombre. ¿Quién lo escribió?',
    connection: 'La escritora firmaba con dos nombres. En REZICS, ambos te llevan a sus libros y películas. En cada obra figura el nombre con el que se publicó o se estrenó.',
    opening: 'Firmaba con dos nombres.',
    line: 'Una escritora, dos nombres.',
    return: 'Abre la ficha que guardaste de la escritora. Un lector ha descubierto un tercer seudónimo en una serie de cartas. Ahora puedes leer sobre una faceta de su vida que desconocías.',
  },
  {
    id: 'question',
    label: 'Pregunta',
    start: 'Un poema menciona un río que no encuentras en el mapa. ¿Cómo lo llamaban aquí hace un siglo?',
    connection: 'Una vieja guía de campo recoge los dos nombres del río. Parte del poema para encontrar el río en el mapa. Parte del río para descubrir el poema.',
    opening: 'El río tenía otro nombre.',
    line: 'Un río cruza estas páginas.',
    return: 'Despliega el mapa que guardaste. Alguien ha añadido una grabación del poema en la lengua del lugar. Por primera vez, oyes el antiguo nombre del río.',
  },
] as const;

export const railway = {
  description:
    'REZICS es un índice compartido de obras, personas e ideas de distintas lenguas y disciplinas. Sigue los vínculos, consulta las fuentes y aporta tus hallazgos.',
  alt: 'Un portal tejido con letras da paso a una vía de tren en la Vía Láctea. Por un instante, unas estrellas lejanas dibujan un cisne. Luego se separan y forman un mapa. Más allá de un telescopio y una biblioteca brilla una estación. Bajo una pluma, sus luces se vuelven letras y luego un libro abierto.',
  cover: 'REZICS. La historia que amas. Una chispa flota sobre los raíles bajo un portal tejido con letras.',
  title: ['La historia', 'que amas.'],
  intro: 'REZICS es un índice compartido del saber. Descubre cómo se conectan obras, personas e ideas de distintas lenguas y disciplinas.',
  start: 'Sigue la luz',
  jump: 'Productos',
  calm: 'Leer sin animación',
  calmShort: 'Vista fija',
  again: 'Iniciar el viaje',
  departure: 'Salida',
  choose: 'Elige por dónde empezar',
  route: 'Sigue el vínculo',
  map: ['Lugares', 'Worlds', 'Eventos'],
  catalogue: {
    label: 'Índice',
    kicker: 'El índice',
    heading: ['Empieza', 'donde quieras.'],
    action: 'Explora el índice',
  },
  compare: {
    label: 'Vínculos',
    kicker: 'Entre disciplinas',
    heading: ['Sigue', 'el hilo.'],
    action: 'Explora los vínculos',
  },
  wiki: {
    label: 'Fuentes',
    kicker: 'Saber compartido',
    heading: ['Mira', 'más de cerca.'],
    text: '¿De dónde sale ese vínculo? Compara dos fichas en paralelo, comprueba la fuente de cada afirmación y propón una corrección en la Wiki.',
    action: 'Compara fichas',
    correction: 'Corrige un dato',
  },
  library: {
    label: 'Biblioteca',
    kicker: 'Tu biblioteca',
    summary: 'Guarda un ejemplar y vuelve a un pasaje',
    heading: ['Marca', 'tu página.'],
    text: 'Registra la edición que tienes en tu estantería, aunque solo exista en papel. Lee aquí los capítulos disponibles y retoma la lectura donde la dejaste. Tus notas son privadas.',
    action: 'Ir a la biblioteca',
  },
  realms: {
    label: 'Comunidad',
    kicker: 'Realms',
    heading: ['Encuentra', 'a tu gente.'],
    text: 'Un círculo de traducción y un club de historia pueden compartir catálogo. Cada comunidad aporta sus propias preguntas, debates y reseñas.',
    action: 'Explora comunidades',
  },
  studio: {
    label: 'Crear',
    kicker: 'Studio',
    heading: ['Escribe', 'otra línea.'],
    text: 'Empieza con un borrador privado. Publica un capítulo cuando esté listo. Un editor puede incluirlo en otra colección sin cambiar tu nombre ni una sola palabra de esa versión.',
    action: 'Explora Studio',
  },
  return: {
    label: 'Regreso',
    kicker: 'Años después',
    heading: ['Vuelve', 'a mirar.'],
    action: 'Ver todos los productos',
  },
} as const;

export const lines = [
  'Una frase que recuerdas. Un nombre en otra lengua. Una pregunta que te acompaña desde hace años. ',
  'La historia que amas. Un punto de luz a lo lejos y la primera línea de un viaje. ',
  'Juegos    /    Animación    /    Ciencia    /    Cine    /    Libros    /    Personas    /    Lugares    /    Ideas    ',
  '¿Quién creó el mundo al otro lado de la pantalla? ¿Dónde apareció el primer dibujo? ',
  'Una guía de campo    ·    Una fotografía    ·    Una marca a lápiz en el margen    ·    Un nombre en los créditos    ',
  'Otra ciudad, otra lengua, la misma pregunta. En algún lugar, alguien a quien no conoces ha anotado una respuesta. ',
  'Años después, el libro se abre por la página donde lo dejaste. En el margen, algo nuevo escrito por otra mano. ',
] as const;

export const inscription = 'Obras  ·  Personas  ·  REZICS  ·  Lugares  ·  Ideas  ·  ';
export const fields = ['Juegos', 'Ciencia', 'Personas', 'Lugares', 'Cine', 'Libros'];
