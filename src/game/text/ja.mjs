// ゲーム Stampede! の日本語テキストです。Stampede!、Ra、Rattle、およびコード(x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede)はそのまま残します。
import { plural } from '../../shared/plural.mjs';

export default {
  language: '言語',

  title: 'Stampede! 証明のゲーム',
  description:
    '数字が道いっぱいに押し寄せます。橋に着く前にルール違反の数字をタップして止めよう。256個が一斉に来て証明しか助けられないときまで。',

  intro: 'ルールを破る数字をタップして止めよう、<span>橋に着く前に。</span>',
  play: '遊ぶ',
  endlessRounds: 'エンドレス',
  puzzles: '静かなパズルで遊ぶ',
  startPage: 'スタートページ',

  noScript: {
    why: 'このゲームには JavaScript が必要ですが、ブラウザで無効になっています。',
    link: 'スタートページへ行く',
  },

  labels: { canvas: '番号付きランナーが走る橋までの道', otherPages: 'ほかのページ', pause: '一時停止' },

  script: {
    sound: '音',
    slower: 'ゆっくり走る',
    best: (score) => `ハイスコアは ${score} 点です。`,

    prove: {
      button: '証明する！',
      done: '証明済み',
      ready: '証明する',
      notReady: (written, all) => `証明する。証明 ${all} 部品のうち ${written} 部品が書けました`,
    },

    planks: (left, all) => `残りの板 ${all} 枚中 ${left} 枚`,
    across: (n) => `${n} 通過`,

    rules: {
      small: {
        title: (n) => `${n} より小さい`,
        road: (n) => `${n}未満`,
        no: (x, n) => `${x} は ${n} より小さくありません。`,
        yes: (x, n) => `${x} は ${n} より小さいです。`,
        explain: (n) => `x はランナーの数。橋は x が ${n} より小さいことを求めます。`,
      },
      upto: {
        title: (n) => `${n} 以下`,
        road: (n) => `${n}以下`,
        no: (x, n) => `${x} は ${n} より大きいです。`,
        yes: (x, n) => `${x} は ${n} より小さいです。`,
        allowedNow: (n) => `今度は ${n} も通れます。`,
        equal: (n) => `${n} は ${n} より大きくありません。`,
        explain: (n) => `≤ は「以下」なので、${n} も渡れます。`,
      },
      not: {
        title: (n) => `${n} 以外なら何でも`,
        road: (n) => `${n}以外`,
        no: (n) => `通れないのは ${n} だけです。`,
        yes: (x, n) => `${x} は ${n} ではありません。`,
        explain: (n) => `≢ は「ではない」。止めるのは ${n} だけです。`,
      },
      even: {
        title: '偶数だけ',
        road: '偶数',
        no: (x) => `${x} は奇数です。`,
        yes: (x) => `${x} は偶数です。`,
        explain: '偶数は末尾が 0、2、4、6、8。% は余りで、7 % 2 は 1、8 % 2 は 0。≡ は「等しい」です。',
      },
      tens: {
        title: '0、10、20 … だけ',
        road: '0,10,20…',
        no: (x, digit) => `${x} は 0 ではなく ${digit} で終わります。`,
        yes: (x) => `${x} は 0 で終わります。`,
        zero: '0 % 10 は 0 です。',
        explain: '末尾が 0 の数です。% は余りで、25 % 10 は 5、30 % 10 は 0。≡ は「等しい」です。',
      },
      between: {
        title: (a, b) => `${a} から ${b} まで`,
        road: (a, b) => `${a}〜${b}`,
        tooSmall: (x, a) => `${x} は ${a} より小さいです。`,
        tooBig: (x, b) => `${x} は ${b} より大きいです。`,
        yes: (x, a, b) => `${x} は ${a} から ${b} の間です。`,
        explain: '2つのルールの間の × は「かつ」。両方成り立つ必要があります。',
      },
      place: {
        title: (last) => `位置 0 〜 ${last}`,
        road: (last) => `0〜${last}`,
        no: (i, last) => `位置 ${i} はありません。最後は ${last} です。`,
        yes: (i) => `位置 ${i} はリスト内にあります。`,
        explain: (count, last) => {
          const inWords = { 3: '3', 4: '4', 5: '5', 6: '6', 7: '7' }[count];
          return `ランナーには箱の下の太字の位置番号があります。0から数えるので、${inWords}個の最後は ${last} です。`;
        },
      },
      sum: {
        title: '合計 255 以下',
        road: '計255↓',
        no: (a, b, sum) => `${a} + ${b} は ${sum}。255 を超えています。`,
        yes: (a, b, sum) => `${a} + ${b} は ${sum} だけです。`,
        explain: '各ランナーは2つの数を持ちます。u8 は 255 までなので、a + b が超えると収まりません。',
      },
      order: {
        title: '前が後ろを超えない',
        road: 'low, high',
        no: (a, b) => `${a} は ${b} より大きいです。`,
        yes: (a, b) => `${a} は ${b} より小さいです。`,
        equal: (a) => `${a} と ${a} は同じなのでOKです。`,
        explain: 'ランナーは low と high の2つの数を持ちます。≤ は等しい場合も通します。',
      },
      nobody: {
        title: '0 より小さい',
        road: '0未満',
        no: (x) => `${x} は 0 より小さくありません。どれもそうです。`,
        explain: 'タップする前に考えて。ここで渡れる数はどれでしょう？',
        after: '誰も渡れませんでした。誰も守れないルールは、完璧な証明があっても役に立ちません。',
      },
      everybody: {
        title: '255 以下',
        road: '255以下',
        yes: (x) => `${x} は大丈夫。u8 は 255 を超えません。`,
        explain: 'タップする前に考えて。x は u8 なので 0〜255 です。',
        after: '全員渡れます。u8 は 255 を超えないからです。このルールは何も求めていません。',
      },
    },

    pops: {
      close: (points) => `ギリギリ！ +${points}`,
      saved: (points) => `セーフ！ +${points}`,
      double: (points) => `ダブル！ +${points}`,
      strike: (points) => `ストライク！ +${points}`,
      oops: 'あっ！',
      lazy: (points) => `ギリOK！ +${points}`,
      turnBack: (n, points) => plural('ja', n, { other: `${n} 退散！ +${points}` }),
    },

    say: {
      stop42: { tap: '42 を止めて！タップしてね。', keys: '42 を止めて！↓ キーを押してね。' },
      let3Cross: 'そう！次は 3。10 より小さいので通してあげて。',
      keep3: 'だめ、3 は通して！10 より小さいよ。',
      lessonDone: 'いいね！止めるたびに私が証明を書く時間ができるよ。悪い数を止めて！',

      waves: [
        'ルールを破る数を全部タップしよう！',
        '黄色い帯で止めると高得点だよ！',
        '当てると後ろの悪い数もまとめて倒せるよ。',
        '最後の桁を見てみよう。',
        '注意！車線を変える子もいるよ。',
      ],

      proofAsGift: '証明ができたよ！さあ来るよ …',
      tooMany: { tap: '多すぎる！「証明する」を押して。', keys: '多すぎる！スペースキーを押して。' },
      proofReady: { tap: '証明の準備OK。「証明する」を押して！', keys: '証明の準備OK。スペースキーを押して！' },
      proofStillReady: {
        tap: '証明はまだ使えるよ。「証明する」を押して！',
        keys: '証明はまだ使えるよ。スペースキーを押して！',
      },
      proved: '証明完了！新しい「if」を通った良い数だけ来るよ。タップするとボーナス点！',

      sorry: (number, why) => `ごめんね、${number}！${why}`,
      unchecked: (why) => `橋は検査しないんだ。${why}`,
      hidden: '待って！まだ数字が見えないよ。',

      lazy: (points) => `あのゆっくりさんはOKだったよ。待ったボーナス ${points} 点！`,
      boxesFell: (last) => `箱が落ちちゃった！最後の位置は ${last} になったよ。`,

      wellDone: ['お見事！', 'ナイス！', '橋は無事だよ！'],
      didNotLook: 'ね？1つも目で見てないんだよ。',
      mendedPlank: '板を1枚直しておいたよ。',
      mendedCracks: 'ひびを直しておいたよ。',
      mendedRound: 'ノーミス！だから少し直しておいたよ。',

      allAtOnce: '256 全部いっぺんに来た！急いでタップ！',
      smallerThan200: (x) => `${x} は 200 より小さいよ！`,
      stop: (caught) => `ストップ！56 個中 ${caught} 個止めたよ。手作業じゃ無理。証明しよう！`,
      openRoad: '証明完了！「if」が悪い数を追い返すよ。もう誰も見張らなくていいんだ。',
    },

    cards: {
      sign: {
        over: '橋のルール',
        mayCross: '通ってOK',
        tapIt: 'タップ！',
        keys: 'キー操作：← ↓ → 各車線の先頭を止める。スペースで「証明する」。',
        go: 'スタート！',
      },
      pause: {
        title: '一時停止',
        rules: 'ルールを破るランナーをタップして止めよう。黄色い帯の上なら高得点。ミスすると板にひびが入ります。',
        proof: '止めるたびに Ra が証明を書くよ。準備ができたら「証明する」を押してね。',
        keys: 'キー操作：← ↓ → 各車線の先頭を止める。スペースで「証明する」、P で一時停止。',
        goOn: '続ける',
        stop: 'ゲームをやめる',
      },
      lost: {
        title: '橋が落ちちゃった',
        tappedGoodOne: (why) => `通っていい数をタップしちゃった。${why}`,
        again: (wave) => `ウェーブ ${wave} をやり直す`,
        back: '最初に戻る',
        newBest: (round) => `新記録！ラウンド ${round} まで到達。`,
        notBest: (round, missing, points) =>
          plural('ja', missing, { other: `ラウンド ${round} まで到達。あと ${points} 点で新記録！` }),
        playAgain: 'もう一度遊ぶ',
      },

      big: {
        ready: 'すごく上手だね！でも u8 は 0〜255 のどれでも取り得る。今から 256 全部が<strong>一斉に</strong>来るよ。',
        start: 'かかってこい！',
      },
      fail: {
        stamp: 'ビルドできない',
        why: '<code>cross</code> には <code>x &lt; 200</code> が必要で、呼ぶ側が保証する決まり。<code>stampede</code> はどんな x でも受け取るので保証できず、ビルドが止まって実行されません。',
        check: '先に「if」で確認する',
      },
      builds: {
        stamp: 'ビルド成功',
        why: '<code>if</code> の中では x はいつでも 200 未満。だから走る前に1度証明するだけで、256 個すべてを守れます。',
        open: '道を開く！',
      },
      end: {
        title: '200 みんな渡れたよ！',
        missed: (watched, missed) => {
          const runners = plural('ja', watched, { other: `ランナー ${watched}` });
          const badOnes = plural('ja', missed, { other: `悪い数 ${missed}` });
          return `${runners} を手で見張って、${badOnes} を通してしまいました。`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('ja', watched, { other: `ランナー ${watched}` });
          const goodOnes = plural('ja', stopped, { other: `良い数 ${stopped}` });
          return `${runners} を手で見張り悪い数は全部止めましたが、${goodOnes} を誤って止めました。`;
        },
        perfect: (watched) => {
          const runners = plural('ja', watched, { other: `ランナー ${watched}` });
          return `${runners} を手で見張ってノーミス！すごい観察眼です！`;
        },
        caughtAll: '最終ラウンドの悪い数 56 個まで全部止めたよ！すごい！「if」があればその必要もないけどね。',
        caughtSome: (caught, rest) =>
          `最終ラウンドで悪い数 56 個中 ${caught} 個を止めたよ。残り ${rest} 個は「if」が追い返し、誰も見張らずにすんだよ。`,
        caughtNone: '最終ラウンドでは「if」が悪い数 56 個を全部追い返し、誰も見張らずにすんだよ。',
        proof: (lastRound) =>
          `${lastRound} Ra は誰かが走る前に証明したよ。何十億のランナーが来ても同じ証明で守れるんだ。`,
        inARow: '最大連続',
        keepGoing: '続ける',
        learn: 'Rattle を学ぶ',
      },

      pick: {
        over: (round) => `ラウンド ${round}`,
        title: 'どの看板にする？',
        faster: 'ラウンドごとに速くなるよ。ノーミスなら板を1枚直すよ。',
        normal: '通常ポイント',
        double: 'ポイント2倍',
        stop: 'ここで終わる',
      },

      score: 'スコア',
      bestScore: 'ハイスコア',
    },

    copy: {
      button: '結果をコピー',
      done: 'コピー済み',
      failed: 'コピーできませんでした',
      lost: (score, round, number) =>
        `Stampede! で ${score} 点、ラウンド ${round} まで行って ${number} にやられた！超えられるかな？`,
      won: (watched, missed) =>
        `Stampede! でランナー ${watched} を見張って ${missed} 見逃した。証明は1つも見ずに見逃しゼロだったよ。`,
    },
  },
};
