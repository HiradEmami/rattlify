// Teks halaman mula dalam bahasa Melayu. Nama kekal seperti asal: Rattle, Stampede!, Anthropic.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Bahasa',
  christmas: 'Hiasan Krismas',
  projects: {
    mac: 'Bina aplikasi natif Mac dengan Rattle (beta).',
    heading: 'Projek Rattle sumber terbuka',
    compiler: 'Terokai pengkompil komuniti dan dapatkan versi prabina.',
    packages: 'Cari pakej untuk projek anda dan urus kebergantungan.',
    editor: 'Lihat bukti yang masih perlu disiapkan tanpa meninggalkan editor anda.',
    exercises: 'Baiki program kecil dan buktikan ia menepati janjinya.',
    more: 'Lagi di <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Suka Rattlify? Satu bintang membantu pelajar lain menemuinya.',
    star: 'Bintang di GitHub',
    follow: 'Ikuti HiradEmami',
  },

  title: 'Kenali Rattle',
  description:
    'Rattle ialah bahasa pengaturcaraan yang hanya membina program anda setelah janjinya dibuktikan. Tonton ia menyeberangi jambatan bersama empat bahasa lain, hentikan rempuhan nombor, atau pelajarinya dalam kursus percuma.',

  first: {
    heading: 'Kenali Rattle',
    about: 'Panduan tidak rasmi Rattle, bahasa Anthropic untuk membuktikan kod menepati janjinya.',
    compiler: 'Semakan pengkompil dan muat turun',
    bridge: 'Lihat jambatan',
    how: 'Cara ia berfungsi?',
  },

  tiles: {
    bridge: {
      title: 'Jambatan',
      about: 'Lima bahasa bertemu papan yang hilang. Lihat tindakan setiap satunya.',
      short: 'Papan hilang',
      go: 'Tonton',
    },
    game: {
      title: 'Permainan',
      about: 'Stampede! Ketik nombor yang melanggar peraturan.',
      short: 'Stampede!',
      go: 'Main',
    },
    course: {
      title: 'Kursus',
      about: (n) => plural('ms', n, { other: `${n} pelajaran ringkas untuk sesiapa yang pernah menulis sedikit kod.` }),
      short: (n) => plural('ms', n, { other: `${n} pelajaran ringkas` }),
    },
    cheatsheet: {
      title: 'Nota ringkas',
      about: 'Rujuk dengan cepat, atau cetak sebagai poster atau alas tetikus.',
      short: 'Rujuk cepat',
      go: 'Buka',
    },
  },

  introduction: {
    heading: 'Bagaimana ia berfungsi?',
    steps: [
      {
        title: 'Seseorang menulis janji',
        text: '“Anda dapat nombor yang lebih besar antara kedua-duanya.” Ia ringkas, jadi manusia boleh menyemak sama ada permintaannya tepat.',
      },
      {
        title: 'Seseorang menulis kod dan bukti',
        text: 'Ia boleh jadi anda atau AI. Kedua-duanya mungkin panjang, tetapi tiada sesiapa perlu membaca setiap baris.',
      },
      {
        title: 'Komputer menyemak bukti itu',
        text: 'Bukti menunjukkan kod menepati janji bagi setiap nombor. <span class="nb">Ujian hanya mencuba beberapa sahaja.</span>',
      },
    ],
    example: 'Hanya demo. Buktinya berada dalam fail lain.',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle ialah satu eksperimen, jadi jangan bina produk sebenar dengannya lagi. <strong>Baru di sini?</strong> Tonton <a href="${bridge}">jambatan</a> dahulu, kemudian main <a href="${game}">permainan</a>, atau selesaikan <a href="${puzzles}">lapan teka-teki tenang</a>. Kursus dan nota ringkas adalah untuk menulis Rattle sendiri.`,
  },

  footer: 'Laman ini tidak rasmi. Anthropic tidak membuatnya atau menyemaknya.',

  script: {
    learn: 'Belajar',
    goOn: 'Teruskan',
    proved: '✓ Terbukti. Anda dapat program anda.',
    broken: '✗ Janji dilanggar. Tiada program.',
    breakIt: 'Rosakkan kod',
    repairIt: 'Baiki kod',
  },
};
