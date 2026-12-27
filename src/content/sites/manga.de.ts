import type { MiniSite } from '../schema';
import type { MangaStrings } from './manga';

export default {
  id: 'manga',
  base: '/manga/',
  name: 'Manga',
  theme: { kind: 'manga' },
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: {
        title: 'Manga nach dem Staffelfinale',
        description:
          'Wähle deinen Leseeinstieg, wenn eine Anime-Adaption ein Manga-Kapitel auslässt und ein anderes verschiebt.',
      },
    },
    {
      slug: 'series',
      label: 'Ausgaben',
      meta: {
        title: 'Ein Manga-Kapitel bis in den Druck verfolgen',
        description:
          'Vergleiche Magazinfolge, Sammelband und Übersetzung anhand der Mitwirkenden und des Inhalts.',
      },
    },
    {
      slug: 'progress',
      label: 'Fortschritt',
      meta: {
        title: 'Deine Lesestelle in einer anderen Manga-Ausgabe finden',
        description:
          'Wechsle vom Magazin zum Sammelband, indem du Geschichte, Kapitel und das zuletzt gelesene Panel abgleichst.',
      },
    },
    {
      slug: 'creators',
      label: 'Autoren',
      meta: {
        title: 'Den Zeichner einer Manga-Seite finden',
        description:
          'Unterscheide die Angaben zu Geschichte, Zeichnung, Cover und Übersetzung. Folge dem Künstler durch Bücher und Spiele.',
      },
    },
    {
      slug: 'adaptations',
      label: 'Adaptionen',
      meta: {
        title: 'Das Finale mit dem Manga vergleichen',
        description:
          'Ordne Szenen Kapiteln zu und sieh, wie eine verschobene Szene in einer Folge die empfohlene Lesereihenfolge verändert.',
      },
    },
    {
      slug: 'community',
      label: 'Diskussion',
      meta: {
        title: 'Eine Seite mit einer Lesegruppe besprechen',
        description:
          'Nenne in der Diskussion Ausgabe und letztes besprochenes Kapitel, damit Freunde mitreden können, ohne eine spätere Wendung zu erfahren.',
      },
    },
    {
      slug: 'publish',
      label: 'Leselisten',
      meta: {
        title: 'Eine Lesereihenfolge nach dem Anime teilen',
        description:
          'Erkläre deinen Weg durch den Manga und prüfe dann, was ein Gast in einer geteilten Sammlung sehen kann.',
      },
    },
  ],
  strings: {
    action: 'Leseweg wählen',
    landing: {
      hero: {
        headline: 'Lies nach dem Finale weiter.',
        lede: 'Der Anime hat ein Kapitel verschoben und ein anderes ausgelassen. Probiere in diesem fiktiven REZICS-Beispiel zwei Einstiege in den Manga aus.',
        picture: {
          name: 'hero',
          alt: 'Ein fast schwarzer Papierbogen ist wie eine Manga-Seite mit Fenstern in verschiedenen Größen ausgeschnitten. Unter einem Fenster scheint rosafarbenes Papier hervor.',
        },
      },
      parts: {
        eyebrow: 'Lesenotizen',
        heading: 'Prüfe den Band in deinem Regal.',
        notes: {
          identity: 'Ein Manga und seine Romanvorlage können denselben Titel tragen. Vergleiche die genannten Künstler.',
          editions: 'Ein Sammelband kann zwischen bekannten Kapiteln eine Kurzgeschichte ergänzen.',
          credits: 'Die Übersetzerangabe hilft, das Exemplar deines Freundes zu bestimmen.',
          relations: 'Der Anime kann neben dem Manga auch auf dem ursprünglichen Roman basieren.',
          progress: 'Notiere das letzte Panel, das du in deiner Ausgabe gelesen hast.',
          ratings: 'Eine Rezension der Übersetzung hilft am meisten, wenn sie die Ausgabe nennt.',
          discussion: 'Nenne das letzte Kapitel, das deine Diskussion behandelt.',
          offers: 'Prüfe die Ausgabe, bevor du dich auf die Bandnummer einer Buchhandlung verlässt.',
        },
      },
      pages: {
        eyebrow: 'Der Leseführer',
        heading: 'Vom Buchrücken bis zum letzten Panel.',
        tiles: [
          { slug: 'series', chapter: 'Kapitel 1', line: 'Magazin und Sammelband vergleichen' },
          { slug: 'progress', chapter: 'Kapitel 2', line: 'Deine Lesestelle in einer Übersetzung finden' },
          { slug: 'creators', chapter: 'Kapitel 3', line: 'Der Angabe zum Zeichner folgen' },
          { slug: 'adaptations', chapter: 'Kapitel 4', line: 'Eine Szene einem Kapitel zuordnen' },
          { slug: 'community', chapter: 'Kapitel 5', line: 'Die gelesene Seite besprechen' },
          { slug: 'publish', chapter: 'Kapitel 6', line: 'Deine Lesereihenfolge teilen' },
        ],
      },
      statement: {
        text: 'Das Finale endet am Hafen.',
        muted: 'Das verpasste Kapitel beginnt im Landesinneren.',
      },
      neighbours: {
        eyebrow: 'Weitere Adaptionen',
        heading: 'Der Brief nimmt einen anderen Weg.',
        lead: 'Sieh, wie ein Kapitel, ein Musikeinsatz oder eine Spielentscheidung verändern kann, was das Publikum weiß.',
        tiles: [
          { kind: 'books', line: 'Reihenfolge im Druck prüfen' },
          { kind: 'anime', line: 'Mehr über die Hafenszene erfahren' },
          { kind: 'games', line: 'Ausgabe mit Zusatzkapitel finden' },
          { kind: 'visual-novels', line: 'Sprache einer Route prüfen' },
        ],
      },
      closing: {
        statement: 'Öffne die Anleitung zum Ausgabenvergleich.',
        nextLabel: 'Nächstes Kapitel, Kapitel 1',
        nextName: 'Ausgaben',
      },
    },
    series: {
      intro: {
        eyebrow: 'Kapitel 1  Ausgaben',
        headline: 'Ein Kapitel kann in einen anderen Band wandern.',
        lede: 'Beginne mit einer Szene, an die du dich erinnerst. Im Magazin, Sammelband und in der Übersetzung kann sie an verschiedenen Stellen stehen.',
      },
      levels: {
        eyebrow: 'Das Bücherregal',
        heading: 'Sieh in den Band hinein.',
        lead: 'Das Cover verrät dir vielleicht die Reihe. Das Inhaltsverzeichnis zeigt, wo du den Brief findest.',
        picture: {
          name: 'series',
          alt: 'Mehr als zehn dünne, fast schwarze Hefte liegen ordentlich aufeinander. Die oberen Hefte sind mit einem dunkelgrünen Papierstreifen gebündelt.',
        },
        items: [
          { title: 'Reihe', body: 'Finde die Reihe mit der Hafengeschichte.' },
          {
            title: 'Einzelband',
            body: 'Prüfe Kapitelüberschriften und Bonusmaterial.',
          },
          {
            title: 'Kapitel',
            body: 'Suche den Szenentitel. Eine Nummer allein kann in einer anderen Ausgabe auf ein anderes Kapitel verweisen.',
          },
          { title: 'Gesamtausgabe', body: 'Mehrere Bände können zusammengebunden sein. Prüfe, ob die Nummerierung neu beginnt.' },
          {
            title: 'Übersetzung',
            body: 'Suche die Angaben zum Übersetzer und zur Ausgangsausgabe.',
          },
        ],
      },
      catalogue: {
        eyebrow: 'Exemplare vergleichen',
        heading: 'Lies neben dem Buchrücken auch das Impressum.',
        items: [
          { title: 'Art', body: 'Ist es ein Magazinheft, ein Taschenbuch oder ein Sammelband?' },
          { title: 'Erscheinungsjahr', body: 'Nutze beim Prüfen eines Nachdrucks das Jahr dieser Ausgabe.' },
          { title: 'Bandnummer', body: 'Suche nach einer Teilnummer oder einer neuen Reihe, die bei eins beginnt.' },
          { title: 'Inhalt', body: 'Prüfe, wo die Bonusseiten stehen.' },
        ],
        footnotes: [
          'Halte zu jedem geteilten Detail die Quelle fest.',
          'Fehlt das Heft, nenne den Sammelband, den du geprüft hast.',
        ],
      },
      names: {
        eyebrow: 'Titel',
        heading: 'Eine vertraute Szene unter neuem Namen.',
        body: [
          'In einer Übersetzung wird aus „The Crossing“ der Titel „The Far Shore“. Vergleiche das erste Panel und die Stelle, an der das Boot anlegt.',
          'Stimmen die Szenen überein, nenne in deiner Empfehlung beide Titel. So können Leser beide Ausgaben nutzen.',
        ],
        items: [
          { title: 'ISBN', body: 'Suche eine Ausgabe anhand der aufgedruckten Nummer.' },
          { title: 'Titelsprache', body: 'Prüfe die Sprache im Buch. Ein übersetzter Titel ist nur ein Hinweis.' },
        ],
      },
      closing: {
        statement: 'Entnimm die Reihenfolge dem Inhalt.',
        nextLabel: 'Nächstes Kapitel, Kapitel 2',
        nextName: 'Fortschritt',
      },
    },
    progress: {
      intro: {
        eyebrow: 'Kapitel 2: Fortschritt',
        headline: 'Beginne mit dem letzten Panel, an das du dich erinnerst.',
        lede: 'Dein Magazin endet am Hafen. Ein geliehener Sammelband beginnt mit demselben Boot, doch die Kapitelnummern haben sich geändert.',
      },
      language: {
        eyebrow: 'Eine neue Übersetzung',
        heading: 'Gleiche die Szene ab, bevor du umblätterst.',
        lead: 'In The Tide Ledger ist der Hinweis ein versiegelter Umschlag im letzten Panel. Finde ihn in der neuen Ausgabe und suche dann die nächste Überschrift. Vielleicht kommt zuerst ein Bonuskapitel.',
        picture: {
          name: 'progress',
          alt: 'Ein langer, fast schwarzer Papierstreifen ist in Abschnitte gefaltet. Am rechten Ende sind mehrere Abschnitte flach aufeinandergelegt und mit einem kleinen rosafarbenen Papierstück markiert.',
        },
      },
      caught: {
        eyebrow: 'Leseverlauf',
        heading: 'Entscheide, was du noch lesen möchtest.',
        items: [
          { title: 'Auf dem Stand der Übersetzung', body: 'Du hast den neuesten Band in dieser Sprache gelesen. Das Original kann schon weiter sein.' },
          { title: 'Auf dem Stand des Magazins', body: 'Du hast das neueste Heft erreicht. In einem Sammelband können später Seiten hinzukommen.' },
          { title: 'Ende der Reihe', body: 'Der Verlag nennt das letzte Kapitel. Prüfe, ob deine Ausgabe es enthält.' },
          { title: 'Unsichere Zuordnung', body: 'Behalte deine Lesestelle in der ersten Ausgabe, bis du die Szene in der zweiten gefunden hast.' },
          { title: 'Nebengeschichte', body: 'Entscheide, ob du es jetzt liest oder nach der Hauptgeschichte zurückkehrst.' },
        ],
      },
      statement: {
        text: 'Ein Band im Regal',
        muted: 'kann noch auf die erste Lektüre warten.',
      },
      travels: {
        eyebrow: 'Bibliothek',
        heading: 'Mach dir eine Notiz, die später noch hilft.',
        items: [
          { title: 'Ausgabe', body: 'Nenne Verlag und Sprache des Bands.' },
          { title: 'Kapitel', body: 'Schreib den Titel so auf, wie er in deinem Exemplar steht.' },
          {
            title: 'Stelle',
            body: 'Ergänze Seite und Panelnummer, wenn du sie kennst.',
          },
          {
            title: 'Letzte Szene',
            body: 'Ein kurzes Bilddetail kann helfen, die Szene in einem anderen Format zu finden.',
          },
          { title: 'Nächster Besuch', body: 'Notiere, ob du ein neues Kapitel beginnen oder die aktuelle Szene beenden möchtest.' },
        ],
        footnote: 'Die erste Version soll sich auf Bücher und Fortsetzungsromane konzentrieren. Dieses Manga-Beispiel zeigt, warum die Ausgabe für den Lesefortschritt wichtig ist.',
      },
      closing: {
        statement: 'Sieh, wie „Weiterlesen“ mit einer erneuten Lektüre umgeht.',
        nextLabel: 'Nächstes Kapitel, Kapitel 3',
        nextName: 'Autoren',
      },
    },
    creators: {
      intro: {
        eyebrow: 'Kapitel 3: Autoren',
        headline: 'Finde heraus, wer die Hafenszene gezeichnet hat.',
        lede: 'Auf einem Romancover erkennst du dieselben feinen Linien. Beginne mit der Angabe zu der Seite, an die du dich erinnerst.',
      },
      roles: {
        eyebrow: 'Nennung',
        heading: 'Achte auf die Rolle neben dem Namen.',
        items: [
          { title: 'Geschichte', body: 'Wer hat die Szene geschrieben?' },
          { title: 'Zeichnungen', body: 'Wer hat die Panels und ihre Hintergründe gezeichnet?' },
          { title: 'Illustration', body: 'Wer hat das Cover oder die Farbbeilage gestaltet?' },
          { title: 'Übersetzer', body: 'Wer hat die Worte in deiner Ausgabe gewählt?' },
          { title: 'Betreuung', body: 'Hat der ursprüngliche Autor diese Adaption beratend begleitet?' },
        ],
        footnotes: ['Behalte die gedruckte Schreibweise bei, auch wenn der Künstler heute einen anderen Namen nutzt.', 'Eine Angabe zum Cover allein lässt offen, wer die Innenseiten gezeichnet hat.'],
      },
      person: {
        eyebrow: 'Quer durch den Index',
        heading: 'Folge dem Künstler in ein anderes Gebiet.',
        lead: 'Ein Künstler könnte den Manga zeichnen, den Originalroman illustrieren und Schauplätze für ein Spiel entwerfen. Prüfe für jede Rolle eine Quelle, bevor du die Namen verknüpfst.',
        tiles: [
          { kind: 'books', line: 'Ein Romancover' },
          { kind: 'anime', line: 'Entwürfe für die Serie' },
          { kind: 'games', line: 'Hintergrundgrafik in einem Spiel' },
        ],
      },
      statement: {
        text: 'Ein Name im Abspann',
        muted: 'kann zu einem Künstler führen, der nie ein Konto eröffnet hat.',
      },
      closing: {
        statement: 'Suche die Person hinter der Angabe.',
        nextLabel: 'Nächstes Kapitel, Kapitel 4',
        nextName: 'Adaptionen',
      },
    },
    adaptations: {
      intro: {
        eyebrow: 'Kapitel 4: Adaptionen',
        headline: 'Der Anime nahm eine Abkürzung.',
        lede: 'Vergleiche Szenen vor und nach dem Staffelfinale, um deinen Einstieg in den Manga zu finden.',
      },
      example: {
        eyebrow: 'The Tide Ledger',
        heading: 'Der fehlende Zwischenstopp auf der Reise.',
        lead: 'In dieser fiktiven Geschichte erreicht die Serie das andere Ufer, bevor sie zum Brief zurückkehrt. Der Manga folgt unterwegs dem Maler ins Landesinnere.',
        picture: {
          name: 'adaptations',
          alt: 'Dunkelgrüne, fast schwarze und rosafarbene Blätter liegen diagonal von links oben nach rechts unten. Ihre Ecken berühren sich.',
        },
        items: [
          { title: 'Kapitel 9 · Der Kai', body: 'Bei 02:14 in Folge acht legt das Boot vom Kai ab.' },
          { title: 'Kapitel 10 · Der Brief', body: 'Der Anime hebt diese Szene für das Ende von Folge acht auf.' },
          { title: 'Kapitel 11 · Der Maler', body: 'Die Staffel lässt die Reise ins Landesinnere aus. Beginne hier, um die fehlende Geschichte zu lesen.' },
          { title: 'Kapitel 12 · Ankunft', body: 'Bei 18:32 kehrt die Melodie zurück, als das Boot das andere Ufer erreicht.' },
          { title: 'Kapitel 13 · Der Leuchtturm', body: 'Das erste Ereignis nach der Staffel. Beginne hier, um direkt weiterzulesen.' },
        ],
        footnote: 'Die letzte Szene auf dem Bildschirm stammt aus Kapitel 10, obwohl die Staffel bereits Kapitel 12 abgedeckt hat.',
      },
      relations: {
        eyebrow: 'Belege',
        heading: 'Begründe jede Zuordnung.',
        items: [
          { title: 'Quelle', body: 'Prüfe das im Abspann genannte Werk. Anime und Manga könnten jeweils einen Roman adaptieren.' },
          { title: 'Folge', body: 'Bestimme Staffel, Folgentitel und Schnittfassung.' },
          { title: 'Kapitel', body: 'Notiere Band und Kapitel der geprüften Ausgabe.' },
          { title: 'Gemeinsame Szene', body: 'Nutze ein wiedererkennbares Detail wie das ablegende Boot.' },
          { title: 'Neue Szene', body: 'Beschreibe eine Ergänzung der Serie, ohne ihr eine Kapitelnummer zuzuweisen.' },
          { title: 'Lesereihenfolge', body: 'Erkläre, warum es sich lohnen kann, vor dem Weiterlesen ein Kapitel zurückzugehen.' },
        ],
        footnote: 'Lass unsichere Zuordnungen offen, bis ein zweiter Leser die Szene vergleichen kann.',
      },
      apart: {
        eyebrow: 'Fortschritt',
        heading: 'Auch nach dem Ansehen bleibt Raum für die erste Lektüre.',
        lead: 'Selbst wenn du die ganze Staffel gesehen hast, kannst du das Kapitel des Malers noch entdecken. Merk dir die Stelle im Buch, das du lesen möchtest.',
      },
      statement: {
        text: 'Die Serie zeigt dir, wann das Boot ankommt.',
        muted: 'Der Manga erklärt, warum der Maler aufbrach.',
      },
      closing: {
        statement: 'Vergleiche die Schnittfassung mit der gedruckten Szene.',
        nextLabel: 'Nächstes Kapitel, Kapitel 5',
        nextName: 'Diskussion',
      },
    },
    community: {
      intro: {
        eyebrow: 'Kapitel 5: Diskussion',
        headline: 'Nenne eine Seite und die Stelle, bis zu der ihr lest.',
        lede: 'Du möchtest einen Brief in Kapitel 10 besprechen. Wer in der Serie an derselben Stelle ist, weiß vielleicht schon, was am Anleger geschieht.',
      },
      spoilers: {
        eyebrow: 'Eine Clubdiskussion',
        heading: 'Lass Raum für die erste Lektüre.',
        items: [
          { title: 'Titel', body: 'Nenne das Kapitel. Verrate die Wendung nicht im Betreff.' },
          { title: 'Ausgabe', body: 'Nenne die Übersetzung, damit andere die Zeile prüfen können.' },
          { title: 'Umfang', body: 'Sag, ob Antworten den Anime oder spätere Kapitel einbeziehen dürfen.' },
          {
            title: 'Spätere Ereignisse',
            body: 'Beginne für das Ende eine eigene Diskussion mit deutlicher Warnung.',
          },
        ],
      },
      ratings: {
        eyebrow: 'Rezensionen',
        heading: 'Schreib über den Band in deiner Hand.',
        lead: 'Wer eine Übersetzung auswählt, muss wissen, welche du gelesen hast. Eine Rezension der ganzen Geschichte kann auch bei anderer Schriftgestaltung sinnvoll sein.',
      },
      gather: {
        eyebrow: 'Community',
        heading: 'Bring die Lesegruppe zusammen.',
        items: [
          {
            title: 'Community',
            body: 'Einigt euch auf Spoilerregeln für den Club und darauf, wer die Diskussionen moderiert.',
          },
          { title: 'Zone', body: 'Gib Besuchern eine Startseite mit der empfohlenen Reihenfolge der Gruppe.' },
          {
            title: 'Wiki',
            body: 'Zitiere bei einer Korrektur des Erscheinungsdatums das Impressum.',
          },
          { title: 'Sammlung', body: 'Erkläre, warum die Liste zu Kapitel 11 zurückkehrt.' },
          { title: 'Folgen', body: 'Nutze Feeds für neue Beiträge von Personen, denen du folgst.' },
        ],
        footnote: 'Bei einer geteilten Lesereihenfolge kann der tatsächliche Fortschritt jedes Mitglieds privat bleiben.',
        tiles: [
          { module: 'community', line: 'Gruppendiskussion organisieren' },
          { module: 'zones', line: 'Öffentlichen Leseführer planen' },
        ],
      },
      closing: {
        statement: 'Bring das Kapitel in deine Lesegruppe.',
        nextLabel: 'Nächstes Kapitel, Kapitel 6',
        nextName: 'Leselisten',
      },
    },
    publish: {
      intro: {
        eyebrow: 'Kapitel 6  Leselisten',
        headline: 'Teile deinen Leseweg.',
        lede: 'Mach aus deiner Empfehlung einen kurzen Leitfaden für jemanden, der den Anime gerade zu Ende gesehen hat. In einer Sammlung kannst du die Bücher ordnen und jede Wahl erklären.',
      },
      steps: {
        eyebrow: 'Eine empfohlene Reihenfolge',
        heading: 'Beginne mit dem fehlenden Kapitel.',
        lead: 'Nimm The Tide Ledger als Beispiel. Ein Freund möchte das Verpasste nachholen, bevor er die Geschichte fortsetzt.',
        picture: {
          name: 'publish',
          alt: 'Ein fast schwarzes Blatt ist zu einem dreiseitigen Paravent gefaltet. Jede Seite hat ausgeschnittene Fenster, durch die Licht in den Schatten fällt. Daneben liegen lose Blätter.',
        },
        items: [
          { title: 'Ausgabe wählen', body: 'Nenne die geprüfte Übersetzung.' },
          { title: 'Band hinzufügen', body: 'Nimm das Buch mit der Reise ins Landesinnere auf.' },
          { title: 'Eine Notiz schreiben', body: 'Empfiehl den Einstieg bei Kapitel 11.' },
          { title: 'Geschichte fortsetzen', body: 'Verweise für das nächste neue Ereignis auf Kapitel 13.' },
          { title: 'Lücke erklären', body: 'Erwähne, dass die Staffel Kapitel 12 bereits gezeigt hat.' },
        ],
      },
      decides: {
        eyebrow: 'Vor dem Teilen',
        heading: 'Lies den Leitfaden aus Sicht eines Neulings.',
        items: [
          {
            title: 'Titel',
            body: 'Nenne die Staffel, an die der Leitfaden anschließt.',
          },
          { title: 'Spoiler', body: 'Verrate in den Notizen nicht, warum der Maler aufbricht.' },
          { title: 'Übersetzungen', body: 'Erwähne, wo ein Kapitel einen anderen Titel trägt.' },
          { title: 'Publikum', body: 'Prüfe, wer die Sammlung öffnen und die Einträge sehen kann.' },
          { title: 'Ein zweiter Weg', body: 'Wer sofort weiterlesen möchte, kann direkt zum Leuchtturm springen.' },
        ],
      },
      elsewhere: {
        eyebrow: 'Aktuell bleiben',
        heading: 'Prüfe den Leseweg, wenn eine neue Ausgabe erscheint.',
        lead: 'Ein Verlag kann Bände zusammenfassen oder eine Nebengeschichte ergänzen. Lass den alten Leseweg bei seiner Ausgabe und erkläre die Abweichungen der neueren.',
      },
      closing: {
        statement: 'Erstelle eine Sammlung für den nächsten Leser.',
        nextLabel: 'Nächste Station',
        nextName: 'Spiele',
      },
    },
  },
} satisfies MiniSite<MangaStrings>;
