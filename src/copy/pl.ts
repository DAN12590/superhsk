import type { Copy } from './en';

export default {
  title: 'SuperHSK — Naucz się chińskiego od zera do HSK 6',
  description: 'Kompletny kurs chińskiego mandaryńskiego na Androida, od pierwszego słowa do HSK 6: tony, znaki kreska po kresce, scenki z AI i egzaminy w stylu HSK. Cały kurs jest darmowy.',
  badge: { small: 'Już wkrótce w', big: 'Google Play' },
  hero: {
    title: 'Naucz się chińskiego od zera do HSK 6.',
    lead: 'Kompletny kurs w Twoim telefonie: lekcje we właściwej kolejności, tony, znaki i prawdziwe rozmowy. Wystarczy kilka minut dziennie.',
    chips: ['Cały kurs za darmo', '10 minut dziennie', 'Działa offline'],
  },
  ribbon: ['cześć', 'dziękuję', 'przyjaciel', 'kawa', 'uczyć się', 'dzisiaj', 'lubić', 'Chiny', 'podróżować', 'dasz radę!'],
  tour: {
    title: 'Wszystko, czego potrzebujesz, w jednej aplikacji',
    steps: [
      ['Lekcje, które się na sobie opierają', 'Każda lekcja uczy kilku nowych słów razem z wymową, tonami i sposobem na zapamiętanie znaku, a potem używa ich w prawdziwych zdaniach.'],
      ['Wytrenuj słuch', 'Posłuchaj i wybierz ton, który słyszysz. Trening zaczyna się łatwo i robi się trudniejszy, gdy robisz postępy.'],
      ['Pisz palcem', 'Rysuj każdy znak kreska po kresce. Aplikacja sprawdza kolejność i kierunek każdej kreski.'],
      ['Mów od pierwszego dnia', 'Scenki z AI w każdej jednostce: zamów jedzenie, zapytaj o drogę, podyskutuj z przyjacielem. Gdy utkniesz, dostaniesz podpowiedź.'],
      ['Nauczyciel, kiedy go potrzebujesz', 'Zapytaj Laoshiego, tutora AI, o każde słowo i ćwiczenie: dlaczego coś jest źle, prostsze wyjaśnienie, więcej przykładów.'],
      ['Ćwicz to, co chcesz', 'Gramatyka, czytanki według poziomu, biblioteka opowiadań, trening tonów i pisanie, kiedy tylko masz ochotę.'],
    ],
  },
  stats: { label: 'Kurs w liczbach', items: [['162', 'jednostki'], ['1800', 'lekcji'], ['6', 'poziomów HSK'], ['13', 'języków']] },
  free: {
    title: 'Cały kurs jest darmowy.',
    text: 'Każda jednostka, każdy egzamin i każda powtórka, od pierwszego 你好 do HSK 6, bez lekcji zablokowanych za opłatą. Pro jest opcjonalne i daje dodatki, takie jak brak reklam i próbne egzaminy HSK.',
  },
  try: {
    title: 'Wypróbuj teraz',
    lead: 'Zobacz, jak 学中文 powstaje kreska po kresce, a potem sam napisz 学 w pustym kwadracie.',
    caption: 'xué Zhōngwén · uczyć się chińskiego',
    yourTurn: 'Twoja kolej: napisz 学 w pustym kwadracie, kreska po kresce.',
    done: 'Świetnie. Tak ćwiczysz każdy znak w aplikacji.',
    again: 'Napisz jeszcze raz',
  },
  tones: {
    title: 'Cztery tony zmieniają słowo',
    lead: 'Ta sama sylaba znaczy cztery różne rzeczy w zależności od tonu. Dotknij każdej, żeby ją usłyszeć.',
    meanings: ['mama', 'konopie', 'koń', 'besztać'],
  },
  build: {
    title: 'Znaki składają się z części',
    lead: 'Wiele znaków używa tych samych elementów. Gdy poznasz 木, jesteś już w połowie drogi do 林 i 森. Aplikacja pokazuje Ci te części po drodze.',
    meanings: ['drzewo', 'zagajnik', 'las'],
    hint: 'Przewijaj dalej',
  },
  faq: {
    title: 'Pytania',
    items: [
      ['Czy muszę znać chiński?', 'Nie. Kurs zaczyna się od dźwięków: pinyinu i czterech tonów. Jeśli już coś umiesz, zdaj egzamin i przeskocz dalej.'],
      ['Ile czasu zajmuje dziennie?', 'Około dziesięciu minut: kolejna lekcja, krótka powtórka i trochę słuchania. Każde słowo wraca tuż zanim je zapomnisz.'],
      ['Czy działa bez internetu?', 'Tak. Lekcje, powtórki i słownik działają offline. Połączenia potrzebują tylko ćwiczenia z AI i rozpoznawanie mowy.'],
      ['Kiedy mogę ją pobrać?', 'SuperHSK już wkrótce pojawi się w Google Play, na telefony z Androidem.'],
    ],
  },
  final: { title: 'Zacznij od 你好.', lead: 'Od pierwszego słowa do HSK 6, kilka minut dziennie. Już wkrótce w Google Play.' },
  intro: { skip: 'Pomiń intro' },
  nav: { home: 'Start', method: 'Metoda', levels: 'Poziomy', faq: 'Pytania' },
  footer: { privacy: 'Prywatność', terms: 'Warunki', legal: 'Nota prawna', contact: 'Kontakt', top: 'Do góry', language: 'Język', menu: 'Menu' },
} satisfies Copy;
