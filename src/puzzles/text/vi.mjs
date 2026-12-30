// Toàn bộ câu chữ của tám câu đố nhẹ nhàng.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Ngôn ngữ',

  title: 'Đánh bại trợ lý lười biếng',
  description:
    'Tám câu đố nhẹ nhàng về lời hứa. Trợ lý lười biếng luôn giữ mọi lời hứa bạn yêu cầu, nhưng làm ít việc nhất có thể. Bạn có yêu cầu đúng không?',

  heading: 'Đánh bại trợ lý lười biếng',
  how: 'Tám câu đố nhẹ nhàng. Trợ lý giữ mọi lời hứa, nhưng làm ít việc nhất có thể. Hãy buộc nó làm đúng việc!',
  noScript: 'Các câu đố này cần JavaScript, nhưng trình duyệt của bạn đang tắt nó.',

  puzzles: 'Các câu đố',
  answer: 'Câu trả lời của trợ lý',

  end: {
    text: 'Khi AI viết mã và máy tính kiểm tra chứng minh, con người còn lại một việc: yêu cầu đúng thứ mình muốn. Đó chính là điều bạn vừa luyện tập.',
    course: 'Học Rattle',
    bridge: 'Năm ngôn ngữ, một cây cầu',
    again: 'Chơi lại từ đầu',
  },

  footer: {
    fair: 'Trợ lý biết vài mánh khóe trong mỗi câu đố. Trình duyệt của bạn thực sự thử chúng trên rất nhiều ví dụ nhỏ, ưu tiên cách lười nhất trước, và hiện cách đầu tiên giữ trọn mọi lời hứa của bạn.',
    game: 'Chơi Stampede!',
    start: 'Về trang chủ',
  },

  script: {
    puzzle: (n, name) => `Câu đố ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Câu đố ${n}: ${name}, đã giải`,
    count: (solved, all) => `Đã giải ${solved}/${all}`,

    wish: (wish) => `<span class="who">Bạn yêu cầu:</span> “${wish}”`,
    question: {
      usual: 'Bạn muốn những lời hứa nào?',
      youPromise: 'Đổi lại bạn hứa điều gì?',
      youAreLazy: 'Bạn sẽ gõ gì vào?',
    },

    button: { ask: 'Hỏi trợ lý', type: 'Gõ vào', next: 'Câu đố tiếp theo', finish: 'Hoàn tất' },

    helper: {
      asleep: 'Khò khò… Gọi tôi dậy khi bạn sẵn sàng nhé.',
      ready: 'Được rồi. Chỉ thế thôi sao?',
      youPromise: 'Tôi sẵn sàng rồi. Bạn hứa gì với tôi nào?',
      youAreLazy: 'Đến lượt bạn! Bạn có thể lười tới mức nào?',
      pickOne: 'Chọn một cái trước đã!',
      lazier: 'Chà. Còn lười hơn cả tôi nữa!',
      tooMuchWork: 'Trang web đồng ý đấy. Nhưng thế mà gọi là lười à?',
      notAccepted: 'Ha, trang web không cho bạn vào với mật khẩu đó đâu.',
      end: 'Tôi chịu thua. Bạn nghĩ tới mọi thứ rồi!',
    },

    board: {
      empty: 'Kết quả bạn nhận được sẽ hiện ở đây.',
      lastAnswer: 'Câu trả lời gần nhất:',
      noPromise: 'Bạn chẳng yêu cầu lời hứa nào, nên:',
      trick: 'Mọi lời hứa đều được giữ. Nhưng nhìn xem:',
      stuck: 'Không ai làm được điều này',
      tryAgain: 'Thử lại',
      notLazy: 'Chưa đủ lười',
      solved: 'Giải được rồi! Giờ trợ lý buộc phải làm tử tế.',
      solvedLazily: 'Giải được rồi! Lười hết mức có thể.',
      end: 'Vẫn còn một mánh cuối',
      impossible: 'bất khả thi',
      refused: 'Tôi không nhận danh sách này',
      wanted: 'Điều bạn muốn',
    },
    promisedTooMuch: 'Bạn đã hứa quá nhiều. Giờ trợ lý có thể từ chối cả một danh sách hoàn toàn hợp lệ.',
    onlyNeeded: (promises) => `Bạn chỉ cần ${promises.map((promise) => `“${promise}”`).join(' và ')}.`,
    notNeeded: (promise) => `Bạn không cần “${promise}”. Những lời hứa còn lại là đủ.`,
    seeTrick: 'Muốn xem mánh khóe không? Bỏ bớt một lời hứa cần thiết rồi hỏi lại nhé.',
    seeTrickOfYours: 'Muốn xem mánh khóe không? Hứa thêm một điều nữa rồi hỏi lại nhé.',
    more: (section, lesson) => `Xem thêm trong khóa học, phần ${section}: ${lesson}`,

    aloud: { helper: (sentence) => `Trợ lý nói: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    comma: ', ',
    nothing: 'không có gì',
    empty: 'trống',

    rounds: {
      biggest: {
        name: 'Số lớn nhất',
        wish: 'Danh sách của tôi có các số tới 1.000. Số nào lớn nhất?',
        about: 'Câu trả lời:',
        brought: 'Danh sách',
        got: 'Câu trả lời',
        promises: {
          atLeast: 'Nó lớn hơn hoặc bằng mọi số trong danh sách.',
          inList: 'Nó là một trong các số của danh sách.',
          bigger: 'Nó lớn hơn mọi số trong danh sách.',
        },
        ways: {
          zero: 'Số không. Tôi lúc nào cũng trả lời là không.',
          million: 'Một triệu! Số đó ăn đứt mọi số trong danh sách của bạn.',
          first: 'Tôi chỉ đọc số đầu tiên thôi. Nó có trong danh sách mà!',
          honest: 'Thôi được. Tôi sẽ xem hết cả danh sách.',
        },
        impossible: { bigger: 'Lớn hơn tất cả chúng, lại còn là một trong số chúng? Không ai làm được.' },
        learnt: 'Một lời hứa ngăn câu trả lời quá nhỏ. Lời hứa kia ngăn nó bị bịa ra. Bạn cần cả hai nửa.',
        short: 'Yêu cầu cả hai nửa: không quá nhỏ và không tự bịa ra.',
        word: 'Trong Rattle, lời hứa về câu trả lời được gọi là <code>ensures</code>.',
      },

      order: {
        name: 'Sắp xếp lại',
        wish: 'Sắp xếp danh sách của tôi từ nhỏ đến lớn. Nó gồm các số nguyên từ 0 đến 1.000.',
        about: 'Danh sách mới:',
        brought: 'Danh sách',
        got: 'Danh sách mới',
        promises: {
          inOrder: 'Nó tăng dần từ nhỏ đến lớn.',
          asLong: 'Nó dài bằng danh sách cũ.',
          hasAll: 'Nó chứa mọi số từng có trong danh sách cũ.',
          sameNumbers: 'Nó chứa đúng các số như danh sách cũ, với số lần xuất hiện giống hệt.',
        },
        ways: {
          untouched: 'Trả lại danh sách cho bạn đây. Tôi chẳng đụng vào đâu.',
          nothing: 'Một danh sách trống. Chẳng có gì trong đó bị sai thứ tự cả!',
          zeros: 'Toàn số không. Dài y như của bạn và đúng thứ tự hoàn hảo.',
          upToThousand: 'Đây là mọi số từ 0 đến một nghìn. Mấy số của bạn nằm đâu đó trong này đấy.',
          repeatLast: 'Có số nào đó xuất hiện hai lần. Tôi quên mất là số nào nên lặp lại số cuối.',
          honest: 'Thôi được. Tôi sẽ sắp xếp đàng hoàng.',
        },
        learnt:
          '“Đúng thứ tự” chẳng nói gì về nội dung bên trong. “Đúng các số đó, mỗi số đủ số lần” mới là nửa mà mọi người hay quên.',
        short: 'Nói rõ bên trong phải có gì, chứ không chỉ trông ra sao.',
        word: 'Đây là một cái bẫy nổi tiếng, và khóa học dành hẳn một bài nói về nó.',
      },

      guest: {
        name: 'Danh sách khách mời',
        wish: 'Tìm một cái tên trong danh sách khách mời. Cho tôi biết số thứ tự, hoặc nói ‘không có’.',
        about: 'Câu trả lời:',
        brought: 'Bạn tìm',
        got: 'Câu trả lời',
        names: { ana: 'An', ben: 'Bình', cleo: 'Chi', dora: 'Dũng' },
        search: (name, names) => `${name}, trong danh sách ${names}`,
        searchNobody: (name) => `${name}, trong danh sách chẳng có ai`,
        place: (n) => `số ${n}`,
        notThere: '“không có”',
        promises: {
          hit: 'Nếu đó là một con số, cái tên nằm ở đúng số thứ tự đó.',
          miss: 'Nếu là “không có”, cái tên không nằm trong danh sách.',
          alwaysNumber: 'Nó luôn là một con số, không bao giờ là “không có”.',
        },
        ways: {
          notThere: 'Không có. Tôi còn chẳng thèm nhìn.',
          numberOne: 'Số 1. Ai cũng là số 1 hết!',
          honest: 'Thôi được. Tôi sẽ đọc danh sách từ trên xuống dưới.',
        },
        impossible: {
          alwaysNumber:
            'Thế nếu tên không có trong danh sách thì sao? Khi đó chẳng số nào đúng, mà bạn lại không cho tôi nói “không có”.',
        },
        learnt: 'Có hai loại câu trả lời ở đây: một con số và “không có”. Mỗi loại đều cần lời hứa riêng.',
        short: 'Mỗi loại câu trả lời đều cần một lời hứa riêng.',
        word: 'Một ví dụ chính thức của Rattle có đúng hai lời hứa này. Chúng được đặt tên là <code>hit</code> khi tìm thấy và <code>miss</code> khi không thấy.',
      },

      password: {
        name: 'Đến lượt bạn lười',
        wish: 'Một trang web đòi bạn đặt mật khẩu. Chỉ làm vừa đủ mức bắt buộc thôi!',
        given: 'Mật khẩu phải có:',
        promises: {
          long: 'ít nhất 8 ký tự',
          capital: 'một chữ cái in hoa',
          number: 'một chữ số',
          sign: 'một ký hiệu, như ! hoặc ?',
        },
        picks: {
          short: { password: 'Aa1!', says: 'Lười đấy, nhưng ngắn quá.' },
          hard: {
            password: 'kN8!pL4?tV6',
            says: 'Đủ cả bốn điều kiện. Nhưng ai mà nhớ nổi? Quá mất công cho một trợ lý lười biếng.',
          },
          common: {
            password: 'Matkhau1!',
            says: 'Đủ cả bốn điều kiện, và là một trong những mật khẩu đầu tiên kẻ trộm sẽ thử.',
          },
          goats: {
            password: 'bảy con dê tím chơi cờ vua',
            says: 'Mật khẩu này thực sự rất khó đoán! Nhưng nó không có chữ hoa, không có số và không có ký hiệu.',
          },
        },
        learnt:
          'Những quy tắc này vừa quá yếu lại vừa quá chặt. Chúng cho “Matkhau1!” đi qua, nhưng lại chặn mất đàn dê chơi cờ vua, vốn khó đoán hơn nhiều.',
        short: 'Một quy tắc tồi vẫn tồi ngay cả khi được tuân thủ.',
        word: 'Chứng minh chỉ cho thấy lời hứa đã được giữ. Lời hứa đó có đúng hay không là tùy ở bạn.',
      },

      bill: {
        name: 'Chia hóa đơn',
        wish: 'Chia hóa đơn cho nhóm bạn công bằng nhất có thể. Đô la chẵn, không tính xu.',
        about: 'Số tiền mỗi người trả, theo đô la chẵn:',
        brought: 'Hóa đơn',
        got: 'Mỗi người trả',
        sum: (dollars, friends) => plural('vi', friends, { other: `$${dollars} cho ${friends} người bạn` }),
        dollars: (n) => `$${n}`,
        promises: {
          sum: 'Cộng tất cả lại đúng bằng hóa đơn.',
          equal: 'Ai cũng trả đúng số tiền như nhau.',
          near: 'Người trả nhiều nhất và ít nhất chênh nhau không quá $1.',
          notNegative: 'Không ai trả ít hơn $0.',
        },
        ways: {
          nobody: 'Không ai trả đồng nào. Rất công bằng!',
          firstFriend: 'Người bạn đầu tiên trả hết cho cả nhóm. Xong.',
          honest: 'Thôi được. Tôi sẽ chia cho đàng hoàng.',
        },
        impossible: { equal: 'Ba người bạn, $10, ai cũng trả bằng nhau mà không có xu lẻ? Không ai làm được.' },
        learnt:
          'Lời hứa cũng có thể quá chặt. “Đúng bằng nhau” nghe có vẻ công bằng hơn, nhưng ba người bạn không bao giờ chia được $10 thành các số đô la nguyên.',
        short: 'Đừng đòi hỏi điều không ai làm được.',
        word: 'Bạn cần hai lời hứa cùng lúc. Trong Rattle, bạn nối chúng bằng <code>×</code>, nghĩa là “và”.',
      },

      empty: {
        name: 'Phần cam kết của bạn',
        wish: 'Và giờ là số lớn nhất của bất kỳ danh sách nào, kể cả danh sách trống.',
        given:
          'Lần này lời hứa của trợ lý đã cố định: câu trả lời là một số trong danh sách và lớn hơn hoặc bằng mọi số trong đó.',
        about: 'Danh sách của bạn:',
        brought: 'Danh sách',
        got: 'Câu trả lời',
        promises: {
          single: 'Nó có nhiều nhất một số.',
          some: 'Nó có ít nhất một số.',
          sorted: 'Nó đã được sắp từ nhỏ đến lớn.',
        },
        ways: {
          onlyOne: 'Chỉ có một số thôi à? Vậy đó là số lớn nhất luôn.',
          readLast: 'Sắp thứ tự sẵn rồi à? Thế tôi chỉ đọc số cuối thôi.',
          honest: 'Thôi được. Cứ đưa tôi bất kỳ danh sách nào có phần tử.',
        },
        impossible: {
          single: 'Danh sách trống cũng có nhiều nhất một số. Mà vẫn chẳng có số lớn nhất!',
          sorted: 'Danh sách trống cũng đúng thứ tự. Mà vẫn chẳng có số lớn nhất!',
          otherwise: 'Số lớn nhất trong danh sách trống là số nào? Làm gì có! Bạn phải hứa với tôi trước đã.',
        },
        learnt:
          'Đôi khi trợ lý chỉ giữ được lời hứa nếu bạn cũng hứa điều gì đó. Nhưng chỉ hứa đúng điều nó cần thôi, nếu không nó có thể từ chối một danh sách hoàn toàn hợp lệ.',
        short: 'Đôi khi chính bạn cũng phải hứa một điều.',
        word: 'Trong Rattle, lời hứa của bên yêu cầu được gọi là <code>requires</code>.',
      },

      photos: {
        name: 'Chuyển ảnh của tôi',
        wish: 'Chuyển ảnh từ điện thoại sang laptop của tôi.',
        about: 'Sau đó:',
        brought: 'Trước',
        got: 'Sau đó',
        names: { beach: 'biển', cat: 'mèo', birthday: 'sinh nhật', snow: 'tuyết', foot: 'bàn chân tôi' },
        places: (phone, laptop) => `Điện thoại: ${phone}. Laptop: ${laptop}.`,
        promises: {
          arrived: 'laptop có mọi bức ảnh từng nằm trên điện thoại.',
          stays: 'điện thoại vẫn còn đủ mọi bức ảnh của nó.',
          gone: 'trên điện thoại không còn bức ảnh nào nữa.',
          kept: 'laptop vẫn giữ mọi bức ảnh từng có trước đó.',
          nothingNew: 'không ai thêm bức ảnh mới nào.',
        },
        ways: {
          nothing: 'Tôi chẳng làm gì cả. Mọi thứ vẫn y nguyên chỗ cũ.',
          deleted: 'Tôi xóa sạch rồi. Điện thoại của bạn trống trơn gọn gàng nhé!',
          copied: 'Tôi sao chép rồi. Chúng vẫn còn nguyên trên điện thoại bạn đấy.',
          replaced: 'Một cú nhấp, và ảnh của bạn thay thế sạch mọi thứ trên laptop.',
          extraPhoto: 'Chuyển xong hết rồi! Ối, tôi lỡ chụp thêm tấm ảnh bàn chân tôi.',
          honest: 'Thôi được. Tôi sẽ chuyển từng tấm một.',
        },
        impossible: { stays: 'Vẫn còn đủ mọi ảnh trên điện thoại, lại vừa không còn tấm nào? Không ai làm được.' },
        learnt:
          'Khi thứ gì đó thay đổi, hãy nói rõ nó trông ra sao về sau, và cả những gì phải giữ nguyên như cũ. Chẳng ai nhớ tới mấy tấm ảnh sinh nhật cho đến khi chúng biến mất.',
        short: 'Nói rõ những gì phải giữ nguyên như cũ.',
        word: 'Trong Rattle, hai thời điểm này được gọi là <code>old</code> và <code>new</code>.',
      },

      twice: {
        name: 'Gấp đôi lên',
        wish: 'Tôi đưa bạn một số nguyên. Hãy trả về số gấp đôi.',
        about: 'Câu trả lời:',
        brought: 'Số của bạn',
        got: 'Câu trả lời',
        promises: {
          two: 'Với 2, kết quả là 4.',
          even: 'Với mọi số, kết quả là số chẵn.',
          ten: 'Với 10, kết quả là 20.',
          every: 'Với mọi số, kết quả là số đó cộng với chính nó.',
          hundred: 'Với 100, kết quả là 200.',
        },
        ways: {
          zero: 'Số không. Tôi lúc nào cũng trả lời là không.',
          always: ([number]) => `Tôi luôn trả lời ${2 * number}. Đúng với ${number} còn gì!`,
          byHeart: (numbers) =>
            `Tôi học thuộc lòng đáp án rồi: ${numbers.map((n) => `${n} ra ${2 * n}`).join(', ')}. Còn lại đều là 0.`,
          honest: 'Mọi số cơ à? Tôi không học thuộc hết được. Thôi được, tôi sẽ tự cộng.',
        },
        learnt:
          'Dù bạn thử bao nhiêu số, trợ lý vẫn học thuộc lòng các đáp án đó. Trước một lời hứa đúng cho mọi số, mánh đó hết tác dụng.',
        short: 'Phát biểu cho mọi số, chứ không chỉ vài số.',
        word: 'Thử vài con số gọi là kiểm thử. Chứng minh bao quát tất cả, và đó là điều Rattle đòi hỏi.',
      },
    },

    end: {
      title: 'Bạn đã đánh bại trợ lý lười biếng',
      trick:
        'Tôi hoàn toàn có thể im lặng không trả lời. Trong Rattle, nhãn <code>#[total]</code> chặn luôn cả chiêu đó.',
    },
  },
};
