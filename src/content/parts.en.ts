import type { Part } from './schema';

/** The fifteen shared parts, in schema order. */
export const parts: Part[] = [
  { id: 'identity', name: 'Identity' },
  { id: 'names', name: 'Titles and aliases' },
  { id: 'editions', name: 'Editions' },
  { id: 'credits', name: 'Credits' },
  { id: 'relations', name: 'Relations' },
  { id: 'facets', name: 'Filters' },
  { id: 'ratings', name: 'Ratings' },
  { id: 'discussion', name: 'Discussion' },
  { id: 'wiki', name: 'Wiki' },
  { id: 'lists', name: 'Collections' },
  { id: 'progress', name: 'Progress' },
  { id: 'follow', name: 'Follow' },
  { id: 'offers', name: 'Availability' },
  { id: 'specs', name: 'Requirements' },
  { id: 'schedule', name: 'Schedule' },
];
