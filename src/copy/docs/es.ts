import type { DocCopy } from './en';

const es: DocCopy = {
  method: {
    title: 'Cómo funciona una unidad: chino en 7 pasos — SuperHSK',
    h1: 'Cómo funciona una unidad',
    lead: 'El curso se divide en unidades. Cada una trata un tema, como pedir comida o hablar de tu familia, y lo recorre siempre en los mismos siete pasos.',
    steps: [
      { title: 'Palabras nuevas', text: 'Cada palabra con su audio, pinyin, tonos y una frase de ejemplo. La ves, la oyes y eliges qué significa.' },
      { title: 'Gramática', text: 'Una o dos estructuras por unidad, explicadas en claro, con ejemplos que ya puedes leer.' },
      { title: 'Escuchar', text: 'Diálogos cortos a velocidad natural. Elige lo que has oído y bájale la velocidad si lo necesitas.' },
      { title: 'Leer', text: 'Un texto corto hecho solo con palabras que conoces. Puedes quitar el pinyin según vas mejorando.' },
      { title: 'Caracteres', text: 'Escribe los caracteres nuevos con el dedo. La app comprueba cada trazo y su orden.' },
      { title: 'Hablar', text: 'Repite frases en voz alta y resuelve una situación con un compañero de IA, como pedir en una cafetería.' },
      { title: 'Examen de la unidad', text: 'Un examen corto con todo lo de la unidad. Al aprobarlo se abre la siguiente.' },
    ],
    after: 'Entre unidad y unidad, unos minutos de repaso al día te traen las palabras que estabas a punto de olvidar.',
    back: 'Volver al inicio',
    levels: 'Ver los niveles',
  },
  levels: {
    title: 'Del HSK 1 al HSK 6: niveles, palabras y gramática — SuperHSK',
    h1: 'Los niveles',
    lead: 'El HSK es el examen oficial de chino. El curso sigue sus niveles del HSK 3.0, la versión actual, y cada uno se apoya en el anterior. Toca una palabra para ver qué significa.',
    method: 'Ver cómo funciona una unidad',
    stairLabel: 'palabras',
    state: 'Disponible',
    items: [
      { name: 'HSK 1', about: 'Lo básico para presentarte: saludos, números, la familia, la hora y lo que comes y bebes.', meanings: ['barato', 'gracias', 'amigo', 'beber', 'agua', 'hoy', 'gato', 'estudiante'] },
      { name: 'HSK 2', about: 'El día a día: ir de compras, pedir comida, moverte por la ciudad, el tiempo y tus planes.', meanings: ['café', 'viajar', 'deporte', 'cumpleaños', 'preparar', 'ya', 'feliz', 'regalar'] },
      { name: 'HSK 3', about: 'Hablar de tu vida: costumbres, salud, lo que te interesa, lo que te preocupa y lo que has decidido.', meanings: ['costumbre', 'salud', 'decidir', 'preocuparse', 'entorno', 'estación', 'tranquilo', 'interesarse'] },
      { name: 'HSK 4', about: 'Textos más largos, opiniones y matices: noticias, trabajo, dinero, viajes y defender lo que piensas.', meanings: ['experiencia', 'explicar', 'respetar', 'activo, positivo', 'sugerir', 'quizás', 'incluso', 'seguro'] },
      { name: 'HSK 5', about: 'Lecturas largas, chino escrito más formal y frases hechas, en dos partes: 5A (la vida diaria a fondo) y 5B (sociedad, cultura y chino escrito).', meanings: ['futuro', 'cooperar', 'sentido', 'alguna vez, antes', 'parecer', 'sorprendentemente', 'carrera', 'medios'] },
      { name: 'HSK 6', about: '1.140 palabras nuevas para leer textos de verdad, matizar y expresar ideas abstractas.', meanings: ['sabiduría', 'equilibrio', 'armonía', 'flexible', 'coordinar', 'idea creativa', 'como si', 'nacer'] },
    ],
  },
  faq: {
    title: 'Preguntas sobre aprender chino — SuperHSK',
    description: '¿Necesito saber chino? ¿Es gratis? ¿Me prepara para el examen HSK? Respuestas sobre SuperHSK, el curso de chino gratis para Android.',
    h1: 'Preguntas',
    lead: 'Si la tuya no está aquí, escríbenos. {mail}',
    ask: 'preguntar',
    set: 'Un carácter por pregunta',
    items: [
      ['¿Necesito saber algo de chino?', 'No. La primera unidad empieza por el pinyin y tus primeros saludos, y cada palabra se presenta antes de usarla.', 'cero'],
      ['¿Es gratis?', 'Sí. Todas las unidades, exámenes y repasos son gratis, de tu primera palabra al HSK 6. Los ejercicios con IA tienen un límite al día: para tener más, puedes ver un vídeo corto. Pro es opcional y añade extras como quitar los anuncios y simulacros del examen HSK.', 'gratis'],
      ['¿Qué es el HSK?', 'El examen oficial de chino. Tiene niveles, y cada nivel tiene su lista de palabras y gramática. El curso sigue esas listas, así que aprendes lo que de verdad se usa.', 'examen'],
      ['¿Me prepara para el examen HSK?', 'Enseña las palabras y la gramática de cada nivel, y cada unidad acaba con un examen de estilo parecido. Para el examen de verdad, practica también con exámenes de otros años.', 'prepararse'],
      ['¿Caracteres simplificados o tradicionales?', 'Simplificados, los que se usan en China continental y en el examen HSK.', 'caracteres simplificados'],
      ['¿Necesito conexión a internet?', 'Para casi todo el curso, no. Las conversaciones con IA y el reconocimiento de voz sí la necesitan.', 'conectarse a internet'],
      ['¿Cuánto tiempo al día?', 'Bastan entre diez y veinte minutos: una lección y tus repasos. Funciona mejor un poco cada día que mucho una vez a la semana.', 'cada día'],
      ['¿Qué pasa si cambio de móvil?', 'Tu progreso está en tu móvil. Exporta una copia de seguridad en los ajustes e impórtala en el nuevo.', 'cambiar'],
      ['¿Hay versión para iPhone?', 'Por ahora no. SuperHSK es solo para Android.', 'manzana'],
      ['He visto un error. ¿Cómo os aviso?', 'Cada ejercicio tiene un botón para avisar de un fallo, y nos llega con el ejercicio incluido. También puedes escribir a {mail}.', 'error, mal'],
    ],
  },
};

export default es;
