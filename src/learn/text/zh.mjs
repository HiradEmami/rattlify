// 课程页面的简体中文文本。课程正文位于 ../lessons/zh/ 目录中。
import { plural } from '../../shared/plural.mjs';

export default {
  title: '学习 Rattle',
  description: '免费的 Rattle 编程课程：只有证明了你的承诺，程序才能构建成功。面向初学者，包含练习和测验。',
  language: '语言',

  bar: {
    skip: '跳到课程正文',
    menu: '课程',
    brand: '学习 Rattle',
    brandSpoken: '学习 Rattle：总览',
    overview: '总览',
    lessons: (n) => plural('zh', n, { other: `${n} 节课` }),
  },

  home: {
    compiler: {
      title: '我们如何检查这些代码',
      scope:
        '本课程自己编写的示例经过了 Rattle 编译器、Rust 编译器或 AnTT 的检查，其中一部分本就设计为会失败。来自文档的摘录仅按文本进行了比对。',
      report: '阅读报告',
      download: '下载编译器',
      source: '由 Rattlify 基于 Anthropic 未修改的源码构建。',
    },
    title: '测试检查一个输入，证明覆盖所有输入。',
    rattle: 'Rattle 是 Anthropic 推出的新编程语言。你写下代码的承诺，只有这些承诺得到证明，程序才会构建成功。',
    course: (lessons, exercises) =>
      `这门免费课程从零开始，带你一路完成一个自己验证过的程序。共 ${lessons} 节短课、${exercises} 道练习，没有视频，通读大约需要 3 小时。`,
    bridge: (lessons) => `这座桥有 ${lessons} 块木板，每节课一块。你每关闭一个目标，就会铺上下一块木板。`,

    square: {
      label: '试一试：测试对比证明',
      ask: '这个 <code>max</code> 对吗？方块里的每个点代表一个输入，涵盖 0 到 255 之间的全部 65,536 对数字。',
      pick: '选择要检查的代码',
      runSome: '运行 50 次随机测试',
      runAll: '检查每一个输入',
      start: '先跑随机测试试试，能找到那个 bug 吗？',
      x: 'x 从 0 到 255',
      y: 'y 从 0 到 255',
      why: '两个小整数总共只有 65,536 对组合，所以浏览器能全部试一遍。但两个 64 位整数的组合数量，任何计算机都试不完。这就是 Rattle 改用证明的原因。',
    },

    learn: {
      title: '你将学到',
      points: [
        '大声读出契约，找出它漏写的承诺',
        '在 Rattle 的 Rust 模式里写出安全代码，完全不用写证明',
        '用 AnTT 的简短定义描述代码应该做什么',
        '完成证明，把枯燥的部分交给计算机',
        '找出那个让循环变得可证明的关键事实',
        '判断一个“已验证”的程序依然不能保证什么',
      ],
    },
    need: {
      title: '你需要什么',
      paragraphs: [
        '只要用任何语言写过一点点代码就够了，不需要懂 Rust 或高等数学，光是阅读就能学会这里的全部内容。如果要亲手运行 Rattle，需要一台 Linux 电脑和一点耐心，详情见<a href="#what-you-need">第 2 章</a>。',
        'Rattle 是研究预览版。作者说明它目前不维护，也不应直接用于真实产品，但其中的思想会一直有用。',
      ],
    },

    content: {
      title: '课程目录',
      allClosed: '你已经关闭了所有目标，这里没有剩下要证明的内容了。',
      size: (lessons, minutes) => `${plural('zh', lessons, { other: `${lessons} 节课` })}，${minutes} 分钟`,
      minutes: (n) => `${n} 分钟`,
      again: '从头开始并重新打开所有目标',
    },

    about: {
      title: '关于本课程',
      text: '这是一门非官方课程，基于 2026 年 12 月 17 日的 <a href="repo:">Anthropic 公开仓库</a>编写。我们把摘录与原文件逐一比对，省略掉的行用省略号标出。对于我们自己编写的示例，我们使用了从该源码构建的 Rattle 编译器、Rust 编译器或 AnTT，每个标签都会说明检查结果。<a href="#how-to-use">了解更多</a>',
      startPage: '回到首页',
    },
  },

  sections: {
    start: {
      title: '从这里开始',
      about: '了解 Rattle 是什么、读懂你今天的第一份契约，以及“已验证”究竟涵盖了什么。',
      lessons: {
        'what-is-rattle': 'Rattle 是什么',
        'first-contract': '读懂你的第一份契约',
        'honest-limits': '“已验证”不代表什么',
        'how-to-use': '如何使用本课程',
      },
    },
    setup: {
      title: '配置你的环境',
      about: '需要准备什么、如何构建编译器，以及每天会用到的命令。如果只想阅读，可以跳过这一章。',
      lessons: {
        'what-you-need': '你需要准备什么',
        'build-compiler': '构建编译器',
        'first-run': '运行第一个已验证程序',
        'new-project': '创建自己的项目',
        'daily-commands': '日常常用命令',
      },
    },
    rust: {
      title: '从普通 Rust 开始',
      about: '本课程所需的 Rust 基础、通俗的所有权概念，以及不用写证明就能保证内存安全的方言。',
      lessons: {
        'rust-basics': '你需要懂的 Rust',
        ownership: '所有权与借用',
        'rust-dialect': '不用证明的内存安全',
        'bank-program': '阅读一个完整程序',
        'rust-practice': '练习：避免 panic',
      },
    },
    contracts: {
      title: '契约',
      about: '如何描述函数需要什么、返回什么，以及它会不会崩溃或死循环。',
      lessons: {
        ensures: '函数的承诺：ensures',
        requires: '函数的要求：requires',
        'old-new-now': '前后变化：now、old 与 new',
        marks: 'panic 与死循环',
        'more-clauses': '更多类型的子句',
        'weak-contracts': '过弱的契约',
      },
    },
    specs: {
      title: '用 AnTT 编写规约',
      about: '契约所需的那一小部分 AnTT：函数、列表、递归和逻辑命题。',
      lessons: {
        'antt-basics': '从零开始学 AnTT',
        'values-in-clauses': '契约里看到的 Rattle 值',
        'first-spec': '写下第一个规约文件',
        'lists-recursion': '关于列表的规约',
        propositions: '陈述为真的事实',
      },
    },
    proofs: {
      title: '你的第一批证明',
      about: '目标、事实与解答如何配合，以及怎样让策略替你干枯燥的活。',
      lessons: {
        'goals-and-answers': '目标、事实与解答',
        'default-tactic': '让计算机来完成',
        'which-tactic': '什么时候用哪种策略',
        holes: '和编译器合作：空洞',
        'prove-macro': '一次断言一个事实：prove!',
        'prove-min': '练习：验证 min',
      },
    },
    arithmetic: {
      title: '没有意外的算术',
      about: '为什么每个加号都会向你发问，以及三种妥善回答的方式。',
      lessons: {
        'every-plus': '每个加号都是一个问题',
        'three-answers': '三种回答方式',
        'average-practice': '练习：正确的平均值',
      },
    },
    loops: {
      title: '循环',
      about: '唯一需要你贡献灵感的地方：循环运行时始终成立的事实，以及它为什么会结束。',
      lessons: {
        'why-invariants': '为什么循环需要你的帮助',
        'count-loop': '一步步看 for 循环',
        'while-measure': 'while 循环与度量',
        induction: '用归纳法写引理',
        'loop-practice': '练习：找出不变式',
      },
    },
    ownership: {
      title: '深入理解所有权',
      about: '对于离开作用域的值，Rattle 比 Rust 更严格。这里讲讲原因和应对方法。',
      lessons: { 'linear-types': '线性类型、Drop 与 Copy', consuming: '把值完整用掉', 'mut-contracts': '可变值的契约' },
    },
    types: {
      title: '信守承诺的类型',
      about: '在类型上写一次规则，让每个方法都能安心依赖它。',
      lessons: {
        'invariants-models': '不变式与模型',
        'ghost-traits': '带规约的 trait',
        'generics-closures': '泛型与闭包',
      },
    },
    advanced: {
      title: '进阶功能导览',
      about: '文件、线程、异步、小数和裸指针。现在只要能认出来就够了。',
      lessons: {
        'io-contracts': '关于输入输出的承诺',
        'threads-locks': '线程与锁',
        'async-cancel': '异步与取消',
        'floats-simd': '浮点数与高速向量',
        'unsafe-code': '裸指针与手工证明',
      },
    },
    trouble: {
      title: '当它不工作时',
      about: '如何阅读报错信息，以及面对关不上的目标时的冷静排查流程。',
      lessons: {
        'read-errors': '读懂报错信息',
        'open-goals': '处理未关闭目标的流程',
        'error-table': '常见问题与解决办法',
      },
    },
    trust: {
      title: '“已验证”的真正含义',
      about: '你依然必须信任什么，以及一份完全正确的证明如何误导你。',
      lessons: {
        'trusted-base': '你依然必须信任的东西',
        misleading: '容易误导的契约',
        'axioms-and-ffi': '公理与外部代码',
      },
    },
    project: {
      title: '最终项目：sift',
      about: '从构想到最后一条证明完成一个已验证的 crate，再看看两个真实的大型程序。',
      lessons: {
        'capstone-brief': '任务说明与计划',
        'capstone-code': '契约、规约与代码',
        'capstone-invariants': '循环不变式',
        'capstone-proof': '证明，以及故意破坏它',
        'case-studies': '两个真实程序',
      },
    },
    finish: {
      title: '收尾',
      about: '测试自己的掌握程度，并留存速查表和术语表供日后查阅。',
      lessons: { 'final-quiz': '最终测验', 'cheat-sheet': '速查表', glossary: '术语表', 'next-steps': '接下来去哪儿' },
    },
  },

  lesson: {
    section: (n, title) => `第 ${n} 章：${title}`,
    goal: (goal) => `<b>目标：</b>${goal}`,
    notTranslated: '本节课尚未翻译，目前以英文显示。',
    table: '表格',
    hint: '显示提示',
    solution: '显示解答',
    quiz: '自我检测',
    finalQuiz: '测验题目',
    check: '检查答案',
    answer: '参考答案',
    done: '将此目标标为已关闭',
    cite: '复制引用信息',
    credit: '复制较长段落时附上出处',
    links: '上一节和下一节课',
    previous: '上一节',
    next: '下一节',
    backTo: '返回',
    overview: '课程总览',
  },

  code: {
    terminal: '终端',
    output: '输出',
    error: '报错信息',
    goal: '未关闭的目标',
    signs: '符号',
    fromRepository: '来自仓库',
    notCompiled: { line: '课程示例，未编译', more: '专为本课程编写，未经编译器编译。' },
    runsAsRust: { line: '本课程以 Rust 运行', more: '按普通 Rust 编译并运行，未使用 Rattle 编译器。' },
    rustRefuses: { line: 'Rust 会拒绝这段代码' },
    // The six below stand above code that the real tools have checked. verification/REPORT.md lists each check.
    checkedByRattle: { line: '已用 Rattle 编译器检查', more: '专为本课程编写。Rattle 编译器已连同证明一并构建通过。' },
    checkedByRattleInContext: {
      line: '已用 Rattle 编译器检查（含上下文）',
      more: '专为本课程编写。在补全省略内容的小型 crate 中，Rattle 编译器已连同证明一并构建通过。',
    },
    rattleRefuses: {
      line: 'Rattle 会拒绝这段代码',
      more: '专为本课程编写。Rattle 编译器会按本课说明的原因拒绝这段代码。',
    },
    checkedByAntt: { line: '已用 AnTT 检查', more: '专为本课程编写。AnTT 接受这段代码。' },
    checkedByAnttInContext: {
      line: '已用 AnTT 检查（含上下文）',
      more: '专为本课程编写。在加上所需导入后，AnTT 接受这段代码。',
    },
    builtByBazel: {
      line: '已用 Bazel 和 Rattle 编译器构建',
      more: '专为本课程编写。Bazel 已用 Rattle 编译器构建了包含该文件的项目。',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | 学习 Rattle`,

    dark: '深色模式',
    light: '浅色模式',
    plain: '简洁风格',
    canyon: '峡谷风格',

    progress: (closed, all) => `${closed} / ${all}<span> 个目标已关闭</span>`,
    goalClosed: '目标已关闭：',
    closeGoal: '关闭此目标并继续',
    closeLastGoal: '关闭此目标',
    reopenGoal: '重新打开此目标',
    reopenAll: '重新打开所有目标？你在本课程中的进度将被清空。',

    start: '开始第一节课',
    goOn: (lesson) => `继续：${lesson}`,
    openCheatSheet: '打开速查表',

    copy: '复制',
    copied: '已复制',
    copyYourself: '请选中文本后手动复制',

    quiz: {
      choose: '请先选择一个答案。',
      right: '回答正确。',
      wrong: '还不太对，试试另一个选项。',
      soFar: (right, left) => `一次答对 ${right} 题，剩余 ${left} 题。`,
      good: (right, all) => `${all} 题中一次答对 ${right} 题，掌握得非常扎实！`,
      again: (right, all) => `${all} 题中一次答对 ${right} 题。建议回头看看答错题目对应的课程，再试一次。`,
    },
    sign: { ask: '?', yes: '对', no: '错' },

    square: {
      picture: (status) => `max 全部输入的分布图。${status}`,
      untried: '尚未尝试任何输入。',
      newCode: '已切换新代码，尚未测试。',
      checking: '正在检查…',
      somePassed: (tried, percent) =>
        `已测试 ${tried.toLocaleString('zh-Hans')} 个输入，全部通过，占总数的 ${percent}%。代码一定对吗？`,
      someFailed: (wrong, tried, x, y, result) =>
        `已测试的 ${tried.toLocaleString('zh-Hans')} 个输入中有 ${wrong.toLocaleString('zh-Hans')} 个结果错误。例如 max(${x}, ${y}) 返回了 ${result}。`,
      allPassed: '全部 65,536 个输入都满足承诺。',
      oneFailed: (x, y, result) => `65,536 个输入中有 1 个违背承诺：max(${x}, ${y}) 返回了 ${result}。`,
      manyFailed: (wrong, x, y, result) =>
        `有 ${wrong.toLocaleString('zh-Hans')} 个输入违背承诺。例如 max(${x}, ${y}) 返回了 ${result}。`,
    },
  },
};
