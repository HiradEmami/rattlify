// مختصر رہنما کے تمام الفاظ اردو میں۔
// بیک ٹکس (`code`) میں موجود کوڈ، فائلوں کے نام، Rattle، AnTT اور علامات جیسے ≡ جوں کی توں رہتی ہیں۔
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle مختصر رہنما',
  description:
    'پوری Rattle زبان ایک جگہ: وعدے، نشانات، منطق، حکمتِ عملیاں، لوپس، کمانڈز، عام خرابیاں، اور کاپی کرنے کی علامات۔ پرنٹ کے لیے تیار۔',
  languages: 'زبانیں',

  top: {
    heading: 'Rattle مختصر رہنما',
    intro: 'جو چیزیں آپ بار بار دیکھتے ہیں، سب ایک جگہ۔ کام کے دوران کھلا رکھیں، یا ساتھ لے چلیں۔',
    startPage: 'ابتدائی صفحہ',
    download: 'PDF ڈاؤن لوڈ',
    posters: 'پوسٹر یا ماؤس پیڈ',
  },

  bar: {
    find: 'تلاش',
    parts: 'حصے',
    example: 'مثلاً: لوپ',
    showEverything: 'سب دکھائیں',
    closest: 'یہاں کسی چیز میں یہ تمام الفاظ نہیں ہیں۔ قریب ترین یہ ہے:',
  },

  groups: { 'write-it': 'لکھیں', 'say-it': 'بیان کریں', 'prove-it': 'ثابت کریں', 'build-it': 'بنائیں' },

  lesson: 'سبق',
  lessonAbout: (part) => `سبق: ${part}`,
  copy: 'کاپی',

  parts: {
    'one-function-three-files': {
      title: 'ایک فنکشن، تین فائلیں',
      search:
        'مثال مثالیں پہلا سادہ مبتدی بنیادی آغاز ساتھ تخصیص ثبوت زیادہ بڑا example examples hello world first simple spec proof max maximum',
      notes: {
        threeFiles:
          'کوڈ، آپ کا وعدہ، اور ثبوت۔ یہ ایک سطر ایک حکمتِ عملی کو ہر ہدف آزمانے دیتی ہے۔ اگر کوئی کھلا رہ جائے تو آپ اسے دستی ثابت کرتے ہیں۔ سرکاری مثال `max` کے لیے اس سطر کے بغیر ایسا کرتی ہے۔',
      },
    },

    promises: {
      title: 'وعدے',
      search:
        'معاہدہ معاہدے وعدہ وعدے شق شقیں تخصیص تخصیصات ضمانت شرط جانچ contract contracts promise clause spec precondition postcondition',
      rows: {
        requires: {
          says: 'جو فنکشن کو کال کرے وہ P ثابت کرے۔',
          search: 'پیش شرط پہلے اِن پُٹ شرط precondition before input argument',
        },
        ensures: {
          says: 'فنکشن کے واپسی پر Q درست ہوتا ہے۔',
          search: 'بعد شرط بعد آؤٹ پُٹ واپسی نتیجہ postcondition after output return result',
        },
        ensuresWithName: { says: 'وہی بات، اپنے ایک نام کے ساتھ۔' },
        panicsOnlyIf: { says: 'یہ صرف تبھی پینک ہو سکتا ہے جب P درست ہو۔', search: 'پینک کریش panic crash' },
        totalIf: {
          says: 'اگر P درست ہو تو یہ یقیناً ختم ہوتا ہے۔',
          search: 'ختم اختتام رکنا terminate termination halt',
        },
        ghost: {
          says: 'ایک قدر جسے صرف معاہدے دیکھتے ہیں۔ کال کرنے والا اسے چنتا ہے۔',
          search: 'متغیر پیرامیٹر variable parameter',
        },
        prove: {
          says: 'باڈی کے اندر: یہاں P ثابت کریں، اور نیچے استعمال کریں۔',
          search: 'دعویٰ حقیقت قدم assert assertion fact step',
        },
      },
      notes: {
        order:
          '`prove!` کے سوا باقی سب دستخط اور باڈی کے درمیان کسی بھی ترتیب میں آتے ہیں۔ آپ کئی `requires` اور `ensures` لکھ سکتے ہیں۔ اگر کوئی شق ایک سطر سے طویل ہو تو وہ اپنے `{` کے نیچے شروع ہوتی ہے۔',
      },
    },

    'marks-above-a-function': {
      title: 'فنکشن کے اوپر نشانات',
      search: 'نشان نشانات صفت لیبل ٹیگ mark attribute attributes annotation tag',
      rows: {
        noMark: {
          code: '// کوئی نشان نہیں',
          says: 'پینک ہو سکتا ہے یا ہمیشہ چل سکتا ہے، مگر میموری محفوظ ہے۔ پرنٹ نہیں کر سکتا، الا یہ کہ کریٹ میں `#![dialect(Rust)]` ہو۔',
        },
        neverPanics: { says: 'پینک نہیں ہوتا۔', search: 'پینک کریش محفوظ panic crash safe' },
        total: {
          says: 'پینک نہیں ہوتا، اور ختم ہوتا ہے۔',
          search: 'ختم اختتام لامتناہی ہمیشہ terminate termination infinite',
        },
        unconfined: {
          says: '`println!` سے پرنٹ کر سکتا ہے، فائلیں پڑھ سکتا ہے اور بند ہو سکتا ہے۔',
          search: 'پرنٹ آؤٹ پُٹ اِن پُٹ printing output input io hello',
        },
        totalFile: { says: 'مرکزی فائل کے اوپر: تمام فنکشنز مکمل (total) ہیں۔' },
        partial: { says: 'اس فنکشن کا مکمل (total) ہونا لازمی نہیں، چاہے `#![total]` لگا ہو۔' },
        deriveDrop: {
          says: 'کسی قسم پر: آپ اس کی قدریں ضائع کر سکتے ہیں۔ اس کے بغیر ہر قدر کو مکمل استعمال کرنا پڑتا ہے۔',
          search: 'حذف مٹانا میموری غیر استعمال شدہ destroy free memory delete unused',
        },
      },
    },

    'names-in-a-contract': {
      title: 'معاہدے میں نام',
      search: 'نام متغیر متغیرات قدر قدریں name variable value',
      rows: {
        result: {
          says: 'جو فنکشن واپس کرتا ہے۔ جوڑے کے حصے `result.0` اور `result.1` ہیں۔',
          search: 'واپسی نتیجہ آؤٹ پُٹ return returns output',
        },
        value: { says: 'خود قدر، اگر وہ `&` نہ ہو۔' },
        now: { says: 'جس کی طرف `&` اشارہ کرتا ہے۔', search: 'حوالہ پوائنٹر ادھار reference pointer borrow' },
        old: {
          says: 'کال کے وقت `&mut` جس کی طرف اشارہ کرتا تھا۔',
          search: 'پرانا پہلے سابقہ قابل تبدیلی ادھار old before mutable reference borrow',
        },
        new: {
          says: 'ادھار ختم ہونے پر وہاں جو موجود ہو۔',
          search: 'نیا بعد تبدیل شدہ قابل تبدیلی after changed mutable reference borrow',
        },
        length: {
          says: 'فہرست کی لمبائی، اور کبھی `xs.len()` نہیں۔ `&` کے لیے `length xs.now` لکھیں۔',
          search: 'لمبائی سائز گنتی عناصر فہرست len size count items elements vec array slice',
        },
        specs: { says: '`specs/Lib.antt` سے آپ کا اپنا `f`۔' },
        types: { says: 'آپ کے کوڈ میں مستقل `LIMIT`۔', search: 'مستقل const' },
        quoted: {
          says: 'ایسا پیرامیٹر جس کا نام AnTT کے کسی لفظ جیسا ہو، مثلاً data، open یا record۔',
          search: 'محفوظ لفظ کلیدی reserved keyword quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'معاہدہ کیا دیکھتا ہے',
      search: 'قسم اقسام ٹائپ عدد اعداد صحیح تبدیل type types number integer convert',
      rows: {
        unsigned: {
          says: 'ℕ، 0 سے اوپر کے اعداد۔ خبردار: `3 - 5` برابر 0 ہے۔',
          search: 'قدرتی عدد غیر علامتی منفی integer unsigned natural minus negative',
        },
        signed: {
          says: 'ℤ، اپنی علامات کے ساتھ: `x <ℤ pos 100`، `x +ℤ pos 1`۔',
          search: 'صحیح عدد علامتی منفی integer int signed negative minus',
        },
        bool: { says: 'Bool، جو ایک قدر ہے۔ `result ≡ true` لکھیں۔', search: 'بولین درست غلط boolean true false' },
        list: {
          says: 'ایک فہرست۔ `&` کے لیے `.now` شامل کریں۔',
          search: 'فہرست فہرستیں ارے ویکٹر عنصر array vector slice lists element',
        },
        string: {
          says: 'اس کے بائٹس کی فہرست۔ `&` کے لیے `.now` شامل کریں۔',
          search: 'متن حروف اسٹرنگ strings text characters',
        },
        pair: { says: 'ایک جوڑا، `.0` اور `.1` کے ساتھ۔', search: 'جوڑا ٹپل tuple tuples' },
        box: { says: 'صرف T۔', search: 'پوائنٹر ہیپ pointer heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'منطق میں بیان کرنا',
      search: 'منطق فارمولا قضیہ ریاضی logic formula proposition math',
      rows: {
        equal: { says: 'دونوں برابر ہیں۔', search: 'برابر یکساں مساوی same equals equality' },
        notEqual: { says: 'دونوں برابر نہیں۔', search: 'مختلف غیر مساوی different unequal inequality' },
        less: {
          says: 'کم ہے۔ زیادہ سے زیادہ۔ «کم از کم» کے لیے پلٹ دیں: `b ≤ a`۔',
          search: 'چھوٹا بڑا زیادہ کم موازنہ درمیان smaller greater bigger larger compare between',
        },
        and: { says: 'A اور B۔', search: 'اور دونوں and both conjunction' },
        or: { says: 'A یا B۔', search: 'یا کوئی ایک or either disjunction' },
        implies: { says: 'اگر A، تو B۔', search: 'اگر تو لازم if implies implication' },
        not: { says: 'A غلط ہے۔', search: 'نہیں نفی not negation' },
        forAll: {
          says: 'ہر عدد i کے لیے P درست ہے۔',
          search: 'ہر تمام سب ہر ایک forall for all each every quantifier',
        },
        exists: {
          says: 'کوئی عدد i موجود ہے جس کے لیے P درست ہے۔',
          search: 'موجود کچھ کوئی exists exist some quantifier',
        },
        trueAndFalse: { says: 'ہمیشہ درست۔ کبھی درست نہیں۔' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT، تخصیصات کی زبان',
      search: 'تخصیص تخصیصات نحو زبان spec specs syntax language',
      rows: {
        call: {
          says: 'x اور y کے ساتھ f کو کال کرتا ہے، بغیر کومے کے۔',
          search: 'کال فنکشن پیرامیٹر apply argument function',
        },
        brackets: { says: 'طویل اِن پُٹس قوسین میں آتے ہیں۔' },
        spaces: { says: 'وقفے اہم ہیں۔ `a+b` ایک ہی نام ہے۔' },
        lambda: { says: 'بغیر نام کا چھوٹا فنکشن۔', search: 'لیمڈا گمنام کلوژر lambda anonymous closure' },
        cond: { says: 'اگر جانچ درست ہو تو a، ورنہ b۔', search: 'اگر ورنہ شرط if else condition' },
        compare: {
          says: 'چھوٹا، زیادہ سے زیادہ، اور برابر، بطور Bool۔',
          search: 'موازنہ چھوٹا اعداد compare comparison smaller',
        },
        cons: { says: 'ایسی فہرست جو x سے شروع ہو۔', search: 'شروع سر دم cons head first tail' },
        append: {
          says: 'دو فہرستوں کو جوڑتا ہے۔ `[ x ]` میں وقفوں کا دھیان رکھیں۔',
          search: 'جوڑنا شامل کرنا آخر append concat add push join',
        },
        elim: { says: 'ہر صورت دیکھتا ہے، جیسے `match`۔', search: 'صورتیں پیٹرن cases pattern if' },
        abbrev: {
          says: 'ایسی تعریف شروع کرتا ہے جسے معاہدے استعمال کر سکیں اور ثبوت اندر دیکھ سکیں۔',
          search: 'تعریف فنکشن define definition function',
        },
        importInSpecs: { says: 'امپورٹس۔ `.antt` فائل میں ℕ کے لیے بھی امپورٹ چاہیے۔', search: 'امپورٹ import' },
        importInCode: { says: '`.rt` فائل میں امپورٹس۔', search: 'امپورٹ import' },
        importNumbers: {
          says: 'اعداد اور ان کی علامات۔ `◌` بتاتا ہے اِن پُٹ کہاں جائے گا۔',
          search: 'امپورٹ جمع import plus',
        },
        importLength: {
          says: '`std.List` سے نہیں، کیونکہ وہ معاہدے میں فٹ نہیں ہوتا۔',
          search: 'امپورٹ لمبائی سائز import len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle یہاں ثبوت مانگتی ہے',
      searchFirst: 'ثابت ثبوت prove proof proofs proving',
      search: 'اوور فلو پینک کریش عدد اعداد خودکار ذمہ داری ہدف اہداف overflow panic crash integer goal goals',
      rows: {
        arithmetic: {
          says: 'نتیجہ اس قسم میں سما جاتا ہے، سو کوئی اوور فلو نہیں۔ یہی بات `-a` پر لاگو ہے۔',
          search: 'اوور فلو انڈر فلو جمع منفی ضرب حساب overflow underflow add plus minus multiply arithmetic sum',
        },
        division: {
          says: 'b صفر نہیں، اور `a / b` کا نتیجہ سما جاتا ہے۔',
          search: 'تقسیم باقی صفر divide division remainder modulo zero',
        },
        shift: { says: 'n کم از کم 0 ہو، اور a کے بٹس کی تعداد سے کم ہو۔', search: 'شفٹ shift' },
        index: { says: 'i فہرست کے اندر ہو۔', search: 'انڈیکس حد باہر فہرست index out of bounds array slice vec' },
        range: {
          says: 'پورا دائرہ اندر ہو۔ متن میں یہ کسی حرف کو دو ٹکڑوں میں نہ کاٹے۔',
          search: 'سلائس حد حصہ slice substring out of bounds',
        },
        cast: { says: 'n نئی قسم میں سما جاتا ہے۔', search: 'کاسٹ تبدیلی cast convert conversion' },
        floats: {
          says: 'اگر وہ `f64` یا `f32` ہوں: نتیجہ NaN نہ ہو، یعنی «عدد نہیں»۔',
          search: 'اعشاری فلوٹ float floating decimal',
        },
      },
      notes: {
        mayNotFit:
          'شاید نہ سمائے؟ `requires` سے کال کرنے والے سے مانگیں، `a.checked_add(b)` سے جانچیں، `a.wrapping_add(b)` سے 0 پر واپس آئیں، یا بڑی قسم لیں۔ `#![dialect(Rust)]` کے ساتھ یہاں کوئی ثبوت نہیں: بہت بڑا مجموعہ یا غلط انڈیکس پروگرام روک دیتا ہے۔',
      },
    },

    tactics: {
      title: 'حکمتِ عملیاں',
      searchFirst: 'ثابت ثبوت prove proof proofs proving',
      search: 'حکمت عملی ٹیکٹک حل خودکار ہدف اہداف ذیلی قضیہ لیما tactic solve solver auto goal lemma',
      rows: {
        refl: { says: 'حل کرنے پر دونوں اطراف ایک جیسی ہیں۔', search: 'انعکاسی reflexivity' },
        omega: {
          says: 'جمع، منفی اور موازنے۔ پہلے اسے آزمائیں۔',
          search: 'ثابت حساب خطی اعداد عدم مساوات prove arithmetic linear inequality',
        },
        grind: { says: 'حساب کے ساتھ مساواتیں اور صورتیں۔ اگلی بار اسے آزمائیں۔' },
        grindQf: {
          says: 'شاخوں والا کوڈ۔ یہ `grind` سے تیز ہے، مگر ذیلی قضیے کو اس کے اِن پُٹس دیں: `grind_qf (lemma x)`۔',
        },
        rewrite: {
          says: 'مساوات کے ایک طرف کو دوسری طرف سے بدلتا ہے۔',
          search: 'تبدیل بدلنا rewrite replace substitute',
        },
        simp: { says: 'a اور b کے ساتھ بار بار بدلتا ہے، جب تک کچھ نہ بدلے۔', search: 'سادہ مختصر simplify rewrite' },
        omegaWithFacts: { says: 'وہی `omega`، اضافی حقائق a اور b کے ساتھ۔' },
        hole: {
          says: 'خالی جگہ۔ بلڈ پرنٹ کرتی ہے کہ وہاں کیا کمی ہے۔',
          search: 'خالی جگہ سوراخ گم اٹکا hole missing stuck',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'لوپ اور اس کا غیر متغیر',
      search:
        'لوپ لوپس حلقہ غیر متغیر تکرار ثبوت پیمانہ ختم اختتام گنتی loop loops invariant for while iterate proof measure terminate counter',
      captions: { specs: 'specs/Lib.antt، امپورٹس کے بعد', measure: 'ایک while لوپ جسے ختم ہونا ہے' },
      notes: {
        inWords:
          'الفاظ میں: اب تک کی گنتی، جمع باقی فہرست کی گنتی، پوری گنتی کے برابر ہے، اور `count` کبھی فہرست کی لمبائی سے بڑا نہیں ہوتا۔',
        names:
          'جہاں `spikes` لکھا ہے وہاں اپنے کریٹ کا نام رکھیں۔ `for` لوپ کا نام اس کے متغیر پر ہوتا ہے، سو `x` سے `loop-x` بنتا ہے، اور `x-iterator` فہرست کا باقی حصہ ہے۔',
        measure:
          'یہ اسی `record { … }` میں لوپ کے غیر متغیر کے بعد جاتا ہے۔ یہ ایک عدد ہے جو گھٹتا ہے۔ لوپ کا نام اس کی شرط کے پہلے متغیر پر ہوتا ہے۔ اس سطر میں `&` صرف `now.items` ہے، `now.items.now` نہیں۔',
      },
    },

    'a-type-with-a-rule': {
      title: 'اصول والی ایک قسم',
      search: 'اسٹرکٹ کلاس آبجیکٹ فیلڈ غیر متغیر ماڈل اقسام struct class object enum field invariant model types',
      notes: {
        rule: 'جو `Even` بنائے یا بدلے وہ اصول ثابت کرے۔ باقی سب اسے استعمال کر سکتے ہیں۔ ماڈل بتاتا ہے کہ معاہدے صرف ایک عدد دیکھتے ہیں۔',
      },
    },

    'files-of-a-project': {
      title: 'پروجیکٹ کی فائلیں',
      searchFirst: 'کہاں رکھیں where put',
      search:
        'فائل فولڈر پروجیکٹ انسٹال تیاری آغاز نیا کنفیگر ڈاؤن لوڈ ورژن انحصار لائبریری کریٹ ساخت file folder project install setup start new download dependency library crate bazel',
      rows: {
        main: { says: 'پروگرام، اپنے معاہدوں سمیت۔ لائبریری میں `src/lib.rt` ہوتی ہے۔' },
        specs: { says: 'وہ تعریفیں جو معاہدے استعمال کرتے ہیں۔' },
        proofs: { says: 'ثبوت۔' },
        invariants: { says: 'ہر لوپ میں جو درست رہتا ہے۔' },
        build: { says: 'کریٹ کا نام، اور اسے کیا چاہیے۔ لائبریری `rattle_library` استعمال کرتی ہے۔' },
        module: { says: 'Rattle کہاں ملے گی۔ پورے پروجیکٹ کے لیے ایک، اوپری فولڈر میں۔' },
        bazelVersion: { says: 'Bazel کا درست ورژن۔ اسے Rattle کے فولڈر سے کاپی کریں۔' },
      },
    },

    commands: {
      title: 'کمانڈز',
      search:
        'کمانڈ چلانا بلڈ کمپائل کمپائلر ٹیسٹ جانچ ٹرمینل شیل تصدیق command run build compile compiler test check terminal shell cargo verify bazel',
      rows: {
        dev: { says: 'کام کے دوران۔ یہ وہ اہداف دکھاتا ہے جو ابھی کھلے ہیں۔' },
        devOnly: { says: 'صرف وہ فنکشنز جن کے نام PREFIX سے شروع ہوتے ہیں۔' },
        devTests: { says: 'آپ کے `#[test]` فنکشنز پر فوری نظر۔ یہ اصل جانچ نہیں۔' },
        build: { says: 'اصل جانچ۔ `.dev` کمانڈز شمار نہیں ہوتیں۔' },
        run: { says: 'اصل جانچ، اور پھر پروگرام چلاتا ہے۔' },
        test: { says: 'آپ کے `#[test]` فنکشنز چلاتا ہے۔ TEST، BUILD.bazel میں `rattle_test` اصول کا نام ہے۔' },
        unproved: {
          says: 'تمام ثبوت چھوڑ دیتا ہے، سو کوئی ضمانت نہیں رہتی۔ اس کے لیے مزید اختیارات چاہییں، جو Rattle کے README میں ہیں۔',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'جب کام نہ بنے',
      search:
        'خرابی خرابیاں پیغام ناکام درستگی مسئلہ مسائل ٹوٹا غلط مدد اٹکا بگ وارننگ بلڈ error errors message fail fix problem broken wrong help stuck debug bug warning build',
      rows: {
        staysOpen: { says: 'ہدف آسان لگتا ہے مگر کھلا رہتا ہے: `abbrev pub f` لکھیں، تاکہ ثبوت اندر دیکھ سکیں۔' },
        notAField: { says: 'لوپ کا کوئی اور نام ہے۔ پرنٹ شدہ اہداف اسے دکھاتے ہیں۔' },
        mixedNumbers: { says: 'علامتی اور غیر علامتی اعداد مل گئے ہیں۔ `<ℤ`، `+ℤ` اور `pos 5` استعمال کریں۔' },
        boolAsType: { says: 'صرف `b` نہیں، `b ≡ true` لکھیں۔' },
        lost: { says: 'قسم پر `#[derive(Drop)]` لگائیں، یا `T: Drop`۔' },
        unconfined: { says: 'آپ کچھ پرنٹ کر رہے ہیں۔ نشان لگائیں، اور وعدے کسی اور فنکشن میں رکھیں۔' },
        omegaFails: {
          says: 'کوئی حقیقت غائب ہے، یا یہ صرف حساب سے بڑھ کر ہے۔ پرنٹ ہونے والی قدریں پڑھیں، یا `grind` آزمائیں۔',
        },
      },
      notes: {
        nameNotFound:
          'کوئی نام نہیں مل رہا؟ عموماً امپورٹ غائب ہوتی ہے۔ push کے بعد فہرست کا ہدف کھلا رہتا ہے؟ `default_tactic` والی سطر کے بجائے یہ سطریں لکھیں:',
      },
    },

    'before-you-call-it-done': {
      title: 'مکمل کہنے سے پہلے',
      search:
        'فہرست جانچ مکمل تیار جائزہ کمزور اچھا معیار checklist check finish ready review done weak quality complete',
      checklist: [
        'نتیجے کی ہر قسم کے لیے وعدہ موجود ہو۔',
        'ہر بدلنے والی چیز بیان کی گئی ہو، اور وہ بھی جو ویسی ہی رہتی ہے۔',
        'کوئی `requires` ناممکن نہ ہو۔',
        'اگر ختم ہونا ضروری ہو تو `#[total]` لگا ہو۔',
        'اگر آپ جان بوجھ کر کوڈ بگاڑیں تو بلڈ ناکام ہو جائے۔',
        '`bazel build` ایگزٹ اسٹیٹس 0 کے ساتھ ختم ہو۔',
      ],
    },

    'signs-to-copy': {
      title: 'کاپی کرنے کی علامات',
      search:
        'علامت علامات نشان نشانات حروف یونیکوڈ ٹائپ کی بورڈ کاپی پیسٹ تیر یونانی sign symbol character unicode keyboard copy paste arrow greek',
      signs: {
        equals: 'برابر',
        notEqual: 'برابر نہیں',
        atMost: 'زیادہ سے زیادہ',
        arrow: 'اگر، تک',
        and: 'اور',
        or: 'یا',
        not: 'نہیں',
        lambda: 'لیمڈا',
        cons: 'شروع میں',
        mapsTo: 'دیتا ہے',
        always: 'ہمیشہ',
        never: 'کبھی نہیں',
        nat: 'قدرتی',
        int: 'صحیح',
        input: 'اِن پُٹ',
        instance: 'نمونہ',
        name: 'نام',
        level: 'سطح',
        chain: 'سلسلہ',
      },
    },
  },

  end: {
    unofficial:
      'یہ سائٹ غیر رسمی ہے۔ Anthropic نے اسے نہیں بنایا اور نہ اس کی جانچ کی ہے۔ Rattle بالکل نئی زبان ہے، اور اس کے معاہدوں کا نحو ابھی بدل رہا ہے۔',
    license: (repository, license) =>
      `کوڈ کے طویل حصے <a href="${repository}">سرکاری ریپوزٹری</a> سے لیے گئے ہیں۔ Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'ابتدائی صفحے پر جائیں',
  },

  paper: {
    intro: 'جو چیزیں آپ بار بار دیکھتے ہیں، سب ایک جگہ۔',
    moreFiles: 'پروجیکٹ کی مزید فائلیں',
    howToCopy: 'کوڈ کاپی کرنے کے لیے ویب صفحے پر کاپی بٹن استعمال کریں۔',
    unofficial: 'غیر رسمی: Anthropic نے یہ شیٹ نہیں بنائی اور نہ اس کی جانچ کی ہے۔',
    madeOn: (date) => `تیاری کی تاریخ: ${date}۔ Rattle بالکل نئی زبان ہے، اور اس کے معاہدوں کا نحو ابھی بدل رہا ہے۔`,
  },

  script: {
    found: (n) => plural('ur', n, { one: '1 حصہ', other: `${n} حصے، بہترین پہلے` }),
    foundAloud: (n) => plural('ur', n, { one: '1 حصے میں ملا۔', other: `${n} حصوں میں ملا۔` }),
    closestAloud: (n) =>
      plural('ur', n, {
        one: 'یہاں کسی چیز میں یہ تمام الفاظ نہیں ہیں۔ قریب ترین: 1 حصہ۔',
        other: `یہاں کسی چیز میں یہ تمام الفاظ نہیں ہیں۔ قریب ترین: ${n} حصے۔`,
      }),
    nothing: (asked) =>
      `«${asked}» کے بارے میں یہاں کچھ نہیں۔ کوئی ایک لفظ آزمائیں، جیسے لوپ، یا فہرست سے کوئی حصہ چنیں۔`,
    copied: 'کاپی ہو گیا',
    selectIt: 'کاپی کرنے کے لیے منتخب کریں',
    copiedSign: (sign) => `${sign} کاپی ہو گیا`,
    cannotCopy: 'یہ براؤزر صفحے کو کاپی کرنے کی اجازت نہیں دیتا۔ اس کے بجائے متن منتخب کریں۔',
  },

  search: {
    small:
      'یہ وہ کا کی کے کو میں پر سے تک نے ہے ہیں تھا تھی تھے ہو ہوں گا گی گے ایک ہم آپ تم کون کیا کہاں کب کیوں کیسے کتنا کتنی براہ کرم',
    soft: '? ؟ لیے اگر یا اور ساتھ والا والی والے استعمال ضرورت چاہیے بنانا لکھنا کہنا بتانا دکھانا رکھنا بہت کچھ چیز چیزیں جاننا سیکھنا مطلب کام مثال rattle طریقہ',
    optional: 'نہیں نہ مت',
    failing: {
      lists: [
        ['کام', 'کمپائل', 'بلڈ', 'پاس', 'حل', 'بند', 'چل', 'بن', 'ہو', 'عمل', 'اجرا', 'ثابت', 'تصدیق', 'درست'],
        [
          'نہیں کرتا',
          'نہیں کرتی',
          'نہیں کرتے',
          'نہیں کر رہا',
          'نہیں ہوتا',
          'نہیں ہوتی',
          'نہیں ہو رہا',
          'نہیں ہوا',
          'نہیں بنا',
          'نہیں چلتا',
          'نہیں چلا',
          'نہیں بنتا',
          'نہیں ملتا',
          'نہیں ہو سکا',
        ],
      ],
      means: 'ناکام',
    },
    endings: 'یں وں اں یاں یوں ات ے',
    stem: 3,
  },
};
