import type { Part } from './schema';

/** The fifteen shared parts, in schema order. */
export const parts: Part[] = [
  { id: 'identity', name: '식별 정보' },
  { id: 'names', name: '제목과 다른 이름' },
  { id: 'editions', name: '판본' },
  { id: 'credits', name: '크레딧' },
  { id: 'relations', name: '관계' },
  { id: 'facets', name: '필터' },
  { id: 'ratings', name: '평점' },
  { id: 'discussion', name: '토론' },
  { id: 'wiki', name: '위키' },
  { id: 'lists', name: '컬렉션' },
  { id: 'progress', name: '진도' },
  { id: 'follow', name: '팔로우' },
  { id: 'offers', name: '이용 가능 여부' },
  { id: 'specs', name: '요건' },
  { id: 'schedule', name: '일정' },
];
