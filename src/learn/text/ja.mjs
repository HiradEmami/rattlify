// コースページの日本語テキストです。各レッスン本文は ../lessons/ja/ にあります。
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle を学ぶ',
  description:
    '約束が証明されるまでビルドが通らないプログラミング言語 Rattle の無料コース。初心者向けに演習とクイズ付きで学べます。',
  language: '言語',

  bar: {
    skip: 'レッスン本文へ移動',
    menu: 'レッスン',
    brand: 'Rattle を学ぶ',
    brandSpoken: 'Rattle を学ぶ：概要',
    overview: '概要',
    lessons: (n) => plural('ja', n, { other: `${n}レッスン` }),
  },

  home: {
    compiler: {
      title: 'コードの確認方法',
      scope:
        'このコース独自の例は、Rattle コンパイラ、Rust コンパイラ、または AnTT で確認しました。意図的に失敗させる例もあります。ドキュメントからの抜粋はテキストとしてのみ照合しています。',
      report: 'レポートを読む',
      download: 'コンパイラをダウンロード',
      source: 'Anthropic の未改変ソースから Rattlify がビルドしました。',
    },
    title: 'テストは1つの入力を確かめる。証明はすべてを覆う。',
    rattle:
      'Rattle は Anthropic の新しいプログラミング言語です。コードの約束を書くと、その約束が証明されたときだけプログラムがビルドされます。',
    course: (lessons, exercises) =>
      `この無料コースはゼロから始まり、自分の検証済みプログラムを作るところまで進みます。短いレッスン ${lessons} 本、演習 ${exercises} 問で、動画はありません。読む時間の目安は約3時間です。`,
    bridge: (lessons) =>
      `橋にはレッスンごとに1枚ずつ、合計 ${lessons} 枚の板があります。ゴールを1つ閉じるたびに次の板がかかります。`,

    square: {
      label: '試してみよう：テストと証明の比較',
      ask: 'この <code>max</code> は正しいでしょうか？四角の中の点ひとつひとつが、0〜255の数の組み合わせ全 65,536 通りの入力です。',
      pick: '確認するコードを選ぶ',
      runSome: 'ランダムテストを50回実行',
      runAll: 'すべての入力を調べる',
      start: 'まずはランダムテストから。バグは見つかるでしょうか？',
      x: '0 から 255 までの x',
      y: '0 から 255 までの y',
      why: '小さい数2つなら組み合わせは 65,536 通りだけなので、ブラウザでも全部試せます。でも64ビットの数2つは、どんなコンピュータでも試しきれないほど大量です。だから Rattle は代わりに証明を使います。',
    },

    learn: {
      title: '学べること',
      points: [
        '契約を声に出して読み、書き忘れた約束に気づく',
        '証明なしの Rust モードで安全なコードを書く',
        'AnTT の短い定義でコードの振る舞いを表す',
        '証明を書き、退屈な作業はコンピュータに任せる',
        'ループを証明可能にする1つの事実を見つける',
        '「検証済み」プログラムでも約束できないことを見極める',
      ],
    },
    need: {
      title: '必要なもの',
      paragraphs: [
        'どの言語でもかまわないので、少しコードを書いた経験があれば十分です。Rust や高度な数学は要りません。ここでは読むだけですべて学べます。Rattle 自体を動かすには Linux のパソコンと少しの忍耐が必要で、詳しくは<a href="#what-you-need">第2章</a>にあります。',
        'Rattle は研究プレビューです。制作者は保守されておらず、まだ実製品には使わないよう述べています。それでも、この考え方は長く残ります。',
      ],
    },

    content: {
      title: 'コースの内容',
      allClosed: 'すべてのゴールを閉じました。ここで証明するものはもう残っていません。',
      size: (lessons, minutes) => `${plural('ja', lessons, { other: `${lessons}レッスン` })}・${minutes}分`,
      minutes: (n) => `${n}分`,
      again: '最初からやり直し、すべてのゴールを開く',
    },

    about: {
      title: 'このコースについて',
      text: 'これは 2026年12月17日時点の <a href="repo:">Anthropic 公開リポジトリ</a>に基づく非公式コースです。抜粋は元ファイルと照合し、省略した行には三点リーダーを入れています。独自の例には、そのソースからビルドした Rattle コンパイラ、Rust コンパイラ、または AnTT を使いました。それぞれのラベルに確認結果を示しています。<a href="#how-to-use">詳しくはこちら</a>',
      startPage: 'スタートページへ行く',
    },
  },

  sections: {
    start: {
      title: 'ここから始めよう',
      about: 'Rattle とは何か、今日すぐ読める契約ひとつ、そして「検証済み」が本当に意味する範囲。',
      lessons: {
        'what-is-rattle': 'Rattle とは',
        'first-contract': '最初の契約を読んでみよう',
        'honest-limits': '「検証済み」が意味しないこと',
        'how-to-use': 'このコースの進め方',
      },
    },
    setup: {
      title: '環境の準備',
      about: '必要なもの、コンパイラのビルド方法、毎日使うコマンド。読むだけなら飛ばしてかまいません。',
      lessons: {
        'what-you-need': '必要なもの',
        'build-compiler': 'コンパイラをビルドする',
        'first-run': '最初の検証済みプログラムを動かす',
        'new-project': '自分のプロジェクトを作る',
        'daily-commands': '毎日使うコマンド',
      },
    },
    rust: {
      title: 'ふつうの Rust から始める',
      about: '必要な Rust の基本、やさしい言葉での所有権、証明なしでメモリ安全性を得る方言。',
      lessons: {
        'rust-basics': '必要な Rust の基本',
        ownership: '所有権と借用',
        'rust-dialect': '証明なしのメモリ安全性',
        'bank-program': 'プログラム全体を読む',
        'rust-practice': '練習：パニックさせない',
      },
    },
    contracts: {
      title: '契約',
      about: '関数が必要とする条件、返す結果、パニックや無限ループが起きるかどうかの書き方。',
      lessons: {
        ensures: '関数の約束：ensures',
        requires: '関数の条件：requires',
        'old-new-now': '前と後：now、old、new',
        marks: 'パニックと無限ループ',
        'more-clauses': 'ほかの種類の節',
        'weak-contracts': '弱い契約',
      },
    },
    specs: {
      title: 'AnTT で仕様を書く',
      about: '契約に必要な AnTT の小さな部分：関数、リスト、再帰、論理の文。',
      lessons: {
        'antt-basics': 'ゼロからの AnTT',
        'values-in-clauses': '契約から見た Rattle の値',
        'first-spec': '最初の仕様ファイルを書く',
        'lists-recursion': 'リストの仕様',
        propositions: '正しい命題を述べる',
      },
    },
    proofs: {
      title: '最初の証明',
      about: 'ゴール・事実・答えの仕組みと、タクティクに退屈な作業を任せる方法。',
      lessons: {
        'goals-and-answers': 'ゴール、事実、答え',
        'default-tactic': 'コンピュータに任せる',
        'which-tactic': 'どのタクティクをいつ使うか',
        holes: 'コンパイラと進める：ホール',
        'prove-macro': '事実を一度示す：prove!',
        'prove-min': '練習：min を検証する',
      },
    },
    arithmetic: {
      title: '驚かない算術',
      about: 'プラス記号のたびに質問が出る理由と、上手な3つの答え方。',
      lessons: {
        'every-plus': 'すべてのプラスは質問',
        'three-answers': '3つの答え方',
        'average-practice': '練習：正しい平均',
      },
    },
    loops: {
      title: 'ループ',
      about: 'Rattle があなたのアイデアを求める唯一の場所：実行中ずっと成り立つことと、終わる理由。',
      lessons: {
        'why-invariants': 'ループに助けが要る理由',
        'count-loop': 'for ループを一歩ずつ',
        'while-measure': 'while ループと測度',
        induction: '帰納法による補題',
        'loop-practice': '練習：不変条件を見つける',
      },
    },
    ownership: {
      title: '所有権を深く知る',
      about: 'Rattle はスコープを抜ける値に Rust より厳しいルールを持ちます。その理由と扱い方。',
      lessons: { 'linear-types': '線形型・Drop・Copy', consuming: '値を使い切る', 'mut-contracts': '変化する値の契約' },
    },
    types: {
      title: '約束を守る型',
      about: '型にルールを一度付ければ、すべてのメソッドがそのルールを前提にできます。',
      lessons: {
        'invariants-models': '不変条件とモデル',
        'ghost-traits': '仕様付きトレイト',
        'generics-closures': 'ジェネリクスとクロージャ',
      },
    },
    advanced: {
      title: '発展的な機能の案内',
      about: 'ファイル、スレッド、非同期、小数、生ポインタ。今は見覚えを作るだけで十分です。',
      lessons: {
        'io-contracts': '入出力についての約束',
        'threads-locks': 'スレッドとロック',
        'async-cancel': '非同期とキャンセル',
        'floats-simd': '浮動小数点と高速ベクトル',
        'unsafe-code': '生ポインタと手書きの証明',
      },
    },
    trouble: {
      title: 'うまくいかないとき',
      about: 'エラーメッセージの読み方と、閉じないゴールへの落ち着いた手順。',
      lessons: {
        'read-errors': 'エラーメッセージを読む',
        'open-goals': '開いたゴールへの手順',
        'error-table': 'よくある問題と解決策',
      },
    },
    trust: {
      title: '「検証済み」の本当の意味',
      about: 'まだ信頼しないといけないものと、正しい証明が人を欺く仕組み。',
      lessons: {
        'trusted-base': 'まだ信頼するもの',
        misleading: '誤解を招く契約',
        'axioms-and-ffi': '公理と外部コード',
      },
    },
    project: {
      title: '最終プロジェクト：sift',
      about: 'アイデアから最後の証明まで検証済みクレートを1つ作り、実例2つも眺めます。',
      lessons: {
        'capstone-brief': 'お題と計画',
        'capstone-code': '契約・仕様・コード',
        'capstone-invariants': '不変条件',
        'capstone-proof': '証明と、わざと壊すテスト',
        'case-studies': '2つの実プログラム',
      },
    },
    finish: {
      title: '仕上げ',
      about: '力試しをして、早見表と用語集を手元に残しましょう。',
      lessons: {
        'final-quiz': '最終クイズ',
        'cheat-sheet': '早見表',
        glossary: '用語集',
        'next-steps': '次のステップ',
      },
    },
  },

  lesson: {
    section: (n, title) => `第${n}章：${title}`,
    goal: (goal) => `<b>ゴール：</b>${goal}`,
    notTranslated: 'このレッスンはまだ翻訳されていないため、英語で表示しています。',
    table: '表',
    hint: 'ヒントを見る',
    solution: '解答を見る',
    quiz: '理解チェック',
    finalQuiz: '問題一覧',
    check: '答え合わせ',
    answer: '答え',
    done: 'このゴールを閉じる',
    cite: '出典をコピー',
    credit: '長い文章をコピーするときに出典を含める',
    links: '前後のレッスン',
    previous: '前へ',
    next: '次へ',
    backTo: '戻る',
    overview: 'コース概要',
  },

  code: {
    terminal: 'ターミナル',
    output: '出力',
    error: 'エラーメッセージ',
    goal: '開いているゴール',
    signs: '記号',
    fromRepository: 'リポジトリより',
    notCompiled: { line: 'コース例・未コンパイル', more: 'このコース用に書いた例で、コンパイルはしていません。' },
    runsAsRust: {
      line: 'このコースで Rust として実行',
      more: 'Rattle コンパイラではなく、ふつうの Rust としてコンパイル・実行しました。',
    },
    rustRefuses: { line: 'Rust が拒否するコード' },
    // The six below stand above code that the real tools have checked. verification/REPORT.md lists each check.
    checkedByRattle: {
      line: 'Rattle コンパイラで確認済み',
      more: 'このコースのために書かれました。Rattle コンパイラが証明ごとビルドしました。',
    },
    checkedByRattleInContext: {
      line: 'Rattle コンパイラで確認済み（文脈付き）',
      more: 'このコースのために書かれました。省略部分を補う小さなクレートの中で、Rattle コンパイラが証明ごとビルドしました。',
    },
    rattleRefuses: {
      line: 'Rattle が拒否するコード',
      more: 'このコースのために書かれました。レッスンで説明している理由により、Rattle コンパイラが拒否します。',
    },
    checkedByAntt: { line: 'AnTT で確認済み', more: 'このコースのために書かれました。AnTT が受理します。' },
    checkedByAnttInContext: {
      line: 'AnTT で確認済み（文脈付き）',
      more: 'このコースのために書かれました。必要なインポートのもとで AnTT が受理します。',
    },
    builtByBazel: {
      line: 'Bazel と Rattle コンパイラでビルド済み',
      more: 'このコースのために書かれました。このファイルを含むプロジェクトを Bazel が Rattle コンパイラでビルドしました。',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Rattle を学ぶ`,

    dark: 'ダークモード',
    light: 'ライトモード',
    plain: 'シンプル表示',
    canyon: '渓谷デザイン',

    progress: (closed, all) => `${closed} / ${all}<span> ゴール完了</span>`,
    goalClosed: 'ゴールを閉じました：',
    closeGoal: 'このゴールを閉じて次へ',
    closeLastGoal: 'このゴールを閉じる',
    reopenGoal: 'このゴールを開き直す',
    reopenAll: 'すべてのゴールを開き直しますか？このコースの進捗は消去されます。',

    start: '最初のレッスンを始める',
    goOn: (lesson) => `続きから：${lesson}`,
    openCheatSheet: '早見表を開く',

    copy: 'コピー',
    copied: 'コピー済み',
    copyYourself: 'テキストを選んでコピーしてください',

    quiz: {
      choose: 'まず答えを選んでください。',
      right: '正解です。',
      wrong: 'おしい！別の答えを試してみてください。',
      soFar: (right, left) => `1回で正解 ${right} 問。残り ${left} 問。`,
      good: (right, all) => `${all} 問中 ${right} 問を1回で正解しました。よく理解できています。`,
      again: (right, all) =>
        `${all} 問中 ${right} 問を1回で正解しました。間違えた問題のレッスンを見直して再挑戦してみてください。`,
    },
    sign: { ask: '？', yes: 'はい', no: 'いいえ' },

    square: {
      picture: (status) => `max の全入力マップ。${status}`,
      untried: 'まだどの入力も試していません。',
      newCode: '新しいコードです。まだ何も試していません。',
      checking: '確認中…',
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('ja')} 件の入力を試してすべて通りました。全体の ${percent}% です。コードは正しいでしょうか？`,
      someFailed: (wrong, tried, x, y, result) =>
        `${tried.toLocaleString('ja')} 件中 ${wrong.toLocaleString('ja')} 件が間違った答えを返しました。たとえば max(${x}, ${y}) は ${result} でした。`,
      allPassed: '全 65,536 通りの入力で約束が成り立ちました。',
      oneFailed: (x, y, result) =>
        `65,536 通り中 1 件で約束が破られました：max(${x}, ${y}) が ${result} を返しました。`,
      manyFailed: (wrong, x, y, result) =>
        `${wrong.toLocaleString('ja')} 通りの入力で約束が破られました。たとえば max(${x}, ${y}) が ${result} を返しました。`,
    },
  },
};
