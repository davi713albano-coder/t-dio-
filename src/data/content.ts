export interface CommandWallItem {
  id: string;
  command: string;
  phrase: string;
  size: 'lg' | 'md' | 'sm';
  angle: string;
  tone: 'white' | 'sun' | 'hair';
  radiusClass: string;
}

export interface AvatarOption {
  id: string;
  label: string;
  color: string;
  shirt: string;
}

export const LINKS = {
  add: 'https://discord.com/oauth2/authorize?client_id=1042203604242669649',
  support: 'https://discord.gg/qhqGnBGTx3',
  vote: 'https://top.gg/bot/1042203604242669649/vote',
  wiki: 'https://leah-bot.gitbook.io/leah-bot-wiki',
  terms: 'https://leah-bot.gitbook.io/leah-bot-wiki/termos-de-servico',
  privacy: 'https://leah-bot.gitbook.io/leah-bot-wiki/politica-de-privacidade',
} as const;

export const ASSETS = {
  hero: {
    src: '/assets/aistudio/image_70fe76e7.png',
    width: 1344,
    height: 756,
    alt: 'Ilustração da Leah sorrindo e acenando com a mão sob um céu azul com nuvens claras',
  },
  welcome: {
    src: '/assets/aistudio/image_3a28f0e3.png',
    width: 832,
    height: 832,
    alt: 'Adesivo da Leah de braços abertos dando boas-vindas',
  },
  gossip: {
    src: '/assets/aistudio/image_07c46e43.png',
    width: 832,
    height: 832,
    alt: 'Adesivo da Leah com a mão perto da boca contando um segredo',
  },
  economy: {
    src: '/assets/aistudio/image_3a83dba7.png',
    width: 860,
    height: 860,
    alt: 'Adesivo da Leah abraçando uma estrela amarela brilhante',
  },
  security: {
    src: '/assets/aistudio/image_ae04c1ec.png',
    width: 429,
    height: 429,
    alt: 'Adesivo da Leah segurando um escudo azul com estrela amarela',
  },
  footer: {
    src: '/assets/aistudio/image_885b6a51.png',
    width: 1493,
    height: 640,
    alt: 'Faixa ilustrada com a Leah dormindo tranquila em cima das nuvens',
  },
} as const;

