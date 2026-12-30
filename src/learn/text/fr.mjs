// Les textes du cours en français : le cadre autour des leçons, la vue d’ensemble et les messages interactifs.
// Les leçons elles-mêmes sont dans ../lessons/fr/, un fichier par leçon.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Apprendre Rattle',
  description:
    'Un cours gratuit sur Rattle, le langage dont la compilation échoue tant que tes promesses ne sont pas prouvées. Pour débutants, avec exercices et quiz.',
  language: 'Langue',

  // Barre supérieure. Peu de place sur téléphone : garde ces libellés courts.
  bar: {
    skip: 'Aller à la leçon',
    menu: 'Leçons', // au plus 10 lettres
    brand: 'Apprendre Rattle',
    brandSpoken: 'Apprendre Rattle : Aperçu',
    overview: 'Aperçu', // au plus 10 lettres
    lessons: (n) => plural('fr', n, { one: `${n} leçon`, other: `${n} leçons` }),
  },

  // Page d’accueil du cours
  home: {
    compiler: {
      title: 'Comment le code a été vérifié',
      scope:
        'Nous avons vérifié les exemples du cours avec le compilateur Rattle, le compilateur Rust ou AnTT. Certains sont conçus pour échouer. Les extraits de documentation ont été comparés uniquement comme texte.',
      report: 'Lire le rapport',
      download: 'Télécharger le compilateur',
      source: 'Compilé par Rattlify à partir des sources intactes d’Anthropic.',
    },
    title: 'Un test vérifie une entrée. Une preuve les couvre toutes.',
    rattle:
      'Rattle est un nouveau langage de programmation d’Anthropic. Tu écris ce que ton code promet, et le programme ne se construit qu’une fois ces promesses prouvées.',
    course: (lessons, exercises) =>
      `Ce cours gratuit part de zéro et t’amène à créer ton propre programme vérifié. ${lessons} courtes leçons, ${exercises} exercices et aucune vidéo. Compte environ 3 heures de lecture.`,
    bridge: (lessons) =>
      `Le pont compte ${lessons} planches, une par leçon. Chaque objectif que tu fermes pose la planche suivante.`,

    square: {
      label: 'Essaye : tests contre preuve',
      ask: 'Cette fonction <code>max</code> est-elle juste ? Chaque point du carré est une entrée, pour les 65\u202f536 paires de nombres de 0 à 255.',
      pick: 'Choisis le code à vérifier',
      runSome: 'Lancer 50 tests aléatoires',
      runAll: 'Vérifier chaque entrée',
      start: 'Commence par les tests aléatoires. Trouvent-ils le bug ?',
      x: 'x de 0 à 255',
      y: 'y de 0 à 255',
      why: 'Ton navigateur peut tester toutes les paires, car deux petits nombres n’en forment que 65\u202f536. Deux nombres 64 bits forment plus de paires qu’aucun ordinateur ne pourrait jamais essayer. C’est pourquoi Rattle utilise une preuve.',
    },

    learn: {
      title: 'Ce que tu vas apprendre',
      points: [
        'Lire un contrat à voix haute et repérer ce qu’il oublie de promettre',
        'Écrire du code sûr en mode Rust de Rattle, sans aucune preuve',
        'Décrire ce que doit faire le code avec de courtes définitions en AnTT',
        'Le prouver et laisser l’ordinateur faire la partie fastidieuse',
        'Trouver le fait clé qui rend une boucle prouvable',
        'Évaluer ce qu’un programme « vérifié » ne peut toujours pas garantir',
      ],
    },
    need: {
      title: 'Ce dont tu as besoin',
      paragraphs: [
        'Tu dois avoir déjà écrit un peu de code, dans n’importe quel langage. Inutile de connaître Rust ou les mathématiques avancées. Tu peux tout apprendre ici simplement en lisant. Pour exécuter Rattle lui-même, il faut un ordinateur Linux et un peu de patience ; le <a href="#what-you-need">chapitre 2</a> donne les détails.',
        'Rattle est un aperçu de recherche. Ses créateurs précisent qu’il n’est pas maintenu et ne doit pas encore servir pour de vrais produits. Ses idées lui survivront.',
      ],
    },

    content: {
      title: 'Contenu du cours',
      allClosed: 'Tu as fermé tous les objectifs. Il ne reste plus rien à prouver ici.',
      size: (lessons, minutes) =>
        `${plural('fr', lessons, { one: `${lessons} leçon`, other: `${lessons} leçons` })}, ${minutes} min`,
      minutes: (n) => `${n} min`,
      again: 'Recommencer et rouvrir tous les objectifs',
    },

    about: {
      title: 'À propos de ce cours',
      text: 'Ceci est un cours non officiel basé sur le <a href="repo:">dépôt public d’Anthropic</a> dans son état du 17 décembre 2026. Nous avons comparé les extraits aux fichiers d’origine, et des points de suspension signalent les lignes omises. Pour nos propres exemples, nous avons utilisé le compilateur Rattle compilé depuis ces sources, le compilateur Rust ou AnTT. Chaque étiquette t’indique ce qui s’est passé. <a href="#how-to-use">En savoir plus</a>',
      startPage: 'Aller à la page d’accueil',
    },
  },

  sections: {
    start: {
      title: 'Commencer ici',
      about:
        'Ce qu’est Rattle, un premier contrat lisible dès aujourd’hui et ce que couvre vraiment le mot « vérifié ».',
      lessons: {
        'what-is-rattle': 'Qu’est-ce que Rattle',
        'first-contract': 'Lire ton premier contrat',
        'honest-limits': 'Ce que « vérifié » ne veut pas dire',
        'how-to-use': 'Comment suivre ce cours',
      },
    },
    setup: {
      title: 'Préparer ta machine',
      about:
        'Ce qu’il te faut, comment compiler le compilateur et les commandes du quotidien. Passe cette partie si tu veux seulement lire.',
      lessons: {
        'what-you-need': 'Ce dont tu as besoin',
        'build-compiler': 'Compiler le compilateur',
        'first-run': 'Exécuter ton premier programme vérifié',
        'new-project': 'Créer ton propre projet',
        'daily-commands': 'Les commandes du quotidien',
      },
    },
    rust: {
      title: 'Débuter avec du Rust ordinaire',
      about:
        'Le peu de Rust nécessaire, la propriété en mots simples et le dialecte qui offre la sûreté mémoire sans preuves.',
      lessons: {
        'rust-basics': 'Le Rust dont tu as besoin',
        ownership: 'Propriété et emprunt',
        'rust-dialect': 'Sûreté mémoire sans preuves',
        'bank-program': 'Lire un programme complet',
        'rust-practice': 'Pratique : éviter les paniques',
      },
    },
    contracts: {
      title: 'Contrats',
      about:
        'Comment dire ce dont une fonction a besoin, ce qu’elle renvoie et si elle peut planter ou boucler sans fin.',
      lessons: {
        ensures: 'Ce qu’une fonction promet : ensures',
        requires: 'Ce qu’une fonction demande : requires',
        'old-new-now': 'Avant et après : now, old et new',
        marks: 'Paniques et boucles infinies',
        'more-clauses': 'Autres types de clauses',
        'weak-contracts': 'Contrats faibles',
      },
    },
    specs: {
      title: 'Écrire des specs en AnTT',
      about: 'La petite partie d’AnTT utile aux contrats : fonctions, listes, récursion et énoncés logiques.',
      lessons: {
        'antt-basics': 'AnTT à partir de zéro',
        'values-in-clauses': 'Les valeurs Rattle dans un contrat',
        'first-spec': 'Écrire ton premier fichier de spec',
        'lists-recursion': 'Specs sur les listes',
        propositions: 'Dire des choses vraies',
      },
    },
    proofs: {
      title: 'Tes premières preuves',
      about:
        'Comment fonctionnent objectifs, faits et réponses, et comment laisser une tactique faire la partie ennuyeuse.',
      lessons: {
        'goals-and-answers': 'Objectifs, faits et réponses',
        'default-tactic': 'Laisser l’ordinateur faire',
        'which-tactic': 'Quelle tactique choisir',
        holes: 'Travailler avec le compilateur : trous',
        'prove-macro': 'Affirmer un fait une fois : prove!',
        'prove-min': 'Pratique : vérifier min',
      },
    },
    arithmetic: {
      title: 'Arithmétique sans surprises',
      about: 'Pourquoi chaque signe plus te pose une question, et trois bonnes façons d’y répondre.',
      lessons: {
        'every-plus': 'Chaque plus est une question',
        'three-answers': 'Trois façons de répondre',
        'average-practice': 'Pratique : une moyenne juste',
      },
    },
    loops: {
      title: 'Boucles',
      about:
        'Le seul endroit où Rattle attend une idée de toi : ce qui reste vrai pendant la boucle et pourquoi elle finit.',
      lessons: {
        'why-invariants': 'Pourquoi les boucles ont besoin de toi',
        'count-loop': 'Une boucle for, pas à pas',
        'while-measure': 'Boucles while et mesures',
        induction: 'Lemmes par récurrence',
        'loop-practice': 'Pratique : trouver l’invariant',
      },
    },
    ownership: {
      title: 'La propriété en profondeur',
      about:
        'Rattle est plus strict que Rust sur les valeurs qui sortent de portée. Voici pourquoi et comment faire avec.',
      lessons: {
        'linear-types': 'Linéaire, Drop et Copy',
        consuming: 'Consommer une valeur',
        'mut-contracts': 'Contrats pour ce qui change',
      },
    },
    types: {
      title: 'Des types qui tiennent promesse',
      about: 'Pose une règle sur un type une seule fois et laisse chaque méthode s’appuyer dessus.',
      lessons: {
        'invariants-models': 'Invariants et modèles',
        'ghost-traits': 'Traits avec spécification',
        'generics-closures': 'Génériques et fermetures',
      },
    },
    advanced: {
      title: 'Tour d’horizon des parties avancées',
      about: 'Fichiers, threads, async, décimaux et pointeurs bruts. Il te suffit de les reconnaître pour l’instant.',
      lessons: {
        'io-contracts': 'Promesses sur les entrées et sorties',
        'threads-locks': 'Threads et verrous',
        'async-cancel': 'Async et annulation',
        'floats-simd': 'Décimaux et vecteurs rapides',
        'unsafe-code': 'Pointeurs bruts et preuves à la main',
      },
    },
    trouble: {
      title: 'Quand ça ne marche pas',
      about: 'Comment lire les erreurs et une méthode calme pour les objectifs qui refusent de se fermer.',
      lessons: {
        'read-errors': 'Lire un message d’erreur',
        'open-goals': 'Une méthode pour les objectifs ouverts',
        'error-table': 'Problèmes courants et solutions',
      },
    },
    trust: {
      title: 'Ce que « vérifié » signifie vraiment',
      about: 'Ce à quoi tu dois encore faire confiance, et comment une preuve juste peut te tromper.',
      lessons: {
        'trusted-base': 'Ce à quoi tu fais encore confiance',
        misleading: 'Contrats trompeurs',
        'axioms-and-ffi': 'Axiomes et code étranger',
      },
    },
    project: {
      title: 'Projet final : sift',
      about:
        'Construis une crate vérifiée complète de l’idée à la dernière preuve, puis explore deux vrais gros programmes.',
      lessons: {
        'capstone-brief': 'Le sujet et le plan',
        'capstone-code': 'Contrats, spec et code',
        'capstone-invariants': 'Les invariants',
        'capstone-proof': 'Les preuves, puis les casser',
        'case-studies': 'Deux vrais programmes',
      },
    },
    finish: {
      title: 'Pour finir',
      about: 'Teste tes acquis et garde l’antisèche et le glossaire sous la main.',
      lessons: {
        'final-quiz': 'Quiz final',
        'cheat-sheet': 'Antisèche',
        glossary: 'Glossaire',
        'next-steps': 'Et après ?',
      },
    },
  },

  lesson: {
    section: (n, title) => `Chapitre ${n} : ${title}`,
    goal: (goal) => `<b>Objectif :</b> ${goal}`,
    notTranslated: 'Personne n’a encore traduit cette leçon ; la voici donc en anglais.',
    table: 'Tableau',
    hint: 'Afficher un indice',
    solution: 'Afficher la solution',
    quiz: 'Vérifie tes acquis',
    finalQuiz: 'Les questions',
    check: 'Vérifier la réponse',
    answer: 'Réponse',
    done: 'Marquer cet objectif comme fermé',
    cite: 'Copier la référence',
    credit: 'Inclure la source en copiant de longs passages',
    links: 'Leçon précédente et suivante',
    previous: 'Précédente',
    next: 'Suivante',
    backTo: 'Retour à',
    overview: 'Aperçu du cours',
  },

  code: {
    terminal: 'Terminal',
    output: 'Sortie',
    error: 'Message d’erreur',
    goal: 'Un objectif ouvert',
    signs: 'Symboles',
    fromRepository: 'Du dépôt',
    notCompiled: { line: 'Exemple du cours, non compilé', more: 'Écrit pour ce cours. Il n’a pas été compilé.' },
    runsAsRust: {
      line: 'Exécuté en Rust pour ce cours',
      more: 'Compilé et exécuté comme du Rust ordinaire, pas avec le compilateur Rattle.',
    },
    rustRefuses: { line: 'Rust refuse celui-ci' },
    // The six below stand above code that the real tools have checked. verification/REPORT.md lists each check.
    checkedByRattle: {
      line: 'Vérifié avec le compilateur Rattle',
      more: 'Écrit pour ce cours. Le compilateur Rattle l’a compilé avec ses preuves.',
    },
    checkedByRattleInContext: {
      line: 'Vérifié avec le compilateur Rattle, en contexte',
      more: 'Écrit pour ce cours. Le compilateur Rattle l’a compilé avec ses preuves dans une petite crate qui ajoute ce que cet extrait omet.',
    },
    rattleRefuses: {
      line: 'Rattle refuse celui-ci',
      more: 'Écrit pour ce cours. Le compilateur Rattle le refuse, pour la raison donnée dans la leçon.',
    },
    checkedByAntt: { line: 'Vérifié avec AnTT', more: 'Écrit pour ce cours. AnTT l’accepte.' },
    checkedByAnttInContext: {
      line: 'Vérifié avec AnTT, en contexte',
      more: 'Écrit pour ce cours. AnTT l’accepte, avec les imports dont il a besoin.',
    },
    builtByBazel: {
      line: 'Compilé avec Bazel et le compilateur Rattle',
      more: 'Écrit pour ce cours. Bazel a compilé le projet dont fait partie ce fichier, avec le compilateur Rattle.',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Apprendre Rattle`,

    dark: 'Mode sombre',
    light: 'Mode clair',
    plain: 'Design sobre',
    canyon: 'Design canyon',

    progress: (closed, all) => `${closed} sur ${all}<span> objectifs fermés</span>`,
    goalClosed: 'Objectif fermé :',
    closeGoal: 'Fermer cet objectif et continuer',
    closeLastGoal: 'Fermer cet objectif',
    reopenGoal: 'Rouvrir cet objectif',
    reopenAll: 'Rouvrir tous les objectifs ? Ta progression dans ce cours sera effacée.',

    start: 'Commencer la première leçon',
    goOn: (lesson) => `Continuer : ${lesson}`,
    openCheatSheet: 'Ouvrir l’antisèche',

    copy: 'Copier',
    copied: 'Copié',
    copyYourself: 'Sélectionne le texte pour le copier',

    quiz: {
      choose: 'Choisis d’abord une réponse.',
      right: 'Exact.',
      wrong: 'Pas tout à fait. Essaie une autre réponse.',
      soFar: (right, left) => `${right} bonnes réponses du premier coup. Questions restantes : ${left}.`,
      good: (right, all) => `${right} sur ${all} du premier coup. Tu maîtrises bien le sujet.`,
      again: (right, all) =>
        `${right} sur ${all} du premier coup. Relis les leçons liées aux questions manquées, puis réessaie.`,
    },
    sign: { ask: '?', yes: 'Oui', no: 'Non' },

    square: {
      picture: (status) => `Une carte de toutes les entrées de max. ${status}`,
      untried: 'Aucune entrée n’a encore été essayée.',
      newCode: 'Nouveau code. Rien n’a encore été essayé.',
      checking: 'Vérification…',
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('fr')} entrées essayées, toutes réussies. C’est ${percent} % du carré. Le code est-il juste ?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('fr')} entrées sur ${tried.toLocaleString('fr')} ont donné une mauvaise réponse. Par exemple, max(${x}, ${y}) a donné ${result}.`,
      allPassed: 'La promesse tient pour toutes les 65\u202f536 entrées.',
      oneFailed: (x, y, result) =>
        `La promesse échoue pour 1 entrée sur 65\u202f536 : max(${x}, ${y}) a donné ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `La promesse échoue pour ${wrong.toLocaleString('fr')} entrées. Par exemple, max(${x}, ${y}) a donné ${result}.`,
    },
  },
};
