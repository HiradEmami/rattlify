export default {
  title: 'Rattle derleyicisi',
  open: 'Kendin derle',
  language: 'Dil',
  home: 'Rattlify’a dön',
  theme: 'Açık veya koyu kip arasında geçiş yap',
  description:
    'Rattlify’ın Anthropic’in Rattle derleyicisini kaynaktan nasıl derlediğini gör, derlemeyi Linux’ta tekrarla ve kendi minik derleyicini yap.',
  intro: 'Derleyici Rattle ile yazılmış. Peki onu ilk kim derledi?',
  subtitle:
    'Kursu denetlemek için Anthropic’in derleyicisini kaynaktan derledik. İlk araçlardan birbirinin aynısı iki yürütülebilir dosyaya kadar derlemeyi takip et.',
  download: 'Linux derlememizi indir',
  build: 'Kaynaktan derle',
  try: 'Minik bir derleyici yap',
  trail: 'Kendini nasıl derler',
  stage: 'Aşama',
  stages: [
    [
      'Rust ile başla',
      'Cargo, program da çalıştırabilen bir kanıt yardımcısı olan AnTT’yi derler. Bu bize bir Rattle yürütülebilir dosyası olmadan başlama yolu verir.',
    ],
    [
      'İlk derleyici',
      'AnTT, AnTT içinde yazılmış küçük bir derleyiciyi çalıştırır. Bu derleyici, Rattle’ın kendi derleyici kaynağını kanıtlayıcı olmadan yavaş bir yürütülebilir dosyaya çevirir.',
    ],
    [
      'Tam derleyici',
      'İlk yürütülebilir dosya o kaynağı yeniden derler. Bu kez sonuç kanıtlayıcıyı da içerir. Rattle artık kendini derlemektedir.',
    ],
    [
      'Hız kazan',
      'Tam derleyici daha hızlı bir geliştirme derlemesi üretir. Bu sürüm bir sonraki adımdaki ağır optimizasyonların altından kalkabilir.',
    ],
    [
      'Optimizasyonu aç',
      'Geliştirme derleyicisi aynı kaynağı O3 optimizasyonlarıyla derler. Son karşılaştırma için bu baytları sakla.',
    ],
    [
      'Her baytı karşılaştır',
      'Optimize edilmiş derleyici o derlemeyi tekrarlar. Bizim çalıştırmamızda 4. ve 5. aşamalar birebir aynı baytları üretti.',
    ],
  ],
  record: 'Derleme kaydımız',
  jobs: 'Dört iş parçacıklı GitHub çalıştırıcımız tek bir görevde bitiremedi. Paralel işi sınırladık ve tamamlanan adımları üç görev boyunca kaydettik. Derleme yaklaşık 6 saat 25 dakika sürdü.',
  caution:
    'Her iki kopya da tek bir çalıştırmadan çıktı. Başka bir makine farklı baytlar üretebilir. Bu denetim tek başına derleyicinin doğru olduğunu kanıtlamaz.',
  sources: ['Derleme günlüğü', 'İş akışı notları', 'Önyükleme aşamaları', 'Güven varsayımları'],
  system: 'Nelere ihtiyacın olacak',
  needs:
    'AVX2 destekli x86-64 Linux kullan. Kaynaktan derleme için 32 GiB RAM ve 12 çekirdekte 4–6 saat ayır. İnternet erişimin ve araç zinciri ile derleme dosyaları için yeterli alanın olsun.',
  tools:
    'Git, GCC, rustup, Bash 4.4 veya daha yenisini ve GNU coreutils 8.31 veya daha yenisini kur. Örnek için Bazelisk’i bazel olarak kur. Depo Bazel sürümünü sabitler.',
  warning:
    'Rattle bir araştırma önizlemesidir. Güvenilir örneklerle yalıtılmış bir ortamda çalış. Onu gerçek ürünlerden ve güvenilmeyen koddan uzak tut.',
  upstream: 'Ana depo derleme yönergeleri',
  install: 'Bazelisk’i indir',
  commands: [
    [
      'Tam kaynağı indir',
      'Temiz bir klasörde başla. Kardeş antt ve x86-model klasörlerinin yerli yerinde kalması için deponun tamamını klonla. Üç bloğun hepsini aynı Bash oturumunda çalıştır.',
    ],
    [
      'Önyüklemeyi çalıştır',
      'Alt kabuk, AnTT’nin Rust araç zinciri için hedefi kurar. Derleme bir saat boyunca sessiz kalabilir. Başarıyla bitmesini bekle. Derleyicin build/rattle içinde olacak.',
    ],
    [
      'Bir programı kanıtla ve çalıştır',
      'rattle alt klasöründe kal. Bazel ilk çalıştırmada mantığı ve standart kütüphaneyi denetler. cat programı sana hello çıktısını geri yazdırmalıdır.',
    ],
  ],
  copy: 'Komutları kopyala',
  copied: 'Kopyalandı',
  manual: 'Komutlar seçildi. Cihazının Kopyala eylemini kullan.',
  tiny: 'Minik bir derleyici yap',
  demo: 'Yalnızca tek basamaklı sayılar, toplama ve çarpmadan oluşan bir dili dene. Bu eğitim modeli burada, tarayıcında çalışır. Gerçek Rattle derleyicisi Linux’ta çalışır.',
  expression: 'İfade',
  run: 'Derle',
  compare: 'Başkasını dene',
  invalid: 'Bir rakam ile bir işleci sırayla yaz. + veya * kullan; toplamda en fazla 12 rakam olsun.',
  explain: [
    ['Kaynağı oku', 'Onu rakamlara ve işleçlere ayır. Boşlukları yok say.'],
    ['Terimleri grupla', 'Toplamadan önce çarp. Parantezler hangi işlemlerin bir arada olduğunu gösterir.'],
    ['Komutları üret', 'Her girdi çiftini işlecinden önce yaz. PUSH bir sayıyı yığına koyar.'],
    [
      'Komutları çalıştır',
      'ADD veya MUL son iki sayıyı alır ve toplamlarını ya da çarpımlarını geri koyar. Son kalan sayı cevaptır.',
    ],
  ],
  result: 'Sonuç',
  extend:
    'İşleçlerin sırasını değiştirmeyi dene. Hangi komut yer değiştiriyor? Kendi sürümünü yapmak için önce sayıları ve işleçleri ayrı kartlara yaz, sonra onları çalışma sırasına göre diz.',
  next: 'Rattle’da gerçek bir ifade derleyicisi gör',
  evidence: 'Kanıtları incele',
  browse: (n) =>
    `Araçların reddetmesi gereken örnekler de dâhil olmak üzere kurstan ${n} kayıtlı vakayı keşfet. Girdileri, beklenen sonucu ve gerçekte ne olduğunu görmek için bir vaka aç.`,
  explore: 'Kanıt Gezgini’ni aç',
  report: 'Raporu oku',
};
