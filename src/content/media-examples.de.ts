import type { PartId } from './schema';

// Fictional examples shared by the episode and reading guides to The Tide Ledger.
export const cues = {
  action: 'Beide Musikeinsätze verfolgen',
  title: 'Zwei Szenen, eine Melodie.',
  episode: 'The Tide Ledger · Folge 8',
  intro: 'Vergleiche die Angaben zu „Low Tide“ am Anfang und Ende der Überfahrt.',
  scenes: [
    {
      time: '02:14', title: 'Das Boot legt ab',
      sound: 'Über den Hafenglocken erklingt ein Klavier.',
      credit: 'Nur Komposition',
      evidence: 'Die Musikliste nennt das Stück. Wer spielt, ist noch unbekannt.',
    },
    {
      time: '18:32', title: 'Das Boot kommt an',
      sound: 'Am anderen Ufer erklingt dieselbe Melodie.',
      credit: 'Aufnahme bestimmt',
      evidence: 'Der Abspann nennt das Quay Trio. Laut Albumheft ist ihre Einspielung Titel vier.',
    },
  ],
  conclusion: 'Eine Aufnahme ist bestätigt. Eine Quelle zur ersten Darbietung könnte helfen, auch die andere zu bestimmen.',
  link: 'Mitwirkende prüfen',
};

export const readingRoutes = {
  series: 'The Tide Ledger · Band 3',
  title: 'Wähle ein Kapitel nach Folge acht.',
  intro: 'Das Finale erreicht Kapitel 12 und kehrt für die letzte Szene zu Kapitel 10 zurück. Welchen Teil möchtest du zuerst lesen?',
  choices: [
    { chapter: 11, label: 'Die fehlende Geschichte lesen', note: 'Beginne in Kapitel 11 mit der Reise des Malers ins Landesinnere. Du kannst die bekannte Ankunft in Kapitel 12 überspringen und bei 13 weiterlesen.' },
    { chapter: 13, label: 'Nach dem Finale weiterlesen', note: 'Beginne bei Kapitel 13. Das Boot ist angekommen und der Leuchtturm ist der erste Ort, den die Staffel nie besucht.' },
  ],
  start: 'Hier beginnen',
  link: 'Szenen vergleichen',
};

export const bookNotes: Partial<Record<PartId, string>> = {
  identity: 'Schlage einen übersetzten Titel nach und prüfe den ursprünglichen Autor, bevor du das Werk speicherst.',
  editions: 'Vergleiche die Inhaltsverzeichnisse von Fortsetzungsroman und Taschenbuch. Ein Kapitel kann wandern oder zweimal erscheinen.',
  credits: 'Sieh nach, wer diese Ausgabe übersetzt hat, und finde weitere Bücher derselben Person.',
  relations: 'Verfolge eine Adaption bis zu dem Band, auf dem sie beruht.',
  progress: 'Merk dir deine Lesestelle in deinem Exemplar. Öffnet ein Freund dieselbe Ausgabe, sieht er seinen eigenen Fortschritt.',
  ratings: 'Prüfe, ob eine Rezension die Geschichte oder den Wortlaut einer Übersetzung bespricht.',
  wiki: 'Zitiere bei einem Korrekturvorschlag die Seite deines eigenen Exemplars.',
  lists: 'Plane die Lektüre im Club, indem du das Buch zweimal hinzufügst und für jede Woche eine andere Stelle festlegst, bis zu der ihr lest.',
};
