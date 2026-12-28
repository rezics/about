import type { MiniSite } from '../schema';
import type { GamesStrings } from './games';

const strings: GamesStrings = {
  closingBody: '这些工具仍在开发中。可以先看看各个版本在内容和安装条件上的区别。',
  pictures: {
    hero: '暖白色纸面上，一张蓝色大纸板从一角向外扇形展开，露出深浅不同的蓝色、紫色和青绿色纸片。',
    store: '一张浅蓝色纸片穿过蓝色纸板上的一道切口，下半段轻轻卷起。',
    library: '蓝色纸片折成浅盒，盒面切出一排细缝，蓝色、浅蓝色、玫瑰色和绿色纸片立在缝里，最后一道缝空着。',
    guides: '一条蓝色长纸折成几段，前三段展开，其余部分折成一叠，上面盖着一张白纸。',
    creators: '一张蓝色纸板折成立起的小亭子，旁边放着一张紫色纸片和一张浅蓝色纸片。',
  },
  example: {
    langNames: { zh: '简中', ja: '日文', en: '英文' },
    platforms: { pc: '電腦', console: '家用主機', handheld: '掌機', mobile: '手機' },
    editions: { std: '标准版', deluxe: '豪华版', complete: '完整版' },
    releases: [
      { id: 'pc-std', platform: 'pc', edition: 'std', langs: ['zh', 'ja', 'en'] },
      { id: 'pc-deluxe', platform: 'pc', edition: 'deluxe', langs: ['zh', 'ja', 'en'] },
      { id: 'console-std', platform: 'console', edition: 'std', langs: ['ja', 'en'] },
      { id: 'console-complete', platform: 'console', edition: 'complete', langs: ['zh', 'ja', 'en'] },
      { id: 'handheld-asia', platform: 'handheld', edition: 'std', region: '亞洲版', langs: ['zh', 'ja'] },
      { id: 'handheld-japan', platform: 'handheld', edition: 'std', region: '日本版', langs: ['ja'] },
      { id: 'handheld-complete', platform: 'handheld', edition: 'complete', langs: ['ja'] },
      { id: 'mobile-std', platform: 'mobile', edition: 'std', langs: [], state: '已公布' },
    ],
  },

  landing: {
    hero: {
      headline: '找到合适的发行版。',
      lede: '游戏有中文译本。你手里的掌机版包含中文吗？试试《The Tide Ledger》的示例。',
    },
    releases: {
      label: '虚构冒险游戏',
      headline: '一款游戏，答案不止一个。',
      lead: '选择语言和平台。高亮的版本同时列出了这两项。保持掌机平台，切换到英语，看看哪些版本没有对应译文。',
      items: [
        { id: 'handheld-asia', title: '掌机', body: '亚洲版包含繁体中文和日语。日本版只列出日语。' },
        { id: 'pc-std', title: 'PC', body: '标准版和豪华版都包含英语、日语和繁体中文。' },
        { id: 'console-complete', title: '主机', body: '完整版在标准版的语言基础上增加了繁体中文。' },
        { id: 'mobile-std', title: '移动端', body: '公告没有说明语言。PC 版符合条件，无法据此判断移动版。' },
      ],
      caption: '比较四个平台',
      link: '试用发行版对照表',
    },
    versions: {
      text: '语言包也有自己的版本号。',
      more: '查查它需要哪个游戏版本。',
    },
    store: {
      label: '附加内容',
      headline: '灯塔章节单独发行。',
      lead: '主机套装包含额外章节，PC 版将其列为附加内容。选包前先核对游戏本体和所需版本。',
      link: '查看套装内容',
    },
    pages: {
      label: '游玩与贡献',
      headline: '从首次安装到撰写评论。',
      lines: {
        releases: '查看发行详情',
        store: '核对内容包与游戏本体是否匹配',
        library: '在 Launcher 查找存档',
        reviews: '注明玩过的版本',
        guides: '为单个场景写提示',
        creators: '为精灵图画师署名',
      },
    },
    connections: {
      label: '跨索引查找',
      headline: '认出另一部作品中的场景。',
      lead: '这款虚构游戏中的船最早出现在小说里。追踪音乐、美术或故事，看看哪里发生了改变。',
      tiles: [
        { to: 'visual-novels', line: '查找 PC 版译文' },
        { to: 'books', line: '在游戏书中选择路线' },
        { to: 'anime', line: '追查钢琴录音' },
        { to: 'manga', line: '阅读缺失的章节' },
        { to: 'software', line: '核对工具要求' },
      ],
    },
    closing: '先选发行版，再查附加内容。',
  },

  releases: {
    hero: {
      headline: '同时核对平台和语言。',
      lead: '包装上的译名可能传得很远，游戏里的译文却未必随之发行。比较这款虚构游戏的不同版本。',
    },
    filter: {
      label: '发行版对照表',
      headline: '换个平台试试。',
      lead: '掌机亚洲版列出了繁体中文。切换到主机，找找完整版。',
      groups: { lang: '文本语言', platform: '平台' },
      clear: '清除条件',
      none: '未列出发行版',
      result: '匹配的发行版 · {count}',
      resultNone: '没有发行版同时列出所选的两项。',
      corner: '版本',
      caption: 'The Tide Ledger · 发行版与文本语言示例',
    },
    states: {
      label: '依据',
      headline: '结合事件看日期。',
      lead: '介绍发行计划的来源未必能说明玩家现在能获得哪些内容。',
      items: [
        { title: '公告', body: '确认发行商指明的游戏和平台。' },
        { title: '日程', body: '把拟定日期和公告一起记录。' },
        { title: '发行版', body: '核对玩家实际拿到的版本。' },
        { title: '延期', body: '查找同一发行商后来公布的日期。' },
        { title: '下架', body: '商店可能下架游戏，玩家仍保有自己的副本。' },
      ],
    },
    languages: {
      label: '语言',
      headline: '别只看译名。',
      lead: '能读懂菜单、听懂对白或看懂字幕吗？逐一核对所需部分的语言。',
      items: [
        { title: '内置文本', body: '查看对应平台和地区的发行版。' },
        { title: '独立补丁', body: '确认源版本、译者和剧情覆盖范围。' },
        { title: '后续更新', body: '先确认哪个版本添加了该语言，再据此选择。' },
      ],
    },
    bundles: {
      label: '目录',
      headline: '看看完整版里有什么。',
      lead: '此例中的套装包含游戏本体、资料片和原声专辑。重制版和模组另有要求。',
      tiles: [
        { title: '完整版', body: '一个主机套装' },
        { title: '游戏本体', body: '港口故事' },
        { title: '扩展内容', body: '灯塔新章节' },
        { title: '原声带', body: '三重奏组合的录音' },
        { title: '重制版', body: '独立改编作品' },
        { title: '模组', body: '需要原始 PC 版' },
      ],
      caption: '《The Tide Ledger》的套装内容示例。请核对自己版本的商品说明。',
    },
    requirements: {
      label: '兼容性',
      headline: '核对依据对应的版本。',
      lead: '发行商的规格说明和玩家的体验回答的是不同问题。',
      tiles: [
        { title: '发行商', body: '目标平台和配置要求' },
        { title: '玩家报告', body: '测试所用硬件、设置和版本' },
        { title: '未知', body: '暂无此配置的相关依据' },
      ],
    },
    offers: {
      text: '同一个标题',
      more: '可能需要不同的安装版本。',
      note: '选择模组前，先将内容包要求与现有版本对照。',
    },
    closing: '从目录追踪发行版到自己的设备。',
  },

  store: {
    hero: {
      headline: '找到额外章节。',
      lead: '主机套装里有灯塔章节，你的 PC 版却在港口结束。查查单独发行的资料片需要什么。',
    },
    checkout: {
      label: '套装内容',
      headline: '核对游戏随附的内容。',
      lead: '先在对应平台发行版中查看“包含内容”。套装名称只能提供线索。',
      items: [
        { title: '游戏本体', body: '在列表里找原版故事。' },
        { title: '资料片', body: '查看额外章节能否独立运行。' },
        { title: '平台', body: '确认内容包适用于你的设备。' },
        { title: '地区', body: '核对购入地对应的发行版。' },
        { title: '语言', body: '除了主线故事，也要查额外章节的语言。' },
        { title: '游戏版本', body: '对照所需版本和实际安装的版本。' },
        { title: '其他包', body: '检查是否缺少运行时或另一个附加包。' },
        { title: '来源', body: '查找指向发行商发布说明的引用。' },
      ],
    },
    purchase: {
      label: '示例',
      headline: '从语言包追查安装要求。',
      lead: '语言包和游戏各有版本号。两者要一起核对。',
      steps: [
        { title: '游戏', body: 'The Tide Ledger' },
        { title: '版本', body: 'PC 标准版' },
        { title: '附加内容', body: '灯塔' },
        { title: '内容包', body: '版本 3.1' },
        { title: '需要', body: '游戏 1.0' },
        { title: '核对', body: '已安装版本' },
      ],
    },
    keep: {
      label: '语言包',
      headline: '查找单独发售的译本。',
      lead: '在游戏指南中，“发行版”显示各版本列出的语言。单独发行的译本可能不会出现在这些结果中。',
      more: '选好平台，使用“显示所有语言”。打开发行版，查看“补丁、语言包和其他包”。',
    },
    privacy: {
      text: '购买记录可以先存入书库，',
      more: '游戏以后再装到这台电脑上。',
      note: '记下购买地点，方便以后找回。下载仍由商店管理。',
    },
    refuses: {
      label: '四种可能的结果',
      headline: '看看还缺什么。',
      items: [
        { title: '已包含', body: '套装列出了你想要的章节和语言。' },
        { title: '单独提供', body: '章节需要适用于你所用版本的内容包。' },
        { title: '版本不同', body: '内容包注明的是较早的游戏发行版。请查作者的兼容性说明。' },
        { title: '未确认', body: '商品说明未列出所需版本。请另找来源。' },
      ],
    },
    closing: '选择内容包前先核对游戏本体。',
  },

  library: {
    hero: {
      headline: '一款游戏，两份安装。',
      lead: '同一台 PC 上装了译版和原版。上周日的存档在哪一份里？',
    },
    status: {
      label: '找到对应记录',
      headline: '先明确想弄清什么。',
      items: [
        { title: '哪个发行版', body: '目录标明平台和版本。' },
        { title: '哪一份游戏', body: '书库保存个人记录，包括版本和获取途径。' },
        { title: '哪份安装', body: 'Launcher 为每份本地安装记录程序、工作文件夹和存档位置。' },
        { title: '哪条路线', body: '视觉小说的阅读日志对应一份具体的安装。' },
        { title: '玩了多久', body: '足迹可以同时记录平台总时长和各次游玩。' },
      ],
    },
    slots: {
      label: '玩家笔记',
      headline: '给每份游戏一个位置。',
      lead: '同一个冒险故事可以存在一张卡带和一台 PC 上的两个文件夹里。',
      columns: ['副本', '发行版', '上次游玩'],
      rows: [
        { slot: '卡带', release: '掌机，亚洲版', state: '渡海结束' },
        { slot: '原版', release: 'PC，版本 1.0', state: '抵达码头' },
        { slot: '译版', release: 'PC，版本 1.2', state: '抵达灯塔' },
      ],
      caption: '虚构玩家的笔记。仅凭购买记录无法判断上次玩到了哪一幕。',
    },
    together: {
      label: '合集',
      headline: '别错过故事的其他部分。',
      lead: '读书小组可以读小说、看动画，再玩改编游戏。每种媒介都有不同的讨论节点。',
      tiles: [
        { to: 'games', name: '游戏', at: '灯塔章节' },
        { to: 'books', name: '小说', at: '信' },
        { to: 'anime', name: '动画', at: '第八集' },
        { to: 'manga', name: '漫画', at: '第 11 章' },
        { to: 'visual-novels', name: '视觉小说', at: '画家路线' },
      ],
      caption: '《The Tide Ledger》的建议停留点。',
    },
    playtime: {
      label: '游玩时长',
      headline: '检查记录是否重叠。',
      lead: '平台显示你玩了 90 小时。笔记本电脑也记下了周日的那次游玩。平台总时长可能已经算上了它。',
      items: [
        { title: '平台总时长', body: '将总时长与来源一起保存。' },
        { title: '本地运行', body: '记下这台设备上的安装和运行时间。' },
        { title: '缺少开始时间', body: '如果只记得日期或时长，就记录已知的部分。' },
        { title: '共用电脑', body: '发送到足迹前，只选择自己已结束的游玩记录。' },
      ],
      note: '仅凭时长无法判断故事是否已经通关。',
    },
    takeout: {
      text: '移动游戏时，',
      more: '存档可能留在原处。',
      note: '适用于 Windows x64 的 Launcher 仍在开发中。指南介绍如何在移动后检查安装文件夹。',
    },
    closing: '找到保有上次存档的安装。',
  },

  reviews: {
    hero: {
      headline: '说清你玩的是哪个版本。',
      lead: '评论中提到的存档问题，一周后就被更新修复了。注明版本号，两种说法都能成立。',
    },
    versions: {
      label: '发布历史',
      headline: '一次修复改变了推荐意见。',
      lead: '认定玩家报告互相矛盾前，先比较各自试过的版本。',
      tiles: [
        { title: '1.0', body: '在码头存档失败' },
        { title: '1.1', body: '补丁修复了该存档问题' },
        { title: '1.2', body: '新增章节' },
        { title: '2.0', body: '调整地图' },
        { title: '完整版', body: '包含资料片' },
      ],
      caption: '《The Tide Ledger》的虚构发布历史。',
    },
    who: {
      label: '观众',
      headline: '看看评分回答了什么问题。',
      lead: '一个小组可能重视翻译质量，另一个小组可能在评价整场冒险。',
      items: [
        { title: '评价对象', body: '核对评论者选择了哪个发行版或作品。' },
        { title: '群体', body: '看看哪些人给出了这个分数。' },
        { title: '依据', body: '阅读随附评论，了解判断依据。' },
      ],
    },
    targets: {
      label: '重点',
      headline: '给其他玩家一个有用的细节。',
      lead: '选择想描述的那部分体验。',
      tiles: [
        { title: '故事', body: '码头上的选择' },
        { title: '翻译', body: '信中的措辞' },
        { title: '制作', body: '钢琴与港口钟声' },
        { title: '发行版', body: 'PC 版的存档修复' },
        { title: '演奏', body: '配音版中船长的声音' },
      ],
    },
    rules: {
      label: '撰写评论',
      headline: '给出别人能核实的推荐。',
      items: [
        { title: '说明配置', body: '注明试过的平台和版本。' },
        { title: '列出附加内容', body: '你之所以看到了另一种结局，可能是因为安装了资料片。' },
        { title: '标记剧透', body: '讨论最终选择前先给出提醒。' },
        { title: '注明观察日期', body: '后续更新可能改变下一位玩家的体验。' },
      ],
    },
    talk: {
      text: '评论描述你的体验。',
      more: '纠错需要来源。',
      note: '在 Wiki 提议修改列出的要求。为修正后的版本提供来源。',
    },
    closing: '把评论写给合适的读者。',
  },

  guides: {
    hero: {
      headline: '针对一个版本给一条提示。',
      lead: '码头上不见了船。揭晓答案前，先核对章节和玩家的版本。',
    },
    fog: {
      label: '第一条提示',
      headline: '把答案留到后面。',
      lead: '告诉玩家往哪个方向找。完整解法另起一节，清楚标明剧透。',
    },
    guides: {
      label: '版本',
      headline: '扩展后的地图改变了上岸点。',
      lead: '1.0 版攻略指引玩家往东走。到了 2.0 版，西面多了一座人行桥。',
      more: '为各个版本分别指路，注明是否用了灯塔资料片。',
    },
    rules: {
      label: 'Wiki',
      headline: '根据玩家的发现提出修正。',
      items: [
        { title: '查找版本', body: '确认涉及的 PC 版本和附加内容。' },
        { title: '查找来源', body: '在发布说明中找到地图。' },
        { title: '核对条目', body: '将现有位置与来源对照。' },
        { title: '提出修改', body: '注明版本，指向相应地图。' },
        { title: '检查结果', body: '在“历史记录”跟进提案，回应其他依据。' },
      ],
    },
    adaptations: {
      label: '其他版本',
      headline: '在各种改编中追踪那条船。',
      lead: '原著小说写到一封信，游戏允许你不拆信。追溯每一幕出自哪部作品。',
      chain: [
        { to: 'books', name: '小说', line: '信送到港口' },
        { to: 'manga', name: '漫画', line: '画家前往内陆', rel: '改编自小说' },
        { to: 'anime', name: '动画', line: '码头上响起钢琴声', rel: '改编自小说' },
        { to: 'visual-novels', name: '视觉小说', line: '信开启了一条路线', rel: '改编自小说' },
        { to: 'games', name: '游戏', line: '船在黎明离岸', rel: '改编自动画' },
      ],
      note: '建议顺序可以不同于发表顺序。说明你这样安排的理由。',
      caption: '虚构系列《The Tide Ledger》的跨作品示例。',
    },
    zone: {
      text: '社团可以比较路线，',
      more: '也可以给新人分享攻略。',
      note: '在 Realm 讨论。在 Zone 介绍攻略及其阅读顺序。',
    },
    closing: '引用纠错所依据的版本。',
  },

  creators: {
    hero: {
      headline: '为精灵图画师署名。',
      lead: '守塔人既出现在标题画面里，也出现在游戏中。先查原画，再核对游戏使用的版本。',
    },
    rights: {
      label: '创作素材',
      headline: '追查图片的来源。',
      items: [
        { title: '美术作品', body: '辨认原始插画或精灵图集。' },
        { title: '创作者', body: '将署名和分工与作品一起记录。' },
        { title: '版本', body: '核对该发行版使用的文件格式和大小。' },
        { title: '条款', body: '查找你要使用的具体文件所引用的条款。' },
      ],
    },
    ledger: {
      label: '精灵图集',
      headline: '对照文件核对网格。',
      rows: [
        { label: '守塔人' },
        { label: '128 × 64 px', op: '图集' },
        { label: '4 × 2', op: '网格' },
        { label: '32 × 32 px', op: '单元格' },
        { label: '8 格', op: '合计', total: true },
        { label: '行走循环共 6 帧' },
      ],
      note: '八格图集里可以放一段六帧动画。另两格可能是其他场景的姿势。',
      reserve: '网格相同的放大修订版可以使用不同的单元格尺寸。',
      caption: '《The Tide Ledger》美术示例。',
    },
    name: {
      label: '署名',
      headline: '从一个名字查到多部作品。',
      lead: '同一位画师可能既画过封面，又为改编作品设计了角色。每条署名都应说明具体分工。',
      tiles: [
        { to: 'games', name: '游戏', role: '精灵图画师' },
        { to: 'books', name: '小说', role: '封面画师' },
        { name: '原声带', role: '唱片封套插画师' },
        { to: 'anime', name: '动画', role: '角色设计师' },
      ],
      caption: '同一位画师可能拥有的署名。',
    },
    home: {
      label: '版本',
      headline: '给下一位画师留下有用的参考。',
      lead: '给作品起名，注明创作者，链接到游戏所用的版本。',
      more: '如果后续发行版改变了网格，为该版本记录新尺寸，并保留早先的来源。',
    },
    rules: {
      text: '预览有助于辨认作品。',
      more: '文件本身另有条款。',
      note: '核对文件本身的来源。图库预览适用的条款可能不同。',
    },
    closing: '将画面和手头的文件对照。',
  },
};

