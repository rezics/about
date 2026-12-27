import type { Part } from './schema';

/** The fifteen shared parts, in schema order. */
export const parts: Part[] = [
  { id: 'identity', name: '識別資料' },
  { id: 'names', name: '別名' },
  { id: 'editions', name: '版本' },
  { id: 'credits', name: '製作名單' },
  { id: 'relations', name: '關聯' },
  { id: 'facets', name: '篩選' },
  { id: 'ratings', name: '評分' },
  { id: 'discussion', name: '討論' },
  { id: 'wiki', name: '維基' },
  { id: 'lists', name: '收藏集' },
  { id: 'progress', name: '進度' },
  { id: 'follow', name: '追蹤' },
  { id: 'offers', name: '取得方式' },
  { id: 'specs', name: '需求' },
  { id: 'schedule', name: '時程' },
];
