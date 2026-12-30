// Todas as palavras de "Cinco linguagens, uma ponte", em português.
// Sem tradução: nomes das linguagens, código e saídas (undefined, IndexError, panicked, 1234).
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Cinco linguagens, uma ponte',
  description: 'Mande cinco linguagens de programação por uma ponte sem uma tábua e veja o que cada uma faz.',
  language: 'Idioma',
  chooseLanguage: 'Escolha uma linguagem',

  bridge: {
    title: 'Cinco linguagens de programação entram numa ponte',
    intro:
      'A ponte é uma lista de cinco coisas, uma em cada tábua. Escolha uma tábua ou deslize e veja. Não existe tábua 6.',
    shortIntro: 'A ponte é uma lista de cinco coisas. Não existe tábua 6.',
    rattle:
      'A novidade é Rattle. Lá você precisa provar que o código cumpre o prometido, ou ele nunca vira um programa.',
    sendEveryone: 'Mandar todos para a tábua',
    hint: 'Deslize pelas tábuas ou arraste a imagem.',
    realLife:
      'Isso acontece na vida real. Em 2014 um erro chamado <a href="heartbleed">Heartbleed</a> fez o mesmo que C faz aqui: leu além do fim dos dados. Isso deixou invasores puxarem senhas e chaves secretas de servidores web sem deixar rastro.',

    plank: (n) => `Tábua ${n}`,
    missingPlank: 'Tábua 6, faltando',

    found: (n) => `A tábua ${n} está lá. Sem problemas.`,
    foundWithProof: (n) => `Provou que a tábua ${n} existe e cruzou. Mesma resposta, saída mais devagar.`,

    missing: {
      ts: 'Anda sobre o ar. Sem erro. Só diz “nada aqui” e o que usar isso depois erra em silêncio.',
      py: 'Cai e uma rede segura. Você descobre enquanto o programa roda.',
      rs: 'Pisa no freio e para. Você descobre enquanto o programa roda.',
      c: 'Entra sonâmbulo na casa ao lado e pega o que acha. Sem erro.',
      ra: '“Tem tábua 6? Prove”, diz o portão. Ninguém consegue, então o programa nunca é feito.',
    },
    wontBuild: 'Não compila',

    prove: 'Prove',
    proved: 'Provado',

    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    allFound: (n, value) => `Tábua ${n}: as cinco voltam com ${value}.`,
    allMissing: 'Tábua 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Não compila.',

    soundOn: 'Ligar som',
    soundOff: 'Desligar som',
  },

  counter: {
    title: 'O contador ficou sem números',
    small:
      'Um contador pequeno para em 255. C, Rust e Rattle usam um aqui e ele está cheio. Python e TypeScript contam muito mais alto por padrão. Agora chega mais um caminhante.',
    big: 'Agora todos têm um contador grande, em 9.007.199.254.740.992. Daqui em diante os números normais de TypeScript não conseguem mais somar um.',

    add: 'Deixar entrar mais um',
    again: 'Mostrar de novo',
    tryBig: 'Testar número enorme',
    trySmall: 'Voltar para 255',

    waiting: 'Esperando no portão.',
    prove: 'Prove',
    testVersion: 'Teste',
    finishedVersion: 'Final',

    withSmall: {
      ts: { result: 'segue contando', why: 'Seus números normais passam muito de 255.' },
      py: { result: 'segue contando', why: 'Seus inteiros nunca ficam sem espaço.' },
      rs: { result: 'depende', why: 'A versão de teste para com erro. A final volta para zero.' },
      c: { result: 'volta a zero', why: 'O contador vira e ninguém é avisado.' },
      ra: { result: 'não compila', why: 'Não há espaço para mais um, então o programa nunca é feito.' },
    },
    withBig: {
      ts: { result: 'não se mexeu', why: 'Esse número e o próximo parecem iguais para ele. Sem erro.' },
      py: { result: 'correto', why: 'Seus números crescem quanto precisar.' },
      rs: { result: 'correto', why: 'Com um contador maior.' },
      c: { result: 'correto', why: 'Com um contador maior.' },
      ra: { result: 'correto', why: 'Com um contador maior, após provar que a soma cabe.' },
    },
    named: (name, result) => `${name}: ${result}`,
    spoken: (name, result) => `${name}: ${result}.`,
  },

  judge: {
    title: 'Nada trava e a resposta está errada',
    wrong:
      'A tarefa é coroar o maior número. Aqui x é 3 e y é 7, mas o código diz: se x for menor que y, responda x. Ops. Alguém trocou as respostas. Arraste a coroa para o outro cacto para corrigir.',
    right:
      'A tarefa é coroar o maior número. Aqui x é 3 e y é 7, e agora o código diz: se x for menor que y, responda y. A coroa está no 7. Arraste de volta para ver o erro de novo.',
    withMistake: 'Com o erro',
    corrected: 'Corrigido',
    drawing: 'Dois cactos, um pequeno com 3 e um alto com 7, e uma coroa dourada.',

    no: 'Não',
    sign: (name, answer) => `${name} levanta: ${answer}`,
    wrongVerdict:
      'Quatro juízes coroam o pequeno. O programa rodou, nada travou e ninguém avisou. Só Rattle recusa. Alguém escreveu a promessa “a resposta é o número maior”, e o código a quebra.',
    rightVerdict:
      'Troque as duas respostas de volta e todos concordam no 7. Rattle confere o código contra a promessa e desta vez o programa é feito.',
  },

  stars: {
    title: 'Uma destas 65.536 estrelas é um erro',
    intro:
      'Cada estrela é um par de números para aquele pedaço de código, de 0 e 0 até 255 e 255. Desta vez ele acerta todos exceto um. Um teste confere uma estrela. Esfregue o céu para testar estrelas e tentar achar.',
    oneTest: 'Rodar 1 teste',
    hundredTests: 'Rodar 100 testes',
    prove: 'Prove',
    again: 'Esconder erro',
    drawing: 'Um céu noturno com 65.536 estrelas. Cada estrela representa um possível par de entradas.',

    noTests: 'Nenhum teste ainda.',
    newBug: 'Um novo erro está escondido. Nenhum teste ainda.',
    share: (part, digits) =>
      part.toLocaleString('pt', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `O maior entre ${x} e ${y}? Disse ${answer}. Correto. Você conferiu ${tests.toLocaleString('pt')} de 65.536, ou ${share}.`,
    hundredTested: (tests, share) =>
      `100 testes aleatórios, todos certos. Você conferiu ${tests.toLocaleString('pt')} de 65.536, ou ${share}. O erro ainda está por aí.`,
    rubbed: (tests, share) =>
      plural('pt', tests, {
        one: `${tests} teste, correto. Isso é ${share} do céu. O erro ainda está por aí.`,
        many: `${tests.toLocaleString('pt')} testes, todos certos. Isso é ${share} do céu. O erro ainda está por aí.`,
        other: `${tests.toLocaleString('pt')} testes, todos certos. Isso é ${share} do céu. O erro ainda está por aí.`,
      }),
    found: (tests) =>
      plural('pt', tests, {
        one: `Achou na sorte após ${tests} teste!`,
        many: `Achou na sorte após ${tests.toLocaleString('pt')} testes!`,
        other: `Achou na sorte após ${tests.toLocaleString('pt')} testes!`,
      }),
    unlikely: 'As chances estavam muito contra você.',
    bug: (x, y, wrong) => `O maior entre ${x} e ${y}?<br>Disse ${wrong}. Errado!`,
    proving: 'Provando: todas as estrelas de uma vez.',
    proofFails:
      'A prova falha, então o programa nunca é feito. Um computador até testaria 65.536 estrelas num piscar, mas números maiores geram pares demais. Uma prova cobre todos. O difícil: alguém precisa escrever a promessa e a prova.',
  },

  when: {
    title: 'Quando você descobre?',
    intro:
      'Os mesmos três erros, ordenados pelo momento em que alguém avisa. O número ruim só aparece enquanto o programa roda, como sua escolha de tábua.',
    mistake: 'O erro',
    before: 'Antes de rodar',
    during: 'Enquanto roda',
    never: 'Ninguém avisa',
    spokenBefore: 'Antes de rodar:',
    spokenDuring: 'Enquanto roda:',
    spokenNever: 'Ninguém avisa:',
    plank: { title: 'A tábua faltando', text: 'Pedir o item 6 numa lista de cinco.' },
    counter: {
      title: 'O contador cheio',
      text: 'Somar 1 a 255. Python e TypeScript seguem até 256, então lá não é erro.',
    },
    crown: {
      title: 'A coroa errada',
      text: 'Código que roda sem falhar e escolhe o menor. Rattle pega só porque alguém escreveu a promessa. Um teste pegaria nos outros, mas aqui ninguém escreveu.',
    },
    testVersion: 'versão de teste',
    finishedVersion: 'versão final',
    noOne: 'Ninguém',
    others:
      'Escolhemos três erros que costumam escapar. TypeScript e Rust pegam vários outros antes de rodar, como misturar texto e número. E se você digitar o número ruim direto no código, Rust também recusa compilar.',
    honest:
      'Rodamos as cinco linguagens nós mesmos. Para Rattle, compilamos o compilador a partir do código-fonte da Anthropic e demos a ele os três erros. Ele recusou cada um deles. Rattle foi feito pela Anthropic.',
  },

  price: {
    title: 'Então por que nem todo mundo usa Rattle?',
    intro:
      'Porque provar dá trabalho e Rattle é um experimento. Seus criadores dizem que há falhas conhecidas, que não mantêm o projeto e que não deve ser usado em produtos reais. Abaixo está o código que escolhe o maior número. A versão Rattle vem do guia, dividida em quatro partes.',
    hours: '4–6 h',
    hoursText:
      'para compilar o Rattle a partir do código-fonte. Você pode pular essa etapa com <a href="compiler">o download do Rattlify para x86-64 Linux</a>.',
    computersText:
      'tipo de computador onde os programas rodam: PC 64 bits com Linux. Sem Windows, sem Mac, sem celular. Os outros rodam quase em toda parte.',
    packagesText:
      'coleções públicas de componentes prontos, chamados de pacotes. As outras quatro linguagens têm coleções enormes.',
    lines: (name, n) =>
      plural('pt', n, { one: `${name}, ${n} linha`, many: `${name}, ${n} linhas`, other: `${name}, ${n} linhas` }),
    parts: {
      code: 'O código',
      promise: 'A promessa que faz',
      meaning: 'O que “larger” significa',
      proof: 'A prova de que cumpre',
    },
  },

  pick: {
    title: 'Quem você mandaria cruzar?',
    intro:
      'Rattle é a única aqui que barra os três erros antes do programa existir. O preço: alguém precisa escrever a promessa e a prova, e Rattle ainda é só um experimento.',
    cards: {
      ts: 'Sites e apps web. Vira JavaScript, roda em todo navegador e pega enganos enquanto você digita.',
      py: 'Scripts, dados e IA. O caminho mais rápido de uma ideia até algo funcionando.',
      rs: 'Software rápido que precisa ser seguro e que pessoas reais usam hoje.',
      c: 'Dispositivos minúsculos, sistemas operacionais e um monte de código já escrito.',
      ra: 'Aprender e experimentar. Se uma IA escrever o código, uma prova pode checar. Não use em produtos reais.',
    },
  },

  footer: {
    start: 'Ir para a página inicial',
    title: 'Como isto foi conferido',
    notes: [
      'Rodamos os erros de verdade em 18 de dezembro de 2026 com Python 3.12, Node 24 (para TypeScript), Rust 1.100 e clang 19 (para C). O número ruim vinha de fora enquanto cada programa rodava. A página mostra o que saiu. Em C ler além do fim pode fazer qualquer coisa: aqui voltou o número vizinho, e outro dia poderia travar.',
      'Rodamos Rattle de verdade em 29 de dezembro de 2026, com um compilador que compilamos a partir do código-fonte da Anthropic. Escrevemos cada um dos três erros como um pequeno programa em Rattle. O compilador recusou todos os três e compilou cada um assim que o erro foi corrigido. <a href="checked">O relatório</a> traz as próprias palavras do compilador. O restante do que esta página diz sobre Rattle vem <a href="guide">do guia</a>, <a href="reference">da referência</a> e <a href="trust">da lista do que você precisa confiar</a>.',
      'Tudo usa as configurações padrão. Há opções mais rígidas. TypeScript pode avisar sobre itens faltando antes de rodar, e projetos novos já vêm com isso ligado. Compiladores C têm modos de checagem. A versão de teste de Rust (debug) para em contador cheio, e a final (release) pode fazer igual.',
      'Rattle também tem um modo mais solto, tipo Rust. Lá índice ruim ou contador cheio só param o programa enquanto ele roda.',
      'Existem ferramentas separadas de prova para Rust (Verus, Kani) e para C (Frama-C).',
      'Uma prova cobre só o que alguém escreveu. Se a promessa estiver errada, o programa provado também está.',
      'Esta página não é oficial. A Anthropic, empresa que faz o Rattle, não a fez nem a revisou.',
    ],
  },
};
