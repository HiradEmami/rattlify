// ID kes, perintah, petikan dan dapatan yang dipetik datang daripada verification/ dan kekal seperti asal.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Peneroka Bukti',
  description:
    'Cari semakan yang direkodkan oleh Rattlify dan periksa kod sumber, diagnostik pengkompil serta perintah di sebalik setiap kes.',
  open: 'Teroka bukti',
  intro: (n) =>
    `Periksa kod dan keputusan daripada ${n} semakan yang direkodkan. Sebahagian program memang dimaksudkan untuk gagal.`,
  home: 'Kembali ke Rattlify',
  theme: 'Tukar mod cerah dan gelap',
  language: 'Bahasa',
  share: 'Kongsi kes',
  shareNote: 'Pautan ini membuka kes yang dipilih tanpa carian atau penapis anda.',
  fallback: 'Pilih dan salin teks di bawah.',
  copy: 'Salin',
  copied: 'Disalin',
  close: 'Tutup',
  noScript: 'Hidupkan JavaScript untuk membuat carian, atau baca laporan pengesahan.',
  badLink: 'Pautan kes ini tidak dikenali. Kami telah membuka contoh permulaan.',
  search: 'Cari kes, kod dan mesej',
  placeholder: 'Cari kes atau kod',
  tool: 'Tapis mengikut alat',
  tools: { all: 'Semua alat', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Tapis mengikut jenis kes',
  kinds: {
    all: 'Semua kes',
    proof: 'Bukti',
    refusal: 'Penolakan',
    run: 'Larian program',
    check: 'Semakan AnTT',
    upstream: 'Repositori asal',
  },
  kind: {
    proof: 'Bukti',
    refusal: 'Penolakan dijangka',
    run: 'Larian program',
    check: 'Semakan',
    upstream: 'Repositori asal',
  },
  list: 'Pilih satu kes',
  browse: 'Semak imbas',
  count: (n) => plural('ms', n, { other: `${n} kes` }),
  reset: 'Set semula',
  none: 'Tiada kes yang sepadan',
  tryAgain: 'Cuba nama fungsi, ID pelajaran atau perkataan daripada mesej pengkompil.',
  previous: 'Kes sebelumnya',
  next: 'Kes seterusnya',
  pass: 'Kes lulus',
  fail: 'Kes gagal',
  unverified: 'Larian ini tidak mengesahkan sampel tersebut.',
  refused: 'Pengkompil menolak kod ini dengan diagnostik yang dijangka. Sebab itulah kes ini lulus.',
  refusedTest:
    'Ujian ini lulus kerana pengkompil menolak kod sumber dan menghasilkan teks ralat tepat seperti yang dijangka oleh ujian.',
  upstream: 'Rattle menyemak keseluruhan projek. Ini ialah petikan yang ditunjukkan dalam kursus.',
  source: 'Sumber',
  chooseFile: 'Pilih fail atau petikan',
  copyFile: 'Salin sumber',
  file: {
    sample: 'Sampel kursus',
    mixed: 'Sampel dalam konteks',
    context: 'Ditulis untuk kes ini',
    copy: 'Disalin daripada Rattle',
    excerpt: 'Petikan kursus',
  },
  full: 'Fail penuh',
  copyNote:
    'Pelaksana ujian menyalin fail ini daripada revisi Rattle yang ditetapkan. Kandungannya tersedia melalui pautan sumber.',
  pathNote:
    'Pelaksana ujian mengembangkan laluan dalam kurungan dakap kepada folder yang sepadan dalam klon Rattle anda.',
  steps: 'Keputusan direkodkan',
  checks: {
    AnTT: 'Semakan AnTT',
    compile: 'Kompil',
    proof: 'Bina dengan bukti',
    run: 'Jalankan program',
    refusal: 'Penolakan pengkompil',
    test: 'Ujian repositori asal',
  },
  expected: 'Dijangka',
  actual: 'Sebenar',
  outcome: { pass: 'Lulus', fail: 'Gagal' },
  diagnostics: 'Baris diagnostik yang sepadan',
  output: 'Output tepat sepadan',
  expectedOutput: 'Output dijangka',
  constraints: 'Semakan diagnostik',
  says: 'Corak yang diperlukan',
  never: 'Corak yang dikecualikan',
  repeat: 'Ulang kes ini',
  guide: 'Panduan pengkompil',
  prepare:
    'Dalam salinan Rattlify yang baharu, gunakan Node.js 22 atau lebih baharu dan jalankan <code>npm ci</code> sekali.',
  setup:
    'Ikuti panduan pengkompil untuk menyediakan Rattle dan Bazel pada x86-64 Linux. Gantikan laluan di bawah dengan folder akar klon Rattle anda yang bersih pada revisi yang direkodkan.',
  rustSetup: 'Pasang pengkompil Rust. Kes-kes ini berjalan secara berasingan daripada Rattle.',
  anttSetup:
    'Gunakan binari AnTT daripada binaan Rattle pada x86-64 Linux. Gantikan laluan di bawah dengan folder akar klon Rattle anda.',
  warning:
    'Perintah ini mengemas kini rekod pengesahan setempat. Halaman ini hanya memaparkan keputusan yang telah disimpan.',
  copyCommand: 'Salin perintah',
  provenance: 'Sumber dan butiran pengesahan',
  notes: 'Nota kes',
  definition: 'Takrif kes',
  revision: 'Revisi Rattle',
  samples: 'Sampel kursus',
  bridge: 'Lawati jambatan',
  noSample: 'Kes ini menyemak dakwaan yang dibuat dalam teks. Ia tiada sampel daripada pelajaran.',
  upstreamSource: 'Diuji dalam repositori Rattle',
  report: 'Laporan pengesahan',
  record: 'Rekod binaan',
  results: 'Fail keputusan',
  more: 'Arahan pengesahan',
  provenanceFile: 'Sumber petikan',
  replacement: (id, before, after) => `Dalam ${id}, pelaksana ujian menggantikan ${before} dengan ${after}.`,
  names: {
    'accept-order': 'Tepat pada had',
    'accept-order-strict': 'Had pesanan yang lebih ketat',
    'add-bonus-checked': 'Semak sebelum menambah',
    'add-bonus-plain': 'Menambah dua nilai u8',
    'add-bonus-requires': 'Minta pemanggil membatasi hasil tambah',
    'add-bonus-wider': 'Tambah dalam jenis yang lebih lebar',
    'add-bonus-wrapping': 'Biarkan hasil tambah berpusing semula',
    'add-ten': 'Janji untuk menambah sepuluh',
    'answer-program': 'Program yang mencetak 42',
    'antt-functions': 'Dua fungsi dalam AnTT',
    'antt-sum': 'Buktikan lema tentang jumlah',
    average: 'Purata yang selamat',
    'average-plain-body': 'Tambah sebelum membahagi',
    'bridge-big-counter': 'Pembilang jambatan yang lebih besar',
    'bridge-full-counter': 'Pembilang jambatan yang penuh',
    'bridge-max': 'Pilih nombor yang lebih besar',
    'bridge-max-swapped': 'Tukar jawapan dalam max',
    'bridge-missing-plank': 'Papan yang hilang',
    'bridge-plank-in-range': 'Pastikan papan dalam julat',
    'clear-both-clauses': 'Kira dan kosongkan senarai',
    'clear-both-clauses-lazy': 'Biarkan senarai penuh',
    'clear-count-only': 'Janjikan bilangan sahaja',
    digits: 'Membahagi dua tanpa had',
    'digits-solved': 'Batasi gelung pembahagian dua',
    'find-lazy': 'Carian yang tidak pernah mencari',
    'find-lazy-both-clauses': 'Tambah klausa carian yang tertinggal',
    'hello-project': 'Bina projek hello',
    'is-small': 'Bandingkan dengan ltb',
    'is-sorted': 'Semak susunan isihan',
    largest: 'Cari item terbesar',
    'least-by-hand': 'Buktikan min secara manual',
    'least-default-tactic': 'Buktikan min dengan taktik lalai',
    'least-swapped': 'Tukar jawapan dalam min',
    'pattern-any-some': 'Satu nama dalam corak',
    'pattern-equation': 'Gunakan persamaan sebaliknya',
    'pattern-equation-other': 'Pulangkan nilai berbeza',
    'rattle-bank': 'Program bank',
    'rattle-cancel': 'Program pembatalan',
    'rattle-cards': 'Trait kad',
    'rattle-cat': 'Program cat',
    'rattle-claims': 'Tuntutan dalam terma bukti',
    'rattle-clauses': 'Klausa secara manual',
    'rattle-counter': 'Program pembilang',
    'rattle-counters': 'Pembilang dalam terma bukti',
    'rattle-elements': 'Elemen dalam terma bukti',
    'rattle-errors-bodies': 'Ralat dalam badan fungsi',
    'rattle-errors-rs-contracts': 'Ralat dalam kontrak dialek Rust',
    'rattle-hello': 'Program hello milik Rattle',
    'rattle-invariants': 'Invarian dalam terma bukti',
    'rattle-linear': 'Jenis linear',
    'rattle-operations': 'Program operasi',
    'rattle-separate-a': 'Pengkompilan berasingan',
    'rattle-slots': 'Slot secara manual',
    'rattle-stack': 'Contoh tindanan',
    'rattle-word-frequency': 'Kekerapan perkataan',
    'rust-borrowing': 'Meminjam satu rentetan',
    'rust-grade': 'Mencetak satu gred',
    'rust-moved-value': 'Meminjam nilai yang telah dipindahkan',
    'rust-shapes': 'Bentuk dan pilihan',
    'rust-total': 'Jumlahkan tiga amaun',
    'rust-total-checked': 'Semak setiap penambahan',
    'share-two-goals': 'Dua matlamat dibiarkan terbuka',
    'share-with-nobody': 'Berkongsi dengan tiada sesiapa',
    sift: 'Projek sift',
    'sift-below-append': 'Tambah lema aruhan',
    'sift-count-small': 'Kira item yang lebih kecil',
    'sift-keeps-equal': 'Simpan item yang sama dengan had',
    'sift-one-goal-left': 'Biarkan satu matlamat terbuka',
    'sift-skips-positions': 'Langkau setiap kedudukan selang satu',
    'sift-without-miss': 'Buang klausa miss',
    'take-first': 'Ambil dari hadapan',
    'three-propositions': 'Tiga proposisi',
    'withdraw-below-zero': 'Keluarkan melebihi baki',
  },
  summaries: {
    'accept-order': 'Fungsi bagi latihan “Tepat pada had”, sebagaimana yang ditunjukkan dalam pelajaran.',
    'accept-order-strict':
      'Fungsi yang sama selepas seseorang menukar <= kepada <. Pelajaran menyatakan bahawa ia masih lulus. Fail ini ditulis sepenuhnya di sini kerana pelajaran hanya menunjukkan bentuk pertama.',
    'add-bonus-checked': 'Jawapan “Ujinya” daripada pelajaran yang sama.',
    'add-bonus-plain':
      'Fungsi pertama dalam pelajaran “Tiga cara untuk menjawab”: tanda + biasa pada dua u8, tanpa apa-apa yang menyatakan bahawa hasil tambahnya muat.',
    'add-bonus-requires': 'Jawapan “Minta daripada pemanggil” daripada pelajaran yang sama.',
    'add-bonus-wider':
      'Jawapan keempat bagi pelajaran “Tiga cara untuk menjawab”, yang diterangkan dengan kata-kata dalam pelajaran: tambahkan kedua-dua u8 sebagai u16. Pelajaran menyatakan bahawa ini tidak boleh melimpah.',
    'add-bonus-wrapping':
      'Jawapan “Tukar maksudnya” daripada pelajaran yang sama. Pelajaran menyatakan bahawa tiada apa yang perlu dibuktikan, jadi crate ini langsung tidak mempunyai fail bukti.',
    'add-ten':
      'Fungsi dalam pelajaran “Apa yang fungsi janjikan: ensures”, bersendirian di dalam sebuah crate, dengan taktik lalai sebagai fail buktinya.',
    'answer-program':
      'Program dalam pelajaran “Panik dan gelung tanpa henti”: satu fungsi total dengan kontrak, dan fungsi main yang mencetak jawapannya. Ia mesti dibina bersama buktinya dan mencetak 42.',
    'antt-functions':
      'Dua fungsi dalam pelajaran “AnTT dari sifar”, di bawah satu baris yang mengimport nombor serta dua pengendali yang digunakan.',
    'antt-sum':
      'Apa yang diterangkan oleh nota di penghujung pelajaran “Lema melalui aruhan”, dengan AnTT semata-mata: baris import, spesifikasi sum daripada pelajaran “Spesifikasi tentang senarai”, dan lema daripada panduan AnTT sendiri. antt menyemak fail ini tanpa --allow-holes, jadi sebarang lubang akan menggagalkannya.',
    average: 'Jawapan bagi pelajaran “Latihan: purata yang betul”.',
    'average-plain-body':
      'Apa yang dinyatakan oleh pelajaran “Latihan: purata yang betul” tentang badan semula jadinya: (a + b) / 2 meninggalkan matlamat bahawa a + b tidak melimpah. Fail ini ditulis sepenuhnya di sini kerana pelajaran hanya menunjukkan badan yang berjaya.',
    'bridge-big-counter':
      'Halaman “Lima bahasa, satu jambatan” menyatakan bahawa Rattle terus mengira dengan betul menggunakan pembilang yang lebih besar, selepas membuktikan hasilnya muat. Di sini pembilangnya ialah u64, dan fungsi meminta pemanggilnya memberikan fakta bahawa pertambahan satu lagi muat.',
    'bridge-full-counter':
      'Kesilapan kedua pada halaman “Lima bahasa, satu jambatan”, yang tidak memaparkan kod Rattle di halaman tersebut: pembilang dalam u8 ditambah satu, dan tiada apa yang menyatakan ia di bawah 255. Halaman itu menyatakan bahawa Rattle menolaknya.',
    'bridge-max':
      'Program Rattle pada halaman “Lima bahasa, satu jambatan”: contoh daripada panduan Rattle, dalam empat bahagian yang dipaparkan halaman itu (kod, janji, maksud, bukti), disusun bersama seperti dalam panduannya. Halaman itu menyatakan bahawa program dibina apabila kod menepati janjinya.',
    'bridge-max-swapped':
      'Kesilapan ketiga pada halaman “Lima bahasa, satu jambatan”: kedua-dua jawapan max ditukar tempat, jadi kod memilih nombor yang lebih kecil dan melanggar janjinya. Halaman itu menyatakan bahawa Rattle menolaknya. Buktinya diserahkan kepada taktik lalai di sini supaya pengkompil menamakan matlamat yang kekal terbuka.',
    'bridge-missing-plank':
      'Kesilapan pertama pada halaman “Lima bahasa, satu jambatan”, yang tidak memaparkan kod Rattle di halaman tersebut: satu fungsi membaca papan dengan nombor yang datang dari luar, dan tiada apa yang menyatakan jambatan mempunyai sebanyak itu papan. Halaman itu menyatakan bahawa Rattle tidak akan membinanya. Pelajaran “Setiap tambah ialah satu soalan” menyatakan bahawa matlamat itu dinamakan sempena senarai tersebut.',
    'bridge-plank-in-range':
      'Fungsi yang sama dengan fakta yang diminta halaman itu: nombor tersebut berada di dalam julat jambatan. Halaman itu menyatakan bahawa Rattle mesti membuktikan perkara ini sebelum pejalan melangkah ke papan yang wujud. Klausanya ialah klausa daripada pelajaran “Apa yang fungsi perlukan: requires”.',
    'clear-both-clauses':
      'Latihan yang sama dengan klausa kedua, dan badan fungsi yang benar-benar mengosongkan senarai.',
    'clear-both-clauses-lazy':
      'Kontrak dengan kedua-dua klausa dan badan fungsi yang membiarkan senarai penuh. Kini binaan mesti gagal, pada klausa `emptied`. Fail ini ditulis sepenuhnya di sini kerana tiada pelajaran yang menunjukkan fungsi ini.',
    'clear-count-only':
      'Latihan “Cari jurangnya” dalam pelajaran “Sebelum dan selepas: now, old dan new”: kontrak yang hanya mengira bilangan, dengan badan fungsi yang memulangkan panjang dan membiarkan senarai penuh. Pelajaran menyatakan bahawa fungsi sedemikian akan lulus.',
    digits:
      'Fungsi bagi latihan “Pembahagian dua”, sebagaimana yang ditunjukkan dalam pelajaran: belum ada kontrak, ukuran atau invarian. Rattle menolaknya dalam keadaan ini atas satu sebab: tiada apa yang menyatakan bahawa count + 1 muat dalam u32.',
    'digits-solved':
      'Jawapan penuh bagi latihan “Pembahagian dua”: fungsi yang sama dengan #[total], ukuran yang diberikan dalam pelajaran (n itu sendiri), dan invarian yang menjelaskan mengapa bilangan itu muat: count + n adalah selebih-lebihnya start. Fail-fail ini ditulis sepenuhnya di sini kerana pelajaran hanya meminta ukuran dalam bentuk kata-kata.',
    'find-lazy':
      'Cubaan pertama menulis kontrak bagi find dalam pelajaran “Kontrak lemah”, bersama badan malas yang diletakkan di bawahnya. Pelajaran menyatakan: “Ini lulus.” Baris di atas fungsi memberi maksud kepada item_at, seperti contoh Rattle sendiri.',
    'find-lazy-both-clauses':
      'Kontrak sebenar bagi find, dengan kedua-dua klausa, pada badan malas daripada pelajaran “Kontrak lemah”. Pelajaran menyatakan bahawa klausa kedualah yang menghentikan badan malas itu, maka binaan mesti gagal pada klausa `miss`. Fail ini ditulis sepenuhnya di sini.',
    'hello-project':
      'Projek daripada pelajaran “Buat projek anda sendiri”, tepat huruf demi huruf: dua baris MODULE.bazel dengan laluan mesin ini menggantikan /home/you/rattle/rattle, salinan .bazelversion milik Rattle, hello/BUILD.bazel dan program daripada ujian Rattle sendiri. Perintah dalam pelajaran mesti membina dan menjalankannya, dan program mesti mencetak hello.',
    'is-small': 'Fungsi daripada pelajaran yang sama yang membuat perbandingan dengan ltb.',
    'is-sorted':
      'Fungsi daripada pelajaran “Setiap tambah ialah satu soalan”, yang diambil daripada repositori Rattle. Pelajaran mengira tiga soalan di dalamnya dan menyatakan bahawa ketiga-tiganya terhasil daripada gelung. Di sini ia berdiri sendiri dalam satu crate, dengan taktik lalai dan tanpa invarian.',
    largest:
      'Fungsi bagi latihan “Item terbesar”, sebagaimana yang ditunjukkan dalam pelajaran: belum ada kontrak dan belum ada invarian.',
    'least-by-hand':
      'Crate `least` yang sama, dengan bukti manual daripada pelajaran “Latihan: sahkan min” sebagai keseluruhan fail bukti.',
    'least-default-tactic':
      'Crate `least` daripada pelajaran “Tulis fail spesifikasi pertama anda” dan “Latihan: sahkan min”: kod, spesifikasi dan fail Bazel seperti yang ditunjukkan dalam pelajaran, serta satu baris yang meminta taktik lalai sebagai keseluruhan fail bukti.',
    'least-swapped':
      'Apa yang disuruh cuba kepada pembaca dalam pelajaran “Latihan: sahkan min”: crate `least` dengan dua cabang min ditukar tempat, supaya ia memberi nombor yang lebih besar. Binaan mesti gagal, dengan matlamat `returns` kekal terbuka. Fail-fail ini ditulis sepenuhnya di sini kerana badannya berbeza daripada pelajaran.',
    'pattern-any-some':
      'Perangkap daripada pelajaran “Menyatakan perkara yang benar” dan “Kontrak yang mengelirukan”: satu nama biasa di dalam corak. Kedua-dua fungsi memulangkan Some(3), LIMIT ialah 10, dan pelajaran menyatakan bahawa Rattle menerimanya tanpa amaran.',
    'pattern-equation':
      'Klausa yang diberikan pelajaran “Menyatakan perkara yang benar” sebagai gantinya, pada fungsi yang benar-benar memulangkan pemalar tersebut.',
    'pattern-equation-other':
      'Klausa yang sama pada fungsi yang memulangkan Some(3). Binaan mesti gagal, dan itulah yang membezakan persamaan daripada corak. Fail ini ditulis sepenuhnya di sini.',
    'rattle-bank':
      'Program tests/first_programs/bank milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan tiga petikan daripada fail-failnya. Langkah pertama membina program bersama bukti-buktinya. Langkah kedua ialah ujian Rattle sendiri terhadapnya, yang menjalankan program dan membandingkan status serta outputnya dengan apa yang dijangka oleh repositori.',
    'rattle-cancel':
      'Program tests/programs/cancel milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan satu petikan daripada fail-failnya. Langkah pertama membina program bersama bukti-buktinya. Langkah kedua ialah ujian Rattle sendiri terhadapnya, yang menjalankan program dan membandingkan status serta outputnya dengan apa yang dijangka oleh repositori.',
    'rattle-cards':
      'Crate tests/programs/impl_trait/cards milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan satu petikan daripada fail-failnya. Binaan menyemak kontrak, bukti dan penaipan crate ini.',
    'rattle-cat':
      'Program tests/programs/cat milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan satu petikan daripada fail-failnya. Langkah pertama membina program bersama bukti-buktinya. Langkah kedua ialah ujian Rattle sendiri terhadapnya, yang menjalankan program dan membandingkan status serta outputnya dengan apa yang dijangka oleh repositori.',
    'rattle-claims':
      'Crate compiler/proving/proof-terms/tests/examples/claims milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan dua petikan daripada fail-failnya. Binaan menyemak kontrak, bukti dan penaipan crate ini.',
    'rattle-clauses':
      'Crate tests/programs/by_hand/clauses milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan empat petikan daripada fail-failnya. Binaan menyemak kontrak, bukti dan penaipan crate ini.',
    'rattle-counter':
      'Program tests/programs/counter milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan dua petikan daripada fail-failnya. Langkah pertama membina program bersama bukti-buktinya. Langkah kedua ialah ujian Rattle sendiri terhadapnya, yang menjalankan program dan membandingkan status serta outputnya dengan apa yang dijangka oleh repositori.',
    'rattle-counters':
      'Crate compiler/proving/proof-terms/tests/examples/scalars/counters milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan satu petikan daripada fail-failnya. Binaan menyemak kontrak, bukti dan penaipan crate ini.',
    'rattle-elements':
      'Crate compiler/proving/proof-terms/tests/examples/elements milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan dua petikan daripada fail-failnya. Binaan menyemak kontrak, bukti dan penaipan crate ini.',
    'rattle-errors-bodies':
      'Ujian Rattle sendiri bagi ralat dalam tests/errors/bodies.rt, sebagaimana keadaannya dalam repositori Rattle. Ujian lulus hanya jika pengkompil menolak fail tersebut dan mencetak teks yang tepat sama dengan tests/errors/bodies.stderr. Kursus ini menunjukkan tiga petikan daripada teks tersebut.',
    'rattle-errors-rs-contracts':
      'Ujian Rattle sendiri bagi ralat dalam tests/errors/dialect/rs_contracts.rs, sebagaimana keadaannya dalam repositori Rattle. Ujian lulus hanya jika pengkompil menolak fail tersebut dan mencetak teks yang tepat sama dengan tests/errors/dialect/rs_contracts.stderr. Kursus ini menunjukkan satu petikan daripada teks tersebut.',
    'rattle-hello':
      'Program tests/programs/hello milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan satu petikan daripada fail-failnya. Langkah pertama membina program bersama bukti-buktinya. Langkah kedua ialah ujian Rattle sendiri terhadapnya, yang menjalankan program dan membandingkan status serta outputnya dengan apa yang dijangka oleh repositori.',
    'rattle-invariants':
      'Crate compiler/proving/proof-terms/tests/examples/invariants milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan satu petikan daripada fail-failnya. Binaan menyemak kontrak, bukti dan penaipan crate ini.',
    'rattle-linear':
      'Program tests/programs/linear milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan tiga petikan daripada fail-failnya. Langkah pertama membina program bersama bukti-buktinya. Langkah kedua ialah ujian Rattle sendiri terhadapnya, yang menjalankan program dan membandingkan status serta outputnya dengan apa yang dijangka oleh repositori.',
    'rattle-operations':
      'Program tests/programs/operations milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan satu petikan daripada fail-failnya. Langkah pertama membina program bersama bukti-buktinya. Langkah kedua ialah ujian Rattle sendiri terhadapnya, yang menjalankan program dan membandingkan status serta outputnya dengan apa yang dijangka oleh repositori.',
    'rattle-separate-a':
      'Crate tests/programs/separate/a milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan empat petikan daripada fail-failnya. Binaan menyemak kontrak, bukti dan penaipan crate ini.',
    'rattle-slots':
      'Crate tests/programs/by_hand/slots milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan satu petikan daripada fail-failnya. Binaan menyemak kontrak, bukti dan penaipan crate ini.',
    'rattle-stack':
      'Crate tests/runner/stack milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan satu petikan daripada fail-failnya. Binaan menyemak kontrak, bukti dan penaipan crate ini.',
    'rattle-word-frequency':
      'Program tests/first_programs/word_frequency milik Rattle sendiri, sebagaimana keadaannya dalam repositori Rattle. Kursus ini menunjukkan satu petikan daripada fail-failnya. Langkah pertama membina program bersama bukti-buktinya. Langkah kedua ialah ujian Rattle sendiri terhadapnya, yang menjalankan program dan membandingkan status serta outputnya dengan apa yang dijangka oleh repositori.',
    'rust-borrowing':
      'Program yang meminjamkan rentetan dengan & dan &mut. Outputnya mesti sepadan dengan panel di bawahnya.',
    'rust-grade':
      'Program pertama daripada pelajaran tentang Rust, sebagaimana dikompil oleh rustc. Outputnya mesti tepat huruf demi huruf seperti panel di bawahnya.',
    'rust-moved-value':
      'Program yang menggunakan rentetan selepas melepaskan pemilikannya. rustc mesti menolaknya atas sebab itu: ralat E0382, peminjaman nilai yang telah dipindahkan `name`.',
    'rust-shapes':
      'Program dengan struct, enum dan Option daripada pelajaran tentang Rust. Outputnya mesti sepadan dengan panel di bawahnya.',
    'rust-total':
      'Program permulaan bagi latihan itu, yang menjumlahkan tiga amaun. Pelajaran tidak menunjukkan output baginya, jadi kes ini hanya menyatakan apa yang mesti dicetak: 250 + 1,000 + 5.',
    'rust-total-checked':
      'Penyelesaian latihan dengan checked_add, disemak secara berasingan daripada latihan tersebut. Outputnya mesti sepadan dengan panel di bawahnya: jumlah yang muat, dan None bagi jumlah yang tidak muat.',
    'share-two-goals':
      'Fungsi bagi latihan “Kira matlamatnya”. Pelajaran menyatakan bahawa dua matlamat kekal terbuka: pembahagian memerlukan people bukan 0, dan hasil tambahnya mesti muat dalam u32.',
    'share-with-nobody':
      'Kontrak bagi latihan “Kesan masalahnya”, pada badan fungsi yang memberi 0 apabila tiada sesiapa untuk berkongsi. Pelajaran menyatakan bahawa kontrak memang meminta tepat perkara itu.',
    sift: 'Keseluruhan crate daripada skills/rattle/SKILL.md milik Rattle, yang menjadi asas projek akhir kursus ini. Fail buktinya ialah fail yang ditunjukkan dalam pelajaran, dengan blok import yang disuruh tampal oleh SKILL.md pada tempat ulasan berada.',
    'sift-below-append':
      'Crate yang sama dengan lema daripada pelajaran “Lema melalui aruhan” di atas taktik lalai, serta baris pelajaran yang menambahkannya ke dalam set.',
    'sift-count-small':
      'Crate yang sama dengan fungsi ketiga bagi latihan “Kembangkan crate ini”, dan invarian untuk gelungnya seperti yang diterangkan dalam pelajaran: bilangan setakat ini ditambah panjang below bagi baki item ialah jawapan akhir, dan bilangan itu ditambah bilangan item berbaki adalah selebih-lebihnya panjang senarai.',
    'sift-keeps-equal':
      'Perubahan pertama dalam “Kini rosakkannya” bagi pelajaran “Bukti, dan cara merosakkannya”: x < limit menjadi x <= limit. Pelajaran menyatakan bahawa small kemudian mempunyai satu matlamat terbuka.',
    'sift-one-goal-left':
      'Crate projek akhir tanpa jawapan bagi klausa `miss`. Pelajaran “Bukti, dan cara merosakkannya” menyatakan bahawa taktik lalai menyelesaikan segala-galanya kecuali satu matlamat itu.',
    'sift-skips-positions':
      'Perubahan kedua dalam “Kini rosakkannya”: i += 1 menjadi i += 2. Pelajaran menyatakan bahawa find kemudian mempunyai satu matlamat terbuka, iaitu matlamat tentang invarian.',
    'sift-without-miss':
      'Perubahan ketiga dalam “Kini rosakkannya”: find kehilangan klausa `miss` dan terus memulangkan None, manakala bukti kehilangan bahagian tentang find. Pelajaran menyatakan bahawa ia lulus.',
    'take-first':
      'Kontrak bagi latihan “Ambil dari hadapan”, pada badan fungsi yang membuang item pertama dengan Vec::remove.',
    'three-propositions':
      'Tiga jawapan bagi latihan “Terjemahkan ke AnTT”, setiap satunya sebagai requires bagi fungsi yang mempunyai pemboleh ubah yang dinamakannya. Ini menunjukkan Rattle membaca setiap satunya sebagai satu pernyataan.',
    'withdraw-below-zero':
      'Kontrak daripada pelajaran “Rupa nilai Rattle dalam kontrak” yang melakukan penolakan, dengan badan fungsi yang memberi 0 apabila amaun lebih besar daripada baki. Pelajaran menyatakan bahawa kontrak menjanjikan 0 ketika itu.',
  },
};
