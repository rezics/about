import type { Site } from './schema';

export const site: Site = {
  name: 'REZICS',
  url: 'https://about.rezics.com',
  productUrl: 'https://rezics.com',
  meta: {
    title: 'REZICS｜オープンな共通インデックスとコミュニティ',
  },
  nav: {
    products: 'プロダクト',
    engine: 'モジュール',
    developers: '開発者',
    roadmap: 'ロードマップ',
    menu: 'メニュー',
    close: '閉じる',
    skip: 'メインコンテンツへ移動',
    action: 'REZICSへ',
    productsIntro: {
      title: '9種類を、一つのインデックスで',
      body: 'それぞれのページで、共通のパーツとグラフを使います。',
      all: 'すべて見る',
    },
    engineIntro: {
      title: '5つのモジュール、15のパーツ',
      body: 'すべての種類がこれらのモジュールで構成され、コミュニティや開発者も活用できます。',
      all: 'エンジンの全体を見る',
    },
    groups: { works: '作品とソフトウェア', agents: 'AIエージェントと開発者' },
  },
  notFound: {
    meta: {
      title: 'ページが見つかりません',
      description:
        'このアドレスにREZICSのページはありません。ホームに戻るか、カタログやガイドから作品、リリース、開発者ツールを探してください。',
    },
    eyebrow: '404',
    headline: 'このページはありません。',
    body: 'リンクが変わった可能性があります。ホームに戻るか、下の項目を選んでください。',
    back: 'ホームに戻る',
    imageAlt: '淡い青色の紙の中央を四角く切り抜き、下の紙が見えています。切り抜いた紙はありません。',
    restart: '検索を再開する',
  },
  footer: {
    tagline: 'オープンな共通インデックスとコミュニティ',
    sitemap: 'サイトマップ',
    agents: 'AIエージェント',
    source: 'ソースコード',
    sourceUrl: 'https://github.com/rezics/rezics-next',
    colophon: 'このサイトではアクセス解析を行わず、第三者のリソースも読み込みません。',
    copyright: '© 2026 REZICS Inc.',
  },
};
