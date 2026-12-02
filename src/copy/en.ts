/**
 * The home page text in English, the source for the other languages (same keys, same order).
 * Course figures (units, lessons) come from the app's course.json; update them in every language.
 */
const en = {
  title: 'SuperHSK — Learn Chinese from zero to HSK 6',
  description: 'A complete Mandarin course for Android, from your first word to HSK 6: tones, characters stroke by stroke, AI role plays and HSK-style exams. The whole course is free.',
  badge: { small: 'Coming soon to', big: 'Google Play' },
  hero: {
    title: 'Learn Chinese from zero to HSK 6.',
    lead: 'A complete course in your pocket: lessons in the right order, tones, characters and real conversations. A few minutes a day is enough.',
    chips: ['The whole course, free', '10 minutes a day', 'Works offline'],
  },
  ribbon: ['hello', 'thank you', 'friend', 'coffee', 'to study', 'today', 'to like', 'China', 'to travel', 'go for it!'],
  tour: {
    title: 'Everything you need, in one app',
    steps: [
      ['Lessons that build on each other', 'Each lesson teaches a few new words with their sound, their tones and a trick to remember the character, then uses them in real sentences.'],
      ['Train your ear', 'Listen and pick the tone you hear. The trainer starts easy and gets harder as you improve.'],
      ['Write with your finger', 'Trace each character stroke by stroke. The app checks the order and the direction of every stroke.'],
      ['Speak from day one', 'Role plays with an AI partner in every unit: order food, ask the way, debate with a friend. You get a hint when you are stuck.'],
      ['A tutor when you need it', 'Ask Laoshi, the AI tutor, about any word or exercise: why an answer is wrong, a simpler explanation, more examples.'],
      ['Practise what you like', 'Grammar, graded readings, a library of stories, the tone trainer and writing, whenever you feel like it.'],
    ],
  },
  stats: { label: 'The course in numbers', items: [['162', 'units'], ['1800', 'lessons'], ['6', 'HSK levels'], ['11', 'languages']] },
  free: {
    title: 'The whole course is free.',
    text: 'Every unit, every exam and every review, from your first 你好 to HSK 6, with no lessons locked behind a paywall. Pro is optional and adds extras such as no ads and HSK mock exams.',
  },
  try: {
    title: 'Try it now',
    lead: 'Watch 学中文 being written stroke by stroke, then write 学 yourself in the empty square.',
    caption: 'xué Zhōngwén · to study Chinese',
    yourTurn: 'Your turn: write 学 in the empty square, stroke by stroke.',
    done: 'Well done. That is how every character is practised in the app.',
    again: 'Write it again',
  },
  tones: {
    title: 'Four tones change the word',
    lead: 'The same syllable means four different things depending on the tone. Tap each one to hear it.',
    meanings: ['mother', 'hemp', 'horse', 'to scold'],
  },
  build: {
    title: 'Characters are built from pieces',
    lead: 'Many characters reuse the same parts. Learn 木 and you are already halfway to 林 and 森. The app shows you these pieces as you go.',
    meanings: ['tree', 'grove', 'forest'],
    hint: 'Keep scrolling',
  },
  faq: {
    title: 'Questions',
    items: [
      ['Do I need to know any Chinese?', 'No. The course starts with the sounds: pinyin and the four tones. If you already know some Chinese, pass an exam to jump ahead.'],
      ['How long does it take each day?', 'About ten minutes: the next lesson, a short review and a little listening. Each word comes back just before you would forget it.'],
      ['Does it work without internet?', 'Yes. Lessons, reviews and the dictionary work offline. Only the AI exercises and speech recognition need a connection.'],
      ['When can I download it?', 'SuperHSK is coming to Google Play very soon, for Android phones.'],
    ],
  },
  final: { title: 'Start with 你好.', lead: 'From your first word to HSK 6, a few minutes a day. Coming soon to Google Play.' },
  intro: { skip: 'Skip intro' },
  nav: { home: 'Home', method: 'Method', levels: 'Levels', faq: 'Questions' },
  footer: { privacy: 'Privacy', terms: 'Terms', legal: 'Legal notice', contact: 'Contact', top: 'Back to top', language: 'Language', menu: 'Menu' },
};

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : { [K in keyof T]: Widen<T[K]> };
export type Copy = Widen<typeof en>;
export default en as Copy;
