// Tous les textes de l’antisèche en français.
// `code` entre accents graves reste inchangé, tout comme les noms de fichiers, Rattle, AnTT et les symboles comme ≡.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Antisèche Rattle',
  description:
    'Le langage Rattle au même endroit : promesses, marques, logique, tactiques, boucles, commandes, erreurs courantes et symboles à copier. Prêt à imprimer.',
  languages: 'Langues',

  top: {
    heading: 'Antisèche Rattle',
    intro:
      'Ce que tu cherches sans cesse, rassemblé sur une seule page. Garde-la ouverte en travaillant ou emporte-la.',
    startPage: 'Page d’accueil',
    download: 'PDF gratuit',
    posters: 'Poster ou tapis',
  },

  bar: {
    find: 'Chercher',
    parts: 'Parties',
    example: 'par ex. : boucle',
    showEverything: 'Tout afficher',
    closest: 'Rien ici ne contient tous ces mots. Voici ce qui s’en rapproche le plus :',
  },

  groups: { 'write-it': 'L’écrire', 'say-it': 'Le dire', 'prove-it': 'Le prouver', 'build-it': 'Le construire' },

  lesson: 'Leçon',
  lessonAbout: (part) => `Leçon : ${part}`,
  copy: 'Copier',

  parts: {
    'one-function-three-files': {
      title: 'Une fonction, trois fichiers',
      search:
        'exemple exemples bonjour monde hello world premier simple débutant base bases commencer ensemble spec specs preuve max maximum',
      notes: {
        threeFiles:
          'Le code, ta promesse et la preuve. Cette seule ligne laisse une tactique tenter chaque objectif. Si l’un reste ouvert, tu le prouves à la main. L’exemple officiel le fait pour `max`, sans cette ligne.',
      },
    },

    promises: {
      title: 'Promesses',
      search:
        'contrat contrats promesse promesses clause clauses spec specs spécification garantie précondition postcondition condition vérification',
      rows: {
        requires: {
          says: 'Celui qui appelle la fonction prouve P.',
          search: 'précondition avant entrée argument condition',
        },
        ensures: {
          says: 'Q est vrai quand la fonction retourne.',
          search: 'postcondition après sortie retour résultat',
        },
        ensuresWithName: { says: 'Pareil, avec son propre nom.' },
        panicsOnlyIf: { says: 'Ne peut paniquer que si P est vrai.', search: 'panique panic crash plantage' },
        totalIf: { says: 'Se termine à coup sûr si P est vrai.', search: 'terminer terminaison arrêt finir' },
        ghost: {
          says: 'Une valeur visible seulement des contrats. L’appelant la choisit.',
          search: 'variable paramètre fantôme',
        },
        prove: {
          says: 'Dans le corps : prouve P ici, puis utilise-le plus bas.',
          search: 'assert assertion fait étape',
        },
      },
      notes: {
        order:
          'Tout sauf `prove!` se place entre la signature et le corps, dans n’importe quel ordre. Tu peux avoir plusieurs `requires` et `ensures`. Si une clause fait plusieurs lignes, elle commence sous son `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Marques au-dessus d’une fonction',
      search: 'marque marques attribut attributs annotation annotations étiquette',
      rows: {
        noMark: {
          code: '// sans',
          says: 'Peut paniquer ou boucler sans fin, mais la mémoire est sûre. Ne peut pas afficher, sauf si la crate a `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'Ne panique pas.', search: 'panique panic crash sûr' },
        total: { says: 'Ne panique pas et se termine.', search: 'terminer terminaison arrêt infini boucle' },
        unconfined: {
          says: 'Peut afficher avec `println!`, lire des fichiers et quitter.',
          search: 'afficher imprimer sortie entrée io bonjour',
        },
        totalFile: { says: 'En haut du fichier principal : toutes les fonctions sont totales.' },
        partial: { says: 'Cette fonction n’a pas à être totale, même sous `#![total]`.' },
        deriveDrop: {
          says: 'Sur un type : tu peux jeter ses valeurs. Sans cela, chacune doit être consommée.',
          search: 'détruire libérer mémoire supprimer inutilisé',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Noms dans un contrat',
      search: 'nom noms variable variables valeur valeurs',
      rows: {
        result: {
          says: 'Ce que renvoie la fonction. Les parties d’une paire sont `result.0` et `result.1`.',
          search: 'retour renvoie résultat sortie',
        },
        value: { says: 'La valeur elle-même, si ce n’est pas un `&`.' },
        now: { says: 'Ce que pointe un `&`.', search: 'référence pointeur emprunt emprunté déréférencer' },
        old: {
          says: 'Ce que pointait un `&mut` à l’appel.',
          search: 'ancien avant précédent premier mutable référence emprunt',
        },
        new: {
          says: 'Ce qui s’y trouve à la fin de l’emprunt.',
          search: 'nouveau après modifié mutable référence emprunt',
        },
        length: {
          says: 'La longueur d’une liste, et jamais `xs.len()`. Pour un `&`, écris `length xs.now`.',
          search: 'longueur len taille nombre combien éléments items vec vecteur tableau tranche slice',
        },
        specs: { says: 'Ta propre fonction `f` dans `specs/Lib.antt`.' },
        types: { says: 'La constante `LIMIT` dans ton code.', search: 'const constante' },
        quoted: {
          says: 'Un paramètre nommé comme un mot d’AnTT, tel que data, open ou record.',
          search: 'réservé mot-clé guillemets',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Ce que voit un contrat',
      search: 'type types nombre nombres entier entiers sorte convertir',
      rows: {
        unsigned: {
          says: 'ℕ, les entiers à partir de 0. Attention : `3 - 5` vaut 0.',
          search: 'entier entiers non signé naturel moins négatif',
        },
        signed: {
          says: 'ℤ, avec ses propres signes : `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'entier entiers int signé négatif moins',
        },
        bool: { says: 'Bool, qui est une valeur. Écris `result ≡ true`.', search: 'booléen vrai faux' },
        list: {
          says: 'Une liste. Pour un `&`, ajoute `.now`.',
          search: 'tableau tableaux vecteur slice tranches liste listes élément éléments',
        },
        string: {
          says: 'Une liste de ses octets. Pour un `&`, ajoute `.now`.',
          search: 'chaîne chaînes texte caractères',
        },
        pair: { says: 'Une paire, avec `.0` et `.1`.', search: 'tuple tuples paire' },
        box: { says: 'Juste le T.', search: 'pointeur tas heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'Le dire en logique',
      search: 'logique formule formules proposition maths mathématiques',
      rows: {
        equal: { says: 'Ils sont égaux.', search: 'même égal égaux égalité' },
        notEqual: { says: 'Ils ne sont pas égaux.', search: 'différent inégal inégalité' },
        less: {
          says: 'Strictement inférieur. Au plus. Pour « au moins », inverse : `b ≤ a`.',
          search: 'inférieur supérieur petit grand plus moins comparer comparaison entre nombre nombres',
        },
        and: { says: 'A et B.', search: 'et deux conjonction' },
        or: { says: 'A ou B.', search: 'ou soit disjonction' },
        implies: { says: 'Si A, alors B.', search: 'si implique implication quand' },
        not: { says: 'A est faux.', search: 'non pas négation' },
        forAll: {
          says: 'P est vrai pour tout nombre i.',
          search: 'forall pour tout tous chaque élément éléments quantificateur',
        },
        exists: {
          says: 'Il existe un nombre i tel que P est vrai.',
          search: 'exists existe quelque élément éléments quantificateur',
        },
        trueAndFalse: { says: 'Toujours vrai. Jamais vrai.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, le langage des specs',
      search: 'spec specs syntaxe langage',
      rows: {
        call: { says: 'Appelle f avec x et y, sans virgules.', search: 'appliquer argument arguments fonction' },
        brackets: { says: 'Les entrées plus longues vont entre parenthèses.' },
        spaces: { says: 'Les espaces comptent. `a+b` est un seul nom.' },
        lambda: { says: 'Une petite fonction sans nom.', search: 'lambda anonyme fermeture closure' },
        cond: { says: 'a si le test est vrai, sinon b.', search: 'si sinon if else condition' },
        compare: {
          says: 'Inférieur, au plus et égal, en tant que Bool.',
          search: 'comparer comparaison plus petit nombre nombres',
        },
        cons: { says: 'Une liste qui commence par x.', search: 'cons tête premier queue' },
        append: {
          says: 'Joint deux listes. Attention aux espaces dans `[ x ]`.',
          search: 'append concaténer ajouter push joindre fin',
        },
        elim: { says: 'Examine chaque cas, comme `match`.', search: 'cas motif pattern if' },
        abbrev: {
          says: 'Ouvre une définition utilisable dans les contrats et visible par les preuves.',
          search: 'définir définition fonction',
        },
        importInSpecs: { says: 'Imports. Dans un fichier `.antt`, même ℕ en a besoin.', search: 'import importer' },
        importInCode: { says: 'Imports dans un fichier `.rt`.', search: 'import importer' },
        importNumbers: { says: 'Les nombres et leurs signes. `◌` marque où va une entrée.', search: 'import plus' },
        importLength: {
          says: 'Pas depuis `std.List`, car celle-là ne convient pas aux contrats.',
          search: 'import len longueur taille',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle demande une preuve ici',
      searchFirst: 'prouver preuve preuves',
      search:
        'overflow débordement panique panic crash entier entiers nombre nombres automatique obligation obligations objectif objectifs',
      rows: {
        arithmetic: {
          says: 'Le résultat tient dans le type, sans débordement. Idem pour `-a`.',
          search:
            'overflow underflow débordement trop grand addition plus moins soustraire multiplier arithmétique somme',
        },
        division: {
          says: 'b n’est pas zéro, et le résultat de `a / b` tient dans le type.',
          search: 'diviser division diviseur reste modulo zéro',
        },
        shift: { says: 'n vaut au moins 0 et moins que le nombre de bits de a.', search: 'shift décalage bits' },
        index: {
          says: 'i est dans la liste.',
          search: 'index indice indexation hors limites tableau slice vec élément accès',
        },
        range: {
          says: 'Toute la plage est dedans. Dans un texte, elle ne coupe pas un caractère.',
          search: 'plage tranche slice sous-chaîne hors limites partie',
        },
        cast: { says: 'n tient dans le nouveau type.', search: 'cast convertir conversion' },
        floats: {
          says: 'Pour `f64` ou `f32` : le résultat n’est pas NaN (« pas un nombre »).',
          search: 'float flottant flottants décimal',
        },
      },
      notes: {
        mayNotFit:
          'Ça risque de ne pas tenir ? Demande-le à l’appelant avec `requires`, teste avec `a.checked_add(b)`, repars à 0 avec `a.wrapping_add(b)` ou prends un type plus grand. Avec `#![dialect(Rust)]`, pas de preuve ici : une somme trop grande ou un mauvais indice arrête le programme.',
      },
    },

    tactics: {
      title: 'Tactiques',
      searchFirst: 'prouver preuve preuves',
      search: 'tactique résoudre solveur automatique auto objectif objectifs lemme',
      rows: {
        refl: { says: 'Les deux côtés sont identiques une fois évalués.', search: 'réflexivité' },
        omega: {
          says: 'Plus, moins et comparaisons. Essaie-la d’abord.',
          search: 'prouver preuve arithmétique linéaire nombre nombres inégalité',
        },
        grind: { says: 'Arithmétique mêlée d’équations et de cas. Essaie-la ensuite.' },
        grindQf: {
          says: 'Code avec branches. Plus rapide que `grind`, mais donne ses arguments au lemme : `grind_qf (lemma x)`.',
        },
        rewrite: { says: 'Remplace un côté d’une égalité par l’autre.', search: 'réécrire remplacer substituer' },
        simp: {
          says: 'Remplace avec a et b encore et encore, jusqu’à ce que rien ne bouge.',
          search: 'simplifier réécrire',
        },
        omegaWithFacts: { says: 'Le même `omega`, avec a et b comme faits en plus.' },
        hole: { says: 'Un trou. La compilation affiche ce qui manque ici.', search: 'trou trous hole manque bloqué' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Une boucle et son invariant',
      search:
        'boucle boucles loop loops invariant invariants for while répéter itérer itération itérateur preuve prouver mesure terminer terminaison fin compteur compter',
      captions: { specs: 'specs/Lib.antt, après ses imports', measure: 'Une boucle while qui doit finir' },
      notes: {
        inWords:
          'En mots : le compte jusqu’ici, plus le compte dans le reste de la liste, égale le compte total, et `count` ne dépasse jamais la longueur de la liste.',
        names:
          'Mets le nom de ta crate à la place de `spikes`. Une boucle `for` porte le nom de sa variable : `x` donne `loop-x`, et `x-iterator` est ce qu’il reste de la liste.',
        measure:
          'À placer dans le même `record { … }`, après l’invariant de la boucle. C’est un nombre qui diminue. La boucle prend le nom de la première variable de sa condition. Ici, un `&` s’écrit juste `now.items`, pas `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Un type avec une règle',
      search: 'struct structs classe objet enum donnée champ champs invariant invariants modèle propres types',
      notes: {
        rule: 'Quiconque crée ou modifie un `Even` prouve la règle. Tout le reste peut s’y fier. Le modèle indique que les contrats ne voient qu’un nombre.',
      },
    },

    'files-of-a-project': {
      title: 'Fichiers d’un projet',
      searchFirst: 'où mettre placer',
      search:
        'fichier fichiers dossier dossiers projet projets installer installation configuration démarrer commencer créer nouveau configurer télécharger version dépendance dépendances bibliothèque crate bazel structure',
      rows: {
        main: { says: 'Le programme et ses contrats. Une bibliothèque a `src/lib.rt`.' },
        specs: { says: 'Les définitions utilisées par les contrats.' },
        proofs: { says: 'Les preuves.' },
        invariants: { says: 'Ce qui reste vrai dans chaque boucle.' },
        build: { says: 'Le nom de la crate et ses dépendances. Une bibliothèque utilise `rattle_library`.' },
        module: { says: 'Où trouver Rattle. Un seul pour tout le projet, à sa racine.' },
        bazelVersion: { says: 'La bonne version de Bazel. Copie-le depuis le dossier de Rattle.' },
      },
    },

    commands: {
      title: 'Commandes',
      search:
        'commande commandes lancer exécuter construire compiler compilateur test tests tester vérifier terminal shell cargo bazel',
      rows: {
        dev: { says: 'Pendant que tu travailles. Affiche les objectifs encore ouverts.' },
        devOnly: { says: 'Seulement les fonctions dont le nom commence par PREFIX.' },
        devTests: { says: 'Un coup d’œil rapide sur tes fonctions `#[test]`. Pas la vraie vérification.' },
        build: { says: 'La vraie vérification. Les commandes `.dev` ne comptent pas.' },
        run: { says: 'La vraie vérification, puis exécute le programme.' },
        test: { says: 'Exécute tes fonctions `#[test]`. TEST est le nom d’une règle `rattle_test` dans BUILD.bazel.' },
        unproved: {
          says: 'Saute toutes les preuves, donc aucune garantie. Demande d’autres options, détaillées dans le README de Rattle.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Quand ça ne marche pas',
      search:
        'erreur erreurs message messages échoue échec échouer corriger problème problèmes cassé faux aide bloqué déboguer bug avertissement build',
      rows: {
        staysOpen: {
          says: 'L’objectif a l’air simple mais reste ouvert : écris `abbrev pub f` pour que les preuves puissent voir dedans.',
        },
        notAField: { says: 'La boucle porte un autre nom. Les objectifs affichés te le montrent.' },
        mixedNumbers: { says: 'Nombres signés et non signés mélangés. Utilise `<ℤ`, `+ℤ` et `pos 5`.' },
        boolAsType: { says: 'Écris `b ≡ true` et pas simplement `b`.' },
        lost: { says: 'Ajoute `#[derive(Drop)]` au type, ou `T: Drop`.' },
        unconfined: {
          says: 'Tu affiches quelque chose. Ajoute la marque et garde les promesses dans une autre fonction.',
        },
        omegaFails: {
          says: 'Il manque un fait, ou cela dépasse l’arithmétique. Lis les valeurs affichées ou essaie `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'Un nom reste introuvable ? Le plus souvent, il manque l’import. Un objectif sur une liste reste ouvert après un push ? Écris ces lignes à la place de celle avec `default_tactic` :',
      },
    },

    'before-you-call-it-done': {
      title: 'Avant de dire que c’est fini',
      search: 'liste contrôle vérification terminer fini prêt revue faible bon qualité complet',
      checklist: [
        'Chaque type de résultat a une promesse.',
        'Tout ce qui change est décrit, ainsi que ce qui reste intact.',
        'Aucun `requires` n’est impossible.',
        'La fonction a `#[total]`, si elle doit se terminer.',
        'Si tu casses le code exprès, la compilation échoue.',
        '`bazel build` se termine avec le code de sortie 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Symboles à copier',
      search: 'signe symbole symboles caractère caractères unicode taper clavier spécial copier coller flèche grec',
      signs: {
        equals: 'égal',
        notEqual: 'différent',
        atMost: 'au plus',
        arrow: 'si, vers',
        and: 'et',
        or: 'ou',
        not: 'non',
        lambda: 'lambda',
        cons: 'en tête',
        mapsTo: 'donne',
        always: 'toujours',
        never: 'jamais',
        nat: 'nat',
        int: 'int',
        input: 'entrée',
        instance: 'instance',
        name: 'nom',
        level: 'niveau',
        chain: 'chaîne',
      },
    },
  },

  end: {
    unofficial:
      'Ce site n’est pas officiel. Anthropic ne l’a ni fait ni vérifié. Rattle est tout neuf et la syntaxe de ses contrats évolue encore.',
    license: (repository, license) =>
      `Les longs extraits de code proviennent du <a href="${repository}">dépôt officiel</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Aller à la page d’accueil',
  },

  paper: {
    intro: 'Ce que tu cherches sans cesse, rassemblé sur une seule page.',
    moreFiles: 'Autres fichiers d’un projet',
    howToCopy: 'Pour copier du code, utilise les boutons Copier sur la page web.',
    unofficial: 'Non officiel : Anthropic n’a ni fait ni vérifié cette feuille.',
    madeOn: (date) => `Fait le ${date}. Rattle est tout neuf et la syntaxe de ses contrats évolue encore.`,
  },

  script: {
    found: (n) => plural('fr', n, { one: `${n} partie`, other: `${n} parties, la meilleure d’abord` }),
    foundAloud: (n) => plural('fr', n, { one: `Trouvé dans ${n} partie.`, other: `Trouvé dans ${n} parties.` }),
    closestAloud: (n) =>
      plural('fr', n, {
        one: `Rien ici ne contient tous ces mots. Le plus proche : ${n} partie.`,
        other: `Rien ici ne contient tous ces mots. Le plus proche : ${n} parties.`,
      }),
    nothing: (asked) =>
      `Rien ici à propos de « ${asked} ». Essaie un seul mot, comme boucle, ou choisis une partie dans la liste.`,
    copied: 'Copié',
    selectIt: 'Sélectionne pour copier',
    copiedSign: (sign) => `${sign} copié`,
    cannotCopy: 'Ce navigateur n’autorise pas la page à copier. Sélectionne plutôt le texte.',
  },

  search: {
    small:
      'un une des le la les l est sont suis es sommes êtes était être été il elle on ils elles je me moi mon ma mes nous notre nos tu te toi ton ta tes vous votre vos comment faire fait fais de du d en au aux à sur dans par quoi quel quelle quels quelles qui pourquoi peut peux pouvez pourrait devrait ce cet cette ces cela ça il y a merci',
    soft: '? pour si ou et avec sans vers utiliser utilise quand où alors besoin faut veux veut obtenir créer écrire dire montrer avoir a mettre combien beaucoup pas ne rien quelque chose truc savoir apprendre signifie veut dire marche fonctionne exemple rattle façon manière',
    optional: 'pas non',
    failing: {
      lists: [
        [
          'ne marche',
          'ne fonctionne',
          'ne compile',
          'ne construit',
          'ne passe',
          'ne tourne',
          'marche',
          'fonctionne',
          'compile',
          'construit',
          'passe',
          'tourne',
          'veut',
          'réussit',
        ],
        [
          'pas',
          'plus',
          'jamais',
          'point',
          'rien',
          'pas du tout',
          'toujours pas',
          'pas bien',
          'vraiment pas',
          'pas encore',
          'mal',
          'pas correctement',
          'pas mieux',
          'guère',
        ],
      ],
      means: 'échoue',
    },
    endings: 's es x e er ez ons ent ant ment tion ation é ée és ées',
    stem: 4,
  },
};
