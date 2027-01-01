// Toàn bộ câu chữ của trò chơi Stampede!
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Ngôn ngữ',

  title: 'Stampede! Trò chơi về chứng minh',
  description:
    'Những con số lao ầm ầm trên đường. Hãy chạm vào những số phá vỡ quy tắc trước khi chúng tới cầu. Cho đến khi 256 số ùa tới cùng lúc, và chỉ có chứng minh mới giúp được.',

  intro: 'Chạm vào những con số phá vỡ quy tắc, <span>trước khi chúng tới cầu.</span>',
  play: 'Chơi',
  endlessRounds: 'Vòng bất tận',
  puzzles: 'Chơi câu đố nhẹ nhàng',
  startPage: 'Trang chủ',

  noScript: { why: 'Trò chơi này cần JavaScript, nhưng trình duyệt của bạn đang tắt nó.', link: 'Về trang chủ' },

  labels: {
    canvas: 'Con đường dẫn ra cầu với những người chạy mang số',
    otherPages: 'Các trang khác',
    pause: 'Tạm dừng',
  },

  script: {
    sound: 'Âm thanh',
    slower: 'Chạy chậm hơn',
    best: (score) => `Điểm cao nhất của bạn là ${score}.`,

    prove: {
      button: 'Chứng minh!',
      done: 'Đã chứng minh',
      ready: 'Chứng minh',
      notReady: (written, all) => `Chứng minh. Đã viết ${written}/${all} phần của chứng minh`,
    },

    planks: (left, all) => `Còn ${left}/${all} tấm ván`,
    across: (n) => `${n} đã qua`,

    rules: {
      small: {
        title: (n) => `Nhỏ hơn ${n}`,
        road: (n) => `dưới ${n}`,
        no: (x, n) => `${x} không nhỏ hơn ${n}.`,
        yes: (x, n) => `${x} nhỏ hơn ${n}.`,
        explain: (n) => `x là số trên người chạy. Cây cầu yêu cầu x nhỏ hơn ${n}.`,
      },
      upto: {
        title: (n) => `${n} trở xuống`,
        road: (n) => `tới ${n}`,
        no: (x, n) => `${x} lớn hơn ${n}.`,
        yes: (x, n) => `${x} nhỏ hơn ${n}.`,
        allowedNow: (n) => `Giờ thì ${n} được phép qua.`,
        equal: (n) => `${n} không lớn hơn ${n}.`,
        explain: (n) => `≤ nghĩa là “nhỏ hơn hoặc bằng”, nên ${n} cũng được qua.`,
      },
      not: {
        title: (n) => `Mọi số trừ ${n}`,
        road: (n) => `khác ${n}`,
        no: (n) => `${n} là số duy nhất không được qua.`,
        yes: (x, n) => `${x} khác ${n}.`,
        explain: (n) => `≢ nghĩa là “khác”. Chỉ riêng ${n} phải đứng ngoài.`,
      },
      even: {
        title: 'Chỉ số chẵn',
        road: 'chẵn',
        no: (x) => `${x} là số lẻ.`,
        yes: (x) => `${x} là số chẵn.`,
        explain:
          'Số chẵn tận cùng bằng 0, 2, 4, 6 hoặc 8. % là số dư khi chia: 7 % 2 là 1, còn 8 % 2 là 0. ≡ nghĩa là “bằng”.',
      },
      tens: {
        title: 'Chỉ 0, 10, 20 …',
        road: '0, 10, 20 …',
        no: (x, digit) => `${x} tận cùng bằng ${digit}, không phải 0.`,
        yes: (x) => `${x} tận cùng bằng 0.`,
        zero: '0 % 10 bằng 0.',
        explain: 'Các số này tận cùng bằng 0. % là số dư khi chia: 25 % 10 là 5, còn 30 % 10 là 0. ≡ nghĩa là “bằng”.',
      },
      between: {
        title: (a, b) => `Từ ${a} đến ${b}`,
        road: (a, b) => `${a} đến ${b}`,
        tooSmall: (x, a) => `${x} nhỏ hơn ${a}.`,
        tooBig: (x, b) => `${x} lớn hơn ${b}.`,
        yes: (x, a, b) => `${x} nằm từ ${a} đến ${b}.`,
        explain: '× giữa hai quy tắc nghĩa là “và”. Cả hai đều phải đúng.',
      },
      place: {
        title: (last) => `Vị trí 0 đến ${last}`,
        road: (last) => `0 đến ${last}`,
        no: (i, last) => `Không có vị trí ${i}, vị trí cuối là ${last}.`,
        yes: (i) => `Vị trí ${i} có trong danh sách.`,
        explain: (count, last) => {
          const inWords = { 3: 'ba', 4: 'bốn', 5: 'năm', 6: 'sáu', 7: 'bảy' }[count];
          return `Người chạy mang số vị trí, chữ đậm dưới ô. Ta đếm từ 0, nên vị trí cuối trong ${inWords} ô là ${last}.`;
        },
      },
      sum: {
        title: 'Tổng từ 255 trở xuống',
        road: 'tới 255',
        no: (a, b, sum) => `${a} + ${b} bằng ${sum}, lớn hơn 255.`,
        yes: (a, b, sum) => `${a} + ${b} chỉ bằng ${sum}.`,
        explain: 'Mỗi người chạy mang hai số. Kiểu u8 tối đa là 255, nên nếu a + b lớn hơn sẽ không vừa.',
      },
      order: {
        title: 'Số đầu không lớn hơn',
        road: 'low, high',
        no: (a, b) => `${a} lớn hơn ${b}.`,
        yes: (a, b) => `${a} nhỏ hơn ${b}.`,
        equal: (a) => `${a} và ${a} bằng nhau, vẫn ổn.`,
        explain: 'Mỗi người chạy mang hai số, low và high. Dấu ≤ cho hai số bằng nhau đi qua.',
      },
      nobody: {
        title: 'Nhỏ hơn 0',
        road: 'dưới 0',
        no: (x) => `${x} không nhỏ hơn 0. Chẳng số nào nhỏ hơn cả.`,
        explain: 'Nghĩ kỹ trước khi chạm. Ai được phép qua ở đây?',
        after: 'Chẳng ai qua được cả. Một quy tắc không ai giữ nổi thì vô ích, dù có chứng minh hoàn hảo.',
      },
      everybody: {
        title: '255 trở xuống',
        road: 'tới 255',
        yes: (x) => `${x} hợp lệ. Một u8 không bao giờ lớn hơn 255.`,
        explain: 'Nghĩ kỹ trước khi chạm. x là một u8, tức là từ 0 đến 255.',
        after: 'Ai cũng qua được: một u8 không bao giờ lớn hơn 255. Quy tắc đó chẳng đòi hỏi gì cả.',
      },
    },

    pops: {
      close: (points) => `Sát nút! +${points}`,
      saved: (points) => `Hú vía! +${points}`,
      double: (points) => `Cú đúp! +${points}`,
      strike: (points) => `Hạ gọn! +${points}`,
      oops: 'Ối!',
      lazy: (points) => `Vừa đủ! +${points}`,
      turnBack: (n, points) => plural('vi', n, { other: `${n} quay đầu! +${points}` }),
    },

    say: {
      stop42: { tap: 'Chặn 42 lại! Chạm vào nó.', keys: 'Chặn 42 lại! Nhấn ↓.' },
      let3Cross: 'Đúng rồi! Giờ là 3. Nó nhỏ hơn 10, cứ để nó qua.',
      keep3: 'Không, để 3 qua! Nó nhỏ hơn 10.',
      lessonDone: 'Tốt lắm! Mỗi cú chạm cho tôi thêm thời gian viết chứng minh. Chặn số sai lại!',

      waves: [
        'Chạm vào mọi số phá vỡ quy tắc!',
        'Chặn chúng trên vạch vàng để ghi thêm điểm!',
        'Số bạn chặn sẽ húc đổ các số sai phía sau nó.',
        'Nhìn chữ số cuối cùng nhé.',
        'Cẩn thận, có đứa đổi làn đấy.',
      ],

      proofAsGift: 'Chứng minh xong rồi! Và chúng đang tới…',
      tooMany: { tap: 'Đông quá! Nhấn “Chứng minh!”.', keys: 'Đông quá! Nhấn phím cách.' },
      proofReady: { tap: 'Chứng minh xong rồi. Nhấn “Chứng minh!”!', keys: 'Chứng minh xong rồi. Nhấn phím cách!' },
      proofStillReady: {
        tap: 'Chứng minh vẫn sẵn sàng. Nhấn “Chứng minh!”!',
        keys: 'Chứng minh vẫn sẵn sàng. Nhấn phím cách!',
      },
      proved: 'Đã chứng minh! Chỉ số đúng mới qua được “if” mới. Chạm chúng để lấy thêm điểm!',

      sorry: (number, why) => `Xin lỗi, ${number}! ${why}`,
      unchecked: (why) => `Cây cầu không tự kiểm tra. ${why}`,
      hidden: 'Khoan đã! Tôi chưa thấy con số.',

      lazy: (points) => `Chú chậm chạp kia hợp lệ đấy. +${points} điểm vì đã chờ!`,
      boxesFell: (last) => `Vài ô vừa rơi mất! Giờ vị trí cuối là ${last}.`,

      wellDone: ['Làm tốt lắm!', 'Hay quá!', 'Cây cầu vẫn còn nguyên!'],
      didNotLook: 'Thấy chưa? Tôi chẳng cần nhìn lấy một đứa nào.',
      mendedPlank: 'Tôi đã sửa lại một tấm ván cho bạn.',
      mendedCracks: 'Tôi đã vá các vết nứt.',
      mendedRound: 'Không sai phát nào! Nên tôi đã sửa lại một chỗ.',

      allAtOnce: 'Cả 256 cùng lúc! Nhanh lên, chạm đi!',
      smallerThan200: (x) => `${x} nhỏ hơn 200!`,
      stop: (caught) => `Dừng! Bạn chặn được ${caught}/56. Không ai làm tay nổi đâu. Chứng minh đi!`,
      openRoad: 'Đã chứng minh! Lệnh “if” đuổi hết số sai về nhà. Không ai phải canh nữa.',
    },

    cards: {
      sign: {
        over: 'Cây cầu yêu cầu',
        mayCross: 'Được qua',
        tapIt: 'Chạm ngay!',
        keys: 'Phím: ← ↓ → chạm người chạy đầu tiên trên làn. Phím cách là “Chứng minh!”.',
        go: 'Bắt đầu!',
      },
      pause: {
        title: 'Tạm dừng',
        rules:
          'Chạm vào những người chạy phá vỡ quy tắc. Chặn trên vạch vàng được nhiều điểm nhất. Chạm nhầm sẽ làm nứt một tấm ván.',
        proof: 'Mỗi cú chạm đúng cho Ra thêm thời gian viết chứng minh. Khi sẵn sàng, hãy nhấn “Chứng minh!”.',
        keys: 'Phím: ← ↓ → chạm người chạy đầu tiên trên làn. Phím cách là “Chứng minh!”, P là tạm dừng.',
        goOn: 'Tiếp tục',
        stop: 'Dừng ván này',
      },
      lost: {
        title: 'Cây cầu đã sập',
        tappedGoodOne: (why) => `Bạn đã chạm nhầm một số hợp lệ. ${why}`,
        again: (wave) => `Thử lại đợt ${wave}`,
        back: 'Quay lại từ đầu',
        newBest: (round) => `Kỷ lục mới! Bạn đã tới vòng ${round}.`,
        notBest: (round, missing, points) =>
          plural('vi', missing, { other: `Bạn đã tới vòng ${round}. Chỉ cần thêm ${points} điểm nữa là phá kỷ lục!` }),
        playAgain: 'Chơi lại',
      },

      big: {
        ready:
          'Bạn giỏi lắm! Nhưng một u8 có thể là bất kỳ số nào từ 0 đến 255, và giờ cả 256 số lao tới <strong>cùng lúc</strong>.',
        start: 'Tới luôn đi!',
      },
      fail: {
        stamp: 'Không dựng được',
        why: '<code>cross</code> yêu cầu <code>x &lt; 200</code>, và bên gọi phải đảm bảo điều đó. <code>stampede</code> thì không: nó nhận mọi x. Vì vậy quá trình dựng dừng lại, và chương trình như thế sẽ không bao giờ khởi chạy.',
        check: 'Kiểm tra trước bằng “if”',
      },
      builds: {
        stamp: 'Dựng thành công',
        why: 'Bên trong <code>if</code>, x luôn nhỏ hơn 200. Đó là lý do, và chứng minh chỉ cần lý do đó một lần cho cả 256 con số, trước khi bất kỳ ai chạy.',
        open: 'Mở đường!',
      },
      end: {
        title: 'Cả 200 đều qua an toàn!',
        missed: (watched, missed) => {
          const runners = plural('vi', watched, { other: `${watched} người chạy` });
          const badOnes = plural('vi', missed, { other: `${missed} số sai` });
          return `Bạn đã tự canh ${runners} và để lọt ${badOnes}.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('vi', watched, { other: `${watched} người chạy` });
          const goodOnes = plural('vi', stopped, { other: `${stopped} số hợp lệ` });
          return `Bạn đã tự canh ${runners} và không để lọt số sai nào, nhưng lại chặn nhầm ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('vi', watched, { other: `${watched} người chạy` });
          return `Bạn đã tự canh ${runners} và không bỏ sót số nào. Mắt tinh quá!`;
        },
        caughtAll:
          'Bạn thậm chí chặn được cả 56 số sai ở vòng cuối. Đỉnh quá! Nhưng có “if” thì chẳng ai phải làm thế.',
        caughtSome: (caught, rest) =>
          `Ở vòng cuối, bạn chặn được ${caught}/56 số sai. Lệnh “if” đuổi ${rest} số còn lại về nhà, và không ai phải canh nữa.`,
        caughtNone: 'Ở vòng cuối, lệnh “if” đuổi cả 56 số sai về nhà, và không ai phải canh nữa.',
        proof: (lastRound) =>
          `${lastRound} Ra đã chứng minh xong trước khi bất kỳ ai chạy. Chính chứng minh đó cũng dùng được cho hàng tỷ người chạy.`,
        inARow: 'Chuỗi đúng dài nhất',
        keepGoing: 'Chơi tiếp',
        learn: 'Học Rattle',
      },

      pick: {
        over: (round) => `Vòng ${round}`,
        title: 'Bạn muốn biển báo nào?',
        faster: 'Mỗi vòng sẽ nhanh hơn. Sau một vòng không mắc lỗi nào, tôi sẽ sửa lại một tấm ván.',
        normal: 'Điểm thường',
        double: 'Gấp đôi điểm',
        stop: 'Dừng tại đây',
      },

      score: 'Điểm',
      bestScore: 'Điểm cao nhất của bạn',
    },

    copy: {
      button: 'Sao chép kết quả',
      done: 'Đã sao chép',
      failed: 'Không sao chép được',
      lost: (score, round, number) =>
        `Tôi ghi được ${score} điểm và tới vòng ${round} trong Stampede! Rồi số ${number} hạ gục tôi. Bạn vượt qua tôi được không?`,
      won: (watched, missed) =>
        `Tôi tự canh ${watched} người chạy trong Stampede! và để lọt ${missed}. Chứng minh chẳng canh đứa nào mà không lọt đứa nào.`,
    },
  },
};
