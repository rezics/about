import type { Module } from './schema';

/** Names and summaries used by the homepage directory. */
export const modules: Module[] = [
  {
    id: 'universal-index',
    name: '通用索引',
    summary: '每样内容只有一个身份，跨语言关联',
  },
  {
    id: 'community',
    name: '社区',
    summary: '社区、讨论、评分和书单',
  },
  {
    id: 'zones',
    name: 'Zone',
    summary: '每个社区都能搭建完整网站',
  },
  {
    id: 'create',
    name: '创作与发行',
    summary: '写作、阅读、版本与发行',
  },
  {
    id: 'trust',
    name: '信任',
    summary: '来源、权利、管理和隐私',
  },
];

export const moduleRing = { current: '你在这里' };
