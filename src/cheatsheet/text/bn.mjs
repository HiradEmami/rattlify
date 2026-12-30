// চিট শিটের সব লেখা। `কোড` ব্যাকটিকের ভেতরের অংশ, ফাইলের নাম, Rattle, AnTT ও ≡-এর মতো চিহ্ন অপরিবর্তিত থাকে।
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle চিট শিট',
  description:
    'এক জায়গায় Rattle ভাষা: প্রতিশ্রুতি, চিহ্ন, যুক্তি, কৌশল, লুপ, কমান্ড, সাধারণ ত্রুটি এবং কপি করার চিহ্ন। প্রিন্ট করার উপযোগী।',
  languages: 'ভাষাসমূহ',

  top: {
    heading: 'Rattle চিট শিট',
    intro: 'যা বারবার দেখে নিতে হয়, সব এক জায়গায়। কাজের সময় খোলা রাখুন, অথবা সঙ্গে নিন।',
    startPage: 'মূল পাতা',
    download: 'PDF ডাউনলোড',
    posters: 'পোস্টার বা মাউস প্যাড',
  },

  bar: {
    find: 'খুঁজুন',
    parts: 'অংশ',
    example: 'যেমন: লুপ',
    showEverything: 'সব দেখান',
    closest: 'এখানে সবগুলো শব্দ একসঙ্গে নেই। সবচেয়ে কাছাকাছি যা আছে:',
  },

  groups: { 'write-it': 'লিখুন', 'say-it': 'বলুন', 'prove-it': 'প্রমাণ করুন', 'build-it': 'তৈরি করুন' },

  lesson: 'পাঠ দেখুন',
  lessonAbout: (part) => `পাঠ: ${part}`,
  copy: 'কপি',

  parts: {
    'one-function-three-files': {
      title: 'একটি ফাংশন, তিনটি ফাইল',
      search:
        'উদাহরণ উদাহরণসমূহ হ্যালো ওয়ার্ল্ড প্রথম সহজ নতুন শুরু একসঙ্গে স্পেক প্রমাণ max example examples hello world first simple beginner basic spec proof maximum',
      notes: {
        threeFiles:
          'কোড, আপনার প্রতিশ্রুতি এবং প্রমাণ। এই একটি লাইন প্রতিটি লক্ষ্যে একটি কৌশল চালিয়ে দেখে। কোনোটি খোলা থাকলে হাতে প্রমাণ করতে হয়। অফিশিয়াল উদাহরণে `max`-এর জন্য এই লাইন ছাড়াই তা করা হয়েছে।',
      },
    },

    promises: {
      title: 'প্রতিশ্রুতি',
      search:
        'চুক্তি প্রতিশ্রুতি ধারা স্পেক স্পেসিফিকেশন গ্যারান্টি পূর্বশর্ত উত্তরশর্ত শর্ত যাচাই contract contracts promise clause clauses spec specification guarantee precondition postcondition condition check',
      rows: {
        requires: {
          says: 'যিনি ফাংশনটি কল করবেন, তিনি P প্রমাণ করবেন।',
          search: 'পূর্বশর্ত আগে ইনপুট আর্গুমেন্ট শর্ত precondition before input argument condition',
        },
        ensures: {
          says: 'ফাংশন রিটার্ন করলে Q সত্য হয়।',
          search: 'উত্তরশর্ত পরে আউটপুট রিটার্ন ফলাফল postcondition after output return result',
        },
        ensuresWithName: { says: 'একই জিনিস, নিজের একটি নামসহ।' },
        panicsOnlyIf: { says: 'শুধু P সত্য হলেই এটি প্যানিক করতে পারে।', search: 'প্যানিক ক্র্যাশ panic crash' },
        totalIf: {
          says: 'P সত্য হলে এটি নিশ্চিতভাবে শেষ হয়।',
          search: 'সমাপ্তি শেষ থামা terminate termination halt finish',
        },
        ghost: {
          says: 'এমন একটি মান যা শুধু চুক্তিই দেখে। কলার এটি বেছে নেয়।',
          search: 'ভ্যারিয়েবল প্যারামিটার variable parameter',
        },
        prove: {
          says: 'বডির ভেতরে: এখানে P প্রমাণ করুন, এবং নিচে তা ব্যবহার করুন।',
          search: 'অ্যাসার্ট তথ্য ধাপ assert assertion fact step',
        },
      },
      notes: {
        order:
          '`prove!` ছাড়া বাকি সবগুলো সিগনেচার ও বডির মাঝখানে যেকোনো ক্রমে বসে। একাধিক `requires` ও `ensures` থাকতে পারে। কোনো ধারা এক লাইনের বেশি হলে তা `{`-এর নিচে শুরু হয়।',
      },
    },

    'marks-above-a-function': {
      title: 'ফাংশনের ওপরের চিহ্ন',
      search: 'চিহ্ন অ্যাট্রিবিউট অ্যানোটেশন ট্যাগ mark attribute attributes annotation annotations tag',
      rows: {
        noMark: {
          code: '// কোনো চিহ্ন নেই',
          says: 'প্যানিক করতে বা অসীমভাবে চলতে পারে, তবে মেমরি নিরাপদ। ক্রেটে `#![dialect(Rust)]` না থাকলে প্রিন্ট করতে পারে না।',
        },
        neverPanics: { says: 'প্যানিক করে না।', search: 'প্যানিক ক্র্যাশ নিরাপদ panic crash safe' },
        total: {
          says: 'প্যানিক করে না, এবং শেষ হয়।',
          search: 'সমাপ্তি শেষ অসীম চিরকাল terminate termination halt infinite forever',
        },
        unconfined: {
          says: '`println!` দিয়ে প্রিন্ট করতে, ফাইল পড়তে ও প্রোগ্রাম শেষ করতে পারে।',
          search: 'প্রিন্ট আউটপুট ইনপুট ফাইল হ্যালো printing output input io hello',
        },
        totalFile: { says: 'মূল ফাইলের শীর্ষে: সব ফাংশনই টোটাল।' },
        partial: { says: '`#![total]` থাকলেও এই ফাংশনটি টোটাল হতে হবে না।' },
        deriveDrop: {
          says: 'কোনো টাইপের ওপর: এর মান ফেলে দেওয়া যাবে। এটি না থাকলে প্রতিটি মান ব্যবহার করে শেষ করতে হবে।',
          search: 'মুছা ফ্রি মেমরি অব্যবহৃত destroy free memory delete unused',
        },
      },
    },

    'names-in-a-contract': {
      title: 'চুক্তিতে ব্যবহৃত নাম',
      search: 'নাম ভ্যারিয়েবল মান name variable variables value values',
      rows: {
        result: {
          says: 'ফাংশন যা ফেরত দেয়। জোড়ার অংশগুলো হলো `result.0` ও `result.1`।',
          search: 'রিটার্ন আউটপুট ফলাফল return returns output',
        },
        value: { says: '`&` না হলে সরাসরি মানটিই।' },
        now: {
          says: '`&` যেদিকে নির্দেশ করে।',
          search: 'রেফারেন্স পয়েন্টার ধার ডিরেফারেন্স reference pointer borrow borrowed dereference',
        },
        old: {
          says: 'কলের সময় `&mut` যেদিকে নির্দেশ করছিল।',
          search: 'পুরোনো আগে পূর্ববর্তী পরিবর্তনশীল রেফারেন্স ধার old before previous first mutable reference borrow',
        },
        new: {
          says: 'ধার শেষ হলে সেখানে যা থাকে।',
          search: 'পরে পরিবর্তিত পরিবর্তনশীল রেফারেন্স ধার after changed mutable reference borrow',
        },
        length: {
          says: 'তালিকার দৈর্ঘ্য, কখনোই `xs.len()` নয়। `&`-এর জন্য লিখুন `length xs.now`।',
          search: 'দৈর্ঘ্য আকার গণনা উপাদান ভেক্টর অ্যারে স্লাইস len size count many items elements vec vector array slice',
        },
        specs: { says: '`specs/Lib.antt` থেকে আপনার নিজের `f`।' },
        types: { says: 'আপনার কোডের ধ্রুবক `LIMIT`।', search: 'ধ্রুবক const' },
        quoted: {
          says: 'এমন প্যারামিটার যার নাম AnTT-এর শব্দের মতো, যেমন data, open বা record।',
          search: 'সংরক্ষিত কিওয়ার্ড উদ্ধৃতি reserved keyword quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'চুক্তি যা দেখে',
      search: 'টাইপ সংখ্যা পূর্ণসংখ্যা ধরন রূপান্তর type types number numbers integer integers kind convert',
      rows: {
        unsigned: {
          says: 'ℕ, ০ থেকে ওপরের সংখ্যা। সাবধান: `3 - 5` হলো ০।',
          search: 'পূর্ণসংখ্যা স্বাভাবিক বিয়োগ ঋণাত্মক integer integers unsigned natural minus negative',
        },
        signed: {
          says: 'ℤ, নিজস্ব চিহ্নসহ: `x <ℤ pos 100`, `x +ℤ pos 1`।',
          search: 'পূর্ণসংখ্যা সাইনড ঋণাত্মক বিয়োগ integer integers int signed negative minus',
        },
        bool: { says: 'Bool, যা একটি মান। লিখুন `result ≡ true`।', search: 'বুলিয়ান সত্য মিথ্যা boolean true false' },
        list: {
          says: 'একটি তালিকা। `&`-এর জন্য `.now` যোগ করুন।',
          search: 'তালিকা অ্যারে ভেক্টর স্লাইস উপাদান array arrays vector slice slices lists element elements',
        },
        string: {
          says: 'এর বাইটগুলোর তালিকা। `&`-এর জন্য `.now` যোগ করুন।',
          search: 'স্ট্রিং লেখা অক্ষর strings text characters',
        },
        pair: { says: 'একটি জোড়া, `.0` ও `.1` সহ।', search: 'জোড়া টাপল tuple tuples' },
        box: { says: 'শুধু T।', search: 'পয়েন্টার হিপ pointer heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'যুক্তির ভাষায় বলা',
      search: 'যুক্তি সূত্র প্রস্তাব গণিত logic formula formulas proposition math maths',
      rows: {
        equal: { says: 'তারা সমান।', search: 'সমান একই সমতা same equals equality' },
        notEqual: { says: 'তারা সমান নয়।', search: 'ভিন্ন অসমান অসমতা different unequal inequality' },
        less: {
          says: 'চেয়ে ছোট। সর্বোচ্চ। “কমপক্ষে” বোঝাতে উল্টে দিন: `b ≤ a`।',
          search:
            'ছোট বড় বেশি কম অন্তত তুলনা সংখ্যা smaller greater bigger larger more fewer least compare comparison between number numbers',
        },
        and: { says: 'A এবং B।', search: 'এবং উভয় সংযোজন and both conjunction' },
        or: { says: 'A অথবা B।', search: 'অথবা বা যেকোনো একটি or either disjunction' },
        implies: { says: 'যদি A হয়, তবে B।', search: 'যদি তবে যখন if implies implication when' },
        not: { says: 'A মিথ্যা।', search: 'না নয় নেতিবাচক not negation' },
        forAll: {
          says: 'প্রতিটি সংখ্যা i-এর জন্য P সত্য।',
          search:
            'সকল প্রতিটি যেকোনো উপাদান কোয়ান্টিফায়ার forall for all each any everything element elements quantifier',
        },
        exists: {
          says: 'এমন একটি সংখ্যা i আছে যার জন্য P সত্য।',
          search: 'বিদ্যমান আছে কিছু উপাদান কোয়ান্টিফায়ার exists exist some element elements quantifier',
        },
        trueAndFalse: { says: 'সবসময় সত্য। কখনো সত্য নয়।' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, স্পেকের ভাষা',
      search: 'স্পেক সিনট্যাক্স ভাষা spec specs syntax language',
      rows: {
        call: { says: 'কমা ছাড়াই x ও y দিয়ে f কল করে।', search: 'কল আর্গুমেন্ট ফাংশন apply argument arguments function' },
        brackets: { says: 'বড় ইনপুট বন্ধনীর ভেতরে যায়।' },
        spaces: { says: 'স্পেস গুরুত্বপূর্ণ। `a+b` একটি একক নাম।' },
        lambda: { says: 'নামহীন একটি ছোট ফাংশন।', search: 'ল্যাম্বডা ক্লোজার lambda anonymous closure' },
        cond: { says: 'পরীক্ষা সত্য হলে a, নইলে b।', search: 'যদি নইলে শর্ত if else condition' },
        compare: {
          says: 'ছোট, সর্বোচ্চ এবং সমান—Bool হিসেবে।',
          search: 'তুলনা ছোট সংখ্যা compare comparison smaller number numbers',
        },
        cons: { says: 'এমন একটি তালিকা যা x দিয়ে শুরু হয়।', search: 'শুরু প্রথম লেজ cons head first tail' },
        append: {
          says: 'দুটি তালিকা জোড়া দেয়। `[ x ]`-এর স্পেস খেয়াল রাখুন।',
          search: 'জোড়া যোগ শেষে যুক্ত append concat concatenate add push join end',
        },
        elim: { says: 'প্রতিটি ক্ষেত্র দেখে, `match`-এর মতো।', search: 'ক্ষেত্র প্যাটার্ন যদি cases pattern if' },
        abbrev: {
          says: 'এমন একটি সংজ্ঞা শুরু করে যা চুক্তি ব্যবহার করতে পারে এবং প্রমাণ ভেতরে দেখতে পারে।',
          search: 'সংজ্ঞা ফাংশন define definition function',
        },
        importInSpecs: { says: 'ইমপোর্ট। `.antt` ফাইলে ℕ-এর জন্যও এটি লাগে।', search: 'ইমপোর্ট import' },
        importInCode: { says: '`.rt` ফাইলে ইমপোর্ট।', search: 'ইমপোর্ট import' },
        importNumbers: { says: 'সংখ্যা ও তাদের চিহ্ন। `◌` দেখায় ইনপুট কোথায় বসে।', search: 'ইমপোর্ট যোগ import plus' },
        importLength: {
          says: '`std.List` থেকে নয়, কারণ সেটি চুক্তির সঙ্গে খাপ খায় না।',
          search: 'ইমপোর্ট দৈর্ঘ্য আকার import len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'এখানে Rattle প্রমাণ চায়',
      searchFirst: 'প্রমাণ প্রমাণিত prove proof proofs proving',
      search:
        'ওভারফ্লো প্যানিক ক্র্যাশ পূর্ণসংখ্যা সংখ্যা স্বয়ংক্রিয় বাধ্যবাধকতা লক্ষ্য overflow panic panics crash integer integers number numbers automatic obligation obligations goal goals',
      rows: {
        arithmetic: {
          says: 'ফলাফল টাইপের ভেতর আঁটে, তাই ওভারফ্লো হয় না। `-a`-এর ক্ষেত্রেও তাই।',
          search:
            'ওভারফ্লো আন্ডারফ্লো খুব বড় যোগ বিয়োগ গুণ পাটিগণিত overflow underflow too big large add plus minus subtract multiply times arithmetic sum',
        },
        division: {
          says: 'b শূন্য নয়, এবং `a / b`-এর ফলাফল আঁটে।',
          search: 'ভাগ ভাজক ভাগশেষ শূন্য divide division divisor remainder modulo zero',
        },
        shift: { says: 'n কমপক্ষে ০, এবং a-এর বিট সংখ্যার চেয়ে কম।', search: 'শিফট shift' },
        index: {
          says: 'i তালিকার ভেতরে আছে।',
          search:
            'ইনডেক্স সীমার বাইরে অ্যারে স্লাইস ভেক্টর উপাদান index indexing out of bounds array slice vec element access',
        },
        range: {
          says: 'পুরো সীমাটি ভেতরে আছে। লেখায় এটি কোনো অক্ষরকে মাঝখান থেকে কাটে না।',
          search: 'স্লাইস সাবস্ট্রিং সীমার বাইরে অংশ slice slices substring out of bounds part',
        },
        cast: { says: 'n নতুন টাইপে আঁটে।', search: 'কাস্ট রূপান্তর cast convert conversion' },
        floats: {
          says: 'যদি এগুলো `f64` বা `f32` হয়: ফলাফল NaN (সংখ্যা নয়) নয়।',
          search: 'ফ্লোট দশমিক float floats floating decimal',
        },
      },
      notes: {
        mayNotFit:
          'না-ও আঁটতে পারে? `requires` দিয়ে কলারের কাছে চান, `a.checked_add(b)` দিয়ে পরীক্ষা করুন, `a.wrapping_add(b)` দিয়ে ০ থেকে ঘুরিয়ে শুরু করুন, অথবা বড় টাইপ নিন। `#![dialect(Rust)]`-এ এখানে কোনো প্রমাণ নেই: যোগফল খুব বড় হলে বা ভুল ইনডেক্স দিলে প্রোগ্রাম থেমে যায়।',
      },
    },

    tactics: {
      title: 'কৌশলসমূহ',
      searchFirst: 'প্রমাণ প্রমাণিত prove proof proofs proving',
      search: 'কৌশল ট্যাকটিক সমাধান স্বয়ংক্রিয় লক্ষ্য লেমা tactic solve solver automatic auto goal goals lemma',
      rows: {
        refl: { says: 'হিসাব করার পর দুই পাশ একই।', search: 'প্রতিফলন reflexivity' },
        omega: {
          says: 'যোগ, বিয়োগ ও তুলনা। আগে এটি চেষ্টা করুন।',
          search: 'প্রমাণ পাটিগণিত সংখ্যা অসমতা prove proof arithmetic linear number numbers inequality',
        },
        grind: { says: 'সমীকরণ ও ক্ষেত্রের সঙ্গে মিশ্রিত পাটিগণিত। এরপর এটি চেষ্টা করুন।' },
        grindQf: { says: 'শাখাসহ কোড। এটি `grind`-এর চেয়ে দ্রুত, তবে লেমাকে তার ইনপুট দিন: `grind_qf (lemma x)`।' },
        rewrite: {
          says: 'একটি সমীকরণের এক পাশকে অন্য পাশ দিয়ে প্রতিস্থাপন করে।',
          search: 'পুনর্লিখন প্রতিস্থাপন rewrite replace substitute',
        },
        simp: {
          says: 'কিছু আর না বদলানো পর্যন্ত বারবার a ও b দিয়ে প্রতিস্থাপন করে।',
          search: 'সরলীকরণ পুনর্লিখন simplify rewrite',
        },
        omegaWithFacts: { says: 'একই `omega`, অতিরিক্ত তথ্য হিসেবে a ও b সহ।' },
        hole: {
          says: 'একটি শূন্যস্থান। সেখানে কী বাকি আছে বিল্ড তা প্রিন্ট করে।',
          search: 'শূন্যস্থান ফাঁকা বাকি আটকে hole holes missing stuck',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'একটি লুপ ও তার অপরিবর্তনীয়',
      search:
        'লুপ অপরিবর্তনীয় ইনভ্যারিয়েন্ট পুনরাবৃত্তি ইটারেটর প্রমাণ পরিমাপ মেজার সমাপ্তি শেষ গণনা loops invariants for while repeat iterate iteration iterator proof prove proving measure terminate terminates termination end ends counter counting',
      captions: { specs: 'specs/Lib.antt, এর ইমপোর্টগুলোর পরে', measure: 'একটি while লুপ যা শেষ হতে হবে' },
      notes: {
        inWords:
          'কথায় বললে: এখন পর্যন্ত গণনা, যোগ তালিকার বাকি অংশের গণনা, সমান পুরো গণনা; আর `count` কখনো তালিকার দৈর্ঘ্যের চেয়ে বড় হয় না।',
        names:
          '`spikes`-এর জায়গায় আপনার ক্রেটের নাম বসান। একটি `for` লুপের নাম হয় এর ভ্যারিয়েবল অনুসারে, তাই `x` থেকে হয় `loop-x`, আর `x-iterator` হলো তালিকার বাকি অংশ।',
        measure:
          'এটি একই `record { … }`-এর ভেতরে লুপের অপরিবর্তনীয়ের পরে বসে। এটি এমন একটি সংখ্যা যা কমতে থাকে। লুপের নাম হয় এর শর্তের প্রথম ভ্যারিয়েবল অনুসারে। এই লাইনে `&` শুধু `now.items`, `now.items.now` নয়।',
      },
    },

    'a-type-with-a-rule': {
      title: 'নিয়মসহ একটি টাইপ',
      search:
        'স্ট্রাক্ট ক্লাস অবজেক্ট এনাম ডেটা ফিল্ড অপরিবর্তনীয় মডেল নিজস্ব টাইপ struct structs class object enum data field fields invariant invariants model own types',
      notes: {
        rule: 'যিনি `Even` তৈরি বা পরিবর্তন করেন, তিনি নিয়মটি প্রমাণ করেন। অন্য সবাই এটি ব্যবহার করতে পারে। মডেল বলে যে চুক্তিগুলো শুধু একটি সংখ্যাই দেখে।',
      },
    },

    'files-of-a-project': {
      title: 'একটি প্রকল্পের ফাইলসমূহ',
      searchFirst: 'কোথায় রাখব where put',
      search:
        'ফাইল ফোল্ডার প্রকল্প ইনস্টল সেটআপ শুরু নতুন কনফিগার ডাউনলোড সংস্করণ ডিপেন্ডেন্সি লাইব্রেরি ক্রেট কাঠামো file folder folders project projects install installing installation setup set up start started begin create new configure download version dependency dependencies library crate bazel structure',
      rows: {
        main: { says: 'চুক্তিসহ প্রোগ্রাম। লাইব্রেরিতে থাকে `src/lib.rt`।' },
        specs: { says: 'চুক্তিগুলো যে সংজ্ঞা ব্যবহার করে।' },
        proofs: { says: 'প্রমাণসমূহ।' },
        invariants: { says: 'প্রতিটি লুপে যা সত্য থাকে।' },
        build: { says: 'ক্রেটের নাম এবং এর যা দরকার। লাইব্রেরি `rattle_library` ব্যবহার করে।' },
        module: { says: 'Rattle কোথায় পাওয়া যাবে। পুরো প্রকল্পের শীর্ষ ফোল্ডারে একটি।' },
        bazelVersion: { says: 'Bazel-এর সঠিক সংস্করণ। Rattle-এর ফোল্ডার থেকে কপি করুন।' },
      },
    },

    commands: {
      title: 'কমান্ডসমূহ',
      search:
        'কমান্ড চালানো বিল্ড কম্পাইল কম্পাইলার টেস্ট পরীক্ষা যাচাই টার্মিনাল শেল কার্গো command run running build compile compiling compiler test tests testing check checking terminal shell cargo verify bazel',
      rows: {
        dev: { says: 'কাজের সময়। যে লক্ষ্যগুলো এখনো খোলা আছে তা দেখায়।' },
        devOnly: { says: 'শুধু সেই ফাংশনগুলো যাদের নাম PREFIX দিয়ে শুরু।' },
        devTests: { says: 'আপনার `#[test]` ফাংশনগুলোর দ্রুত ঝলক। এটি আসল যাচাই নয়।' },
        build: { says: 'আসল যাচাই। `.dev` কমান্ডগুলো গণ্য হয় না।' },
        run: { says: 'আসল যাচাই, এবং তারপর প্রোগ্রামটি চালায়।' },
        test: { says: 'আপনার `#[test]` ফাংশনগুলো চালায়। TEST হলো BUILD.bazel-এ থাকা একটি `rattle_test` নিয়মের নাম।' },
        unproved: {
          says: 'সব প্রমাণ এড়িয়ে যায়, তাই কোনো গ্যারান্টিই থাকে না। এতে আরও অপশন লাগে, যা Rattle-এর README-তে আছে।',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'যখন কাজ করে না',
      search:
        'ত্রুটি বার্তা ব্যর্থ ঠিক করা সমস্যা ভাঙা ভুল সাহায্য আটকে ডিবাগ বাগ সতর্কতা বিল্ড error errors message messages fail fails failed failing fix fixing problem problems broken wrong help stuck debug debugging bug warning build',
      rows: {
        staysOpen: { says: 'লক্ষ্য সহজ মনে হলেও খোলা থাকে: `abbrev pub f` লিখুন, যাতে প্রমাণ ভেতরে দেখতে পারে।' },
        notAField: { says: 'লুপটির অন্য নাম আছে। প্রিন্ট হওয়া লক্ষ্যগুলো তা দেখায়।' },
        mixedNumbers: { says: 'সাইনড ও আনসাইনড সংখ্যা মিশে গেছে। `<ℤ`, `+ℤ` ও `pos 5` ব্যবহার করুন।' },
        boolAsType: { says: 'শুধু `b` নয়, `b ≡ true` লিখুন।' },
        lost: { says: 'টাইপে `#[derive(Drop)]` যোগ করুন, অথবা `T: Drop`।' },
        unconfined: { says: 'আপনি কিছু প্রিন্ট করছেন। চিহ্নটি যোগ করুন, এবং প্রতিশ্রুতিগুলো অন্য ফাংশনে রাখুন।' },
        omegaFails: {
          says: 'একটি তথ্য বাদ পড়েছে, অথবা এটি শুধু পাটিগণিতের চেয়ে বেশি। প্রিন্ট হওয়া মানগুলো পড়ুন, অথবা `grind` চেষ্টা করুন।',
        },
      },
      notes: {
        nameNotFound:
          'কোনো নাম খুঁজে পাওয়া যাচ্ছে না? বেশির ভাগ সময় ইমপোর্ট বাদ পড়েছে। পুশ করার পর তালিকা নিয়ে কোনো লক্ষ্য খোলা থাকে? `default_tactic`-এর লাইনটির বদলে এই লাইনগুলো লিখুন:',
      },
    },

    'before-you-call-it-done': {
      title: 'শেষ বলার আগে',
      search:
        'চেকলিস্ট যাচাই শেষ প্রস্তুত পর্যালোচনা দুর্বল ভালো মান সম্পূর্ণ checklist check finish finished ready review done weak good quality complete',
      checklist: [
        'প্রতিটি ধরনের ফলাফলের জন্য একটি প্রতিশ্রুতি আছে।',
        'যা যা বদলায় তা বর্ণিত আছে, আর যা অপরিবর্তিত থাকে তাও।',
        'কোনো `requires` অসম্ভব নয়।',
        'শেষ হতে হলে এতে `#[total]` আছে।',
        'ইচ্ছাকৃতভাবে কোড নষ্ট করলে বিল্ড ব্যর্থ হয়।',
        '`bazel build` এক্সিট স্ট্যাটাস ০ দিয়ে শেষ হয়।',
      ],
    },

    'signs-to-copy': {
      title: 'কপি করার চিহ্ন',
      search:
        'চিহ্ন প্রতীক অক্ষর ইউনিকোড টাইপ কিবোর্ড বিশেষ কপি পেস্ট তীর গ্রিক sign symbol symbols character characters unicode type typing keyboard special copy paste arrow greek',
      signs: {
        equals: 'সমান',
        notEqual: 'অসমান',
        atMost: 'সর্বোচ্চ',
        arrow: 'যদি, দিকে',
        and: 'এবং',
        or: 'অথবা',
        not: 'নয়',
        lambda: 'ল্যাম্বডা',
        cons: 'সামনে',
        mapsTo: 'দেয়',
        always: 'সবসময়',
        never: 'কখনো নয়',
        nat: 'স্বাভাবিক',
        int: 'পূর্ণসংখ্যা',
        input: 'ইনপুট',
        instance: 'দৃষ্টান্ত',
        name: 'নাম',
        level: 'স্তর',
        chain: 'শৃঙ্খল',
      },
    },
  },

  end: {
    unofficial:
      'এই সাইটটি অনানুষ্ঠানিক। Anthropic এটি তৈরি বা যাচাই করেনি। Rattle একেবারেই নতুন, এবং এর চুক্তির সিনট্যাক্স এখনো বদলাচ্ছে।',
    license: (repository, license) =>
      `বড় কোডের অংশগুলো <a href="${repository}">অফিশিয়াল রিপোজিটরি</a> থেকে নেওয়া। Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>।`,
    startPage: 'মূল পাতায় যান',
  },

  paper: {
    intro: 'যা বারবার দেখে নিতে হয়, সব এক জায়গায়।',
    moreFiles: 'প্রকল্পের আরও ফাইল',
    howToCopy: 'কোড কপি করতে ওয়েব পাতার কপি বোতামগুলো ব্যবহার করুন।',
    unofficial: 'অনানুষ্ঠানিক: Anthropic এই শিটটি তৈরি বা যাচাই করেনি।',
    madeOn: (date) => `তৈরির তারিখ ${date}। Rattle একেবারেই নতুন, এবং এর চুক্তির সিনট্যাক্স এখনো বদলাচ্ছে।`,
  },

  script: {
    found: (n) => plural('bn', n, { one: `${n}টি অংশ`, other: `${n}টি অংশ, সেরাটি আগে` }),
    foundAloud: (n) => plural('bn', n, { one: `${n}টি অংশে পাওয়া গেছে।`, other: `${n}টি অংশে পাওয়া গেছে।` }),
    closestAloud: (n) =>
      plural('bn', n, {
        one: `এখানে সবগুলো শব্দ একসঙ্গে নেই। সবচেয়ে কাছাকাছি: ${n}টি অংশ।`,
        other: `এখানে সবগুলো শব্দ একসঙ্গে নেই। সবচেয়ে কাছাকাছি: ${n}টি অংশ।`,
      }),
    nothing: (asked) =>
      `“${asked}” সম্পর্কে এখানে কিছু নেই। লুপ-এর মতো একটি শব্দ চেষ্টা করুন, অথবা তালিকা থেকে একটি অংশ বেছে নিন।`,
    copied: 'কপি হয়েছে',
    selectIt: 'কপি করতে নির্বাচন করুন',
    copiedSign: (sign) => `${sign} কপি হয়েছে`,
    cannotCopy: 'এই ব্রাউজার পাতাটিকে কপি করতে দেয় না। তার বদলে লেখাটি নির্বাচন করুন।',
  },

  search: {
    small:
      'কি কী কে কেন কোথায় কখন কীভাবে কিভাবে কেমন আমি আমার আমরা আমাদের আপনি আপনার তুমি তোমার এটি এটা সেটি সেটা এই ওই একটি একটা হয় হলো আছে করে করব করবেন করতে পারি পারে পারব উচিত হবে দয়া অনুগ্রহ a an the is are i how do does what which who why can',
    soft: '? জন্য মধ্যে যদি বা এবং ও সাথে সঙ্গে থেকে দ্বারা হিসেবে ব্যবহার দরকার প্রয়োজন চাই চাওয়া করা লেখা তৈরি বলা দেখানো জানা শেখা মানে কাজ উদাহরণ rattle উপায়',
    optional: 'না নয় নেই',
    failing: {
      lists: [
        ['কাজ', 'কম্পাইল', 'বিল্ড', 'রান', 'পাস', 'চলে', 'চলছে', 'হয়', 'হচ্ছে', 'করে', 'করছে', 'ঠিক', 'সমাধান', 'যাচাই'],
        [
          'করে না',
          'হয় না',
          'হচ্ছে না',
          'করছে না',
          'চলে না',
          'চলছে না',
          'যায় না',
          'পারছে না',
          'পারে না',
          'হলো না',
          'করল না',
          'না',
          'নেই',
          'নয়',
        ],
      ],
      means: 'ব্যর্থ',
    },
    endings: 'গুলো গুলোর গুলোকে টি টা টার এর র কে তে য় য়ে দের',
    stem: 3,
  },
};
