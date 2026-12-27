import type { PartId } from './schema';

// Fictional examples shared by the episode and reading guides to The Tide Ledger.
export const cues = {
  action: '追查兩段配樂',
  title: '兩個場景，同一段旋律。',
  episode: 'The Tide Ledger · 第 8 集',
  intro: '比較渡海之初與結尾的〈Low Tide〉署名。',
  scenes: [
    {
      time: '02:14', title: '船離岸',
      sound: '港口鐘聲中響起鋼琴聲。',
      credit: '僅列樂曲',
      evidence: '配樂表列了曲名，演奏者仍不詳。',
    },
    {
      time: '18:32', title: '船抵達',
      sound: '同一段旋律在對岸響起。',
      credit: '已確認錄音',
      evidence: '片尾名單列出 Quay Trio。專輯內頁顯示他們的錄音排在第四首。',
    },
  ],
  conclusion: '已確認一份錄音。若有聽眾能提供第一段演奏的出處，就有機會確認另一份。',
  link: '核對製作名單',
};

export const readingRoutes = {
  series: 'The Tide Ledger · 第 3 卷',
  title: '看完第八集，選一章來讀。',
  intro: '最終集演到第 12 章，最後一幕又回到第 10 章。你想先讀哪一段？',
  choices: [
    { chapter: 11, label: '補讀錯過的故事', note: '從第 11 章讀起，跟著畫家前往內陸。第 12 章熟悉的登岸場景可以跳過，接著讀第 13 章。' },
    { chapter: 13, label: '讀最終集之後的故事', note: '從第 13 章讀起。船已靠岸，燈塔是第一個本季沒去過的地方。' },
  ],
  start: '從這裡開始',
  link: '比較場景',
};

export const bookNotes: Partial<Record<PartId, string>> = {
  identity: '用譯名搜尋，確認原作者後再儲存作品。',
  editions: '比較連載版和平裝版的目錄。章節可能移動或出現兩次。',
  credits: '看看誰翻譯了這個版本，再找出譯者參與的其他書籍。',
  relations: '從改編作品追溯取材的卷冊。',
  progress: '在所讀版本中儲存閱讀位置。朋友打開同一版本時，看到的是自己的進度。',
  ratings: '看看評論談的是故事還是某個譯本的措辭。',
  wiki: '提出更正時，請引用手上版本的頁碼。',
  lists: '安排讀書會時，把同一本書加入兩次，每週設定不同的閱讀終點。',
};
