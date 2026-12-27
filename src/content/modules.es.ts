import type { Module } from './schema';

/** Names and summaries used by the homepage directory. */
export const modules: Module[] = [
  {
    id: 'universal-index',
    name: 'Índice universal',
    summary: 'Una identidad por elemento, conectada entre idiomas',
  },
  {
    id: 'community',
    name: 'Comunidad',
    summary: 'Comunidades, debates, valoraciones y listas',
  },
  {
    id: 'zones',
    name: 'Zones',
    summary: 'Cualquier comunidad puede crear un sitio completo',
  },
  {
    id: 'create',
    name: 'Creación y publicación',
    summary: 'Escritura, lectura, ediciones y publicación',
  },
  {
    id: 'trust',
    name: 'Confianza',
    summary: 'Fuentes, derechos, moderación y privacidad',
  },
];

export const moduleRing = { current: 'Estás aquí' };
