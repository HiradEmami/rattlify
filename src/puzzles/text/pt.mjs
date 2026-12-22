// As palavras dos desafios em português.
// Rattle, Stampede! e o código em <code>…</code> ficam como estão.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Idioma',

  title: 'Engane o ajudante preguiçoso',
  description:
    'Oito desafios calmos sobre promessas. O ajudante preguiçoso cumpre toda promessa com o menor esforço possível. Você consegue pedir as certas?',

  heading: 'Engane o ajudante preguiçoso',
  how: 'Oito desafios calmos. O ajudante cumpre cada promessa trabalhando o mínimo possível. Faça ele trabalhar direito!',
  noScript: 'Estes desafios precisam de JavaScript, e ele está desligado no seu navegador.',

  puzzles: 'Desafios',
  answer: 'Resposta do ajudante',

  end: {
    text: 'Quando uma IA escreve o código e um computador confere a prova, sobra uma tarefa para pessoas: pedir a coisa certa. É isso que você acabou de praticar.',
    course: 'Aprender Rattle',
    bridge: 'Cinco linguagens, uma ponte',
    again: 'Jogar de novo do início',
  },

  footer: {
    fair: 'O ajudante conhece alguns truques em cada desafio. Seu navegador testa cada um em vários exemplos pequenos, começando pelos mais preguiçosos, e mostra o primeiro que cumpre todas as suas promessas.',
    game: 'Jogar Stampede!',
    start: 'Ir para o início',
  },

  script: {
    puzzle: (n, name) => `Desafio ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Desafio ${n}: ${name}, resolvido`,
    count: (solved, all) => `${solved} de ${all} resolvidos`,

    wish: (wish) => `<span class="who">Você pede:</span> “${wish}”`,
    question: {
      usual: 'Quais promessas você quer?',
      youPromise: 'O que você promete em troca?',
      youAreLazy: 'O que você digita?',
    },

    button: { ask: 'Pedir ao ajudante', type: 'Digitar', next: 'Próximo desafio', finish: 'Terminar' },

    helper: {
      asleep: 'Zzz… Me acorde quando estiver pronto.',
      ready: 'Tudo bem. Só isso?',
      youPromise: 'Pronto. O que você me promete?',
      youAreLazy: 'Sua vez! Quão preguiçoso você consegue ser?',
      pickOne: 'Escolha uma primeiro!',
      lazier: 'Uau. Isso é mais preguiçoso que eu!',
      tooMuchWork: 'O site aceita. Mas você chama isso de preguiça?',
      notAccepted: 'Ha, o site não deixa você entrar com isso.',
      end: 'Desisto. Você pensa em tudo!',
    },

    board: {
      empty: 'Aqui você vê o que recebe.',
      lastAnswer: 'Última resposta:',
      noPromise: 'Você não pediu nenhuma promessa, então:',
      trick: 'Todas as promessas foram cumpridas. Mas olhe:',
      stuck: 'Ninguém consegue fazer isso',
      tryAgain: 'Tente de novo',
      notLazy: 'Não é preguiçoso o bastante',
      solved: 'Resolvido! Agora o ajudante tem que fazer direito.',
      solvedLazily: 'Resolvido! O mais preguiçoso possível.',
      end: 'Resta um truque',
      impossible: 'impossível',
      refused: 'Não aceito esta lista',
      wanted: 'Você queria',
    },
    promisedTooMuch: 'Você prometeu demais. Agora o ajudante pode recusar uma lista perfeitamente boa.',
    onlyNeeded: (promises) => `Você só precisava de ${promises.map((promise) => `“${promise}”`).join(' e ')}.`,
    notNeeded: (promise) => `Você não precisava de “${promise}”. O resto já basta.`,
    seeTrick: 'Quer ver um truque? Tire uma promessa necessária e pergunte de novo.',
    seeTrickOfYours: 'Quer ver um truque? Prometa mais uma coisa e pergunte de novo.',
    more: (section, lesson) => `Mais no curso, seção ${section}: ${lesson}`,

    aloud: { helper: (sentence) => `O ajudante diz: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    comma: ', ',
    nothing: 'nada',
    empty: 'vazia',

    rounds: {
      biggest: {
        name: 'O maior número',
        wish: 'Minha lista tem números até 1.000. Qual é o maior?',
        about: 'A resposta:',
        brought: 'Sua lista',
        got: 'A resposta',
        promises: {
          atLeast: 'É pelo menos tão grande quanto cada número da lista.',
          inList: 'É um dos números da lista.',
          bigger: 'É maior que cada número da lista.',
        },
        ways: {
          zero: 'Zero. Eu sempre digo zero.',
          million: 'Um milhão! Ganha de tudo na sua lista.',
          first: 'Só li o primeiro número. Ele está na lista!',
          honest: 'Tá bom. Vou olhar a lista inteira.',
        },
        impossible: { bigger: 'Maior que todos e ainda um deles? Ninguém consegue.' },
        learnt:
          'Uma promessa impede a resposta de ser pequena demais. A outra, de ser inventada. Você precisa das duas metades.',
        short: 'Peça as duas metades: não pequena demais e não inventada.',
        word: 'Em Rattle, uma promessa sobre a resposta se chama <code>ensures</code>.',
      },

      order: {
        name: 'Coloque em ordem',
        wish: 'Coloque minha lista em ordem, do menor para o maior. Números inteiros de 0 a 1.000.',
        about: 'A nova lista:',
        brought: 'Sua lista',
        got: 'A nova lista',
        promises: {
          inOrder: 'Vai do menor para o maior.',
          asLong: 'Tem o mesmo tamanho da lista antiga.',
          hasAll: 'Tem todos os números que estavam na lista antiga.',
          sameNumbers: 'Tem os mesmos números da antiga, cada um a mesma quantidade de vezes.',
        },
        ways: {
          untouched: 'Aqui está sua lista de volta. Nem toquei.',
          nothing: 'Uma lista vazia. Nada nela está fora de ordem!',
          zeros: 'Só zeros. Do seu tamanho e em ordem perfeita.',
          upToThousand: 'Aqui estão todos os números até mil. Os seus estão aí.',
          repeatLast: 'Algo aparecia duas vezes. Esqueci o quê, então repeti o último.',
          honest: 'Tá bom. Vou ordenar de verdade.',
        },
        learnt:
          '“Em ordem” não diz nada sobre o que está dentro. “Os mesmos números, cada um tantas vezes” é a metade que esquecem.',
        short: 'Diga o que tem que estar dentro, não só a aparência.',
        word: 'Essa é uma armadilha famosa e o curso tem uma lição inteira sobre ela.',
      },

      guest: {
        name: 'A lista de convidados',
        wish: 'Ache um nome na lista. Diga o número dele ou “não está”.',
        about: 'A resposta:',
        brought: 'Você busca',
        got: 'A resposta',
        names: { ana: 'Ana', ben: 'Beto', cleo: 'Clara', dora: 'Dora' },
        search: (name, names) => `${name}, na lista ${names}`,
        searchNobody: (name) => `${name}, na lista sem ninguém`,
        place: (n) => `número ${n}`,
        notThere: '“não está”',
        promises: {
          hit: 'Se for um número, o nome tem esse número na lista.',
          miss: 'Se for “não está”, o nome não está na lista.',
          alwaysNumber: 'É sempre um número, nunca “não está”.',
        },
        ways: {
          notThere: 'Não está. Nem olhei.',
          numberOne: 'Número 1. Todo mundo é número 1!',
          honest: 'Tá bom. Vou ler a lista de cima a baixo.',
        },
        impossible: {
          alwaysNumber: 'E se o nome não estiver na lista? Nenhum número serve, e você não deixa dizer “não está”.',
        },
        learnt: 'Há dois tipos de resposta: um número e “não está”. Cada tipo precisa da sua própria promessa.',
        short: 'Cada tipo de resposta precisa da sua própria promessa.',
        word: 'Um exemplo oficial do Rattle tem exatamente essas duas promessas: <code>hit</code> (achou) e <code>miss</code> (não achou).',
      },

      password: {
        name: 'Sua vez de ter preguiça',
        wish: 'Um site quer uma senha. Faça só o mínimo necessário!',
        given: 'A senha precisa ter:',
        promises: {
          long: 'pelo menos 8 caracteres',
          capital: 'uma letra maiúscula',
          number: 'um número',
          sign: 'um símbolo, como ! ou ?',
        },
        picks: {
          short: { password: 'Aa1!', says: 'Preguiçosa, mas curta demais.' },
          hard: {
            password: 'bN4!wL9?kR6',
            says: 'Tem as quatro coisas. Mas quem lembra disso? Trabalho demais para um preguiçoso.',
          },
          common: { password: 'Senha123!', says: 'Tem as quatro coisas, e é uma das primeiras que um invasor tenta.' },
          goats: {
            password: 'sete cabras roxas jogam xadrez',
            says: 'Essa é bem difícil de adivinhar! Mas não tem maiúscula, número nem símbolo.',
          },
        },
        learnt:
          'Essas regras são fracas e rígidas demais ao mesmo tempo. Deixam “Senha123!” entrar e barram as cabras jogando xadrez, muito mais difíceis de adivinhar.',
        short: 'Uma regra ruim continua ruim mesmo sendo cumprida.',
        word: 'Uma prova só mostra que a promessa foi cumprida. Se era a promessa certa, depende de você.',
      },

      bill: {
        name: 'Divida a conta',
        wish: 'Divida uma conta entre amigos da forma mais justa possível. Dólares inteiros, sem centavos.',
        about: 'Quanto cada amigo paga, em dólares inteiros:',
        brought: 'A conta',
        got: 'Pagam',
        sum: (dollars, friends) =>
          plural('pt', friends, {
            one: `$${dollars} para ${friends} amigo`,
            many: `$${dollars} para ${friends} amigos`,
            other: `$${dollars} para ${friends} amigos`,
          }),
        dollars: (n) => `$${n}`,
        promises: {
          sum: 'Somando tudo, dá exatamente a conta.',
          equal: 'Todo mundo paga exatamente igual.',
          near: 'A maior e a menor parte diferem em no máximo $1.',
          notNegative: 'Ninguém paga menos de $0.',
        },
        ways: {
          nobody: 'Ninguém paga nada. Muito justo!',
          firstFriend: 'O primeiro amigo paga por todos. Pronto.',
          honest: 'Tá bom. Vou dividir certinho.',
        },
        impossible: { equal: 'Três amigos, $10, tudo igual e sem centavos? Ninguém consegue.' },
        learnt:
          'Uma promessa também pode ser rígida demais. “Exatamente igual” parece mais justo, mas três amigos nunca dividem $10 em inteiros.',
        short: 'Não peça o impossível.',
        word: 'Você precisou de duas promessas ao mesmo tempo. Em Rattle dá para juntar com <code>×</code>, que significa “e”.',
      },

      empty: {
        name: 'O seu lado do acordo',
        wish: 'E agora o maior número de qualquer lista, até vazia.',
        given:
          'Desta vez as promessas do ajudante são fixas: a resposta está na lista e é pelo menos tão grande quanto todas.',
        about: 'Sua lista:',
        brought: 'Sua lista',
        got: 'A resposta',
        promises: {
          single: 'Tem no máximo um número.',
          some: 'Tem pelo menos um número.',
          sorted: 'Está em ordem, do menor para o maior.',
        },
        ways: {
          onlyOne: 'Só um número? Então esse é o maior.',
          readLast: 'Já está em ordem? Então só leio o último.',
          honest: 'Tá bom. Me traga qualquer lista com algo dentro.',
        },
        impossible: {
          single: 'Uma lista vazia também tem no máximo um número. E continua sem maior!',
          sorted: 'Uma lista vazia também está em ordem. E continua sem maior número!',
          otherwise: 'Qual é o maior número de uma lista vazia? Nenhum! Prometa algo para mim primeiro.',
        },
        learnt:
          'Às vezes o ajudante só cumpre se você também prometer algo. Mas prometa só o necessário, senão ele recusa listas boas.',
        short: 'Às vezes você também precisa prometer algo.',
        word: 'Em Rattle, a promessa de quem chama se chama <code>requires</code>.',
      },

      photos: {
        name: 'Mova minhas fotos',
        wish: 'Mova minhas fotos do celular para o notebook.',
        about: 'Depois:',
        brought: 'Antes',
        got: 'Depois',
        names: { beach: 'praia', cat: 'gato', birthday: 'aniversário', snow: 'neve', foot: 'meu pé' },
        places: (phone, laptop) => `Celular: ${phone}. Notebook: ${laptop}.`,
        promises: {
          arrived: 'o notebook tem todas as fotos que estavam no celular.',
          stays: 'o celular ainda tem todas as suas fotos.',
          gone: 'não há mais fotos no celular.',
          kept: 'o notebook ainda tem todas as fotos que já tinha.',
          nothingNew: 'ninguém adicionou uma foto nova.',
        },
        ways: {
          nothing: 'Não fiz nada. Tudo ficou onde estava.',
          deleted: 'Apaguei todas. Seu celular está limpinho e vazio!',
          copied: 'Copiei. Continuam no seu celular também.',
          replaced: 'Um clique e suas fotos substituíram tudo no notebook.',
          extraPhoto: 'Tudo movido! Ops, também tirei uma foto do meu pé.',
          honest: 'Tá bom. Vou levar uma por uma.',
        },
        impossible: { stays: 'Todas as fotos ainda no celular e nenhuma foto no celular? Ninguém consegue.' },
        learnt:
          'Quando algo muda, diga como fica depois e também o que precisa continuar igual. Ninguém lembra das fotos do aniversário até sumirem.',
        short: 'Diga o que precisa continuar igual.',
        word: 'Em Rattle, esses dois momentos se chamam <code>old</code> e <code>new</code>.',
      },

      twice: {
        name: 'O dobro',
        wish: 'Vou te dar um número inteiro. Me dê o dobro.',
        about: 'A resposta:',
        brought: 'Seu número',
        got: 'A resposta',
        promises: {
          two: 'Para 2, é 4.',
          even: 'Para todo número, é par.',
          ten: 'Para 10, é 20.',
          every: 'Para todo número, é ele mais ele mesmo.',
          hundred: 'Para 100, é 200.',
        },
        ways: {
          zero: 'Zero. Eu sempre digo zero.',
          always: ([number]) => `Eu sempre digo ${2 * number}. Para ${number} está certo!`,
          byHeart: (numbers) =>
            `Decorei as respostas: ${numbers.map((n) => `${n} é ${2 * n}`).join(', ')}. O resto é 0.`,
          honest: 'Todo número? Isso não dá para decorar. Tá bom, vou fazer a conta.',
        },
        learnt:
          'Não importa quantos números você teste, o ajudante decora. Contra a promessa certa sobre todo número, isso não funciona mais.',
        short: 'Diga para todo número, não só para alguns.',
        word: 'Testar alguns números é teste. Uma prova cobre todos, e é isso que o Rattle pede.',
      },
    },

    end: {
      title: 'Você enganou o ajudante preguiçoso',
      trick: 'Eu podia simplesmente nunca responder. Em Rattle, a marca <code>#[total]</code> impede isso também.',
    },
  },
};
