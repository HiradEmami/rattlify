// Textos do curso em português.
// As lições ficam em ../lessons/pt/.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Aprenda Rattle',
  description:
    'Um curso gratuito de Rattle, a linguagem que só compila depois que suas promessas são provadas. Para iniciantes, com exercícios e quizzes.',
  language: 'Idioma',

  bar: {
    skip: 'Ir para a lição',
    menu: 'Lições',
    brand: 'Aprenda Rattle',
    brandSpoken: 'Aprenda Rattle: Visão geral',
    overview: 'Início',
    lessons: (n) => plural('pt', n, { one: `${n} lição`, many: `${n} lições`, other: `${n} lições` }),
  },

  home: {
    compiler: {
      title: 'Como verificamos o código',
      scope:
        'Verificamos os exemplos próprios do curso com o compilador de Rattle, o compilador de Rust ou o AnTT. Alguns são feitos para falhar. Trechos da documentação foram comparados apenas como texto.',
      report: 'Ler o relatório',
      download: 'Baixar o compilador',
      source: 'Compilado pelo Rattlify a partir do código-fonte inalterado da Anthropic.',
    },
    title: 'Um teste confere uma entrada. Uma prova cobre todas.',
    rattle:
      'Rattle é uma nova linguagem de programação da Anthropic. Você escreve o que seu código promete, e o programa só compila depois que essas promessas são provadas.',
    course: (lessons, exercises) =>
      `Este curso gratuito começa do zero e termina com o seu próprio programa verificado. ${lessons} lições curtas, ${exercises} exercícios e sem vídeos. Leva cerca de 3 horas de leitura.`,
    bridge: (lessons) =>
      `A ponte tem ${lessons} tábuas, uma para cada lição. Cada meta que você fecha coloca a próxima tábua.`,

    square: {
      label: 'Experimente: testes contra prova',
      ask: 'Este <code>max</code> está certo? Cada ponto no quadrado é uma entrada, para todos os 65.536 pares de números de 0 a 255.',
      pick: 'Escolha o código para conferir',
      runSome: 'Rodar 50 testes aleatórios',
      runAll: 'Conferir todas as entradas',
      start: 'Comece pelos testes aleatórios. Eles acham o erro?',
      x: 'x de 0 a 255',
      y: 'y de 0 a 255',
      why: 'Seu navegador testa todos os pares porque dois números pequenos têm só 65.536. Dois números de 64 bits têm mais pares do que qualquer computador conseguiria testar. Por isso Rattle usa uma prova.',
    },

    learn: {
      title: 'O que você vai aprender',
      points: [
        'Ler um contrato em voz alta e notar o que ele esqueceu de prometer',
        'Escrever código seguro no modo Rust de Rattle, sem nenhuma prova',
        'Descrever o que o código deve fazer com definições curtas em AnTT',
        'Provar e deixar a parte chata para o computador',
        'Achar o fato que torna um laço provável',
        'Julgar o que um programa “verificado” ainda não promete',
      ],
    },
    need: {
      title: 'O que você precisa',
      paragraphs: [
        'É bom já ter escrito um pouco de código, em qualquer linguagem. Não precisa saber Rust nem matemática avançada. Dá para aprender tudo lendo. Para rodar o Rattle, você precisa de um computador com Linux e paciência; a <a href="#what-you-need">seção 2</a> tem os detalhes.',
        'Rattle é uma prévia de pesquisa. Seus criadores dizem que não é mantido e não deve ser usado em produtos reais ainda. As ideias vão durar bem mais.',
      ],
    },

    content: {
      title: 'Conteúdo do curso',
      allClosed: 'Você fechou todas as metas. Não resta nada para provar aqui.',
      size: (lessons, minutes) =>
        `${plural('pt', lessons, { one: `${lessons} lição`, many: `${lessons} lições`, other: `${lessons} lições` })}, ${minutes} min`,
      minutes: (n) => `${n} min`,
      again: 'Recomeçar e reabrir todas as metas',
    },

    about: {
      title: 'Sobre este curso',
      text: 'Este é um curso não oficial baseado no <a href="repo:">repositório público da Anthropic</a> em sua versão de 17 de dezembro de 2026. Comparamos os trechos com os arquivos originais; reticências marcam as linhas omitidas. Para nossos próprios exemplos, usamos o compilador de Rattle compilado a partir dessa fonte, o compilador de Rust ou o AnTT. Cada rótulo diz o que aconteceu. <a href="#how-to-use">Saiba mais</a>',
      startPage: 'Ir para a página inicial',
    },
  },

  sections: {
    start: {
      title: 'Comece aqui',
      about: 'O que é Rattle, um contrato que você já lê hoje e o que “verificado” realmente cobre.',
      lessons: {
        'what-is-rattle': 'O que é Rattle',
        'first-contract': 'Leia seu primeiro contrato',
        'honest-limits': 'O que “verificado” não significa',
        'how-to-use': 'Como fazer este curso',
      },
    },
    setup: {
      title: 'Prepare sua máquina',
      about: 'O que você precisa, como compilar o compilador e os comandos do dia a dia. Pule se quiser só ler.',
      lessons: {
        'what-you-need': 'O que você precisa',
        'build-compiler': 'Compilar o compilador',
        'first-run': 'Rode seu primeiro programa verificado',
        'new-project': 'Crie seu próprio projeto',
        'daily-commands': 'Comandos do dia a dia',
      },
    },
    rust: {
      title: 'Comece com Rust comum',
      about: 'O Rust necessário, posse em palavras simples e o dialeto com memória segura sem provas.',
      lessons: {
        'rust-basics': 'O Rust que você precisa',
        ownership: 'Posse e empréstimo',
        'rust-dialect': 'Memória segura sem provas',
        'bank-program': 'Leia um programa inteiro',
        'rust-practice': 'Prática: sem pânico',
      },
    },
    contracts: {
      title: 'Contratos',
      about: 'Como dizer o que uma função precisa, o que devolve e se pode falhar ou travar.',
      lessons: {
        ensures: 'O que uma função promete: ensures',
        requires: 'O que uma função precisa: requires',
        'old-new-now': 'Antes e depois: now, old e new',
        marks: 'Pânicos e laços infinitos',
        'more-clauses': 'Mais tipos de cláusulas',
        'weak-contracts': 'Contratos fracos',
      },
    },
    specs: {
      title: 'Especificações em AnTT',
      about: 'A pequena parte de AnTT de que contratos precisam: funções, listas, recursão e proposições lógicas.',
      lessons: {
        'antt-basics': 'AnTT do zero',
        'values-in-clauses': 'Valores de Rattle em um contrato',
        'first-spec': 'Escreva sua primeira especificação',
        'lists-recursion': 'Especificações sobre listas',
        propositions: 'Dizer coisas verdadeiras',
      },
    },
    proofs: {
      title: 'Suas primeiras provas',
      about: 'Como metas, fatos e respostas funcionam, e como deixar a parte chata para uma tática.',
      lessons: {
        'goals-and-answers': 'Metas, fatos e respostas',
        'default-tactic': 'Deixe o computador fazer',
        'which-tactic': 'Qual tática usar',
        holes: 'Trabalhe com o compilador: lacunas',
        'prove-macro': 'Afirme um fato uma vez: prove!',
        'prove-min': 'Prática: verifique min',
      },
    },
    arithmetic: {
      title: 'Aritmética sem surpresas',
      about: 'Por que cada soma faz uma pergunta e três boas maneiras de responder.',
      lessons: {
        'every-plus': 'Cada soma é uma pergunta',
        'three-answers': 'Três formas de responder',
        'average-practice': 'Prática: uma média correta',
      },
    },
    loops: {
      title: 'Laços',
      about: 'O único lugar onde Rattle pede uma ideia sua: o que continua verdade no laço e por que ele termina.',
      lessons: {
        'why-invariants': 'Por que laços precisam da sua ajuda',
        'count-loop': 'Um laço for, passo a passo',
        'while-measure': 'Laços while e medidas',
        induction: 'Lemas por indução',
        'loop-practice': 'Prática: ache o invariante',
      },
    },
    ownership: {
      title: 'Posse em detalhes',
      about: 'Rattle é mais rígido que Rust com valores que saem de escopo. Veja por quê e como lidar.',
      lessons: {
        'linear-types': 'Linear, Drop e Copy',
        consuming: 'Consumir um valor',
        'mut-contracts': 'Contratos para o que muda',
      },
    },
    types: {
      title: 'Tipos que cumprem promessas',
      about: 'Coloque uma regra no tipo uma vez e deixe todo método contar com ela.',
      lessons: {
        'invariants-models': 'Invariantes e modelos',
        'ghost-traits': 'Traits com especificação',
        'generics-closures': 'Genéricos e closures',
      },
    },
    advanced: {
      title: 'Um passeio pelas partes avançadas',
      about: 'Arquivos, threads, async, decimais e ponteiros brutos. Por enquanto basta reconhecê-los.',
      lessons: {
        'io-contracts': 'Promessas de entrada e saída',
        'threads-locks': 'Threads e travas',
        'async-cancel': 'Async e cancelamento',
        'floats-simd': 'Decimais e vetores rápidos',
        'unsafe-code': 'Ponteiros brutos e provas manuais',
      },
    },
    trouble: {
      title: 'Quando não funciona',
      about: 'Como ler erros e uma rotina calma para metas que não fecham.',
      lessons: {
        'read-errors': 'Ler uma mensagem de erro',
        'open-goals': 'Rotina para metas abertas',
        'error-table': 'Problemas comuns e soluções',
      },
    },
    trust: {
      title: 'O que “verificado” realmente significa',
      about: 'No que você ainda precisa confiar e como uma prova verdadeira pode enganar.',
      lessons: {
        'trusted-base': 'No que você ainda confia',
        misleading: 'Contratos enganosos',
        'axioms-and-ffi': 'Axiomas e código externo',
      },
    },
    project: {
      title: 'Projeto final: sift',
      about: 'Construa uma crate verificada da ideia à última prova e olhe duas reais.',
      lessons: {
        'capstone-brief': 'O desafio e o plano',
        'capstone-code': 'Contratos, especificação e código',
        'capstone-invariants': 'Os invariantes',
        'capstone-proof': 'As provas, e quebrá-las',
        'case-studies': 'Dois programas reais',
      },
    },
    finish: {
      title: 'Fim',
      about: 'Teste a si mesmo e guarde a cola e o glossário para depois.',
      lessons: {
        'final-quiz': 'Quiz final',
        'cheat-sheet': 'Cola',
        glossary: 'Glossário',
        'next-steps': 'Para onde ir depois',
      },
    },
  },

  lesson: {
    section: (n, title) => `Seção ${n}: ${title}`,
    goal: (goal) => `<b>Meta:</b> ${goal}`,
    notTranslated: 'Ninguém traduziu esta lição ainda, então ela aparece em inglês.',
    table: 'Tabela',
    hint: 'Mostrar dica',
    solution: 'Mostrar solução',
    quiz: 'Teste a si mesmo',
    finalQuiz: 'As perguntas',
    check: 'Conferir resposta',
    answer: 'Resposta',
    done: 'Marcar meta como fechada',
    cite: 'Copiar referência',
    credit: 'Incluir a fonte ao copiar trechos longos',
    links: 'Lição anterior e próxima',
    previous: 'Anterior',
    next: 'Próxima',
    backTo: 'Voltar para',
    overview: 'Visão geral do curso',
  },

  code: {
    terminal: 'Terminal',
    output: 'Saída',
    error: 'Mensagem de erro',
    goal: 'Uma meta aberta',
    signs: 'Símbolos',
    fromRepository: 'Do repositório',
    notCompiled: { line: 'Exemplo do curso, não compilado', more: 'Escrito para este curso. Não foi compilado.' },
    runsAsRust: {
      line: 'Rodado como Rust para este curso',
      more: 'Compilado e rodado como Rust comum, não com o compilador de Rattle.',
    },
    rustRefuses: { line: 'Rust recusa isto' },
    // The six below stand above code that the real tools have checked. verification/REPORT.md lists each check.
    checkedByRattle: {
      line: 'Verificado com o compilador de Rattle',
      more: 'Escrito para este curso. O compilador de Rattle o compilou com suas provas.',
    },
    checkedByRattleInContext: {
      line: 'Verificado com o compilador de Rattle, em contexto',
      more: 'Escrito para este curso. O compilador de Rattle o compilou com suas provas, dentro de uma pequena crate que adiciona o que este trecho deixa de fora.',
    },
    rattleRefuses: {
      line: 'Rattle recusa isto',
      more: 'Escrito para este curso. O compilador de Rattle o recusa, pelo motivo explicado na lição.',
    },
    checkedByAntt: { line: 'Verificado com AnTT', more: 'Escrito para este curso. O AnTT o aceita.' },
    checkedByAnttInContext: {
      line: 'Verificado com AnTT, em contexto',
      more: 'Escrito para este curso. O AnTT o aceita, com as importações de que precisa.',
    },
    builtByBazel: {
      line: 'Compilado com Bazel e o compilador de Rattle',
      more: 'Escrito para este curso. O Bazel compilou o projeto do qual este arquivo faz parte, com o compilador de Rattle.',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Aprenda Rattle`,

    dark: 'Modo escuro',
    light: 'Modo claro',
    plain: 'Visual simples',
    canyon: 'Visual cânion',

    progress: (closed, all) => `${closed} de ${all}<span> metas fechadas</span>`,
    goalClosed: 'Meta fechada:',
    closeGoal: 'Fechar meta e seguir',
    closeLastGoal: 'Fechar esta meta',
    reopenGoal: 'Reabrir esta meta',
    reopenAll: 'Reabrir todas as metas? Seu progresso neste curso será apagado.',

    start: 'Começar primeira lição',
    goOn: (lesson) => `Continuar: ${lesson}`,
    openCheatSheet: 'Abrir a cola',

    copy: 'Copiar',
    copied: 'Copiado',
    copyYourself: 'Selecione o texto para copiar',

    quiz: {
      choose: 'Escolha uma resposta primeiro.',
      right: 'Certo.',
      wrong: 'Quase. Tente outra.',
      soFar: (right, left) => `${right} certas de primeira. Faltam: ${left}.`,
      good: (right, all) => `${right} de ${all} de primeira. Você mandou muito bem.`,
      again: (right, all) => `${right} de ${all} de primeira. Volte às lições das que você errou e tente de novo.`,
    },
    sign: { ask: '?', yes: 'Sim', no: 'Não' },

    square: {
      picture: (status) => `Mapa de todas as entradas de max. ${status}`,
      untried: 'Nenhuma entrada foi testada ainda.',
      newCode: 'Código novo. Nada testado ainda.',
      checking: 'Conferindo…',
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('pt')} entradas testadas e todas passaram. Isso é ${percent}% do quadrado. O código está certo?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('pt')} de ${tried.toLocaleString('pt')} entradas deram resposta errada. Por exemplo, max(${x}, ${y}) deu ${result}.`,
      allPassed: 'A promessa vale para todas as 65.536 entradas.',
      oneFailed: (x, y, result) => `A promessa falha em 1 entrada de 65.536: max(${x}, ${y}) deu ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `A promessa falha em ${wrong.toLocaleString('pt')} entradas. Por exemplo, max(${x}, ${y}) deu ${result}.`,
    },
  },
};
