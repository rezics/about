import type { Kind } from './schema';

/** Directory entries and the attributes displayed in each section. */
export const kinds: Kind[] = [
  {
    id: 'books',
    name: 'Library',
    group: 'works',
    summary: 'One work, every edition and translation',
    parts: ['identity', 'editions', 'credits', 'relations', 'progress', 'ratings', 'wiki', 'lists'],
  },
  {
    id: 'anime',
    name: 'Anime',
    group: 'works',
    summary: 'Seasons, episodes, schedules, and source works',
    parts: ['identity', 'schedule', 'credits', 'relations', 'progress', 'ratings', 'discussion', 'wiki'],
  },
  {
    id: 'manga',
    name: 'Manga',
    group: 'works',
    summary: 'Volumes, chapters, and translations in every language',
    parts: ['identity', 'editions', 'credits', 'relations', 'progress', 'ratings', 'discussion', 'offers'],
  },
  {
    id: 'games',
    name: 'Games',
    group: 'works',
    summary: 'Platforms, editions, ratings, and purchases',
    parts: ['identity', 'editions', 'credits', 'relations', 'specs', 'ratings', 'discussion', 'offers'],
  },
  {
    id: 'software',
    name: 'Software',
    group: 'works',
    summary: 'Compatibility, availability, and alternatives',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'offers', 'follow'],
  },
  {
    id: 'visual-novels',
    name: 'Visual novels',
    group: 'works',
    summary: 'An edition with the right language, platform, and translation',
    parts: ['identity', 'editions', 'names', 'credits', 'relations', 'facets', 'progress', 'wiki'],
  },
  {
    id: 'mcp',
    name: 'MCP Hub',
    group: 'agents',
    summary: 'MCP server versions and compatibility records',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'lists', 'follow'],
  },
  {
    id: 'skills',
    name: 'Skill Hub',
    group: 'agents',
    summary: 'Skill files, dependencies, and compatibility records',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'lists', 'follow'],
  },
  {
    id: 'apis',
    name: 'API Hub',
    group: 'agents',
    summary: 'Versions, specifications, and ratings for public APIs',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'follow', 'lists'],
  },
];
