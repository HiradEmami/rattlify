// Toàn bộ câu chữ của bảng tra cứu nhanh.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Bảng tra cứu Rattle',
  description:
    'Ngôn ngữ Rattle gói gọn một chỗ: lời hứa, nhãn, logic, chiến thuật, vòng lặp, lệnh, lỗi thường gặp và các ký hiệu để sao chép. Thiết kế để in.',
  languages: 'Ngôn ngữ',

  top: {
    heading: 'Bảng tra cứu Rattle',
    intro: 'Những gì bạn tra đi tra lại, gọn trong một chỗ. Mở sẵn khi làm việc, hoặc in ra mang theo.',
    startPage: 'Trang chủ',
    download: 'Tải PDF',
    posters: 'Áp phích hay lót chuột',
  },

  bar: {
    find: 'Tìm',
    parts: 'Mục',
    example: 'ví dụ: vòng lặp',
    showEverything: 'Hiện tất cả',
    closest: 'Không có mục nào chứa tất cả các từ này. Gần nhất là:',
  },

  groups: { 'write-it': 'Viết mã', 'say-it': 'Diễn đạt', 'prove-it': 'Chứng minh', 'build-it': 'Dựng dự án' },

  lesson: 'Bài học',
  lessonAbout: (part) => `Bài học: ${part}`,
  copy: 'Sao chép',

  parts: {
    'one-function-three-files': {
      title: 'Một hàm, ba tệp',
      search: 'ví dụ hello world đầu tiên đơn giản cơ bản bắt đầu cùng nhau đặc tả spec chứng minh proof max lớn nhất',
      notes: {
        threeFiles:
          'Mã nguồn, điều bạn hứa và phần chứng minh. Một dòng này cho phép chiến thuật thử mọi mục tiêu. Nếu còn mục tiêu mở, bạn tự chứng minh thủ công. Ví dụ chính thức làm như vậy cho `max`, không dùng dòng này.',
      },
    },

    promises: {
      title: 'Các lời hứa',
      search:
        'hợp đồng contract lời hứa promise mệnh đề clause đặc tả spec đảm bảo tiền điều kiện hậu điều kiện điều kiện kiểm tra',
      rows: {
        requires: {
          says: 'Ai gọi hàm phải chứng minh P.',
          search: 'tiền điều kiện precondition trước đầu vào đối số điều kiện',
        },
        ensures: { says: 'Q đúng khi hàm trả về.', search: 'hậu điều kiện postcondition sau đầu ra trả về kết quả' },
        ensuresWithName: { says: 'Tương tự, nhưng có tên riêng.' },
        panicsOnlyIf: { says: 'Chỉ có thể panic nếu P đúng.', search: 'panic sập lỗi dừng đột ngột' },
        totalIf: { says: 'Chắc chắn kết thúc nếu P đúng.', search: 'kết thúc dừng chấm dứt terminate termination' },
        ghost: {
          says: 'Giá trị chỉ hợp đồng mới thấy. Bên gọi chọn nó.',
          search: 'biến tham số ẩn ghost variable parameter',
        },
        prove: {
          says: 'Trong thân hàm: chứng minh P tại đây rồi dùng tiếp ở bên dưới.',
          search: 'khẳng định assert dữ kiện bước chứng minh',
        },
      },
      notes: {
        order:
          'Mọi mệnh đề trừ `prove!` đều đứng giữa chữ ký hàm và thân hàm, theo bất kỳ thứ tự nào. Bạn có thể có nhiều `requires` và `ensures`. Nếu một mệnh đề dài hơn một dòng, nó bắt đầu bên dưới dấu `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Nhãn phía trên hàm',
      search: 'nhãn dấu đánh dấu thuộc tính attribute annotation tag',
      rows: {
        noMark: {
          code: '// không có nhãn',
          says: 'Có thể panic hoặc chạy mãi mãi, nhưng bộ nhớ an toàn. Không thể in ra màn hình, trừ khi crate có `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'Không panic.', search: 'panic sập an toàn safe' },
        total: { says: 'Không panic và chắc chắn kết thúc.', search: 'kết thúc dừng vô tận mãi mãi terminate' },
        unconfined: {
          says: 'Được in bằng `println!`, đọc tệp và thoát chương trình.',
          search: 'in đầu ra đầu vào io tệp hello',
        },
        totalFile: { says: 'Ở đầu tệp chính: mọi hàm đều là total.' },
        partial: { says: 'Hàm này không bắt buộc là total, ngay cả dưới `#![total]`.' },
        deriveDrop: {
          says: 'Trên một kiểu dữ liệu: bạn được bỏ giá trị đi. Không có nó, mỗi giá trị phải được dùng hết.',
          search: 'hủy giải phóng bộ nhớ xóa không dùng drop',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Tên trong hợp đồng',
      search: 'tên biến giá trị name variable value',
      rows: {
        result: {
          says: 'Giá trị hàm trả về. Hai phần của một cặp là `result.0` và `result.1`.',
          search: 'trả về kết quả đầu ra return output',
        },
        value: { says: 'Chính giá trị đó, nếu nó không phải là `&`.' },
        now: { says: 'Thứ mà `&` trỏ tới.', search: 'tham chiếu con trỏ mượn giải tham chiếu reference borrow' },
        old: {
          says: 'Thứ mà `&mut` trỏ tới lúc gọi hàm.',
          search: 'cũ trước ban đầu tham chiếu khả biến mượn mutable reference',
        },
        new: { says: 'Thứ nằm ở đó khi lượt mượn kết thúc.', search: 'mới sau thay đổi tham chiếu khả biến mượn' },
        length: {
          says: 'Độ dài danh sách, tuyệt đối không viết `xs.len()`. Với `&`, viết `length xs.now`.',
          search: 'độ dài kích thước đếm phần tử mảng danh sách len size vec array slice',
        },
        specs: { says: 'Hàm `f` của riêng bạn từ `specs/Lib.antt`.' },
        types: { says: 'Hằng số `LIMIT` trong mã của bạn.', search: 'hằng số const' },
        quoted: {
          says: 'Tham số trùng tên với một từ khóa của AnTT, như data, open hay record.',
          search: 'từ khóa dành riêng ngoặc nháy reserved keyword',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Điều hợp đồng nhìn thấy',
      search: 'kiểu dữ liệu số số nguyên chuyển đổi type number integer convert',
      rows: {
        unsigned: {
          says: 'ℕ, các số từ 0 trở lên. Cẩn thận: `3 - 5` là 0.',
          search: 'số nguyên không dấu tự nhiên trừ âm unsigned natural',
        },
        signed: {
          says: 'ℤ, với các ký hiệu riêng: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'số nguyên có dấu âm trừ signed int',
        },
        bool: { says: 'Bool, là một giá trị. Viết `result ≡ true`.', search: 'boolean đúng sai true false' },
        list: {
          says: 'Một danh sách. Với `&`, thêm `.now`.',
          search: 'mảng danh sách lát cắt phần tử array vector slice list',
        },
        string: {
          says: 'Danh sách các byte của chuỗi. Với `&`, thêm `.now`.',
          search: 'chuỗi văn bản ký tự string text',
        },
        pair: { says: 'Một cặp, với `.0` và `.1`.', search: 'cặp bộ đôi tuple' },
        box: { says: 'Chỉ là T.', search: 'con trỏ heap pointer' },
      },
    },

    'saying-it-in-logic': {
      title: 'Diễn đạt bằng logic',
      search: 'logic công thức mệnh đề toán học formula proposition math',
      rows: {
        equal: { says: 'Chúng bằng nhau.', search: 'bằng giống nhau equal' },
        notEqual: { says: 'Chúng khác nhau.', search: 'khác không bằng not equal' },
        less: {
          says: 'Nhỏ hơn. Nhiều nhất. Muốn “ít nhất”, đảo chiều lại: `b ≤ a`.',
          search: 'nhỏ hơn lớn hơn ít nhất nhiều nhất so sánh giữa các số compare',
        },
        and: { says: 'A và B.', search: 'và cả hai hội conjunction and' },
        or: { says: 'A hoặc B.', search: 'hoặc tuyển disjunction or' },
        implies: { says: 'Nếu A thì B.', search: 'nếu suy ra kéo theo khi implies' },
        not: { says: 'A sai.', search: 'không phủ định negation not' },
        forAll: { says: 'P đúng với mọi số i.', search: 'với mọi tất cả từng phần tử lượng từ forall quantifier' },
        exists: { says: 'Tồn tại một số i để P đúng.', search: 'tồn tại có một số phần tử lượng từ exists quantifier' },
        trueAndFalse: { says: 'Luôn đúng. Luôn sai.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, ngôn ngữ đặc tả',
      search: 'đặc tả cú pháp ngôn ngữ spec syntax language',
      rows: {
        call: { says: 'Gọi f với x và y, không có dấu phẩy.', search: 'gọi áp dụng đối số hàm apply function' },
        brackets: { says: 'Đầu vào dài hơn đặt trong ngoặc tròn.' },
        spaces: { says: 'Khoảng trắng rất quan trọng. `a+b` là một tên duy nhất.' },
        lambda: { says: 'Hàm nhỏ không có tên.', search: 'lambda hàm ẩn danh closure' },
        cond: { says: 'a nếu điều kiện đúng, còn không thì b.', search: 'nếu thì không thì if else điều kiện' },
        compare: { says: 'Nhỏ hơn, nhiều nhất và bằng, dưới dạng Bool.', search: 'so sánh nhỏ hơn bằng số compare' },
        cons: { says: 'Danh sách bắt đầu bằng x.', search: 'cons đầu đuôi danh sách head tail' },
        append: {
          says: 'Nối hai danh sách. Chú ý khoảng trắng trong `[ x ]`.',
          search: 'nối thêm cuối ghép danh sách append concat push',
        },
        elim: { says: 'Xét từng trường hợp, giống `match`.', search: 'trường hợp mẫu rẽ nhánh cases pattern if' },
        abbrev: {
          says: 'Bắt đầu một định nghĩa mà hợp đồng dùng được và chứng minh nhìn vào bên trong được.',
          search: 'định nghĩa hàm define definition',
        },
        importInSpecs: { says: 'Nhập thư viện. Trong tệp `.antt`, ngay cả ℕ cũng cần nhập.', search: 'nhập import' },
        importInCode: { says: 'Nhập thư viện trong tệp `.rt`.', search: 'nhập import' },
        importNumbers: {
          says: 'Các số và ký hiệu của chúng. `◌` đánh dấu vị trí đầu vào.',
          search: 'nhập cộng import plus',
        },
        importLength: {
          says: 'Không lấy từ `std.List`, vì phiên bản đó không khớp với hợp đồng.',
          search: 'nhập độ dài import len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Nơi Rattle đòi chứng minh',
      searchFirst: 'chứng minh prove proof',
      search: 'tràn số overflow panic sập số nguyên số tự động nghĩa vụ mục tiêu goal',
      rows: {
        arithmetic: {
          says: 'Kết quả vừa trong kiểu dữ liệu, không tràn số. Điều tương tự áp dụng cho `-a`.',
          search: 'tràn số overflow underflow quá lớn cộng trừ nhân số học tổng',
        },
        division: {
          says: 'b khác không, và kết quả của `a / b` vừa vặn.',
          search: 'chia số chia số dư chia lấy dư modulo không',
        },
        shift: { says: 'n ít nhất bằng 0 và nhỏ hơn số bit của a.', search: 'dịch bit shift' },
        index: {
          says: 'i nằm trong danh sách.',
          search: 'chỉ số truy cập vượt biên mảng danh sách index bounds array slice vec',
        },
        range: {
          says: 'Cả khoảng nằm bên trong. Với văn bản, nó không cắt đôi một ký tự.',
          search: 'lát cắt chuỗi con vượt biên khoảng slice substring',
        },
        cast: { says: 'n vừa trong kiểu mới.', search: 'ép kiểu chuyển đổi cast convert' },
        floats: {
          says: 'Nếu là `f64` hoặc `f32`: kết quả không phải NaN (“không phải số”).',
          search: 'số thực thập phân dấu phẩy động float decimal',
        },
      },
      notes: {
        mayNotFit:
          'Có thể không vừa? Hãy yêu cầu bên gọi bằng `requires`, kiểm tra bằng `a.checked_add(b)`, quay vòng về 0 bằng `a.wrapping_add(b)`, hoặc chọn kiểu lớn hơn. Với `#![dialect(Rust)]`, không có chứng minh ở đây: tổng quá lớn hay chỉ số sai sẽ dừng chương trình.',
      },
    },

    tactics: {
      title: 'Chiến thuật',
      searchFirst: 'chứng minh prove proof',
      search: 'chiến thuật tactic giải bộ giải tự động auto mục tiêu goal bổ đề lemma',
      rows: {
        refl: { says: 'Hai vế giống hệt nhau sau khi rút gọn.', search: 'phản xạ reflexivity' },
        omega: {
          says: 'Phép cộng, trừ và so sánh. Hãy thử đầu tiên.',
          search: 'chứng minh số học tuyến tính số bất đẳng thức arithmetic',
        },
        grind: { says: 'Số học kết hợp phương trình và xét trường hợp. Thử tiếp theo.' },
        grindQf: {
          says: 'Mã có rẽ nhánh. Nhanh hơn `grind`, nhưng cần truyền đầu vào cho bổ đề: `grind_qf (lemma x)`.',
        },
        rewrite: { says: 'Thay một vế của đẳng thức bằng vế kia.', search: 'viết lại thay thế rewrite replace' },
        simp: {
          says: 'Thay thế bằng a và b lặp đi lặp lại cho đến khi không đổi nữa.',
          search: 'đơn giản hóa rút gọn simplify',
        },
        omegaWithFacts: { says: 'Vẫn là `omega`, thêm a và b làm dữ kiện phụ.' },
        hole: {
          says: 'Một lỗ trống. Quá trình dựng in ra phần còn thiếu ở đó.',
          search: 'lỗ trống thiếu bí kẹt hole missing',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Vòng lặp và bất biến',
      search:
        'vòng lặp bất biến for while lặp bộ lặp chứng minh thước đo kết thúc dừng bộ đếm loop invariant measure terminate',
      captions: { specs: 'specs/Lib.antt, sau các câu lệnh nhập', measure: 'Vòng lặp while bắt buộc phải kết thúc' },
      notes: {
        inWords:
          'Nói bằng lời: số đếm đến hiện tại, cộng với số đếm trong phần còn lại của danh sách, bằng tổng số đếm, và `count` không bao giờ vượt quá độ dài danh sách.',
        names:
          'Thay tên crate của bạn vào chỗ `spikes`. Vòng lặp `for` được đặt tên theo biến của nó, nên `x` cho ra `loop-x`, còn `x-iterator` là phần còn lại của danh sách.',
        measure:
          'Dòng này đặt trong cùng khối `record { … }`, sau bất biến vòng lặp. Đó là một con số giảm dần. Vòng lặp được đặt tên theo biến đầu tiên trong điều kiện. Ở dòng này, một `&` chỉ viết là `now.items`, chứ không phải `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Kiểu dữ liệu có quy tắc',
      search: 'struct lớp đối tượng enum dữ liệu trường bất biến mô hình kiểu riêng invariant model type',
      notes: {
        rule: 'Ai tạo mới hoặc thay đổi một `Even` phải chứng minh quy tắc đó. Mọi người khác được phép dùng nó. Mô hình cho biết hợp đồng chỉ nhìn thấy một con số.',
      },
    },

    'files-of-a-project': {
      title: 'Các tệp của một dự án',
      searchFirst: 'ở đâu đặt',
      search:
        'tệp thư mục dự án cài đặt thiết lập bắt đầu tạo mới cấu hình tải phiên bản phụ thuộc thư viện crate bazel cấu trúc file folder setup',
      rows: {
        main: { says: 'Chương trình cùng các hợp đồng của nó. Thư viện dùng `src/lib.rt`.' },
        specs: { says: 'Các định nghĩa mà hợp đồng sử dụng.' },
        proofs: { says: 'Các chứng minh.' },
        invariants: { says: 'Điều luôn đúng trong mỗi vòng lặp.' },
        build: { says: 'Tên crate và những gì nó cần. Thư viện dùng `rattle_library`.' },
        module: { says: 'Nơi tìm Rattle. Một tệp cho cả dự án, ở thư mục gốc.' },
        bazelVersion: { says: 'Đúng phiên bản Bazel. Sao chép từ thư mục của Rattle.' },
      },
    },

    commands: {
      title: 'Các lệnh',
      search:
        'lệnh chạy dựng biên dịch trình biên dịch kiểm thử kiểm tra terminal shell cargo xác minh command run build compile test verify bazel',
      rows: {
        dev: { says: 'Dùng khi đang làm việc. Nó hiện các mục tiêu vẫn đang mở.' },
        devOnly: { says: 'Chỉ kiểm tra các hàm có tên bắt đầu bằng PREFIX.' },
        devTests: { says: 'Xem nhanh các hàm `#[test]`. Đây không phải lượt kiểm tra thật.' },
        build: { says: 'Lượt kiểm tra thật. Các lệnh `.dev` không được tính.' },
        run: { says: 'Kiểm tra thật rồi chạy chương trình.' },
        test: { says: 'Chạy các hàm `#[test]` của bạn. TEST là tên một quy tắc `rattle_test` trong BUILD.bazel.' },
        unproved: {
          says: 'Bỏ qua mọi chứng minh, nên không còn đảm bảo nào cả. Cần thêm các tùy chọn trong README của Rattle.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Khi mọi thứ không chạy',
      search:
        'lỗi thông báo thất bại hỏng sửa vấn đề sai giúp bí gỡ lỗi cảnh báo dựng error fail fix problem broken bug warning build',
      rows: {
        staysOpen: {
          says: 'Mục tiêu trông dễ nhưng mãi mở: viết `abbrev pub f` để chứng minh nhìn vào bên trong được.',
        },
        notAField: { says: 'Vòng lặp có tên khác. Các mục tiêu được in ra sẽ cho thấy tên đó.' },
        mixedNumbers: { says: 'Số có dấu và không dấu bị trộn lẫn. Dùng `<ℤ`, `+ℤ` và `pos 5`.' },
        boolAsType: { says: 'Viết `b ≡ true` thay vì chỉ viết `b`.' },
        lost: { says: 'Thêm `#[derive(Drop)]` vào kiểu dữ liệu, hoặc `T: Drop`.' },
        unconfined: { says: 'Bạn đang in ra thứ gì đó. Thêm nhãn này, và giữ các lời hứa ở một hàm khác.' },
        omegaFails: {
          says: 'Thiếu một dữ kiện, hoặc vượt quá số học thuần túy. Đọc các giá trị nó in ra, hoặc thử `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'Không tìm thấy tên? Thường là do thiếu câu lệnh nhập. Một mục tiêu về danh sách vẫn mở sau lệnh push? Hãy viết các dòng này thay cho dòng có `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Trước khi coi là xong',
      search: 'danh sách kiểm tra hoàn thành xong sẵn sàng rà soát yếu tốt chất lượng đầy đủ checklist review done',
      checklist: [
        'Mọi loại kết quả đều có một lời hứa.',
        'Mọi thứ thay đổi đều được mô tả, kể cả những gì giữ nguyên.',
        'Không có `requires` nào bất khả thi.',
        'Có `#[total]` nếu hàm bắt buộc phải kết thúc.',
        'Nếu bạn cố tình làm hỏng mã, quá trình dựng sẽ thất bại.',
        '`bazel build` kết thúc với mã thoát 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Ký hiệu để sao chép',
      search: 'ký hiệu biểu tượng ký tự unicode gõ bàn phím đặc biệt sao chép dán mũi tên hy lạp sign symbol copy',
      signs: {
        equals: 'bằng',
        notEqual: 'khác',
        atMost: 'nhiều nhất',
        arrow: 'nếu, đến',
        and: 'và',
        or: 'hoặc',
        not: 'phủ định',
        lambda: 'lambda',
        cons: 'thêm đầu',
        mapsTo: 'cho ra',
        always: 'luôn đúng',
        never: 'luôn sai',
        nat: 'tự nhiên',
        int: 'số nguyên',
        input: 'đầu vào',
        instance: 'thể hiện',
        name: 'tên',
        level: 'cấp bậc',
        chain: 'chuỗi',
      },
    },
  },

  end: {
    unofficial:
      'Trang này không chính thức. Anthropic không tạo ra hay kiểm duyệt trang này. Rattle còn rất mới và cú pháp hợp đồng vẫn đang thay đổi.',
    license: (repository, license) =>
      `Các đoạn mã dài hơn được lấy từ <a href="${repository}">kho mã chính thức</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Về trang chủ',
  },

  paper: {
    intro: 'Những gì bạn tra đi tra lại, gọn trong một chỗ.',
    moreFiles: 'Thêm tệp của một dự án',
    howToCopy: 'Để sao chép mã, hãy dùng nút Sao chép trên trang web.',
    unofficial: 'Không chính thức: Anthropic không tạo ra hay kiểm duyệt tờ này.',
    madeOn: (date) => `Tạo ngày ${date}. Rattle còn rất mới và cú pháp hợp đồng vẫn đang thay đổi.`,
  },

  script: {
    found: (n) => plural('vi', n, { other: `${n} mục, khớp nhất lên đầu` }),
    foundAloud: (n) => plural('vi', n, { other: `Tìm thấy trong ${n} mục.` }),
    closestAloud: (n) => plural('vi', n, { other: `Không có mục nào chứa tất cả các từ này. Gần nhất là: ${n} mục.` }),
    nothing: (asked) => `Không có gì về “${asked}”. Hãy thử một từ như vòng lặp, hoặc chọn một mục trong danh sách.`,
    copied: 'Đã sao chép',
    selectIt: 'Chọn đoạn này để sao chép',
    copiedSign: (sign) => `Đã sao chép ${sign}`,
    cannotCopy: 'Trình duyệt này không cho phép trang sao chép. Hãy chọn văn bản để tự sao chép.',
  },

  search: {
    small:
      'là của các những một này kia đó thế nào sao làm gì để tôi mình bạn chúng ta có thể được nên phải ở đâu khi vì tại cho với như hay và hoặc thì cần muốn xem hãy xin về trong trên bằng ơi nha nhé',
    soft: '? cách dùng viết tạo nói báo hiện lấy đặt nhiều ít biết học nghĩa chạy thử ví dụ rattle',
    optional: 'không',
    failing: {
      lists: [
        [
          'không',
          'chẳng',
          'chưa',
          'không thể',
          'chẳng thể',
          'chưa thể',
          'không chịu',
          'không còn',
          'không hề',
          'bị',
          'hay bị',
          'toàn bị',
          'cứ bị',
          'gặp',
        ],
        [
          'chạy',
          'hoạt động',
          'biên dịch',
          'dựng',
          'build',
          'đạt',
          'qua',
          'thành công',
          'lỗi',
          'hỏng',
          'sai',
          'thất bại',
          'sập',
          'dừng',
        ],
      ],
      means: 'lỗi',
    },
    endings: 's es ing ed',
    stem: 4,
  },
};
