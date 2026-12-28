import type { MiniSite } from '../schema';
import type { CommunityStrings } from './community';

const strings: CommunityStrings = {
  contentsLabel: 'Contenido de esta página',
  hero: {
    headline: ['Alguien más', 'leyó esa página.'],
    lede: 'Habla de un pasaje que te guste y conoce a las personas con las que te gustaría leer tu próximo libro.',
    example: 'Tu club cree que el último tren va vacío. Un lector ve a un pasajero. Lleva ambas ediciones a la misma conversación.',
  },
  person: {
    label: 'Respuestas',
    headline: 'Responde a la frase que te hizo cambiar de opinión.',
    lead: 'A mitad del hilo, alguien publica un detalle que pasaste por alto. Deja ese intercambio a mano.',
    facts: [
      { title: 'Lee la publicación anterior', body: 'Abre la publicación a la que respondió. Quizá hable de la versión por entregas y tú tengas la de bolsillo.' },
      { title: 'Elige una respuesta', body: 'Elige a quién quieres responder y comprueba si tienes permiso.' },
      { title: 'Cita el pasaje', body: 'Selecciona una frase y elige Citar en la respuesta. La cita enlaza con la versión que leíste.' },
      { title: 'Indica la página', body: 'Añade la edición junto a la página para que otra persona pueda comprobar el texto.' },
      { title: 'Guarda tu posición', body: 'Usa Detalles de la publicación para marcar dónde paraste. Reanudar lectura te devuelve a esa publicación.' },
    ],
  },
  lead: {
    label: 'Debate',
    headline: 'Elige dónde preguntar.',
    lead: 'Un Realm es una comunidad con miembros y normas propios. También puedes abrir un debate en Global, el foro general. Prueba ambos destinos abajo.',
    specimen: {
      toggleLabel: 'Elige un foro para este debate de ejemplo',
      toggle: ['Global', 'Night Train Club'],
      you: 'Pregunta a lectores de todo REZICS. Abre Debates para encontrar el hilo en el foro general.',
      realm: 'Pregunta al club en su Realm. Se aplican las normas del club y quizá haya que unirse antes.',
      follow: 'Sigue el debate',
      post: '«En la página 217, ¿quién se baja del tren?»',
      caption: 'Solo es un ejemplo. Elegir un foro aquí no publica la pregunta.',
    },
    facts: [
      { title: 'Empieza por el libro', body: 'Abre Debate y comprueba el destino. La página de un libro puede mostrar hilos de varias comunidades.' },
      { title: 'Enlaza las dos ediciones', body: 'Añade las entradas pertinentes como Subjects en la publicación inicial. Así se llega a una misma conversación desde varios lugares.' },
      { title: 'Protege el final', body: 'Marca los spoilers antes de publicar. Evita desvelar la sorpresa en el título.' },
      { title: 'Guarda un borrador', body: 'Si necesitas consultar la edición de bolsillo, guarda el borrador y revisa las normas del club al volver.' },
    ],
    note: 'Un enlace en una respuesta aporta contexto. Para cambiar qué entradas llevan al hilo, edita los Subjects vinculados a la publicación inicial cuando sea posible.',
  },
  realm: {
    label: 'Realms',
    headline: 'Encuentra a quienes leen como tú.',
    lead: 'Un club lee un capítulo por semana. Otro compara traducciones al acabar el libro. Cada uno puede fijar sus normas sobre spoilers.',
    facts: [
      { title: 'Visita el grupo', body: 'En el directorio de Realms, abre la página de información del grupo y lee sus debates recientes.' },
      { title: 'Únete', body: 'Comprueba si el grupo está abierto. Si tienes una solicitud pendiente, revisa tu estado antes de volver a intentarlo.' },
      { title: 'Busca la novela', body: 'Si el club tiene enciclopedia, abre Obras y elige el libro para encontrar debates relacionados.' },
      { title: 'Haz una pregunta', body: 'Abre un hilo en el Realm. Selecciona el libro aunque falte en las estanterías del club.' },
      { title: 'Comparte un orden de lectura', body: 'Incluye el mismo libro dos veces en una colección, con un punto de parada para cada reunión.' },
      { title: 'Crea un grupo', body: 'Crea un Realm si necesitas gestionar miembros y moderación. Para un solo debate puedes empezar en Global.' },
    ],
  },
  leave: {
    statement: 'Al salir de un club puedes perder el acceso a sus hilos.',
    sub: 'Consulta Siguiendo en Biblioteca si también quieres dejar de recibir novedades.',
  },
  ratings: {
    label: 'Reseñas',
    headline: 'Toda puntuación necesita una pregunta.',
    lead: [
      'Te encantó la novela y te costó seguir los diálogos. Responde a dos preguntas para distinguir ambas opiniones.',
      'Una reseña te permite explicar cualquiera de las puntuaciones. Elige Global o un Realm al que te hayas unido. También puedes publicar una reseña independiente.',
    ],
    figures: [
      { value: '8', unit: 'general', body: 'Tu puntuación de la novela. Cambiar otra respuesta después no modifica esta.' },
      { value: '6', unit: 'en diálogos', body: 'Tu respuesta a otra pregunta del club sobre cómo hablan los personajes.' },
      { value: '5', unit: 'votos válidos', body: 'El mínimo para calcular la media de una obra en una pregunta y un grupo concretos.' },
    ],
    note: 'Estas puntuaciones son ejemplos. Una respuesta privada a una pregunta compartida puede contar de forma anónima. Mostrar en la reseña hace visible la puntuación elegida a quienes la lean.',
  },
  follow: {
    label: 'Seguimiento',
    headline: 'Elige qué te hace volver.',
    lead: 'Sigue al autor por sus publicaciones, a la novela por sus debates o al club por su actividad. Cambia tus opciones en Siguiendo, en Biblioteca.',
    facts: [
      { title: 'Un autor', body: 'Comprueba el nombre de usuario antes de seguir a alguien cuyo nombre te suene.' },
      { title: 'El libro', body: 'Lee qué opinan otros lectores, incluso aquellos a quienes no sigues individualmente.' },
      { title: 'El club', body: 'Mantente al día de un Realm. Sus hilos exclusivos siguen requiriendo acceso de miembro.' },
      { title: 'Una guía', body: 'Sigue una colección sin cambiar tu progreso de lectura.' },
      { title: 'Un sitio', body: 'Sigue la Zone para volver a encontrar las páginas del club en la barra lateral.' },
      { title: 'Una respuesta', body: 'Busca una respuesta directa en la bandeja de entrada y abre esa publicación en el hilo.' },
    ],
  },
  feed: {
    label: 'Novedades',
    headline: 'Haz sitio a los autores que sigues.',
    lead: 'Conserva una sección de novedades de autores junto a tus descubrimientos habituales. Fija tu favorita en la barra lateral o ponla como primera pestaña de Inicio.',
    facts: [
      { title: 'Comprueba las fuentes', body: 'En Novedades, elige Autores. Fuentes enumera a los autores. Actividad muestra sus lanzamientos.' },
      { title: 'Reordena Inicio', body: 'Usa Editar pestañas de inicio para que una sección de novedades aparezca primero en tu próxima visita.' },
      { title: 'Lee en orden', body: 'En Novedades de autores, elige Más antiguas y marca dónde paraste en una serie.' },
      { title: 'Prueba un cambio', body: 'Ajustar novedades permite separar un tema en otra pestaña. Prueba el cambio durante una sesión antes de guardarlo.' },
    ],
  },
  recognition: {
    label: 'Bandeja de entrada',
    headline: 'El club encontró otro ejemplar.',
    lead: 'Una respuesta te devuelve al pasaje. Marca el aviso como leído al terminar. Para la primera versión se prevén avisos en la aplicación sobre respuestas, menciones y decisiones de moderación.',
  },
  family: { closing: 'Dale un espacio a tu grupo de lectura.' },
};

export default {
  id: 'community',
  base: '/engine/community/',
  name: 'Comunidades',
  theme: { module: 'community' },
  pages: [
    {
      slug: '',
      label: 'Resumen',
      meta: {
        title: 'Comunidades en REZICS',
        description: 'Elige un foro, únete a un Realm, compara puntuaciones o crea un grupo de lectura. Sigue a autores y libros y decide qué novedades aparecen en Inicio.',
      },
    },
  ],
  strings,
} satisfies MiniSite<CommunityStrings>;
