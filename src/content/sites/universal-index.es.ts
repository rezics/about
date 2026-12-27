import type { MiniSite } from '../schema';
import type { IndexStrings } from './universal-index';

export default {
  id: 'universal-index',
  base: '/engine/universal-index/',
  name: 'Catálogo',
  theme: { module: 'universal-index' },
  pages: [
    {
      slug: '',
      label: 'Resumen',
      meta: {
        title: 'El catálogo de REZICS',
        description: 'Sigue un libro por sus títulos, traducciones y ediciones. Compara dos índices y cita el pasaje del ejemplar que tienes en las manos.',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: 'Cómo funciona',
      headline: 'Encuentra el libro tras un título.',
      lede: 'Un amigo recomienda una novela por su nombre japonés. Ya tienes la traducción en tu estantería. El catálogo conecta ambas.',
      alt: 'Se levanta una esquina de uno de los muchos cuadrados de papel colocados sobre una hoja oscura.',
    },
    names: {
      label: 'Títulos',
      headline: 'Tres cubiertas, una novela.',
      lead: 'El título que recuerda tu amigo solo aparece en una cubierta. Empieza por ese título, comprueba el autor y explora las ediciones.',
      names: [
        { name: '00:01', lang: 'zh-Hant', label: 'Título de la edición de Taiwán' },
        { name: '午前零時の駅', lang: 'ja', label: 'Título original en japonés' },
        { name: 'The Last Train', lang: 'en', label: 'Título en inglés' },
      ],
      caption: 'Un ejemplo ficticio. Una coincidencia solo de título también puede llevar a un libro totalmente distinto.',
    },
    people: {
      label: 'Créditos',
      headline: 'Lee la letra pequeña.',
      lead: 'En la portada interior hay tres nombres. Sigue el crédito de la parte del libro que te llamó la atención.',
      rows: [
        { title: 'El escritor', body: 'Abre la ficha del novelista para buscar el libro anterior a este.' },
        { title: 'El traductor', body: 'La edición inglesa acredita un seudónimo. El crédito puede conservar esa grafía y enlazar a otros trabajos del traductor.' },
        { title: 'El ilustrador', body: 'El mapa de las guardas pertenece a esta impresión. Comprueba quién lo dibujó antes de atribuírselo al autor.' },
      ],
      characters: 'Un nombre de la historia lleva a otro lugar. Abre Personajes desde el libro para buscar al jefe de estación.',
    },
    layers: {
      label: 'Biblioteca',
      headline: 'Elige el ejemplar que leíste.',
      lead: 'Una reseña del final, una cita de la página 217 y una nota sobre el ejemplar de bolsillo que prestaste a tu hermana van en lugares distintos.',
      alt: 'Hojas de papel gris oscuro, gris y verde se superponen con una esquina curvada hacia arriba.',
      items: [
        { title: 'La obra', body: 'Abre la novela para seguir debates sobre la historia o escribir una reseña.' },
        { title: 'La edición', body: 'Elige el idioma, la editorial y el formato. Esta es la entrada que debes citar para la página 217.' },
        { title: 'Tu ejemplar', body: 'Guarda por separado el libro de bolsillo y el electrónico en Biblioteca. Los detalles de tus ejemplares siguen en privado.' },
      ],
      aside: 'El catálogo puede describir un capítulo aunque REZICS no ofrezca su texto. Busca un enlace de lectura en la edición que quieras.',
    },
    relations: {
      label: 'Obras relacionadas',
      headline: 'Otra forma de volver a la estación.',
      lead: 'Imagina que un lector conoce al pasajero en pantalla. Estos ejemplos muestran adónde podría llevar una conexión cuando el catálogo se amplíe más allá de los libros.',
      items: [
        { id: 'shinyaku', rel: 'Secuela', name: 'First Light', line: 'El pasajero vuelve al amanecer.', kind: 'books' },
        { id: 'souyaku', rel: 'Precuela', name: 'Before Midnight', line: 'El primer turno del jefe de estación.', kind: 'books' },
        { id: 'manga', rel: 'Adaptación', name: 'Manga', line: 'Otro artista dibuja la estación desde el lado opuesto.', kind: 'manga' },
        { id: 'anime', rel: 'Adaptación', name: 'Anime', line: 'La coda abre el primer episodio.', kind: 'anime' },
        { id: 'railgun', rel: 'Historia derivada', name: 'The Ticket Office', line: 'Un empleado oye el tren, pero nunca lo ve.', kind: 'manga' },
        { id: 'vn', rel: 'Adaptación', name: 'Novela visual', line: 'El jugador puede subir al tren.', kind: 'visual-novels' },
      ],
      note: 'Estas obras son ficticias. La primera versión pública se centra en descubrir libros, series y ediciones.',
    },
    values: {
      label: 'Comparar',
      headline: 'Busca el capítulo extra.',
      lead: 'La edición de bolsillo termina con una coda titulada «The Passenger». La versión por entregas en línea termina en el capítulo doce. Abre Ediciones en la obra y compara los índices de capítulos.',
      items: [
        { title: 'Prueba otro orden', body: 'Comprueba Orden del índice. Una edición podría usar la coda como prólogo.' },
        { title: 'Comprueba ambas posiciones', body: 'Un capítulo puede aparecer dos veces en una edición. Abre la aparición que recuerdas.' },
        { title: 'Mira más allá de la primera página', body: 'Carga más capítulos antes de suponer que falta la coda. Comprueba después el índice impreso.' },
      ],
    },
    merge: {
      label: 'Citar',
      headline: 'Indica a un amigo dónde buscar.',
      lead: 'Quien tenga la misma edición de bolsillo puede consultar la página 217 sin copia digital. Dale los datos necesarios.',
      items: [
        { title: 'Busca la edición', body: 'En Citar, introduce el ISBN o pega el enlace a la entrada pública. Comprueba la editorial y la fecha.' },
        { title: 'Añade una ubicación', body: 'Escribe «The Passenger, p. 217» junto a la edición y añade la cita.' },
        { title: 'Añade un segundo pasaje', body: 'Usa Citar de nuevo para la escena anterior en el mismo andén. Dale su propio número de página.' },
        { title: 'Revisa la lista', body: 'Antes de exportar, contrasta con tu libro las fichas modificadas.' },
        { title: 'Comparte el resultado', body: 'Copia una cita en el texto y su bibliografía correspondiente. Ambos pasajes pueden remitir a una misma fuente.' },
      ],
    },
    closing: 'Descubre qué tienen en común dos ediciones.',
  },
} satisfies MiniSite<IndexStrings>;
