import type { MiniSite } from '../schema';
import type { IndexStrings } from './universal-index';

export default {
  id: 'universal-index',
  base: '/engine/universal-index/',
  name: '카탈로그',
  theme: { module: 'universal-index' },
  pages: [
    {
      slug: '',
      label: '개요',
      meta: {
        title: 'REZICS 카탈로그',
        description: '여러 제목과 번역, 판본에 걸쳐 책 한 권을 따라가세요. 두 목차를 비교하고 소장본에서 구절을 인용하세요.',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: '이용 방식',
      headline: '제목으로 책을 찾으세요.',
      lede: '친구가 일본어 이름으로 소설을 추천합니다. 내 책장에는 이미 번역판이 있습니다. 카탈로그가 둘을 연결합니다.',
      alt: '어두운 종이 위에 놓인 여러 정사각형 종이 중 하나의 모서리가 들립니다.',
    },
    names: {
      label: '제목',
      headline: '표지 세 개, 소설 한 편',
      lead: '친구가 기억하는 제목은 표지 하나에만 있습니다. 그 제목으로 시작해 저자를 확인하고 판본을 둘러보세요.',
      names: [
        { name: '00:01', lang: 'zh-Hant', label: '대만판 제목' },
        { name: '午前零時の駅', lang: 'ja', label: '일본어 원제' },
        { name: 'The Last Train', lang: 'en', label: '영어 제목' },
      ],
      caption: '가상 예시입니다. 제목만 일치하면 전혀 다른 책으로 이어질 수도 있습니다.',
    },
    people: {
      label: '제작진',
      headline: '작은 글씨를 읽어 보세요.',
      lead: '속표지에 세 이름이 있습니다. 눈길을 끈 부분의 크레딧을 따라가세요.',
      rows: [
        { title: '작가', body: '소설가 항목을 열어 이 책보다 앞서 나온 책을 찾으세요.' },
        { title: '번역자', body: '영어판 크레딧에는 필명이 나옵니다. 크레딧에서 그 표기를 유지하며 번역자의 다른 작업을 연결할 수 있습니다.' },
        { title: '삽화가', body: '면지의 지도는 이 쇄에 속합니다. 저자의 작업으로 표시하기 전에 누가 그렸는지 확인하세요.' },
      ],
      characters: '이야기 속 이름은 다른 곳으로 이어집니다. 책에서 등장인물을 열어 역장을 찾으세요.',
    },
    layers: {
      label: '서재',
      headline: '읽은 책을 고르세요.',
      lead: '결말 리뷰, 217쪽 인용, 자매에게 문고본을 빌려줬다는 메모는 각기 다른 곳에 속합니다.',
      alt: '숯빛과 회색, 녹색 종이가 겹치고 한 모서리가 위로 말립니다.',
      items: [
        { title: '작품', body: '이야기 토론을 따라가거나 리뷰를 쓰려면 소설을 여세요.' },
        { title: '판본', body: '언어, 출판사, 형식을 고르세요. 217쪽을 인용할 때는 이 항목을 쓰세요.' },
        { title: '소장본', body: '서재에서 문고본과 전자책을 따로 보관하세요. 소장본 상세 정보는 비공개입니다.' },
      ],
      aside: 'REZICS에 제공할 본문이 없어도 카탈로그에서 장을 설명할 수 있습니다. 원하는 판본에서 읽기 링크를 찾으세요.',
    },
    relations: {
      label: '관련 작품',
      headline: '역으로 돌아가는 또 다른 길',
      lead: '한 독자가 화면에서 승객을 처음 만났다고 생각해 보세요. 카탈로그가 책 너머로 확장되면 어디까지 이어질지 보여 주는 예시입니다.',
      items: [
        { id: 'shinyaku', rel: '속편', name: 'First Light', line: '새벽에 승객이 돌아옵니다.', kind: 'books' },
        { id: 'souyaku', rel: '프리퀄', name: 'Before Midnight', line: '역장의 첫 근무입니다.', kind: 'books' },
        { id: 'manga', rel: '각색 작품', name: '만화', line: '새 작가가 반대편에서 역을 그립니다.', kind: 'manga' },
        { id: 'anime', rel: '각색 작품', name: '애니메이션', line: '후일담으로 첫 에피소드가 시작됩니다.', kind: 'anime' },
        { id: 'railgun', rel: '외전', name: 'The Ticket Office', line: '직원은 기차 소리를 듣지만 기차를 보지는 못합니다.', kind: 'manga' },
        { id: 'vn', rel: '각색 작품', name: '비주얼 노벨', line: '플레이어는 기차에 탈 수 있습니다.', kind: 'visual-novels' },
      ],
      note: '가상 작품입니다. 첫 공개 버전은 책과 시리즈, 판본 찾기에 집중합니다.',
    },
    values: {
      label: '비교',
      headline: '추가 장을 찾으세요.',
      lead: '문고본은 \'The Passenger\'라는 후일담으로 끝납니다. 온라인 연재본은 12장에서 멈춥니다. 작품에서 판본을 열고 장 목록을 비교하세요.',
      items: [
        { title: '다른 순서 시험', body: '목차 순을 확인하세요. 한 판본은 후일담을 서장으로 쓸 수도 있습니다.' },
        { title: '두 위치 확인', body: '한 판본에 같은 장이 두 번 나올 수 있습니다. 기억하는 위치의 장을 여세요.' },
        { title: '첫 페이지 너머 보기', body: '후일담이 없다고 판단하기 전에 장을 더 불러오세요. 그다음 인쇄본 목차를 확인하세요.' },
      ],
    },
    merge: {
      label: '인용',
      headline: '친구에게 어디를 볼지 알려 주세요.',
      lead: '같은 문고본을 가진 독자는 전자책 없이 217쪽을 확인할 수 있습니다. 필요한 정보를 알려 주세요.',
      items: [
        { title: '판본 찾기', body: '인용에서 ISBN을 입력하거나 공개 항목 링크를 붙여 넣으세요. 출판사와 날짜를 확인하세요.' },
        { title: '위치 추가', body: '판본 옆에 \'The Passenger, p. 217\'을 입력하고 인용을 추가하세요.' },
        { title: '두 번째 구절 추가', body: '같은 승강장에서 앞서 나온 장면에 인용을 다시 쓰세요. 별도 쪽수를 적으세요.' },
        { title: '목록 확인', body: '내보내기 전에 바뀐 기록을 책과 대조하세요.' },
        { title: '결과 공유', body: '본문 내 인용과 대응하는 참고문헌을 복사하세요. 두 구절이 같은 출처를 가리킬 수 있습니다.' },
      ],
    },
    closing: '두 판본의 공통점을 살펴보세요.',
  },
} satisfies MiniSite<IndexStrings>;
