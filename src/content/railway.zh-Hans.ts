// Three fictional trails through the same index.
export const starts = [
  {
    id: 'work',
    label: '一部作品',
    question: ['这只天鹅，', '你在哪儿见过？'],
    from: '动画《渡夜》 · 原画',
    credit: '林澄',
    to: '绘本《湖的那边》 · 绘图',
    title: '湖的那边',
    kind: '绘本',
    answer: '在小时候读过的那本书里。',
    evidence: '片尾和绘本的版权页，都印着林澄的名字。',
    opening: '最初的那只天鹅。',
    line: '最初的那只天鹅。',
    return: '有人找到了林澄早年的速写。在纸的一角，那只天鹅还没画完。'
  },
  {
    id: 'person',
    label: '一个人',
    question: ['这句台词，', '像谁写的？'],
    from: '电影《回声》 · 编剧',
    credit: '沈雨',
    to: '也是作家「雨燕」',
    title: '候鸟',
    kind: '小说',
    answer: '你读过她的书，用的是另一个名字。',
    evidence: '初版的作者简介，记下了她写剧本时的本名。',
    opening: '她还有一个笔名。',
    line: '一位作家，两个名字。',
    return: '有人整理了她的信。在落款处，你看见了她的第三个笔名。'
  },
  {
    id: 'question',
    label: '一个问题',
    question: ['诗里的河，', '流向哪里？'],
    from: '诗作《归舟》 · 旧名',
    credit: '芦川',
    to: '今名「白水河」',
    title: '水路图',
    kind: '地方志',
    answer: '今天的地图上，它叫白水河。',
    evidence: '一本旧地方志，在同一条水道旁标了两个名字。',
    opening: '听听这里的人怎么念。',
    line: '一条河从中流过。',
    return: '有人用家乡话读了这首诗。你第一次听见这条河从前的名字。'
  }
] as const;

export const railway = {
  description: 'REZICS 是一座由大家共同编写的知识索引。跨越语言与领域，探索作品、人物与想法之间的联系，查证来源，分享你的发现。',
  alt: '文字织成鸟居，铁道穿过银河。两份署名在书页上重叠。书封上的罗盘成了站钟。多年后，页边多了一行字。',
  cover: '遇见你心爱的故事。穿过文字织成的鸟居，铁道伸向远方。',
  title: ['遇见你', '心爱的故事'],
  intro: '一座由大家共同编写的知识索引。',
  start: '走进故事',
  jump: '所有产品',
  calm: '切换为静态图文',
  calmShort: '静态阅读',
  again: '开启旅程',
  departure: '启程',
  choose: '选择一个起点',
  route: '沿着线索走',
  acts: [
    '启程',
    '发现',
    '留下',
    '重逢'
  ],
  catalogue: {
    label: '索引',
    action: '探索索引'
  },
  compare: {
    label: '联系',
    action: '了解条目间的联系'
  },
  wiki: {
    label: '查证',
    heading: '这个名字，从哪里来？',
    action: '对照条目',
    correction: '更正资料'
  },
  library: {
    label: '书库',
    summary: '收藏手中的版本，随时回到上次读的那一页',
    heading: ['有些故事，', '你读过很多遍。'],
    action: '探索书库'
  },
  realms: {
    label: '社群',
    heading: ['在另一座城市，', '也有人翻到这一页。'],
    action: '探索社群'
  },
  studio: {
    label: '创作',
    heading: '他在页边写下了什么？',
    action: '探索创作工具'
  },
  return: {
    label: '重逢',
    kicker: '多年以后',
    heading: ['你心爱的故事，', '还在继续。'],
    action: '探索所有产品'
  }
} as const;

export const lines = [
  '一句记得很久的话。另一种语言里的名字。一个陪伴了你许多年的问题。 ',
  '遇见你心爱的故事    最初的那只天鹅。    ',
  '游戏    /    动画    /    科学    /    电影    /    图书    /    人物    /    地点    /    想法    ',
  '谁创造了屏幕另一边的世界？最初的那幅画又出现在哪里？ ',
  '一本图鉴    ·    一张照片    ·    书页边的铅笔印    ·    片尾的一个名字    ',
  '另一座城市，另一种语言，同一个问题。远方有个陌生人写下了答案。 ',
  '多年后，书页翻回你上次读到的地方。页边多了几行陌生的字迹。 '
] as const;

export const inscription = '作品  ·  人物  ·  REZICS  ·  地点  ·  想法  ·  ' as const;

export const fields = [
  '游戏',
  '科学',
  '人物',
  '地点',
  '电影',
  '图书'
] as const;
