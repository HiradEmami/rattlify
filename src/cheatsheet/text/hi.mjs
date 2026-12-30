// All words of the cheat sheet in Hindi.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle चीट शीट',
  description:
    'Rattle भाषा एक ही जगह: वादे, चिह्न, तर्क, युक्तियाँ, लूप, कमांड, आम त्रुटियाँ और कॉपी करने योग्य संकेत चिह्न। प्रिंट करने के लिए तैयार।',
  languages: 'भाषाएँ',

  top: {
    heading: 'Rattle चीट शीट',
    intro: 'जो आप बार-बार देखते हैं, सब एक ही जगह। काम करते समय इसे खुला रखें, या साथ ले जाएँ।',
    startPage: 'मुख्य पृष्ठ',
    download: 'PDF डाउनलोड',
    posters: 'पोस्टर या माउस पैड',
  },

  bar: {
    find: 'खोजें',
    parts: 'भाग',
    example: 'जैसे: लूप',
    showEverything: 'सब कुछ दिखाएँ',
    closest: 'यहाँ किसी में भी ये सभी शब्द नहीं हैं। सबसे क़रीब यह है:',
  },

  groups: { 'write-it': 'इसे लिखें', 'say-it': 'इसे कहें', 'prove-it': 'इसे साबित करें', 'build-it': 'इसे बनाएँ' },

  lesson: 'पाठ देखें',
  lessonAbout: (part) => `पाठ: ${part}`,
  copy: 'कॉपी करें',

  parts: {
    'one-function-three-files': {
      title: 'एक फ़ंक्शन, तीन फ़ाइलें',
      search:
        'उदाहरण पहला सरल शुरुआती बुनियादी विनिर्देश प्रमाण फ़ाइल फ़ाइलें example examples hello world first simple beginner basic spec specs proof max maximum',
      notes: {
        threeFiles:
          'कोड, आपका वादा, और प्रमाण। यह एक पंक्ति किसी युक्ति को हर लक्ष्य आज़माने देती है। यदि कोई खुला रहे, तो आप उसे हाथ से साबित करते हैं। आधिकारिक उदाहरण `max` के लिए इस पंक्ति के बिना यही करता है।',
      },
    },

    promises: {
      title: 'वादे',
      search:
        'अनुबंध वादा वादे खंड विनिर्देश गारंटी पूर्वशर्त पश्चशर्त शर्त जाँच contract contracts promise clause clauses spec specs specification guarantee precondition postcondition condition check',
      rows: {
        requires: {
          says: 'जो भी फ़ंक्शन कॉल करता है, वह P साबित करता है।',
          search: 'पूर्वशर्त पहले इनपुट तर्क शर्त precondition before input argument condition',
        },
        ensures: {
          says: 'फ़ंक्शन लौटते समय Q सत्य होता है।',
          search: 'पश्चशर्त बाद आउटपुट रिटर्न परिणाम postcondition after output return result',
        },
        ensuresWithName: { says: 'वही, अपने अलग नाम के साथ।' },
        panicsOnlyIf: { says: 'यह केवल तभी पैनिक कर सकता है जब P सत्य हो।', search: 'पैनिक क्रैश panic crash' },
        totalIf: {
          says: 'यदि P सत्य है, तो यह अवश्य समाप्त होगा।',
          search: 'समाप्त अंत रुकना terminate termination halt finish',
        },
        ghost: { says: 'एक मान जिसे केवल अनुबंध देखते हैं। कॉलर इसे चुनता है।', search: 'चर पैरामीटर variable parameter' },
        prove: {
          says: 'बॉडी के भीतर: यहाँ P साबित करें, और नीचे उसका उपयोग करें।',
          search: 'तथ्य दावा चरण assert assertion fact step',
        },
      },
      notes: {
        order:
          '`prove!` को छोड़कर बाकी सभी हस्ताक्षर और बॉडी के बीच किसी भी क्रम में आ सकते हैं। आप कई `requires` और `ensures` रख सकते हैं। यदि कोई खंड एक से अधिक पंक्ति का है, तो वह अपने `{` के नीचे से शुरू होता है।',
      },
    },

    'marks-above-a-function': {
      title: 'फ़ंक्शन के ऊपर चिह्न',
      search: 'चिह्न मार्क विशेषता टैग mark attribute attributes annotation annotations tag',
      rows: {
        noMark: {
          code: '// कोई चिह्न नहीं',
          says: 'पैनिक कर सकता है या हमेशा चल सकता है, पर मेमोरी सुरक्षित है। यह प्रिंट नहीं कर सकता, जब तक क्रेट में `#![dialect(Rust)]` न हो।',
        },
        neverPanics: { says: 'पैनिक नहीं करता।', search: 'पैनिक क्रैश सुरक्षित panic crash safe' },
        total: {
          says: 'पैनिक नहीं करता, और समाप्त होता है।',
          search: 'समाप्त अनंत हमेशा terminate termination halt infinite forever',
        },
        unconfined: {
          says: '`println!` से प्रिंट कर सकता है, फ़ाइलें पढ़ सकता है और बाहर निकल सकता है।',
          search: 'प्रिंट आउटपुट इनपुट फ़ाइल printing output input io hello',
        },
        totalFile: { says: 'मुख्य फ़ाइल के शीर्ष पर: सभी फ़ंक्शन संपूर्ण (total) हैं।' },
        partial: { says: '`#![total]` के अंतर्गत भी इस फ़ंक्शन का संपूर्ण होना आवश्यक नहीं।' },
        deriveDrop: {
          says: 'किसी प्रकार पर: आप इसके मान छोड़ सकते हैं। इसके बिना हर मान का पूरा उपयोग करना होता है।',
          search: 'हटाना मुक्त मेमोरी नष्ट destroy free memory delete unused',
        },
      },
    },

    'names-in-a-contract': {
      title: 'अनुबंध में नाम',
      search: 'नाम चर मान name variable variables value values',
      rows: {
        result: {
          says: 'जो फ़ंक्शन लौटाता है। जोड़े के हिस्से `result.0` और `result.1` हैं।',
          search: 'रिटर्न आउटपुट परिणाम return returns output',
        },
        value: { says: 'मान स्वयं, यदि वह `&` न हो।' },
        now: {
          says: '`&` जिस ओर संकेत करता है।',
          search: 'संदर्भ पॉइंटर उधार reference pointer borrow borrowed dereference',
        },
        old: {
          says: 'कॉल के समय `&mut` जिस ओर संकेत कर रहा था।',
          search: 'पुराना पहले पिछला उधार old before previous first mutable reference borrow',
        },
        new: {
          says: 'उधार समाप्त होने पर वहाँ जो है।',
          search: 'नया बाद बदला उधार after changed mutable reference borrow',
        },
        length: {
          says: 'सूची की लंबाई, कभी `xs.len()` नहीं। `&` के लिए `length xs.now` लिखें।',
          search: 'लंबाई आकार गिनती तत्व सूची len size count many items elements vec vector array slice',
        },
        specs: { says: '`specs/Lib.antt` से आपका अपना `f`।' },
        types: { says: 'आपके कोड में स्थिरांक `LIMIT`।', search: 'स्थिरांक const' },
        quoted: {
          says: 'ऐसा पैरामीटर जिसका नाम AnTT शब्द जैसा है, जैसे data, open या record।',
          search: 'आरक्षित कीवर्ड उद्धरण reserved keyword quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'अनुबंध क्या देखता है',
      search: 'प्रकार टाइप संख्या संख्याएँ पूर्णांक रूपांतरण type types number numbers integer integers kind convert',
      rows: {
        unsigned: {
          says: 'ℕ, 0 से ऊपर की संख्याएँ। सावधान: `3 - 5` का मान 0 है।',
          search: 'प्राकृत धनात्मक घटाव ऋण integer integers unsigned natural minus negative',
        },
        signed: {
          says: 'ℤ, अपने चिह्नों के साथ: `x <ℤ pos 100`, `x +ℤ pos 1`।',
          search: 'पूर्णांक ऋणात्मक घटाव integer integers int signed negative minus',
        },
        bool: { says: 'Bool, जो एक मान है। `result ≡ true` लिखें।', search: 'बूलियन सत्य असत्य boolean true false' },
        list: {
          says: 'एक सूची। `&` के लिए `.now` जोड़ें।',
          search: 'सूची सूचियाँ एरे वेक्टर स्लाइस तत्व array arrays vector slice slices lists element elements',
        },
        string: { says: 'इसके बाइट्स की सूची। `&` के लिए `.now` जोड़ें।', search: 'स्ट्रिंग पाठ अक्षर strings text characters' },
        pair: { says: 'एक जोड़ा, `.0` और `.1` के साथ।', search: 'जोड़ा टपल tuple tuples' },
        box: { says: 'केवल T।', search: 'पॉइंटर हीप pointer heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'तर्क में कहना',
      search: 'तर्क सूत्र कथन गणित logic formula formulas proposition math maths',
      rows: {
        equal: { says: 'ये बराबर हैं।', search: 'बराबर समान same equals equality' },
        notEqual: { says: 'ये बराबर नहीं हैं।', search: 'अलग असमान different unequal inequality' },
        less: {
          says: 'से छोटा। अधिकतम। «कम से कम» के लिए उलट दें: `b ≤ a`।',
          search:
            'छोटा बड़ा अधिक कम तुलना संख्या smaller greater bigger larger more fewer least compare comparison between number numbers',
        },
        and: { says: 'A और B।', search: 'और दोनों संयोजन and both conjunction' },
        or: { says: 'A या B।', search: 'या अथवा वियोजन or either disjunction' },
        implies: { says: 'यदि A, तो B।', search: 'यदि तो जब if implies implication when' },
        not: { says: 'A असत्य है।', search: 'नहीं निषेध not negation' },
        forAll: {
          says: 'हर संख्या i के लिए P सत्य है।',
          search: 'सभी प्रत्येक हर तत्व forall for all each any everything element elements quantifier',
        },
        exists: {
          says: 'ऐसी कोई संख्या i है जिसके लिए P सत्य है।',
          search: 'अस्तित्व कोई कुछ तत्व exists exist some element elements quantifier',
        },
        trueAndFalse: { says: 'हमेशा सत्य। कभी सत्य नहीं।' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, विनिर्देश की भाषा',
      search: 'विनिर्देश स्पेक वाक्यविन्यास भाषा spec specs syntax language',
      rows: {
        call: {
          says: 'बिना कॉमा के x और y के साथ f को कॉल करता है।',
          search: 'कॉल तर्क फ़ंक्शन apply argument arguments function',
        },
        brackets: { says: 'लंबे इनपुट कोष्ठक में रखे जाते हैं।' },
        spaces: { says: 'स्पेस मायने रखते हैं। `a+b` एक ही नाम है।' },
        lambda: { says: 'बिना नाम का छोटा फ़ंक्शन।', search: 'लैम्ब्डा क्लोज़र lambda anonymous closure' },
        cond: { says: 'यदि जाँच सत्य हो तो a, अन्यथा b।', search: 'यदि अन्यथा शर्त if else condition' },
        compare: {
          says: 'Bool के रूप में से छोटा, अधिकतम और बराबर।',
          search: 'तुलना छोटा संख्या compare comparison smaller number numbers',
        },
        cons: { says: 'वह सूची जो x से शुरू होती है।', search: 'सूची पहला सिरा cons head first tail' },
        append: {
          says: 'दो सूचियाँ जोड़ता है। `[ x ]` में स्पेस का ध्यान रखें।',
          search: 'जोड़ना मिलाना अंत append concat concatenate add push join end',
        },
        elim: { says: '`match` की तरह हर स्थिति देखता है।', search: 'स्थिति पैटर्न cases pattern if' },
        abbrev: {
          says: 'ऐसी परिभाषा शुरू करता है जिसे अनुबंध उपयोग कर सकते हैं और प्रमाण देख सकते हैं।',
          search: 'परिभाषा फ़ंक्शन define definition function',
        },
        importInSpecs: { says: 'इम्पोर्ट। `.antt` फ़ाइल में ℕ के लिए भी इसकी ज़रूरत होती है।', search: 'इम्पोर्ट import' },
        importInCode: { says: '`.rt` फ़ाइल में इम्पोर्ट।', search: 'इम्पोर्ट import' },
        importNumbers: { says: 'संख्याएँ और उनके चिह्न। `◌` बताता है कि इनपुट कहाँ आता है।', search: 'इम्पोर्ट जोड़ import plus' },
        importLength: {
          says: '`std.List` से नहीं, क्योंकि वह अनुबंध में फ़िट नहीं होता।',
          search: 'इम्पोर्ट लंबाई आकार import len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'यहाँ Rattle प्रमाण माँगता है',
      searchFirst: 'प्रमाण साबित सिद्ध prove proof proofs proving',
      search:
        'ओवरफ़्लो पैनिक क्रैश पूर्णांक संख्या लक्ष्य दायित्व overflow panic panics crash integer integers number numbers automatic obligation obligations goal goals',
      rows: {
        arithmetic: {
          says: 'परिणाम प्रकार में समाता है, इसलिए ओवरफ़्लो नहीं होता। `-a` के साथ भी यही लागू है।',
          search:
            'ओवरफ़्लो अंडरफ़्लो जोड़ घटाव गुणा अंकगणित overflow underflow too big large add plus minus subtract multiply times arithmetic sum',
        },
        division: {
          says: 'b शून्य नहीं है, और `a / b` का परिणाम समाता है।',
          search: 'भाग विभाजन शेषफल शून्य divide division divisor remainder modulo zero',
        },
        shift: { says: 'n कम से कम 0 है, और a के बिट्स की संख्या से कम है।', search: 'शिफ़्ट shift' },
        index: {
          says: 'i सूची के भीतर है।',
          search: 'इंडेक्स सीमा एरे स्लाइस सूची तत्व index indexing out of bounds array slice vec element access',
        },
        range: {
          says: 'पूरी श्रेणी भीतर है। पाठ में यह किसी अक्षर को बीच से नहीं काटती।',
          search: 'श्रेणी स्लाइस भाग सीमा slice slices substring out of bounds part',
        },
        cast: { says: 'n नए प्रकार में समाता है।', search: 'कास्ट रूपांतरण cast convert conversion' },
        floats: {
          says: 'यदि वे `f64` या `f32` हैं: परिणाम NaN नहीं है, जिसका अर्थ है «संख्या नहीं»।',
          search: 'दशमलव फ़्लोट float floats floating decimal',
        },
      },
      notes: {
        mayNotFit:
          'शायद न समाए? `requires` से कॉलर से माँगें, `a.checked_add(b)` से जाँचें, `a.wrapping_add(b)` से 0 पर लौटें, या बड़ा प्रकार लें। `#![dialect(Rust)]` के साथ यहाँ कोई प्रमाण नहीं होता: बड़ा योग या गलत इंडेक्स प्रोग्राम रोक देता है।',
      },
    },

    tactics: {
      title: 'युक्तियाँ',
      searchFirst: 'प्रमाण साबित सिद्ध prove proof proofs proving',
      search: 'युक्ति युक्तियाँ टैक्टिक हल लक्ष्य प्रमेयिका tactic solve solver automatic auto goal goals lemma',
      rows: {
        refl: { says: 'हल करने के बाद दोनों पक्ष एक समान हैं।', search: 'स्वतःसमानता reflexivity' },
        omega: {
          says: 'जोड़, घटाव और तुलनाएँ। पहले इसे आज़माएँ।',
          search: 'प्रमाण अंकगणित संख्या असमानता prove proof arithmetic linear number numbers inequality',
        },
        grind: { says: 'समीकरणों और स्थितियों के साथ मिला अंकगणित। आगे इसे आज़माएँ।' },
        grindQf: { says: 'शाखाओं वाला कोड। यह `grind` से तेज़ है, पर प्रमेयिका को उसके इनपुट दें: `grind_qf (lemma x)`।' },
        rewrite: {
          says: 'समीकरण के एक पक्ष को दूसरे पक्ष से बदलता है।',
          search: 'पुनर्लेखन बदलना प्रतिस्थापन rewrite replace substitute',
        },
        simp: {
          says: 'a और b से बार-बार प्रतिस्थापित करता है, जब तक कुछ बदलना बंद न हो।',
          search: 'सरल करना simplify rewrite',
        },
        omegaWithFacts: { says: 'वही `omega`, अतिरिक्त तथ्यों a और b के साथ।' },
        hole: {
          says: 'एक रिक्त स्थान। बिल्ड प्रिंट करता है कि वहाँ क्या छूटा है।',
          search: 'रिक्त स्थान होल छूटा अटका hole holes missing stuck',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'लूप और उसका अपरिवर्ती',
      search:
        'लूप अपरिवर्ती माप समाप्ति गिनती प्रमाण loops invariants for while repeat iterate iteration iterator proof prove proving measure terminate terminates termination end ends counter counting',
      captions: { specs: 'specs/Lib.antt, इसके इम्पोर्ट के बाद', measure: 'ऐसा while लूप जिसे समाप्त होना है' },
      notes: {
        inWords: 'शब्दों में: अब तक की गिनती, जमा शेष सूची की गिनती, पूरी गिनती है, और `count` कभी सूची की लंबाई से बड़ा नहीं होता।',
        names:
          '`spikes` की जगह अपने क्रेट का नाम रखें। `for` लूप का नाम उसके चर से बनता है, इसलिए `x` से `loop-x` मिलता है, और `x-iterator` सूची का बचा हिस्सा है।',
        measure:
          'यह लूप के अपरिवर्ती के बाद उसी `record { … }` में जाता है। यह एक ऐसी संख्या है जो घटती है। लूप का नाम उसकी शर्त के पहले चर से बनता है। इस पंक्ति में `&` केवल `now.items` है, `now.items.now` नहीं।',
      },
    },

    'a-type-with-a-rule': {
      title: 'नियम वाला प्रकार',
      search:
        'स्ट्रक्ट क्लास ऑब्जेक्ट इनम डेटा फ़ील्ड अपरिवर्ती मॉडल प्रकार struct structs class object enum data field fields invariant invariants model own types',
      notes: {
        rule: 'जो भी `Even` बनाता या बदलता है, वह नियम साबित करता है। बाकी सभी इसका उपयोग कर सकते हैं। मॉडल बताता है कि अनुबंध केवल एक संख्या देखते हैं।',
      },
    },

    'files-of-a-project': {
      title: 'प्रोजेक्ट की फ़ाइलें',
      searchFirst: 'कहाँ रखें where put',
      search:
        'फ़ाइल फ़ोल्डर प्रोजेक्ट इंस्टॉल सेटअप शुरू नया निर्भरता लाइब्रेरी क्रेट संरचना file folder folders project projects install installing installation setup set up start started begin create new configure download version dependency dependencies library crate bazel structure',
      rows: {
        main: { says: 'प्रोग्राम, इसके अनुबंधों के साथ। लाइब्रेरी में `src/lib.rt` होती है।' },
        specs: { says: 'वे परिभाषाएँ जिनका अनुबंध उपयोग करते हैं।' },
        proofs: { says: 'प्रमाण।' },
        invariants: { says: 'हर लूप में क्या सत्य रहता है।' },
        build: { says: 'क्रेट का नाम, और उसे क्या चाहिए। लाइब्रेरी `rattle_library` का उपयोग करती है।' },
        module: { says: 'Rattle कहाँ मिलेगा। पूरे प्रोजेक्ट के लिए एक, शीर्ष फ़ोल्डर में।' },
        bazelVersion: { says: 'Bazel का सही संस्करण। इसे Rattle के फ़ोल्डर से कॉपी करें।' },
      },
    },

    commands: {
      title: 'कमांड',
      search:
        'कमांड चलाना बिल्ड कंपाइल कंपाइलर परीक्षण जाँच टर्मिनल सत्यापित command run running build compile compiling compiler test tests testing check checking terminal shell cargo verify bazel',
      rows: {
        dev: { says: 'काम करते समय। यह वे लक्ष्य दिखाता है जो अभी खुले हैं।' },
        devOnly: { says: 'केवल वे फ़ंक्शन जिनके नाम PREFIX से शुरू होते हैं।' },
        devTests: { says: 'आपके `#[test]` फ़ंक्शनों पर एक त्वरित नज़र। यह असली जाँच नहीं है।' },
        build: { says: 'असली जाँच। `.dev` कमांड नहीं गिने जाते।' },
        run: { says: 'असली जाँच, और फिर यह प्रोग्राम चलाता है।' },
        test: { says: 'आपके `#[test]` फ़ंक्शन चलाता है। TEST, BUILD.bazel में `rattle_test` नियम का नाम है।' },
        unproved: {
          says: 'सभी प्रमाण छोड़ देता है, इसलिए कोई गारंटी नहीं रहती। इसके लिए और विकल्प चाहिए, जो Rattle के README में हैं।',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'जब काम न बने',
      search:
        'त्रुटि संदेश विफल सुधार समस्या टूटा गलत मदद अटका बग चेतावनी बिल्ड error errors message messages fail fails failed failing fix fixing problem problems broken wrong help stuck debug debugging bug warning build',
      rows: {
        staysOpen: { says: 'लक्ष्य आसान लगता है पर खुला रहता है: `abbrev pub f` लिखें, ताकि प्रमाण भीतर देख सकें।' },
        notAField: { says: 'लूप का नाम कुछ और है। प्रिंट हुए लक्ष्य उसे दिखाते हैं।' },
        mixedNumbers: { says: 'चिह्नित और अचिह्नित संख्याएँ मिल गई हैं। `<ℤ`, `+ℤ` और `pos 5` का उपयोग करें।' },
        boolAsType: { says: 'केवल `b` नहीं, `b ≡ true` लिखें।' },
        lost: { says: 'प्रकार में `#[derive(Drop)]` जोड़ें, या `T: Drop`।' },
        unconfined: { says: 'आप कुछ प्रिंट कर रहे हैं। चिह्न जोड़ें, और वादे दूसरे फ़ंक्शन में रखें।' },
        omegaFails: { says: 'कोई तथ्य छूटा है, या यह केवल अंकगणित से अधिक है। प्रिंट हुए मान पढ़ें, या `grind` आज़माएँ।' },
      },
      notes: {
        nameNotFound:
          'नाम नहीं मिल रहा? अधिकतर इम्पोर्ट छूटा होता है। पुश के बाद सूची का लक्ष्य खुला रहता है? `default_tactic` वाली पंक्ति की जगह ये पंक्तियाँ लिखें:',
      },
    },

    'before-you-call-it-done': {
      title: 'काम पूरा मानने से पहले',
      search:
        'जाँचसूची पूरा तैयार समीक्षा कमज़ोर गुणवत्ता checklist check finish finished ready review done weak good quality complete',
      checklist: [
        'हर प्रकार के परिणाम के लिए एक वादा है।',
        'जो कुछ बदलता है वह बताया गया है, और जो वैसा ही रहता है वह भी।',
        'कोई भी `requires` असंभव नहीं है।',
        'यदि इसे समाप्त होना है, तो इस पर `#[total]` है।',
        'यदि आप जानबूझकर कोड बिगाड़ें, तो बिल्ड विफल होता है।',
        '`bazel build` एग्ज़िट स्थिति 0 के साथ समाप्त होता है।',
      ],
    },

    'signs-to-copy': {
      title: 'कॉपी करने योग्य चिह्न',
      search:
        'चिह्न प्रतीक अक्षर यूनिकोड टाइप कीबोर्ड विशेष कॉपी पेस्ट तीर ग्रीक sign symbol symbols character characters unicode type typing keyboard special copy paste arrow greek',
      signs: {
        equals: 'बराबर',
        notEqual: 'असमान',
        atMost: 'अधिकतम',
        arrow: 'यदि, तक',
        and: 'और',
        or: 'या',
        not: 'नहीं',
        lambda: 'लैम्ब्डा',
        cons: 'आगे',
        mapsTo: 'देता है',
        always: 'हमेशा',
        never: 'कभी नहीं',
        nat: 'प्राकृत',
        int: 'पूर्णांक',
        input: 'इनपुट',
        instance: 'उदाहरण',
        name: 'नाम',
        level: 'स्तर',
        chain: 'शृंखला',
      },
    },
  },

  end: {
    unofficial:
      'यह साइट अनौपचारिक है। Anthropic ने इसे न बनाया है और न जाँचा है। Rattle बिल्कुल नई है, और इसका अनुबंध वाक्यविन्यास अभी बदल रहा है।',
    license: (repository, license) =>
      `कोड के लंबे अंश <a href="${repository}">आधिकारिक रिपॉज़िटरी</a> से हैं। Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>।`,
    startPage: 'मुख्य पृष्ठ पर जाएँ',
  },

  paper: {
    intro: 'जो आप बार-बार देखते हैं, सब एक ही जगह।',
    moreFiles: 'प्रोजेक्ट की और फ़ाइलें',
    howToCopy: 'कोड कॉपी करने के लिए वेब पेज के «कॉपी करें» बटन इस्तेमाल करें।',
    unofficial: 'अनौपचारिक: Anthropic ने यह शीट न बनाई है और न जाँची है।',
    madeOn: (date) => `${date} को तैयार। Rattle बिल्कुल नई है, और इसका अनुबंध वाक्यविन्यास अभी बदल रहा है।`,
  },

  script: {
    found: (n) =>
      plural('hi', n, { one: n === 1 ? '1 भाग' : `${n} भाग, सबसे प्रासंगिक पहले`, other: `${n} भाग, सबसे प्रासंगिक पहले` }),
    foundAloud: (n) =>
      plural('hi', n, { one: n === 1 ? '1 भाग में मिला।' : `${n} भागों में मिला।`, other: `${n} भागों में मिला।` }),
    closestAloud: (n) =>
      plural('hi', n, {
        one:
          n === 1
            ? 'यहाँ किसी में भी ये सभी शब्द नहीं हैं। सबसे क़रीब यह है: 1 भाग।'
            : `यहाँ किसी में भी ये सभी शब्द नहीं हैं। सबसे क़रीब ये हैं: ${n} भाग।`,
        other: `यहाँ किसी में भी ये सभी शब्द नहीं हैं। सबसे क़रीब ये हैं: ${n} भाग।`,
      }),
    nothing: (asked) => `«${asked}» के बारे में यहाँ कुछ नहीं मिला। एक शब्द आज़माएँ, जैसे लूप, या सूची से कोई भाग चुनें।`,
    copied: 'कॉपी हुआ',
    selectIt: 'कॉपी करने के लिए चुनें',
    copiedSign: (sign) => `${sign} कॉपी हुआ`,
    cannotCopy: 'यह ब्राउज़र पेज को कॉपी करने की अनुमति नहीं देता। इसके बजाय पाठ चुनें।',
  },

  search: {
    small:
      'है हैं था थे थी हूँ हो का के की को में पर से ने यह वह ये वे मैं मेरा मेरी हम हमारा आप आपका तुम तुम्हारा कैसे क्या क्यों कौन कब कहाँ कृपया a an the is are am to of on at how do does what which who why can could should would',
    soft: '? लिए और या साथ तक करना करें लिखना लिखें बताना बताएँ दिखाना दिखाएँ चाहिए मिलना जानना सीखना मतलब काम उदाहरण तरीका rattle in if or and with from use make write say show need want get know learn mean work about example way',
    optional: 'नहीं not',
    failing: {
      lists: [
        [
          'काम नहीं',
          'कंपाइल नहीं',
          'बिल्ड नहीं',
          'चल नहीं',
          'बन नहीं',
          'पास नहीं',
          'नहीं',
          'do not',
          'does not',
          'is not',
          "don't",
          "doesn't",
          "can't",
          'not',
        ],
        [
          'करता',
          'कर रहा',
          'होता',
          'हो रहा',
          'चलता',
          'चल रहा',
          'बनता',
          'बन रहा',
          'work',
          'working',
          'compile',
          'build',
          'pass',
          'run',
        ],
      ],
      means: 'fail',
    },
    endings: 'याँ ओं एँ ों े ी s es d ed r er ing ment ion ation e ly',
    stem: 3,
  },
};
