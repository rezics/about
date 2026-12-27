import type { MiniSite } from '../schema';
import type { IndexStrings } from './universal-index';

export default {
  id: 'universal-index',
  base: '/engine/universal-index/',
  name: '目录',
  theme: { module: 'universal-index' },
  pages: [
    {
      slug: '',
      label: '总览',
      meta: {
        title: 'REZICS 目录',
        description: '从不同的书名、译本和版本追查一本书。比较两份目录，引用手中书本的段落。',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: '运作方式',
      headline: '从书名找到那本书。',
      lede: '朋友用日文名推荐了一部小说，译本早已摆在你的书架上。目录将两者联系起来。',
      alt: '许多方形纸片排在一张深色纸上，其中一张翘起一角。',
    },
    names: {
      label: '标题',
      headline: '三张封面，一部小说。',
      lead: '朋友记得的书名只出现在一张封面上。从这个名字开始，再核对作者、浏览各版。',
      names: [
        { name: '00:01', lang: 'zh-Hant', label: '台湾版书名' },
        { name: '午前零時の駅', lang: 'ja', label: '日文原名' },
        { name: 'The Last Train', lang: 'en', label: '英文书名' },
      ],
      caption: '虚构示例。只看相同的书名，也可能找到完全不同的书。',
    },
    people: {
      label: '署名',
      headline: '细看小字。',
      lead: '扉页上有三个名字。书中哪部分吸引了你，就顺着那部分的署名找下去。',
      rows: [
        { title: '作者', body: '打开小说家的条目，查找这本书的前作。' },
        { title: '译者', body: '英语版署的是笔名。署名可以保留这种写法，同时关联译者的其他作品。' },
        { title: '插画师', body: '环衬上的地图是这一印次的内容。归到作者名下前，先查明是谁画的。' },
      ],
      characters: '故事里的人名通向别处。从图书页打开“角色”，找到站长。',
    },
    layers: {
      label: '书库',
      headline: '选择你读的那一本。',
      lead: '评论结局、引用第 217 页和记下姐妹借走了平装本，分别有各自的去处。',
      alt: '炭灰色、灰色和绿色的纸张交叠，一角向上卷起。',
      items: [
        { title: '作品', body: '打开小说，关注故事讨论或撰写评论。' },
        { title: '版本', body: '选择语言、出版社和装帧形式。引用第 217 页时就用这个条目。' },
        { title: '你的藏本', body: '在书库分别记录平装本和电子书。藏本详情仅自己可见。' },
      ],
      aside: '即使 REZICS 没有可提供的正文，目录也能介绍章节。请在想要的版本中查找阅读链接。',
    },
    relations: {
      label: '相关作品',
      headline: '回到车站的另一条路。',
      lead: '想象一位读者最先在屏幕上见到乘客。随着目录扩展到图书之外，这些示例展示了关联还能把读者带向哪里。',
      items: [
        { id: 'shinyaku', rel: '续作', name: 'First Light', line: '乘客在黎明归来。', kind: 'books' },
        { id: 'souyaku', rel: '前传', name: 'Before Midnight', line: '站长第一次值班。', kind: 'books' },
        { id: 'manga', rel: '改编作品', name: '漫画', line: '新画师从另一侧画下车站。', kind: 'manga' },
        { id: 'anime', rel: '改编作品', name: '动画', line: '尾声成了第一集的开场。', kind: 'anime' },
        { id: 'railgun', rel: '外传', name: 'The Ticket Office', line: '售票员听见火车，却始终看不见它。', kind: 'manga' },
        { id: 'vn', rel: '改编作品', name: '视觉小说', line: '玩家可以登车。', kind: 'visual-novels' },
      ],
      note: '这些作品均为虚构。首个公开版本重点支持发现图书、系列和版本。',
    },
    values: {
      label: '比较',
      headline: '寻找额外章节。',
      lead: '平装版以名为《乘客》的尾声收尾，网络连载则止于第十二章。在作品页打开“版本”，比较章节列表。',
      items: [
        { title: '换个顺序试试', body: '检查“目录顺序”。有的版本可能把尾声用作序章。' },
        { title: '核对两处位置', body: '同一章可以在一个版本中出现两次。打开你记得的那一处。' },
        { title: '别只看第一页', body: '判断是否缺少尾声前，先加载更多章节，再核对书中的目录。' },
      ],
    },
    merge: {
      label: '引用',
      headline: '告诉朋友去哪里找。',
      lead: '有同版平装本的读者不用电子版也能查第 217 页。把所需的细节告诉他们。',
      items: [
        { title: '查找版本', body: '在“引用”中输入 ISBN 或粘贴公开条目链接。核对出版社和日期。' },
        { title: '添加位置', body: '在版本旁输入“《乘客》，第 217 页”，添加引用。' },
        { title: '添加第二段', body: '再次使用“引用”，指向同一站台上更早的那一幕。为它另注页码。' },
        { title: '检查列表', body: '导出前，对照手里的书核对有变动的记录。' },
        { title: '分享结果', body: '复制文内引用和对应的参考书目。两段文字可以指向同一来源。' },
      ],
    },
    closing: '看看两个版本有哪些共同之处。',
  },
} satisfies MiniSite<IndexStrings>;
