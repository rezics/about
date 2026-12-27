import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS | Un índice universal y una comunidad abierta',
    description:
      'Explora libros, anime, manga, juegos, novelas visuales, software, servidores MCP, habilidades y API en REZICS. Crea listas y conversa con otros fans.',
  },
  nav: {
    products: 'Productos',
    engine: 'Módulos',
    developers: 'Desarrolladores',
    roadmap: 'Hoja de ruta',
    menu: 'Menú',
    close: 'Cerrar',
    skip: 'Ir al contenido principal',
    action: 'Ir a REZICS',
    productsIntro: {
      title: 'Nueve tipos, un índice',
      body: 'Cada tipo tiene su propia página y comparte las mismas partes y el mismo grafo.',
      all: 'Ver todos',
    },
    engineIntro: {
      title: 'Cinco módulos, quince partes',
      body: 'Estos módulos forman cada tipo de elemento. Las comunidades y los desarrolladores también los usan para crear.',
      all: 'Ver el motor',
    },
    groups: { works: 'Obras y software', agents: 'Agentes de IA y desarrolladores' },
  },
  home: {
    hero: {
      headline: 'Todo lo que te importa, en un mismo índice.',
      lede: 'Libros, anime, manga, videojuegos, software, novelas visuales y herramientas para agentes de IA. Cada elemento tiene una sola identidad, con sus debates, valoraciones y páginas de Wiki.',
      primary: 'Ir a REZICS',
      imageAlt: 'Nueve hojas de papel de distintos colores se superponen sobre un fondo cálido, iluminadas por la luz de una ventana desde arriba a la izquierda.',
    },
    kinds: {
      eyebrow: 'Nueve tipos',
      headline: ['Cada tipo tiene su lugar;', 'por detrás, un mismo índice y una misma cuenta.'],
      lines: {
        anime: 'Temporadas, episodios y calendario de emisión',
        manga: 'Tomos, capítulos y traducciones',
        software: 'Compatibilidad y disponibilidad',
      },
    },
    statement: {
      text: 'Una novela, su manga, anime y videojuego',
      sub: 'tienen cuatro identidades y un grafo de relaciones en REZICS. Si alguien corrige un dato en cualquier idioma, se actualizan todas las páginas que lo usan.',
    },
    identity: {
      eyebrow: 'Índice universal',
      headline: 'Los nombres en distintos idiomas apuntan a la misma identidad.',
      body: [
        'Una obra puede tener nombres en chino, japonés e inglés. En REZICS, todos apuntan a la misma identidad. Las ediciones, traducciones y adaptaciones se distinguen y se relacionan entre sí.',
        'Tu biblioteca, tus valoraciones y tu progreso siguen esa identidad. Aunque cambies de idioma, verás el mismo registro.',
      ],
      link: 'Ver el índice universal',
      imageAlt: 'Cinco hojas del mismo tamaño y de distintos colores se apilan desplazadas, como cinco versiones de una misma hoja.',
    },
    community: {
      eyebrow: 'Comunidades y sitios',
      headline: 'Reúnete en torno a las obras y crea tu propio sitio.',
      body: [
        'Los debates, las valoraciones y las listas se vinculan directamente a las obras. Las comunidades reúnen a personas en torno a una historia, un idioma o un interés común, con sus propios miembros, reglas y moderación.',
        'Usa una Zone para crear un sitio completo para tu comunidad. Personaliza las páginas, la navegación y el tema con datos del mismo grafo.',
      ],
      link: 'Ver comunidades y sitios',
      imageAlt: 'Una hoja de papel verde azulado oscuro, doblada como una casa, se alza sobre el papel junto a varias hojas pequeñas de colores.',
    },
    platform: {
      eyebrow: 'Cinco módulos',
      headline: 'Una plataforma que es biblioteca, tienda, catálogo, foro y Wiki.',
      lead: 'Los cinco módulos forman los nueve tipos de elementos. Para añadir otro, basta con configurarlo. No hace falta crear una aplicación aparte.',
      modules: {
        'universal-index': 'Una identidad, todas las ediciones, nombres y relaciones entre idiomas',
        community: 'Comunidades, debates, valoraciones, listas y seguimiento',
        zones: 'Cada comunidad crea su sitio y su Wiki+ sobre el grafo compartido',
        create: 'Escritura, lectura, ediciones, publicación y licencias',
        trust: 'Fuentes y pruebas, derechos, reglas de moderación y privacidad',
      },
    },
    agents: {
      eyebrow: 'Desarrolladores y agentes de IA',
      headline: 'La misma API, del sitio web a tu aplicación.',
      lead: 'Usa la API, los servidores MCP y el SDK para que tu aplicación o agente lea datos, gestione tu biblioteca y envíe propuestas. Los agentes actúan con tu autorización y las personas revisan los cambios antes de aplicarlos.',
      link: 'Ver recursos para desarrolladores',
      code: ['# Busca en el catálogo sin iniciar sesión', 'curl -G \\', '  "$REZICS_API/v1/search/catalogue" \\', '  --data-urlencode "q=novela ligera" \\', '  -d language=es -d limit=5'].join('\n'),
      codeLabel: 'Ejemplo de una solicitud para buscar en el catálogo de REZICS con curl',
      caption: 'Define REZICS_API con la dirección del servicio de API. language indica el idioma de los resultados de búsqueda.',
    },
    principles: {
      eyebrow: 'Principios',
      headline: 'Nuestro compromiso contigo.',
      items: [
        { title: 'Código abierto', body: 'REZICS publica su código fuente con la licencia AGPL-3.0 para que cualquiera pueda consultarlo, instalarlo y mejorarlo.' },
        { title: 'Sin rastreadores publicitarios', body: 'No usamos rastreadores publicitarios ni vendemos datos personales.' },
        { title: 'Tus datos privados no se usan para entrenar', body: 'Por defecto, los borradores privados y el historial de lectura no se usan para entrenar modelos de IA. Para hacerlo, tendrías que aceptarlo de forma explícita.' },
        { title: 'Tus datos son tuyos', body: 'Puedes exportar tu biblioteca, tus listas y tus borradores. La participación básica y la exportación son gratuitas.' },
        { title: 'La automatización siempre se identifica', body: 'Las acciones automatizadas, tanto oficiales como de terceros, se identifican como tales y muestran quién las opera.' },
      ],
    },
    finale: {
      headline: 'Trae lo que te importa.',
      body: 'Crea una cuenta y reúne tu biblioteca, tus listas y tus valoraciones en un mismo grafo.',
    },
  },
  notFound: {
    meta: {
      title: 'No se encontró esta página',
      description:
        'Esta dirección no lleva a ninguna página de REZICS. Vuelve al inicio, explora un catálogo o elige una guía para encontrar una obra, una versión o una herramienta de desarrollo.',
    },
    eyebrow: '404',
    headline: 'Esta página no está aquí.',
    body: 'El enlace puede haber cambiado. Vuelve al inicio o elige un tema de la lista.',
    back: 'Volver al inicio',
    imageAlt: 'Una hoja de papel azul claro tiene un hueco cuadrado en el centro que deja ver el papel de debajo. La pieza recortada ha desaparecido.',
    restart: 'Retoma la búsqueda',
  },
  footer: {
    tagline: 'Un índice universal y una comunidad abierta',
    sitemap: 'Mapa del sitio',
    agents: 'Agentes de IA',
    source: 'Código fuente',
    sourceUrl: 'https://github.com/rezics/rezics-next',
    colophon: 'Este sitio no analiza el tráfico ni carga recursos de terceros.',
    copyright: '© 2026 REZICS Inc.',
  },
};
