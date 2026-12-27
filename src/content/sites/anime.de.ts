import type { MiniSite } from '../schema';
import type { AnimeStrings } from './anime';

const site: MiniSite<AnimeStrings> = {
  id: 'anime',
  base: '/anime/',
  name: 'Anime',
  theme: { kind: 'anime' },
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: {
        title: 'Anime und die Musik einer Szene',
        description:
          'Verfolge eine Melodie durch eine fiktive Folge. Vergleiche zwei Musikeinsätze, prüfe die Schnittfassung und finde von der Aufnahme zurück zur Szene.',
      },
    },
    {
      slug: 'seasons',
      label: 'Folgen',
      meta: {
        title: 'Finde die richtige Schnittfassung einer Folge',
        description:
          'Ordne die Musikangaben anhand von Staffel, Folgentitel, Special und Schnittfassung ein.',
      },
    },
    {
      slug: 'tracking',
      label: 'Noch mal ansehen',
      meta: {
        title: 'Finde eine Szene in einer anderen Fassung wieder',
        description:
          'Notiere beim Hören Folge und Zeitmarke, damit andere die Szene überprüfen können.',
      },
    },
    {
      slug: 'discussion',
      label: 'Diskussion',
      meta: {
        title: 'Besprich eine Szene, ohne das Ende zu verraten',
        description:
          'Beginne das Gespräch mit Folge und Zeitmarke. Trenne deine Theorie zum Lied von einem Korrekturvorschlag zu den Musikangaben.',
      },
    },
    {
      slug: 'ratings',
      label: 'Rezensionen',
      meta: {
        title: 'Besprich die Folge, die du gesehen hast',
        description:
          'Vergleiche Reaktionen auf eine Szene, eine Synchronfassung und eine ganze Staffel. Prüfe, welche Frage hinter jeder Bewertung steht.',
      },
    },
    {
      slug: 'credits',
      label: 'Mitwirkende',
      meta: {
        title: 'Finde über den Abspann zur Aufnahme',
        description:
          'Unterscheide Aufnahme und Komposition anhand der angegebenen Rolle, der Mitwirkenden und der Folgenfassung.',
      },
    },
    {
      slug: 'adaptations',
      label: 'Adaptionen',
      meta: {
        title: 'Finde die Vorlage eines Anime',
        description:
          'Sieh nach, welchen Roman oder Manga der Abspann nennt. Finde dann heraus, was die Adaption verschoben oder ausgelassen hat.',
      },
    },
  ],
  strings: {
    common: {
      onward: 'Weiterlesen',
      example: 'Ein Beispiel aus der fiktiven Serie The Tide Ledger.',
    },
    landing: {
      closing: {
        headline: 'Beginne mit einer Szene, an die du dich erinnerst.',
        body: 'Das Handbuch verfolgt einen Musikeinsatz von der Folge bis zur Aufnahme, auch wenn kein Video verfügbar ist.',
      },
      hero: {
        headline: 'Das Lied erklingt zweimal.',
        lede: 'Ist es dieselbe Aufnahme? Verfolge zwei Szenen aus einem fiktiven Anime im REZICS-Katalog, der noch in Entwicklung ist.',
        photo: {
          src: 'hero',
          alt: 'Ein langer rosafarbener Papierstreifen ist zu zwölf Flächen gefaltet und steht auf warmweißem Papier. Am Ende liegen ein kohlschwarzes und ein grauviolettes Blatt.',
        },
      },
      pages: {
        eyebrow: 'Serie erkunden',
        headline: 'Sieh dir die Folge genauer an.',
        lines: [
          { slug: 'seasons', line: 'Bestimme die Fassung, die du gesehen hast' },
          { slug: 'tracking', line: 'Zurück zur Überfahrt' },
          { slug: 'discussion', line: 'Frag nach einer Szene, ohne das Ende zu verraten' },
          { slug: 'ratings', line: 'Besprich die Synchronfassung oder die ganze Staffel' },
          { slug: 'credits', line: 'Folge dem Namen des Interpreten' },
          { slug: 'adaptations', line: 'Finde das Kapitel, das die Verfilmung übersprungen hat' },
        ],
      },
      schedule: {
        eyebrow: 'Folgenführer',
        headline: 'Ein Special kann die Nummerierung verschieben.',
        body: 'Ein Freund erinnert sich an Folge acht. Bei dir ist es Folge neun. Vergleicht erst Titel und Fassung, dann die Zeitmarken.',
        link: 'Folge bestimmen',
        photo: {
          src: 'weeks',
          alt: 'Schmale rosafarbene Papierstreifen liegen in vier Reihen wie ein Wochenplan. Einer ist grauviolett, eine Stelle bleibt frei.',
        },
      },
      next: { text: 'Beginne beim nächsten Mal mit der Aufnahme.', muted: 'Sie kann andere beim Hören zurück zum Hafen führen.' },
      spoilers: {
        eyebrow: 'Diskussion',
        headline: 'Frag nach dem Lied, ohne die Szene zu verraten.',
        body: 'Teile Folge, Fassung und Zeitmarke. So lässt sich prüfen, wer spielt, ohne zu erfahren, wer den Brief öffnet.',
        link: 'Szenennotiz schreiben',
        photo: {
          src: 'covered',
          alt: 'Ein rosafarbener Papierstreifen ist in mehrere Flächen gefaltet. Der hintere Abschnitt wird von einem kohlschwarzen Blatt mit leicht angehobener Ecke verdeckt.',
        },
      },
      parts: {
        eyebrow: 'Belege',
        headline: 'Checkliste für eine Szenennotiz.',
        lead: 'Auch ohne Video kann ein genauer Verweis anderen helfen, die Musik zu erkennen.',
        notes: {
          identity: 'Prüfe den Folgentitel und die Fassung, die du gesehen hast.',
          schedule: 'Notiere, wann das Lied in dieser Fassung beginnt.',
          credits: 'Unterscheide Komponist, Interpret und Aufnahme.',
          relations: 'Suche das Album und die genaue Titelnummer.',
          progress: 'Halte für das nächste Ansehen fest, was du gehört hast.',
          ratings: 'Nenne in einer Rezension der Synchronfassung Sprache und Version.',
          discussion: 'Frag nach dem Musikeinsatz, ohne das Ende zu verraten.',
          wiki: 'Belege deinen Änderungsvorschlag mit dem Begleitheft oder dem Abspann.',
        },
      },
      neighbours: {
        eyebrow: 'Über die Folge hinaus',
        headline: 'Das Boot taucht wieder auf.',
        lead: 'Im Buch erscheint der Brief an einer anderen Stelle. Im Spiel kannst du ihn verschlossen lassen.',
        tiles: [
          { to: 'books', label: 'Fortsetzungsroman und Taschenbuch vergleichen' },
          { to: 'manga', label: 'Das ausgelassene Kapitel lesen' },
          { to: 'visual-novels', label: 'Eine übersetzte Route prüfen' },
          { to: 'games', label: 'Spielausgaben vergleichen' },
        ],
      },
    },
    seasons: {
      closing: {
        headline: 'Finde die Musik in deiner Fassung.',
        body: 'Wähle im Handbuchbeispiel für deine Fassung unter „Werke und Teile“ den Eintrag „Verwendete Musik“.',
      },
      head: {
        headline: 'Die Folgennummer kann sich ändern.',
        lede: 'In einer Ausgabe von The Tide Ledger liegt ein Special zwischen zwei Folgen. In einer anderen steht es am Schluss. Beginne mit dem Titel.',
      },
      marks: {
        eyebrow: 'Die Folge',
        headline: 'Suche „Crossing“ in deiner Ausgabe.',
        rows: [
          { title: 'Serie', body: 'Prüfe Serie und Jahr. Eine Neuverfilmung kann denselben Titel tragen.' },
          { title: 'Staffel', body: 'Beginne mit der Staffel, die im Hafen spielt.' },
          { title: 'Folge', body: 'Suche nach „Crossing“ und der Szene, in der ein Boot ablegt.' },
          { title: 'Special', body: 'Prüfe, ob der Vertrieb das Special als reguläre Folge gezählt hat.' },
          { title: 'Schnittfassung', body: 'Nimm für die Zeitangabe die Fassung, die du tatsächlich gesehen hast.' },
        ],
      },
      zones: {
        eyebrow: 'Verschiedene Schnittfassungen',
        headline: 'Die Schnittfassung bestimmt die Zeitmarke.',
        body: [
          'Eine Fassung beginnt am belebten Kai, eine andere mit einem Rückblick. Dieselbe Zeitmarke kann zu einer anderen Szene führen.',
          'Wer die längere Fassung sieht, findet die Szene leichter, wenn du neben der Zeitmarke auch die Hafenglocken erwähnst.',
        ],
        photo: {
          src: 'weeks',
          alt: 'Schmale rosafarbene Papierstreifen liegen in vier Reihen wie ein Wochenplan. Einer ist grauviolett, eine Stelle bleibt frei.',
        },
      },
      known: {
        eyebrow: 'Die Quelle',
        headline: 'Prüfe, was der Abspann nennt.',
        rows: [
          {
            title: 'Verwendete Musik',
            body: 'Sieh bei der Folge oder Szene unter „Werke und Teile“ nach.',
          },
          {
            title: 'Quellenangaben',
            body: 'Gleiche Zeitmarke und Fassung mit der Quelle für die Musikangabe ab.',
          },
          {
            title: 'Interpretation',
            body: 'Dieselbe Melodie kann in zwei verschiedenen Aufnahmen wiederkehren. Suche nach einer bestimmten Einspielung.',
          },
        ],
      },
      years: {
        eyebrow: 'Eine offene Frage',
        headline: 'Die Folge steht fest. Wer spielt, bleibt vielleicht ein Rätsel.',
        lead: 'Nennt der Abspann nur die Komposition, lass offen, wer spielt. Vielleicht hat jemand das Begleitheft zum Soundtrack.',
      },
      next: 'Halte fest, wie du die Szene wiederfindest.',
    },
    tracking: {
      closing: {
        headline: 'Wirf einen zweiten Blick auf den Abspann.',
        body: 'Das Handbuch zeigt, wie ein genauer Szenenverweis hilft, eine Einspielung zu bestimmen.',
      },
      head: {
        headline: 'Mach dir eine Notiz fürs nächste Mal.',
        lede: '„Nach acht Minuten“ hilft dir nur bei derselben Folge und Fassung. Notiere ein paar Anhaltspunkte, um die Szene wiederzufinden.',
      },
      statuses: {
        eyebrow: 'Hörnotiz',
        headline: 'Notiere genug, um die Stelle wiederzufinden.',
        lead: 'So könnte eine private Notiz fürs nächste Mal aussehen.',
        rows: [
          { title: 'Folge', body: 'Staffel eins, „Crossing“.' },
          { title: 'Version', body: 'Die Sendefassung ohne Rückblick.' },
          { title: 'Zeit', body: '02:14, als das Boot ablegt.' },
          { title: 'Klang', body: 'Klavier über Hafenglocken. Die Musik setzt am anderen Ufer wieder ein.' },
          { title: 'Frage', body: 'Ist beim zweiten Einsatz die Albumaufnahme des Trios zu hören?' },
        ],
      },
      seasons: {
        eyebrow: 'Reihenfolge der Folgen',
        headline: 'Die Reihenfolge hängt von der Ausgabe ab.',
        tiles: [
          { title: 'Ausstrahlung', body: '„Crossing“ ist Folge acht.' },
          { title: 'Sammelbox', body: 'Das Special kommt zuerst. Schau unter Folge neun nach.' },
          { title: 'Special', body: 'Eine eigene Geschichte am Hafen.' },
        ],
      },
      rewatch: {
        eyebrow: 'Schnittfassungen vergleichen',
        headline: 'Achte wieder auf die Glocken.',
        lead: 'Suche in der längeren Fassung den Moment, in dem das Boot ablegt. Notiere die neue Zeit separat, damit ihr beide den Fund prüfen könnt.',
      },
      lists: {
        text: 'Eine persönliche Notiz hilft dir, die Stelle wiederzufinden.',
        muted: 'Ein Szenenverweis hilft anderen beim Zuhören.',
      },
      next: 'Gib deine Hinweise an andere weiter.',
    },
    discussion: {
      closing: {
        headline: 'Zeig anderen, wie sie deinen Fund prüfen können.',
        body: 'In einem Beitrag kannst du auf die Folge verweisen und andere um eine Antwort bitten.',
      },
      head: {
        headline: 'Frag nach dem Klavier.',
        lede: '„Welche Aufnahme läuft, als das Boot ablegt?“ So können andere die Szene prüfen, ohne zu erfahren, wie die Reise endet.',
      },
      spoiler: {
        eyebrow: 'Spoiler',
        headline: 'Verrate das Ende nicht im Titel.',
        body: 'Nenne die letzte Folge, die dein Beitrag behandelt. Warne vor späteren Ereignissen, besonders beim Vergleich mit dem Buch.',
        photo: {
          src: 'covered',
          alt: 'Ein rosafarbener Papierstreifen ist in mehrere Flächen gefaltet. Der hintere Abschnitt wird von einem kohlschwarzen Blatt mit leicht angehobener Ecke verdeckt.',
        },
      },
      position: {
        eyebrow: 'Ein Szenenverweis',
        headline: 'Mach es anderen leicht, zu antworten.',
        rows: [
          { title: 'Titel und Schnittfassung', body: 'Nenne Staffel, Folgentitel und die Fassung, die du gesehen hast.' },
          { title: 'Zeit und Handlung', body: 'Bei 02:14 legt das Boot vom Kai ab. Eine kurze Beschreibung hilft allen, die eine andere Fassung sehen.' },
          { title: 'Belege', body: 'Verweise auf Abspann oder Begleitheft. Sag, welche Details du noch prüfen möchtest.' },
        ],
      },
      conversations: {
        eyebrow: 'Drei Gespräche',
        headline: 'Wähle den passenden Ort für deine Frage.',
        lead: 'Dieselbe Szene kann drei verschiedene Reaktionen auslösen.',
        rows: [
          { title: 'Diskussion', body: 'Frag, warum die Melodie wiederkehrt, als sich das Boot dem Land nähert.' },
          { title: 'Rezension', body: 'Beschreibe, wie die Stille vor dem Musikeinsatz die Szene für dich verändert hat.' },
          { title: 'Wiki-Korrektur', body: 'Nennt das Begleitheft einen anderen Interpreten, gib die Seite in deinem Vorschlag an.' },
        ],
      },
      spaces: {
        eyebrow: 'Ein Animeclub',
        headline: 'Gib der Gruppe einen Ort zum Austausch.',
        lead: 'Vielleicht möchte die Gruppe einen öffentlichen Folgenführer und eine eigene Diskussion für Mitglieder.',
        tiles: [
          { title: 'Community', body: 'Organisiere Gespräche und Regeln für den Club.' },
          { title: 'Zone', body: 'Veröffentliche eine Einführung und die Reihenfolge der Folgen.' },
        ],
      },
      unseen: { text: 'Teile den Moment.', muted: 'Lass andere selbst entdecken, was folgt.' },
      next: 'Erkläre, warum dir diese Folge im Gedächtnis geblieben ist.',
    },
    ratings: {
      closing: {
        headline: 'Schreib über die Szene, wie du sie erlebt hast.',
        body: 'Erfahre, wie Rezensionen und Bewertungen in REZICS funktionieren.',
      },
      head: {
        headline: 'Staffel und Szene verdienen eigene Rezensionen.',
        lede: 'Jemand kann eine Darbietung lieben und das Ende enttäuschend finden. Prüfe vor dem Vergleich, was die einzelnen Personen bewertet haben.',
      },
      anatomy: {
        eyebrow: 'Ein Beispiel aus dem Club',
        headline: 'Die Szene, die den Club spaltete.',
        rows: [
          { title: 'Frage', body: 'Wie gut wirkt die Musik in „Crossing“?' },
          { title: 'Skala', body: 'Der Club nutzt eine Skala von eins bis fünf.' },
          { title: 'Publikum', body: 'So urteilt ein Club nach dem Ansehen der Sendefassung.' },
          { title: 'Reaktionen', body: 'Einige Mitglieder liebten das wiederkehrende Thema. Andere vermissten die Stille des Buchs.' },
          { title: 'Kontext', body: 'Eine Bewertung der ganzen Serie würde eine umfassendere Frage beantworten.' },
        ],
      },
      episodes: {
        text: 'Dieselbe Szene',
        muted: 'kann in einer Synchronfassung anders klingen.',
        note: 'Nenne bei der Besprechung einer Darbietung die Tonspur und die Fassung.',
      },
      targets: {
        eyebrow: 'Schwerpunkt der Rezension',
        headline: 'Sag deinen Lesern, was du gesehen hast.',
        lead: 'Ein Detail aus der richtigen Fassung kann anderen bei der Auswahl helfen.',
        rows: [
          { title: 'Geschichte', body: 'Der Brief kommt früher als im Buch.' },
          { title: 'Musik', body: 'Am anderen Ufer kehrt eine einzelne Klavierstimme wieder.' },
          { title: 'Übersetzung', body: 'Die Untertitel verbergen einen Hinweis, den das Original preisgibt.' },
          { title: 'Folge', body: 'Die Überfahrt füllt eine Folge.' },
          { title: 'Besetzung', body: 'In der Synchronfassung hat der Kapitän eine andere Stimme.' },
        ],
      },
      lists: {
        eyebrow: 'Sammlungen',
        headline: 'Empfiehl einen Einstieg.',
        lead: 'Stell eine kurze Auswahl zusammen, die zu deiner Empfehlung passt. Nenne auch die gewählte Fassung.',
        tiles: ['Zum ersten Ansehen', 'Klavierszenen', 'Interviews mit der Besetzung', 'Buch und Verfilmung'],
      },
      next: 'Prüfe, wer mitgewirkt hat.',
    },
    credits: {
      closing: {
        headline: 'Finde über die Aufnahme zum Album.',
        body: 'Das Soundtrack-Beispiel im Handbuch zeigt, wie du die Titelnummer deiner Ausgabe prüfst.',
      },
      head: {
        headline: 'Eine Melodie kann mehrere Interpreten haben.',
        lede: 'Der Komponist schrieb „Low Tide“. Das Quay Trio spielte es ein. Welche Aufnahme kam beim Schnitt von „Crossing“ zum Einsatz?',
      },
      record: {
        eyebrow: 'Abspann',
        headline: 'Lies die Rolle neben jedem Namen.',
        rows: [
          { title: 'Komposition', body: 'Verschiedene Darbietungen können dieselbe Musik verwenden.' },
          { title: 'Aufnahme', body: 'Eine konkrete Aufnahme gibt an, welche Einspielung in der Folge zu hören ist.' },
          { title: 'Interpret', body: 'Prüfe, welche Musiker bei der Aufnahme genannt sind.' },
          { title: 'Veröffentlichung', body: 'Verfolge die Einspielung bis zum Album. Dieselbe Aufnahme kann zweimal in der Titelliste stehen.' },
          { title: 'Belege', body: 'Vergleiche den Abspann der Folge mit dem Begleitheft deiner Albumausgabe.' },
        ],
      },
      voice: {
        eyebrow: 'Besetzung',
        headline: 'Der Kapitän hat eine andere Stimme.',
        body: 'Beginne bei einer gesprochenen Zeile mit der Rolle der Figur in dieser Folge. Prüfe die Sprache der Tonspur, bevor du dem Sprecher zu einem anderen Werk folgst.',
        photo: {
          src: 'threads',
          alt: 'Ein rosafarbenes Blatt hat eine Reihe kleiner Löcher am Rand. Drei Baumwollfäden führen daraus zu kleinen blauen, grauvioletten und rosafarbenen Papierstücken.',
        },
      },
      studio: {
        eyebrow: 'Eine weitere Quelle',
        headline: 'Gleiche die Angaben mit deinem Album ab.',
        lead: 'Prüfe Label, Katalognummer, Datum und Format. Bei einer Neuauflage kann die Aufnahme eine andere Titelnummer haben.',
      },
      next: 'Finde über die Quellenangabe zur gedruckten Vorlage.',
    },
    adaptations: {
      closing: {
        headline: 'Geh zurück zum Werk, das der Abspann nennt.',
        body: 'Der Katalogführer zeigt, wie du einer Beziehung in beide Richtungen folgst.',
      },
      head: {
        headline: 'Finde das Buch hinter der Folge.',
        lede: 'Roman, Manga und Anime können dieselbe Geschichte erzählen. Prüfe, welches Werk der Abspann tatsächlich nennt.',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        headline: 'Der Brief kommt an einem anderen Tag an.',
        body: 'Dieser fiktive Anime basiert auf einem Roman. Die Manga-Adaption widmet dem Maler ein zusätzliches Kapitel. Dieselbe Szene kann in jedem Werk an einer anderen Stelle stehen.',
        photo: {
          src: 'sources',
          alt: 'Ein dunkelgrünes Hochformatblatt, ein kleineres kohlschwarzes Blatt und ein rosafarbenes Querformatblatt liegen versetzt übereinander. Daneben liegt ein kleines blaues Blatt.',
        },
      },
      family: {
        eyebrow: 'Verwandte Werke',
        headline: 'Am Hafen verzweigt sich die Geschichte.',
        lead: 'Ein ähnlicher Titel ist ein Hinweis. Den Beleg liefert die Quellenangabe.',
        tiles: [
          { kind: 'books', relation: 'Originalgeschichte', name: 'Roman' },
          { kind: 'manga', relation: 'Nach dem Roman', name: 'Manga' },
          { kind: 'anime', relation: 'Nach dem Roman', name: 'Staffel eins' },
          { kind: 'anime', relation: 'Nach Staffel eins', name: 'Staffel zwei' },
          { kind: 'books', relation: 'Über den Maler', name: 'Nebengeschichte' },
          { kind: 'games', relation: 'Nach dem Anime', name: 'Adventure' },
          { kind: 'visual-novels', relation: 'Nach dem Roman', name: 'Visual Novel' },
          { kind: null, relation: 'Vorlage unbekannt', name: 'Hörspiel' },
        ],
      },
      scoped: {
        eyebrow: 'Szenen vergleichen',
        headline: 'Auch nach dem Finale kann ein Kapitel ungelesen bleiben.',
        lead: 'Merk dir das Manga-Kapitel über den Maler. Wenn du direkt zum nächsten Ereignis springst, entgeht dir der Grund für die Reise.',
      },
      relations: {
        eyebrow: 'Beziehung',
        headline: 'Lies die Verknüpfung in beide Richtungen.',
        lead: 'Gehe vom Roman aus, um Adaptionen zu finden. Beginne bei der Folge, um ihre Vorlage zu prüfen.',
        rows: [
          { title: 'Adaption', body: 'Die Serie basiert auf dem Roman.' },
          { title: 'Fortsetzung', body: 'Die zweite Staffel setzt die erste fort.' },
          { title: 'Reihe', body: 'Die Hafengeschichten haben eine gemeinsame Reihenfolge.' },
          { title: 'Remake', body: 'Eine Neuverfilmung erzählt die Reise neu.' },
          { title: 'Ableger', body: 'Eine Nebenfigur übernimmt die Hauptrolle.' },
        ],
      },
      orders: {
        text: 'Die Veröffentlichungsreihenfolge zeigt, wann etwas erschien.',
        muted: 'Ein Leseführer zeigt dir, wo du anfangen kannst.',
        note: 'Erkläre dem Club, warum du die Geschichte des Malers als Einstieg empfiehlst.',
      },
      next: 'Wähle deinen Weg durch den Manga.',
    },
  },
};

export default site;
