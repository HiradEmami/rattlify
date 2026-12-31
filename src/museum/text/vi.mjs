// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Bảo tàng lỗi phần mềm',
  description: 'Khám phá bốn sự cố có thật. Đổi đầu vào, phá vỡ lời hứa và thử sửa lỗi.',
  intro: 'Bốn sự cố có thật. Bạn có thể dùng hợp đồng để phát hiện chúng không?',
  open: 'Tham quan bảo tàng',
  home: 'Về Rattlify',
  language: 'Ngôn ngữ',
  theme: 'Chuyển chế độ sáng và tối',
  share: 'Chia sẻ',
  close: 'Đóng',
  gallery: 'Chọn hiện vật',
  exhibit: (n) => `Hiện vật ${n}`,
  run: 'Tự thử',
  fail: 'Thất hứa',
  pass: 'Giữ lời hứa',
  skip: 'Loại lời gọi',
  fix: 'Thử sửa lỗi',
  undo: 'Hoàn tác sửa lỗi',
  reset: 'Đặt lại ví dụ',
  playground: 'Mở trong phòng thử nghiệm',
  draft: 'Ví dụ của bảo tàng',
  next: 'Hiện vật tiếp theo',
  first: 'Hiện vật đầu tiên',
  decrease: 'Giảm đầu vào',
  increase: 'Tăng đầu vào',
  tiny: 'Các ví dụ giản lược này chạy trong trình mô phỏng của Rattlify. Hệ thống gốc dùng phần mềm khác.',
  noScript: 'Bật JavaScript để thử các hợp đồng.',
  badLink: 'Liên kết hiện vật không hợp lệ. Chuyến tham quan bắt đầu tại đây.',
  shareTitle: 'Chia sẻ hiện vật này',
  shareNote: 'Liên kết mở hiện vật này với cùng đầu vào và mã. Dấu của bạn vẫn ở trong trình duyệt này.',
  copy: 'Sao chép liên kết',
  copied: 'Đã sao chép',
  fallback: 'Chọn liên kết rồi sao chép thủ công.',
  ticket: 'Vé bảo tàng',
  stamps: (n, total) => `${n} trên ${total} con dấu`,
  earned: 'Đã nhận dấu',
  unearned: 'Chưa nhận',
  hint: 'Phá vỡ lời hứa rồi sửa lỗi với cùng đầu vào để nhận dấu.',
  complete: 'Tham quan xong!',
  finale: 'Bạn đã tìm ra cả bốn lỗi. Mỗi dấu ghi nhận một trường hợp bạn đã thử và sửa.',
  print: 'In vé',
  revisit: 'Về danh sách hiện vật',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Tràn số nguyên',
      title: 'Một số quá lớn',
      history:
        'Trong chuyến bay đầu tiên của Ariane 5, một giá trị vượt phạm vi số nguyên có dấu 16 bit. Cùng một lỗi chuyển đổi làm cả hai hệ thống tham chiếu quán tính ngừng hoạt động.',
      source: 'Điều tra chuyến bay 501 (PDF)',
      label: 'Phần vượt quá 32.700',
      fail: (n, result) =>
        `32.700 + ${n} = ${Number(result).toLocaleString('vi')}. Số nguyên có dấu 16 bit lớn nhất là 32.767. Thử 67.`,
      skip: (n) =>
        `Điều kiện tiên quyết mới loại ${(32700 + n).toLocaleString('vi')} trước khi chuyển đổi. Bên gọi vẫn cần phương án dự phòng hoặc kiểu rộng hơn.`,
      pass: (n, result) =>
        `Kết quả là ${Number(result).toLocaleString('vi')}, vẫn nằm trong phạm vi. Thử số lớn hơn 67 để vượt giới hạn.`,
      note: 'Ta dùng u64 để tính giá trị và chỉ mô phỏng giới hạn trên của phép chuyển đổi.',
    },
    mars: {
      name: 'Tàu Mars Climate Orbiter',
      topic: 'Sai đơn vị',
      title: 'Thiếu bước quy đổi',
      history:
        'Phần mềm mặt đất gửi xung lực của động cơ đẩy theo đơn vị pound lực giây. Hệ thống dẫn đường đợi đơn vị newton giây nên đánh giá tác động thấp hơn khoảng 4,45 lần. NASA mất tàu quỹ đạo.',
      source: 'Báo cáo sự cố của NASA (PDF)',
      label: 'Xung lực tính bằng lbf·s',
      fail: (n, result, want) => `Đọc ${n} lbf·s thành ${result} N·s khiến xung lực quá nhỏ. Mô hình cần ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Giá trị 0 giống nhau ở cả hai đơn vị. Hãy thử xung lực dương để thấy khác biệt.'
          : `Hàm hiện chuyển ${n} lbf·s thành khoảng ${want} N·s. Đơn vị đã khớp.`,
      note: 'Ta lấy hệ số xấp xỉ 445 / 100 và dùng bội của 20 để mô hình không phải làm tròn.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Ngày nhuận',
      title: 'Ngày không tồn tại',
      history:
        'Ngày 29 tháng 2 năm 2012, Azure cộng một năm để đặt ngày hết hạn chứng chỉ. Ngày 29 tháng 2 năm 2013 không tồn tại. Lỗi này làm gián đoạn dịch vụ.',
      source: 'Báo cáo sự cố của Microsoft',
      label: 'Ngày trong tháng 2 năm 2012',
      fail: () => `Chép ngày 29 sang năm 2013 tạo ra ngày không hợp lệ. Tháng 2 năm đó chỉ có 28 ngày.`,
      pass: (n, result) =>
        n === 29
          ? 'Mô hình dùng ngày 28 tháng 2 năm 2013, ngày hợp lệ cuối cùng của tháng.'
          : `Ngày ${result} tháng 2 có ở cả hai năm. Thử ngày 29.`,
      note: 'Ta chọn ngày hợp lệ cuối cùng. Chính sách hết hạn khác có thể chọn ngày 1 tháng 3.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Giới hạn năng lực',
      title: 'Còn quá ít máy chủ chạy',
      history:
        'Khi bảo trì ở Bắc Virginia, một đầu vào sai khiến nhiều máy chủ bị ngắt hơn dự kiến. Hai hệ thống con của S3 phải khởi động lại, làm gián đoạn dịch vụ.',
      source: 'Báo cáo sự cố của AWS',
      label: 'Số máy chủ cần ngắt',
      fail: (n, result) => `Ngắt ${n} trong 12 máy thì còn ${result}. Ví dụ này cần ít nhất 4 máy chạy.`,
      pass: (n, result) => `Nhóm vẫn giữ ${result} trong 12 máy hoạt động. Thử ngắt hơn 8 máy.`,
      skip: (n) =>
        `Điều kiện tiên quyết chặn yêu cầu ngắt ${n} máy. Bên gọi phải giữ ít nhất 4 trong 12 máy trực tuyến.`,
      note: 'Số lượng máy chủ chỉ để minh họa. AWS bổ sung kiểm tra năng lực tối thiểu sau sự cố.',
    },
  },
};
