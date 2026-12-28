import type { MiniSite } from '../schema';
import type { EngineStrings } from './engine';

export default {
  id: 'engine',
  base: '/engine/',
  name: 'Cómo funciona',
  next: 'universal-index',
  pages: [
    {
      slug: '',
      label: 'Resumen',
      meta: {
        title: 'Cómo funciona REZICS',
        description: 'Sigue la pista de un capítulo perdido desde una edición de bolsillo hasta un club de lectura. Explora el catálogo, compara fuentes y elige un espacio para escribir.',
      },
    },
  ],
  strings: {
    hero: {
      headline: ['Sigue las pistas', 'de cada obra.'],
      lede: 'Una novela puede tener dos finales. Descubre cómo REZICS conecta las ediciones, los capítulos y las personas que los leen.',
      example: 'Terminas una novela en un andén vacío. Tu amigo recuerda que alguien se bajaba del tren. Ambos leísteis el mismo libro.',
    },
    config: {
      label: 'The Last Train',
      headline: 'Abre ambos ejemplares.',
      lead: 'Busca el libro en REZICS. En Ediciones, compara los capítulos de la versión por entregas en línea y la edición de bolsillo de tu amigo.',
      items: [
        { title: 'Por entregas en línea', body: 'A medianoche, el jefe de estación cierra la verja. El horario está en blanco.' },
        { title: 'Edición de bolsillo', body: 'Un tren llega poco después de medianoche. Baja un pasajero.' },
        { title: 'Comprueba el orden', body: 'La edición de bolsillo tiene los mismos doce capítulos y una coda titulada «The Passenger».' },
        { title: 'Comprueba la fuente', body: 'Tu amigo encuentra la coda en la página 217. El índice confirma el título y la posición.' },
        { title: 'Vuelve al debate', body: 'Cita la edición de bolsillo y la página en tu respuesta. Así otra persona podrá comprobar el final en su propio ejemplar.' },
      ],
      note: 'Si falta un capítulo en el catálogo, quizá aún nadie lo haya añadido. Consulta el libro antes de sacar conclusiones.',
    },
    statement: ['Un capítulo puede tener página en REZICS', 'aunque solo exista en un libro impreso.'],
    modules: {
      label: 'Cómo funciona',
      headline: 'Sigue al pasajero.',
      lead: 'La coda da al club un nuevo final que debatir. También inspira a alguien a escribir otra historia.',
      roles: {
        'universal-index': 'Busca la edición con la coda',
        community: 'Pregunta quién vio al pasajero',
        zones: 'Crea una guía para el club',
        create: 'Escribe otro final',
        trust: 'Comprueba las pruebas',
      },
    },
    picker: {
      label: 'Espacios de trabajo',
      headline: 'Trae tu propia pregunta.',
      lead: 'Elige una tarea para abrir su guía. REZICS está en desarrollo. Los libros y las novelas alojadas son el centro de la primera versión.',
      legend: 'Guías de espacios de trabajo',
      listTitle: 'Explora {kind}',
      link: 'Lee sobre {kind}',
      note: 'Guarda un espacio de trabajo en favoritos para empezar allí la próxima vez. Para compartir algo que creaste, usa el enlace a la obra terminada.',
    },
    parts: {
      label: 'Más allá de los libros',
      headline: 'Una pista puede llevarte a otro campo.',
      lead: 'Imagina que vuelves a encontrar la estación en una película u oyes la melodía de salida en un juego. Estas son preguntas que un índice más amplio podría ayudarte a responder.',
      toggle: 'Explora más conexiones',
      example: 'Por ejemplo',
      examples: {
        identity: 'Un novelista también escribe un juego. ¿Qué créditos le corresponden?',
        names: '¿Qué título usó quien tradujo la obra para la estación?',
        editions: '¿Qué impresión incluye el mapa en las guardas?',
        credits: '¿Quién compuso la melodía y quién la interpretó?',
        relations: '¿Qué adaptación toma su escena final de la edición de bolsillo?',
        facets: '¿Qué novelas de misterio traducidas transcurren en trenes nocturnos?',
        ratings: '¿El club puntuó la historia o la traducción?',
        discussion: '¿Qué lectores se fijaron en un segundo pasajero?',
        wiki: '¿En qué pasaje se nombra la estación?',
        lists: '¿Leerías la coda antes o después de ver la película?',
        progress: '¿Dónde dejaste la versión por entregas antes de pasar al papel?',
        follow: '¿Quieres novedades del autor o debates sobre el libro?',
        offers: '¿Qué edición vende una tienda concreta?',
        specs: '¿Funciona la adaptación interactiva en tu dispositivo?',
        schedule: '¿Cuándo se reúne el club de lectura para comentar el último capítulo?',
      },
    },
    closing: 'Encuentra por dónde empezar.',
  },
} satisfies MiniSite<EngineStrings>;
