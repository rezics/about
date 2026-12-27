import type { Module } from './schema';

/** Names and summaries used by the homepage directory. */
export const modules: Module[] = [
  {
    id: 'universal-index',
    name: 'Universeller Index',
    summary: 'Eine Identität pro Werk, sprachübergreifend verknüpft',
  },
  {
    id: 'community',
    name: 'Community',
    summary: 'Community, Diskussionen, Bewertungen und Listen',
  },
  {
    id: 'zones',
    name: 'Zones',
    summary: 'Jede Community kann eine vollständige Website einrichten',
  },
  {
    id: 'create',
    name: 'Erstellen und Veröffentlichen',
    summary: 'Schreiben, Lesen, Ausgaben und Veröffentlichungen',
  },
  {
    id: 'trust',
    name: 'Vertrauen',
    summary: 'Quellen, Rechte, Moderation und Datenschutz',
  },
];

export const moduleRing = { current: 'Du bist hier' };
