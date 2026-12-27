import type { Part } from './schema';

/** The fifteen shared parts, in schema order. */
export const parts: Part[] = [
  { id: 'identity', name: 'Identité' },
  { id: 'names', name: 'Titres et autres noms' },
  { id: 'editions', name: 'Éditions' },
  { id: 'credits', name: 'Contributions' },
  { id: 'relations', name: 'Relations' },
  { id: 'facets', name: 'Filtres' },
  { id: 'ratings', name: 'Notes' },
  { id: 'discussion', name: 'Discussion' },
  { id: 'wiki', name: 'Wiki' },
  { id: 'lists', name: 'Collections' },
  { id: 'progress', name: 'Progression' },
  { id: 'follow', name: 'Suivre' },
  { id: 'offers', name: 'Disponibilité' },
  { id: 'specs', name: 'Prérequis' },
  { id: 'schedule', name: 'Calendrier' },
];
