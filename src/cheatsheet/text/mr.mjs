// संदर्भ तक्त्याचे सर्व मराठी शब्द. बॅकटिकमधील `कोड`, फाइलची नावे, Rattle, AnTT आणि ≡ सारखी चिन्हे जशीच्या तशी राहतात.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle संदर्भ तक्ता',
  description:
    'Rattle भाषा एकाच ठिकाणी: वचने, खुणा, तर्कशास्त्र, युक्त्या, लूप, कमांड्स, सामान्य त्रुटी आणि कॉपी करण्यासाठी चिन्हे. प्रिंट करण्यासाठी तयार.',
  languages: 'भाषा',

  top: {
    heading: 'Rattle संदर्भ तक्ता',
    intro: 'वारंवार पाहाव्या लागणाऱ्या गोष्टी एकाच ठिकाणी. काम करताना उघडा ठेवा, किंवा प्रिंट करून सोबत ठेवा.',
    startPage: 'सुरुवातीचे पान',
    download: 'PDF डाउनलोड',
    posters: 'पोस्टर किंवा माऊस पॅड',
  },

  bar: {
    find: 'शोधा',
    parts: 'भाग',
    example: 'उदाहरण: लूप',
    showEverything: 'सर्व दाखवा',
    closest: 'येथे या सर्व शब्दांशी जुळणारे काहीही नाही. हे सर्वात जवळचे आहे:',
  },

  groups: { 'write-it': 'लिहा', 'say-it': 'सांगा', 'prove-it': 'सिद्ध करा', 'build-it': 'बिल्ड करा' },

  lesson: 'धडा पहा',
  lessonAbout: (part) => `धडा: ${part}`,
  copy: 'कॉपी',

  parts: {
    'one-function-three-files': {
      title: 'एक फंक्शन, तीन फाइल्स',
      search:
        'उदाहरण उदाहरणे पहिला सोपा सुरुवात नवशिका एकत्र स्पेक सिद्धता कमाल मोठी संख्या example hello world simple basic spec proof max maximum',
      notes: {
        threeFiles:
          'कोड, तुमचे वचन आणि सिद्धता. ही एक ओळ एका युक्तीला प्रत्येक ध्येय सोडवू देते. एखादे उघडे राहिले, तर तुम्ही ते हाताने सिद्ध करता. अधिकृत उदाहरणात `max` साठी या ओळीशिवाय तसेच केले आहे.',
      },
    },

    promises: {
      title: 'वचने',
      search:
        'करार वचन वचने कलम कलमे स्पेक तपशील हमी पूर्वअट उत्तरअट अट तपासणी contract promise clause spec guarantee precondition postcondition condition',
      rows: {
        requires: {
          says: 'फंक्शन कॉल करणारा P सिद्ध करतो.',
          search: 'पूर्वअट आधी इनपुट अट precondition before input argument condition',
        },
        ensures: {
          says: 'फंक्शन परत आल्यावर Q खरे असते.',
          search: 'उत्तरअट नंतर आउटपुट रिटर्न निकाल postcondition after output return result',
        },
        ensuresWithName: { says: 'तेच, पण स्वतःच्या नावासह.' },
        panicsOnlyIf: { says: 'P खरे असेल तरच ते पॅनिक होऊ शकते.', search: 'पॅनिक क्रॅश panic crash' },
        totalIf: { says: 'P खरे असेल तर ते नक्कीच संपते.', search: 'संपते थांबते पूर्ण terminate termination halt finish' },
        ghost: { says: 'फक्त करारांना दिसणारे मूल्य. कॉल करणारा ते निवडतो.', search: 'चल पॅरामीटर घोस्ट variable parameter' },
        prove: {
          says: 'फंक्शनच्या आत: येथे P सिद्ध करा आणि पुढे वापरा.',
          search: 'तथ्य पायरी सिद्ध करा assert assertion fact step',
        },
      },
      notes: {
        order:
          '`prove!` सोडून सर्व काही सिग्नेचर आणि बॉडीच्या मध्ये कोणत्याही क्रमाने येते. एकापेक्षा जास्त `requires` आणि `ensures` असू शकतात. कलम एकापेक्षा जास्त ओळींचे असेल, तर ते `{` च्या खाली सुरू होते.',
      },
    },

    'marks-above-a-function': {
      title: 'फंक्शनवरील खुणा',
      search: 'खूण खुणा टॅग अ‍ॅट्रिब्युट mark attribute attributes annotation tag',
      rows: {
        noMark: {
          code: '// खूण नाही',
          says: 'पॅनिक होऊ शकते किंवा अनंत काळ चालू शकते, पण मेमरी सुरक्षित असते. क्रेटमध्ये `#![dialect(Rust)]` असल्याशिवाय ते प्रिंट करू शकत नाही.',
        },
        neverPanics: { says: 'पॅनिक होत नाही.', search: 'पॅनिक क्रॅश सुरक्षित panic crash safe' },
        total: { says: 'पॅनिक होत नाही आणि संपते.', search: 'संपते थांबते अनंत terminate termination halt infinite forever' },
        unconfined: {
          says: '`println!` ने प्रिंट करू शकते, फाइल्स वाचू शकते आणि बाहेर पडू शकते.',
          search: 'प्रिंट आउटपुट इनपुट फाइल printing output input io hello',
        },
        totalFile: { says: 'मुख्य फाइलच्या शीर्षस्थानी: सर्व फंक्शने total आहेत.' },
        partial: { says: '`#![total]` खालीही हे फंक्शन total असणे बंधनकारक नाही.' },
        deriveDrop: {
          says: 'एका प्रकारावर: त्याची मूल्ये सोडून देता येतात. त्याशिवाय प्रत्येक मूल्य वापरून संपवावे लागते.',
          search: 'नष्ट मुक्त मेमरी काढून टाका destroy free memory delete unused',
        },
      },
    },

    'names-in-a-contract': {
      title: 'करारातील नावे',
      search: 'नाव नावे चल मूल्य मूल्ये name variable variables value values',
      rows: {
        result: {
          says: 'फंक्शन काय परत देते. जोडीचे भाग `result.0` आणि `result.1` असतात.',
          search: 'परत आउटपुट उत्तर return returns output',
        },
        value: { says: '`&` नसेल तर थेट ते मूल्य.' },
        now: {
          says: '`&` ज्याकडे निर्देश करते ते मूल्य.',
          search: 'संदर्भ पॉइंटर उसने घेतलेले reference pointer borrow borrowed dereference',
        },
        old: {
          says: 'कॉलच्या वेळी `&mut` ज्याकडे निर्देश करत होते.',
          search: 'जुने आधीचे पूर्वीचे बदलणारे संदर्भ उसने old before previous mutable reference borrow',
        },
        new: {
          says: 'उसने घेणे संपल्यावर तिथे जे असते.',
          search: 'नवीन नंतर बदललेले संदर्भ उसने after changed mutable reference borrow',
        },
        length: {
          says: 'यादीची लांबी; कधीही `xs.len()` नाही. `&` साठी `length xs.now` लिहा.',
          search: 'लांबी आकार मोजणी घटक यादी अ‍ॅरे len size count items elements vec vector array slice',
        },
        specs: { says: '`specs/Lib.antt` मधील तुमचे स्वतःचे `f`.' },
        types: { says: 'तुमच्या कोडमधील स्थिरांक `LIMIT`.', search: 'स्थिरांक const' },
        quoted: {
          says: 'AnTT शब्दासारखे नाव असलेला पॅरामीटर, जसे की data, open किंवा record.',
          search: 'राखीव शब्द अवतरण reserved keyword quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'कराराला काय दिसते',
      search: 'प्रकार टाइप संख्या पूर्णांक रूपांतरण type types number numbers integer integers kind convert',
      rows: {
        unsigned: {
          says: 'ℕ, ० पासून पुढच्या संख्या. जपून: `3 - 5` म्हणजे ०.',
          search: 'पूर्णांक नैसर्गिक धन वजा ऋण integer unsigned natural minus negative',
        },
        signed: {
          says: 'ℤ, स्वतःच्या चिन्हांसह: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'पूर्णांक ऋण चिन्हासह वजा integer int signed negative minus',
        },
        bool: { says: 'Bool, हे एक मूल्य आहे. `result ≡ true` असे लिहा.', search: 'बूलियन खरे खोटे boolean true false' },
        list: {
          says: 'एक यादी. `&` साठी `.now` जोडा.',
          search: 'यादी याद्या अ‍ॅरे व्हेक्टर स्लाइस घटक array vector slice list element',
        },
        string: {
          says: 'तिच्या बाइट्सची यादी. `&` साठी `.now` जोडा.',
          search: 'स्ट्रिंग मजकूर अक्षरे strings text characters',
        },
        pair: { says: 'एक जोडी, `.0` आणि `.1` सह.', search: 'जोडी ट्यूपल tuple tuples' },
        box: { says: 'फक्त T.', search: 'पॉइंटर हीप pointer heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'तर्कशास्त्रात मांडणी',
      search: 'तर्कशास्त्र सूत्र विधान गणित logic formula proposition math maths',
      rows: {
        equal: { says: 'दोन्ही समान आहेत.', search: 'समान बरोबर same equals equality' },
        notEqual: { says: 'दोन्ही समान नाहीत.', search: 'वेगळे असमान different unequal inequality' },
        less: {
          says: 'पेक्षा लहान. जास्तीत जास्त. “किमान” साठी उलट लिहा: `b ≤ a`.',
          search: 'लहान मोठे जास्त कमी किमान कमाल तुलना संख्या smaller greater bigger larger compare comparison number',
        },
        and: { says: 'A आणि B.', search: 'आणि दोन्ही and both conjunction' },
        or: { says: 'A किंवा B.', search: 'किंवा एकतर or either disjunction' },
        implies: { says: 'जर A, तर B.', search: 'जर तर म्हणजे implies implication if when' },
        not: { says: 'A खोटे आहे.', search: 'नाही नकार not negation' },
        forAll: {
          says: 'प्रत्येक संख्या i साठी P खरे आहे.',
          search: 'प्रत्येक सर्व सगळे forall for all each any everything element quantifier',
        },
        exists: {
          says: 'अशी एक संख्या i आहे जिच्यासाठी P खरे आहे.',
          search: 'अस्तित्वात काहीतरी एक तरी exists exist some element quantifier',
        },
        trueAndFalse: { says: 'नेहमी खरे. कधीही खरे नाही.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, स्पेकची भाषा',
      search: 'स्पेक वाक्यरचना भाषा spec specs syntax language',
      rows: {
        call: { says: 'स्वल्पविरामाशिवाय x आणि y सह f कॉल करते.', search: 'कॉल फंक्शन आर्ग्युमेंट apply argument function' },
        brackets: { says: 'लांब इनपुट कंसात जातात.' },
        spaces: { says: 'स्पेस महत्त्वाची असते. `a+b` हे एकच नाव आहे.' },
        lambda: { says: 'नावाशिवाय लहान फंक्शन.', search: 'लॅम्ब्डा क्लोजर lambda anonymous closure' },
        cond: { says: 'चाचणी खरी असेल तर a, नाहीतर b.', search: 'जर तर नाहीतर अट if else condition' },
        compare: {
          says: 'पेक्षा लहान, जास्तीत जास्त आणि समान, Bool म्हणून.',
          search: 'तुलना लहान संख्या compare comparison smaller number',
        },
        cons: { says: 'x ने सुरू होणारी यादी.', search: 'सुरुवात पुढे पहिला घटक cons head first tail' },
        append: {
          says: 'दोन याद्या जोडते. `[ x ]` मधील स्पेसकडे लक्ष द्या.',
          search: 'जोडा यादी पुढे जोडा append concat add push join end',
        },
        elim: { says: '`match` सारखे प्रत्येक केस तपासते.', search: 'पॅटर्न केस match cases pattern if' },
        abbrev: {
          says: 'अशी व्याख्या सुरू करते जी करार वापरू शकतात आणि सिद्धता आत पाहू शकतात.',
          search: 'व्याख्या फंक्शन define definition function',
        },
        importInSpecs: { says: 'इम्पोर्ट्स. `.antt` फाइलमध्ये ℕ लाही इम्पोर्ट लागतो.', search: 'इम्पोर्ट import' },
        importInCode: { says: '`.rt` फाइलमधील इम्पोर्ट्स.', search: 'इम्पोर्ट import' },
        importNumbers: { says: 'संख्या आणि त्यांची चिन्हे. इनपुट कुठे जाते ते `◌` दाखवते.', search: 'इम्पोर्ट अधिक import plus' },
        importLength: {
          says: '`std.List` मधून नाही, कारण ती करारात बसत नाही.',
          search: 'इम्पोर्ट लांबी आकार import len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'येथे Rattle सिद्धता मागते',
      searchFirst: 'सिद्ध सिद्धता सिद्ध करणे prove proof proofs proving',
      search: 'ओव्हरफ्लो पॅनिक क्रॅश पूर्णांक संख्या आपोआप ध्येय ध्येये overflow panic crash integer number automatic obligation goal',
      rows: {
        arithmetic: {
          says: 'उत्तर प्रकारात बसते, म्हणजे ओव्हरफ्लो नाही. `-a` साठीही तेच.',
          search:
            'ओव्हरफ्लो अंडरफ्लो खूप मोठे बेरीज अधिक वजा गुणाकार अंकगणित overflow underflow add plus minus subtract multiply arithmetic sum',
        },
        division: {
          says: 'b शून्य नाही, आणि `a / b` चे उत्तर बसते.',
          search: 'भागाकार भाजक बाकी शून्य divide division divisor remainder modulo zero',
        },
        shift: { says: 'n किमान ० आहे आणि a मधील बिट्सच्या संख्येपेक्षा लहान आहे.', search: 'शिफ्ट बिट shift' },
        index: {
          says: 'i यादीच्या आत आहे.',
          search: 'इंडेक्स मर्यादेबाहेर यादी अ‍ॅरे स्लाइस घटक index indexing out of bounds array slice vec element access',
        },
        range: {
          says: 'संपूर्ण श्रेणी आत आहे. मजकुरात ती अक्षराचे दोन तुकडे करत नाही.',
          search: 'श्रेणी स्लाइस भाग मर्यादेबाहेर slice substring out of bounds part',
        },
        cast: { says: 'n नवीन प्रकारात बसते.', search: 'रूपांतरण कास्ट cast convert conversion' },
        floats: {
          says: '`f64` किंवा `f32` असल्यास: उत्तर NaN (“संख्या नाही”) नाही.',
          search: 'दशांश फ्लोट float floats floating decimal',
        },
      },
      notes: {
        mayNotFit:
          'बसणार नसेल तर? कॉल करणाऱ्याकडे `requires` ने मागा, `a.checked_add(b)` ने तपासा, `a.wrapping_add(b)` ने पुन्हा ० पासून सुरू करा, किंवा मोठा प्रकार घ्या. `#![dialect(Rust)]` सह येथे सिद्धता नसते: खूप मोठी बेरीज किंवा चुकीचा इंडेक्स प्रोग्रॅम थांबवतो.',
      },
    },

    tactics: {
      title: 'युक्त्या',
      searchFirst: 'सिद्ध सिद्धता सिद्ध करणे prove proof proofs proving',
      search: 'युक्ती युक्त्या सोडवा आपोआप ध्येय लेमा tactic solve solver automatic auto goal lemma',
      rows: {
        refl: { says: 'सोडवून पाहिल्यावर दोन्ही बाजू समान ठरतात.', search: 'समानता reflexivity' },
        omega: {
          says: 'बेरीज, वजाबाकी आणि तुलना. आधी ही वापरून पहा.',
          search: 'सिद्धता अंकगणित रेषीय संख्या असमानता prove proof arithmetic linear number inequality',
        },
        grind: { says: 'समीकरणे आणि केससह मिसळलेले अंकगणित. पुढे ही वापरा.' },
        grindQf: { says: 'शाखा असलेला कोड. `grind` पेक्षा वेगवान, पण लेमाला त्याचे इनपुट द्या: `grind_qf (lemma x)`.' },
        rewrite: { says: 'समीकरणाची एक बाजू दुसऱ्या बाजूने बदलते.', search: 'बदला पुनर्लेखन rewrite replace substitute' },
        simp: { says: 'काहीही बदलणे थांबेपर्यंत a आणि b ने पुन्हा पुन्हा बदलते.', search: 'सोपे करा simplify rewrite' },
        omegaWithFacts: { says: 'तीच `omega`, जादा तथ्ये म्हणून a आणि b सह.' },
        hole: { says: 'एक पोकळी. तिथे काय कमी आहे ते बिल्ड छापते.', search: 'पोकळी कमी अडकले hole holes missing stuck' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'लूप आणि त्याचा अपरिवर्ती',
      search:
        'लूप अपरिवर्ती पुनरावृत्ती सिद्धता मापन संपते मोजणी loops invariants for while repeat iterate iterator proof prove measure terminate termination counter',
      captions: { specs: 'specs/Lib.antt, इम्पोर्ट्सनंतर', measure: 'संपणे आवश्यक असलेला while लूप' },
      notes: {
        inWords:
          'शब्दांत: आतापर्यंतची मोजणी अधिक उरलेल्या यादीतील मोजणी म्हणजे एकूण मोजणी, आणि `count` कधीही यादीच्या लांबीपेक्षा मोठा होत नाही.',
        names:
          '`spikes` च्या जागी तुमच्या क्रेटचे नाव टाका. `for` लूपला त्याच्या चलाचे नाव मिळते, म्हणजे `x` साठी `loop-x`, आणि `x-iterator` म्हणजे यादीचा उरलेला भाग.',
        measure:
          'हे लूपच्या अपरिवर्तीनंतर त्याच `record { … }` मध्ये जाते. ही कमी होत जाणारी संख्या असते. लूपला त्याच्या अटीतील पहिल्या चलाचे नाव मिळते. या ओळीत `&` फक्त `now.items` असतो, `now.items.now` नाही.',
      },
    },

    'a-type-with-a-rule': {
      title: 'नियम असलेला प्रकार',
      search: 'स्ट्रक्ट प्रकार वर्ग ऑब्जेक्ट फील्ड अपरिवर्ती मॉडेल struct class object enum data field invariant model types',
      notes: {
        rule: 'जो कोणी `Even` बनवतो किंवा बदलतो तो नियम सिद्ध करतो. इतर प्रत्येक जण तो वापरू शकतो. मॉडेल सांगते की करारांना फक्त एक संख्या दिसते.',
      },
    },

    'files-of-a-project': {
      title: 'प्रकल्पाच्या फाइल्स',
      searchFirst: 'कुठे कोठे ठेवावे',
      search:
        'फाइल फोल्डर प्रकल्प इंस्टॉल सेटअप सुरुवात नवीन आवृत्ती अवलंबित्व लायब्ररी क्रेट रचना file folder project install setup start create new configure download version dependency library crate bazel structure',
      rows: {
        main: { says: 'करारांसह प्रोग्रॅम. लायब्ररीसाठी `src/lib.rt` असते.' },
        specs: { says: 'करार वापरत असलेल्या व्याख्या.' },
        proofs: { says: 'सिद्धता.' },
        invariants: { says: 'प्रत्येक लूपमध्ये काय खरे राहते.' },
        build: { says: 'क्रेटचे नाव आणि त्याला काय लागते. लायब्ररी `rattle_library` वापरते.' },
        module: { says: 'Rattle कोठे सापडेल. संपूर्ण प्रकल्पासाठी वरच्या फोल्डरमध्ये एकच.' },
        bazelVersion: { says: 'Bazel ची योग्य आवृत्ती. Rattle च्या फोल्डरमधून कॉपी करा.' },
      },
    },

    commands: {
      title: 'कमांड्स',
      search:
        'कमांड चालवा बिल्ड कंपाइल कंपायलर चाचणी तपासणी टर्मिनल शेल प्रमाणित command run build compile compiler test check terminal shell cargo verify bazel',
      rows: {
        dev: { says: 'काम करताना. अजून उघडी असलेली ध्येये दाखवते.' },
        devOnly: { says: 'फक्त ज्यांची नावे PREFIX ने सुरू होतात अशी फंक्शने.' },
        devTests: { says: 'तुमच्या `#[test]` फंक्शन्सवर झटपट नजर. ही खरी तपासणी नाही.' },
        build: { says: 'खरी तपासणी. `.dev` कमांड्स मोजल्या जात नाहीत.' },
        run: { says: 'खरी तपासणी, आणि मग प्रोग्रॅम चालवते.' },
        test: { says: 'तुमची `#[test]` फंक्शने चालवते. TEST हे BUILD.bazel मधील `rattle_test` नियमाचे नाव आहे.' },
        unproved: {
          says: 'सर्व सिद्धता वगळते, त्यामुळे कोणतीही हमी राहत नाही. याला आणखी पर्याय लागतात, जे Rattle च्या README मध्ये आहेत.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'काम बिघडते तेव्हा',
      search:
        'त्रुटी संदेश अयशस्वी दुरुस्त अडचण समस्या बिघडले चुकीचे मदत अडकले डीबग बग चेतावणी बिल्ड error errors message fail failed fix problem broken wrong help stuck debug bug warning build',
      rows: {
        staysOpen: { says: 'ध्येय सोपे दिसते पण उघडे राहते: `abbrev pub f` लिहा, म्हणजे सिद्धता आत पाहू शकतील.' },
        notAField: { says: 'लूपचे नाव वेगळे आहे. छापलेली ध्येये ते दाखवतात.' },
        mixedNumbers: { says: 'चिन्हासह आणि चिन्हाशिवाय संख्या मिसळल्या आहेत. `<ℤ`, `+ℤ` आणि `pos 5` वापरा.' },
        boolAsType: { says: 'फक्त `b` नाही, तर `b ≡ true` लिहा.' },
        lost: { says: 'प्रकारावर `#[derive(Drop)]` किंवा `T: Drop` जोडा.' },
        unconfined: { says: 'तुम्ही काहीतरी प्रिंट करता. खूण जोडा आणि वचने दुसऱ्या फंक्शनमध्ये ठेवा.' },
        omegaFails: { says: 'एखादे तथ्य कमी आहे, किंवा ते अंकगणितापेक्षा जास्त आहे. छापलेली मूल्ये वाचा किंवा `grind` वापरा.' },
      },
      notes: {
        nameNotFound:
          'नाव सापडत नाही का? बहुतेक वेळा इम्पोर्ट राहिलेला असतो. push नंतर यादीचे ध्येय उघडे राहते का? `default_tactic` च्या ओळीऐवजी या ओळी लिहा:',
      },
    },

    'before-you-call-it-done': {
      title: 'पूर्ण म्हणण्यापूर्वी',
      search:
        'तपासणी सूची पूर्ण तयार पुनरावलोकन कमकुवत चांगले दर्जा checklist check finish ready review done weak quality complete',
      checklist: [
        'प्रत्येक प्रकारच्या उत्तरासाठी एक वचन आहे.',
        'जे बदलते त्याचे वर्णन आहे, आणि जे तसेच राहते त्याचेही.',
        'कोणतेही `requires` अशक्य नाही.',
        'संपणे आवश्यक असल्यास त्यावर `#[total]` आहे.',
        'तुम्ही मुद्दाम कोड बिघडवला तर बिल्ड अयशस्वी होते.',
        '`bazel build` एक्झिट स्टेटस ० ने संपते.',
      ],
    },

    'signs-to-copy': {
      title: 'कॉपी करण्यासाठी चिन्हे',
      search:
        'चिन्ह चिन्हे अक्षर युनिकोड टाइप कीबोर्ड विशेष कॉपी पेस्ट बाण ग्रीक sign symbol character unicode type keyboard special copy paste arrow greek',
      signs: {
        equals: 'बरोबर',
        notEqual: 'असमान',
        atMost: 'कमाल',
        arrow: 'जर, कडे',
        and: 'आणि',
        or: 'किंवा',
        not: 'नाही',
        lambda: 'लॅम्ब्डा',
        cons: 'पुढे',
        mapsTo: 'देते',
        always: 'नेहमी',
        never: 'कधीच नाही',
        nat: 'नैसर्गिक',
        int: 'पूर्णांक',
        input: 'इनपुट',
        instance: 'उदाहरण',
        name: 'नाव',
        level: 'पातळी',
        chain: 'साखळी',
      },
    },
  },

  end: {
    unofficial:
      'ही साइट अनधिकृत आहे. Anthropic ने ती तयार केलेली किंवा तपासलेली नाही. Rattle अगदी नवीन आहे आणि तिच्या कराराची वाक्यरचना अजून बदलत आहे.',
    license: (repository, license) =>
      `मोठे कोडचे उतारे <a href="${repository}">अधिकृत रिपॉझिटरीमधून</a> घेतले आहेत. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'सुरुवातीच्या पानावर जा',
  },

  paper: {
    intro: 'वारंवार पाहाव्या लागणाऱ्या गोष्टी एकाच ठिकाणी.',
    moreFiles: 'प्रकल्पाच्या आणखी फाइल्स',
    howToCopy: 'कोड कॉपी करण्यासाठी वेब पानावरील कॉपी बटणे वापरा.',
    unofficial: 'अनधिकृत: Anthropic ने हा तक्ता तयार केलेला किंवा तपासलेला नाही.',
    madeOn: (date) => `निर्मिती: ${date}. Rattle अगदी नवीन आहे आणि तिच्या कराराची वाक्यरचना अजून बदलत आहे.`,
  },

  script: {
    found: (n) => plural('mr', n, { one: '१ भाग', other: `${n} भाग, सर्वात योग्य आधी` }),
    foundAloud: (n) => plural('mr', n, { one: '१ भागात सापडले.', other: `${n} भागांत सापडले.` }),
    closestAloud: (n) =>
      plural('mr', n, {
        one: 'येथे या सर्व शब्दांशी जुळणारे काहीही नाही. सर्वात जवळचा: १ भाग.',
        other: `येथे या सर्व शब्दांशी जुळणारे काहीही नाही. सर्वात जवळचे: ${n} भाग.`,
      }),
    nothing: (asked) => `“${asked}” बद्दल येथे काहीही नाही. लूप सारखा एकच शब्द वापरून पहा, किंवा यादीतून भाग निवडा.`,
    copied: 'कॉपी झाले',
    selectIt: 'कॉपी करण्यासाठी निवडा',
    copiedSign: (sign) => `${sign} कॉपी झाले`,
    cannotCopy: 'हा ब्राउझर पानाला कॉपी करण्याची परवानगी देत नाही. त्याऐवजी मजकूर निवडा.',
  },

  search: {
    small:
      'मी आम्ही तुम्ही मला माझे माझा माझी तुझे तुमचे कसे कसा कशी काय का कोण कोठे कुठे केव्हा आहे आहेत होते होता होती करा करावे करू शकतो शकता हे ते ती तो हा ही या त्या कृपया',
    soft: '? साठी मध्ये वर च्या चे ची चा ला ने नी जर किंवा आणि सह पासून वापर वापरा लिहा लिहायचे तयार दाखवा सांगा हवे पाहिजे गरज घ्या मिळवा काही गोष्ट गोष्टी माहिती शिका अर्थ काम उदाहरण rattle मार्ग',
    optional: 'नाही',
    failing: {
      lists: [
        [
          'चालत',
          'काम करत',
          'कंपाइल होत',
          'बिल्ड होत',
          'पास होत',
          'बरोबर होत',
          'सुरू होत',
          'पूर्ण होत',
          'सिद्ध होत',
          'बंद होत',
          'उघडत',
          'जुळत',
          'होत',
          'येत',
        ],
        [
          'नाही',
          'नाहीत',
          'नाहीये',
          'नाहीयेत',
          'नव्हते',
          'नव्हता',
          'नव्हती',
          'झाले नाही',
          'केले नाही',
          'शकत नाही',
          'होणार नाही',
          'चालणार नाही',
          'दिसत नाही',
          'मिळत नाही',
        ],
      ],
      means: 'अयशस्वी',
    },
    endings: 'ची चे चा च्या ला ना ने नी वर ून मध्ये साठी',
    stem: 4,
  },
};
