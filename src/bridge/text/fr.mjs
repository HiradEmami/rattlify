// Tous les textes de la page « Cinq langages, un pont » en français.
// Les noms des langages, le code et les sorties (undefined, IndexError, panicked, 1234) restent inchangés.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Cinq langages, un pont',
  description:
    'Envoie cinq langages de programmation sur un pont auquel il manque une planche et regarde chacun réagir.',
  language: 'Langue',
  chooseLanguage: 'Choisis un langage',

  bridge: {
    title: 'Cinq langages de programmation s’avancent sur un pont',
    intro:
      'Le pont est une liste de cinq éléments, un par planche. Choisis une planche ou glisse dessus, et regarde. La planche 6 n’existe pas.',
    shortIntro: 'Le pont est une liste de cinq éléments. Pas de planche 6.',
    rattle:
      'Le nouveau, c’est Rattle. Là-bas, tu dois prouver que le code fait ce qu’il promet, sinon il ne devient jamais un programme.',
    sendEveryone: 'Envoyer tout le monde sur la planche',
    hint: 'Glisse sur les planches ou balaie l’image.',
    realLife:
      'Cela arrive vraiment. En 2014, un bug nommé <a href="heartbleed">Heartbleed</a> faisait ce que fait C ici : lire au-delà de ses données. Des attaquants ont pu extraire mots de passe et clés secrètes de serveurs web sans laisser de trace.',

    plank: (n) => `Planche ${n}`,
    missingPlank: 'Planche 6, absente',

    found: (n) => `La planche ${n} est là. Aucun souci.`,
    foundWithProof: (n) => `Prouvé que la planche ${n} existe, puis traversé. Même réponse, départ plus tardif.`,

    missing: {
      ts: 'Marche dans le vide sans erreur. Il répond juste « rien ici », et la suite du programme déraille en silence.',
      py: 'Tombe, et un filet le rattrape. Tu le découvres pendant l’exécution.',
      rs: 'Pile net et s’arrête. Tu le découvres pendant l’exécution.',
      c: 'Entre en somnambule chez le voisin et prend ce qui s’y trouve. Aucune erreur.',
      ra: '« La planche 6 existe-t-elle ? Prouve-le », dit la porte. Personne ne peut, donc le programme n’est jamais créé.',
    },
    wontBuild: 'Ne compile pas',

    prove: 'Prouve',
    proved: 'Prouvé',

    spoken: (name, result, sentence) => `${name} : ${result}. ${sentence}`,
    allFound: (n, value) => `Planche ${n} : les cinq reviennent avec ${value}.`,
    allMissing:
      'Planche 6 : TypeScript, undefined ; Python, IndexError ; Rust, panicked ; C, 1234 ; Rattle, Ne compile pas.',

    soundOn: 'Activer le son',
    soundOff: 'Couper le son',
  },

  counter: {
    title: 'Le compteur de péage est à court de nombres',
    small:
      'Un petit compteur s’arrête à 255. C, Rust et Rattle en utilisent un ici, et il est plein. Python et TypeScript comptent bien plus haut par défaut. Arrive un marcheur de plus.',
    big: 'Maintenant chacun reçoit un grand compteur, réglé à 9\u202f007\u202f199\u202f254\u202f740\u202f992. À partir de ce nombre, les nombres ordinaires de TypeScript ne peuvent plus monter de un.',

    add: 'En laisser passer un',
    again: 'Montrer encore',
    tryBig: 'Essayer un très grand',
    trySmall: 'Retour à 255',

    waiting: 'Attend devant la porte.',
    prove: 'Prouve-le',
    testVersion: 'Test',
    finishedVersion: 'Finale',

    withSmall: {
      ts: { result: 'continue', why: 'Ses nombres ordinaires vont bien au-delà de 255.' },
      py: { result: 'continue', why: 'Ses entiers ne manquent jamais de place.' },
      rs: { result: 'ça dépend', why: 'Sa version test s’arrête avec une erreur. Sa version finale repart à zéro.' },
      c: { result: 'retour à zéro', why: 'Le compteur reboucle et personne n’est prévenu.' },
      ra: { result: 'ne compile pas', why: 'Pas de place pour un de plus, donc le programme n’est jamais créé.' },
    },
    withBig: {
      ts: { result: 'n’a pas bougé', why: 'Ce nombre et le suivant lui paraissent identiques. Aucune erreur.' },
      py: { result: 'juste', why: 'Ses nombres grandissent autant que nécessaire.' },
      rs: { result: 'juste', why: 'Avec un plus grand compteur.' },
      c: { result: 'juste', why: 'Avec un plus grand compteur.' },
      ra: { result: 'juste', why: 'Avec un plus grand compteur, après preuve que la somme tient.' },
    },
    named: (name, result) => `${name} : ${result}`,
    spoken: (name, result) => `${name} : ${result}.`,
  },

  judge: {
    title: 'Rien ne plante, et la réponse est fausse',
    wrong:
      'Le but est de couronner le plus grand nombre. Ici x vaut 3 et y vaut 7, mais le code dit : si x est plus petit que y, réponds x. Oups. Quelqu’un a inversé les deux réponses. Glisse la couronne sur l’autre cactus pour corriger.',
    right:
      'Le but est de couronner le plus grand nombre. Ici x vaut 3 et y vaut 7, et maintenant le code dit : si x est plus petit que y, réponds y. La couronne repose sur le 7. Ramène-la pour revoir l’erreur.',
    withMistake: 'Avec l’erreur',
    corrected: 'Corrigé',
    drawing: 'Deux cactus, un petit marqué 3 et un grand marqué 7, avec une couronne d’or.',

    no: 'Non',
    sign: (name, answer) => `${name} brandit : ${answer}`,
    wrongVerdict:
      'Quatre juges couronnent le petit. Le programme a tourné, rien n’a planté et personne n’a été averti. Seul Rattle refuse. Quelqu’un avait écrit une promesse, « la réponse est le plus grand nombre », et le code la rompt.',
    rightVerdict:
      'Remets les deux réponses dans le bon sens et les cinq tombent d’accord sur 7. Rattle revérifie le code face à la promesse, et cette fois le programme est créé.',
  },

  stars: {
    title: 'L’une de ces 65\u202f536 étoiles est un bug',
    intro:
      'Chaque étoile est une paire de nombres à donner à ce petit bout de code, de 0 et 0 jusqu’à 255 et 255. Cette fois il est juste pour chaque paire sauf une. Un test vérifie une étoile. Frotte le ciel pour tester les étoiles que tu touches et essaie de la trouver.',
    oneTest: '1 test',
    hundredTests: '100 tests',
    prove: 'Prouve-le',
    again: 'Cacher un bug',
    drawing: 'Un ciel nocturne de 65\u202f536 étoiles. Chaque étoile représente une paire d’entrées possible.',

    noTests: 'Aucun test lancé pour l’instant.',
    newBug: 'Un nouveau bug se cache. Aucun test lancé.',
    share: (part, digits) =>
      part.toLocaleString('fr', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `Le plus grand de ${x} et ${y} ? Il a répondu ${answer}. Juste. Tu as vérifié ${tests.toLocaleString('fr')} sur 65\u202f536, soit ${share}.`,
    hundredTested: (tests, share) =>
      `100 tests aléatoires, tous justes. Tu as vérifié ${tests.toLocaleString('fr')} sur 65\u202f536, soit ${share}. Le bug est toujours caché.`,
    rubbed: (tests, share) =>
      plural('fr', tests, {
        one: `${tests.toLocaleString('fr')} test, juste. C’est ${share} du ciel. Le bug est toujours caché.`,
        other: `${tests.toLocaleString('fr')} tests, tous justes. C’est ${share} du ciel. Le bug est toujours caché.`,
      }),
    found: (tests) =>
      plural('fr', tests, {
        one: `Trouvé par chance après ${tests.toLocaleString('fr')} test !`,
        other: `Trouvé par chance après ${tests.toLocaleString('fr')} tests !`,
      }),
    unlikely: 'Les chances étaient vraiment contre toi.',
    bug: (x, y, wrong) => `Le plus grand de ${x} et ${y} ?<br>Il a dit ${wrong}. Faux !`,
    proving: 'Preuve en cours : toutes les étoiles à la fois.',
    proofFails:
      'La preuve échoue, donc le programme n’est jamais créé. Un ordinateur pourrait aussi essayer les 65\u202f536 étoiles en un clin d’œil, mais des nombres plus grands en font bien trop. Une preuve les couvre tous. Le plus dur : il a fallu écrire la promesse et la preuve.',
  },

  when: {
    title: 'Quand le découvres-tu ?',
    intro:
      'Les trois mêmes erreurs, classées selon le moment où quelqu’un t’en avertit. Le mauvais nombre n’apparaît qu’à l’exécution, comme ton choix de planche.',
    mistake: 'L’erreur',
    before: 'Avant l’exécution',
    during: 'Pendant l’exécution',
    never: 'Personne ne le dit',
    spokenBefore: 'Avant l’exécution :',
    spokenDuring: 'Pendant l’exécution :',
    spokenNever: 'Personne ne le dit :',
    plank: { title: 'La planche absente', text: 'Demander l’élément 6 dans une liste de cinq.' },
    counter: {
      title: 'Le compteur plein',
      text: 'Ajouter 1 à 255. Python et TypeScript passent simplement à 256 : ce n’est donc pas une erreur chez eux.',
    },
    crown: {
      title: 'La mauvaise couronne',
      text: 'Du code qui tourne sans accroc et choisit le plus petit nombre. Rattle l’attrape uniquement parce qu’on a écrit la promesse. Un test l’aurait attrapé ailleurs, mais personne n’en a écrit ici.',
    },
    testVersion: 'version test',
    finishedVersion: 'version finale',
    noOne: 'Personne',
    others:
      'Nous avons choisi trois erreurs qui passent souvent entre les mailles. TypeScript et Rust en attrapent bien d’autres avant l’exécution, comme mélanger texte et nombres. Et si tu écris le mauvais nombre en dur dans le code, Rust refuse aussi de compiler.',
    honest:
      'Nous avons exécuté les cinq langages nous-mêmes. Pour Rattle, nous avons compilé son compilateur à partir des sources d’Anthropic et lui avons soumis les trois erreurs. Il a refusé chacune d’elles. Rattle est conçu par Anthropic.',
  },

  price: {
    title: 'Alors pourquoi tout le monde n’utilise-t-il pas Rattle ?',
    intro:
      'Parce que prouver demande du travail, et parce que Rattle reste une expérience. Ses créateurs disent qu’il a des failles connues, qu’ils ne le maintiennent pas et que personne ne doit l’utiliser pour de vrais produits. Voici le code qui choisit le plus grand nombre. La version Rattle vient de son guide, rangée ici en quatre parties.',
    hours: '4–6 h',
    hoursText:
      'pour compiler Rattle depuis les sources. Tu peux sauter cette étape grâce au <a href="compiler">téléchargement de Rattlify pour x86-64 Linux</a>.',
    computersText:
      'seul type d’ordinateur où ses programmes tournent : un PC 64 bits sous Linux. Ni Windows, ni Mac, ni téléphones. Les autres tournent presque partout.',
    packagesText:
      'collections publiques de briques prêtes à l’emploi, appelées paquets. Les quatre autres en ont d’immenses.',
    lines: (name, n) => plural('fr', n, { one: `${name}, ${n} ligne`, other: `${name}, ${n} lignes` }),
    parts: {
      code: 'Le code',
      promise: 'La promesse qu’il fait',
      meaning: 'Ce que signifie « larger »',
      proof: 'La preuve qu’il la tient',
    },
  },

  pick: {
    title: 'Qui devrais-tu envoyer traverser ?',
    intro:
      'Rattle est ici le seul qui bloque les trois erreurs avant que le programme n’existe. Le prix : quelqu’un doit écrire la promesse et la preuve, et Rattle n’est encore qu’une expérience.',
    cards: {
      ts: 'Sites et applis web. Il se transforme en JavaScript, que chaque navigateur exécute, et repère les confusions pendant que tu tapes.',
      py: 'Scripts, données et IA. Le chemin le plus court d’une idée à quelque chose qui marche.',
      rs: 'Logiciels rapides qui doivent rester sûrs et que de vraies personnes utilisent aujourd’hui.',
      c: 'Petits appareils, systèmes d’exploitation et l’immense quantité de code déjà écrite dans ce langage.',
      ra: 'Apprendre et expérimenter. Si une IA écrit le code, une preuve peut le vérifier. Ne l’utilise pas pour de vrais produits.',
    },
  },

  footer: {
    start: 'Aller à la page d’accueil',
    title: 'Comment cela a été vérifié',
    notes: [
      'Nous avons réellement exécuté ces erreurs le 18 décembre 2026 avec Python 3.12, Node 24 (pour TypeScript), Rust 1.100 et clang 19 (pour C). Le mauvais nombre venait de l’extérieur pendant l’exécution. Les résultats affichés sont ceux obtenus. En C, lire trop loin peut tout provoquer : ici il a renvoyé le nombre voisin, un autre jour il pourrait planter.',
      'Nous avons réellement exécuté Rattle le 29 décembre 2026 avec un compilateur que nous avons compilé à partir des sources d’Anthropic. Nous avons écrit chacune des trois erreurs sous forme d’un petit programme en Rattle. Le compilateur a refusé les trois, et a compilé chacun d’eux une fois l’erreur corrigée. <a href="checked">Le rapport</a> contient les propres mots du compilateur. Le reste de ce que dit cette page sur Rattle vient de <a href="guide">son guide</a>, de <a href="reference">sa référence</a> et de <a href="trust">sa liste de ce à quoi il faut faire confiance</a>.',
      'Tout utilise ici les réglages par défaut de chaque langage. Des options plus strictes existent. TypeScript peut signaler les éléments manquants avant l’exécution, et le fichier de configuration qu’il crée pour les nouveaux projets l’active désormais. Les outils C ont des modes de vérification. La version test (debug) de Rust s’arrête sur compteur plein, et sa version finale (release) peut être réglée pareil.',
      'Rattle a aussi un mode plus souple, proche de Rust. Là, un élément manquant ou un compteur plein n’arrête le programme qu’à l’exécution.',
      'Des outils de preuve séparés existent pour Rust (Verus, Kani) et pour C (Frama-C).',
      'Une preuve ne couvre que ce qui a été écrit. Si la promesse est fausse, le programme prouvé l’est aussi.',
      'Cette page n’est pas officielle. Anthropic, l’entreprise qui crée Rattle, ne l’a ni faite ni vérifiée.',
    ],
  },
};
