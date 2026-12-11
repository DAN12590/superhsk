import type { DocCopy } from './en';

const pt: DocCopy = {
  method: {
    title: 'Como funciona uma unidade: chinês em 7 passos — SuperHSK',
    h1: 'Como funciona uma unidade',
    lead: 'O curso é dividido em unidades. Cada uma aborda um tema, como pedir comida ou falar da sua família, sempre nos mesmos sete passos.',
    steps: [
      { title: 'Palavras novas', text: 'Cada palavra vem com áudio, pinyin, tons e uma frase de exemplo. Você vê, ouve e escolhe o significado.' },
      { title: 'Gramática', text: 'Um ou dois padrões por unidade, explicados com clareza e exemplos que você já consegue ler.' },
      { title: 'Escuta', text: 'Diálogos curtos em velocidade natural. Escolha o que ouviu e diminua a velocidade se precisar.' },
      { title: 'Leitura', text: 'Um texto curto feito só com palavras que você já conhece. Você pode ocultar o pinyin conforme avança.' },
      { title: 'Caracteres', text: 'Escreva os caracteres novos com o dedo. O app confere cada traço e a ordem deles.' },
      { title: 'Conversação', text: 'Repita frases em voz alta e resolva uma situação com um parceiro de IA, como pedir algo em um café.' },
      { title: 'Prova da unidade', text: 'Uma prova curta com todo o conteúdo da unidade. Passe para abrir a próxima.' },
    ],
    after: 'Entre uma unidade e outra, alguns minutos de revisão por dia trazem de volta as palavras que você está prestes a esquecer.',
    back: 'Voltar ao início',
    levels: 'Ver os níveis',
  },
  levels: {
    title: 'Do HSK 1 ao HSK 6: níveis, palavras e gramática — SuperHSK',
    h1: 'Os níveis',
    lead: 'O HSK é o exame oficial de chinês. O curso segue os níveis do HSK 3.0, a versão atual, e cada nível se apoia no anterior. Toque numa palavra para ver o significado.',
    method: 'Veja como funciona uma unidade',
    stairLabel: 'palavras',
    state: 'Disponível',
    items: [
      { name: 'HSK 1', about: 'O básico para se apresentar: cumprimentos, números, família, horas e o que você come e bebe.', meanings: ['barato', 'obrigado', 'amigo', 'beber', 'água', 'hoje', 'gato', 'estudante'] },
      { name: 'HSK 2', about: 'O dia a dia: fazer compras, pedir comida, se locomover, falar do tempo e dos seus planos.', meanings: ['café', 'viajar', 'esporte', 'aniversário', 'preparar', 'já', 'feliz', 'dar de presente'] },
      { name: 'HSK 3', about: 'Falar da sua vida: hábitos, saúde, o que interessa ou preocupa você e o que decidiu fazer.', meanings: ['hábito', 'saúde', 'decidir', 'se preocupar', 'meio ambiente', 'estação', 'tranquilo', 'interessado'] },
      { name: 'HSK 4', about: 'Textos mais longos, opiniões e nuances: notícias, trabalho, dinheiro, viagens e como defender seu ponto de vista.', meanings: ['experiência', 'explicar', 'respeitar', 'ativo, positivo', 'sugerir', 'talvez', 'até mesmo', 'com certeza'] },
      { name: 'HSK 5', about: 'Leituras longas, chinês escrito mais formal e expressões fixas, em duas partes: 5A (o dia a dia em detalhes) e 5B (sociedade, cultura e chinês escrito).', meanings: ['futuro', 'cooperar', 'significado', 'outrora, no passado', 'parecer', 'inesperadamente', 'carreira', 'mídia'] },
      { name: 'HSK 6', about: '1.140 palavras novas para ler textos reais, expressar nuances e falar de ideias abstratas.', meanings: ['sabedoria', 'equilíbrio', 'harmonia', 'flexível', 'coordenar', 'ideia criativa', 'como se', 'nascer'] },
    ],
  },
  faq: {
    title: 'Perguntas sobre aprender chinês — SuperHSK',
    description: 'Preciso saber chinês? É grátis? Prepara para o exame HSK? Respostas sobre o SuperHSK, o curso de chinês grátis para Android.',
    h1: 'Perguntas',
    lead: 'Se a sua dúvida não está aqui, escreva para nós. {mail}',
    ask: 'perguntar',
    set: 'Um caractere por pergunta',
    items: [
      ['Preciso saber chinês?', 'Não. A primeira unidade começa com pinyin e seus primeiros cumprimentos. Cada palavra é apresentada antes de aparecer nos exercícios.', 'zero'],
      ['É grátis?', 'Sim. Todas as unidades, provas e revisões são gratuitas, da primeira palavra ao HSK 6. Os exercícios com IA têm um limite diário; para fazer mais, você pode assistir a um vídeo curto. O Pro é opcional e inclui extras como remover anúncios e fazer simulados do HSK.', 'grátis'],
      ['O que é o HSK?', 'É o exame oficial de proficiência em chinês. Há vários níveis, cada um com uma lista de palavras e gramática. O curso segue essas listas para você aprender o que realmente se usa.', 'exame'],
      ['O curso me prepara para o HSK?', 'Você aprende as palavras e a gramática de cada nível, e cada unidade termina com uma prova parecida. Para o exame oficial, pratique também com provas anteriores.', 'preparar'],
      ['Caracteres simplificados ou tradicionais?', 'Simplificados, usados na China continental e no exame HSK.', 'caracteres simplificados'],
      ['Preciso de internet?', 'Na maior parte do curso, não. As conversas com IA e o reconhecimento de voz precisam de conexão.', 'ficar online'],
      ['Quanto devo estudar por dia?', 'Dez a vinte minutos bastam: uma lição e suas revisões. Um pouco todo dia funciona melhor do que muito uma vez por semana.', 'todos os dias'],
      ['E se eu trocar de celular?', 'Seu progresso fica no celular. Exporte um backup nas configurações e importe-o no novo aparelho.', 'trocar'],
      ['Há uma versão para iPhone?', 'Ainda não. O SuperHSK está disponível apenas para Android.', 'maçã'],
      ['Encontrei um erro. Como aviso vocês?', 'Cada exercício tem um botão para relatar um problema, que chega até nós junto com o exercício. Você também pode escrever para {mail}.', 'erro, engano'],
    ],
  },
};

export default pt;
