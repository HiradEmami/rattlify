// Mã tình huống, lệnh, đoạn trích và kết quả trích dẫn đến từ verification/ và được giữ nguyên.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Trình khám phá chứng minh',
  description:
    'Tìm kiếm các phép kiểm tra đã ghi nhận của Rattlify và xem mã nguồn, thông báo của trình biên dịch cùng các lệnh phía sau từng tình huống.',
  open: 'Khám phá các chứng minh',
  intro: (n) =>
    `Xem mã nguồn và kết quả từ ${n} phép kiểm tra đã ghi nhận. Một số chương trình được thiết kế để cố tình thất bại.`,
  home: 'Về Rattlify',
  theme: 'Chuyển chế độ sáng và tối',
  language: 'Ngôn ngữ',
  share: 'Chia sẻ tình huống',
  shareNote: 'Liên kết này mở tình huống đang chọn mà không kèm nội dung tìm kiếm hay bộ lọc của bạn.',
  fallback: 'Chọn và sao chép văn bản bên dưới.',
  copy: 'Sao chép',
  copied: 'Đã sao chép',
  close: 'Đóng',
  noScript: 'Hãy bật JavaScript để tìm kiếm, hoặc đọc báo cáo xác minh.',
  badLink: 'Liên kết tình huống này không hợp lệ. Chúng tôi đã mở ví dụ đầu tiên.',
  search: 'Tìm tình huống, mã nguồn và thông báo',
  placeholder: 'Tìm tình huống hoặc mã nguồn',
  tool: 'Lọc theo công cụ',
  tools: { all: 'Mọi công cụ', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Lọc theo loại tình huống',
  kinds: {
    all: 'Mọi tình huống',
    proof: 'Chứng minh',
    refusal: 'Từ chối',
    run: 'Chạy chương trình',
    check: 'Kiểm tra AnTT',
    upstream: 'Mã nguồn gốc',
  },
  kind: {
    proof: 'Chứng minh',
    refusal: 'Từ chối như dự kiến',
    run: 'Chạy chương trình',
    check: 'Kiểm tra',
    upstream: 'Mã nguồn gốc',
  },
  list: 'Chọn một tình huống',
  browse: 'Duyệt',
  count: (n) => plural('vi', n, { other: `${n} tình huống` }),
  reset: 'Đặt lại',
  none: 'Không có tình huống phù hợp',
  tryAgain: 'Hãy thử tên một hàm, mã một bài học hoặc một từ trong thông báo của trình biên dịch.',
  previous: 'Tình huống trước',
  next: 'Tình huống tiếp',
  pass: 'Tình huống đạt',
  fail: 'Tình huống thất bại',
  unverified: 'Lượt chạy này không xác minh đoạn mã mẫu.',
  refused:
    'Trình biên dịch đã từ chối đoạn mã này với đúng các thông báo chẩn đoán như dự kiến. Đó là lý do tình huống này đạt.',
  refusedTest:
    'Bài kiểm thử này đạt vì trình biên dịch đã từ chối mã nguồn và in ra chính xác nội dung lỗi mà bài kiểm thử mong đợi.',
  upstream: 'Rattle đã kiểm tra toàn bộ dự án. Đây là những đoạn trích được hiển thị trong khóa học.',
  source: 'Mã nguồn',
  chooseFile: 'Chọn một tệp hoặc đoạn trích',
  copyFile: 'Sao chép mã nguồn',
  file: {
    sample: 'Mã mẫu khóa học',
    mixed: 'Mã mẫu trong ngữ cảnh',
    context: 'Viết riêng cho tình huống này',
    copy: 'Sao chép từ Rattle',
    excerpt: 'Đoạn trích khóa học',
  },
  full: 'Toàn bộ tệp',
  copyNote:
    'Trình chạy kiểm tra sao chép tệp này từ phiên bản Rattle được ghim cố định. Bạn có thể xem nội dung của nó tại liên kết mã nguồn.',
  pathNote:
    'Trình chạy kiểm tra sẽ thay thế đường dẫn trong ngoặc nhọn bằng thư mục tương ứng trong bản sao Rattle của bạn.',
  steps: 'Kết quả đã ghi nhận',
  checks: {
    AnTT: 'Kiểm tra AnTT',
    compile: 'Biên dịch',
    proof: 'Dựng kèm chứng minh',
    run: 'Chạy chương trình',
    refusal: 'Trình biên dịch từ chối',
    test: 'Bài kiểm thử gốc',
  },
  expected: 'Dự kiến',
  actual: 'Thực tế',
  outcome: { pass: 'Đạt', fail: 'Thất bại' },
  diagnostics: 'Các dòng chẩn đoán khớp',
  output: 'Đầu ra khớp chính xác',
  expectedOutput: 'Đầu ra dự kiến',
  constraints: 'Kiểm tra thông báo chẩn đoán',
  says: 'Mẫu bắt buộc có',
  never: 'Mẫu không được có',
  repeat: 'Chạy lại tình huống này',
  guide: 'Hướng dẫn trình biên dịch',
  prepare: 'Trong bản tải mới của Rattlify, hãy dùng Node.js 22 trở lên và chạy <code>npm ci</code> một lần.',
  setup:
    'Làm theo hướng dẫn trình biên dịch để thiết lập Rattle và Bazel trên x86-64 Linux. Thay đường dẫn bên dưới bằng thư mục gốc của bản sao Rattle sạch ở đúng phiên bản đã ghi nhận.',
  rustSetup: 'Cài đặt trình biên dịch Rust. Các tình huống này chạy độc lập với Rattle.',
  anttSetup:
    'Dùng tệp thực thi AnTT từ bản dựng Rattle trên x86-64 Linux. Thay đường dẫn bên dưới bằng thư mục gốc của bản sao Rattle của bạn.',
  warning: 'Lệnh này sẽ cập nhật hồ sơ xác minh cục bộ. Trang này chỉ hiển thị các kết quả đã lưu.',
  copyCommand: 'Sao chép lệnh',
  provenance: 'Nguồn gốc và chi tiết xác minh',
  notes: 'Ghi chú tình huống',
  definition: 'Định nghĩa tình huống',
  revision: 'Phiên bản Rattle',
  samples: 'Mã mẫu khóa học',
  bridge: 'Ghé thăm cây cầu',
  noSample: 'Tình huống này kiểm tra một nhận định nêu trong bài viết. Nó không có mã mẫu trích từ bài học.',
  upstreamSource: 'Được kiểm thử trong kho mã Rattle',
  report: 'Báo cáo xác minh',
  record: 'Hồ sơ dựng',
  results: 'Tệp kết quả',
  more: 'Hướng dẫn xác minh',
  provenanceFile: 'Nguồn các đoạn trích',
  replacement: (id, before, after) => `Trong ${id}, trình chạy thay ${before} bằng ${after}.`,
  names: {
    'accept-order': 'Ngay tại giới hạn',
    'accept-order-strict': 'Giới hạn đơn hàng chặt hơn',
    'add-bonus-checked': 'Kiểm tra trước khi cộng',
    'add-bonus-plain': 'Cộng hai giá trị u8',
    'add-bonus-requires': 'Yêu cầu bên gọi chặn tổng',
    'add-bonus-wider': 'Cộng trong kiểu rộng hơn',
    'add-bonus-wrapping': 'Cho phép tổng quay vòng',
    'add-ten': 'Hứa cộng thêm mười',
    'answer-program': 'Chương trình in ra 42',
    'antt-functions': 'Hai hàm trong AnTT',
    'antt-sum': 'Chứng minh bổ đề về tổng',
    average: 'Giá trị trung bình an toàn',
    'average-plain-body': 'Cộng trước khi chia',
    'bridge-big-counter': 'Bộ đếm cây cầu lớn hơn',
    'bridge-full-counter': 'Bộ đếm cây cầu đã đầy',
    'bridge-max': 'Chọn số lớn hơn',
    'bridge-max-swapped': 'Đổi chỗ hai câu trả lời trong max',
    'bridge-missing-plank': 'Một tấm ván bị thiếu',
    'bridge-plank-in-range': 'Giữ tấm ván trong phạm vi',
    'clear-both-clauses': 'Đếm và làm rỗng danh sách',
    'clear-both-clauses-lazy': 'Để nguyên danh sách đầy',
    'clear-count-only': 'Chỉ hứa hẹn số lượng',
    digits: 'Chia đôi không có cận',
    'digits-solved': 'Đặt cận cho vòng lặp chia đôi',
    'find-lazy': 'Hàm tìm kiếm chẳng bao giờ tìm',
    'find-lazy-both-clauses': 'Thêm mệnh đề tìm kiếm bị thiếu',
    'hello-project': 'Dựng dự án hello',
    'is-small': 'So sánh bằng ltb',
    'is-sorted': 'Kiểm tra thứ tự sắp xếp',
    largest: 'Tìm phần tử lớn nhất',
    'least-by-hand': 'Chứng minh min bằng tay',
    'least-default-tactic': 'Chứng minh min bằng chiến thuật mặc định',
    'least-swapped': 'Đổi chỗ hai câu trả lời trong min',
    'pattern-any-some': 'Một cái tên trong mẫu',
    'pattern-equation': 'Dùng phương trình thay thế',
    'pattern-equation-other': 'Trả về một giá trị khác',
    'rattle-bank': 'Chương trình ngân hàng',
    'rattle-cancel': 'Chương trình hủy tác vụ',
    'rattle-cards': 'Trait cho quân bài',
    'rattle-cat': 'Chương trình cat',
    'rattle-claims': 'Các khẳng định trong biểu thức chứng minh',
    'rattle-clauses': 'Viết mệnh đề bằng tay',
    'rattle-counter': 'Chương trình bộ đếm',
    'rattle-counters': 'Bộ đếm trong biểu thức chứng minh',
    'rattle-elements': 'Phần tử trong biểu thức chứng minh',
    'rattle-errors-bodies': 'Lỗi trong thân hàm',
    'rattle-errors-rs-contracts': 'Lỗi trong hợp đồng phương ngữ Rust',
    'rattle-hello': 'Chương trình hello của Rattle',
    'rattle-invariants': 'Bất biến trong biểu thức chứng minh',
    'rattle-linear': 'Kiểu tuyến tính',
    'rattle-operations': 'Chương trình phép toán',
    'rattle-separate-a': 'Biên dịch tách biệt',
    'rattle-slots': 'Ô nhớ viết bằng tay',
    'rattle-stack': 'Ví dụ ngăn xếp',
    'rattle-word-frequency': 'Tần suất từ',
    'rust-borrowing': 'Mượn một chuỗi',
    'rust-grade': 'In điểm số',
    'rust-moved-value': 'Mượn một giá trị đã chuyển đi',
    'rust-shapes': 'Hình dạng và Option',
    'rust-total': 'Tính tổng ba khoản tiền',
    'rust-total-checked': 'Kiểm tra từng phép cộng',
    'share-two-goals': 'Hai mục tiêu còn mở',
    'share-with-nobody': 'Không chia cho ai',
    sift: 'Dự án sift',
    'sift-below-append': 'Thêm một bổ đề quy nạp',
    'sift-count-small': 'Đếm các phần tử nhỏ hơn',
    'sift-keeps-equal': 'Giữ lại phần tử bằng giới hạn',
    'sift-one-goal-left': 'Để lại một mục tiêu mở',
    'sift-skips-positions': 'Bỏ qua cách một vị trí',
    'sift-without-miss': 'Xóa mệnh đề miss',
    'take-first': 'Lấy từ đầu danh sách',
    'three-propositions': 'Ba phát biểu',
    'withdraw-below-zero': 'Rút nhiều hơn số dư',
  },
  summaries: {
    'accept-order': 'Hàm của bài tập “Ngay tại giới hạn”, đúng như bài học trình bày.',
    'accept-order-strict':
      'Chính hàm đó sau khi ai đó đổi <= thành <. Bài học nói rằng nó vẫn đạt. Tệp được viết đầy đủ ở đây, vì bài học chỉ trình bày dạng đầu tiên.',
    'add-bonus-checked': 'Đáp án “Kiểm tra lúc chạy” của cùng bài học đó.',
    'add-bonus-plain':
      'Hàm đầu tiên của bài học “Ba cách để trả lời”: một phép + thông thường trên hai giá trị u8, không có gì nói rằng tổng sẽ vừa vặn.',
    'add-bonus-requires': 'Đáp án “Yêu cầu bên gọi” của cùng bài học đó.',
    'add-bonus-wider':
      'Đáp án thứ tư của bài học “Ba cách để trả lời”, mà bài học chỉ nêu bằng lời: cộng hai số u8 dưới dạng u16. Bài học nói rằng cách này không thể tràn số.',
    'add-bonus-wrapping':
      'Đáp án “Đổi ý nghĩa phép toán” của cùng bài học đó. Bài học nói rằng không có gì cần chứng minh, nên crate này không cần tệp chứng minh nào cả.',
    'add-ten':
      'Hàm của bài học “Điều hàm hứa: ensures”, đặt riêng trong một crate, với chiến thuật mặc định làm tệp chứng minh.',
    'answer-program':
      'Chương trình của bài học “Panic và vòng lặp vô tận”: một hàm total có hợp đồng và một hàm main in ra câu trả lời của nó. Nó phải dựng được cùng với chứng minh và in ra 42.',
    'antt-functions':
      'Hai hàm của bài học “AnTT từ con số không”, đặt dưới một dòng nhập các con số và hai toán tử mà chúng sử dụng.',
    'antt-sum':
      'Những gì ghi chú ở cuối bài học “Bổ đề bằng quy nạp” mô tả, chỉ dùng riêng AnTT: các dòng nhập, đặc tả sum của bài học “Đặc tả về danh sách” và bổ đề trong chính tài liệu hướng dẫn của AnTT. antt kiểm tra tệp mà không có --allow-holes, nên bất kỳ lỗ trống nào cũng sẽ khiến nó thất bại.',
    average: 'Đáp án của bài học “Thực hành: giá trị trung bình đúng”.',
    'average-plain-body':
      'Điều bài học “Thực hành: giá trị trung bình đúng” nói về thân hàm tự nhiên: (a + b) / 2 để lại mục tiêu rằng a + b không bị tràn số. Tệp được viết đầy đủ ở đây, vì bài học chỉ trình bày thân hàm hoạt động được.',
    'bridge-big-counter':
      'Trang “Cây cầu” nói rằng Rattle vẫn đếm tiếp chính xác với bộ đếm lớn hơn, sau khi chứng minh tổng vừa vặn. Ở đây bộ đếm là kiểu u64, và hàm yêu cầu bên gọi cung cấp dữ kiện rằng cộng thêm một vẫn vừa.',
    'bridge-full-counter':
      'Lỗi thứ hai của trang “Cây cầu”, vốn không hiện mã Rattle trên trang đó: một bộ đếm kiểu u8 tăng thêm một, và không có gì nói rằng nó nhỏ hơn 255. Trang đó nói rằng Rattle từ chối.',
    'bridge-max':
      'Chương trình Rattle của trang “Cây cầu”: ví dụ trong tài liệu hướng dẫn của Rattle, gồm bốn phần mà trang hiển thị (đoạn mã, lời hứa, ý nghĩa, chứng minh), ghép lại đúng như trong tài liệu hướng dẫn. Trang đó nói rằng chương trình được tạo khi đoạn mã giữ đúng lời hứa.',
    'bridge-max-swapped':
      'Lỗi thứ ba của trang “Cây cầu”: hai câu trả lời của max bị đổi chỗ, nên đoạn mã chọn số nhỏ hơn và phá vỡ lời hứa. Trang đó nói rằng Rattle từ chối. Phần chứng minh ở đây giao cho chiến thuật mặc định, để trình biên dịch chỉ đích danh mục tiêu vẫn còn mở.',
    'bridge-missing-plank':
      'Lỗi đầu tiên của trang “Cây cầu”, vốn không hiện mã Rattle trên trang đó: một hàm đọc tấm ván theo con số truyền từ bên ngoài, và không có gì nói rằng cây cầu có từng đó tấm ván. Trang đó nói rằng Rattle sẽ không dựng nó. Bài học “Mỗi dấu cộng là một câu hỏi” nói rằng mục tiêu được đặt tên theo danh sách.',
    'bridge-plank-in-range':
      'Chính hàm đó kèm dữ kiện mà trang yêu cầu: con số nằm trong phạm vi cây cầu. Trang đó nói rằng Rattle phải chứng minh điều này trước khi người đi bước lên một tấm ván có tồn tại. Mệnh đề này là mệnh đề của bài học “Điều hàm cần: requires”.',
    'clear-both-clauses': 'Cùng bài tập đó với mệnh đề thứ hai và thân hàm thực sự làm rỗng danh sách.',
    'clear-both-clauses-lazy':
      'Hợp đồng có cả hai mệnh đề cùng thân hàm để nguyên danh sách đầy. Lúc này quá trình dựng phải thất bại, tại mệnh đề `emptied`. Tệp được viết đầy đủ ở đây, vì không có bài học nào trình bày hàm này.',
    'clear-count-only':
      'Bài tập “Tìm lỗ hổng” của bài học “Trước và sau: now, old và new”: hợp đồng chỉ đếm số phần tử, với thân hàm trả về độ dài và để nguyên danh sách đầy. Bài học nói rằng một hàm như vậy sẽ vượt qua.',
    digits:
      'Hàm của bài tập “Chia đôi liên tiếp”, đúng như bài học trình bày: chưa có hợp đồng, chưa có thước đo và chưa có bất biến. Rattle từ chối nguyên trạng vì một lý do: không có gì nói rằng count + 1 vừa trong kiểu u32.',
    'digits-solved':
      'Một lời giải đầy đủ cho bài tập “Chia đôi liên tiếp”: chính hàm đó kèm #[total], thước đo mà bài học đưa ra (chính là n) và một bất biến giải thích vì sao bộ đếm vừa vặn: count + n không vượt quá start. Các tệp được viết đầy đủ ở đây, vì bài học chỉ hỏi thước đo bằng lời.',
    'find-lazy':
      'Lần thử đầu tiên viết hợp đồng cho find trong bài học “Hợp đồng yếu”, cùng thân hàm lười biếng đặt ngay bên dưới. Bài học nói: “Nó vượt qua.” Dòng phía trên hàm định nghĩa ý nghĩa của item_at, đúng như ví dụ riêng của Rattle.',
    'find-lazy-both-clauses':
      'Hợp đồng thực sự của find, với cả hai mệnh đề, áp lên thân hàm lười biếng của bài học “Hợp đồng yếu”. Bài học nói rằng mệnh đề thứ hai chính là thứ chặn thân hàm lười biếng, nên quá trình dựng phải thất bại tại mệnh đề `miss`. Tệp được viết đầy đủ ở đây.',
    'hello-project':
      'Dự án của bài học “Tạo dự án của riêng bạn”, đúng từng chữ: hai dòng trong MODULE.bazel với đường dẫn máy này thay cho /home/you/rattle/rattle, một bản sao tệp .bazelversion của Rattle, hello/BUILD.bazel và chương trình từ chính bộ kiểm thử của Rattle. Lệnh của bài học phải dựng và chạy được nó, và chương trình phải in ra hello.',
    'is-small': 'Hàm của cùng bài học đó thực hiện so sánh bằng ltb.',
    'is-sorted':
      'Hàm của bài học “Mỗi dấu cộng là một câu hỏi”, lấy từ kho mã Rattle. Bài học đếm ra ba câu hỏi trong đó và nói rằng cả ba đều suy ra từ vòng lặp. Ở đây nó đứng riêng trong một crate, dùng chiến thuật mặc định và không có bất biến.',
    largest: 'Hàm của bài tập “Phần tử lớn nhất”, đúng như bài học trình bày: chưa có hợp đồng và chưa có bất biến.',
    'least-by-hand':
      'Chính crate `least` đó, với phần chứng minh viết bằng tay của bài học “Thực hành: xác minh min” làm toàn bộ tệp chứng minh.',
    'least-default-tactic':
      'Crate `least` của hai bài học “Viết tệp đặc tả đầu tiên” và “Thực hành: xác minh min”: mã nguồn, đặc tả và tệp Bazel đúng như bài học trình bày, cùng một dòng duy nhất gọi chiến thuật mặc định làm toàn bộ tệp chứng minh.',
    'least-swapped':
      'Điều bài học “Thực hành: xác minh min” bảo người đọc thử: crate `least` với hai nhánh của min bị đổi chỗ, khiến nó trả về số lớn hơn. Quá trình dựng phải thất bại, với mục tiêu `returns` còn mở. Các tệp được viết đầy đủ ở đây, vì thân hàm này không phải bản của bài học.',
    'pattern-any-some':
      'Cái bẫy của hai bài học “Phát biểu những điều đúng” và “Những hợp đồng gây hiểu lầm”: một cái tên thuần túy trong khớp mẫu. Cả hai hàm đều trả về Some(3), LIMIT là 10, và các bài học nói rằng Rattle chấp nhận mà không hề cảnh báo.',
    'pattern-equation':
      'Mệnh đề mà bài học “Phát biểu những điều đúng” đưa ra để thay thế, đặt trên một hàm thực sự trả về hằng số đó.',
    'pattern-equation-other':
      'Chính mệnh đề đó trên một hàm trả về Some(3). Quá trình dựng phải thất bại, đó là điểm phân biệt phương trình với khớp mẫu. Tệp được viết đầy đủ ở đây.',
    'rattle-bank':
      'Chương trình tests/first_programs/bank của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị ba đoạn trích từ các tệp của nó. Bước đầu tiên dựng chương trình kèm các chứng minh. Bước thứ hai là bài kiểm thử riêng của Rattle dành cho nó, chạy chương trình rồi so sánh mã trạng thái và đầu ra với những gì kho mã mong đợi.',
    'rattle-cancel':
      'Chương trình tests/programs/cancel của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị một đoạn trích từ các tệp của nó. Bước đầu tiên dựng chương trình kèm các chứng minh. Bước thứ hai là bài kiểm thử riêng của Rattle dành cho nó, chạy chương trình rồi so sánh mã trạng thái và đầu ra với những gì kho mã mong đợi.',
    'rattle-cards':
      'Crate tests/programs/impl_trait/cards của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị một đoạn trích từ các tệp của nó. Quá trình dựng kiểm tra các hợp đồng, các chứng minh và kiểu dữ liệu của crate.',
    'rattle-cat':
      'Chương trình tests/programs/cat của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị một đoạn trích từ các tệp của nó. Bước đầu tiên dựng chương trình kèm các chứng minh. Bước thứ hai là bài kiểm thử riêng của Rattle dành cho nó, chạy chương trình rồi so sánh mã trạng thái và đầu ra với những gì kho mã mong đợi.',
    'rattle-claims':
      'Crate compiler/proving/proof-terms/tests/examples/claims của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị hai đoạn trích từ các tệp của nó. Quá trình dựng kiểm tra các hợp đồng, các chứng minh và kiểu dữ liệu của crate.',
    'rattle-clauses':
      'Crate tests/programs/by_hand/clauses của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị bốn đoạn trích từ các tệp của nó. Quá trình dựng kiểm tra các hợp đồng, các chứng minh và kiểu dữ liệu của crate.',
    'rattle-counter':
      'Chương trình tests/programs/counter của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị hai đoạn trích từ các tệp của nó. Bước đầu tiên dựng chương trình kèm các chứng minh. Bước thứ hai là bài kiểm thử riêng của Rattle dành cho nó, chạy chương trình rồi so sánh mã trạng thái và đầu ra với những gì kho mã mong đợi.',
    'rattle-counters':
      'Crate compiler/proving/proof-terms/tests/examples/scalars/counters của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị một đoạn trích từ các tệp của nó. Quá trình dựng kiểm tra các hợp đồng, các chứng minh và kiểu dữ liệu của crate.',
    'rattle-elements':
      'Crate compiler/proving/proof-terms/tests/examples/elements của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị hai đoạn trích từ các tệp của nó. Quá trình dựng kiểm tra các hợp đồng, các chứng minh và kiểu dữ liệu của crate.',
    'rattle-errors-bodies':
      'Bài kiểm thử riêng của Rattle về các lỗi trong tests/errors/bodies.rt, nguyên trạng trong kho mã Rattle. Bài kiểm thử chỉ đạt nếu trình biên dịch từ chối tệp đó và in ra chính xác nội dung của tests/errors/bodies.stderr. Khóa học hiển thị ba đoạn trích từ văn bản đó.',
    'rattle-errors-rs-contracts':
      'Bài kiểm thử riêng của Rattle về các lỗi trong tests/errors/dialect/rs_contracts.rs, nguyên trạng trong kho mã Rattle. Bài kiểm thử chỉ đạt nếu trình biên dịch từ chối tệp đó và in ra chính xác nội dung của tests/errors/dialect/rs_contracts.stderr. Khóa học hiển thị một đoạn trích từ văn bản đó.',
    'rattle-hello':
      'Chương trình tests/programs/hello của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị một đoạn trích từ các tệp của nó. Bước đầu tiên dựng chương trình kèm các chứng minh. Bước thứ hai là bài kiểm thử riêng của Rattle dành cho nó, chạy chương trình rồi so sánh mã trạng thái và đầu ra với những gì kho mã mong đợi.',
    'rattle-invariants':
      'Crate compiler/proving/proof-terms/tests/examples/invariants của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị một đoạn trích từ các tệp của nó. Quá trình dựng kiểm tra các hợp đồng, các chứng minh và kiểu dữ liệu của crate.',
    'rattle-linear':
      'Chương trình tests/programs/linear của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị ba đoạn trích từ các tệp của nó. Bước đầu tiên dựng chương trình kèm các chứng minh. Bước thứ hai là bài kiểm thử riêng của Rattle dành cho nó, chạy chương trình rồi so sánh mã trạng thái và đầu ra với những gì kho mã mong đợi.',
    'rattle-operations':
      'Chương trình tests/programs/operations của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị một đoạn trích từ các tệp của nó. Bước đầu tiên dựng chương trình kèm các chứng minh. Bước thứ hai là bài kiểm thử riêng của Rattle dành cho nó, chạy chương trình rồi so sánh mã trạng thái và đầu ra với những gì kho mã mong đợi.',
    'rattle-separate-a':
      'Crate tests/programs/separate/a của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị bốn đoạn trích từ các tệp của nó. Quá trình dựng kiểm tra các hợp đồng, các chứng minh và kiểu dữ liệu của crate.',
    'rattle-slots':
      'Crate tests/programs/by_hand/slots của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị một đoạn trích từ các tệp của nó. Quá trình dựng kiểm tra các hợp đồng, các chứng minh và kiểu dữ liệu của crate.',
    'rattle-stack':
      'Crate tests/runner/stack của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị một đoạn trích từ các tệp của nó. Quá trình dựng kiểm tra các hợp đồng, các chứng minh và kiểu dữ liệu của crate.',
    'rattle-word-frequency':
      'Chương trình tests/first_programs/word_frequency của chính Rattle, nguyên trạng trong kho mã Rattle. Khóa học hiển thị một đoạn trích từ các tệp của nó. Bước đầu tiên dựng chương trình kèm các chứng minh. Bước thứ hai là bài kiểm thử riêng của Rattle dành cho nó, chạy chương trình rồi so sánh mã trạng thái và đầu ra với những gì kho mã mong đợi.',
    'rust-borrowing': 'Chương trình cho mượn chuỗi bằng & và &mut. Đầu ra của nó phải khớp với khung bên dưới.',
    'rust-grade':
      'Chương trình đầu tiên của bài học về Rust, khi rustc biên dịch nó. Đầu ra của nó phải khớp từng ký tự với khung bên dưới.',
    'rust-moved-value':
      'Chương trình sử dụng một chuỗi sau khi đã chuyển quyền sở hữu đi. rustc phải từ chối nó vì lý do đó: lỗi E0382, mượn giá trị đã bị chuyển đi `name`.',
    'rust-shapes':
      'Chương trình có một struct, một enum và Option trong bài học về Rust. Đầu ra của nó phải khớp với khung bên dưới.',
    'rust-total':
      'Chương trình khởi đầu của bài tập, cộng ba khoản tiền lại với nhau. Bài học không hiển thị đầu ra cho nó, nên tình huống này chỉ ghi rõ điều nó phải in ra: 250 + 1.000 + 5.',
    'rust-total-checked':
      'Lời giải của bài tập với checked_add, được kiểm tra riêng khỏi bài tập. Đầu ra của nó phải khớp với khung bên dưới: một tổng vừa vặn, và None cho trường hợp không vừa.',
    'share-two-goals':
      'Hàm của bài tập “Đếm các mục tiêu”. Bài học nói rằng còn hai mục tiêu mở: phép chia cần people khác 0, và tổng phải vừa trong kiểu u32.',
    'share-with-nobody':
      'Hợp đồng của bài tập “Tìm ra vấn đề”, đặt trên thân hàm trả về 0 khi không có ai để chia. Bài học nói rằng hợp đồng yêu cầu chính xác điều đó.',
    sift: 'Toàn bộ crate của tệp skills/rattle/SKILL.md trong Rattle, nền tảng của dự án cuối khóa. Tệp chứng minh chính là tệp bài học trình bày, kèm khối lệnh nhập mà SKILL.md hướng dẫn dán vào chỗ có chú thích.',
    'sift-below-append':
      'Chính crate đó kèm bổ đề của bài học “Bổ đề bằng quy nạp” đặt phía trên chiến thuật mặc định, và dòng lệnh trong bài học thêm bổ đề đó vào tập.',
    'sift-count-small':
      'Chính crate đó kèm hàm thứ ba của bài tập “Mở rộng crate”, cùng một bất biến cho vòng lặp như bài học mô tả: số đếm đến hiện tại cộng với độ dài của below trên phần còn lại bằng đáp án cuối cùng, và số đếm cộng số phần tử còn lại không vượt quá độ dài danh sách.',
    'sift-keeps-equal':
      'Thay đổi đầu tiên của mục “Giờ hãy làm hỏng nó” trong bài học “Các chứng minh và cách làm chúng hỏng”: x < limit đổi thành x <= limit. Bài học nói rằng small khi đó có một mục tiêu mở.',
    'sift-one-goal-left':
      'Crate của dự án cuối khóa nhưng thiếu câu trả lời cho mệnh đề `miss`. Bài học “Các chứng minh và cách làm chúng hỏng” nói rằng chiến thuật mặc định xử lý mọi thứ trừ đúng một mục tiêu đó.',
    'sift-skips-positions':
      'Thay đổi thứ hai của mục “Giờ hãy làm hỏng nó”: i += 1 đổi thành i += 2. Bài học nói rằng find khi đó có một mục tiêu mở, chính là mục tiêu về bất biến.',
    'sift-without-miss':
      'Thay đổi thứ ba của mục “Giờ hãy làm hỏng nó”: find bỏ mất mệnh đề `miss` và trả về None ngay lập tức, còn tệp chứng minh bỏ phần nói về find. Bài học nói rằng nó vẫn vượt qua.',
    'take-first':
      'Hợp đồng của bài tập “Lấy từ đầu danh sách”, đặt trên thân hàm xóa phần tử đầu tiên bằng Vec::remove.',
    'three-propositions':
      'Ba đáp án của bài tập “Dịch sang AnTT”, mỗi đáp án làm mệnh đề requires của một hàm có những thứ mà nó nhắc đến. Điều này cho thấy Rattle đọc mỗi đáp án như một phát biểu.',
    'withdraw-below-zero':
      'Hợp đồng thực hiện phép trừ của bài học “Giá trị Rattle trông ra sao trong hợp đồng”, với thân hàm trả về 0 khi số tiền rút lớn hơn số dư. Bài học nói rằng hợp đồng hứa hẹn trả về 0 trong trường hợp đó.',
  },
};
