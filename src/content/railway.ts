// Three fictional trails through the same index.
export const starts = [
  {
    id: 'work',
    label: '一部作品',
    question: ['這隻天鵝，', '你在哪裡見過？'],
    from: '動畫《渡夜》 · 原畫',
    credit: '林澄',
    to: '繪本《湖的那邊》 · 繪圖',
    title: '湖的那邊',
    kind: '繪本',
    answer: '在小時候讀過的那本書裡。',
    evidence: '片尾和繪本的版權頁，都印著林澄的名字。',
    opening: '最初的那隻天鵝。',
    line: '最初的那隻天鵝。',
    return: '有人找到了林澄早年的速寫。在紙的一角，那隻天鵝還沒畫完。'
  },
  {
    id: 'person',
    label: '一個人',
    question: ['這句臺詞，', '像誰寫的？'],
    from: '電影《回聲》 · 編劇',
    credit: '沈雨',
    to: '也是作家「雨燕」',
    title: '候鳥',
    kind: '小說',
    answer: '你讀過她的書，用的是另一個名字。',
    evidence: '初版的作者簡介，記下了她寫劇本時的本名。',
    opening: '她還有一個筆名。',
    line: '一位作家，兩個名字。',
    return: '有人整理了她的信。在落款處，你看見了她的第三個筆名。'
  },
  {
    id: 'question',
    label: '一個問題',
    question: ['詩裡的河，', '流向哪裡？'],
    from: '詩作《歸舟》 · 舊名',
    credit: '蘆川',
    to: '今名「白水河」',
    title: '水路圖',
    kind: '地方誌',
    answer: '今天的地圖上，它叫白水河。',
    evidence: '一本舊地方誌，在同一條水道旁標了兩個名字。',
    opening: '聽聽這裡的人怎麼念。',
    line: '一條河從中流過。',
    return: '有人用家鄉話讀了這首詩。你第一次聽見這條河從前的名字。'
  }
] as const;

export const railway = {
  description: 'REZICS 是一座由大家共同編寫的知識索引。跨越語言與領域，探索作品、人物與想法之間的連結，查證出處，分享你的發現。',
  alt: '文字織成鳥居，鐵道穿過銀河。兩份署名在書頁上重疊。書封上的羅盤成了站鐘。多年後，頁邊多了一行字。',
  cover: '遇見你心愛的故事。穿過文字織成的鳥居，鐵道伸向遠方。',
  title: ['遇見你', '心愛的故事'],
  intro: '一座由大家共同編寫的知識索引。',
  start: '走進故事',
  jump: '所有產品',
  calm: '切換為靜態圖文',
  calmShort: '靜態閱讀',
  again: '開啟旅程',
  departure: '啟程',
  choose: '選一個起點',
  route: '沿著線索走',
  acts: [
    '啟程',
    '發現',
    '留下',
    '重逢'
  ],
  catalogue: {
    label: '索引',
    action: '探索索引'
  },
  compare: {
    label: '連結',
    action: '認識條目間的連結'
  },
  wiki: {
    label: '查證',
    heading: '這個名字，從哪裡來？',
    action: '對照條目',
    correction: '更正資料'
  },
  library: {
    label: '書庫',
    summary: '收藏手中的版本，隨時回到上次讀的那一頁',
    heading: ['有些故事，', '你讀過很多遍。'],
    action: '探索書庫'
  },
  realms: {
    label: '社群',
    heading: ['在另一座城市，', '也有人翻到這一頁。'],
    action: '探索社群'
  },
  studio: {
    label: '創作',
    heading: '他在頁邊寫下了什麼？',
    action: '探索創作工具'
  },
  return: {
    label: '重逢',
    kicker: '多年以後',
    heading: ['你心愛的故事，', '還在繼續。'],
    action: '探索所有產品'
  }
} as const;

export const lines = [
  '一句記得很久的話。另一種語言裡的名字。一個陪著你走過許多年的問題。 ',
  '遇見你心愛的故事    最初的那隻天鵝。    ',
  '遊戲    /    動畫    /    科學    /    電影    /    書籍    /    人物    /    地點    /    想法    ',
  '誰創造了螢幕另一邊的世界？最初的那幅畫又出現在哪裡？ ',
  '一本圖鑑    ·    一張照片    ·    書頁邊的鉛筆印    ·    片尾的一個名字    ',
  '另一座城市，另一種語言，同一個問題。遠方有個陌生人寫下了答案。 ',
  '多年後，書頁翻回你上次讀到的地方。頁邊多了幾行陌生的字跡。 '
] as const;

export const inscription = '作品  ·  人物  ·  REZICS  ·  地點  ·  想法  ·  ' as const;

export const fields = [
  '遊戲',
  '科學',
  '人物',
  '地點',
  '電影',
  '書籍'
] as const;
