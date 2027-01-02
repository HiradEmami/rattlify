// 首页的简体中文文本。Rattle、Stampede! 和 Anthropic 名称保持不变。
import { plural } from '../../shared/plural.mjs';

export default {
  language: '语言',
  christmas: '圣诞装饰',
  projects: {
    mac: '用 Rattle 开发原生 Mac 应用（测试版）。',
    heading: 'Rattle 开源项目',
    compiler: '了解社区开发的编译器，查找预编译版本。',
    packages: '为项目查找软件包并管理依赖关系。',
    editor: '直接在编辑器里查看还有哪些目标需要证明。',
    exercises: '修正小程序，证明它们确实能兑现承诺。',
    more: '在 <bdi>Awesome Rattle</bdi> 上查看更多',
  },
  community: {
    invite: '喜欢 Rattlify 吗？点一颗星，让更多学习者发现它。',
    star: '在 GitHub 上点星',
    follow: '关注 HiradEmami',
  },

  title: '认识 Rattle',
  description:
    'Rattle 是一门只有证明了代码承诺后才会构建程序的编程语言。看看它和其他四种语言怎样过桥、阻止数字狂奔，或者通过免费课程学习它。',

  first: {
    heading: '认识 Rattle',
    about: '一份非官方的 Rattle 指南，介绍 Anthropic 用于证明代码兑现承诺的编程语言。',
    compiler: '编译器检查与下载',
    bridge: '先看看那座桥',
    how: '它是怎么工作的？',
  },

  tiles: {
    bridge: { title: '桥', about: '五种语言遇上一块缺失的木板，看看它们各自怎么办。', short: '缺失的木板', go: '观看' },
    game: { title: '游戏', about: 'Stampede! 快点下那些违反规则的数字，拦住它们。', short: 'Stampede!', go: '开玩' },
    course: {
      title: '课程',
      about: (n) => plural('zh', n, { other: `共 ${n} 节短课与练习，适合写过一点点代码的初学者。` }),
      short: (n) => plural('zh', n, { other: `${n} 节短课` }),
    },
    cheatsheet: { title: '速查表', about: '随时查阅重点内容，也可打印成海报或鼠标垫。', short: '随时查阅', go: '打开' },
  },

  introduction: {
    heading: '它是怎么工作的？',
    steps: [
      { title: '有人写下一条承诺', text: '“返回两个数中较大的那个。”它足够简短，人能直接确认是不是自己想要的要求。' },
      { title: '有人写出代码和证明', text: '可以是你，也可以是 AI。两者都可能很长，但没人需要逐行阅读。' },
      { title: '计算机检查证明', text: '证明说明代码对每个数都信守承诺。<span class="nb">而测试只能试几个。</span>' },
    ],
    example: '这只是演示，证明写在另一个文件里。',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle 还处于实验阶段，暂时别用来做真实产品。<strong>刚来这里？</strong>建议先看<a href="${bridge}">那座桥</a>，再玩<a href="${game}">小游戏</a>，或者解<a href="${puzzles}">八道安静的谜题</a>。课程和速查表则适合想亲手写 Rattle 的你。`,
  },

  footer: '本网站为非官方指南，并非由 Anthropic 制作，也未经其审核。',

  script: {
    learn: '学习',
    goOn: '继续',
    proved: '✓ 证明通过，你得到了程序。',
    broken: '✗ 承诺被打破，不会生成程序。',
    breakIt: '破坏代码',
    repairIt: '修复代码',
  },
};
