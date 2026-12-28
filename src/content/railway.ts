export const railway = {
  description: 'REZICS 是一座由大家共同編寫的知識索引。跨越語言與領域，探索作品、人物與想法之間的連結，查證出處，分享你的發現。',
  alt: '穿過文字織成的鳥居，一行行字從鐵道升起，散成星圖。透過目鏡，書庫裡一本書上的羅盤變成站鐘。穿過車站，晨光凝成羽毛筆，在書頁上寫下「與所愛的故事相遇」。',
  cover: '與所愛的故事相遇。穿過文字織成的鳥居，鐵道伸向遠方。',
  title: [ '與所愛的故事', '相遇' ],
  intro: '連結作品與人的開放索引',
  start: '走進故事',
  jump: '所有產品',
  calm: '切換為靜態圖文',
  calmShort: '靜態閱讀',
  again: '開啟旅程',
  acts: [ '啟程', '探索', '書庫', '社群', '創作' ],
  catalogue: { passages: [ '翻過最後一頁', '故事還在繼續' ], action: '繼續探索' },
  compare: { heading: [ '下一站，', '去哪裡？' ] },
  wiki: { heading: [ '從喜歡的作品', '找到下一部' ], action: '探索作品索引' },
  library: {
    label: '書庫',
    summary: '收藏手中的版本，隨時回到上次讀的那一頁',
    heading: [ '想讀的那本書', '讀到的那一頁' ],
    action: '書架與閱讀進度'
  },
  realms: { heading: [ '原來，', '你也喜歡。' ], action: '在社群裡遇見同好' },
  studio: { heading: [ '這一頁，', '留給你寫。' ], action: '探索創作工具' },
  return: { heading: '未完待續', action: '探索所有產品' }
} as const;

export const lines = [
  '翻開的每一頁，都通往另一段故事。    ',
  '與所愛的故事相遇    未完待續    ',
  '遊戲    /    動畫    /    科學    /    電影    /    書籍    /    人物    /    地點    /    想法    ',
  '不同的語言，同一個世界。作品、創作者與讀者，在這裡相遇。    ',
  '想讀的那本書    讀到的那一頁    下一段故事，從哪裡開始？    ',
  '翻過最後一頁    故事還在繼續    原來，你也喜歡。    ',
  '這一頁，留給你寫。    連結作品與人的開放索引    '
] as const;

export const inscription = '作品  ·  人物  ·  REZICS  ·  地點  ·  想法  ·  ' as const;

export const fields = [ '遊戲', '科學', '人物', '地點', '電影', '書籍' ] as const;
