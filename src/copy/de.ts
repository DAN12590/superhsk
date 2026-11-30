import type { Copy } from './en';

export default {
  title: 'SuperHSK — Chinesisch lernen von null bis HSK 6',
  description: 'Ein kompletter Kurs für Mandarin-Chinesisch auf Android, vom ersten Wort bis HSK 6: Töne, Schriftzeichen Strich für Strich, Rollenspiele mit KI und Prüfungen im HSK-Stil. Der ganze Kurs ist kostenlos.',
  badge: { small: 'Bald bei', big: 'Google Play' },
  hero: {
    title: 'Chinesisch lernen von null bis HSK 6.',
    lead: 'Ein kompletter Kurs für die Hosentasche: Lektionen in der richtigen Reihenfolge, Töne, Schriftzeichen und echte Gespräche. Ein paar Minuten am Tag reichen.',
    chips: ['Der ganze Kurs, kostenlos', '10 Minuten am Tag', 'Funktioniert offline'],
  },
  ribbon: ['hallo', 'danke', 'Freund', 'Kaffee', 'lernen', 'heute', 'mögen', 'China', 'reisen', 'nur Mut!'],
  tour: {
    title: 'Alles, was du brauchst, in einer App',
    steps: [
      ['Lektionen, die aufeinander aufbauen', 'Jede Lektion bringt dir ein paar neue Wörter bei, mit Aussprache, Tönen und einem Trick, um dir das Zeichen zu merken, und verwendet sie dann in echten Sätzen.'],
      ['Trainiere dein Gehör', 'Hör zu und wähle den Ton, den du hörst. Das Training beginnt leicht und wird schwieriger, je besser du wirst.'],
      ['Schreib mit dem Finger', 'Zeichne jedes Schriftzeichen Strich für Strich nach. Die App prüft die Reihenfolge und die Richtung jedes Strichs.'],
      ['Sprich vom ersten Tag an', 'Rollenspiele mit einer KI in jeder Einheit: Essen bestellen, nach dem Weg fragen, mit einem Freund diskutieren. Wenn du nicht weiterweißt, bekommst du einen Tipp.'],
      ['Ein Lehrer, wenn du ihn brauchst', 'Frag Laoshi, den KI-Tutor, zu jedem Wort und jeder Übung: warum etwas falsch ist, eine einfachere Erklärung, mehr Beispiele.'],
      ['Übe, was du willst', 'Grammatik, Lesetexte nach Niveau, eine Bibliothek mit Geschichten, das Tontraining und das Schreiben, wann immer du Lust hast.'],
    ],
  },
  stats: { label: 'Der Kurs in Zahlen', items: [['162', 'Einheiten'], ['1800', 'Lektionen'], ['6', 'HSK-Stufen'], ['10', 'Sprachen']] },
  free: {
    title: 'Der ganze Kurs ist kostenlos.',
    text: 'Jede Einheit, jede Prüfung und jede Wiederholung, vom ersten 你好 bis HSK 6, ohne Lektionen hinter einer Bezahlschranke. Pro ist optional und bietet Extras wie keine Werbung und HSK-Probeprüfungen.',
  },
  try: {
    title: 'Probier es jetzt aus',
    lead: 'Sieh zu, wie 学中文 Strich für Strich geschrieben wird, und schreib dann selbst 学 in das leere Kästchen.',
    caption: 'xué Zhōngwén · Chinesisch lernen',
    yourTurn: 'Du bist dran: Schreib 学 Strich für Strich in das leere Kästchen.',
    done: 'Sehr gut. So übst du jedes Zeichen in der App.',
    again: 'Noch einmal schreiben',
  },
  tones: {
    title: 'Vier Töne ändern das Wort',
    lead: 'Dieselbe Silbe bedeutet je nach Ton vier verschiedene Dinge. Tippe auf jede, um sie zu hören.',
    meanings: ['Mutter', 'Hanf', 'Pferd', 'schimpfen'],
  },
  build: {
    title: 'Schriftzeichen bestehen aus Bausteinen',
    lead: 'Viele Zeichen verwenden dieselben Teile. Wer 木 lernt, hat schon den halben Weg zu 林 und 森 geschafft. Die App zeigt dir diese Bausteine nach und nach.',
    meanings: ['Baum', 'Hain', 'Wald'],
    hint: 'Weiter scrollen',
  },
  faq: {
    title: 'Fragen',
    items: [
      ['Muss ich schon Chinesisch können?', 'Nein. Der Kurs beginnt mit den Lauten: Pinyin und den vier Tönen. Wenn du schon etwas kannst, bestehe eine Prüfung und spring weiter.'],
      ['Wie viel Zeit brauche ich am Tag?', 'Etwa zehn Minuten: die nächste Lektion, eine kurze Wiederholung und etwas Hören. Jedes Wort kommt kurz bevor du es vergisst zurück.'],
      ['Funktioniert die App ohne Internet?', 'Ja. Lektionen, Wiederholungen und das Wörterbuch funktionieren offline. Nur die KI-Übungen und die Spracherkennung brauchen eine Verbindung.'],
      ['Wann kann ich sie herunterladen?', 'SuperHSK kommt sehr bald zu Google Play, für Android-Handys.'],
    ],
  },
  final: { title: 'Fang mit 你好 an.', lead: 'Vom ersten Wort bis HSK 6, ein paar Minuten am Tag. Bald bei Google Play.' },
  intro: { skip: 'Intro überspringen' },
  nav: { home: 'Start', method: 'Methode', levels: 'Stufen', faq: 'Fragen' },
  footer: { privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', legal: 'Impressum', contact: 'Kontakt', top: 'Nach oben', language: 'Sprache', menu: 'Menü' },
} satisfies Copy;
