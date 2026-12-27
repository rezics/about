import type { Module } from './schema';

/** Names and summaries used by the homepage directory. */
export const modules: Module[] = [
  {
    id: 'universal-index',
    name: 'Universal index',
    summary: 'One identity per thing, connected across languages',
  },
  {
    id: 'community',
    name: 'Community',
    summary: 'Realms, discussions, ratings, and lists',
  },
  {
    id: 'zones',
    name: 'Zones',
    summary: 'Any community can build a complete site',
  },
  {
    id: 'create',
    name: 'Creation and publishing',
    summary: 'Writing, reading, editions, and releases',
  },
  {
    id: 'trust',
    name: 'Trust',
    summary: 'Sources, rights, moderation, and privacy',
  },
];

export const moduleRing = { current: 'You are here' };
