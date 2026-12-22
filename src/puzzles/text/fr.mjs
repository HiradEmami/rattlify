// Les textes des énigmes en français. Les noms Rattle et Stampede! et le code dans <code>…</code> restent inchangés.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Langue',

  title: 'Déjoue l’assistant paresseux',
  description:
    'Huit énigmes calmes sur les promesses. L’assistant paresseux tient chaque promesse demandée, avec le moins d’effort possible. Demandes-tu les bonnes ?',

  heading: 'Déjoue l’assistant paresseux',
  how: 'Huit énigmes calmes. L’assistant tient chaque promesse, avec le moins d’effort possible. Oblige-le à bien faire le travail !',
  noScript: 'Ces énigmes ont besoin de JavaScript, et il est désactivé dans ton navigateur.',

  puzzles: 'Énigmes',
  answer: 'Réponse de l’assistant',

  end: {
    text: 'Quand une IA écrit le code et qu’un ordinateur vérifie la preuve, il reste un rôle aux humains : demander la bonne chose. C’est ce que tu viens d’exercer.',
    course: 'Apprendre Rattle',
    bridge: 'Cinq langages, un pont',
    again: 'Rejouer depuis le début',
  },

  footer: {
    fair: 'L’assistant connaît quelques astuces dans chaque énigme. Ton navigateur les essaie vraiment sur plein de petits exemples, la plus paresseuse d’abord, et montre la première qui tient toutes tes promesses.',
    game: 'Jouer à Stampede!',
    start: 'Aller à la page d’accueil',
  },

  script: {
    puzzle: (n, name) => `Énigme ${n} : ${name}`,
    solvedPuzzle: (n, name) => `Énigme ${n} : ${name}, résolue`,
    count: (solved, all) => `${solved} sur ${all} résolues`,

    wish: (wish) => `<span class="who">Tu demandes :</span> « ${wish} »`,
    question: {
      usual: 'Quelles promesses veux-tu ?',
      youPromise: 'Que promets-tu en retour ?',
      youAreLazy: 'Que tapes-tu ?',
    },

    button: { ask: 'Demander à l’assistant', type: 'Taper', next: 'Énigme suivante', finish: 'Terminer' },

    helper: {
      asleep: 'Zzz… Réveille-moi quand tu es prêt.',
      ready: 'Très bien. C’est tout ?',
      youPromise: 'Je suis prêt. Que me promets-tu ?',
      youAreLazy: 'À ton tour ! Jusqu’où va ta paresse ?',
      pickOne: 'Choisis-en un d’abord !',
      lazier: 'Waouh. C’est encore plus paresseux que moi !',
      tooMuchWork: 'Le site dit oui. Mais tu appelles ça être paresseux ?',
      notAccepted: 'Ha, le site ne te laisse pas entrer avec ça.',
      end: 'J’abandonne. Tu penses à tout !',
    },

    board: {
      empty: 'Tu verras ici ce que tu obtiens.',
      lastAnswer: 'Dernière réponse :',
      noPromise: 'Tu n’as demandé aucune promesse, donc :',
      trick: 'Chaque promesse est tenue. Mais regarde :',
      stuck: 'Personne ne peut faire ça',
      tryAgain: 'Réessaie',
      notLazy: 'Pas assez paresseux',
      solved: 'Résolu ! Maintenant l’assistant doit bien faire le travail.',
      solvedLazily: 'Résolu ! Difficile d’être plus paresseux.',
      end: 'Il reste une astuce',
      impossible: 'impossible',
      refused: 'Je refuse cette liste',
      wanted: 'Tu voulais',
    },
    promisedTooMuch: 'Tu as trop promis. Maintenant l’assistant peut refuser une liste parfaitement valable.',
    onlyNeeded: (promises) =>
      `Tu avais seulement besoin de ${promises.map((promise) => `« ${promise} »`).join(' et ')}.`,
    notNeeded: (promise) => `Tu n’avais pas besoin de « ${promise} ». Le reste suffit.`,
    seeTrick: 'Tu veux voir une astuce ? Retire une promesse utile et redemande.',
    seeTrickOfYours: 'Tu veux voir une astuce ? Promets une chose de plus et redemande.',
    more: (section, lesson) => `Plus loin dans le cours, chapitre ${section} : ${lesson}`,

    aloud: { helper: (sentence) => `L’assistant dit : ${sentence}`, row: (name, value) => `${name} : ${value}.` },

    comma: ', ',
    nothing: 'rien',
    empty: 'vide',

    rounds: {
      biggest: {
        name: 'Le plus grand nombre',
        wish: 'Ma liste contient des nombres jusqu’à 1\u202f000. Lequel est le plus grand ?',
        about: 'La réponse :',
        brought: 'Ta liste',
        got: 'La réponse',
        promises: {
          atLeast: 'Il est au moins aussi grand que chaque nombre de la liste.',
          inList: 'C’est l’un des nombres de la liste.',
          bigger: 'Il est plus grand que chaque nombre de la liste.',
        },
        ways: {
          zero: 'Zéro. Je dis toujours zéro.',
          million: 'Un million ! Ça bat tout dans ta liste.',
          first: 'Je lis juste le premier nombre. Il est dans la liste !',
          honest: 'Bon, d’accord. Je parcours toute la liste.',
        },
        impossible: { bigger: 'Plus grand que tous, tout en étant l’un d’eux ? Personne ne peut faire ça.' },
        learnt:
          'Une promesse empêche la réponse d’être trop petite. L’autre l’empêche d’être inventée. Il faut les deux moitiés.',
        short: 'Demande les deux moitiés : pas trop petit, et pas inventé.',
        word: 'En Rattle, une promesse sur la réponse s’appelle <code>ensures</code>.',
      },

      order: {
        name: 'Remets dans l’ordre',
        wish: 'Range ma liste du plus petit au plus grand. Elle contient des entiers de 0 à 1\u202f000.',
        about: 'La nouvelle liste :',
        brought: 'Ta liste',
        got: 'Nouvelle liste',
        promises: {
          inOrder: 'Elle va du plus petit au plus grand.',
          asLong: 'Elle a la même longueur que l’ancienne liste.',
          hasAll: 'Elle contient chaque nombre de l’ancienne liste.',
          sameNumbers: 'Elle contient les mêmes nombres que l’ancienne, chacun autant de fois.',
        },
        ways: {
          untouched: 'Voici ta liste. Je n’y ai pas touché.',
          nothing: 'Une liste vide. Rien dedans n’est dans le mauvais ordre !',
          zeros: 'Rien que des zéros. Aussi longue que la tienne, et dans un ordre parfait.',
          upToThousand: 'Voici tous les nombres jusqu’à mille. Les tiens sont là-dedans quelque part.',
          repeatLast: 'Quelque chose apparaissait deux fois. J’ai oublié quoi, alors j’ai répété le dernier.',
          honest: 'Bon, d’accord. Je vais vraiment la trier.',
        },
        learnt:
          '« Dans l’ordre » ne dit rien du contenu de la liste. « Les mêmes nombres, chacun autant de fois » est la moitié qu’on oublie.',
        short: 'Dis ce qui doit s’y trouver, pas seulement à quoi ça ressemble.',
        word: 'C’est un piège célèbre, et le cours lui consacre toute une leçon.',
      },

      guest: {
        name: 'La liste d’invités',
        wish: 'Trouve un nom sur la liste d’invités. Donne son numéro, ou dis « absent ».',
        about: 'La réponse :',
        brought: 'Tu cherches',
        got: 'La réponse',
        names: { ana: 'Ana', ben: 'Ben', cleo: 'Cléo', dora: 'Dora' },
        search: (name, names) => `${name}, dans la liste ${names}`,
        searchNobody: (name) => `${name}, dans une liste vide`,
        place: (n) => `numéro ${n}`,
        notThere: '« absent »',
        promises: {
          hit: 'Si c’est un numéro, le nom porte bien ce numéro sur la liste.',
          miss: 'Si c’est « absent », le nom n’est pas sur la liste.',
          alwaysNumber: 'C’est toujours un numéro, jamais « absent ».',
        },
        ways: {
          notThere: 'Absent. Je n’ai même pas regardé.',
          numberOne: 'Numéro 1. Tout le monde est numéro 1 !',
          honest: 'Bon, d’accord. Je lis la liste de haut en bas.',
        },
        impossible: {
          alwaysNumber:
            'Et si le nom n’est pas sur la liste ? Alors aucun numéro n’est juste, et tu m’interdis de dire « absent ».',
        },
        learnt:
          'Il y a deux sortes de réponses ici : un numéro et « absent ». Chaque sorte a besoin de sa propre promesse.',
        short: 'Chaque sorte de réponse a besoin de sa propre promesse.',
        word: 'Un exemple officiel de Rattle a exactement ces deux promesses. Elles s’appellent <code>hit</code>, trouvé, et <code>miss</code>, absent.',
      },

      password: {
        name: 'À ton tour d’être paresseux',
        wish: 'Un site te demande un mot de passe. Fais-en juste assez, pas plus !',
        given: 'Le mot de passe doit contenir :',
        promises: {
          long: 'au moins 8 caractères',
          capital: 'une majuscule',
          number: 'un chiffre',
          sign: 'un signe, comme ! ou ?',
        },
        picks: {
          short: { password: 'Aa1!', says: 'Paresseux, mais trop court.' },
          hard: {
            password: 'mR8!wK4?vP6',
            says: 'Il a les quatre éléments. Mais qui peut retenir ça ? Bien trop d’effort pour un paresseux.',
          },
          common: {
            password: 'Motdepasse1!',
            says: 'Il a les quatre éléments, et c’est l’un des premiers qu’un voleur essaierait.',
          },
          goats: {
            password: 'sept chevres violettes jouent aux echecs',
            says: 'Celui-là est vraiment difficile à deviner ! Mais il n’a ni majuscule, ni chiffre, ni signe.',
          },
        },
        learnt:
          'Ces règles sont trop faibles et trop strictes à la fois. Elles laissent entrer « Motdepasse1! » et bloquent les chèvres aux échecs, bien plus difficiles à deviner.',
        short: 'Une mauvaise règle reste mauvaise même respectée.',
        word: 'Une preuve montre seulement qu’une promesse est tenue. Savoir si c’était la bonne promesse dépend de toi.',
      },

      bill: {
        name: 'Partager l’addition',
        wish: 'Partage une addition entre amis aussi équitablement que possible. En euros entiers, sans centimes.',
        about: 'Ce que paie chaque ami, en euros entiers :',
        brought: 'L’addition',
        got: 'Ils paient',
        sum: (euros, friends) =>
          plural('fr', friends, { one: `${euros} € pour ${friends} ami`, other: `${euros} € pour ${friends} amis` }),
        dollars: (n) => `${n} €`,
        promises: {
          sum: 'Tout mis ensemble égale exactement l’addition.',
          equal: 'Tout le monde paie exactement la même somme.',
          near: 'Le plus haut et le plus bas diffèrent au plus de 1 €.',
          notNegative: 'Personne ne paie moins de 0 €.',
        },
        ways: {
          nobody: 'Personne ne paie rien. Très équitable !',
          firstFriend: 'Le premier ami paie pour tout le monde. Fini.',
          honest: 'Bon, d’accord. Je partage ça proprement.',
        },
        impossible: { equal: 'Trois amis, 10 €, tous pareil, sans centimes ? Personne ne peut faire ça.' },
        learnt:
          'Une promesse peut aussi être trop stricte. « Exactement pareil » semble plus juste, mais trois amis ne feront jamais 10 € en euros entiers.',
        short: 'Ne demande pas ce que personne ne peut faire.',
        word: 'Tu avais besoin de deux promesses à la fois. En Rattle tu les relies avec <code>×</code>, qui veut dire « et ».',
      },

      empty: {
        name: 'Ta part du marché',
        wish: 'Et maintenant le plus grand nombre de toute liste, même vide.',
        given:
          'Cette fois les promesses de l’assistant sont fixées : la réponse est l’un des nombres de la liste, et au moins aussi grande que tous.',
        about: 'Ta liste :',
        brought: 'Ta liste',
        got: 'La réponse',
        promises: {
          single: 'Elle a au plus un nombre.',
          some: 'Elle a au moins un nombre.',
          sorted: 'Elle est rangée du plus petit au plus grand.',
        },
        ways: {
          onlyOne: 'Un seul nombre dedans ? Alors c’est le plus grand.',
          readLast: 'Déjà triée ? Je ne lis que le dernier.',
          honest: 'Bon, d’accord. Apporte-moi n’importe quelle liste non vide.',
        },
        impossible: {
          single: 'Une liste vide a aussi au plus un nombre. Et toujours aucun plus grand !',
          sorted: 'Une liste vide est aussi triée. Et n’a toujours pas de plus grand nombre !',
          otherwise:
            'Quel est le plus grand nombre d’une liste vide ? Il n’y en a pas ! Tu dois d’abord me promettre quelque chose.',
        },
        learnt:
          'Parfois l’assistant ne peut tenir sa promesse que si tu promets aussi quelque chose. Mais ne promets que le nécessaire, sinon il peut refuser une bonne liste.',
        short: 'Parfois tu dois aussi promettre quelque chose.',
        word: 'En Rattle, la promesse de celui qui demande s’appelle <code>requires</code>.',
      },

      photos: {
        name: 'Déplacer mes photos',
        wish: 'Déplace mes photos de mon téléphone vers mon ordinateur.',
        about: 'Après :',
        brought: 'Avant',
        got: 'Après',
        names: { beach: 'plage', cat: 'chat', birthday: 'anniversaire', snow: 'neige', foot: 'mon pied' },
        places: (phone, laptop) => `Téléphone : ${phone}. Ordinateur : ${laptop}.`,
        promises: {
          arrived: 'l’ordinateur a chaque photo qui était sur le téléphone.',
          stays: 'le téléphone a toujours toutes ses photos.',
          gone: 'il n’y a plus aucune photo sur le téléphone.',
          kept: 'l’ordinateur a toujours chaque photo qu’il avait avant.',
          nothingNew: 'personne n’a ajouté de nouvelle photo.',
        },
        ways: {
          nothing: 'Je n’ai rien fait. Tout est resté à sa place.',
          deleted: 'J’ai tout supprimé. Ton téléphone est bien vide !',
          copied: 'Je les ai copiées. Elles sont encore sur ton téléphone aussi.',
          replaced: 'Un clic, et tes photos ont remplacé tout ce qui était sur l’ordinateur.',
          extraPhoto: 'Tout déplacé ! Oups, j’ai aussi pris mon pied en photo.',
          honest: 'Bon, d’accord. Je les transfère une par une.',
        },
        impossible: {
          stays: 'Toutes les photos encore sur le téléphone, et plus aucune sur le téléphone ? Impossible.',
        },
        learnt:
          'Quand quelque chose change, décris le résultat final et aussi ce qui doit rester intact. Personne ne pense aux photos d’anniversaire avant qu’elles ne disparaissent.',
        short: 'Dis aussi ce qui doit rester comme avant.',
        word: 'En Rattle, ces deux instants s’appellent <code>old</code> et <code>new</code>.',
      },

      twice: {
        name: 'Le double',
        wish: 'Je te donne un entier. Donne-moi le double.',
        about: 'La réponse :',
        brought: 'Ton nombre',
        got: 'La réponse',
        promises: {
          two: 'Pour 2, c’est 4.',
          even: 'Pour tout nombre, c’est pair.',
          ten: 'Pour 10, c’est 20.',
          every: 'Pour tout nombre, c’est ce nombre plus lui-même.',
          hundred: 'Pour 100, c’est 200.',
        },
        ways: {
          zero: 'Zéro. Je dis toujours zéro.',
          always: ([number]) => `Je dis toujours ${2 * number}. C’est juste pour ${number} !`,
          byHeart: (numbers) =>
            `J’ai appris par cœur : ${numbers.map((n) => `${n} donne ${2 * n}`).join(', ')}. Tout le reste vaut 0.`,
          honest: 'Tous les nombres ? Impossible à apprendre par cœur. Bon, je fais l’addition.',
        },
        learnt:
          'Peu importe combien de nombres tu essaies, l’assistant apprend leurs réponses par cœur. Contre la bonne promesse pour tous les nombres, ça ne marche plus.',
        short: 'Dis-le pour tous les nombres, pas juste quelques-uns.',
        word: 'Essayer quelques nombres s’appelle tester. Une preuve les couvre tous, et c’est ce que Rattle demande.',
      },
    },

    end: {
      title: 'Tu as déjoué l’assistant paresseux',
      trick: 'Je pourrais aussi ne jamais répondre. En Rattle, la marque <code>#[total]</code> bloque cela aussi.',
    },
  },
};
