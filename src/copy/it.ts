import type { Copy } from './en';

export default {
  title: 'SuperHSK — Impara il cinese da zero all’HSK 6',
  description: 'Un corso completo di cinese mandarino per Android, dalla prima parola all’HSK 6: toni, caratteri tratto per tratto, scenette con l’IA ed esami in stile HSK. Tutto il corso è gratuito.',
  badge: { small: 'Presto su', big: 'Google Play' },
  hero: {
    title: 'Impara il cinese da zero all’HSK 6.',
    lead: 'Un corso completo in tasca: lezioni nell’ordine giusto, toni, caratteri e conversazioni vere. Bastano pochi minuti al giorno.',
    chips: ['Tutto il corso, gratis', '10 minuti al giorno', 'Funziona offline'],
  },
  ribbon: ['ciao', 'grazie', 'amico', 'caffè', 'studiare', 'oggi', 'piacere', 'Cina', 'viaggiare', 'forza!'],
  tour: {
    title: 'Tutto quello che ti serve, in un’app',
    steps: [
      ['Lezioni che si costruiscono una sull’altra', 'Ogni lezione ti insegna qualche parola nuova con il suono, i toni e un trucco per ricordare il carattere, poi la usa in frasi vere.'],
      ['Allena l’orecchio', 'Ascolta e scegli il tono che senti. L’allenamento parte facile e diventa più difficile man mano che migliori.'],
      ['Scrivi con il dito', 'Traccia ogni carattere tratto per tratto. L’app controlla l’ordine e la direzione di ogni tratto.'],
      ['Parla dal primo giorno', 'Scenette con un’IA in ogni unità: ordinare da mangiare, chiedere la strada, discutere con un amico. Se ti blocchi, ricevi un suggerimento.'],
      ['Un insegnante quando ti serve', 'Chiedi a Laoshi, il tutor con IA, qualsiasi parola o esercizio: perché è sbagliato, una spiegazione più semplice, altri esempi.'],
      ['Esercitati su ciò che vuoi', 'Grammatica, letture per livello, una biblioteca di storie, l’allenamento dei toni e la scrittura, quando ne hai voglia.'],
    ],
  },
  stats: { label: 'Il corso in cifre', items: [['162', 'unità'], ['1800', 'lezioni'], ['6', 'livelli HSK'], ['11', 'lingue']] },
  free: {
    title: 'Tutto il corso è gratuito.',
    text: 'Ogni unità, ogni esame e ogni ripasso, dal tuo primo 你好 all’HSK 6, senza lezioni bloccate da un pagamento. Pro è facoltativo e aggiunge extra come niente pubblicità e simulazioni dell’HSK.',
  },
  try: {
    title: 'Provalo ora',
    lead: 'Guarda come si scrive 学中文 tratto per tratto, poi scrivi tu 学 nel quadrato vuoto.',
    caption: 'xué Zhōngwén · studiare il cinese',
    yourTurn: 'Tocca a te: scrivi 学 nel quadrato vuoto, tratto per tratto.',
    done: 'Bravo. È così che si pratica ogni carattere nell’app.',
    again: 'Scrivilo di nuovo',
  },
  tones: {
    title: 'Quattro toni cambiano la parola',
    lead: 'La stessa sillaba significa quattro cose diverse a seconda del tono. Tocca ognuna per sentirla.',
    meanings: ['madre', 'canapa', 'cavallo', 'sgridare'],
  },
  build: {
    title: 'I caratteri si costruiscono a pezzi',
    lead: 'Molti caratteri riusano le stesse parti. Se impari 木, sei già a metà strada per 林 e 森. L’app ti mostra questi pezzi lungo il percorso.',
    meanings: ['albero', 'boschetto', 'foresta'],
    hint: 'Continua a scorrere',
  },
  faq: {
    title: 'Domande',
    items: [
      ['Devo già sapere un po’ di cinese?', 'No. Il corso parte dai suoni: il pinyin e i quattro toni. Se sai già qualcosa, supera un esame e vai avanti.'],
      ['Quanto tempo serve al giorno?', 'Circa dieci minuti: la lezione successiva, un breve ripasso e un po’ di ascolto. Ogni parola torna poco prima che tu la dimentichi.'],
      ['Funziona senza internet?', 'Sì. Lezioni, ripassi e dizionario funzionano offline. Solo gli esercizi con l’IA e il riconoscimento vocale hanno bisogno della connessione.'],
      ['Quando posso scaricarla?', 'SuperHSK arriva prestissimo su Google Play, per telefoni Android.'],
    ],
  },
  final: { title: 'Inizia da 你好.', lead: 'Dalla prima parola all’HSK 6, pochi minuti al giorno. Presto su Google Play.' },
  intro: { skip: "Salta l'intro" },
  nav: { home: 'Home', method: 'Metodo', levels: 'Livelli', faq: 'Domande' },
  footer: { privacy: 'Privacy', terms: 'Termini', legal: 'Note legali', contact: 'Contatti', top: 'Torna su', language: 'Lingua', menu: 'Menu' },
} satisfies Copy;
