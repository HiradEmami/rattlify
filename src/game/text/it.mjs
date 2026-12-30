import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Lingua',

  title: 'Stampede! Un gioco sulle dimostrazioni',
  description:
    'I numeri corrono lungo la strada. Tocca quelli che violano la regola prima che arrivino al ponte. Finché non ne arrivano 256 insieme e solo una dimostrazione può aiutarti.',

  intro: 'Tocca i numeri che violano la regola, <span>prima che arrivino al ponte.</span>',
  play: 'Gioca',
  endlessRounds: 'Round infiniti',
  puzzles: 'Oppure rompicapi tranquilli',
  startPage: 'Pagina iniziale',

  noScript: {
    why: 'Questo gioco richiede JavaScript, che al momento è disattivato nel tuo browser.',
    link: 'Vai alla pagina iniziale',
  },

  labels: { canvas: 'La strada verso il ponte, con i corridori numerati', otherPages: 'Altre pagine', pause: 'Pausa' },

  script: {
    sound: 'Suono',
    slower: 'Corridori più lenti',
    best: (score) => `Il tuo record è ${score}.`,

    prove: {
      button: 'Dimostralo!',
      done: 'Dimostrato',
      ready: 'Dimostralo',
      notReady: (written, all) => `Dimostralo. ${written} parti su ${all} della dimostrazione sono scritte`,
    },

    planks: (left, all) => `${left} assi su ${all} rimaste`,
    across: (n) => `${n} passati`,

    rules: {
      small: {
        title: (n) => `Minore di ${n}`,
        road: (n) => `sotto ${n}`,
        no: (x, n) => `${x} non è minore di ${n}.`,
        yes: (x, n) => `${x} è minore di ${n}.`,
        explain: (n) => `x è il numero su un corridore. Il ponte richiede che x sia minore di ${n}.`,
      },
      upto: {
        title: (n) => `${n} o minore`,
        road: (n) => `fino a ${n}`,
        no: (x, n) => `${x} è maggiore di ${n}.`,
        yes: (x, n) => `${x} è minore di ${n}.`,
        allowedNow: (n) => `Ora ${n} può passare.`,
        equal: (n) => `${n} non è maggiore di ${n}.`,
        explain: (n) => `≤ significa “minore o uguale”, quindi può passare anche ${n}.`,
      },
      not: {
        title: (n) => `Qualsiasi numero tranne ${n}`,
        road: (n) => `non ${n}`,
        no: (n) => `${n} è l’unico numero che non può passare.`,
        yes: (x, n) => `${x} non è ${n}.`,
        explain: (n) => `≢ significa “diverso da”. Solo ${n} deve restare fuori.`,
      },
      even: {
        title: 'Solo numeri pari',
        road: 'pari',
        no: (x) => `${x} è dispari.`,
        yes: (x) => `${x} è pari.`,
        explain:
          'I numeri pari finiscono per 0, 2, 4, 6 o 8. % è il resto della divisione: 7 % 2 fa 1 e 8 % 2 fa 0. ≡ significa “è uguale a”.',
      },
      tens: {
        title: 'Solo 0, 10, 20 …',
        road: '0, 10, 20 …',
        no: (x, digit) => `${x} finisce per ${digit}, non per 0.`,
        yes: (x) => `${x} finisce per 0.`,
        zero: '0 % 10 fa 0.',
        explain:
          'Questi numeri finiscono per 0. % è il resto della divisione: 25 % 10 fa 5 e 30 % 10 fa 0. ≡ significa “è uguale a”.',
      },
      between: {
        title: (a, b) => `Da ${a} a ${b}`,
        road: (a, b) => `da ${a} a ${b}`,
        tooSmall: (x, a) => `${x} è minore di ${a}.`,
        tooBig: (x, b) => `${x} è maggiore di ${b}.`,
        yes: (x, a, b) => `${x} è tra ${a} e ${b}.`,
        explain: '× tra due regole significa “e”. Devono essere vere entrambe.',
      },
      place: {
        title: (last) => `Posti da 0 a ${last}`,
        road: (last) => `da 0 a ${last}`,
        no: (i, last) => `Non esiste il posto ${i}, l’ultimo è ${last}.`,
        yes: (i) => `Il posto ${i} è nella lista.`,
        explain: (count, last) => {
          const inWords = { 3: 'tre', 4: 'quattro', 5: 'cinque', 6: 'sei', 7: 'sette' }[count];
          return `Un corridore ha un posto, il numero in grassetto sotto la casella. Contiamo da 0, quindi l’ultimo di ${inWords} posti è ${last}.`;
        },
      },
      sum: {
        title: 'Insieme, 255 o meno',
        road: 'fino a 255',
        no: (a, b, sum) => `${a} + ${b} fa ${sum}, più di 255.`,
        yes: (a, b, sum) => `${a} + ${b} fa solo ${sum}.`,
        explain: 'Ogni corridore ha due numeri. Un u8 si ferma a 255, quindi se a + b è maggiore, non ci sta.',
      },
      order: {
        title: 'Il primo non è maggiore',
        road: 'low, high',
        no: (a, b) => `${a} è maggiore di ${b}.`,
        yes: (a, b) => `${a} è minore di ${b}.`,
        equal: (a) => `${a} e ${a} sono uguali, e va bene.`,
        explain: 'Ogni corridore ha due numeri, low e high. ≤ lascia passare anche quelli uguali.',
      },
      nobody: {
        title: 'Minore di 0',
        road: 'sotto 0',
        no: (x) => `${x} non è minore di 0. Nessuno lo è.`,
        explain: 'Pensa prima di toccare. Chi può passare qui?',
        after:
          'Nessuno poteva passare. Una regola che nessuno può rispettare è inutile, anche con una dimostrazione perfetta.',
      },
      everybody: {
        title: '255 o minore',
        road: 'fino a 255',
        yes: (x) => `${x} va bene. Un u8 non è mai maggiore di 255.`,
        explain: 'Pensa prima di toccare. x è un u8, quindi va da 0 a 255.',
        after: 'Tutti possono passare: un u8 non è mai maggiore di 255. Quella regola non chiedeva nulla.',
      },
    },

    pops: {
      close: (points) => `Al pelo! +${points}`,
      saved: (points) => `Uff! +${points}`,
      double: (points) => `Doppio! +${points}`,
      strike: (points) => `Strike! +${points}`,
      oops: 'Ops!',
      lazy: (points) => `Basta così! +${points}`,
      turnBack: (n, points) =>
        plural('it', n, {
          one: `${n} torna indietro! +${points}`,
          many: `${n} tornano indietro! +${points}`,
          other: `${n} tornano indietro! +${points}`,
        }),
    },

    say: {
      stop42: { tap: 'Ferma 42! Toccalo.', keys: 'Ferma 42! Premi ↓.' },
      let3Cross: 'Sì! Ora 3. È minore di 10, quindi lascialo passare.',
      keep3: 'No, lascia passare 3! È minore di 10.',
      lessonDone: 'Bene! Ogni colpo mi dà tempo per scrivere una dimostrazione. Ferma i cattivi!',

      waves: [
        'Tocca chiunque violi la regola!',
        'Colpiscili sulla striscia gialla per più punti!',
        'Quello che colpisci abbatte i cattivi dietro di lui.',
        'Guarda l’ultima cifra.',
        'Attento, alcuni cambiano corsia.',
      ],

      proofAsGift: 'La mia dimostrazione è pronta! Eccoli arrivare…',
      tooMany: { tap: 'Troppi! Premi “Dimostralo”.', keys: 'Troppi! Premi la barra spaziatrice.' },
      proofReady: {
        tap: 'La dimostrazione è pronta. Premi “Dimostralo”!',
        keys: 'La dimostrazione è pronta. Premi la barra spaziatrice!',
      },
      proofStillReady: {
        tap: 'La dimostrazione è ancora pronta. Premi “Dimostralo”!',
        keys: 'La dimostrazione è ancora pronta. Premi la barra spaziatrice!',
      },
      proved: 'Dimostrato! Solo i buoni passano il nuovo “if”. Toccali per punti extra!',

      sorry: (number, why) => `Scusa, ${number}! ${why}`,
      unchecked: (why) => `Il ponte non controlla. ${why}`,
      hidden: 'Aspetta! Non vedo ancora il numero.',

      lazy: (points) => `Quel tipo lento poteva passare. ${points} punti per l’attesa!`,
      boxesFell: (last) => `Sono cadute delle caselle! Ora l’ultimo posto è ${last}.`,

      wellDone: ['Ben fatto!', 'Ottimo lavoro!', 'Il ponte è ancora lì!'],
      didNotLook: 'Vedi? Non ne ho guardato nemmeno uno.',
      mendedPlank: 'Ho riparato un’asse per te.',
      mendedCracks: 'Ho sistemato le crepe.',
      mendedRound: 'Nessun errore! Così ho riparato qualcosa.',

      allAtOnce: 'Tutti e 256 insieme! Presto, tocca!',
      smallerThan200: (x) => `${x} è minore di 200!`,
      stop: (caught) => `Fermi! Ne hai presi ${caught} su 56. Nessuno ce la fa a mano. Dimostralo!`,
      openRoad: 'Dimostrato! L’“if” rimanda a casa i cattivi. Nessuno deve fare la guardia.',
    },

    cards: {
      sign: {
        over: 'Il ponte richiede',
        mayCross: 'Può passare',
        tapIt: 'Toccalo!',
        keys: 'Tasti: ← ↓ → colpiscono il primo corridore nella corsia. Spazio è “Dimostralo”.',
        go: 'Via!',
      },
      pause: {
        title: 'In pausa',
        rules:
          'Tocca i corridori che violano la regola. Ottieni il massimo dei punti sulla striscia gialla. Un tocco sbagliato incrina un’asse.',
        proof: 'Ogni colpo dà a Ra il tempo di scrivere una dimostrazione. Quando è pronta, premi “Dimostralo”.',
        keys: 'Tasti: ← ↓ → colpiscono il primo corridore nella corsia. Spazio è “Dimostralo”, P mette in pausa.',
        goOn: 'Continua',
        stop: 'Interrompi partita',
      },
      lost: {
        title: 'Il ponte non c’è più',
        tappedGoodOne: (why) => `Hai toccato uno buono. ${why}`,
        again: (wave) => `Riprova l’ondata ${wave}`,
        back: 'Torna all’inizio',
        newBest: (round) => `Nuovo record! Hai raggiunto il round ${round}.`,
        notBest: (round, missing, points) =>
          plural('it', missing, {
            one: `Hai raggiunto il round ${round}. Solo ${points} punto in più ed è un nuovo record!`,
            many: `Hai raggiunto il round ${round}. Solo ${points} punti in più ed è un nuovo record!`,
            other: `Hai raggiunto il round ${round}. Solo ${points} punti in più ed è un nuovo record!`,
          }),
        playAgain: 'Gioca ancora',
      },

      big: {
        ready:
          'Te la cavi bene! Ma un u8 può essere qualsiasi numero da 0 a 255, e ora arrivano tutti e 256 <strong>insieme</strong>.',
        start: 'Fatti sotto!',
      },
      fail: {
        stamp: 'Questo non compila',
        why: '<code>cross</code> richiede <code>x &lt; 200</code>, e chi lo chiama deve garantirlo. <code>stampede</code> non lo fa: accetta qualsiasi x. Così la compilazione si ferma e un programma simile non parte mai.',
        check: 'Controllalo prima con “if”',
      },
      builds: {
        stamp: 'Questo compila',
        why: 'Dentro l’<code>if</code>, x è sempre minore di 200. Ecco la ragione, e alla dimostrazione basta una volta sola per tutti e 256 i numeri, prima che parta qualcuno.',
        open: 'Apri la strada!',
      },
      end: {
        title: 'Ce l’hanno fatta tutti e 200!',
        missed: (watched, missed) => {
          const runners = plural('it', watched, {
            one: `${watched} corridore`,
            many: `${watched} corridori`,
            other: `${watched} corridori`,
          });
          const badOnes = plural('it', missed, {
            one: `${missed} cattivo`,
            many: `${missed} cattivi`,
            other: `${missed} cattivi`,
          });
          return `Hai controllato ${runners} a mano e hai lasciato passare ${badOnes}.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('it', watched, {
            one: `${watched} corridore`,
            many: `${watched} corridori`,
            other: `${watched} corridori`,
          });
          const goodOnes = plural('it', stopped, {
            one: `${stopped} buono`,
            many: `${stopped} buoni`,
            other: `${stopped} buoni`,
          });
          return `Hai controllato ${runners} a mano senza farti sfuggire nessun cattivo, ma hai fermato ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('it', watched, {
            one: `${watched} corridore`,
            many: `${watched} corridori`,
            other: `${watched} corridori`,
          });
          return `Hai controllato ${runners} a mano senza farti sfuggire nessuno. Ottimo occhio!`;
        },
        caughtAll: 'Hai persino preso tutti e 56 i cattivi nell’ultimo round. Wow! Con l’“if” non deve farlo nessuno.',
        caughtSome: (caught, rest) =>
          `Nell’ultimo round hai preso ${caught} dei 56 cattivi. L’“if” ha rimandato a casa gli altri ${rest}, senza che nessuno dovesse fare la guardia.`,
        caughtNone:
          'Nell’ultimo round l’“if” ha rimandato a casa tutti e 56 i cattivi, senza che nessuno dovesse fare la guardia.',
        proof: (lastRound) =>
          `${lastRound} Ra lo ha dimostrato prima che partisse qualcuno. La stessa dimostrazione funzionerebbe per miliardi di corridori.`,
        inARow: 'Massimo di fila',
        keepGoing: 'Continua a giocare',
        learn: 'Impara Rattle',
      },

      pick: {
        over: (round) => `Round ${round}`,
        title: 'Quale cartello vuoi?',
        faster: 'Diventa più veloce a ogni round. Dopo un round senza errori, riparo un’asse.',
        normal: 'Punti normali',
        double: 'Punti doppi',
        stop: 'Fermati qui',
      },

      score: 'Punteggio',
      bestScore: 'Il tuo record',
    },

    copy: {
      button: 'Copia il mio risultato',
      done: 'Copiato',
      failed: 'Copia non riuscita',
      lost: (score, round, number) =>
        `Ho fatto ${score} punti e ho raggiunto il round ${round} in Stampede! Poi ${number} mi ha fregato. Riesci a battermi?`,
      won: (watched, missed) =>
        `Ho controllato ${watched} corridori in Stampede! e me ne sono sfuggiti ${missed}. La dimostrazione non ne ha guardato nessuno e non se n’è fatta sfuggire nessuno.`,
    },
  },
};
