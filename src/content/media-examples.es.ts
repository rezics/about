import type { PartId } from './schema';

// Fictional examples shared by the episode and reading guides to The Tide Ledger.
export const cues = {
  action: 'Sigue los dos pasajes',
  title: 'Dos escenas, una melodía.',
  episode: 'The Tide Ledger · Episodio 8',
  intro: 'Compara los créditos de «Low Tide» al principio y al final de la travesía.',
  scenes: [
    {
      time: '02:14', title: 'El barco zarpa',
      sound: 'Un piano suena sobre las campanas del puerto.',
      credit: 'Solo composición',
      evidence: 'La hoja musical identifica la melodía. Aún se desconoce al intérprete.',
    },
    {
      time: '18:32', title: 'El barco llega',
      sound: 'La misma melodía suena en la otra orilla.',
      credit: 'Grabación identificada',
      evidence: 'Los créditos finales nombran a The Quay Trio. El libreto del álbum sitúa su toma en la pista cuatro.',
    },
  ],
  conclusion: 'Una grabación está confirmada. Un oyente con una fuente para la primera interpretación podría ayudar a identificar la otra.',
  link: 'Comprueba los créditos',
};

export const readingRoutes = {
  series: 'The Tide Ledger · Tomo 3',
  title: 'Elige un capítulo tras el episodio ocho.',
  intro: 'El final llega al capítulo 12 y vuelve al 10 para la última escena. ¿Qué parte te gustaría leer primero?',
  choices: [
    { chapter: 11, label: 'Lee la historia que falta', note: 'Empieza en el capítulo 11 para seguir el viaje del pintor al interior. Puedes saltarte el desembarco ya conocido del capítulo 12 y retomar la historia en el 13.' },
    { chapter: 13, label: 'Sigue después del final', note: 'Empieza en el capítulo 13. El barco ha llegado y el faro es el primer lugar que la temporada no visita.' },
  ],
  start: 'Empieza aquí',
  link: 'Compara las escenas',
};

export const bookNotes: Partial<Record<PartId, string>> = {
  identity: 'Busca un título traducido y comprueba el autor original antes de guardar la obra.',
  editions: 'Compara los índices de la versión por entregas y la de bolsillo. Un capítulo puede cambiar de lugar o aparecer dos veces.',
  credits: 'Consulta quién tradujo esta edición y busca otros libros en los que trabajó.',
  relations: 'Sigue una adaptación hasta el tomo en que se basa.',
  progress: 'Guarda tu posición en el ejemplar que lees. Un amigo que abra la misma edición verá su propio progreso.',
  ratings: 'Comprueba si una reseña trata de la historia o de la redacción de una traducción.',
  wiki: 'Cita la página de tu ejemplar al proponer una corrección.',
  lists: 'Organiza un club de lectura añadiendo el libro dos veces, con un punto de parada distinto cada semana.',
};
