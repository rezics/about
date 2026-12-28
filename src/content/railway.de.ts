export const railway = {
  description: 'REZICS ist ein gemeinsamer Index für Werke, Menschen und Ideen über Sprach- und Fachgrenzen hinweg. Folge den Spuren, prüfe Quellen und trage deine Entdeckungen ein.',
  alt: 'Hinter einem Tor aus Buchstaben steigen Wörter von den Gleisen auf und bilden eine Sternkarte. Durch das Okular sieht man eine Bibliothek. Der Kompass auf einem Buchdeckel wird zur Bahnhofsuhr. Hinter dem Bahnhof formt sich aus dem Morgenlicht eine Feder und schreibt die erste Zeile aufs Papier.',
  cover: 'Die Geschichte, die du liebst. Hinter dem Tor aus Schrift führen die Gleise in die Ferne.',
  title: [ 'Die Geschichte,', 'die du liebst.' ],
  intro: 'Ein offener Index für Werke und die Menschen dahinter',
  start: 'Zur Geschichte',
  jump: 'Alle Produkte',
  calm: 'Ohne Bewegung lesen',
  calmShort: 'Standbilder',
  again: 'Reise beginnen',
  acts: [ 'Start', 'Entdecken', 'Bibliothek', 'Gemeinschaft', 'Schreiben' ],
  catalogue: {
    passages: [ 'Die letzte Seite', 'Die Geschichte geht weiter' ],
    action: 'Weiter entdecken'
  },
  compare: { heading: [ 'Wohin geht', 'es weiter?' ] },
  wiki: {
    heading: [ 'Von einem Werk,', 'das du liebst, zum nächsten.' ],
    action: 'Im Index stöbern'
  },
  library: {
    label: 'Bibliothek',
    summary: 'Ein Exemplar speichern und eine Textstelle wiederfinden',
    heading: [ 'Deine Leseliste', 'Dein Lesezeichen' ],
    action: 'Regale und Lesefortschritt'
  },
  realms: { heading: [ 'Du magst es', 'also auch.' ], action: 'Gleichgesinnte finden' },
  studio: { heading: [ 'Diese Seite', 'gehört dir.' ], action: 'Werkzeuge zum Schreiben' },
  return: { heading: 'Fortsetzung folgt', action: 'Alle Produkte entdecken' }
} as const;

export const lines = [
  'Jede Seite führt in eine neue Geschichte.    ',
  'Die Geschichte, die du liebst.    Fortsetzung folgt    ',
  'Spiele    /    Animation    /    Wissenschaft    /    Film    /    Bücher    /    Menschen    /    Orte    /    Ideen    ',
  'Viele Sprachen, eine Welt. Menschen begegnen sich in den Werken, die sie lieben.    ',
  'Deine Leseliste    Dein Lesezeichen    Wo beginnt deine nächste Geschichte?    ',
  'Die letzte Seite    Die Geschichte geht weiter    Du magst es also auch.    ',
  'Diese Seite gehört dir.    Ein offener Index für Werke und die Menschen dahinter    '
] as const;

export const inscription = 'Werke  ·  Menschen  ·  REZICS  ·  Orte  ·  Ideen  ·  ' as const;

export const fields = [ 'Spiele', 'Wissenschaft', 'Menschen', 'Orte', 'Film', 'Bücher' ] as const;
