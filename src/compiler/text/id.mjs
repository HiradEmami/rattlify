export default {
  title: 'Kompiler Rattle',
  open: 'Bangun sendiri',
  language: 'Bahasa',
  home: 'Kembali ke Rattlify',
  theme: 'Ganti mode terang atau gelap',
  description:
    'Lihat cara Rattlify membangun kompiler Rattle dari kode sumber Anthropic, ulangi proses bangunnya di Linux, dan buat kompiler mungil buatanmu sendiri.',
  intro: 'Kompilernya ditulis dalam Rattle. Lalu siapa yang mengompilasinya pertama kali?',
  subtitle:
    'Kami membangun kompiler Anthropic dari kode sumber untuk memeriksa kursus ini. Ikuti proses bangunnya dari alat pertama hingga dua berkas eksekusi yang identik.',
  download: 'Unduh versi Linux kami',
  build: 'Bangun dari sumber',
  try: 'Buat kompiler mungil',
  trail: 'Cara ia membangun dirinya sendiri',
  stage: 'Tahap',
  stages: [
    [
      'Mulai dengan Rust',
      'Cargo membangun AnTT, asisten bukti yang juga bisa menjalankan program. Itu memberi kita titik awal tanpa berkas eksekusi Rattle.',
    ],
    [
      'Kompiler pertama',
      'AnTT menjalankan kompiler kecil yang ditulis dalam AnTT. Ia menerjemahkan kode sumber kompiler Rattle sendiri menjadi berkas eksekusi lambat tanpa pemeriksa bukti.',
    ],
    [
      'Kompiler lengkap',
      'Berkas eksekusi pertama mengompilasi sumber yang sama lagi. Kali ini hasilnya menyertakan pemeriksa bukti. Rattle kini membangun dirinya sendiri.',
    ],
    [
      'Tingkatkan kecepatan',
      'Kompiler lengkap membuat build pengembangan yang lebih cepat. Versi ini sanggup menangani optimasi berat di langkah berikutnya.',
    ],
    [
      'Aktifkan optimasi',
      'Kompiler pengembangan membangun sumber yang sama dengan optimasi O3. Simpan byte hasilnya untuk perbandingan terakhir.',
    ],
    [
      'Bandingkan setiap byte',
      'Kompiler yang sudah dioptimasi mengulangi proses bangun tersebut. Dalam pengujian kami, tahap 4 dan 5 menghasilkan byte yang persis sama.',
    ],
  ],
  record: 'Catatan bangun kami',
  jobs: 'GitHub runner empat-thread kami tidak bisa menyelesaikannya dalam satu job. Kami membatasi pekerjaan paralel dan menyimpan langkah-langkah yang selesai lintas tiga job. Proses bangunnya memakan waktu sekitar 6 jam 25 menit.',
  caution:
    'Kedua salinan berasal dari satu kali proses jalan. Mesin lain mungkin menghasilkan byte yang berbeda. Pemeriksaan ini saja belum membuktikan bahwa kompilernya benar.',
  sources: ['Log bangun', 'Catatan alur kerja', 'Tahap bootstrap', 'Asumsi kepercayaan'],
  system: 'Yang kamu butuhkan',
  needs:
    'Gunakan Linux x86-64 dengan AVX2. Untuk membangun dari sumber, siapkan RAM 32 GiB dan waktu 4–6 jam di 12 core. Pastikan ada akses jaringan dan ruang cukup untuk toolchain serta berkas build.',
  tools:
    'Pasang Git, GCC, rustup, Bash 4.4 atau lebih baru, dan GNU coreutils 8.31 atau lebih baru. Untuk contohnya, pasang Bazelisk sebagai bazel. Repositori mengunci versi Bazel yang dipakai.',
  warning:
    'Rattle adalah pratinjau riset. Bekerjalah di dalam sandbox dengan contoh tepercaya. Jauhkan dari produksi dan kode yang tidak tepercaya.',
  upstream: 'Petunjuk bangun upstream',
  install: 'Dapatkan Bazelisk',
  commands: [
    [
      'Ambil sumber yang persis sama',
      'Mulai di direktori baru. Klon seluruh repositori agar folder selevel antt dan x86-model tetap di tempatnya. Jalankan ketiga blok dalam sesi Bash yang sama.',
    ],
    [
      'Jalankan bootstrap',
      'Subshell memasang target untuk toolchain Rust milik AnTT. Proses bangun bisa hening selama satu jam. Tunggu hingga selesai dengan sukses. Kompilermu akan berada di build/rattle.',
    ],
    [
      'Buktikan program lalu jalankan',
      'Tetap di subfolder rattle. Bazel memeriksa logika dan pustaka standar pada proses pertama. Program cat seharusnya mencetak hello kembali kepadamu.',
    ],
  ],
  copy: 'Salin perintah',
  copied: 'Disalin',
  manual: 'Perintah dipilih. Gunakan fitur Salin di perangkatmu.',
  tiny: 'Buat kompiler mungil',
  demo: 'Coba bahasa yang hanya punya satu digit angka, penjumlahan, dan perkalian. Model belajar ini berjalan langsung di perambanmu. Kompiler Rattle yang asli berjalan di Linux.',
  expression: 'Ekspresi',
  run: 'Kompilasi',
  compare: 'Coba yang lain',
  invalid: 'Selang-seling satu digit dan satu operator. Gunakan + atau *, maksimal 12 digit seluruhnya.',
  explain: [
    ['Baca kode sumber', 'Pecah menjadi digit dan operator. Abaikan spasi.'],
    ['Kelompokkan suku', 'Kalikan sebelum menjumlahkan. Tanda kurung menunjukkan operasi mana yang berpasangan.'],
    ['Hasilkan instruksi', 'Tulis setiap pasang masukan sebelum operatornya. PUSH menaruh angka ke stack.'],
    [
      'Jalankan instruksi',
      'ADD atau MUL mengambil dua angka terakhir lalu mengembalikan jumlah atau hasil kalinya. Angka terakhir adalah jawabannya.',
    ],
  ],
  result: 'Hasil',
  extend:
    'Coba ubah urutan operatornya. Instruksi mana yang berpindah? Untuk membuat versimu sendiri, mulai dengan menulis angka dan operator pada kartu terpisah, lalu susun sesuai urutan eksekusi.',
  next: 'Lihat kompiler ekspresi nyata di Rattle',
  evidence: 'Periksa buktinya',
  browse: (n) =>
    `Jelajahi ${n} kasus tercatat dari kursus, termasuk contoh yang seharusnya ditolak alatnya. Buka satu kasus untuk melihat masukan, hasil yang diharapkan, dan apa yang benar-benar terjadi.`,
  explore: 'Buka Penjelajah Bukti',
  report: 'Baca laporannya',
};
