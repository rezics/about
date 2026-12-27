import type { Part } from './schema';

/** The fifteen shared parts, in schema order. */
export const parts: Part[] = [
  { id: 'identity', name: 'Identität' },
  { id: 'names', name: 'Titel und alternative Namen' },
  { id: 'editions', name: 'Ausgaben' },
  { id: 'credits', name: 'Mitwirkende' },
  { id: 'relations', name: 'Beziehungen' },
  { id: 'facets', name: 'Filter' },
  { id: 'ratings', name: 'Bewertungen' },
  { id: 'discussion', name: 'Diskussion' },
  { id: 'wiki', name: 'Wiki' },
  { id: 'lists', name: 'Sammlungen' },
  { id: 'progress', name: 'Fortschritt' },
  { id: 'follow', name: 'Folgen' },
  { id: 'offers', name: 'Verfügbarkeit' },
  { id: 'specs', name: 'Anforderungen' },
  { id: 'schedule', name: 'Zeitplan' },
];
