import type { Item, Meta, MiniSite, PartId } from '../schema';
import type { Dim, VnRelease, VnStrings } from './visual-novels';

const meta = (title: string, description: string): Meta => ({ title, description });

const releases: VnRelease[] = [
  { id: 'r1', name: '日本語原版 1.02', values: { language: 'ja', platform: 'pc', region: 'jp', coverage: 'full' }, translator: 'なし', source: 'なし', status: '公式' },
  { id: 'r2', name: '中国語の据え置きゲーム機版', values: { language: 'zh', platform: 'console', region: 'tw', coverage: 'full' }, translator: '発売元', source: '日本語原版', status: '公式' },
  { id: 'r3', name: 'ファン制作パッチ 1.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'partial' }, coverageNote: '共通ルートと2つのルート', translator: 'Quay Circle', source: 'PC 1.02', status: '非公式' },
  { id: 'r4', name: 'ファン制作パッチ 2.0', values: { language: 'zh', platform: 'pc', region: 'any', coverage: 'full' }, translator: 'Quay Circle', source: 'PC 1.02', status: '非公式' },
  { id: 'r5', name: '英語体験版', values: { language: 'en', platform: 'pc', region: 'any', coverage: 'trial' }, translator: '発売元', source: 'オリジナル版', status: '公式' },
  { id: 'r6', name: 'モバイル版', values: { language: 'ja', platform: 'mobile', region: 'tw', coverage: 'full' }, titleLanguage: 'zh', translator: 'なし', source: 'なし', status: '公式' },
];

const strings = {
  /** Labels shared by several pages of this site. */
  shared: {
    demo: '例示データ',
    dims: { language: '語言', platform: 'プラットフォーム', region: '地域', coverage: '収録範囲' } as Record<Dim, string>,
    columns: { name: 'バージョン', translator: '翻訳者', source: '翻訳元', status: '状況' },
    options: {
      language: { zh: '繁体字中国語', ja: '日本語', en: '英語' },
      platform: { pc: 'PC', console: '家庭用ゲーム機', mobile: 'スマートフォン' },
      region: { jp: '日本国内', tw: '台湾', any: '指定なし' },
      coverage: { full: '全編', partial: '一部', trial: '体験版' },
    } as Record<Dim, Record<string, string>>,
    /** Followed by the name of the condition a release fails. */
    fails: '不足 · ',
    titleOnly: 'タイトルのみ中国語',
    match: '一致',
    closed: 'まだ読んでいない',
    nextPage: '次のページ',
    nextSite: '次のサイト',
    nextSiteLine: 'サーバーが提供するツールを比べましょう。',
    /** The closing statement on every page of the site. */
    closing: '翻訳の対象バージョンを確認しましょう。',
    releases,
  },

  images: {
    routes: '暖かみのある白い紙の上で、紫の紙片が分岐し、青い枝が右へ伸びています。',
    window: '紫、青、ピンクの紙が重なり、同じ形の窓がすべての層を貫いています。',
    thread: '濃淡の異なる2枚の紫の紙が穴でつながり、翻訳とその原文を表しています。',
    fold: '紫の紙帯が少しずつ広がり、端は折りたたまれたままです。',
    sites: '1枚の紫の紙から2つの独立した小さな形が折られ、底面でつながっています。',
  },

  landing: {
    hero: {
      headline: 'すべてのルートを自分の言語で読む。',
      lede: '最初のパッチは画家のエンディングの手前までです。The Tide Ledger の架空のリリースで、その先まで読めるものを探しましょう。',
    },
    match: {
      label: 'ゲームとパッチ',
      headline: 'パッチ番号はパッチ自体のものです。',
      body: 'Quay Circle のパッチ2.0は全ルートを翻訳しています。必要なのは引き続きPC原版の1.02です。選ぶ前にパッチの要件を確認します。',
      queriesLabel: '繁体字中国語の全文',
      /** A match: the release's name, then its translator and source. */
      answer: '{name}。翻訳は {translator}、翻訳元は {source}。',
      none: 'モバイル版には中国語のタイトルが付いています。会話は日本語です。',
      caption: '同じ物語の3つのプラットフォームでの結果例です。',
    },
    statement: { text: '箱に書かれたタイトルだけが', more: '自分の言語になっていることもあります。' },
    parts: {
      label: 'リリースの確認事項',
      headline: 'これから読む版を確認しましょう。',
      body: 'ビジュアルノベルのカタログは開発中です。以下はリリースを見分ける手がかりです。',
      notes: {
        identity: '翻訳タイトルの元の作品を確認します。',
        editions: 'ゲームのバージョンと言語パックを照合します。',
        names: '箱のタイトルと本文の言語を比べます。',
        credits: '翻訳メモでチームのクレジットを探します。',
        relations: '移植版や翻案作品から元の作品をたどります。',
        facets: 'プラットフォーム、言語、翻訳範囲をまとめます。',
        progress: 'Launcherのローカル読書日誌はひとつのインストール先に属します。',
        wiki: '登場人物の詳細の根拠となるリリースとルートを示します。',
      } as Partial<Record<PartId, string>>,
    },
    pagesIndex: {
      label: 'さらに探る',
      headline: '版を選んだ後で。',
      rows: {
        releases: 'リリースを比べる',
        translations: 'パッチが対応するルートを確認する',
        characters: '声優のクレジットを特定する',
        spoilers: 'ネタバレのないヒントを書く',
        wiki: 'せりふにつながった選択を示す',
        zones: '2つの読書会のガイドを比べる',
      } as Record<string, string>,
    },
    neighbours: {
      label: '翻案作品',
      headline: 'このルートの先でも画家を追いましょう。',
      body: '同じ登場人物が本と映像で別の道を進みます。これらの例で両者をつなぐ手がかりをたどります。',
      items: [
        { kind: 'books', label: 'ゲームブックで道を選ぶ' },
        { kind: 'anime', label: '場面の録音をたどる' },
        { kind: 'manga', label: 'このシーズンで省かれた章を読む' },
        { kind: 'games', label: '拡張版が含まれる版を確認する' },
      ] as { kind: 'books' | 'anime' | 'manga' | 'games'; label: string }[],
    },
  },

  releases: {
    hero: {
      headline: 'ゲーム本編を確認しましょう。',
      lede: '物語全体を翻訳するパッチでも、古いリリースが必要なことがあります。この例ではゲームの各版と別配布のパッケージを比べます。',
    },
    matrix: {
      label: 'リリース例',
      headline: 'PC版の完全な翻訳を探しましょう。',
      body: '最初の選択ではPCで繁体字中国語の全文を探します。2つのファン制作パッチを原版と照合します。',
      filtersLabel: '条件に合う版を探す',
      any: '指定なし',
      count: '全{total}版のうち{n}版が一致',
      note: 'ファン制作パッチ2.0にはPC版1.02が必要です。パッチを選ぶ前に手元のゲームを確認します。',
      caption: 'The Tide Ledger · 架空の版とパッケージ',
    },
    languages: {
      text: 'タイトルの言語と',
      more: '会話の言語が違うこともあります。',
      body: 'この例のモバイル版は中国語のタイトルです。ゲーム自体は日本語なので、中国語テキストの検索結果には入りません。',
    },
    coverage: {
      label: '物語の翻訳範囲',
      headline: '翻訳がどこまでか確認しましょう。',
      body: '一方のパッチは冒頭と2つのルートを翻訳します。もう一方は画家のエンディングも含みます。',
      items: [
        { title: '全編', body: 'この版のすべてのルートを翻訳しています。' },
        { title: '一部', body: '最初の選択をする前に翻訳済みルートの一覧を探します。' },
        { title: '体験版', body: '英語のサンプルは序章で終わります。' },
      ] as Item[],
    },
    status: {
      label: '出典',
      headline: 'リリースノートを読みましょう。',
      body: 'パッケージの配布元と見つけた版が今も入手できるかを確認します。',
      items: [
        { title: '発売元の版', body: 'このプラットフォームについて発売元が記載した言語を確認します。' },
        { title: 'ファン制作パッチ', body: 'チーム自身の互換性情報と翻訳元のバージョンを探します。' },
        { title: '配布終了のリリース', body: '古い参照先にはもう入手できないパッケージが載っていることがあります。' },
        { title: '発売中止の版', body: '発表だけでは遊べる版が出たと確認できません。' },
      ] as Item[],
    },
    follow: {
      label: '別配布のパッケージ',
      headline: 'プラットフォームを変えずに言語の検索範囲を広げましょう。',
      body: 'ハンドブックでは「すべての言語を表示」を選び、リリースのパッケージを開く方法を紹介します。別配布の翻訳は本編の言語一覧にないことがあります。',
    },
    finale: 'Quay Circle の2つのパッチを比べましょう。',
  },

  translations: {
    hero: {
      headline: '最初のパッチではひとつのエンディングが日本語のままです。',
      lede: 'Quay Circle が The Tide Ledger の翻訳を改訂します。画家のルートを始める前にチームの最初と2つ目のパッチを比べます。',
    },
    lineage: {
      label: '翻訳クレジット',
      headline: '据え置きゲーム機版は発売元が提供します。',
      body: '発売元の版には中国語本文が含まれます。PC版の翻訳はファンチームによるものです。言語が同じでも言い回しや必要なファイルまではわかりません。',
    },
    record: {
      label: 'パッチノート',
      headline: 'バージョン番号の先まで読みましょう。',
      items: [
        { title: 'チーム', body: 'PC版は Quay Circle が翻訳しました。' },
        { title: 'ゲーム本編', body: '両方のパッチが日本語PC版1.02を指定しています。' },
        { title: '翻訳範囲', body: 'パッチ1.0は共通ルートと2人のキャラクターのルートを翻訳します。' },
        { title: '改訂', body: 'パッチ2.0で画家のエンディングが加わります。ゲームは引き続き以前のリリースを使います。' },
      ] as Item[],
    },
    reviews: {
      text: '実際に読んだ翻訳を',
      more: 'レビューしましょう。',
      body: '後のパッチで表現が変わったら、論じる文言が載った版を示します。',
    },
    several: {
      label: 'バージョン',
      headline: '読者によって覚えているせりふが違うことがあります。',
      body: '引用を修正する前に両者の言語パックとゲーム本編を比べます。据え置きゲーム機版の訳かもしれません。',
    },
    teams: {
      label: '翻訳チームへ',
      headline: '次の読者に確認方法を残しましょう。',
      items: [
        { title: 'クレジット', body: 'この版を担当した人やグループを明記します。' },
        { title: '要件', body: 'テストしたプラットフォームとゲームのバージョンを示します。' },
        { title: '翻訳範囲', body: '翻訳したルートや特典を伝えます。' },
        { title: '訂正', body: '変更があった一節と版を特定します。' },
      ] as Item[],
    },
    finale: '翻訳された名前から声優のクレジットをたどります。',
  },

  characters: {
    hero: {
      headline: '愛称から声の主を探しましょう。',
      lede: '船長は手紙にある名前で署名し、岸壁では別の名前で呼ばれて応えます。キャスト一覧にはどの登場人物として載っているでしょうか？',
    },
    variants: {
      label: '登場場面',
      headline: 'この場面で話している人を確認しましょう。',
      body: '同名の別人もいます。2つのクレジットが同じ役を指すか決める前に登場場面を比べます。',
      items: [
        { title: '岸壁で', body: '船長が画家から手紙を受け取ります。' },
        { title: '翻訳版で', body: '船員は船長を愛称で呼びます。' },
        { title: '移植版で', body: '据え置きゲーム機版では同じ場面を新しい声優が演じます。' },
      ] as Item[],
      caption: 'The Tide Ledger の例です。聴いた版のキャスト一覧を確認しましょう。',
    },
    names: {
      label: '名前',
      headline: '後で明かされることをキャスト一覧に書かないようにしましょう。',
      body: '冒頭で使われる愛称は初めて読む人に役立ちます。後のエンディングで明かされる名前には警告が必要です。',
      columns: { kind: '名稱類型', language: '語言', where: '登場作品', spoiler: 'ネタバレ' },
      rows: [
        { kind: '本名', language: '日文', where: '冒頭の場面', spoiler: 'ネタバレなし' },
        { kind: '中文譯名', language: '繁體中文', where: '据え置きゲーム機版', spoiler: 'ネタバレなし' },
        { kind: '暱稱', language: '日文', where: '共通ルート', spoiler: 'ネタバレなし' },
      ],
      hidden: { kind: '真名', spoiler: '2つ目のルートで判明' },
      caption: '読者が出会う時点ごとに名前をまとめた例です。',
    },
    credits: {
      label: 'キャスト',
      headline: '役とリリースをたどりましょう。',
      body: [
        '登場人物をキャスト一覧の演者と照合します。移植版では声優が変わったり、以前は無音だった場面に声が付いたりすることがあります。',
        '同じ人が脚本を書いたり、本の挿絵を描いたり、別の翻案作品に出演したりすることもあります。作品ごとの役割を確認します。',
      ],
    },
    query: {
      label: 'クレジットの確認',
      headline: '場面と正しい登場人物を対応させましょう。',
      body: 'クレジットに赤いスカーフの船員とあるとします。岸壁には同じ色を身に着けた別の人物もいます。',
      items: [
        { title: '一致する役', body: '場面で手紙を届けるのは赤いスカーフの船員です。' },
        { title: '別の役', body: '赤いコートの乗客が船員の後ろに立っています。' },
      ] as Item[],
      caption: '見た目の手がかりで候補を絞れます。クレジットの役名が特定に役立ちます。',
    },
    finale: '船長の別名は読者が見つける楽しみに残しましょう。',
  },

  spoilers: {
    hero: {
      headline: '選択のところまでのヒントを出しましょう。',
      lede: '画家のルートを探す人が知りたいのはどの手紙を残すかです。中にある名前は後でかまいません。',
    },
    fold: {
      label: 'ネタバレ',
      headline: '説明は後にとっておきましょう。',
      body: '選択肢の近くに最初のヒントを置きます。説明は別の節に分け、ルート名と明確な警告を添えます。',
    },
    route: {
      label: 'ガイド例',
      headline: '初めての岸壁。',
      here: '読んだ位置',
      nodes: [
        { name: 'プロローグ', fact: '' },
        { name: '共通ルート', fact: '画家があなたに手紙を渡す。' },
        { name: '選択肢', fact: '' },
        { name: '最初のルート', fact: 'あなたは封筒を開けずにおく。' },
        { name: '最初のエンディング', fact: '' },
        { name: '2つ目のルート', fact: '船長が手紙に署名する。' },
        { name: '最後のエンディング', fact: '画家が戻ってくる。' },
      ],
      /** Index of the reader's position in `nodes`. */
      at: 3,
      caption: 'この例では最初のルートより先の詳細を伏せています。',
      rules: [
        { title: '導入', body: '手紙の中身を明かさずに画家を紹介します。' },
        { title: '選択', body: 'ルートが開く選択肢を読者に伝えます。' },
        { title: 'エンディング', body: 'その先を説明する前に読者に警告します。' },
        { title: 'ほかのルート', body: '2つ目のルートは別に扱います。ひとつを終えてもほかはまだ残っています。' },
      ] as Item[],
    },
    votes: {
      label: '説明',
      headline: '便利なラベルでも意外な展開を明かすことがあります。',
      body: 'その言葉が作品選びに役立つか、早く目にすると筋書きがわかってしまうかを考えます。',
      columns: { tag: 'ラベル', fit: '有用', spoiler: 'ネタバレ' },
      rows: [
        { tag: '港が舞台', fit: 'はい', spoiler: 'いいえ' },
        { tag: 'マルチエンディング', fit: 'はい', spoiler: 'いいえ' },
      ],
      hidden: { fit: 'はい', spoiler: 'ルート2の後に公開' },
      caption: 'この架空のガイドで編集者が選んだ内容です。',
    },
    filters: {
      label: '読者向けメモ',
      headline: '最も大まかな説明から始めましょう。',
      body: [
        '「複数の結末がある海辺のミステリー」と書けば初めての読者にも物語の種類が伝わります。',
        '謎に関わる名前はそのルートを終えた人向けの後の節に置きます。',
      ],
    },
    apart: {
      text: '警告にはルート名を示し、',
      more: '結末は伏せられます。',
      body: 'ひとつの結末を見たプレイヤーも、残りは自力で見つけたいかもしれません。',
    },
    readings: {
      label: '読書会',
      headline: '区切りを決めましょう。',
      body: '初読の会は共通ルートで止められます。別の会は全エンディングを語るかもしれません。議論の冒頭に範囲を明記します。',
    },
    finale: 'せりふを見出しに書かずに引用しましょう。',
  },

  wiki: {
    hero: {
      headline: '読者がせりふに戻れるようにしましょう。',
      lede: '画家の返事は以前の選択で変わります。ほかの人が場面を確認できるようリリースとルートを示します。',
    },
    steps: {
      label: '出典メモ',
      headline: '読んだ版から始めましょう。',
      items: [
        { title: 'リリースを特定する', body: 'プラットフォーム、ゲーム本編のバージョン、言語を示します。' },
        { title: 'パッチ名を記す', body: '別配布のパックの本文なら翻訳チームとバージョンを加えます。' },
        { title: 'ルートを説明する', body: '返事が変わる以前の選択を含めます。' },
        { title: '場面を探す', body: '日、場所、話者を使ってせりふを特定します。' },
        { title: '記述を確認する', body: '修正を提案する前に一節と既存の引用を比べます。' },
      ] as Item[],
    },
    locator: {
      label: '出典の例',
      headline: '岸壁の手紙。',
      body: '同じリリースを持つ読者はこの手がかりからやり取りをたどれます。',
      fields: [
        { label: 'ゲーム', value: 'PC 1.02', code: true },
        { label: '翻訳版', value: 'Quay Circle 2.0', code: true },
        { label: '場面', value: '3日目の岸壁', code: false },
        { label: '選択', value: '手紙の封を切らずにおく', code: false },
      ],
      caption: 'The Tide Ledger の例です。選択によっては別の返事につながります。',
    },
    local: {
      text: 'せりふは根拠になります。',
      more: '意味の解釈は分かれることがあります。',
      body: [
        'この版で画家が言ったことを記します。',
        '議論で返事をどう読んだか説明します。',
        'ほかの翻訳で意味が変わるならその出典を別に示します。',
      ],
    },
    zone: {
      label: 'Wiki',
      headline: 'ほかの読者が確認できる修正を提案しましょう。',
      body: [
        '「詳細」で既存の出典を調べます。項目の翻訳者が違っていたらリリースノートと記載された名前を比べます。',
        '提案に該当する版を示します。「履歴」で経過を追います。',
      ],
    },
    finale: '2つのコミュニティが同じ場面をどう説明するか比べましょう。',
  },

  zones: {
    hero: {
      headline: '2つの読書会、同じ物語への2つの入り口。',
      lede: '一方の会は日本語原版を読みます。もう一方は中国語訳から始めます。それぞれのガイドが自分たちの言語で作品を紹介できます。',
    },
    mirror: {
      label: '2つのガイド',
      headline: '共通の記録。',
      body: '両グループは作品の識別情報を共有し、最初に紹介する版を選びます。',
      columns: { field: '', zh: '中国語ガイド', ja: '日本語ガイド' },
      rows: [
        { field: '版', zh: '据え置きゲーム機の翻訳版', ja: 'PC原版' },
        { field: '最初に見るもの', zh: '翻訳者の注記', ja: 'キャスト一覧' },
        { field: '読む順序', zh: '画家から', ja: '船長から' },
      ],
      /** The row both sites share, set across both columns. */
      shared: { field: '作品', value: 'The Tide Ledger' },
      caption: '同じ作品を紹介する2つの読書会の例です。',
    },
    zone: {
      label: 'Zone',
      headline: '初めての読者に入り口を用意しましょう。',
      items: [
        { title: 'はじめに', body: '物語の名前とガイドの対象読者を記します。' },
        { title: 'バージョン', body: '各グループが使った版を挙げます。' },
        { title: 'ルートの注記', body: '後の選択について話す前に警告します。' },
        { title: '情報源', body: '助言の根拠となるクレジットとリリースノートにリンクします。' },
        { title: '次の一歩', body: 'アクセスが許す範囲で会の議論を案内します。' },
      ] as Item[],
    },
    space: {
      label: '行き先',
      headline: '問いに合う場所を選びましょう。',
      items: [
        { title: 'Zone', body: 'テーマに沿って編集された紹介文を読みます。' },
        { title: 'Realm', body: 'グループのメンバーとルートを語ります。' },
        { title: 'Wiki', body: 'クレジットの出典を調べます。' },
        { title: 'ライブラリ', body: '気になる版の記録を自分用に残します。' },
      ] as Item[],
    },
    community: {
      label: '読書会の例',
      headline: '次の読者に役立つことを共有しましょう。',
      items: [
        { title: 'ディスカッション', body: '会で読み終えたルートを伝えます。' },
        { title: 'レビュー', body: '翻訳の評価のもとになったパッチを明記します。' },
        { title: '読む順序', body: '画家のルートを先にする理由を説明します。' },
        { title: '個人用メモ', body: '自分用の結末チェックリストは公開ガイドに含めません。' },
      ] as Item[],
    },
    script: {
      text: 'ひとつの場所に',
      more: '複数の名前があることもあります。',
      body: '各版の表記を残します。日本語の本文を確認する人と翻訳を読む人では必要な手がかりが違うかもしれません。',
    },
    creators: {
      label: '寄稿者へ',
      headline: 'ガイドをクレジットに結び付けましょう。',
      body: 'チーム名と実際に使ったパッチノートを記します。別の版を勧める会でも参照先を検証できます。',
    },
    finale: '別の分野でバージョンと互換性を確認しましょう。',
  },
};

export default {
  id: 'visual-novels',
  base: '/visual-novels/',
  name: 'ビジュアルノベル',
  theme: { kind: 'visual-novels' },
  next: 'mcp',
  pages: [
    {
      slug: '',
      label: '概要',
      meta: meta(
        'ビジュアルノベルの翻訳を探す',
        '架空のビジュアルノベルのリリースとパッチで言語、プラットフォーム、翻訳範囲を比べます。',
      ),
    },
    {
      slug: 'releases',
      label: 'リリース版',
      meta: meta(
        '言語パッチに必要なバージョンを確認する',
        '翻訳タイトル、体験版、特定のゲームリリース用の完全版パッチを区別します。',
      ),
    },
    {
      slug: 'translations',
      label: '翻訳',
      meta: meta(
        '2つのパッチの翻訳範囲を比べる',
        '翻訳の各改訂版について翻訳者、ゲーム本編、対象ルートを確認します。',
      ),
    },
    {
      slug: 'characters',
      label: '登場人物',
      meta: meta(
        '言語をまたいで登場人物のクレジットを確認する',
        '別ルートの内容を明かさずに場面とリリースから翻訳名や声優のクレジットをたどります。',
      ),
    },
    {
      slug: 'spoilers',
      label: 'ネタバレ',
      meta: meta(
        '結末を明かさずにルートガイドを書く',
        '初めて読む人に伝える内容と別ルートのネタバレ警告を置く場所を選びます。',
      ),
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: meta(
        'ビジュアルノベルの場面を引用する',
        '読者が手元の版でせりふを確認できるようリリース、パッチ、ルート、選択を示します。',
      ),
    },
    {
      slug: 'zones',
      label: 'コミュニティ',
      meta: meta(
        '2つのコミュニティの読書ガイドを比べる',
        '異なる言語のグループが同じビジュアルノベルを別々の読者にどう説明できるか見ます。',
      ),
    },
  ],
  strings,
} satisfies MiniSite<VnStrings>;
