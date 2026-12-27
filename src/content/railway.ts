// A question at the bend, an answer at the crossing, a new discovery on return.
export const starts = [
  {
    id: 'work',
    label: '一部作品',
    start: '你喜歡的遊戲裡，人物的筆觸好眼熟。曾在哪裡見過這位繪師的作品呢？',
    connection: '從遊戲的製作名單找到繪師，翻開作品列表，竟然看見了小時候讀過的繪本。從那張封面出發，也能一路找到這款遊戲。',
    opening: '一切都從一幅畫開始。',
    line: '最初，只有一幅畫。',
    return: '再打開多年前收藏的遊戲，有人連上了繪師早年的速寫。就在一頁紙的角落裡，你最喜歡的角色第一次有了模樣。',
  },
  {
    id: 'person',
    label: '一個人',
    start: '電影裡的一句臺詞，很像你喜愛的作家會寫的話。可是編劇欄裡卻是另一個名字。究竟是誰寫的？',
    connection: '原來，她用過兩個名字。在 REZICS，搜尋哪一個都能找到她的書和電影，每部作品也都保留著當年的署名。',
    opening: '她用兩個名字寫作。',
    line: '一位作家，兩個名字。',
    return: '再看你收藏的那位作家，有讀者從一疊信裡考證出她的第三個筆名。她還有一段你從未讀過的人生。',
  },
  {
    id: 'question',
    label: '一個問題',
    start: '詩裡有條河，在地圖上卻找不到。一百年前，當地人怎麼稱呼它？',
    connection: '一本舊圖鑑記下了這條河新舊兩個名字。沿著詩句，你能在地圖上找到河流。沿著河流，也能讀到這首詩。',
    opening: '這條河曾有另一個名字。',
    line: '一條河從中流過。',
    return: '展開你收藏的地圖，有人添了一段用當地話朗誦這首詩的錄音。你第一次聽見了這條河從前的名字。',
  },
] as const;

export const railway = {
  description:
    'REZICS 是一座由大家共同編寫的知識索引。跨越語言與領域，探索作品、人物與想法之間的連結，查證出處，分享你的發現。',
  alt: '文字織成的鳥居下，一條鐵道伸向銀河。遠方的星星在一瞬間組成天鵝，又散成地圖。越過望遠鏡和書庫，車站亮起燈。燈火化作羽毛筆下的字，最後匯成攤開的書。',
  cover: 'REZICS。遇見你心愛的故事。文字織成的鳥居下，一點光懸在鐵軌上。',
  title: ['遇見你', '心愛的故事'],
  intro: 'REZICS 是一座由大家共同編寫的知識索引。跨越語言與領域，探索作品、人物與想法之間的連結。',
  start: '循光出發',
  jump: '所有產品',
  calm: '切換為靜態圖文',
  calmShort: '靜態閱讀',
  again: '開啟旅程',
  departure: '啟程',
  choose: '選一個起點',
  route: '沿著線索走',
  map: ['地點', '世界', '事件'],
  catalogue: {
    label: '索引',
    kicker: '知識索引',
    heading: ['從哪裡', '開始都好。'],
    action: '探索索引',
  },
  compare: {
    label: '連結',
    kicker: '跨越領域',
    heading: ['原來，', '它們相連。'],
    action: '認識條目間的連結',
  },
  wiki: {
    label: '查證',
    kicker: '共編知識',
    heading: ['再看', '仔細一點。'],
    text: '這個連結從何而來？把兩個條目並排對照，逐一查證每個說法的出處。發現有誤，可以在 Wiki 提出修正。',
    action: '對照條目',
    correction: '更正資料',
  },
  library: {
    label: '書庫',
    kicker: '你的書庫',
    summary: '收藏手中的版本，隨時回到上次讀的那一頁',
    heading: ['記住你', '讀到的地方。'],
    text: '把手中的版本放上書架，即使它只出過紙本。能在線上閱讀的章節，下次打開就能接著讀。你的筆記只有你看得到。',
    action: '探索書庫',
  },
  realms: {
    label: '社群',
    kicker: 'Realms',
    heading: ['找到', '同路的人。'],
    text: '翻譯小組和歷史社團可以共用一份目錄。面對同一部作品，每個社群都有自己的提問、討論和評論。',
    action: '探索社群',
  },
  studio: {
    label: '創作',
    kicker: 'Studio',
    heading: ['寫下', '下一行。'],
    text: '先寫一份只有自己看得到的草稿。準備好後，發表其中一章。編輯可以把這一章收入別的選集，保留你的署名和當時的版本。',
    action: '探索創作工具',
  },
  return: {
    label: '重逢',
    kicker: '多年以後',
    heading: ['回頭', '再看一眼。'],
    action: '探索所有產品',
  },
} as const;

// The hills, the manuscript and the open volume are set in the same type.
export const lines = [
  '一句記得很久的話。另一種語言裡的名字。一個陪著你走過許多年的問題。 ',
  '遇見你心愛的故事。遠方一點光，寫下旅程的第一行。 ',
  '遊戲    /    動畫    /    科學    /    電影    /    書籍    /    人物    /    地點    /    想法    ',
  '誰創造了螢幕另一邊的世界？最初的那幅畫又出現在哪裡？ ',
  '一本圖鑑    ·    一張照片    ·    書頁邊的鉛筆印    ·    片尾的一個名字    ',
  '另一座城市，另一種語言，同一個問題。遠方有個陌生人寫下了答案。 ',
  '多年後，書頁翻回你上次讀到的地方。頁邊多了幾行陌生的字跡。 ',
] as const;

export const inscription = '作品  ·  人物  ·  REZICS  ·  地點  ·  想法  ·  ';
export const fields = ['遊戲', '科學', '人物', '地點', '電影', '書籍'];
