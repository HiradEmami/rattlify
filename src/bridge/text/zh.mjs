// “五种语言，一座桥”页面的简体中文文本。
// 语言名称、代码与程序输出（undefined, IndexError, panicked, 1234）保持不变。
import { plural } from '../../shared/plural.mjs';

export default {
  title: '五种语言，一座桥',
  description: '让五种编程语言走过一座缺了一块木板的桥，看看每种语言会怎么做。',
  language: '语言',
  chooseLanguage: '选择一种语言',

  bridge: {
    title: '五种编程语言走上一座桥',
    intro: '这座桥是个装了五件东西的列表，每块木板放一件。点选或划过木板看看吧。这里没有第 6 块木板。',
    shortIntro: '桥是个五项列表，没有第 6 块木板。',
    rattle: '新来的叫 Rattle。在那里你必须证明代码信守承诺，否则它永远不会变成程序。',
    sendEveryone: '把大家派往木板',
    hint: '沿着木板滑动，或在图上左右划动。',
    realLife:
      '这在现实里真的会发生。2014 年一个叫 <a href="heartbleed">Heartbleed</a> 的漏洞干的正是 C 在这里的事：读到了数据末尾之外，让攻击者无声无息地从网页服务器里抽走了密码和私钥。',

    plank: (n) => `木板 ${n}`,
    missingPlank: '木板 6（缺失）',

    found: (n) => `木板 ${n} 就在那儿，完全没问题。`,
    foundWithProof: (n) => `先证明木板 ${n} 存在，再过桥。答案一样，只是出发晚一点。`,

    missing: {
      ts: '踩着空气继续走，没有报错。只说“这里没有东西”，接下来用到它的地方会悄悄出错。',
      py: '掉了下去，但被网接住了。你会在程序运行期间发现问题。',
      rs: '一脚急刹停了下来。你会在程序运行期间发现问题。',
      c: '像梦游一样走进邻居家，随手拿走那里的东西。没有报错。',
      ra: '门卫问：“有木板 6 吗？证明给我看。”没人做得到，所以程序根本不会生成。',
    },
    wontBuild: '拒绝构建',

    prove: '证明',
    proved: '已证明',

    spoken: (name, result, sentence) => `${name}：${result}。${sentence}`,
    allFound: (n, value) => `木板 ${n}：五种语言都返回了 ${value}。`,
    allMissing: '木板 6：TypeScript，undefined；Python，IndexError；Rust，panicked；C，1234；Rattle，拒绝构建。',

    soundOn: '开启声音',
    soundOff: '关闭声音',
  },

  counter: {
    title: '收费计数器没数字可用了',
    small:
      '小计数器在 255 封顶。这里 C、Rust 和 Rattle 都用它，现在已经满了。Python 和 TypeScript 默认能数得远得多。此时又来了一位行人。',
    big: '现在大家换上大计数器，设为 9,007,199,254,740,992。从这个数起，TypeScript 的普通数字再也没法加一了。',

    add: '再放一人进来',
    again: '再看一遍',
    tryBig: '试试超大数',
    trySmall: '回到 255',

    waiting: '在门口等着。',
    prove: '证明它',
    testVersion: '测试版',
    finishedVersion: '正式版',

    withSmall: {
      ts: { result: '继续计数', why: '它的普通数字远不止 255。' },
      py: { result: '继续计数', why: '它的整数几乎永远装得下。' },
      rs: { result: '看版本', why: '测试版会报错停下；正式版则会绕回零。' },
      c: { result: '绕回零', why: '计数器直接翻回 0，不会通知任何人。' },
      ra: { result: '拒绝构建', why: '装不下再加一个，所以程序根本不会生成。' },
    },
    withBig: {
      ts: { result: '纹丝不动', why: '这个数和下一个数在它看来一模一样，也不报错。' },
      py: { result: '正确', why: '它的数字需要多大就能长多大。' },
      rs: { result: '正确', why: '换用更大的计数器。' },
      c: { result: '正确', why: '换用更大的计数器。' },
      ra: { result: '正确', why: '换用更大的计数器，并在证明结果装得下之后。' },
    },
    named: (name, result) => `${name}：${result}`,
    spoken: (name, result) => `${name}：${result}。`,
  },

  judge: {
    title: '没有崩溃，但答案错了',
    wrong:
      '任务是把皇冠戴在更大的数上。这里 x 是 3、y 是 7，可代码写着：若 x 小于 y，就答 x。哎呀，把两个答案写反了！把皇冠拖到另一棵仙人掌上来修好它。',
    right:
      '任务是把皇冠戴在更大的数上。这里 x 是 3、y 是 7，现在代码写着：若 x 小于 y，就答 y。皇冠稳稳戴在 7 上。拖回去能再看一遍那个错误。',
    withMistake: '带错误版',
    corrected: '已修正版',
    drawing: '两棵仙人掌，矮的标着 3，高的标着 7，还有一顶金皇冠。',

    no: '不行',
    sign: (name, answer) => `${name}举牌：${answer}`,
    wrongVerdict:
      '四位评委都把皇冠给了小的那棵。程序照跑不误，没人报错也没人警告。只有 Rattle 拒绝，因为有人写下过承诺“答案是较大的那个数”，而代码违背了它。',
    rightVerdict: '把两个答案换回来，五位就都同意选 7 了。Rattle 重新对照承诺检查代码，这次顺利生成程序。',
  },

  stars: {
    title: '这 65,536 颗星里藏着一个 bug',
    intro:
      '每颗星代表可以传给那段小代码的一对数字（从 0,0 到 255,255）。这次只有一对算错了。一次测试查一颗星。抹过夜空来测试摸到的星星，试着把它找出来吧。',
    oneTest: '测 1 次',
    hundredTests: '测 100 次',
    prove: '证明它',
    again: '藏个新 bug',
    drawing: '包含 65,536 颗星的夜空，每颗星代表一对可能的输入。',

    noTests: '还没有运行测试。',
    newBug: '新 bug 藏好了，还没开始测试。',
    share: (part, digits) =>
      part.toLocaleString('zh-Hans', {
        style: 'percent',
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }),
    oneTested: (x, y, answer, tests, share) =>
      `${x} 和 ${y} 哪个大？它答了 ${answer}，正确。已检查 65,536 中的 ${tests.toLocaleString('zh-Hans')} 颗（${share}）。`,
    hundredTested: (tests, share) =>
      `100 次随机测试全部正确。已检查 65,536 中的 ${tests.toLocaleString('zh-Hans')} 颗（${share}），bug 还在外面。`,
    rubbed: (tests, share) =>
      plural('zh', tests, {
        other: `已测 ${tests.toLocaleString('zh-Hans')} 次，全部正确，占夜空的 ${share}。bug 还在外面。`,
      }),
    found: (tests) => plural('zh', tests, { other: `运气真好，测了 ${tests.toLocaleString('zh-Hans')} 次就找到了！` }),
    unlikely: '本来概率可低极了。',
    bug: (x, y, wrong) => `${x} 和 ${y} 哪个大？<br>它答了 ${wrong}，错了！`,
    proving: '正在证明：一次性覆盖所有星星。',
    proofFails:
      '证明失败，所以程序不会生成。65,536 颗星计算机一眨眼就能全试完，可更大的数字组合就实在太多了。证明能一次覆盖全部。难处在于：必须有人写下承诺和证明。',
  },

  when: {
    title: '你什么时候会发现？',
    intro: '同样的三个错误，按何时告诉你来分类。坏数字就像你选木板那样，要等程序跑起来才出现。',
    mistake: '错误',
    before: '运行之前',
    during: '运行期间',
    never: '没人告诉你',
    spokenBefore: '运行之前：',
    spokenDuring: '运行期间：',
    spokenNever: '没人告诉你：',
    plank: { title: '缺失的木板', text: '在五个元素的列表里索取第 6 个。' },
    counter: { title: '满了的计数器', text: '给 255 加 1。Python 和 TypeScript 直接数到 256，所以不算错。' },
    crown: {
      title: '戴错的皇冠',
      text: '运行毫无故障却挑了较小的数。Rattle 能抓到全因有人写下了承诺；其他语言写测试也能抓到，但这里没人写。',
    },
    testVersion: '测试版',
    finishedVersion: '正式版',
    noOne: '无',
    others:
      '我们特意挑了三个容易溜过去的错。TypeScript 和 Rust 在运行前就能拦住很多别的错，比如把文本和数字混用。如果把坏数字直接写死在代码里，Rust 也会拒绝构建。',
    honest:
      '五种语言都是我们亲手运行过的。对于 Rattle，我们从 Anthropic 的源码构建了编译器并把这三个错误交给它，它全都拒绝了。Rattle 来自 Anthropic。',
  },

  price: {
    title: '那为什么不是人人都用 Rattle？',
    intro:
      '因为写证明需要花工夫，而且 Rattle 还是个实验项目。制作者明言它存在已知漏洞、不再维护，别用于真实产品。下面是挑较大数的代码，Rattle 版本取自官方指南并分成四部分。',
    hours: '4–6 小时',
    hoursText: '用来从源码构建 Rattle。你可以用 <a href="compiler">Rattlify 提供的 x86-64 Linux 下载版</a>跳过这一步。',
    computersText: '程序能运行的电脑类型：仅限 64 位 Linux。不支持 Windows、Mac 和手机。其他语言几乎到处都能跑。',
    packagesText: '程序员叫作包的现成组件公共集合。另外四种都拥有极其庞大的生态。',
    lines: (name, n) => plural('zh', n, { other: `${name}，${n} 行` }),
    parts: { code: '代码', promise: '它做出的承诺', meaning: '“larger” 的含义', proof: '信守承诺的证明' },
  },

  pick: {
    title: '你该派谁过桥？',
    intro: '这里是 Rattle 唯一能在程序诞生前拦住全部三个错误。代价是得有人写承诺和证明，而且它目前仍只是实验。',
    cards: {
      ts: '网站与网页应用。它会转成所有浏览器都能跑的 JavaScript，并在敲代码时帮你发现类型混用。',
      py: '脚本、数据与 AI。把想法最快变成可用程序的好帮手。',
      rs: '既要快又要安全、今天就能给真实用户使用的软件。',
      c: '微型设备、操作系统，以及海量已有的 C 代码资产。',
      ra: '学习与尝试。如果由 AI 写代码，证明可以替你把关。切勿用于真实产品。',
    },
  },

  footer: {
    start: '回到首页',
    title: '这些结果是怎么测出来的',
    notes: [
      '我们于 2026 年 12 月 18 日使用 Python 3.12、Node 24（用于 TypeScript）、Rust 1.100 和 clang 19（用于 C）真实跑出了这些错误。坏数字是在运行期间从外部输入的，页面上的结果就是真实输出。在 C 里越界读取什么都可能发生：这里返回了隔壁的数字，换一天也可能直接崩溃。',
      '我们于 2026 年 12 月 29 日使用自己从 Anthropic 源码构建的编译器真实运行了 Rattle。我们把这三个错误各自写成了 Rattle 小程序：编译器拒绝了全部三个，而在把错误改正后，三个程序全都构建通过。<a href="checked">报告</a>里保留了编译器自己的原话。本页关于 Rattle 的其余内容来自<a href="guide">它的指南</a>、<a href="reference">参考手册</a>和<a href="trust">需要信任的清单</a>。',
      '这里均使用各语言的默认设置。当然有更严格的选项：TypeScript 能提前警告缺失的列表项，且新项目的默认配置已开启该项；C 的构建工具也带有检查模式；Rust 测试版（debug）会在计数器满时停下，正式版（release）同样可以开启。',
      'Rattle 也有更宽松的类似 Rust 的模式，在那个模式下缺失元素或计数器溢出只会在运行期停下程序。',
      'Rust（Verus、Kani）和 C（Frama-C）也存在独立的证明工具。',
      '证明只覆盖你写下来的承诺。如果承诺本身错了，证明出来的程序也是错的。',
      '本页面为非官方页面，并非由开发 Rattle 的 Anthropic 公司制作，也未经其审核。',
    ],
  },
};
