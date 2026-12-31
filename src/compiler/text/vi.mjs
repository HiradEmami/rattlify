export default {
  title: 'Trình biên dịch Rattle',
  open: 'Tự tay dựng nó',
  language: 'Ngôn ngữ',
  home: 'Về Rattlify',
  theme: 'Chuyển chế độ sáng hoặc tối',
  description:
    'Xem cách Rattlify dựng trình biên dịch Rattle của Anthropic từ mã nguồn, lặp lại quá trình dựng trên Linux và tự làm một trình biên dịch nhỏ của riêng bạn.',
  intro: 'Trình biên dịch được viết bằng Rattle. Vậy ai là người biên dịch nó đầu tiên?',
  subtitle:
    'Chúng tôi dựng trình biên dịch của Anthropic từ mã nguồn để kiểm tra khóa học. Hãy theo dõi quá trình dựng từ những công cụ đầu tiên cho đến hai tệp thực thi giống hệt nhau.',
  download: 'Tải bản dựng Linux của chúng tôi',
  build: 'Dựng từ mã nguồn',
  try: 'Làm một trình biên dịch nhỏ',
  trail: 'Cách nó tự dựng chính mình',
  stage: 'Giai đoạn',
  stages: [
    [
      'Bắt đầu với Rust',
      'Cargo dựng AnTT, một trợ lý chứng minh cũng có thể chạy chương trình. Nhờ đó ta có điểm khởi đầu khi chưa có tệp thực thi Rattle nào.',
    ],
    [
      'Trình biên dịch đầu tiên',
      'AnTT chạy một trình biên dịch nhỏ viết bằng AnTT. Nó dịch chính mã nguồn trình biên dịch Rattle thành một tệp thực thi chạy chậm và chưa có bộ chứng minh.',
    ],
    [
      'Trình biên dịch đầy đủ',
      'Tệp thực thi đầu tiên biên dịch lại mã nguồn đó một lần nữa. Lần này kết quả đã có bộ chứng minh. Rattle giờ đang tự dựng chính mình.',
    ],
    [
      'Tăng tốc độ',
      'Trình biên dịch đầy đủ tạo ra một bản dựng phát triển nhanh hơn. Nó đủ sức gánh các bước tối ưu hóa tốn kém ở bước kế tiếp.',
    ],
    [
      'Bật tối ưu hóa',
      'Trình biên dịch phát triển dựng lại cùng mã nguồn đó với các tối ưu hóa O3. Giữ lại các byte này để so sánh ở bước cuối.',
    ],
    [
      'So sánh từng byte',
      'Trình biên dịch đã tối ưu hóa lặp lại lượt dựng đó. Trong lượt chạy của chúng tôi, giai đoạn 4 và 5 tạo ra các byte giống hệt nhau.',
    ],
  ],
  record: 'Hồ sơ dựng của chúng tôi',
  jobs: 'Trình chạy GitHub bốn luồng của chúng tôi không thể hoàn tất trong một tác vụ duy nhất. Chúng tôi giới hạn số việc chạy song song và lưu các bước đã xong qua ba tác vụ. Quá trình dựng mất khoảng 6 giờ 25 phút.',
  caution:
    'Cả hai bản sao đều đến từ một lượt chạy duy nhất. Một máy khác có thể tạo ra các byte khác nhau. Riêng phép kiểm tra này không thể chứng minh trình biên dịch là hoàn toàn đúng.',
  sources: ['Nhật ký dựng', 'Ghi chú quy trình', 'Các giai đoạn tự dựng', 'Giả định tin cậy'],
  system: 'Những gì bạn sẽ cần',
  needs:
    'Dùng x86-64 Linux có AVX2. Để dựng từ mã nguồn, hãy chuẩn bị 32 GiB RAM và 4–6 giờ trên 12 nhân CPU. Cần có kết nối mạng và đủ dung lượng đĩa cho bộ công cụ cùng các tệp dựng.',
  tools:
    'Cài đặt Git, GCC, rustup, Bash 4.4 trở lên và GNU coreutils 8.31 trở lên. Để chạy ví dụ, hãy cài Bazelisk dưới tên bazel. Kho mã nguồn đã ghim cố định phiên bản Bazel.',
  warning:
    'Rattle là bản thử nghiệm nghiên cứu. Hãy làm việc trong môi trường cách ly (sandbox) với các ví dụ đáng tin cậy. Không dùng cho sản phẩm thực tế hay mã không đáng tin.',
  upstream: 'Hướng dẫn dựng từ mã nguồn gốc',
  install: 'Tải Bazelisk',
  commands: [
    [
      'Lấy đúng mã nguồn',
      'Bắt đầu trong một thư mục trống. Sao chép (clone) toàn bộ kho mã để các thư mục anh em antt và x86-model nằm đúng vị trí. Chạy cả ba khối lệnh trong cùng một phiên Bash.',
    ],
    [
      'Chạy quá trình bootstrap',
      'Subshell sẽ cài đặt target cho bộ công cụ Rust của AnTT. Quá trình dựng có thể im ắng suốt một giờ. Hãy đợi đến khi nó hoàn tất thành công. Trình biên dịch của bạn sẽ nằm ở build/rattle.',
    ],
    [
      'Chứng minh một chương trình và chạy nó',
      'Ở nguyên trong thư mục con rattle. Ở lần chạy đầu tiên, Bazel sẽ kiểm tra phần logic và thư viện chuẩn. Chương trình cat sẽ in lại chữ hello cho bạn.',
    ],
  ],
  copy: 'Sao chép lệnh',
  copied: 'Đã sao chép',
  manual: 'Đã chọn các lệnh. Hãy dùng thao tác Sao chép trên thiết bị của bạn.',
  tiny: 'Làm một trình biên dịch nhỏ',
  demo: 'Thử một ngôn ngữ chỉ gồm các chữ số đơn, phép cộng và phép nhân. Mô hình học tập này chạy ngay trong trình duyệt của bạn. Trình biên dịch Rattle thật chạy trên Linux.',
  expression: 'Biểu thức',
  run: 'Biên dịch',
  compare: 'Thử biểu thức khác',
  invalid: 'Xen kẽ một chữ số và một toán tử. Dùng + hoặc *, tối đa 12 chữ số tất cả.',
  explain: [
    ['Đọc mã nguồn', 'Tách nó thành các chữ số và toán tử. Bỏ qua khoảng trắng.'],
    ['Nhóm các số hạng', 'Nhân trước rồi mới cộng. Dấu ngoặc đơn cho thấy các phép toán nào đi cùng nhau.'],
    ['Phát sinh lệnh', 'Viết mỗi cặp đầu vào trước toán tử của nó. PUSH đặt một số lên ngăn xếp.'],
    [
      'Chạy các lệnh',
      'ADD hoặc MUL lấy hai số sau cùng rồi đặt tổng hoặc tích của chúng trở lại. Số cuối cùng là đáp án.',
    ],
  ],
  result: 'Kết quả',
  extend:
    'Hãy thử đổi thứ tự các toán tử. Lệnh nào di chuyển? Để tự dựng phiên bản của riêng bạn, hãy bắt đầu bằng cách viết các con số và toán tử lên những tấm thẻ riêng, rồi sắp xếp chúng theo thứ tự thực thi.',
  next: 'Xem một trình biên dịch biểu thức thật bằng Rattle',
  evidence: 'Kiểm tra bằng chứng',
  browse: (n) =>
    `Khám phá ${n} tình huống đã ghi nhận từ khóa học, bao gồm cả những ví dụ mà các công cụ phải từ chối. Mở một tình huống để xem đầu vào, kết quả dự kiến và chuyện gì đã thực sự xảy ra.`,
  explore: 'Mở Trình khám phá chứng minh',
  report: 'Đọc báo cáo',
};
