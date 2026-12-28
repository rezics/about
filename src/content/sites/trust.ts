import type { CoverText } from '../schema';
import type { MiniSite } from '../schema';
import type { Figure, ModuleFamilyStrings, ModuleSection } from './community';

export interface TrustStrings {
  hero: CoverText & { example: string };
  contentsLabel: string;
  marks: ModuleSection & { lead: string };
  imports: ModuleSection;
  humans: ModuleSection & { trail: { label: string; stages: string[] } };
  /** Quantities in the example and the evidence behind each one. */
  numbers: ModuleSection & { figures: Figure[] };
  views: ModuleSection;
  privacy: ModuleSection;
  /** The module family (SITE.md): the ring's three labels and the page's closing line. */
  family: ModuleFamilyStrings;
}

const strings: TrustStrings = {
  contentsLabel: '本頁內容',
  hero: {
    headline: ['每一筆署名，', '都有來處。'],
    lede: '沿著一條紀錄回到書頁，核對出處，讓下一位讀者知道你發現了什麼。',
    example: '手上的平裝版列了兩位譯者，目錄只列出一位。查明證據支持哪些說法，再提出更正。',
  },
  marks: {
    label: '來源',
    headline: '從書名頁開始。',
    lead: '一位譯者翻譯小說，另一位翻譯加收的章節。要為兩人署名，先查清楚各自翻了哪些文字。',
    facts: [
      { title: '確認版本', body: '核對 ISBN、語言、出版社和刷次。後來的版本可能多了一章。' },
      { title: '查看署名', body: '在「詳細資料」找到譯者，選擇「為何採用這個值」查看參考資料。' },
      { title: '核對涵蓋範圍', body: '在「來源」開啟「涵蓋範圍」。找出能佐證這筆署名的參考資料。' },
      { title: '閱讀原文', body: '出版社網頁可能只列出小說的譯者，隻字未提尾聲。' },
      { title: '查看章節', body: '核對〈The Passenger〉旁印出的署名。那可能是筆名。' },
      { title: '保留疑問', body: '若兩人同名，先查看其他署名，再決定要把誰連到這一章。' },
    ],
  },
  imports: {
    label: '維基',
    headline: '為第二位譯者補上署名。',
    lead: '把證據附在對應條目。關於尾聲的說法應放在正確版本的該章節。',
    facts: [
      { title: '尋找條目', body: '從書籍回到章節。補登缺漏條目前，先搜尋是否已有相符條目。' },
      { title: '建議修改', body: '登入後，在資料旁選擇「提議更正」。將現有署名與手上的書比對。' },
      { title: '引用親眼所見的資料', body: '註明版本和頁碼。在對應的參與者旁保留印刷原名。' },
      { title: '檢閱提案', body: '確認修改不會影響書中其他部分的署名。' },
      { title: '追蹤決定', body: '送出後保留收據。透過「提案狀態」或「歷程」回查修改。' },
      { title: '修正錯誤', body: '若引錯刷次，在收據上找「撤回貢獻」。' },
    ],
  },
  humans: {
    label: '內容管理',
    trail: {
      label: '讀者檢舉劇透的範例',
      stages: ['閱讀器', '管理員', '作者'],
    },
    headline: '署名爭議與違規行為需要分別處理。',
    lead: '事實錯誤可透過維基更正。若有人在禁止劇透的討論中貼出結局，請檢舉該則回覆，交由管理員審查。',
    facts: [
      { title: '選擇回覆', body: '開啟「檢舉」。若有提供社群規則，請選取相關條文，並說明劇透出現在哪裡。' },
      { title: '審查文字', body: '管理員會對照規則檢視回覆，決定是否採取行動。' },
      { title: '閱讀決定', body: '在收件匣查看理由和期限。若可申訴，請說明希望審查者重新考量的部分。' },
      { title: '回查檢舉', body: '即使回覆已無法查看，檢舉人仍可開啟「我的檢舉」查看收據。' },
      { title: '回查申訴', body: '作者可重新開啟決定查看結果。申訴由原先採取行動的團隊處理。' },
    ],
  },
  numbers: {
    label: '佐證資料',
    headline: '算算這項說法有幾個來源。',
    lead: '長長的參考書目可能只根據一份證據。跟著範例追溯書上的署名。',
    figures: [
      { value: '1', unit: '部小說', body: '故事先連載，後來才出版紙本。' },
      { value: '2', unit: '版本', body: '只有平裝版收錄額外場景。' },
      { value: '2', unit: '位譯者', body: '一位翻譯連載，另一位翻譯尾聲。' },
      { value: '3', unit: '篇文章', body: '每篇都轉述出版社關於連載的公告。' },
      { value: '1', unit: '則公告', body: '三篇文章對第一筆署名的依據都來自同一來源。' },
      { value: '1', unit: '筆印刷署名', body: '第 217 頁的尾聲列出第二位譯者。' },
    ],
    note: '文章有助於追溯第一份翻譯。要核對第二份，請翻開平裝版。',
  },
  views: {
    label: '不同檢視方式',
    headline: '兩個讀書會可能對同一份證據有不同解讀。',
    lead: '維基「全站」顯示共同選用的資料。各社群可自訂編輯檢視方式。提出修改前，先確認目前的檢視方式。',
    facts: [
      { title: '共用條目', body: '目錄將兩個版本連到同一部小說。' },
      { title: '一個讀書會', body: '討論小組可能沿用全站選擇的譯者姓名。' },
      { title: '另一個讀書會', body: '翻譯小組可能偏好另一個有根據的拼法。' },
      { title: '已接受的提案', body: '編輯可先採納證據，再選擇顯示其他值。' },
      { title: '未顯示的欄位', body: '團體可以在自己的檢視畫面隱藏欄位。其他檢視畫面可能仍會顯示。' },
      { title: '新問題', body: '在討論串聊聊第二份翻譯如何改變結局。你也可以撰寫評論說明自己的解讀。' },
    ],
  },
  privacy: {
    label: '私人筆記',
    headline: '自行選擇要分享的發現。',
    facts: [
      { title: '寫下備忘', body: '在「筆記」中儲存私人想法並連結書籍。加上連結後，備忘仍是私人的。' },
      { title: '建立論點', body: '選擇未分享的筆記本。只把備忘中需要的段落插入新筆記。' },
      { title: '比較證據', body: '在「研究」選擇已發布的段落。逐一標為支持、質疑或尚無定論。' },
      { title: '保留出處', body: '需要精確原文時，請引用已儲存的修訂版。即時連結會隨後續修改而更新。' },
      { title: '發布修訂版', body: '檢閱選定的筆記和連結。發布選取內容時，其他私人草稿仍會保密。' },
      { title: '回頭讀一遍', body: '以讀者身分開啟已發布的筆記。循引文查找的人仍須有權查看來源。' },
    ],
  },
  family: { closing: '到維基提出更正。' },
};

export default {
  id: 'trust',
  base: '/engine/trust/',
  name: '來源與審查',
  theme: { module: 'trust' },
  pages: [
    {
      slug: '',
      label: '總覽',
      meta: {
        title: 'REZICS 的來源與審查',
        description: '核對署名依據，向維基提出更正並追蹤審查進度。了解何時該檢舉貼文，以及如何分享選定的筆記。',
      },
    },
  ],
  strings,
} satisfies MiniSite<TrustStrings>;
