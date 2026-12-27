import type { Kind } from './schema';

/** Directory entries and the attributes displayed in each section. */
export const kinds: Kind[] = [
  {
    id: 'books',
    name: 'Libros',
    group: 'works',
    summary: 'Una obra, todas sus ediciones y traducciones',
    parts: ['identity', 'editions', 'credits', 'relations', 'progress', 'ratings', 'wiki', 'lists'],
  },
  {
    id: 'anime',
    name: 'Anime',
    group: 'works',
    summary: 'Temporadas, episodios, calendario de emisión y obras originales',
    parts: ['identity', 'schedule', 'credits', 'relations', 'progress', 'ratings', 'discussion', 'wiki'],
  },
  {
    id: 'manga',
    name: 'Manga',
    group: 'works',
    summary: 'Tomos, capítulos y traducciones a distintos idiomas',
    parts: ['identity', 'editions', 'credits', 'relations', 'progress', 'ratings', 'discussion', 'offers'],
  },
  {
    id: 'games',
    name: 'Videojuegos',
    group: 'works',
    summary: 'Plataformas, ediciones, valoraciones y compras',
    parts: ['identity', 'editions', 'credits', 'relations', 'specs', 'ratings', 'discussion', 'offers'],
  },
  {
    id: 'software',
    name: 'Software',
    group: 'works',
    summary: 'Compatibilidad, disponibilidad y alternativas',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'offers', 'follow'],
  },
  {
    id: 'visual-novels',
    name: 'Novelas visuales',
    group: 'works',
    summary: 'Una edición con el idioma, la plataforma y la traducción adecuados',
    parts: ['identity', 'editions', 'names', 'credits', 'relations', 'facets', 'progress', 'wiki'],
  },
  {
    id: 'mcp',
    name: 'MCP Hub',
    group: 'agents',
    summary: 'Versiones y compatibilidad de servidores MCP',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'lists', 'follow'],
  },
  {
    id: 'skills',
    name: 'Skill Hub',
    group: 'agents',
    summary: 'Archivos, dependencias y compatibilidad de habilidades',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'lists', 'follow'],
  },
  {
    id: 'apis',
    name: 'API Hub',
    group: 'agents',
    summary: 'Versiones, especificaciones y valoraciones de API públicas',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'follow', 'lists'],
  },
];
