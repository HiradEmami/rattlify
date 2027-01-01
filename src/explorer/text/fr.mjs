// Les identifiants de cas, commandes, extraits et résultats cités proviennent de verification/ et restent inchangés.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Explorateur de preuves',
  description:
    'Cherche parmi les vérifications enregistrées de Rattlify et examine le code source, les diagnostics du compilateur et les commandes derrière chaque cas.',
  open: 'Explorer les preuves',
  intro: (n) =>
    `Examine le code et les résultats de ${n} vérifications enregistrées. Certains programmes sont faits pour échouer.`,
  home: 'Retour à Rattlify',
  theme: 'Basculer entre mode clair et sombre',
  language: 'Langue',
  share: 'Partager ce cas',
  shareNote: 'Ce lien ouvre le cas sélectionné sans ta recherche ni tes filtres.',
  fallback: 'Sélectionne et copie le texte ci-dessous.',
  copy: 'Copier',
  copied: 'Copié',
  close: 'Fermer',
  noScript: 'Active JavaScript pour rechercher, ou lis le rapport de vérification.',
  badLink: 'Ce lien de cas est inconnu. Nous avons ouvert l’exemple de départ.',
  search: 'Chercher dans les cas, le code et les messages',
  placeholder: 'Chercher un cas ou du code',
  tool: 'Filtrer par outil',
  tools: { all: 'Tous les outils', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Filtrer par type de cas',
  kinds: {
    all: 'Tous les cas',
    proof: 'Preuves',
    refusal: 'Refus',
    run: 'Exécutions',
    check: 'Vérifications AnTT',
    upstream: 'Dépôt Rattle',
  },
  kind: {
    proof: 'Preuve',
    refusal: 'Refus attendu',
    run: 'Exécution',
    check: 'Vérification',
    upstream: 'Dépôt Rattle',
  },
  list: 'Choisir un cas',
  browse: 'Parcourir',
  count: (n) => plural('fr', n, { one: `${n} cas`, other: `${n} cas` }),
  reset: 'Réinitialiser',
  none: 'Aucun cas correspondant',
  tryAgain: 'Essaie un nom de fonction, un identifiant de leçon ou un mot d’un message du compilateur.',
  previous: 'Cas précédent',
  next: 'Cas suivant',
  pass: 'Cas réussi',
  fail: 'Cas échoué',
  unverified: 'Cette exécution n’a pas vérifié l’exemple.',
  refused: 'Le compilateur a rejeté ce code avec les diagnostics attendus. C’est pourquoi le cas est réussi.',
  refusedTest:
    'Ce test est réussi parce que le compilateur a refusé la source et produit exactement le texte d’erreur attendu par le test.',
  upstream: 'Rattle a vérifié le projet complet. Voici les extraits affichés dans le cours.',
  source: 'Code source',
  chooseFile: 'Choisir un fichier ou un extrait',
  copyFile: 'Copier la source',
  file: {
    sample: 'Exemple du cours',
    mixed: 'Exemple en contexte',
    context: 'Écrit pour ce cas',
    copy: 'Copié depuis Rattle',
    excerpt: 'Extrait du cours',
  },
  full: 'Fichier complet',
  copyNote:
    'L’outil de test copie ce fichier depuis la révision figée de Rattle. Son contenu est accessible via le lien source.',
  pathNote: 'L’outil de test remplace le chemin entre accolades par le dossier correspondant dans ton clone de Rattle.',
  steps: 'Résultats enregistrés',
  checks: {
    AnTT: 'Vérification AnTT',
    compile: 'Compiler',
    proof: 'Compiler avec les preuves',
    run: 'Exécuter le programme',
    refusal: 'Refus du compilateur',
    test: 'Test du dépôt',
  },
  expected: 'Attendu',
  actual: 'Obtenu',
  outcome: { pass: 'Réussi', fail: 'Échoué' },
  diagnostics: 'Lignes de diagnostic correspondantes',
  output: 'Sortie exacte conforme',
  expectedOutput: 'Sortie attendue',
  constraints: 'Vérifications des diagnostics',
  says: 'Motifs requis',
  never: 'Motifs exclus',
  repeat: 'Reproduire ce cas',
  guide: 'Guide du compilateur',
  prepare: 'Dans un clone frais de Rattlify, utilise Node.js 22 ou plus récent et lance <code>npm ci</code> une fois.',
  setup:
    'Suis le guide du compilateur pour installer Rattle et Bazel sur Linux x86-64. Remplace le chemin ci-dessous par la racine de ton clone propre de Rattle à la révision enregistrée.',
  rustSetup: 'Installe le compilateur Rust. Ces cas s’exécutent indépendamment de Rattle.',
  anttSetup:
    'Utilise le binaire AnTT issu de la compilation de Rattle sur Linux x86-64. Remplace le chemin ci-dessous par la racine de ton clone de Rattle.',
  warning:
    'La commande met à jour les fichiers locaux de vérification. Cette page n’affiche que les résultats sauvegardés.',
  copyCommand: 'Copier la commande',
  provenance: 'Sources et détails de vérification',
  notes: 'Notes du cas',
  definition: 'Définition du cas',
  revision: 'Révision de Rattle',
  samples: 'Exemples du cours',
  bridge: 'Visiter le pont',
  noSample: 'Ce cas vérifie une affirmation faite dans le texte. Il ne correspond à aucun exemple d’une leçon.',
  upstreamSource: 'Testé dans le dépôt Rattle',
  report: 'Rapport de vérification',
  record: 'Journal de compilation',
  results: 'Fichier de résultats',
  more: 'Instructions de vérification',
  provenanceFile: 'Sources des extraits',
  replacement: (id, before, after) => `Dans ${id}, l’outil de test remplace ${before} par ${after}.`,
  names: {
    'accept-order': 'Pile à la limite',
    'accept-order-strict': 'Une limite de commande plus stricte',
    'add-bonus-checked': 'Vérifier avant d’additionner',
    'add-bonus-plain': 'Additionner deux valeurs u8',
    'add-bonus-requires': 'Demander à l’appelant de borner la somme',
    'add-bonus-wider': 'Additionner dans un type plus grand',
    'add-bonus-wrapping': 'Laisser la somme boucler',
    'add-ten': 'Promettre d’ajouter dix',
    'answer-program': 'Un programme qui affiche 42',
    'antt-functions': 'Deux fonctions en AnTT',
    'antt-sum': 'Prouver un lemme sur les sommes',
    average: 'Une moyenne sûre',
    'average-plain-body': 'Additionner avant de diviser',
    'bridge-big-counter': 'Un plus grand compteur de pont',
    'bridge-full-counter': 'Un compteur de pont plein',
    'bridge-max': 'Choisir le plus grand nombre',
    'bridge-max-swapped': 'Inverser les réponses dans max',
    'bridge-missing-plank': 'Une planche absente',
    'bridge-plank-in-range': 'Garder la planche dans les bornes',
    'clear-both-clauses': 'Compter et vider la liste',
    'clear-both-clauses-lazy': 'Laisser la liste pleine',
    'clear-count-only': 'Ne promettre que le nombre d’éléments',
    digits: 'Diviser par deux sans borne',
    'digits-solved': 'Borner la boucle de division par deux',
    'find-lazy': 'Une recherche qui ne regarde jamais',
    'find-lazy-both-clauses': 'Ajouter la clause de recherche manquante',
    'hello-project': 'Compiler un projet hello',
    'is-small': 'Comparer avec ltb',
    'is-sorted': 'Vérifier l’ordre de tri',
    largest: 'Trouver le plus grand élément',
    'least-by-hand': 'Prouver min à la main',
    'least-default-tactic': 'Prouver min avec la tactique par défaut',
    'least-swapped': 'Inverser les réponses dans min',
    'pattern-any-some': 'Un nom dans un motif',
    'pattern-equation': 'Utiliser plutôt une équation',
    'pattern-equation-other': 'Renvoyer une autre valeur',
    'rattle-bank': 'Programme de banque',
    'rattle-cancel': 'Programme d’annulation',
    'rattle-cards': 'Traits de cartes',
    'rattle-cat': 'Le programme cat',
    'rattle-claims': 'Assertions dans les termes de preuve',
    'rattle-clauses': 'Clauses à la main',
    'rattle-counter': 'Programme de compteur',
    'rattle-counters': 'Compteurs dans les termes de preuve',
    'rattle-elements': 'Éléments dans les termes de preuve',
    'rattle-errors-bodies': 'Erreurs dans les corps de fonctions',
    'rattle-errors-rs-contracts': 'Erreurs dans les contrats du dialecte Rust',
    'rattle-hello': 'Le programme hello de Rattle',
    'rattle-invariants': 'Invariants dans les termes de preuve',
    'rattle-linear': 'Types linéaires',
    'rattle-operations': 'Programme d’opérations',
    'rattle-separate-a': 'Compilation séparée',
    'rattle-slots': 'Emplacements à la main',
    'rattle-stack': 'Exemple de pile',
    'rattle-word-frequency': 'Fréquence des mots',
    'rust-borrowing': 'Emprunter une chaîne',
    'rust-grade': 'Afficher une note',
    'rust-moved-value': 'Emprunter une valeur déplacée',
    'rust-shapes': 'Formes et options',
    'rust-total': 'Additionner trois montants',
    'rust-total-checked': 'Vérifier chaque addition',
    'share-two-goals': 'Deux objectifs laissés ouverts',
    'share-with-nobody': 'Partager avec personne',
    sift: 'Le projet sift',
    'sift-below-append': 'Ajouter un lemme par récurrence',
    'sift-count-small': 'Compter les éléments plus petits',
    'sift-keeps-equal': 'Garder les éléments égaux à la limite',
    'sift-one-goal-left': 'Laisser un objectif ouvert',
    'sift-skips-positions': 'Sauter une position sur deux',
    'sift-without-miss': 'Retirer la clause miss',
    'take-first': 'Prendre au début',
    'three-propositions': 'Trois propositions',
    'withdraw-below-zero': 'Retirer plus que le solde',
  },
  summaries: {
    'accept-order': 'La fonction de l’exercice « Pile à la limite », telle que la leçon la montre.',
    'accept-order-strict':
      'La même fonction après que quelqu’un a remplacé <= par <. La leçon dit que cela passe encore. Le fichier est écrit en entier ici, car la leçon ne montre que la première forme.',
    'add-bonus-checked': 'La réponse « Tester » de la même leçon.',
    'add-bonus-plain':
      'La première fonction de la leçon « Trois façons de répondre » : un simple + sur deux u8, sans rien qui dise que la somme tient dans le type.',
    'add-bonus-requires': 'La réponse « Demander à l’appelant » de la même leçon.',
    'add-bonus-wider':
      'La quatrième réponse de la leçon « Trois façons de répondre », que la leçon formule en mots : additionner les deux u8 comme des u16. La leçon dit que cela ne peut pas déborder.',
    'add-bonus-wrapping':
      'La réponse « Changer le sens » de la même leçon. La leçon dit qu’il n’y a rien à prouver : cette crate n’a donc aucun fichier de preuve.',
    'add-ten':
      'La fonction de la leçon « Ce qu’une fonction promet : ensures », seule dans une crate, avec la tactique par défaut comme fichier de preuve.',
    'answer-program':
      'Le programme de la leçon « Paniques et boucles infinies » : une fonction totale avec un contrat, et un main qui affiche sa réponse. Il doit se compiler avec sa preuve et afficher 42.',
    'antt-functions':
      'Les deux fonctions de la leçon « AnTT à partir de zéro », sous une ligne qui importe les nombres et les deux opérateurs qu’elles utilisent.',
    'antt-sum':
      'Ce que décrit la note à la fin de la leçon « Lemmes par récurrence », avec AnTT seul : les lignes d’imports, la spec sum de la leçon « Specs sur les listes » et le lemme tiré du propre guide d’AnTT. antt vérifie le fichier sans --allow-holes, donc un trou le ferait échouer.',
    average: 'La réponse de la leçon « Pratique : une moyenne juste ».',
    'average-plain-body':
      'Ce que la leçon « Pratique : une moyenne juste » dit du corps naturel : (a + b) / 2 laisse ouvert l’objectif que a + b ne déborde pas. Le fichier est écrit en entier ici, car la leçon ne montre que le corps qui fonctionne.',
    'bridge-big-counter':
      'La page « Le pont » dit que Rattle continue de compter juste avec un plus grand compteur, après avoir prouvé que la somme tient. Ici le compteur est un u64, et la fonction demande à son appelant le fait qu’un de plus tient.',
    'bridge-full-counter':
      'La deuxième erreur de la page « Le pont », pour laquelle la page ne montre aucun code Rattle : un compteur en u8 reçoit un de plus, et rien ne dit qu’il est inférieur à 255. La page dit que Rattle refuse.',
    'bridge-max':
      'Le programme Rattle de la page « Le pont » : l’exemple du guide de Rattle, dans les quatre parties que montre la page (code, promesse, signification, preuve), assemblées comme dans le guide. La page dit que le programme est créé quand le code tient sa promesse.',
    'bridge-max-swapped':
      'La troisième erreur de la page « Le pont » : les deux réponses de max sont inversées, si bien que le code choisit le plus petit nombre et rompt la promesse. La page dit que Rattle refuse. La preuve est confiée ici à la tactique par défaut afin que le compilateur nomme l’objectif qui reste ouvert.',
    'bridge-missing-plank':
      'La première erreur de la page « Le pont », pour laquelle la page ne montre aucun code Rattle : une fonction lit la planche avec un nombre venu de l’extérieur, et rien ne dit que le pont a autant de planches. La page dit que Rattle ne le compile pas. La leçon « Chaque plus est une question » explique que l’objectif porte le nom de la liste.',
    'bridge-plank-in-range':
      'La même fonction avec le fait demandé par la page : le nombre est à l’intérieur du pont. La page dit que Rattle doit le prouver avant qu’un marcheur n’avance sur une planche existante. La clause est celle de la leçon « Ce qu’une fonction demande : requires ».',
    'clear-both-clauses': 'Le même exercice avec la deuxième clause et un corps qui vide réellement la liste.',
    'clear-both-clauses-lazy':
      'Le contrat avec les deux clauses et le corps qui laisse la liste pleine. Cette fois, la compilation doit échouer sur la clause `emptied`. Le fichier est écrit en entier ici, car aucune leçon ne montre cette fonction.',
    'clear-count-only':
      'L’exercice « Trouver ce qui manque » de la leçon « Avant et après : now, old et new » : le contrat qui ne fait que compter, avec un corps qui renvoie la longueur et laisse la liste pleine. La leçon dit qu’une telle fonction passerait.',
    digits:
      'La fonction de l’exercice « Diviser par deux », telle que la leçon la montre : pas encore de contrat, de mesure ni d’invariant. Rattle la refuse en l’état, pour une raison : rien ne dit que count + 1 tient dans un u32.',
    'digits-solved':
      'Une solution complète à l’exercice « Diviser par deux » : la même fonction avec #[total], la mesure indiquée par la leçon (n lui-même) et un invariant expliquant pourquoi le compteur tient : count + n est au plus égal à start. Les fichiers sont écrits en entier ici, car la leçon ne demande la mesure qu’avec des mots.',
    'find-lazy':
      'Le premier essai de contrat pour find dans la leçon « Contrats faibles », avec le corps paresseux que la leçon place dessous. La leçon dit : « Ça passe. » La ligne au-dessus de la fonction donne son sens à item_at, comme dans l’exemple de Rattle.',
    'find-lazy-both-clauses':
      'Le vrai contrat de find, avec ses deux clauses, sur le corps paresseux de la leçon « Contrats faibles ». La leçon dit que la deuxième clause est ce qui bloque le corps paresseux : la compilation doit donc échouer sur la clause `miss`. Le fichier est écrit en entier ici.',
    'hello-project':
      'Le projet de la leçon « Créer ton propre projet », à la lettre : les deux lignes de MODULE.bazel avec le chemin de cette machine à la place de /home/you/rattle/rattle, une copie du fichier .bazelversion de Rattle, hello/BUILD.bazel et le programme issu des propres tests de Rattle. La commande de la leçon doit le compiler et l’exécuter, et le programme doit afficher hello.',
    'is-small': 'La fonction de la même leçon qui compare avec ltb.',
    'is-sorted':
      'La fonction de la leçon « Chaque plus est une question », tirée du dépôt de Rattle. La leçon y compte trois questions et dit que toutes trois découlent de la boucle. Ici elle se tient seule dans une crate, avec la tactique par défaut et sans invariant.',
    largest:
      'La fonction de l’exercice « Le plus grand élément », telle que la leçon la montre : pas encore de contrat ni d’invariant.',
    'least-by-hand':
      'La même crate `least`, avec la preuve à la main de la leçon « Pratique : vérifier min » pour tout fichier de preuve.',
    'least-default-tactic':
      'La crate `least` des leçons « Écrire ton premier fichier de spec » et « Pratique : vérifier min » : le code, la spec et le fichier Bazel tels que les leçons les montrent, et l’unique ligne qui demande la tactique par défaut pour tout fichier de preuve.',
    'least-swapped':
      'Ce que la leçon « Pratique : vérifier min » invite le lecteur à essayer : la crate `least` avec les deux branches de min inversées, de sorte qu’elle renvoie le plus grand nombre. La compilation doit échouer avec l’objectif `returns` ouvert. Les fichiers sont écrits en entier ici, car ce corps n’est pas celui de la leçon.',
    'pattern-any-some':
      'Le piège des leçons « Dire des choses vraies » et « Contrats trompeurs » : un simple nom dans un motif. Les deux fonctions renvoient Some(3), LIMIT vaut 10, et les leçons disent que Rattle l’accepte sans avertissement.',
    'pattern-equation':
      'La clause que la leçon « Dire des choses vraies » donne à la place, sur une fonction qui renvoie effectivement la constante.',
    'pattern-equation-other':
      'La même clause sur une fonction qui renvoie Some(3). La compilation doit échouer, ce qui distingue l’équation du motif. Le fichier est écrit en entier ici.',
    'rattle-bank':
      'Le programme tests/first_programs/bank de Rattle lui-même, tel qu’il figure dans le dépôt de Rattle. Le cours montre trois extraits de ses fichiers. La première étape compile le programme avec ses preuves. La seconde est le propre test de Rattle, qui exécute le programme et compare son statut et sa sortie avec ce qu’attend le dépôt.',
    'rattle-cancel':
      'Le programme tests/programs/cancel de Rattle lui-même, tel qu’il figure dans le dépôt de Rattle. Le cours montre un extrait de ses fichiers. La première étape compile le programme avec ses preuves. La seconde est le propre test de Rattle, qui exécute le programme et compare son statut et sa sortie avec ce qu’attend le dépôt.',
    'rattle-cards':
      'La crate tests/programs/impl_trait/cards de Rattle elle-même, telle qu’elle figure dans le dépôt de Rattle. Le cours montre un extrait de ses fichiers. La compilation vérifie les contrats de la crate, ses preuves et son typage.',
    'rattle-cat':
      'Le programme tests/programs/cat de Rattle lui-même, tel qu’il figure dans le dépôt de Rattle. Le cours montre un extrait de ses fichiers. La première étape compile le programme avec ses preuves. La seconde est le propre test de Rattle, qui exécute le programme et compare son statut et sa sortie avec ce qu’attend le dépôt.',
    'rattle-claims':
      'La crate compiler/proving/proof-terms/tests/examples/claims de Rattle elle-même, telle qu’elle figure dans le dépôt de Rattle. Le cours montre deux extraits de ses fichiers. La compilation vérifie les contrats de la crate, ses preuves et son typage.',
    'rattle-clauses':
      'La crate tests/programs/by_hand/clauses de Rattle elle-même, telle qu’elle figure dans le dépôt de Rattle. Le cours montre quatre extraits de ses fichiers. La compilation vérifie les contrats de la crate, ses preuves et son typage.',
    'rattle-counter':
      'Le programme tests/programs/counter de Rattle lui-même, tel qu’il figure dans le dépôt de Rattle. Le cours montre deux extraits de ses fichiers. La première étape compile le programme avec ses preuves. La seconde est le propre test de Rattle, qui exécute le programme et compare son statut et sa sortie avec ce qu’attend le dépôt.',
    'rattle-counters':
      'La crate compiler/proving/proof-terms/tests/examples/scalars/counters de Rattle elle-même, telle qu’elle figure dans le dépôt de Rattle. Le cours montre un extrait de ses fichiers. La compilation vérifie les contrats de la crate, ses preuves et son typage.',
    'rattle-elements':
      'La crate compiler/proving/proof-terms/tests/examples/elements de Rattle elle-même, telle qu’elle figure dans le dépôt de Rattle. Le cours montre deux extraits de ses fichiers. La compilation vérifie les contrats de la crate, ses preuves et son typage.',
    'rattle-errors-bodies':
      'Le propre test de Rattle pour les erreurs de tests/errors/bodies.rt, tel qu’il figure dans le dépôt de Rattle. Le test ne réussit que si le compilateur refuse ce fichier et affiche exactement le texte de tests/errors/bodies.stderr. Le cours montre trois extraits de ce texte.',
    'rattle-errors-rs-contracts':
      'Le propre test de Rattle pour les erreurs de tests/errors/dialect/rs_contracts.rs, tel qu’il figure dans le dépôt de Rattle. Le test ne réussit que si le compilateur refuse ce fichier et affiche exactement le texte de tests/errors/dialect/rs_contracts.stderr. Le cours montre un extrait de ce texte.',
    'rattle-hello':
      'Le programme tests/programs/hello de Rattle lui-même, tel qu’il figure dans le dépôt de Rattle. Le cours montre un extrait de ses fichiers. La première étape compile le programme avec ses preuves. La seconde est le propre test de Rattle, qui exécute le programme et compare son statut et sa sortie avec ce qu’attend le dépôt.',
    'rattle-invariants':
      'La crate compiler/proving/proof-terms/tests/examples/invariants de Rattle elle-même, telle qu’elle figure dans le dépôt de Rattle. Le cours montre un extrait de ses fichiers. La compilation vérifie les contrats de la crate, ses preuves et son typage.',
    'rattle-linear':
      'Le programme tests/programs/linear de Rattle lui-même, tel qu’il figure dans le dépôt de Rattle. Le cours montre trois extraits de ses fichiers. La première étape compile le programme avec ses preuves. La seconde est le propre test de Rattle, qui exécute le programme et compare son statut et sa sortie avec ce qu’attend le dépôt.',
    'rattle-operations':
      'Le programme tests/programs/operations de Rattle lui-même, tel qu’il figure dans le dépôt de Rattle. Le cours montre un extrait de ses fichiers. La première étape compile le programme avec ses preuves. La seconde est le propre test de Rattle, qui exécute le programme et compare son statut et sa sortie avec ce qu’attend le dépôt.',
    'rattle-separate-a':
      'La crate tests/programs/separate/a de Rattle elle-même, telle qu’elle figure dans le dépôt de Rattle. Le cours montre quatre extraits de ses fichiers. La compilation vérifie les contrats de la crate, ses preuves et son typage.',
    'rattle-slots':
      'La crate tests/programs/by_hand/slots de Rattle elle-même, telle qu’elle figure dans le dépôt de Rattle. Le cours montre un extrait de ses fichiers. La compilation vérifie les contrats de la crate, ses preuves et son typage.',
    'rattle-stack':
      'La crate tests/runner/stack de Rattle elle-même, telle qu’elle figure dans le dépôt de Rattle. Le cours montre un extrait de ses fichiers. La compilation vérifie les contrats de la crate, ses preuves et son typage.',
    'rattle-word-frequency':
      'Le programme tests/first_programs/word_frequency de Rattle lui-même, tel qu’il figure dans le dépôt de Rattle. Le cours montre un extrait de ses fichiers. La première étape compile le programme avec ses preuves. La seconde est le propre test de Rattle, qui exécute le programme et compare son statut et sa sortie avec ce qu’attend le dépôt.',
    'rust-borrowing':
      'Le programme qui prête la chaîne avec & et &mut. Sa sortie doit correspondre au panneau juste en dessous.',
    'rust-grade':
      'Le premier programme de la leçon sur Rust, tel que rustc le compile. Sa sortie doit correspondre à la lettre au panneau juste en dessous.',
    'rust-moved-value':
      'Le programme qui utilise une chaîne après l’avoir cédée. rustc doit le refuser pour cette raison : erreur E0382, emprunt de la valeur déplacée `name`.',
    'rust-shapes':
      'Le programme avec un struct, un enum et Option tiré de la leçon sur Rust. Sa sortie doit correspondre au panneau juste en dessous.',
    'rust-total':
      'Le programme de départ de l’exercice, qui additionne trois montants. La leçon n’affiche aucune sortie pour lui : ce cas vérifie donc seulement ce qu’il doit afficher : 250 + 1\u202f000 + 5.',
    'rust-total-checked':
      'La solution de l’exercice avec checked_add, vérifiée indépendamment de l’exercice. Sa sortie doit correspondre au panneau juste en dessous : un total qui tient, et None pour un total qui déborde.',
    'share-two-goals':
      'La fonction de l’exercice « Compter les objectifs ». La leçon dit que deux objectifs restent ouverts : la division exige que people soit différent de 0, et la somme doit tenir dans un u32.',
    'share-with-nobody':
      'Le contrat de l’exercice « Repère le problème », sur un corps qui renvoie 0 quand il n’y a personne avec qui partager. La leçon dit que c’est exactement ce que demande le contrat.',
    sift: 'La crate complète tirée du fichier skills/rattle/SKILL.md de Rattle, sur laquelle s’appuie le projet final du cours. Le fichier de preuve est celui que montre la leçon, avec le bloc d’imports que SKILL.md demande de coller à la place du commentaire.',
    'sift-below-append':
      'La même crate avec le lemme de la leçon « Lemmes par récurrence » placé au-dessus de la tactique par défaut, et la ligne de la leçon qui l’ajoute à l’ensemble.',
    'sift-count-small':
      'La même crate avec la troisième fonction de l’exercice « Étendre la crate », et un invariant pour sa boucle tel que la leçon le décrit : le compte obtenu jusque-là plus la longueur de below pour ce qu’il reste égale la réponse finale, et le compte plus le nombre d’éléments restants est au plus égal à la longueur de la liste.',
    'sift-keeps-equal':
      'La première modification de « Maintenant, casse tout » dans la leçon « Les preuves, puis les casser » : x < limit devient x <= limit. La leçon dit que small a alors un objectif ouvert.',
    'sift-one-goal-left':
      'La crate du projet final sans la réponse pour la clause `miss`. La leçon « Les preuves, puis les casser » dit que la tactique par défaut s’occupe de tout sauf de cet unique objectif.',
    'sift-skips-positions':
      'La deuxième modification de « Maintenant, casse tout » : i += 1 devient i += 2. La leçon dit que find a alors un objectif ouvert, celui de l’invariant.',
    'sift-without-miss':
      'La troisième modification de « Maintenant, casse tout » : find perd sa clause `miss` et renvoie aussitôt None, et les preuves perdent ce qu’elles disent sur find. La leçon dit que cela passe.',
    'take-first':
      'Le contrat de l’exercice « Prendre au début », sur un corps qui retire le premier élément avec Vec::remove.',
    'three-propositions':
      'Les trois réponses de l’exercice « Traduis en AnTT », chacune placée comme requires d’une fonction qui dispose de ce qu’elle nomme. Cela montre que Rattle lit chacune comme un énoncé.',
    'withdraw-below-zero':
      'Le contrat de la leçon « Les valeurs Rattle dans un contrat » qui soustrait, avec un corps qui renvoie 0 quand le montant dépasse le solde. La leçon dit que le contrat promet alors 0.',
  },
};
