import type { Module } from './schema';

/** Names and summaries used by the homepage directory. */
export const modules: Module[] = [
  {
    id: 'universal-index',
    name: 'Index universel',
    summary: 'Une identité par élément, liée entre les langues',
  },
  {
    id: 'community',
    name: 'Communauté',
    summary: 'Communautés, discussions, notes et listes',
  },
  {
    id: 'zones',
    name: 'Zones',
    summary: 'Chaque communauté peut créer son propre site',
  },
  {
    id: 'create',
    name: 'Création et diffusion',
    summary: 'Écriture, lecture, éditions et diffusion',
  },
  {
    id: 'trust',
    name: 'Confiance',
    summary: 'Sources, droits, gouvernance et vie privée',
  },
];

export const moduleRing = { current: 'Vous êtes ici' };
