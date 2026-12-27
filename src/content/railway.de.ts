// A question at the bend, an answer at the crossing, a new discovery on return.
export const starts = [
  {
    id: 'work',
    label: 'Werk',
    start: 'Die Zeichnungen in deinem Lieblingsspiel kommen dir vertraut vor. Wo hast du diesen Strich schon einmal gesehen?',
    connection: 'Im Abspann findest du den Namen des Zeichners. Unter seinen Werken entdeckst du ein Bilderbuch aus deiner Kindheit. Vom Titelbild führt die Spur zurück zum Spiel.',
    opening: 'Es begann mit einer Zeichnung.',
    line: 'Am Anfang waren die Zeichnungen.',
    return: 'Öffne das Spiel, das du vor Jahren gespeichert hast. Jemand hat frühe Skizzen des Zeichners verlinkt. In der Ecke eines Blatts entdeckst du die allererste Zeichnung deiner Lieblingsfigur.',
  },
  {
    id: 'person',
    label: 'Person',
    start: 'Ein Satz im Film klingt ganz nach deiner Lieblingsautorin. Auf dem Drehbuch steht ein anderer Name. Wer hat es geschrieben?',
    connection: 'Die Autorin schrieb unter zwei Namen. Auf REZICS findest du unter beiden ihre Bücher und Filme. Bei jedem Werk steht der Name genau so wie im Original.',
    opening: 'Sie schrieb unter zwei Namen.',
    line: 'Eine Autorin, zwei Namen.',
    return: 'Kehre zum gespeicherten Eintrag der Autorin zurück. Ein Leser hat in alten Briefen ein drittes Pseudonym entdeckt. Nun kannst du eine ganz neue Seite ihres Lebens kennenlernen.',
  },
  {
    id: 'question',
    label: 'Frage',
    start: 'Ein Gedicht nennt einen Fluss, den du auf keiner Karte findest. Wie nannten ihn die Menschen hier vor hundert Jahren?',
    connection: 'In einem alten Naturführer stehen beide Namen des Flusses. Vom Gedicht aus findest du den Fluss auf der Karte. Vom Fluss aus entdeckst du das Gedicht.',
    opening: 'Der Fluss hatte einen anderen Namen.',
    line: 'Mittendrin ein Fluss.',
    return: 'Falte die gespeicherte Karte auf. Jemand hat eine Aufnahme des Gedichts in der Sprache der Region ergänzt. Zum ersten Mal hörst du den alten Namen des Flusses.',
  },
] as const;

export const railway = {
  description:
    'REZICS ist ein gemeinsamer Index für Werke, Menschen und Ideen über Sprach- und Fachgrenzen hinweg. Folge den Spuren, prüfe Quellen und trage deine Entdeckungen ein.',
  alt: 'Ein Tor aus verwobenen Buchstaben gibt den Blick auf Gleise in der Milchstraße frei. Ferne Sterne formen kurz einen Schwan und verteilen sich zu einer Karte. Hinter einem Fernrohr und einer Bibliothek leuchtet ein Bahnhof. Seine Lichter werden unter einer Schreibfeder zu Buchstaben, dann zu einem offenen Buch.',
  cover: 'REZICS. Die Geschichte, die du liebst. Ein Funke schwebt über Gleisen unter einem Tor aus verwobenen Buchstaben.',
  title: ['Die Geschichte,', 'die du liebst.'],
  intro: 'REZICS ist ein gemeinsamer Wissensindex. Entdecke, wie Werke, Menschen und Ideen über Sprach- und Fachgrenzen hinweg zusammenhängen.',
  start: 'Folge dem Licht',
  jump: 'Alle Produkte',
  calm: 'Ohne Bewegung lesen',
  calmShort: 'Standbilder',
  again: 'Reise beginnen',
  departure: 'Abfahrt',
  choose: 'Wähle einen Ausgangspunkt',
  route: 'Folge der Spur',
  map: ['Orte', 'Worlds', 'Ereignisse'],
  catalogue: {
    label: 'Index',
    kicker: 'Der Index',
    heading: ['Fang an,', 'wo du willst.'],
    action: 'Index erkunden',
  },
  compare: {
    label: 'Verbindungen',
    kicker: 'Über Fachgrenzen hinweg',
    heading: ['Was gehört', 'zusammen?'],
    action: 'Verknüpfungen verstehen',
  },
  wiki: {
    label: 'Belege',
    kicker: 'Gemeinsames Wissen',
    heading: ['Schau', 'genauer hin.'],
    text: 'Woher wissen wir, dass es diese Verbindung gibt? Vergleiche Einträge nebeneinander, prüfe die Quelle jeder Aussage und schlage im Wiki eine Korrektur vor.',
    action: 'Vergleichen',
    correction: 'Angabe korrigieren',
  },
  library: {
    label: 'Bibliothek',
    kicker: 'Deine Bibliothek',
    summary: 'Ein Exemplar speichern und eine Textstelle wiederfinden',
    heading: ['Merk dir', 'die Stelle.'],
    text: 'Erfasse die Ausgabe aus deinem Regal, auch wenn es sie nur gedruckt gibt. Lies verfügbare Kapitel hier und mach dort weiter, wo du aufgehört hast. Deine Notizen bleiben privat.',
    action: 'Zur Bibliothek',
  },
  realms: {
    label: 'Community',
    kicker: 'Realms',
    heading: ['Finde', 'deine Leute.'],
    text: 'Ein Übersetzerkreis und ein Geschichtsverein können denselben Katalog nutzen. Jede Gruppe bringt eigene Fragen, Diskussionen und Rezensionen mit.',
    action: 'Communitys entdecken',
  },
  studio: {
    label: 'Schreiben',
    kicker: 'Studio',
    heading: ['Schreib die', 'nächste Zeile.'],
    text: 'Beginne mit einem privaten Entwurf. Veröffentliche ein Kapitel, wenn es fertig ist. Eine Redaktion kann es in eine andere Sammlung aufnehmen. Dein Name und die genaue Fassung bleiben erhalten.',
    action: 'Studio erkunden',
  },
  return: {
    label: 'Rückkehr',
    kicker: 'Jahre später',
    heading: ['Schau noch', 'einmal hin.'],
    action: 'Alle Produkte entdecken',
  },
} as const;

// The hills, the manuscript and the open volume are set in the same type.
export const lines = [
  'Eine Zeile, die dir geblieben ist. Ein Name in einer anderen Sprache. Eine Frage, die dich seit Jahren begleitet. ',
  'Die Geschichte, die du liebst. Ein Lichtpunkt in der Ferne und die erste Zeile einer Reise. ',
  'Spiele    /    Animation    /    Wissenschaft    /    Film    /    Bücher    /    Menschen    /    Orte    /    Ideen    ',
  'Wer hat die Welt hinter dem Bildschirm erschaffen? Wo erschien die erste Zeichnung? ',
  'Ein Naturführer    ·    Ein Foto    ·    Ein Bleistiftstrich am Rand    ·    Ein Name im Abspann    ',
  'Eine andere Stadt, eine andere Sprache, dieselbe Frage. Irgendwo hat ein fremder Mensch eine Antwort aufgeschrieben. ',
  'Jahre später schlägt sich die Seite auf, auf der du aufgehört hast. Am Rand, von anderer Hand, etwas Neues. ',
] as const;

export const inscription = 'Werke  ·  Menschen  ·  REZICS  ·  Orte  ·  Ideen  ·  ';
export const fields = ['Spiele', 'Wissenschaft', 'Menschen', 'Orte', 'Film', 'Bücher'];
