// Three fictional trails through the same index.
export const starts = [
  {
    id: 'work',
    label: '작품',
    question: ['이 백조를', '어디서 봤을까요?'],
    from: '애니메이션 〈밤을 건너〉 · 원화',
    credit: '린청',
    to: '그림책 〈호수 너머〉 · 그림',
    title: '호수 너머',
    kind: '그림책',
    answer: '어릴 적 읽었던 그 그림책에서요.',
    evidence: '엔딩 크레디트와 그림책 판권지에 모두 린청의 이름이 있어요.',
    opening: '첫 번째 백조.',
    line: '첫 번째 백조.',
    return: '누군가 린청의 옛 스케치를 찾았어요. 종이 귀퉁이에 아직 다 그리지 못한 그 백조가 있어요.'
  },
  {
    id: 'person',
    label: '인물',
    question: ['이 대사를', '누가 썼을까요?'],
    from: '영화 〈메아리〉 · 각본',
    credit: '선위',
    to: '소설가 위옌의 본명',
    title: '철새',
    kind: '소설',
    answer: '다른 이름으로 쓴 소설을 읽은 적이 있어요.',
    evidence: '초판의 작가 소개에 각본을 쓸 때 쓴 본명이 나와요.',
    opening: '또 하나의 필명.',
    line: '한 작가, 두 이름.',
    return: '한 독자가 그녀의 편지를 정리했어요. 편지 끝에 세 번째 필명이 적혀 있어요.'
  },
  {
    id: 'question',
    label: '질문',
    question: ['시 속의 강은', '어디로 흐를까요?'],
    from: '시 〈귀향선〉 · 옛 이름',
    credit: '루촨',
    to: '오늘날의 바이수이강',
    title: '물길 지도',
    kind: '지방지',
    answer: '지금 지도에는 바이수이강으로 나와요.',
    evidence: '옛 지방지에는 같은 물길 옆에 두 이름이 적혀 있어요.',
    opening: '이름을 들어 봐요.',
    line: '그곳에 강 하나가 흐른다.',
    return: '누군가 고장 말로 시를 낭독했어요. 강의 옛 이름을 처음으로 들어요.'
  }
] as const;

export const railway = {
  description: 'REZICS는 언어와 분야를 넘어 작품과 사람, 생각을 잇는 공동 색인입니다. 연결 고리를 따라가며 출처를 확인하고 새로 알아낸 사실을 더해 보세요.',
  alt: '글자로 엮은 문을 지나 은하수로 이어지는 철길. 책장 위에서 두 이름이 겹치고 표지의 나침반이 역의 시계로 바뀝니다. 몇 년 뒤 여백에 한 줄이 더해집니다.',
  cover: '사랑할 이야기를 만나요. 글자로 엮은 문 너머로 철길이 이어집니다.',
  title: ['사랑할 이야기를', '만나요.'],
  intro: '우리 모두가 함께 쓰는 지식 색인.',
  start: '이야기 속으로',
  jump: '모든 제품',
  calm: '움직임 없이 읽기',
  calmShort: '정지 화면',
  again: '여행 시작',
  departure: '출발',
  choose: '출발점 고르기',
  route: '연결 고리 따라가기',
  acts: [
    '출발',
    '발견',
    '기록',
    '재회'
  ],
  catalogue: {
    label: '색인',
    action: '색인 둘러보기'
  },
  compare: {
    label: '연결',
    action: '연결 방식 보기'
  },
  wiki: {
    label: '근거',
    heading: '이 이름은 어디서 왔을까요?',
    action: '항목 비교하기',
    correction: '오류 바로잡기'
  },
  library: {
    label: '서재',
    summary: '소장본을 등록하고 그 구절로 돌아가기',
    heading: ['어떤 이야기는', '몇 번이고 다시 읽죠.'],
    action: '서재 둘러보기'
  },
  realms: {
    label: '커뮤니티',
    heading: ['다른 도시의 누군가도', '같은 페이지를 펼쳐요.'],
    action: '커뮤니티 둘러보기'
  },
  studio: {
    label: '창작',
    heading: '여백에 무슨 말을 남겼을까요?',
    action: 'Studio 둘러보기'
  },
  return: {
    label: '다시 찾기',
    kicker: '몇 년 뒤',
    heading: ['당신이 사랑하는 이야기는', '아직 이어지고 있어요.'],
    action: '모든 제품 둘러보기'
  }
} as const;

export const lines = [
  '아직도 기억하는 한 줄. 다른 언어로 적은 이름. 몇 년째 품고 있는 질문. ',
  '사랑할 이야기를 만나요.    첫 번째 백조.    ',
  '게임    /    애니메이션    /    과학    /    영화    /    책    /    인물    /    장소    /    생각    ',
  '화면 너머의 세계는 누가 만들었을까? 첫 그림은 어디에 등장했을까? ',
  '자연 관찰 안내서    ·    사진 한 장    ·    여백에 남은 연필 자국    ·    크레딧 속 이름    ',
  '다른 도시, 다른 언어, 같은 질문. 어딘가에서 낯선 누군가가 답을 적어 두었다. ',
  '몇 년 뒤, 읽다 만 페이지가 펼쳐진다. 여백에 다른 사람의 글씨로 새로운 이야기가 적혀 있다. '
] as const;

export const inscription = '작품  ·  인물  ·  REZICS  ·  장소  ·  생각  ·  ' as const;

export const fields = [
  '게임',
  '과학',
  '인물',
  '장소',
  '영화',
  '책'
] as const;
