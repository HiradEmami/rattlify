export default {
  title: 'Pengkompil Rattle',
  open: 'Bina sendiri',
  language: 'Bahasa',
  home: 'Kembali ke Rattlify',
  theme: 'Tukar mod cerah atau gelap',
  description:
    'Lihat cara Rattlify membina pengkompil Rattle milik Anthropic daripada sumber, ulang binaan itu pada Linux dan cipta pengkompil kecil anda sendiri.',
  intro: 'Pengkompil ini ditulis dalam Rattle. Jadi, siapakah yang mengkompilnya dahulu?',
  subtitle:
    'Kami membina pengkompil Anthropic daripada sumber untuk menyemak kursus ini. Ikuti proses binaan daripada alat pertama hingga dua fail boleh laku yang seiras.',
  download: 'Dapatkan binaan Linux kami',
  build: 'Bina daripada sumber',
  try: 'Cipta pengkompil kecil',
  trail: 'Cara ia membina dirinya sendiri',
  stage: 'Peringkat',
  stages: [
    [
      'Mulakan dengan Rust',
      'Cargo membina AnTT, iaitu pembantu bukti yang juga boleh menjalankan program. Ini memberi kita cara untuk bermula tanpa fail boleh laku Rattle.',
    ],
    [
      'Pengkompil pertama',
      'AnTT menjalankan pengkompil kecil yang ditulis dalam AnTT. Ia menterjemahkan kod sumber pengkompil Rattle sendiri kepada fail boleh laku yang perlahan tanpa pembukti.',
    ],
    [
      'Pengkompil penuh',
      'Fail boleh laku pertama itu mengkompil sumber yang sama sekali lagi. Kali ini hasilnya menyertakan pembukti. Kini Rattle sedang membina dirinya sendiri.',
    ],
    [
      'Tingkatkan kelajuan',
      'Pengkompil penuh menghasilkan binaan pembangunan yang lebih pantas. Ia mampu mengendalikan pengoptimuman berat pada langkah seterusnya.',
    ],
    [
      'Aktifkan pengoptimuman',
      'Pengkompil pembangunan membina sumber yang sama dengan pengoptimuman O3. Simpan bait-bait ini untuk perbandingan akhir.',
    ],
    [
      'Bandingkan setiap bait',
      'Pengkompil yang dioptimumkan mengulangi binaan itu. Dalam larian kami, peringkat 4 dan 5 menghasilkan bait yang tepat sama.',
    ],
  ],
  record: 'Rekod binaan kami',
  jobs: 'Pelaksana GitHub empat bebenang kami tidak sempat menamatkan proses dalam satu tugasan. Kami mengehadkan kerja selari dan menyimpan langkah yang selesai merentas tiga tugasan. Binaan mengambil masa kira-kira 6 jam 25 minit.',
  caution:
    'Kedua-dua salinan datang daripada satu larian. Mesin yang berlainan mungkin menghasilkan bait yang berbeza. Semakan ini sahaja tidak dapat memastikan bahawa pengkompil ini betul.',
  sources: ['Log binaan', 'Nota aliran kerja', 'Peringkat bootstrap', 'Andaian kepercayaan'],
  system: 'Apa yang anda perlukan',
  needs:
    'Gunakan x86-64 Linux dengan AVX2. Untuk binaan daripada sumber, sediakan 32 GiB RAM dan 4–6 jam pada 12 teras. Pastikan anda mempunyai capaian rangkaian serta ruang bagi set alat dan fail binaan.',
  tools:
    'Pasang Git, GCC, rustup, Bash 4.4 atau lebih baharu dan GNU coreutils 8.31 atau lebih baharu. Untuk contohnya, pasang Bazelisk sebagai bazel. Repositori ini menetapkan versi Bazel yang digunakan.',
  warning:
    'Rattle ialah pratonton penyelidikan. Bekerja di dalam kotak pasir dengan contoh yang dipercayai. Jauhkan ia daripada persekitaran pengeluaran dan kod yang tidak dipercayai.',
  upstream: 'Arahan binaan repositori asal',
  install: 'Dapatkan Bazelisk',
  commands: [
    [
      'Dapatkan sumber yang tepat',
      'Mulakan dalam direktori baharu. Klon keseluruhan repositori supaya folder bersebelahan antt dan x86-model kekal pada tempatnya. Jalankan ketiga-tiga blok dalam sesi Bash yang sama.',
    ],
    [
      'Jalankan bootstrap',
      'Subshell ini memasang sasaran bagi set alat Rust milik AnTT. Binaan boleh senyap selama sejam. Tunggu sehingga ia selesai dengan jayanya. Pengkompil anda akan berada di dalam build/rattle.',
    ],
    [
      'Buktikan program dan jalankannya',
      'Kekal dalam subfolder rattle. Bazel menyemak logik dan pustaka piawai pada larian pertama. Program cat sepatutnya mencetak hello kembali kepada anda.',
    ],
  ],
  copy: 'Salin perintah',
  copied: 'Disalin',
  manual: 'Perintah dipilih. Gunakan tindakan Salin pada peranti anda.',
  tiny: 'Cipta pengkompil kecil',
  demo: 'Cuba bahasa yang hanya mempunyai satu digit, penambahan dan pendaraban. Model pembelajaran ini berjalan terus dalam pelayar anda. Pengkompil Rattle yang sebenar berjalan pada Linux.',
  expression: 'Ungkapan',
  run: 'Kompil',
  compare: 'Cuba yang lain',
  invalid: 'Selang-selikan satu digit dan satu pengendali. Gunakan + atau *, dengan sehingga 12 digit kesemuanya.',
  explain: [
    ['Baca kod sumber', 'Pisahkan kepada digit dan pengendali. Abaikan ruang.'],
    ['Kumpulkan sebutan', 'Darab dahulu sebelum tambah. Kurungan menunjukkan operasi mana yang tergolong bersama.'],
    ['Jana arahan', 'Tulis setiap pasangan input sebelum pengendalinya. PUSH meletakkan nombor ke atas tindanan.'],
    [
      'Jalankan arahan',
      'ADD atau MUL mengambil dua nombor terakhir dan meletakkan semula hasil tambah atau hasil darabnya. Nombor terakhir ialah jawapannya.',
    ],
  ],
  result: 'Keputusan',
  extend:
    'Cuba tukar susunan pengendali. Arahan manakah yang berpindah? Untuk membina versi anda sendiri, mulakan dengan menulis nombor dan pengendali pada kad berasingan, kemudian susunkannya mengikut urutan pelaksanaan.',
  next: 'Lihat pengkompil ungkapan sebenar dalam Rattle',
  evidence: 'Semak bukti',
  browse: (n) =>
    `Teroka ${n} kes direkodkan daripada kursus, termasuk contoh yang sepatutnya ditolak oleh alat. Buka mana-mana kes untuk melihat input, keputusan yang dijangka dan apa yang benar-benar berlaku.`,
  explore: 'Buka Peneroka Bukti',
  report: 'Baca laporan',
};
