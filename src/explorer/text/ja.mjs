// ケース ID、コマンド、抜粋、引用された検証結果は verification/ 由来のためそのまま残します。
import { plural } from '../../shared/plural.mjs';

export default {
  title: '証明エクスプローラー',
  description:
    'Rattlify に記録された確認結果を検索し、各ケースのソースコード・コンパイラの診断メッセージ・実行コマンドを詳しく見られます。',
  open: '証明を調べる',
  intro: (n) =>
    `記録された ${n} 件の確認結果のコードと実行結果を調べられます。意図的に失敗させるプログラムも含まれています。`,
  home: 'Rattlify に戻る',
  theme: 'ライトモードとダークモードを切り替え',
  language: '言語',
  share: 'ケースを共有',
  shareNote: 'このリンクは検索条件やフィルタを含めず、選択中のケースを直接開きます。',
  fallback: '下のテキストを選択してコピーしてください。',
  copy: 'コピー',
  copied: 'コピー済み',
  close: '閉じる',
  noScript: '検索するには JavaScript を有効にするか、検証レポートをお読みください。',
  badLink: '指定されたケースのリンクが見つからないため、最初の例を開きました。',
  search: 'ケース・コード・メッセージを検索',
  placeholder: 'ケースやコードを検索',
  tool: 'ツールで絞り込む',
  tools: { all: 'すべてのツール', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'ケースの種類で絞り込む',
  kinds: {
    all: 'すべてのケース',
    proof: '証明',
    refusal: '拒否',
    run: 'プログラム実行',
    check: 'AnTT チェック',
    upstream: 'Rattle 本体',
  },
  kind: {
    proof: '証明',
    refusal: '想定どおりの拒否',
    run: 'プログラム実行',
    check: 'チェック',
    upstream: 'Rattle 本体',
  },
  list: 'ケースを選ぶ',
  browse: '一覧を見る',
  count: (n) => plural('ja', n, { other: `${n}件のケース` }),
  reset: 'リセット',
  none: '一致するケースがありません',
  tryAgain: '関数名、レッスン ID、またはコンパイラのメッセージに含まれる語句で試してみてください。',
  previous: '前のケース',
  next: '次のケース',
  pass: 'ケース合格',
  fail: 'ケース不合格',
  unverified: 'この実行ではサンプルを検証できませんでした。',
  refused: 'コンパイラは想定どおりの診断メッセージを出してこのコードを拒否しました。そのため、このケースは合格です。',
  refusedTest:
    'コンパイラがソースを拒否し、テストが期待したエラー文と完全に一致する出力を返したため、このテストは合格しました。',
  upstream: 'Rattle はプロジェクト全体を確認しました。ここではコースに載せている抜粋を表示しています。',
  source: 'ソース',
  chooseFile: 'ファイルまたは抜粋を選ぶ',
  copyFile: 'ソースをコピー',
  file: {
    sample: 'コースのサンプル',
    mixed: '文脈付きサンプル',
    context: 'このケース用に作成',
    copy: 'Rattle からコピー',
    excerpt: 'コースの抜粋',
  },
  full: 'ファイル全体',
  copyNote:
    'ランナーは固定されたリビジョンの Rattle からこのファイルをコピーします。内容は出典リンクから確認できます。',
  pathNote: 'ランナーは波括弧内のパスを、手元の Rattle クローン内の対応するフォルダへ展開します。',
  steps: '記録された結果',
  checks: {
    AnTT: 'AnTT チェック',
    compile: 'コンパイル',
    proof: '証明付きでビルド',
    run: 'プログラム実行',
    refusal: 'コンパイラの拒否',
    test: 'Rattle 本体のテスト',
  },
  expected: '想定',
  actual: '実際',
  outcome: { pass: '合格', fail: '不合格' },
  diagnostics: '一致した診断行',
  output: '出力が完全一致',
  expectedOutput: '想定される出力',
  constraints: '診断メッセージのチェック',
  says: '必須パターン',
  never: '禁止パターン',
  repeat: 'このケースを再実行する',
  guide: 'コンパイラガイド',
  prepare: '新しく取得した Rattlify リポジトリで、Node.js 22 以降を使い <code>npm ci</code> を一度実行してください。',
  setup:
    'コンパイラガイドに沿って、x86-64 Linux 上に Rattle と Bazel を用意してください。下のパスは、記録されたリビジョンにある未変更の Rattle クローンのルートに置き換えてください。',
  rustSetup: 'Rust コンパイラをインストールしてください。これらのケースは Rattle とは独立して実行できます。',
  anttSetup:
    'x86-64 Linux でビルドした Rattle の AnTT バイナリを使います。下のパスは、手元の Rattle クローンのルートに置き換えてください。',
  warning: 'このコマンドはローカルの検証記録を更新します。このページでは保存済みの結果のみを表示しています。',
  copyCommand: 'コマンドをコピー',
  provenance: '出典と検証の詳細',
  notes: 'ケースの補足',
  definition: 'ケース定義',
  revision: 'Rattle のリビジョン',
  samples: 'コースのサンプル',
  bridge: '「5つの言語、1つの橋」を見る',
  noSample: 'このケースは本文中の記述を確かめるもので、レッスン内のサンプルコードはありません。',
  upstreamSource: 'Rattle リポジトリ内でテスト済み',
  report: '検証レポート',
  record: 'ビルド記録',
  results: '結果ファイル',
  more: '検証の手順',
  provenanceFile: '抜粋の出典',
  replacement: (id, before, after) => `${id} では、ランナーが ${before} を ${after} に置き換えます。`,
  names: {
    'accept-order': 'ちょうど上限',
    'accept-order-strict': 'より厳しい注文上限',
    'add-bonus-checked': '足す前に確認する',
    'add-bonus-plain': '2つの u8 を足す',
    'add-bonus-requires': '呼び出し元に合計の上限を求める',
    'add-bonus-wider': 'より大きな型で足す',
    'add-bonus-wrapping': '合計の折り返しを許す',
    'add-ten': '10を足す約束',
    'answer-program': '42 を出力するプログラム',
    'antt-functions': 'AnTT の2つの関数',
    'antt-sum': '合計に関する補題を証明する',
    average: '安全な平均',
    'average-plain-body': '割る前に足す',
    'bridge-big-counter': '大きな橋のカウンター',
    'bridge-full-counter': '満杯の橋のカウンター',
    'bridge-max': '大きい方の数を選ぶ',
    'bridge-max-swapped': 'max の答えを入れ替える',
    'bridge-missing-plank': '抜けた板',
    'bridge-plank-in-range': '板を範囲内に収める',
    'clear-both-clauses': '数えてリストを空にする',
    'clear-both-clauses-lazy': 'リストをそのまま残す',
    'clear-count-only': '個数だけを約束する',
    digits: '上限なしで半分にしていく',
    'digits-solved': '半減ループに上限を付ける',
    'find-lazy': '探さずに返す検索',
    'find-lazy-both-clauses': '欠けていた検索の節を追加する',
    'hello-project': 'hello プロジェクトをビルドする',
    'is-small': 'ltb で比べる',
    'is-sorted': '並び順を確かめる',
    largest: '最大の要素を見つける',
    'least-by-hand': 'min を手で証明する',
    'least-default-tactic': 'デフォルトのタクティクで min を証明する',
    'least-swapped': 'min の答えを入れ替える',
    'pattern-any-some': 'パターンに書いた名前',
    'pattern-equation': '代わりに等式を使う',
    'pattern-equation-other': '別の値を返す',
    'rattle-bank': '銀行プログラム',
    'rattle-cancel': 'キャンセルプログラム',
    'rattle-cards': 'カードのトレイト',
    'rattle-cat': 'cat プログラム',
    'rattle-claims': '証明項での主張',
    'rattle-clauses': '手書きの節',
    'rattle-counter': 'カウンタープログラム',
    'rattle-counters': '証明項でのカウンター',
    'rattle-elements': '証明項での要素',
    'rattle-errors-bodies': '関数本体のエラー',
    'rattle-errors-rs-contracts': 'Rust 方言の契約エラー',
    'rattle-hello': 'Rattle の hello プログラム',
    'rattle-invariants': '証明項での不変条件',
    'rattle-linear': '線形型',
    'rattle-operations': '演算プログラム',
    'rattle-separate-a': '分割コンパイル',
    'rattle-slots': '手書きのスロット',
    'rattle-stack': 'スタックの例',
    'rattle-word-frequency': '単語の出現回数',
    'rust-borrowing': '文字列を借用する',
    'rust-grade': '評価を出力する',
    'rust-moved-value': '手放した値を借用する',
    'rust-shapes': '図形と Option',
    'rust-total': '3つの金額を合計する',
    'rust-total-checked': '各足し算を確認する',
    'share-two-goals': '2つのゴールが開いたまま',
    'share-with-nobody': '分ける相手がいない場合',
    sift: 'sift プロジェクト',
    'sift-below-append': '帰納法の補題を追加する',
    'sift-count-small': '小さい要素を数える',
    'sift-keeps-equal': '上限と等しい要素も残す',
    'sift-one-goal-left': 'ゴールを1つ開いたままにする',
    'sift-skips-positions': '1つ飛ばしで位置を進める',
    'sift-without-miss': 'miss の節を取り除く',
    'take-first': '先頭から取り出す',
    'three-propositions': '3つの命題',
    'withdraw-below-zero': '残高を超えて引き出す',
  },
  summaries: {
    'accept-order': '演習「ちょうど上限」の関数を、レッスンに載っているそのままの形で確認します。',
    'accept-order-strict':
      '同じ関数で <= を < に書き換えたものです。レッスンではそれでも通ると説明しています。レッスンには最初の形しか載っていないため、ここにファイル全体を書き出しています。',
    'add-bonus-checked': '同じレッスンの答え方「テストする」の例です。',
    'add-bonus-plain':
      'レッスン「3つの答え方」の最初の関数です。2つの u8 にふつうの + を使っており、合計が収まることを示す記述は何もありません。',
    'add-bonus-requires': '同じレッスンの答え方「呼び出し元に求める」の例です。',
    'add-bonus-wider':
      'レッスン「3つの答え方」で言葉だけで紹介している4つ目の答え方です。2つの u8 を u16 として足します。レッスンではこれはオーバーフローしないと説明しています。',
    'add-bonus-wrapping':
      '同じレッスンの答え方「意味を変える」の例です。レッスンでは証明すべきことは何もないと説明しているため、このクレートには証明ファイルが一切ありません。',
    'add-ten':
      'レッスン「関数の約束：ensures」の関数を単独のクレートに入れ、デフォルトのタクティクを証明ファイルにしたものです。',
    'answer-program':
      'レッスン「パニックと無限ループ」のプログラムです。契約付きの total な関数と、その答えを出力する main 関数から成ります。証明付きでビルドでき、42 を出力する必要があります。',
    'antt-functions':
      'レッスン「ゼロからの AnTT」にある2つの関数に、そこで使う数値と2つの演算子をインポートする行を加えたものです。',
    'antt-sum':
      'レッスン「帰納法による補題」末尾の注記を AnTT 単体で確かめるものです。インポート行、レッスン「リストの仕様」の仕様 sum、そして AnTT 公式ガイドの補題を含みます。antt は --allow-holes なしでファイルを検査するため、ホールがあれば失敗します。',
    average: 'レッスン「練習：正しい平均」の解答です。',
    'average-plain-body':
      'レッスン「練習：正しい平均」で自然な書き方について述べている内容です。(a + b) / 2 では、a + b がオーバーフローしないというゴールが開いたままになります。レッスンには動く本体しか載っていないため、ここにファイル全体を書き出しています。',
    'bridge-big-counter':
      'ページ「5つの言語、1つの橋」では、大きなカウンターで和が収まると証明した上で Rattle は正しく数え続けると述べています。ここではカウンターを u64 とし、もう1人分が収まるという事実を呼び出し元に求めます。',
    'bridge-full-counter':
      'ページ「5つの言語、1つの橋」の2つ目のミスで、ページ上に Rattle のコードは載っていません。u8 のカウンターに 1 を足しますが、255 未満であるという条件がありません。ページでは Rattle が拒否すると述べています。',
    'bridge-max':
      'ページ「5つの言語、1つの橋」の Rattle プログラムです。Rattle ガイドの例をページ上で示した4つの部品（コード、コードの約束、「larger」の意味、約束を守る証明）としてガイドどおりに組み合わせたものです。コードが約束を守ればプログラムが作られるとページで述べています。',
    'bridge-max-swapped':
      'ページ「5つの言語、1つの橋」の3つ目のミスです。max の2つの答えを入れ替えて小さい方を返すようにし、約束を破ります。ページでは Rattle が拒否すると述べています。開いたまま残るゴール名をコンパイラに表示させるため、証明はデフォルトのタクティクに任せています。',
    'bridge-missing-plank':
      'ページ「5つの言語、1つの橋」の1つ目のミスで、ページ上に Rattle のコードは載っていません。外部から渡された番号で板を読み取りますが、橋にそれだけの枚数があることを示す条件がありません。ページでは Rattle がビルドしないと述べており、レッスン「すべてのプラスは質問」ではゴールにリストの名前が付くと説明しています。',
    'bridge-plank-in-range':
      '同じ関数に、ページが求める事実（番号が橋の範囲内であること）を付け加えたものです。ページでは、渡る前に Rattle がこれを証明しなければならないと述べています。使う節はレッスン「関数の条件：requires」のものです。',
    'clear-both-clauses': '同じ演習に2つ目の節を加え、実際にリストを空にする本体を書いたものです。',
    'clear-both-clauses-lazy':
      '両方の節がある契約に、リストを満杯のまま残す本体を組み合わせたものです。今度は `emptied` の節でビルドが失敗しなければなりません。この関数はどのレッスンにも載っていないため、ここにファイル全体を書き出しています。',
    'clear-count-only':
      'レッスン「前と後：now、old、new」の演習「抜けている約束を見つける」です。個数だけを約束する契約と、長さを返してリストを空にしない本体です。レッスンではこのような関数は通ってしまうと説明しています。',
    digits:
      '演習「半分にしていく」の関数を、レッスンに載っているそのままの形で確認します。契約・測度・不変条件はまだありません。count + 1 が u32 に収まる根拠がないため、このままでは Rattle に拒否されます。',
    'digits-solved':
      '演習「半分にしていく」の完全な解答です。同じ関数に #[total]、レッスンで挙げた測度（n そのもの）、そしてカウントが収まる理由を示す不変条件（count + n が start 以下であること）を加えています。レッスンでは測度を言葉だけで尋ねているため、ここにファイル一式を書き出しています。',
    'find-lazy':
      'レッスン「弱い契約」で最初に試した find の契約と、その下に置かれた怠け者な本体です。レッスンでは「これで通ってしまいます。」と述べています。関数の上の行では、Rattle 本体の例と同様に item_at の意味を与えています。',
    'find-lazy-both-clauses':
      'レッスン「弱い契約」の怠け者な本体に対して、両方の節を備えた本来の find の契約を付けたものです。レッスンでは2つ目の節が怠け者な本体を止めると説明しているため、`miss` の節でビルドが失敗しなければなりません。ここにファイル全体を書き出しています。',
    'hello-project':
      'レッスン「自分のプロジェクトを作る」のプロジェクトをそのまま再現したものです。/home/you/rattle/rattle を実行環境のパスに置き換えた2行の MODULE.bazel、Rattle の .bazelversion のコピー、hello/BUILD.bazel、そして Rattle 本体のテストのプログラムを含みます。レッスンのコマンドでビルド・実行でき、hello を出力する必要があります。',
    'is-small': '同じレッスンにある、ltb で比較する関数です。',
    'is-sorted':
      'レッスン「すべてのプラスは質問」に登場する、Rattle リポジトリ由来の関数です。レッスンではここに3つの質問があり、いずれもループから導けると説明しています。ここでは不変条件なし・デフォルトのタクティクで単独のクレートに入れています。',
    largest:
      '演習「最大の要素」の関数を、レッスンに載っているそのままの形で確認します。契約も不変条件もまだありません。',
    'least-by-hand':
      '同じクレート `least` に対し、レッスン「練習：min を検証する」の手書きの証明を証明ファイル全体として使ったものです。',
    'least-default-tactic':
      'レッスン「最初の仕様ファイルを書く」と「練習：min を検証する」のクレート `least` です。レッスンどおりのコード・仕様・Bazel ファイルに、デフォルトのタクティクを指定する1行だけを証明ファイル全体として組み合わせています。',
    'least-swapped':
      'レッスン「練習：min を検証する」で読者に試すよう勧めている内容です。クレート `least` の min の2つの分岐を入れ替えて大きい方を返すようにします。`returns` のゴールが開いたままビルドが失敗しなければなりません。本体がレッスンのものと異なるため、ここにファイル一式を書き出しています。',
    'pattern-any-some':
      'レッスン「正しい命題を述べる」と「誤解を招く契約」で紹介した落とし穴、パターンの中に書いたただの名前です。どちらの関数も Some(3) を返し、LIMIT は 10 ですが、Rattle は警告なしで受け入れるとレッスンで説明しています。',
    'pattern-equation':
      'レッスン「正しい命題を述べる」でその代わりに示した節を、実際にその定数を返す関数に付けたものです。',
    'pattern-equation-other':
      '同じ節を Some(3) を返す関数に付けたものです。ビルドが失敗する必要があり、それによって等式とパターンの違いが分かります。ここにファイル全体を書き出しています。',
    'rattle-bank':
      'Rattle リポジトリにある本体のプログラム tests/first_programs/bank そのものです。コースではそのファイルから3か所を抜粋しています。最初のステップで証明付きビルドを行い、2つ目は Rattle 本体のテストとしてプログラムを実行し、終了ステータスと出力をリポジトリの想定値と比較します。',
    'rattle-cancel':
      'Rattle リポジトリにある本体のプログラム tests/programs/cancel そのものです。コースではそのファイルから1か所を抜粋しています。最初のステップで証明付きビルドを行い、2つ目は Rattle 本体のテストとしてプログラムを実行し、終了ステータスと出力をリポジトリの想定値と比較します。',
    'rattle-cards':
      'Rattle リポジトリにある本体のクレート tests/programs/impl_trait/cards そのものです。コースではそのファイルから1か所を抜粋しています。ビルドにより、クレートの契約・証明・型検査が確認されます。',
    'rattle-cat':
      'Rattle リポジトリにある本体のプログラム tests/programs/cat そのものです。コースではそのファイルから1か所を抜粋しています。最初のステップで証明付きビルドを行い、2つ目は Rattle 本体のテストとしてプログラムを実行し、終了ステータスと出力をリポジトリの想定値と比較します。',
    'rattle-claims':
      'Rattle リポジトリにある本体のクレート compiler/proving/proof-terms/tests/examples/claims そのものです。コースではそのファイルから2か所を抜粋しています。ビルドにより、クレートの契約・証明・型検査が確認されます。',
    'rattle-clauses':
      'Rattle リポジトリにある本体のクレート tests/programs/by_hand/clauses そのものです。コースではそのファイルから4か所を抜粋しています。ビルドにより、クレートの契約・証明・型検査が確認されます。',
    'rattle-counter':
      'Rattle リポジトリにある本体のプログラム tests/programs/counter そのものです。コースではそのファイルから2か所を抜粋しています。最初のステップで証明付きビルドを行い、2つ目は Rattle 本体のテストとしてプログラムを実行し、終了ステータスと出力をリポジトリの想定値と比較します。',
    'rattle-counters':
      'Rattle リポジトリにある本体のクレート compiler/proving/proof-terms/tests/examples/scalars/counters そのものです。コースではそのファイルから1か所を抜粋しています。ビルドにより、クレートの契約・証明・型検査が確認されます。',
    'rattle-elements':
      'Rattle リポジトリにある本体のクレート compiler/proving/proof-terms/tests/examples/elements そのものです。コースではそのファイルから2か所を抜粋しています。ビルドにより、クレートの契約・証明・型検査が確認されます。',
    'rattle-errors-bodies':
      'Rattle リポジトリにある tests/errors/bodies.rt のエラーに関する Rattle 本体のテストです。コンパイラがそのファイルを拒否し、tests/errors/bodies.stderr と完全に一致するテキストを出力したときだけ合格します。コースではそのテキストから3か所を抜粋しています。',
    'rattle-errors-rs-contracts':
      'Rattle リポジトリにある tests/errors/dialect/rs_contracts.rs のエラーに関する Rattle 本体のテストです。コンパイラがそのファイルを拒否し、tests/errors/dialect/rs_contracts.stderr と完全に一致するテキストを出力したときだけ合格します。コースではそのテキストから1か所を抜粋しています。',
    'rattle-hello':
      'Rattle リポジトリにある本体のプログラム tests/programs/hello そのものです。コースではそのファイルから1か所を抜粋しています。最初のステップで証明付きビルドを行い、2つ目は Rattle 本体のテストとしてプログラムを実行し、終了ステータスと出力をリポジトリの想定値と比較します。',
    'rattle-invariants':
      'Rattle リポジトリにある本体のクレート compiler/proving/proof-terms/tests/examples/invariants そのものです。コースではそのファイルから1か所を抜粋しています。ビルドにより、クレートの契約・証明・型検査が確認されます。',
    'rattle-linear':
      'Rattle リポジトリにある本体のプログラム tests/programs/linear そのものです。コースではそのファイルから3か所を抜粋しています。最初のステップで証明付きビルドを行い、2つ目は Rattle 本体のテストとしてプログラムを実行し、終了ステータスと出力をリポジトリの想定値と比較します。',
    'rattle-operations':
      'Rattle リポジトリにある本体のプログラム tests/programs/operations そのものです。コースではそのファイルから1か所を抜粋しています。最初のステップで証明付きビルドを行い、2つ目は Rattle 本体のテストとしてプログラムを実行し、終了ステータスと出力をリポジトリの想定値と比較します。',
    'rattle-separate-a':
      'Rattle リポジトリにある本体のクレート tests/programs/separate/a そのものです。コースではそのファイルから4か所を抜粋しています。ビルドにより、クレートの契約・証明・型検査が確認されます。',
    'rattle-slots':
      'Rattle リポジトリにある本体のクレート tests/programs/by_hand/slots そのものです。コースではそのファイルから1か所を抜粋しています。ビルドにより、クレートの契約・証明・型検査が確認されます。',
    'rattle-stack':
      'Rattle リポジトリにある本体のクレート tests/runner/stack そのものです。コースではそのファイルから1か所を抜粋しています。ビルドにより、クレートの契約・証明・型検査が確認されます。',
    'rattle-word-frequency':
      'Rattle リポジトリにある本体のプログラム tests/first_programs/word_frequency そのものです。コースではそのファイルから1か所を抜粋しています。最初のステップで証明付きビルドを行い、2つ目は Rattle 本体のテストとしてプログラムを実行し、終了ステータスと出力をリポジトリの想定値と比較します。',
    'rust-borrowing': '文字列を & と &mut で貸し出すプログラムです。出力はその下のパネルと一致する必要があります。',
    'rust-grade':
      'レッスン「必要な Rust の基本」の最初のプログラムを rustc でコンパイルしたものです。出力はその下のパネルと一字一句一致する必要があります。',
    'rust-moved-value':
      '手放したあとの文字列を使おうとするプログラムです。rustc はその理由で拒否しなければなりません：移動済みの値 `name` の借用を示すエラー E0382 です。',
    'rust-shapes':
      'レッスン「必要な Rust の基本」の struct・enum・Option を使うプログラムです。出力はその下のパネルと一致する必要があります。',
    'rust-total':
      '3つの金額を足し合わせる演習の開始プログラムです。レッスンには出力が載っていないため、このケースでは 250 + 1,000 + 5 の結果を表示することだけを確認します。',
    'rust-total-checked':
      'checked_add を使った演習の解答を、演習とは別に確認したものです。出力はその下のパネルと一致する必要があり、収まる合計と、収まらない場合の None を表示します。',
    'share-two-goals':
      '演習「ゴールを数えよう」の関数です。レッスンでは2つのゴールが開いたままになると説明しています：割り算のために people が 0 でないこと、そして合計が u32 に収まることです。',
    'share-with-nobody':
      '演習「問題を見つけよう」の契約を、分ける相手がいないときに 0 を返す本体に適用したものです。レッスンでは契約がまさにそれを求めていると説明しています。',
    sift: 'コースの最終プロジェクトの土台となる、Rattle の skills/rattle/SKILL.md にあるクレート全体です。証明ファイルはレッスンに載っているものを使い、コメントの位置に SKILL.md が指示するインポートのブロックを貼り付けています。',
    'sift-below-append':
      '同じクレートで、デフォルトのタクティクの上にレッスン「帰納法による補題」の補題を置き、それを集合に追加する行を加えたものです。',
    'sift-count-small':
      '同じクレートに演習「クレートを拡張しよう」の3つ目の関数を追加し、レッスンの説明どおりループの不変条件を付けたものです：これまでの件数に残りの部分の below の長さを足すと最終的な答えになり、件数と残り要素数の和はリストの長さ以下になります。',
    'sift-keeps-equal':
      'レッスン「証明と、わざと壊すテスト」の「さあ、わざと壊してみよう」における1つ目の変更です：x < limit を x <= limit に変えます。レッスンでは、これで small に開いたゴールが残ると説明しています。',
    'sift-one-goal-left':
      '最終プロジェクトのクレートから、`miss` の節に対する答えを取り除いたものです。レッスン「証明と、わざと壊すテスト」では、デフォルトのタクティクがその1つのゴール以外をすべて片付けると説明しています。',
    'sift-skips-positions':
      '「さあ、わざと壊してみよう」の2つ目の変更です：i += 1 を i += 2 に変えます。レッスンでは、これで find に不変条件に関する開いたゴールが残ると説明しています。',
    'sift-without-miss':
      '「さあ、わざと壊してみよう」の3つ目の変更です：find から `miss` の節を取り除いてすぐに None を返すようにし、証明からも find に関する記述を削ります。レッスンではこれが通ってしまうと説明しています。',
    'take-first': '演習「先頭から取り出す」の契約を、Vec::remove で先頭要素を取り除く本体に適用したものです。',
    'three-propositions':
      '演習「AnTT に訳してみよう」の3つの解答それぞれを、必要な引数を持つ関数の requires に置いたものです。Rattle がそれぞれを文として読み取れることを示します。',
    'withdraw-below-zero':
      'レッスン「契約から見た Rattle の値」の引き算の契約を、金額が残高より大きいときに 0 を返す本体に適用したものです。レッスンでは、そのとき契約が 0 を約束すると説明しています。',
  },
};
