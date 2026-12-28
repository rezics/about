import type { MiniSite } from '../schema';
import type { EngineStrings } from './engine';

export default {
  id: 'engine',
  base: '/engine/',
  name: 'So funktioniert es',
  next: 'universal-index',
  pages: [
    {
      slug: '',
      label: 'Übersicht',
      meta: {
        title: 'So funktioniert REZICS',
        description: 'Verfolge ein fehlendes Kapitel vom Taschenbuch bis zum Leseclub. Erkunde den Katalog, vergleiche Quellen und wähle einen Arbeitsbereich für deine eigenen Texte.',
      },
    },
  ],
  strings: {
    hero: {
      headline: ['Den Spuren', 'folgen.'],
      lede: 'Ein Roman kann zwei Enden haben. Entdecke, wie REZICS Ausgaben, Kapitel und ihre Leser miteinander verbindet.',
      example: 'Dein Roman endet auf einem leeren Bahnsteig. Dein Freund erinnert sich, dass jemand aus dem Zug steigt. Ihr habt beide dasselbe Buch gelesen.',
    },
    config: {
      label: 'The Last Train',
      headline: 'Öffnet beide Exemplare.',
      lead: 'Suche das Buch in REZICS. Vergleiche unter „Ausgaben“ die Kapitel des Online-Fortsetzungsromans mit denen im Taschenbuch deines Freundes.',
      items: [
        { title: 'Online-Fortsetzungsroman', body: 'Um Mitternacht schließt der Bahnhofsvorsteher das Tor ab. Der Fahrplan ist leer.' },
        { title: 'Taschenbuch', body: 'Kurz nach Mitternacht fährt ein Zug ein. Ein Fahrgast steigt aus.' },
        { title: 'Reihenfolge prüfen', body: 'Das Taschenbuch enthält dieselben zwölf Kapitel und danach einen Ausklang mit dem Titel „The Passenger“.' },
        { title: 'Quelle prüfen', body: 'Dein Freund findet den Ausklang auf Seite 217. Das Inhaltsverzeichnis bestätigt Titel und Position.' },
        { title: 'Fund teilen', body: 'Nenne in deiner Antwort Taschenbuch und Seite. Jetzt können andere das Ende in ihrem eigenen Exemplar prüfen.' },
      ],
      note: 'Eine Lücke im Katalog kann auch bedeuten, dass noch niemand das Kapitel eingetragen hat. Prüfe das Buch, bevor du Schlüsse ziehst.',
    },
    statement: ['Ein Kapitel kann eine Seite in REZICS haben,', 'auch wenn es nur in einem gedruckten Buch steht.'],
    modules: {
      label: 'So funktioniert es',
      headline: 'Folge dem Fahrgast.',
      lead: 'Der Ausklang gibt deinem Club ein neues Ende zum Diskutieren. Einem Autor liefert er eine Idee für eine weitere Geschichte.',
      roles: {
        'universal-index': 'Ausgabe mit dem Ausklang finden',
        community: 'Fragen, wer den Fahrgast gesehen hat',
        zones: 'Leseführer für den Club erstellen',
        create: 'Ein anderes Ende schreiben',
        trust: 'Belege prüfen',
      },
    },
    picker: {
      label: 'Arbeitsbereiche',
      headline: 'Bring deine eigene Frage mit.',
      lead: 'Wähle eine Aufgabe, um die Anleitung zu öffnen. REZICS ist in Entwicklung. Im Mittelpunkt der ersten Version stehen Bücher und gehostete Romane.',
      legend: 'Anleitungen zu Arbeitsbereichen',
      listTitle: '{kind} erkunden',
      link: 'Mehr über {kind} lesen',
      note: 'Setze ein Lesezeichen für einen Arbeitsbereich, um beim nächsten Mal dort zu beginnen. Teile deine fertige Arbeit über den Link zum Ergebnis.',
    },
    parts: {
      label: 'Über Bücher hinaus',
      headline: 'Eine Spur kann in ein anderes Gebiet führen.',
      lead: 'Stell dir vor, du entdeckst den Bahnhof in einem Film wieder oder hörst seine Abfahrtsmelodie in einem Spiel. Bei diesen Fragen könnte ein breiterer Index helfen.',
      toggle: 'Weitere Verbindungen erkunden',
      example: 'Zum Beispiel',
      examples: {
        identity: 'Ein Romanautor schreibt auch ein Spiel. Welche Mitwirkungen gehören zu ihm?',
        names: 'Welchen Namen hat der Übersetzer dem Bahnhof gegeben?',
        editions: 'Welcher Druck enthält die Karte auf dem Vorsatzpapier?',
        credits: 'Wer hat die Melodie komponiert und wer hat sie gespielt?',
        relations: 'Welche Adaption übernimmt die Schlussszene aus dem Taschenbuch?',
        facets: 'Welche übersetzten Krimis spielen in Nachtzügen?',
        ratings: 'Hat der Club die Geschichte oder die Übersetzung bewertet?',
        discussion: 'Welche Leser haben einen zweiten Fahrgast bemerkt?',
        wiki: 'An welcher Textstelle erhält der Bahnhof seinen Namen?',
        lists: 'Würdest du den Ausklang vor oder nach dem Film lesen?',
        progress: 'Wo hast du im Fortsetzungsroman aufgehört, bevor du zur Druckausgabe gewechselt bist?',
        follow: 'Möchtest du Neuigkeiten vom Autor oder Diskussionen zum Buch sehen?',
        offers: 'Welche Ausgabe führt ein bestimmter Laden?',
        specs: 'Funktioniert die interaktive Adaption auf deinem Gerät?',
        schedule: 'Wann trifft sich der Leseclub, um das letzte Kapitel zu besprechen?',
      },
    },
    closing: 'Finde einen Einstieg.',
  },
} satisfies MiniSite<EngineStrings>;
