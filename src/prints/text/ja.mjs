// ポスター・デスクマット・マウスパッド・A4用紙ページと印刷物上の文言の日本語テキストです。
export default {
  title: '壁やデスクに置く Rattle',
  description:
    'Rattle 早見表をポスター、デスクマット、マウスパッド、A4用紙で用意しました。スタイルを選んでダウンロードし、印刷できます。',
  language: '言語',

  top: {
    home: 'スタートページ',
    intro:
      '早見表を画面の外へ持ち出しましょう。プリンターや印刷所には PDF、オンライン印刷サービスには PNG 画像をダウンロードしてください。',
    how: '印刷の方法',
    prints: '印刷物',
    labels: { poster: 'ポスター', 'desk-mat': 'デスク マット', 'mouse-pad': 'マウス パッド', sheet: 'A4用紙' },
  },

  styles: { bright: 'ライト', dark: 'ダーク', plain: 'シンプル' },

  button: (format, print, size) => `${format}、${print}、${size}`,

  poster: {
    title: 'ポスター',
    about:
      '毎日使う10枚の表を収録（全15枚中）。モニターの横にどうぞ。A2サイズ 42 × 59.4 cm（16.5 × 23.4インチ）です。A1に拡大してもくっきり、A3だと文字が小さめになります。シンプル版はインクを大幅に節約できます。',
    names: { bright: 'ライトポスター', dark: 'ダークポスター', plain: 'シンプルポスター' },
    pictures: {
      bright: '金色の空の下、茶色の岩層の上に表が並ぶポスター。',
      dark: '月と星が浮かぶ夜空のポスター。',
      plain: '白地に黒のポスター。キャラクターとコードだけに色があります。',
    },
  },
  'desk-mat': {
    title: 'デスクマット',
    about:
      'キーボードの下に敷く早見表全体、90 × 40 cm（35.4 × 15.7インチ）。文字は上側に集まっているので、キーボードを手前に置けばほとんど読めます。',
    names: { bright: 'ライトデスクマット', dark: 'ダークデスクマット' },
    pictures: {
      bright: '下半分にキーボードとマウスが置かれたライトデスクマット。',
      dark: '下半分にキーボードとマウスが置かれたダークデスクマット。',
    },
  },
  'mouse-pad': {
    title: 'マウスパッド',
    about: '約束・印・名前・論理を 23.5 × 19.7 cm（9.25 × 7.75インチ）にまとめました。',
    names: { bright: 'ライトマウスパッド', dark: 'ダークマウスパッド' },
    pictures: {
      bright: 'ライトマウスパッド：4つの表とその下の渓谷。',
      dark: 'ダークマウスパッド：4つの表とその下の渓谷。',
    },
  },
  sheet: {
    title: 'A4用紙',
    about: 'A4用紙1枚の両面に早見表全体が収まります。ダーク版は紙より画面で見やすいです。',
    names: { bright: 'ライトA4用紙', dark: 'ダークA4用紙', plain: 'シンプルA4用紙' },
    pictures: {
      bright: 'ライトA4用紙、1ページ目。',
      dark: 'ダークA4用紙、1ページ目。',
      plain: 'シンプルA4用紙、1ページ目。',
    },
    secondPage: '2ページ目。',
  },

  how: {
    title: '印刷の方法',
    home: {
      title: '自宅で',
      text: '<a href="#sheet">A4用紙</a>から PDF をダウンロードし、両面印刷してください。A4以外の紙なら「ページに合わせる」を選びます。ポスターとデスクマットは大きすぎるため文字が極小になります。',
    },
    copyShop: {
      title: '印刷所で',
      text: 'ポスターの PDF を持っていき、A2かA1を依頼してください。米国では18 × 24インチが目安です。白い余白があれば、画像の端から5&nbsp;mm（0.2&nbsp;インチ）まで切っても文字は欠けません。',
    },
    online: {
      title: 'オンラインで',
      text: 'デスクマットやマウスパッドの注文サイトは通常画像ファイルを使うため、PNG をアップロードしてください。近いサイズを選び、支払い前にプレビューで文字が切れていないか確認しましょう。',
    },
    colours: '紙や布では画面より少し落ち着いた発色になります。お店が PDF に対応していなければ PNG を渡してください。',
  },

  end: {
    unofficial:
      'このサイトは非公式です。Anthropic は制作も確認もしていません。Rattle は新しく、契約構文はまだ変化しているため、印刷物の日付をご確認ください。',
    code: (repository, license) =>
      `長めのコード例は<a href="${repository}">公式リポジトリ</a>より引用。Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>。`,
    cheatSheet: '早見表へ行く',
    start: 'スタートページへ行く',
  },

  onThePrints: {
    poster: {
      title: 'Rattle ポスター',
      promise: 'コードの約束を書こう。<br>そして証明しよう。',
      finePrint:
        '非公式：Anthropic は制作も確認もしていません。長めのコードは github.com/anthropics/rattle より。Copyright 2026 Anthropic PBC, Apache License 2.0. 2026年12月。Rattle は新しく契約構文はまだ変化しています。',
    },
    'mouse-pad': {
      title: 'Rattle マウスパッド',
      finePrint: '非公式：Anthropic は制作も確認もしていません。2026年12月。',
    },
    'desk-mat': {
      title: 'Rattle デスクマット',
      finePrint:
        '非公式：Anthropic は制作も確認もしていません。長めのコードは github.com/anthropics/rattle より。Copyright 2026 Anthropic PBC, Apache License 2.0. 2026年12月。Rattle は新しく契約構文はまだ変化しています。',
    },
  },
};
