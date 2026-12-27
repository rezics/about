import type { Item, Meta, MiniSite, PartId } from '../schema';
import type { Dim, VnRelease, VnStrings } from './visual-novels';

const meta = (title: string, description: string): Meta => ({ title, description });

const releases: VnRelease[] = [
  { id: 'r1', name: 'Original japonés 1.02', values: { language: 'ja', platform: 'pc', region: 'jp', coverage: 'full' }, translator: 'Ninguno', source: 'Ninguno', status: 'Oficial' },
  { id: 'r2', name: 'Edición china para consola', values: { language: 'zh', platform: 'console', region: 'tw', coverage: 'full' }, translator: 'Distribuidor', source: 'Original japonés', status: 'Oficial' },
  { id: 'r3', name: 'Parche de fans 1.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'partial' }, coverageNote: 'Ruta común y dos rutas', translator: 'Quay Circle', source: 'PC 1.02', status: 'No oficial' },
  { id: 'r4', name: 'Parche de fans 2.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'full' }, translator: 'Quay Circle', source: 'PC 1.02', status: 'No oficial' },
  { id: 'r5', name: 'Demo en inglés', values: { language: 'en', platform: 'pc', region: 'any', coverage: 'trial' }, translator: 'Distribuidor', source: 'Versión original', status: 'Oficial' },
  { id: 'r6', name: 'Versión para móvil', values: { language: 'ja', platform: 'mobile', region: 'tw', coverage: 'full' }, titleLanguage: 'zh', translator: 'Ninguno', source: 'Ninguno', status: 'Oficial' },
];

const strings = {
  /** Labels shared by several pages of this site. */
  shared: {
    demo: 'Datos ilustrativos',
    dims: { language: 'Idioma', platform: 'Plataforma', region: 'Región', coverage: 'Cobertura' } as Record<Dim, string>,
    columns: { name: 'Versiones', translator: 'Traductor', source: 'Fuente', status: 'Estado' },
    options: {
      language: { zh: 'Chino tradicional', ja: 'Japonés', en: 'Inglés' },
      platform: { pc: 'Ordenador', console: 'Consola', mobile: 'Móvil' },
      region: { jp: 'Japón', tw: 'Taiwán', any: 'Cualquiera' },
      coverage: { full: 'Completa', partial: 'Parcial', trial: 'Demo' },
    } as Record<Dim, Record<string, string>>,
    /** Followed by the name of the condition a release fails. */
    fails: 'Falta · ',
    titleOnly: 'Solo el título está en chino',
    match: 'Coincide',
    closed: 'Aún no leído',
    nextPage: 'Siguiente página',
    nextSite: 'Siguiente sitio',
    nextSiteLine: 'Compara las herramientas que ofrece un servidor.',
    /** The closing statement on every page of the site. */
    closing: 'Comprueba en qué versión se basa la traducción.',
    releases,
  },

  images: {
    routes: 'Una tira de papel violeta se bifurca sobre una hoja blanca cálida. Una rama azul se extiende hacia la derecha.',
    window: 'Hojas violetas, azules y rosas se superponen, atravesadas por una misma abertura.',
    thread: 'Dos hojas violetas, una clara y otra oscura, se conectan por un agujero, como una traducción y su fuente.',
    fold: 'Una tira de papel violeta se despliega por secciones y conserva el último pliegue.',
    sites: 'Una misma hoja violeta forma dos estructuras independientes que comparten una base.',
  },

  landing: {
    hero: {
      headline: 'Lee todas las rutas en tu idioma.',
      lede: 'El primer parche se queda a las puertas del final del pintor. Prueba las ediciones ficticias de The Tide Ledger para encontrar una que llegue más lejos.',
    },
    match: {
      label: 'Juego y parche',
      headline: 'El número de un parche corresponde al parche.',
      body: 'El parche 2.0 de Quay Circle traduce todas las rutas. Aún necesita la versión 1.02 del juego original de PC. Consulta los requisitos del parche antes de elegirlo.',
      queriesLabel: 'Texto completo en chino tradicional',
      /** A match: the release's name, then its translator and source. */
      answer: '{name} de {translator}, a partir de {source}.',
      none: 'La edición móvil tiene título en chino. Los diálogos están en japonés.',
      caption: 'Ejemplos de resultados para la misma historia en tres plataformas.',
    },
    statement: { text: 'El nombre de la caja', more: 'puede ser lo único en tu idioma.' },
    parts: {
      label: 'Qué comprobar en una edición',
      headline: 'Comprueba la copia que piensas leer.',
      body: 'El catálogo de novelas visuales está en desarrollo. Estas pistas distinguen una edición de otra.',
      notes: {
        identity: 'Comprueba la obra original tras el título traducido.',
        editions: 'Busca qué versión del juego corresponde al paquete de idioma.',
        names: 'Compara el título de la caja con el idioma del texto.',
        credits: 'Busca el crédito del equipo en las notas de traducción.',
        relations: 'Sigue una conversión o adaptación hasta la obra en que se basa.',
        facets: 'Mantén juntos la plataforma, el idioma y la cobertura.',
        progress: 'Un diario de lectura local de Launcher pertenece a una instalación.',
        wiki: 'Cita la edición y la ruta que respaldan un detalle del personaje.',
      } as Partial<Record<PartId, string>>,
    },
    pagesIndex: {
      label: 'Más para explorar',
      headline: 'Tras elegir una versión.',
      rows: {
        releases: 'Compara versiones',
        translations: 'Comprueba qué rutas cubre el parche',
        characters: 'Identifica un crédito de voz',
        spoilers: 'Escribe una pista sin spoilers',
        wiki: 'Cita la elección que llevó a una frase',
        zones: 'Compara las guías de lectura de dos clubes',
      } as Record<string, string>,
    },
    neighbours: {
      label: 'Adaptaciones',
      headline: 'Sigue al pintor más allá de esta ruta.',
      body: 'El mismo personaje sigue caminos distintos en papel y en pantalla. Estos ejemplos siguen las pistas que los conectan.',
      items: [
        { kind: 'books', label: 'Elige un camino en un librojuego' },
        { kind: 'anime', label: 'Sigue la grabación de una escena' },
        { kind: 'manga', label: 'Lee el capítulo que omitió la temporada' },
        { kind: 'games', label: 'Comprueba qué edición incluye la expansión' },
      ] as { kind: 'books' | 'anime' | 'manga' | 'games'; label: string }[],
    },
  },

  releases: {
    hero: {
      headline: 'Comprueba el juego base.',
      lede: 'Un parche puede traducir toda la historia y aun así exigir una versión anterior. Este ejemplo compara ediciones del juego y paquetes independientes.',
    },
    matrix: {
      label: 'Ediciones de ejemplo',
      headline: 'Busca la traducción completa para PC.',
      body: 'La selección inicial busca el texto completo en chino tradicional para PC. Compara ambos parches de fans con el original.',
      filtersLabel: 'Busca una versión compatible',
      any: 'Cualquiera',
      count: 'Coinciden {n} de {total} versiones',
      note: 'El parche de fans 2.0 necesita la versión 1.02 de PC. Comprueba qué juego tienes antes de elegir el parche.',
      caption: 'The Tide Ledger · Ediciones y paquetes ficticios',
    },
    languages: {
      text: 'El título dice una cosa.',
      more: 'Los diálogos pueden decir otra.',
      body: 'La edición móvil de este ejemplo lleva un título en chino. El juego está en japonés, así que queda fuera de los resultados de texto en chino.',
    },
    coverage: {
      label: 'Cobertura de la historia',
      headline: 'Comprueba dónde termina la traducción.',
      body: 'Un parche cubre la introducción y dos rutas. Otro incluye el final del pintor.',
      items: [
        { title: 'Completa', body: 'La traducción cubre todas las rutas de esta edición.' },
        { title: 'Parcial', body: 'Busca una lista de rutas traducidas antes de tomar la primera decisión.' },
        { title: 'Demo', body: 'La muestra en inglés termina tras el prólogo.' },
      ] as Item[],
    },
    status: {
      label: 'Fuente',
      headline: 'Lee las notas de versión.',
      body: 'Confirma quién publicó el paquete y si la versión que encontraste sigue disponible.',
      items: [
        { title: 'Edición de la distribuidora', body: 'Comprueba los idiomas que indica la distribuidora para esta plataforma.' },
        { title: 'Parche de fans', body: 'Busca las notas de compatibilidad del equipo y la versión de origen.' },
        { title: 'Versión retirada', body: 'Una referencia antigua puede describir un paquete que ya no se consigue.' },
        { title: 'Edición cancelada', body: 'Un anuncio por sí solo no confirma que haya una versión jugable.' },
      ] as Item[],
    },
    follow: {
      label: 'Paquetes independientes',
      headline: 'Conserva la plataforma y amplía la búsqueda de idiomas.',
      body: 'El manual muestra cómo elegir Mostrar todos los idiomas y abrir los paquetes de una edición. Una traducción independiente puede faltar en la lista de idiomas del juego base.',
    },
    finale: 'Compara los dos parches de Quay Circle.',
  },

  translations: {
    hero: {
      headline: 'El primer parche deja un final en japonés.',
      lede: 'Quay Circle revisa una traducción de The Tide Ledger. Compara el primer parche del equipo con el segundo antes de empezar la ruta del pintor.',
    },
    lineage: {
      label: 'Un crédito de traducción',
      headline: 'La edición de consola es de la distribuidora.',
      body: 'La edición de la distribuidora incluye texto en chino. La traducción de PC es de un equipo de fans. Compartir idioma dice poco sobre la redacción o los archivos necesarios.',
    },
    record: {
      label: 'Notas del parche',
      headline: 'Lee más allá del número de versión.',
      items: [
        { title: 'Equipo', body: 'Quay Circle tradujo la edición de PC.' },
        { title: 'Juego base', body: 'Ambos parches indican la versión japonesa 1.02 de PC.' },
        { title: 'Cobertura', body: 'El parche 1.0 traduce la ruta común y dos rutas de personajes.' },
        { title: 'Revisión', body: 'El parche 2.0 añade el final del pintor. Sigue usando la versión anterior del juego.' },
      ] as Item[],
    },
    reviews: {
      text: 'Reseña la traducción',
      more: 'que leíste.',
      body: 'Si una frase cambia en un parche posterior, indica la versión del texto que comentas.',
    },
    several: {
      label: 'Versiones',
      headline: 'Dos lectores pueden recordar frases distintas.',
      body: 'Antes de corregir una cita, compara el paquete de idioma y el juego base de ambas copias. La frase podría pertenecer a la traducción de consola.',
    },
    teams: {
      label: 'Equipos de traducción',
      headline: 'Facilita la comprobación al siguiente lector.',
      items: [
        { title: 'Crédito', body: 'Nombra a las personas o al grupo responsables de esta versión.' },
        { title: 'Requisitos', body: 'Indica la plataforma y la versión del juego que probaste.' },
        { title: 'Cobertura', body: 'Di qué rutas y extras tradujiste.' },
        { title: 'Correcciones', body: 'Identifica el pasaje y la versión afectados por un cambio.' },
      ] as Item[],
    },
    finale: 'Sigue un nombre traducido hasta su crédito de voz.',
  },

  characters: {
    hero: {
      headline: 'Busca la voz tras un apodo.',
      lede: 'El capitán firma una carta con un nombre y responde a otro en el muelle. ¿Qué personaje figura en el reparto?',
    },
    variants: {
      label: 'Apariciones',
      headline: 'Comprueba quién habla en esta escena.',
      body: 'Un nombre puede corresponder a varias personas. Compara cada aparición antes de decidir si dos créditos describen el mismo papel.',
      items: [
        { title: 'En el muelle', body: 'El capitán recibe la carta del pintor.' },
        { title: 'En la traducción', body: 'La tripulación usa un apodo para el capitán.' },
        { title: 'En la conversión', body: 'Otro actor pone voz a la misma escena en la versión de consola.' },
      ] as Item[],
      caption: 'Un ejemplo de The Tide Ledger. Consulta el reparto de la versión que oíste.',
    },
    names: {
      label: 'Nombres',
      headline: 'Evita adelantar revelaciones en la lista del reparto.',
      body: 'Un apodo de la introducción puede ayudar a quien lee por primera vez. Un nombre revelado en un final posterior necesita un aviso.',
      columns: { kind: 'Tipo de nombre', language: 'Idioma', where: 'Aparece en', spoiler: 'Spoiler' },
      rows: [
        { kind: 'Nombre real', language: 'Japonés', where: 'Escena inicial', spoiler: 'Sin spoilers' },
        { kind: 'Traducción al chino', language: 'Chino tradicional', where: 'Edición de consola', spoiler: 'Sin spoilers' },
        { kind: 'Apodo', language: 'Japonés', where: 'Ruta común', spoiler: 'Sin spoilers' },
      ],
      hidden: { kind: 'Nombre verdadero', spoiler: 'Se revela en la segunda ruta' },
      caption: 'Ejemplos de nombres agrupados según cuándo los encuentra quien lee.',
    },
    credits: {
      label: 'Reparto',
      headline: 'Sigue el papel y la edición.',
      body: [
        'Compara el personaje con el intérprete del reparto. Una conversión puede cambiar de actor o añadir voz a una escena antes muda.',
        'Una persona también puede escribir guiones, ilustrar un libro o actuar en otra adaptación. Comprueba su función en cada obra.',
      ],
    },
    query: {
      label: 'Revisión de un crédito',
      headline: 'Asocia la escena al personaje correcto.',
      body: 'Supón que el crédito nombra a un marinero con bufanda roja. Otro personaje del muelle viste los mismos colores.',
      items: [
        { title: 'Mismo papel', body: 'El marinero de la bufanda roja entrega la carta en la escena.' },
        { title: 'Otro papel', body: 'Un pasajero con abrigo rojo está detrás del marinero.' },
      ] as Item[],
      caption: 'Una pista visual acota la búsqueda. El papel acreditado ayuda a confirmar la coincidencia.',
    },
    finale: 'Deja que el lector descubra el otro nombre del capitán.',
  },

  spoilers: {
    hero: {
      headline: 'Da una pista que llegue hasta la elección.',
      lede: 'Quien busca la ruta del pintor necesita saber qué carta guardar. El nombre que aparece dentro puede esperar.',
    },
    fold: {
      label: 'Spoilers',
      headline: 'Guarda la explicación para después.',
      body: 'Ofrece una primera pista junto a la elección. Pon la explicación en otra sección con la ruta y un aviso claro.',
    },
    route: {
      label: 'Guía de ejemplo',
      headline: 'Primera visita al muelle.',
      here: 'Has llegado hasta aquí',
      nodes: [
        { name: 'Prólogo', fact: '' },
        { name: 'Ruta común', fact: 'El pintor te entrega una carta.' },
        { name: 'Elección', fact: '' },
        { name: 'Primera ruta', fact: 'Dejas el sobre cerrado.' },
        { name: 'Primer final', fact: '' },
        { name: 'Segunda ruta', fact: 'El capitán firma una carta.' },
        { name: 'Último final', fact: 'El pintor vuelve.' },
      ],
      /** Index of the reader's position in `nodes`. */
      at: 3,
      caption: 'Este ejemplo omite los detalles posteriores a la primera ruta.',
      rules: [
        { title: 'Introducción', body: 'Presenta al pintor sin desvelar el contenido de la carta.' },
        { title: 'Elección', body: 'Indica al lector qué opción abre la ruta.' },
        { title: 'Final', body: 'Avisa antes de explicar lo que sigue.' },
        { title: 'Otras rutas', body: 'Separa la segunda ruta. Completar un camino deja abiertos los demás.' },
      ] as Item[],
    },
    votes: {
      label: 'Descripciones',
      headline: 'Hasta una etiqueta útil puede estropear una sorpresa.',
      body: 'Decide si un término ayuda a elegir la obra y si verlo antes de tiempo revelaría la trama.',
      columns: { tag: 'Etiqueta', fit: 'Útil', spoiler: 'Spoiler' },
      rows: [
        { tag: 'Ambientación portuaria', fit: 'Sí', spoiler: 'No' },
        { tag: 'Varios finales', fit: 'Sí', spoiler: 'No' },
      ],
      hidden: { fit: 'Sí', spoiler: 'Revelar tras la segunda ruta' },
      caption: 'Decisiones de un editor para esta guía ficticia.',
    },
    filters: {
      label: 'Notas de lectura',
      headline: 'Empieza por la descripción más general.',
      body: [
        '«Un misterio costero con varios finales» indica a quien llega qué tipo de historia esperar.',
        'Reserva los nombres que resuelven el misterio para una sección posterior dirigida a quienes terminaron esa ruta.',
      ],
    },
    apart: {
      text: 'Un aviso puede nombrar la ruta',
      more: 'sin desvelar el desenlace.',
      body: 'Alguien puede haber visto un final y querer descubrir los demás sin ayuda.',
    },
    readings: {
      label: 'Grupos de lectura',
      headline: 'Acordad dónde parar.',
      body: 'Un primer grupo puede parar en la ruta común. Otro podría comentar todos los finales. Indica el alcance al inicio de cada debate.',
    },
    finale: 'Cita una frase sin ponerla en el encabezado.',
  },

  wiki: {
    hero: {
      headline: 'Indica cómo volver a una frase.',
      lede: 'La respuesta del pintor cambia según una elección anterior. Cita la edición y la ruta para que otra persona pueda comprobar la escena.',
    },
    steps: {
      label: 'Notas sobre fuentes',
      headline: 'Empieza por la copia que leíste.',
      items: [
        { title: 'Identifica la edición', body: 'Indica la plataforma, la versión del juego base y el idioma.' },
        { title: 'Nombra el parche', body: 'Añade el equipo de traducción y la versión si el texto procede de un paquete independiente.' },
        { title: 'Describe la ruta', body: 'Incluye la elección anterior que cambia la respuesta.' },
        { title: 'Busca la escena', body: 'Usa el día, el lugar y quién habla para localizar la frase.' },
        { title: 'Comprueba la afirmación', body: 'Compara el pasaje con la cita existente antes de proponer una corrección.' },
      ] as Item[],
    },
    locator: {
      label: 'Referencia a una fuente',
      headline: 'La carta en el muelle.',
      body: 'Quien tenga la misma edición puede seguir estas pistas hasta el intercambio.',
      fields: [
        { label: 'Juego', value: 'PC 1.02', code: true },
        { label: 'Traducción', value: 'Quay Circle 2.0', code: true },
        { label: 'Escena', value: 'Tercer día en el muelle', code: false },
        { label: 'Elección', value: 'Dejar la carta cerrada', code: false },
      ],
      caption: 'Un ejemplo de The Tide Ledger. Otra elección puede llevar a una respuesta distinta.',
    },
    local: {
      text: 'La frase sirve de prueba.',
      more: 'Su significado puede discutirse.',
      body: [
        'Indica qué dijo el pintor en esta versión.',
        'Explica tu interpretación de la respuesta en un debate.',
        'Si otra traducción cambia el significado, indica su fuente por separado.',
      ],
    },
    zone: {
      label: 'Wiki',
      headline: 'Propón una corrección que otra persona pueda comprobar.',
      body: [
        'Usa Detalles para examinar las fuentes existentes. Si la entrada acredita al traductor equivocado, compara las notas de versión con el nombre indicado.',
        'Cita la edición pertinente en la propuesta. Sigue su avance en Historial.',
      ],
    },
    finale: 'Compara cómo explican la misma escena dos comunidades.',
  },

  zones: {
    hero: {
      headline: 'Dos clubes, dos formas de entrar en la misma historia.',
      lede: 'Un grupo lee el original japonés. Otro empieza con una traducción al chino. Cada guía puede presentar la novela en su idioma.',
    },
    mirror: {
      label: 'Dos guías',
      headline: 'La ficha que comparten.',
      body: 'Los grupos comparten la identidad de la obra y eligen qué edición presentar primero.',
      columns: { field: '', zh: 'Guía en chino', ja: 'Guía en japonés' },
      rows: [
        { field: 'Edición', zh: 'Traducción de consola', ja: 'Original de PC' },
        { field: 'Primera parada', zh: 'Las notas de traducción', ja: 'El reparto' },
        { field: 'Orden de lectura', zh: 'Primero el pintor', ja: 'Primero el capitán' },
      ],
      /** The row both sites share, set across both columns. */
      shared: { field: 'Obra', value: 'The Tide Ledger' },
      caption: 'Ejemplo de dos grupos de lectura que presentan la misma obra.',
    },
    zone: {
      label: 'Zone',
      headline: 'Indica a un lector nuevo por dónde empezar.',
      items: [
        { title: 'Introducción', body: 'Nombra la historia y el público de la guía.' },
        { title: 'Versiones', body: 'Indica la edición que usó cada grupo.' },
        { title: 'Notas de ruta', body: 'Avisa antes de comentar elecciones posteriores.' },
        { title: 'Fuentes', body: 'Enlaza los créditos y notas de versión que respaldan tus consejos.' },
        { title: 'Paso siguiente', body: 'Enlaza el debate del club cuando el acceso lo permita.' },
      ] as Item[],
    },
    space: {
      label: 'Adónde ir',
      headline: 'Elige el lugar según la pregunta.',
      items: [
        { title: 'Zone', body: 'Lee una introducción preparada sobre un tema.' },
        { title: 'Realm', body: 'Comenta la ruta con los miembros de un grupo.' },
        { title: 'Wiki', body: 'Examina las fuentes de un crédito.' },
        { title: 'Biblioteca', body: 'Guarda un registro personal de las ediciones que te interesan.' },
      ] as Item[],
    },
    community: {
      label: 'Un grupo de lectura',
      headline: 'Comparte lo que ayude al siguiente lector.',
      items: [
        { title: 'Debates', body: 'Di qué rutas ha terminado el grupo.' },
        { title: 'Reseña', body: 'Nombra el parche en que se basa una valoración de la traducción.' },
        { title: 'Orden de lectura', body: 'Explica por qué va primero la ruta del pintor.' },
        { title: 'Notas personales', body: 'Deja tu lista personal de finales fuera de la guía pública.' },
      ] as Item[],
    },
    script: {
      text: 'Un lugar puede tener',
      more: 'más de un nombre.',
      body: 'Conserva la grafía usada en cada edición. Quien consulte el texto japonés puede necesitar una pista distinta de quien lea la traducción.',
    },
    creators: {
      label: 'Para colaboradores',
      headline: 'Vincula la guía a un crédito.',
      body: 'Incluye el nombre del equipo y las notas exactas del parche que usaste. Otro grupo podrá verificar la referencia aunque recomiende otra edición.',
    },
    finale: 'Comprueba versiones y compatibilidad en otro campo.',
  },
};

export default {
  id: 'visual-novels',
  base: '/visual-novels/',
  name: 'Novelas visuales',
  theme: { kind: 'visual-novels' },
  next: 'mcp',
  pages: [
    {
      slug: '',
      label: 'Inicio',
      meta: meta(
        'Busca una traducción para tu novela visual',
        'Compara idioma, plataforma y cobertura de las ediciones y parches de una novela visual ficticia.',
      ),
    },
    {
      slug: 'releases',
      label: 'Ediciones',
      meta: meta(
        'Comprueba qué versión necesita un parche de idioma',
        'Distingue un título traducido, una demo y un parche completo para una edición concreta del juego.',
      ),
    },
    {
      slug: 'translations',
      label: 'Traducciones',
      meta: meta(
        'Compara la cobertura de dos parches',
        'Comprueba el traductor, el juego base y las rutas incluidas en cada revisión de una traducción.',
      ),
    },
    {
      slug: 'characters',
      label: 'Personajes',
      meta: meta(
        'Comprueba un crédito de personaje entre idiomas',
        'Usa la escena y la edición para rastrear un nombre traducido o un crédito de voz sin desvelar otra ruta.',
      ),
    },
    {
      slug: 'spoilers',
      label: 'Spoilers',
      meta: meta(
        'Escribe una guía de ruta sin revelar el final',
        'Elige qué contar a un lector nuevo y dónde poner un aviso de spoilers de otra ruta.',
      ),
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: meta(
        'Cita una escena de una novela visual',
        'Indica la edición, el parche, la ruta y la elección necesarios para comprobar una frase del diálogo en la propia copia.',
      ),
    },
    {
      slug: 'zones',
      label: 'Comunidades',
      meta: meta(
        'Compara las guías de lectura de dos comunidades',
        'Descubre cómo grupos de distintos idiomas pueden explicar la misma novela visual a públicos distintos.',
      ),
    },
  ],
  strings,
} satisfies MiniSite<VnStrings>;
