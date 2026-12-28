import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS | Un índice universal y una comunidad abierta',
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
    groups: { works: 'Obras y software', agents: 'Agentes de IA y desarrolladores' },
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
