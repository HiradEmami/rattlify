// Các câu chữ của khóa học: khung quanh bài học, trang tổng quan và những gì trang hiển thị khi bạn nhấp chuột.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Học Rattle',
  description:
    'Khóa học miễn phí về Rattle, ngôn ngữ lập trình mà quá trình dựng thất bại cho đến khi lời hứa của bạn được chứng minh. Dành cho người mới, kèm bài tập và câu hỏi trắc nghiệm.',
  language: 'Ngôn ngữ',

  bar: {
    skip: 'Chuyển tới bài học',
    menu: 'Bài học',
    brand: 'Học Rattle',
    brandSpoken: 'Học Rattle: Tổng quan',
    overview: 'Tổng quan',
    lessons: (n) => plural('vi', n, { other: `${n} bài học` }),
  },

  home: {
    compiler: {
      title: 'Cách chúng tôi kiểm tra mã',
      scope:
        'Chúng tôi kiểm tra các ví dụ riêng của khóa học bằng trình biên dịch Rattle, trình biên dịch Rust hoặc AnTT. Một số ví dụ cố tình thất bại. Các đoạn trích từ tài liệu chỉ được so sánh dưới dạng văn bản.',
      report: 'Đọc báo cáo',
      download: 'Tải trình biên dịch',
      source: 'Rattlify dựng từ mã nguồn nguyên bản của Anthropic.',
    },
    title: 'Một phép thử kiểm tra một đầu vào. Một chứng minh bao quát tất cả.',
    rattle:
      'Rattle là một ngôn ngữ lập trình mới của Anthropic. Bạn viết ra những gì mã của mình hứa hẹn, và chương trình chỉ dựng được sau khi các lời hứa đó được chứng minh.',
    course: (lessons, exercises) =>
      `Khóa học miễn phí này đi từ con số không đến khi bạn có một chương trình được xác minh của riêng mình. ${lessons} bài học ngắn, ${exercises} bài tập và không có video. Mất khoảng 3 giờ để đọc.`,
    bridge: (lessons) =>
      `Cây cầu có ${lessons} tấm ván, mỗi bài học một tấm. Mỗi mục tiêu bạn đóng sẽ lát thêm tấm ván tiếp theo.`,

    square: {
      label: 'Thử xem: phép thử đấu với chứng minh',
      ask: 'Hàm <code>max</code> này có đúng không? Mỗi điểm trong hình vuông là một đầu vào, cho toàn bộ 65.536 cặp số từ 0 đến 255.',
      pick: 'Chọn đoạn mã để kiểm tra',
      runSome: 'Chạy 50 phép thử ngẫu nhiên',
      runAll: 'Kiểm tra mọi đầu vào',
      start: 'Hãy bắt đầu với các phép thử ngẫu nhiên. Chúng có tìm ra lỗi không?',
      x: 'x từ 0 đến 255',
      y: 'y từ 0 đến 255',
      why: 'Trình duyệt của bạn thử được mọi cặp vì hai số nhỏ chỉ có 65.536 cặp. Hai số 64-bit có nhiều cặp hơn mức bất kỳ máy tính nào có thể thử hết. Đó là lý do Rattle dùng chứng minh để thay thế.',
    },

    learn: {
      title: 'Bạn sẽ học được gì',
      points: [
        'Đọc to một hợp đồng và nhận ra điều nó quên hứa',
        'Viết mã an toàn ở chế độ Rust của Rattle mà không cần chứng minh nào',
        'Mô tả điều mã cần làm bằng những định nghĩa ngắn trong AnTT',
        'Chứng minh điều đó và để máy tính lo phần nhàm chán',
        'Tìm ra một dữ kiện duy nhất giúp vòng lặp có thể chứng minh được',
        'Đánh giá xem một chương trình “được xác minh” vẫn không thể hứa điều gì',
      ],
    },
    need: {
      title: 'Những gì bạn cần',
      paragraphs: [
        'Bạn chỉ cần từng viết đôi chút mã trước đây, bằng bất kỳ ngôn ngữ nào. Không cần biết Rust hay toán cao cấp. Bạn có thể học mọi thứ ở đây bằng cách đọc. Để tự chạy Rattle, bạn cần một máy tính Linux và một chút kiên nhẫn; <a href="#what-you-need">phần 2</a> có chi tiết.',
        'Rattle là một bản thử nghiệm nghiên cứu. Những người tạo ra nó nói rằng nó không được bảo trì và chưa nên dùng cho sản phẩm thực tế. Nhưng các ý tưởng sẽ còn mãi.',
      ],
    },

    content: {
      title: 'Nội dung khóa học',
      allClosed: 'Bạn đã đóng mọi mục tiêu. Không còn gì cần chứng minh ở đây nữa.',
      size: (lessons, minutes) => `${plural('vi', lessons, { other: `${lessons} bài học` })}, ${minutes} phút`,
      minutes: (n) => `${n} phút`,
      again: 'Bắt đầu lại và mở lại mọi mục tiêu',
    },

    about: {
      title: 'Về khóa học này',
      text: 'Đây là khóa học không chính thức dựa trên <a href="repo:">kho mã công khai của Anthropic</a> tính đến ngày 17 tháng 12 năm 2026. Chúng tôi so sánh các đoạn trích với tệp gốc. Dấu ba chấm đánh dấu những dòng được lược bỏ. Với các ví dụ riêng của khóa học, chúng tôi dùng trình biên dịch Rattle dựng từ mã nguồn đó, trình biên dịch Rust hoặc AnTT. Mỗi nhãn cho bạn biết chuyện gì đã xảy ra. <a href="#how-to-use">Xem thêm về điều này</a>',
      startPage: 'Về trang chủ',
    },
  },

  sections: {
    start: {
      title: 'Bắt đầu tại đây',
      about: 'Rattle là gì, một hợp đồng bạn có thể đọc ngay hôm nay và từ “được xác minh” thực sự bao hàm điều gì.',
      lessons: {
        'what-is-rattle': 'Rattle là gì',
        'first-contract': 'Đọc hợp đồng đầu tiên của bạn',
        'honest-limits': '“Được xác minh” không có nghĩa là gì',
        'how-to-use': 'Cách học khóa học này',
      },
    },
    setup: {
      title: 'Thiết lập máy của bạn',
      about:
        'Những gì bạn cần, cách dựng trình biên dịch và các lệnh bạn sẽ dùng mỗi ngày. Có thể bỏ qua nếu bạn chỉ muốn đọc.',
      lessons: {
        'what-you-need': 'Những gì bạn cần',
        'build-compiler': 'Dựng trình biên dịch',
        'first-run': 'Chạy chương trình được xác minh đầu tiên',
        'new-project': 'Tạo dự án của riêng bạn',
        'daily-commands': 'Các lệnh bạn sẽ dùng mỗi ngày',
      },
    },
    rust: {
      title: 'Bắt đầu với Rust thông thường',
      about:
        'Phần Rust bạn cần, quyền sở hữu giải thích dễ hiểu và phương ngữ mang lại an toàn bộ nhớ mà không cần chứng minh.',
      lessons: {
        'rust-basics': 'Phần Rust bạn cần biết',
        ownership: 'Quyền sở hữu và mượn',
        'rust-dialect': 'An toàn bộ nhớ không cần chứng minh',
        'bank-program': 'Đọc trọn vẹn một chương trình',
        'rust-practice': 'Thực hành: đừng để panic',
      },
    },
    contracts: {
      title: 'Hợp đồng',
      about: 'Cách nói một hàm cần gì, trả về gì, và liệu nó có thể sập hay treo không.',
      lessons: {
        ensures: 'Điều hàm hứa: ensures',
        requires: 'Điều hàm cần: requires',
        'old-new-now': 'Trước và sau: now, old và new',
        marks: 'Panic và vòng lặp vô tận',
        'more-clauses': 'Thêm các loại mệnh đề',
        'weak-contracts': 'Hợp đồng yếu',
      },
    },
    specs: {
      title: 'Viết đặc tả bằng AnTT',
      about: 'Phần nhỏ của AnTT mà hợp đồng cần: hàm, danh sách, đệ quy và các phát biểu logic.',
      lessons: {
        'antt-basics': 'AnTT từ con số không',
        'values-in-clauses': 'Giá trị Rattle trông ra sao trong hợp đồng',
        'first-spec': 'Viết tệp đặc tả đầu tiên',
        'lists-recursion': 'Đặc tả về danh sách',
        propositions: 'Phát biểu những điều đúng',
      },
    },
    proofs: {
      title: 'Những chứng minh đầu tiên của bạn',
      about: 'Cách mục tiêu, dữ kiện và câu trả lời hoạt động, và cách để chiến thuật làm phần nhàm chán.',
      lessons: {
        'goals-and-answers': 'Mục tiêu, dữ kiện và câu trả lời',
        'default-tactic': 'Để máy tính làm thay',
        'which-tactic': 'Khi nào dùng chiến thuật nào',
        holes: 'Làm việc với trình biên dịch: lỗ trống',
        'prove-macro': 'Nêu một dữ kiện một lần: prove!',
        'prove-min': 'Thực hành: xác minh min',
      },
    },
    arithmetic: {
      title: 'Số học không bất ngờ',
      about: 'Vì sao mỗi dấu cộng lại hỏi bạn một câu hỏi, và ba cách trả lời tốt.',
      lessons: {
        'every-plus': 'Mỗi dấu cộng là một câu hỏi',
        'three-answers': 'Ba cách để trả lời',
        'average-practice': 'Thực hành: giá trị trung bình đúng',
      },
    },
    loops: {
      title: 'Vòng lặp',
      about: 'Chỗ duy nhất Rattle cần một ý tưởng từ bạn: điều gì luôn đúng khi vòng lặp chạy, và vì sao nó kết thúc.',
      lessons: {
        'why-invariants': 'Vì sao vòng lặp cần bạn giúp',
        'count-loop': 'Vòng lặp for, từng bước một',
        'while-measure': 'Vòng lặp while và thước đo',
        induction: 'Bổ đề bằng quy nạp',
        'loop-practice': 'Thực hành: tìm bất biến',
      },
    },
    ownership: {
      title: 'Quyền sở hữu chuyên sâu',
      about: 'Rattle nghiêm ngặt hơn Rust với các giá trị đi ra khỏi phạm vi. Đây là lý do và cách làm việc với nó.',
      lessons: {
        'linear-types': 'Tuyến tính, Drop và Copy',
        consuming: 'Dùng hết một giá trị',
        'mut-contracts': 'Hợp đồng cho những thứ thay đổi',
      },
    },
    types: {
      title: 'Kiểu dữ liệu biết giữ lời hứa',
      about: 'Đặt một quy tắc lên kiểu dữ liệu một lần, rồi để mọi phương thức dựa vào đó.',
      lessons: {
        'invariants-models': 'Bất biến và mô hình',
        'ghost-traits': 'Trait đi kèm đặc tả',
        'generics-closures': 'Kiểu tổng quát và closure',
      },
    },
    advanced: {
      title: 'Dạo quanh các phần nâng cao',
      about: 'Tệp, luồng, bất đồng bộ, số thập phân và con trỏ thô. Lúc này bạn chỉ cần nhận diện được chúng.',
      lessons: {
        'io-contracts': 'Lời hứa về đầu vào và đầu ra',
        'threads-locks': 'Luồng và khóa',
        'async-cancel': 'Bất đồng bộ và hủy tác vụ',
        'floats-simd': 'Số thập phân và vector nhanh',
        'unsafe-code': 'Con trỏ thô và chứng minh thủ công',
      },
    },
    trouble: {
      title: 'Khi mọi thứ không chạy',
      about: 'Cách đọc thông báo lỗi và quy trình bình tĩnh cho những mục tiêu mãi không đóng.',
      lessons: {
        'read-errors': 'Đọc thông báo lỗi',
        'open-goals': 'Quy trình xử lý mục tiêu mở',
        'error-table': 'Lỗi thường gặp và cách sửa',
      },
    },
    trust: {
      title: '“Được xác minh” thực sự có nghĩa gì',
      about: 'Những gì bạn vẫn phải tin tưởng, và cách một chứng minh đúng vẫn có thể đánh lừa bạn.',
      lessons: {
        'trusted-base': 'Những gì bạn vẫn phải tin tưởng',
        misleading: 'Những hợp đồng gây hiểu lầm',
        'axioms-and-ffi': 'Tiên đề và mã ngoại lai',
      },
    },
    project: {
      title: 'Dự án cuối khóa: sift',
      about:
        'Dựng trọn vẹn một crate được xác minh từ ý tưởng đến chứng minh cuối cùng, rồi xem hai dự án lớn thực tế.',
      lessons: {
        'capstone-brief': 'Đề bài và kế hoạch',
        'capstone-code': 'Hợp đồng, đặc tả và mã nguồn',
        'capstone-invariants': 'Các bất biến',
        'capstone-proof': 'Các chứng minh và cách làm chúng hỏng',
        'case-studies': 'Hai chương trình thực tế',
      },
    },
    finish: {
      title: 'Hoàn tất',
      about: 'Tự kiểm tra lại kiến thức, và giữ bảng tra cứu cùng bảng thuật ngữ để dùng về sau.',
      lessons: {
        'final-quiz': 'Bài kiểm tra cuối khóa',
        'cheat-sheet': 'Bảng tra cứu',
        glossary: 'Thuật ngữ',
        'next-steps': 'Đi tiếp về đâu',
      },
    },
  },

  lesson: {
    section: (n, title) => `Phần ${n}: ${title}`,
    goal: (goal) => `<b>Mục tiêu:</b> ${goal}`,
    notTranslated: 'Chưa có ai dịch bài học này, nên bạn đang xem bản tiếng Anh.',
    table: 'Bảng',
    hint: 'Xem gợi ý',
    solution: 'Xem lời giải',
    quiz: 'Tự kiểm tra',
    finalQuiz: 'Các câu hỏi',
    check: 'Kiểm tra đáp án',
    answer: 'Đáp án',
    done: 'Đánh dấu mục tiêu này đã đóng',
    cite: 'Sao chép trích dẫn',
    credit: 'Vui lòng ghi nguồn khi sao chép các đoạn dài',
    links: 'Bài học trước và tiếp theo',
    previous: 'Trước',
    next: 'Tiếp',
    backTo: 'Quay về',
    overview: 'Tổng quan khóa học',
  },

  code: {
    terminal: 'Terminal',
    output: 'Đầu ra',
    error: 'Thông báo lỗi',
    goal: 'Một mục tiêu mở',
    signs: 'Ký hiệu',
    fromRepository: 'Từ kho mã nguồn',
    notCompiled: {
      line: 'Ví dụ khóa học, chưa biên dịch',
      more: 'Viết cho khóa học này. Đoạn mã chưa được biên dịch.',
    },
    runsAsRust: {
      line: 'Chạy như Rust cho khóa học này',
      more: 'Được biên dịch và chạy như Rust thông thường, không dùng trình biên dịch Rattle.',
    },
    rustRefuses: { line: 'Rust từ chối đoạn mã này' },
    checkedByRattle: {
      line: 'Đã kiểm tra bằng trình biên dịch Rattle',
      more: 'Viết cho khóa học này. Trình biên dịch Rattle đã dựng nó cùng các chứng minh.',
    },
    checkedByRattleInContext: {
      line: 'Đã kiểm tra bằng trình biên dịch Rattle, trong ngữ cảnh',
      more: 'Viết cho khóa học này. Trình biên dịch Rattle đã dựng nó cùng các chứng minh, bên trong một crate nhỏ bổ sung phần đoạn trích này lược bớt.',
    },
    rattleRefuses: {
      line: 'Rattle từ chối đoạn mã này',
      more: 'Viết cho khóa học này. Trình biên dịch Rattle từ chối nó, đúng vì lý do mà bài học nêu ra.',
    },
    checkedByAntt: { line: 'Đã kiểm tra bằng AnTT', more: 'Viết cho khóa học này. AnTT chấp nhận nó.' },
    checkedByAnttInContext: {
      line: 'Đã kiểm tra bằng AnTT, trong ngữ cảnh',
      more: 'Viết cho khóa học này. AnTT chấp nhận nó, cùng các phần nhập cần thiết.',
    },
    builtByBazel: {
      line: 'Đã dựng bằng Bazel và trình biên dịch Rattle',
      more: 'Viết cho khóa học này. Bazel đã dựng dự án chứa tệp này bằng trình biên dịch Rattle.',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Học Rattle`,

    dark: 'Chế độ tối',
    light: 'Chế độ sáng',
    plain: 'Giao diện tối giản',
    canyon: 'Giao diện hẻm núi',

    progress: (closed, all) => `${closed}/${all}<span> mục tiêu đã đóng</span>`,
    goalClosed: 'Đã đóng mục tiêu:',
    closeGoal: 'Đóng mục tiêu này và đi tiếp',
    closeLastGoal: 'Đóng mục tiêu này',
    reopenGoal: 'Mở lại mục tiêu này',
    reopenAll: 'Mở lại mọi mục tiêu? Tiến độ của bạn trong khóa học này sẽ bị xóa.',

    start: 'Bắt đầu bài học đầu tiên',
    goOn: (lesson) => `Tiếp tục: ${lesson}`,
    openCheatSheet: 'Mở bảng tra cứu',

    copy: 'Sao chép',
    copied: 'Đã sao chép',
    copyYourself: 'Chọn văn bản để sao chép',

    quiz: {
      choose: 'Hãy chọn một đáp án trước.',
      right: 'Chính xác.',
      wrong: 'Chưa đúng lắm. Hãy thử đáp án khác.',
      soFar: (right, left) => `${right} câu đúng ngay lần đầu. Số câu còn lại: ${left}.`,
      good: (right, all) => `Đúng ${right}/${all} câu ngay lần đầu. Bạn nắm bài rất chắc.`,
      again: (right, all) =>
        `Đúng ${right}/${all} câu ngay lần đầu. Hãy xem lại các bài học tương ứng với câu bạn trả lời nhầm rồi thử lại.`,
    },
    sign: { ask: '?', yes: 'Đúng', no: 'Sai' },

    square: {
      picture: (status) => `Bản đồ mọi đầu vào của max. ${status}`,
      untried: 'Chưa thử đầu vào nào.',
      newCode: 'Mã mới. Chưa thử đầu vào nào.',
      checking: 'Đang kiểm tra…',
      somePassed: (tried, percent) =>
        `Đã thử ${tried.toLocaleString('vi')} đầu vào, tất cả đều đạt. Con số đó là ${percent}% của hình vuông. Đoạn mã có đúng không?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('vi')} trong ${tried.toLocaleString('vi')} đầu vào cho kết quả sai. Ví dụ: max(${x}, ${y}) cho ra ${result}.`,
      allPassed: 'Lời hứa đúng với cả 65.536 đầu vào.',
      oneFailed: (x, y, result) => `Lời hứa sai ở 1 trên 65.536 đầu vào: max(${x}, ${y}) cho ra ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `Lời hứa sai ở ${wrong.toLocaleString('vi')} đầu vào. Ví dụ: max(${x}, ${y}) cho ra ${result}.`,
    },
  },
};
