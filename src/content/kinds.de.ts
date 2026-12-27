import type { Kind } from './schema';

/** Directory entries and the attributes displayed in each section. */
export const kinds: Kind[] = [
  {
    id: 'books',
    name: 'Bibliothek',
    group: 'works',
    summary: 'Ein Werk, alle Ausgaben und Übersetzungen',
    parts: ['identity', 'editions', 'credits', 'relations', 'progress', 'ratings', 'wiki', 'lists'],
  },
  {
    id: 'anime',
    name: 'Anime',
    group: 'works',
    summary: 'Staffeln, Folgen, Sendetermine und Vorlage',
    parts: ['identity', 'schedule', 'credits', 'relations', 'progress', 'ratings', 'discussion', 'wiki'],
  },
  {
    id: 'manga',
    name: 'Manga',
    group: 'works',
    summary: 'Bände, Kapitel und Übersetzungen in allen Sprachen',
    parts: ['identity', 'editions', 'credits', 'relations', 'progress', 'ratings', 'discussion', 'offers'],
  },
  {
    id: 'games',
    name: 'Spiele',
    group: 'works',
    summary: 'Plattformen, Ausgaben, Bewertungen und Kauf',
    parts: ['identity', 'editions', 'credits', 'relations', 'specs', 'ratings', 'discussion', 'offers'],
  },
  {
    id: 'software',
    name: 'Software',
    group: 'works',
    summary: 'Kompatibilität, Bezugsquellen und Alternativen',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'offers', 'follow'],
  },
  {
    id: 'visual-novels',
    name: 'Visual Novels',
    group: 'works',
    summary: 'Die passende Ausgabe nach Sprache, Plattform und Übersetzer',
    parts: ['identity', 'editions', 'names', 'credits', 'relations', 'facets', 'progress', 'wiki'],
  },
  {
    id: 'mcp',
    name: 'MCP Hub',
    group: 'agents',
    summary: 'Versionen und Kompatibilitätsnachweise für MCP-Server',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'lists', 'follow'],
  },
  {
    id: 'skills',
    name: 'Skill Hub',
    group: 'agents',
    summary: 'Dateien, Abhängigkeiten und Kompatibilitätsnachweise für Skills',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'lists', 'follow'],
  },
  {
    id: 'apis',
    name: 'API Hub',
    group: 'agents',
    summary: 'Versionen, Spezifikationen und Bewertungen öffentlicher APIs',
    parts: ['identity', 'editions', 'specs', 'credits', 'ratings', 'discussion', 'follow', 'lists'],
  },
];
