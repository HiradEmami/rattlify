// 「5つの言語、1つの橋」ページの日本語テキストです。
// 言語名、コード、出力(undefined, IndexError, panicked, 1234)はそのまま残します。
import { plural } from '../../shared/plural.mjs';

export default {
  title: '5つの言語、1つの橋',
  description: '板が1枚抜けた橋へ5つのプログラミング言語を送り出し、それぞれの振る舞いを比べてみよう。',
  language: '言語',
  chooseLanguage: '言語を選ぶ',

  bridge: {
    title: '5つのプログラミング言語が橋にやって来る',
    intro:
      '橋は5つの要素が入ったリストで、板ごとに1つ載っています。板を選ぶかなぞって見てみよう。6番目の板はありません。',
    shortIntro: '橋は5要素のリスト。6番目の板はありません。',
    rattle: '新顔は Rattle。コードが約束を守ることを証明しないと、プログラムにすらなりません。',
    sendEveryone: '全員を送る板',
    hint: '板をなぞるか、絵をスワイプしてみてください。',
    realLife:
      'これは現実に起きます。2014年のバグ <a href="heartbleed">Heartbleed</a> はここで C がするのと同じようにデータの末尾を越えて読み取り、攻撃者が痕跡なしにパスワードや秘密鍵を盗めてしまいました。',

    plank: (n) => `${n}枚目の板`,
    missingPlank: '6枚目の板（なし）',

    found: (n) => `${n}枚目の板はあります。問題なし。`,
    foundWithProof: (n) => `${n}枚目の板があると証明してから渡りました。答えは同じ、出発が少し遅いだけ。`,

    missing: {
      ts: '空中でそのまま歩きます。エラーなし。「ここにない」と言うだけで、次に使う処理が静かにおかしくなります。',
      py: '落ちますがネットが受け止めます。プログラム実行中に気づきます。',
      rs: '急ブレーキで止まります。プログラム実行中に気づきます。',
      c: '夢遊病のように隣家へ入り、そこにあった物を持ち帰ります。エラーなし。',
      ra: '門が「6枚目の板はある？証明して」と尋ねます。誰もできないのでプログラムは作られません。',
    },
    wontBuild: 'ビルド不可',

    prove: '証明して',
    proved: '証明済み',

    spoken: (name, result, sentence) => `${name}: ${result}。${sentence}`,
    allFound: (n, value) => `${n}枚目の板：5言語とも ${value} を返します。`,
    allMissing: '6枚目の板：TypeScript、undefined。Python、IndexError。Rust、panicked。C、1234。Rattle、ビルド不可。',

    soundOn: '音をオン',
    soundOff: '音をオフ',
  },

  counter: {
    title: '料金カウンターの数が尽きた',
    small:
      '小さなカウンターは 255 が上限。ここでは C、Rust、Rattle がこれを使っていて満杯です。Python と TypeScript は標準でもっとずっと先まで数えます。さあ、もう1人来ました。',
    big: '今度は全員に 9,007,199,254,740,992 の大きなカウンターを渡します。ここから先は TypeScript の通常の数では 1 さえ足せなくなります。',

    add: 'もう1人通す',
    again: 'もう一度見る',
    tryBig: '巨大な数を試す',
    trySmall: '255 に戻る',

    waiting: '門の前で待機中。',
    prove: '証明する',
    testVersion: 'テスト版',
    finishedVersion: '完成版',

    withSmall: {
      ts: { result: '数え続ける', why: '通常の数でも 255 をずっと超えて数えられます。' },
      py: { result: '数え続ける', why: '整数の桁に上限がほぼありません。' },
      rs: { result: '場合による', why: 'テスト版はエラーで停止し、完成版は 0 に戻ります。' },
      c: { result: '0 に戻る', why: 'カウンターが一周しても誰にも知らされません。' },
      ra: { result: 'ビルド不可', why: 'あと1人分の余裕がないのでプログラムが作られません。' },
    },
    withBig: {
      ts: { result: '動かず', why: 'この数と次の数が同じに見えてしまいます。エラーなし。' },
      py: { result: '正しい', why: '必要なだけ数が大きくなります。' },
      rs: { result: '正しい', why: '大きなカウンターを使えば。' },
      c: { result: '正しい', why: '大きなカウンターを使えば。' },
      ra: { result: '正しい', why: '大きなカウンターで、和が収まると証明した上で。' },
    },
    named: (name, result) => `${name}：${result}`,
    spoken: (name, result) => `${name}：${result}。`,
  },

  judge: {
    title: '落ちないけれど、答えが間違っている',
    wrong:
      '仕事は大きい方に王冠をかぶせること。ここでは x が 3、y が 7 なのに、コードは「x が y より小さければ x を返す」となっています。おっと、2つの答えが逆です！王冠をもう一方のサボテンへドラッグして直しましょう。',
    right:
      '仕事は大きい方に王冠をかぶせること。x が 3、y が 7 で、今は「x が y より小さければ y を返す」となっています。王冠は 7 の上に。戻してミスを見直すこともできます。',
    withMistake: 'ミスあり',
    corrected: '修正済み',
    drawing: '3と書いた小さいサボテン、7と書いた背の高いサボテン、そして金の王冠。',

    no: '却下',
    sign: (name, answer) => `${name}の札：${answer}`,
    wrongVerdict:
      '4人の審判が小さい方に王冠を乗せました。エラーも警告もなく実行されてしまいます。Rattle だけが拒否します。「答えは大きい方」という約束をコードが破っているからです。',
    rightVerdict:
      '答えを戻すと5人全員が 7 で一致します。Rattle は約束とコードを再び突き合わせ、今度はプログラムが完成します。',
  },

  stars: {
    title: 'この 65,536 個の星の1つがバグです',
    intro:
      '1つ1つの星が、その小さなコードに渡す数の組（0と0 から 255と255 まで）です。今回は1組だけ間違い。テスト1回で星1つを確かめます。夜空をこすって星を試し、バグを見つけてみよう。',
    oneTest: '1回テスト',
    hundredTests: '100回テスト',
    prove: '証明する',
    again: '別のバグを隠す',
    drawing: '65,536 個の星が輝く夜空。各星が入力の組み合わせ1つを表します。',

    noTests: 'まだテストを実行していません。',
    newBug: '新しいバグが隠れました。まだテストしていません。',
    share: (part, digits) =>
      part.toLocaleString('ja', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `${x} と ${y} の大きい方は？ ${answer}。正解。65,536 個中 ${tests.toLocaleString('ja')} 個（${share}）確認しました。`,
    hundredTested: (tests, share) =>
      `ランダムテスト 100 回、すべて正解。65,536 個中 ${tests.toLocaleString('ja')} 個（${share}）確認しました。バグはまだどこかにいます。`,
    rubbed: (tests, share) =>
      plural('ja', tests, {
        other: `テスト ${tests.toLocaleString('ja')} 回、すべて正解。空の ${share} です。バグはまだどこかにいます。`,
      }),
    found: (tests) => plural('ja', tests, { other: `運よく ${tests.toLocaleString('ja')} 回で見つけました！` }),
    unlikely: '確率的にはかなりラッキーでした。',
    bug: (x, y, wrong) => `${x} と ${y} の大きい方は？<br>${wrong} と言いました。間違い！`,
    proving: '証明中：すべての星を一度に。',
    proofFails:
      '証明が失敗したのでプログラムは作られません。65,536 個ならコンピュータでも一瞬ですが、大きな数では多すぎて試しきれません。証明なら全部を覆えます。大変な点：誰かが約束と証明を書くこと。',
  },

  when: {
    title: 'いつミスに気づく？',
    intro:
      '同じ3つのミスを、誰かが教えてくれる時期で並べました。悪い数はあなたが板を選ぶときのように実行中にだけ現れます。',
    mistake: 'ミス',
    before: '実行前',
    during: '実行中',
    never: '誰も教えない',
    spokenBefore: '実行前：',
    spokenDuring: '実行中：',
    spokenNever: '誰も教えない：',
    plank: { title: '抜けた板', text: '5要素のリストから6番目を求める。' },
    counter: {
      title: '満杯カウンター',
      text: '255 に 1 を足す。Python と TypeScript はそのまま 256 に進むのでミスではありません。',
    },
    crown: {
      title: '間違った王冠',
      text: '問題なく動くのに小さい方を返すコード。Rattle は約束を書いていたから見つけました。他もテストがあれば見つかりますが、ここでは書いていません。',
    },
    testVersion: 'テスト版',
    finishedVersion: '完成版',
    noOne: 'なし',
    others:
      'あえてすり抜けやすい3つを選びました。TypeScript や Rust も文字と数の取り違えなど多くを実行前に見つけます。悪い数をコードに直接書けば Rust もビルドを拒否します。',
    honest:
      '5つの言語すべてを自分たちで実行しました。Rattle は Anthropic のソースからコンパイラをビルドし、3つの間違いを試したところ、すべて拒否されました。Rattle は Anthropic 製です。',
  },

  price: {
    title: 'ではなぜみんな Rattle を使わないの？',
    intro:
      '証明には手間がかかり、Rattle はまだ実験だからです。制作者も既知の穴があり保守されないので実製品には使うなと明言しています。下は大きい数を返すコードです。Rattle 版は公式ガイドの例を4つの部品に分けました。',
    hours: '4–6時間',
    hoursText:
      'Rattle をソースからビルドするのにかかります。<a href="compiler">Rattlify の x86-64 Linux 向けダウンロード</a>を使えばこの手順を省けます。',
    computersText:
      'プログラムが動くパソコンの種類：64ビット Linux のみ。Windows、Mac、スマホは非対応。他はほぼどこでも動きます。',
    packagesText: 'プログラマがパッケージと呼ぶ公開部品集。他4つには膨大な数があります。',
    lines: (name, n) => plural('ja', n, { other: `${name}、${n}行` }),
    parts: { code: 'コード', promise: 'コードの約束', meaning: '「larger」の意味', proof: '約束を守る証明' },
  },

  pick: {
    title: '誰に橋を渡ってもらう？',
    intro:
      'プログラムができる前に3つのミス全部を止めるのは、ここでは Rattle だけ。代償として約束と証明を書く手間があり、まだ実験段階です。',
    cards: {
      ts: 'ウェブサイトやアプリ。どのブラウザでも動く JavaScript に変換され、入力中に取り違えを拾えます。',
      py: 'スクリプト、データ、AI。アイデアを動く形にする最短ルートです。',
      rs: '速くて安全である必要があり、今日すぐ人々が使うソフトウェアに。',
      c: '小さな機器、OS、そしてすでに書かれた莫大なコード資産に。',
      ra: '学習と実験に。AI が書いたコードを証明で確かめられます。実製品には使わないでください。',
    },
  },

  footer: {
    start: 'スタートページへ行く',
    title: '確認の方法',
    notes: [
      '2026年12月18日に Python 3.12、Node 24（TypeScript）、Rust 1.100、clang 19（C）で実際に実行しました。悪い数は実行中に外部から入力し、その結果をそのまま載せています。C の範囲外読み取りは何が起きてもおかしくなく、今回は隣の数が出ましたが別の日は落ちるかもしれません。',
      '2026年12月29日に、Anthropic のソースから自分たちでビルドしたコンパイラで Rattle を実際に実行しました。3つの間違いをそれぞれ小さな Rattle プログラムとして書き、コンパイラは3つすべてを拒否し、間違いを直すとそれぞれビルドしました。コンパイラ自身の出力は<a href="checked">レポート</a>に載せています。このページで Rattle について述べているその他の内容は、<a href="guide">ガイド</a>、<a href="reference">リファレンス</a>、<a href="trust">信頼対象の一覧</a>をもとに書いています。',
      'ここでは各言語の標準設定を使っています。より厳しい設定もあります。TypeScript は欠けた要素を実行前に警告でき、新規プロジェクトの設定ファイルでは標準でオンです。C のツールにも検査モードがあります。Rust のテスト版（debug）は満杯で止まり、完成版（release）でも同じにできます。',
      'Rattle にも Rust に近い緩やかなモードがあります。そこでは欠けた要素やカウンター溢れは実行時に停止します。',
      'Rust（Verus、Kani）や C（Frama-C）にも別の証明ツールがあります。',
      '証明が覆うのは書かれた約束だけ。約束が間違っていれば証明されたプログラムも間違っています。',
      'このページは非公式です。Rattle を作る Anthropic が制作したり確認したりしたものではありません。',
    ],
  },
};
