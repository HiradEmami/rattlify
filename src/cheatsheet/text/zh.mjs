// Rattle 速查表的简体中文文本。反引号里的 `code`、文件名、Rattle、AnTT 及 ≡ 等符号保持不变。
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle 速查表',
  description: '一页看全 Rattle 语言：承诺、标记、逻辑、策略、循环、命令、常见报错及可复制符号。专为打印优化。',
  languages: '语言',

  top: {
    heading: 'Rattle 速查表',
    intro: '把反复要查的内容放在同一处。写代码时一直开着，或者打印带在身边。',
    startPage: '首页',
    download: '下载 PDF',
    posters: '海报或鼠标垫',
  },

  bar: {
    find: '查找',
    parts: '目录',
    example: '例如：循环',
    showEverything: '显示全部',
    closest: '没有包含所有关键词的条目，最接近的是：',
  },

  groups: { 'write-it': '写代码', 'say-it': '写承诺', 'prove-it': '做证明', 'build-it': '做构建' },

  lesson: '课程',
  lessonAbout: (part) => `课程：${part}`,
  copy: '复制',

  parts: {
    'one-function-three-files': {
      title: '一个函数，三个文件',
      search: '示例 例子 hello world 入门 基础 简单 开始 规约 证明 max 最大值',
      notes: {
        threeFiles:
          '代码、承诺与证明。这一行会让策略自动尝试每个目标；如果有未关闭的，就手工证明。官方 `max` 示例没有这一行，而是手工证明的。',
      },
    },

    promises: {
      title: '承诺',
      search: '契约 承诺 子句 规约 保证 前置条件 后置条件 条件 检查',
      rows: {
        requires: { says: '由调用方证明 P。', search: '前置条件 之前 输入 参数 条件' },
        ensures: { says: '函数返回时 Q 为真。', search: '后置条件 之后 输出 返回 结果' },
        ensuresWithName: { says: '含义相同，但可起一个名字。' },
        panicsOnlyIf: { says: '仅当 P 为真时才可能 panic。', search: 'panic 崩溃 异常' },
        totalIf: { says: '若 P 为真则保证结束。', search: '终止 停止 结束' },
        ghost: { says: '只有契约能看见的值，由调用方选择。', search: '变量 参数 幽灵' },
        prove: { says: '在函数体内部：在此处证明 P，供下文使用。', search: '断言 assert 事实 步骤' },
      },
      notes: {
        order:
          '除 `prove!` 外，其余都写在签名和函数体之间，顺序任意。`requires` 和 `ensures` 可以写多条。如果子句有多行，从 `{` 下一行开始写。',
      },
    },

    'marks-above-a-function': {
      title: '函数上方的标记',
      search: '标记 属性 注解 标签',
      rows: {
        noMark: {
          code: '// 无标记',
          says: '可能 panic 或死循环，但内存安全。除非 crate 带有 `#![dialect(Rust)]`，否则不能打印输出。',
        },
        neverPanics: { says: '不会 panic。', search: 'panic 崩溃 安全' },
        total: { says: '不会 panic，且保证结束。', search: '终止 停止 无限 死循环' },
        unconfined: { says: '可以用 `println!` 打印、读取文件和退出程序。', search: '打印 输出 输入 文件 io hello' },
        totalFile: { says: '放在主文件顶部：所有函数均为 total。' },
        partial: { says: '即使有 `#![total]`，这个函数也不必是 total。' },
        deriveDrop: {
          says: '加在类型上：允许丢弃其值。否则每个值都必须被用掉。',
          search: '销毁 释放 内存 删除 未使用',
        },
      },
    },

    'names-in-a-contract': {
      title: '契约里的名称',
      search: '名称 名字 变量 值',
      rows: {
        result: { says: '函数的返回值。二元组的分量是 `result.0` 和 `result.1`。', search: '返回 结果 输出' },
        value: { says: '如果不是 `&`，就是值本身。' },
        now: { says: '`&` 所指向的内容。', search: '引用 指针 借用 解引用' },
        old: { says: '调用时 `&mut` 所指向的内容。', search: '旧 之前 先前 可变 引用 借用' },
        new: { says: '借用结束时那里的内容。', search: '新 之后 修改 可变 引用 借用' },
        length: {
          says: '列表长度，永远别写 `xs.len()`。如果是 `&`，写成 `length xs.now`。',
          search: '长度 len 大小 数量 元素 数组 向量 切片',
        },
        specs: { says: '你在 `specs/Lib.antt` 中定义的 `f`。' },
        types: { says: '代码中的常量 `LIMIT`。', search: '常量 const' },
        quoted: { says: '与 AnTT 关键字（如 data、open、record）同名的参数。', search: '保留字 关键字 引号' },
      },
    },

    'what-a-contract-sees': {
      title: '契约看到的类型',
      search: '类型 数字 整数 种类 转换',
      rows: {
        unsigned: { says: 'ℕ，从 0 开始的自然数。注意：`3 - 5` 等于 0。', search: '整数 无符号 自然数 减 负数' },
        signed: { says: 'ℤ，使用专属运算符：`x <ℤ pos 100`、`x +ℤ pos 1`。', search: '整数 有符号 int 负数 减' },
        bool: { says: '作为值的 Bool。写成 `result ≡ true`。', search: '布尔 真 假' },
        list: { says: '列表。如果是 `&`，加上 `.now`。', search: '数组 向量 切片 列表 元素' },
        string: { says: '字节组成的列表。如果是 `&`，加上 `.now`。', search: '字符串 文本 字符' },
        pair: { says: '二元组，含 `.0` 和 `.1`。', search: '元组 对 tuple' },
        box: { says: '就是 T 本身。', search: '指针 堆 heap' },
      },
    },

    'saying-it-in-logic': {
      title: '用逻辑表达',
      search: '逻辑 公式 命题 数学',
      rows: {
        equal: { says: '两者相等。', search: '相等 相同 等于' },
        notEqual: { says: '两者不相等。', search: '不同 不等 不等于' },
        less: { says: '小于、至多。要表示“至少”，反过来写 `b ≤ a`。', search: '小于 大于 至少 至多 比较 数字 之间' },
        and: { says: 'A 且 B。', search: '且 和 并且 合取' },
        or: { says: 'A 或 B。', search: '或 或者 析取' },
        implies: { says: '如果 A，则 B。', search: '如果 蕴含 推出 条件' },
        not: { says: 'A 为假。', search: '非 不 否定' },
        forAll: { says: '对每个自然数 i，P 都为真。', search: '所有 任意 全称 每个 元素 量词 forall' },
        exists: { says: '存在一个数 i 使 P 为真。', search: '存在 某个 元素 量词 exists' },
        trueAndFalse: { says: '恒为真。恒为假。' },
      },
    },

    'antt-the-language-of-specs': {
      title: '规约语言 AnTT',
      search: '规约 语法 语言',
      rows: {
        call: { says: '用 x 和 y 调用 f，中间不加逗号。', search: '调用 参数 函数' },
        brackets: { says: '较长的参数要加括号。' },
        spaces: { says: '空格很重要，`a+b` 是一个整体名称。' },
        lambda: { says: '没有名字的小函数。', search: 'lambda 匿名 闭包' },
        cond: { says: '条件为真取 a，否则取 b。', search: '条件 如果 否则 if else' },
        compare: { says: '小于、至多和等于，返回 Bool。', search: '比较 小于 数字' },
        cons: { says: '以 x 开头的列表。', search: '头 首个 尾 cons' },
        append: { says: '拼接两个列表。注意 `[ x ]` 里的空格。', search: '拼接 连接 追加 push 末尾 append' },
        elim: { says: '逐一匹配每种情况，类似 `match`。', search: '分支 模式 if' },
        abbrev: { says: '定义一段契约可用、证明也能看透的函数。', search: '定义 函数' },
        importInSpecs: { says: '导入。在 `.antt` 文件里，连 ℕ 也要导入。', search: '导入 import' },
        importInCode: { says: '在 `.rt` 文件中导入。', search: '导入 import' },
        importNumbers: { says: '数字及其运算符。`◌` 标记参数位置。', search: '导入 加法' },
        importLength: { says: '别从 `std.List` 导入，那个不适合契约。', search: '导入 长度 大小' },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: '这里需要写证明',
      searchFirst: '证明 求证',
      search: '溢出 overflow panic 崩溃 整数 数字 自动 义务 目标',
      rows: {
        arithmetic: {
          says: '结果必须能装进类型，不能溢出。`-a` 同理。',
          search: '溢出 下溢 太大 加法 减法 乘法 算术 求和',
        },
        division: { says: 'b 不能为 0，且 `a / b` 的结果要装得下。', search: '除法 除以 除数 余数 取模 零' },
        shift: { says: 'n 至少为 0，且小于 a 的位数。', search: '移位 位运算' },
        index: { says: 'i 在列表范围内。', search: '索引 下标 越界 数组 切片 元素' },
        range: { says: '整个区间都在范围内；文本切片不能把字符切半。', search: '范围 切片 子串 越界' },
        cast: { says: 'n 能装进新类型。', search: '转型 转换 cast' },
        floats: { says: '对于 `f64` 或 `f32`：结果不能是 NaN（“非数字”）。', search: '浮点 小数 float' },
      },
      notes: {
        mayNotFit:
          '可能装不下？用 `requires` 向调用方提要求、用 `a.checked_add(b)` 检查、用 `a.wrapping_add(b)` 从 0 回绕，或换更大的类型。若使用 `#![dialect(Rust)]`，此处无需证明，但溢出或越界会让程序停止。',
      },
    },

    tactics: {
      title: '策略',
      searchFirst: '证明 求证',
      search: '策略 求解器 自动 目标 引理 lemma',
      rows: {
        refl: { says: '两边化简计算后完全相同。', search: '自反' },
        omega: { says: '加减法与比较。先试它。', search: '证明 算术 线性 数字 不等式' },
        grind: { says: '混合了等式和分支的算术。接着试它。' },
        grindQf: { says: '带分支的代码。比 `grind` 更快，但要给引理传参数：`grind_qf (lemma x)`。' },
        rewrite: { says: '把等式的一边替换成另一边。', search: '重写 替换 代入' },
        simp: { says: '反复用 a 和 b 化简，直到不再变化。', search: '化简 简化 重写' },
        omegaWithFacts: { says: '同一个 `omega`，额外带上 a 和 b 作为事实。' },
        hole: { says: '空洞。构建时会打印这里缺少什么。', search: '空洞 洞 hole 缺少 卡住' },
      },
    },

    'a-loop-and-its-invariant': {
      title: '循环及其不变式',
      search: '循环 loop loops 不变式 for while 迭代 迭代器 证明 度量 终止 结束 计数器 计数',
      captions: { specs: 'specs/Lib.antt，写在 import 之后', measure: '必须能结束的 while 循环' },
      notes: {
        inWords: '用话说就是：目前数到的数量加上剩下列表里的数量等于总数量，且 `count` 永远不会超过列表长度。',
        names:
          '把 `spikes` 换成你的 crate 名。`for` 循环按变量名命名，所以 `x` 对应 `loop-x`，`x-iterator` 是列表剩余部分。',
        measure:
          '写在同一个 `record { … }` 中循环不变式的后面。它是个不断变小的自然数。循环以条件里的第一个变量命名。这一行里 `&` 直接写 `now.items`，不要写 `now.items.now`。',
      },
    },

    'a-type-with-a-rule': {
      title: '带规则的类型',
      search: '结构体 struct 类 对象 枚举 enum 数据 字段 不变式 模型 类型',
      notes: { rule: '谁创建或修改 `Even`，谁就证明规则，其余代码可直接依赖它。模型表示契约里只看到一个数。' },
    },

    'files-of-a-project': {
      title: '项目文件',
      searchFirst: '放哪 位置',
      search: '文件 文件夹 目录 项目 安装 配置 开始 创建 新建 下载 版本 依赖 库 crate bazel 结构',
      rows: {
        main: { says: '主程序与契约。库项目用 `src/lib.rt`。' },
        specs: { says: '契约使用的定义。' },
        proofs: { says: '证明文件。' },
        invariants: { says: '每个循环里始终成立的条件。' },
        build: { says: 'crate 名称与依赖项。库项目用 `rattle_library`。' },
        module: { says: '告诉工具去哪找 Rattle。全项目一个，放根目录。' },
        bazelVersion: { says: '正确的 Bazel 版本号。从 Rattle 目录复制。' },
      },
    },

    commands: {
      title: '命令',
      search: '命令 运行 构建 编译 编译器 测试 检查 终端 shell cargo 验证 bazel',
      rows: {
        dev: { says: '开发时使用，显示还开着的目标。' },
        devOnly: { says: '只检查名称以 PREFIX 开头的函数。' },
        devTests: { says: '快速看一眼 `#[test]` 函数，不是正式检查。' },
        build: { says: '正式检查。`.dev` 命令不算数。' },
        run: { says: '完成正式检查后运行程序。' },
        test: { says: '运行 `#[test]` 函数。TEST 是 BUILD.bazel 里的 `rattle_test` 名称。' },
        unproved: { says: '跳过全部证明，没有任何保证。需要 Rattle 的 README 中列出的额外选项。' },
      },
    },

    'when-it-doesnt-work': {
      title: '当它不工作时',
      search: '报错 错误 消息 失败 修复 问题 坏了 错了 帮助 卡住 调试 bug 警告 构建',
      rows: {
        staysOpen: { says: '目标看着很简单却关不上：写 `abbrev pub f`，让证明能看透内部定义。' },
        notAField: { says: '循环名字不对，构建输出的目标里会写明。' },
        mixedNumbers: { says: '有符号与无符号数混用了。改用 `<ℤ`、`+ℤ` 和 `pos 5`。' },
        boolAsType: { says: '写成 `b ≡ true`，不要只写 `b`。' },
        lost: { says: '给类型加上 `#[derive(Drop)]`，或者加上 `T: Drop`。' },
        unconfined: { says: '你在做打印输出。加上标记，把承诺放到另一个函数里。' },
        omegaFails: { says: '缺了某个事实，或超出了算术范围。查看打印的值，或试试 `grind`。' },
      },
      notes: {
        nameNotFound:
          '找不到名称？最常见的原因是漏了 import。push 后列表目标还关不上？把 `default_tactic` 那行换成下面几行：',
      },
    },

    'before-you-call-it-done': {
      title: '收工前的清单',
      search: '清单 检查 完成 准备 审查 太弱 好 质量 完整',
      checklist: [
        '每种返回结果都有对应承诺。',
        '不仅写了改变什么，也写了什么保持不变。',
        '没有不可能满足的 `requires`。',
        '需要结束的函数加上了 `#[total]`。',
        '故意改坏代码后，构建真的会失败。',
        '`bazel build` 以退出码 0 结束。',
      ],
    },

    'signs-to-copy': {
      title: '可复制的符号',
      search: '符号 字符 unicode 输入 键盘 特殊 复制 粘贴 箭头 希腊',
      signs: {
        equals: '等于',
        notEqual: '不等于',
        atMost: '至多',
        arrow: '若/至',
        and: '且',
        or: '或',
        not: '非',
        lambda: '拉姆达',
        cons: '头插',
        mapsTo: '映射',
        always: '恒真',
        never: '恒假',
        nat: '自然数',
        int: '整数',
        input: '输入',
        instance: '实例',
        name: '名称',
        level: '层级',
        chain: '链接',
      },
    },
  },

  end: {
    unofficial: '本网站为非官方指南，并非由 Anthropic 制作，也未经其审核。Rattle 刚发布不久，契约语法仍在演变。',
    license: (repository, license) =>
      `较长的代码片段来自<a href="${repository}">官方仓库</a>。Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>。`,
    startPage: '回到首页',
  },

  paper: {
    intro: '把反复要查的内容放在同一处。',
    moreFiles: '更多项目文件',
    howToCopy: '如需复制代码，请使用网页上的复制按钮。',
    unofficial: '非官方：并非由 Anthropic 制作，也未经其审核。',
    madeOn: (date) => `制作于 ${date}。Rattle 刚发布不久，契约语法仍在演变。`,
  },

  script: {
    found: (n) => plural('zh', n, { other: `共 ${n} 部分（最相关在前）` }),
    foundAloud: (n) => plural('zh', n, { other: `在 ${n} 部分中找到。` }),
    closestAloud: (n) => plural('zh', n, { other: `没有包含所有关键词的条目。最接近的有 ${n} 部分。` }),
    nothing: (asked) => `这里没有关于“${asked}”的内容。试试单个词，例如“循环”，或从目录里选一项。`,
    copied: '已复制',
    selectIt: '选中后复制',
    copiedSign: (sign) => `已复制 ${sign}`,
    cannotCopy: '当前浏览器不允许自动复制，请手动选中文本复制。',
  },

  search: {
    small: '的 了 是 在 我 你 他 她 它 我们 你们 怎么 如何 什么 哪个 哪儿 哪里 为什么 谁 吗 呢 请',
    soft: '？ ? 如果 或 和 用 需要 想要 写 做 说 显示 有 放 多少 很多 不能 东西 知道 学习 意思 工作 例子 rattle 方式 方法',
    optional: '不 没 没有',
    failing: {
      lists: [
        [
          '不',
          '没',
          '无法',
          '不能',
          '没法',
          '怎么不',
          '老是',
          '一直不',
          '总是',
          '编译',
          '构建',
          '运行',
          '证明',
          '测试',
        ],
        ['工作', '行', '通过', '成功', '过', '通', '跑', '起来', '失败', '报错', '出错', '卡住', '坏了', '挂了'],
      ],
      means: '失败',
    },
    endings: '们 着 了 过 化 性 度',
    stem: 2,
  },
};