export default {
  id: 'games',
  base: '/games/',
  name: '游戏',
  theme: { kind: 'games' },
  next: 'software',
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: '按发行版和平台查找游戏',
        description:
          '试用虚构冒险游戏的发行版对照表。匹配语言和平台，再核对该版本包含的内容。',
      },
    },
    {
      slug: 'releases',
      label: '发行版',
      meta: {
        title: '选择你能玩的游戏发行版',
        description:
          '寻找补丁前，先核对同一发行版的地区、平台、语言和所含章节。',
      },
    },
    {
      slug: 'store',
      label: '附加内容',
      meta: {
        title: '查看游戏套装内容',
        description:
          '了解游戏本体附带什么、资料片是否需要其他包，以及语言包要求的游戏版本。',
      },
    },
    {
      slug: 'library',
      label: '游戏库',
      meta: {
        title: '找到正确的游戏副本',
        description:
          '区分书库中的购买记录和 Launcher 里的本地安装、存档及模组。',
      },
    },
    {
      slug: 'reviews',
      label: '评论',
      meta: {
        title: '点评你玩过的版本',
        description:
          '在评论中注明平台和版本，让其他玩家能核实改动是否影响自己。',
      },
    },
    {
      slug: 'guides',
      label: '攻略',
      meta: {
        title: '为具体游戏版本写攻略',
        description:
          '给提示或建议纠错前，先确认场景、发行版和可选内容。',
      },
    },
    {
      slug: 'creators',
      label: '创作者',
      meta: {
        title: '为游戏美术署名',
        description:
          '从场景中的精灵图追查创作者、文件版本和来源。',
      },
    },
  ],
  strings,
} satisfies MiniSite<GamesStrings>;
