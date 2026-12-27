import type { MiniSite } from '../schema';
import type { BooksStrings } from './books';

const strings: BooksStrings = {
  common: {
    contents: 'Auf dieser Seite',
    nextPage: 'Nächste Seite',
    nextSite: 'Quer durch den Index',
    closing: {
      title: 'Verfolge ein Buch vom Entwurf bis zur Leserschaft.',
      body: 'Beginne mit einem Titel oder einer ISBN. Vergleiche den Inhalt mit der Ausgabe in deiner Hand.',
    },
  },

  landing: {
    hero: {
      headline: 'Finde das verschobene Kapitel.',
      lede: 'Du kennst die Szene aus einem Fortsetzungsroman. Ein Freund hat das Taschenbuch. Vergleicht beide Ausgaben, um dieselbe Stelle zu finden.',
      alt: 'Dunkelgrüne Papierstücke liegen in einer Reihe. Dazwischen steckt ein hellgrüner Streifen wie ein Lesezeichen.',
    },
    editions: {
      label: 'Zwei Ausgaben',
      headline: 'Im Druck kommt der Brief später.',
      lead: 'Im Fortsetzungsroman kommt ein Brief vor der Überfahrt an. Im Taschenbuch erst am anderen Ufer. Beide Leser erinnern sich an das richtige Kapitel.',
      caption: 'Ein Beispiel aus dem fiktiven Roman The Tide Ledger.',
      link: 'Ausgaben vergleichen',
      alt: 'Grüne Papierstücke verschiedener Größe liegen mit bündiger linker Unterkante übereinander. Eines davon ist hellblau.',
    },
    progress: {
      label: 'Gemeinsam lesen',
      headline: 'Gib deinem Freund einen Einstieg.',
      lead: 'Der Kapiteltitel bringt dich in die Nähe. Ausgabe und Seite führen dich zur Zeile.',
      steps: [
        { title: 'Buch wählen', body: 'Suche unter „Bücher“ nach Titel oder ISBN. Prüfe bei gleichnamigen Werken den Autor.' },
        { title: 'Inhalt vergleichen', body: 'Öffne „Ausgaben“, wähle Fortsetzungsroman und Taschenbuch und vergleiche die „Kapitel“ in der Reihenfolge des Inhaltsverzeichnisses.' },
        { title: 'Brief finden', body: 'Folge dem Eintrag in beiden Ausgaben. Ist der Text verfügbar, öffne ihn im Reader.' },
        { title: 'Taschenbuch zitieren', body: 'Gib Titel, Ausgabe und Seite deines Exemplars an. Dieser Verweis funktioniert auch, wenn der Kapiteltext online fehlt.' },
        { title: 'Lesestelle merken', body: 'Speichere die Ausgabe in „Meine Bibliothek“. „Weiterlesen“ bringt dich zur Lesesitzung in dieser Sprache zurück.' },
      ],
    },
    reading: {
      text: 'Ein Kapitel hat seinen Platz im Index,',
      sub: 'noch bevor es jemand online lesen kann.',
    },
    writing: {
      label: 'Studio',
      headline: 'Schreib die nächste Überfahrt.',
      body: [
        'Beginne mit einem privaten Manuskript. Speichere ein Kapitel, gib ihm in der Gliederung einen Titel und prüfe in der Vorschau, was Leser sehen werden.',
        'Sollen Leser selbst entscheiden, ob sie den Brief öffnen? Probiere vor der Veröffentlichung beide Wege in einem Spielbuch aus.',
      ],
      link: 'Fortsetzungsroman im Studio schreiben',
      alt: 'Ein langer dunkelgrüner Papierstreifen ist zu Seiten gefaltet. Die zweite Hälfte liegt flach, an einer Falte liegt ein kleines hellgrünes Papierstück.',
    },
    pages: {
      label: 'Bücher',
      headline: 'Vom Titel zum veröffentlichten Kapitel.',
      rows: [
        { slug: 'work', line: 'Das Buch hinter einem übersetzten Titel finden' },
        { slug: 'wiki', line: 'Eine Seite aus deinem Exemplar zitieren' },
        { slug: 'editions', line: 'Prüfen, wohin ein Kapitel verschoben wurde' },
        { slug: 'library', line: 'Zu einer gespeicherten Stelle zurückkehren' },
        { slug: 'serial', line: 'Eine Entscheidung im Entwurf ausprobieren' },
        { slug: 'publish', line: 'Kapitel einzeln veröffentlichen' },
      ],
    },
    parts: {
      label: 'Im Bereich Bücher',
      headline: 'Was der Katalog verbindet.',
      lead: 'Verfolge eine Mitwirkung, vergleiche eine Quelle oder halte deinen eigenen Leseverlauf fest.',
    },
    connections: {
      label: 'Adaptionen',
      headline: 'Folge der Geschichte über das Buch hinaus.',
      lead: 'Die erste Version konzentriert sich auf Bücher. Diese Beispiele zeigen, wohin dieselben Spuren später führen könnten.',
      tiles: [
        { kind: 'anime', line: 'Ein Lied in der Verfilmung erkennen' },
        { kind: 'manga', line: 'Ein Kapitel finden, das die Staffel ausgelassen hat' },
        { kind: 'visual-novels', line: 'Die Übersetzung einer Route prüfen' },
        { kind: 'games', line: 'Ein Zusatzkapitel zu einer Spielausgabe zurückverfolgen' },
      ],
    },
  },

  work: {
    hero: {
      headline: 'Beginne mit dem Titel, an den du dich erinnerst.',
      lede: 'Ein Werk vereint seine Ausgaben. Erkunde zunächst die Geschichte und wähle dann die Veröffentlichung, die deinem Exemplar entspricht.',
    },
    example: {
      title: 'The Tide Ledger',
      original: 'Ein Briefroman',
      author: 'Mira Vale',
      caption: 'Ein fiktives Beispiel. Ein Freund hat das Taschenbuch und du erinnerst dich an den Online-Fortsetzungsroman.',
    },
    sections: {
      label: 'Der Katalog',
      headline: 'Finde mit einem Hinweis die richtige Stelle.',
      lead: 'Du erinnerst dich an einen versiegelten Umschlag. Dein Freund kennt den Namen des Übersetzers.',
      rows: [
        {
          title: 'Titel',
          body: 'Prüfe neben dem Titel auch den Autor.',
          example: 'Zwei Bücher tragen diesen Titel. Nur eines nennt Mira Vale.',
        },
        {
          title: 'Serie',
          body: 'Suche die anderen Werke der Reihe und ihre Reihenfolge.',
          example: 'Die Hafengeschichte eröffnet die Reihe.',
        },
        {
          title: 'Ausgabe',
          body: 'Vergleiche Sprache, Verlag und Format.',
          example: 'Das Taschenbuch nennt den Übersetzer auf dem Titelblatt.',
        },
        {
          title: 'Inhalt',
          body: 'Lies die Überschriften in jeder Ausgabe.',
          example: 'Im Taschenbuch folgt „The Letter“ auf „Crossing“.',
        },
        {
          title: 'Kapitel',
          body: 'Öffne den Eintrag und suche einen Leselink.',
          example: 'Der Fortsetzungsroman bietet den Text. Beim gedruckten Kapitel steht eine Seitenangabe.',
        },
        {
          title: 'Mitwirkung',
          body: 'Übernimm die Schreibweise dieser Ausgabe.',
          example: 'Der Übersetzer unterzeichnet das Nachwort mit einem Pseudonym.',
        },
        {
          title: 'Quelle',
          body: 'Prüfe die Belege für die Mitwirkung.',
          example: 'Ein Verlagshinweis erklärt das Pseudonym.',
        },
        {
          title: 'Sammlung',
          body: 'Schlage deiner Gruppe eine Lesereihenfolge vor.',
          example: 'Lies zuerst „The Letter“, um der ursprünglichen Reihenfolge des Fortsetzungsromans zu folgen.',
        },
      ],
    },
    action: {
      label: 'Drei Einstiege',
      headline: 'Beginne mit dem, was du hast.',
      lead: 'Ein Katalogeintrag und ein lesbares Exemplar beantworten unterschiedliche Fragen.',
      rows: [
        { title: 'Eine ISBN', body: 'Suche die passende Ausgabe und prüfe ihre Sprache.' },
        { title: 'Ein Titel', body: 'Wähle das Werk und öffne „Ausgaben“, um Veröffentlichungen zu vergleichen.' },
        { title: 'Ein aufgeschlagenes Buch', body: 'Kehre mit „Weiterlesen“ zu deiner Lesesitzung zurück.' },
      ],
      caption: 'Auch mit einem gedruckten Exemplar allein kannst du eine Mitwirkung prüfen oder eine Stelle zitieren.',
    },
    ratings: {
      label: 'Rezensionen',
      headline: 'Nenne die Ausgabe, die du gelesen hast.',
      lead: 'Eine Rezension der Übersetzung hilft bei der Wahl zwischen Taschenbuchausgaben.',
      rows: [
        { title: 'Gegenstand', body: 'Wähle die Ausgabe, wenn es um eine bestimmte Übersetzung geht.' },
        { title: 'Publikum', body: 'Prüfe, ob die Bewertung aus einem Realm oder einer größeren Gruppe stammt.' },
        { title: 'Umfang', body: 'Auch ein sperriger erster Band kann eine Lieblingsreihe eröffnen.' },
      ],
    },
    edit: {
      label: 'Korrekturen',
      headline: 'Richte die Korrektur an die richtige Stelle.',
      rows: [
        { title: 'Dein Regal', body: 'Ändere den Status oder das Exemplar in „Meine Bibliothek“.' },
        { title: 'Gemeinsame Angaben', body: 'Prüfe die „Quellen“ und schlage eine Korrektur des Katalogeintrags vor.' },
      ],
    },
    languages: {
      text: 'Ein vertrauter Titel',
      sub: 'kann zu einer anderen Sprache führen.',
      note: 'Vielleicht wurde nur der Titel übersetzt, nach dem du gesucht hast. Prüfe zuerst die Sprache der Ausgabe.',
    },
    finaleLead: 'Verfolge eine Abweichung in deinem Exemplar bis ins Wiki.',
  },

  wiki: {
    hero: {
      headline: 'Dein Exemplar ist eine Quelle.',
      lede: 'Der Katalog nennt ein anderes Erscheinungsjahr. Prüfe den vorliegenden Druck, bevor du eine Änderung vorschlägst.',
      alt: 'In ein dunkelgrünes Blatt sind mehrere verschieden lange Schlitze geschnitten. Die ausgeschnittenen Stücke liegen ordentlich daneben auf hellblauem Karton.',
    },
    flow: {
      label: 'Eine Korrektur',
      headline: 'Verfolge die Jahresangabe bis zum Impressum.',
      steps: [
        { title: 'Ausgabe abgleichen', body: 'Vergleiche Verlag, Sprache und ISBN mit deinem Exemplar.' },
        {
          title: 'Quelle prüfen',
          body: 'Öffne „Details“ und wähle „Warum dieser Wert?“, um die Belege für das Datum zu sehen.',
        },
        {
          title: 'Änderung vorschlagen',
          body: 'Zitiere das Impressum. Nennt es nur ein Jahr, lass Monat und Tag offen.',
        },
        {
          title: 'Ergebnis verfolgen',
          body: 'Prüfe den Vergleich vor dem Absenden. Verfolge den Vorschlag unter „Verlauf“.',
        },
      ],
    },
    position: {
      label: 'Kapitelverweise',
      headline: 'Sieh, was eine Quelle verrät.',
      lead: 'Wähle ein Kapitel in diesem fiktiven Leseführer. Die folgenden Notizen reichen nur bis zum gewählten Kapitel.',
      control: 'Gelesen bis',
      positions: [
        { label: 'Kapitel 1', chapter: 1 },
        { label: 'Kapitel 3', chapter: 3 },
        { label: 'Kapitel 9', chapter: 9 },
        { label: 'Kapitel 16', chapter: 16 },
        { label: 'Kapitel 22', chapter: 22 },
        { label: 'Alle', chapter: 30 },
      ],
      groups: { people: 'Personen', events: 'Ereignisse' },
      source: 'Kapitel {n}',
      aliases: 'Auch bekannt als ',
      entries: [
        { group: 'people', name: 'Mira', aliases: 'M.', chapter: 1, note: 'Die Erzählerin ist in einer Hafenstadt aufgewachsen.' },
        { group: 'people', name: 'Ada', chapter: 1, note: 'Miras Schwester arbeitet in der Buchhandlung.' },
        { group: 'people', name: 'Der neue Nachbar', chapter: 3, note: 'Ein Fremder zieht ins Haus gegenüber.' },
        { group: 'people', name: 'Der Maler', chapter: 16, note: 'Ein Gast im Hafengasthof erinnert sich an die Schwestern.' },
        { group: 'events', name: 'Die Buchhandlung öffnet wieder', chapter: 1, note: 'Ada hängt ein neues Schild auf.' },
        { group: 'events', name: 'Das Hafenbankett', chapter: 9, note: 'Mira spricht zum ersten Mal mit ihrem Nachbarn.' },
        { group: 'events', name: 'Der Brief kommt an', chapter: 16, note: 'Ein Brief verrät, warum der Maler zurückgekehrt ist.' },
        { group: 'events', name: 'Ein Schiff legt ab', chapter: 22, note: 'Ada meldet seine Abfahrt.' },
      ],
      later: 'Ab Kapitel {n}',
      status: 'Notizen bis einschließlich Kapitel {n} sichtbar.',
      statusAll: 'Alle Notizen sind sichtbar.',
      rail: 'Beispiel für einen Leseführer zu einem Roman in 30 Kapiteln.',
      rules: [
        'Vergleiche Kapitel 9 mit Kapitel 16, um zu sehen, wann der Brief auftaucht.',
        'Eine Quelle zum Bankett verrät dir nicht, warum der Maler zurückgekehrt ist.',
        'Zitiere zu jeder Aussage das Kapitel, das sie belegt, auch wenn eine Figur schon früher auftrat.',
        'Änderungen in diesem Beispiel lassen deinen Leseverlauf unberührt.',
      ],
    },
    text: {
      text: 'Eine Seitenzahl hilft,',
      sub: 'wenn andere die Ausgabe kennen.',
      facts: [
        { title: 'Werk', body: 'Gib Titel und Autor an.' },
        { title: 'Ausgabe', body: 'Nenne Sprache, Format und Verlag.' },
        { title: 'Kapitel', body: 'Gib den Titel an und bei doppeltem Vorkommen auch die Position.' },
        { title: 'Textstelle', body: 'Notiere die Seite oder wähle genau den veröffentlichten Text, den du verwendet hast.' },
      ],
    },
    zone: {
      label: 'Einem Verweis folgen',
      headline: 'Ein Kapitel kann mehrere Fragen beantworten.',
      lead: 'In einer Lesegruppe kann ein einziges Zitat zu einer Figur, einem Ort oder einem Ereignis führen.',
      tiles: [
        { name: 'The Tide Ledger', line: 'Der Roman' },
        { name: 'Ada' },
        { name: 'Der Hafen' },
        { name: 'Das Bankett' },
        { name: 'Der Brief' },
        { name: 'Die Schwestern' },
      ],
      caption: 'Mögliche Einträge in einem Leseführer zum fiktiven Buch.',
    },
    review: {
      label: 'Belege',
      headline: 'Prüfe, was die Seite tatsächlich belegt.',
      lead: 'Ein Impressum kann ein Datum klären und die Frage nach dem Übersetzer offenlassen.',
      states: [
        { title: 'Derselbe Druck', body: 'Nutze die Seite, auf der die Ausgabe angegeben ist.' },
        { title: 'Ein anderer Druck', body: 'Prüfe, ob beide Daten stimmen könnten.' },
        { title: 'Zwei Namen', body: 'Suche eine Angabe, die das Pseudonym derselben Person zuordnet.' },
        { title: 'Fehlende Quelle', body: 'Lass die Lücke offen, bis jemand die Angabe prüfen kann.' },
      ],
      rules: [
        'Prüfe die vorhandenen Belege, bevor du einen Ersatz einreichst.',
        'Erkläre den Unterschied zwischen beiden Drucken.',
        'Behalte beim Zitieren die ursprüngliche Schreibweise des Namens bei.',
        'Eine Community kann für ihre Leser einen anderen gut belegten Wert wählen.',
        'Auch nach Annahme eines Vorschlags kann die Auswahl für die Anzeige noch ausstehen.',
      ],
    },
    finaleLead: 'Vergleiche beide Ausgaben in der Reihenfolge des Inhaltsverzeichnisses.',
  },

  editions: {
    hero: {
      headline: 'Öffne beide Inhaltsverzeichnisse.',
      lede: 'Dasselbe Kapitel kann früher, später oder zweimal erscheinen. Vergleiche die Positionen, bevor du auf redaktionelle Änderungen schließt.',
      alt: 'Grüne Papierstücke verschiedener Größe liegen mit bündiger linker Unterkante übereinander. Eines davon ist hellblau.',
    },
    releases: {
      label: 'Ausgaben finden',
      headline: 'Beginne mit dem Exemplar, das du kennst.',
      lead: 'Öffne beim Werk „Ausgaben“. Wähle zwei oder drei Veröffentlichungen, dann „Vergleichen“ und öffne „Kapitel“.',
      kinds: [
        { title: 'Taschenbuch', body: 'Prüfe ISBN, Verlag und Sprache im Impressum.' },
        { title: 'Online-Fortsetzungsroman', body: 'Prüfe Reihe und Autor. Suche beim veröffentlichten Kapitel nach einem Leselink.' },
        { title: 'Übersetzung', body: 'Gleiche den angegebenen Übersetzer und die Textsprache ab.' },
        { title: 'Sammelausgabe', body: 'Prüfe die enthaltenen Werke und die für den Druck ergänzten Kapitel.' },
      ],
    },
    translations: {
      label: 'Mitwirkende',
      headline: 'Folge dem Namen des Übersetzers.',
      rows: [
        { title: 'Titelblatt', body: 'Übernimm die angegebene Schreibweise, auch bei einem Pseudonym.' },
        { title: 'Sprache', body: 'Prüfe die Sprache des Buchtexts.' },
        { title: 'Quelle', body: 'Suche Belege dafür, welche Veröffentlichung der Übersetzung zugrunde lag.' },
        { title: 'Weitere Werke', body: 'Folge der Angabe zu anderen Büchern des Übersetzers.' },
      ],
      stateLabel: 'Ein Weg durch den Katalog',
      states: ['Buch', 'Ausgabe', 'Mitwirkung', 'Person'],
      notes: [
        'Ein übersetzter Titel kann schon vor einer übersetzten Ausgabe erscheinen.',
        'Ein Verlag kann eine neue Übersetzung unter einem alten Titel herausbringen.',
        'Ein Nachdruck kann die frühere Übersetzung behalten und ein neues Vorwort ergänzen.',
        'Prüfe das Impressum deines Exemplars, bevor du eine Mitwirkung korrigierst.',
      ],
    },
    sameWork: {
      label: 'Vergleich',
      headline: 'Lies beide Listen, bevor du ein Kapitel als fehlend meldest.',
      lead: 'Wähle „Reihenfolge des Inhaltsverzeichnisses“. Hat ein Kapitel unter den sichtbaren Einträgen keine Entsprechung, lade auf der kürzeren Seite weitere Einträge.',
      rows: [
        { title: 'Gleicher Titel', body: 'Prüfe den zugehörigen Eintrag. Zwei Kapitel können denselben Namen tragen.' },
        { title: 'Neuer Titel', body: 'Ein Übersetzer kann für ein bekanntes Kapitel einen anderen Namen wählen.' },
        { title: 'Neue Position', body: 'Suche dasselbe Kapitel weiter vorn oder hinten im Buch.' },
        { title: 'Wiederholtes Kapitel', body: 'Halte beide Positionen fest. Ein Brief kann das Buch eröffnen und in der Schlussszene wieder auftauchen.' },
        { title: 'Zusatzkapitel', body: 'Eine Druckausgabe kann einen Ausklang enthalten, der im Fortsetzungsroman fehlt.' },
        { title: 'Keine Entsprechung sichtbar', body: 'Prüfe das übrige Inhaltsverzeichnis und ein Exemplar des Buchs, bevor du Schlüsse ziehst.' },
      ],
      caption: 'Fehlt im Katalog ein Kapitel, belege den vorgeschlagenen Eintrag mit dem Inhaltsverzeichnis.',
    },
    orders: {
      label: 'Beispiel',
      headline: 'Der Brief überquert das Wasser.',
      lead: 'Verfolge „The Letter“ durch zwei Ausgaben eines fiktiven Romans.',
      rows: ['Online-Fortsetzungsroman', 'Taschenbuch'],
      tiles: ['The Port', 'The Letter', 'Crossing', 'Landfall'],
      reading: [0, 2, 1, 3],
      notes: [
        { title: 'Im Fortsetzungsroman', body: 'Die Leser kennen den Briefinhalt, bevor das Boot ablegt.' },
        { title: 'Im Druck', body: 'Die Leser erfahren das Geheimnis nach der Überfahrt.' },
        { title: 'Im Gespräch', body: 'Vielleicht möchte eine Gruppe der ursprünglichen Reihenfolge folgen. Erkläre deine Wahl in einer Sammlung.' },
        { title: 'Beim Zitieren', body: 'Gib Ausgabe, Kapitel und Seite an, damit ein Freund die Stelle findet.' },
      ],
    },
    isbn: {
      text: 'Beginne mit einer ISBN.',
      sub: 'Prüfe das gefundene Buch.',
      note: 'Eine ISBN kann dich zu einer Ausgabe führen. Vergleiche Verlag, Sprache und Inhalt mit deinem Exemplar, bevor du sie zu „Meine Bibliothek“ hinzufügst.',
    },
    finaleLead: 'Halte Taschenbuch und Lesesitzung getrennt.',
  },

  library: {
    hero: {
      headline: 'Kehre zu deiner Ausgabe zurück.',
      lede: '„Meine Bibliothek“ hält fest, wie du ein Buch nutzt. „Weiterlesen“ bringt dich zur zuletzt gelesenen Ausgabe und Sprache zurück.',
      alt: 'Drei dunkelgrüne Papierstreifen unterschiedlicher Länge liegen parallel. Neben dem kürzesten liegt ein kleines hellgrünes Blatt.',
    },
    reads: {
      label: 'Lesesitzungen',
      headline: 'Lies dieselbe Geschichte noch einmal.',
      lead: 'Beim erneuten Lesen beginnt eine eigene Sitzung. Wenn du sie abschließt, bleibt die frühere erhalten.',
      rows: [
        { title: 'Erster Durchgang', body: 'Ein geliehenes Taschenbuch, bei der Überfahrt unterbrochen.', share: 0.62 },
        { title: 'Zweiter Durchgang', body: 'Die digitale Übersetzung zu Ende gelesen.', share: 1 },
        { title: 'Dritter Durchgang', body: 'Zurück am Hafen in der Originalsprache.', share: 0.24 },
      ],
      caption: 'Drei mögliche Lesedurchgänge desselben Romans. Jeder Balken zeigt, wie weit diese Person gekommen ist.',
    },
    move: {
      label: 'Ausgabe speichern',
      headline: 'Bewahre das Buch auf, das dir ein Freund geschickt hat.',
      steps: [
        { title: 'Link prüfen', body: 'Vergleiche Sprache, Format und Übersetzer mit dem Exemplar deines Freundes.' },
        { title: 'Zur Bibliothek hinzufügen', body: 'Melde dich bei Bedarf an. Prüfe das Konto neben „Meine Bibliothek“.' },
        { title: 'Status wählen', body: 'Wähle „Möchte ich lesen“, prüfe die Sichtbarkeit und bestätige.' },
        { title: 'Regal prüfen', body: 'Öffne „Meine Bibliothek“ und suche die Ausgabe. Details findest du unter „Regaleintrag“.' },
      ],
      retention: 'Nach dem Speichern findest du die Ausgabe in deiner Bibliothek wieder. Eine Lesesitzung beginnt separat.',
    },
    continue: {
      text: 'Lies eine Zeile noch einmal.',
      sub: 'Behalte deine Lesestelle.',
      note: 'Öffne unter „Weiterlesen“ die „Konto-Lesezeichen“, um eine Stelle zu prüfen, ohne deine aktuelle Position zu ändern.',
    },
    shelf: {
      label: 'Im Regal',
      headline: 'Ein Buch kann im Regal bleiben, nachdem du ein Exemplar verschenkt hast.',
      rows: [
        { title: 'Exemplare', body: 'Erfasse Taschenbuch und E-Book getrennt.' },
        { title: 'Verleihen und Ausleihen', body: 'Ein verliehenes Taschenbuch kann neben dem digitalen Exemplar stehen, das du weiter nutzt.' },
        { title: 'Etiketten', body: 'Halte einen Wunsch mit einem privaten Etikett fest, bevor du ein Exemplar besitzt.' },
        { title: 'Folgen', body: 'Folge einem Autor, um neue Beiträge in den Feeds zu sehen.' },
        { title: 'Sammlungen', body: 'Ordne die Ausgaben für deine Gruppe und erkläre die empfohlene Reihenfolge.' },
      ],
    },
    privacy: {
      label: 'Teilen',
      headline: 'Wähle, was du teilen möchtest.',
      rows: [
        { title: 'Exemplare', body: 'Wenn du deinen Lesestatus teilst, bleibt dein Bestand privat.' },
        { title: 'Fortschritt', body: 'Deine genaue Lesestelle und dein Sitzungsverlauf bleiben privat.' },
        { title: 'Rezension', body: 'Eine veröffentlichte Rezension hat ihr eigenes Publikum.' },
        { title: 'Alte Exemplare', body: 'Wenn du ein Exemplar entfernst, bleiben Notizen, Etiketten und Fortschritt erhalten.' },
      ],
    },
    finaleLead: 'Schreib das nächste Kapitel selbst.',
  },

  serial: {
    hero: {
      headline: 'Schreib das nächste Kapitel im Studio.',
      lede: 'Beginne mit einem privaten Manuskript. Ein Katalogeintrag kann später folgen.',
      alt: 'Ein langer dunkelgrüner Papierstreifen ist zu Seiten gefaltet. Die zweite Hälfte liegt flach, an einer Falte liegt ein kleines hellgrünes Papierstück.',
    },
    safe: {
      label: 'Eine private Gliederung',
      headline: 'Wähle, was ins Buch gehört.',
      rows: [
        { title: 'Neues Buch', body: 'Gib Titel und Einstieg ein, prüfe die Lizenz und erstelle das private Buch.' },
        { title: 'Neues Kapitel', body: 'Schreib die Szene am Kai und speichere einen Entwurf.' },
        { title: 'Ergänzung der Gliederung prüfen', body: 'Prüfe den Text und wähle einen Titel fürs Inhaltsverzeichnis.' },
        { title: 'Vorschau', body: 'Lies die Stelle noch einmal. Beim erneuten Speichern bleibt die Gliederung unverändert, bis du diese Version auswählst.' },
      ],
    },
    mirror: {
      label: 'Zwei Ansichten',
      headline: 'Schreib weiter, während die Leser aufholen.',
      rows: [
        { title: 'Korrektur speichern', body: 'Eine Änderung an Kapitel drei bleibt in deinem Entwurf.' },
        { title: 'Gliederung prüfen', body: 'Wähle den korrigierten Text für eine spätere Veröffentlichung.' },
        { title: 'Kapitel zwölf veröffentlichen', body: 'Wähle die Option für ein einzelnes Kapitel, damit die öffentliche Fassung von Kapitel drei erhalten bleibt.' },
        { title: 'Ergebnis lesen', body: 'Öffne den veröffentlichten Stand und folge dem Kapitellink in den Reader.' },
      ],
      notes: [
        'Prüfe die neue Szene an ihrer Stelle im Buch.',
        'Vergleiche das veröffentlichte Kapitel vor dem Ersetzen mit der Korrektur.',
        'Über den „Versionsverlauf“ kannst du eine frühere Fassung in einen Arbeitsentwurf übernehmen.',
      ],
    },
    ai: {
      label: 'Spielbücher',
      headline: 'Lass die Leser entscheiden.',
      rows: [
        { title: 'Entscheidung beim Lesen', body: 'Am Kai können die Leser einen Brief öffnen oder ihn versiegelt lassen.' },
        { title: 'Diese Option merken', body: 'Bewahre die Entscheidung für eine spätere Szene auf.' },
        { title: 'Bedingte Textstelle', body: 'Zeige bei der Ankunft eine andere Zeile, wenn der Brief geöffnet wurde.' },
      ],
      notes: ['Probiere unter „Entwurf spielen“ beide Wege aus. Spule bis zur Entscheidung zurück und ändere deine Antwort.', 'Spiele nach einer Regeländerung die Szene erneut und speichere die gewünschte Version in der Gliederung.'],
    },
    world: {
      label: 'Übersetzung',
      headline: 'Übertrage eine Entscheidung in eine andere Sprache.',
      lead: 'Übersetze ein Kapitel aus einem Ausgangsentwurf, um Entscheidungen und Regeln zu übernehmen.',
      items: [
        'Ergänze die Zeilen, die noch übersetzt werden müssen.',
        'Prüfe das Zielkapitel jeder Entscheidung, besonders bei wiederkehrenden Titeln.',
        'Speichere die Übersetzung und füge sie unter „Sprachen des Kapiteltexts“ hinzu.',
        'Prüfe vor der Veröffentlichung des Spielbuchs jede Sprache.',
      ],
    },
    backup: {
      text: 'Teile den Einstieg,',
      sub: 'während Kapitel eins noch privat ist.',
      note: 'Veröffentliche die Einführung und teile den Link. Kehre ins Studio zurück, wenn die Kapitel fertig sind.',
    },
    finaleLead: 'Wähle genau die Version, die Leser öffnen sollen.',
  },

  publish: {
    hero: {
      headline: 'Veröffentliche Kapitel einzeln.',
      lede: 'Kapitel zwölf ist fertig. Eine Korrektur in Kapitel drei möchtest du noch zurückhalten. Im Studio kannst du gezielt die Ergänzung prüfen.',
    },
    buy: {
      label: 'Fortsetzung veröffentlichen',
      headline: 'Füge Kapitel zwölf hinzu.',
      steps: [
        { title: 'Gliederung vorbereiten', body: 'Speichere das Kapitel und füge diese Version deiner privaten Gliederung hinzu.' },
        { title: 'Ein Kapitel wählen', body: 'Öffne „Ein Kapitel zur Veröffentlichung prüfen“ und wähle „Öffentliches Kapitel hinzufügen“.' },
        { title: 'Version prüfen', body: 'Wähle das gespeicherte Kapitel, lies den Text erneut und prüfe die Sprachvarianten.' },
        { title: 'Platzierung bestätigen', body: 'Prüfe den übergeordneten Eintrag und die Position. Sieh die Änderung durch, bevor du die Veröffentlichung bestätigst.' },
      ],
      caption: 'Veröffentliche beim ersten Mal zuerst den Einstieg. Wähle dann die Kapitel, die Leser sehen sollen.',
    },
    statement: {
      label: 'Vollständige Veröffentlichung',
      headline: 'Das Ersetzen des Inhalts ändert das ganze Buch.',
      rows: [
        { title: 'Auswahl', body: 'Nimm alle Kapitel in die neue Fassung auf, die öffentlich bleiben sollen.' },
        { title: 'Versionen', body: 'Prüfe den Text. Wenn du die ganze Gliederung auswählst, könnte die Korrektur in Kapitel drei enthalten sein.' },
        { title: 'Reihenfolge', body: 'Prüfe die Teile und die Kapitelreihenfolge, auch bei wiederkehrenden Titeln.' },
        { title: 'Sprachen', body: 'Prüfe jede angefügte Übersetzung.' },
        { title: 'Spielbuch', body: 'Wähle ein Startkapitel und nimm alle über Entscheidungen erreichbaren Ziele auf.' },
      ],
      note: 'Öffne die Veröffentlichung zur Prüfung im Reader. Ein Arbeitsentwurf kann weiterhin von der Lesefassung abweichen.',
    },
    distributed: {
      label: 'Spätere Änderungen',
      headline: 'Wähle die kleinste passende Änderung.',
      rows: [
        { title: 'Textstelle korrigieren', body: 'Ersetze eine öffentliche Fassung, um Titel und Position beizubehalten.' },
        { title: 'Kapitel verschieben', body: 'Prüfe das neue Inhaltsverzeichnis.' },
        { title: 'Einführung aktualisieren', body: 'Veröffentliche einen aktualisierten Einstieg, damit die Kapitel an ihrem Platz bleiben.' },
        { title: 'Kapitel teilen', body: 'Öffne es im veröffentlichten Stand und teile den Reader-Link.' },
      ],
      policy: [
        { title: 'Beitrag wiederverwenden', body: 'Wähle die genaue Fassung. Der Autor bleibt genannt.' },
        { title: 'Berechtigung prüfen', body: 'Der Autor eines privaten Beitrags kann den Zugriff auf den Text später widerrufen.' },
      ],
    },
    community: {
      text: 'Ein Essay kann ein Vorwort sein',
      sub: 'und in einem anderen Buch Kapitel vier.',
      note: 'Wer ein Buch herausgibt, wählt Position und Version des Beitrags. Eine Aktualisierung des einen Buchs lässt die Auswahl im anderen unberührt.',
    },
    finaleLead: 'Verfolge einen Hinweis aus einer Verfilmung bis zur Aufnahme.',
  },
};

