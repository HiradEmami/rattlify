// Todas as palavras do jogo Stampede! em português.
// Sem tradução: Stampede!, Ra, Rattle e o código: x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Idioma',

  title: 'Stampede! Um jogo sobre provas',
  description:
    'Números correm pela estrada. Toque nos que quebram a regra antes de chegarem à ponte. Até virem 256 de uma vez e só uma prova ajudar.',

  intro: 'Toque nos números que quebram a regra <span>antes de chegarem à ponte.</span>',
  play: 'Jogar',
  endlessRounds: 'Rodadas infinitas',
  puzzles: 'Prefiro desafios calmos',
  startPage: 'Início',

  noScript: {
    why: 'Este jogo precisa de JavaScript, e ele está desligado no seu navegador.',
    link: 'Ir para o início',
  },

  labels: { canvas: 'A estrada até a ponte, com corredores numerados', otherPages: 'Outras páginas', pause: 'Pausa' },

  script: {
    sound: 'Som',
    slower: 'Mais devagar',
    best: (score) => `Recorde: ${score}.`,

    prove: {
      button: 'Prove!',
      done: 'Provado',
      ready: 'Prove',
      notReady: (written, all) => `Prove. ${written} de ${all} partes da prova estão escritas`,
    },

    planks: (left, all) => `${left === 1 ? 'Resta' : 'Restam'} ${left} de ${all} tábuas`,
    across: (n) => `${n} ${n === 1 ? 'passou' : 'passaram'}`,

    rules: {
      small: {
        title: (n) => `Menor que ${n}`,
        road: (n) => `< ${n}`,
        no: (x, n) => `${x} não é menor que ${n}.`,
        yes: (x, n) => `${x} é menor que ${n}.`,
        explain: (n) => `x é o número do corredor. A ponte pede x menor que ${n}.`,
      },
      upto: {
        title: (n) => `${n} ou menor`,
        road: (n) => `até ${n}`,
        no: (x, n) => `${x} é maior que ${n}.`,
        yes: (x, n) => `${x} é menor que ${n}.`,
        allowedNow: (n) => `${n} agora vale.`,
        equal: (n) => `${n} não é maior que ${n}.`,
        explain: (n) => `≤ quer dizer “menor ou igual”, então ${n} também passa.`,
      },
      not: {
        title: (n) => `Qualquer um exceto ${n}`,
        road: (n) => `não ${n}`,
        no: (n) => `${n} é o único número que não pode passar.`,
        yes: (x, n) => `${x} não é ${n}.`,
        explain: (n) => `≢ quer dizer “não é igual”. Só ${n} fica de fora.`,
      },
      even: {
        title: 'Só pares',
        road: 'pares',
        no: (x) => `${x} é ímpar.`,
        yes: (x) => `${x} é par.`,
        explain:
          'Pares terminam em 0, 2, 4, 6 ou 8. % é o resto da divisão: 7 % 2 é 1 e 8 % 2 é 0. ≡ quer dizer “é igual a”.',
      },
      tens: {
        title: 'Só 0, 10, 20 …',
        road: '0, 10, 20 …',
        no: (x, digit) => `${x} termina em ${digit}, não em 0.`,
        yes: (x) => `${x} termina em 0.`,
        zero: '0 % 10 é 0.',
        explain: 'Esses terminam em 0. % é o resto da divisão: 25 % 10 é 5 e 30 % 10 é 0. ≡ quer dizer “é igual a”.',
      },
      between: {
        title: (a, b) => `De ${a} a ${b}`,
        road: (a, b) => `${a} a ${b}`,
        tooSmall: (x, a) => `${x} é menor que ${a}.`,
        tooBig: (x, b) => `${x} é maior que ${b}.`,
        yes: (x, a, b) => `${x} está de ${a} a ${b}.`,
        explain: '× entre duas regras quer dizer “e”. As duas precisam valer.',
      },
      place: {
        title: (last) => `Posições 0 a ${last}`,
        road: (last) => `0 a ${last}`,
        no: (i, last) => `Não existe posição ${i}, a última é ${last}.`,
        yes: (i) => `A posição ${i} está na lista.`,
        explain: (count, last) => {
          const inWords = { 3: 'três', 4: 'quatro', 5: 'cinco', 6: 'seis', 7: 'sete' }[count];
          return `Cada corredor tem uma posição, em negrito sob a caixa. Contamos do 0, então a última de ${inWords} posições é ${last}.`;
        },
      },
      sum: {
        title: 'Juntos, 255 ou menos',
        road: 'até 255',
        no: (a, b, sum) => `${a} + ${b} dá ${sum}, mais de 255.`,
        yes: (a, b, sum) => `${a} + ${b} dá só ${sum}.`,
        explain: 'Cada corredor leva dois números. Um u8 vai até 255; se a + b passar disso, não cabe.',
      },
      order: {
        title: 'O primeiro não é maior',
        road: 'low, high',
        no: (a, b) => `${a} é maior que ${b}.`,
        yes: (a, b) => `${a} é menor que ${b}.`,
        equal: (a) => `${a} e ${a} são iguais, e tudo bem.`,
        explain: 'Cada corredor tem dois números, low e high. ≤ deixa passar iguais.',
      },
      nobody: {
        title: 'Menor que 0',
        road: '< 0',
        no: (x) => `${x} não é menor que 0. Ninguém é.`,
        explain: 'Pense antes de tocar. Quem pode passar aqui?',
        after: 'Ninguém pôde passar. Uma regra impossível é inútil, mesmo com uma prova perfeita.',
      },
      everybody: {
        title: '255 ou menor',
        road: 'até 255',
        yes: (x) => `${x} vale. Um u8 nunca é maior que 255.`,
        explain: 'Pense antes de tocar. x é u8, vai de 0 a 255.',
        after: 'Todo mundo passa: um u8 nunca passa de 255. Essa regra não pediu nada.',
      },
    },

    pops: {
      close: (points) => `Perto! +${points}`,
      saved: (points) => `Ufa! +${points}`,
      double: (points) => `Duplo! +${points}`,
      strike: (points) => `Strike! +${points}`,
      oops: 'Ops!',
      lazy: (points) => `Dá pro gasto! +${points}`,
      turnBack: (n, points) =>
        plural('pt', n, {
          one: `${n} voltou! +${points}`,
          many: `${n} voltaram! +${points}`,
          other: `${n} voltaram! +${points}`,
        }),
    },

    say: {
      stop42: { tap: 'Pare o 42! Toque nele.', keys: 'Pare o 42! Aperte ↓.' },
      let3Cross: 'Isso! Agora o 3. É menor que 10, deixe passar.',
      keep3: 'Não, deixe o 3 passar! Ele é menor que 10.',
      lessonDone: 'Boa! Cada acerto me dá tempo para escrever a prova. Pare os errados!',

      waves: [
        'Toque em todos que quebram a regra!',
        'Acerte na faixa amarela para ganhar mais pontos!',
        'Quem você acerta derruba os errados atrás dele.',
        'Olhe o último dígito.',
        'Cuidado, alguns mudam de faixa.',
      ],

      proofAsGift: 'Minha prova está pronta! E lá vêm eles…',
      tooMany: { tap: 'Gente demais! Aperte “Prove!”.', keys: 'Gente demais! Aperte espaço.' },
      proofReady: { tap: 'Prova pronta. Aperte “Prove!”!', keys: 'Prova pronta. Aperte espaço!' },
      proofStillReady: { tap: 'A prova segue pronta. Aperte “Prove!”!', keys: 'A prova segue pronta. Aperte espaço!' },
      proved: 'Provado! Só os certos passam pelo novo “if”. Toque neles por pontos extras!',

      sorry: (number, why) => `Desculpa, ${number}! ${why}`,
      unchecked: (why) => `A ponte não confere. ${why}`,
      hidden: 'Espera! Ainda não vejo o número.',

      lazy: (points) => `Aquele devagarinho podia passar. ${points} pontos por esperar!`,
      boxesFell: (last) => `Caíram caixas! Agora a última posição é ${last}.`,

      wellDone: ['Mandou bem!', 'Bom trabalho!', 'A ponte segue firme!'],
      didNotLook: 'Viu? Não olhei para nenhum deles.',
      mendedPlank: 'Consertei uma tábua para você.',
      mendedCracks: 'Fechei as rachaduras.',
      mendedRound: 'Sem erros! Então consertei algo.',

      allAtOnce: 'Todos os 256 de uma vez! Rápido, toque!',
      smallerThan200: (x) => `${x} é menor que 200!`,
      stop: (caught) => `Pare! Você pegou ${caught} de 56. Ninguém dá conta na mão. Prove!`,
      openRoad: 'Provado! O “if” manda os errados embora. Ninguém precisa vigiar.',
    },

    cards: {
      sign: {
        over: 'Regra da ponte',
        mayCross: 'Pode passar',
        tapIt: 'Toque!',
        keys: 'Teclas: ← ↓ → acertam o primeiro da faixa. Espaço é “Prove!”.',
        go: 'Vai!',
      },
      pause: {
        title: 'Pausa',
        rules: 'Toque em quem quebra a regra. Na faixa amarela vale mais. Um erro racha uma tábua.',
        proof: 'Cada acerto dá tempo para Ra escrever a prova. Quando estiver pronta, aperte “Prove!”.',
        keys: 'Teclas: ← ↓ → acertam o primeiro de uma faixa. Espaço é “Prove!”, P pausa.',
        goOn: 'Continuar',
        stop: 'Parar o jogo',
      },
      lost: {
        title: 'A ponte caiu',
        tappedGoodOne: (why) => `Você tocou em um certo. ${why}`,
        again: (wave) => `Tentar onda ${wave} de novo`,
        back: 'Voltar ao começo',
        newBest: (round) => `Novo recorde! Você chegou à rodada ${round}.`,
        notBest: (round, missing, points) =>
          plural('pt', missing, {
            one: `Você chegou à rodada ${round}. Só mais ${points} ponto para um novo recorde!`,
            many: `Você chegou à rodada ${round}. Só mais ${points} pontos para um novo recorde!`,
            other: `Você chegou à rodada ${round}. Só mais ${points} pontos para um novo recorde!`,
          }),
        playAgain: 'Jogar de novo',
      },

      big: {
        ready: 'Você manda bem! Mas um u8 pode ir de 0 a 255, e agora todos os 256 vêm <strong>de uma vez</strong>.',
        start: 'Pode mandar!',
      },
      fail: {
        stamp: 'Não compila',
        why: '<code>cross</code> exige <code>x &lt; 200</code>, e quem chama tem que garantir isso. <code>stampede</code> não garante: aceita qualquer x. A compilação para e o programa nunca começa.',
        check: 'Confira antes com “if”',
      },
      builds: {
        stamp: 'Compila',
        why: 'Dentro do <code>if</code>, x é sempre menor que 200. Basta isso: a prova cobre os 256 números de uma vez, antes de alguém correr.',
        open: 'Abra a estrada!',
      },
      end: {
        title: 'Todos os 200 chegaram!',
        missed: (watched, missed) => {
          const runners = plural('pt', watched, {
            one: `${watched} corredor`,
            many: `${watched} corredores`,
            other: `${watched} corredores`,
          });
          const badOnes = plural('pt', missed, {
            one: `${missed} errado`,
            many: `${missed} errados`,
            other: `${missed} errados`,
          });
          return `Você vigiou ${runners} na mão e deixou ${badOnes} passar.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('pt', watched, {
            one: `${watched} corredor`,
            many: `${watched} corredores`,
            other: `${watched} corredores`,
          });
          const goodOnes = plural('pt', stopped, {
            one: `${stopped} certo`,
            many: `${stopped} certos`,
            other: `${stopped} certos`,
          });
          return `Você vigiou ${runners} na mão sem perder errados, mas parou ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('pt', watched, {
            one: `${watched} corredor`,
            many: `${watched} corredores`,
            other: `${watched} corredores`,
          });
          return `Você vigiou ${runners} na mão e não perdeu nenhum. Olho de águia!`;
        },
        caughtAll: 'Você pegou até todos os 56 errados na última rodada. Uau! Com o “if” ninguém precisa fazer isso.',
        caughtSome: (caught, rest) =>
          `Na última rodada você pegou ${caught} dos 56 errados. O “if” mandou os outros ${rest} embora sem ninguém vigiar.`,
        caughtNone: 'Na última rodada o “if” mandou todos os 56 errados embora, e ninguém precisou vigiar.',
        proof: (lastRound) =>
          `${lastRound} Ra provou antes de alguém correr. A mesma prova funcionaria para bilhões de corredores.`,
        inARow: 'Maior sequência',
        keepGoing: 'Continuar',
        learn: 'Aprender Rattle',
      },

      pick: {
        over: (round) => `Rodada ${round}`,
        title: 'Qual placa você quer?',
        faster: 'Fica mais rápido a cada rodada. Sem erros, eu conserto uma tábua.',
        normal: 'Pontos normais',
        double: 'Pontos em dobro',
        stop: 'Parar aqui',
      },

      score: 'Pontos',
      bestScore: 'Recorde',
    },

    copy: {
      button: 'Copiar resultado',
      done: 'Copiado',
      failed: 'Não deu para copiar',
      lost: (score, round, number) =>
        `Fiz ${score} pontos e cheguei à rodada ${round} em Stampede! Aí o ${number} me pegou. Consegue bater?`,
      won: (watched, missed) =>
        `Vigiei ${watched} corredores em Stampede! e deixei passar ${missed}. A prova não olhou nenhum e não errou nenhum.`,
    },
  },
};
