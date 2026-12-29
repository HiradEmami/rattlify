export default {
  title: 'Detektif Rattle',
  description:
    'Tiga teori sepadan dengan tempat kejadian. Jalankan ujian untuk membuktikan pepijat mana punca kegagalan.',
  play: 'Siasat',
  cases: 'Fail kes',
  input: 'Input',
  expected: 'Dijangka',
  observed: 'Diperhati',
  choose: 'Pilih ujian',
  run: 'Jalankan ujian',
  theories: 'Teori anda',
  forecast: 'Ramalan untuk',
  submit: 'Tutup kes',
  next: 'Kes seterusnya',
  script: {
    tests: 'Ujian',
    misses: 'Petunjuk palsu',
    logged: 'Sudah diuji',
    open: 'Lebih daripada satu teori masih sepadan. Uji input yang memberi ramalan berbeza.',
    conflict: 'Ujian ini menolak teori anda.',
    predicted: 'Diramal',
    solvedTitle: 'Kes ditutup!',
    finished: 'Keenam-enam kes selesai!',
    unknown: 'Kes tidak dikenali. Ini kes pertama.',
    files: {
      bell: {
        name: 'Loceng yang bisu',
        story:
          'Loceng kereta api patut berbunyi bagi 4 penumpang atau lebih. Ia kekal senyap. Bunyi ialah 1 dan senyap ialah 0.',
        theories: [
          'Ia menunggu sekurang-kurangnya 6 penumpang.',
          'Ia memerlukan lebih daripada 4 penumpang.',
          'Ia hanya berbunyi bagi tepat 5 penumpang.',
        ],
        hint: 'Cuba 5 penumpang, kemudian kumpulan yang lebih besar.',
        fix: 'Loceng tertinggal nilai sempadan. Sertakan 4 dalam semakan.',
      },
      gold: {
        name: 'Ketulan emas hilang',
        story:
          'Penimbang patut melaporkan ketulan paling berat antara tiga ketulan emas. Ia melaporkan yang lebih ringan.',
        theories: [
          'Ia hanya membandingkan dua yang pertama.',
          'Ia sentiasa mengambil yang pertama.',
          'Ia sentiasa mengambil yang kedua.',
        ],
        hint: 'Jadikan ketulan pertama lebih berat dahulu, kemudian yang kedua.',
        fix: 'Ketulan ketiga tidak pernah dibandingkan. Bandingkannya dengan yang lebih berat antara dua yang pertama.',
      },
      fare: {
        name: 'Kurang satu syiling',
        story: 'Purata dua tambang perlu dibundarkan ke bawah kepada bilangan syiling yang bulat. Satu syiling hilang.',
        theories: [
          'Ia membundarkan purata ke bawah kepada nombor genap.',
          'Jika sekurang-kurangnya satu tambang ialah nombor ganjil, ia membundarkan purata ke bawah lalu menolak satu syiling.',
          'Ia membahagikan setiap tambang dengan dua secara berasingan dan membuang bahagian perpuluhan kedua-dua hasilnya.',
        ],
        hint: 'Bandingkan dua tambang ganjil dengan pasangan yang hanya ada satu tambang ganjil.',
        fix: 'Dua separuh yang dibuang menjadi satu syiling penuh. Simpan bakinya hingga ke akhir.',
      },
      flood: {
        name: 'Penggera banjir',
        story: 'Penggera sepatutnya mengira bacaan yang melebihi 5 sahaja. Kiraannya terlalu tinggi.',
        theories: [
          'Ia mengira setiap bacaan.',
          'Ia mula mengira dari 1.',
          'Ia juga mengira bacaan yang sama dengan 5.',
        ],
        hint: 'Cuba dua bacaan bernilai 5. Kemudian masukkan satu bacaan bawah 5.',
        fix: 'Bacaan 5 termasuk dalam kiraan. Hanya bacaan yang lebih besar layak dikira.',
      },
      seat: {
        name: 'Tiket 7',
        story:
          'Pemeriksa perlukan slot pertama yang mengandungi tiket 7. Slot bermula dari 0. Pengimbas menghantarnya terlalu jauh.',
        theories: [
          'Ia melaporkan padanan terakhir.',
          'Ia mengira slot dari 1.',
          'Ia sentiasa melaporkan slot terakhir.',
        ],
        hint: 'Cari dua tiket 7 diikuti oleh tiket yang berbeza.',
        fix: 'Padanan kemudian menindih yang pertama. Berhenti sebaik sahaja 7 pertama ditemui.',
      },
      swap: {
        name: 'Beg pelana kembar',
        story: 'Dua beg pelana patut bertukar muatan. Kedua-duanya berakhir dengan berat yang sama.',
        theories: [
          'Kedua-duanya mendapat muatan lebih berat.',
          'Kedua-duanya mendapat muatan asal beg kedua.',
          'Kedua-duanya sentiasa mendapat 7.',
        ],
        hint: 'Cuba beg pertama lebih berat. Kemudian cuba beg kedua yang beratnya kurang daripada 7.',
        fix: 'Muatan pertama telah ditindih. Simpan kedua-dua nilai asal sebelum menukarnya.',
      },
    },
  },
};
