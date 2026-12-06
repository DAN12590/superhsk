import type { Copy } from './en';

export default {
  title: 'SuperHSK — Apprenez le chinois de zéro au HSK 6',
  description: 'Un cours complet de chinois mandarin pour Android, de votre premier mot au HSK 6 : tons, caractères trait par trait, jeux de rôle avec l’IA et examens façon HSK. Tout le cours est gratuit.',
  badge: { small: 'Bientôt sur', big: 'Google Play' },
  hero: {
    title: 'Apprenez le chinois de zéro au HSK 6.',
    lead: 'Un cours complet dans votre poche : des leçons dans le bon ordre, les tons, les caractères et de vraies conversations. Quelques minutes par jour suffisent.',
    chips: ['Tout le cours, gratuit', '10 minutes par jour', 'Fonctionne hors ligne'],
  },
  ribbon: ['bonjour', 'merci', 'ami', 'café', 'étudier', 'aujourd’hui', 'aimer', 'Chine', 'voyager', 'courage !'],
  tour: {
    title: 'Tout ce qu’il vous faut, dans une seule app',
    steps: [
      ['Des leçons qui s’enchaînent', 'Chaque leçon vous apprend quelques mots avec leur son, leurs tons et une astuce pour retenir le caractère, puis les utilise dans de vraies phrases.'],
      ['Entraînez votre oreille', 'Écoutez et choisissez le ton que vous entendez. L’entraîneur commence facile et devient plus difficile à mesure que vous progressez.'],
      ['Écrivez avec le doigt', 'Tracez chaque caractère trait par trait. L’app vérifie l’ordre et le sens de chaque trait.'],
      ['Parlez dès le premier jour', 'Des jeux de rôle avec une IA dans chaque unité : commander à manger, demander son chemin, débattre avec un ami. Un indice vous aide quand vous bloquez.'],
      ['Un professeur quand il vous faut', 'Demandez à Laoshi, le tuteur IA, n’importe quel mot ou exercice : pourquoi c’est faux, une explication plus simple, d’autres exemples.'],
      ['Pratiquez ce que vous voulez', 'Grammaire, lectures par niveau, une bibliothèque d’histoires, l’entraîneur de tons et l’écriture, quand vous en avez envie.'],
    ],
  },
  stats: { label: 'Le cours en chiffres', items: [['162', 'unités'], ['1800', 'leçons'], ['6', 'niveaux HSK'], ['13', 'langues']] },
  free: {
    title: 'Tout le cours est gratuit.',
    text: 'Chaque unité, chaque examen et chaque révision, de votre premier 你好 au HSK 6, sans leçon bloquée derrière un paiement. Pro est optionnel et ajoute des extras comme zéro publicité et des examens blancs du HSK.',
  },
  try: {
    title: 'Essayez maintenant',
    lead: 'Regardez 学中文 s’écrire trait par trait, puis écrivez vous-même 学 dans la case vide.',
    caption: 'xué Zhōngwén · étudier le chinois',
    yourTurn: 'À vous : écrivez 学 dans la case vide, trait par trait.',
    done: 'Bravo. C’est ainsi qu’on pratique chaque caractère dans l’app.',
    again: 'L’écrire à nouveau',
  },
  tones: {
    title: 'Quatre tons changent le mot',
    lead: 'La même syllabe veut dire quatre choses différentes selon le ton. Touchez-les pour les entendre.',
    meanings: ['mère', 'chanvre', 'cheval', 'gronder'],
  },
  build: {
    title: 'Les caractères se construisent avec des pièces',
    lead: 'Beaucoup de caractères réutilisent les mêmes parties. Apprenez 木 et vous avez déjà fait la moitié du chemin vers 林 et 森. L’app vous montre ces pièces au fil du cours.',
    meanings: ['arbre', 'bosquet', 'forêt'],
    hint: 'Continuez à descendre',
  },
  faq: {
    title: 'Questions',
    items: [
      ['Faut-il déjà connaître le chinois ?', 'Non. Le cours commence par les sons : le pinyin et les quatre tons. Si vous en savez déjà un peu, réussissez un examen pour avancer plus vite.'],
      ['Combien de temps par jour ?', 'Une dizaine de minutes : la leçon suivante, une courte révision et un peu d’écoute. Chaque mot revient juste avant que vous ne l’oubliiez.'],
      ['Ça marche sans internet ?', 'Oui. Les leçons, les révisions et le dictionnaire fonctionnent hors ligne. Seuls les exercices avec l’IA et la reconnaissance vocale ont besoin d’une connexion.'],
      ['Quand pourrai-je la télécharger ?', 'SuperHSK arrive très bientôt sur Google Play, pour les téléphones Android.'],
    ],
  },
  final: { title: 'Commencez par 你好.', lead: 'De votre premier mot au HSK 6, quelques minutes par jour. Bientôt sur Google Play.' },
  intro: { skip: "Passer l'intro" },
  nav: { home: 'Accueil', method: 'Méthode', levels: 'Niveaux', faq: 'Questions' },
  footer: { privacy: 'Confidentialité', terms: 'Conditions', legal: 'Mentions légales', contact: 'Contact', top: 'Retour en haut', language: 'Langue', menu: 'Menu' },
} satisfies Copy;
