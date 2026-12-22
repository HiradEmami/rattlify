// Tous les textes du jeu Stampede! en français.
// Non traduits : Stampede!, Ra, Rattle, et le code : x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Langue',

  title: 'Stampede! Un jeu sur les preuves',
  description:
    'Des nombres déferlent sur la route. Touche ceux qui enfreignent la règle avant qu’ils n’atteignent le pont. Jusqu’à ce que 256 arrivent d’un coup et que seule une preuve puisse aider.',

  intro: 'Touche les nombres qui enfreignent la règle, <span>avant qu’ils n’atteignent le pont.</span>',
  play: 'Jouer',
  endlessRounds: 'Manches infinies',
  puzzles: 'Plutôt des énigmes calmes',
  startPage: 'Page d’accueil',

  noScript: {
    why: 'Ce jeu a besoin de JavaScript, et il est désactivé dans ton navigateur.',
    link: 'Aller à la page d’accueil',
  },

  labels: { canvas: 'La route vers le pont, avec des coureurs numérotés', otherPages: 'Autres pages', pause: 'Pause' },

  script: {
    sound: 'Son',
    slower: 'Coureurs plus lents',
    best: (score) => `Ton meilleur score est ${score}.`,

    prove: {
      button: 'Prouve-le !',
      done: 'Prouvé',
      ready: 'Prouve-le',
      notReady: (written, all) => `Prouve-le. ${written} parties sur ${all} de la preuve sont écrites`,
    },

    planks: (left, all) => `${left} planches sur ${all} restantes`,
    across: (n) => `${n} passés`,

    rules: {
      small: {
        title: (n) => `Plus petit que ${n}`,
        road: (n) => `sous ${n}`,
        no: (x, n) => `${x} n’est pas plus petit que ${n}.`,
        yes: (x, n) => `${x} est plus petit que ${n}.`,
        explain: (n) => `x est le nombre sur un coureur. Le pont demande que x soit plus petit que ${n}.`,
      },
      upto: {
        title: (n) => `${n} ou moins`,
        road: (n) => `max ${n}`,
        no: (x, n) => `${x} est plus grand que ${n}.`,
        yes: (x, n) => `${x} est plus petit que ${n}.`,
        allowedNow: (n) => `${n} est permis maintenant.`,
        equal: (n) => `${n} n’est pas plus grand que ${n}.`,
        explain: (n) => `≤ veut dire « inférieur ou égal », donc ${n} peut aussi passer.`,
      },
      not: {
        title: (n) => `Tout nombre sauf ${n}`,
        road: (n) => `pas ${n}`,
        no: (n) => `${n} est le seul nombre interdit de passage.`,
        yes: (x, n) => `${x} n’est pas ${n}.`,
        explain: (n) => `≢ veut dire « n’est pas ». Seul ${n} doit rester dehors.`,
      },
      even: {
        title: 'Nombres pairs uniquement',
        road: 'pair',
        no: (x) => `${x} est impair.`,
        yes: (x) => `${x} est pair.`,
        explain:
          'Les pairs finissent par 0, 2, 4, 6 ou 8. % est le reste de la division : 7 % 2 vaut 1 et 8 % 2 vaut 0. ≡ signifie « égal ».',
      },
      tens: {
        title: 'Uniquement 0, 10, 20 …',
        road: '0, 10, 20 …',
        no: (x, digit) => `${x} finit par ${digit}, pas par 0.`,
        yes: (x) => `${x} finit par 0.`,
        zero: '0 % 10 vaut 0.',
        explain:
          'Ces nombres finissent par 0. % est le reste de la division : 25 % 10 vaut 5 et 30 % 10 vaut 0. ≡ signifie « égal ».',
      },
      between: {
        title: (a, b) => `De ${a} à ${b}`,
        road: (a, b) => `${a} à ${b}`,
        tooSmall: (x, a) => `${x} est plus petit que ${a}.`,
        tooBig: (x, b) => `${x} est plus grand que ${b}.`,
        yes: (x, a, b) => `${x} est entre ${a} et ${b}.`,
        explain: '× entre deux règles signifie « et ». Les deux doivent être vraies.',
      },
      place: {
        title: (last) => `Places 0 à ${last}`,
        road: (last) => `0 à ${last}`,
        no: (i, last) => `La place ${i} n’existe pas, la dernière est ${last}.`,
        yes: (i) => `La place ${i} est dans la liste.`,
        explain: (count, last) => {
          const inWords = { 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six', 7: 'sept' }[count];
          return `Chaque coureur porte un numéro de place, en gras sous la case. On compte dès 0 : sur ${inWords} places, la dernière est ${last}.`;
        },
      },
      sum: {
        title: 'Ensemble, 255 au plus',
        road: 'max 255',
        no: (a, b, sum) => `${a} + ${b} vaut ${sum}, plus que 255.`,
        yes: (a, b, sum) => `${a} + ${b} ne vaut que ${sum}.`,
        explain: 'Chaque coureur porte deux nombres. Un u8 s’arrête à 255 : si a + b dépasse, ça ne tient pas.',
      },
      order: {
        title: 'Le premier pas plus grand',
        road: 'low, high',
        no: (a, b) => `${a} est plus grand que ${b}.`,
        yes: (a, b) => `${a} est plus petit que ${b}.`,
        equal: (a) => `${a} et ${a} sont égaux, c’est bon.`,
        explain: 'Chaque coureur porte deux nombres, low et high. ≤ laisse passer les égaux.',
      },
      nobody: {
        title: 'Plus petit que 0',
        road: 'sous 0',
        no: (x) => `${x} n’est pas plus petit que 0. Personne ne l’est.`,
        explain: 'Réfléchis avant de toucher. Qui peut traverser ici ?',
        after:
          'Personne n’a pu passer. Une règle impossible à respecter ne sert à rien, même avec une preuve parfaite.',
      },
      everybody: {
        title: '255 ou moins',
        road: 'max 255',
        yes: (x) => `${x} est bon. Un u8 ne dépasse jamais 255.`,
        explain: 'Réfléchis avant de toucher. x est un u8, donc de 0 à 255.',
        after: 'Tout le monde passe : un u8 ne dépasse jamais 255. Cette règle ne demandait rien.',
      },
    },

    pops: {
      close: (points) => `Juste ! +${points}`,
      saved: (points) => `Ouf ! +${points}`,
      double: (points) => `Doublé ! +${points}`,
      strike: (points) => `Strike ! +${points}`,
      oops: 'Oups !',
      lazy: (points) => `Suffisant ! +${points}`,
      turnBack: (n, points) =>
        plural('fr', n, { one: `${n} repart ! +${points}`, other: `${n} repartent ! +${points}` }),
    },

    say: {
      stop42: { tap: 'Arrête 42 ! Touche-le.', keys: 'Arrête 42 ! Appuie sur ↓.' },
      let3Cross: 'Oui ! Maintenant 3. Il est plus petit que 10, laisse-le passer.',
      keep3: 'Non, laisse passer 3 ! Il est plus petit que 10.',
      lessonDone: 'Bien ! Chaque touche me laisse le temps d’écrire une preuve. Arrête les mauvais !',

      waves: [
        'Touche tous ceux qui enfreignent la règle !',
        'Touche-les sur la bande jaune pour plus de points !',
        'Celui que tu touches renverse les mauvais derrière lui.',
        'Regarde le dernier chiffre.',
        'Attention, certains changent de voie.',
      ],

      proofAsGift: 'Ma preuve est prête ! Et les voilà …',
      tooMany: { tap: 'Trop nombreux ! Appuie sur « Prouve-le ».', keys: 'Trop nombreux ! Appuie sur Espace.' },
      proofReady: {
        tap: 'Ma preuve est prête. Appuie sur « Prouve-le » !',
        keys: 'Ma preuve est prête. Appuie sur Espace !',
      },
      proofStillReady: {
        tap: 'Ma preuve attend toujours. Appuie sur « Prouve-le » !',
        keys: 'Ma preuve attend toujours. Appuie sur Espace !',
      },
      proved: 'Prouvé ! Seuls les bons passent le nouvel « if ». Touche-les pour des points bonus !',

      sorry: (number, why) => `Désolé, ${number} ! ${why}`,
      unchecked: (why) => `Le pont ne vérifie pas. ${why}`,
      hidden: 'Attends ! Je ne vois pas encore le nombre.',

      lazy: (points) => `Ce lent avait le droit. ${points} points pour l’attente !`,
      boxesFell: (last) => `Des cases sont tombées ! La dernière place est maintenant ${last}.`,

      wellDone: ['Bien joué !', 'Beau travail !', 'Le pont tient toujours !'],
      didNotLook: 'Tu vois ? Je n’en ai même pas regardé un seul.',
      mendedPlank: 'Je t’ai réparé une planche.',
      mendedCracks: 'J’ai réparé les fissures.',
      mendedRound: 'Zéro erreur ! Alors j’ai réparé un peu le pont.',

      allAtOnce: 'Les 256 d’un coup ! Vite, touche !',
      smallerThan200: (x) => `${x} est plus petit que 200 !`,
      stop: (caught) => `Stop ! Tu en as arrêté ${caught} sur 56. Impossible à la main. Prouve-le !`,
      openRoad: 'Prouvé ! Le « if » renvoie les mauvais chez eux. Plus besoin de surveiller.',
    },

    cards: {
      sign: {
        over: 'Le pont demande',
        mayCross: 'Peut passer',
        tapIt: 'Touche-le !',
        keys: 'Touches : ← ↓ → frappent le premier coureur d’une voie. Espace : « Prouve-le ».',
        go: 'C’est parti !',
      },
      pause: {
        title: 'En pause',
        rules:
          'Touche les coureurs qui enfreignent la règle. La bande jaune rapporte le plus de points. Une erreur fissure une planche.',
        proof: 'Chaque coup donne à Ra le temps d’écrire une preuve. Quand elle est prête, appuie sur « Prouve-le ».',
        keys: 'Touches : ← ↓ → frappent le premier coureur d’une voie. Espace : « Prouve-le », P : pause.',
        goOn: 'Continuer',
        stop: 'Arrêter la partie',
      },
      lost: {
        title: 'Le pont a cédé',
        tappedGoodOne: (why) => `Tu as touché un bon coureur. ${why}`,
        again: (wave) => `Réessayer la vague ${wave}`,
        back: 'Retour au début',
        newBest: (round) => `Nouveau record ! Tu as atteint la manche ${round}.`,
        notBest: (round, missing, points) =>
          plural('fr', missing, {
            one: `Tu as atteint la manche ${round}. Plus que ${points} point pour battre ton record !`,
            other: `Tu as atteint la manche ${round}. Plus que ${points} points pour battre ton record !`,
          }),
        playAgain: 'Rejouer',
      },

      big: {
        ready:
          'Tu te débrouilles bien ! Mais un u8 peut être n’importe quel nombre de 0 à 255, et les 256 arrivent <strong>en même temps</strong>.',
        start: 'Qu’ils viennent !',
      },
      fail: {
        stamp: 'Ne compile pas',
        why: '<code>cross</code> exige <code>x &lt; 200</code>, et l’appelant doit le garantir. <code>stampede</code> ne le fait pas : il accepte tout x. La compilation s’arrête donc, et un tel programme ne démarre jamais.',
        check: 'Vérifier d’abord avec « if »',
      },
      builds: {
        stamp: 'Ça compile',
        why: 'Dans le <code>if</code>, x est toujours inférieur à 200. C’est la raison, et la preuve n’en a besoin qu’une fois pour tous les 256 nombres, avant que quiconque ne coure.',
        open: 'Ouvrir la route !',
      },
      end: {
        title: 'Les 200 sont tous passés !',
        missed: (watched, missed) => {
          const runners = plural('fr', watched, { one: `${watched} coureur`, other: `${watched} coureurs` });
          const badOnes = plural('fr', missed, { one: `${missed} mauvais`, other: `${missed} mauvais` });
          return `Tu as surveillé ${runners} à la main et laissé passer ${badOnes}.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('fr', watched, { one: `${watched} coureur`, other: `${watched} coureurs` });
          const goodOnes = plural('fr', stopped, { one: `${stopped} bon`, other: `${stopped} bons` });
          return `Tu as surveillé ${runners} à la main sans manquer aucun mauvais, mais tu as arrêté ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('fr', watched, { one: `${watched} coureur`, other: `${watched} coureurs` });
          return `Tu as surveillé ${runners} à la main sans aucune erreur. Quel œil !`;
        },
        caughtAll:
          'Tu as même arrêté les 56 mauvais de la dernière manche. Chapeau ! Avec le « if », personne n’a à le faire.',
        caughtSome: (caught, rest) =>
          `Dans la dernière manche tu as arrêté ${caught} des 56 mauvais. Le « if » a renvoyé les ${rest} autres chez eux, sans surveillance.`,
        caughtNone: 'Dans la dernière manche le « if » a renvoyé les 56 mauvais chez eux, sans aucune surveillance.',
        proof: (lastRound) =>
          `${lastRound} Ra l’a prouvé avant le départ. La même preuve marcherait pour des milliards de coureurs.`,
        inARow: 'Meilleure série',
        keepGoing: 'Continuer',
        learn: 'Apprendre Rattle',
      },

      pick: {
        over: (round) => `Manche ${round}`,
        title: 'Quel panneau veux-tu ?',
        faster: 'Ça accélère à chaque manche. Après une manche sans faute, je répare une planche.',
        normal: 'Points normaux',
        double: 'Points doubles',
        stop: 'S’arrêter là',
      },

      score: 'Score',
      bestScore: 'Ton meilleur score',
    },

    copy: {
      button: 'Copier mon résultat',
      done: 'Copié',
      failed: 'Échec de la copie',
      lost: (score, round, number) =>
        `J’ai fait ${score} points et atteint la manche ${round} dans Stampede! Puis ${number} m’a eu. Feras-tu mieux ?`,
      won: (watched, missed) =>
        `J’ai surveillé ${watched} coureurs dans Stampede! et j’en ai manqué ${missed}. La preuve n’en a regardé aucun et n’en a manqué aucun.`,
    },
  },
};
