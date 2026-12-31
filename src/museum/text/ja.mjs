// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'ソフトウェアバグ博物館',
  description: '実際に起きた4件の障害を見てみよう。入力を変えて約束を破り、修正を試そう。',
  intro: '実際に起きた4件の障害。契約で見つけられるかな？',
  open: '博物館を訪ねる',
  home: 'Rattlify に戻る',
  language: '言語',
  theme: 'ライトモードとダークモードを切り替え',
  share: '共有',
  close: '閉じる',
  gallery: '展示を選ぶ',
  exhibit: (n) => `展示 ${n}`,
  run: '自分で試す',
  fail: '約束を破る',
  pass: '約束を守る',
  skip: '呼び出しを除外',
  fix: '修正を試す',
  undo: '修正を取り消す',
  reset: '例をリセット',
  playground: 'プレイグラウンドで開く',
  draft: '博物館の例',
  next: '次の展示',
  first: '最初の展示',
  decrease: '入力を減らす',
  increase: '入力を増やす',
  tiny: '単純化した例を Rattlify のシミュレーターで動かしているよ。実際のシステムでは別のソフトウェアを使っていたよ。',
  noScript: '契約を試すには JavaScript を有効にしてね。',
  badLink: 'この展示のリンクは無効だよ。ここから見学を始めよう。',
  shareTitle: 'この展示を共有',
  shareNote: '同じ入力とコードでこの展示を開くリンクだよ。スタンプはこのブラウザーに残るよ。',
  copy: 'リンクをコピー',
  copied: 'コピー済み',
  fallback: 'リンクを選んで手動でコピーしてね。',
  ticket: '博物館の入場券',
  stamps: (n, total) => `スタンプ ${n} / ${total} 個`,
  earned: 'スタンプ獲得',
  unearned: '未獲得',
  hint: '約束を破ってから同じ入力で修正に成功すると、スタンプがもらえるよ。',
  complete: '見学完了！',
  finale: '4つのバグを全部見つけたね。スタンプは一つずつ、自分で試して直した事例を表しているよ。',
  print: '入場券を印刷',
  revisit: '展示に戻る',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: '整数オーバーフロー',
      title: '大きすぎた数値',
      history:
        'Ariane 5 の初飛行で、ある値が符号付き16ビット整数の範囲を超えた。同じ変換エラーで慣性基準装置が2台とも停止した。',
      source: '501便の調査報告書（PDF）',
      label: '32,700 に足す数',
      fail: (n, result) =>
        `32,700 + ${n} = ${Number(result).toLocaleString('ja')}。符号付き16ビット整数の最大値は 32,767 だよ。67 を試そう。`,
      skip: (n) =>
        `新しい事前条件が変換前に ${(32700 + n).toLocaleString('ja')} を除外するよ。呼び出し側には代替手段か、より広い範囲の型が必要だよ。`,
      pass: (n, result) =>
        `結果は ${Number(result).toLocaleString('ja')}。範囲に収まるよ。67 より大きくすると上限を超えるよ。`,
      note: 'u64 で値を計算し、変換の上限だけをモデル化しているよ。',
    },
    mars: {
      name: '探査機 Mars Climate Orbiter',
      topic: '単位の不一致',
      title: '忘れられた換算',
      history:
        '地上のソフトウェアはスラスターの力積を重量ポンド秒で送った。航法システムはニュートン秒を想定し、影響を実際の約4.45分の1と見積もった。NASA は周回機を失った。',
      source: 'NASA の事故報告書（PDF）',
      label: '力積（lbf·s）',
      fail: (n, result, want) =>
        `${n} lbf·s を ${result} N·s と読むと力積が小さすぎるよ。モデルが想定するのは ${want} N·s だよ。`,
      pass: (n, want) =>
        n === 0
          ? 'ゼロはどちらの単位でも同じだよ。正の力積で違いを見てみよう。'
          : `関数は ${n} lbf·s を約 ${want} N·s に換算するようになったよ。単位がそろったね。`,
      note: '係数を 445 / 100 で近似し、丸めが不要になるよう 20 の倍数を使っているよ。',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'うるう日',
      title: '存在しない日付',
      history:
        '2012年2月29日、Azure は証明書の有効期限を決めるために1年を足した。2013年2月29日は存在せず、エラーでサービスに障害が起きた。',
      source: 'Microsoft の障害報告書',
      label: '2012年2月の日にち',
      fail: () => `29日をそのまま2013年に移すと無効な日付になるよ。その年の2月は28日までだったんだ。`,
      pass: (n, result) =>
        n === 29
          ? 'このモデルではその月の最終日、2013年2月28日を使うよ。'
          : `2月${result}日は両方の年にあるよ。29日を試そう。`,
      note: 'ここでは月の最終日を選んだよ。別の期限設定ルールなら3月1日を選ぶかもしれないね。',
    },
    s3: {
      name: 'Amazon S3',
      topic: '容量の限界',
      title: '稼働中のサーバーが足りない',
      history:
        'バージニア州北部での保守中、入力ミスで予定より多くのサーバーがオフラインになった。S3 のサブシステム2つに再起動が必要になり、サービスが中断した。',
      source: 'AWS の障害報告書',
      label: 'オフラインにする台数',
      fail: (n, result) => `12台中${n}台を止めると残りは${result}台。この例では少なくとも4台の稼働が必要だよ。`,
      pass: (n, result) => `12台中${result}台が稼働を続けるよ。8台より多く止めてみよう。`,
      skip: (n) => `事前条件が${n}台の停止要求を拒むよ。呼び出し側は12台中4台以上をオンラインにしておく必要があるよ。`,
      note: '台数は説明用の例だよ。事故後、AWS は最低限の容量を確保するチェックを追加したよ。',
    },
  },
};
