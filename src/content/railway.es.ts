export const railway = {
  description: 'REZICS es un índice compartido de obras, personas e ideas de distintas lenguas y disciplinas. Sigue los vínculos, consulta las fuentes y aporta tus hallazgos.',
  alt: 'Tras un portal de letras, las palabras se elevan de las vías y trazan un mapa estelar. Por el ocular se ve una biblioteca. La brújula en la cubierta de un libro se convierte en el reloj de una estación. Al salir de la estación, la luz del alba se vuelve pluma y escribe de nuevo la primera frase.',
  cover: 'La historia que amas. Las vías atraviesan un portal de letras.',
  title: [ 'La historia', 'que amas.' ],
  intro: 'Un índice abierto que conecta obras y personas',
  start: 'Entrar en la historia',
  jump: 'Productos',
  calm: 'Leer sin animación',
  calmShort: 'Vista fija',
  again: 'Iniciar el viaje',
  acts: [ 'Inicio', 'Explorar', 'Biblioteca', 'Comunidad', 'Escribir' ],
  catalogue: { passages: [ 'Pasas la última página', 'La historia sigue' ], action: 'Seguir explorando' },
  compare: { heading: [ '¿Cuál es tu', 'próxima parada?' ] },
  wiki: {
    heading: [ 'Una obra que amas', 'te lleva a la siguiente.' ],
    action: 'Explorar el índice'
  },
  library: {
    label: 'Biblioteca',
    summary: 'Guarda un ejemplar y vuelve a un pasaje',
    heading: [ 'Libros pendientes', 'La página que dejaste' ],
    action: 'Estantes y progreso de lectura'
  },
  realms: { heading: [ 'A ti también', 'te gusta.' ], action: 'Conocer a otros lectores' },
  studio: {
    heading: [ 'Esta página', 'la escribes tú.' ],
    action: 'Explorar herramientas de escritura'
  },
  return: { heading: 'Continuará', action: 'Ver todos los productos' }
} as const;

export const lines = [
  'Cada página da paso a otra historia.    ',
  'La historia que amas.    Continuará    ',
  'Juegos    /    Animación    /    Ciencia    /    Cine    /    Libros    /    Personas    /    Lugares    /    Ideas    ',
  'Muchas lenguas, un mismo mundo. Quienes leen y quienes escriben se encuentran en las obras que aman.    ',
  'Libros pendientes    La página que dejaste    ¿Dónde empieza tu próxima historia?    ',
  'Pasas la última página    La historia sigue    A ti también te gusta.    ',
  'Esta página la escribes tú.    Un índice abierto que conecta obras y personas    '
] as const;

export const inscription = 'Obras  ·  Personas  ·  REZICS  ·  Lugares  ·  Ideas  ·  ' as const;

export const fields = [ 'Juegos', 'Ciencia', 'Personas', 'Lugares', 'Cine', 'Libros' ] as const;
