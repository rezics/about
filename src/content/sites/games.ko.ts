import type { MiniSite } from '../schema';
import type { GamesStrings } from './games';

const strings: GamesStrings = {
  closingBody: '이 도구들은 개발 중입니다. 출시 버전에 따라 구성과 설치 조건이 어떻게 다른지 살펴보세요.',
  pictures: {
    hero: '따뜻한 흰 종이 위에 큰 파란 종이가 놓여 있고, 한쪽 모서리에서 여러 농도의 파란색, 보라색, 청록색 종이가 부채처럼 펼쳐집니다.',
    store: '연한 파란 종이가 파란 종이에 난 틈을 지나며 아래쪽이 살짝 말려 있습니다.',
    library: '파란 종이를 얕은 상자 모양으로 접고 앞면에 가느다란 틈을 냈습니다. 파란색, 연한 파란색, 장밋빛, 초록색 종이가 틈에 서 있고 마지막 틈은 비어 있습니다.',
    guides: '긴 파란 종이를 여러 번 접었습니다. 앞의 세 면은 펼쳐져 있고 나머지는 쌓여 있으며 위에는 흰 종이가 놓여 있습니다.',
    creators: '파란 종이판을 작은 정자로 접어 세웠고, 옆에는 보라색 종이와 연한 파란 종이가 놓여 있습니다.',
  },
  example: {
    langNames: { zh: '중국어 번체', ja: '일본어', en: '영어' },
    platforms: { pc: 'PC', console: '가정용 콘솔', handheld: '휴대용 게임기', mobile: '모바일' },
    editions: { std: '일반판', deluxe: '디럭스판', complete: '완전판' },
    releases: [
      { id: 'pc-std', platform: 'pc', edition: 'std', langs: ['zh', 'ja', 'en'] },
      { id: 'pc-deluxe', platform: 'pc', edition: 'deluxe', langs: ['zh', 'ja', 'en'] },
      { id: 'console-std', platform: 'console', edition: 'std', langs: ['ja', 'en'] },
      { id: 'console-complete', platform: 'console', edition: 'complete', langs: ['zh', 'ja', 'en'] },
      { id: 'handheld-asia', platform: 'handheld', edition: 'std', region: '아시아판', langs: ['zh', 'ja'] },
      { id: 'handheld-japan', platform: 'handheld', edition: 'std', region: '일본판', langs: ['ja'] },
      { id: 'handheld-complete', platform: 'handheld', edition: 'complete', langs: ['ja'] },
      { id: 'mobile-std', platform: 'mobile', edition: 'std', langs: [], state: '공개됨' },
    ],
  },

  landing: {
    hero: {
      headline: '맞는 발매본을 찾으세요.',
      lede: '게임에 중국어 번역이 있습니다. 휴대용 게임기판에도 들어 있을까요? The Tide Ledger 예시로 시험해 보세요.',
    },
    releases: {
      label: '가상의 모험',
      headline: '게임 하나, 여러 답',
      lead: '언어와 플랫폼을 고르세요. 강조된 판본에는 둘 다 표시돼 있습니다. 같은 휴대용 게임기에서 영어로 바꿔 번역 지원 범위를 확인하세요.',
      items: [
        { id: 'handheld-asia', title: '휴대용 게임기', body: '아시아판은 중국어 번체와 일본어를 포함합니다. 일본판에는 일본어만 나옵니다.' },
        { id: 'pc-std', title: 'PC', body: 'Standard와 Deluxe 모두 영어, 일본어, 중국어 번체를 포함합니다.' },
        { id: 'console-complete', title: '콘솔', body: 'Complete판은 Standard의 언어에 중국어 번체를 추가합니다.' },
        { id: 'mobile-std', title: '모바일', body: '발표에는 언어 정보가 없습니다. PC에서 일치해도 이 버전에 관해서는 알 수 없습니다.' },
      ],
      caption: '네 플랫폼 비교',
      link: '발매표 체험',
    },
    versions: {
      text: '언어 팩에도 자체 버전이 있습니다.',
      more: '어떤 게임 버전이 필요한지 확인하세요.',
    },
    store: {
      label: '추가 콘텐츠',
      headline: '등대 장은 별도로 나옵니다.',
      lead: '콘솔 번들에는 추가 장이 들어 있습니다. PC판은 추가 콘텐츠로 표시합니다. 패키지를 고르기 전에 기본 게임과 필수 버전을 확인하세요.',
      link: '번들 구성 읽기',
    },
    pages: {
      label: '플레이와 기여',
      headline: '첫 설치부터 리뷰까지',
      lines: {
        releases: '발매 정보 확인',
        store: '기본 게임에 맞는 패키지 찾기',
        library: '런처에서 저장 데이터 찾기',
        reviews: '플레이한 버전 밝히기',
        guides: '한 장면의 힌트 쓰기',
        creators: '스프라이트 작가 표시하기',
      },
    },
    connections: {
      label: '색인 전체',
      headline: '다른 작품에서 본 장면을 찾아보세요.',
      lead: '이 가상 게임의 배는 소설에 처음 등장했습니다. 음악, 그림, 이야기를 따라 어디에서 바뀌었는지 확인하세요.',
      tiles: [
        { to: 'visual-novels', line: 'PC판 번역 찾기' },
        { to: 'books', line: '게임북에서 경로 선택' },
        { to: 'anime', line: '피아노 녹음 추적' },
        { to: 'manga', line: '빠진 장 읽기' },
        { to: 'software', line: '도구 요건 확인' },
      ],
    },
    closing: '발매본을 고른 뒤 추가 콘텐츠를 확인하세요.',
  },

  releases: {
    hero: {
      headline: '플랫폼과 언어를 함께 확인하세요.',
      lead: '상자에 번역된 제목이 있어도 본문까지 번역됐다는 보장은 없습니다. 이 가상 게임의 판본을 비교해 보세요.',
    },
    filter: {
      label: '발매표',
      headline: '다른 플랫폼을 시험해 보세요.',
      lead: '휴대용 게임기 아시아판에는 중국어 번체가 표시됩니다. 콘솔로 바꿔 Complete판을 찾으세요.',
      groups: { lang: '텍스트 언어', platform: '플랫폼' },
      clear: '조건 지우기',
      none: '등록된 발매본 없음',
      result: '일치하는 발매본 · {count}',
      resultNone: '두 조건을 모두 명시한 발매본이 없습니다.',
      corner: '판본',
      caption: 'The Tide Ledger · 발매본과 텍스트 언어 예시',
    },
    states: {
      label: '근거',
      headline: '날짜의 맥락을 살펴보세요.',
      lead: '발매 계획 자료만으로는 플레이어가 지금 무엇을 구할 수 있는지 알기 어렵습니다.',
      items: [
        { title: '발표', body: '배급사가 명시한 게임과 플랫폼을 확인하세요.' },
        { title: '일정', body: '예정일과 발표를 함께 보관하세요.' },
        { title: '발매본', body: '플레이어가 실제로 받은 판본을 확인하세요.' },
        { title: '연기', body: '같은 배급사가 이후에 밝힌 날짜를 찾으세요.' },
        { title: '등록 해제', body: '상점이 상품을 내려도 플레이어에게는 소장본이 남을 수 있습니다.' },
      ],
    },
    languages: {
      label: '언어',
      headline: '번역 제목 너머를 살펴보세요.',
      lead: '메뉴를 읽거나 대사를 듣거나 자막을 따라갈 수 있나요? 필요한 부분마다 언어를 확인하세요.',
      items: [
        { title: '기본 제공 텍스트', body: '내 플랫폼과 지역에 해당하는 발매본을 보세요.' },
        { title: '별도 패치', body: '원본 판본, 번역자, 이야기 번역 범위를 확인하세요.' },
        { title: '이후 업데이트', body: '해당 언어를 사용하기 전에 어느 버전에서 추가됐는지 확인하세요.' },
      ],
    },
    bundles: {
      label: '목차',
      headline: 'Complete판 구성을 살펴보세요.',
      lead: '이 예시의 번들에는 기본 게임, 확장팩, 사운드트랙이 있습니다. 리메이크와 모드에는 별도 요건이 있습니다.',
      tiles: [
        { title: 'Complete', body: '콘솔 번들 하나' },
        { title: '본편', body: '항구 이야기' },
        { title: '확장 콘텐츠', body: '등대에서 펼쳐지는 새 장' },
        { title: '사운드트랙', body: '트리오의 녹음' },
        { title: '리메이크', body: '별도의 각색작' },
        { title: '모드', body: '원본 PC판 필요' },
      ],
      caption: 'The Tide Ledger의 구성 예시입니다. 내 판본의 상품 정보를 확인하세요.',
    },
    requirements: {
      label: '호환성',
      headline: '근거가 가리키는 버전을 확인하세요.',
      lead: '배급사 사양과 플레이어 경험은 서로 다른 질문에 답합니다.',
      tiles: [
        { title: '배급사', body: '대상 플랫폼과 요건' },
        { title: '플레이어 보고', body: '테스트한 하드웨어, 설정, 버전' },
        { title: '미상', body: '이 구성에 대한 근거 없음' },
      ],
    },
    offers: {
      text: '같은 제목이라도',
      more: '다른 설치본이 필요할 수 있습니다.',
      note: '모드를 고르기 전에 패키지 요건과 보유 버전을 대조하세요.',
    },
    closing: '카탈로그에서 내 기기까지 한 발매본을 따라가세요.',
  },

  store: {
    hero: {
      headline: '추가 장을 찾으세요.',
      lead: '콘솔 번들에는 등대가 등장합니다. 내 PC판은 항구에서 끝납니다. 별도 확장팩에 필요한 항목을 확인하세요.',
    },
    checkout: {
      label: '번들 구성',
      headline: '게임에 포함된 항목을 확인하세요.',
      lead: '내 플랫폼의 발매본에서 구성부터 보세요. 번들 이름은 단서일 뿐입니다.',
      items: [
        { title: '기본 게임', body: '목록에서 원래 이야기를 찾으세요.' },
        { title: '확장팩', body: '추가 장을 단독 실행할 수 있는지 확인하세요.' },
        { title: '플랫폼', body: '내 기기용 패키지인지 확인하세요.' },
        { title: '지역', body: '구입한 지역에 배포된 발매본을 확인하세요.' },
        { title: '언어', body: '본편과 추가 장의 언어를 모두 확인하세요.' },
        { title: '게임 버전', body: '필수 버전과 사용 중인 설치본을 비교하세요.' },
        { title: '기타 패키지', body: '누락된 런타임이나 두 번째 추가 콘텐츠가 있는지 확인하세요.' },
        { title: '출처', body: '배급사 릴리스 노트를 참조하는지 살펴보세요.' },
      ],
    },
    purchase: {
      label: '예시',
      headline: '언어 팩의 요건을 따라가 보세요.',
      lead: '팩과 게임의 버전 번호는 다릅니다. 함께 확인하세요.',
      steps: [
        { title: '게임', body: 'The Tide Ledger' },
        { title: '판본', body: 'PC Standard' },
        { title: '추가 콘텐츠', body: 'Lighthouse' },
        { title: '팩', body: '버전 3.1' },
        { title: '필요 항목', body: '게임 1.0' },
        { title: '확인', body: '설치 버전' },
      ],
    },
    keep: {
      label: '언어 팩',
      headline: '별도 판매되는 번역을 찾으세요.',
      lead: '게임 안내서의 발매본에는 판본별로 명시된 언어가 보입니다. 별도 번역은 이 결과에 빠질 수 있습니다.',
      more: '플랫폼을 선택한 채 모든 언어 표시를 쓰세요. 발매본을 열어 패치, 언어 팩, 기타 패키지를 확인하세요.',
    },
    privacy: {
      text: '구입 내역은 서재에 먼저 남을 수 있습니다.',
      more: '이 컴퓨터에 게임을 설치하기 전에도 그렇습니다.',
      note: '구입처 기록은 소장본을 다시 찾는 데 도움이 됩니다. 다운로드는 여전히 상점에서 관리합니다.',
    },
    refuses: {
      label: '가능한 네 가지 결과',
      headline: '무엇이 더 필요한지 정하세요.',
      items: [
        { title: '포함', body: '번들에 원하는 장과 언어가 명시돼 있습니다.' },
        { title: '별도', body: '해당 장에는 내 판본용 패키지가 필요합니다.' },
        { title: '다른 버전', body: '팩은 이전 게임 발매본을 명시합니다. 제작자의 호환성 안내를 확인하세요.' },
        { title: '미확인', body: '상품 정보에 필수 버전이 없습니다. 다른 출처를 찾으세요.' },
      ],
    },
    closing: '패키지를 고르기 전에 기본 게임을 확인하세요.',
  },

  library: {
    hero: {
      headline: '제목 하나, 설치본 두 개',
      lead: '같은 PC에 번역판과 원본을 함께 둡니다. 지난 일요일 저장 데이터는 어느 설치본에 있을까요?',
    },
    status: {
      label: '알맞은 기록 찾기',
      headline: '답을 찾고 싶은 질문부터 시작하세요.',
      items: [
        { title: '어느 발매본인가요?', body: '카탈로그에서 플랫폼과 버전을 확인합니다.' },
        { title: '어느 소장본인가요?', body: '서재에는 판본과 구입처에 관한 개인 기록이 남습니다.' },
        { title: '어느 설치본인가요?', body: '런처는 각 로컬 설치본의 프로그램과 작업 폴더, 저장 위치를 보관합니다.' },
        { title: '어느 루트인가요?', body: '비주얼 노벨의 독서 일지는 설치본 하나에 속합니다.' },
        { title: '얼마나 했나요?', body: '발자취에는 개별 세션과 플랫폼 합계를 함께 남길 수 있습니다.' },
      ],
    },
    slots: {
      label: '플레이어 메모',
      headline: '각 소장본의 위치를 정해 주세요.',
      lead: '같은 모험이 카트리지와 PC의 서로 다른 폴더 두 곳에 있을 수 있습니다.',
      columns: ['소장본', '발매본', '마지막 방문'],
      rows: [
        { slot: '카트리지', release: '휴대용 게임기, 아시아', state: '배로 건너기 완료' },
        { slot: '원본', release: 'PC, 버전 1.0', state: '부두 도착' },
        { slot: '번역판', release: 'PC, 버전 1.2', state: '등대 도착' },
      ],
      caption: '가상 플레이어의 메모입니다. 구입 기록만으로는 마지막 장면을 알 수 없습니다.',
    },
    together: {
      label: '컬렉션',
      headline: '나머지 이야기도 함께 살펴보세요.',
      lead: '독서 모임이 소설을 읽고 에피소드를 본 뒤 각색 게임을 플레이할 수 있습니다. 매체마다 모임이 함께 이야기할 지점이 달라집니다.',
      tiles: [
        { to: 'games', name: '게임', at: '등대 장' },
        { to: 'books', name: '소설', at: '편지' },
        { to: 'anime', name: '애니메이션', at: '8화' },
        { to: 'manga', name: '만화', at: '11장' },
        { to: 'visual-novels', name: '비주얼 노벨', at: '화가 루트' },
      ],
      caption: 'The Tide Ledger를 따라가며 쉬어 갈 추천 지점입니다.',
    },
    playtime: {
      label: '플레이 시간',
      headline: '중복 기록을 확인하세요.',
      lead: '플랫폼에 플레이 시간 90시간이 표시됩니다. 노트북도 일요일 세션을 기록했습니다. 플랫폼 합계에 이미 포함됐을 수 있습니다.',
      items: [
        { title: '플랫폼 합계', body: '합계와 출처를 함께 보관하세요.' },
        { title: '로컬 실행', body: '이 기기의 설치본과 시간을 기록하세요.' },
        { title: '시작 시간 누락', body: '날짜나 소요 시간만 기억한다면 그것만 쓰세요.' },
        { title: '공용 컴퓨터', body: '발자취에 보내기 전에 직접 끝낸 실행 기록만 선택하세요.' },
      ],
      note: '시간 기록만으로는 이야기를 끝냈는지 알 수 없습니다.',
    },
    takeout: {
      text: '게임을 옮기면',
      more: '저장 데이터는 남겨질 수 있습니다.',
      note: '런처는 Windows x64용으로 개발 중입니다. 안내서에서 이동 후 설치 폴더를 확인하는 방법을 설명합니다.',
    },
    closing: '마지막 저장 데이터가 있는 설치본을 찾으세요.',
  },

  reviews: {
    hero: {
      headline: '플레이한 버전을 밝혀 주세요.',
      lead: '리뷰에 저장 문제를 적었습니다. 일주일 뒤 업데이트로 해결됐습니다. 버전 번호가 있으면 두 기록을 함께 남길 수 있습니다.',
    },
    versions: {
      label: '발매 이력',
      headline: '수정으로 추천이 달라집니다.',
      lead: '보고가 모순된다고 판단하기 전에 각 플레이어가 시험한 환경을 비교하세요.',
      tiles: [
        { title: '1.0', body: '부두에서 저장 실패' },
        { title: '1.1', body: '패치로 해당 저장 문제 해결' },
        { title: '1.2', body: '장 추가' },
        { title: '2.0', body: '지도 변경' },
        { title: 'Complete', body: '확장팩 포함' },
      ],
      caption: 'The Tide Ledger의 가상 발매 이력입니다.',
    },
    who: {
      label: '대상',
      headline: '평점이 답하는 질문을 읽어 보세요.',
      lead: '한 모임은 번역 품질을 중요하게 볼 수 있습니다. 다른 모임은 모험 전체를 평가할 수 있습니다.',
      items: [
        { title: '대상', body: '리뷰 작성자가 어떤 발매본이나 작품을 선택했는지 확인하세요.' },
        { title: '집단', body: '점수를 매긴 이들이 누구인지 살펴보세요.' },
        { title: '근거', body: '함께 실린 리뷰를 읽고 평가 이유를 파악하세요.' },
      ],
    },
    targets: {
      label: '초점',
      headline: '다른 플레이어에게 유용한 정보를 주세요.',
      lead: '경험 중 설명하고 싶은 부분을 고르세요.',
      tiles: [
        { title: '이야기', body: '부두에서의 선택' },
        { title: '번역', body: '편지의 문구' },
        { title: '제작', body: '피아노와 항구의 종소리' },
        { title: '발매본', body: 'PC 저장 문제 수정' },
        { title: '연주', body: '더빙판 선장의 목소리' },
      ],
    },
    rules: {
      label: '리뷰 쓰기',
      headline: '다른 사람이 확인할 수 있는 추천을 남기세요.',
      items: [
        { title: '환경 밝히기', body: '시험한 플랫폼과 버전을 적으세요.' },
        { title: '추가 콘텐츠 밝히기', body: '다른 결말을 본 이유가 확장팩일 수 있습니다.' },
        { title: '스포일러 표시', body: '마지막 선택을 논하기 전에 경고를 넣으세요.' },
        { title: '관찰 날짜 기록', body: '이후 업데이트로 다음 플레이어의 경험이 달라질 수 있습니다.' },
      ],
    },
    talk: {
      text: '리뷰는 내 경험을 설명합니다.',
      more: '수정에는 출처가 필요합니다.',
      note: '위키에서 등록된 요건의 변경을 제안하세요. 수정한 버전의 출처를 제시하세요.',
    },
    closing: '리뷰에 맞는 독자를 고르세요.',
  },

  guides: {
    hero: {
      headline: '한 버전에 한 힌트',
      lead: '부두에 배가 없습니다. 해답을 밝히기 전에 장과 플레이어의 판본을 확인하세요.',
    },
    fog: {
      label: '첫 힌트',
      headline: '답은 나중에 알려 주세요.',
      lead: '플레이어에게 어디를 보면 될지 알려 주세요. 전체 해답은 명확한 경고와 함께 별도 섹션에 두세요.',
    },
    guides: {
      label: '버전',
      headline: '확장 지도에서는 선착장이 옮겨집니다.',
      lead: '버전 1.0 안내서는 동쪽으로 보냅니다. 버전 2.0에서는 서쪽에 보행교가 열립니다.',
      more: '버전별로 길을 안내하고 등대 확장팩 사용 여부를 밝히세요.',
    },
    rules: {
      label: '위키',
      headline: '플레이어의 관찰을 수정 제안으로 옮기세요.',
      items: [
        { title: '판본 찾기', body: '관련 PC 버전과 추가 콘텐츠를 확인하세요.' },
        { title: '출처 찾기', body: '릴리스 노트에서 지도를 찾으세요.' },
        { title: '항목 확인', body: '기존 위치와 해당 출처를 비교하세요.' },
        { title: '변경 제안', body: '버전을 포함하고 관련 지도를 가리키세요.' },
        { title: '결과 검토', body: '기록에서 제안을 추적하고 다른 근거에 답하세요.' },
      ],
    },
    adaptations: {
      label: '다른 버전',
      headline: '여러 각색작에서 배를 따라가 보세요.',
      lead: '원작 소설은 편지를 묘사합니다. 게임에서는 봉한 채로 둘 수 있습니다. 각 장면을 따라 해당 작품을 찾으세요.',
      chain: [
        { to: 'books', name: '소설', line: '편지가 항구에 도착합니다' },
        { to: 'manga', name: '만화', line: '화가가 내륙으로 떠납니다', rel: '소설 원작' },
        { to: 'anime', name: '애니메이션', line: '부두에서 피아노가 울립니다', rel: '소설 원작' },
        { to: 'visual-novels', name: '비주얼 노벨', line: '편지가 루트를 엽니다', rel: '소설 원작' },
        { to: 'games', name: '게임', line: '새벽에 배가 떠납니다', rel: '애니메이션 원작' },
      ],
      note: '추천 순서는 발매 순서와 다를 수 있습니다. 선택한 순서를 설명하세요.',
      caption: 'The Tide Ledger의 가상 작품들을 아우르는 예시입니다.',
    },
    zone: {
      text: '모임에서 루트를 비교하고',
      more: '새 회원과 안내서를 공유할 수 있습니다.',
      note: '토론에는 Realm을 쓰세요. Zone에서 안내서와 읽는 순서를 소개할 수 있습니다.',
    },
    closing: '수정 근거가 된 버전을 인용하세요.',
  },

  creators: {
    hero: {
      headline: '스프라이트 작가를 표시하세요.',
      lead: '등대지기가 타이틀 화면과 게임 안에 등장합니다. 그림부터 살펴본 뒤 게임이 쓰는 버전을 확인하세요.',
    },
    rights: {
      label: '창작 에셋',
      headline: '그림의 출처를 따라가 보세요.',
      items: [
        { title: '그림', body: '원본 삽화나 스프라이트 시트를 확인하세요.' },
        { title: '창작자', body: '작품과 함께 크레딧의 이름과 역할을 보관하세요.' },
        { title: '버전', body: '이 발매본에 쓰인 파일 형식과 크기를 확인하세요.' },
        { title: '이용 조건', body: '사용할 바로 그 파일에 명시된 조건을 찾으세요.' },
      ],
    },
    ledger: {
      label: '스프라이트 시트',
      headline: '격자와 파일을 대조하세요.',
      rows: [
        { label: '등대지기' },
        { label: '128 × 64 px', op: '시트' },
        { label: '4 × 2', op: '격자' },
        { label: '32 × 32 px', op: '칸' },
        { label: '8칸', op: '합계', total: true },
        { label: '걷기 반복 동작 6프레임' },
      ],
      note: '8칸짜리 시트에 6프레임짜리 애니메이션이 있을 수 있습니다. 나머지 두 칸에는 다른 장면의 자세가 들어갈 수 있습니다.',
      reserve: '격자가 같은 더 큰 수정본은 칸 크기가 다를 수 있습니다.',
      caption: 'The Tide Ledger 그림 예시입니다.',
    },
    name: {
      label: '크레딧',
      headline: '여러 작품에서 한 이름을 따라가세요.',
      lead: '같은 작가가 표지를 그리고 각색작의 캐릭터도 디자인할 수 있습니다. 각 크레딧에 맡은 역할을 적으세요.',
      tiles: [
        { to: 'games', name: '게임', role: '스프라이트 작가' },
        { to: 'books', name: '소설', role: '표지 작가' },
        { name: '사운드트랙', role: '음반 재킷 삽화가' },
        { to: 'anime', name: '애니메이션', role: '캐릭터 디자이너' },
      ],
      caption: '한 작가에게 가능한 크레딧입니다.',
    },
    home: {
      label: '버전',
      headline: '다음 작가에게 유용한 참조를 남기세요.',
      lead: '그림에 제목을 붙이고 창작자를 밝힌 뒤 게임에 쓰인 버전을 연결하세요.',
      more: '이후 발매본에서 격자가 바뀌면 해당 버전에 새 치수를 기록하고 기존 출처를 유지하세요.',
    },
    rules: {
      text: '미리 보기는 그림을 식별하는 데 도움이 됩니다.',
      more: '파일에는 별도 조건이 있습니다.',
      note: '파일 자체의 출처를 확인하세요. 갤러리 미리 보기의 조건은 다를 수 있습니다.',
    },
    closing: '그림과 보유 파일을 비교하세요.',
  },
};

