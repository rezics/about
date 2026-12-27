import type { Part } from './schema';

/** The fifteen shared parts, in schema order. */
export const parts: Part[] = [
  { id: 'identity', name: '識別情報' },
  { id: 'names', name: 'タイトルと別名' },
  { id: 'editions', name: '版一覧' },
  { id: 'credits', name: 'クレジット' },
  { id: 'relations', name: '関連項目' },
  { id: 'facets', name: '絞り込み' },
  { id: 'ratings', name: '評価' },
  { id: 'discussion', name: 'ディスカッション' },
  { id: 'wiki', name: 'Wiki' },
  { id: 'lists', name: 'コレクション' },
  { id: 'progress', name: '進捗' },
  { id: 'follow', name: 'フォロー' },
  { id: 'offers', name: '入手状況' },
  { id: 'specs', name: '要件' },
  { id: 'schedule', name: '予定' },
];
