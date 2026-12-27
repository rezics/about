import type { MiniSite } from '../schema';
import type { ZonesStrings } from './zones';

export default {
  id: 'zones',
  base: '/engine/zones/',
  name: 'Zones',
  theme: { module: 'zones' },
  pages: [
    {
      slug: '',
      label: 'Resumen',
      meta: {
        title: 'Zones para lectores y clubes',
        description: 'Visita el sitio de un grupo de lectura, busca el capítulo de esta semana o crea tu propia guía. Descubre qué puede compartir una Zone y qué debates exigen ser miembro.',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: 'Cómo funciona',
      headline: 'Indica a los nuevos lectores por dónde empezar.',
      lede: 'Una Zone es un sitio para un tema o grupo. Dale a tu club una portada, un orden de lectura y un lugar para explicar cómo unirse.',
      alt: 'Una puerta da paso a una casa de papel plegado con una hoja de color en cada habitación.',
    },
    routes: {
      label: 'The Night Train Club',
      headline: 'Un nuevo lector empieza el viernes.',
      lead: 'Casi todo el club lleva doce capítulos leídos. Un lector nuevo quiere ponerse al día sin ver el final. Envíale la página de esta semana.',
      caption: 'Páginas de ejemplo de la Zone de un club de lectura ficticio',
      entries: [
        { title: 'Bienvenida', path: '/' },
        { title: 'Orden de lectura', path: '/reading' },
        { title: 'Este viernes', path: '/reading/friday', depth: 1 },
        { title: 'Qué edición traer', path: '/editions' },
        { title: 'Tras el último capítulo', path: '/ending', note: 'Spoilers' },
        { title: 'Cómo unirse', path: '/join' },
        { title: 'Archivo del club', path: '/archive' },
      ],
      note: 'Estas rutas pertenecen al sitio del club. Copiar enlace da al visitante la dirección completa de la página guardada.',
    },
    templates: {
      label: 'Crear una Zone',
      headline: 'Empieza con dos páginas.',
      lead: 'Una bienvenida y una guía de lectura bastan para la primera reunión. La primera versión pública se centra en páginas que escribes tú.',
      steps: [
        { title: 'Pon nombre al sitio', body: 'En Mis Zones, elige Crear Zone. Empieza con Página sencilla para títulos y texto.' },
        { title: 'Da la bienvenida', body: 'Explica qué lee el grupo, con qué frecuencia se reúne y por dónde empezar.' },
        { title: 'Añade una guía de lectura', body: 'En otra página, indica el título del capítulo y dónde parar. Añade la página a la navegación.' },
        { title: 'Vuelve a leerla', body: 'Guarda el sitio. En la vista previa guardada, sigue el recorrido que haría un miembro nuevo.' },
      ],
      note: 'Termina de guardar la página nueva antes de enviar su enlace.',
    },
    themes: {
      label: 'Visibilidad',
      headline: 'Elige quién puede visitar el sitio.',
      lead: 'Cambiar el público de la Zone afecta a todas sus páginas. Comprueba tu elección antes de publicar.',
      items: [
        { title: 'Privado', body: 'Mantén el sitio en privado mientras redactas un cambio que quieras revisar antes.' },
        { title: 'No listado', body: 'Quien tenga un enlace válido puede visitar el sitio. Omite los detalles privados de las reuniones.' },
        { title: 'Público', body: 'Difunde la guía de lectura. Comprueba el resultado publicado como invitado.' },
      ],
    },
    wiki: {
      label: 'Orden de lectura',
      headline: 'Un libro, dos viernes.',
      lead: 'Para crear un calendario que los lectores puedan seguir, haz una colección en Listas. Un enlace desde la Zone puede llevar a esa guía pública.',
      items: [
        { title: 'Primera reunión', body: 'Añade la novela y fija el capítulo doce como punto de parada. Pregunta quién podría seguir esperando en el andén.' },
        { title: 'Segunda reunión', body: 'Añade otra vez el mismo libro. Fija la coda como punto de parada y prepara una pregunta para esta reunión.' },
        { title: 'Semana a semana', body: 'Previsualiza la lista como visitante. Comparte un enlace a la entrada de esta semana para que los lectores lleguen a la pregunta correcta.' },
        { title: 'Espacio para una sorpresa', body: 'Los lectores pueden revelar una pregunta programada cuando estén listos. Cualquiera con acceso a la entrada puede leerla.' },
      ],
    },
    shared: {
      label: 'El club',
      headline: 'Mantén el debate en un Realm.',
      lead: 'La Zone explica cómo participar. El Realm es la comunidad, con miembros, normas y debates. Un enlace de la guía puede llevar a un hilo.',
      more: 'Una guía pública puede enlazar a un debate exclusivo para miembros. Para abrirlo, los lectores siguen necesitando acceso al Realm.',
      alt: 'Dos estructuras de papel plegado se alzan separadas sobre la misma franja azul claro.',
    },
    log: {
      label: 'Cambios posteriores',
      headline: 'La reunión pasa al sábado.',
      lead: 'Cuando la Zone es pública o no listada, los cambios se ven al guardarlos. Vuelve a poner el sitio en privado antes de una reescritura amplia.',
      caption: 'Qué comprueba quien organiza el club tras el cambio',
      entries: [
        { title: 'El sitio', body: 'Actualiza la página de bienvenida y las indicaciones de esta semana.' },
        { title: 'El calendario', body: 'Cambia la fecha en la entrada de la colección. Los enlaces a esa entrada reflejan el cambio.' },
        { title: 'La conversación', body: 'Avisa al grupo en el Realm. Quienes solo siguen la Zone podrían perderse una respuesta restringida.' },
      ],
      items: [
        { title: 'Para compartir una página', body: 'Abre la página guardada y usa Copiar enlace.' },
        { title: 'Para seguir las novedades del sitio', body: 'Sigue la Zone. Tras iniciar sesión, busca las Zones que sigues en la barra lateral.' },
        { title: 'Para mostrar una lista en vivo', body: 'Las colecciones insertadas, las búsquedas guardadas y los resultados en vivo del catálogo requieren acceso aparte, más allá de la primera versión pública.' },
      ],
    },
    closing: 'Crea una guía para la próxima persona que se una.',
  },
} satisfies MiniSite<ZonesStrings>;
