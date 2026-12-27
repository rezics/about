// A question at the bend, an answer at the crossing, a new discovery on return.
export const starts = [
  {
    id: 'work',
    label: '一部作品',
    start: '你喜欢的游戏里，人物的笔触很眼熟。在哪里见过这位画师的作品呢？',
    connection: '从游戏的制作名单找到画师，翻开作品列表，竟然看见了小时候读过的绘本。从那张封面出发，也能一路找到这款游戏。',
    opening: '一切都从一幅画开始。',
    line: '最初，只有一幅画。',
    return: '再打开多年前收藏的游戏，有人把画师早年的速写也关联了进来。就在一页纸的角落里，你最喜欢的角色第一次有了模样。',
  },
  {
    id: 'person',
    label: '一个人',
    start: '电影里的一句台词，很像你喜爱的作家会写的话。可编剧栏里却是另一个名字。究竟是谁写的？',
    connection: '原来，她用过两个名字。在 REZICS，搜哪一个都能找到她的书和电影，每部作品也都保留着当年的署名。',
    opening: '她用两个名字写作。',
    line: '一位作家，两个名字。',
    return: '再看你收藏的那位作家，有读者从一叠信里考证出了她的第三个笔名。她还有一段你从未读过的人生。',
  },
  {
    id: 'question',
    label: '一个问题',
    start: '诗里有条河，在地图上却找不到。一百年前，当地人怎么称呼它？',
    connection: '一本旧图鉴记下了这条河的新旧两个名字。沿着诗句，你能在地图上找到河流。沿着河流，也能读到这首诗。',
    opening: '这条河曾有另一个名字。',
    line: '一条河从中流过。',
    return: '展开你收藏的地图，有人添了一段用当地方言朗诵这首诗的录音。你第一次听见了这条河从前的名字。',
  },
] as const;

export const railway = {
  description:
    'REZICS 是一座由大家共同编写的知识索引。跨越语言与领域，探索作品、人物与想法之间的联系，查证来源，分享你的发现。',
  alt: '文字织成的鸟居下，一条铁道伸向银河。远方的星星在一瞬间组成天鹅，又散成地图。越过望远镜和书库，车站亮起灯。灯火化作羽毛笔下的字，最后汇成摊开的书。',
  cover: 'REZICS。遇见你心爱的故事。文字织成的鸟居下，一点光悬在铁轨上。',
  title: ['遇见你', '心爱的故事'],
  intro: 'REZICS 是一座由大家共同编写的知识索引。跨越语言与领域，探索作品、人物与想法之间的联系。',
  start: '循光出发',
  jump: '所有产品',
  calm: '切换为静态图文',
  calmShort: '静态阅读',
  again: '开启旅程',
  departure: '启程',
  choose: '选择一个起点',
  route: '沿着线索走',
  map: ['地点', '世界', '事件'],
  catalogue: {
    label: '索引',
    kicker: '知识索引',
    heading: ['从哪里', '开始都好。'],
    action: '探索索引',
  },
  compare: {
    label: '联系',
    kicker: '跨越领域',
    heading: ['原来，', '它们相连。'],
    action: '了解条目间的联系',
  },
  wiki: {
    label: '查证',
    kicker: '共建知识',
    heading: ['再看', '仔细一点。'],
    text: '这条联系从何而来？把两个条目并排对照，逐一核查每个说法的出处。发现有误，可以在 Wiki 提出修正。',
    action: '对照条目',
    correction: '更正资料',
  },
  library: {
    label: '书库',
    kicker: '你的书库',
    summary: '收藏手中的版本，随时回到上次读的那一页',
    heading: ['记住你', '读到的地方。'],
    text: '把手中的版本放上书架，即使它只出过纸质版。可以在线阅读的章节，下次打开就能接着读。你的笔记只对你可见。',
    action: '探索书库',
  },
  realms: {
    label: '社群',
    kicker: 'Realms',
    heading: ['找到', '同路的人。'],
    text: '翻译小组和历史社团可以共用一份目录。面对同一部作品，每个社群都有自己的提问、讨论和评论。',
    action: '探索社群',
  },
  studio: {
    label: '创作',
    kicker: 'Studio',
    heading: ['写下', '下一行。'],
    text: '先写一份只有自己能看的草稿。准备好后，发布其中一章。编辑可以把这一章收入别的选集，保留你的署名和当时的版本。',
    action: '探索创作工具',
  },
  return: {
    label: '重逢',
    kicker: '多年以后',
    heading: ['回头', '再看一眼。'],
    action: '探索所有产品',
  },
} as const;

// The hills, the manuscript and the open volume are set in the same type.
export const lines = [
  '一句记得很久的话。另一种语言里的名字。一个陪伴了你许多年的问题。 ',
  '遇见你心爱的故事。远方一点光，写下旅程的第一行。 ',
  '游戏    /    动画    /    科学    /    电影    /    图书    /    人物    /    地点    /    想法    ',
  '谁创造了屏幕另一边的世界？最初的那幅画又出现在哪里？ ',
  '一本图鉴    ·    一张照片    ·    书页边的铅笔印    ·    片尾的一个名字    ',
  '另一座城市，另一种语言，同一个问题。远方有个陌生人写下了答案。 ',
  '多年后，书页翻回你上次读到的地方。页边多了几行陌生的字迹。 ',
] as const;

export const inscription = '作品  ·  人物  ·  REZICS  ·  地点  ·  想法  ·  ';
export const fields = ['游戏', '科学', '人物', '地点', '电影', '图书'];
