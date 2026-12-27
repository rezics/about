import type { PartId } from './schema';

// Fictional examples shared by the episode and reading guides to The Tide Ledger.
export const cues = {
  action: '2つの場面の音楽をたどる',
  title: '2つの場面、ひとつの旋律。',
  episode: 'The Tide Ledger · 第8話',
  intro: '船旅の始めと終わりに流れる「Low Tide」のクレジットを比べます。',
  scenes: [
    {
      time: '02:14', title: '船が出る',
      sound: '港の鐘にピアノの音が重なります。',
      credit: '楽曲のみ',
      evidence: '使用楽曲一覧に曲名があります。演奏者はまだ不明です。',
    },
    {
      time: '18:32', title: '船が着く',
      sound: '対岸で同じ旋律が流れます。',
      credit: '録音を特定',
      evidence: 'エンドクレジットには Quay Trio の名前があります。アルバムのブックレットによると、そのテイクは4曲目です。',
    },
  ],
  conclusion: 'ひとつの録音は確認できました。最初の演奏の出典を知る人がいれば、もう一方も特定できるかもしれません。',
  link: 'クレジットを確認する',
};

export const readingRoutes = {
  series: 'The Tide Ledger · 第3巻',
  title: 'アニメ第8話の後に読む話を選びましょう。',
  intro: '最終話では漫画の第12話まで進み、最後の場面で第10話に戻ります。どこから読みたいですか？',
  choices: [
    { chapter: 11, label: '省かれた物語を読む', note: '画家が内陸を旅する第11話から読みます。見覚えのある第12話の上陸場面は飛ばして第13話から続きを読めます。' },
    { chapter: 13, label: '最終話の先へ進む', note: '第13話から読みます。船は到着し、シーズンで描かれなかった最初の場所、灯台が登場します。' },
  ],
  start: 'ここから始める',
  link: '場面を比べる',
};

export const bookNotes: Partial<Record<PartId, string>> = {
  identity: '翻訳タイトルを調べ、原作者を確認してから作品を保存します。',
  editions: '連載版とペーパーバック版の目次を比べます。章が移ったり2度登場したりすることがあります。',
  credits: 'この版の翻訳者を確認し、ほかに手がけた本を探します。',
  relations: '翻案作品から元になった巻をたどります。',
  progress: '読んでいる本の位置を保存します。同じ版を開いた友人にはその人自身の進捗が表示されます。',
  ratings: 'レビューが物語を論じているか、特定の翻訳の言い回しを論じているか確認します。',
  wiki: '修正を提案するときは手元の本のページを示します。',
  lists: '同じ本を2回追加し、週ごとに区切りを変えて読書会を計画します。',
};
