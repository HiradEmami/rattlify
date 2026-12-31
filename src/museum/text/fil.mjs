// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Museo ng mga Bug sa Software',
  description: 'Suriin ang apat na totoong aberya. Baguhin ang input, labagin ang pangako at subukan ang pag-aayos.',
  intro: 'Apat na totoong aberya. Mahuhuli mo ba ang mga ito gamit ang kontrata?',
  open: 'Bisitahin ang museo',
  home: 'Bumalik sa Rattlify',
  language: 'Wika',
  theme: 'Magpalit ng maliwanag at madilim na mode',
  share: 'Ibahagi',
  close: 'Isara',
  gallery: 'Pumili ng eksibit',
  exhibit: (n) => `Eksibit ${n}`,
  run: 'Subukan mo',
  fail: 'Nalabag ang pangako',
  pass: 'Natupad ang pangako',
  skip: 'Hindi pinayagan ang tawag',
  fix: 'Subukan ang pag-aayos',
  undo: 'Bawiin ang pag-aayos',
  reset: 'Ibalik ang halimbawa',
  playground: 'Buksan sa lugar ng pagsubok',
  draft: 'Halimbawa sa museo',
  next: 'Susunod na eksibit',
  first: 'Unang eksibit',
  decrease: 'Bawasan ang input',
  increase: 'Dagdagan ang input',
  tiny: 'Tumatakbo sa simulator ng Rattlify ang mga pinasimpleng halimbawang ito. Ibang software ang gamit ng mga orihinal na sistema.',
  noScript: 'I-on ang JavaScript para masubukan ang mga kontrata.',
  badLink: 'Hindi wasto ang link ng eksibit. Dito magsisimula ang paglilibot.',
  shareTitle: 'Ibahagi ang eksibit',
  shareNote: 'Bubuksan ng link ang eksibit na may parehong input at code. Sa browser na ito lang ang mga tatak mo.',
  copy: 'Kopyahin ang link',
  copied: 'Nakopya',
  fallback: 'Piliin ang link at mano-manong kopyahin.',
  ticket: 'Tiket sa museo',
  stamps: (n, total) => `${n} sa ${total} tatak`,
  earned: 'Nakuha na ang tatak',
  unearned: 'Kukunin pa',
  hint: 'Labagin ang pangako, saka ayusin gamit ang parehong input para makakuha ng tatak.',
  complete: 'Tapos na ang paglilibot!',
  finale: 'Nahanap mo ang apat na bug. Bawat tatak ay katumbas ng kasong sinubukan at inayos mo.',
  print: 'I-print ang tiket',
  revisit: 'Bumalik sa mga eksibit',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Pag-apaw ng integer',
      title: 'Numerong sobrang laki',
      history:
        'Sa unang lipad ng Ariane 5, may halagang lumampas sa saklaw ng 16-bit na integer na may sign. Pinahinto ng parehong mali sa conversion ang dalawang sistemang reperensiya sa inersiya.',
      source: 'Imbestigasyon sa Flight 501 (PDF)',
      label: 'Dagdag sa 32,700',
      fail: (n, result) =>
        `32,700 + ${n} = ${Number(result).toLocaleString('fil')}. Ang pinakamalaking 16-bit na integer na may sign ay 32,767. Subukan ang 67.`,
      skip: (n) =>
        `Hindi tinatanggap ng bagong kondisyon ang ${(32700 + n).toLocaleString('fil')} bago pa ang conversion. Kailangan pa rin ng tumatawag ng alternatibo o mas malawak na type.`,
      pass: (n, result) =>
        `Ang resulta ay ${Number(result).toLocaleString('fil')}. Kasya ito. Lampasan ang 67 para sumobra sa limitasyon.`,
      note: 'Gamit ang u64, kinukuwenta natin ang halaga at ginagaya lang ang itaas na hangganan ng conversion.',
    },
    mars: {
      name: 'Sasakyang pangkalawakan na Mars Climate Orbiter',
      topic: 'Hindi tugmang mga yunit',
      title: 'Nakalimutang conversion',
      history:
        'Ipinadala ng software sa lupa ang mga impulse ng thruster sa pound-force second. Newton-second ang inaasahan ng nabigasyon kaya halos 4.45 beses na mas mababa ang tantiya ng epekto. Nawala sa NASA ang orbiter.',
      source: 'Ulat ng NASA sa aksidente (PDF)',
      label: 'Impulse sa lbf·s',
      fail: (n, result, want) =>
        `Kapag binasa ang ${n} lbf·s bilang ${result} N·s, sobrang liit ng impulse. Inaasahan ng modelo ang ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Pareho ang sero sa dalawang yunit. Subukan ang positibong impulse para makita ang pagkakaiba.'
          : `Kino-convert na ng function ang ${n} lbf·s sa humigit-kumulang ${want} N·s. Tugma na ang mga yunit.`,
      note: 'Ginagamit ang tantiya na 445 / 100 at mga multiple ng 20 para hindi na kailangan ng modelo na mag-round.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Dagdag na araw sa Pebrero',
      title: 'Petsang hindi umiral',
      history:
        'Noong Pebrero 29, 2012, nagdagdag ng isang taon ang Azure para itakda ang pag-expire ng sertipiko. Walang Pebrero 29, 2013. Naantala ang serbisyo dahil sa mali.',
      source: 'Ulat ng Microsoft sa insidente',
      label: 'Araw sa Pebrero 2012',
      fail: () => `Hindi wastong petsa ang pagkopya ng araw na 29 sa 2013. May 28 araw lang ang Pebrero noon.`,
      pass: (n, result) =>
        n === 29
          ? 'Gamit ng modelo ang Pebrero 28, 2013, ang huling wastong araw ng buwang iyon.'
          : `May Pebrero ${result} sa parehong taon. Subukan ang araw na 29.`,
      note: 'Pinili natin ang huling wastong araw. Maaaring Marso 1 ang piliin ng ibang patakaran sa pag-expire.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Hangganan ng kapasidad',
      title: 'Kulang ang naiwan na tumatakbo',
      history:
        'Sa pagmamantini sa Hilagang Virginia, mas maraming server kaysa sa balak ang na-offline dahil sa maling input. Kinailangang i-restart ang dalawang subsystem ng S3 kaya naputol ang serbisyo.',
      source: 'Ulat ng AWS sa insidente',
      label: 'Mga server na io-offline',
      fail: (n, result) =>
        `Kapag nag-offline ng ${n} sa 12, ${result} ang matitira. Kailangan ng halimbawa ng hindi bababa sa 4 na tumatakbo.`,
      pass: (n, result) =>
        `Patuloy na tumatakbo ang ${result} sa 12 server sa grupo. Subukang mag-offline ng higit sa 8.`,
      skip: (n) =>
        `Hinaharang ng paunang kondisyon ang kahilingang mag-offline ng ${n}. Dapat iwan ng tumatawag na online ang hindi bababa sa 4 sa 12.`,
      note: 'Halimbawa lang ang mga bilang ng server. Pagkatapos ng insidente, nagdagdag ang AWS ng mga pagsusuri sa minimum na kapasidad.',
    },
  },
};
