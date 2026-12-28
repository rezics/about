// Three fictional trails through the same index.
export const starts = [
  {
    id: 'work',
    label: 'Werk',
    question: ['Wo hast du diesen', 'Schwan schon gesehen?'],
    from: 'Nachtfahrt · Schlüsselzeichnungen',
    credit: 'Lin Cheng',
    to: 'Am anderen Ufer · Illustration',
    title: 'Am anderen Ufer',
    kind: 'Bilderbuch',
    answer: 'In einem Bilderbuch aus deiner Kindheit.',
    evidence: 'Im Abspann und im Impressum des Bilderbuchs steht derselbe Name. Lin Cheng.',
    opening: 'Der erste Schwan.',
    line: 'Der erste Schwan.',
    return: 'Jemand hat frühe Skizzen von Lin Cheng gefunden. In einer Ecke siehst du den Schwan, noch halb fertig.'
  },
  {
    id: 'person',
    label: 'Person',
    question: ['Wer schrieb', 'diesen Satz im Film?'],
    from: 'Echo · Drehbuch',
    credit: 'Shen Yu',
    to: 'Schreibt Romane als Yu Yan',
    title: 'Zugvögel',
    kind: 'Roman',
    answer: 'Du kennst ihre Bücher unter einem anderen Namen.',
    evidence: 'In der Erstausgabe steht auch der Name, unter dem sie Drehbücher schrieb.',
    opening: 'Noch ein Pseudonym.',
    line: 'Eine Autorin, zwei Namen.',
    return: 'Jemand hat ihre Briefe geordnet. Die Unterschrift verrät ein drittes Pseudonym.'
  },
  {
    id: 'question',
    label: 'Frage',
    question: ['Wo fließt der Fluss', 'aus dem Gedicht?'],
    from: 'Heimfahrt · Früherer Name',
    credit: 'Luchuan',
    to: 'Heute der Weiße Fluss',
    title: 'Wasserwege',
    kind: 'Ortschronik',
    answer: 'Heute heißt er auf der Karte Weißer Fluss.',
    evidence: 'In einer alten Ortschronik stehen beide Namen am selben Flusslauf.',
    opening: 'Hör dir den Namen an.',
    line: 'Mittendrin ein Fluss.',
    return: 'Jemand hat das Gedicht im örtlichen Dialekt aufgenommen. Zum ersten Mal hörst du den alten Flussnamen.'
  }
] as const;

export const railway = {
  description: 'REZICS ist ein gemeinsamer Index für Werke, Menschen und Ideen über Sprach- und Fachgrenzen hinweg. Folge den Spuren, prüfe Quellen und trage deine Entdeckungen ein.',
  alt: 'Die Bahn führt durch ein Tor aus Schrift in die Milchstraße. Zwei Namen decken sich. Ein Kompass wird zur Bahnhofsuhr. Jahre später steht etwas Neues am Rand.',
  cover: 'Die Geschichte, die du liebst. Hinter dem Tor aus Schrift führen die Gleise in die Ferne.',
  title: ['Die Geschichte,', 'die du liebst.'],
  intro: 'Ein Wissensverzeichnis, an dem wir alle schreiben.',
  start: 'Zur Geschichte',
  jump: 'Alle Produkte',
  calm: 'Ohne Bewegung lesen',
  calmShort: 'Standbilder',
  again: 'Reise beginnen',
  departure: 'Abfahrt',
  choose: 'Wähle einen Ausgangspunkt',
  route: 'Folge der Spur',
  acts: [
    'Abfahrt',
    'Entdecken',
    'Bewahren',
    'Wiedersehen'
  ],
  catalogue: {
    label: 'Index',
    action: 'Index erkunden'
  },
  compare: {
    label: 'Verbindungen',
    action: 'Verknüpfungen verstehen'
  },
  wiki: {
    label: 'Belege',
    heading: 'Woher kommt dieser Name?',
    action: 'Vergleichen',
    correction: 'Angabe korrigieren'
  },
  library: {
    label: 'Bibliothek',
    summary: 'Ein Exemplar speichern und eine Textstelle wiederfinden',
    heading: ['Manche Geschichten', 'liest du immer wieder.'],
    action: 'Zur Bibliothek'
  },
  realms: {
    label: 'Community',
    heading: ['In einer anderen Stadt', 'schlägt jemand dieselbe Seite auf.'],
    action: 'Communitys entdecken'
  },
  studio: {
    label: 'Schreiben',
    heading: 'Was steht da am Rand?',
    action: 'Studio erkunden'
  },
  return: {
    label: 'Rückkehr',
    kicker: 'Jahre später',
    heading: ['Deine Geschichte', 'geht weiter.'],
    action: 'Alle Produkte entdecken'
  }
} as const;

export const lines = [
  'Eine Zeile, die dir geblieben ist. Ein Name in einer anderen Sprache. Eine Frage, die dich seit Jahren begleitet. ',
  'Die Geschichte, die du liebst.    Der erste Schwan.    ',
  'Spiele    /    Animation    /    Wissenschaft    /    Film    /    Bücher    /    Menschen    /    Orte    /    Ideen    ',
  'Wer hat die Welt hinter dem Bildschirm erschaffen? Wo erschien die erste Zeichnung? ',
  'Ein Naturführer    ·    Ein Foto    ·    Ein Bleistiftstrich am Rand    ·    Ein Name im Abspann    ',
  'Eine andere Stadt, eine andere Sprache, dieselbe Frage. Irgendwo hat ein fremder Mensch eine Antwort aufgeschrieben. ',
  'Jahre später schlägt sich die Seite auf, auf der du aufgehört hast. Am Rand, von anderer Hand, etwas Neues. '
] as const;

export const inscription = 'Werke  ·  Menschen  ·  REZICS  ·  Orte  ·  Ideen  ·  ' as const;

export const fields = [
  'Spiele',
  'Wissenschaft',
  'Menschen',
  'Orte',
  'Film',
  'Bücher'
] as const;
