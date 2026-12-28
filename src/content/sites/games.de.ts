import type { MiniSite } from '../schema';
import type { GamesStrings } from './games';

const strings: GamesStrings = {
  closingBody: 'Diese Werkzeuge sind in Entwicklung. Sieh dir an, wie sich Inhalt und Systemanforderungen je nach Ausgabe unterscheiden.',
  pictures: {
    hero: 'Auf warmweißem Papier fächern sich von einer Ecke eines großen blauen Blatts hellere und dunklere blaue, violette und türkisgrüne Blätter auf.',
    store: 'Ein hellblaues Blatt läuft durch einen Schlitz in blauem Papier. Das untere Ende ist leicht aufgerollt.',
    library: 'Ein flaches Fach aus blauem Papier hat eine Reihe schmaler Schlitze. Blaue, hellblaue, rosafarbene und grüne Blätter stehen darin, der letzte Schlitz ist leer.',
    guides: 'Ein langer blauer Papierstreifen ist mehrfach gefaltet. Die ersten drei Abschnitte liegen offen, der Rest bildet einen Stapel unter einem weißen Blatt.',
    creators: 'Ein blaues Blatt ist zu einem kleinen Stand gefaltet. Daneben liegen ein violettes und ein hellblaues Blatt.',
  },
  example: {
    langNames: { zh: 'Traditionelles Chinesisch', ja: 'Japanisch', en: 'Englisch' },
    platforms: { pc: 'PC', console: 'Konsole', handheld: 'Handheld', mobile: 'Mobil' },
    editions: { std: 'Standard', deluxe: 'Deluxe', complete: 'Komplettedition' },
    releases: [
      { id: 'pc-std', platform: 'pc', edition: 'std', langs: ['zh', 'ja', 'en'] },
      { id: 'pc-deluxe', platform: 'pc', edition: 'deluxe', langs: ['zh', 'ja', 'en'] },
      { id: 'console-std', platform: 'console', edition: 'std', langs: ['ja', 'en'] },
      { id: 'console-complete', platform: 'console', edition: 'complete', langs: ['zh', 'ja', 'en'] },
      { id: 'handheld-asia', platform: 'handheld', edition: 'std', region: 'Asien-Version', langs: ['zh', 'ja'] },
      { id: 'handheld-japan', platform: 'handheld', edition: 'std', region: 'Japan-Version', langs: ['ja'] },
      { id: 'handheld-complete', platform: 'handheld', edition: 'complete', langs: ['ja'] },
      { id: 'mobile-std', platform: 'mobile', edition: 'std', langs: [], state: 'Angekündigt' },
    ],
  },

  landing: {
    hero: {
      headline: 'Finde die richtige Ausgabe.',
      lede: 'Das Spiel hat eine chinesische Übersetzung. Enthält deine Handheld-Ausgabe sie? Probiere das Beispiel aus The Tide Ledger aus.',
    },
    releases: {
      label: 'Ein fiktives Abenteuer',
      headline: 'Ein Spiel, mehrere Antworten.',
      lead: 'Wähle Sprache und Plattform. Die hervorgehobenen Ausgaben führen beides zusammen auf. Wechsle auf demselben Handheld zu Englisch, um zu sehen, wo die Übersetzung fehlt.',
      items: [
        { id: 'handheld-asia', title: 'Handheld', body: 'Die Asien-Ausgabe enthält traditionelles Chinesisch und Japanisch. Die Japan-Ausgabe nennt nur Japanisch.' },
        { id: 'pc-std', title: 'PC', body: 'Standard und Deluxe enthalten Englisch, Japanisch und traditionelles Chinesisch.' },
        { id: 'console-complete', title: 'Konsole', body: 'Die Complete-Ausgabe ergänzt die Sprachen der Standard-Ausgabe um traditionelles Chinesisch.' },
        { id: 'mobile-std', title: 'Mobilgerät', body: 'Die Ankündigung nennt keine Sprachen. Ein Treffer auf dem PC sagt nichts über diese Version aus.' },
      ],
      caption: 'Die vier Plattformen vergleichen',
      link: 'Ausgabentabelle ausprobieren',
    },
    versions: {
      text: 'Ein Sprachpaket hat eine eigene Version.',
      more: 'Prüfe, welche Spielversion es braucht.',
    },
    store: {
      label: 'Zusatzinhalte',
      headline: 'Das Leuchtturmkapitel gibt es separat.',
      lead: 'Das Konsolenpaket enthält das Zusatzkapitel. Die PC-Ausgabe führt es als Zusatzinhalt auf. Prüfe vor der Paketwahl das Grundspiel und die benötigte Version.',
      link: 'Paketinhalt lesen',
    },
    pages: {
      label: 'Spielen und mitwirken',
      headline: 'Von der ersten Installation bis zur Rezension.',
      lines: {
        releases: 'Ausgabedetails prüfen',
        store: 'Ein Paket dem Grundspiel zuordnen',
        library: 'Spielstände im Launcher finden',
        reviews: 'Die gespielte Version nennen',
        guides: 'Einen Hinweis für eine einzelne Szene schreiben',
        creators: 'Den Künstler eines Sprites nennen',
      },
    },
    connections: {
      label: 'Quer durch den Index',
      headline: 'Erkenne eine Szene aus einem anderen Werk wieder.',
      lead: 'Das Boot aus diesem fiktiven Spiel tauchte zuerst in einem Roman auf. Folge Musik, Bildern oder Geschichte, um Änderungen zu entdecken.',
      tiles: [
        { to: 'visual-novels', line: 'Übersetzung für die PC-Ausgabe finden' },
        { to: 'books', line: 'Einen Weg im Spielbuch wählen' },
        { to: 'anime', line: 'Klavieraufnahme zurückverfolgen' },
        { to: 'manga', line: 'Fehlendes Kapitel lesen' },
        { to: 'software', line: 'Anforderungen eines Werkzeugs prüfen' },
      ],
    },
    closing: 'Wähle eine Ausgabe und prüfe dann die Zusatzinhalte.',
  },

  releases: {
    hero: {
      headline: 'Prüfe Plattform und Sprache zusammen.',
      lead: 'Der Titel auf der Packung kann weiter verbreitet sein als die Übersetzung im Spiel. Vergleiche die Ausgaben dieses fiktiven Spiels.',
    },
    filter: {
      label: 'Ausgabentabelle',
      headline: 'Probiere eine andere Plattform aus.',
      lead: 'Auf dem Handheld nennt die Asien-Ausgabe traditionelles Chinesisch. Wechsle zur Konsole und suche die Complete-Ausgabe.',
      groups: { lang: 'Textsprache', platform: 'Plattform' },
      clear: 'Filter löschen',
      none: 'Keine Ausgabe gelistet',
      result: 'Passende Ausgaben · {count}',
      resultNone: 'Keine Ausgabe führt beides auf.',
      corner: 'Ausgabe',
      caption: 'The Tide Ledger · Beispielausgaben und Textsprachen',
    },
    states: {
      label: 'Belege',
      headline: 'Ordne das Datum ein.',
      lead: 'Eine Quelle zu einer geplanten Veröffentlichung sagt oft wenig darüber aus, was Spieler heute bekommen können.',
      items: [
        { title: 'Ankündigung', body: 'Bestimme das vom Publisher genannte Spiel und die Plattform.' },
        { title: 'Zeitplan', body: 'Halte das geplante Datum zusammen mit der Ankündigung fest.' },
        { title: 'Veröffentlichung', body: 'Prüfe, welche Ausgabe die Spieler tatsächlich erhielten.' },
        { title: 'Verzögerung', body: 'Suche nach einem späteren Datum desselben Publishers.' },
        { title: 'Entfernung aus dem Shop', body: 'Ein Shop kann das Angebot entfernen, während Spieler noch ein Exemplar besitzen.' },
      ],
    },
    languages: {
      label: 'Sprache',
      headline: 'Sieh über den übersetzten Titel hinaus.',
      lead: 'Kannst du die Menüs lesen, die Dialoge hören oder den Untertiteln folgen? Prüfe die Sprache jedes Teils, den du brauchst.',
      items: [
        { title: 'Enthaltener Text', body: 'Sieh dir die Ausgabe für deine Plattform und Region an.' },
        { title: 'Separater Patch', body: 'Prüfe Ausgangsausgabe, Übersetzer und Umfang der übersetzten Handlung.' },
        { title: 'Späteres Update', body: 'Prüfe, welche Version die Sprache hinzugefügt hat, bevor du dich darauf verlässt.' },
      ],
    },
    bundles: {
      label: 'Inhalt',
      headline: 'Sieh dir die Complete-Ausgabe genauer an.',
      lead: 'In diesem Beispiel enthält das Paket Grundspiel, Erweiterung und Soundtrack. Ein Remake und eine Mod haben eigene Anforderungen.',
      tiles: [
        { title: 'Complete', body: 'Ein Konsolenpaket' },
        { title: 'Hauptspiel', body: 'Die Hafengeschichte' },
        { title: 'Erweiterungen', body: 'Ein neues Kapitel am Leuchtturm' },
        { title: 'Soundtrack', body: 'Die Aufnahme des Trios' },
        { title: 'Remake', body: 'Eine eigenständige Neuerzählung' },
        { title: 'Mod', body: 'Erfordert die ursprüngliche PC-Ausgabe' },
      ],
      caption: 'Beispielinhalt für The Tide Ledger. Prüfe das Angebot für deine Ausgabe.',
    },
    requirements: {
      label: 'Kompatibilität',
      headline: 'Prüfe, auf welche Version sich der Beleg bezieht.',
      lead: 'Die Spezifikationen des Publishers und die Erfahrung eines Spielers beantworten unterschiedliche Fragen.',
      tiles: [
        { title: 'Publisher', body: 'Zielplattform und Anforderungen' },
        { title: 'Spielerbericht', body: 'Getestete Hardware, Einstellungen und Version' },
        { title: 'Unbekannt', body: 'Keine Belege für diese Konfiguration' },
      ],
    },
    offers: {
      text: 'Derselbe Titel',
      more: 'kann eine andere Installation erfordern.',
      note: 'Vergleiche vor der Wahl einer Mod die Paketanforderungen mit deiner Version.',
    },
    closing: 'Verfolge eine Ausgabe vom Katalog bis auf dein Gerät.',
  },

  store: {
    hero: {
      headline: 'Finde das Zusatzkapitel.',
      lead: 'Der Leuchtturm ist im Konsolenpaket enthalten. Dein PC-Exemplar endet am Hafen. Prüfe die Anforderungen der separaten Erweiterung.',
    },
    checkout: {
      label: 'Paketinhalt',
      headline: 'Prüfe, was zum Spiel gehört.',
      lead: 'Beginne unter „Inhalt“ bei der Ausgabe für deine Plattform. Der Paketname ist nur ein Hinweis.',
      items: [
        { title: 'Grundspiel', body: 'Suche die ursprüngliche Geschichte in der Liste.' },
        { title: 'Erweiterung', body: 'Prüfe, ob das Zusatzkapitel eigenständig läuft.' },
        { title: 'Plattform', body: 'Prüfe, ob das Paket für dein Gerät gedacht ist.' },
        { title: 'Region', body: 'Prüfe die Ausgabe für die Region, in der du dein Exemplar erhalten hast.' },
        { title: 'Sprache', body: 'Achte neben der Hauptgeschichte auch auf die Sprache des Zusatzkapitels.' },
        { title: 'Spielversion', body: 'Vergleiche die benötigte Version mit deiner Installation.' },
        { title: 'Weitere Pakete', body: 'Prüfe, ob eine Laufzeitumgebung oder ein zweiter Zusatzinhalt fehlt.' },
        { title: 'Quelle', body: 'Suche einen Verweis auf die Versionshinweise des Publishers.' },
      ],
    },
    purchase: {
      label: 'Ein Beispiel',
      headline: 'Folge einem Sprachpaket zu seinen Anforderungen.',
      lead: 'Paket und Spiel haben unterschiedliche Versionsnummern. Prüfe sie zusammen.',
      steps: [
        { title: 'Spiel', body: 'The Tide Ledger' },
        { title: 'Ausgabe', body: 'PC Standard' },
        { title: 'Zusatzinhalt', body: 'Lighthouse' },
        { title: 'Paket', body: 'Version 3.1' },
        { title: 'Benötigt', body: 'Spiel 1.0' },
        { title: 'Prüfen', body: 'Installierte Version' },
      ],
    },
    keep: {
      label: 'Sprachpakete',
      headline: 'Finde eine separat verkaufte Übersetzung.',
      lead: 'Im Spieleleitfaden zeigt „Ausgaben“ die für jede Ausgabe genannten Sprachen. Eine separate Übersetzung kann in diesen Ergebnissen fehlen.',
      more: 'Wähle deine Plattform und „Alle Sprachen anzeigen“. Öffne die Ausgabe und prüfe „Patches, Sprachpakete und weitere Pakete“.',
    },
    privacy: {
      text: 'Ein Kauf kann schon in der Bibliothek stehen,',
      more: 'bevor das Spiel auf diesem Computer ankommt.',
      note: 'Ein Vermerk zum Kaufort hilft dir, dein Exemplar wiederzufinden. Den Download regelt weiterhin der Shop.',
    },
    refuses: {
      label: 'Vier mögliche Ergebnisse',
      headline: 'Entscheide, was dir noch fehlt.',
      items: [
        { title: 'Enthalten', body: 'Das Paket nennt das Kapitel und die gewünschte Sprache.' },
        { title: 'Separat', body: 'Das Kapitel braucht ein Paket für deine Ausgabe.' },
        { title: 'Andere Version', body: 'Das Paket nennt eine ältere Spielversion. Prüfe die Kompatibilitätshinweise des Autors.' },
        { title: 'Unbestätigt', body: 'Im Angebot fehlt die benötigte Version. Suche eine weitere Quelle.' },
      ],
    },
    closing: 'Prüfe vor der Paketwahl das Grundspiel.',
  },

  library: {
    hero: {
      headline: 'Ein Titel, zwei Installationen.',
      lead: 'Du hast eine Übersetzung und das Original auf demselben PC. In welcher Installation liegt der Spielstand vom letzten Sonntag?',
    },
    status: {
      label: 'Den richtigen Eintrag finden',
      headline: 'Beginne mit der Frage, die du beantworten möchtest.',
      items: [
        { title: 'Welche Ausgabe', body: 'Der Katalog nennt Plattform und Version.' },
        { title: 'Welches Exemplar', body: 'In der Bibliothek hältst du für dich fest, welche Ausgabe du wo erhalten hast.' },
        { title: 'Welche Installation', body: 'Der Launcher speichert Programm, Arbeitsordner und Speicherorte der Spielstände für jedes lokale Exemplar.' },
        { title: 'Welche Route', body: 'Das Lesetagebuch einer Visual Novel gehört zu einer Installation.' },
        { title: 'Wie lange', body: 'Footprints kann neben einzelnen Sitzungen die Gesamtspielzeit einer Plattform festhalten.' },
      ],
    },
    slots: {
      label: 'Notizen eines Spielers',
      headline: 'Gib jedem Exemplar einen Platz.',
      lead: 'Dasselbe Abenteuer kann auf einem Spielmodul und in zwei verschiedenen Ordnern eines PCs liegen.',
      columns: ['Exemplar', 'Veröffentlichung', 'Letzter Besuch'],
      rows: [
        { slot: 'Spielmodul', release: 'Handheld, Asien', state: 'Überfahrt abgeschlossen' },
        { slot: 'Original', release: 'PC, Version 1.0', state: 'Am Kai angekommen' },
        { slot: 'Übersetzung', release: 'PC, Version 1.2', state: 'Leuchtturm erreicht' },
      ],
      caption: 'Notizen eines fiktiven Spielers. Ein Kaufbeleg allein verrät nichts über die letzte Szene.',
    },
    together: {
      label: 'Eine Sammlung',
      headline: 'Behalte den Rest der Geschichte im Blick.',
      lead: 'Eine Lesegruppe könnte den Roman lesen, die Folge ansehen und die Adaption spielen. Jedes Medium bietet der Gruppe einen anderen Treffpunkt.',
      tiles: [
        { to: 'games', name: 'Spiel', at: 'Leuchtturmkapitel' },
        { to: 'books', name: 'Roman', at: 'Der Brief' },
        { to: 'anime', name: 'Anime', at: 'Folge 8' },
        { to: 'manga', name: 'Manga', at: 'Kapitel 11' },
        { to: 'visual-novels', name: 'Visual Novel', at: 'Die Route des Malers' },
      ],
      caption: 'Vorgeschlagene Stationen in The Tide Ledger.',
    },
    playtime: {
      label: 'Spielzeit',
      headline: 'Prüfe, ob sich Einträge überschneiden.',
      lead: 'Eine Plattform meldet 90 Stunden Spielzeit. Dein Laptop hat auch die Sitzung vom Sonntag erfasst. Die Plattform zählt sie vielleicht schon mit.',
      items: [
        { title: 'Gesamtzeit der Plattform', body: 'Halte die Gesamtzeit mit ihrer Quelle fest.' },
        { title: 'Lokaler Durchlauf', body: 'Notiere Installation und Zeit auf diesem Gerät.' },
        { title: 'Fehlende Startzeit', body: 'Gib Tag oder Dauer an, wenn du dich nur daran erinnerst.' },
        { title: 'Gemeinsam genutzter Computer', body: 'Wähle nur deine eigenen abgeschlossenen Durchläufe, bevor du sie an Footprints sendest.' },
      ],
      note: 'Ein Zeiteintrag allein verrät dir nicht, ob die Geschichte abgeschlossen ist.',
    },
    takeout: {
      text: 'Beim Verschieben eines Spiels',
      more: 'können Spielstände zurückbleiben.',
      note: 'Der Launcher ist für Windows x64 in Entwicklung. Seine Anleitung erklärt, wie du nach einem Umzug die Installationsordner prüfst.',
    },
    closing: 'Finde die Installation mit deinem letzten Spielstand.',
  },

  reviews: {
    hero: {
      headline: 'Sag, welche Version du gespielt hast.',
      lead: 'Deine Rezension beschreibt ein Speicherproblem. Eine Woche später behob ein Update den Fehler. Mit der Versionsnummer bleiben beide Angaben nachvollziehbar.',
    },
    versions: {
      label: 'Ein Versionsverlauf',
      headline: 'Eine Fehlerbehebung ändert die Empfehlung.',
      lead: 'Vergleiche, was die Spieler ausprobiert haben, bevor du einen Widerspruch in ihren Berichten vermutest.',
      tiles: [
        { title: '1.0', body: 'Speichern am Kai schlägt fehl' },
        { title: '1.1', body: 'Der Patch behebt den Speicherfehler' },
        { title: '1.2', body: 'Fügt ein Kapitel hinzu' },
        { title: '2.0', body: 'Ändert die Karte' },
        { title: 'Complete', body: 'Enthält die Erweiterung' },
      ],
      caption: 'Ein fiktiver Versionsverlauf für The Tide Ledger.',
    },
    who: {
      label: 'Publikum',
      headline: 'Lies die Frage hinter einer Bewertung.',
      lead: 'Einer Gruppe geht es vielleicht um die Qualität der Übersetzung. Eine andere bewertet womöglich das ganze Abenteuer.',
      items: [
        { title: 'Gegenstand', body: 'Prüfe, welche Ausgabe oder welches Werk die Person bewertet hat.' },
        { title: 'Gruppe', body: 'Sieh nach, von wem die Bewertung stammt.' },
        { title: 'Belege', body: 'Lies die zugehörige Rezension, um das Urteil zu verstehen.' },
      ],
    },
    targets: {
      label: 'Schwerpunkt',
      headline: 'Gib anderen Spielern ein hilfreiches Detail.',
      lead: 'Wähle den Teil deiner Spielerfahrung, den du beschreiben möchtest.',
      tiles: [
        { title: 'Geschichte', body: 'Die Entscheidung am Kai' },
        { title: 'Übersetzung', body: 'Der Wortlaut des Briefs' },
        { title: 'Umsetzung', body: 'Das Klavier und die Hafenglocken' },
        { title: 'Veröffentlichung', body: 'Die Behebung des Speicherfehlers auf dem PC' },
        { title: 'Interpretation', body: 'Die Stimme des Kapitäns in der Synchronfassung' },
      ],
    },
    rules: {
      label: 'Eine Rezension schreiben',
      headline: 'Gib eine überprüfbare Empfehlung.',
      items: [
        { title: 'Konfiguration nennen', body: 'Gib die getestete Plattform und Version an.' },
        { title: 'Zusatzinhalte nennen', body: 'Eine Erweiterung kann erklären, warum du ein anderes Ende gesehen hast.' },
        { title: 'Spoiler markieren', body: 'Warne, bevor du die letzte Entscheidung besprichst.' },
        { title: 'Beobachtung datieren', body: 'Nach einem späteren Update erleben andere Spieler die Stelle vielleicht anders.' },
      ],
    },
    talk: {
      text: 'Eine Rezension beschreibt deine Erfahrung.',
      more: 'Eine Korrektur braucht eine Quelle.',
      note: 'Schlage im Wiki eine Änderung der aufgeführten Anforderungen vor. Nenne die Quelle für die korrigierte Version.',
    },
    closing: 'Wähle das passende Publikum für deine Rezension.',
  },

  guides: {
    hero: {
      headline: 'Ein Hinweis für eine Version.',
      lead: 'Das Boot fehlt am Kai. Prüfe Kapitel und Spielausgabe, bevor du die Lösung verrätst.',
    },
    fog: {
      label: 'Ein erster Hinweis',
      headline: 'Hebe die Antwort für später auf.',
      lead: 'Sag dem Spieler, in welche Richtung er schauen soll. Setze die vollständige Lösung mit deutlicher Warnung in einen eigenen Abschnitt.',
    },
    guides: {
      label: 'Versionen',
      headline: 'Auf der erweiterten Karte liegt die Anlegestelle woanders.',
      lead: 'Ein Leitfaden für Version 1.0 schickt Spieler nach Osten. In Version 2.0 öffnet sich im Westen ein Steg.',
      more: 'Gib für jede Version eine eigene Wegbeschreibung und erwähne, ob du die Leuchtturmerweiterung genutzt hast.',
    },
    rules: {
      label: 'Wiki',
      headline: 'Mach aus einer Spielerbeobachtung eine Korrektur.',
      items: [
        { title: 'Ausgabe finden', body: 'Bestimme die betreffende PC-Version und die Zusatzinhalte.' },
        { title: 'Quelle suchen', body: 'Suche die Karte in den Versionshinweisen.' },
        { title: 'Eintrag prüfen', body: 'Vergleiche die vorhandene Ortsangabe mit dieser Quelle.' },
        { title: 'Änderung vorschlagen', body: 'Gib die Version an und verweise auf die passende Karte.' },
        { title: 'Ergebnis prüfen', body: 'Verfolge den Vorschlag unter „Verlauf“ und gehe auf weitere Belege ein.' },
      ],
    },
    adaptations: {
      label: 'Andere Fassungen',
      headline: 'Folge dem Boot durch die Adaptionen.',
      lead: 'Der ursprüngliche Roman beschreibt einen Brief. Im Spiel kannst du ihn versiegelt lassen. Verfolge jede Szene bis zu dem Werk, das sie erzählt.',
      chain: [
        { to: 'books', name: 'Roman', line: 'Der Brief erreicht den Hafen' },
        { to: 'manga', name: 'Manga', line: 'Der Maler reist ins Landesinnere', rel: 'Nach dem Roman' },
        { to: 'anime', name: 'Anime', line: 'Am Kai erklingt ein Klavier', rel: 'Nach dem Roman' },
        { to: 'visual-novels', name: 'Visual Novel', line: 'Der Brief öffnet eine Route', rel: 'Nach dem Roman' },
        { to: 'games', name: 'Spiel', line: 'Das Boot legt im Morgengrauen ab', rel: 'Nach dem Anime' },
      ],
      note: 'Eine empfohlene Reihenfolge kann von der Veröffentlichungsreihenfolge abweichen. Erkläre deine Wahl.',
      caption: 'Ein Beispiel aus den fiktiven Werken von The Tide Ledger.',
    },
    zone: {
      text: 'Ein Club kann Routen vergleichen',
      more: 'und einen Leitfaden mit Neulingen teilen.',
      note: 'Nutze einen Realm für die Diskussion. Eine Zone kann den Leitfaden und seine Lesereihenfolge vorstellen.',
    },
    closing: 'Nenne die Version, auf die sich eine Korrektur stützt.',
  },

  creators: {
    hero: {
      headline: 'Nenne den Künstler des Sprites.',
      lead: 'Der Leuchtturmwärter erscheint auf einem Titelbildschirm und in einem Spiel. Beginne mit der Grafik und prüfe dann, welche Version das Spiel nutzt.',
    },
    rights: {
      label: 'Grafikressourcen',
      headline: 'Verfolge das Bild bis zur Quelle.',
      items: [
        { title: 'Grafik', body: 'Bestimme die ursprüngliche Illustration oder den Spritebogen.' },
        { title: 'Urheber', body: 'Halte den angegebenen Namen und die Rolle beim Werk fest.' },
        { title: 'Version', body: 'Prüfe Dateiformat und Größe in dieser Ausgabe.' },
        { title: 'Bedingungen', body: 'Suche die angegebenen Bedingungen für genau die Datei, die du nutzen möchtest.' },
      ],
    },
    ledger: {
      label: 'Ein Spritebogen',
      headline: 'Gleiche das Raster mit der Datei ab.',
      rows: [
        { label: 'Der Leuchtturmwärter' },
        { label: '128 × 64 px', op: 'Bogen' },
        { label: '4 × 2', op: 'Raster' },
        { label: '32 × 32 px', op: 'Zelle' },
        { label: '8 Zellen', op: 'Gesamt', total: true },
        { label: '6 Einzelbilder im Gehzyklus' },
      ],
      note: 'Ein Bogen mit acht Zellen kann eine Animation aus sechs Bildern enthalten. Zwei Zellen können Posen für eine andere Szene zeigen.',
      reserve: 'Eine größere Fassung mit demselben Raster kann andere Zellmaße haben.',
      caption: 'Beispielgrafik aus The Tide Ledger.',
    },
    name: {
      label: 'Mitwirkende',
      headline: 'Folge einem Namen durch mehrere Werke.',
      lead: 'Derselbe Künstler kann ein Cover zeichnen und eine Figur für die Adaption entwerfen. Jeder Eintrag sollte die jeweilige Rolle beschreiben.',
      tiles: [
        { to: 'games', name: 'Spiel', role: 'Spritezeichner' },
        { to: 'books', name: 'Roman', role: 'Coverkünstler' },
        { name: 'Soundtrack', role: 'Plattenhüllenillustrator' },
        { to: 'anime', name: 'Anime', role: 'Figurendesigner' },
      ],
      caption: 'Mögliche Rollen eines einzigen Künstlers.',
    },
    home: {
      label: 'Versionen',
      headline: 'Hinterlasse dem nächsten Künstler einen hilfreichen Verweis.',
      lead: 'Gib der Grafik einen Titel, nenne den Urheber und verlinke die im Spiel verwendete Version.',
      more: 'Ändert eine spätere Ausgabe das Raster, halte die neuen Maße bei dieser Version fest und bewahre die frühere Quelle auf.',
    },
    rules: {
      text: 'Eine Vorschau hilft beim Erkennen der Grafik.',
      more: 'Für die Datei gelten eigene Bedingungen.',
      note: 'Prüfe die Quelle der Datei selbst. Für eine Galerievorschau können andere Bedingungen gelten.',
    },
    closing: 'Vergleiche die Grafik mit deiner Datei.',
  },
};

