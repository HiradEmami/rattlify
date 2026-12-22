// 海报、桌垫、鼠标垫与打印页的简体中文文本，以及印刷品上的短文。
export default {
  title: '贴在墙上、铺在桌上的 Rattle',
  description: '把 Rattle 速查表做成海报、桌垫、鼠标垫和打印纸。选好风格，下载即可打印。',
  language: '语言',

  top: {
    home: '首页',
    intro: '把速查表带离屏幕。家用打印机或打印店请下载 PDF，线上定制店铺请上传 PNG 图片。',
    how: '打印指南',
    prints: '印刷成品',
    labels: { poster: '海报', 'desk-mat': '桌垫', 'mouse-pad': '鼠标垫', sheet: 'A4 纸' },
  },

  styles: { bright: '浅色', dark: '深色', plain: '简约' },

  button: (format, print, size) => `${format}，${print}，${size}`,

  poster: {
    title: '海报',
    about:
      '收录了 15 张表里每天都用到的 10 张，贴在显示器旁边刚刚好。A2 尺寸为 42 × 59.4 厘米（16.5 × 23.4 英寸），放大到 A1 依然清晰；印成 A3 字会偏小。简约版非常省墨。',
    names: { bright: '浅色海报', dark: '深色海报', plain: '简约海报' },
    pictures: {
      bright: '金色天空下的海报，表格排布在褐色岩层之上。',
      dark: '夜晚主题的海报，带有月亮和星星。',
      plain: '白底黑字的海报，只有小角色和代码带颜色。',
    },
  },
  'desk-mat': {
    title: '桌垫',
    about: '把整张速查表铺在键盘下面，90 × 40 厘米（35.4 × 15.7 英寸）。文字都在上方，键盘靠前放就能看清几乎全部内容。',
    names: { bright: '浅色桌垫', dark: '深色桌垫' },
    pictures: { bright: '浅色桌垫，下半部分放着键盘和鼠标。', dark: '深色桌垫，下半部分放着键盘和鼠标。' },
  },
  'mouse-pad': {
    title: '鼠标垫',
    about: '承诺、标记、名称与逻辑，印在 23.5 × 19.7 厘米（9.25 × 7.75 英寸）上。',
    names: { bright: '浅色鼠标垫', dark: '深色鼠标垫' },
    pictures: { bright: '浅色鼠标垫：四张表和下方的峡谷。', dark: '深色鼠标垫：四张表和下方的峡谷。' },
  },
  sheet: {
    title: 'A4 纸',
    about: '把整张速查表双面印在一张 A4 纸上。深色版在屏幕上比印在纸上更好看。',
    names: { bright: '浅色 A4 纸', dark: '深色 A4 纸', plain: '简约 A4 纸' },
    pictures: { bright: '浅色 A4 纸，第 1 页。', dark: '深色 A4 纸，第 1 页。', plain: '简约 A4 纸，第 1 页。' },
    secondPage: '第 2 页。',
  },

  how: {
    title: '打印指南',
    home: {
      title: '在家打印',
      text: '在<a href="#sheet">A4 纸</a>处下载 PDF 并双面打印。如果不是 A4 纸，请选择“适合页面”。海报和桌垫太大，在家缩印字会小得看不清。',
    },
    copyShop: {
      title: '去打印店',
      text: '带上海报 PDF，要求印成 A2 或 A1（在美国可选择 18 × 24 英寸）。如果有白边可以裁掉，甚至裁进画面 5&nbsp;毫米（0.2&nbsp;英寸）也不会切到文字。',
    },
    online: {
      title: '网上定制',
      text: '定制桌垫和鼠标垫的网站通常需要图片文件，请上传 PNG。选择接近我们比例的尺寸，付款前查看预览，确保文字完整。',
    },
    colours: '纸张和布面上的颜色会比屏幕上略柔和。如果打印店不支持 PDF，直接给他们 PNG。',
  },

  end: {
    unofficial:
      '本网站为非官方指南，并非由 Anthropic 制作，也未经其审核。Rattle 刚发布不久，契约语法仍在演变，请留意打印品上的日期。',
    code: (repository, license) =>
      `较长的代码片段来自<a href="${repository}">官方仓库</a>。Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>。`,
    cheatSheet: '前往速查表',
    start: '回到首页',
  },

  onThePrints: {
    poster: {
      title: 'Rattle 海报',
      promise: '写下代码的承诺。<br>然后证明它。',
      finePrint:
        '非官方：并非由 Anthropic 制作，也未经其审核。较长代码来自 github.com/anthropics/rattle。Copyright 2026 Anthropic PBC, Apache License 2.0. 2026 年 12 月。Rattle 刚发布不久，契约语法仍在演变。',
    },
    'mouse-pad': { title: 'Rattle 鼠标垫', finePrint: '非官方：并非由 Anthropic 制作，也未经其审核。2026 年 12 月。' },
    'desk-mat': {
      title: 'Rattle 桌垫',
      finePrint:
        '非官方：并非由 Anthropic 制作，也未经其审核。较长代码来自 github.com/anthropics/rattle。Copyright 2026 Anthropic PBC, Apache License 2.0. 2026 年 12 月。Rattle 刚发布不久，契约语法仍在演变。',
    },
  },
};
