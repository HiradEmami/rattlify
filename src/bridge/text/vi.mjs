// Toàn bộ câu chữ của trang “Năm ngôn ngữ, một cây cầu”.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Năm ngôn ngữ, một cây cầu',
  description: 'Đưa năm ngôn ngữ lập trình đi qua cây cầu bị thiếu một tấm ván và xem từng ngôn ngữ xử lý ra sao.',
  language: 'Ngôn ngữ',
  chooseLanguage: 'Chọn một ngôn ngữ',

  bridge: {
    title: 'Năm ngôn ngữ lập trình bước lên một cây cầu',
    intro:
      'Cây cầu là một danh sách năm phần tử, mỗi tấm ván chứa một phần tử. Hãy chọn một tấm ván hoặc trượt dọc theo chúng để xem. Không có tấm ván 6.',
    shortIntro: 'Cây cầu là danh sách năm phần tử. Không có tấm ván 6.',
    rattle:
      'Thành viên mới là Rattle. Ở đó, bạn phải chứng minh mã làm đúng điều nó hứa, nếu không nó sẽ không bao giờ trở thành chương trình.',
    sendEveryone: 'Đưa tất cả tới tấm ván',
    hint: 'Trượt dọc theo các tấm ván, hoặc vuốt trên hình.',
    realLife:
      'Chuyện này xảy ra ngoài đời thực. Năm 2014, một lỗi tên là <a href="heartbleed">Heartbleed</a> đã làm y như C ở đây: đọc vượt quá phần cuối dữ liệu của nó. Nó cho phép kẻ tấn công rút mật khẩu và khóa bí mật từ máy chủ web mà không để lại dấu vết.',

    plank: (n) => `Tấm ván ${n}`,
    missingPlank: 'Tấm ván 6, bị thiếu',

    found: (n) => `Tấm ván ${n} có ở đó. Không gặp rắc rối gì.`,
    foundWithProof: (n) => `Đã chứng minh tấm ván ${n} tồn tại rồi mới băng qua. Cùng kết quả, xuất phát muộn hơn.`,

    missing: {
      ts: 'Thản nhiên bước ra khoảng không. Không báo lỗi. Nó chỉ nói “chẳng có gì”, rồi phần dùng sau âm thầm chạy sai.',
      py: 'Ngã xuống, và lưới an toàn hứng lại. Bạn chỉ phát hiện khi chương trình đang chạy.',
      rs: 'Đạp phanh gấp rồi dừng hẳn. Bạn chỉ phát hiện khi chương trình đang chạy.',
      c: 'Mộng du sang nhà hàng xóm rồi lấy thứ nó thấy. Không báo lỗi.',
      ra: '“Có tấm ván 6 không? Chứng minh đi,” cánh cổng hỏi. Không ai làm được, nên chương trình không bao giờ được tạo.',
    },
    wontBuild: 'Không dựng',

    prove: 'Chứng minh',
    proved: 'Đã chứng minh',

    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    allFound: (n, value) => `Tấm ván ${n}: cả năm ngôn ngữ đều trả về ${value}.`,
    allMissing: 'Tấm ván 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Không dựng.',

    soundOn: 'Bật âm thanh',
    soundOff: 'Tắt âm thanh',
  },

  counter: {
    title: 'Bộ đếm trạm thu phí đã hết số',
    small:
      'Một bộ đếm nhỏ dừng ở 255. C, Rust và Rattle dùng loại này ở đây, và nó đã đầy. Python và TypeScript mặc định đếm cao hơn nhiều. Giờ có thêm một người đi tới.',
    big: 'Giờ mọi ngôn ngữ đều có bộ đếm lớn, đặt ở 9.007.199.254.740.992. Từ con số này trở đi, kiểu số thông thường của TypeScript không thể cộng thêm một được nữa.',

    add: 'Cho thêm một người',
    again: 'Xem lại lần nữa',
    tryBig: 'Thử một số rất lớn',
    trySmall: 'Quay lại 255',

    waiting: 'Đang chờ ở cổng.',
    prove: 'Chứng minh',
    testVersion: 'Bản thử',
    finishedVersion: 'Bản cuối',

    withSmall: {
      ts: { result: 'vẫn đếm tiếp', why: 'Kiểu số thông thường của nó vượt xa 255.' },
      py: { result: 'vẫn đếm tiếp', why: 'Số nguyên của nó không bao giờ hết chỗ.' },
      rs: { result: 'tùy phiên bản', why: 'Bản thử dừng lại kèm lỗi. Bản cuối quay vòng về không.' },
      c: { result: 'quay về không', why: 'Bộ đếm quay vòng lại mà chẳng báo cho ai.' },
      ra: { result: 'không dựng', why: 'Không còn chỗ cho thêm một nữa, nên chương trình không bao giờ được tạo.' },
    },
    withBig: {
      ts: { result: 'đứng yên', why: 'Với nó, số này và số kế tiếp trông giống hệt nhau. Không báo lỗi.' },
      py: { result: 'chính xác', why: 'Số của nó tự lớn lên bao nhiêu tùy cần.' },
      rs: { result: 'chính xác', why: 'Với một bộ đếm lớn hơn.' },
      c: { result: 'chính xác', why: 'Với một bộ đếm lớn hơn.' },
      ra: { result: 'chính xác', why: 'Với bộ đếm lớn hơn, sau khi chứng minh tổng vừa vặn.' },
    },
    named: (name, result) => `${name}: ${result}`,
    spoken: (name, result) => `${name}: ${result}.`,
  },

  judge: {
    title: 'Không có gì sập cả, nhưng kết quả lại sai',
    wrong:
      'Nhiệm vụ là trao vương miện cho số lớn hơn. Ở đây x là 3 và y là 7, nhưng mã lại viết: nếu x nhỏ hơn y thì trả về x. Ối. Ai đó đã đổi chỗ hai câu trả lời. Hãy kéo vương miện sang cây xương rồng kia để sửa.',
    right:
      'Nhiệm vụ là trao vương miện cho số lớn hơn. Ở đây x là 3 và y là 7, và giờ mã viết: nếu x nhỏ hơn y thì trả về y. Vương miện nằm trên số 7. Kéo ngược lại để xem lại lỗi.',
    withMistake: 'Khi có lỗi',
    corrected: 'Đã sửa',
    drawing: 'Hai cây xương rồng, một cây nhỏ gắn số 3 và một cây cao gắn số 7, cùng một chiếc vương miện vàng.',

    no: 'Sai',
    sign: (name, answer) => `${name} giơ bảng: ${answer}`,
    wrongVerdict:
      'Bốn giám khảo trao vương miện cho cây nhỏ. Chương trình đã chạy, không gì sập và không ai bị cảnh báo. Chỉ có Rattle từ chối. Ai đó đã viết sẵn một lời hứa, “kết quả là số lớn hơn”, và đoạn mã đã phá vỡ nó.',
    rightVerdict:
      'Đổi hai câu trả lời lại cho đúng thì cả năm đều đồng ý là 7. Rattle kiểm tra lại mã với lời hứa, và lần này chương trình được tạo.',
  },

  stars: {
    title: 'Một trong 65.536 ngôi sao này là một lỗi',
    intro:
      'Mỗi ngôi sao là một cặp số bạn có thể đưa cho đoạn mã nhỏ đó, từ 0 và 0 cho tới 255 và 255. Lần này nó đúng với mọi cặp trừ đúng một cặp. Một phép thử kiểm tra một ngôi sao. Hãy xoa lên bầu trời để thử những ngôi sao bạn chạm vào và tìm ra lỗi.',
    oneTest: 'Thử 1 lần',
    hundredTests: 'Thử 100 lần',
    prove: 'Chứng minh',
    again: 'Giấu lỗi mới',
    drawing: 'Bầu trời đêm với 65.536 ngôi sao. Mỗi ngôi sao đại diện cho một cặp đầu vào có thể xảy ra.',

    noTests: 'Chưa chạy phép thử nào.',
    newBug: 'Một lỗi mới đang ẩn nấp. Chưa chạy phép thử nào.',
    share: (part, digits) =>
      part.toLocaleString('vi', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `Số lớn hơn giữa ${x} và ${y}? Nó trả lời ${answer}. Đúng. Bạn đã kiểm tra ${tests.toLocaleString('vi')}/65.536, tức ${share}.`,
    hundredTested: (tests, share) =>
      `100 phép thử ngẫu nhiên, tất cả đều đúng. Bạn đã kiểm tra ${tests.toLocaleString('vi')}/65.536, tức ${share}. Lỗi vẫn còn ngoài kia.`,
    rubbed: (tests, share) =>
      plural('vi', tests, {
        other: `${tests.toLocaleString('vi')} phép thử, tất cả đều đúng. Con số đó là ${share} bầu trời. Lỗi vẫn còn ngoài kia.`,
      }),
    found: (tests) => plural('vi', tests, { other: `Ăn may tìm ra sau ${tests.toLocaleString('vi')} phép thử!` }),
    unlikely: 'Xác suất nghiêng hẳn về phía bất lợi cho bạn đấy.',
    bug: (x, y, wrong) => `Số lớn hơn giữa ${x} và ${y}?<br>Nó trả lời ${wrong}. Sai!`,
    proving: 'Đang chứng minh: mọi ngôi sao cùng một lúc.',
    proofFails:
      'Chứng minh thất bại, nên chương trình không bao giờ được tạo. Máy tính cũng có thể thử hết 65.536 ngôi sao trong chớp mắt, nhưng số lớn hơn sẽ tạo ra quá nhiều cặp. Chứng minh bao quát tất cả. Phần khó là: ai đó phải viết ra lời hứa và phần chứng minh.',
  },

  when: {
    title: 'Khi nào bạn phát hiện ra?',
    intro:
      'Vẫn ba lỗi đó, được xếp theo thời điểm có ai đó báo cho bạn biết. Con số lỗi chỉ xuất hiện khi chương trình đang chạy, giống như tấm ván bạn chọn.',
    mistake: 'Lỗi',
    before: 'Trước khi chạy',
    during: 'Trong khi chạy',
    never: 'Không ai báo',
    spokenBefore: 'Trước khi chạy:',
    spokenDuring: 'Trong khi chạy:',
    spokenNever: 'Không ai báo:',
    plank: { title: 'Tấm ván bị thiếu', text: 'Yêu cầu phần tử thứ 6 trong danh sách năm phần tử.' },
    counter: {
      title: 'Bộ đếm đầy',
      text: 'Cộng 1 vào 255. Python và TypeScript chỉ đơn giản đếm tiếp lên 256, nên đó không phải lỗi với chúng.',
    },
    crown: {
      title: 'Vương miện sai chỗ',
      text: 'Đoạn mã chạy mượt mà và chọn số nhỏ hơn. Rattle bắt được nó chỉ vì ai đó đã viết ra lời hứa. Một bài kiểm thử cũng bắt được nó ở các ngôn ngữ khác, nhưng ở đây không ai viết.',
    },
    testVersion: 'bản thử',
    finishedVersion: 'bản cuối',
    noOne: 'Không có',
    others:
      'Chúng tôi chọn ba lỗi thường lọt qua. TypeScript và Rust vẫn bắt được nhiều lỗi khác trước khi chương trình chạy, chẳng hạn như nhầm lẫn văn bản với số. Và nếu bạn gõ thẳng con số lỗi vào mã, Rust cũng sẽ từ chối dựng.',
    honest:
      'Chúng tôi tự chạy cả năm ngôn ngữ. Với Rattle, chúng tôi dựng trình biên dịch từ mã nguồn của Anthropic và đưa cho nó ba lỗi trên. Nó đã từ chối cả ba. Rattle do Anthropic tạo ra.',
  },

  price: {
    title: 'Vậy sao không phải ai cũng dùng Rattle?',
    intro:
      'Vì chứng minh tốn công sức, và vì Rattle mới là một thử nghiệm. Những người tạo ra nó nói rằng nó có các lỗ hổng đã biết, họ không bảo trì nó, và không ai nên dùng nó cho sản phẩm thực tế. Bên dưới là đoạn mã chọn số lớn hơn. Bản Rattle là ví dụ trong chính tài liệu hướng dẫn của nó, được chia thành bốn phần.',
    hours: '4–6 giờ',
    hoursText:
      'để dựng Rattle từ mã nguồn. Bạn có thể bỏ qua bước đó bằng <a href="compiler">bản tải của Rattlify cho x86-64 Linux</a>.',
    computersText:
      'loại máy tính chạy được chương trình của nó: máy tính 64-bit chạy Linux. Không có Windows, không có Mac, không có điện thoại. Bốn ngôn ngữ kia chạy gần như ở mọi nơi.',
    packagesText:
      'kho công khai các thành phần làm sẵn, thứ lập trình viên gọi là gói thư viện. Bốn ngôn ngữ kia đều có kho khổng lồ.',
    lines: (name, n) => plural('vi', n, { other: `${name}, ${n} dòng` }),
    parts: {
      code: 'Đoạn mã',
      promise: 'Lời hứa nó đưa ra',
      meaning: '“larger” có nghĩa là gì',
      proof: 'Chứng minh rằng nó giữ lời hứa',
    },
  },

  pick: {
    title: 'Bạn nên cử ai qua cầu?',
    intro:
      'Rattle là ngôn ngữ duy nhất ở đây chặn cả ba lỗi trước khi chương trình ra đời. Cái giá phải trả: ai đó phải viết lời hứa và chứng minh, và Rattle hiện mới chỉ là thử nghiệm.',
    cards: {
      ts: 'Trang web và ứng dụng web. Nó chuyển sang JavaScript mà mọi trình duyệt đều chạy, và bắt lỗi nhầm lẫn ngay khi bạn gõ.',
      py: 'Tập lệnh, dữ liệu và AI. Con đường nhanh nhất từ ý tưởng đến sản phẩm chạy được.',
      rs: 'Phần mềm nhanh, phải giữ an toàn, và dành cho người dùng thật ngay hôm nay.',
      c: 'Thiết bị nhỏ gọn, hệ điều hành và kho mã khổng lồ đã được viết bằng ngôn ngữ này.',
      ra: 'Để học hỏi và thử nghiệm. Nếu AI viết mã, một chứng minh có thể kiểm tra nó. Đừng dùng cho sản phẩm thực tế.',
    },
  },

  footer: {
    start: 'Về trang chủ',
    title: 'Cách kiểm chứng trang này',
    notes: [
      'Chúng tôi chạy thật các lỗi này vào ngày 18 tháng 12 năm 2026 với Python 3.12, Node 24 (cho TypeScript), Rust 1.100 và clang 19 (cho C). Con số lỗi được đưa vào từ bên ngoài khi từng chương trình đang chạy. Kết quả trên trang này là những gì thực sự xuất ra. Trong C, đọc vượt biên có thể gây ra bất kỳ chuyện gì: lần này nó trả về con số lưu ở ô kế bên, còn vào ngày khác nó có thể bị sập.',
      'Chúng tôi chạy thật Rattle vào ngày 29 tháng 12 năm 2026 với trình biên dịch tự dựng từ mã nguồn của Anthropic. Chúng tôi viết từng lỗi trong ba lỗi trên thành một chương trình nhỏ bằng Rattle. Trình biên dịch từ chối cả ba, và dựng được từng chương trình ngay khi sửa lỗi. <a href="checked">Báo cáo kiểm tra</a> ghi nguyên văn phản hồi của trình biên dịch. Phần còn lại trên trang này về Rattle được lấy từ <a href="guide">tài liệu hướng dẫn</a>, <a href="reference">tài liệu tham khảo</a> và <a href="trust">danh sách những gì bạn vẫn phải tin tưởng</a>.',
      'Mọi thứ ở đây đều dùng thiết lập mặc định của từng ngôn ngữ. Vẫn có những tùy chọn chặt chẽ hơn. TypeScript có thể cảnh báo phần tử danh sách bị thiếu trước khi chạy, và tệp cấu hình nó tạo cho dự án mới nay đã bật sẵn tùy chọn đó. Các công cụ dựng C có các chế độ kiểm tra. Bản thử (debug) của Rust dừng khi bộ đếm đầy, còn bản cuối (release) cũng có thể cấu hình tương tự.',
      'Rattle cũng có một chế độ thoáng hơn giống Rust. Ở chế độ đó, phần tử bị thiếu hay bộ đếm đầy chỉ dừng chương trình khi nó đang chạy.',
      'Có những công cụ chứng minh riêng cho Rust (Verus, Kani) và cho C (Frama-C).',
      'Chứng minh chỉ bao quát những gì ai đó đã viết ra. Nếu lời hứa bị sai, chương trình đã chứng minh cũng sai theo.',
      'Trang này không chính thức. Anthropic, công ty tạo ra Rattle, không tạo ra hay kiểm duyệt trang này.',
    ],
  },
};
