export default {
  title: 'Detektif Rattle',
  description: 'Tiga teori cocok dengan TKP. Jalankan uji coba untuk membuktikan bug mana yang menyebabkan kegagalan.',
  play: 'Selidiki',
  cases: 'Berkas kasus',
  input: 'Masukan',
  expected: 'Diharapkan',
  observed: 'Teramati',
  choose: 'Pilih uji coba',
  run: 'Jalankan uji',
  theories: 'Teorimu',
  forecast: 'Prediksi untuk',
  submit: 'Tutup kasus',
  next: 'Kasus berikut',
  script: {
    tests: 'Uji coba',
    misses: 'Jejak palsu',
    logged: 'Sudah diuji',
    open: 'Lebih dari satu teori masih cocok. Uji masukan yang membuat prediksi mereka berbeda.',
    conflict: 'Uji ini menyingkirkan teorimu.',
    predicted: 'Diprediksi',
    solvedTitle: 'Kasus ditutup!',
    finished: 'Keenam kasus terpecahkan!',
    unknown: 'Kasus tidak dikenal. Ini kasus pertama.',
    files: {
      bell: {
        name: 'Bel yang bisu',
        story:
          'Bel kereta harus berbunyi untuk 4 penumpang atau lebih. Bel tetap diam. Bunyi bernilai 1 dan diam bernilai 0.',
        theories: [
          'Ia menunggu setidaknya 6 penumpang.',
          'Ia butuh lebih dari 4 penumpang.',
          'Ia hanya berbunyi untuk tepat 5 penumpang.',
        ],
        hint: 'Coba 5 penumpang, lalu kelompok yang lebih besar.',
        fix: 'Bel melewatkan nilai batasnya. Sertakan 4 dalam pemeriksaan.',
      },
      gold: {
        name: 'Bongkahan emas hilang',
        story:
          'Timbangan harus melaporkan yang terberat dari tiga bongkahan emas. Ia malah melaporkan yang lebih ringan.',
        theories: [
          'Ia hanya membandingkan dua yang pertama.',
          'Ia selalu mengambil yang pertama.',
          'Ia selalu mengambil yang kedua.',
        ],
        hint: 'Buat bongkahan pertama lebih berat, lalu yang kedua.',
        fix: 'Bongkahan ketiga tidak pernah dibandingkan. Bandingkan dengan yang terberat dari dua yang pertama.',
      },
      fare: {
        name: 'Kurang satu koin',
        story: 'Rata-rata dua ongkos harus dibulatkan ke bawah menjadi jumlah koin bulat. Satu koin hilang.',
        theories: [
          'Ia membulatkan rata-rata ke bawah ke bilangan genap.',
          'Ia mengurangi satu koin dari rata-rata yang dibulatkan ke bawah jika setidaknya satu ongkos bernilai ganjil.',
          'Ia membagi dua tiap ongkos secara terpisah dan membuang kedua pecahannya.',
        ],
        hint: 'Bandingkan dua ongkos ganjil dengan pasangan yang hanya punya satu ongkos ganjil.',
        fix: 'Dua setengah koin yang dibuang membentuk satu koin utuh. Simpan sisanya sampai akhir.',
      },
      flood: {
        name: 'Alarm banjir',
        story: 'Alarm seharusnya hanya menghitung nilai yang lebih besar dari 5. Hasil hitungannya terlalu tinggi.',
        theories: [
          'Ia menghitung semua pembacaan.',
          'Ia mulai menghitung dari 1.',
          'Ia juga menghitung pembacaan sama dengan 5.',
        ],
        hint: 'Coba dua pembacaan bernilai 5. Lalu sertakan pembacaan di bawah 5.',
        fix: 'Pembacaan 5 ikut terhitung. Hanya nilai yang lebih besar yang dihitung.',
      },
      seat: {
        name: 'Tiket 7',
        story:
          'Pemeriksa butuh slot pertama yang berisi tiket 7. Slot dimulai dari 0. Pemindai mengirimnya terlalu jauh.',
        theories: [
          'Ia melaporkan kecocokan terakhir.',
          'Ia menghitung slot mulai dari 1.',
          'Ia selalu melaporkan slot terakhir.',
        ],
        hint: 'Cari dua tiket 7 diikuti oleh tiket yang berbeda.',
        fix: 'Kecocokan berikutnya menimpa yang pertama. Berhenti segera setelah 7 pertama ditemukan.',
      },
      swap: {
        name: 'Tas pelana kembar',
        story: 'Dua tas pelana seharusnya saling menukar muatan. Keduanya berakhir dengan berat yang sama.',
        theories: [
          'Keduanya mendapat muatan yang lebih berat.',
          'Keduanya mendapat muatan asli tas kedua.',
          'Keduanya selalu mendapat 7.',
        ],
        hint: 'Coba tas pertama yang lebih berat. Lalu coba tas kedua yang beratnya kurang dari 7.',
        fix: 'Muatan pertama tertimpa. Simpan kedua nilai asli sebelum menukarnya.',
      },
    },
  },
};
