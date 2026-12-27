import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS: 열린 범용 색인과 커뮤니티',
  },
  nav: {
    products: '제품',
    engine: '모듈',
    developers: '개발자',
    roadmap: '로드맵',
    menu: '메뉴',
    close: '닫기',
    skip: '본문으로 건너뛰기',
    action: 'REZICS로 이동',
    productsIntro: {
      title: '아홉 가지 종류, 하나의 색인',
      body: '각 종류마다 별도 페이지가 있으며, 같은 구성 요소와 같은 그래프를 사용합니다.',
      all: '모두 보기',
    },
    engineIntro: {
      title: '다섯 모듈, 열다섯 구성 요소',
      body: '각 종류는 이 모듈로 구성됩니다. 커뮤니티와 개발자도 이를 사용해 사이트를 만듭니다.',
      all: '엔진 전체 보기',
    },
    groups: { works: '작품과 소프트웨어', agents: 'AI 에이전트와 개발자' },
  },
  notFound: {
    meta: {
      title: '페이지를 찾을 수 없습니다',
      description:
        '이 주소에 해당하는 REZICS 페이지가 없습니다. 홈으로 돌아가거나 카탈로그를 둘러보거나 안내서를 골라 작품, 발매본, 개발자 도구를 찾아보세요.',
    },
    eyebrow: '404',
    headline: '이 페이지는 여기에 없습니다.',
    body: '링크가 변경됐을 수 있습니다. 홈으로 돌아가거나 아래에서 주제를 고르세요.',
    back: '홈으로',
    imageAlt: '연한 파란 종이 한가운데 네모난 구멍이 뚫려 아래쪽 종이가 보입니다. 잘라낸 조각은 없습니다.',
    restart: '검색 이어 가기',
  },
  footer: {
    tagline: '열린 범용 색인과 커뮤니티',
    sitemap: '사이트 안내',
    agents: 'AI 에이전트',
    source: '소스 코드',
    sourceUrl: 'https://github.com/rezics/rezics-next',
    colophon: '이 사이트는 트래픽을 분석하지 않으며 제삼자 리소스를 불러오지 않습니다.',
    copyright: '© 2026 REZICS Inc.',
  },
};
