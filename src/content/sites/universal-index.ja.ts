import type { MiniSite } from '../schema';
import type { IndexStrings } from './universal-index';

export default {
  id: 'universal-index',
  base: '/engine/universal-index/',
  name: 'カタログ',
  theme: { module: 'universal-index' },
  pages: [
    {
      slug: '',
      label: '概要',
      meta: {
        title: 'REZICSカタログ',
        description: 'タイトル、翻訳、版をまたいで本をたどります。2つの目次を比べ、手元の本から一節を引用します。',
      },
    },
  ],
  strings: {
    hero: {
      headline: ['いくつもの名を', '持つ物語。'],
      lede: '題名や訳者、作者を手がかりに、言葉を越えて同じ作品を見つけられます。',
      example: '友人が日本語のタイトルで小説を勧めてくれます。本棚にはもう翻訳版があります。カタログはこの2つをつなぎます。',
    },
    names: {
      label: 'タイトル',
      headline: '3つの表紙、ひとつの小説。',
      lead: '友人が覚えているタイトルはひとつの表紙にしかありません。そのタイトルから始めて著者を確認し、各版を見ます。',
      names: [
        { name: '00:01', lang: 'zh-Hant', label: '台湾版のタイトル' },
        { name: '午前零時の駅', lang: 'ja', label: '日本語の原題' },
        { name: 'The Last Train', lang: 'en', label: '英語の書名' },
      ],
      caption: '架空の例です。タイトルだけが一致するまったく別の本にたどり着くこともあります。',
    },
    people: {
      label: 'クレジット',
      headline: '小さな文字も読みましょう。',
      lead: '扉には3人の名前があります。気になった部分のクレジットをたどります。',
      rows: [
        { title: '作家', body: '小説家の項目を開き、この本の前に出た本を探します。' },
        { title: '翻訳者', body: '英語版にはペンネームが記されています。クレジットはその表記を保ったまま翻訳者のほかの仕事にリンクできます。' },
        { title: '挿絵画家', body: '見返しの地図はこの刷のものです。著者をクレジットに載せる前に誰が描いたか確認します。' },
      ],
      characters: '物語の中の名前は別の場所につながります。本から「登場人物」を開いて駅長を探します。',
    },
    layers: {
      label: 'ライブラリ',
      headline: '読んだ本を選びましょう。',
      lead: '結末のレビュー、217ページの引用、姉妹にペーパーバック版を貸したメモはそれぞれ置く場所が違います。',
      items: [
        { title: '作品全体', body: '小説を開き、物語の議論を追ったりレビューを書いたりします。' },
        { title: '対象の版', body: '言語、出版社、形式を選びます。217ページを引用するときはこの項目を使います。' },
        { title: '手元の本', body: 'ライブラリではペーパーバック版と電子書籍を分けて残します。所蔵本の詳細は非公開です。' },
      ],
      aside: 'REZICSが本文を提供していなくてもカタログで章を説明できます。読みたい版で本文へのリンクを探しましょう。',
    },
    relations: {
      label: '関連作品',
      headline: '駅に戻るもうひとつの道。',
      lead: '映像で初めて乗客に出会う読者を想像してください。カタログが本の先へ広がったとき、作品のつながりからどこへ行けるかを示す例です。',
      items: [
        { id: 'shinyaku', rel: '続編', name: 'First Light', line: '夜明けに乗客が戻ってきます。', kind: 'books' },
        { id: 'souyaku', rel: '前日譚', name: 'Before Midnight', line: '駅長の初勤務。', kind: 'books' },
        { id: 'manga', rel: '翻案作品', name: 'マンガ', line: '新しい作家が反対側から駅を描きます。', kind: 'manga' },
        { id: 'anime', rel: '翻案作品', name: 'アニメ', line: '第1話は終章から始まります。', kind: 'anime' },
        { id: 'railgun', rel: '外伝', name: 'The Ticket Office', line: '駅員には列車の音が聞こえても姿は見えません。', kind: 'manga' },
        { id: 'vn', rel: '翻案作品', name: 'ビジュアルノベル', line: 'プレイヤーは列車に乗れます。', kind: 'visual-novels' },
      ],
      note: 'これらは架空の作品です。初回公開版では書籍、シリーズ、版を探すことに重点を置きます。',
    },
    values: {
      label: '比較',
      headline: '追加の章を探しましょう。',
      lead: 'ペーパーバック版は「The Passenger」という終章で終わります。オンライン連載版は第12章までです。作品の「版」を開いて章の一覧を比べます。',
      items: [
        { title: '別の順序を試す', body: '「目次順」を確認します。ある版では終章を序章に使っているかもしれません。' },
        { title: '両方の位置を確認する', body: '同じ版にひとつの章が2度登場することがあります。覚えている位置の章を開きます。' },
        { title: '最初のページの先を見る', body: '終章がないと判断する前に続きの章を読み込みます。次に印刷された目次を確認します。' },
      ],
    },
    merge: {
      label: '引用',
      headline: '友人に探す場所を伝えましょう。',
      lead: '同じペーパーバック版を持つ人は電子版がなくても217ページを確認できます。必要な詳細を伝えます。',
      items: [
        { title: '版を探す', body: '「引用」でISBNを入力するか公開項目のリンクを貼り付けます。出版社と日付を確認します。' },
        { title: '位置を追加する', body: '版に「The Passenger, p. 217」と添えて引用を追加します。' },
        { title: '別の一節を追加する', body: '同じホームでの前の場面にも「引用」を使います。その場面のページ番号を記します。' },
        { title: '一覧を確認する', body: '書き出す前に変更された記録を手元の本と照合します。' },
        { title: '結果を共有する', body: '本文中の引用と対応する文献一覧をコピーします。両方の一節がひとつの出典を指せます。' },
      ],
    },
    closing: '2つの版の共通点を見てみましょう。',
  },
} satisfies MiniSite<IndexStrings>;
