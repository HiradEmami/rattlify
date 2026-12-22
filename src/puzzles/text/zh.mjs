// 谜题页面的简体中文文本。Rattle、Stampede! 和 <code>…</code> 里的代码保持不变。
import { plural } from '../../shared/plural.mjs';

export default {
  language: '语言',

  title: '智取偷懒小帮手',
  description: '八道关于承诺的安静谜题。偷懒小帮手会用最省力的方式兑现你的每一条承诺。你能提出对的承诺吗？',

  heading: '智取偷懒小帮手',
  how: '八道安静的谜题。小帮手会用最少的力气守住每条承诺，想办法逼它认真干活吧！',
  noScript: '这些谜题需要 JavaScript，但你的浏览器禁用了它。',

  puzzles: '谜题列表',
  answer: '小帮手的回答',

  end: {
    text: '当 AI 写代码、计算机查证明时，留给人的工作就只剩一件：提出对的要求。你刚刚练的就是这件事。',
    course: '学习 Rattle',
    bridge: '五种语言，一座桥',
    again: '从头再玩一次',
  },

  footer: {
    fair: '小帮手在每道题里都会几个小聪明。你的浏览器真的会从最偷懒的开始逐个拿小例子测试，然后展示第一个满足全部承诺的做法。',
    game: '玩 Stampede!',
    start: '回到首页',
  },

  script: {
    puzzle: (n, name) => `谜题 ${n}：${name}`,
    solvedPuzzle: (n, name) => `谜题 ${n}：${name}（已解开）`,
    count: (solved, all) => `已解开 ${solved} / ${all}`,

    wish: (wish) => `<span class="who">你的要求：</span>“${wish}”`,
    question: { usual: '你希望它做出哪些承诺？', youPromise: '作为交换，你承诺什么？', youAreLazy: '你会输入什么？' },

    button: { ask: '问小帮手', type: '输入它', next: '下一题', finish: '完成' },

    helper: {
      asleep: '呼噜… 准备好了再叫醒我。',
      ready: '行吧，就这些吗？',
      youPromise: '我准备好了，你向我承诺什么？',
      youAreLazy: '轮到你啦！看看你能多偷懒？',
      pickOne: '先选一个！',
      lazier: '哇，你比我还懒！',
      tooMuchWork: '网站是放你过了，但这也能叫偷懒？',
      notAccepted: '哈哈，这串东西网站可不认。',
      end: '我认输，你什么都想到了！',
    },

    board: {
      empty: '这里会显示你拿到的结果。',
      lastAnswer: '上一次的回答：',
      noPromise: '你没提任何承诺，所以：',
      trick: '每条承诺都守住了，但你瞧：',
      stuck: '没人做得到',
      tryAgain: '再试一次',
      notLazy: '还不够偷懒',
      solved: '解开了！现在小帮手不得不老实干活。',
      solvedLazily: '解开了！懒到极致了。',
      end: '还剩一招小聪明',
      impossible: '不可能',
      refused: '这个列表我不收',
      wanted: '你想要的是',
    },
    promisedTooMuch: '你承诺得太多了，现在小帮手可以把本来好好的列表也拒掉。',
    onlyNeeded: (promises) => `其实你只需要${promises.map((promise) => `“${promise}”`).join('和')}。`,
    notNeeded: (promise) => `你不需要“${promise}”，其余的就够了。`,
    seeTrick: '想看它耍小聪明吗？拿掉一条必需的承诺再问一次。',
    seeTrickOfYours: '想看小聪明吗？再多承诺一件事，然后重新问。',
    more: (section, lesson) => `课程第 ${section} 章有更多内容：${lesson}`,

    aloud: { helper: (sentence) => `小帮手说：${sentence}`, row: (name, value) => `${name}：${value}。` },

    comma: '、',
    nothing: '无',
    empty: '空',

    rounds: {
      biggest: {
        name: '最大的数',
        wish: '我的列表里有不超过 1,000 的数，哪个最大？',
        about: '答案是：',
        brought: '你的列表',
        got: '答案',
        promises: {
          atLeast: '它至少不小于列表里的每个数。',
          inList: '它是列表里原本就有的数。',
          bigger: '它严格大于列表里的每个数。',
        },
        ways: {
          zero: '零。我永远只说零。',
          million: '一百万！保证压过你列表里的所有数。',
          first: '我就念第一个数，它确实在列表里呀！',
          honest: '好吧，我老老实实看完整个列表。',
        },
        impossible: { bigger: '比所有数都大，还要是其中之一？没人做得到。' },
        learnt: '一条承诺防止答案太小，另一条防止瞎编。这两半你都需要。',
        short: '两半都要提：不能太小，也不能瞎编。',
        word: '在 Rattle 中，关于返回结果的承诺叫作 <code>ensures</code>。',
      },

      order: {
        name: '排好顺序',
        wish: '把我的列表从小到大排好序，里面是 0 到 1,000 的整数。',
        about: '新列表：',
        brought: '你的列表',
        got: '新列表',
        promises: {
          inOrder: '它从小到大排好序。',
          asLong: '它和旧列表一样长。',
          hasAll: '它包含旧列表里的每一个数。',
          sameNumbers: '它包含旧列表里相同的数，且每个出现次数也相同。',
        },
        ways: {
          untouched: '给你原列表，我根本没动过。',
          nothing: '一个空列表，里面没有任何数排错顺序！',
          zeros: '全是零，和你的一样长，顺序完美。',
          upToThousand: '从 0 到 1000 全给你，你的数肯定都在里面某处。',
          repeatLast: '有个重复的数我忘了是谁，就重复了最后一个。',
          honest: '好吧，我真的给你排一次序。',
        },
        learnt: '“有序”完全没说列表里装了什么。“相同的数、相同的次数”才是大家常忘的那一半。',
        short: '别只说看起来什么样，还要说里面必须有什么。',
        word: '这是个经典陷阱，课程里专门有一节课讲它。',
      },

      guest: {
        name: '宾客名单',
        wish: '在宾客名单里找一个名字，告诉我它的编号，或者说“不在”。',
        about: '答案是：',
        brought: '你在找',
        got: '答案',
        names: { ana: '安娜', ben: '本', cleo: '小克', dora: '朵拉' },
        search: (name, names) => `${name}（名单：${names}）`,
        searchNobody: (name) => `${name}（空名单）`,
        place: (n) => `${n} 号`,
        notThere: '“不在”',
        promises: {
          hit: '如果是编号，名单上那个编号就是这个名字。',
          miss: '如果是“不在”，名单上确实没有这个名字。',
          alwaysNumber: '永远返回编号，绝不说“不在”。',
        },
        ways: {
          notThere: '不在。我连看都没看。',
          numberOne: '1 号！人人都是 1 号！',
          honest: '好吧，我从头到尾读一遍名单。',
        },
        impossible: { alwaysNumber: '要是名字不在名单里呢？那哪个编号都不对，你又不准我说“不在”。' },
        learnt: '这里有两种结果：编号和“不在”。每种结果都需要自己的承诺。',
        short: '每种可能的结果都要有自己的承诺。',
        word: '一个官方 Rattle 示例正是这两条承诺：找到叫 <code>hit</code>，没找到叫 <code>miss</code>。',
      },

      password: {
        name: '轮到你偷懒了',
        wish: '网站要你设个密码，只做刚好够用的最小努力！',
        given: '密码必须包含：',
        promises: {
          long: '至少 8 个字符',
          capital: '一个大写英文字母',
          number: '一个数字',
          sign: '一个符号，比如 ! 或 ?',
        },
        picks: {
          short: { password: 'Aa1!', says: '够偷懒，但太短了。' },
          hard: { password: 'tK8!vN4?wP6', says: '四项要求全满足了。可谁记得住？对偷懒小帮手来说太费劲了。' },
          common: { password: 'Password1!', says: '四项要求全满足，而且是盗号者最先试的密码之一。' },
          goats: { password: '七只紫色山羊在客厅下国际象棋', says: '这密码真的超难猜！可惜没有大写字母、数字和符号。' },
        },
        learnt: '这套规则既太弱又太死板：放行了“Password1!”，却把更难猜的“下棋山羊”挡在门外。',
        short: '坏规则就算被遵守了，也还是坏规则。',
        word: '证明只能保证承诺被兑现；承诺本身对不对，得靠你来把关。',
      },

      bill: {
        name: 'AA 分账',
        wish: '尽量公平地把账单分给朋友，只用整数美元，不拆美分。',
        about: '每位朋友应付的整数美元：',
        brought: '账单',
        got: '大家付',
        sum: (dollars, friends) => plural('zh', friends, { other: `${friends} 位朋友，共 $${dollars}` }),
        dollars: (n) => `$${n}`,
        promises: {
          sum: '大家加起来正好等于账单总额。',
          equal: '每个人付得完全一样多。',
          near: '最多和最少的差距不超过 $1。',
          notNegative: '没人付少于 $0。',
        },
        ways: {
          nobody: '谁也不用付钱，太公平啦！',
          firstFriend: '第一位朋友全包了，搞定。',
          honest: '好吧，我老老实实匀一匀。',
        },
        impossible: { equal: '三位朋友分 $10，每人一模一样还不许有美分？谁也做不到。' },
        learnt: '承诺也可能太苛刻。“完全一样”听起来最公平，但三位朋友没法用整数美元凑出 $10。',
        short: '别要求谁都做不到的事。',
        word: '你同时需要两条承诺。在 Rattle 中可以用表示“且”的 <code>×</code> 把它们连起来。',
      },

      empty: {
        name: '你这一方的承诺',
        wish: '这次求任意列表里的最大数，哪怕是空列表。',
        given: '这次小帮手的承诺固定不变：答案是列表里的数，且不小于所有数。',
        about: '你的列表：',
        brought: '你的列表',
        got: '答案',
        promises: { single: '它最多包含一个数。', some: '它至少包含一个数。', sorted: '它已经从小到大排好了序。' },
        ways: {
          onlyOne: '里面只有一个数？那它就是最大的。',
          readLast: '已经排好序了？那我只看最后一个就行。',
          honest: '好吧，随便拿个非空列表来吧。',
        },
        impossible: {
          single: '空列表也满足“最多一个数”，但它还是没有最大数！',
          sorted: '空列表也算排好序的，但它还是没有最大数！',
          otherwise: '空列表里最大的数是什么？根本没有！你得先向我承诺点什么。',
        },
        learnt: '有时候你也得先做出承诺，小帮手才能兑现它的承诺。但别承诺太多，否则它可能会拒掉好好的列表。',
        short: '有时候你这一方也得做出承诺。',
        word: '在 Rattle 中，调用方做出的承诺叫作 <code>requires</code>。',
      },

      photos: {
        name: '转移我的照片',
        wish: '把手机里的照片转移到笔记本电脑上。',
        about: '完成之后：',
        brought: '转移前',
        got: '转移后',
        names: { beach: '海滩', cat: '猫咪', birthday: '生日', snow: '雪景', foot: '我的脚' },
        places: (phone, laptop) => `手机：${phone}。电脑：${laptop}。`,
        promises: {
          arrived: '电脑上拥有手机原本的每一张照片。',
          stays: '手机上依然保留着原来的全部照片。',
          gone: '手机上不再有任何照片。',
          kept: '电脑上依然保留着它原本的全部照片。',
          nothingNew: '没有人凭空添加新照片。',
        },
        ways: {
          nothing: '我什么也没干，一切都在原地。',
          deleted: '全删光了，你手机干干净净！',
          copied: '我只复制了一份，手机上也还留着呢。',
          replaced: '点一下，你的照片把电脑上原来的全覆盖了。',
          extraPhoto: '全移过去啦！哎呀，我还顺手拍了张自己的脚。',
          honest: '好吧，我一张张搬过去。',
        },
        impossible: { stays: '既要手机保留全部照片，又要手机里一张不剩？不可能。' },
        learnt: '东西发生改变时，既要说清改完后是什么样，也要说清哪些必须保持原样。直到生日照不见了大家才会想起它。',
        short: '也要说清哪些东西不能变。',
        word: '在 Rattle 中，前后这两个时刻叫作 <code>old</code> 和 <code>new</code>。',
      },

      twice: {
        name: '变成两倍',
        wish: '我给你一个整数，还给我它的两倍。',
        about: '答案是：',
        brought: '你的数字',
        got: '答案',
        promises: {
          two: '对 2 来说，结果是 4。',
          even: '对每个数来说，结果是偶数。',
          ten: '对 10 来说，结果是 20。',
          every: '对每个数来说，结果是它加上它自己。',
          hundred: '对 100 来说，结果是 200。',
        },
        ways: {
          zero: '零。我永远只说零。',
          always: ([number]) => `我永远回答 ${2 * number}。对 ${number} 来说刚好对！`,
          byHeart: (numbers) =>
            `我把答案死记硬背下来了：${numbers.map((n) => `${n}是${2 * n}`).join('、')}。其他一律是 0。`,
          honest: '每个数？那可背不下来。好吧，我老实算加法。',
        },
        learnt: '不管你试几个数字，小帮手都能把答案死背下来。但面对覆盖每个数的正确承诺，小聪明就不灵了。',
        short: '要对每个数做出承诺，而不只是几个例子。',
        word: '试几个数字叫作测试。证明则覆盖全部输入，而这正是 Rattle 的要求。',
      },
    },

    end: {
      title: '你智取了偷懒小帮手',
      trick: '我还可以干脆永远不回答。在 Rattle 中，<code>#[total]</code> 标记连这招也能拦住。',
    },
  },
};
