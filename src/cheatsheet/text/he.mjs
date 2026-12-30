// כל מילות דף העזר בעברית.
// `קוד` בגרש הפוך נשאר כמו שהוא. כך גם שמות קבצים, Rattle, AnTT וסמלים כמו ≡.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'דף העזר של Rattle',
  description:
    'שפת Rattle במקום אחד: הבטחות, סימונים, לוגיקה, טקטיקות, לולאות, פקודות, שגיאות נפוצות והסמלים להעתקה. בנוי להדפסה.',
  languages: 'שפות',

  top: {
    heading: 'דף העזר של Rattle',
    intro: 'מה שמחפשים שוב ושוב, הכול במקום אחד. השאר פתוח בזמן העבודה, או קח איתך.',
    startPage: 'דף הבית',
    download: 'הורד PDF',
    posters: 'פוסטר או משטח עכבר',
  },

  bar: {
    find: 'חפש',
    parts: 'חלקים',
    example: 'לדוגמה: לולאה',
    showEverything: 'הצג הכול',
    closest: 'אין כאן דבר שמכיל את כל המילים האלה. זה הכי קרוב:',
  },

  groups: { 'write-it': 'לכתוב', 'say-it': 'לנסח', 'prove-it': 'להוכיח', 'build-it': 'לבנות' },

  lesson: 'שיעור',
  lessonAbout: (part) => `שיעור: ${part}`,
  copy: 'העתק',

  parts: {
    'one-function-three-files': {
      title: 'פונקציה אחת, שלושה קבצים',
      search:
        'דוגמה דוגמאות שלום עולם ראשון פשוט מתחיל בסיס בסיסי התחלה יחד מפרט מפרטים הוכחה מקסימום max example hello world spec proof',
      notes: {
        threeFiles:
          'הקוד, מה שאתה מבטיח, וההוכחה. השורה האחת הזו נותנת לטקטיקה לנסות כל יעד. אם אחד נשאר פתוח, מוכיחים אותו ידנית. הדוגמה הרשמית עושה זאת עבור `max`, בלי השורה הזו.',
      },
    },

    promises: {
      title: 'הבטחות',
      search:
        'חוזה חוזים הבטחה הבטחות סעיף סעיפים מפרט מפרטים תנאי קדם תנאי פוסט תנאי בדיקה contract promise clause spec precondition postcondition',
      rows: {
        requires: { says: 'מי שקורא לפונקציה מוכיח את P.', search: 'תנאי קדם לפני קלט פרמטר ארגומנט precondition' },
        ensures: { says: 'Q נכון כשהפונקציה חוזרת.', search: 'תנאי פוסט אחרי פלט החזרה תוצאה postcondition return' },
        ensuresWithName: { says: 'אותו דבר, עם שם משלו.' },
        panicsOnlyIf: { says: 'יכולה לקרוס (panic) רק אם P נכון.', search: 'קריסה פאניקה panic crash' },
        totalIf: { says: 'בוודאות מסתיימת אם P נכון.', search: 'סיום עצירה מסתיימת terminate halt' },
        ghost: { says: 'ערך שרק חוזים רואים. הקורא בוחר אותו.', search: 'משתנה פרמטר ghost' },
        prove: { says: 'בתוך הגוף: הוכח את P כאן, והשתמש בו בהמשך.', search: 'טענה עובדה צעד assert fact' },
      },
      notes: {
        order:
          'כולם מלבד `prove!` עומדים בין החתימה לגוף, בכל סדר. אפשר לכתוב כמה `requires` ו-`ensures`. אם לסעיף יש יותר משורה אחת, הוא מתחיל מתחת ל-`{` שלו.',
      },
    },

    'marks-above-a-function': {
      title: 'סימונים מעל פונקציה',
      search: 'סימון סימונים תגית תגיות תכונה אטריבוט mark attribute annotation',
      rows: {
        noMark: {
          code: '// בלי סימון',
          says: 'עלולה לקרוס או לרוץ לנצח, אבל הזיכרון בטוח. אינה יכולה להדפיס, אלא אם לחבילה יש `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'לא קורסת (panic).', search: 'קריסה פאניקה בטוח panic crash safe' },
        total: { says: 'לא קורסת, וגם מסתיימת.', search: 'סיום עצירה אינסופי לנצח terminate halt infinite' },
        unconfined: {
          says: 'יכולה להדפיס עם `println!`, לקרוא קבצים ולצאת.',
          search: 'הדפסה פלט קלט קובץ io print hello',
        },
        totalFile: { says: 'בראש הקובץ הראשי: כל הפונקציות הן total.' },
        partial: { says: 'הפונקציה הזו לא חייבת להיות total, גם תחת `#![total]`.' },
        deriveDrop: {
          says: 'על טיפוס: מותר לזרוק את הערכים שלו. בלי זה, חייבים להשתמש בכל אחד מהם עד תום.',
          search: 'הריסה שחרור זיכרון מחיקה לא בשימוש destroy free drop',
        },
      },
    },

    'names-in-a-contract': {
      title: 'שמות בתוך חוזה',
      search: 'שם שמות משתנה משתנים ערך ערכים name variable value',
      rows: {
        result: {
          says: 'מה שהפונקציה מחזירה. חלקי זוג הם `result.0` ו-`result.1`.',
          search: 'החזרה תוצאה פלט return output',
        },
        value: { says: 'הערך עצמו, אם זה לא `&`.' },
        now: { says: 'למה ש-`&` מצביע עליו.', search: 'הפניה מצביע השאלה reference pointer borrow' },
        old: {
          says: 'למה ש-`&mut` הצביע עליו ברגע הקריאה.',
          search: 'ישן לפני קודם הפניה משתנה השאלה old before mutable borrow',
        },
        new: { says: 'מה שנמצא שם כשההשאלה מסתיימת.', search: 'חדש אחרי השתנה הפניה השאלה new after mutable' },
        length: {
          says: 'אורך של רשימה, ולעולם לא `xs.len()`. עבור `&`, כתוב `length xs.now`.',
          search: 'אורך גודל כמות איברים רשימה מערך וקטור פרוסה len size count vec array slice',
        },
        specs: { says: 'ה-`f` שלך מתוך `specs/Lib.antt`.' },
        types: { says: 'הקבוע `LIMIT` בקוד שלך.', search: 'קבוע const' },
        quoted: {
          says: 'פרמטר ששמו זהה למילה של AnTT, כמו data, open או record.',
          search: 'מילה שמורה גרשיים keyword quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'מה שחוזה רואה',
      search: 'טיפוס טיפוסים סוג מספר מספרים שלם שלמים המרה type number integer convert',
      rows: {
        unsigned: {
          says: 'ℕ, המספרים מ-0 ומעלה. זהירות: `3 - 5` הוא 0.',
          search: 'טבעי שלם חיובי בלי סימן חיסור מינוס unsigned natural minus',
        },
        signed: {
          says: 'ℤ, עם סמלים משלו: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'שלם מסומן שלילי מינוס signed int negative',
        },
        bool: { says: 'Bool, שהוא ערך. כתוב `result ≡ true`.', search: 'בוליאני אמת שקר boolean true false' },
        list: { says: 'רשימה. עבור `&`, הוסף `.now`.', search: 'מערך וקטור פרוסה רשימות איברים array vec slice list' },
        string: { says: 'רשימת הבתים שלה. עבור `&`, הוסף `.now`.', search: 'מחרוזת מחרוזות טקסט תווים string text' },
        pair: { says: 'זוג, עם `.0` ו-`.1`.', search: 'טאפל זוגות tuple pair' },
        box: { says: 'פשוט T.', search: 'מצביע ערימה pointer heap box' },
      },
    },

    'saying-it-in-logic': {
      title: 'לומר את זה בלוגיקה',
      search: 'לוגיקה נוסחה נוסחאות פסוק טענה מתמטיקה logic formula proposition math',
      rows: {
        equal: { says: 'הם שווים.', search: 'זהה שווה שוויון equals equality' },
        notEqual: { says: 'הם אינם שווים.', search: 'שונה לא שווה אי-שוויון unequal' },
        less: {
          says: 'קטן מ-. לכל היותר. עבור ״לפחות״, הפוך את הסדר: `b ≤ a`.',
          search: 'קטן גדול יותר פחות השוואה בין מספר מספרים smaller greater compare',
        },
        and: { says: 'A וגם B.', search: 'וגם שניהם חיבור לוגי and conjunction' },
        or: { says: 'A או B.', search: 'או לפחות אחד or disjunction' },
        implies: { says: 'אם A, אז B.', search: 'אם גרירה נובע כאשר if implies' },
        not: { says: 'A שקר.', search: 'לא שלילה not negation' },
        forAll: { says: 'P נכון לכל מספר i.', search: 'לכל כל איבר כמת forall each every quantifier' },
        exists: { says: 'קיים מספר i שעבורו P נכון.', search: 'קיים יש איבר כמת exists some quantifier' },
        trueAndFalse: { says: 'תמיד אמת. אף פעם לא אמת.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, שפת המפרטים',
      search: 'מפרט מפרטים תחביר שפה antt spec syntax',
      rows: {
        call: { says: 'קורא ל-f עם x ו-y, בלי פסיקים.', search: 'הפעלה ארגומנטים פונקציה apply call function' },
        brackets: { says: 'קלטים ארוכים יותר נכנסים לסוגריים.' },
        spaces: { says: 'רווחים חשובים. `a+b` הוא שם אחד.' },
        lambda: { says: 'פונקציה קטנה בלי שם.', search: 'למדא אנונימית סגור lambda anonymous closure' },
        cond: { says: 'a אם הבדיקה נכונה, ו-b אם לא.', search: 'אם אחרת תנאי if else condition' },
        compare: { says: 'קטן מ-, לכל היותר ושווה, כערך Bool.', search: 'השוואה קטן מספרים compare smaller' },
        cons: { says: 'רשימה שמתחילה ב-x.', search: 'ראש זנב התחלה cons head tail' },
        append: {
          says: 'מחבר שתי רשימות. שים לב לרווחים ב-`[ x ]`.',
          search: 'שרשור חיבור הוספה דחיפה סוף append concat push join',
        },
        elim: { says: 'בודק כל מקרה, כמו `match`.', search: 'מקרים התאמת תבנית match cases pattern' },
        abbrev: {
          says: 'פותח הגדרה שחוזים יכולים להשתמש בה והוכחות יכולות להציץ לתוכה.',
          search: 'הגדרה פונקציה define definition',
        },
        importInSpecs: { says: 'ייבוא. בקובץ `.antt`, אפילו ℕ צריך ייבוא.', search: 'ייבוא import' },
        importInCode: { says: 'ייבוא בקובץ `.rt`.', search: 'ייבוא import' },
        importNumbers: { says: 'מספרים והסמלים שלהם. `◌` מסמן איפה נכנס קלט.', search: 'ייבוא פלוס import plus' },
        importLength: {
          says: 'לא מתוך `std.List`, כי זו לא מתאימה לחוזה.',
          search: 'ייבוא אורך גודל import len length',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'כאן Rattle מבקשת הוכחה',
      searchFirst: 'הוכח הוכחה הוכחות להוכיח prove proof',
      search: 'גלישה קריסה פאניקה שלם מספר חובת הוכחה יעד יעדים overflow panic integer obligation goal',
      rows: {
        arithmetic: {
          says: 'התוצאה נכנסת בטיפוס, כך שאין גלישה. אותו דבר לגבי `-a`.',
          search:
            'גלישה גדול מדי חיבור פלוס חיסור מינוס כפל חשבון סכום overflow underflow add subtract multiply arithmetic',
        },
        division: {
          says: 'b אינו אפס, והתוצאה של `a / b` נכנסת בטיפוס.',
          search: 'חילוק מחלק שארית מודולו אפס divide division modulo zero',
        },
        shift: { says: 'n הוא לפחות 0, וקטן ממספר הביטים ב-a.', search: 'הזזה shift' },
        index: {
          says: 'i נמצא בתוך הרשימה.',
          search: 'אינדקס חריגה מגבולות מערך פרוסה וקטור איבר גישה index bounds array vec',
        },
        range: {
          says: 'כל הטווח בפנים. בטקסט, הוא לא חותך תו לשניים.',
          search: 'פרוסה תת-מחרוזת טווח חריגה חלק slice substring range',
        },
        cast: { says: 'n נכנס בטיפוס החדש.', search: 'המרה cast convert' },
        floats: {
          says: 'אם הם `f64` או `f32`: התוצאה אינה NaN, שמשמעו ״לא מספר״.',
          search: 'עשרוני נקודה צפה float decimal',
        },
      },
      notes: {
        mayNotFit:
          'עלול לא להיכנס? בקש מהקורא עם `requires`, בדוק עם `a.checked_add(b)`, חזור ל-0 עם `a.wrapping_add(b)`, או קח טיפוס גדול יותר. עם `#![dialect(Rust)]` אין כאן הוכחה: סכום גדול מדי או אינדקס שגוי עוצרים את התוכנית.',
      },
    },

    tactics: {
      title: 'טקטיקות',
      searchFirst: 'הוכח הוכחה הוכחות להוכיח prove proof',
      search: 'טקטיקה פותר אוטומטי יעד יעדים למה tactic solver auto goal lemma',
      rows: {
        refl: { says: 'שני הצדדים זהים ברגע שמחשבים אותם.', search: 'רפלקסיביות reflexivity' },
        omega: {
          says: 'חיבור, חיסור והשוואות. נסה אותה ראשונה.',
          search: 'הוכחה חשבון ליניארי מספרים אי-שוויון arithmetic linear inequality',
        },
        grind: { says: 'חשבון מעורב עם משוואות ומקרים. נסה אותה אחר כך.' },
        grindQf: { says: 'קוד עם ענפים. מהירה יותר מ-`grind`, אבל תן ללמה את הקלטים שלה: `grind_qf (lemma x)`.' },
        rewrite: { says: 'מחליפה צד אחד של משוואה בצד השני.', search: 'שכתוב החלפה הצבה rewrite replace substitute' },
        simp: { says: 'מחליפה בעזרת a ו-b, שוב ושוב, עד ששום דבר לא משתנה.', search: 'פישוט שכתוב simplify rewrite' },
        omegaWithFacts: { says: 'אותה `omega`, עם a ו-b כעובדות נוספות.' },
        hole: { says: 'חור. הבנייה מדפיסה מה חסר שם.', search: 'חור חורים חסר תקוע hole missing stuck' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'לולאה והשמורה שלה',
      search:
        'לולאה לולאות שמורה שמורות אינווריאנט אינווריאנטים חזרה איטרציה איטרטור הוכחה להוכיח מדד סיום מונה ספירה loop invariant for while measure terminate',
      captions: { specs: 'specs/Lib.antt, אחרי הייבואים שלו', measure: 'לולאת while שחייבת להסתיים' },
      notes: {
        inWords:
          'במילים: הספירה עד עכשיו, ועוד הספירה בשאר הרשימה, היא הספירה המלאה, ו-`count` לעולם לא גדול מאורך הרשימה.',
        names:
          'שים את שם החבילה שלך במקום `spikes`. לולאת `for` נקראת על שם המשתנה שלה, כך ש-`x` נותן `loop-x`, ו-`x-iterator` הוא מה שנשאר מהרשימה.',
        measure:
          'זה נכנס לאותו `record { … }`, אחרי שמורת הלולאה. זה מספר שהולך וקטן. הלולאה נקראת על שם המשתנה הראשון בתנאי שלה. בשורה הזו, `&` הוא פשוט `now.items`, ולא `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'טיפוס עם כלל',
      search:
        'מבנה מחלקה אובייקט נתונים שדה שדות שמורה שמורות אינווריאנט מודל טיפוסים struct enum field invariant model type',
      notes: {
        rule: 'מי שיוצר או משנה `Even` מוכיח את הכלל. כל השאר רשאים להסתמך עליו. המודל אומר שחוזים רואים רק מספר.',
      },
    },

    'files-of-a-project': {
      title: 'קבצי פרויקט',
      searchFirst: 'איפה לשים where put',
      search:
        'קובץ קבצים תיקייה תיקיות פרויקט פרויקטים התקנה הגדרה התחלה יצירה חדש קונפיגורציה הורדה גרסה תלות תלויות ספרייה חבילה מבנה file folder project install setup create crate bazel',
      rows: {
        main: { says: 'התוכנית, עם החוזים שלה. לספרייה יש `src/lib.rt`.' },
        specs: { says: 'ההגדרות שחוזים משתמשים בהן.' },
        proofs: { says: 'ההוכחות.' },
        invariants: { says: 'מה שנכון בכל לולאה.' },
        build: { says: 'שם החבילה (crate), ומה שהיא צריכה. ספרייה משתמשת ב-`rattle_library`.' },
        module: { says: 'איפה למצוא את Rattle. אחד לכל הפרויקט, בתיקייה העליונה שלו.' },
        bazelVersion: { says: 'הגרסה הנכונה של Bazel. העתק אותה מהתיקייה של Rattle.' },
      },
    },

    commands: {
      title: 'פקודות',
      search:
        'פקודה הרצה בנייה הידור קומפילציה מהדר קומפיילר בדיקה בדיקות טסט טסטים מסוף טרמינל אימות command run build compile compiler test check terminal cargo verify bazel',
      rows: {
        dev: { says: 'בזמן העבודה. מציגה את היעדים שעדיין פתוחים.' },
        devOnly: { says: 'רק פונקציות ששמן מתחיל ב-PREFIX.' },
        devTests: { says: 'הצצה מהירה בפונקציות `#[test]` שלך. זו לא הבדיקה האמיתית.' },
        build: { says: 'הבדיקה האמיתית. פקודות `.dev` לא נחשבות.' },
        run: { says: 'הבדיקה האמיתית, ואז מריצה את התוכנית.' },
        test: { says: 'מריצה את פונקציות `#[test]` שלך. TEST הוא שם של כלל `rattle_test` ב-BUILD.bazel.' },
        unproved: {
          says: 'מדלגת על כל ההוכחות, כך שאין שום ערובות. דורשת אפשרויות נוספות שמופיעות ב-README של Rattle.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'כשזה לא עובד',
      search:
        'שגיאה שגיאות הודעה הודעות נכשל כשל כישלון תיקון לתקן בעיה בעיות שבור שגוי עזרה תקוע ניפוי באג אזהרה בנייה error message fail fix problem broken help stuck debug bug',
      rows: {
        staysOpen: { says: 'היעד נראה קל אבל נשאר פתוח: כתוב `abbrev pub f`, כדי שהוכחות יוכלו להציץ פנימה.' },
        notAField: { says: 'ללולאה יש שם אחר. היעדים המודפסים מראים אותו.' },
        mixedNumbers: { says: 'מספרים מסומנים וחסרי סימן התערבבו. השתמש ב-`<ℤ`, `+ℤ` ו-`pos 5`.' },
        boolAsType: { says: 'כתוב `b ≡ true` ולא רק `b`.' },
        lost: { says: 'הוסף `#[derive(Drop)]` לטיפוס, או `T: Drop`.' },
        unconfined: { says: 'אתה מדפיס משהו. הוסף את הסימון, ושמור את ההבטחות בפונקציה אחרת.' },
        omegaFails: { says: 'חסרה עובדה, או שזה יותר מחשבון. קרא את הערכים שהיא מדפיסה, או נסה `grind`.' },
      },
      notes: {
        nameNotFound:
          'שם לא נמצא? לרוב חסר הייבוא. יעד על רשימה נשאר פתוח אחרי push? כתוב את השורות האלה במקום השורה עם `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'לפני שאומרים שסיימת',
      search: 'רשימת בדיקה בדיקה סיום מוכן ביקורת חלש טוב איכות שלם checklist done review weak complete',
      checklist: [
        'לכל סוג של תוצאה יש הבטחה.',
        'כל מה שמשתנה מתואר, וגם מה שנשאר אותו הדבר.',
        'אין `requires` בלתי אפשרי.',
        'יש `#[total]`, אם היא חייבת להסתיים.',
        'אם שוברים את הקוד בכוונה, הבנייה נכשלת.',
        '`bazel build` מסתיים בקוד יציאה 0.',
      ],
    },

    'signs-to-copy': {
      title: 'סמלים להעתקה',
      search:
        'סמל סמלים סימן סימנים תו תווים יוניקוד הקלדה מקלדת מיוחד העתקה הדבקה חץ יוונית sign symbol character unicode copy arrow',
      signs: {
        equals: 'שווה',
        notEqual: 'לא שווה',
        atMost: 'לכל היותר',
        arrow: 'אם, אל',
        and: 'וגם',
        or: 'או',
        not: 'לא',
        lambda: 'למדא',
        cons: 'בהתחלה',
        mapsTo: 'נותן',
        always: 'תמיד',
        never: 'אף פעם',
        nat: 'טבעי',
        int: 'שלם',
        input: 'קלט',
        instance: 'מופע',
        name: 'שם',
        level: 'רמה',
        chain: 'שרשור',
      },
    },
  },

  end: {
    unofficial: 'האתר הזה לא רשמי. Anthropic לא יצרה ולא בדקה אותו. Rattle חדשה לגמרי, ותחביר החוזים שלה עדיין משתנה.',
    license: (repository, license) =>
      `קטעי הקוד הארוכים יותר לקוחים מ<a href="${repository}">המאגר הרשמי</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'לדף הבית',
  },

  paper: {
    intro: 'מה שמחפשים שוב ושוב, הכול במקום אחד.',
    moreFiles: 'עוד קבצי פרויקט',
    howToCopy: 'להעתקת קוד, השתמש בכפתורי ״העתק״ בעמוד האינטרנט.',
    unofficial: 'לא רשמי: Anthropic לא יצרה ולא בדקה דף זה.',
    madeOn: (date) => `נוצר ב-${date}. Rattle חדשה לגמרי, ותחביר החוזים שלה עדיין משתנה.`,
  },

  script: {
    found: (n) =>
      plural('he', n, { one: 'חלק אחד', two: 'שני חלקים, המתאים ראשון', other: `${n} חלקים, המתאים ראשון` }),
    foundAloud: (n) => plural('he', n, { one: 'נמצא בחלק אחד.', two: 'נמצא בשני חלקים.', other: `נמצא ב-${n} חלקים.` }),
    closestAloud: (n) =>
      plural('he', n, {
        one: 'אין כאן דבר שמכיל את כל המילים האלה. הכי קרוב: חלק אחד.',
        two: 'אין כאן דבר שמכיל את כל המילים האלה. הכי קרוב: שני חלקים.',
        other: `אין כאן דבר שמכיל את כל המילים האלה. הכי קרוב: ${n} חלקים.`,
      }),
    nothing: (asked) => `אין כאן דבר על ״${asked}״. נסה מילה אחת, כמו לולאה, או בחר חלק מהרשימה.`,
    copied: 'הועתק',
    selectIt: 'סמן כדי להעתיק',
    copiedSign: (sign) => `הועתק ${sign}`,
    cannotCopy: 'הדפדפן הזה לא מאפשר לעמוד להעתיק. סמן את הטקסט במקום זאת.',
  },

  search: {
    small:
      'ה אם מה מי איך למה איפה מתי איזה אילו אני אנחנו אתה את אתם אתן שלי שלך שלנו זה זאת אלה של על ב ל מ את עם או כי כדי יש אין היה יהיה יכול אפשר צריך רוצה בבקשה',
    soft: '? עבור בתוך אם או וגם עם מ אל בתור להשתמש שימוש מתי איפה אז צריך רוצה לקבל לעשות לכתוב ליצור לומר לספר להציג להראות לשים הרבה כמה לא משהו דברים לדעת ללמוד אומר משמעות עובד עבודה לגבי דוגמה rattle דרך',
    optional: 'לא',
    failing: {
      lists: [
        [
          'לא',
          'אינו',
          'אינה',
          'אינם',
          'אינן',
          'אין',
          'בלי',
          'ללא',
          'לא מצליח',
          'לא מצליחה',
          'לא יכול',
          'לא יכולה',
          'אי אפשר',
          'שלא',
        ],
        [
          'עובד',
          'עובדת',
          'עובדים',
          'עובדות',
          'מתקמפל',
          'מתהדר',
          'נבנה',
          'נבנית',
          'עובר',
          'עוברת',
          'רץ',
          'רצה',
          'מצליח',
          'מצליחה',
        ],
      ],
      means: 'נכשל',
    },
    endings: 'ים ות ית יות ה ך נו תי',
    stem: 3,
  },
};
