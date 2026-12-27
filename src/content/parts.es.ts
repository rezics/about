import type { Part } from './schema';

/** The fifteen shared parts, in schema order. */
export const parts: Part[] = [
  { id: 'identity', name: 'Identidad' },
  { id: 'names', name: 'Títulos y alias' },
  { id: 'editions', name: 'Ediciones' },
  { id: 'credits', name: 'Créditos' },
  { id: 'relations', name: 'Relaciones' },
  { id: 'facets', name: 'Filtros' },
  { id: 'ratings', name: 'Puntuaciones' },
  { id: 'discussion', name: 'Debate' },
  { id: 'wiki', name: 'Wiki' },
  { id: 'lists', name: 'Colecciones' },
  { id: 'progress', name: 'Progreso' },
  { id: 'follow', name: 'Seguir' },
  { id: 'offers', name: 'Disponibilidad' },
  { id: 'specs', name: 'Requisitos' },
  { id: 'schedule', name: 'Calendario' },
];
