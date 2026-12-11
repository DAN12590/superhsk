import type { DocCopy } from './en';

const fr: DocCopy = {
  method: {
    title: 'Comment se déroule une unité : le chinois en 7 étapes — SuperHSK',
    h1: 'Comment se déroule une unité',
    lead: 'Le cours est organisé en unités. Chacune aborde un thème, comme commander à manger ou parler de ta famille, en suivant les mêmes sept étapes.',
    steps: [
      { title: 'Nouveaux mots', text: 'Chaque mot vient avec son audio, son pinyin, ses tons et une phrase exemple. Tu le vois, tu l’entends et tu choisis son sens.' },
      { title: 'Grammaire', text: 'Un ou deux points par unité, expliqués simplement avec des exemples que tu sais déjà lire.' },
      { title: 'Écoute', text: 'De courts dialogues à vitesse naturelle. Choisis ce que tu as entendu, puis ralentis si besoin.' },
      { title: 'Lecture', text: 'Un petit texte composé uniquement de mots que tu connais. Tu peux masquer le pinyin à mesure que tu progresses.' },
      { title: 'Caractères', text: 'Écris les nouveaux caractères avec ton doigt. L’app vérifie chaque trait et son ordre.' },
      { title: 'Expression orale', text: 'Répète des phrases à voix haute et joue une scène avec un partenaire IA, comme commander dans un café.' },
      { title: 'Examen de l’unité', text: 'Un examen court sur toute l’unité. Réussis-le pour débloquer la suivante.' },
    ],
    after: 'Entre deux unités, quelques minutes de révision par jour font revenir les mots que tu es sur le point d’oublier.',
    back: 'Retour à l’accueil',
    levels: 'Voir les niveaux',
  },
  levels: {
    title: 'Du HSK 1 au HSK 6 : niveaux, mots et grammaire — SuperHSK',
    h1: 'Les niveaux',
    lead: 'Le HSK est l’examen officiel de chinois. Le cours suit ses niveaux HSK 3.0, la version actuelle, et chacun s’appuie sur le précédent. Touche un mot pour voir son sens.',
    method: 'Voir comment se déroule une unité',
    stairLabel: 'mots',
    state: 'Disponible',
    items: [
      { name: 'HSK 1', about: 'Les bases pour te présenter : salutations, nombres, famille, heure et ce que tu manges et bois.', meanings: ['bon marché', 'merci', 'ami', 'boire', 'eau', 'aujourd’hui', 'chat', 'étudiant'] },
      { name: 'HSK 2', about: 'La vie de tous les jours : faire les courses, commander à manger, se déplacer, parler du temps et de tes projets.', meanings: ['café', 'voyager', 'sport', 'anniversaire', 'préparer', 'déjà', 'heureux', 'offrir'] },
      { name: 'HSK 3', about: 'Parler de ta vie : habitudes, santé, ce qui t’intéresse ou t’inquiète et ce que tu as décidé.', meanings: ['habitude', 'santé', 'décider', 's’inquiéter', 'environnement', 'saison', 'calme', 'intéressé'] },
      { name: 'HSK 4', about: 'Des textes plus longs, des opinions et des nuances : actualités, travail, argent, voyages et défendre ton point de vue.', meanings: ['expérience', 'expliquer', 'respecter', 'actif, positif', 'suggérer', 'peut-être', 'même', 'certainement'] },
      { name: 'HSK 5', about: 'Des lectures longues, un chinois écrit plus formel et des expressions figées, en deux parties : 5A (le quotidien en détail) et 5B (société, culture et écrit).', meanings: ['avenir', 'coopérer', 'sens', 'autrefois', 'sembler', 'contre toute attente', 'carrière', 'médias'] },
      { name: 'HSK 6', about: '1 140 nouveaux mots pour lire des textes authentiques, nuancer et exprimer des idées abstraites.', meanings: ['sagesse', 'équilibre', 'harmonie', 'souple', 'coordonner', 'idée créative', 'comme si', 'naître'] },
    ],
  },
  faq: {
    title: 'Questions sur l’apprentissage du chinois — SuperHSK',
    description: 'Faut-il déjà parler chinois ? C’est gratuit ? Ça prépare à l’examen HSK ? Les réponses sur SuperHSK, le cours de chinois gratuit pour Android.',
    h1: 'Questions',
    lead: 'Ta question n’est pas ici ? Écris-nous. {mail}',
    ask: 'demander',
    set: 'Un caractère par question',
    items: [
      ['Faut-il déjà connaître le chinois ?', 'Non. La première unité commence par le pinyin et tes premiers mots de salutation. Chaque mot est présenté avant d’être utilisé.', 'zéro'],
      ['C’est gratuit ?', 'Oui. Toutes les unités, tous les examens et toutes les révisions sont gratuits, du premier mot au HSK 6. Les exercices avec l’IA sont limités chaque jour ; tu peux regarder une courte vidéo pour en faire davantage. Pro est facultatif et ajoute des options comme la suppression des pubs et les examens blancs HSK.', 'gratuit'],
      ['Qu’est-ce que le HSK ?', 'C’est l’examen officiel de chinois. Il comporte plusieurs niveaux, chacun avec une liste de mots et de points de grammaire. Le cours suit ces listes pour t’apprendre ce qui s’emploie vraiment.', 'examen'],
      ['Le cours me prépare-t-il au HSK ?', 'Il t’enseigne le vocabulaire et la grammaire de chaque niveau, et chaque unité se termine par un examen du même genre. Pour le vrai examen, entraîne-toi aussi avec les sujets des années précédentes.', 'préparer'],
      ['Caractères simplifiés ou traditionnels ?', 'Les caractères simplifiés, utilisés en Chine continentale et à l’examen HSK.', 'caractères simplifiés'],
      ['Faut-il une connexion Internet ?', 'Pas pour l’essentiel du cours. Les conversations avec l’IA et la reconnaissance vocale nécessitent une connexion.', 'se connecter'],
      ['Combien de temps étudier par jour ?', 'Dix à vingt minutes suffisent : une leçon et tes révisions. Un peu chaque jour est plus efficace qu’une longue séance par semaine.', 'tous les jours'],
      ['Que faire si je change de téléphone ?', 'Ta progression est enregistrée sur ton téléphone. Exporte une sauvegarde dans les paramètres, puis importe-la sur le nouveau.', 'changer'],
      ['Existe-t-il une version iPhone ?', 'Pas pour le moment. SuperHSK est disponible uniquement sur Android.', 'pomme'],
      ['J’ai trouvé une erreur. Comment vous prévenir ?', 'Chaque exercice permet de signaler un problème ; le signalement nous arrive avec l’exercice. Tu peux aussi écrire à {mail}.', 'faux, erreur'],
    ],
  },
};

export default fr;
