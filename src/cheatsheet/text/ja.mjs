// Rattle 早見表の日本語テキストです。`code`、ファイル名、Rattle、AnTT、≡ などの記号はそのまま残します。
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle 早見表',
  description:
    'Rattle 言語を1枚に集約：約束、印、論理、タクティク、ループ、コマンド、よくあるエラー、コピー用の記号まで。印刷にも最適です。',
  languages: '言語',

  top: {
    heading: 'Rattle 早見表',
    intro: '何度も調べることを1か所にまとめました。作業中に開いておくか、印刷して手元にどうぞ。',
    startPage: 'スタートページ',
    download: 'PDF 保存',
    posters: 'ポスターやパッド',
  },

  bar: {
    find: '検索',
    parts: '目次',
    example: '例：ループ',
    showEverything: 'すべて表示',
    closest: 'すべての語を含む項目はありません。最も近い結果：',
  },

  groups: { 'write-it': '書く', 'say-it': '表す', 'prove-it': '証明する', 'build-it': 'ビルドする' },

  lesson: 'レッスン',
  lessonAbout: (part) => `レッスン：${part}`,
  copy: 'コピー',

  parts: {
    'one-function-three-files': {
      title: '1つの関数、3つのファイル',
      search: '例 サンプル ハローワールド hello world 最初 簡単 初心者 入門 基本 仕様 証明 max 最大',
      notes: {
        threeFiles:
          'コード、約束、証明の3つです。この1行でタクティクがすべてのゴールを試します。残ったものは手で証明します。公式の `max` の例はこの行なしで証明しています。',
      },
    },

    promises: {
      title: '約束',
      search: '契約 約束 節 仕様 保証 事前条件 事後条件 条件 チェック',
      rows: {
        requires: { says: '呼び出す側が P を証明します。', search: '事前条件 前 入力 引数 条件' },
        ensures: { says: '関数が戻るとき Q が成り立ちます。', search: '事後条件 後 出力 戻り値 結果' },
        ensuresWithName: { says: '同じですが、名前を付けられます。' },
        panicsOnlyIf: { says: 'P が真のときだけパニックし得ます。', search: 'パニック panic クラッシュ' },
        totalIf: { says: 'P が真なら必ず終了します。', search: '停止 終了 終わる' },
        ghost: { says: '契約だけが見える値。呼び出し側が選びます。', search: '変数 引数 ゴースト' },
        prove: { says: '本体の中で P を証明し、それ以降で使えます。', search: 'アサート assert 事実 手順' },
      },
      notes: {
        order:
          '`prove!` 以外はシグネチャと本体の間に好きな順序で書けます。`requires` や `ensures` は複数書けます。複数行の節は `{` の次の行から始めます。',
      },
    },

    'marks-above-a-function': {
      title: '関数に付ける印',
      search: '印 マーク 属性 アトリビュート 注釈 タグ',
      rows: {
        noMark: {
          code: '// 印なし',
          says: 'パニックや無限ループがあり得ますがメモリは安全です。`#![dialect(Rust)]` がない限り出力はできません。',
        },
        neverPanics: { says: 'パニックしません。', search: 'パニック panic 安全' },
        total: { says: 'パニックせず、必ず終わります。', search: '停止 終了 無限' },
        unconfined: {
          says: '`println!` で出力し、ファイルを読んで終了できます。',
          search: '出力 プリント 入力 入出力 io hello',
        },
        totalFile: { says: 'メインファイル先頭：全関数が total。' },
        partial: { says: '`#![total]` 下でも total でなくてよい関数。' },
        deriveDrop: {
          says: '型に付けると値を破棄できます。無い場合は必ず使い切る必要があります。',
          search: '破棄 解放 メモリ 削除 未使用',
        },
      },
    },

    'names-in-a-contract': {
      title: '契約で使う名前',
      search: '名前 変数 値',
      rows: {
        result: { says: '関数の戻り値。ペアの各要素は `result.0` と `result.1`。', search: '戻り値 結果 出力' },
        value: { says: '`&` でなければ値そのもの。' },
        now: { says: '`&` が指している中身。', search: '参照 ポインタ 借用 参照外し' },
        old: { says: '呼び出し時点で `&mut` が指していた中身。', search: '前 以前 可変 参照 借用' },
        new: { says: '借用が終わったときの中身。', search: '後 変更 可変 参照 借用' },
        length: {
          says: 'リストの長さ。`xs.len()` は使いません。`&` なら `length xs.now`。',
          search: '長さ len サイズ 要素数 配列 ベクタ スライス',
        },
        specs: { says: '`specs/Lib.antt` に書いた自分の `f`。' },
        types: { says: 'コード内の定数 `LIMIT`。', search: '定数 const' },
        quoted: { says: 'data、open、record など AnTT の予約語と同名の引数。', search: '予約語 キーワード 引用符' },
      },
    },

    'what-a-contract-sees': {
      title: '契約から見える型',
      search: '型 数値 整数 種類 変換',
      rows: {
        unsigned: { says: 'ℕ（0以上の自然数）。注意：`3 - 5` は 0。', search: '整数 符号なし 自然数 引き算 負' },
        signed: {
          says: 'ℤ。専用記号を使います：`x <ℤ pos 100`、`x +ℤ pos 1`。',
          search: '整数 符号あり int 負 引き算',
        },
        bool: { says: '値としての Bool。`result ≡ true` のように書きます。', search: '真偽値 真 偽' },
        list: { says: 'リスト。`&` には `.now` を付けます。', search: '配列 ベクタ スライス リスト 要素' },
        string: { says: 'バイト列のリスト。`&` には `.now` を付けます。', search: '文字列 テキスト 文字' },
        pair: { says: '`.0` と `.1` を持つペア。', search: 'タプル 組' },
        box: { says: 'ただの T。', search: 'ポインタ ヒープ' },
      },
    },

    'saying-it-in-logic': {
      title: '論理での書き方',
      search: '論理 式 命題 数学',
      rows: {
        equal: { says: '等しい。', search: '等しい 同じ 等号' },
        notEqual: { says: '等しくない。', search: '異なる 等しくない' },
        less: { says: '未満。以下。「以上」は逆にして `b ≤ a`。', search: '小さい 大きい 未満 以下 以上 比較 数' },
        and: { says: 'A かつ B。', search: 'かつ 両方 論理積' },
        or: { says: 'A または B。', search: 'または 論理和' },
        implies: { says: 'A ならば B。', search: 'ならば 含意 条件' },
        not: { says: 'A は偽。', search: 'ない 否定' },
        forAll: { says: 'すべての数 i で P が真。', search: 'すべて 任意 全称 要素 量化子 forall' },
        exists: { says: 'P が真になる数 i が存在する。', search: '存在 ある 要素 量化子 exists' },
        trueAndFalse: { says: '常に真。常に偽。' },
      },
    },

    'antt-the-language-of-specs': {
      title: '仕様の言語 AnTT',
      search: '仕様 構文 言語',
      rows: {
        call: { says: 'カンマなしで x と y を渡して f を呼びます。', search: '呼び出し 引数 関数' },
        brackets: { says: '長い引数は括弧で囲みます。' },
        spaces: { says: '空白が大事です。`a+b` は1つの名前。' },
        lambda: { says: '名前のない小さな関数。', search: 'ラムダ 無名 クロージャ' },
        cond: { says: '条件が真なら a、そうでなければ b。', search: '条件分岐 if else' },
        compare: { says: '未満・以下・等しいを Bool で返します。', search: '比較 小さい 数' },
        cons: { says: 'x で始まるリスト。', search: '先頭 末尾 cons' },
        append: { says: '2つのリストを連結。`[ x ]` の空白に注意。', search: '連結 結合 追加 push 末尾 append' },
        elim: { says: '`match` のように場合分けします。', search: '場合 パターン if' },
        abbrev: { says: '契約で使えて証明からも中が見える定義を始めます。', search: '定義 関数' },
        importInSpecs: { says: 'インポート。`.antt` では ℕ にも必要です。', search: 'インポート import' },
        importInCode: { says: '`.rt` ファイルでのインポート。', search: 'インポート import' },
        importNumbers: { says: '数値と記号。`◌` は引数の入る位置。', search: 'インポート 足し算' },
        importLength: { says: '`std.List` のものは契約に合わないので使いません。', search: 'インポート 長さ サイズ' },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'ここで証明が求められる',
      searchFirst: '証明 証明する',
      search: 'オーバーフロー overflow パニック クラッシュ 整数 数字 自動 義務 ゴール',
      rows: {
        arithmetic: {
          says: '結果が型に収まりオーバーフローしないこと。`-a` も同様。',
          search: 'オーバーフロー アンダーフロー 桁あふれ 足し算 引き算 掛け算 算術 合計',
        },
        division: { says: 'b が 0 でなく、`a / b` の結果が型に収まること。', search: '割り算 除算 余り 剰余 ゼロ' },
        shift: { says: 'n が 0 以上かつ a のビット数未満であること。', search: 'シフト ビット' },
        index: { says: 'i がリストの範囲内であること。', search: 'インデックス 添字 範囲外 配列 スライス 要素' },
        range: {
          says: '範囲全体が内側であること。文字列では文字を途中で切りません。',
          search: '範囲 スライス 部分文字列 範囲外',
        },
        cast: { says: 'n が新しい型に収まること。', search: 'キャスト 型変換 変換' },
        floats: { says: '`f64` や `f32` で結果が NaN（非数）にならないこと。', search: '浮動小数点 小数 float' },
      },
      notes: {
        mayNotFit:
          '収まらない可能性があれば、`requires` で呼び出し側に要求するか、`a.checked_add(b)` で検査、`a.wrapping_add(b)` で 0 に折り返し、または大きな型を選びます。`#![dialect(Rust)]` では証明は不要で、溢れや範囲外は実行時に停止します。',
      },
    },

    tactics: {
      title: 'タクティク',
      searchFirst: '証明 証明する',
      search: 'タクティク 解決 ソルバ 自動 ゴール 補題 lemma',
      rows: {
        refl: { says: '両辺を計算すると同じになる。', search: '反射律' },
        omega: { says: '加減算と比較。まずこれを試しましょう。', search: '証明 算術 線形 不等式 数' },
        grind: { says: '等式と場合分けが混ざった算術。次に試します。' },
        grindQf: { says: '分岐のあるコード向け。`grind` より高速ですが補題に引数を渡します：`grind_qf (lemma x)`。' },
        rewrite: { says: '等式の片側をもう片側で置き換える。', search: '書き換え 置換 代入' },
        simp: { says: '変化がなくなるまで a と b で繰り返し書き換える。', search: '簡約 単純化' },
        omegaWithFacts: { says: 'a と b を追加の事実として渡す `omega`。' },
        hole: { says: 'ホール。ビルド時に何が足りないか表示します。', search: 'ホール 穴 hole 詰まる' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'ループと不変条件',
      search: 'ループ loop loops 不変条件 for while 繰り返し イテレータ 証明 測度 停止 終了 カウンタ 数える',
      captions: { specs: 'specs/Lib.antt（import の後）', measure: '終わる必要がある while ループ' },
      notes: {
        inWords: '言葉で言うと「ここまでの数＋残りのリストの数が全体の数になり、`count` はリスト長を超えない」です。',
        names:
          '`spikes` は自分のクレート名に置き換えます。`for` ループの名前は変数名で決まります。変数が `x` ならループ名は `loop-x` で、`x-iterator` はリストの残りの部分を表します。',
        measure:
          '不変条件の後の同じ `record { … }` に書きます。毎回小さくなる数です。条件式の最初の変数名で呼ばれます。この行では `&` は `now.items.now` ではなく `now.items` です。',
      },
    },

    'a-type-with-a-rule': {
      title: 'ルール付きの型',
      search: '構造体 struct クラス オブジェクト enum データ フィールド 不変条件 モデル 型',
      notes: {
        rule: '`Even` を作る側・変える側がルールを証明します。ほかのコードはそれを信頼できます。モデルにより、契約からは単なる数に見えます。',
      },
    },

    'files-of-a-project': {
      title: 'プロジェクトのファイル',
      searchFirst: 'どこ 置く 配置',
      search:
        'ファイル フォルダ プロジェクト インストール 環境構築 開始 作成 設定 ダウンロード バージョン 依存 ライブラリ クレート bazel 構成',
      rows: {
        main: { says: '本体と契約。ライブラリなら `src/lib.rt`。' },
        specs: { says: '契約が使う定義。' },
        proofs: { says: '証明ファイル。' },
        invariants: { says: '各ループで成り立つ条件。' },
        build: { says: 'クレート名と依存関係。ライブラリは `rattle_library`。' },
        module: { says: 'Rattle の場所。プロジェクト最上位に1つ。' },
        bazelVersion: { says: 'Bazel の正しいバージョン。Rattle のフォルダからコピー。' },
      },
    },

    commands: {
      title: 'コマンド',
      search: 'コマンド 実行 ビルド コンパイル コンパイラ テスト 検査 ターミナル シェル cargo 検証 bazel',
      rows: {
        dev: { says: '作業中に使います。まだ開いているゴールを表示。' },
        devOnly: { says: 'PREFIX で始まる関数だけ検査。' },
        devTests: { says: '`#[test]` を素早く確認。正式検査ではありません。' },
        build: { says: '正式な検査。`.dev` コマンドは代わりになりません。' },
        run: { says: '正式検査の後でプログラムを実行。' },
        test: { says: '`#[test]` を実行。TEST は BUILD.bazel の `rattle_test` 名。' },
        unproved: { says: 'すべての証明を省くので保証なし。追加オプションは Rattle の README を参照。' },
      },
    },

    'when-it-doesnt-work': {
      title: 'うまくいかないとき',
      search: 'エラー メッセージ 失敗 修正 問題 壊れた 間違い ヘルプ 詰まる デバッグ バグ 警告 ビルド',
      rows: {
        staysOpen: { says: '簡単そうなのにゴールが閉じない：`abbrev pub f` にして証明から中を見えるようにします。' },
        notAField: { says: 'ループ名が異なります。出力されたゴールで確認できます。' },
        mixedNumbers: { says: '符号ありと符号なしが混ざっています。`<ℤ`、`+ℤ`、`pos 5` を使用。' },
        boolAsType: { says: '`b` だけでなく `b ≡ true` と書きます。' },
        lost: { says: '型に `#[derive(Drop)]` を付けるか `T: Drop` を追加。' },
        unconfined: { says: '出力しています。印を付けて、約束は別の関数に置きます。' },
        omegaFails: { says: '事実が足りないか算術を超えています。出力値を読むか `grind` を試します。' },
      },
      notes: {
        nameNotFound:
          '名前が見つからないときは大抵 import 漏れです。push の後にリストのゴールが閉じないときは `default_tactic` の行を次に変えます：',
      },
    },

    'before-you-call-it-done': {
      title: '完了と言う前に',
      search: 'チェックリスト 点検 完了 準備 レビュー 弱い 良い 品質',
      checklist: [
        'すべての結果パターンに約束がある。',
        '変わることだけでなく、変わらないことも書いた。',
        '不可能な `requires` がない。',
        '終了すべき関数に `#[total]` がある。',
        'わざとコードを壊したらビルドが失敗する。',
        '`bazel build` が終了コード 0 で終わる。',
      ],
    },

    'signs-to-copy': {
      title: 'コピー用の記号',
      search: '記号 シンボル 文字 ユニコード 入力 キーボード 特殊 コピー 貼り付け 矢印 ギリシャ',
      signs: {
        equals: '等しい',
        notEqual: '等しくない',
        atMost: '以下',
        arrow: 'なら・へ',
        and: 'かつ',
        or: 'または',
        not: '否定',
        lambda: 'ラムダ',
        cons: '先頭追加',
        mapsTo: '対応',
        always: '常に真',
        never: '常に偽',
        nat: '自然数',
        int: '整数',
        input: '入力',
        instance: 'インスタンス',
        name: '名前',
        level: 'レベル',
        chain: '連鎖',
      },
    },
  },

  end: {
    unofficial:
      'このサイトは非公式です。Anthropic は制作も確認もしていません。Rattle は新しく、契約の構文はまだ変化しています。',
    license: (repository, license) =>
      `長めのコード例は<a href="${repository}">公式リポジトリ</a>より引用。Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>。`,
    startPage: 'スタートページへ行く',
  },

  paper: {
    intro: '何度も調べることを1か所にまとめました。',
    moreFiles: 'その他のプロジェクトファイル',
    howToCopy: 'コードのコピーにはウェブページのコピーボタンを使ってください。',
    unofficial: '非公式：Anthropic は制作も確認もしていません。',
    madeOn: (date) => `${date} 作成。Rattle は新しく、契約の構文はまだ変化しています。`,
  },

  script: {
    found: (n) => plural('ja', n, { other: `${n}件（関連度順）` }),
    foundAloud: (n) => plural('ja', n, { other: `${n}件見つかりました。` }),
    closestAloud: (n) => plural('ja', n, { other: `すべての語を含む項目はありません。最も近い結果：${n}件。` }),
    nothing: (asked) => `「${asked}」に合う項目はありません。「ループ」など1語で試すか目次から選んでください。`,
    copied: 'コピー済み',
    selectIt: '選択してコピー',
    copiedSign: (sign) => `${sign} をコピーしました`,
    cannotCopy: 'このブラウザでは自動コピーできません。文字を選択してコピーしてください。',
  },

  search: {
    small: 'は が を に で の と も へ や から まで より 私 僕 あなた どう なぜ いつ どこ 何 だれ お願い',
    soft: '？ ? もし または そして 使う 必要 ほしい 作る 書く 言う 見せる ある 入れる いくつ たくさん できない 何か もの こと 知る 学ぶ 意味 動く 例 rattle 方法',
    optional: 'ない なく ず',
    failing: {
      lists: [
        [
          '動か',
          '動きま',
          'コンパイルでき',
          'ビルドでき',
          '通ら',
          '通りま',
          '走ら',
          '動き',
          'うまくいか',
          '証明でき',
          '閉じ',
          'でき',
          'ダメ',
          '失敗',
        ],
        [
          'ない',
          'ません',
          'ず',
          'なかった',
          'ませんで',
          'ませんよ',
          'ぬ',
          '無理',
          'エラー',
          'だめ',
          'です',
          'した',
          'する',
          'なる',
        ],
      ],
      means: '失敗',
    },
    endings: 'ます ました ない ません した する して れば なら 的 たち',
    stem: 2,
  },
};
