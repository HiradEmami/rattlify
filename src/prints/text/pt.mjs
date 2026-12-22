// A página com pôsteres, tapetes de mesa, mouse pads e folhas, em português.
export default {
  title: 'Rattle para sua parede e sua mesa',
  description:
    'A cola de Rattle como pôster, tapete de mesa, mouse pad e folha de papel. Escolha um estilo, baixe e imprima.',
  language: 'Idioma',

  top: {
    home: 'Início',
    intro: 'Tire a cola da tela. Baixe o PDF para uma impressora ou gráfica, ou a imagem PNG para uma loja online.',
    how: 'Como imprimir',
    prints: 'Os impressos',
    labels: { poster: 'Pôster', 'desk-mat': 'Tapete mesa', 'mouse-pad': 'Mouse pad', sheet: 'Folha\u00a0de papel' },
  },

  styles: { bright: 'Claro', dark: 'Escuro', plain: 'Simples' },

  button: (format, print, size) => `${format}, ${print}, ${size}`,

  poster: {
    title: 'Pôster',
    about:
      'Dez das quinze tabelas, as que você usa todo dia. Pendure perto da tela. É A2: 42 × 59,4 cm (16,5 × 23,4 polegadas). Você também pode imprimir maior, em A1, e continua nítido. Em A3 as letras ficam pequenas. O simples gasta bem menos tinta.',
    names: { bright: 'pôster claro', dark: 'pôster escuro', plain: 'pôster simples' },
    pictures: {
      bright: 'O pôster com céu dourado e as tabelas em camadas de rocha marrom abaixo.',
      dark: 'O pôster à noite, com lua e estrelas.',
      plain: 'O pôster em preto no branco. Só o personagem e o código têm cores.',
    },
  },
  'desk-mat': {
    title: 'Tapete de mesa',
    about:
      'A cola inteira sob o teclado, 90 × 40 cm (35,4 × 15,7 polegadas). Os textos ficam em cima. Deixe o teclado na borda da frente e dá para ler quase tudo.',
    names: { bright: 'tapete claro', dark: 'tapete escuro' },
    pictures: {
      bright: 'O tapete claro, com teclado e mouse na metade de baixo.',
      dark: 'O tapete escuro, com teclado e mouse na metade de baixo.',
    },
  },
  'mouse-pad': {
    title: 'Mouse pad',
    about: 'Promessas, marcas, nomes e lógica em 23,5 × 19,7 cm (9,25 × 7,75 polegadas).',
    names: { bright: 'mouse pad claro', dark: 'mouse pad escuro' },
    pictures: {
      bright: 'O mouse pad claro: quatro tabelas e o cânion embaixo.',
      dark: 'O mouse pad escuro: quatro tabelas e o cânion embaixo.',
    },
  },
  sheet: {
    title: 'Folha de papel',
    about: 'A cola inteira frente e verso em uma folha A4. A escura fica mais bonita na tela do que no papel.',
    names: { bright: 'folha clara', dark: 'folha escura', plain: 'folha simples' },
    pictures: {
      bright: 'A folha clara, página um.',
      dark: 'A folha escura, página um.',
      plain: 'A folha simples, página um.',
    },
    secondPage: 'Página dois.',
  },

  how: {
    title: 'Como imprimir',
    home: {
      title: 'Em casa',
      text: 'Baixe um PDF de <a href="#sheet">Folha de papel</a> e imprima frente e verso. Se seu papel não for A4, escolha “ajustar à página”. O pôster e o tapete são grandes demais: as letras ficariam minúsculas.',
    },
    copyShop: {
      title: 'Em uma gráfica',
      text: 'Leve o PDF do pôster e peça A2 ou A1. Nos EUA, peça 18 × 24 polegadas. Se houver borda branca, podem cortar até 5&nbsp;mm (0,2&nbsp;polegadas) da imagem. Nenhuma palavra se perde.',
    },
    online: {
      title: 'Online',
      text: 'Sites que imprimem tapetes e mouse pads costumam pedir uma imagem, então envie o PNG. Escolha um tamanho próximo e olhe a prévia antes de pagar: todas as palavras devem aparecer.',
    },
    colours:
      'As cores ficam um pouco menos vivas no papel e no tecido do que na tela. Se a loja não aceitar PDF, envie o PNG.',
  },

  end: {
    unofficial:
      'Este site não é oficial. A Anthropic não o fez nem o revisou. Rattle é novinho e sua sintaxe de contratos ainda muda, então olhe a data no seu impresso.',
    code: (repository, license) =>
      `Os trechos de código mais longos são do <a href="${repository}">repositório oficial</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Ir para a cola',
    start: 'Ir para a página inicial',
  },

  onThePrints: {
    poster: {
      title: 'Pôster do Rattle',
      promise: 'Diga o que seu código promete.<br>Depois prove.',
      finePrint:
        'Não oficial: a Anthropic não fez nem revisou este pôster. O código mais longo vem de github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Dezembro de 2026. Rattle é novinho e sua sintaxe de contratos ainda muda.',
    },
    'mouse-pad': {
      title: 'Mouse pad do Rattle',
      finePrint: 'Não oficial: a Anthropic não fez nem revisou este mouse pad. Dezembro de 2026.',
    },
    'desk-mat': {
      title: 'Tapete de mesa do Rattle',
      finePrint:
        'Não oficial: a Anthropic não fez nem revisou este tapete. O código mais longo vem de github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Dezembro de 2026. Rattle é novinho e sua sintaxe de contratos ainda muda.',
    },
  },
};
