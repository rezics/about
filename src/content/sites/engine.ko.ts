import type { MiniSite } from '../schema';
import type { EngineStrings } from './engine';

export default {
  id: 'engine',
  base: '/engine/',
  name: '이용 방식',
  next: 'universal-index',
  pages: [
    {
      slug: '',
      label: '개요',
      meta: {
        title: 'REZICS 이용 방식',
        description: '문고본에서 독서 모임까지 빠진 한 장을 따라가 보세요. 카탈로그를 살펴보고 출처를 비교한 뒤 글을 쓸 작업 공간을 고르세요.',
      },
    },
  ],
  strings: {
    hero: {
      headline: ['이어진 단서를', '따라가요.'],
      lede: '한 소설에 두 가지 결말이 있어요. REZICS가 판본과 장, 독자들이 남긴 단서를 어떻게 연결하는지 살펴보세요.',
      example: '소설의 마지막은 텅 빈 승강장입니다. 친구는 누군가 기차에서 내렸다고 기억합니다. 둘은 같은 책을 읽었습니다.',
    },
    config: {
      label: 'The Last Train',
      headline: '두 권을 모두 펼쳐 보세요.',
      lead: 'REZICS에서 책을 찾으세요. 판본에서 온라인 연재본과 친구의 문고본에 실린 장을 비교하세요.',
      items: [
        { title: '온라인 연재본', body: '자정에 역장이 문을 잠급니다. 시간표는 비어 있습니다.' },
        { title: '문고본', body: '자정을 조금 넘겨 기차가 들어옵니다. 승객 한 명이 내립니다.' },
        { title: '순서 확인', body: '문고본은 같은 12장 뒤에 \'The Passenger\'라는 후일담이 있습니다.' },
        { title: '출처 확인', body: '친구가 217쪽에서 후일담을 찾습니다. 목차에서 제목과 위치를 확인합니다.' },
        { title: '대화로 돌아가기', body: '답글에 문고본과 쪽수를 인용하세요. 이제 다른 독자도 소장본에서 결말을 확인할 수 있습니다.' },
      ],
      note: '카탈로그가 빈 이유는 아직 누군가 그 장을 추가하지 않았기 때문일 수도 있습니다. 결론을 내리기 전에 책을 확인하세요.',
    },
    statement: ['한 장에도 REZICS 페이지가 생길 수 있습니다.', '인쇄된 책에서만 읽을 수 있어도 그렇습니다.'],
    modules: {
      label: '이용 방식',
      headline: '승객을 따라가 보세요.',
      lead: '후일담 덕분에 모임에 새로 토론할 결말이 생깁니다. 작가에게는 또 다른 이야기의 아이디어가 떠오릅니다.',
      roles: {
        'universal-index': '후일담이 있는 판본 찾기',
        community: '승객을 본 사람이 누구인지 묻기',
        zones: '모임 안내 만들기',
        create: '다른 결말 쓰기',
        trust: '근거 확인',
      },
    },
    picker: {
      label: '작업 공간',
      headline: '궁금한 것부터 시작하세요.',
      lead: '작업을 고르면 안내서가 열립니다. REZICS는 개발 중입니다. 첫 버전은 도서와 REZICS에 게재한 소설에 집중합니다.',
      legend: '작업 공간 안내',
      listTitle: '{kind} 탐색',
      link: '{kind} 알아보기',
      note: '작업 공간을 즐겨찾기에 추가하면 다음에 그곳에서 시작할 수 있습니다. 만든 것을 공유하려면 완성된 결과물의 링크를 쓰세요.',
    },
    parts: {
      label: '책 너머',
      headline: '단서는 다른 분야로 이어지기도 합니다.',
      lead: '영화에서 그 역을 다시 찾거나 게임에서 출발 음악을 듣는다고 상상해 보세요. 색인이 넓어지면 이런 질문에도 답을 찾을 수 있습니다.',
      toggle: '더 많은 연결 살펴보기',
      example: '예시',
      examples: {
        identity: '소설가가 게임도 집필합니다. 어떤 크레딧이 이 작가의 것일까요?',
        names: '번역자는 역에 어떤 이름을 썼나요?',
        editions: '어느 쇄에 면지 지도가 있나요?',
        credits: '누가 선율을 작곡하고 누가 연주했나요?',
        relations: '어떤 각색작이 문고본에서 마지막 장면을 가져왔나요?',
        facets: '야간열차가 배경인 번역 추리소설에는 무엇이 있나요?',
        ratings: '모임에서 평가한 것은 이야기인가요, 번역인가요?',
        discussion: '두 번째 승객을 알아챈 독자는 누구인가요?',
        wiki: '어느 구절에서 역 이름이 나오나요?',
        lists: '후일담은 영화를 보기 전에 읽을까요, 보고 나서 읽을까요?',
        progress: '종이책으로 옮기기 전에 연재본을 어디까지 읽었나요?',
        follow: '작가 소식과 책에 관한 토론 중 무엇을 받아 보고 싶나요?',
        offers: '특정 상점에서는 어떤 판본을 취급하나요?',
        specs: '참여형 각색작이 내 기기에서 작동하나요?',
        schedule: '독서 모임은 언제 만나 마지막 장을 토론하나요?',
      },
    },
    closing: '시작할 곳을 찾으세요.',
  },
} satisfies MiniSite<EngineStrings>;
