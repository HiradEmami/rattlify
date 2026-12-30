// All words of the cheat sheet in Telugu.
// `code` in backticks stays as it is.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle చీట్ షీట్',
  description:
    'Rattle భాష ఒకే చోట: వాగ్దానాలు, గుర్తులు, తర్కం, వ్యూహాలు, లూప్‌లు, కమాండ్‌లు, సాధారణ ఎర్రర్‌లు, మరియు కాపీ చేయడానికి గుర్తులు. ప్రింట్ చేయడానికి సిద్ధం.',
  languages: 'భాషలు',

  top: {
    heading: 'Rattle చీట్ షీట్',
    intro: 'నువ్వు మళ్ళీ మళ్ళీ చూసుకునేదంతా ఒకే చోట. పనిచేస్తున్నప్పుడు తెరిచి ఉంచు, లేదా నీతో తీసుకెళ్ళు.',
    startPage: 'మొదటి పేజీ',
    download: 'PDF డౌన్‌లోడ్',
    posters: 'పోస్టర్ లేదా మౌస్ ప్యాడ్',
  },

  bar: {
    find: 'వెతుకు',
    parts: 'భాగాలు',
    example: 'ఉదా: లూప్',
    showEverything: 'అన్నీ చూపు',
    closest: 'ఈ పదాలన్నీ ఉన్నది ఇక్కడ ఏమీ లేదు. అత్యంత దగ్గరగా ఉన్నవి:',
  },

  groups: { 'write-it': 'రాయి', 'say-it': 'చెప్పు', 'prove-it': 'నిరూపించు', 'build-it': 'బిల్డ్ చేయి' },

  lesson: 'పాఠం',
  lessonAbout: (part) => `పాఠం: ${part}`,
  copy: 'కాపీ',

  parts: {
    'one-function-three-files': {
      title: 'ఒక ఫంక్షన్, మూడు ఫైళ్ళు',
      search:
        'ఉదాహరణ ఉదాహరణలు మొదటి సాధారణ ప్రారంభం ప్రాథమికం స్పెక్ నిరూపణ ఫంక్షన్ ఫైల్ example examples hello world first simple beginner basic spec proof max',
      notes: {
        threeFiles:
          'కోడ్, నీ వాగ్దానం, మరియు నిరూపణ. ఈ ఒక్క లైన్ ప్రతి లక్ష్యంపై ఒక వ్యూహాన్ని ప్రయత్నించనిస్తుంది. ఏదైనా తెరిచి ఉంటే, చేతితో నిరూపించు. అధికారిక ఉదాహరణ `max` కోసం ఈ లైన్ లేకుండానే అలా చేస్తుంది.',
      },
    },

    promises: {
      title: 'వాగ్దానాలు',
      search:
        'ఒప్పందం ఒప్పందాలు వాగ్దానం వాగ్దానాలు నిబంధన నిబంధనలు స్పెక్ షరతు తనిఖీ contract contracts promise clause clauses spec precondition postcondition',
      rows: {
        requires: {
          says: 'ఫంక్షన్‌ను కాల్ చేసేవారు P ని నిరూపిస్తారు.',
          search: 'ముందు షరతు ఇన్‌పుట్ precondition before input argument condition',
        },
        ensures: {
          says: 'ఫంక్షన్ తిరిగి ఇచ్చినప్పుడు Q నిజం.',
          search: 'తర్వాత అవుట్‌పుట్ ఫలితం postcondition after output return result',
        },
        ensuresWithName: { says: 'అదే, దానికంటూ ఒక పేరుతో.' },
        panicsOnlyIf: { says: 'P నిజమైతే మాత్రమే ఇది ప్యానిక్ కాగలదు.', search: 'ప్యానిక్ క్రాష్ panic crash' },
        totalIf: { says: 'P నిజమైతే ఇది ఖచ్చితంగా ముగుస్తుంది.', search: 'ముగుస్తుంది ఆగుతుంది terminate termination halt finish' },
        ghost: {
          says: 'ఒప్పందాలకు మాత్రమే కనిపించే విలువ. కాల్ చేసేవారు దీన్ని ఎంచుకుంటారు.',
          search: 'వేరియబుల్ పారామీటర్ variable parameter',
        },
        prove: { says: 'బాడీ లోపల: ఇక్కడ P ని నిరూపించి, కింద దాన్ని వాడుకో.', search: 'సత్యం అడుగు assert assertion fact step' },
      },
      notes: {
        order:
          '`prove!` తప్ప మిగతావన్నీ సిగ్నేచర్ మరియు బాడీ మధ్య ఏ క్రమంలోనైనా ఉంటాయి. ఒకటి కంటే ఎక్కువ `requires` మరియు `ensures` ఉండవచ్చు. ఒక నిబంధన ఒక లైన్ కంటే పెద్దదైతే, దాని `{` కింద మొదలవుతుంది.',
      },
    },

    'marks-above-a-function': {
      title: 'ఫంక్షన్ పైన గుర్తులు',
      search: 'గుర్తు గుర్తులు ఆట్రిబ్యూట్ ట్యాగ్ mark attribute attributes annotation tag',
      rows: {
        noMark: {
          code: '// గుర్తు లేదు',
          says: 'ప్యానిక్ కావచ్చు లేదా ఎప్పటికీ నడవవచ్చు, కానీ మెమరీ సురక్షితం. క్రేట్‌లో `#![dialect(Rust)]` ఉంటే తప్ప ఇది ప్రింట్ చేయలేదు.',
        },
        neverPanics: { says: 'ప్యానిక్ కాదు.', search: 'ప్యానిక్ క్రాష్ సురక్షితం panic crash safe' },
        total: {
          says: 'ప్యానిక్ కాదు, మరియు ముగుస్తుంది.',
          search: 'ముగుస్తుంది అంతం అనంతం terminate termination halt infinite forever',
        },
        unconfined: {
          says: '`println!` తో ప్రింట్ చేయవచ్చు, ఫైళ్ళు చదవవచ్చు మరియు నిష్క్రమించవచ్చు.',
          search: 'ప్రింట్ అవుట్‌పుట్ ఇన్‌పుట్ ఫైల్ printing output input io hello',
        },
        totalFile: { says: 'ప్రధాన ఫైల్ పైభాగంలో: అన్ని ఫంక్షన్లూ total అవుతాయి.' },
        partial: { says: '`#![total]` కింద ఉన్నా, ఈ ఫంక్షన్ total కానవసరం లేదు.' },
        deriveDrop: {
          says: 'ఒక టైప్ పై: దీని విలువలను వదిలేయవచ్చు. ఇది లేకపోతే, ప్రతి విలువనూ వాడేయాలి.',
          search: 'తొలగించు మెమరీ వదిలేయి destroy free memory delete unused',
        },
      },
    },

    'names-in-a-contract': {
      title: 'ఒప్పందంలో పేర్లు',
      search: 'పేరు పేర్లు వేరియబుల్ విలువ విలువలు name variable variables value values',
      rows: {
        result: {
          says: 'ఫంక్షన్ తిరిగి ఇచ్చేది. ఒక జతలోని భాగాలు `result.0` మరియు `result.1`.',
          search: 'ఫలితం అవుట్‌పుట్ return returns output',
        },
        value: { says: 'ఇది `&` కాకపోతే, ఆ విలువే.' },
        now: { says: '`&` సూచించే విలువ.', search: 'రిఫరెన్స్ పాయింటర్ అరువు reference pointer borrow borrowed dereference' },
        old: {
          says: 'కాల్ సమయంలో `&mut` సూచించినది.',
          search: 'పాత ముందు మునుపటి అరువు old before previous mutable reference borrow',
        },
        new: {
          says: 'అరువు ముగిసినప్పుడు అక్కడ ఉన్నది.',
          search: 'కొత్త తర్వాత మారిన అరువు after changed mutable reference borrow',
        },
        length: {
          says: 'జాబితా పొడవు, ఎప్పుడూ `xs.len()` కాదు. `&` కోసం `length xs.now` అని రాయి.',
          search: 'పొడవు సైజు లెక్క అంశాలు జాబితా len size count items elements vec vector array slice',
        },
        specs: { says: '`specs/Lib.antt` లోని నీ స్వంత `f`.' },
        types: { says: 'నీ కోడ్‌లోని స్థిరాంకం `LIMIT`.', search: 'స్థిరాంకం const' },
        quoted: { says: 'data, open లేదా record వంటి AnTT పదంలా పేరున్న పారామీటర్.', search: 'కీవర్డ్ కోట్స్ reserved keyword quotes' },
      },
    },

    'what-a-contract-sees': {
      title: 'ఒప్పందానికి కనిపించేవి',
      search: 'టైప్ టైప్‌లు సంఖ్య సంఖ్యలు పూర్ణాంకం రకం మార్చు type types number numbers integer integers kind convert',
      rows: {
        unsigned: {
          says: 'ℕ, 0 నుండి పైకి సంఖ్యలు. జాగ్రత్త: `3 - 5` అంటే 0.',
          search: 'సహజ సంఖ్య పూర్ణాంకం ధనాత్మకం రుణాత్మకం integer unsigned natural minus negative',
        },
        signed: {
          says: 'ℤ, దాని స్వంత గుర్తులతో: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'పూర్ణాంకం రుణాత్మకం integer int signed negative minus',
        },
        bool: { says: 'Bool, ఇది ఒక విలువ. `result ≡ true` అని రాయి.', search: 'బూలియన్ నిజం అబద్ధం boolean true false' },
        list: {
          says: 'ఒక జాబితా. `&` కోసం `.now` చేర్చు.',
          search: 'జాబితా అర్రే వెక్టర్ స్లైస్ array vector slice lists element elements',
        },
        string: { says: 'దాని బైట్ల జాబితా. `&` కోసం `.now` చేర్చు.', search: 'స్ట్రింగ్ టెక్స్ట్ అక్షరాలు strings text characters' },
        pair: { says: 'ఒక జత, `.0` మరియు `.1` తో.', search: 'జత టపుల్ tuple tuples' },
        box: { says: 'కేవలం T మాత్రమే.', search: 'పాయింటర్ హీప్ pointer heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'తర్కంలో చెప్పడం',
      search: 'తర్కం సూత్రం వాక్యం గణితం logic formula formulas proposition math maths',
      rows: {
        equal: { says: 'అవి సమానం.', search: 'సమానం ఒకటే same equals equality' },
        notEqual: { says: 'అవి సమానం కాదు.', search: 'వేరు అసమానం different unequal inequality' },
        less: {
          says: 'కంటే చిన్నది. గరిష్ఠంగా. “కనీసం” కోసం తిప్పి రాయి: `b ≤ a`.',
          search: 'చిన్నది పెద్దది ఎక్కువ తక్కువ కనీసం గరిష్ఠం పోలిక smaller greater bigger larger more fewer least compare',
        },
        and: { says: 'A మరియు B.', search: 'మరియు రెండూ and both conjunction' },
        or: { says: 'A లేదా B.', search: 'లేదా ఏదో ఒకటి or either disjunction' },
        implies: { says: 'A అయితే, B.', search: 'అయితే అప్పుడు if implies implication when' },
        not: { says: 'A అబద్ధం.', search: 'కాదు వ్యతిరేకం not negation' },
        forAll: {
          says: 'ప్రతి సంఖ్య i కి P నిజం.',
          search: 'ప్రతి అన్నీ అన్నింటికీ forall for all each any everything element quantifier',
        },
        exists: { says: 'P నిజమయ్యే సంఖ్య i ఒకటి ఉంది.', search: 'ఉంది కొన్ని కనీసం ఒకటి exists exist some element quantifier' },
        trueAndFalse: { says: 'ఎప్పుడూ నిజం. ఎప్పుడూ నిజం కాదు.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, స్పెక్‌ల భాష',
      search: 'స్పెక్ స్పెక్‌లు వాక్యనిర్మాణం భాష spec specs syntax language',
      rows: {
        call: { says: 'కామాలు లేకుండా x మరియు y తో f ని కాల్ చేస్తుంది.', search: 'కాల్ ఫంక్షన్ ఆర్గ్యుమెంట్ apply argument function' },
        brackets: { says: 'పొడవైన ఇన్‌పుట్‌లు బ్రాకెట్లలో ఉంటాయి.' },
        spaces: { says: 'ఖాళీలు ముఖ్యం. `a+b` అనేది ఒకే పేరు.' },
        lambda: { says: 'పేరు లేని చిన్న ఫంక్షన్.', search: 'లాంబ్డా క్లోజర్ lambda anonymous closure' },
        cond: { says: 'పరీక్ష నిజమైతే a, లేకపోతే b.', search: 'అయితే లేకపోతే షరతు if else condition' },
        compare: {
          says: 'కంటే చిన్నది, గరిష్ఠంగా మరియు సమానం — Bool గా.',
          search: 'పోలిక చిన్నది సంఖ్య compare comparison smaller number',
        },
        cons: { says: 'x తో మొదలయ్యే జాబితా.', search: 'మొదటి భాగం తోక జాబితా cons head first tail' },
        append: {
          says: 'రెండు జాబితాలను కలుపుతుంది. `[ x ]` లోని ఖాళీలను గమనించు.',
          search: 'కలుపు చేర్చు జాబితా చివర append concat concatenate add push join end',
        },
        elim: { says: '`match` లాగా ప్రతి సందర్భాన్ని చూస్తుంది.', search: 'సందర్భాలు నమూనా cases pattern if' },
        abbrev: {
          says: 'ఒప్పందాలు వాడుకోగల, నిరూపణలు లోపల చూడగల నిర్వచనాన్ని ప్రారంభిస్తుంది.',
          search: 'నిర్వచనం ఫంక్షన్ define definition function',
        },
        importInSpecs: { says: 'ఇంపోర్ట్‌లు. `.antt` ఫైల్‌లో ℕ కు కూడా ఒకటి అవసరం.', search: 'ఇంపోర్ట్ import' },
        importInCode: { says: '`.rt` ఫైల్‌లో ఇంపోర్ట్‌లు.', search: 'ఇంపోర్ట్ import' },
        importNumbers: {
          says: 'సంఖ్యలు మరియు వాటి గుర్తులు. ఇన్‌పుట్ ఎక్కడ వస్తుందో `◌` సూచిస్తుంది.',
          search: 'ఇంపోర్ట్ కూడిక import plus',
        },
        importLength: {
          says: '`std.List` నుండి కాదు, ఎందుకంటే అది ఒప్పందానికి సరిపోదు.',
          search: 'ఇంపోర్ట్ పొడవు సైజు import len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle ఇక్కడ నిరూపణ అడుగుతుంది',
      searchFirst: 'నిరూపించు నిరూపణ నిరూపణలు prove proof proofs proving',
      search:
        'ఓవర్‌ఫ్లో ప్యానిక్ క్రాష్ పూర్ణాంకం సంఖ్య లక్ష్యం లక్ష్యాలు overflow panic crash integer number automatic obligation goal goals',
      rows: {
        arithmetic: {
          says: 'ఫలితం టైప్‌లో పడుతుంది, కాబట్టి ఓవర్‌ఫ్లో ఉండదు. `-a` కు కూడా అదే వర్తిస్తుంది.',
          search: 'ఓవర్‌ఫ్లో కూడిక తీసివేత గుణకారం అంకగణితం overflow underflow add plus minus subtract multiply arithmetic sum',
        },
        division: {
          says: 'b సున్నా కాదు, మరియు `a / b` ఫలితం పడుతుంది.',
          search: 'భాగాహారం శేషం సున్నా divide division divisor remainder modulo zero',
        },
        shift: { says: 'n కనీసం 0, మరియు a లోని బిట్ల సంఖ్య కంటే తక్కువ.', search: 'షిఫ్ట్ shift' },
        index: {
          says: 'i జాబితా లోపలే ఉంది.',
          search: 'ఇండెక్స్ పరిధి బయట అర్రే స్లైస్ అంశం index indexing out of bounds array slice vec element',
        },
        range: {
          says: 'మొత్తం పరిధి లోపలే ఉంది. టెక్స్ట్‌లో అది ఒక అక్షరాన్ని మధ్యలో కోయదు.',
          search: 'స్లైస్ భాగం పరిధి slice substring out of bounds part',
        },
        cast: { says: 'n కొత్త టైప్‌లో పడుతుంది.', search: 'మార్పు క్యాస్ట్ cast convert conversion' },
        floats: {
          says: 'అవి `f64` లేదా `f32` అయితే: ఫలితం NaN కాదు, అంటే “సంఖ్య కాదు” అని అర్థం.',
          search: 'దశాంశం ఫ్లోట్ float floats floating decimal',
        },
      },
      notes: {
        mayNotFit:
          'అది పట్టకపోవచ్చా? `requires` తో కాల్ చేసేవారిని అడుగు, `a.checked_add(b)` తో తనిఖీ చేయి, `a.wrapping_add(b)` తో 0 వద్ద మళ్ళీ మొదలుపెట్టు, లేదా పెద్ద టైప్ తీసుకో. `#![dialect(Rust)]` తో ఇక్కడ నిరూపణ ఉండదు: మరీ పెద్ద మొత్తం లేదా తప్పు ఇండెక్స్ ప్రోగ్రామ్‌ను ఆపేస్తుంది.',
      },
    },

    tactics: {
      title: 'వ్యూహాలు',
      searchFirst: 'నిరూపించు నిరూపణ నిరూపణలు prove proof proofs proving',
      search: 'వ్యూహం వ్యూహాలు పరిష్కారం స్వయంచాలక లక్ష్యం లెమ్మా tactic solve solver automatic auto goal goals lemma',
      rows: {
        refl: { says: 'లెక్కించిన తర్వాత రెండు వైపులూ ఒకటే అవుతాయి.', search: 'సమానత్వం reflexivity' },
        omega: {
          says: 'కూడిక, తీసివేత మరియు పోలికలు. ముందు దీన్ని ప్రయత్నించు.',
          search: 'నిరూపణ అంకగణితం సంఖ్య అసమానత prove proof arithmetic linear number inequality',
        },
        grind: { says: 'సమీకరణాలు మరియు సందర్భాలతో కలిసిన అంకగణితం. తర్వాత దీన్ని ప్రయత్నించు.' },
        grindQf: { says: 'శాఖలు ఉన్న కోడ్. ఇది `grind` కంటే వేగవంతమైనది, కానీ లెమ్మాకు దాని ఇన్‌పుట్‌లు ఇవ్వు: `grind_qf (lemma x)`.' },
        rewrite: { says: 'సమీకరణంలో ఒక వైపును మరో వైపుతో మారుస్తుంది.', search: 'మార్చు ప్రతిక్షేపించు rewrite replace substitute' },
        simp: { says: 'ఏమీ మారనంత వరకు a మరియు b తో మళ్ళీ మళ్ళీ మారుస్తుంది.', search: 'సరళీకరించు simplify rewrite' },
        omegaWithFacts: { says: 'అదే `omega`, అదనపు సత్యాలుగా a మరియు b తో.' },
        hole: { says: 'ఒక ఖాళీ. అక్కడ ఏం మిస్ అయిందో బిల్డ్ ప్రింట్ చేస్తుంది.', search: 'ఖాళీ ఆగిపోయింది hole holes missing stuck' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'ఒక లూప్ మరియు దాని ఇన్వేరియంట్',
      search:
        'లూప్ లూప్‌లు ఇన్వేరియంట్ ఇన్వేరియంట్‌లు కొలమానం ముగుస్తుంది లెక్క loops invariants for while repeat iterate proof measure terminate counter',
      captions: { specs: 'specs/Lib.antt, దాని ఇంపోర్ట్‌ల తర్వాత', measure: 'ముగియాల్సిన while లూప్' },
      notes: {
        inWords: 'మాటల్లో: ఇప్పటివరకు ఉన్న లెక్క, ప్లస్ మిగిలిన జాబితాలోని లెక్క, మొత్తం లెక్కకు సమానం, మరియు `count` ఎప్పుడూ జాబితా పొడవును మించదు.',
        names:
          '`spikes` ఉన్న చోట నీ క్రేట్ పేరు పెట్టు. `for` లూప్‌కు దాని వేరియబుల్ పేరు వస్తుంది, కాబట్టి `x` ఇస్తే `loop-x`, మరియు `x-iterator` అంటే జాబితాలో మిగిలినది.',
        measure:
          'ఇది లూప్ ఇన్వేరియంట్ తర్వాత అదే `record { … }` లోకి వెళుతుంది. ఇది తగ్గిపోయే సంఖ్య. లూప్‌కు దాని షరతులోని మొదటి వేరియబుల్ పేరు వస్తుంది. ఈ లైన్‌లో `&` కేవలం `now.items` మాత్రమే, `now.items.now` కాదు.',
      },
    },

    'a-type-with-a-rule': {
      title: 'నియమం ఉన్న టైప్',
      search: 'స్ట్రక్ట్ టైప్ ఫీల్డ్ ఇన్వేరియంట్ మోడల్ struct structs class object enum data field fields invariant model types',
      notes: {
        rule: '`Even` ను తయారు చేసే లేదా మార్చే ఎవరైనా ఆ నియమాన్ని నిరూపిస్తారు. మిగతా అందరూ దాన్ని వాడుకోవచ్చు. ఒప్పందాలకు కేవలం ఒక సంఖ్య మాత్రమే కనిపిస్తుందని మోడల్ చెబుతుంది.',
      },
    },

    'files-of-a-project': {
      title: 'ప్రాజెక్ట్ ఫైళ్ళు',
      searchFirst: 'ఎక్కడ పెట్టు where put',
      search:
        'ఫైల్ ఫైళ్ళు ఫోల్డర్ ప్రాజెక్ట్ ఇన్‌స్టాల్ సెటప్ కొత్త లైబ్రరీ క్రేట్ bazel file folder project install setup create new dependency library crate',
      rows: {
        main: { says: 'దాని ఒప్పందాలతో ప్రోగ్రామ్. ఒక లైబ్రరీకి `src/lib.rt` ఉంటుంది.' },
        specs: { says: 'ఒప్పందాలు వాడే నిర్వచనాలు.' },
        proofs: { says: 'నిరూపణలు.' },
        invariants: { says: 'ప్రతి లూప్‌లో ఏం నిజమో.' },
        build: { says: 'క్రేట్ పేరు, మరియు దానికి ఏం కావాలి. లైబ్రరీ `rattle_library` వాడుతుంది.' },
        module: { says: 'Rattle ఎక్కడ దొరుకుతుందో. మొత్తం ప్రాజెక్ట్‌కు దాని పై ఫోల్డర్‌లో ఒకటే.' },
        bazelVersion: { says: 'సరైన Bazel వెర్షన్. దీన్ని Rattle ఫోల్డర్ నుండి కాపీ చేయి.' },
      },
    },

    commands: {
      title: 'కమాండ్‌లు',
      search:
        'కమాండ్ నడుపు బిల్డ్ కంపైల్ పరీక్ష తనిఖీ టెర్మినల్ command run build compile compiler test check terminal shell cargo verify bazel',
      rows: {
        dev: { says: 'నువ్వు పనిచేస్తున్నప్పుడు. ఇంకా తెరిచి ఉన్న లక్ష్యాలను చూపిస్తుంది.' },
        devOnly: { says: 'పేర్లు PREFIX తో మొదలయ్యే ఫంక్షన్లు మాత్రమే.' },
        devTests: { says: 'నీ `#[test]` ఫంక్షన్లపై త్వరిత చూపు. ఇది అసలు తనిఖీ కాదు.' },
        build: { says: 'అసలు తనిఖీ. `.dev` కమాండ్‌లు లెక్కించబడవు.' },
        run: { says: 'అసలు తనిఖీ, ఆపై ప్రోగ్రామ్‌ను నడుపుతుంది.' },
        test: { says: 'నీ `#[test]` ఫంక్షన్లను నడుపుతుంది. TEST అనేది BUILD.bazel లోని `rattle_test` నియమం పేరు.' },
        unproved: { says: 'అన్ని నిరూపణలనూ దాటవేస్తుంది, కాబట్టి ఏ హామీలూ ఉండవు. దీనికి మరిన్ని ఆప్షన్లు కావాలి, అవి Rattle README లో ఉన్నాయి.' },
      },
    },

    'when-it-doesnt-work': {
      title: 'అది పనిచేయనప్పుడు',
      search:
        'ఎర్రర్ ఎర్రర్‌లు సందేశం విఫలం పనిచేయడం లేదు సమస్య సమస్యలు తప్పు సహాయం బగ్ బిల్డ్ error errors message fail fails fix problem broken wrong help stuck debug bug build',
      rows: {
        staysOpen: { says: 'లక్ష్యం సులభంగా కనిపించినా తెరిచే ఉంటుంది: నిరూపణలు లోపల చూడగలిగేలా `abbrev pub f` అని రాయి.' },
        notAField: { says: 'లూప్‌కు వేరే పేరు ఉంది. ప్రింట్ అయిన లక్ష్యాలు దాన్ని చూపిస్తాయి.' },
        mixedNumbers: { says: 'గుర్తు ఉన్న మరియు లేని సంఖ్యలు కలిసిపోయాయి. `<ℤ`, `+ℤ` మరియు `pos 5` వాడు.' },
        boolAsType: { says: 'కేవలం `b` కాదు, `b ≡ true` అని రాయి.' },
        lost: { says: 'టైప్‌కు `#[derive(Drop)]` లేదా `T: Drop` జోడించు.' },
        unconfined: { says: 'నువ్వు ఏదో ప్రింట్ చేస్తున్నావు. ఆ గుర్తును జోడించి, వాగ్దానాలను మరో ఫంక్షన్‌లో ఉంచు.' },
        omegaFails: { says: 'ఒక సత్యం మిస్ అయింది, లేదా అది అంకగణితానికి మించినది. అది ప్రింట్ చేసే విలువలను చదువు, లేదా `grind` ప్రయత్నించు.' },
      },
      notes: {
        nameNotFound:
          'పేరు దొరకలేదా? ఎక్కువగా ఇంపోర్ట్ మిస్ అయి ఉంటుంది. push తర్వాత జాబితా గురించి లక్ష్యం తెరిచే ఉందా? `default_tactic` ఉన్న లైన్‌కు బదులుగా ఈ లైన్లు రాయి:',
      },
    },

    'before-you-call-it-done': {
      title: 'పూర్తయిందని చెప్పే ముందు',
      search: 'తనిఖీ జాబితా పూర్తి సిద్ధం సమీక్ష బలహీన నాణ్యత checklist check finish ready review done weak quality complete',
      checklist: [
        'ప్రతి రకమైన ఫలితానికీ ఒక వాగ్దానం ఉంది.',
        'మారే ప్రతిదీ వివరించబడింది, అలాగే మారకుండా ఉండేది కూడా.',
        'ఏ `requires` అసాధ్యమైనది కాదు.',
        'అది ముగియాల్సి ఉంటే `#[total]` ఉంది.',
        'ఉద్దేశపూర్వకంగా కోడ్‌ను చెడగొడితే, బిల్డ్ విఫలమవుతుంది.',
        '`bazel build` ఎగ్జిట్ స్టేటస్ 0 తో ముగుస్తుంది.',
      ],
    },

    'signs-to-copy': {
      title: 'కాపీ చేయడానికి గుర్తులు',
      search:
        'గుర్తు గుర్తులు చిహ్నం యూనికోడ్ టైప్ కీబోర్డ్ కాపీ పేస్ట్ బాణం sign symbol symbols character unicode type keyboard copy paste arrow greek',
      signs: {
        equals: 'సమానం',
        notEqual: 'అసమానం',
        atMost: 'గరిష్ఠంగా',
        arrow: 'అయితే, కు',
        and: 'మరియు',
        or: 'లేదా',
        not: 'కాదు',
        lambda: 'లాంబ్డా',
        cons: 'ముందు',
        mapsTo: 'ఇస్తుంది',
        always: 'ఎప్పుడూ',
        never: 'ఎప్పుడూ కాదు',
        nat: 'సహజ',
        int: 'పూర్ణాంకం',
        input: 'ఇన్‌పుట్',
        instance: 'ఉదాహరణ',
        name: 'పేరు',
        level: 'స్థాయి',
        chain: 'గొలుసు',
      },
    },
  },

  end: {
    unofficial: 'ఈ సైట్ అనధికారికమైనది. Anthropic దీన్ని తయారు చేయలేదు లేదా తనిఖీ చేయలేదు. Rattle చాలా కొత్తది, దాని ఒప్పంద వాక్యనిర్మాణం ఇంకా మారుతోంది.',
    license: (repository, license) =>
      `పొడవైన కోడ్ భాగాలు <a href="${repository}">అధికారిక రిపోజిటరీ</a> నుండి తీసుకున్నవి. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'మొదటి పేజీకి వెళ్ళు',
  },

  paper: {
    intro: 'నువ్వు మళ్ళీ మళ్ళీ చూసుకునేదంతా ఒకే చోట.',
    moreFiles: 'ప్రాజెక్ట్ మరిన్ని ఫైళ్ళు',
    howToCopy: 'కోడ్ కాపీ చేయడానికి, వెబ్ పేజీలోని కాపీ బటన్లను వాడు.',
    unofficial: 'అనధికారికం: Anthropic ఈ షీట్‌ను తయారు చేయలేదు లేదా తనిఖీ చేయలేదు.',
    madeOn: (date) => `${date} న రూపొందించబడింది. Rattle చాలా కొత్తది, దాని ఒప్పంద వాక్యనిర్మాణం ఇంకా మారుతోంది.`,
  },

  script: {
    found: (n) => plural('te', n, { one: '1 భాగం', other: `${n} భాగాలు, ఉత్తమమైనది ముందు` }),
    foundAloud: (n) => plural('te', n, { one: '1 భాగంలో దొరికింది.', other: `${n} భాగాలలో దొరికింది.` }),
    closestAloud: (n) =>
      plural('te', n, {
        one: 'ఈ పదాలన్నీ ఉన్నది ఇక్కడ ఏమీ లేదు. అత్యంత దగ్గరగా ఉన్నది: 1 భాగం.',
        other: `ఈ పదాలన్నీ ఉన్నది ఇక్కడ ఏమీ లేదు. అత్యంత దగ్గరగా ఉన్నవి: ${n} భాగాలు.`,
      }),
    nothing: (asked) => `“${asked}” గురించి ఇక్కడ ఏమీ లేదు. లూప్ వంటి ఒక పదాన్ని ప్రయత్నించు, లేదా జాబితా నుండి ఒక భాగాన్ని ఎంచుకో.`,
    copied: 'కాపీ అయింది',
    selectIt: 'కాపీ చేయడానికి ఎంచుకో',
    copiedSign: (sign) => `${sign} కాపీ అయింది`,
    cannotCopy: 'ఈ బ్రౌజర్ పేజీని కాపీ చేయనివ్వదు. బదులుగా టెక్స్ట్ ఎంచుకో.',
  },

  // How the search understands Telugu questions such as "లూప్ నిరూపణ ఎలా రాయాలి"
  search: {
    small:
      'ఒక ఈ ఆ ఇది అది అవి ఇవి నేను నా మేము మా నువ్వు నీ ఎలా ఏమిటి ఏమి ఏది ఎవరు ఎందుకు ఉంది ఉన్నాయి ఉండేది అయింది కావచ్చు చేయాలి దయచేసి యొక్క లో కి కు ని ను తో నుండి పై వద్ద',
    soft: '? కోసం లేదా మరియు గురించి ద్వారా లాగా వాడు వాడాలి ఎప్పుడు ఎక్కడ అప్పుడు కావాలి రాయి రాయాలి చెప్పు చూపు పెట్టు చాలా ఏదైనా విషయం నేర్చుకో అర్థం పని ఉదాహరణ rattle మార్గం',
    optional: 'కాదు లేదు',
    failing: {
      lists: [
        ['పని', 'పనిచేయడం', 'పని చేయడం', 'పనిచేస్త', 'బిల్డ్', 'కంపైల్', 'నడవడం', 'నడుస్త', 'పాస్', 'రన్', 'వర్క్', 'తనిఖీ', 'నిరూపణ', 'కోడ్'],
        [
          'లేదు',
          'కాదు',
          'కావడం లేదు',
          'అవ్వడం లేదు',
          'చేయడం లేదు',
          'చెయ్యడం లేదు',
          'జరగడం లేదు',
          'రావడం లేదు',
          'కుదరడం లేదు',
          'ఆగిపోయింది',
          'విఫలం',
          'విఫలమైంది',
          'తప్పు',
          'సరిగ్గా లేదు',
        ],
      ],
      means: 'విఫలం',
    },
    endings: 'లు ల ను ని కు కి తో లో నుండి s es ed ing',
    stem: 3,
  },
};
