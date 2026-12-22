// パズルページの日本語テキストです。Rattle、Stampede! と <code>…</code> の中身はそのまま残します。
import { plural } from '../../shared/plural.mjs';

export default {
  language: '言語',

  title: '怠け者のアシスタントを出し抜け',
  description:
    '約束についての8つの静かなパズル。怠け者のアシスタントは最小限の手間であなたの約束を全部守ります。正しい約束を選べるでしょうか？',

  heading: '怠け者のアシスタントを出し抜け',
  how: '8つの静かなパズル。アシスタントはなるべくサボりながら約束を全部守ります。ちゃんと仕事をさせてみよう！',
  noScript: 'このパズルには JavaScript が必要ですが、ブラウザで無効になっています。',

  puzzles: 'パズル一覧',
  answer: 'アシスタントの答え',

  end: {
    text: 'AI がコードを書きコンピュータが証明をチェックするとき、人に残る仕事は1つ。「正しいことを頼む」です。今練習したのがまさにそれです。',
    course: 'Rattle を学ぶ',
    bridge: '5つの言語、1つの橋',
    again: '最初からもう一度遊ぶ',
  },

  footer: {
    fair: 'アシスタントは各パズルでいくつか抜け道を知っています。ブラウザが一番怠惰なものから順に小さな例で本当に試して、約束を全部守る最初の抜け道を見せます。',
    game: 'Stampede! で遊ぶ',
    start: 'スタートページへ行く',
  },

  script: {
    puzzle: (n, name) => `パズル ${n}：${name}`,
    solvedPuzzle: (n, name) => `パズル ${n}：${name}（クリア）`,
    count: (solved, all) => `${all} 問中 ${solved} 問クリア`,

    wish: (wish) => `<span class="who">お願い：</span>「${wish}」`,
    question: {
      usual: 'どの約束をお願いしますか？',
      youPromise: '代わりに何を約束しますか？',
      youAreLazy: '何を入力しますか？',
    },

    button: { ask: 'アシスタントに頼む', type: '入力する', next: '次のパズル', finish: 'おわる' },

    helper: {
      asleep: 'ぐーぐー… 準備ができたら起こして。',
      ready: 'わかった。それで全部？',
      youPromise: '準備できたよ。君は何を約束してくれる？',
      youAreLazy: '今度は君の番！どこまでサボれるかな？',
      pickOne: 'まず1つ選んでね！',
      lazier: 'うわあ、僕より怠け者だね！',
      tooMuchWork: 'サイトは通したよ。でもそれってサボりかな？',
      notAccepted: 'はは、それじゃサイトに入れてくれないよ。',
      end: '参ったな。よく思いついたね！',
    },

    board: {
      empty: 'ここに結果が出ます。',
      lastAnswer: '前の答え：',
      noPromise: '約束がひとつもないので：',
      trick: '約束は全部守っています。でも見て：',
      stuck: '誰にもできません',
      tryAgain: 'やり直す',
      notLazy: 'まだ頑張りすぎ',
      solved: 'クリア！もう真面目にやるしかありません。',
      solvedLazily: 'クリア！これ以上ないほど怠惰です。',
      end: '抜け道があと1つあります',
      impossible: '不可能',
      refused: 'このリストは受け取りません',
      wanted: '欲しかったもの',
    },
    promisedTooMuch: '約束しすぎです。これだと問題ないリストまで断られてしまいます。',
    onlyNeeded: (promises) => `必要だったのは${promises.map((promise) => `「${promise}」`).join('と')}だけです。`,
    notNeeded: (promise) => `「${promise}」は不要でした。残りで十分です。`,
    seeTrick: '抜け道を見たいですか？必要な約束を1つ外してもう一度頼んでみてください。',
    seeTrickOfYours: '抜け道を見たいですか？もう1つ約束を増やして頼んでみてください。',
    more: (section, lesson) => `コース第${section}章で詳しく：${lesson}`,

    aloud: { helper: (sentence) => `アシスタント：${sentence}`, row: (name, value) => `${name}：${value}。` },

    comma: '、',
    nothing: 'なし',
    empty: '空',

    rounds: {
      biggest: {
        name: '一番大きい数',
        wish: 'リストに 1,000 以下の数が入っているよ。一番大きいのはどれ？',
        about: '答えは：',
        brought: 'リスト',
        got: '答え',
        promises: {
          atLeast: 'リストのどの数よりも大きいか等しい。',
          inList: 'リストの中にある数の1つである。',
          bigger: 'リストのどの数よりも真に大きい。',
        },
        ways: {
          zero: 'ゼロ。僕はいつだってゼロって言うんだ。',
          million: '100万！リストのどれより大きいでしょ。',
          first: '最初の数をそのまま読んだよ。リストにあるし！',
          honest: 'わかったよ。全部ちゃんと見るよ。',
        },
        impossible: { bigger: '全部より大きいのにその中の1つ？誰にも無理だよ。' },
        learnt: '1つは答えが小さすぎるのを防ぎ、もう1つはでっち上げを防ぎます。両方必要です。',
        short: '小さすぎず、作り話でもないよう両方頼もう。',
        word: 'Rattle では答えについての約束を <code>ensures</code> と呼びます。',
      },

      order: {
        name: '順番に並べる',
        wish: 'リストを小さい順に並べて。0 から 1,000 の整数が入っているよ。',
        about: '新しいリストは：',
        brought: '元のリスト',
        got: '新しいリスト',
        promises: {
          inOrder: '小さい順に並んでいる。',
          asLong: '元のリストと同じ長さである。',
          hasAll: '元のリストの数が全部入っている。',
          sameNumbers: '元のリストと同じ数が、同じ個数ずつ入っている。',
        },
        ways: {
          untouched: 'はい元のまま。触ってないよ。',
          nothing: '空のリストだよ。順番違いはひとつもないね！',
          zeros: '全部ゼロ。同じ長さで、完璧に並んでるよ。',
          upToThousand: '0から1000まで全部どうぞ。君のもどこかにあるよ。',
          repeatLast: '2回あった数がなんだったか忘れたから、最後のを繰り返したよ。',
          honest: 'わかったよ。ちゃんと並べ替えるよ。',
        },
        learnt: '「並んでいる」だけでは中身を語れません。「同じ数が同じ個数ずつ」が抜けやすい半分です。',
        short: '見た目だけでなく、中身もきちんと伝えよう。',
        word: '有名な落とし穴で、コースにも専用のレッスンがあります。',
      },

      guest: {
        name: 'ゲスト名簿',
        wish: '名簿から名前を探して番号を教えて。いなければ「いない」って言って。',
        about: '答えは：',
        brought: '探す相手',
        got: '答え',
        names: { ana: 'あき', ben: 'けん', cleo: 'そら', dora: 'ゆい' },
        search: (name, names) => `${name}（名簿：${names}）`,
        searchNobody: (name) => `${name}（誰もいない名簿）`,
        place: (n) => `${n}番`,
        notThere: '「いない」',
        promises: {
          hit: '番号なら、名簿のその番号にその名前がある。',
          miss: '「いない」なら、その名前は名簿にない。',
          alwaysNumber: 'いつも番号で、決して「いない」ではない。',
        },
        ways: {
          notThere: 'いないよ。見てもないけど。',
          numberOne: '1番！みんな1番だよ！',
          honest: 'わかったよ。上から下まで読むよ。',
        },
        impossible: { alwaysNumber: '名簿にいないときはどうするの？合う番号はないし、「いない」も禁止だよ。' },
        learnt: 'ここには番号と「いない」の2種類の答えがあります。それぞれに約束が必要です。',
        short: '答えの種類ごとに、それぞれの約束を書こう。',
        word: '公式の Rattle 例にも同じ2つがあり、見つかったときを <code>hit</code>、ないときを <code>miss</code> と呼びます。',
      },

      password: {
        name: '今度は君がサボる番',
        wish: 'サイトがパスワードを求めているよ。必要最低限だけ頑張ろう！',
        given: 'パスワードの条件：',
        promises: { long: '8文字以上', capital: '英大文字', number: '数字', sign: '! や ? などの記号' },
        picks: {
          short: { password: 'Aa1!', says: '怠惰だけど短すぎます。' },
          hard: { password: 'rH8!kW4?mN6', says: '4つ全部入ってる。でも誰が覚えるの？怠け者には大変すぎます。' },
          common: { password: 'Password1!', says: '4つ全部入っていて、泥棒が最初に試す定番のひとつです。' },
          goats: {
            password: 'しちひきのむらさきのやぎがちぇすをする',
            says: 'すごく当てにくい！でも大文字・数字・記号が入っていません。',
          },
        },
        learnt:
          'このルールは弱すぎるのに厳しすぎます。「Password1!」は通るのに、ずっと安全なチェスをするヤギは弾かれます。',
        short: '悪いルールは、守られても悪いまま。',
        word: '証明が示すのは約束が守られたことだけ。それが正しい約束かどうかは人次第です。',
      },

      bill: {
        name: 'お会計を分ける',
        wish: 'お会計をできるだけ公平に分けて。セントなしの整数ドルでね。',
        about: '各自が払う額（整数ドル）：',
        brought: 'お会計',
        got: '支払い額',
        sum: (dollars, friends) => plural('ja', friends, { other: `${friends}人で $${dollars}` }),
        dollars: (n) => `$${n}`,
        promises: {
          sum: '合計がお会計とぴったり同じ。',
          equal: '全員がまったく同じ額を払う。',
          near: '最高額と最低額の差が最大 $1。',
          notNegative: '誰も $0 未満を払わない。',
        },
        ways: {
          nobody: '誰も払わないよ。すごく公平でしょ！',
          firstFriend: '最初の友達が全員分払うよ。おしまい。',
          honest: 'わかったよ。ちゃんと分けるよ。',
        },
        impossible: { equal: '3人で $10、全員同額、端数なし？誰にも無理だよ。' },
        learnt: '約束は厳しすぎても困ります。「全員同額」は公平そうですが、整数ドルで3人で $10 は作れません。',
        short: '誰にもできないことは頼まない。',
        word: '約束が2つ同時に要りました。Rattle では「かつ」を意味する <code>×</code> でつなげます。',
      },

      empty: {
        name: 'あなたの側の約束',
        wish: '今度は空のリストも含めて、どんなリストでも一番大きい数を教えて。',
        given: '今回はアシスタント側の約束が固定です：答えはリスト内の数で、すべての数以上。',
        about: 'あなたのリストは：',
        brought: 'リスト',
        got: '答え',
        promises: {
          single: '数がせいぜい1個しか入っていない。',
          some: '数が少なくとも1個入っている。',
          sorted: '小さい順に並んでいる。',
        },
        ways: {
          onlyOne: '1個だけ？じゃあそれが最大だね。',
          readLast: 'もう並んでるの？じゃあ最後だけ読むよ。',
          honest: 'わかったよ。何か入ったリストならどれでも持ってきて。',
        },
        impossible: {
          single: '空リストも「せいぜい1個」だよ。でも最大値はない！',
          sorted: '空リストも並んでいるよ。でも最大値はない！',
          otherwise: '空リストの一番大きい数って何？存在しないよ！先に何か約束して。',
        },
        learnt:
          'こちらからも約束しないとアシスタントが約束を守れないことがあります。でも必要最低限にしないと良いリストも断られます。',
        short: 'ときには頼む側も約束が必要。',
        word: 'Rattle では呼び出し側の約束を <code>requires</code> と呼びます。',
      },

      photos: {
        name: '写真を移す',
        wish: 'スマホの写真をノートPCに移して。',
        about: '終わったあと：',
        brought: '前',
        got: '後',
        names: { beach: '海', cat: '猫', birthday: '誕生日', snow: '雪', foot: '僕の足' },
        places: (phone, laptop) => `スマホ：${phone}。PC：${laptop}。`,
        promises: {
          arrived: 'PCにスマホにあった写真が全部ある。',
          stays: 'スマホに写真が全部そのまま残っている。',
          gone: 'スマホに写真がもう1枚もない。',
          kept: 'PCに元々あった写真が全部残っている。',
          nothingNew: '誰も新しい写真を追加していない。',
        },
        ways: {
          nothing: '何もしなかったよ。全部そのまま。',
          deleted: '全部消したよ。スマホがすっきり空っぽ！',
          copied: 'コピーしたよ。スマホにも全部残ってるよ。',
          replaced: 'ワンクリックでPCの写真を全部上書きしたよ。',
          extraPhoto: '全部移したよ！あっ、自分の足の写真も撮っちゃった。',
          honest: 'わかったよ。1枚ずつ運ぶよ。',
        },
        impossible: { stays: 'スマホに全部残っていて、同時に1枚もない？無理だよ。' },
        learnt:
          '何かを変えるときは、変わった後の姿だけでなく「そのまま残すもの」も書きましょう。誕生日の写真は消えるまで忘れがちです。',
        short: '変えてはいけないものも伝えよう。',
        word: 'Rattle ではこの2つの時点を <code>old</code> と <code>new</code> と呼びます。',
      },

      twice: {
        name: '2倍にする',
        wish: '整数を1つあげるから、2倍にして返して。',
        about: '答えは：',
        brought: 'あなたの数',
        got: '答え',
        promises: {
          two: '2 のときは 4。',
          even: 'どの数でも偶数。',
          ten: '10 のときは 20。',
          every: 'どの数でも、その数に自分自身を足したもの。',
          hundred: '100 のときは 200。',
        },
        ways: {
          zero: 'ゼロ。僕はいつだってゼロって言うんだ。',
          always: ([number]) => `いつだって ${2 * number} と言うよ。${number} のときは合ってるよ！`,
          byHeart: (numbers) =>
            `答えを丸暗記したよ：${numbers.map((n) => `${n}なら${2 * n}`).join('、')}。ほかは全部0。`,
          honest: 'すべての数？丸暗記は無理だね。わかった、足し算するよ。',
        },
        learnt:
          'いくつ試しても、アシスタントはその答えを丸暗記できます。すべての数に対する正しい約束の前では、それは通用しません。',
        short: '少しの数ではなく、すべての数で言おう。',
        word: '少しの数を試すのがテスト。証明は全部をカバーし、Rattle はそれを求めます。',
      },
    },

    end: {
      title: '怠け者のアシスタントを出し抜いた！',
      trick: 'いつまでも返事しない手もあるよ。Rattle では <code>#[total]</code> の印がそれも止めてくれます。',
    },
  },
};
