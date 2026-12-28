// Three fictional trails through the same index.
export const starts = [
  {
    id: 'work',
    label: '作品',
    question: ['この白鳥、', 'どこかで見たような。'],
    from: 'アニメ『夜を渡る』・原画',
    credit: '林澄',
    to: '絵本『湖の向こう』・絵',
    title: '湖の向こう',
    kind: '絵本',
    answer: '子どもの頃に読んだ、あの絵本だ。',
    evidence: '映画のエンドロールにも絵本の奥付にも、林澄とある。',
    opening: '最初の白鳥。',
    line: '最初の白鳥。',
    return: '誰かが林澄の昔のスケッチを見つけた。紙の隅に、描きかけのあの白鳥がいる。'
  },
  {
    id: 'person',
    label: '人物',
    question: ['この台詞を', '書いたのは誰？'],
    from: '映画『こだま』・脚本',
    credit: '沈雨',
    to: '小説家の筆名は「雨燕」',
    title: '渡り鳥',
    kind: '小説',
    answer: 'あの作家が別の名前で書いていた。',
    evidence: '初版の著者紹介に、脚本を書くときの本名が載っていた。',
    opening: 'もう一つの筆名。',
    line: '一人の作家、二つの名前。',
    return: '読者が手紙を整理した。そこには三つ目の筆名で署名があった。'
  },
  {
    id: 'question',
    label: '問い',
    question: ['詩に出てくる川は、', 'どこを流れる？'],
    from: '詩『帰り舟』・旧称',
    credit: '蘆川',
    to: '今の白水河',
    title: '水路図',
    kind: '地誌',
    answer: '今の地図では、白水河。',
    evidence: '古い地誌には同じ川に二つの名前が記されていた。',
    opening: '地元の声で。',
    line: 'そこに一本の川が流れる。',
    return: '地元の言葉で詩を朗読した音源が届いた。川の昔の名を初めて耳にする。'
  }
] as const;

export const railway = {
  description: 'REZICSは、言葉や分野を越えて作品と人、考えを結ぶ共通インデックスです。つながりをたどり、出典を確かめ、新たな発見を書き加えられます。',
  alt: '文字の鳥居をくぐり、銀河を行く鉄道。二つの署名が重なり、表紙の羅針盤が駅の時計に変わる。数年後、余白に新しい一行が現れる。',
  cover: '心に残る物語に出会う。文字で織った鳥居の先まで線路が続く。',
  title: ['心に残る', '物語に出会う'],
  intro: 'みんなで編む、知識の索引。',
  start: '物語の中へ',
  jump: 'すべての製品',
  calm: '動きを止めて読む',
  calmShort: '静止画',
  again: '旅に出る',
  departure: '出発',
  choose: '出発点を選ぶ',
  route: 'つながりをたどる',
  acts: [
    '出発',
    '発見',
    '残す',
    '再会'
  ],
  catalogue: {
    label: '索引',
    action: 'インデックスを見る'
  },
  compare: {
    label: 'つながり',
    action: 'つながる仕組みを見る'
  },
  wiki: {
    label: '根拠',
    heading: 'その名前の出どころは？',
    action: '項目を比べる',
    correction: '誤りを直す'
  },
  library: {
    label: 'ライブラリ',
    summary: '手元の一冊を登録し、あの一節に戻る',
    heading: ['何度も読み返す', '物語がある。'],
    action: 'ライブラリを見る'
  },
  realms: {
    label: '仲間',
    heading: ['遠い街で、誰かが', '同じページを開く。'],
    action: 'コミュニティを探す'
  },
  studio: {
    label: '創作',
    heading: '余白に何を書いたのだろう。',
    action: 'Studioを見る'
  },
  return: {
    label: '再訪',
    kicker: '何年か後に',
    heading: ['好きな物語は、', 'まだ続いている。'],
    action: 'すべての製品を見る'
  }
} as const;

export const lines = [
  '今も覚えている一節。別の言葉で綴られた名前。何年も胸に抱いてきた問い。 ',
  '心に残る物語に出会う    最初の白鳥。    ',
  'ゲーム    /    アニメ    /    科学    /    映画    /    本    /    人物    /    場所    /    考え    ',
  '画面の向こうの世界をつくったのは誰だろう。最初の一枚はどこに描かれたのだろう。 ',
  '自然観察の手引き    ·    一枚の写真    ·    余白の鉛筆の跡    ·    クレジットの中の名前    ',
  '街が違っても、言葉が違っても、問いは同じ。どこかで見知らぬ誰かが答えを書き留めている。 ',
  '何年もたって、読みかけのページが開く。余白には、別の筆跡で新しい書き込みがある。 '
] as const;

export const inscription = '作品  ·  人物  ·  REZICS  ·  場所  ·  考え  ·  ' as const;

export const fields = [
  'ゲーム',
  '科学',
  '人物',
  '場所',
  '映画',
  '本'
] as const;
