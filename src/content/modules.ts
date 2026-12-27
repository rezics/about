import type { Module } from './schema';

/** Names and summaries used by the homepage directory. */
export const modules: Module[] = [
  {
    id: 'universal-index',
    name: '通用索引',
    summary: '每樣東西一個身分，跨語言相連',
  },
  {
    id: 'community',
    name: '社群',
    summary: 'Realm、討論、評分與清單',
  },
  {
    id: 'zones',
    name: '站點',
    summary: '任何社群都能架一個完整網站',
  },
  {
    id: 'create',
    name: '創作與發行',
    summary: '寫作、閱讀、版本與發行',
  },
  {
    id: 'trust',
    name: '信任',
    summary: '出處、權利、管理與隱私',
  },
];

export const moduleRing = { current: '你在這裡' };
