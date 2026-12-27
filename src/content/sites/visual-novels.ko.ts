import type { Item, Meta, MiniSite, PartId } from '../schema';
import type { Dim, VnRelease, VnStrings } from './visual-novels';

const meta = (title: string, description: string): Meta => ({ title, description });

const releases: VnRelease[] = [
  { id: 'r1', name: '일본어 원본 1.02', values: { language: 'ja', platform: 'pc', region: 'jp', coverage: 'full' }, translator: '없음', source: '없음', status: '공식' },
  { id: 'r2', name: '중국어 콘솔판', values: { language: 'zh', platform: 'console', region: 'tw', coverage: 'full' }, translator: '배급사', source: '일본어 원본', status: '공식' },
  { id: 'r3', name: '팬 패치 1.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'partial' }, coverageNote: '공통 루트와 두 개의 루트', translator: 'Quay Circle', source: 'PC 1.02', status: '비공식' },
  { id: 'r4', name: '팬 패치 2.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'full' }, translator: 'Quay Circle', source: 'PC 1.02', status: '비공식' },
  { id: 'r5', name: '영어 체험판', values: { language: 'en', platform: 'pc', region: 'any', coverage: 'trial' }, translator: '배급사', source: '원판', status: '공식' },
  { id: 'r6', name: '모바일판', values: { language: 'ja', platform: 'mobile', region: 'tw', coverage: 'full' }, titleLanguage: 'zh', translator: '없음', source: '없음', status: '공식' },
];

const strings = {
  /** Labels shared by several pages of this site. */
  shared: {
    demo: '예시 데이터',
    dims: { language: '언어', platform: '플랫폼', region: '지역', coverage: '수록 범위' } as Record<Dim, string>,
    columns: { name: '판본', translator: '번역자', source: '기준 판본', status: '상태' },
    options: {
      language: { zh: '번체 중국어', ja: '일본어', en: '영어' },
      platform: { pc: 'PC', console: '가정용 콘솔', mobile: '모바일' },
      region: { jp: '일본', tw: '대만', any: '제한 없음' },
      coverage: { full: '전체', partial: '일부', trial: '체험판' },
    } as Record<Dim, Record<string, string>>,
    /** Followed by the name of the condition a release fails. */
    fails: '누락 · ',
    titleOnly: '제목만 중국어',
    match: '일치',
    closed: '아직 읽지 않음',
    nextPage: '다음 페이지',
    nextSite: '다음 사이트',
    nextSiteLine: '서버가 제공하는 도구를 비교하세요.',
    /** The closing statement on every page of the site. */
    closing: '번역에 쓰인 버전을 확인하세요.',
    releases,
  },

  images: {
    routes: '보라색 종이 띠가 따뜻한 흰 종이 위에서 갈라지고, 파란 갈래 하나가 오른쪽으로 뻗어 있다.',
    window: '보라색, 파란색과 분홍색 종이가 겹쳐 있으며 같은 구멍이 모든 층을 관통한다.',
    thread: '짙고 옅은 보라색 종이 두 장이 구멍으로 이어져 번역과 출처의 관계를 나타낸다.',
    fold: '보라색 종이 띠가 구간마다 펼쳐지고 끝은 여전히 접혀 있다.',
    sites: '보라색 종이 한 장이 서로 독립된 작은 구조 두 개로 접혀 있고 연결된 바닥을 함께 쓴다.',
  },

  landing: {
    hero: {
      headline: '모든 루트를 내 언어로 읽으세요.',
      lede: '첫 패치는 화가의 결말 전에 멈춥니다. The Tide Ledger의 가상 발매본에서 더 이어지는 번역을 찾아보세요.',
    },
    match: {
      label: '게임과 패치',
      headline: '패치 번호는 패치의 번호입니다.',
      body: 'Quay Circle의 패치 2.0은 모든 루트를 번역합니다. 여전히 원본 PC 게임 버전 1.02가 필요합니다. 선택 전에 패치 요건을 확인하세요.',
      queriesLabel: '중국어 번체 전체 본문',
      /** A match: the release's name, then its translator and source. */
      answer: '{name} · 번역 {translator} · 원본 {source}.',
      none: '모바일판에는 중국어 제목이 있습니다. 대사는 일본어입니다.',
      caption: '세 플랫폼에서 같은 이야기를 찾은 결과 예시입니다.',
    },
    statement: { text: '상자에 적힌 이름만', more: '내 언어로 돼 있을 수 있습니다.' },
    parts: {
      label: '발매본 점검표',
      headline: '읽으려는 판본을 확인하세요.',
      body: '비주얼 노벨 카탈로그는 개발 중입니다. 발매본을 구분할 단서를 살펴보세요.',
      notes: {
        identity: '번역 제목의 원작을 확인하세요.',
        editions: '언어 팩과 게임 버전을 맞추세요.',
        names: '상자의 제목과 본문 언어를 비교하세요.',
        credits: '번역 메모에서 팀 크레딧을 찾으세요.',
        relations: '이식판이나 각색작을 따라 원작으로 돌아가세요.',
        facets: '플랫폼과 언어, 번역 범위를 함께 기록하세요.',
        progress: '런처의 로컬 독서 일지는 설치본 하나에 속합니다.',
        wiki: '인물 정보의 근거가 된 발매본과 루트를 인용하세요.',
      } as Partial<Record<PartId, string>>,
    },
    pagesIndex: {
      label: '더 살펴보기',
      headline: '버전을 고른 뒤',
      rows: {
        releases: '릴리스 비교',
        translations: '패치가 번역한 루트 확인',
        characters: '성우 크레딧 확인',
        spoilers: '스포일러 없이 힌트 쓰기',
        wiki: '대사로 이어진 선택 인용',
        zones: '두 모임의 독서 안내 비교',
      } as Record<string, string>,
    },
    neighbours: {
      label: '각색작',
      headline: '루트 너머로 화가를 따라가세요.',
      body: '같은 인물이 책과 화면에서 다른 길을 걷습니다. 둘을 잇는 단서를 따라가는 예시입니다.',
      items: [
        { kind: 'books', label: '게임북에서 경로 선택' },
        { kind: 'anime', label: '장면 속 녹음 추적' },
        { kind: 'manga', label: '시즌에서 빠진 장 읽기' },
        { kind: 'games', label: '확장팩을 포함한 판본 확인' },
      ] as { kind: 'books' | 'anime' | 'manga' | 'games'; label: string }[],
    },
  },

  releases: {
    hero: {
      headline: '기본 게임을 확인하세요.',
      lede: '전체 이야기를 번역한 패치도 이전 발매본이 필요할 수 있습니다. 게임 판본과 별도 패키지를 비교하는 예시입니다.',
    },
    matrix: {
      label: '발매본 예시',
      headline: 'PC용 완역본을 찾으세요.',
      body: '처음에는 PC에서 중국어 번체 전체 본문을 찾도록 선택돼 있습니다. 두 팬 패치를 원본과 비교하세요.',
      filtersLabel: '버전 맞추기',
      any: '전체',
      count: '전체 {total}개 중 {n}개 버전 일치',
      note: '팬 패치 2.0은 PC 버전 1.02가 필요합니다. 패치를 고르기 전에 보유 게임을 확인하세요.',
      caption: 'The Tide Ledger · 가상 판본과 패키지',
    },
    languages: {
      text: '제목과 대사의 언어가',
      more: '서로 다를 수 있습니다.',
      body: '이 예시의 모바일판에는 중국어 제목이 있습니다. 게임 자체는 일본어라서 중국어 본문 결과에 나오지 않습니다.',
    },
    coverage: {
      label: '이야기 번역 범위',
      headline: '번역이 어디까지인지 확인하세요.',
      body: '한 패치는 도입부와 두 루트를 다룹니다. 다른 패치는 화가의 결말까지 포함합니다.',
      items: [
        { title: '완전판', body: '이 판본의 모든 루트가 번역됐습니다.' },
        { title: '일부 수록', body: '첫 선택 전에 번역된 루트 목록을 찾으세요.' },
        { title: '체험판', body: '영어 샘플은 서장 뒤에 끝납니다.' },
      ] as Item[],
    },
    status: {
      label: '출처',
      headline: '릴리스 노트를 읽으세요.',
      body: '패키지 배포자와 찾은 버전의 현재 이용 가능 여부를 확인하세요.',
      items: [
        { title: '배급사 판본', body: '배급사가 이 플랫폼에 명시한 언어를 확인하세요.' },
        { title: '팬 패치', body: '팀 자체의 호환성 안내와 원본 버전을 찾으세요.' },
        { title: '철회된 발매본', body: '오래된 참조는 더 이상 구할 수 없는 패키지를 설명할 수 있습니다.' },
        { title: '취소된 판본', body: '발표만으로는 플레이 가능한 발매본을 확인할 수 없습니다.' },
      ] as Item[],
    },
    follow: {
      label: '별도 패키지',
      headline: '플랫폼을 유지하고 언어 검색을 넓히세요.',
      body: '안내서는 모든 언어 표시를 고르고 발매본의 패키지를 여는 방법을 보여 줍니다. 별도 번역은 기본 게임의 언어 목록에 빠질 수 있습니다.',
    },
    finale: 'Quay Circle의 패치 두 개를 비교하세요.',
  },

  translations: {
    hero: {
      headline: '첫 패치에는 한 결말이 일본어로 남습니다.',
      lede: 'Quay Circle이 The Tide Ledger 번역을 다시 손봅니다. 화가 루트를 시작하기 전에 팀의 첫 패치와 두 번째 패치를 비교하세요.',
    },
    lineage: {
      label: '번역 크레딧',
      headline: '콘솔판은 배급사에서 나옵니다.',
      body: '배급사 판본에는 중국어 본문이 있습니다. PC 번역은 팬 팀이 맡았습니다. 언어가 같아도 표현이나 필요한 파일에 관해서는 알기 어렵습니다.',
    },
    record: {
      label: '패치 노트',
      headline: '버전 번호 너머를 읽으세요.',
      items: [
        { title: '팀', body: 'Quay Circle이 PC판을 번역했습니다.' },
        { title: '기본 게임', body: '두 패치 모두 일본어 PC판 1.02를 명시합니다.' },
        { title: '범위', body: '패치 1.0은 공통 루트와 인물 루트 두 개를 번역합니다.' },
        { title: '개정', body: '패치 2.0은 화가의 결말을 추가합니다. 여전히 이전 게임 발매본을 씁니다.' },
      ] as Item[],
    },
    reviews: {
      text: '실제로 읽은 번역을',
      more: '리뷰하세요.',
      body: '이후 패치에서 문구가 바뀌면 논의하는 표현이 나온 버전을 밝히세요.',
    },
    several: {
      label: '버전',
      headline: '두 독자가 서로 다른 대사를 기억할 수 있습니다.',
      body: '인용을 고치기 전에 두 소장본의 언어 팩과 기본 게임을 비교하세요. 콘솔판 번역에 나온 표현일 수도 있습니다.',
    },
    teams: {
      label: '번역팀',
      headline: '다음 독자가 확인할 방법을 남기세요.',
      items: [
        { title: '크레딧', body: '이 버전을 담당한 사람이나 팀을 밝히세요.' },
        { title: '요건', body: '시험한 플랫폼과 게임 버전을 적으세요.' },
        { title: '범위', body: '번역한 루트와 부록을 밝히세요.' },
        { title: '수정 제안', body: '변경에 영향을 받은 구절과 버전을 확인하세요.' },
      ] as Item[],
    },
    finale: '번역된 이름을 따라 성우 크레딧을 찾으세요.',
  },

  characters: {
    hero: {
      headline: '별명 뒤에 있는 목소리를 찾으세요.',
      lede: '선장은 편지에 서명할 때와 부두에서 불릴 때 이름이 다릅니다. 출연진 목록에는 어떤 인물이 나오나요?',
    },
    variants: {
      label: '등장 장면',
      headline: '이 장면에서 누가 말하는지 확인하세요.',
      body: '이름이 같은 사람이 있을 수 있습니다. 두 크레딧이 같은 역할인지 판단하기 전에 각 등장 장면을 비교하세요.',
      items: [
        { title: '부두에서', body: '선장이 화가에게서 편지를 받습니다.' },
        { title: '번역판에서', body: '선원들은 선장을 별명으로 부릅니다.' },
        { title: '이식판에서', body: '콘솔판에서는 새 성우가 같은 장면을 연기합니다.' },
      ] as Item[],
      caption: 'The Tide Ledger의 예시입니다. 들은 버전의 출연진 목록을 확인하세요.',
    },
    names: {
      label: '이름',
      headline: '나중에 밝혀지는 정보는 출연진 목록에서 빼세요.',
      body: '도입부의 별명은 처음 읽는 독자에게 도움이 될 수 있습니다. 이후 결말에서 드러나는 이름에는 경고가 필요합니다.',
      columns: { kind: '이름 유형', language: '언어', where: '등장 작품', spoiler: '스포일러' },
      rows: [
        { kind: '본명', language: '일본어', where: '첫 장면', spoiler: '스포일러 없음' },
        { kind: '중국어 번역명', language: '번체 중국어', where: '콘솔판', spoiler: '스포일러 없음' },
        { kind: '별명', language: '일본어', where: '공통 루트', spoiler: '스포일러 없음' },
      ],
      hidden: { kind: '진짜 이름', spoiler: '두 번째 루트에서 공개' },
      caption: '독자가 접하는 시점별로 묶은 이름 예시입니다.',
    },
    credits: {
      label: '출연진',
      headline: '역할과 발매본을 따라가세요.',
      body: [
        '인물과 출연진 목록의 연기자를 대조하세요. 이식판에서 성우가 바뀌거나 무음이던 장면에 목소리가 추가될 수 있습니다.',
        '한 사람이 각본을 쓰고 책의 삽화를 그리거나 다른 각색작에 출연할 수도 있습니다. 각 작품의 역할을 확인하세요.',
      ],
    },
    query: {
      label: '크레딧 확인',
      headline: '장면을 알맞은 인물과 연결하세요.',
      body: '크레딧에 빨간 목도리의 선원이 나온다고 가정하세요. 부두의 다른 인물도 같은 색을 입고 있습니다.',
      items: [
        { title: '같은 역할', body: '장면에서 빨간 목도리를 한 선원이 편지를 전합니다.' },
        { title: '다른 역할', body: '빨간 외투의 승객이 선원 뒤에 서 있습니다.' },
      ] as Item[],
      caption: '시각적 단서는 검색 범위를 좁힙니다. 크레딧의 역할로 일치 여부를 확인할 수 있습니다.',
    },
    finale: '선장의 다른 이름은 독자가 발견하게 하세요.',
  },

  spoilers: {
    hero: {
      headline: '선택지까지만 힌트를 주세요.',
      lede: '화가 루트를 찾는 플레이어는 어떤 편지를 간직해야 하는지 알아야 합니다. 안에 적힌 이름은 나중이어도 됩니다.',
    },
    fold: {
      label: '스포일러',
      headline: '설명은 나중을 위해 남겨 두세요.',
      body: '선택지 근처에 첫 힌트를 주세요. 설명은 루트와 명확한 경고를 붙여 별도 섹션에 두세요.',
    },
    route: {
      label: '안내서 예시',
      headline: '부두 첫 방문',
      here: '여기까지 읽음',
      nodes: [
        { name: '프롤로그', fact: '' },
        { name: '공통 루트', fact: '화가가 편지를 건넵니다.' },
        { name: '선택지', fact: '' },
        { name: '첫 번째 루트', fact: '봉투를 봉한 채로 둡니다.' },
        { name: '첫 결말', fact: '' },
        { name: '두 번째 루트', fact: '선장이 편지에 서명합니다.' },
        { name: '최종 결말', fact: '화가가 돌아옵니다.' },
      ],
      /** Index of the reader's position in `nodes`. */
      at: 3,
      caption: '이 예시는 첫 루트 이후의 세부 정보를 숨깁니다.',
      rules: [
        { title: '도입부', body: '편지 내용을 밝히지 않고 화가를 소개하세요.' },
        { title: '선택', body: '어떤 선택지가 루트를 여는지 알려 주세요.' },
        { title: '결말', body: '다음 일을 설명하기 전에 독자에게 경고하세요.' },
        { title: '다른 루트', body: '두 번째 루트는 따로 두세요. 한 경로를 끝내도 다른 경로가 남습니다.' },
      ] as Item[],
    },
    votes: {
      label: '설명',
      headline: '유용한 라벨도 반전을 드러낼 수 있습니다.',
      body: '작품 선택에 도움이 되는 용어인지, 미리 보면 줄거리가 드러날지 판단하세요.',
      columns: { tag: '라벨', fit: '유용성', spoiler: '스포일러' },
      rows: [
        { tag: '항구 배경', fit: '예', spoiler: '아니요' },
        { tag: '다중 엔딩', fit: '예', spoiler: '아니요' },
      ],
      hidden: { fit: '예', spoiler: '두 번째 루트 이후 공개' },
      caption: '이 가상 안내서를 위한 편집자의 선택입니다.',
    },
    filters: {
      label: '독자 메모',
      headline: '가장 넓은 설명부터 시작하세요.',
      body: [
        '\'결말이 여러 개인 바닷가 미스터리\'는 새 독자에게 어떤 이야기인지 알려 줍니다.',
        '미스터리의 열쇠를 쥔 이름은 해당 루트를 마친 독자를 위해 뒷부분에 두세요.',
      ],
    },
    apart: {
      text: '경고에서 루트를 밝히면서도',
      more: '결과는 숨길 수 있습니다.',
      body: '한 결말을 본 플레이어도 나머지는 도움 없이 발견하고 싶을 수 있습니다.',
    },
    readings: {
      label: '독서 모임',
      headline: '멈출 지점을 정하세요.',
      body: '처음 읽는 모임은 공통 루트에서 멈출 수 있습니다. 다른 모임은 모든 결말을 토론할 수도 있습니다. 토론마다 시작할 때 범위를 밝히세요.',
    },
    finale: '제목에 대사를 넣지 않고 인용하세요.',
  },

  wiki: {
    hero: {
      headline: '독자가 대사를 다시 찾을 방법을 알려 주세요.',
      lede: '화가의 답은 이전 선택에 따라 달라집니다. 다른 사람도 장면을 확인할 수 있게 발매본과 루트를 인용하세요.',
    },
    steps: {
      label: '출처 메모',
      headline: '읽은 소장본부터 시작하세요.',
      items: [
        { title: '발매본 확인', body: '플랫폼, 기본 게임 버전, 언어를 적으세요.' },
        { title: '패치 밝히기', body: '별도 팩에서 온 본문이라면 번역팀과 버전을 추가하세요.' },
        { title: '루트 설명', body: '답을 바꾸는 이전 선택을 포함하세요.' },
        { title: '장면 찾기', body: '날짜, 장소, 화자로 대사를 찾으세요.' },
        { title: '주장 확인', body: '수정을 제안하기 전에 구절과 기존 인용을 비교하세요.' },
      ] as Item[],
    },
    locator: {
      label: '출처 참조',
      headline: '부두의 편지',
      body: '같은 발매본을 가진 독자가 이 단서를 따라 대화를 찾을 수 있습니다.',
      fields: [
        { label: '게임', value: 'PC 1.02', code: true },
        { label: '번역본', value: 'Quay Circle 2.0', code: true },
        { label: '장면', value: '셋째 날 부두', code: false },
        { label: '선택', value: '편지를 봉한 채로 두기', code: false },
      ],
      caption: 'The Tide Ledger의 예시입니다. 다른 선택은 다른 답으로 이어질 수 있습니다.',
    },
    local: {
      text: '대사는 근거입니다.',
      more: '의미에는 이견이 있을 수 있습니다.',
      body: [
        '이 버전에서 화가가 한 말을 밝히세요.',
        '토론에서 답에 대한 내 해석을 설명하세요.',
        '다른 번역에서 의미가 달라지면 출처를 따로 적으세요.',
      ],
    },
    zone: {
      label: '위키',
      headline: '다른 독자가 확인할 수 있는 수정을 제안하세요.',
      body: [
        '상세 정보에서 기존 출처를 살펴보세요. 항목의 번역자 표기가 틀렸다면 릴리스 노트와 등록된 이름을 비교하세요.',
        '제안에 관련 판본을 인용하세요. 기록에서 진행 상황을 확인하세요.',
      ],
    },
    finale: '두 커뮤니티가 같은 장면을 설명하는 방식을 비교하세요.',
  },

  zones: {
    hero: {
      headline: '두 모임, 같은 이야기를 시작하는 두 방법',
      lede: '한 모임은 일본어 원본을 읽습니다. 다른 모임은 중국어 번역으로 시작합니다. 각 안내서에서 자체 언어로 소설을 소개할 수 있습니다.',
    },
    mirror: {
      label: '두 안내서',
      headline: '공통으로 쓰는 기록',
      body: '모임들은 같은 작품 정보를 공유하고 먼저 소개할 판본을 각자 고릅니다.',
      columns: { field: '', zh: '중국어 안내서', ja: '일본어 안내서' },
      rows: [
        { field: '판본', zh: '콘솔 번역판', ja: 'PC 원본' },
        { field: '첫 지점', zh: '번역자 메모', ja: '출연진 목록' },
        { field: '읽는 순서', zh: '화가부터', ja: '선장부터' },
      ],
      /** The row both sites share, set across both columns. */
      shared: { field: '작품', value: 'The Tide Ledger' },
      caption: '두 독서 모임이 같은 작품을 소개하는 예시입니다.',
    },
    zone: {
      label: 'Zone',
      headline: '새 독자에게 시작할 곳을 알려 주세요.',
      items: [
        { title: '소개', body: '이야기 이름과 안내서의 대상 독자를 밝히세요.' },
        { title: '버전', body: '각 모임이 사용한 판본을 나열하세요.' },
        { title: '루트 메모', body: '이후 선택을 논하기 전에 독자에게 경고하세요.' },
        { title: '출처', body: '조언의 근거가 된 크레딧과 릴리스 노트를 연결하세요.' },
        { title: '다음 단계', body: '접근이 허용되는 경우 모임 토론으로 안내하세요.' },
      ] as Item[],
    },
    space: {
      label: '이동할 곳',
      headline: '질문에 맞는 곳을 고르세요.',
      items: [
        { title: 'Zone', body: '주제별로 엄선한 소개를 읽으세요.' },
        { title: 'Realm', body: '모임 회원들과 루트를 논하세요.' },
        { title: '위키', body: '크레딧 출처를 살펴보세요.' },
        { title: '서재', body: '관심 있는 판본의 개인 기록을 보관하세요.' },
      ] as Item[],
    },
    community: {
      label: '독서 모임',
      headline: '다음 독자에게 도움이 될 내용을 공유하세요.',
      items: [
        { title: '토론', body: '모임이 끝낸 루트를 밝히세요.' },
        { title: '리뷰', body: '번역을 평가할 때 근거가 된 패치를 밝히세요.' },
        { title: '읽는 순서', body: '화가 루트를 먼저 읽는 이유를 설명하세요.' },
        { title: '개인 메모', body: '개인 결말 점검표는 공개 안내서에서 빼세요.' },
      ] as Item[],
    },
    script: {
      text: '한 장소에도',
      more: '여러 이름이 있을 수 있습니다.',
      body: '판본별 표기를 유지하세요. 일본어 원문을 확인하는 독자와 번역을 읽는 독자에게 필요한 단서가 다를 수 있습니다.',
    },
    creators: {
      label: '기여자 안내',
      headline: '안내서와 크레딧을 연결하세요.',
      body: '팀 이름과 사용한 정확한 패치 노트를 넣으세요. 다른 모임이 다른 판본을 추천해도 참조를 검증할 수 있습니다.',
    },
    finale: '다른 분야의 버전과 호환성을 확인하세요.',
  },
};

export default {
  id: 'visual-novels',
  base: '/visual-novels/',
  name: '비주얼 노벨',
  theme: { kind: 'visual-novels' },
  next: 'mcp',
  pages: [
    {
      slug: '',
      label: '개요',
      meta: meta(
        '내 비주얼 노벨의 번역 찾기',
        '가상 비주얼 노벨의 발매본과 패치별 언어, 플랫폼, 번역 범위를 비교하세요.',
      ),
    },
    {
      slug: 'releases',
      label: '발행 판본',
      meta: meta(
        '언어 패치에 필요한 버전 확인',
        '특정 게임 발매본의 번역 제목과 데모, 완역 패치를 구분하세요.',
      ),
    },
    {
      slug: 'translations',
      label: '번역판',
      meta: meta(
        '두 패치의 번역 범위 비교',
        '번역 개정판마다 번역자와 기본 게임, 포함된 루트를 확인하세요.',
      ),
    },
    {
      slug: 'characters',
      label: '등장인물',
      meta: meta(
        '여러 언어에서 인물 크레딧 확인',
        '다른 루트를 밝히지 않고 장면과 발매본을 바탕으로 번역된 이름이나 성우 크레딧을 추적하세요.',
      ),
    },
    {
      slug: 'spoilers',
      label: '스포일러',
      meta: meta(
        '결말을 밝히지 않고 루트 안내 쓰기',
        '새 독자에게 알릴 내용과 다른 루트 스포일러 경고를 둘 곳을 고르세요.',
      ),
    },
    {
      slug: 'wiki',
      label: '위키',
      meta: meta(
        '비주얼 노벨의 장면 인용',
        '독자가 자기 소장본에서 대사를 확인하는 데 필요한 발매본, 패치, 루트, 선택지를 알려 주세요.',
      ),
    },
    {
      slug: 'zones',
      label: '커뮤니티',
      meta: meta(
        '두 커뮤니티의 독서 안내 비교',
        '사용 언어가 다른 모임들이 같은 비주얼 노벨을 각자 독자에게 설명하는 방법을 살펴보세요.',
      ),
    },
  ],
  strings,
} satisfies MiniSite<VnStrings>;
