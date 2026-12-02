import type { Copy } from './en';

export default {
  title: 'SuperHSK — Aprenda chinês do zero ao HSK 6',
  description: 'Um curso completo de chinês mandarim para Android, da primeira palavra ao HSK 6: tons, caracteres traço a traço, conversas com IA e provas no estilo do HSK. O curso inteiro é grátis.',
  badge: { small: 'Em breve no', big: 'Google Play' },
  hero: {
    title: 'Aprenda chinês do zero ao HSK 6.',
    lead: 'Um curso completo no seu celular: lições na ordem certa, tons, caracteres e conversas de verdade. Poucos minutos por dia bastam.',
    chips: ['O curso inteiro, grátis', '10 minutos por dia', 'Funciona sem internet'],
  },
  ribbon: ['olá', 'obrigado', 'amigo', 'café', 'estudar', 'hoje', 'gostar', 'China', 'viajar', 'força!'],
  tour: {
    title: 'Tudo o que você precisa, em um app',
    steps: [
      ['Lições que se apoiam umas nas outras', 'Cada lição ensina algumas palavras novas com o som, os tons e um truque para lembrar o caractere, e depois as usa em frases reais.'],
      ['Treine o ouvido', 'Ouça e escolha o tom que você escuta. O treino começa fácil e fica mais difícil conforme você melhora.'],
      ['Escreva com o dedo', 'Trace cada caractere traço a traço. O app confere a ordem e a direção de cada traço.'],
      ['Fale desde o primeiro dia', 'Conversas com uma IA em cada unidade: pedir comida, perguntar o caminho, debater com um amigo. Se você travar, recebe uma dica.'],
      ['Um professor quando você precisar', 'Pergunte ao Laoshi, o tutor com IA, sobre qualquer palavra ou exercício: por que está errado, uma explicação mais simples, mais exemplos.'],
      ['Pratique o que quiser', 'Gramática, leituras por nível, uma biblioteca de histórias, o treino de tons e a escrita, quando tiver vontade.'],
    ],
  },
  stats: { label: 'O curso em números', items: [['162', 'unidades'], ['1800', 'lições'], ['6', 'níveis HSK'], ['11', 'idiomas']] },
  free: {
    title: 'O curso inteiro é grátis.',
    text: 'Cada unidade, cada prova e cada revisão, do seu primeiro 你好 ao HSK 6, sem lições bloqueadas atrás de um pagamento. O Pro é opcional e traz extras como zero anúncios e simulados do HSK.',
  },
  try: {
    title: 'Experimente agora',
    lead: 'Veja 学中文 sendo escrito traço a traço e depois escreva você mesmo 学 no quadrado vazio.',
    caption: 'xué Zhōngwén · estudar chinês',
    yourTurn: 'Sua vez: escreva 学 no quadrado vazio, traço a traço.',
    done: 'Muito bem. É assim que cada caractere é praticado no app.',
    again: 'Escrever de novo',
  },
  tones: {
    title: 'Quatro tons mudam a palavra',
    lead: 'A mesma sílaba significa quatro coisas diferentes conforme o tom. Toque em cada uma para ouvir.',
    meanings: ['mãe', 'cânhamo', 'cavalo', 'xingar'],
  },
  build: {
    title: 'Os caracteres são feitos de peças',
    lead: 'Muitos caracteres repetem as mesmas partes. Aprenda 木 e você já está no meio do caminho para 林 e 森. O app mostra essas peças ao longo do curso.',
    meanings: ['árvore', 'bosque', 'floresta'],
    hint: 'Continue descendo',
  },
  faq: {
    title: 'Perguntas',
    items: [
      ['Preciso saber algo de chinês?', 'Não. O curso começa pelos sons: o pinyin e os quatro tons. Se você já sabe um pouco, faça uma prova e avance.'],
      ['Quanto tempo leva por dia?', 'Uns dez minutos: a próxima lição, uma revisão curta e um pouco de escuta. Cada palavra volta pouco antes de você esquecê-la.'],
      ['Funciona sem internet?', 'Sim. As lições, as revisões e o dicionário funcionam offline. Só os exercícios com IA e o reconhecimento de voz precisam de conexão.'],
      ['Quando posso baixar?', 'O SuperHSK chega muito em breve ao Google Play, para celulares Android.'],
    ],
  },
  final: { title: 'Comece com 你好.', lead: 'Da primeira palavra ao HSK 6, poucos minutos por dia. Em breve no Google Play.' },
  intro: { skip: 'Pular intro' },
  nav: { home: 'Início', method: 'Método', levels: 'Níveis', faq: 'Perguntas' },
  footer: { privacy: 'Privacidade', terms: 'Termos', legal: 'Aviso legal', contact: 'Contato', top: 'Voltar ao topo', language: 'Idioma', menu: 'Menu' },
} satisfies Copy;
