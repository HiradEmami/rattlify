// Trang áp phích, tấm lót bàn, tấm lót chuột và tờ in, cùng vài dòng chữ xuất hiện trên chính bản in.
export default {
  title: 'Rattle cho tường và bàn làm việc của bạn',
  description:
    'Bảng tra cứu Rattle dưới dạng áp phích, tấm lót bàn, tấm lót chuột và tờ giấy in. Chọn phong cách, tải về và in ra.',
  language: 'Ngôn ngữ',

  top: {
    home: 'Trang chủ',
    intro:
      'Đưa bảng tra cứu ra khỏi màn hình. Tải tệp PDF cho máy in hay tiệm photocopy, hoặc ảnh PNG cho dịch vụ in trực tuyến.',
    how: 'Cách in',
    prints: 'Các bản in',
    labels: {
      poster: 'Áp\u00a0phích',
      'desk-mat': 'Tấm\u00a0lót bàn',
      'mouse-pad': 'Lót chuột',
      sheet: 'Tờ\u00a0giấy',
    },
  },

  styles: { bright: 'Sáng', dark: 'Tối', plain: 'Tối giản' },

  button: (format, print, size) => `${format}, ${print}, ${size}`,

  poster: {
    title: 'Áp phích',
    about:
      'Mười trong số mười lăm bảng, những bảng bạn cần mỗi ngày. Treo ngay cạnh màn hình. Khổ A2, tức 42 × 59,4 cm (16,5 × 23,4 inch). Bạn cũng có thể in lớn hơn ở khổ A1 mà vẫn sắc nét. Trên khổ A3 chữ sẽ hơi nhỏ. Bản tối giản tiết kiệm mực hơn nhiều.',
    names: { bright: 'áp phích sáng', dark: 'áp phích tối', plain: 'áp phích tối giản' },
    pictures: {
      bright: 'Áp phích với bầu trời vàng rực và các bảng nằm trên những tầng đá nâu bên dưới.',
      dark: 'Áp phích ban đêm với mặt trăng và các vì sao.',
      plain: 'Áp phích chữ đen trên nền trắng. Chỉ có hình vẽ và mã nguồn có màu.',
    },
  },
  'desk-mat': {
    title: 'Tấm lót bàn',
    about:
      'Toàn bộ bảng tra cứu nằm dưới bàn phím, khổ 90 × 40 cm (35,4 × 15,7 inch). Phần chữ ở phía trên. Đặt bàn phím sát mép trước, bạn sẽ đọc được gần như toàn bộ.',
    names: { bright: 'tấm lót bàn sáng', dark: 'tấm lót bàn tối' },
    pictures: {
      bright: 'Tấm lót bàn màu sáng, với bàn phím và chuột đặt ở nửa dưới.',
      dark: 'Tấm lót bàn màu tối, với bàn phím và chuột đặt ở nửa dưới.',
    },
  },
  'mouse-pad': {
    title: 'Tấm lót chuột',
    about: 'Lời hứa, nhãn, tên và logic trên khổ 23,5 × 19,7 cm (9,25 × 7,75 inch).',
    names: { bright: 'tấm lót chuột sáng', dark: 'tấm lót chuột tối' },
    pictures: {
      bright: 'Tấm lót chuột màu sáng: bốn bảng và hẻm núi bên dưới.',
      dark: 'Tấm lót chuột màu tối: bốn bảng và hẻm núi bên dưới.',
    },
  },
  sheet: {
    title: 'Tờ giấy',
    about: 'Toàn bộ bảng tra cứu trên hai mặt của một tờ A4. Bản tối đẹp hơn khi xem trên màn hình so với khi in giấy.',
    names: { bright: 'tờ in sáng', dark: 'tờ in tối', plain: 'tờ in tối giản' },
    pictures: {
      bright: 'Tờ in màu sáng, trang một.',
      dark: 'Tờ in màu tối, trang một.',
      plain: 'Tờ in tối giản, trang một.',
    },
    secondPage: 'Trang hai.',
  },

  how: {
    title: 'Cách in',
    home: {
      title: 'Tại nhà',
      text: 'Tải tệp PDF ở mục <a href="#sheet">Tờ giấy</a> rồi in hai mặt. Nếu giấy của bạn không phải khổ A4, hãy chọn “vừa trang” (fit to page). Áp phích và tấm lót bàn quá lớn cho máy in gia đình: chữ sẽ bị thu nhỏ xíu.',
    },
    copyShop: {
      title: 'Tại tiệm in',
      text: 'Mang tệp PDF của áp phích đến và yêu cầu in khổ A2 hoặc A1. Tại Mỹ, hãy yêu cầu khổ 18 × 24 inch. Nếu có viền trắng, họ có thể cắt bỏ cùng tối đa 5&nbsp;mm (0,2&nbsp;inch) mép ảnh mà không mất chữ nào.',
    },
    online: {
      title: 'In trực tuyến',
      text: 'Các trang nhận in tấm lót bàn và lót chuột thường yêu cầu tệp ảnh, nên hãy tải ảnh PNG lên. Chọn kích thước gần với khổ của chúng tôi và kiểm tra bản xem trước trước khi thanh toán để chắc chắn còn đủ mọi dòng chữ.',
    },
    colours:
      'Màu sắc trên giấy và vải sẽ dịu hơn một chút so với trên màn hình. Nếu tiệm in không dùng được PDF, hãy đưa cho họ tệp PNG.',
  },

  end: {
    unofficial:
      'Trang này không chính thức. Anthropic không tạo ra hay kiểm duyệt trang này. Rattle còn rất mới và cú pháp hợp đồng vẫn đang thay đổi, nên hãy để ý ngày trên bản in của bạn.',
    code: (repository, license) =>
      `Các đoạn mã dài hơn được lấy từ <a href="${repository}">kho mã chính thức</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Xem bảng tra cứu',
    start: 'Về trang chủ',
  },

  onThePrints: {
    poster: {
      title: 'Áp phích Rattle',
      promise: 'Nói rõ điều mã của bạn hứa.<br>Rồi chứng minh nó.',
      finePrint:
        'Không chính thức: Anthropic không tạo hay kiểm duyệt áp phích này. Các đoạn mã dài lấy từ github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Tháng 12 năm 2026. Rattle còn rất mới và cú pháp hợp đồng vẫn đang thay đổi.',
    },
    'mouse-pad': {
      title: 'Tấm lót chuột Rattle',
      finePrint: 'Không chính thức: Anthropic không tạo hay kiểm duyệt tấm lót chuột này. Tháng 12 năm 2026.',
    },
    'desk-mat': {
      title: 'Tấm lót bàn Rattle',
      finePrint:
        'Không chính thức: Anthropic không tạo hay kiểm duyệt tấm lót này. Các đoạn mã dài lấy từ github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Tháng 12 năm 2026. Rattle còn rất mới và cú pháp hợp đồng vẫn đang thay đổi.',
    },
  },
};
