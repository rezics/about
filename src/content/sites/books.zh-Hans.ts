import type { MiniSite } from '../schema';
import type { BooksStrings } from './books';

const strings: BooksStrings = {
  common: {
    contents: '本页内容',
    nextPage: '下一页',
    nextSite: '跨索引查找',
    closing: {
      title: '看一本书如何从草稿走到读者手中。',
      body: '从书名或 ISBN 入手。对照手里的版本核对目录。',
    },
  },

  landing: {
    hero: {
      headline: '找出调整了位置的章节。',
      lede: '你在连载里读过这一幕，朋友手里有平装版。对比两个版本，找到同一段文字。',
      alt: '一排深绿色的纸依次展开，中间夹着一条淡绿色纸条，像一枚书签。',
    },
    editions: {
      label: '两个版本',
      headline: '纸质版里，信来得晚些。',
      lead: '连载里，信在渡海前送达。平装版把这一幕放到了对岸。两位读者都没记错章节。',
      caption: '以虚构小说《The Tide Ledger》为例。',
      link: '比较版本',
      alt: '大小不同的绿色纸张叠在一起，左下角对齐，其中一张是浅蓝色。',
    },
    progress: {
      label: '一起读书',
      headline: '告诉朋友从哪里读起。',
      lead: '章节标题能帮你找到大致位置，版本和页码能定位到那一行。',
      steps: [
        { title: '选书', body: '在“图书”中按书名或 ISBN 搜索。遇到同名作品，再核对作者。' },
        { title: '对照目录', body: '打开“版本”，选择连载版和平装版，再按目录顺序比较“章节”。' },
        { title: '找到那封信', body: '查看它在各版本中的条目。如有正文，可在阅读器中打开。' },
        { title: '引用平装版', body: '按手里的书注明书名、版本和页码。即使这一章没有在线正文，这条引用也有效。' },
        { title: '保留阅读进度', body: '把这个版本存入“我的书库”。点“继续阅读”即可回到对应语言的阅读会话。' },
      ],
    },
    reading: {
      text: '章节可以先在索引里占有一席之地，',
      sub: '即使暂时还无法在线阅读。',
    },
    writing: {
      label: 'Studio',
      headline: '写下下一次渡海。',
      body: [
        '新建私人书稿。保存章节，在大纲中为它命名，再预览读者会看到的内容。',
        '想让读者决定是否拆信？发布前，在游戏书里把两条路线都试一遍。',
      ],
      link: '在 Studio 写连载',
      alt: '一条深绿色长纸折成一页一页，后半段仍平铺着，折痕处放着一张淡绿色小纸片。',
    },
    pages: {
      label: '图书',
      headline: '从一个书名到一章正式发布的正文。',
      rows: [
        { slug: 'work', line: '从译名找到原书' },
        { slug: 'wiki', line: '引用手中书本的某一页' },
        { slug: 'editions', line: '查找章节移到了哪里' },
        { slug: 'library', line: '回到已收藏的段落' },
        { slug: 'serial', line: '在草稿中试选一项' },
        { slug: 'publish', line: '逐章发布' },
      ],
    },
    parts: {
      label: '图书功能',
      headline: '目录串联了哪些信息。',
      lead: '追查署名，核对来源，或留下自己的阅读记录。',
    },
    connections: {
      label: '改编',
      headline: '跟着故事走出书页。',
      lead: '首个版本以图书为主。以下示例展示同样的线索今后还能通向哪里。',
      tiles: [
        { kind: 'anime', line: '辨认改编作品中的歌曲' },
        { kind: 'manga', line: '找到这一季跳过的章节' },
        { kind: 'visual-novels', line: '核对某条路线的翻译' },
        { kind: 'games', line: '追查额外章节出自哪个游戏版本' },
      ],
    },
  },

  work: {
    hero: {
      headline: '从记得的书名开始。',
      lede: '同一作品汇集了它的各个版本。先从作品了解故事，再选择与手中书本相符的出版物。',
    },
    example: {
      title: 'The Tide Ledger',
      original: '一部书信体小说',
      author: 'Mira Vale',
      caption: '虚构示例。朋友有平装版，你记得的是网络连载。',
    },
    sections: {
      label: '目录',
      headline: '循着线索找到段落。',
      lead: '你记得一个未拆封的信封，朋友知道译者的名字。',
      rows: [
        {
          title: '书名',
          body: '核对书名，也核对作者。',
          example: '两本书同名，只有一本署名 Mira Vale。',
        },
        {
          title: '系列',
          body: '看看前后的作品和排列顺序。',
          example: '系列从港口的故事开始。',
        },
        {
          title: '版本',
          body: '比较语言、出版社和装帧形式。',
          example: '平装版的扉页上有译者署名。',
        },
        {
          title: '目录',
          body: '阅读各版本的章节标题。',
          example: '平装版中，《The Letter》排在《Crossing》之后。',
        },
        {
          title: '章节',
          body: '打开条目，查找阅读链接。',
          example: '连载版有正文，纸质版章节标有页码。',
        },
        {
          title: '署名',
          body: '按该版本中的姓名写法查找。',
          example: '译者在后记中署了笔名。',
        },
        {
          title: '来源',
          body: '查看署名有何依据。',
          example: '出版社的说明确认了这个笔名。',
        },
        {
          title: '合集',
          body: '向小组分享建议的阅读顺序。',
          example: '想按最初的连载顺序读，就先读《The Letter》。',
        },
      ],
    },
    action: {
      label: '三种入口',
      headline: '从手头的线索出发。',
      lead: '目录条目和可阅读的书本各有用途。',
      rows: [
        { title: '有 ISBN', body: '找到对应版本并核对语言。' },
        { title: '有书名', body: '选择作品，打开“版本”比较不同出版物。' },
        { title: '有正在读的书', body: '点“继续阅读”回到阅读会话。' },
      ],
      caption: '即使只有纸质书，你也能核对署名或引用段落。',
    },
    ratings: {
      label: '评论',
      headline: '注明你读的版本。',
      lead: '一篇译文评论能帮读者在几种平装版之间作选择。',
      rows: [
        { title: '评价对象', body: '评价具体译文时，请选对应版本。' },
        { title: '观众', body: '看看评分来自一个 Realm 还是更大范围的群体。' },
        { title: '范围', body: '即使第一卷难读，整套书仍可能成为心头好。' },
      ],
    },
    edit: {
      label: '纠错',
      headline: '按信息的读者范围选择更正方式。',
      rows: [
        { title: '个人书架', body: '在“我的书库”更改状态或藏本信息。' },
        { title: '共享信息', body: '查看“来源”，为目录条目提出修正建议。' },
      ],
    },
    languages: {
      text: '熟悉的书名',
      sub: '可能指向另一种语言。',
      note: '搜到的译名可能只翻译了书名。开始阅读前，先看版本语言。',
    },
    finaleLead: '从手中书本的差异查到 Wiki。',
  },

  wiki: {
    hero: {
      headline: '你手里的书就是来源。',
      lede: '目录列出的出版年份不同。建议修改前，先核对手中书本的印次。',
      alt: '一张深绿色的纸上剪出几道长短不同的缝隙，剪下的纸片整齐地排在旁边的浅蓝色卡纸上。',
    },
    flow: {
      label: '纠错',
      headline: '到版权页核对年份。',
      steps: [
        { title: '核对版本', body: '对照手里的书核对出版社、语言和 ISBN。' },
        {
          title: '查看来源',
          body: '打开“详情”，选择“为什么是这个值”，查看日期的依据。',
        },
        {
          title: '提出修改',
          body: '引用版权页。如果只列出年份，月和日留空。',
        },
        {
          title: '跟进结果',
          body: '提交前查看差异。打开“历史记录”跟进提案。',
        },
      ],
    },
    position: {
      label: '章节引用',
      headline: '看看来源透露了什么。',
      lead: '在这份虚构的阅读指南中选择一章。下方笔记只显示到你所选的章节。',
      control: '已读至',
      positions: [
        { label: '第 1 章', chapter: 1 },
        { label: '第 3 章', chapter: 3 },
        { label: '第 9 章', chapter: 9 },
        { label: '第 16 章', chapter: 16 },
        { label: '第 22 章', chapter: 22 },
        { label: '全部', chapter: 30 },
      ],
      groups: { people: '人物', events: '事件' },
      source: '第 {n} 章',
      aliases: '别名',
      entries: [
        { group: 'people', name: 'Mira', aliases: 'M.', chapter: 1, note: '叙述者在一座港口城市长大。' },
        { group: 'people', name: 'Ada', chapter: 1, note: 'Mira 的姐妹在书店工作。' },
        { group: 'people', name: '新邻居', chapter: 3, note: '一位陌生人搬进了对面的房子。' },
        { group: 'people', name: '画家', chapter: 16, note: '港口旅店的一位客人还记得这对姐妹。' },
        { group: 'events', name: '书店重开', chapter: 1, note: 'Ada 挂起新招牌。' },
        { group: 'events', name: '港口宴会', chapter: 9, note: 'Mira 第一次和邻居说话。' },
        { group: 'events', name: '信到了', chapter: 16, note: '一封信揭示了画家归来的原因。' },
        { group: 'events', name: '船离港', chapter: 22, note: 'Ada 捎来船已离港的消息。' },
      ],
      later: '出自第 {n} 章',
      status: '显示截至第 {n} 章的笔记。',
      statusAll: '已显示全部笔记。',
      rail: '一部 30 章小说的示例指南。',
      rules: [
        '比较第 9 章和第 16 章，看看信何时出现。',
        '记载宴会的来源未必能解释画家为何归来。',
        '每项说法都要引用能证实它的章节，即使人物早已登场。',
        '调整这个示例不会更改你的阅读历史。',
      ],
    },
    text: {
      text: '给出页码就能帮到下一位读者，',
      sub: '前提是对方知道版本。',
      facts: [
        { title: '作品', body: '注明书名和作者。' },
        { title: '版本', body: '注明语言、装帧形式和出版社。' },
        { title: '章节', body: '注明章节标题。如果出现两次，也请标明位置。' },
        { title: '段落', body: '记下页码，或选中实际引用的已发布正文。' },
      ],
    },
    zone: {
      label: '追查引用',
      headline: '一章能回答多个问题。',
      lead: '在读书小组里，一条引用可以指向人物、地点或事件。',
      tiles: [
        { name: 'The Tide Ledger', line: '小说' },
        { name: 'Ada' },
        { name: '港口' },
        { name: '宴会' },
        { name: '信' },
        { name: '姐妹' },
      ],
      caption: '这本虚构小说的指南中可能收录的条目。',
    },
    review: {
      label: '依据',
      headline: '核对这一页究竟能证明什么。',
      lead: '版权页能确定日期，译者身份却可能仍待查证。',
      states: [
        { title: '同一印次', body: '引用标明版本的那一页。' },
        { title: '不同印次', body: '核实两个日期是否都正确。' },
        { title: '两个名字', body: '找找能证明笔名和本名属于同一人的署名记录。' },
        { title: '缺少来源', body: '先留空，等其他读者核实。' },
      ],
      rules: [
        '提交替换建议前，先核对现有依据。',
        '说明两个印次的差别。',
        '引用中保留姓名的原始写法。',
        '社区可以为自己的读者选用另一个依据充分的值。',
        '提案获采纳后，仍可能需要等人选定展示内容。',
      ],
    },
    finaleLead: '按目录顺序比较两个版本。',
  },

  editions: {
    hero: {
      headline: '打开两份目录。',
      lede: '同一章可能提前、推后，甚至出现两次。判断编辑改了什么之前，先比较章节位置。',
      alt: '大小不同的绿色纸张叠在一起，左下角对齐，其中一张是浅蓝色。',
    },
    releases: {
      label: '查找版本',
      headline: '从熟悉的那本书开始。',
      lead: '从作品页打开“版本”。选择两到三种出版物，点“比较”，打开“章节”。',
      kinds: [
        { title: '平装版', body: '核对版权页上的 ISBN、出版社和语言。' },
        { title: '网络连载', body: '核对系列和作者。在已发布的章节中找阅读链接。' },
        { title: '译本', body: '核对译者署名和正文语言。' },
        { title: '合订版', body: '查看收录的作品，以及纸质版新增的章节。' },
      ],
    },
    translations: {
      label: '署名',
      headline: '顺着译者姓名查找。',
      rows: [
        { title: '扉页', body: '照录署名，包括笔名。' },
        { title: '语言', body: '核对书内正文的语言。' },
        { title: '来源', body: '查找能说明译者所用底本的资料。' },
        { title: '其他作品', body: '从署名找到译者的其他书。' },
      ],
      stateLabel: '目录查找路径',
      states: ['图书', '版本', '署名', '人物'],
      notes: [
        '可能先有译名，后有译本。',
        '出版社会沿用旧书名推出新译本。',
        '重印版可能保留原来的译文，另加一篇新序。',
        '更正署名前，先核对手中书本的版权页。',
      ],
    },
    sameWork: {
      label: '比较',
      headline: '判断缺章前，读完两份目录。',
      lead: '选择“目录顺序”。如果当前显示的条目里找不到对应章节，在较短的一侧加载更多。',
      rows: [
        { title: '同名', body: '查看标题对应的条目。两章可能同名。' },
        { title: '改名', body: '译者可能给你熟悉的章节换了个名字。' },
        { title: '位置变化', body: '在书中更靠前或更靠后的位置查找同一章。' },
        { title: '重复章节', body: '保留两个位置。一封信可能既是开篇，又在结尾再次出现。' },
        { title: '新增章节', body: '纸质版可能收录连载中没有的尾声。' },
        { title: '未显示匹配项', body: '下结论前，先查完目录，再核对书本。' },
      ],
      caption: '如果目录漏了一章，提议补录时请引用书中的目录页。',
    },
    orders: {
      label: '示例',
      headline: '一封信越过海面。',
      lead: '在一部虚构小说的两个版本中追踪《The Letter》。',
      rows: ['网络连载', '平装版'],
      tiles: ['The Port', 'The Letter', 'Crossing', 'Landfall'],
      reading: [0, 2, 1, 3],
      notes: [
        { title: '连载版中', body: '船离岸前，读者已经知道信的内容。' },
        { title: '纸质版中', body: '渡海之后，读者才知道秘密。' },
        { title: '讨论时', body: '有的小组想按原顺序阅读。在合集中说明你的选择。' },
        { title: '引用时', body: '注明版本、章节和页码，方便朋友找到那一段。' },
      ],
    },
    isbn: {
      text: '从 ISBN 开始。',
      sub: '核对查到的书。',
      note: 'ISBN 可以帮你找到版本。加入“我的书库”前，对照手中的书核对出版社、语言和目录。',
    },
    finaleLead: '分开记录平装本和阅读会话。',
  },

  library: {
    hero: {
      headline: '回到你读的版本。',
      lede: '“我的书库”保留你与一本书有关的记录。点“继续阅读”就能回到上次阅读的版本和语言。',
      alt: '三条长短不同的深绿色纸条平行排列，最短的一条旁边放着一张淡绿色小纸片。',
    },
    reads: {
      label: '阅读会话',
      headline: '重读同一个故事。',
      lead: '重读会开启独立的会话。读完后，上次的记录依旧保留。',
      rows: [
        { title: '第一次', body: '借来的平装本，读到渡海处暂停。', share: 0.62 },
        { title: '第二次', body: '读完了电子译本。', share: 1 },
        { title: '第三次', body: '这次读原文，又回到港口。', share: 0.24 },
      ],
      caption: '同一部小说的三次阅读示例。每条进度条显示这位读者读到了哪里。',
    },
    move: {
      label: '保存版本',
      headline: '收好朋友发给你的那本书。',
      steps: [
        { title: '检查链接', body: '对照朋友的版本核对语言、载体和译者。' },
        { title: '加入书库', body: '如有需要，请先登录。核对“我的书库”旁的账号。' },
        { title: '选择状态', body: '选择“想读”，检查可见范围并确认。' },
        { title: '查看书架', body: '打开“我的书库”找到该版本。详情见“书架记录”。' },
      ],
      retention: '保存版本后就有地方找回它。阅读会话单独开始。',
    },
    continue: {
      text: '回看一句话。',
      sub: '保留当前进度。',
      note: '在“继续阅读”中打开“账号书签”，查看段落时不会改变当前阅读位置。',
    },
    shelf: {
      label: '书架上',
      headline: '即使把书送人，仍可以在书架上保留这本书。',
      rows: [
        { title: '藏本', body: '分开记录平装本和电子书。' },
        { title: '借出和借入', body: '借出的平装本和仍在使用的电子版可以并排列出。' },
        { title: '标签', body: '还没入手前，就能用私人标签记下心愿。' },
        { title: '关注', body: '关注作者，在动态中查看新帖。' },
        { title: '合集', body: '给小组要读的版本排好顺序，并说明原因。' },
      ],
    },
    privacy: {
      label: '分享',
      headline: '选择分享哪些内容。',
      rows: [
        { title: '藏本', body: '分享阅读状态时，个人藏书信息仍然保密。' },
        { title: '进度', body: '具体阅读位置和会话历史仅自己可见。' },
        { title: '评论', body: '已发布的评论有独立的可见范围。' },
        { title: '旧藏本', body: '移除藏本会保留笔记、标签和进度。' },
      ],
    },
    finaleLead: '下一章，换你来写。',
  },

  serial: {
    hero: {
      headline: '在 Studio 写下一章。',
      lede: '先写私人书稿，之后再建目录条目。',
      alt: '一条深绿色的长纸折成一页一页，后半段仍平铺着，折痕处放着一张淡绿色小纸片。',
    },
    safe: {
      label: '私人大纲',
      headline: '决定书中收录哪些内容。',
      rows: [
        { title: '新书', body: '输入书名和开篇内容，核对许可协议，创建私人图书。' },
        { title: '新章节', body: '写下码头那一幕，保存草稿。' },
        { title: '审核要加入大纲的内容', body: '检查正文，为目录选定章节标题。' },
        { title: '预览', body: '重读这一段。再次保存后，大纲要等你选用这个版本才会更新。' },
      ],
    },
    mirror: {
      label: '两种视图',
      headline: '读者追更时，你可以继续写。',
      rows: [
        { title: '保存修改', body: '第三章的修改留在草稿中。' },
        { title: '审核大纲', body: '为以后的发布选好修正后的正文。' },
        { title: '发布第十二章', body: '使用单章发布选项，让公开的第三章保持原样。' },
        { title: '查看结果', body: '打开已发布的快照，沿章节链接进入阅读器。' },
      ],
      notes: [
        '在书中对应位置检查新场景。',
        '替换前，将已发布的章节与修订稿对照。',
        '使用“版本历史”将旧版内容调入当前草稿。',
      ],
    },
    ai: {
      label: '游戏书',
      headline: '让读者做选择。',
      rows: [
        { title: '读者选择', body: '在码头，读者可以拆信，也可以原封不动地留下它。' },
        { title: '记住此选项', body: '保留这个决定，供后面的场景使用。' },
        { title: '条件段落', body: '如果读者拆了信，就在靠岸时显示另一句话。' },
      ],
      notes: ['在“试玩草稿”中试走两条路线。回退到选择处，换个答案。', '修改规则后，重新试玩这一幕，再将想要的版本存入大纲。'],
    },
    world: {
      label: '译本',
      headline: '让选择在另一种语言中继续生效。',
      lead: '从源草稿翻译章节，一并带入选项和规则。',
      items: [
        '补齐尚未翻译的文字。',
        '核对每个选项通往的章节，尤其要注意同名章节。',
        '保存译文，在“章节正文语言”下添加。',
        '发布游戏书前，检查每种语言。',
      ],
    },
    backup: {
      text: '可以先分享开篇，',
      sub: '第一章仍保持私密。',
      note: '发布简介，分享链接。等章节准备好后，再回到 Studio。',
    },
    finaleLead: '选定读者将打开的具体版本。',
  },

  publish: {
    hero: {
      headline: '一次发布一章。',
      lede: '第十二章已就绪，第三章有处修改想暂缓发布。在 Studio 中可以只审核新增章节。',
    },
    buy: {
      label: '连载更新',
      headline: '添加第十二章。',
      steps: [
        { title: '准备大纲', body: '保存章节，将该版本加入私人大纲。' },
        { title: '选择单章', body: '打开“审核单章发布”，选择“添加公开章节”。' },
        { title: '核实版本', body: '选择已保存的章节，重读正文，检查其他语言版本。' },
        { title: '确认位置', body: '核对上级条目和位置。确认发布前检查修改。' },
      ],
      caption: '首次发布时，先发布开篇，再选择要向读者展示的章节。',
    },
    statement: {
      label: '整书发布',
      headline: '替换目录会更改整本书。',
      rows: [
        { title: '选择范围', body: '新版中要包含所有希望继续公开的章节。' },
        { title: '版本', body: '检查正文。选用整份大纲可能会把第三章的修改也带进去。' },
        { title: '顺序', body: '核对各部分和章节的顺序，包括同名章节。' },
        { title: '语言', body: '检查每份随附译文。' },
        { title: '游戏书', body: '选择起始章节，纳入所有选项能通往的章节。' },
      ],
      note: '在阅读器中打开发行版检查结果。当前草稿仍可能与读者看到的内容不同。',
    },
    distributed: {
      label: '后续调整',
      headline: '只做必要的改动。',
      rows: [
        { title: '修正段落', body: '替换公开修订版，保留当前标题和位置。' },
        { title: '移动章节', body: '审核替换后的目录。' },
        { title: '更新简介', body: '只发布开篇更新，保留章节原样。' },
        { title: '分享章节', body: '从已发布的快照打开章节，分享阅读器链接。' },
      ],
      policy: [
        { title: '复用帖子', body: '选定具体修订版。保留作者署名。' },
        { title: '核对权限', body: '私人帖子的作者日后可以撤销对该文的访问权限。' },
      ],
    },
    community: {
      text: '同一篇文章可以是一本书的序言，',
      sub: '也可以是另一本书的第四章。',
      note: '每位编辑自行选择帖子的位置和版本。更新其中一本书，不会影响另一位编辑的选择。',
    },
    finaleLead: '从影视改编中的线索追查录音。',
  },
};

