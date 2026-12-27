import type { PartId } from './schema';

// Fictional examples shared by the episode and reading guides to The Tide Ledger.
export const cues = {
  action: '追查两段配乐',
  title: '两个场景，同一段旋律。',
  episode: 'The Tide Ledger · 第 8 集',
  intro: '比较渡海开始和结束时《Low Tide》的署名。',
  scenes: [
    {
      time: '02:14', title: '船离岸',
      sound: '港口钟声中响起钢琴声。',
      credit: '仅注明曲作',
      evidence: '配乐表列出了曲名。演奏者仍然未知。',
    },
    {
      time: '18:32', title: '船靠岸',
      sound: '对岸响起同样的旋律。',
      credit: '已确认录音',
      evidence: '片尾字幕列出了 Quay Trio。专辑内页注明他们的录音是第四轨。',
    },
  ],
  conclusion: '已确认一版录音。如果听众能提供第一段演奏的来源，就有望确认另一版。',
  link: '核对署名',
};

export const readingRoutes = {
  series: 'The Tide Ledger · 第 3 卷',
  title: '看完第八集，选一话接着读。',
  intro: '季终集演到第 12 话，最后一幕又回到第 10 话。你想先读哪一段？',
  choices: [
    { chapter: 11, label: '补读错过的故事', note: '从第 11 话读画家的内陆之行。可以跳过第 12 话中熟悉的靠岸场景，从第 13 话接着读。' },
    { chapter: 13, label: '接着季终集往下读', note: '从第 13 话开始。船已靠岸，灯塔是接下来第一个本季未曾到访的地方。' },
  ],
  start: '从这里开始',
  link: '比较场景',
};

export const bookNotes: Partial<Record<PartId, string>> = {
  identity: '搜索译名，核对原作者，再保存作品。',
  editions: '比较连载版和平装版的目录。同一章可能移动位置，也可能出现两次。',
  credits: '查看该版本的译者，查找他们参与的其他图书。',
  relations: '从改编作品追溯到取材的那一卷。',
  progress: '在自己读的书中保存位置。朋友打开同一版本时，看到的是自己的进度。',
  ratings: '查看评论谈的是故事，还是某个译本的措辞。',
  wiki: '建议修正时，请引用手中书本的页码。',
  lists: '安排读书会时把书添加两次，每周分别注明读到哪里。',
};
