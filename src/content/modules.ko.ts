import type { Module } from './schema';

/** Names and summaries used by the homepage directory. */
export const modules: Module[] = [
  {
    id: 'universal-index',
    name: '통합 색인',
    summary: '모든 항목에 하나의 정체성을 부여하고 언어를 넘어 연결합니다',
  },
  {
    id: 'community',
    name: '커뮤니티',
    summary: '커뮤니티, 토론, 평점과 목록',
  },
  {
    id: 'zones',
    name: '사이트',
    summary: '모든 커뮤니티가 자체 사이트를 만들 수 있습니다',
  },
  {
    id: 'create',
    name: '창작과 발행',
    summary: '집필, 읽기, 판본과 발행',
  },
  {
    id: 'trust',
    name: '신뢰',
    summary: '출처, 권리, 운영과 개인정보',
  },
];

export const moduleRing = { current: '현재 위치' };