export default {
  id: 'games',
  base: '/games/',
  name: '게임',
  theme: { kind: 'games' },
  next: 'software',
  pages: [
    {
      slug: '',
      label: '개요',
      meta: {
        title: '발매본과 플랫폼별 게임',
        description:
          '가상 어드벤처 게임의 발매표를 써 보세요. 언어와 플랫폼을 맞춘 뒤 해당 판본의 구성을 확인하세요.',
      },
    },
    {
      slug: 'releases',
      label: '발매본',
      meta: {
        title: '플레이 가능한 게임 발매본 고르기',
        description:
          '패치를 찾기 전에 한 발매본의 지역, 플랫폼, 언어, 포함된 장을 확인하세요.',
      },
    },
    {
      slug: 'store',
      label: '추가 콘텐츠',
      meta: {
        title: '게임 번들 구성 확인',
        description:
          '기본 게임의 구성과 확장팩의 다른 패키지 필요 여부, 언어 팩에 필요한 버전을 확인하세요.',
      },
    },
    {
      slug: 'library',
      label: '게임 서재',
      meta: {
        title: '알맞은 게임 소장본 찾기',
        description:
          '서재의 구입 내역과 런처의 로컬 설치본, 저장 데이터, 모드를 구분하세요.',
      },
    },
    {
      slug: 'reviews',
      label: '리뷰',
      meta: {
        title: '플레이한 버전 리뷰하기',
        description:
          '변경의 영향을 다른 플레이어도 확인할 수 있도록 리뷰에 플랫폼과 버전을 적으세요.',
      },
    },
    {
      slug: 'guides',
      label: '안내서',
      meta: {
        title: '특정 게임 버전 안내서 쓰기',
        description:
          '힌트를 주거나 수정을 제안하기 전에 장면과 발매본, 선택 콘텐츠를 확인하세요.',
      },
    },
    {
      slug: 'creators',
      label: '창작자',
      meta: {
        title: '게임 그림의 작가 표시',
        description:
          '장면의 스프라이트를 따라 창작자, 파일 버전, 출처를 찾으세요.',
      },
    },
  ],
  strings,
} satisfies MiniSite<GamesStrings>;
