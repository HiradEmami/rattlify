// Ang mga case ID, utos, sipi at siniping natuklasan ay galing sa verification/ at nananatiling hindi binabago.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Tagasuri ng Patunay',
  description:
    'Hanapin ang mga nakatalang pagsusuri ng Rattlify at siyasatin ang source code, mga mensahe ng compiler at mga utos sa likod ng bawat kaso.',
  open: 'Tuklasin ang mga patunay',
  intro: (n) =>
    `Siyasatin ang code at mga resulta mula sa ${n} nakatalang pagsusuri. Ang ilang program ay sadyang dapat mabigo.`,
  home: 'Bumalik sa Rattlify',
  theme: 'Magpalit ng maliwanag at madilim na mode',
  language: 'Wika',
  share: 'Ibahagi ang kaso',
  shareNote: 'Binubuksan ng link na ito ang napiling kaso nang wala ang paghahanap o mga filter mo.',
  fallback: 'Piliin at kopyahin ang teksto sa ibaba.',
  copy: 'Kopyahin',
  copied: 'Nakopya',
  close: 'Isara',
  noScript: 'I-on ang JavaScript para makapaghanap, o basahin ang ulat ng beripikasyon.',
  badLink: 'Hindi kilala ang link ng kasong ito. Binuksan namin ang panimulang halimbawa.',
  search: 'Maghanap ng mga kaso, code at mensahe',
  placeholder: 'Maghanap ng kaso o code',
  tool: 'I-filter ayon sa tool',
  tools: { all: 'Lahat ng tool', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'I-filter ayon sa uri ng kaso',
  kinds: {
    all: 'Lahat ng kaso',
    proof: 'Mga patunay',
    refusal: 'Mga pagtanggi',
    run: 'Mga pagtakbo',
    check: 'Mga pagsusuri sa AnTT',
    upstream: 'Mula sa repository',
  },
  kind: {
    proof: 'Patunay',
    refusal: 'Inaasahang pagtanggi',
    run: 'Pagtakbo ng program',
    check: 'Pagsusuri',
    upstream: 'Mula sa repository',
  },
  list: 'Pumili ng kaso',
  browse: 'Tingnan',
  count: (n) => plural('fil', n, { one: `${n} kaso`, other: `${n} kaso` }),
  reset: 'I-reset',
  none: 'Walang tugmang kaso',
  tryAgain: 'Subukan ang pangalan ng function, lesson ID o salita mula sa mensahe ng compiler.',
  previous: 'Nakaraang kaso',
  next: 'Susunod na kaso',
  pass: 'Pumasa ang kaso',
  fail: 'Nabigo ang kaso',
  unverified: 'Hindi na-verify ng pagtakbong ito ang halimbawa.',
  refused: 'Tinanggihan ng compiler ang code na ito nang may inaasahang diagnostic. Kaya pumasa ang kaso.',
  refusedTest:
    'Pumasa ang test na ito dahil tinanggihan ng compiler ang source at ibinigay ang eksaktong tekstong error na inaasahan ng test.',
  upstream: 'Sinuri ng Rattle ang buong proyekto. Ito ang mga siping ipinapakita sa kurso.',
  source: 'Source',
  chooseFile: 'Pumili ng file o sipi',
  copyFile: 'Kopyahin ang source',
  file: {
    sample: 'Halimbawa ng kurso',
    mixed: 'Halimbawa sa konteksto',
    context: 'Isinulat para sa kasong ito',
    copy: 'Kinopya mula sa Rattle',
    excerpt: 'Sipi sa kurso',
  },
  full: 'Buong file',
  copyNote:
    'Kinokopya ng runner ang file na ito mula sa nakapirming rebisyon ng Rattle. Mababasa ang nilalaman nito sa link ng source.',
  pathNote: 'Pinapalitan ng runner ang path sa loob ng brace ng katumbas na folder sa clone mo ng Rattle.',
  steps: 'Mga nakatalang resulta',
  checks: {
    AnTT: 'Pagsusuri sa AnTT',
    compile: 'I-compile',
    proof: 'I-build kasama ang mga patunay',
    run: 'Patakbuhin ang program',
    refusal: 'Pagtanggi ng compiler',
    test: 'Test mula sa repository',
  },
  expected: 'Inaasahan',
  actual: 'Aktuwal',
  outcome: { pass: 'Pumasa', fail: 'Nabigo' },
  diagnostics: 'Mga tugmang linya ng diagnostic',
  output: 'Tugma ang eksaktong output',
  expectedOutput: 'Inaasahang output',
  constraints: 'Mga pagsusuri sa diagnostic',
  says: 'Mga kinakailangang pattern',
  never: 'Mga ibinubukod na pattern',
  repeat: 'Ulitin ang kasong ito',
  guide: 'Gabay sa compiler',
  prepare:
    'Sa bagong checkout ng Rattlify, gumamit ng Node.js 22 o mas bago at patakbuhin nang isang beses ang <code>npm ci</code>.',
  setup:
    'Sundin ang gabay sa compiler para i-set up ang Rattle at Bazel sa x86-64 Linux. Palitan ang path sa ibaba ng root ng malinis mong clone ng Rattle sa nakatalang rebisyon.',
  rustSetup: 'I-install ang Rust compiler. Tumatakbo ang mga kasong ito nang hiwalay sa Rattle.',
  anttSetup:
    'Gamitin ang AnTT binary mula sa build ng Rattle sa x86-64 Linux. Palitan ang path sa ibaba ng root ng clone mo ng Rattle.',
  warning:
    'Ina-update ng utos ang lokal na mga tala ng beripikasyon. Mga naka-save na resulta lang ang ipinapakita ng pahinang ito.',
  copyCommand: 'Kopyahin ang utos',
  provenance: 'Mga pinagmulan at detalye ng beripikasyon',
  notes: 'Mga tala ng kaso',
  definition: 'Depinisyon ng kaso',
  revision: 'Rebisyon ng Rattle',
  samples: 'Mga halimbawa ng kurso',
  bridge: 'Bisitahin ang tulay',
  noSample: 'Sinusuri ng kasong ito ang isang pahayag sa teksto. Wala itong halimbawa mula sa aralin.',
  upstreamSource: 'Sinuri sa repository ng Rattle',
  report: 'Ulat ng beripikasyon',
  record: 'Tala ng build',
  results: 'File ng mga resulta',
  more: 'Mga tagubilin sa beripikasyon',
  provenanceFile: 'Mga pinagmulan ng sipi',
  replacement: (id, before, after) => `Sa ${id}, pinapalitan ng runner ang ${before} ng ${after}.`,
  names: {
    'accept-order': 'Eksakto sa hangganan',
    'accept-order-strict': 'Mas mahigpit na hangganan ng order',
    'add-bonus-checked': 'Suriin bago magdagdag',
    'add-bonus-plain': 'Pagdaragdag ng dalawang u8 na value',
    'add-bonus-requires': 'Hingin sa tumatawag na limitahan ang kabuuan',
    'add-bonus-wider': 'Magdagdag sa mas malaking type',
    'add-bonus-wrapping': 'Hayaang umikot ang kabuuan',
    'add-ten': 'Mangakong magdaragdag ng sampu',
    'answer-program': 'Program na nagpi-print ng 42',
    'antt-functions': 'Dalawang function sa AnTT',
    'antt-sum': 'Magpatunay ng lemma tungkol sa kabuuan',
    average: 'Ligtas na average',
    'average-plain-body': 'Magdagdag bago maghati',
    'bridge-big-counter': 'Mas malaking counter ng tulay',
    'bridge-full-counter': 'Punong counter ng tulay',
    'bridge-max': 'Piliin ang mas malaking numero',
    'bridge-max-swapped': 'Pagpalitin ang mga sagot sa max',
    'bridge-missing-plank': 'Nawawalang tabla',
    'bridge-plank-in-range': 'Panatilihin ang tabla sa loob ng saklaw',
    'clear-both-clauses': 'Bilangin at ubusin ang laman ng listahan',
    'clear-both-clauses-lazy': 'Iwang puno ang listahan',
    'clear-count-only': 'Bilang lang ang ipangako',
    digits: 'Paghahati sa dalawa nang walang hangganan',
    'digits-solved': 'Limitahan ang loop ng paghahati sa dalawa',
    'find-lazy': 'Paghahanap na hindi kailanman tumitingin',
    'find-lazy-both-clauses': 'Idagdag ang kulang na clause ng paghahanap',
    'hello-project': 'I-build ang proyektong hello',
    'is-small': 'Maghambing gamit ang ltb',
    'is-sorted': 'Suriin ang ayos ng pagkakasunod-sunod',
    largest: 'Hanapin ang pinakamalaking item',
    'least-by-hand': 'Patunayan ang min nang mano-mano',
    'least-default-tactic': 'Patunayan ang min gamit ang default na taktika',
    'least-swapped': 'Pagpalitin ang mga sagot sa min',
    'pattern-any-some': 'Pangalan sa loob ng pattern',
    'pattern-equation': 'Gumamit ng equation sa halip',
    'pattern-equation-other': 'Magbalik ng ibang value',
    'rattle-bank': 'Program ng bangko',
    'rattle-cancel': 'Program ng pagkansela',
    'rattle-cards': 'Mga trait ng baraha',
    'rattle-cat': 'Ang program na cat',
    'rattle-claims': 'Mga pahayag sa mga proof term',
    'rattle-clauses': 'Mga clause nang mano-mano',
    'rattle-counter': 'Program ng counter',
    'rattle-counters': 'Mga counter sa mga proof term',
    'rattle-elements': 'Mga elemento sa mga proof term',
    'rattle-errors-bodies': 'Mga error sa katawan ng function',
    'rattle-errors-rs-contracts': 'Mga error sa mga kontrata ng diyalektong Rust',
    'rattle-hello': 'Program na hello ng Rattle',
    'rattle-invariants': 'Mga invariant sa mga proof term',
    'rattle-linear': 'Mga linear na type',
    'rattle-operations': 'Program ng mga operasyon',
    'rattle-separate-a': 'Hiwalay na pag-compile',
    'rattle-slots': 'Mga slot nang mano-mano',
    'rattle-stack': 'Halimbawa ng stack',
    'rattle-word-frequency': 'Dalas ng salita',
    'rust-borrowing': 'Manghiram ng string',
    'rust-grade': 'Mag-print ng marka',
    'rust-moved-value': 'Manghiram ng nailipat na value',
    'rust-shapes': 'Mga hugis at Option',
    'rust-total': 'Kabuuan ng tatlong halaga',
    'rust-total-checked': 'Suriin ang bawat pagdaragdag',
    'share-two-goals': 'Dalawang layuning naiwang bukas',
    'share-with-nobody': 'Hatiin nang walang kahati',
    sift: 'Ang proyektong sift',
    'sift-below-append': 'Magdagdag ng lemma gamit ang induction',
    'sift-count-small': 'Bilangin ang mas maliliit na item',
    'sift-keeps-equal': 'Panatilihin ang mga item na katumbas ng hangganan',
    'sift-one-goal-left': 'Mag-iwan ng isang bukas na layunin',
    'sift-skips-positions': 'Laktawan ang bawat ikalawang puwesto',
    'sift-without-miss': 'Alisin ang clause na miss',
    'take-first': 'Kumuha mula sa unahan',
    'three-propositions': 'Tatlong proposisyon',
    'withdraw-below-zero': 'Mag-withdraw nang mas malaki sa balanse',
  },
  summaries: {
    'accept-order': 'Ang function ng pagsasanay na "Eksakto sa hangganan", ayon sa ipinapakita ng aralin.',
    'accept-order-strict':
      'Ang parehong function matapos may magpalit ng <= sa <. Sinasabi ng aralin na pumapasa pa rin ito. Nakasulat nang buo ang file dito, dahil ang unang anyo lang ang ipinapakita ng aralin.',
    'add-bonus-checked': 'Ang sagot na "Subukin ito" ng parehong aralin.',
    'add-bonus-plain':
      'Ang unang function ng araling "Tatlong paraan para sumagot": isang simpleng + sa dalawang u8, nang walang nagsasabing kasya ang kabuuan.',
    'add-bonus-requires': 'Ang sagot na "Humingi sa tumatawag" ng parehong aralin.',
    'add-bonus-wider':
      'Ang ikaapat na sagot ng araling "Tatlong paraan para sumagot", na inilalarawan ng aralin sa salita: idagdag ang dalawang u8 bilang u16. Sinasabi ng aralin na hindi ito mag-o-overflow.',
    'add-bonus-wrapping':
      'Ang sagot na "Palitan ang kahulugan" ng parehong aralin. Sinasabi ng aralin na walang kailangang patunayan, kaya walang proof file ang crate na ito.',
    'add-ten':
      'Ang function ng araling "Ang ipinapangako ng function: ensures", mag-isa sa isang crate, na ang default na taktika ang proof file nito.',
    'answer-program':
      'Ang program ng araling "Mga panic at walang katapusang loop": isang total na function na may kontrata, at isang main na nagpi-print ng sagot nito. Kailangan nitong ma-build kasama ang patunay nito, at mag-print ng 42.',
    'antt-functions':
      'Ang dalawang function ng araling "AnTT mula sa zero", sa ilalim ng isang linyang nag-i-import ng mga numero at ng dalawang operator na ginagamit nila.',
    'antt-sum':
      'Ang inilalarawan ng tala sa dulo ng araling "Mga lemma gamit ang induction", gamit lang ang AnTT: ang mga linya ng import, ang spec na sum ng araling "Mga spec tungkol sa mga listahan", at ang lemma mula sa sariling gabay ng AnTT. Sinusuri ng antt ang file nang walang --allow-holes, kaya mabibigo ito kapag may hole.',
    average: 'Ang sagot ng araling "Pagsasanay: tamang average".',
    'average-plain-body':
      'Ang sinasabi ng araling "Pagsasanay: tamang average" tungkol sa natural na katawan: nag-iiwan ang (a + b) / 2 ng layuning hindi nag-o-overflow ang a + b. Nakasulat nang buo ang file dito, dahil ang gumaganang katawan lang ang ipinapakita ng aralin.',
    'bridge-big-counter':
      'Sinasabi ng pahinang "Limang wika, isang tulay" na nagpapatuloy nang tama ang bilang ng Rattle gamit ang mas malaking counter, matapos mapatunayang kasya ang kabuuan. Dito ay u64 ang counter, at hinihingi ng function sa tumatawag nito ang katotohanang kasya pa ang isa.',
    'bridge-full-counter':
      'Ang ikalawang pagkakamali ng pahinang "Limang wika, isang tulay", kung saan walang ipinapakitang code ng Rattle ang pahina: nadaragdagan ng isa ang counter na nasa u8, at walang nagsasabing mas mababa ito sa 255. Sinasabi ng pahina na tinatanggihan ito ng Rattle.',
    'bridge-max':
      'Ang program sa Rattle ng pahinang "Limang wika, isang tulay": ang halimbawa mula sa gabay ng Rattle, sa apat na bahaging ipinapakita ng pahina (code, pangako, kahulugan, patunay), na pinagsama ayon sa gabay. Sinasabi ng pahina na nabubuo ang program kapag tinutupad ng code ang pangako.',
    'bridge-max-swapped':
      'Ang ikatlong pagkakamali ng pahinang "Limang wika, isang tulay": napagpalit ang dalawang sagot ng max, kaya pinipili ng code ang mas maliit na numero at sinisira ang pangako. Sinasabi ng pahina na tinatanggihan ito ng Rattle. Ipinauubaya rito ang patunay sa default na taktika, para pangalanan ng compiler ang layuning nananatiling bukas.',
    'bridge-missing-plank':
      'Ang unang pagkakamali ng pahinang "Limang wika, isang tulay", kung saan walang ipinapakitang code ng Rattle ang pahina: binabasa ng function ang tabla gamit ang numerong galing sa labas, at walang nagsasabing ganoon karami ang tabla ng tulay. Sinasabi ng pahina na hindi ito ibi-build ng Rattle. Sinasabi ng araling "Bawat plus ay isang tanong" na ipinapangalan ang layunin sa listahan.',
    'bridge-plank-in-range':
      'Ang parehong function kasama ang katotohanang hinihingi ng pahina: nasa loob ng tulay ang numero. Sinasabi ng pahina na kailangan muna itong patunayan ng Rattle bago pumunta ang manlalakad sa tablang naroon. Ang clause ay ang nasa araling "Ang kailangan ng function: requires".',
    'clear-both-clauses':
      'Ang parehong pagsasanay na may ikalawang clause, at katawang talagang umuubos sa laman ng listahan.',
    'clear-both-clauses-lazy':
      'Ang kontratang may parehong clause at ang katawang nag-iiwang puno sa listahan. Ngayon ay kailangang mabigo ang build sa clause na `emptied`. Nakasulat nang buo ang file dito, dahil walang araling nagpapakita ng function na ito.',
    'clear-count-only':
      'Ang pagsasanay na "Hanapin ang puwang" ng araling "Bago at pagkatapos: now, old at new": ang kontratang nagbibilang lang, na may katawang nagbabalik ng haba at nag-iiwang puno sa listahan. Sinasabi ng aralin na papasa ang ganoong function.',
    digits:
      'Ang function ng pagsasanay na "Paghahati sa dalawa", ayon sa ipinapakita ng aralin: wala pang kontrata, walang panukat at walang invariant. Tinatanggihan ito ng Rattle sa kasalukuyan nitong anyo, sa isang dahilan: walang nagsasabing kasya ang count + 1 sa u32.',
    'digits-solved':
      'Isang buong sagot sa pagsasanay na "Paghahati sa dalawa": ang parehong function na may #[total], ang panukat na ibinibigay ng aralin (ang mismong n), at isang invariant na nagsasabi kung bakit kasya ang bilang: ang count + n ay hindi lalampas sa start. Nakasulat nang buo ang mga file dito, dahil sa salita lang hinihingi ng aralin ang panukat.',
    'find-lazy':
      'Ang unang subok sa kontrata para sa find sa araling "Mahihinang kontrata", kasama ang tamad na katawang inilalagay ng aralin sa ilalim nito. Sinasabi ng aralin: "Pumapasa ito." Ang linya sa itaas ng function ay nagbibigay ng kahulugan sa item_at, gaya ng ginagawa ng sariling halimbawa ng Rattle.',
    'find-lazy-both-clauses':
      'Ang totoong kontrata ng find, na may parehong clause, sa tamad na katawan ng araling "Mahihinang kontrata". Sinasabi ng aralin na ang ikalawang clause ang pumipigil sa tamad na katawan, kaya kailangang mabigo ang build sa clause na `miss`. Nakasulat nang buo ang file dito.',
    'hello-project':
      'Ang proyekto ng araling "Gumawa ng sarili mong proyekto", nang letra por letra: ang dalawang linya ng MODULE.bazel na may path ng makinang ito sa halip na /home/you/rattle/rattle, kopya ng .bazelversion ng Rattle, hello/BUILD.bazel at ang program mula sa sariling mga test ng Rattle. Kailangang ma-build at mapatakbo ito ng utos sa aralin, at kailangang mag-print ng hello ang program.',
    'is-small': 'Ang function ng parehong aralin na naghahambing gamit ang ltb.',
    'is-sorted':
      'Ang function ng araling "Bawat plus ay isang tanong", na galing sa repository ng Rattle. Nagbibilang ang aralin ng tatlong tanong dito at sinasabing sumusunod lahat ng tatlo mula sa loop. Dito ay nag-iisa ito sa isang crate, gamit ang default na taktika at walang invariant.',
    largest:
      'Ang function ng pagsasanay na "Ang pinakamalaking item", ayon sa ipinapakita ng aralin: wala pang kontrata at walang invariant.',
    'least-by-hand':
      'Ang parehong crate na `least`, na ang mano-manong patunay ng araling "Pagsasanay: i-verify ang min" ang buong proof file.',
    'least-default-tactic':
      'Ang crate na `least` ng mga araling "Isulat ang unang spec file mo" at "Pagsasanay: i-verify ang min": ang code, ang spec at ang Bazel file ayon sa ipinapakita ng mga aralin, at ang nag-iisang linyang humihingi ng default na taktika bilang buong proof file.',
    'least-swapped':
      'Ang ipinapasubok ng araling "Pagsasanay: i-verify ang min" sa mambabasa: ang crate na `least` na pinagpalit ang dalawang sangay ng min, para ibigay nito ang mas malaking numero. Kailangang mabigo ang build, habang bukas ang layuning `returns`. Nakasulat nang buo ang mga file dito, dahil hindi mula sa aralin ang katawan.',
    'pattern-any-some':
      'Ang bitag ng mga araling "Pagsasabi ng mga totoong bagay" at "Mga kontratang nakalilinlang": isang simpleng pangalan sa loob ng pattern. Parehong nagbabalik ng Some(3) ang dalawang function, 10 ang LIMIT, at sinasabi ng mga aralin na tinatanggap ito ng Rattle nang walang babala.',
    'pattern-equation':
      'Ang clause na ibinibigay ng araling "Pagsasabi ng mga totoong bagay" bilang kapalit nito, sa isang function na talagang nagbabalik ng constant.',
    'pattern-equation-other':
      'Ang parehong clause sa isang function na nagbabalik ng Some(3). Kailangang mabigo ang build, at iyon ang nagpapaiba sa equation mula sa pattern. Nakasulat nang buo ang file dito.',
    'rattle-bank':
      'Ang sariling program na tests/first_programs/bank ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng tatlong sipi mula sa mga file nito. Ibi-build ng unang hakbang ang program kasama ang mga patunay nito. Ang ikalawa ay ang sariling test ng Rattle rito, na nagpapatakbo sa program at naghahambing ng status at output nito sa inaasahan ng repository.',
    'rattle-cancel':
      'Ang sariling program na tests/programs/cancel ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng isang sipi mula sa mga file nito. Ibi-build ng unang hakbang ang program kasama ang mga patunay nito. Ang ikalawa ay ang sariling test ng Rattle rito, na nagpapatakbo sa program at naghahambing ng status at output nito sa inaasahan ng repository.',
    'rattle-cards':
      'Ang sariling crate na tests/programs/impl_trait/cards ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng isang sipi mula sa mga file nito. Sinusuri ng build ang mga kontrata, mga patunay at pagta-type ng crate.',
    'rattle-cat':
      'Ang sariling program na tests/programs/cat ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng isang sipi mula sa mga file nito. Ibi-build ng unang hakbang ang program kasama ang mga patunay nito. Ang ikalawa ay ang sariling test ng Rattle rito, na nagpapatakbo sa program at naghahambing ng status at output nito sa inaasahan ng repository.',
    'rattle-claims':
      'Ang sariling crate na compiler/proving/proof-terms/tests/examples/claims ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng dalawang sipi mula sa mga file nito. Sinusuri ng build ang mga kontrata, mga patunay at pagta-type ng crate.',
    'rattle-clauses':
      'Ang sariling crate na tests/programs/by_hand/clauses ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng apat na sipi mula sa mga file nito. Sinusuri ng build ang mga kontrata, mga patunay at pagta-type ng crate.',
    'rattle-counter':
      'Ang sariling program na tests/programs/counter ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng dalawang sipi mula sa mga file nito. Ibi-build ng unang hakbang ang program kasama ang mga patunay nito. Ang ikalawa ay ang sariling test ng Rattle rito, na nagpapatakbo sa program at naghahambing ng status at output nito sa inaasahan ng repository.',
    'rattle-counters':
      'Ang sariling crate na compiler/proving/proof-terms/tests/examples/scalars/counters ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng isang sipi mula sa mga file nito. Sinusuri ng build ang mga kontrata, mga patunay at pagta-type ng crate.',
    'rattle-elements':
      'Ang sariling crate na compiler/proving/proof-terms/tests/examples/elements ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng dalawang sipi mula sa mga file nito. Sinusuri ng build ang mga kontrata, mga patunay at pagta-type ng crate.',
    'rattle-errors-bodies':
      'Ang sariling test ng Rattle para sa mga error sa tests/errors/bodies.rt, ayon sa anyo nito sa repository ng Rattle. Pumapasa lang ang test kung tinatanggihan ng compiler ang file na iyon at ipini-print ang eksaktong teksto ng tests/errors/bodies.stderr. Nagpapakita ang kurso ng tatlong sipi mula sa tekstong iyon.',
    'rattle-errors-rs-contracts':
      'Ang sariling test ng Rattle para sa mga error sa tests/errors/dialect/rs_contracts.rs, ayon sa anyo nito sa repository ng Rattle. Pumapasa lang ang test kung tinatanggihan ng compiler ang file na iyon at ipini-print ang eksaktong teksto ng tests/errors/dialect/rs_contracts.stderr. Nagpapakita ang kurso ng isang sipi mula sa tekstong iyon.',
    'rattle-hello':
      'Ang sariling program na tests/programs/hello ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng isang sipi mula sa mga file nito. Ibi-build ng unang hakbang ang program kasama ang mga patunay nito. Ang ikalawa ay ang sariling test ng Rattle rito, na nagpapatakbo sa program at naghahambing ng status at output nito sa inaasahan ng repository.',
    'rattle-invariants':
      'Ang sariling crate na compiler/proving/proof-terms/tests/examples/invariants ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng isang sipi mula sa mga file nito. Sinusuri ng build ang mga kontrata, mga patunay at pagta-type ng crate.',
    'rattle-linear':
      'Ang sariling program na tests/programs/linear ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng tatlong sipi mula sa mga file nito. Ibi-build ng unang hakbang ang program kasama ang mga patunay nito. Ang ikalawa ay ang sariling test ng Rattle rito, na nagpapatakbo sa program at naghahambing ng status at output nito sa inaasahan ng repository.',
    'rattle-operations':
      'Ang sariling program na tests/programs/operations ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng isang sipi mula sa mga file nito. Ibi-build ng unang hakbang ang program kasama ang mga patunay nito. Ang ikalawa ay ang sariling test ng Rattle rito, na nagpapatakbo sa program at naghahambing ng status at output nito sa inaasahan ng repository.',
    'rattle-separate-a':
      'Ang sariling crate na tests/programs/separate/a ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng apat na sipi mula sa mga file nito. Sinusuri ng build ang mga kontrata, mga patunay at pagta-type ng crate.',
    'rattle-slots':
      'Ang sariling crate na tests/programs/by_hand/slots ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng isang sipi mula sa mga file nito. Sinusuri ng build ang mga kontrata, mga patunay at pagta-type ng crate.',
    'rattle-stack':
      'Ang sariling crate na tests/runner/stack ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng isang sipi mula sa mga file nito. Sinusuri ng build ang mga kontrata, mga patunay at pagta-type ng crate.',
    'rattle-word-frequency':
      'Ang sariling program na tests/first_programs/word_frequency ng Rattle, ayon sa anyo nito sa repository ng Rattle. Nagpapakita ang kurso ng isang sipi mula sa mga file nito. Ibi-build ng unang hakbang ang program kasama ang mga patunay nito. Ang ikalawa ay ang sariling test ng Rattle rito, na nagpapatakbo sa program at naghahambing ng status at output nito sa inaasahan ng repository.',
    'rust-borrowing':
      'Ang program na nagpapahiram ng string gamit ang & at &mut. Kailangang tumugma ang output nito sa panel sa ibaba nito.',
    'rust-grade':
      'Ang unang program ng aralin sa Rust, ayon sa pag-compile ng rustc. Kailangang tumugma nang letra por letra ang output nito sa panel sa ibaba nito.',
    'rust-moved-value':
      'Ang program na gumagamit ng string matapos itong ipamigay. Kailangang tanggihan ito ng rustc dahil doon: error E0382, paghiram ng nailipat na value na `name`.',
    'rust-shapes':
      'Ang program na may struct, enum at Option mula sa aralin sa Rust. Kailangang tumugma ang output nito sa panel sa ibaba nito.',
    'rust-total':
      'Ang panimulang program ng pagsasanay, na nagdaragdag ng tatlong halaga. Walang ipinapakitang output ang aralin para rito, kaya sinasabi lang ng kasong ito ang dapat nitong i-print: 250 + 1,000 + 5.',
    'rust-total-checked':
      'Ang solusyon ng pagsasanay gamit ang checked_add, na sinuri nang hiwalay sa pagsasanay. Kailangang tumugma ang output nito sa panel sa ibaba nito: kabuuang kasya, at None para sa hindi kasya.',
    'share-two-goals':
      'Ang function ng pagsasanay na "Bilangin ang mga layunin". Sinasabi ng aralin na dalawang layunin ang nananatiling bukas: kailangan ng paghahati na hindi 0 ang people, at kailangang kasya ang kabuuan sa u32.',
    'share-with-nobody':
      'Ang kontrata ng pagsasanay na "Hanapin ang problema", sa isang katawang nagbibigay ng 0 kapag walang kahati. Sinasabi ng aralin na eksakto iyon ang hinihingi ng kontrata.',
    sift: 'Ang buong crate ng skills/rattle/SKILL.md ng Rattle, kung saan nakabatay ang huling proyekto ng kurso. Ang proof file ay ang ipinapakita ng aralin, kasama ang block ng mga import na sinasabi ng SKILL.md na i-paste kung saan nakalagay ang komento.',
    'sift-below-append':
      'Ang parehong crate kasama ang lemma ng araling "Mga lemma gamit ang induction" sa itaas ng default na taktika, at ang linya ng aralin na nagdaragdag nito sa set.',
    'sift-count-small':
      'Ang parehong crate kasama ang ikatlong function ng pagsasanay na "Palawakin ang crate", at isang invariant para sa loop nito ayon sa paglalarawan ng aralin: ang bilang sa ngayon dagdagan ng haba ng below para sa natitira ang pinal na sagot, at ang bilang dagdagan ng dami ng natitirang item ay hindi lalampas sa haba ng listahan.',
    'sift-keeps-equal':
      'Ang unang pagbabago ng "Ngayon, sirain ito" sa araling "Mga patunay, at pagsira sa mga ito": nagiging x <= limit ang x < limit. Sinasabi ng aralin na magkakaroon ng bukas na layunin ang small.',
    'sift-one-goal-left':
      'Ang crate ng huling proyekto nang wala ang sagot para sa clause na `miss`. Sinasabi ng araling "Mga patunay, at pagsira sa mga ito" na ginagawa ng default na taktika ang lahat maliban sa nag-iisang layuning iyon.',
    'sift-skips-positions':
      'Ang ikalawang pagbabago ng "Ngayon, sirain ito": nagiging i += 2 ang i += 1. Sinasabi ng aralin na magkakaroon ng bukas na layunin ang find, ang tungkol sa invariant.',
    'sift-without-miss':
      'Ang ikatlong pagbabago ng "Ngayon, sirain ito": nawawala ang clause na `miss` ng find at agad itong nagbabalik ng None, at nawawala sa mga patunay ang sinasabi nila tungkol sa find. Sinasabi ng aralin na pumapasa ito.',
    'take-first':
      'Ang kontrata ng pagsasanay na "Kumuha mula sa unahan", sa isang katawang nag-aalis ng unang item gamit ang Vec::remove.',
    'three-propositions':
      'Ang tatlong sagot ng pagsasanay na "Isalin sa AnTT", bawat isa bilang requires ng isang function na may taglay ng mga binabanggit nito. Ipinapakita nito na binabasa ng Rattle ang bawat isa bilang pahayag.',
    'withdraw-below-zero':
      'Ang kontrata ng araling "Itsura ng mga value ng Rattle sa kontrata" na nagbabawas, na may katawang nagbibigay ng 0 kapag mas malaki ang halaga kaysa sa balanse. Sinasabi ng aralin na 0 ang ipinapangako ng kontrata sa ganoong kaso.',
  },
};
