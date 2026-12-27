import type { MiniSite } from '../schema';
import type { IndexStrings } from './universal-index';

export default {
  id: 'universal-index',
  base: '/engine/universal-index/',
  name: 'Katalog',
  theme: { module: 'universal-index' },
  pages: [
    {
      slug: '',
      label: 'Übersicht',
      meta: {
        title: 'Der REZICS-Katalog',
        description: 'Folge einem Buch durch Titel, Übersetzungen und Ausgaben. Vergleiche zwei Inhaltsverzeichnisse und zitiere die Stelle aus dem Exemplar in deiner Hand.',
      },
    },
  ],
  strings: {
    hero: {
      eyebrow: 'So funktioniert es',
      headline: 'Finde das Buch hinter einem Titel.',
      lede: 'Ein Freund empfiehlt dir einen Roman unter seinem japanischen Namen. Die Übersetzung steht schon in deinem Regal. Der Katalog verbindet beide.',
      alt: 'Auf einem dunklen Blatt liegen viele Papierquadrate. Bei einem hebt sich eine Ecke.',
    },
    names: {
      label: 'Titel',
      headline: 'Drei Cover, ein Roman.',
      lead: 'Der Titel, an den sich dein Freund erinnert, steht nur auf einem Cover. Beginne damit, prüfe dann den Autor und sieh die Ausgaben durch.',
      names: [
        { name: '00:01', lang: 'zh-Hant', label: 'Titel der taiwanischen Ausgabe' },
        { name: '午前零時の駅', lang: 'ja', label: 'Japanischer Originaltitel' },
        { name: 'The Last Train', lang: 'en', label: 'Englischer Titel' },
      ],
      caption: 'Ein fiktives Beispiel. Ein übereinstimmender Titel allein kann auch zu einem völlig anderen Buch führen.',
    },
    people: {
      label: 'Mitwirkende',
      headline: 'Lies das Kleingedruckte.',
      lead: 'Auf dem Titelblatt stehen drei Namen. Folge der Angabe zu dem Teil des Buchs, der dich neugierig gemacht hat.',
      rows: [
        { title: 'Der Autor', body: 'Öffne den Eintrag des Romanautors und suche das Buch, das vor diesem erschien.' },
        { title: 'Der Übersetzer', body: 'Die englische Ausgabe nennt ein Pseudonym. Der Eintrag kann diese Schreibweise bewahren und auf andere Arbeiten des Übersetzers verweisen.' },
        { title: 'Der Illustrator', body: 'Die Karte auf dem Vorsatzpapier gehört zu diesem Druck. Prüfe, wer sie gezeichnet hat, bevor du sie dem Autor zuschreibst.' },
      ],
      characters: 'Ein Name aus der Geschichte führt woandershin. Öffne beim Buch „Figuren“, um den Bahnhofsvorsteher zu finden.',
    },
    layers: {
      label: 'Bibliothek',
      headline: 'Wähle das Exemplar, das du gelesen hast.',
      lead: 'Eine Rezension des Endes, ein Zitat auf Seite 217 und die Notiz, dass deine Schwester dein Taschenbuch ausgeliehen hat, gehören an unterschiedliche Orte.',
      alt: 'Anthrazitfarbene, graue und grüne Papierblätter überlappen sich. Eine Ecke rollt sich nach oben.',
      items: [
        { title: 'Das Werk', body: 'Öffne den Roman, um Diskussionen über die Geschichte zu verfolgen oder eine Rezension zu schreiben.' },
        { title: 'Die Ausgabe', body: 'Wähle Sprache, Verlag und Format. Diesen Eintrag zitierst du für Seite 217.' },
        { title: 'Dein Exemplar', body: 'Erfasse Taschenbuch und E-Book getrennt in der Bibliothek. Die Angaben zu deinen Exemplaren bleiben privat.' },
      ],
      aside: 'Der Katalog kann ein Kapitel beschreiben, auch wenn REZICS keinen Text anbieten kann. Suche bei der gewünschten Ausgabe einen Leselink.',
    },
    relations: {
      label: 'Verwandte Werke',
      headline: 'Ein anderer Weg zurück zum Bahnhof.',
      lead: 'Stell dir vor, jemand begegnet dem Fahrgast zuerst auf dem Bildschirm. Diese Beispiele zeigen, wohin Verbindungen führen könnten, wenn der Katalog über Bücher hinauswächst.',
      items: [
        { id: 'shinyaku', rel: 'Fortsetzung', name: 'First Light', line: 'Der Fahrgast kehrt im Morgengrauen zurück.', kind: 'books' },
        { id: 'souyaku', rel: 'Vorgeschichte', name: 'Before Midnight', line: 'Die erste Schicht des Bahnhofsvorstehers.', kind: 'books' },
        { id: 'manga', rel: 'Adaption', name: 'Manga', line: 'Ein neuer Zeichner zeigt den Bahnhof von der anderen Seite.', kind: 'manga' },
        { id: 'anime', rel: 'Adaption', name: 'Anime', line: 'Der Ausklang eröffnet die erste Folge.', kind: 'anime' },
        { id: 'railgun', rel: 'Spin-off', name: 'The Ticket Office', line: 'Ein Schalterbeamter hört den Zug, sieht ihn aber nie.', kind: 'manga' },
        { id: 'vn', rel: 'Adaption', name: 'Visual Novel', line: 'Der Spieler kann in den Zug steigen.', kind: 'visual-novels' },
      ],
      note: 'Diese Werke sind fiktiv. Im Mittelpunkt der ersten öffentlichen Version steht das Entdecken von Büchern, Reihen und Ausgaben.',
    },
    values: {
      label: 'Vergleichen',
      headline: 'Suche das Zusatzkapitel.',
      lead: 'Das Taschenbuch endet mit einem Ausklang namens „The Passenger“. Der Online-Fortsetzungsroman endet bei Kapitel zwölf. Öffne beim Werk „Ausgaben“ und vergleiche die Kapitellisten.',
      items: [
        { title: 'Andere Reihenfolge ausprobieren', body: 'Prüfe die „Reihenfolge des Inhaltsverzeichnisses“. Eine Ausgabe könnte den Ausklang als Prolog nutzen.' },
        { title: 'Beide Positionen prüfen', body: 'Ein Kapitel kann in einer Ausgabe zweimal vorkommen. Öffne die Stelle, an die du dich erinnerst.' },
        { title: 'Über die erste Seite hinausblicken', body: 'Lade weitere Kapitel, bevor du annimmst, dass der Ausklang fehlt. Prüfe dann das gedruckte Inhaltsverzeichnis.' },
      ],
    },
    merge: {
      label: 'Zitieren',
      headline: 'Zeig einem Freund, wo er nachsehen kann.',
      lead: 'Wer dasselbe Taschenbuch hat, kann Seite 217 ohne digitale Kopie prüfen. Gib die nötigen Details an.',
      items: [
        { title: 'Ausgabe finden', body: 'Gib unter „Zitieren“ die ISBN ein oder füge den öffentlichen Eintragslink ein. Prüfe Verlag und Datum.' },
        { title: 'Fundstelle hinzufügen', body: 'Trage neben der Ausgabe „The Passenger, S. 217“ ein und füge den Verweis hinzu.' },
        { title: 'Zweite Textstelle hinzufügen', body: 'Nutze „Zitieren“ erneut für die frühere Szene auf demselben Bahnsteig. Gib ihre eigene Seitenzahl an.' },
        { title: 'Liste prüfen', body: 'Gleiche vor dem Export geänderte Einträge mit deinem Buch ab.' },
        { title: 'Ergebnis teilen', body: 'Kopiere einen Kurzbeleg im Text und das zugehörige Literaturverzeichnis. Beide Stellen können auf dieselbe Quelle verweisen.' },
      ],
    },
    closing: 'Sieh, was zwei Ausgaben gemeinsam haben.',
  },
} satisfies MiniSite<IndexStrings>;
