import type { MiniSite } from '../schema';
import type { AnimeStrings } from './anime';

const site: MiniSite<AnimeStrings> = {
  id: 'anime',
  base: '/anime/',
  name: '动画',
  theme: { kind: 'anime' },
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: '动画场景中的音乐',
        description:
          '在虚构的动画单集中追踪一段旋律。比较两段配乐，核对剪辑版，再从录音找回场景。',
      },
    },
    {
      slug: 'seasons',
      label: '剧集',
      meta: {
        title: '找到对应的单集剪辑版',
        description:
          '结合季、单集标题、特别篇和剪辑版，了解配乐署名的具体出处。',
      },
    },
    {
      slug: 'tracking',
      label: '重看',
      meta: {
        title: '在另一个剪辑版里重温场景',
        description:
          '在聆听笔记中记下集名和时间点，方便其他观众核对。',
      },
    },
    {
      slug: 'discussion',
      label: '讨论',
      meta: {
        title: '讨论一幕戏，不剧透结局',
        description:
          '从单集和时间点聊起。对歌曲的猜想和对署名的纠错建议可以分开谈。',
      },
    },
    {
      slug: 'ratings',
      label: '评论',
      meta: {
        title: '点评你看过的那一集',
        description:
          '比较大家对场景、配音版和整季的看法。先看清每个分数评的是什么。',
      },
    },
    {
      slug: 'credits',
      label: '署名',
      meta: {
        title: '从演职员表追查录音',
        description:
          '核对署名分工、表演者和单集版本，区分曲作和录音。',
      },
    },
    {
      slug: 'adaptations',
      label: '改编',
      meta: {
        title: '追溯动画原作',
        description:
          '查看演职员表列出了哪部小说或漫画，再找出改编时调整顺序或略去的内容。',
      },
    },
  ],
  strings: {
    common: {
      onward: '继续阅读',
      example: '以虚构剧集《The Tide Ledger》为例。',
    },
    landing: {
      closing: {
        headline: '从记忆中的一幕开始。',
        body: '从片尾的曲名和演奏者查起，没有视频也能找到录音的线索。',
      },
      hero: {
        headline: '这首歌出现了两次。',
        lede: '用的是同一版录音吗？沿着虚构动画里的两幕戏，探索开发中的 REZICS 目录。',
        photo: {
          src: 'hero',
          alt: '一条玫瑰色的长纸带折成十二面，立在暖白色的纸上，末端压着一张炭黑色和一张灰紫色的纸。',
        },
      },
      pages: {
        eyebrow: '探索系列',
        headline: '细看这一集。',
        lines: [
          { slug: 'seasons', line: '确认你看的是哪个剪辑版' },
          { slug: 'tracking', line: '再看渡船离岸的一幕' },
          { slug: 'discussion', line: '提问时避开结局' },
          { slug: 'ratings', line: '点评配音版或整季' },
          { slug: 'credits', line: '按表演者姓名查找' },
          { slug: 'adaptations', line: '找到动画跳过的章节' },
        ],
      },
      schedule: {
        eyebrow: '分集指南',
        headline: '特别篇可能改变集数。',
        body: '朋友记得是第八集，你手里的版本却标为第九集。对时间点之前，先核对标题和剪辑版。',
        link: '确认是哪一集',
        photo: {
          src: 'weeks',
          alt: '玫瑰色的窄纸条排成四行，像一周一周的日程；其中一条是灰紫色，留出了一处空白。',
        },
      },
      next: { text: '下次从录音查起。', muted: '它能带另一位听众回到港口。' },
      spoilers: {
        eyebrow: '讨论',
        headline: '问歌也能避开剧透。',
        body: '分享集名、剪辑版和时间点。听众可以核对表演者，又不会提前知道谁拆开了信。',
        link: '写场景笔记',
        photo: {
          src: 'covered',
          alt: '一条折成数面的玫瑰色纸带平放着，后半段被一张边角微微翘起的炭黑色纸盖住。',
        },
      },
      parts: {
        eyebrow: '查证依据',
        headline: '场景笔记核对清单。',
        lead: '即使没有可播放的视频，具体的场景出处也能帮其他听众辨认音乐。',
        notes: {
          identity: '确认单集标题和看过的剪辑版。',
          schedule: '记下歌曲在这个版本中的起始时间。',
          credits: '区分作曲者、表演者和录音。',
          relations: '找到专辑和准确的曲序。',
          progress: '记下聆听感受，留待重看。',
          ratings: '点评配音时可注明语言和版本。',
          discussion: '询问配乐时避开结局。',
          wiki: '建议修改时请引用专辑内页或片尾字幕。',
        },
      },
      neighbours: {
        eyebrow: '这一集之外',
        headline: '那条船又出现了。',
        lead: '书中那封信出现的时机不同。到了游戏里，读者可以选择不拆信。',
        tiles: [
          { to: 'books', label: '比较连载版和平装版' },
          { to: 'manga', label: '读读这一季跳过的章节' },
          { to: 'visual-novels', label: '核对译版路线' },
          { to: 'games', label: '比较游戏版本' },
        ],
      },
    },
    seasons: {
      closing: {
        headline: '查找你所看版本中的音乐。',
        body: '先确认自己看的版本，再从“作品与组成部分”找到“使用的音乐”。',
      },
      head: {
        headline: '同一集的集数可能不同。',
        lede: '《The Tide Ledger》的一个发行版把特别篇放在两集之间，另一个放在最后。先看标题。',
      },
      marks: {
        eyebrow: '单集',
        headline: '在你的版本里找找《Crossing》。',
        rows: [
          { title: '系列', body: '核对剧名和年份。重制版可能沿用原名。' },
          { title: '季', body: '从故事发生在港口的那一季开始。' },
          { title: '集', body: '找找《Crossing》和船离岸的场景。' },
          { title: '特别篇', body: '查看发行方是否把特别篇计入正片集数。' },
          { title: '剪辑版', body: '按实际观看的版本记录时间点。' },
        ],
      },
      zones: {
        eyebrow: '不同剪辑版',
        headline: '计时要看剪辑版。',
        body: [
          '一版开场是人头攒动的码头，另一版先回顾前情。同一时间点可能对应不同场景。',
          '如果朋友看的是加长版，除了给出时间点，也描述一下港口的钟声。',
        ],
        photo: {
          src: 'weeks',
          alt: '玫瑰色的窄纸条排成四行，像一周一周的日程；其中一条是灰紫色，留出了一处空白。',
        },
      },
      known: {
        eyebrow: '来源',
        headline: '核对署名具体写了什么。',
        rows: [
          {
            title: '使用的音乐',
            body: '在单集或场景的“作品与组成部分”下查找。',
          },
          {
            title: '引用',
            body: '对照署名来源核实时间点和剪辑版。',
          },
          {
            title: '演奏',
            body: '两段录音可能有相同的旋律。找找有没有标明具体录音版本。',
          },
        ],
      },
      years: {
        eyebrow: '待解的问题',
        headline: '知道是哪一集，仍可能不知道是谁演奏的。',
        lead: '如果字幕只列了曲作，演奏信息可以暂留空白。其他听众或许有原声专辑的内页。',
      },
      next: '留下线索，重看时更容易找到这一幕。',
    },
    tracking: {
      closing: {
        headline: '再看一遍演职员表。',
        body: '记下场景、集数和时间，别人就能帮你辨认是哪一次演奏。',
      },
      head: {
        headline: '给下次重看留个笔记。',
        lede: '只有找对单集和剪辑版，“第八分钟”才有用。想重温场景，可以一起记下几条线索。',
      },
      statuses: {
        eyebrow: '聆听笔记',
        headline: '记下能帮你找回这一幕的细节。',
        lead: '给自己重看时用的笔记可以这样写。',
        rows: [
          { title: '集', body: '第一季，《Crossing》。' },
          { title: '版本', body: '播出版，无前情回顾。' },
          { title: '时间', body: '02:14，船刚离岸。' },
          { title: '声音', body: '港口钟声中响起钢琴声。下一段配乐从对岸开始。' },
          { title: '问题', body: '第二段配乐用的是三重奏组合的专辑录音吗？' },
        ],
      },
      seasons: {
        eyebrow: '观看顺序',
        headline: '发行版不同，顺序也会变。',
        tiles: [
          { title: '播出版', body: '《Crossing》是第八集。' },
          { title: '套装版', body: '特别篇排在前面。请看第九集。' },
          { title: '特别篇', body: '一个独立的港口故事。' },
        ],
      },
      rewatch: {
        eyebrow: '比较剪辑版',
        headline: '再听听钟声。',
        lead: '在加长版中，从船离岸的那一刻找起。另记一个时间点，方便看两个版本的观众分别核对。',
      },
      lists: {
        text: '私人笔记方便自己重看。',
        muted: '场景出处方便别人试听。',
      },
      next: '把找到的线索分享给其他观众。',
    },
    discussion: {
      closing: {
        headline: '让下一位观众也能核对。',
        body: '发帖时可以附上单集出处，邀请其他听众回答。',
      },
      head: {
        headline: '问问那段钢琴曲。',
        lede: '“船离岸时放的是哪版录音？”这样问，其他观众能找到场景，也不会提前知道航程的结局。',
      },
      spoiler: {
        eyebrow: '剧透',
        headline: '标题里别写结局。',
        body: '注明帖子讨论到第几集。后续情节放在剧透提醒之后，尤其是在对比动画和原著时。',
        photo: {
          src: 'covered',
          alt: '一条折成数面的玫瑰色纸带平放着，后半段被一张边角微微翘起的炭黑色纸盖住。',
        },
      },
      position: {
        eyebrow: '场景出处',
        headline: '让别人更容易回答。',
        rows: [
          { title: '标题和剪辑版', body: '注明季数、单集标题和看过的剪辑版。' },
          { title: '时间和动作', body: '02:14，船驶离码头。简短的描述能帮到看其他剪辑版的观众。' },
          { title: '依据', body: '引用演职员表或专辑内页。说明哪些细节还有待核实。' },
        ],
      },
      conversations: {
        eyebrow: '三种讨论',
        headline: '选个合适的地方提问。',
        lead: '同一幕戏可以引出三种不同的回应。',
        rows: [
          { title: '讨论', body: '问问船快靠岸时为什么又响起那段旋律。' },
          { title: '评论', body: '写写配乐响起前的寂静如何改变了你对这一幕的感受。' },
          { title: 'Wiki 纠错', body: '如果内页列出的是另一位表演者，请在提案中引用那一页。' },
        ],
      },
      spaces: {
        eyebrow: '观影社',
        headline: '给社员一个交流的地方。',
        lead: '社团可以公开分集指南，另设仅供成员交流的讨论区。',
        tiles: [
          { title: '社区', body: '管理社团讨论和规则。' },
          { title: 'Zone', body: '发布简介和观看顺序。' },
        ],
      },
      unseen: { text: '分享这一刻。', muted: '把后续留给读者自己发现。' },
      next: '说说这一集为什么令你难忘。',
    },
    ratings: {
      closing: {
        headline: '单独谈谈这场戏。',
        body: '了解 REZICS 的评论和评分方式。',
      },
      head: {
        headline: '整季和一场戏值得分开点评。',
        lede: '观众或许喜欢某段表演，却不喜欢结局。比较分数前，先看看每个人评的是什么。',
      },
      anatomy: {
        eyebrow: '社团示例',
        headline: '让社员意见不一的一幕。',
        rows: [
          { title: '问题', body: '《Crossing》的配乐效果如何？' },
          { title: '标准', body: '社团采用一到五分制。' },
          { title: '观众', body: '这些意见来自同一个社团看完播出版后的讨论。' },
          { title: '反馈', body: '有的社员喜欢主题旋律再次响起，有的则怀念书中的寂静。' },
          { title: '背景', body: '给整部剧评分，考虑的范围更广。' },
        ],
      },
      episodes: {
        text: '同一幕戏',
        muted: '换个配音版，听起来可能就不同了。',
        note: '点评表演时请注明音轨语言和版本。',
      },
      targets: {
        eyebrow: '评论重点',
        headline: '告诉读者你看了什么。',
        lead: '指出具体版本里的一个细节，就能帮别人决定看哪一版。',
        rows: [
          { title: '故事', body: '信比书中更早送到。' },
          { title: '音乐', body: '到了对岸，那一段钢琴独奏再次响起。' },
          { title: '翻译', body: '字幕藏起了原文透露的线索。' },
          { title: '集', body: '渡海占了整整一集。' },
          { title: '演员阵容', body: '配音版里，船长换了个声音。' },
        ],
      },
      lists: {
        eyebrow: '合集',
        headline: '给朋友推荐一个起点。',
        lead: '围绕推荐理由挑出几段，排好顺序。附上选择这个剪辑版的原因。',
        tiles: ['初次观看', '钢琴配乐场景', '演员访谈', '原著与改编'],
      },
      next: '核对表演者姓名。',
    },
    credits: {
      closing: {
        headline: '从录音查到专辑。',
        body: '同一首曲子在不同版本的原声专辑里，可能排在不同的位置。请核对手中这版的曲序。',
      },
      head: {
        headline: '同一首曲子可以有多位演奏者。',
        lede: '作曲者写下《Low Tide》，The Quay Trio 录制了这首曲子。剪辑师在《Crossing》里用了哪版录音？',
      },
      record: {
        eyebrow: '片尾字幕',
        headline: '看看每个名字旁边的分工。',
        rows: [
          { title: '曲作', body: '不同演奏版本可以出自同一曲作。' },
          { title: '录音', body: '标明具体录音，就能确定这一集用的是哪一版。' },
          { title: '表演者', body: '核对录音中署名的乐手。' },
          { title: '发行版', body: '从录音找到专辑。同一版录音可能在曲目表中出现两次。' },
          { title: '依据', body: '将单集演职员表和你手中这版专辑的内页对照。' },
        ],
      },
      voice: {
        eyebrow: '演员阵容',
        headline: '船长还有另一个声音。',
        body: '要查一句台词，先看角色在这一集里的戏份。核对音轨语言，再去找配音演员的其他作品。',
        photo: {
          src: 'threads',
          alt: '一张玫瑰色的纸沿边打了一排小孔，三条棉线从孔中穿出，分别系着蓝色、灰紫色和玫瑰色的小纸片。',
        },
      },
      studio: {
        eyebrow: '另一处来源',
        headline: '核对手中的专辑版本。',
        lead: '查看厂牌、目录编号、日期和载体格式。再版时，这段录音的曲序可能会变。',
      },
      next: '从原作署名找到纸质版。',
    },
    adaptations: {
      closing: {
        headline: '回到演职员表中列出的原作。',
        body: '从动画能找到原作，从原作也能找到改编的动画。',
      },
      head: {
        headline: '找到这一集的原著。',
        lede: '小说、漫画和动画可能讲的是同一个故事。看看动画字幕实际列出了哪部原作。',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        headline: '信在另一天送到。',
        body: '这部虚构动画改编自小说。漫画版多用了一章来讲画家的故事。同一场戏在各部作品中可能位于不同的部分。',
        photo: {
          src: 'sources',
          alt: '一张竖放的深绿色纸、一张较小的炭黑色纸和一张横放的玫瑰色纸层层错开叠放，旁边还有一张蓝色小纸。',
        },
      },
      family: {
        eyebrow: '相关作品',
        headline: '一个故事在港口分出多条支线。',
        lead: '标题相似是线索，原作署名才是依据。',
        tiles: [
          { kind: 'books', relation: '原创故事', name: '小说' },
          { kind: 'manga', relation: '改编自小说', name: '漫画' },
          { kind: 'anime', relation: '改编自小说', name: '第一季' },
          { kind: 'anime', relation: '第一季之后', name: '第二季' },
          { kind: 'books', relation: '关于画家', name: '外传' },
          { kind: 'games', relation: '改编自动画', name: '冒险游戏' },
          { kind: 'visual-novels', relation: '改编自小说', name: '视觉小说' },
          { kind: null, relation: '来源不详', name: '广播剧' },
        ],
      },
      scoped: {
        eyebrow: '比较场景',
        headline: '看完大结局，可能还有一章没读。',
        lead: '记下漫画里讲画家的那一章。直接跳到下一件事，就会错过出航的缘由。',
      },
      relations: {
        eyebrow: '关系',
        headline: '双向查看关联。',
        lead: '从小说查找改编作品，从单集核对原作。',
        rows: [
          { title: '改编', body: '动画改编自小说。' },
          { title: '续作', body: '第二季延续第一季的故事。' },
          { title: '系列', body: '港口系列故事有先后顺序。' },
          { title: '重制', body: '新版作品重述了这趟航程。' },
          { title: '外传', body: '配角成了主角。' },
        ],
      },
      orders: {
        text: '发行顺序告诉你作品何时面世。',
        muted: '阅读指南告诉你从哪儿开始。',
        note: '给社团推荐阅读顺序时，说说为什么把画家的故事放在最前面。',
      },
      next: '选择漫画阅读顺序。',
    },
  },
};

export default site;
