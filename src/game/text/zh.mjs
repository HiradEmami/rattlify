// 游戏 Stampede! 的简体中文文本。Stampede!、Ra、Rattle 以及代码（x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede）保持不变。
import { plural } from '../../shared/plural.mjs';

export default {
  language: '语言',

  title: 'Stampede! 关于证明的小游戏',
  description: '数字沿道路狂奔而来。在它们到达桥之前点下违反规则的数字。直到 256 个一起涌来，只有证明才能帮忙。',

  intro: '点下违反规则的数字，<span>在它们到达桥之前。</span>',
  play: '开玩',
  endlessRounds: '无尽模式',
  puzzles: '改成安静解谜',
  startPage: '首页',

  noScript: { why: '本游戏需要 JavaScript，但你的浏览器禁用了它。', link: '回到首页' },

  labels: { canvas: '通往大桥的道路，上面有带编号的奔跑者', otherPages: '其他页面', pause: '暂停' },

  script: {
    sound: '音效',
    slower: '跑慢一点',
    best: (score) => `你的最高分是 ${score} 分。`,

    prove: {
      button: '证明它！',
      done: '已证明',
      ready: '证明它',
      notReady: (written, all) => `证明它。已完成证明的 ${written} / ${all} 部分`,
    },

    planks: (left, all) => `还剩 ${left} / ${all} 块木板`,
    across: (n) => `${n} 已过桥`,

    rules: {
      small: {
        title: (n) => `小于 ${n}`,
        road: (n) => `小于${n}`,
        no: (x, n) => `${x} 不小于 ${n}。`,
        yes: (x, n) => `${x} 小于 ${n}。`,
        explain: (n) => `x 是奔跑者身上的数字。大桥要求 x 小于 ${n}。`,
      },
      upto: {
        title: (n) => `${n} 或更小`,
        road: (n) => `至多${n}`,
        no: (x, n) => `${x} 大于 ${n}。`,
        yes: (x, n) => `${x} 小于 ${n}。`,
        allowedNow: (n) => `现在允许 ${n} 通过了。`,
        equal: (n) => `${n} 不大于 ${n}。`,
        explain: (n) => `≤ 表示“小于或等于”，所以 ${n} 也能过桥。`,
      },
      not: {
        title: (n) => `除了 ${n} 都可以`,
        road: (n) => `非${n}`,
        no: (n) => `${n} 是唯一不能过桥的数字。`,
        yes: (x, n) => `${x} 不是 ${n}。`,
        explain: (n) => `≢ 表示“不等于”。只需把 ${n} 拦在外面。`,
      },
      even: {
        title: '只允许偶数',
        road: '偶数',
        no: (x) => `${x} 是奇数。`,
        yes: (x) => `${x} 是偶数。`,
        explain: '偶数以 0、2、4、6 或 8 结尾。% 是余数：7 % 2 是 1，8 % 2 是 0。≡ 表示“等于”。',
      },
      tens: {
        title: '只允许 0、10、20 …',
        road: '0,10,20…',
        no: (x, digit) => `${x} 以 ${digit} 结尾，不是 0。`,
        yes: (x) => `${x} 以 0 结尾。`,
        zero: '0 % 10 等于 0。',
        explain: '这些数以 0 结尾。% 是余数：25 % 10 是 5，30 % 10 是 0。≡ 表示“等于”。',
      },
      between: {
        title: (a, b) => `从 ${a} 到 ${b}`,
        road: (a, b) => `${a}~${b}`,
        tooSmall: (x, a) => `${x} 小于 ${a}。`,
        tooBig: (x, b) => `${x} 大于 ${b}。`,
        yes: (x, a, b) => `${x} 在 ${a} 到 ${b} 之间。`,
        explain: '两条规则之间的 × 表示“且”，两者必须同时成立。',
      },
      place: {
        title: (last) => `位置 0 到 ${last}`,
        road: (last) => `0~${last}`,
        no: (i, last) => `没有位置 ${i}，最后一个是 ${last}。`,
        yes: (i) => `位置 ${i} 在列表内。`,
        explain: (count, last) => {
          const inWords = { 3: '三', 4: '四', 5: '五', 6: '六', 7: '七' }[count];
          return `每个奔跑者都有个加粗的位置编号。我们从 0 开始数，所以${inWords}个位置的最后一个是 ${last}。`;
        },
      },
      sum: {
        title: '相加不超过 255',
        road: '和≤255',
        no: (a, b, sum) => `${a} + ${b} 等于 ${sum}，超过了 255。`,
        yes: (a, b, sum) => `${a} + ${b} 只有 ${sum}。`,
        explain: '每个奔跑者有两个数。u8 最大是 255，所以 a + b 超过就装不下。',
      },
      order: {
        title: '第一个不比第二个大',
        road: 'low, high',
        no: (a, b) => `${a} 大于 ${b}。`,
        yes: (a, b) => `${a} 小于 ${b}。`,
        equal: (a) => `${a} 和 ${a} 相等，没问题。`,
        explain: '每个奔跑者有 low 和 high 两个数。≤ 允许相等的通过。',
      },
      nobody: {
        title: '小于 0',
        road: '小于0',
        no: (x) => `${x} 不小于 0，没有谁小于 0。`,
        explain: '点击前先想想，这里谁能过桥呢？',
        after: '没人能过桥。一条谁都满足不了的规则，就算证明完美也没用。',
      },
      everybody: {
        title: '255 或更小',
        road: '至多255',
        yes: (x) => `${x} 没问题。u8 永远不会大于 255。`,
        explain: '点击前先想想。x 是 u8，范围在 0 到 255。',
        after: '大家都能过桥：u8 从不会超过 255。这条规则等于什么也没要求。',
      },
    },

    pops: {
      close: (points) => `好险！+${points}`,
      saved: (points) => `呼！+${points}`,
      double: (points) => `双杀！+${points}`,
      strike: (points) => `全倒！+${points}`,
      oops: '哎呀！',
      lazy: (points) => `刚好够！+${points}`,
      turnBack: (n, points) => plural('zh', n, { other: `拦回 ${n} 个！+${points}` }),
    },

    say: {
      stop42: { tap: '拦住 42！点它一下。', keys: '拦住 42！按 ↓ 键。' },
      let3Cross: '对！接下来是 3，它小于 10，放它过去。',
      keep3: '别点，让 3 过去！它小于 10。',
      lessonDone: '很好！每次命中都能帮我争取写证明的时间。快拦住违反规则的！',

      waves: [
        '点掉所有违反规则的数字！',
        '在黄线上命中可以拿更高分！',
        '打中前面的会顺便撞倒后面的坏数字。',
        '注意看最后一位数字。',
        '小心，有些家伙会换道。',
      ],

      proofAsGift: '我的证明写好了！它们来了 …',
      tooMany: { tap: '太多了！快按“证明它”。', keys: '太多了！快按空格键。' },
      proofReady: { tap: '证明准备好了，快按“证明它”！', keys: '证明准备好了，快按空格键！' },
      proofStillReady: { tap: '证明还在这儿呢，快按“证明它”！', keys: '证明还在这儿呢，快按空格键！' },
      proved: '证明通过！只有好数字能穿过新的“if”。点它们还能拿加分！',

      sorry: (number, why) => `抱歉，${number}！${why}`,
      unchecked: (why) => `桥自己不检查。${why}`,
      hidden: '等等！我还看不见这个数字。',

      lazy: (points) => `那个慢吞吞的本来就能过。耐心等待 +${points} 分！`,
      boxesFell: (last) => `有格子掉下去了！现在最后位置是 ${last}。`,

      wellDone: ['干得好！', '漂亮！', '大桥完好无损！'],
      didNotLook: '瞧见没？我连一个也没亲眼盯过。',
      mendedPlank: '我帮你修好了一块木板。',
      mendedCracks: '我把裂缝补好了。',
      mendedRound: '零失误！给你修好点东西。',

      allAtOnce: '全部 256 个一起来了！快点！',
      smallerThan200: (x) => `${x} 小于 200！`,
      stop: (caught) => `停！56 个里你拦住了 ${caught} 个。靠手绝对拦不住，用证明吧！`,
      openRoad: '证明通过！“if”把坏数字全打发回家了，再也没人需要盯着看。',
    },

    cards: {
      sign: {
        over: '大桥要求',
        mayCross: '可过桥',
        tapIt: '点它！',
        keys: '按键：← ↓ → 拦截对应车道的第一个。空格为“证明它”。',
        go: '出发！',
      },
      pause: {
        title: '已暂停',
        rules: '点下违反规则的奔跑者。在黄线上命中得分最高。点错好数字会裂开木板。',
        proof: '每次命中都会给 Ra 时间写证明。准备好后就按“证明它”。',
        keys: '按键：← ↓ → 拦截车道第一个。空格为“证明它”，P 暂停。',
        goOn: '继续',
        stop: '结束这局',
      },
      lost: {
        title: '桥塌了',
        tappedGoodOne: (why) => `你点到了一个好数字。${why}`,
        again: (wave) => `重玩第 ${wave} 波`,
        back: '回到开头',
        newBest: (round) => `新纪录！你闯到了第 ${round} 回合。`,
        notBest: (round, missing, points) =>
          plural('zh', missing, { other: `你闯到了第 ${round} 回合。再拿 ${points} 分就破纪录了！` }),
        playAgain: '再玩一次',
      },

      big: {
        ready: '你真厉害！但 u8 可以是 0 到 255 中的任意数，现在 256 个要<strong>同时</strong>冲过来了。',
        start: '放马过来！',
      },
      fail: {
        stamp: '构建失败',
        why: '<code>cross</code> 要求 <code>x &lt; 200</code>，并由调用方保证。<code>stampede</code> 没有保证，什么 x 都收，所以构建会直接停下，程序根本启动不了。',
        check: '先用“if”检查',
      },
      builds: {
        stamp: '构建成功',
        why: '在 <code>if</code> 里面，x 一定小于 200。仅凭这一条理由，证明在所有人出发前就一次性搞定了全部 256 个数字。',
        open: '开放通道！',
      },
      end: {
        title: '200 个全部过关！',
        missed: (watched, missed) => {
          const runners = plural('zh', watched, { other: `${watched} 个奔跑者` });
          const badOnes = plural('zh', missed, { other: `${missed} 个坏数字` });
          return `你亲手盯着看了 ${runners}，漏掉了 ${badOnes}。`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('zh', watched, { other: `${watched} 个奔跑者` });
          const goodOnes = plural('zh', stopped, { other: `${stopped} 个好数字` });
          return `你亲手盯着看了 ${runners}，坏数字一个没漏，但误拦了 ${goodOnes}。`;
        },
        perfect: (watched) => {
          const runners = plural('zh', watched, { other: `${watched} 个奔跑者` });
          return `你亲手盯着看了 ${runners}，一个也没漏！眼力真棒！`;
        },
        caughtAll: '最后一回合你甚至拦住了全部 56 个坏数字，太强了！不过有了“if”，根本不用那么累。',
        caughtSome: (caught, rest) =>
          `最后一回合你拦住了 56 个坏数字里的 ${caught} 个。剩下 ${rest} 个全被“if”打发回家，没人需要盯着。`,
        caughtNone: '最后一回合“if”把 56 个坏数字全部打发回家，没人需要盯着。',
        proof: (lastRound) => `${lastRound} Ra 在所有人出发前就完成了证明，同样的证明连几十亿个也能守住。`,
        inARow: '最高连击',
        keepGoing: '继续挑战',
        learn: '学习 Rattle',
      },

      pick: {
        over: (round) => `第 ${round} 回合`,
        title: '选哪块路牌？',
        faster: '每回合都会更快。零失误通关后我会帮你修一块木板。',
        normal: '普通得分',
        double: '双倍得分',
        stop: '就此止步',
      },

      score: '得分',
      bestScore: '你的最高分',
    },

    copy: {
      button: '复制我的成绩',
      done: '已复制',
      failed: '复制失败',
      lost: (score, round, number) =>
        `我在 Stampede! 拿了 ${score} 分，打到第 ${round} 回合，最后栽在 ${number} 手里。你能赢过我吗？`,
      won: (watched, missed) =>
        `我在 Stampede! 盯着看了 ${watched} 个奔跑者，漏掉了 ${missed} 个。而证明一个也没看，也一个没漏。`,
    },
  },
};
