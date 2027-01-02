// Teks halaman awal. Nama tetap seperti aslinya di setiap bahasa: Rattle, Stampede!, Anthropic.
import { plural } from '../../shared/plural.mjs';

export default {
  // Nama menu bahasa lain untuk pembaca layar
  language: 'Bahasa',
  // Tombol pohon kecil, dari 1 Desember sampai 6 Januari. Hanya dibacakan oleh pembaca layar.
  christmas: 'Dekorasi Natal',
  projects: {
    mac: 'Buat aplikasi asli Mac dengan Rattle (beta).',
    heading: 'Proyek Rattle sumber terbuka',
    compiler: 'Jelajahi kompiler komunitas dan temukan versi siap pakai.',
    packages: 'Temukan paket untuk proyekmu dan kelola dependensi.',
    editor: 'Lihat bukti mana yang masih perlu dikerjakan tanpa meninggalkan editormu.',
    exercises: 'Perbaiki program kecil dan buktikan bahwa semuanya menepati janjinya.',
    more: 'Selengkapnya di <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Suka Rattlify? Satu bintang membantu pelajar lain menemukannya.',
    star: 'Beri bintang di GitHub',
    follow: 'Ikuti HiradEmami',
  },

  // Untuk tab peramban dan mesin pencari
  title: 'Kenali Rattle',
  description:
    'Rattle adalah bahasa pemrograman yang hanya membangun programmu setelah semua janjinya terbukti. Lihat aksinya menyeberangi jembatan bersama empat bahasa lain, hentikan serbuan angka, atau pelajari dalam kursus gratis.',

  // Layar pertama. Semuanya harus muat tanpa menggulir, jadi jaga tetap singkat.
  first: {
    // Huruf sangat besar, sebaiknya tidak lebih dari 15 huruf. Di ponsel terpecah menjadi dua baris.
    heading: 'Kenali Rattle',
    about: 'Panduan tidak resmi untuk Rattle, bahasa dari Anthropic untuk membuktikan bahwa kode menepati janjinya.',
    compiler: 'Pemeriksaan dan unduhan kompiler',
    bridge: 'Lihat jembatan',
    how: 'Cara kerjanya?',
  },

  // Empat gambar yang mengarah ke halaman lain.
  tiles: {
    bridge: {
      title: 'Jembatan',
      about: 'Lima bahasa bertemu papan yang hilang. Lihat apa yang masing-masing lakukan.',
      short: 'Satu papan hilang',
      go: 'Tonton',
    },
    game: { title: 'Permainan', about: 'Stampede! Ketuk angka yang melanggar aturan.', short: 'Stampede!', go: 'Main' },
    course: {
      title: 'Kursus',
      about: (n) =>
        plural('id', n, { other: `${n} pelajaran singkat untuk siapa saja yang pernah menulis sedikit kode.` }),
      short: (n) => plural('id', n, { other: `${n} pelajaran singkat` }),
    },
    cheatsheet: {
      title: 'Ringkasan',
      about: 'Cari hal yang lupa, atau cetak sebagai poster maupun alas mouse.',
      short: 'Cari cepat',
      go: 'Buka',
    },
  },

  // Di bawah layar pertama
  introduction: {
    heading: 'Bagaimana cara kerjanya?',
    steps: [
      {
        title: 'Seseorang menulis janji',
        text: '“Kamu mendapat bilangan yang lebih besar dari keduanya.” Singkat, sehingga manusia bisa memeriksa apakah permintaannya tepat.',
      },
      {
        title: 'Seseorang menulis kode dan buktinya',
        text: 'Bisa kamu atau AI. Keduanya bisa jadi panjang, tetapi tidak ada yang harus membaca setiap barisnya.',
      },
      {
        title: 'Komputer memeriksa buktinya',
        text: 'Bukti menunjukkan bahwa kode menepati janji untuk setiap bilangan. <span class="nb">Uji coba hanya mencoba beberapa.</span>',
      },
    ],
    // Berdiri di sebelah nama berkas, src/lib.rt
    example: 'Hanya demo. Buktinya ada di berkas lain.',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle adalah proyek eksperimen, jadi jangan bangun produk nyata dengannya dulu. <strong>Baru di sini?</strong> Tonton <a href="${bridge}">jembatan</a> dulu, lalu mainkan <a href="${game}">permainannya</a>, atau pecahkan <a href="${puzzles}">delapan teka-teki santai</a>. Kursus dan ringkasan cocok untuk menulis Rattle sendiri.`,
  },

  footer: 'Situs ini tidak resmi. Anthropic tidak membuat atau memeriksanya.',

  // Yang berubah saat kamu menggunakan halaman
  script: {
    learn: 'Belajar',
    goOn: 'Lanjut',
    proved: '✓ Terbukti. Kamu mendapat programmu.',
    broken: '✗ Janji dilanggar. Tidak ada program.',
    breakIt: 'Rusak kodenya',
    repairIt: 'Perbaiki kodenya',
  },
};
