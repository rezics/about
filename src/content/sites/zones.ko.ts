import type { MiniSite } from '../schema';
import type { ZonesStrings } from './zones';

export default {
  id: 'zones',
  base: '/engine/zones/',
  name: 'Zone',
  theme: { module: 'zones' },
  pages: [
    {
      slug: '',
      label: '개요',
      meta: {
        title: '독자와 모임을 위한 Zone',
        description: '독서 모임 사이트를 방문해 이번 주에 읽을 장을 찾거나 직접 안내서를 만드세요. Zone에서 공유할 수 있는 내용과 가입이 필요한 토론을 알아보세요.',
      },
    },
  ],
  strings: {
    hero: {
      headline: ['함께 모일', '공간.'],
      lede: 'Zone에서 독서 모임이나 관심사를 위한 사이트를 만들고 처음 온 사람에게 어디서 읽기 시작하면 좋을지 알려 주세요.',
    },
    routes: {
      label: 'The Night Train Club',
      headline: '새 회원은 금요일에 시작합니다.',
      lead: '모임 대부분이 12장까지 읽었습니다. 새 독자가 결말을 보지 않고 따라잡고 싶어 합니다. 이번 주 페이지를 보내 주세요.',
      caption: '가상 독서 모임 Zone의 페이지 예시',
      entries: [
        { title: '환영합니다', path: '/' },
        { title: '읽는 순서', path: '/reading' },
        { title: '이번 금요일', path: '/reading/friday', depth: 1 },
        { title: '가져올 판본', path: '/editions' },
        { title: '마지막 장 이후', path: '/ending', note: '스포일러' },
        { title: '가입 방법', path: '/join' },
        { title: '모임 기록', path: '/archive' },
      ],
      note: '모임 사이트의 경로입니다. 링크 복사로 방문자에게 저장된 페이지의 전체 주소를 줄 수 있습니다.',
    },
    templates: {
      label: 'Zone 만들기',
      headline: '두 페이지로 시작하세요.',
      lead: '첫 모임에는 환영 인사와 독서 안내면 충분합니다. 첫 공개 버전은 직접 작성하는 페이지에 집중합니다.',
      steps: [
        { title: '사이트 이름 짓기', body: '내 Zone에서 Zone 만들기를 고르세요. 제목과 본문을 넣을 간단한 페이지로 시작하세요.' },
        { title: '방문자 환영', body: '무엇을 읽고 얼마나 자주 만나며 어디서 시작하면 되는지 설명하세요.' },
        { title: '독서 안내 추가', body: '두 번째 페이지에 장 제목과 멈출 지점을 적으세요. 페이지를 탐색 메뉴에 추가하세요.' },
        { title: '다시 읽기', body: '사이트를 저장하세요. 저장된 미리 보기에서 새 회원과 같은 경로를 따라가 보세요.' },
      ],
      note: '새 페이지를 저장한 뒤 링크를 보내세요.',
    },
    themes: {
      label: '공개 범위',
      headline: '방문할 수 있는 사람을 고르세요.',
      lead: 'Zone의 공개 범위 변경은 모든 페이지에 적용됩니다. 공개 전에 선택을 확인하세요.',
      items: [
        { title: '비공개', body: '먼저 검토할 변경 내용을 작성하는 동안 사이트를 비공개로 두세요.' },
        { title: '미등록', body: '유효한 링크를 가진 사람이 방문할 수 있습니다. 비공개 모임 정보는 본문에서 빼세요.' },
        { title: '공개', body: '독서 안내를 널리 공유하세요. 비회원으로 공개 결과를 확인하세요.' },
      ],
    },
    wiki: {
      label: '읽는 순서',
      headline: '책 한 권, 두 번의 금요일',
      lead: '독자가 따라갈 일정을 만들려면 목록에서 컬렉션을 만드세요. Zone의 링크에서 공개된 안내로 이어질 수 있습니다.',
      items: [
        { title: '첫 모임', body: '소설을 추가하고 12장에서 멈추도록 정하세요. 누가 아직 승강장에서 기다릴지 물어보세요.' },
        { title: '두 번째 모임', body: '같은 책을 다시 추가하세요. 후일담에서 멈추도록 정하고 이 모임만의 질문을 적으세요.' },
        { title: '한 주씩', body: '방문자로 목록을 미리 보세요. 독자가 맞는 질문에 도착하도록 이번 주 항목 링크를 공유하세요.' },
        { title: '놀라움을 남겨 두기', body: '독자는 준비되면 예정된 질문을 펼쳐 볼 수 있습니다. 해당 항목에 접근할 수 있다면 누구나 읽을 수 있습니다.' },
      ],
    },
    shared: {
      label: '모임',
      headline: '토론은 Realm에서 하세요.',
      lead: 'Zone은 참여 방법을 설명합니다. Realm은 회원과 규칙, 토론이 있는 커뮤니티입니다. 안내 링크를 따라 대화로 이동할 수 있습니다.',
      more: '공개 안내도 회원 전용 토론에 연결할 수 있습니다. 열려면 여전히 Realm 접근 권한이 필요합니다.',
    },
    log: {
      label: '이후 편집',
      headline: '모임이 토요일로 옮겨집니다.',
      lead: '공개 또는 미등록 Zone에서 편집 내용을 저장하면 즉시 보입니다. 크게 고쳐 쓰기 전에는 사이트를 비공개로 되돌리세요.',
      caption: '변경 후 모임 운영자가 확인할 사항',
      entries: [
        { title: '사이트', body: '환영 페이지와 이번 주 안내를 업데이트하세요.' },
        { title: '일정', body: '컬렉션 항목의 날짜를 바꾸세요. 해당 항목 링크에도 변경이 반영됩니다.' },
        { title: '대화', body: 'Realm에서 모임에 알리세요. Zone만 팔로우하는 독자는 제한된 답글을 놓칠 수 있습니다.' },
      ],
      items: [
        { title: '한 페이지 공유', body: '저장된 페이지를 열고 링크 복사를 쓰세요.' },
        { title: '사이트 소식 받기', body: 'Zone을 팔로우하세요. 로그인하면 사이드바에서 팔로우한 Zone을 찾을 수 있습니다.' },
        { title: '실시간 목록 표시', body: '컬렉션 삽입과 저장한 검색, 실시간 카탈로그 결과는 첫 공개 버전 이후 별도 접근 권한이 필요합니다.' },
      ],
    },
    closing: '다음에 가입할 사람을 위한 안내를 만드세요.',
  },
} satisfies MiniSite<ZonesStrings>;
