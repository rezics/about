import type { Module } from './schema';

/** Names and summaries used by the homepage directory. */
export const modules: Module[] = [
  {
    id: 'universal-index',
    name: '共通インデックス',
    summary: '一つのアイデンティティで、言語をまたいでつながる',
  },
  {
    id: 'community',
    name: 'コミュニティ',
    summary: 'コミュニティ、ディスカッション、評価、リスト',
  },
  {
    id: 'zones',
    name: 'Zone',
    summary: 'どのコミュニティも独自のサイトを作れます',
  },
  {
    id: 'create',
    name: '制作と配信',
    summary: '執筆、読書、版、リリース',
  },
  {
    id: 'trust',
    name: '信頼',
    summary: '出典、権利、管理、プライバシー',
  },
];

export const moduleRing = { current: '現在地' };
