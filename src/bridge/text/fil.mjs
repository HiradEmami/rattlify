// Lahat ng salita sa pahinang "Limang wika, isang tulay".
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Limang wika, isang tulay',
  description:
    'Patawirin ang limang programming language sa isang tulay na may nawawalang tabla at panoorin kung ano ang gagawin ng bawat isa.',
  language: 'Wika',
  chooseLanguage: 'Pumili ng wika',

  bridge: {
    title: 'Limang programming language ang naglakad sa tulay',
    intro:
      'Listahan ng limang bagay ang tulay, isa sa bawat tabla. Pumili ng tabla, o mag-slide sa mga ito, at panoorin. Walang tabla 6.',
    shortIntro: 'Listahan ng limang bagay ang tulay. Walang tabla 6.',
    rattle:
      'Ang bago rito ay Rattle. Doon, kailangan mong patunayang ginagawa ng code ang ipinapangako nito, kundi hindi ito kailanman magiging program.',
    sendEveryone: 'Papuntahin lahat sa tabla',
    hint: 'Mag-slide sa mga tabla, o i-swipe ang larawan.',
    realLife:
      'Nangyayari ito sa totoong buhay. Noong 2014, isang bug na tinatawag na <a href="heartbleed">Heartbleed</a> ang gumawa ng ginagawa ng C dito: nagbasa ito lampas sa dulo ng data nito. Hinayaan nitong makakuha ang mga attacker ng mga password at lihim na susi mula sa mga web server nang walang bakas.',

    plank: (n) => `Tabla ${n}`,
    missingPlank: 'Tabla 6, nawawala',

    found: (n) => `Naroon ang tabla ${n}. Walang anumang problema.`,
    foundWithProof: (n) => `Pinatunayan munang may tabla ${n}, tapos tumawid. Parehong sagot, mas huling simula.`,

    missing: {
      ts: 'Naglalakad lang sa hangin. Walang error. Sinasabi lang nitong “walang laman”, at tahimik nang magkakamali ang susunod na gagamit.',
      py: 'Nahuhulog, at sinasalo ng lambat. Malalaman mo habang tumatakbo ang program.',
      rs: 'Biglang pumepreno at humihinto. Malalaman mo habang tumatakbo ang program.',
      c: 'Naglalakad nang tulog sa katabing bahay at kinukuha ang madampot. Walang error.',
      ra: '“May tabla 6 ba? Patunayan mo,” sabi ng tarangkahan. Walang makagawa, kaya hindi kailanman nabubuo ang program.',
    },
    wontBuild: 'Di ma-build',

    prove: 'Patunayan',
    proved: 'Napatunayan',

    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    allFound: (n, value) => `Tabla ${n}: lahat ng lima ay bumalik na may dalang ${value}.`,
    allMissing: 'Tabla 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Di ma-build.',

    soundOn: 'I-on ang tunog',
    soundOff: 'I-off ang tunog',
  },

  counter: {
    title: 'Naubusan na ng numero ang toll counter',
    small:
      'Humihinto sa 255 ang isang maliit na counter. Iyon ang gamit ng C, Rust, at Rattle dito, at puno na ito. Mas mataas ang default na bilang ng Python at TypeScript. Ngayon, may isa pang manlalakad na dumating.',
    big: 'Ngayon, binigyan lahat ng malaking counter, nakatakda sa 9,007,199,254,740,992. Mula sa numerong ito pataas, hindi na kayang magdagdag ng isa ang karaniwang numero ng TypeScript.',

    add: 'Magpapasok ng isa pa',
    again: 'Ipakita ulit iyan',
    tryBig: 'Subukan sa malaki',
    trySmall: 'Bumalik sa 255',

    waiting: 'Naghihintay sa tarangkahan.',
    prove: 'Patunayan',
    testVersion: 'Test',
    finishedVersion: 'Tapos',

    withSmall: {
      ts: { result: 'tuloy ang bilang', why: 'Lumalampas nang malayo sa 255 ang mga karaniwang numero nito.' },
      py: { result: 'tuloy ang bilang', why: 'Hindi kailanman nauubusan ng espasyo ang buong numero nito.' },
      rs: {
        result: 'depende',
        why: 'Humihinto nang may error ang bersyong test nito. Bumabalik sa zero ang tapos na bersyon.',
      },
      c: { result: 'balik sa zero', why: 'Umiikot pabalik sa zero ang counter nang walang abiso.' },
      ra: { result: 'di ma-build', why: 'Walang lugar para sa isa pa, kaya hindi kailanman nabubuo ang program.' },
    },
    withBig: {
      ts: { result: 'hindi gumalaw', why: 'Pareho lang sa kanya ang numerong ito at ang kasunod. Walang error.' },
      py: { result: 'tama', why: 'Lumalaki ang mga numero nito hangga’t kailangan.' },
      rs: { result: 'tama', why: 'Gamit ang mas malaking counter.' },
      c: { result: 'tama', why: 'Gamit ang mas malaking counter.' },
      ra: { result: 'tama', why: 'Gamit ang mas malaking counter, matapos mapatunayang kasya ang kabuuan.' },
    },
    named: (name, result) => `${name}: ${result}`,
    spoken: (name, result) => `${name}: ${result}.`,
  },

  judge: {
    title: 'Walang nag-crash, at mali ang sagot',
    wrong:
      'Ang gawain ay putungan ng korona ang mas malaking numero. Dito, ang x ay 3 at ang y ay 7, pero sabi ng code: kung mas maliit ang x kaysa y, isagot ang x. Naku. Nagkapalit ang dalawang sagot. I-drag ang korona sa kabilang cactus para ayusin ito.',
    right:
      'Ang gawain ay putungan ng korona ang mas malaking numero. Dito, ang x ay 3 at ang y ay 7, at ngayon sabi ng code: kung mas maliit ang x kaysa y, isagot ang y. Nakapatong ang korona sa 7. I-drag ito pabalik para makita ulit ang pagkakamali.',
    withMistake: 'May pagkakamali',
    corrected: 'Inayos na',
    drawing:
      'Dalawang cactus, isang maliit na may tatak na 3 at isang matangkad na may tatak na 7, at isang gintong korona.',

    no: 'Ayaw',
    sign: (name, answer) => `Itinataas ng ${name} ang: ${answer}`,
    wrongVerdict:
      'Pinutungan ng apat na hurado ang maliit. Tumakbo ang program, walang nag-crash, at walang nagbabala. Tanging ang Rattle ang tumanggi. May nagsulat ng pangakong “ang sagot ay ang mas malaking numero”, at sinisira iyon ng code.',
    rightVerdict:
      'Pagbaliktarin ulit ang dalawang sagot at lahat ng lima ay nagkakasundo sa 7. Sinusuri ulit ng Rattle ang code laban sa pangako, at sa pagkakataong ito, nabubuo ang program.',
  },

  stars: {
    title: 'Isa sa 65,536 bituing ito ay bug',
    intro:
      'Bawat bituin ay isang pares ng numero na maibibigay mo sa maliit na code na iyon, mula 0 at 0 hanggang 255 at 255. Sa pagkakataong ito, tama ito sa bawat pares maliban sa isa. Isang bituin ang sinusuri ng test. Kuskusin ang langit para i-test ang mga bituing matatamaan mo, at subukang hanapin ito.',
    oneTest: 'Mag-test ng 1',
    hundredTests: 'Mag-test ng 100',
    prove: 'Patunayan',
    again: 'Magtago ng bago',
    drawing: 'Langit sa gabi na may 65,536 bituin. Bawat bituin ay kumakatawan sa isang posibleng pares ng input.',

    noTests: 'Wala pang naisagawang test.',
    newBug: 'May bagong bug na nagtatago. Wala pang naisagawang test.',
    share: (part, digits) =>
      part.toLocaleString('fil', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `Mas malaki sa ${x} at ${y}? Sinabi nitong ${answer}. Tama. Nasuri mo na ang ${tests.toLocaleString('fil')} sa 65,536, o ${share}.`,
    hundredTested: (tests, share) =>
      `100 random na test, tama lahat. Nasuri mo na ang ${tests.toLocaleString('fil')} sa 65,536, o ${share}. Naroon pa rin ang bug.`,
    rubbed: (tests, share) =>
      plural('fil', tests, {
        one: `${tests.toLocaleString('fil')} test, tama lahat. Iyan ay ${share} ng langit. Naroon pa rin ang bug.`,
        other: `${tests.toLocaleString('fil')} test, tama lahat. Iyan ay ${share} ng langit. Naroon pa rin ang bug.`,
      }),
    found: (tests) =>
      plural('fil', tests, {
        one: `Nahanap dahil sa suwerte pagkatapos ng ${tests.toLocaleString('fil')} test!`,
        other: `Nahanap dahil sa suwerte pagkatapos ng ${tests.toLocaleString('fil')} test!`,
      }),
    unlikely: 'Napakaliit ng tsansang mangyari iyon.',
    bug: (x, y, wrong) => `Mas malaki sa ${x} at ${y}?<br>Sinabi nitong ${wrong}. Mali!`,
    proving: 'Pinapatunayan: bawat bituin nang sabay.',
    proofFails:
      'Nabigo ang patunay, kaya hindi kailanman nabubuo ang program. Kaya rin ng computer na subukan lahat ng 65,536 bituin sa isang kisap-mata, pero masyadong marami ang nabubuo ng mas malalaking numero. Sakop ng patunay silang lahat. Ang mahirap na bahagi: may kinailangang magsulat ng pangako at patunay.',
  },

  when: {
    title: 'Kailan mo malalaman?',
    intro:
      'Ang parehong tatlong pagkakamali, nakaayos ayon sa sandaling may magsasabi sa iyo tungkol dito. Lumilitaw lang ang maling numero habang tumatakbo ang program, gaya ng napili mong tabla.',
    mistake: 'Ang pagkakamali',
    before: 'Bago tumakbo',
    during: 'Habang tumatakbo',
    never: 'Walang nagsasabi sa iyo',
    spokenBefore: 'Bago tumakbo:',
    spokenDuring: 'Habang tumatakbo:',
    spokenNever: 'Walang nagsasabi sa iyo:',
    plank: { title: 'Ang nawawalang tabla', text: 'Paghingi ng ika-6 na bagay sa listahan ng lima.' },
    counter: {
      title: 'Ang punong counter',
      text: 'Pagdagdag ng 1 sa 255. Tuloy lang ang bilang ng Python at TypeScript sa 256, kaya hindi ito pagkakamali roon.',
    },
    crown: {
      title: 'Ang maling korona',
      text: 'Code na tumatakbo nang maayos pero pinipili ang mas maliit na numero. Nahuhuli lang ito ng Rattle dahil may nagsulat ng pangako. Mahuhuli sana ito ng test sa iba, pero walang nagsulat dito.',
    },
    testVersion: 'bersyong test',
    finishedVersion: 'tapos na bersyon',
    noOne: 'Wala',
    others:
      'Pumili kami ng tatlong pagkakamaling karaniwang nakakalusot. Maraming ibang nahuhuli ang TypeScript at Rust bago tumakbo ang program, gaya ng paghahalo ng teksto at numero. At kung ita-type mo nang direkta ang maling numero sa code, tatanggihan din ng Rust na i-build ito.',
    honest:
      'Pinatakbo namin mismo ang lahat ng limang wika. Para sa Rattle, binuo namin ang compiler nito mula sa source ng Anthropic at ibinigay dito ang tatlong pagkakamali. Tinanggihan nito ang bawat isa. Ginawa ng Anthropic ang Rattle.',
  },

  price: {
    title: 'Kaya bakit hindi lahat ay gumagamit ng Rattle?',
    intro:
      'Dahil matrabaho ang patunay, at dahil eksperimento pa lang ang Rattle. Sinasabi ng mga gumawa nito na may mga kilalang kahinaan ito, na hindi nila ito pinapanatili, at na walang dapat gumamit nito para sa mga totoong produkto. Nasa ibaba ang code na pumipili ng mas malaking numero. Ang bersyon ng Rattle ay ang halimbawa mula sa sarili nitong gabay, na nakaayos dito sa apat na bahagi.',
    hours: '4–6 oras',
    hoursText:
      'para i-build ang Rattle mula sa source. Puwede mong laktawan ang hakbang na iyon gamit ang <a href="compiler">download ng Rattlify para sa x86-64 Linux</a>.',
    computersText:
      'uri ng computer kung saan tumatakbo ang mga program nito: isang 64-bit na PC na may Linux. Walang Windows, walang Mac, walang telepono. Tumatakbo halos kahit saan ang iba.',
    packagesText:
      'pampublikong koleksyon ng mga handang bahagi, na tinatawag ng mga programmer na mga package. Napakalaki ng meron ang apat na iba.',
    lines: (name, n) => plural('fil', n, { one: `${name}, ${n} linya`, other: `${name}, ${n} linya` }),
    parts: {
      code: 'Ang code',
      promise: 'Ang ipinapangako nito',
      meaning: 'Ang ibig sabihin ng “larger”',
      proof: 'Ang patunay na tinutupad nito ito',
    },
  },

  pick: {
    title: 'Sino ang dapat mong patawirin?',
    intro:
      'Tanging ang Rattle dito ang pumipigil sa lahat ng tatlong pagkakamali bago pa mabuo ang program. Ang kapalit: may kailangang magsulat ng pangako at patunay, at eksperimento pa lang ang Rattle.',
    cards: {
      ts: 'Mga website at web app. Nagiging JavaScript ito na pinapatakbo ng bawat browser, at nahuhuli nito ang pagkalito habang nagta-type ka.',
      py: 'Mga script, data, at AI. Ang pinakamabilis na paraan mula ideya hanggang sa isang bagay na gumagana.',
      rs: 'Mabilis na software na kailangang manatiling ligtas, at gagamitin ng mga totoong tao ngayon.',
      c: 'Maliliit na device, operating system, at ang napakaraming code na naisulat na rito.',
      ra: 'Pag-aaral at pag-eeksperimento. Kung AI ang nagsusulat ng code, masusuri ito ng patunay. Huwag gamitin sa mga totoong produkto.',
    },
  },

  footer: {
    start: 'Pumunta sa unang pahina',
    title: 'Paano ito sinuri',
    notes: [
      'Pinatakbo namin nang totoo ang mga pagkakamali noong 18 Disyembre 2026, gamit ang Python 3.12, Node 24 (para sa TypeScript), Rust 1.100, at clang 19 (para sa C). Galing sa labas ang maling numero habang tumatakbo ang bawat program. Ang mga resulta sa pahinang ito ang mismong lumabas. Sa C, puwedeng gumawa ng kahit ano ang pagbabasa lampas sa dulo: dito ibinalik nito ang numerong nakaimbak sa katabi, at sa ibang araw maaari itong mag-crash.',
      'Pinatakbo namin nang totoo ang Rattle noong 29 Disyembre 2026, gamit ang compiler na binuo namin mula sa source ng Anthropic. Isinulat namin ang bawat isa sa tatlong pagkakamali bilang maliit na program sa Rattle. Tinanggihan ng compiler ang lahat ng tatlo, at binuo nito ang bawat isa nang itama ang pagkakamali. Nasa <a href="checked">ulat</a> ang mismong mga salita ng compiler. Ang iba pang sinasabi ng pahinang ito tungkol sa Rattle ay mula sa <a href="guide">gabay nito</a>, <a href="reference">sanggunian nito</a>, at <a href="trust">listahan nito ng kailangan mong pagkatiwalaan</a>.',
      'Ginagamit ng lahat dito ang built-in na setting ng bawat wika. May mas mahigpit na mga opsyon. Kayang markahan ng TypeScript ang nawawalang item sa listahan bago tumakbo ang program, at naka-on na iyon ngayon sa settings file na ginagawa nito para sa mga bagong proyekto. May mga checking mode ang mga tool na nagbi-build ng C. Humihinto ang bersyong test ng Rust (debug) sa punong counter, at puwedeng sabihan ang tapos na bersyon nito (release) na gawin din iyon.',
      'May mas maluwag at parang Rust ding mode ang Rattle. Doon, ang nawawalang item sa listahan o punong counter ay nagpapahinto lang sa program habang tumatakbo ito.',
      'May mga hiwalay na proof tool para sa Rust (Verus, Kani) at para sa C (Frama-C).',
      'Sakop lang ng patunay ang isinulat ng isang tao. Kung mali ang pangako, mali rin ang napatunayang program.',
      'Hindi opisyal ang pahinang ito. Hindi ito ginawa o sinuri ng Anthropic, ang kumpanyang gumawa ng Rattle.',
    ],
  },
};
