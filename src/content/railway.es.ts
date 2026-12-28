// Three fictional trails through the same index.
export const starts = [
  {
    id: 'work',
    label: 'Obra',
    question: ['¿Dónde has visto', 'este cisne antes?'],
    from: 'Travesía nocturna · Animación clave',
    credit: 'Lin Cheng',
    to: 'Al otro lado del lago · Ilustración',
    title: 'Al otro lado del lago',
    kind: 'Álbum ilustrado',
    answer: 'En aquel libro ilustrado de tu infancia.',
    evidence: 'El nombre de Lin Cheng aparece en los créditos y en la página legal del libro.',
    opening: 'El primer cisne.',
    line: 'El primer cisne.',
    return: 'Alguien encontró los primeros bocetos de Lin Cheng. En una esquina de la hoja aún está el cisne a medio dibujar.'
  },
  {
    id: 'person',
    label: 'Persona',
    question: ['¿Quién escribió', 'ese diálogo?'],
    from: 'Eco · Guion',
    credit: 'Shen Yu',
    to: 'También firma como Yu Yan',
    title: 'Aves de paso',
    kind: 'Novela',
    answer: 'Leíste sus novelas con otro nombre.',
    evidence: 'La primera edición menciona el nombre que usaba para escribir guiones.',
    opening: 'Otro seudónimo.',
    line: 'Una escritora, dos nombres.',
    return: 'Al ordenar sus cartas, una lectora descubrió una tercera firma.'
  },
  {
    id: 'question',
    label: 'Pregunta',
    question: ['¿Dónde fluye el río', 'del poema?'],
    from: 'Regreso · Nombre antiguo',
    credit: 'Luchuan',
    to: 'Hoy se llama río Blanco',
    title: 'Vías de agua',
    kind: 'Historia local',
    answer: 'En los mapas de hoy es el río Blanco.',
    evidence: 'Una antigua guía local marca los dos nombres en el mismo cauce.',
    opening: 'Escucha el nombre.',
    line: 'Un río cruza estas páginas.',
    return: 'Alguien grabó el poema en el dialecto local. Por primera vez oyes el nombre antiguo del río.'
  }
] as const;

export const railway = {
  description: 'REZICS es un índice compartido de obras, personas e ideas de distintas lenguas y disciplinas. Sigue los vínculos, consulta las fuentes y aporta tus hallazgos.',
  alt: 'Las vías cruzan un portal de letras hacia la Vía Láctea. Dos nombres coinciden. Una brújula se vuelve reloj. Años después, aparece una nota en el margen.',
  cover: 'La historia que amas. Las vías atraviesan un portal de letras.',
  title: ['La historia', 'que amas.'],
  intro: 'Un índice del conocimiento que escribimos entre todos.',
  start: 'Entrar en la historia',
  jump: 'Productos',
  calm: 'Leer sin animación',
  calmShort: 'Vista fija',
  again: 'Iniciar el viaje',
  departure: 'Salida',
  choose: 'Elige por dónde empezar',
  route: 'Sigue el vínculo',
  acts: [
    'Salida',
    'Descubrir',
    'Guardar',
    'Volver'
  ],
  catalogue: {
    label: 'Índice',
    action: 'Explora el índice'
  },
  compare: {
    label: 'Vínculos',
    action: 'Explora los vínculos'
  },
  wiki: {
    label: 'Fuentes',
    heading: '¿De dónde viene ese nombre?',
    action: 'Compara fichas',
    correction: 'Corrige un dato'
  },
  library: {
    label: 'Biblioteca',
    summary: 'Guarda un ejemplar y vuelve a un pasaje',
    heading: ['Hay historias que lees', 'una y otra vez.'],
    action: 'Ir a la biblioteca'
  },
  realms: {
    label: 'Comunidad',
    heading: ['En otra ciudad, alguien', 'abre la misma página.'],
    action: 'Explora comunidades'
  },
  studio: {
    label: 'Crear',
    heading: '¿Qué escribió en el margen?',
    action: 'Explora Studio'
  },
  return: {
    label: 'Regreso',
    kicker: 'Años después',
    heading: ['Tu historia', 'continúa.'],
    action: 'Ver todos los productos'
  }
} as const;

export const lines = [
  'Una frase que recuerdas. Un nombre en otra lengua. Una pregunta que te acompaña desde hace años. ',
  'La historia que amas.    El primer cisne.    ',
  'Juegos    /    Animación    /    Ciencia    /    Cine    /    Libros    /    Personas    /    Lugares    /    Ideas    ',
  '¿Quién creó el mundo al otro lado de la pantalla? ¿Dónde apareció el primer dibujo? ',
  'Una guía de campo    ·    Una fotografía    ·    Una marca a lápiz en el margen    ·    Un nombre en los créditos    ',
  'Otra ciudad, otra lengua, la misma pregunta. En algún lugar, alguien a quien no conoces ha anotado una respuesta. ',
  'Años después, el libro se abre por la página donde lo dejaste. En el margen, algo nuevo escrito por otra mano. '
] as const;

export const inscription = 'Obras  ·  Personas  ·  REZICS  ·  Lugares  ·  Ideas  ·  ' as const;

export const fields = [
  'Juegos',
  'Ciencia',
  'Personas',
  'Lugares',
  'Cine',
  'Libros'
] as const;