export default {
  id: 'books',
  base: '/books/',
  name: 'Bücher',
  theme: { kind: 'books' },
  next: 'anime',
  pages: [
    {
      slug: '',
      label: 'Übersicht',
      meta: {
        title: 'Bücher und gehostete Romane',
        description:
          'Vergleiche Taschenbuch und Fortsetzungsroman, folge einem Kapitel in den Reader und sieh, wie ein Autor die nächste Folge im Studio veröffentlicht.',
      },
    },
    {
      slug: 'work',
      label: 'Werk',
      meta: {
        title: 'Ein Buch nach Titel oder ISBN finden',
        description:
          'Unterscheide gleichnamige Titel anhand von Autor, Reihe und Übersetzer und finde deine Ausgabe.',
      },
    },
    {
      slug: 'wiki',
      label: 'Wiki',
      meta: {
        title: 'Einen Bucheintrag im Wiki korrigieren',
        description:
          'Prüfe eine Angabe anhand deines Exemplars und nenne Ausgabe und Seite, damit andere deine Korrektur überprüfen können.',
      },
    },
    {
      slug: 'editions',
      label: 'Ausgaben',
      meta: {
        title: 'Zwei Inhaltsverzeichnisse vergleichen',
        description:
          'Verfolge ein Kapitel vom Fortsetzungsroman bis zum Taschenbuch, auch wenn es verschoben oder zweimal verwendet wurde.',
      },
    },
    {
      slug: 'library',
      label: 'Meine Bibliothek',
      meta: {
        title: 'In „Meine Bibliothek“ zu einer Ausgabe zurückkehren',
        description:
          'Halte beim Weiterlesen ein geliehenes Exemplar, eine Lesesitzung und ein Lesezeichen getrennt.',
      },
    },
    {
      slug: 'serial',
      label: 'Fortsetzungen',
      meta: {
        title: 'Einen Fortsetzungsroman oder ein Spielbuch im Studio schreiben',
        description:
          'Bereite ein Kapitel vor, teste eine Entscheidung und wähle einen gespeicherten Entwurf für die private Gliederung.',
      },
    },
    {
      slug: 'publish',
      label: 'Veröffentlichen',
      meta: {
        title: 'Ein Kapitel im Studio veröffentlichen',
        description:
          'Veröffentliche ein einzelnes Kapitel oder ersetze den Inhalt eines Buchs und öffne das Ergebnis in der Leseransicht.',
      },
    },
  ],
  strings,
} satisfies MiniSite<BooksStrings>;