export default {
  id: 'books',
  base: '/books/',
  name: '图书',
  theme: { kind: 'books' },
  next: 'anime',
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: '图书与站内托管小说',
        description:
          '比较平装版和连载版，从章节进入阅读器，再看作者如何在 Studio 发布下一期。',
      },
    },
    {
      slug: 'work',
      label: '作品',
      meta: {
        title: '按书名或 ISBN 找书',
        description:
          '根据作者、系列和译者区分同名作品，找到想要的版本。',
      },
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: {
        title: '在 Wiki 更正图书条目',
        description:
          '对照手里的书核实信息，引用版本和页码，方便其他读者查证。',
      },
    },
    {
      slug: 'editions',
      label: '版本',
      meta: {
        title: '比较两份目录',
        description:
          '从连载版追查到平装版，即使章节被调换位置或使用了两次，也能按线索寻找。',
      },
    },
    {
      slug: 'library',
      label: '我的书库',
      meta: {
        title: '回到“我的书库”中的某个版本',
        description:
          '重读一本书时，分开管理借来的书、阅读会话和段落书签。',
      },
    },
    {
      slug: 'serial',
      label: '连载',
      meta: {
        title: '在 Studio 写连载或游戏书',
        description:
          '准备章节，测试选项，为私人大纲选择已保存的草稿。',
      },
    },
    {
      slug: 'publish',
      label: '出版',
      meta: {
        title: '在 Studio 发布章节',
        description:
          '单独发布一章或替换全书目录，再以读者身份打开查看。',
      },
    },
  ],
  strings,
} satisfies MiniSite<BooksStrings>;
