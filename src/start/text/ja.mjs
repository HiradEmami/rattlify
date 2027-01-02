// スタートページの日本語テキストです。Rattle、Stampede!、Anthropic の名前はそのまま残します。
import { plural } from '../../shared/plural.mjs';

export default {
  language: '言語',
  christmas: 'クリスマスの飾り',
  projects: {
    mac: 'Rattle で Mac 用のネイティブアプリを作ろう（ベータ版）。',
    heading: 'Rattle のオープンソースプロジェクト',
    compiler: 'コミュニティが開発するコンパイラとビルド済みの配布版を探せます。',
    packages: 'プロジェクトに必要なパッケージを探し、依存関係を管理できます。',
    editor: 'まだ証明が必要な箇所をエディタで確認できます。',
    exercises: '小さなプログラムを修正し、約束どおりに動くことを証明してみましょう。',
    more: '<bdi>Awesome Rattle</bdi> でもっと見る',
  },
  community: {
    invite: 'Rattlify が役に立ったら、スターを付けて、これから学ぶ人にも広めてください。',
    star: 'GitHub でスターを付ける',
    follow: 'HiradEmami をフォロー',
  },

  title: 'Rattle を知ろう',
  description:
    'Rattle は、約束が証明されてからプログラムをビルドするプログラミング言語です。他の4言語と橋を渡る様子を見たり、数字の暴走を止めたり、無料コースで学べます。',

  first: {
    heading: 'Rattle 入門',
    about: 'コードが約束を守ることを証明する Anthropic の言語、Rattle の非公式ガイド。',
    compiler: 'コンパイラの確認とダウンロード',
    bridge: 'まずは橋から',
    how: 'どんな仕組み？',
  },

  tiles: {
    bridge: { title: '橋', about: '5つの言語と抜けた板。それぞれどう動くか見よう。', short: '抜けた板', go: '見る' },
    game: { title: 'ゲーム', about: 'Stampede! ルールを破る数字をタップで止めよう。', short: 'Stampede!', go: '遊ぶ' },
    course: {
      title: 'コース',
      about: (n) => plural('ja', n, { other: `少しコードを書いた人向けの、${n}本の短いレッスン。` }),
      short: (n) => plural('ja', n, { other: `${n}レッスン` }),
    },
    cheatsheet: {
      title: '早見表',
      about: 'すぐ調べられ、ポスターやマウスパッドに印刷可能。',
      short: 'すぐ調べる',
      go: '開く',
    },
  },

  introduction: {
    heading: 'どんな仕組み？',
    steps: [
      {
        title: 'だれかが約束を書く',
        text: '「2つの数のうち大きい方を返す。」短いので、人が正しいお願いかどうか確かめられます。',
      },
      {
        title: 'だれかがコードと証明を書く',
        text: '書くのはあなたでも AI でもかまいません。長くなっても、すべての行を読む必要はありません。',
      },
      {
        title: 'コンピュータが証明を確かめる',
        text: '証明はすべての数で約束が守られることを示します。<span class="nb">テストはいくつか試すだけです。</span>',
      },
    ],
    example: 'これはデモです。証明は別のファイルにあります。',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle は実験的な言語なので、まだ実際の製品作りには使わないでください。<strong>初めての方へ：</strong>まずは<a href="${bridge}">橋</a>を見て、次に<a href="${game}">ゲーム</a>で遊ぶか、<a href="${puzzles}">8つの静かなパズル</a>を解いてみてください。自分で Rattle を書くときはコースと早見表をどうぞ。`,
  },

  footer: 'このサイトは非公式です。Anthropic は制作も確認もしていません。',

  script: {
    learn: '学ぶ',
    goOn: '続ける',
    proved: '✓ 証明できました。プログラムの完成です。',
    broken: '✗ 約束が破られました。プログラムは作られません。',
    breakIt: 'コードを壊す',
    repairIt: 'コードを直す',
  },
};
