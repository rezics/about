import type { MiniSite } from '../schema';
import type { CreateStrings } from './create';

const strings: CreateStrings = {
  contentsLabel: 'Contenido de esta página',
  hero: {
    headline: 'Escribe el siguiente capítulo.',
    lede: 'Empieza un libro privado en Studio. Escribe un final o deja que el lector decida qué ocurre cuando llega el último tren.',
    imageAlt: 'Una encuadernación oscura sujeta páginas dobladas con cantos de colores.',
  },
  writing: {
    label: 'Primer borrador',
    headline: 'Empieza por la escena que imaginas.',
    lead: 'El jefe de estación oye un silbido mucho después de que haya partido el último tren. Puedes escribir esa escena antes de saber el título del primer capítulo.',
    facts: [
      { title: 'Empieza un libro privado', body: 'Elige Nuevo libro en Studio. Añade un título provisional y una introducción, y revisa la licencia.' },
      { title: 'Guarda la escena', body: 'Elige Nuevo capítulo y escribe unas líneas. Guardar borrador conserva esta versión en Borradores de capítulos.' },
      { title: 'Vuelve a encontrarla', body: 'Busca «silbido» en tus borradores guardados. La búsqueda incluye capítulos que aún no has colocado en el esquema.' },
      { title: 'Recupera una frase anterior', body: 'En Historial de versiones, compara los pasajes. Copia el texto anterior en tu borrador de trabajo para revisarlo.' },
      { title: 'Lee antes de ordenar', body: 'Previsualiza el capítulo. La escena guardada sigue en privado mientras decides dónde colocarla.' },
    ],
  },
  world: {
    label: 'Librojuegos',
    headline: 'Deja que el lector abra la verja.',
    lead: 'Un librojuego puede recordar una decisión y cambiar un pasaje posterior. Prueba una opción en este breve ejemplo.',
    facts: [
      { title: 'Abre la verja', body: 'Una niña sale al andén. «Cumpliste tu promesa», dice.' },
      { title: 'Toca la campana', body: 'El revisor responde con dos silbidos cortos. Se abre una ventanilla.' },
      { title: 'No te muevas', body: 'El tren se aleja. Entre los raíles hay un sobre con tu nombre.' },
      { title: 'Escribe la elección', body: 'Inserta una Elección del lector en la escena. Cada opción puede continuar aquí o llevar a otro capítulo.' },
      { title: 'Recuérdala', body: 'Guarda la opción elegida. Usa después un pasaje condicional para que reaparezcan la niña, el silbido o el sobre.' },
      { title: 'Juega por ambos caminos', body: 'Elige Jugar al borrador. Retrocede hasta la verja y prueba otro camino antes de guardar el capítulo.' },
    ],
  },
  chapters: {
    label: 'Esquema',
    headline: 'Dale un lugar a la escena.',
    lead: 'Llamaste «Silbido» al borrador. Para el índice prefieres «El pasajero». Conserva ambos títulos.',
    facts: [
      { title: 'Añade la versión guardada', body: 'Revisa el texto y la licencia. Ponle al capítulo su título público y añádelo al final del esquema privado.' },
      { title: 'Cambia el orden', body: 'Abre Editar esquema para colocar la escena después de que el jefe cierre la estación.' },
      { title: 'Prueba una revisión', body: 'Reescribe la última frase y guárdala. El esquema sigue usando la versión anterior.' },
      { title: 'Elige el reemplazo', body: 'Revisa el cambio en el esquema, compara los dos pasajes y confirma el que quieras.' },
      { title: 'Prueba la ruta', body: 'Si la historia es interactiva, sigue cada opción y comprueba que todos los destinos estén en el esquema.' },
    ],
  },
  editions: {
    label: 'Publicación',
    specimen: {
      label: 'Ejemplo de novela por entregas antes de publicar',
      items: [
        { title: 'Esquema privado', value: '13', unit: 'capítulos', note: 'Un final nuevo y una corrección del capítulo cuatro.' },
        { title: 'Ejemplar del lector', value: '12', unit: 'capítulos', note: 'El capítulo cuatro original sigue en su sitio.' },
      ],
      caption: 'Si solo publicas el capítulo trece, la corrección del cuatro sigue en privado.',
    },
    headline: 'Publica solo el nuevo final.',
    lead: 'Tus lectores esperan el capítulo trece. Aún dudas sobre un cambio en el capítulo cuatro. Elige cuánto publicar del libro.',
    facts: [
      { title: 'Añade un capítulo', body: 'Elige Revisar un capítulo para publicar. Selecciona el capítulo nuevo y relee ese texto guardado en concreto.' },
      { title: 'Comprueba la posición', body: 'Confirma dónde va, incluidos los títulos de las partes y las versiones adjuntas en otros idiomas.' },
      { title: 'Comprueba el resultado', body: 'Abre Leer desde la versión publicada. Sigue el enlace del capítulo para ver qué puede abrir un lector.' },
      { title: 'Corrige un capítulo', body: 'Cuando el capítulo cuatro esté listo, sustituye su revisión pública. Comprueba la versión actual antes de confirmar.' },
      { title: 'Mueve o cambia el título', body: 'Sustituye el índice para mover un capítulo o cambiar el título publicado.' },
      { title: 'Sustituye todo el libro', body: 'Selecciona todos los capítulos que quieras ofrecer a los lectores. Revisa las omisiones y los cambios antes de publicar.' },
    ],
    note: 'En la primera publicación, empieza por la introducción del libro. Puedes compartirla mientras todos los capítulos siguen en privado.',
  },
  copyright: {
    statement: 'Un capítulo puede empezar como ensayo.',
    sub: 'En un libro abre la historia. En otro va después del final.',
  },
  rights: {
    label: 'Colaboradores',
    headline: 'Incorpora a otro autor al libro.',
    lead: 'Un amigo escribió una publicación sobre el ferrocarril que inspiró tu historia. Quieres incluirla como epílogo.',
    facts: [
      { title: 'Elige el texto', body: 'Elige la versión guardada exacta de la publicación. El ensayo conserva su autor original.' },
      { title: 'Acuerda el uso', body: 'Si la publicación es privada, su autor da permiso para usar esa versión en este libro.' },
      { title: 'Coloca el ensayo', body: 'Ponle título en el esquema y colócalo después del último capítulo.' },
      { title: 'Valora una corrección', body: 'Si el autor revisa la publicación, decide si quieres elegir la versión nueva para el libro.' },
      { title: 'Cuando termina el acceso', body: 'Si el autor revoca el permiso, los lectores pueden perder el acceso al ensayo incluso en una edición anterior.' },
      { title: 'Sigue escribiendo', body: 'Tus capítulos son independientes del permiso para usar el epílogo.' },
    ],
  },
  sell: {
    label: 'Traducción',
    headline: 'Conserva las opciones en otro idioma.',
    lead: 'Otra palabra para «verja» debe llevar al lector a la misma niña. Revisa tanto el recorrido como el texto.',
    facts: [
      { title: 'Elige el original', body: 'En un borrador de capítulo para el nuevo idioma, abre Traducir y elige el capítulo y el idioma de origen.' },
      { title: 'Completa lo que falta', body: 'Completa las frases marcadas como Pendiente de traducción. Revisa las eliminaciones antes de aplicar los cambios.' },
      { title: 'Comprueba las opciones', body: 'Verifica que cada opción traducida tenga las reglas y el destino previstos.' },
      { title: 'Distingue las repeticiones', body: 'Si dos capítulos comparten título, compara sus posiciones en el esquema.' },
      { title: 'Adjunta el borrador', body: 'Guarda la traducción. Abre Idiomas del texto del capítulo en el capítulo original para adjuntar esa versión.' },
      { title: 'Lee ambos caminos', body: 'Juega la escena en los dos idiomas. Revisa cada texto adjunto antes de publicarlo.' },
    ],
  },
  account: {
    label: 'Comprobación final',
    headline: 'Recorre el libro por última vez.',
    lead: 'Comprueba la ruta que vas a ofrecer. Una versión jugable y otra de solo lectura pueden partir del mismo manuscrito.',
    rows: [
      { label: 'Introducción', detail: 'Comprueba el título publicado, la introducción y los enlaces opcionales al catálogo.', kind: 'paid' },
      { label: 'Capítulos', detail: 'Incluye todos los capítulos a los que pueda llevar una opción.', kind: 'deduct' },
      { label: 'Punto de partida', detail: 'Elige en qué aparición del capítulo empieza el juego.', kind: 'deduct' },
      { label: 'Primera elección', detail: 'Comprueba que quien empieza pueda elegir sin puntos ni pistas.', kind: 'deduct' },
      { label: 'Idiomas', detail: 'Revisa las versiones adjuntas y los destinos que hayan cambiado.', kind: 'net' },
      { label: 'Edición', detail: 'Lee los cambios propuestos y confirma la selección revisada.', kind: 'share' },
      { label: 'Lector', detail: 'Abre Índice y comprueba la ruta de la historia. Los lectores también pueden explorar los capítulos libremente.', kind: 'share' },
    ],
    deduct: 'Revisar la publicación de un librojuego',
    caption: 'Si se interrumpe una publicación, mantén abierta la revisión y vuelve a intentar la misma operación. Consulta Historial de publicaciones antes de hacer otro cambio.',
  },
  family: { closing: 'Elige qué llega a tus lectores.' },
};

export default {
  id: 'create',
  base: '/engine/create/',
  name: 'Studio',
  theme: { module: 'create' },
  pages: [
    {
      slug: '',
      label: 'Inicio',
      meta: {
        title: 'Escribe y publica en Studio',
        description: 'Prueba una opción en un librojuego, sigue un capítulo del borrador a la publicación y descubre cómo publicar un final nuevo mientras una corrección anterior sigue en privado.',
      },
    },
  ],
  strings,
} satisfies MiniSite<CreateStrings>;
