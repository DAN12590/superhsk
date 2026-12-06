import type { Copy } from './en';

export default {
  title: 'SuperHSK — Aprende chino desde cero hasta el HSK 6',
  description: 'Un curso completo de chino mandarín para Android, de tu primera palabra al HSK 6: tonos, caracteres trazo a trazo, conversaciones con IA y exámenes como los del HSK. Todo el curso es gratis.',
  badge: { small: 'Muy pronto en', big: 'Google Play' },
  hero: {
    title: 'Aprende chino desde cero hasta el HSK 6.',
    lead: 'Un curso completo en tu móvil: lecciones en el orden correcto, tonos, caracteres y conversaciones de verdad. Te bastan unos minutos al día.',
    chips: ['Todo el curso, gratis', '10 minutos al día', 'Funciona sin internet'],
  },
  ribbon: ['hola', 'gracias', 'amigo', 'café', 'estudiar', 'hoy', 'gustar', 'China', 'viajar', '¡ánimo!'],
  tour: {
    title: 'Todo lo que necesitas, en una app',
    steps: [
      ['Lecciones que se apoyan unas en otras', 'Cada lección te enseña unas pocas palabras con su sonido, sus tonos y un truco para recordar el carácter, y luego las usa en frases reales.'],
      ['Entrena el oído', 'Escucha y elige el tono que oyes. El entrenador empieza fácil y se pone más difícil según mejoras.'],
      ['Escribe con el dedo', 'Traza cada carácter trazo a trazo. La app comprueba el orden y la dirección de cada trazo.'],
      ['Habla desde el primer día', 'Conversaciones con una IA en cada unidad: pedir comida, preguntar el camino, debatir con un amigo. Si te atascas, te da una pista.'],
      ['Un profesor cuando lo necesitas', 'Pregunta a Laoshi, el tutor con IA, por cualquier palabra o ejercicio: por qué está mal, una explicación más sencilla, más ejemplos.'],
      ['Practica lo que quieras', 'Gramática, lecturas por nivel, una biblioteca de historias, el entrenador de tonos y la escritura, cuando te apetezca.'],
    ],
  },
  stats: { label: 'El curso en cifras', items: [['162', 'unidades'], ['1800', 'lecciones'], ['6', 'niveles HSK'], ['13', 'idiomas']] },
  free: {
    title: 'Todo el curso es gratis.',
    text: 'Cada unidad, cada examen y cada repaso, de tu primer 你好 al HSK 6, sin lecciones bloqueadas tras un pago. Pro es opcional y añade extras como quitar los anuncios y simulacros del HSK.',
  },
  try: {
    title: 'Pruébalo ahora',
    lead: 'Mira cómo se escribe 学中文 trazo a trazo y luego escribe tú 学 en el cuadro vacío.',
    caption: 'xué Zhōngwén · estudiar chino',
    yourTurn: 'Te toca: escribe 学 en el cuadro vacío, trazo a trazo.',
    done: 'Muy bien. Así se practica cada carácter en la app.',
    again: 'Escribirlo otra vez',
  },
  tones: {
    title: 'Cuatro tonos cambian la palabra',
    lead: 'La misma sílaba significa cuatro cosas distintas según el tono. Toca cada una para oírla.',
    meanings: ['madre', 'cáñamo', 'caballo', 'regañar'],
  },
  build: {
    title: 'Los caracteres se construyen con piezas',
    lead: 'Muchos caracteres repiten las mismas partes. Si aprendes 木, ya tienes medio camino hecho para 林 y 森. La app te enseña estas piezas sobre la marcha.',
    meanings: ['árbol', 'arboleda', 'bosque'],
    hint: 'Sigue bajando',
  },
  faq: {
    title: 'Preguntas',
    items: [
      ['¿Tengo que saber algo de chino?', 'No. El curso empieza por los sonidos: el pinyin y los cuatro tonos. Si ya sabes algo, aprueba un examen y salta hacia delante.'],
      ['¿Cuánto tiempo lleva al día?', 'Unos diez minutos: la siguiente lección, un repaso corto y un poco de escucha. Cada palabra vuelve justo antes de que la olvides.'],
      ['¿Funciona sin internet?', 'Sí. Las lecciones, los repasos y el diccionario funcionan sin conexión. Solo los ejercicios con IA y el reconocimiento de voz la necesitan.'],
      ['¿Cuándo puedo descargarla?', 'SuperHSK llega muy pronto a Google Play, para móviles Android.'],
    ],
  },
  final: { title: 'Empieza por 你好.', lead: 'De tu primera palabra al HSK 6, unos minutos al día. Muy pronto en Google Play.' },
  intro: { skip: 'Saltar intro' },
  nav: { home: 'Inicio', method: 'Método', levels: 'Niveles', faq: 'Preguntas' },
  footer: { privacy: 'Privacidad', terms: 'Términos', legal: 'Aviso legal', contact: 'Contacto', top: 'Volver arriba', language: 'Idioma', menu: 'Menú' },
} satisfies Copy;
