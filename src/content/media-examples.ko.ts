import type { PartId } from './schema';

// Fictional examples shared by the episode and reading guides to The Tide Ledger.
export const cues = {
  action: '두 장면의 음악 추적',
  title: '두 장면, 하나의 선율',
  episode: 'The Tide Ledger · 8화',
  intro: '배가 건너기 시작할 때와 끝날 때의 \'Low Tide\' 크레딧을 비교하세요.',
  scenes: [
    {
      time: '02:14', title: '배가 떠납니다',
      sound: '항구의 종소리 위로 피아노가 흐릅니다.',
      credit: '악곡만 확인',
      evidence: '큐시트에는 곡명이 있습니다. 연주자는 아직 모릅니다.',
    },
    {
      time: '18:32', title: '배가 도착합니다',
      sound: '건너편 기슭에서 같은 선율이 흐릅니다.',
      credit: '녹음 확인',
      evidence: '엔딩 크레딧에 Quay Trio가 나옵니다. 앨범 해설 책자에 따르면 이들의 테이크는 4번 트랙입니다.',
    },
  ],
  conclusion: '한 녹음이 확인됐습니다. 첫 연주에 관한 출처를 가진 청취자가 다른 녹음을 확인하는 데 도움을 줄 수 있습니다.',
  link: '크레딧 확인',
};

export const readingRoutes = {
  series: 'The Tide Ledger · 3권',
  title: '8화 뒤에 읽을 회차를 고르세요.',
  intro: '최종화는 12화까지 간 뒤 마지막 장면에서 10화로 돌아갑니다. 어느 부분부터 읽고 싶나요?',
  choices: [
    { chapter: 11, label: '빠진 이야기 읽기', note: '화가의 내륙 여행은 11화에서 시작하세요. 12화의 익숙한 상륙 장면을 건너뛰고 13화에서 이야기에 다시 합류해도 됩니다.' },
    { chapter: 13, label: '최종화 너머로', note: '13화부터 시작하세요. 배는 도착했고 등대는 이번 시즌이 가 보지 않은 첫 장소입니다.' },
  ],
  start: '여기서 시작',
  link: '장면 비교',
};

export const bookNotes: Partial<Record<PartId, string>> = {
  identity: '번역 제목을 찾고 작품을 저장하기 전에 원작자를 확인하세요.',
  editions: '연재본과 문고본의 목차를 비교하세요. 한 장이 옮겨지거나 두 번 나올 수 있습니다.',
  credits: '이 판본의 번역자와 그가 참여한 다른 책을 찾으세요.',
  relations: '각색작에서 원작의 해당 권으로 돌아가세요.',
  progress: '읽은 책에 위치를 저장하세요. 친구가 같은 판본을 열면 친구의 진도가 보입니다.',
  ratings: '리뷰가 이야기를 다루는지 특정 번역의 표현을 다루는지 확인하세요.',
  wiki: '수정을 제안할 때 소장본의 해당 쪽을 인용하세요.',
  lists: '같은 책을 두 번 추가하고 매주 다른 지점에서 멈추도록 독서 모임을 계획하세요.',
};
