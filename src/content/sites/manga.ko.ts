import type { MiniSite } from '../schema';
import type { MangaStrings } from './manga';

export default {
  id: 'manga',
  base: '/manga/',
  name: '만화',
  theme: { kind: 'manga' },
  pages: [
    {
      slug: '',
      label: '개요',
      meta: {
        title: '시즌 최종화 이후의 만화',
        description:
          '애니메이션에서 한 화가 빠지고 다른 화의 순서가 바뀌었다면 만화를 어디서 읽을지 골라 보세요.',
      },
    },
    {
      slug: 'series',
      label: '판본',
      meta: {
        title: '만화 한 화가 책으로 나오기까지',
        description:
          '크레딧과 목차로 잡지 연재분, 단행본, 번역판을 비교하세요.',
      },
    },
    {
      slug: 'progress',
      label: '진행 상황',
      meta: {
        title: '다른 만화 판본에서 읽던 곳 찾기',
        description:
          '이야기와 회차, 마지막으로 읽은 컷을 맞춰 잡지에서 단행본으로 옮겨 가세요.',
      },
    },
    {
      slug: 'creators',
      label: '창작자',
      meta: {
        title: '만화 한 페이지를 그린 작가 찾기',
        description:
          '스토리, 작화, 표지, 번역 크레딧을 구분하세요. 책과 게임에서 작가를 따라가 보세요.',
      },
    },
    {
      slug: 'adaptations',
      label: '각색',
      meta: {
        title: '최종화와 만화 비교',
        description:
          '장면을 회차와 연결하고 에피소드에서 장면을 옮기면 추천 독서 순서가 어떻게 달라지는지 살펴보세요.',
      },
    },
    {
      slug: 'community',
      label: '토론',
      meta: {
        title: '독서 모임에서 한 페이지 토론하기',
        description:
          '친구가 뒤의 반전을 모른 채 참여하도록 토론에 판본과 마지막으로 다룰 회차를 적으세요.',
      },
    },
    {
      slug: 'publish',
      label: '독서 목록',
      meta: {
        title: '애니메이션 이후의 독서 순서 공유',
        description:
          '만화를 읽은 순서를 설명하고 공유 컬렉션에서 비회원이 볼 수 있는 내용을 확인하세요.',
      },
    },
  ],
  strings: {
    action: '독서 경로 선택',
    landing: {
      hero: {
        headline: '최종화 너머를 읽으세요.',
        lede: '애니메이션이 한 화를 옮기고 또 한 화는 건너뛰었습니다. REZICS의 가상 예시에서 만화를 시작하는 두 방법을 시험하세요.',
        picture: {
          name: 'hero',
          alt: '만화 한 페이지처럼 크기가 다른 창 몇 개가 뚫린 짙은 회색 두꺼운 종이. 한 창 아래로 장밋빛 종이가 비친다.',
        },
      },
      parts: {
        eyebrow: '독서 메모',
        heading: '책장의 단행본을 확인하세요.',
        notes: {
          identity: '만화와 원작 소설의 제목이 같을 수 있습니다. 작화 크레딧을 비교하세요.',
          editions: '단행본은 익숙한 회차 사이에 단편을 추가할 수 있습니다.',
          credits: '번역자 크레딧은 친구가 읽은 책을 찾는 데 도움이 됩니다.',
          relations: '애니메이션은 만화와 원작 소설을 모두 참고했을 수 있습니다.',
          progress: '내 판본에서 마지막으로 읽은 컷을 기록하세요.',
          ratings: '번역 리뷰는 판본을 밝힐 때 가장 유용합니다.',
          discussion: '토론에서 마지막으로 다루는 회차를 독자에게 알려 주세요.',
          offers: '서점의 권수를 믿기 전에 판본을 확인하세요.',
        },
      },
      pages: {
        eyebrow: '독서 안내',
        heading: '책등에서 마지막 컷까지',
        tiles: [
          { slug: 'series', chapter: '제1화', line: '잡지와 단행본 비교' },
          { slug: 'progress', chapter: '제2화', line: '번역판에서 읽던 곳 찾기' },
          { slug: 'creators', chapter: '제3화', line: '작가 크레딧 따라가기' },
          { slug: 'adaptations', chapter: '제4화', line: '장면과 회차 연결' },
          { slug: 'community', chapter: '제5화', line: '읽은 페이지 토론하기' },
          { slug: 'publish', chapter: '제6화', line: '독서 순서 공유' },
        ],
      },
      statement: {
        text: '최종화는 항구에서 끝납니다.',
        muted: '놓친 회차는 내륙에서 시작합니다.',
      },
      neighbours: {
        eyebrow: '다른 각색작',
        heading: '편지가 다른 길로 갑니다.',
        lead: '한 장과 배경 음악, 플레이어의 선택이 감상자가 아는 내용을 어떻게 바꾸는지 살펴보세요.',
        tiles: [
          { kind: 'books', line: '인쇄본 순서 확인' },
          { kind: 'anime', line: '항구 장면 알아보기' },
          { kind: 'games', line: '추가 장이 있는 판본 찾기' },
          { kind: 'visual-novels', line: '한 루트의 언어 확인' },
        ],
      },
      closing: {
        statement: '판본 비교 안내서를 여세요.',
        nextLabel: '다음 편 제1화',
        nextName: '판본',
      },
    },
    series: {
      intro: {
        eyebrow: '1장  판본',
        headline: '한 화가 다른 권으로 옮겨 갈 수 있습니다.',
        lede: '기억나는 장면에서 시작하세요. 잡지 연재분, 단행본, 번역판에서 위치가 다를 수 있습니다.',
      },
      levels: {
        eyebrow: '책장',
        heading: '책 안을 살펴보세요.',
        lead: '표지를 보면 어떤 시리즈인지 알 수 있습니다. 목차를 보면 편지를 어디에서 찾을지 알 수 있습니다.',
        picture: {
          name: 'series',
          alt: '짙은 회색의 얇은 책 십여 권이 가지런히 쌓여 있고, 위쪽 책 몇 권은 짙은 초록 종이 띠로 묶여 있다.',
        },
        items: [
          { title: '시리즈', body: '항구 이야기가 포함된 연재분을 찾으세요.' },
          {
            title: '단행본',
            body: '회차 제목과 부록을 확인하세요.',
          },
          {
            title: '화',
            body: '장면 제목을 찾으세요. 번호만 보면 다른 판본에서 다른 화를 가리킬 수 있습니다.',
          },
          { title: '합본', body: '여러 권을 한 권으로 묶을 수 있습니다. 번호가 처음부터 다시 시작하는지 확인하세요.' },
          {
            title: '번역본',
            body: '번역자 크레딧과 원본 판본을 찾으세요.',
          },
        ],
      },
      catalogue: {
        eyebrow: '소장본 비교',
        heading: '책등과 판권면을 함께 읽으세요.',
        items: [
          { title: '형식', body: '잡지 한 호인가요, 문고본인가요, 단행본인가요?' },
          { title: '출판 연도', body: '재쇄본을 확인할 때는 이 판본의 연도를 쓰세요.' },
          { title: '권수', body: '부 번호가 있는지, 새 시리즈가 1권부터 시작하는지 살펴보세요.' },
          { title: '목차', body: '보너스 페이지의 위치를 확인하세요.' },
        ],
        footnotes: [
          '공유하는 세부 정보마다 출처를 남기세요.',
          '잡지 해당 호가 없다면 어떤 단행본을 확인했는지 밝히세요.',
        ],
      },
      names: {
        eyebrow: '제목',
        heading: '새 이름을 얻은 익숙한 장면',
        body: [
          '한 번역판에서 \'The Crossing\'은 \'The Far Shore\'가 됩니다. 첫 컷과 배가 닿는 곳을 비교하세요.',
          '장면이 일치하면 어느 판본이든 쓸 수 있게 추천 글에 두 제목을 모두 적으세요.',
        ],
        items: [
          { title: 'ISBN', body: '책에 인쇄된 번호로 판본을 찾으세요.' },
          { title: '제목 언어', body: '본문 언어를 확인하세요. 번역 제목은 단서일 뿐입니다.' },
        ],
      },
      closing: {
        statement: '목차로 순서를 확인하세요.',
        nextLabel: '다음 편 제2화',
        nextName: '진행 상황',
      },
    },
    progress: {
      intro: {
        eyebrow: '제2화 진행 상황',
        headline: '마지막으로 기억나는 컷부터 시작하세요.',
        lede: '잡지는 항구에서 끝납니다. 빌린 단행본은 같은 배로 시작하지만 회차 번호가 달라졌습니다.',
      },
      language: {
        eyebrow: '새 번역',
        heading: '페이지를 넘기기 전에 장면을 맞춰 보세요.',
        lead: 'The Tide Ledger의 단서는 마지막 컷의 봉한 봉투입니다. 새 판본에서 찾은 뒤 다음 제목을 살펴보세요. 특별편이 먼저 나올 수 있습니다.',
        picture: {
          name: 'progress',
          alt: '짙은 회색의 긴 종이 띠가 여러 구간으로 접혀 있다. 오른쪽 몇 구간은 펼쳐 겹쳐 두었고, 그 사이에 장밋빛 작은 종이 조각이 끼워져 있다.',
        },
      },
      caught: {
        eyebrow: '독서 기록',
        heading: '더 읽고 싶은 내용을 정하세요.',
        items: [
          { title: '번역판 최신 권까지 읽음', body: '해당 언어로 나온 최신 권을 다 읽었습니다. 원작은 더 진행됐을 수 있습니다.' },
          { title: '잡지 최신 호까지 읽음', body: '최신 호까지 읽었습니다. 나중에 단행본에 페이지가 추가될 수 있습니다.' },
          { title: '시리즈 완결', body: '출판사가 최종화를 명시합니다. 내 판본에 있는지 확인하세요.' },
          { title: '일치 여부 불확실', body: '두 번째 판본에서 장면을 확인할 때까지 첫 판본의 위치를 유지하세요.' },
          { title: '외전', body: '지금 읽을지 본편 뒤에 돌아올지 정하세요.' },
        ],
      },
      statement: {
        text: '책장에 있는 한 권도',
        muted: '첫 독서를 기다리고 있을 수 있습니다.',
      },
      travels: {
        eyebrow: '서재',
        heading: '다시 쓸 수 있는 독서 메모를 남기세요.',
        items: [
          { title: '판본', body: '해당 권의 출판사와 언어를 적으세요.' },
          { title: '장', body: '소장본에 나온 그대로 제목을 적으세요.' },
          {
            title: '위치',
            body: '쪽수와 컷 번호를 알면 추가하세요.',
          },
          {
            title: '마지막 장면',
            body: '짧은 시각적 단서로 다른 형식에서도 장면을 찾을 수 있습니다.',
          },
          { title: '다음 방문', body: '새 화부터 시작할지 현재 장면을 마칠지 적으세요.' },
        ],
        footnote: '첫 버전은 도서와 연재물에 집중할 계획입니다. 이 만화 예시는 독서 진도에 판본이 중요한 이유를 보여 줍니다.',
      },
      closing: {
        statement: '이어 읽기에서 재독을 처리하는 방식을 살펴보세요.',
        nextLabel: '다음 편 제3화',
        nextName: '창작자',
      },
    },
    creators: {
      intro: {
        eyebrow: '제3화 창작자',
        headline: '항구 장면을 그린 작가를 찾으세요.',
        lede: '소설 표지에서 같은 가느다란 선이 눈에 들어옵니다. 기억나는 페이지의 크레딧부터 시작하세요.',
      },
      roles: {
        eyebrow: '크레딧',
        heading: '이름 옆의 역할을 찾으세요.',
        items: [
          { title: '원작', body: '누가 장면을 썼나요?' },
          { title: '작화', body: '누가 각 컷과 배경을 그렸나요?' },
          { title: '일러스트', body: '누가 표지나 컬러 삽지를 만들었나요?' },
          { title: '번역자', body: '읽은 판본의 표현은 누가 골랐나요?' },
          { title: '감수', body: '원작자가 각색에 조언했나요?' },
        ],
        footnotes: ['작가가 지금 다른 이름을 써도 크레딧에 인쇄된 표기를 유지하세요.', '표지 크레딧만으로는 내지 그림의 작가를 알 수 없습니다.'],
      },
      person: {
        eyebrow: '색인 전체',
        heading: '다른 분야에서도 작가를 따라가 보세요.',
        lead: '한 작가가 만화를 그리고 원작 소설의 삽화와 게임 배경 디자인을 맡을 수 있습니다. 이름을 연결하기 전에 역할별 출처를 확인하세요.',
        tiles: [
          { kind: 'books', line: '소설 표지' },
          { kind: 'anime', line: '시리즈 디자인' },
          { kind: 'games', line: '게임 배경화' },
        ],
      },
      statement: {
        text: '크레딧의 이름을 따라가면',
        muted: '계정을 만든 적 없는 작가를 만날 수도 있습니다.',
      },
      closing: {
        statement: '크레딧 속 인물을 찾아보세요.',
        nextLabel: '다음 편 제4화',
        nextName: '각색',
      },
    },
    adaptations: {
      intro: {
        eyebrow: '제4화 각색',
        headline: '애니메이션은 지름길을 택했습니다.',
        lede: '만화에서 읽을 곳을 찾으려면 시즌 최종화 전후의 장면을 비교하세요.',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        heading: '항해에서 빠진 기착지',
        lead: '이 가상 이야기에서 애니메이션은 건너편 기슭에 도착한 뒤 편지로 돌아갑니다. 만화는 도중에 화가를 따라 내륙으로 갑니다.',
        picture: {
          name: 'adaptations',
          alt: '짙은 초록, 짙은 회색, 장밋빛 종이 세 장이 왼쪽 위에서 오른쪽 아래로 이어지고 모서리가 서로 맞닿아 있다.',
        },
        items: [
          { title: '9화 · 부두', body: '8화 02:14에 배가 부두를 떠납니다.' },
          { title: '10화 · 편지', body: '애니메이션은 이 장면을 8화 끝에 보여 줍니다.' },
          { title: '11화 · 화가', body: '이 시즌은 내륙 여행을 건너뜁니다. 빠진 이야기는 여기서 시작하세요.' },
          { title: '12화 · 상륙', body: '18:32에 배가 건너편 기슭에 닿으며 선율이 다시 흐릅니다.' },
          { title: '13화 · 등대', body: '시즌 이후 첫 사건입니다. 바로 이어 보려면 여기서 시작하세요.' },
        ],
        footnote: '시즌에서 12화까지 다뤘지만 화면의 마지막 장면은 10화에서 왔습니다.',
      },
      relations: {
        eyebrow: '근거',
        heading: '각 연결의 이유를 밝히세요.',
        items: [
          { title: '출처', body: '크레딧에 적힌 작품을 확인하세요. 애니메이션과 만화가 각각 소설을 각색했을 수도 있습니다.' },
          { title: '에피소드', body: '시즌과 에피소드 제목, 편집본을 확인하세요.' },
          { title: '장', body: '확인한 판본의 권수와 회차를 적으세요.' },
          { title: '공통 장면', body: '배가 떠나는 모습처럼 독자가 알아볼 세부 사항을 쓰세요.' },
          { title: '새 장면', body: '애니메이션에서 추가된 장면은 만화 회차를 붙이지 않고 설명하세요.' },
          { title: '읽는 순서', body: '다음으로 넘어가기 전에 한 화를 거슬러 읽을 이유를 설명하세요.' },
        ],
        footnote: '다른 독자가 장면을 비교할 때까지 불확실한 연결은 미정으로 두세요.',
      },
      apart: {
        eyebrow: '진도',
        heading: '시청 기록이 있어도 처음 읽을 이야기가 남아 있습니다.',
        lead: '시즌을 다 봤어도 화가 이야기가 기다립니다. 읽을 책에 위치를 저장하세요.',
      },
      statement: {
        text: '애니메이션은 배가 언제 도착했는지 알려 줍니다.',
        muted: '만화는 화가가 왜 떠났는지 알려 줍니다.',
      },
      closing: {
        statement: '편집본과 인쇄된 장면을 비교하세요.',
        nextLabel: '다음 편 제5화',
        nextName: '토론',
      },
    },
    community: {
      intro: {
        eyebrow: '제5화 토론',
        headline: '쪽수와 멈출 지점을 알려 주세요.',
        lede: '10화의 편지를 이야기하고 싶습니다. 애니메이션을 같은 지점까지 본 사람은 선착장에서 벌어지는 일을 이미 알 수 있습니다.',
      },
      spoilers: {
        eyebrow: '모임 토론',
        heading: '처음 읽는 사람을 배려하세요.',
        items: [
          { title: '제목', body: '회차를 밝히세요. 제목에는 반전을 쓰지 마세요.' },
          { title: '판본', body: '다른 독자가 문장을 확인할 수 있게 번역판을 밝히세요.' },
          { title: '범위', body: '답글에서 애니메이션이나 이후 회차를 언급해도 되는지 적으세요.' },
          {
            title: '이후 사건',
            body: '결말에 이르면 명확한 경고가 있는 별도 토론을 쓰세요.',
          },
        ],
      },
      ratings: {
        eyebrow: '리뷰',
        heading: '손에 든 한 권에 관해 쓰세요.',
        lead: '번역을 고르는 독자는 어떤 번역을 읽었는지 알아야 합니다. 이야기 전체에 대한 리뷰는 글자체가 다른 판본에도 유용할 수 있습니다.',
      },
      gather: {
        eyebrow: '팬 커뮤니티',
        heading: '독서 모임을 한곳에 모으세요.',
        items: [
          {
            title: '커뮤니티',
            body: '모임의 스포일러 규칙과 토론 운영자를 정하세요.',
          },
          { title: 'Zone', body: '방문자에게 모임의 추천 순서가 담긴 시작 페이지를 제공하세요.' },
          {
            title: '위키',
            body: '출판일을 고칠 때 판권면을 인용하세요.',
          },
          { title: '컬렉션', body: '목록이 11화로 돌아가는 이유를 설명하세요.' },
          { title: '팔로우', body: '팔로우하는 사람의 새 게시물은 피드에서 확인하세요.' },
        ],
        footnote: '독서 순서를 공유해도 각 회원의 실제 진도는 비공개로 둘 수 있습니다.',
        tiles: [
          { module: 'community', line: '모임 토론 준비' },
          { module: 'zones', line: '공개 독서 안내 기획' },
        ],
      },
      closing: {
        statement: '모임에서 이 회차를 이야기하세요.',
        nextLabel: '다음 편 제6화',
        nextName: '독서 목록',
      },
    },
    publish: {
      intro: {
        eyebrow: '6장  독서 목록',
        headline: '내가 읽은 방식을 공유하세요.',
        lede: '방금 애니메이션을 다 본 사람을 위한 짧은 추천 안내를 만드세요. 컬렉션에서 책에 순서를 붙이고 각 선택을 설명할 수 있습니다.',
      },
      steps: {
        eyebrow: '추천 순서',
        heading: '빠진 회차부터 시작하세요.',
        lead: 'The Tide Ledger를 예로 들어 보세요. 친구가 이야기를 이어 가기 전에 놓친 내용을 보고 싶어 합니다.',
        picture: {
          name: 'publish',
          alt: '짙은 회색 종이를 세 면으로 접은 작은 병풍이 서 있다. 각 면에는 창이 몇 개 뚫려 빛이 그림자 사이로 비치고 옆에는 낱장이 쌓여 있다.',
        },
        items: [
          { title: '판본 선택', body: '확인한 번역판을 밝히세요.' },
          { title: '단행본 추가', body: '내륙 여행이 실린 책을 포함하세요.' },
          { title: '메모 작성', body: '11화부터 시작하라고 알려 주세요.' },
          { title: '이야기 이어 가기', body: '다음 새 사건은 13화라고 안내하세요.' },
          { title: '간격 설명', body: '시즌에서 이미 12화를 보여 줬다고 언급하세요.' },
        ],
      },
      decides: {
        eyebrow: '공유 전',
        heading: '처음 보는 사람처럼 읽어 보세요.',
        items: [
          {
            title: '제목',
            body: '안내서의 기준이 된 시즌을 적으세요.',
          },
          { title: '스포일러', body: '화가가 떠난 이유는 메모에서 빼세요.' },
          { title: '번역판', body: '회차 제목이 다른 곳을 알려 주세요.' },
          { title: '대상', body: '누가 컬렉션을 열고 등록된 항목을 볼 수 있는지 확인하세요.' },
          { title: '두 번째 경로', body: '다음 이야기가 궁금한 사람은 등대로 바로 건너뛰게 하세요.' },
        ],
      },
      elsewhere: {
        eyebrow: '최신 상태 유지',
        heading: '새 판본이 나오면 경로를 확인하세요.',
        lead: '출판사가 여러 권을 합치거나 외전을 추가할 수 있습니다. 기존 경로는 해당 판본과 연결해 두고 새 경로의 차이를 설명하세요.',
      },
      closing: {
        statement: '다음 독자를 위한 컬렉션을 만드세요.',
        nextLabel: '다음 사이트',
        nextName: '게임',
      },
    },
  },
} satisfies MiniSite<MangaStrings>;
