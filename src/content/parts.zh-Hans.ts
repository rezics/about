import type { Part } from './schema';

/** The fifteen shared parts, in schema order. */
export const parts: Part[] = [
  { id: 'identity', name: '身份' },
  { id: 'names', name: '标题与别名' },
  { id: 'editions', name: '版本' },
  { id: 'credits', name: '署名' },
  { id: 'relations', name: '关联' },
  { id: 'facets', name: '筛选' },
  { id: 'ratings', name: '评分' },
  { id: 'discussion', name: '讨论' },
  { id: 'wiki', name: 'Wiki' },
  { id: 'lists', name: '合集' },
  { id: 'progress', name: '进度' },
  { id: 'follow', name: '关注' },
  { id: 'offers', name: '获取途径' },
  { id: 'specs', name: '要求' },
  { id: 'schedule', name: '日程' },
];
