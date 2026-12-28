import type { MiniSite } from '../schema';
import type { EngineStrings } from './engine';

export default {
  id: 'engine',
  base: '/engine/',
  name: '运作方式',
  next: 'universal-index',
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: 'REZICS 如何运作',
        description: '从一本平装书追查缺失的章节，把发现带回读书会。探索目录，比较来源，为自己的写作选择工作区。',
      },
    },
  ],
  strings: {
    hero: {
      headline: ['作品之间，', '处处有线索。'],
      lede: '一部小说可以有几种结局。循着版本、章节和读者留下的线索，看看 REZICS 如何把它们连起来。',
      example: '你读到的小说以空荡荡的站台作结。朋友却记得有人下了火车。你们读的是同一本书。',
    },
    config: {
      label: '末班车',
      headline: '打开两个版本。',
      lead: '在 REZICS 查找这本书。在“版本”下比较网络连载和朋友那本平装书的章节。',
      items: [
        { title: '网络连载', body: '午夜，站长锁上了大门。时刻表一片空白。' },
        { title: '平装版', body: '刚过午夜，一列火车驶入车站。一名乘客下了车。' },
        { title: '核对顺序', body: '平装版也有这十二章，之后多了一篇名为《乘客》的尾声。' },
        { title: '核对来源', body: '朋友在第 217 页找到了尾声。目录页证实了标题和位置。' },
        { title: '带回讨论', body: '回复时注明平装版和页码。其他读者就可以对照手里的书核实结局。' },
      ],
      note: '目录里缺了一章，也可能只是还没人添加。下结论前先查原书。',
    },
    statement: ['章节可以在 REZICS 中拥有自己的页面，', '即使它只在纸质书里出现。'],
    modules: {
      label: '运作方式',
      headline: '跟着乘客走。',
      lead: '这篇尾声给读书会带来了一个值得讨论的新结局，也给一位作者带来了另一个故事的灵感。',
      roles: {
        'universal-index': '找出有尾声的版本',
        community: '问问谁看到了乘客',
        zones: '为读书会制作指南',
        create: '另写一个结局',
        trust: '核对依据',
      },
    },
    picker: {
      label: '工作区',
      headline: '带着自己的问题来。',
      lead: '选择任务，打开对应指南。REZICS 仍在开发中。首个版本以图书和站内托管小说为主。',
      legend: '工作区指南',
      listTitle: '探索{kind}',
      link: '了解{kind}',
      note: '将工作区加入书签，下次可以从这里开始。分享自己的成果时，请使用成品链接。',
    },
    parts: {
      label: '图书之外',
      headline: '一条线索也能跨越领域。',
      lead: '想象一下，在电影中又见到那座车站，或在游戏里听到发车旋律。覆盖面更广的索引或许能帮助你回答以下问题。',
      toggle: '探索更多关联',
      example: '例如',
      examples: {
        identity: '一位小说家也参与游戏编剧。哪些署名属于这位作家？',
        names: '译者把车站名译成了什么？',
        editions: '哪一印次的环衬上印有地图？',
        credits: '谁写了这段旋律，又是谁演奏的？',
        relations: '哪部改编作品的最后一幕取自平装版？',
        facets: '哪些翻译过来的推理作品以夜车为舞台？',
        ratings: '读书会评的是故事还是译文？',
        discussion: '哪些读者注意到了第二位乘客？',
        wiki: '哪一段提到了车站的名字？',
        lists: '你想在看电影前还是看完后读尾声？',
        progress: '改读纸质版之前，连载读到了哪里？',
        follow: '你想看作者更新还是关于这本书的讨论？',
        offers: '某家店卖的是哪个版本？',
        specs: '互动改编版能在你的设备上运行吗？',
        schedule: '读书会什么时候聚在一起讨论最后一章？',
      },
    },
    closing: '找个起点。',
  },
} satisfies MiniSite<EngineStrings>;