export default {
  id: 'games',
  base: '/games/',
  name: 'Spiel',
  theme: { kind: 'games' },
  next: 'software',
  pages: [
    {
      slug: '',
      label: 'Überblick',
      meta: {
        title: 'Spiele nach Ausgabe und Plattform',
        description:
          'Probiere die Ausgabentabelle eines fiktiven Adventures aus. Wähle Sprache und Plattform und prüfe dann den Inhalt dieser Ausgabe.',
      },
    },
    {
      slug: 'releases',
      label: 'Ausgaben',
      meta: {
        title: 'Wähle eine Spielausgabe, die du spielen kannst',
        description:
          'Prüfe Region, Plattform, Sprache und enthaltene Kapitel derselben Ausgabe, bevor du nach einem Patch suchst.',
      },
    },
    {
      slug: 'store',
      label: 'Zusatzinhalte',
      meta: {
        title: 'Inhalt eines Spielpakets prüfen',
        description:
          'Sieh, was mit dem Grundspiel geliefert wird, ob eine Erweiterung ein weiteres Paket braucht und welche Version ein Sprachpaket erfordert.',
      },
    },
    {
      slug: 'library',
      label: 'Spielebibliothek',
      meta: {
        title: 'Das richtige Spielexemplar finden',
        description:
          'Unterscheide einen Kauf in der Bibliothek von lokalen Installationen, Spielständen und Mods im Launcher.',
      },
    },
    {
      slug: 'reviews',
      label: 'Rezensionen',
      meta: {
        title: 'Die gespielte Version besprechen',
        description:
          'Nenne in deiner Rezension Plattform und Version, damit andere Spieler prüfen können, ob eine Änderung sie betrifft.',
      },
    },
    {
      slug: 'guides',
      label: 'Leitfäden',
      meta: {
        title: 'Einen Leitfaden für eine bestimmte Spielversion schreiben',
        description:
          'Bestimme Szene, Ausgabe und optionale Inhalte, bevor du einen Hinweis gibst oder eine Korrektur vorschlägst.',
      },
    },
    {
      slug: 'creators',
      label: 'Entwickler',
      meta: {
        title: 'Die Künstler eines Spiels nennen',
        description:
          'Verfolge ein Sprite von der Szene bis zu Urheber, Dateiversion und Quelle.',
      },
    },
  ],
  strings,
} satisfies MiniSite<GamesStrings>;