export const COPY = {
  brand: 'Leah',
  hero: {
    titleLine1: 'A Leah cuida do servidor.',
    titleLine2: 'Você cuida da fofoca.',
    title: 'A Leah cuida do servidor. Você cuida da fofoca.',
    subtitle: 'Boas-vindas, economia, cartinhas e roleplay num bot brasileiro.',
    primaryCta: 'Adicionar ao Discord',
    supportLink: 'Entrar no suporte',
  },
  welcome: {
    title: 'Todo mundo chega se sentindo esperado',
    intro:
      'Configure entrada com /bemvindo config e despedida com /saida config. Os recados aceitam {user}, {guild} e {total} pra preencher na hora.',
    colorNote:
      'Não escolheu uma cor fixa? Ela puxa a cor direto da foto de quem entrou.',
    inputLabel: 'Digite um nome pra testar',
    inputPlaceholder: 'Ex.: Bia, Caio, Luan...',
    colorPickerLabel: 'Cor simulada da foto de perfil',
    exampleTag: 'Exemplo interativo',
    defaultName: 'Marina',
    sampleGuild: 'Cantinho da Galera',
    sampleTotal: 148,
    messageTemplate: 'Oi, {user}! Puxa uma cadeira aqui no {guild}.',
    footerTemplate: 'Agora somos {total} por aqui',
    channelLabel: '#boas-vindas',
    botBadge: 'bot',
  },
  gossip: {
    title: 'Tem coisa que só dá pra dizer anônimo',
    intro:
      'Seu servidor adora um cochicho? A Leah entrega recados sem mostrar o autor pra galera, mas deixa a moderação tranquila.',
    envelopeClosedLabel: 'Abrir cartinha',
    envelopeOpenLabel: 'Fechar cartinha',
    envelopeHint: 'Clique pra abrir o envelope',
    nextLetterLabel: 'Ver outra cartinha',
    letterHeader: 'Recado anônimo',
    letterFooter: 'Entregue por /cartinha enviar',
    sampleLetters: [
      'Confesso que só entro na call de sexta porque vocês dão risada de qualquer bobagem.',
      'Alguém avisa o adm que o canal de memes tá carregando o humor desse servidor nas costas.',
      'Mandei só pra dizer que a playlist da noite passada salvou meu domingo.',
    ],
    commandsLead:
      'Use /fofocar pra soltar aquele papo anônimo, /cartinha enviar pra deixar um recado fofo ou misterioso, e /fakenews pra criar uma manchete absurda, só brincadeira, tá?',
    logNote:
      'E se precisar de ordem na casa: o admin pode configurar um canal de registro pra saber quem enviou cada fofoca.',
  },
  economy: {
    title: 'Estrelas todo dia',
    intro:
      'Uma desculpa boa pros membros voltarem no chat. Todo dia dá pra passar na Leah e garantir um punhado de estrelas.',
    simulationLabel: 'Simulação',
    dailyButton: '/daily',
    dailyResultPrefix: 'Você tirou',
    dailyResultUnit: 'estrelas',
    dailyEmptyPrompt: 'Clica aí pra sortear entre 100 e 1000 estrelas.',
    dailyNote: 'No Discord, é uma coleta por dia.',
    collectedLabel: 'Total nesta simulação',
    prose:
      'Depois de juntar suas estrelas, a brincadeira continua com /raspadinha (custa 120 estrelas pra raspar na hora), /mines pra arriscar no campo minado, /estrelas_rank pra ver quem tá guardando mais e /perfil ver pra mostrar sua ficha pro servidor.',
  },
  security: {
    title: 'Conta suspeita entrou? Ela avisa',
    lead:
      'Quando chega uma conta com jeito suspeito, a Leah analisa e manda um alerta no canal da equipe. Ela não sai punindo sozinha: só bane ou expulsa se alguém com permissão clicar no botão.',
    items: [
      {
        command: '/segurança config',
        text: 'Escolhe onde chegam os alertas e deixa a moderação com a palavra final em cada entrada.',
      },
      {
        command: '/reactionrole config',
        text: 'Monta painel com até 10 botões pra cada pessoa pegar seus cargos sem depender da equipe.',
      },
      {
        command: '/webhook embed',
        text: 'Manda avisos e regras bonitinhos com cara de recado organizado pro servidor inteiro ler.',
      },
    ],
  },
  commandsWall: {
    title: 'O resto da bagunça',
    subtitle: 'Passa o mouse ou toca numa etiqueta pra ver o que cada comando apronta.',
    selectedPrefix: 'Etiqueta aberta:',
    items: [
      {
        id: 'abraco',
        command: '/roleplay abraçar',
        phrase: 'Manda um abraço apertado em alguém do chat sem sair da cadeira.',
        size: 'lg',
        angle: '-2.6deg',
        tone: 'white',
        radiusClass: 'rounded-[18px_8px_16px_10px]',
      },
      {
        id: 'dancar',
        command: '/roleplay dançar',
        phrase: 'Puxa a dancinha no meio da conversa quando a piada encaixa.',
        size: 'md',
        angle: '3.1deg',
        tone: 'sun',
        radiusClass: 'rounded-[10px_20px_8px_18px]',
      },
      {
        id: 'tts',
        command: '/tts',
        phrase: 'Lê seu texto em voz alta pra quando ninguém quiser olhar o chat.',
        size: 'sm',
        angle: '-1.5deg',
        tone: 'white',
        radiusClass: 'rounded-[14px_14px_6px_14px]',
      },
      {
        id: 'minecraft',
        command: '/minecraft generate',
        phrase: 'Faz um render 3D da sua skin, com pose e fundo à sua escolha.',
        size: 'lg',
        angle: '1.9deg',
        tone: 'white',
        radiusClass: 'rounded-[8px_18px_14px_20px]',
      },
      {
        id: 'sobremim',
        command: '/perfil sobremim',
        phrase: 'Escreve a frase que aparece na sua ficha quando alguém olha seu perfil.',
        size: 'md',
        angle: '-3.4deg',
        tone: 'hair',
        radiusClass: 'rounded-[16px_10px_20px_8px]',
      },
      {
        id: 'caloteiro',
        command: '/caloteiro',
        phrase: 'Pra dar aquela cobrada bem-humorada em quem tá devendo no servidor.',
        size: 'md',
        angle: '2.4deg',
        tone: 'sun',
        radiusClass: 'rounded-[20px_10px_12px_18px]',
      },
    ] satisfies CommandWallItem[],
  },
  footer: {
    title: 'Chama a Leah pro seu servidor',
    cta: 'Adicionar ao Discord',
    disclaimer: 'Conceito não oficial',
    links: [
      { label: 'Adicionar', href: LINKS.add },
      { label: 'Suporte', href: LINKS.support },
      { label: 'Votar', href: LINKS.vote },
      { label: 'Wiki', href: LINKS.wiki },
      { label: 'Termos', href: LINKS.terms },
      { label: 'Privacidade', href: LINKS.privacy },
    ],
  },
} as const;

export const AVATAR_OPTIONS: AvatarOption[] = [
  { id: 'sky', label: 'Azul do céu', color: '#8CC0EE', shirt: '#16224F' },
  { id: 'hair', label: 'Laranja quente', color: '#D9873A', shirt: '#16224F' },
  { id: 'sun', label: 'Amarelo sol', color: '#FFD45C', shirt: '#16224F' },
  { id: 'navy', label: 'Azul-marinho', color: '#16224F', shirt: '#8CC0EE' },
];
