/**
 * The method, levels and FAQ text in English, the source for the other languages
 * (same keys, same order). Keep steps, levels, words and questions in their original order.
 */
const en = {
  method: {
    title: 'How a unit works: Chinese in 7 steps — SuperHSK',
    h1: 'How a unit works',
    lead: 'The course is a path of units. Each one takes a topic, like ordering food or talking about your family, and walks you through it in the same seven steps.',
    steps: [
      { title: 'New words', text: 'Each word with its audio, pinyin, tones and an example sentence. You see it, hear it and pick its meaning.' },
      { title: 'Grammar', text: 'One or two patterns per unit, explained in plain language, with examples you can already read.' },
      { title: 'Listening', text: 'Short dialogues at natural speed. Choose what you heard, then slow it down if you need to.' },
      { title: 'Reading', text: 'A short text built only with words you know. Pinyin can be turned off as you get better.' },
      { title: 'Characters', text: 'Write the new characters with your finger. The app checks each stroke and its order.' },
      { title: 'Speaking', text: 'Repeat sentences out loud and solve a situation with an AI partner, like ordering at a café.' },
      { title: 'Unit exam', text: 'A short exam with everything in the unit. Pass it and the next unit opens.' },
    ],
    after: 'Between units, a few minutes of reviews each day bring back the words you are about to forget.',
    back: 'Back to the home page',
    levels: 'See the levels',
  },
  levels: {
    title: 'HSK 1 to HSK 6: levels, words and grammar — SuperHSK',
    h1: 'The levels',
    lead: 'HSK is the official Chinese exam. The course follows its HSK 3.0 levels, the current version, and each one builds on the one before. Tap a word to see its meaning.',
    method: 'See how a unit works',
    stairLabel: 'words',
    state: 'Ready',
    items: [
      { name: 'HSK 1', about: 'The basics to introduce yourself: greetings, numbers, family, time and what you eat and drink.', meanings: ['cheap', 'thank you', 'friend', 'to drink', 'water', 'today', 'cat', 'student'] },
      { name: 'HSK 2', about: 'Everyday life: shopping, ordering food, getting around, the weather and your plans.', meanings: ['coffee', 'to travel', 'sport', 'birthday', 'to prepare', 'already', 'happy', 'to give'] },
      { name: 'HSK 3', about: 'Talking about your life: habits, health, what interests or worries you and what you have decided.', meanings: ['habit', 'health', 'to decide', 'to worry', 'environment', 'season', 'quiet', 'interested'] },
      { name: 'HSK 4', about: 'Longer texts, opinions and nuance: news, work, money, travel and arguing your point.', meanings: ['experience', 'to explain', 'to respect', 'active, positive', 'to suggest', 'perhaps', 'even', 'definitely'] },
      { name: 'HSK 5', about: 'Long readings, more formal written Chinese and set phrases, in two parts: 5A (daily life in depth) and 5B (society, culture and written Chinese).', meanings: ['future', 'to cooperate', 'meaning', 'once, in the past', 'to seem', 'unexpectedly', 'career', 'media'] },
      { name: 'HSK 6', about: '1,140 new words to read real texts, add nuance and express abstract ideas.', meanings: ['wisdom', 'balance', 'harmony', 'flexible', 'to coordinate', 'creative idea', 'as if', 'to be born'] },
    ],
  },
  faq: {
    title: 'Questions about learning Chinese — SuperHSK',
    description: 'Do I need to know any Chinese? Is it free? Will it prepare me for the HSK exam? Answers about SuperHSK, the free Chinese course for Android.',
    h1: 'Questions',
    lead: 'If yours is not here, write to us. {mail}',
    ask: 'to ask',
    set: 'One character per question',
    items: [
      ['Do I need to know any Chinese?', 'No. The first unit starts with pinyin and your first greetings, and every word is introduced before it is used.', 'zero'],
      ['Is it free?', 'Yes. Every unit, exam and review is free, from your first word to HSK 6. The AI exercises have a daily limit: to get more, you can watch a short video. Pro is optional and adds extras such as no ads and HSK mock exams.', 'free of charge'],
      ['What is HSK?', 'The official Chinese proficiency exam. It has levels, and each level has a list of words and grammar. The course follows those lists, so you learn what is actually used.', 'exam'],
      ['Will it prepare me for the HSK exam?', 'It teaches the words and grammar of each level, and each unit ends with an exam in a similar style. For the real exam, also practise with past papers.', 'to prepare'],
      ['Simplified or traditional characters?', 'Simplified, the ones used in mainland China and in the HSK exam.', 'simplified characters'],
      ['Do I need an internet connection?', 'Not for most of the course. The AI conversations and speech recognition need a connection.', 'to go online'],
      ['How long should I study each day?', 'Ten to twenty minutes is enough: a lesson and your reviews. Doing a little every day works better than a lot once a week.', 'every day'],
      ['What if I change phones?', 'Your progress is on your phone. Export a backup in the settings and import it on the new one.', 'to change'],
      ['Is there an iPhone version?', 'Not for now. SuperHSK is only for Android.', 'apple'],
      ['I found a mistake. How do I tell you?', 'Every exercise has a button to report a problem, and it reaches us with the exercise attached. You can also write to {mail}.', 'wrong, a mistake'],
    ],
  },
} as const;

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };
export type DocCopy = Widen<typeof en>;
export default en as DocCopy;
