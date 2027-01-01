// 用例 ID、命令、代码摘录与引用的检查结果均来自 verification/，保持不变。
import { plural } from '../../shared/plural.mjs';

export default {
  title: '证明探索器',
  description: '搜索 Rattlify 记录的各项检查，查看每个用例背后的源码、编译器诊断信息与命令。',
  open: '探索这些证明',
  intro: (n) => `查看 ${n} 项已记录检查背后的代码与结果。其中一部分程序本就设计为会失败。`,
  home: '返回 Rattlify',
  theme: '切换浅色或深色模式',
  language: '语言',
  share: '分享用例',
  shareNote: '此链接会直接打开当前选中的用例，不包含你的搜索词或筛选条件。',
  fallback: '请选中并复制下方文本。',
  copy: '复制',
  copied: '已复制',
  close: '关闭',
  noScript: '请启用 JavaScript 以使用搜索功能，或直接阅读验证报告。',
  badLink: '该用例链接无效，已为你打开起始示例。',
  search: '搜索用例、代码与诊断信息',
  placeholder: '搜索用例或代码',
  tool: '按工具筛选',
  tools: { all: '全部工具', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: '按用例类型筛选',
  kinds: { all: '全部用例', proof: '证明', refusal: '预期拒绝', run: '程序运行', check: 'AnTT 检查', upstream: '上游' },
  kind: { proof: '证明', refusal: '预期拒绝', run: '程序运行', check: '检查', upstream: '上游' },
  list: '选择一个用例',
  browse: '浏览',
  count: (n) => plural('zh', n, { other: `${n} 个用例` }),
  reset: '重置',
  none: '没有匹配的用例',
  tryAgain: '试试函数名、课程 ID，或编译器报错信息里的某个词。',
  previous: '上一个用例',
  next: '下一个用例',
  pass: '用例通过',
  fail: '用例失败',
  unverified: '本次运行未验证该示例。',
  refused: '编译器按预期诊断信息拒绝了这段代码，因此该用例通过。',
  refusedTest: '编译器拒绝了该源码并输出了测试所预期的准确报错文本，因此该测试通过。',
  upstream: 'Rattle 检查了整个项目，这里展示的是课程中引用的摘录。',
  source: '源代码',
  chooseFile: '选择文件或摘录',
  copyFile: '复制源码',
  file: {
    sample: '课程示例',
    mixed: '带上下文的示例',
    context: '为本用例编写',
    copy: '复制自 Rattle',
    excerpt: '课程摘录',
  },
  full: '完整文件',
  copyNote: '运行器会从固定版本的 Rattle 中复制该文件，其内容可通过源码链接查看。',
  pathNote: '运行器会将花括号中的路径展开为你本地 Rattle 克隆仓库中的对应目录。',
  steps: '记录结果',
  checks: {
    AnTT: 'AnTT 检查',
    compile: '编译',
    proof: '带证明构建',
    run: '运行程序',
    refusal: '编译器拒绝',
    test: '上游测试',
  },
  expected: '预期',
  actual: '实际',
  outcome: { pass: '通过', fail: '失败' },
  diagnostics: '匹配的诊断行',
  output: '输出完全匹配',
  expectedOutput: '预期输出',
  constraints: '诊断检查',
  says: '必须包含的模式',
  never: '不得包含的模式',
  repeat: '复现此用例',
  guide: '编译器指南',
  prepare: '在全新检出的 Rattlify 仓库中，使用 Node.js 22 或更高版本并运行一次 <code>npm ci</code>。',
  setup:
    '按照编译器指南在 x86-64 Linux 上配置 Rattle 和 Bazel。将下方路径替换为你检出至已记录版本的干净 Rattle 克隆根目录。',
  rustSetup: '安装 Rust 编译器。这类用例不依赖 Rattle 即可独立运行。',
  anttSetup: '使用在 x86-64 Linux 上随 Rattle 构建出的 AnTT 可执行文件。将下方路径替换为你本地 Rattle 克隆的根目录。',
  warning: '该命令会更新本地的验证记录。本页面仅展示已保存的结果。',
  copyCommand: '复制命令',
  provenance: '来源与验证详情',
  notes: '用例说明',
  definition: '用例定义',
  revision: 'Rattle 版本',
  samples: '课程示例',
  bridge: '查看“五种语言，一座桥”',
  noSample: '本用例用于验证正文中的某项陈述，不对应课程中的代码示例。',
  upstreamSource: '在 Rattle 仓库中测试',
  report: '验证报告',
  record: '构建记录',
  results: '结果文件',
  more: '验证说明',
  provenanceFile: '摘录来源',
  replacement: (id, before, after) => `在 ${id} 中，运行器会将 ${before} 替换为 ${after}。`,
  names: {
    'accept-order': '正好等于上限',
    'accept-order-strict': '更严格的订单上限',
    'add-bonus-checked': '相加前先检查',
    'add-bonus-plain': '两个 u8 相加',
    'add-bonus-requires': '要求调用者限制总和',
    'add-bonus-wider': '换用更大的类型相加',
    'add-bonus-wrapping': '让总和回绕',
    'add-ten': '承诺加十',
    'answer-program': '打印 42 的程序',
    'antt-functions': 'AnTT 中的两个函数',
    'antt-sum': '证明关于求和的引理',
    average: '安全的平均值',
    'average-plain-body': '先相加再相除',
    'bridge-big-counter': '更大的桥头计数器',
    'bridge-full-counter': '已满的桥头计数器',
    'bridge-max': '选出较大的数',
    'bridge-max-swapped': '对调 max 的两个答案',
    'bridge-missing-plank': '缺失的木板',
    'bridge-plank-in-range': '让木板编号在范围内',
    'clear-both-clauses': '计数并清空列表',
    'clear-both-clauses-lazy': '不清空原列表',
    'clear-count-only': '只承诺返回数量',
    digits: '没有上界的折半循环',
    'digits-solved': '为折半循环加上界',
    'find-lazy': '根本不查找的搜索',
    'find-lazy-both-clauses': '补上缺失的搜索子句',
    'hello-project': '构建 hello 项目',
    'is-small': '用 ltb 做比较',
    'is-sorted': '检查排序顺序',
    largest: '找出最大的元素',
    'least-by-hand': '手工证明 min',
    'least-default-tactic': '用默认策略证明 min',
    'least-swapped': '对调 min 的两个答案',
    'pattern-any-some': '模式里的普通变量名',
    'pattern-equation': '改用等式',
    'pattern-equation-other': '返回不同的值',
    'rattle-bank': '银行程序',
    'rattle-cancel': '取消程序',
    'rattle-cards': '卡牌 trait',
    'rattle-cat': 'cat 程序',
    'rattle-claims': '证明项中的断言',
    'rattle-clauses': '手工子句',
    'rattle-counter': '计数器程序',
    'rattle-counters': '证明项中的计数器',
    'rattle-elements': '证明项中的元素',
    'rattle-errors-bodies': '函数体中的错误',
    'rattle-errors-rs-contracts': 'Rust 方言契约中的错误',
    'rattle-hello': 'Rattle 的 hello 程序',
    'rattle-invariants': '证明项中的不变式',
    'rattle-linear': '线性类型',
    'rattle-operations': '运算程序',
    'rattle-separate-a': '分离编译',
    'rattle-slots': '手工槽位',
    'rattle-stack': '栈示例',
    'rattle-word-frequency': '词频统计',
    'rust-borrowing': '借用字符串',
    'rust-grade': '打印成绩等级',
    'rust-moved-value': '借用已移动的值',
    'rust-shapes': '图形与 Option',
    'rust-total': '汇总三笔金额',
    'rust-total-checked': '检查每一次加法',
    'share-two-goals': '剩下两个未关闭目标',
    'share-with-nobody': '无人可分',
    sift: 'sift 项目',
    'sift-below-append': '添加归纳法引理',
    'sift-count-small': '统计更小的元素',
    'sift-keeps-equal': '保留等于上限的元素',
    'sift-one-goal-left': '留下一个未关闭目标',
    'sift-skips-positions': '隔一个位置跳一次',
    'sift-without-miss': '删掉 miss 子句',
    'take-first': '从开头取出元素',
    'three-propositions': '三条命题',
    'withdraw-below-zero': '取款超过余额',
  },
  summaries: {
    'accept-order': '练习“正好等于上限”中课程原样展示的函数。',
    'accept-order-strict':
      '有人把 <= 改成 < 之后的同一个函数。课程指出它依然能通过。由于课程只展示了第一种写法，这里给出了完整文件。',
    'add-bonus-checked': '同一课里的“检测溢出”方案。',
    'add-bonus-plain': '“三种回答方式”一课中的第一个函数：对两个 u8 直接做 + 运算，没有任何说明表明和不会溢出。',
    'add-bonus-requires': '同一课里的“要求调用者”方案。',
    'add-bonus-wider': '“三种回答方式”一课用文字提到的第四种方案：把两个 u8 当作 u16 来相加。课程指出这样绝不会溢出。',
    'add-bonus-wrapping':
      '同一课里的“改变含义”方案。课程指出这里没有任何需要证明的内容，因此这个 crate 根本没有证明文件。',
    'add-ten': '“函数的承诺：ensures”一课中的函数，单独放在一个 crate 里，证明文件只用默认策略。',
    'answer-program':
      '“panic 与死循环”一课中的程序：一个带契约的全函数，以及打印其结果的 main 函数。它必须连同证明一起构建通过，并输出 42。',
    'antt-functions': '“从零开始学 AnTT”一课中的两个函数，上方加上了一行用于导入它们所用数字和两个运算符的语句。',
    'antt-sum':
      '“用归纳法写引理”一课末尾注释所描述的内容，仅使用 AnTT：导入语句、“关于列表的规约”一课里的 sum 规约，以及 AnTT 官方指南中的引理。antt 在不加 --allow-holes 的情况下检查该文件，因此只要有空洞就会失败。',
    average: '“练习：正确的平均值”一课的参考解答。',
    'average-plain-body':
      '“练习：正确的平均值”一课对最直觉写法的说明：(a + b) / 2 会留下一个未关闭目标，要求证明 a + b 不会溢出。由于课程只展示了能通过的函数体，这里给出了完整文件。',
    'bridge-big-counter':
      '“五种语言，一座桥”页面指出，换用更大的计数器并证明结果装得下之后，Rattle 会正确继续计数。这里计数器是 u64，函数要求调用者保证再加一不会溢出。',
    'bridge-full-counter':
      '“五种语言，一座桥”页面的第二个错误（页面中未展示其 Rattle 代码）：对 u8 计数器加 1，但没有任何条件保证它小于 255。页面指出 Rattle 会拒绝构建。',
    'bridge-max':
      '“五种语言，一座桥”页面里的 Rattle 程序：来自 Rattle 官方指南的示例，按指南的方式把页面展示的四部分（代码、承诺、含义、证明）拼合在一起。页面指出，只要代码信守承诺，程序就能顺利生成。',
    'bridge-max-swapped':
      '“五种语言，一座桥”页面的第三个错误：把 max 的两个答案写反了，导致代码挑出较小的数、违背了承诺。页面指出 Rattle 会拒绝构建。这里把证明交给默认策略，好让编译器报出未关闭的目标名。',
    'bridge-missing-plank':
      '“五种语言，一座桥”页面的第一个错误（页面中未展示其 Rattle 代码）：函数按外部传入的数字读取木板，却没有任何条件保证桥上有这么多块木板。页面指出 Rattle 会拒绝构建。“每个加号都是一个问题”一课指出，该目标以列表名命名。',
    'bridge-plank-in-range':
      '同一个函数，加上页面所要求的前提：这个数字在桥的范围之内。页面指出，Rattle 必须先证明这一点，行人才会走上存在的那块木板。所用子句来自“函数的要求：requires”一课。',
    'clear-both-clauses': '同一个练习，补上了第二条子句，并改用真正会清空列表的函数体。',
    'clear-both-clauses-lazy':
      '同时带有两条子句的契约，配上一个保留原列表不变的函数体。此时构建必须在子句 `emptied` 处失败。由于课程中未展示这个函数，这里给出了完整文件。',
    'clear-count-only':
      '“前后变化：now、old 与 new”一课中的练习“找出漏洞”：只承诺返回数量的契约，配上只返回长度却不清空列表的函数体。课程指出这样的函数会通过检查。',
    digits:
      '练习“不断折半”中课程原样展示的函数：尚未写契约、度量和不变式。Rattle 会直接拒绝它，原因只有一个：没有任何条件保证 count + 1 装得进 u32。',
    'digits-solved':
      '练习“不断折半”的完整解答：同一个函数加上 #[total]、课程给出的度量（n 本身），以及说明计数不会溢出的不变式：count + n 不超过 start。由于课程只要求用文字描述度量，这里给出了完整文件。',
    'find-lazy':
      '“过弱的契约”一课中为 find 写下的第一版契约，配上课程里给出的偷懒函数体。课程指出：“这可以通过。”函数上方的那一行像 Rattle 官方示例那样给出了 item_at 的含义。',
    'find-lazy-both-clauses':
      'find 真正的契约（包含两条子句），配上“过弱的契约”一课里的偷懒函数体。课程指出正是第二条子句拦住了偷懒函数体，因此构建必须在子句 `miss` 处失败。这里给出了完整文件。',
    'hello-project':
      '完全照搬“创建自己的项目”一课中的项目：把 MODULE.bazel 里两行中的 /home/you/rattle/rattle 替换为本机路径，加上 Rattle 的 .bazelversion 副本、hello/BUILD.bazel 以及 Rattle 自带测试里的程序。课程中的命令必须能构建并运行它，且程序要输出 hello。',
    'is-small': '同一课中用 ltb 进行比较的函数。',
    'is-sorted':
      '“每个加号都是一个问题”一课中的函数，取自 Rattle 仓库。课程在里面数出了三个问题，并说明这三个都能从循环本身推出。这里它单独放在一个 crate 里，使用默认策略且没有写不变式。',
    largest: '练习“最大的元素”中课程原样展示的函数：尚未写契约和不变式。',
    'least-by-hand': '同一个 `least` crate，整个证明文件采用“练习：验证 min”一课中的手工证明。',
    'least-default-tactic':
      '“写下第一个规约文件”与“练习：验证 min”两课中的 `least` crate：代码、规约和 Bazel 文件都与课程中一致，整个证明文件只有一行调用默认策略的代码。',
    'least-swapped':
      '“练习：验证 min”一课让读者尝试的改动：把 `least` crate 里 min 的两个分支对调，让它返回较大的数。构建必须失败，且目标 `returns` 保持未关闭。由于函数体与课程原本的不同，这里给出了完整文件。',
    'pattern-any-some':
      '“陈述为真的事实”和“容易误导的契约”两课中提到的陷阱：在模式匹配里直接写普通变量名。两个函数都返回 Some(3)，LIMIT 为 10，课程指出 Rattle 会毫无警告地接受它。',
    'pattern-equation': '“陈述为真的事实”一课给出的替代子句，用在一个确实返回该常量的函数上。',
    'pattern-equation-other':
      '把同一条子句用在返回 Some(3) 的函数上。构建必须失败，这正是等式与模式匹配的区别所在。这里给出了完整文件。',
    'rattle-bank':
      'Rattle 自带的程序 tests/first_programs/bank，与 Rattle 仓库中的原样一致。课程展示了其文件中的 3 处摘录。第一步连同证明一并构建该程序；第二步运行 Rattle 自带的测试，执行程序并将其退出状态和输出与仓库的预期进行比对。',
    'rattle-cancel':
      'Rattle 自带的程序 tests/programs/cancel，与 Rattle 仓库中的原样一致。课程展示了其文件中的 1 处摘录。第一步连同证明一并构建该程序；第二步运行 Rattle 自带的测试，执行程序并将其退出状态和输出与仓库的预期进行比对。',
    'rattle-cards':
      'Rattle 自带的 crate tests/programs/impl_trait/cards，与 Rattle 仓库中的原样一致。课程展示了其文件中的 1 处摘录。构建过程会检查该 crate 的契约、证明和类型。',
    'rattle-cat':
      'Rattle 自带的程序 tests/programs/cat，与 Rattle 仓库中的原样一致。课程展示了其文件中的 1 处摘录。第一步连同证明一并构建该程序；第二步运行 Rattle 自带的测试，执行程序并将其退出状态和输出与仓库的预期进行比对。',
    'rattle-claims':
      'Rattle 自带的 crate compiler/proving/proof-terms/tests/examples/claims，与 Rattle 仓库中的原样一致。课程展示了其文件中的 2 处摘录。构建过程会检查该 crate 的契约、证明和类型。',
    'rattle-clauses':
      'Rattle 自带的 crate tests/programs/by_hand/clauses，与 Rattle 仓库中的原样一致。课程展示了其文件中的 4 处摘录。构建过程会检查该 crate 的契约、证明和类型。',
    'rattle-counter':
      'Rattle 自带的程序 tests/programs/counter，与 Rattle 仓库中的原样一致。课程展示了其文件中的 2 处摘录。第一步连同证明一并构建该程序；第二步运行 Rattle 自带的测试，执行程序并将其退出状态和输出与仓库的预期进行比对。',
    'rattle-counters':
      'Rattle 自带的 crate compiler/proving/proof-terms/tests/examples/scalars/counters，与 Rattle 仓库中的原样一致。课程展示了其文件中的 1 处摘录。构建过程会检查该 crate 的契约、证明和类型。',
    'rattle-elements':
      'Rattle 自带的 crate compiler/proving/proof-terms/tests/examples/elements，与 Rattle 仓库中的原样一致。课程展示了其文件中的 2 处摘录。构建过程会检查该 crate 的契约、证明和类型。',
    'rattle-errors-bodies':
      'Rattle 自带的 tests/errors/bodies.rt 报错测试，与 Rattle 仓库中的原样一致。只有当编译器拒绝该文件并输出与 tests/errors/bodies.stderr 完全一致的文本时，测试才算通过。课程展示了其中 3 处摘录。',
    'rattle-errors-rs-contracts':
      'Rattle 自带的 tests/errors/dialect/rs_contracts.rs 报错测试，与 Rattle 仓库中的原样一致。只有当编译器拒绝该文件并输出与 tests/errors/dialect/rs_contracts.stderr 完全一致的文本时，测试才算通过。课程展示了其中 1 处摘录。',
    'rattle-hello':
      'Rattle 自带的程序 tests/programs/hello，与 Rattle 仓库中的原样一致。课程展示了其文件中的 1 处摘录。第一步连同证明一并构建该程序；第二步运行 Rattle 自带的测试，执行程序并将其退出状态和输出与仓库的预期进行比对。',
    'rattle-invariants':
      'Rattle 自带的 crate compiler/proving/proof-terms/tests/examples/invariants，与 Rattle 仓库中的原样一致。课程展示了其文件中的 1 处摘录。构建过程会检查该 crate 的契约、证明和类型。',
    'rattle-linear':
      'Rattle 自带的程序 tests/programs/linear，与 Rattle 仓库中的原样一致。课程展示了其文件中的 3 处摘录。第一步连同证明一并构建该程序；第二步运行 Rattle 自带的测试，执行程序并将其退出状态和输出与仓库的预期进行比对。',
    'rattle-operations':
      'Rattle 自带的程序 tests/programs/operations，与 Rattle 仓库中的原样一致。课程展示了其文件中的 1 处摘录。第一步连同证明一并构建该程序；第二步运行 Rattle 自带的测试，执行程序并将其退出状态和输出与仓库的预期进行比对。',
    'rattle-separate-a':
      'Rattle 自带的 crate tests/programs/separate/a，与 Rattle 仓库中的原样一致。课程展示了其文件中的 4 处摘录。构建过程会检查该 crate 的契约、证明和类型。',
    'rattle-slots':
      'Rattle 自带的 crate tests/programs/by_hand/slots，与 Rattle 仓库中的原样一致。课程展示了其文件中的 1 处摘录。构建过程会检查该 crate 的契约、证明和类型。',
    'rattle-stack':
      'Rattle 自带的 crate tests/runner/stack，与 Rattle 仓库中的原样一致。课程展示了其文件中的 1 处摘录。构建过程会检查该 crate 的契约、证明和类型。',
    'rattle-word-frequency':
      'Rattle 自带的程序 tests/first_programs/word_frequency，与 Rattle 仓库中的原样一致。课程展示了其文件中的 1 处摘录。第一步连同证明一并构建该程序；第二步运行 Rattle 自带的测试，执行程序并将其退出状态和输出与仓库的预期进行比对。',
    'rust-borrowing': '使用 & 和 &mut 借出字符串的程序。它的输出必须与下方面板中的内容一致。',
    'rust-grade': 'Rust 课程中的第一个程序，由 rustc 编译运行。它的输出必须与下方面板中的内容一字不差。',
    'rust-moved-value':
      '在交出字符串所有权后仍继续使用它的程序。rustc 必须因此拒绝它：报 E0382 错误，提示借用了已移动的值 `name`。',
    'rust-shapes': 'Rust 课程中包含结构体、枚举和 Option 的程序。它的输出必须与下方面板中的内容一致。',
    'rust-total':
      '该练习的起始程序，用于把三笔金额相加。由于课程没有给出它的输出，本用例只检查它必须打印出 250 + 1,000 + 5 的结果。',
    'rust-total-checked':
      '使用 checked_add 的练习解答，独立于练习之外进行检查。它的输出必须与下方面板一致：未溢出时给出总和，溢出时返回 None。',
    'share-two-goals':
      '练习“数一数目标”中的函数。课程指出有两个目标未关闭：除法需要 people 不为 0，且总和必须装得进 u32。',
    'share-with-nobody':
      '练习“找出问题”中的契约，配上在无人可分时返回 0 的函数体。课程指出这份契约要求的恰恰就是这样。',
    sift: '课程最终项目所基于的 Rattle skills/rattle/SKILL.md 完整 crate。证明文件与课程展示的一致，并按 SKILL.md 的说明在注释位置粘贴了导入块。',
    'sift-below-append':
      '同一个 crate，在默认策略上方加入了“用归纳法写引理”一课的引理，以及课程中把它加入策略集合的那一行。',
    'sift-count-small':
      '同一个 crate，加上练习“扩展这个 crate”里的第三个函数，以及按课程描述为循环写下的不变式：当前计数加上剩余部分的 below 长度等于最终结果，且当前计数加上剩余元素数不超过列表总长度。',
    'sift-keeps-equal':
      '“证明，以及故意破坏它”一课中“现在来破坏它”一节的第一处改动：把 x < limit 改成 x <= limit。课程指出此后 small 会出现一个未关闭的目标。',
    'sift-one-goal-left':
      '最终项目的 crate，去掉了子句 `miss` 的证明解答。“证明，以及故意破坏它”一课指出，默认策略能处理除这一个目标之外的所有内容。',
    'sift-skips-positions':
      '“现在来破坏它”一节的第二处改动：把 i += 1 改成 i += 2。课程指出此后 find 会出现一个关于不变式的未关闭目标。',
    'sift-without-miss':
      '“现在来破坏它”一节的第三处改动：删掉 find 的子句 `miss` 并让它直接返回 None，同时删去证明中关于 find 的部分。课程指出它能通过检查。',
    'take-first': '练习“从开头取出元素”中的契约，配上用 Vec::remove 移除第一个元素的函数体。',
    'three-propositions':
      '练习“翻译成 AnTT”的三个答案，分别作为一个带有对应参数的函数的 requires 子句，以此表明 Rattle 会把它们各自识别为一条命题陈述。',
    'withdraw-below-zero':
      '“契约里看到的 Rattle 值”一课中做减法的契约，配上当金额大于余额时返回 0 的函数体。课程指出此时契约承诺的结果就是 0。',
  },
};
