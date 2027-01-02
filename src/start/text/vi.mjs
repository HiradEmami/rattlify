// Các câu chữ của trang chủ. Các tên riêng được giữ nguyên: Rattle, Stampede!, Anthropic.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Ngôn ngữ',
  christmas: 'Trang trí Giáng sinh',
  projects: {
    mac: 'Tạo ứng dụng dành riêng cho Mac bằng Rattle (bản thử nghiệm).',
    heading: 'Các dự án Rattle mã nguồn mở',
    compiler: 'Khám phá trình biên dịch cộng đồng và tìm các bản dựng sẵn.',
    packages: 'Tìm gói thư viện cho dự án của bạn và quản lý phần phụ thuộc.',
    editor: 'Xem chứng minh nào vẫn cần hoàn thiện ngay trong trình soạn thảo.',
    exercises: 'Sửa các chương trình nhỏ và chứng minh chúng giữ đúng lời hứa.',
    more: 'Xem thêm trên <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Thích Rattlify? Một ngôi sao giúp người học khác dễ tìm thấy trang này hơn.',
    star: 'Tặng sao trên GitHub',
    follow: 'Theo dõi HiradEmami',
  },

  title: 'Gặp gỡ Rattle',
  description:
    'Rattle là ngôn ngữ lập trình chỉ dựng chương trình khi mọi lời hứa đã được chứng minh. Xem nó băng qua cầu cùng bốn ngôn ngữ khác, chặn đàn số chạy tán loạn hoặc học qua khóa học miễn phí.',

  first: {
    heading: 'Gặp gỡ Rattle',
    about: 'Cẩm nang không chính thức về Rattle, ngôn ngữ của Anthropic dùng để chứng minh mã giữ đúng lời hứa.',
    compiler: 'Kiểm tra trình biên dịch và tải xuống',
    bridge: 'Bắt đầu với cây cầu',
    how: 'Cách hoạt động ra sao?',
  },

  tiles: {
    bridge: {
      title: 'Cây cầu',
      about: 'Năm ngôn ngữ gặp một tấm ván bị thiếu. Xem từng ngôn ngữ xử lý ra sao.',
      short: 'Tấm ván bị thiếu',
      go: 'Xem',
    },
    game: {
      title: 'Trò chơi',
      about: 'Stampede! Chạm vào những con số phá vỡ quy tắc.',
      short: 'Stampede!',
      go: 'Chơi',
    },
    course: {
      title: 'Khóa học',
      about: (n) => plural('vi', n, { other: `${n} bài học ngắn dành cho bất kỳ ai từng viết đôi chút mã.` }),
      short: (n) => plural('vi', n, { other: `${n} bài học ngắn` }),
    },
    cheatsheet: {
      title: 'Bảng tra cứu',
      about: 'Tra cứu nhanh, hoặc in thành áp phích hay tấm lót chuột.',
      short: 'Tra cứu nhanh',
      go: 'Mở',
    },
  },

  introduction: {
    heading: 'Cách hoạt động ra sao?',
    steps: [
      {
        title: 'Ai đó viết ra một lời hứa',
        text: '“Bạn nhận được số lớn hơn trong hai số.” Nó rất ngắn, nên con người có thể kiểm tra xem nó có yêu cầu đúng điều cần thiết không.',
      },
      {
        title: 'Ai đó viết mã và phần chứng minh',
        text: 'Đó có thể là bạn hoặc một AI. Cả hai có thể dài, nhưng không ai phải đọc từng dòng một.',
      },
      {
        title: 'Máy tính kiểm tra chứng minh',
        text: 'Chứng minh cho thấy mã giữ đúng lời hứa với mọi con số. <span class="nb">Phép thử chỉ thử vài số.</span>',
      },
    ],
    example: 'Chỉ là bản minh họa. Phần chứng minh nằm ở tệp khác.',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle mới là một thử nghiệm, nên đừng dùng nó xây sản phẩm thực tế vội. <strong>Mới ghé qua?</strong> Hãy xem <a href="${bridge}">cây cầu</a> trước, rồi chơi <a href="${game}">trò chơi</a>, hoặc giải <a href="${puzzles}">tám câu đố nhẹ nhàng</a>. Khóa học và bảng tra cứu dành cho lúc bạn tự viết Rattle.`,
  },

  footer: 'Trang này không chính thức. Anthropic không tạo ra hay kiểm duyệt trang này.',

  script: {
    learn: 'Học',
    goOn: 'Tiếp tục',
    proved: '✓ Đã chứng minh. Bạn nhận được chương trình.',
    broken: '✗ Lời hứa bị phá vỡ. Không có chương trình.',
    breakIt: 'Làm hỏng mã',
    repairIt: 'Sửa lại mã',
  },
};
