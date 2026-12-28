export const railway = {
  description: 'REZICS 是一座由大家共同编写的知识索引。跨越语言与领域，探索作品、人物与想法之间的联系，查证来源，分享你的发现。',
  alt: '文字织成的鸟居后，一行行字从铁道上升起，散入银河。星图通往不同的作品。望远镜里出现书库，书上的罗盘转为站钟。羽毛笔落下，书页翻开。',
  cover: '遇见你心爱的故事。穿过文字织成的鸟居，铁道伸向远方。',
  title: [ '遇见你', '心爱的故事' ],
  intro: '连接作品与人的开放索引',
  start: '走进故事',
  jump: '所有产品',
  calm: '切换为静态图文',
  calmShort: '静态阅读',
  again: '开启旅程',
  acts: [ '启程', '发现', '书库', '社群', '创作' ],
  catalogue: { passages: [ '翻过最后一页', '故事还在继续' ], action: '继续探索' },
  compare: { heading: [ '下一站，', '去哪里？' ] },
  wiki: { heading: [ '从喜欢的作品', '找到下一部' ], action: '探索作品索引' },
  library: {
    label: '书库',
    summary: '收藏手中的版本，随时回到上次读的那一页',
    heading: [ '想读的那本书', '读到的那一页' ],
    action: '书架与阅读进度'
  },
  realms: { heading: [ '原来，', '你也喜欢。' ], action: '在社群里遇见同好' },
  studio: { heading: [ '这一页，', '留给你写。' ], action: '探索创作工具' },
  return: { heading: '未完待续', action: '探索所有产品' }
} as const;

export const lines = [
  '翻开的每一页，都通向另一段故事。    ',
  '遇见你心爱的故事    未完待续    ',
  '游戏    /    动画    /    科学    /    电影    /    图书    /    人物    /    地点    /    想法    ',
  '不同的语言，同一个世界。作品、创作者与读者，在这里相遇。    ',
  '想读的那本书    读到的那一页    下一段故事，从哪里开始？    ',
  '翻过最后一页    故事还在继续    原来，你也喜欢。    ',
  '这一页，留给你写。    连接作品与人的开放索引    '
] as const;

export const inscription = '作品  ·  人物  ·  REZICS  ·  地点  ·  想法  ·  ' as const;

export const fields = [ '游戏', '科学', '人物', '地点', '电影', '图书' ] as const;
