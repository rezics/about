import type { MiniSite } from '../schema';
import type { MangaStrings } from './manga';

export default {
  id: 'manga',
  base: '/manga/',
  name: '漫画',
  theme: { kind: 'manga' },
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: '动画季终后接着读漫画',
        description:
          '动画跳过一话，又调整了另一话的位置。看看漫画该从哪里读起。',
      },
    },
    {
      slug: 'series',
      label: '版本',
      meta: {
        title: '从连载追到漫画单行本',
        description:
          '根据署名和目录，比较杂志连载、单行本和译本。',
      },
    },
    {
      slug: 'progress',
      label: '进度',
      meta: {
        title: '在另一个漫画版本中找回进度',
        description:
          '从杂志转读单行本时，核对故事、话数和上次读到的最后一格。',
      },
    },
    {
      slug: 'creators',
      label: '作者',
      meta: {
        title: '找到漫画页面的画师',
        description:
          '区分原作、作画、封面和翻译署名。从图书到游戏，追查画师的作品。',
      },
    },
    {
      slug: 'adaptations',
      label: '改编',
      meta: {
        title: '对比季终集和漫画',
        description:
          '将场景对应到各话，看看动画调整场景顺序后，建议的阅读顺序如何变化。',
      },
    },
    {
      slug: 'community',
      label: '讨论',
      meta: {
        title: '和读书小组讨论某一页',
        description:
          '讨论时注明版本和涉及的最后一话，让朋友可以参与，又不必提前知道后面的转折。',
      },
    },
    {
      slug: 'publish',
      label: '书单',
      meta: {
        title: '分享看完动画后的阅读顺序',
        description:
          '说明你读漫画的顺序，再以访客身份检查共享合集中的可见内容。',
      },
    },
  ],
  strings: {
    action: '选择阅读路线',
    landing: {
      hero: {
        headline: '季终后，接着读。',
        lede: '动画调换了一话的位置，又跳过一话。在这个 REZICS 虚构示例中，试试两种漫画读法。',
        picture: {
          name: 'hero',
          alt: '一张近黑色的厚纸，像漫画页面一样切出几个大小不同的窗口，其中一个窗口下露出玫瑰色的纸。',
        },
      },
      parts: {
        eyebrow: '阅读笔记',
        heading: '核对书架上的那一卷。',
        notes: {
          identity: '漫画和原著小说可能同名。比较画师署名。',
          editions: '单行本可能在熟悉的两话之间加一篇短篇。',
          credits: '译者署名有助于确认朋友读的是哪一版。',
          relations: '动画除了取材于漫画，也可能参考原著小说。',
          progress: '记下你在这个版本里读到的最后一格。',
          ratings: '译文评论注明版本才最有用。',
          discussion: '告诉读者讨论到第几话。',
          offers: '采用书店标注的卷号前，先核对版本。',
        },
      },
      pages: {
        eyebrow: '阅读指南',
        heading: '从书脊到最后一格。',
        tiles: [
          { slug: 'series', chapter: '第 1 话', line: '比较杂志版和单行本' },
          { slug: 'progress', chapter: '第 2 话', line: '在译本中找回进度' },
          { slug: 'creators', chapter: '第 3 话', line: '追查画师署名' },
          { slug: 'adaptations', chapter: '第 4 话', line: '将场景对应到具体一话' },
          { slug: 'community', chapter: '第 5 话', line: '讨论你读到的那一页' },
          { slug: 'publish', chapter: '第 6 话', line: '分享阅读顺序' },
        ],
      },
      statement: {
        text: '季终集在港口落幕。',
        muted: '你错过的那一话，从内陆开始。',
      },
      neighbours: {
        eyebrow: '其他改编',
        heading: '信走了另一条路。',
        lead: '看看一话漫画、一段配乐或玩家的一次选择如何改变受众所知的情节。',
        tiles: [
          { kind: 'books', line: '核对纸质版顺序' },
          { kind: 'anime', line: '了解港口那一幕的声音' },
          { kind: 'games', line: '找出多收录一话的版本' },
          { kind: 'visual-novels', line: '核对一条路线的语言' },
        ],
      },
      closing: {
        statement: '打开版本比较指南。',
        nextLabel: '下一话　第 1 话',
        nextName: '版本',
      },
    },
    series: {
      intro: {
        eyebrow: '第 1 章  版本',
        headline: '同一话可能移到另一卷。',
        lede: '从记忆中的一幕开始。杂志连载、单行本和译本可能把它放在不同位置。',
      },
      levels: {
        eyebrow: '书架',
        heading: '翻开这卷书。',
        lead: '封面能告诉你手里是哪套书，目录能告诉你去哪里找那封信。',
        picture: {
          name: 'series',
          alt: '十几本近黑色的薄册整齐叠放，上面几本用一条深绿色纸带捆在一起。',
        },
        items: [
          { title: '系列', body: '找到收录港口故事的那辑连载。' },
          {
            title: '单行本',
            body: '核对各话标题和附赠内容。',
          },
          {
            title: '话',
            body: '查找场景标题。单看编号，在另一版中可能找到的是不同的一话。',
          },
          { title: '合订本', body: '一本可能合收好几卷。看看编号有没有从头开始。' },
          {
            title: '译本',
            body: '查看译者署名和翻译底本。',
          },
        ],
      },
      catalogue: {
        eyebrow: '比较书本',
        heading: '除了书脊，也要看版权页。',
        items: [
          { title: '形式', body: '这是一期杂志、一本平装书，还是一册合集？' },
          { title: '出版年份', body: '核对重印本时，使用这个版本的出版年份。' },
          { title: '卷号', body: '找找分部编号，或是否有从第一卷开始的新系列。' },
          { title: '目录', body: '核对附赠页出现的位置。' },
        ],
        footnotes: [
          '分享细节时，逐项附上来源。',
          '如果找不到杂志原刊，请说明核对了哪一版单行本。',
        ],
      },
      names: {
        eyebrow: '标题',
        heading: '熟悉的场景换了名字。',
        body: [
          '一份译本把《The Crossing》译为《The Far Shore》。比较开头第一格和船靠岸的位置。',
          '如果场景吻合，推荐时写出两个标题，方便读者使用任一版本。',
        ],
        items: [
          { title: 'ISBN', body: '用书上印的编号查找版本。' },
          { title: '标题语言', body: '核对书内的语言。译名只能提供线索。' },
        ],
      },
      closing: {
        statement: '顺序以目录为准。',
        nextLabel: '下一话　第 2 话',
        nextName: '进度',
      },
    },
    progress: {
      intro: {
        eyebrow: '第 2 话　进度',
        headline: '从记得的最后一格开始。',
        lede: '杂志连载停在港口。借来的单行本开头也是那条船，话数却变了。',
      },
      language: {
        eyebrow: '新译本',
        heading: '翻页前，先核对场景。',
        lead: '《The Tide Ledger》里的线索是最后一格中未拆封的信封。在新版里找到它，再看下一个标题。前面可能还有一话番外。',
        picture: {
          name: 'progress',
          alt: '一条近黑色的长纸条折成一段一段，右端几段已经折平叠好，折平处夹着一张玫瑰色的小纸片。',
        },
      },
      caught: {
        eyebrow: '阅读历史',
        heading: '决定还有哪些内容想读。',
        items: [
          { title: '译本已追平', body: '你读完了该语言的最新一卷。原版进度可能更快。' },
          { title: '杂志已追平', body: '你读到了最新一期。之后的单行本可能增加页数。' },
          { title: '系列完结', body: '出版方标明了最终话。检查你的版本是否收录。' },
          { title: '匹配存疑', body: '在第二个版本中认出场景前，先保留第一个版本的阅读位置。' },
          { title: '外传', body: '决定现在就读，还是读完主线再回来。' },
        ],
      },
      statement: {
        text: '书架上的一卷书，',
        muted: '可能还在等待第一次翻开。',
      },
      travels: {
        eyebrow: '书库',
        heading: '留一条以后用得上的阅读笔记。',
        items: [
          { title: '版本', body: '注明这卷书的出版社和语言。' },
          { title: '章节', body: '按手中版本的写法记下标题。' },
          {
            title: '位置',
            body: '如果知道，补上页码和格数。',
          },
          {
            title: '最后一幕',
            body: '简短的画面线索可以帮你在其他载体中找到它。',
          },
          { title: '下次阅读', body: '注明是开始新一话，还是接着读完当前场景。' },
        ],
        footnote: '首个版本计划以图书和连载为主。这个漫画示例说明了版本为何会影响阅读进度。',
      },
      closing: {
        statement: '看看“继续阅读”如何处理重读。',
        nextLabel: '下一话　第 3 话',
        nextName: '作者',
      },
    },
    creators: {
      intro: {
        eyebrow: '第 3 话　作者',
        headline: '找出画下港口那一幕的人。',
        lede: '你在小说封面认出了同样纤细的线条。从你记得的那页署名查起。',
      },
      roles: {
        eyebrow: '署名',
        heading: '看看姓名旁标注的分工。',
        items: [
          { title: '原作', body: '谁写了这一幕？' },
          { title: '作画', body: '谁画了分镜和背景？' },
          { title: '插画', body: '谁绘制了封面或彩页？' },
          { title: '译者', body: '你读的版本中，文字由谁斟酌？' },
          { title: '监修', body: '原作者是否为改编提供了指导？' },
        ],
        footnotes: ['即使画师如今已经改名，也请保留印刷时的署名写法。', '只有封面署名，内页是谁画的仍待查证。'],
      },
      person: {
        eyebrow: '跨索引查找',
        heading: '跟着画师走进另一个领域。',
        lead: '一位画师可能绘制漫画、为原著小说画插图，还为游戏设计场景。关联姓名之前，逐项核对分工的来源。',
        tiles: [
          { kind: 'books', line: '小说封面' },
          { kind: 'anime', line: '系列设计稿' },
          { kind: 'games', line: '游戏背景画' },
        ],
      },
      statement: {
        text: '署名中的一个名字，',
        muted: '可能指向一位从未开通过账号的画师。',
      },
      closing: {
        statement: '查找署名对应的人物。',
        nextLabel: '下一话　第 4 话',
        nextName: '改编',
      },
    },
    adaptations: {
      intro: {
        eyebrow: '第 4 话　改编',
        headline: '动画走了条捷径。',
        lede: '要在漫画中找回进度，先比较这一季结尾前后的场景。',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        heading: '航程中缺少的一站。',
        lead: '在这个虚构故事里，动画先到对岸，再回头讲那封信。漫画中途还跟随画家去了一趟内陆。',
        picture: {
          name: 'adaptations',
          alt: '深绿色、近黑色和玫瑰色的三张纸从左上到右下排成一列，边角相接。',
        },
        items: [
          { title: '第 9 话 · 码头', body: '第八集 02:14，船驶离码头。' },
          { title: '第 10 话 · 信', body: '动画把这一幕留到了第八集结尾。' },
          { title: '第 11 话 · 画家', body: '这一季跳过了内陆之行。想补上这段故事，从这里开始。' },
          { title: '第 12 话 · 靠岸', body: '18:32，船抵达对岸，那段旋律再次响起。' },
          { title: '第 13 话 · 灯塔', body: '本季之后的第一件新事。想直接往下读，从这里开始。' },
        ],
        footnote: '虽然这一季已经演到第 12 话，屏幕上的最后一幕却来自第 10 话。',
      },
      relations: {
        eyebrow: '依据',
        heading: '说明每处对应的理由。',
        items: [
          { title: '来源', body: '核对演职员表注明的作品。动画和漫画可能分别改编自小说。' },
          { title: '集', body: '确认季数、单集标题和剪辑版。' },
          { title: '章节', body: '记下所查版本的卷号和话数。' },
          { title: '共有场景', body: '选一个读者能认出的细节，比如船驶离码头。' },
          { title: '新增场景', body: '描述动画新增的情节，无需给它分配漫画话数。' },
          { title: '阅读顺序', body: '解释为什么有人会先回看一话再接着读。' },
        ],
        footnote: '无法确定的对应关系先留空，等另一位读者比对场景。',
      },
      apart: {
        eyebrow: '进度',
        heading: '看完了，还能初读。',
        lead: '即使整季都看完了，仍有画家那一话等你发现。在打算读的书里标好位置。',
      },
      statement: {
        text: '动画告诉你船何时到达。',
        muted: '漫画告诉你画家为何离开。',
      },
      closing: {
        statement: '比较动画剪辑版和纸上的场景。',
        nextLabel: '下一话　第 5 话',
        nextName: '讨论',
      },
    },
    community: {
      intro: {
        eyebrow: '第 5 话　讨论',
        headline: '给出页码，注明讨论到哪里。',
        lede: '你想讨论第 10 话中的信。动画看到同一处的人，可能已经知道靠岸时发生了什么。',
      },
      spoilers: {
        eyebrow: '读书会讨论',
        heading: '为初读者保留悬念。',
        items: [
          { title: '书名', body: '注明话数。别在标题里说出转折。' },
          { title: '版本', body: '说明译本，让其他读者能核对那句话。' },
          { title: '范围', body: '说清回复能否引用动画或后面几话。' },
          {
            title: '后续事件',
            body: '谈到结局时另开讨论，明确标注剧透。',
          },
        ],
      },
      ratings: {
        eyebrow: '评论',
        heading: '写写手中这一卷。',
        lead: '挑译本的读者需要知道你读了哪一版。即使你手里的版本字体排版不同，对整个故事的评价仍有参考价值。',
      },
      gather: {
        eyebrow: '爱好者社区',
        heading: '召集读书小组。',
        items: [
          {
            title: '社区',
            body: '商定读书会的剧透规则和讨论管理员。',
          },
          { title: 'Zone', body: '给访客提供起始页，列出小组建议的顺序。' },
          {
            title: 'Wiki',
            body: '更正出版日期时引用版权页。',
          },
          { title: '合集', body: '解释书单为什么要回到第 11 话。' },
          { title: '关注', body: '在“动态”查看关注对象的新帖。' },
        ],
        footnote: '分享阅读顺序时，各成员的实际进度仍可保密。',
        tiles: [
          { module: 'community', line: '组织小组讨论' },
          { module: 'zones', line: '规划公开阅读指南' },
        ],
      },
      closing: {
        statement: '把这一话带到读书小组。',
        nextLabel: '下一话　第 6 话',
        nextName: '书单',
      },
    },
    publish: {
      intro: {
        eyebrow: '第 6 章  书单',
        headline: '分享你的读法。',
        lede: '为刚看完动画的人把推荐写成简短指南。合集可以给书排序，解释每个选择。',
      },
      steps: {
        eyebrow: '建议顺序',
        heading: '从跳过的那一话开始。',
        lead: '以《The Tide Ledger》为例。朋友想先补上错过的内容，再继续读下去。',
        picture: {
          name: 'publish',
          alt: '一张近黑色的纸折成三面小屏风，每一面都切出几个窗口，光从窗口透进影子里；旁边叠着几张散页。',
        },
        items: [
          { title: '选择版本', body: '注明你核对过的译本。' },
          { title: '添加分卷', body: '收录讲述内陆之行的那一卷。' },
          { title: '写笔记', body: '告诉读者从第 11 话开始。' },
          { title: '继续故事', body: '指出下一件新事发生在第 13 话。' },
          { title: '解释跳过的部分', body: '说明这一季已经演过第 12 话。' },
        ],
      },
      decides: {
        eyebrow: '分享前',
        heading: '当作第一次接触来读。',
        items: [
          {
            title: '书名',
            body: '注明指南接续的是哪一季。',
          },
          { title: '剧透', body: '笔记里别透露画家离开的原因。' },
          { title: '译本', body: '注明哪些地方的分话标题不同。' },
          { title: '观众', body: '检查谁能打开合集、看到列出的条目。' },
          { title: '第二条路线', body: '想赶快往下读的人可以直接跳到灯塔。' },
        ],
      },
      elsewhere: {
        eyebrow: '保持更新',
        heading: '新版本推出时重新核对路线。',
        lead: '出版社可能合并分卷或加入外传。旧路线仍对应原来的版本，另行说明新版的差异。',
      },
      closing: {
        statement: '给下一位读者制作合集。',
        nextLabel: '下一站',
        nextName: '游戏',
      },
    },
  },
} satisfies MiniSite<MangaStrings>;
