// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Yazılım Hataları Müzesi',
  description: 'Yaşanmış dört arızayı incele. Girdiyi değiştir, bir sözü boz ve düzeltmeyi dene.',
  intro: 'Yaşanmış dört arıza. Bunları bir sözleşmeyle yakalayabilir misin?',
  open: 'Müzeyi gez',
  home: 'Rattlify’a dön',
  language: 'Dil',
  theme: 'Açık ve koyu kip arasında geçiş yap',
  share: 'Paylaş',
  close: 'Kapat',
  gallery: 'Bir sergi seç',
  exhibit: (n) => `Sergi ${n}`,
  run: 'Kendin dene',
  fail: 'Söz bozuldu',
  pass: 'Söz tutuldu',
  skip: 'Çağrı dışlandı',
  fix: 'Düzeltmeyi dene',
  undo: 'Düzeltmeyi geri al',
  reset: 'Örneği sıfırla',
  playground: 'Deneme alanında aç',
  draft: 'Müze örneği',
  next: 'Sonraki sergi',
  first: 'İlk sergi',
  decrease: 'Girdiyi azalt',
  increase: 'Girdiyi artır',
  tiny: 'Bu basitleştirilmiş örnekler Rattlify simülatöründe çalışır. Asıl sistemler farklı yazılımlar kullanıyordu.',
  noScript: 'Sözleşmeleri denemek için JavaScript’i etkinleştir.',
  badLink: 'Bu sergi bağlantısı geçersiz. Tur buradan başlıyor.',
  shareTitle: 'Bu sergiyi paylaş',
  shareNote: 'Bağlantı bu sergiyi aynı girdi ve kodla açar. Damgaların bu tarayıcıda kalır.',
  copy: 'Bağlantıyı kopyala',
  copied: 'Kopyalandı',
  fallback: 'Bağlantıyı seçip elle kopyala.',
  ticket: 'Müze bileti',
  stamps: (n, total) => `Damga ${n} / ${total}`,
  earned: 'Damga alındı',
  unearned: 'Henüz alınmadı',
  hint: 'Damga almak için sözü boz, ardından aynı girdiyle hatayı düzelt.',
  complete: 'Tur tamamlandı!',
  finale: 'Dört hatayı da yakaladın. Her damga sınayıp düzelttiğin bir vakayı gösterir.',
  print: 'Bileti yazdır',
  revisit: 'Sergilere dön',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Tam sayı taşması',
      title: 'Fazla büyük bir sayı',
      history:
        'Ariane 5’in ilk uçuşunda bir değer işaretli 16 bitlik tam sayı aralığını aştı. Aynı dönüştürme hatası iki ataletsel referans sistemini de kapattı.',
      source: '501 numaralı uçuşun incelemesi (PDF)',
      label: '32.700 üzerine eklenecek miktar',
      fail: (n, result) =>
        `32.700 + ${n} = ${Number(result).toLocaleString('tr')}. En büyük işaretli 16 bitlik tam sayı 32.767’dir. 67’yi dene.`,
      skip: (n) =>
        `Yeni ön koşul, dönüştürmeden önce ${(32700 + n).toLocaleString('tr')} değerini dışlar. Çağıran tarafın hâlâ bir yedek çözüme veya daha geniş türe ihtiyacı var.`,
      pass: (n, result) =>
        `Sonuç ${Number(result).toLocaleString('tr')}. Aralığa sığıyor. Sınırı geçmek için 67’nin üzerine çık.`,
      note: 'Değeri u64 ile hesaplıyor ve yalnızca dönüştürmenin üst sınırını modelliyoruz.',
    },
    mars: {
      name: 'Mars Climate Orbiter sondası',
      topic: 'Birim uyuşmazlığı',
      title: 'Atlanan bir dönüştürme',
      history:
        'Yer yazılımı iticilerin itkilerini libre-kuvvet saniye cinsinden gönderdi. Seyrüsefer sistemi newton saniye beklediği için etkiyi yaklaşık 4,45 kat düşük hesapladı. NASA yörünge aracını kaybetti.',
      source: 'NASA kaza raporu (PDF)',
      label: 'İtki (lbf·s)',
      fail: (n, result, want) =>
        `${n} lbf·s değerini ${result} N·s diye okumak itkiyi çok küçük gösterir. Model ${want} N·s bekliyor.`,
      pass: (n, want) =>
        n === 0
          ? 'Sıfır her iki birimde de aynı görünür. Farkı görmek için pozitif bir itki dene.'
          : `Fonksiyon artık ${n} lbf·s değerini yaklaşık ${want} N·s değerine dönüştürüyor. Birimler uyuşuyor.`,
      note: 'Katsayıyı yaklaşık 445 / 100 alıyor ve modelin yuvarlama yapmaması için 20’nin katlarını kullanıyoruz.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Artık gün',
      title: 'Hiç olmayan tarih',
      history:
        '29 Şubat 2012’de Azure bir sertifikanın geçerlilik bitiş tarihini belirlemek için bir yıl ekledi. 29 Şubat 2013 diye bir gün yoktu. Hata hizmeti aksattı.',
      source: 'Microsoft olay raporu',
      label: 'Şubat 2012’deki gün',
      fail: () => `29. günü 2013’e kopyalamak geçersiz bir tarih üretir. O yıl şubat sadece 28 gündü.`,
      pass: (n, result) =>
        n === 29
          ? 'Model o ayın son geçerli günü olan 28 Şubat 2013’ü kullanır.'
          : `${result} Şubat her iki yılda da var. 29. günü dene.`,
      note: 'Son geçerli günü seçtik. Başka bir süre sonu kuralı 1 Mart’ı seçebilirdi.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Kapasite sınırı',
      title: 'Çalışan sunucu sayısı yetersiz',
      history:
        'Kuzey Virginia’daki bakım sırasında hatalı bir girdi planlanandan fazla sunucuyu devre dışı bıraktı. İki S3 alt sisteminin yeniden başlatılması gerekince hizmet kesildi.',
      source: 'AWS olay raporu',
      label: 'Devre dışı bırakılacak sunucular',
      fail: (n, result) =>
        `12 sunucudan ${n} tanesini kapatınca geriye ${result} kalır. Bu örnekte en az 4 sunucu çalışmalı.`,
      pass: (n, result) =>
        `Gruptaki 12 sunucudan ${result} tanesi çalışmaya devam ediyor. 8’den fazlasını kapatmayı dene.`,
      skip: (n) =>
        `Ön koşul ${n} sunucuyu kapatma isteğini engeller. Çağıran taraf 12 sunucunun en az 4’ünü çevrimiçi bırakmalı.`,
      note: 'Sunucu sayıları örnek amaçlıdır. AWS olaydan sonra asgari kapasite kontrolleri ekledi.',
    },
  },
};
