// ID kasus, perintah, kutipan, dan temuan yang dikutip berasal dari verification/ dan tetap tidak diubah.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Penjelajah Bukti',
  description:
    'Cari pemeriksaan tercatat milik Rattlify dan periksa kode sumber, diagnostik kompiler, serta perintah di balik setiap kasus.',
  open: 'Jelajahi buktinya',
  intro: (n) => `Periksa kode dan hasil dari ${n} pemeriksaan tercatat. Sebagian program memang sengaja dibuat gagal.`,
  home: 'Kembali ke Rattlify',
  theme: 'Ganti mode terang dan gelap',
  language: 'Bahasa',
  share: 'Bagikan kasus',
  shareNote: 'Tautan ini membuka kasus terpilih tanpa pencarian atau filtermu.',
  fallback: 'Pilih dan salin teks di bawah ini.',
  copy: 'Salin',
  copied: 'Disalin',
  close: 'Tutup',
  noScript: 'Aktifkan JavaScript untuk mencari, atau baca laporan verifikasi.',
  badLink: 'Tautan kasus ini tidak dikenal. Kami membuka contoh awal.',
  search: 'Cari kasus, kode, dan pesan',
  placeholder: 'Cari kasus atau kode',
  tool: 'Filter menurut alat',
  tools: { all: 'Semua alat', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Filter menurut jenis kasus',
  kinds: {
    all: 'Semua kasus',
    proof: 'Bukti',
    refusal: 'Penolakan',
    run: 'Eksekusi program',
    check: 'Pemeriksaan AnTT',
    upstream: 'Upstream',
  },
  kind: {
    proof: 'Bukti',
    refusal: 'Penolakan diharapkan',
    run: 'Eksekusi program',
    check: 'Pemeriksaan',
    upstream: 'Upstream',
  },
  list: 'Pilih kasus',
  browse: 'Telusuri',
  count: (n) => plural('id', n, { other: `${n} kasus` }),
  reset: 'Atur ulang',
  none: 'Tidak ada kasus yang cocok',
  tryAgain: 'Coba nama fungsi, ID pelajaran, atau kata dari pesan kompiler.',
  previous: 'Kasus sebelumnya',
  next: 'Kasus berikutnya',
  pass: 'Kasus lolos',
  fail: 'Kasus gagal',
  unverified: 'Eksekusi ini tidak memverifikasi contoh tersebut.',
  refused: 'Kompiler menolak kode ini dengan diagnostik yang diharapkan. Karena itulah kasus ini lolos.',
  refusedTest:
    'Uji ini lolos karena kompiler menolak sumber tersebut dan menghasilkan teks galat yang persis diharapkan oleh uji.',
  upstream: 'Rattle memeriksa seluruh proyeknya. Berikut kutipan-kutipan yang ditampilkan di kursus.',
  source: 'Kode sumber',
  chooseFile: 'Pilih berkas atau kutipan',
  copyFile: 'Salin sumber',
  file: {
    sample: 'Contoh kursus',
    mixed: 'Contoh dalam konteks',
    context: 'Ditulis untuk kasus ini',
    copy: 'Disalin dari Rattle',
    excerpt: 'Kutipan kursus',
  },
  full: 'Berkas penuh',
  copyNote: 'Runner menyalin berkas ini dari revisi Rattle yang dikunci. Isinya tersedia di tautan sumber.',
  pathNote: 'Runner memperluas jalur di dalam kurung kurawal menjadi folder yang sesuai di klon Rattle milikmu.',
  steps: 'Hasil tercatat',
  checks: {
    AnTT: 'Pemeriksaan AnTT',
    compile: 'Kompilasi',
    proof: 'Bangun dengan bukti',
    run: 'Jalankan program',
    refusal: 'Penolakan kompiler',
    test: 'Uji upstream',
  },
  expected: 'Diharapkan',
  actual: 'Aktual',
  outcome: { pass: 'Lolos', fail: 'Gagal' },
  diagnostics: 'Baris diagnostik yang cocok',
  output: 'Keluaran persis cocok',
  expectedOutput: 'Keluaran yang diharapkan',
  constraints: 'Pemeriksaan diagnostik',
  says: 'Pola wajib',
  never: 'Pola terlarang',
  repeat: 'Ulangi kasus ini',
  guide: 'Panduan kompiler',
  prepare: 'Di salinan Rattlify baru, gunakan Node.js 22 atau lebih baru dan jalankan <code>npm ci</code> satu kali.',
  setup:
    'Ikuti panduan kompiler untuk menyiapkan Rattle dan Bazel di Linux x86-64. Ganti jalur di bawah dengan direktori root klon Rattle bersihmu pada revisi yang tercatat.',
  rustSetup: 'Pasang kompiler Rust. Kasus-kasus ini berjalan terpisah dari Rattle.',
  anttSetup:
    'Gunakan biner AnTT dari hasil bangun Rattle di Linux x86-64. Ganti jalur di bawah dengan direktori root klon Rattle milikmu.',
  warning:
    'Perintah ini memperbarui catatan verifikasi lokal. Halaman ini hanya menampilkan hasil yang sudah tersimpan.',
  copyCommand: 'Salin perintah',
  provenance: 'Sumber dan detail verifikasi',
  notes: 'Catatan kasus',
  definition: 'Definisi kasus',
  revision: 'Revisi Rattle',
  samples: 'Contoh kursus',
  bridge: 'Kunjungi jembatan',
  noSample: 'Kasus ini memeriksa klaim yang disebutkan dalam teks. Tidak ada contoh kode dari pelajaran.',
  upstreamSource: 'Diuji di repositori Rattle',
  report: 'Laporan verifikasi',
  record: 'Catatan bangun',
  results: 'Berkas hasil',
  more: 'Petunjuk verifikasi',
  provenanceFile: 'Sumber kutipan',
  replacement: (id, before, after) => `Di ${id}, runner mengganti ${before} dengan ${after}.`,
  names: {
    'accept-order': 'Tepat di batas',
    'accept-order-strict': 'Batas pesanan yang lebih ketat',
    'add-bonus-checked': 'Periksa sebelum menjumlahkan',
    'add-bonus-plain': 'Menjumlahkan dua nilai u8',
    'add-bonus-requires': 'Minta pemanggil membatasi jumlahnya',
    'add-bonus-wider': 'Jumlahkan dalam tipe yang lebih besar',
    'add-bonus-wrapping': 'Biarkan jumlahnya berputar balik',
    'add-ten': 'Janji menambahkan sepuluh',
    'answer-program': 'Program yang mencetak 42',
    'antt-functions': 'Dua fungsi di AnTT',
    'antt-sum': 'Buktikan lema tentang jumlah',
    average: 'Rata-rata yang aman',
    'average-plain-body': 'Jumlahkan sebelum membagi',
    'bridge-big-counter': 'Penghitung jembatan yang lebih besar',
    'bridge-full-counter': 'Penghitung jembatan yang penuh',
    'bridge-max': 'Pilih angka yang lebih besar',
    'bridge-max-swapped': 'Tukar jawaban pada max',
    'bridge-missing-plank': 'Papan yang hilang',
    'bridge-plank-in-range': 'Jaga papan tetap dalam rentang',
    'clear-both-clauses': 'Hitung dan kosongkan daftar',
    'clear-both-clauses-lazy': 'Biarkan daftar tetap penuh',
    'clear-count-only': 'Hanya menjanjikan jumlahnya',
    digits: 'Membagi dua tanpa batas',
    'digits-solved': 'Batasi perulangan bagi dua',
    'find-lazy': 'Pencarian yang tak pernah mencari',
    'find-lazy-both-clauses': 'Tambahkan klausa pencarian yang hilang',
    'hello-project': 'Bangun proyek hello',
    'is-small': 'Bandingkan dengan ltb',
    'is-sorted': 'Periksa urutan terurut',
    largest: 'Temukan item terbesar',
    'least-by-hand': 'Buktikan min secara manual',
    'least-default-tactic': 'Buktikan min dengan taktik bawaan',
    'least-swapped': 'Tukar jawaban pada min',
    'pattern-any-some': 'Sebuah nama di dalam pola',
    'pattern-equation': 'Gunakan persamaan sebagai gantinya',
    'pattern-equation-other': 'Kembalikan nilai yang berbeda',
    'rattle-bank': 'Program bank',
    'rattle-cancel': 'Program pembatalan',
    'rattle-cards': 'Trait kartu',
    'rattle-cat': 'Program cat',
    'rattle-claims': 'Klaim dalam term bukti',
    'rattle-clauses': 'Klausa secara manual',
    'rattle-counter': 'Program penghitung',
    'rattle-counters': 'Penghitung dalam term bukti',
    'rattle-elements': 'Elemen dalam term bukti',
    'rattle-errors-bodies': 'Galat pada isi fungsi',
    'rattle-errors-rs-contracts': 'Galat pada kontrak dialek Rust',
    'rattle-hello': 'Program hello milik Rattle',
    'rattle-invariants': 'Invarian dalam term bukti',
    'rattle-linear': 'Tipe linear',
    'rattle-operations': 'Program operasi',
    'rattle-separate-a': 'Kompilasi terpisah',
    'rattle-slots': 'Slot secara manual',
    'rattle-stack': 'Contoh stack',
    'rattle-word-frequency': 'Frekuensi kata',
    'rust-borrowing': 'Meminjam string',
    'rust-grade': 'Mencetak nilai',
    'rust-moved-value': 'Meminjam nilai yang sudah dipindahkan',
    'rust-shapes': 'Bentuk dan Option',
    'rust-total': 'Jumlahkan tiga nominal',
    'rust-total-checked': 'Periksa setiap penjumlahan',
    'share-two-goals': 'Dua target masih terbuka',
    'share-with-nobody': 'Berbagi tanpa siapa pun',
    sift: 'Proyek sift',
    'sift-below-append': 'Tambahkan lema induksi',
    'sift-count-small': 'Hitung item yang lebih kecil',
    'sift-keeps-equal': 'Simpan item yang sama dengan batas',
    'sift-one-goal-left': 'Sisakan satu target terbuka',
    'sift-skips-positions': 'Lewati setiap posisi kedua',
    'sift-without-miss': 'Hapus klausa miss',
    'take-first': 'Ambil dari depan',
    'three-propositions': 'Tiga proposisi',
    'withdraw-below-zero': 'Tarik melebihi saldo',
  },
  summaries: {
    'accept-order': 'Fungsi dari latihan "Tepat di batas", seperti yang ditampilkan dalam pelajaran.',
    'accept-order-strict':
      'Fungsi yang sama setelah seseorang mengubah <= menjadi <. Pelajaran menyebutkan bahwa kode ini masih lolos. Berkasnya ditulis lengkap di sini karena pelajaran hanya menampilkan bentuk pertamanya.',
    'add-bonus-checked': 'Jawaban "Periksa saat berjalan" dari pelajaran yang sama.',
    'add-bonus-plain':
      'Fungsi pertama pada pelajaran "Tiga cara menjawab": tanda + biasa pada dua u8, tanpa ada hal yang menyatakan bahwa jumlahnya muat.',
    'add-bonus-requires': 'Jawaban "Minta dari pemanggil" dari pelajaran yang sama.',
    'add-bonus-wider':
      'Jawaban keempat pada pelajaran "Tiga cara menjawab", yang dijelaskan pelajaran dengan kata-kata: jumlahkan kedua u8 sebagai u16. Pelajaran menyatakan bahwa cara ini tidak bisa overflow.',
    'add-bonus-wrapping':
      'Jawaban "Ubah maknanya" dari pelajaran yang sama. Pelajaran menyebutkan tidak ada yang perlu dibuktikan, jadi crate ini tidak punya berkas bukti sama sekali.',
    'add-ten':
      'Fungsi dari pelajaran "Yang dijanjikan fungsi: ensures", berdiri sendiri dalam satu crate dengan taktik bawaan sebagai berkas buktinya.',
    'answer-program':
      'Program dari pelajaran "Panic dan perulangan tanpa akhir": satu fungsi total berkontrak dan satu main yang mencetak jawabannya. Program harus lolos bangun bersama buktinya dan mencetak 42.',
    'antt-functions':
      'Dua fungsi dari pelajaran "AnTT dari nol", di bawah satu baris yang mengimpor angka dan dua operator yang dipakainya.',
    'antt-sum':
      'Yang dijelaskan oleh catatan di akhir pelajaran "Lema dengan induksi", hanya dengan AnTT: baris impor, spesifikasi sum dari pelajaran "Spesifikasi tentang daftar", dan lema dari panduan AnTT sendiri. antt memeriksa berkas ini tanpa --allow-holes, sehingga lubang apa pun akan membuatnya gagal.',
    average: 'Jawaban dari pelajaran "Latihan: rata-rata yang benar".',
    'average-plain-body':
      'Yang dikatakan pelajaran "Latihan: rata-rata yang benar" tentang isi fungsi alaminya: (a + b) / 2 meninggalkan target bahwa a + b tidak overflow. Berkasnya ditulis lengkap di sini karena pelajaran hanya menampilkan isi fungsi yang berhasil.',
    'bridge-big-counter':
      'Halaman "Jembatan" menyatakan bahwa Rattle terus menghitung dengan benar memakai penghitung yang lebih besar, setelah membuktikan jumlahnya muat. Di sini penghitungnya berupa u64, dan fungsinya meminta fakta dari pemanggil bahwa satu lagi masih muat.',
    'bridge-full-counter':
      'Kesalahan kedua di halaman "Jembatan", yang di halamannya tidak menampilkan kode Rattle: penghitung dalam u8 bertambah satu lagi, tanpa ada yang menyatakan nilainya di bawah 255. Halaman itu menyebutkan bahwa Rattle menolaknya.',
    'bridge-max':
      'Program Rattle di halaman "Jembatan": contoh dari panduan Rattle dalam empat bagian yang ditampilkan halaman tersebut (kode, janji, makna, bukti), digabungkan sebagaimana adanya di panduan. Halaman itu menyatakan program berhasil dibuat saat kode menepati janjinya.',
    'bridge-max-swapped':
      'Kesalahan ketiga di halaman "Jembatan": kedua jawaban max ditukar sehingga kode memilih angka yang lebih kecil dan melanggar janjinya. Halaman itu menyebutkan Rattle menolaknya. Buktinya diserahkan ke taktik bawaan di sini agar kompiler menyebutkan nama target yang tetap terbuka.',
    'bridge-missing-plank':
      'Kesalahan pertama di halaman "Jembatan", yang di halamannya tidak menampilkan kode Rattle: sebuah fungsi membaca papan memakai angka yang datang dari luar, tanpa ada yang menyatakan jembatan punya papan sebanyak itu. Halaman itu menyebutkan Rattle menolak membangunnya. Pelajaran "Setiap tanda tambah adalah pertanyaan" menyebutkan bahwa targetnya dinamai mengikuti daftarnya.',
    'bridge-plank-in-range':
      'Fungsi yang sama dengan fakta yang diminta halaman tersebut: angkanya berada di dalam jembatan. Halaman itu menyatakan Rattle harus membuktikan hal ini sebelum pelintas melangkah ke papan yang ada. Klausanya sama dengan yang ada di pelajaran "Yang dibutuhkan fungsi: requires".',
    'clear-both-clauses': 'Latihan yang sama dengan klausa kedua dan isi fungsi yang benar-benar mengosongkan daftar.',
    'clear-both-clauses-lazy':
      'Kontrak dengan kedua klausa beserta isi fungsi yang membiarkan daftar tetap penuh. Sekarang proses bangun harus gagal pada klausa `emptied`. Berkasnya ditulis lengkap di sini karena tidak ada pelajaran yang menampilkan fungsi ini.',
    'clear-count-only':
      'Latihan "Temukan celahnya" dari pelajaran "Sebelum dan sesudah: now, old, dan new": kontrak yang hanya menghitung, dengan isi fungsi yang mengembalikan panjangnya dan membiarkan daftar tetap penuh. Pelajaran menyebutkan fungsi seperti itu akan lolos.',
    digits:
      'Fungsi dari latihan "Membagi dua", seperti yang ditampilkan dalam pelajaran: belum ada kontrak, ukuran, maupun invarian. Rattle menolaknya apa adanya karena satu alasan: tidak ada yang menyatakan bahwa count + 1 muat dalam u32.',
    'digits-solved':
      'Jawaban lengkap untuk latihan "Membagi dua": fungsi yang sama dengan #[total], ukuran yang diberikan pelajaran (n itu sendiri), dan invarian yang menjelaskan mengapa hitungannya muat: count + n paling besar sama dengan start. Berkas-berkasnya ditulis lengkap di sini karena pelajaran hanya meminta ukurannya dalam kata-kata.',
    'find-lazy':
      'Percobaan pertama kontrak find pada pelajaran "Kontrak lemah", dengan isi fungsi malas yang ditaruh pelajaran di bawahnya. Pelajaran berkata: "Ini lolos." Baris di atas fungsi memberi arti pada item_at, seperti contoh Rattle sendiri.',
    'find-lazy-both-clauses':
      'Kontrak asli find dengan kedua klausanya, pada isi fungsi malas dari pelajaran "Kontrak lemah". Pelajaran menyatakan bahwa klausa kedua itulah yang menghentikan isi fungsi malasnya, sehingga proses bangun harus gagal pada klausa `miss`. Berkasnya ditulis lengkap di sini.',
    'hello-project':
      'Proyek dari pelajaran "Buat proyekmu sendiri", persis kata demi kata: dua baris MODULE.bazel dengan jalur mesin ini menggantikan /home/you/rattle/rattle, salinan .bazelversion milik Rattle, hello/BUILD.bazel, dan program dari uji milik Rattle sendiri. Perintah pelajaran harus membangun dan menjalankannya, lalu program harus mencetak hello.',
    'is-small': 'Fungsi dari pelajaran yang sama yang membandingkan dengan ltb.',
    'is-sorted':
      'Fungsi dari pelajaran "Setiap tanda tambah adalah pertanyaan", yang diambil dari repositori Rattle. Pelajaran menghitung tiga pertanyaan di dalamnya dan menyatakan ketiganya mengikuti dari perulangan. Di sini ia berdiri sendiri dalam satu crate, dengan taktik bawaan dan tanpa invarian.',
    largest:
      'Fungsi dari latihan "Item terbesar", seperti yang ditampilkan dalam pelajaran: belum ada kontrak dan belum ada invarian.',
    'least-by-hand':
      'Crate `least` yang sama, dengan bukti manual dari pelajaran "Latihan: verifikasi min" sebagai keseluruhan berkas buktinya.',
    'least-default-tactic':
      'Crate `least` dari pelajaran "Tulis berkas spesifikasi pertamamu" dan "Latihan: verifikasi min": kode, spesifikasi, dan berkas Bazel seperti yang ditampilkan pelajaran, serta satu baris yang meminta taktik bawaan sebagai keseluruhan berkas buktinya.',
    'least-swapped':
      'Yang diminta pelajaran "Latihan: verifikasi min" untuk dicoba pembaca: crate `least` dengan kedua cabang min ditukar agar menghasilkan angka yang lebih besar. Proses bangun harus gagal dengan target `returns` masih terbuka. Berkas-berkasnya ditulis lengkap di sini karena isi fungsinya bukan milik pelajaran.',
    'pattern-any-some':
      'Jebakan pada pelajaran "Menyatakan hal yang benar" dan "Kontrak yang menyesatkan": sebuah nama polos di dalam pola. Kedua fungsi mengembalikan Some(3), LIMIT bernilai 10, dan kedua pelajaran menyatakan bahwa Rattle menerimanya tanpa peringatan.',
    'pattern-equation':
      'Klausa pengganti yang diberikan pelajaran "Menyatakan hal yang benar", pada fungsi yang memang mengembalikan konstanta tersebut.',
    'pattern-equation-other':
      'Klausa yang sama pada fungsi yang mengembalikan Some(3). Proses bangun harus gagal, dan itulah yang membedakan persamaan dari pola. Berkasnya ditulis lengkap di sini.',
    'rattle-bank':
      'Program tests/first_programs/bank milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan tiga kutipan dari berkas-berkasnya. Langkah pertama membangun program bersama buktinya. Langkah kedua adalah uji milik Rattle sendiri, yang menjalankan program lalu membandingkan status dan keluarannya dengan yang diharapkan repositori.',
    'rattle-cancel':
      'Program tests/programs/cancel milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan satu kutipan dari berkas-berkasnya. Langkah pertama membangun program bersama buktinya. Langkah kedua adalah uji milik Rattle sendiri, yang menjalankan program lalu membandingkan status dan keluarannya dengan yang diharapkan repositori.',
    'rattle-cards':
      'Crate tests/programs/impl_trait/cards milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan satu kutipan dari berkas-berkasnya. Proses bangun memeriksa kontrak, bukti, dan tipe crate tersebut.',
    'rattle-cat':
      'Program tests/programs/cat milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan satu kutipan dari berkas-berkasnya. Langkah pertama membangun program bersama buktinya. Langkah kedua adalah uji milik Rattle sendiri, yang menjalankan program lalu membandingkan status dan keluarannya dengan yang diharapkan repositori.',
    'rattle-claims':
      'Crate compiler/proving/proof-terms/tests/examples/claims milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan dua kutipan dari berkas-berkasnya. Proses bangun memeriksa kontrak, bukti, dan tipe crate tersebut.',
    'rattle-clauses':
      'Crate tests/programs/by_hand/clauses milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan empat kutipan dari berkas-berkasnya. Proses bangun memeriksa kontrak, bukti, dan tipe crate tersebut.',
    'rattle-counter':
      'Program tests/programs/counter milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan dua kutipan dari berkas-berkasnya. Langkah pertama membangun program bersama buktinya. Langkah kedua adalah uji milik Rattle sendiri, yang menjalankan program lalu membandingkan status dan keluarannya dengan yang diharapkan repositori.',
    'rattle-counters':
      'Crate compiler/proving/proof-terms/tests/examples/scalars/counters milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan satu kutipan dari berkas-berkasnya. Proses bangun memeriksa kontrak, bukti, dan tipe crate tersebut.',
    'rattle-elements':
      'Crate compiler/proving/proof-terms/tests/examples/elements milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan dua kutipan dari berkas-berkasnya. Proses bangun memeriksa kontrak, bukti, dan tipe crate tersebut.',
    'rattle-errors-bodies':
      'Uji milik Rattle sendiri atas galat di tests/errors/bodies.rt, sebagaimana adanya di repositori Rattle. Uji hanya lolos jika kompiler menolak berkas itu dan mencetak persis teks di tests/errors/bodies.stderr. Kursus menampilkan tiga kutipan dari teks tersebut.',
    'rattle-errors-rs-contracts':
      'Uji milik Rattle sendiri atas galat di tests/errors/dialect/rs_contracts.rs, sebagaimana adanya di repositori Rattle. Uji hanya lolos jika kompiler menolak berkas itu dan mencetak persis teks di tests/errors/dialect/rs_contracts.stderr. Kursus menampilkan satu kutipan dari teks tersebut.',
    'rattle-hello':
      'Program tests/programs/hello milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan satu kutipan dari berkas-berkasnya. Langkah pertama membangun program bersama buktinya. Langkah kedua adalah uji milik Rattle sendiri, yang menjalankan program lalu membandingkan status dan keluarannya dengan yang diharapkan repositori.',
    'rattle-invariants':
      'Crate compiler/proving/proof-terms/tests/examples/invariants milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan satu kutipan dari berkas-berkasnya. Proses bangun memeriksa kontrak, bukti, dan tipe crate tersebut.',
    'rattle-linear':
      'Program tests/programs/linear milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan tiga kutipan dari berkas-berkasnya. Langkah pertama membangun program bersama buktinya. Langkah kedua adalah uji milik Rattle sendiri, yang menjalankan program lalu membandingkan status dan keluarannya dengan yang diharapkan repositori.',
    'rattle-operations':
      'Program tests/programs/operations milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan satu kutipan dari berkas-berkasnya. Langkah pertama membangun program bersama buktinya. Langkah kedua adalah uji milik Rattle sendiri, yang menjalankan program lalu membandingkan status dan keluarannya dengan yang diharapkan repositori.',
    'rattle-separate-a':
      'Crate tests/programs/separate/a milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan empat kutipan dari berkas-berkasnya. Proses bangun memeriksa kontrak, bukti, dan tipe crate tersebut.',
    'rattle-slots':
      'Crate tests/programs/by_hand/slots milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan satu kutipan dari berkas-berkasnya. Proses bangun memeriksa kontrak, bukti, dan tipe crate tersebut.',
    'rattle-stack':
      'Crate tests/runner/stack milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan satu kutipan dari berkas-berkasnya. Proses bangun memeriksa kontrak, bukti, dan tipe crate tersebut.',
    'rattle-word-frequency':
      'Program tests/first_programs/word_frequency milik Rattle sendiri, sebagaimana adanya di repositori Rattle. Kursus menampilkan satu kutipan dari berkas-berkasnya. Langkah pertama membangun program bersama buktinya. Langkah kedua adalah uji milik Rattle sendiri, yang menjalankan program lalu membandingkan status dan keluarannya dengan yang diharapkan repositori.',
    'rust-borrowing':
      'Program yang meminjamkan string dengan & dan &mut. Keluarannya harus sama dengan panel di bawahnya.',
    'rust-grade':
      'Program pertama pada pelajaran Rust, seperti yang dikompilasi rustc. Keluarannya harus sama persis dengan panel di bawahnya.',
    'rust-moved-value':
      'Program yang memakai string setelah menyerahkannya. rustc harus menolaknya tepat karena alasan itu: galat E0382, peminjaman nilai yang sudah dipindahkan `name`.',
    'rust-shapes':
      'Program dengan struct, enum, dan Option dari pelajaran Rust. Keluarannya harus sama dengan panel di bawahnya.',
    'rust-total':
      'Program awal latihan yang menjumlahkan tiga nominal. Pelajaran tidak menampilkan keluarannya, jadi kasus ini hanya memeriksa apa yang harus dicetaknya: 250 + 1.000 + 5.',
    'rust-total-checked':
      'Solusi latihan dengan checked_add, diperiksa terpisah dari latihan. Keluarannya harus sama dengan panel di bawahnya: total yang muat, dan None untuk yang tidak muat.',
    'share-two-goals':
      'Fungsi dari latihan "Hitung targetnya". Pelajaran menyebutkan ada dua target yang tetap terbuka: pembagian membutuhkan people tidak sama dengan 0, dan jumlahnya harus muat dalam u32.',
    'share-with-nobody':
      'Kontrak dari latihan "Temukan masalahnya", pada isi fungsi yang mengembalikan 0 ketika tidak ada siapa pun untuk berbagi. Pelajaran menyebutkan bahwa kontraknya memang meminta persis seperti itu.',
    sift: 'Keseluruhan crate dari skills/rattle/SKILL.md milik Rattle, yang menjadi dasar proyek akhir kursus ini. Berkas buktinya adalah berkas yang ditampilkan pelajaran, dengan blok impor yang diminta SKILL.md untuk ditempel di tempat komentar berada.',
    'sift-below-append':
      'Crate yang sama dengan lema dari pelajaran "Lema dengan induksi" di atas taktik bawaan, serta baris dari pelajaran yang menambahkannya ke himpunan.',
    'sift-count-small':
      'Crate yang sama dengan fungsi ketiga dari latihan "Perluas crate ini", dan invarian untuk perulangannya sebagaimana dijelaskan pelajaran: hitungan sejauh ini ditambah panjang below untuk sisanya sama dengan jawaban akhir, dan hitungan ditambah jumlah item yang tersisa paling besar sama dengan panjang daftar.',
    'sift-keeps-equal':
      'Perubahan pertama dari "Sekarang rusak kodenya" pada pelajaran "Bukti, dan cara merusaknya": x < limit diubah menjadi x <= limit. Pelajaran menyatakan bahwa small kemudian punya satu target terbuka.',
    'sift-one-goal-left':
      'Crate proyek akhir tanpa jawaban untuk klausa `miss`. Pelajaran "Bukti, dan cara merusaknya" menyatakan bahwa taktik bawaan menyelesaikan semuanya kecuali satu target itu.',
    'sift-skips-positions':
      'Perubahan kedua dari "Sekarang rusak kodenya": i += 1 diubah menjadi i += 2. Pelajaran menyatakan bahwa find kemudian punya satu target terbuka, yakni tentang invariannya.',
    'sift-without-miss':
      'Perubahan ketiga dari "Sekarang rusak kodenya": find kehilangan klausa `miss` dan langsung mengembalikan None, sementara buktinya kehilangan bagian tentang find. Pelajaran menyatakan bahwa kode ini lolos.',
    'take-first':
      'Kontrak dari latihan "Ambil dari depan", pada isi fungsi yang menghapus item pertama dengan Vec::remove.',
    'three-propositions':
      'Tiga jawaban dari latihan "Terjemahkan ke AnTT", masing-masing sebagai requires dari sebuah fungsi yang memiliki apa yang disebutkannya. Ini menunjukkan bahwa Rattle membaca masing-masing sebagai pernyataan.',
    'withdraw-below-zero':
      'Kontrak dari pelajaran "Tampilan nilai Rattle dalam kontrak" yang melakukan pengurangan, dengan isi fungsi yang mengembalikan 0 saat jumlah penarikan lebih besar dari saldo. Pelajaran menyebutkan bahwa kontraknya menjanjikan 0 dalam kondisi itu.',
  },
};
