// Vitambulisho vya visa, amri, dondoo na matokeo yaliyonukuliwa hutoka verification/ na hubaki bila kubadilishwa.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Kichunguza Uthibitisho',
  description:
    'Tafuta ukaguzi uliorekodiwa wa Rattlify na uchunguze msimbo chanzo, ujumbe wa kikusanyaji na amri nyuma ya kila kisa.',
  open: 'Chunguza uthibitisho',
  intro: (n) => `Chunguza msimbo na matokeo ya ukaguzi ${n} uliorekodiwa. Baadhi ya programu zimekusudiwa kushindwa.`,
  home: 'Rudi Rattlify',
  theme: 'Badili hali ya mwanga na giza',
  language: 'Lugha',
  share: 'Shiriki kisa',
  shareNote: 'Kiungo hiki hufungua kisa kilichochaguliwa bila utafutaji wako au vichujio.',
  fallback: 'Chagua na unakili maandishi yaliyo hapa chini.',
  copy: 'Nakili',
  copied: 'Imenakiliwa',
  close: 'Funga',
  noScript: 'Washa JavaScript ili kutafuta, au soma ripoti ya uthibitishaji.',
  badLink: 'Kiungo hiki cha kisa hakijulikani. Tumefungua mfano wa kuanzia.',
  search: 'Tafuta visa, msimbo na ujumbe',
  placeholder: 'Tafuta visa au msimbo',
  tool: 'Chuja kwa zana',
  tools: { all: 'Zana zote', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Chuja kwa aina ya kisa',
  kinds: {
    all: 'Visa vyote',
    proof: 'Uthibitisho',
    refusal: 'Kukataliwa',
    run: 'Uendeshaji',
    check: 'Ukaguzi wa AnTT',
    upstream: 'Hazina asili',
  },
  kind: {
    proof: 'Uthibitisho',
    refusal: 'Kukataliwa kulikotarajiwa',
    run: 'Uendeshaji wa programu',
    check: 'Ukaguzi',
    upstream: 'Hazina asili',
  },
  list: 'Chagua kisa',
  browse: 'Vinjari',
  count: (n) => plural('sw', n, { one: 'kisa 1', other: `visa ${n}` }),
  reset: 'Weka upya',
  none: 'Hakuna visa vinavyolingana',
  tryAgain: 'Jaribu jina la kitendakazi, kitambulisho cha somo au neno kutoka ujumbe wa kikusanyaji.',
  previous: 'Kisa kilichopita',
  next: 'Kisa kinachofuata',
  pass: 'Kisa kimefaulu',
  fail: 'Kisa kimeshindwa',
  unverified: 'Uendeshaji huu haukuthibitisha mfano huu.',
  refused: 'Kikusanyaji kilikataa msimbo huu kwa ujumbe wa makosa uliotarajiwa. Ndiyo maana kisa hiki kimefaulu.',
  refusedTest:
    'Jaribio hili limefaulu kwa sababu kikusanyaji kilikataa msimbo chanzo na kutoa maandishi halisi ya kosa ambayo jaribio lilitarajia.',
  upstream: 'Rattle ilikagua mradi wote. Hizi ndizo dondoo zinazoonyeshwa katika kozi.',
  source: 'Msimbo chanzo',
  chooseFile: 'Chagua faili au dondoo',
  copyFile: 'Nakili chanzo',
  file: {
    sample: 'Mfano wa kozi',
    mixed: 'Mfano katika muktadha',
    context: 'Imeandikwa kwa kisa hiki',
    copy: 'Imenakiliwa kutoka Rattle',
    excerpt: 'Dondoo ya kozi',
  },
  full: 'Faili kamili',
  copyNote:
    'Kiendeshaji hunakili faili hii kutoka toleo lililowekwa la Rattle. Yaliyomo yanapatikana kupitia kiungo cha chanzo.',
  pathNote: 'Kiendeshaji hubadilisha njia iliyo kwenye mabano kuwa folda inayolingana katika nakala yako ya Rattle.',
  steps: 'Matokeo yaliyorekodiwa',
  checks: {
    AnTT: 'Ukaguzi wa AnTT',
    compile: 'Kusanya',
    proof: 'Jenga na uthibitisho',
    run: 'Endesha programu',
    refusal: 'Kukataliwa na kikusanyaji',
    test: 'Jaribio la hazina asili',
  },
  expected: 'Kilichotarajiwa',
  actual: 'Halisi',
  outcome: { pass: 'Faulu', fail: 'Shindwa' },
  diagnostics: 'Mistari ya ujumbe inayolingana',
  output: 'Matokeo halisi yamelingana',
  expectedOutput: 'Matokeo yaliyotarajiwa',
  constraints: 'Ukaguzi wa ujumbe wa makosa',
  says: 'Mifumo inayohitajika',
  never: 'Mifumo iliyozuiwa',
  repeat: 'Rudia kisa hiki',
  guide: 'Mwongozo wa kikusanyaji',
  prepare:
    'Katika nakala mpya ya Rattlify, tumia Node.js 22 au toleo jipya zaidi na uendeshe <code>npm ci</code> mara moja.',
  setup:
    'Fuata mwongozo wa kikusanyaji ili kuandaa Rattle na Bazel kwenye x86-64 Linux. Badilisha njia iliyo hapa chini na mzizi wa nakala yako safi ya Rattle katika toleo lililorekodiwa.',
  rustSetup: 'Sakinisha kikusanyaji cha Rust. Visa hivi huendeshwa bila kutegemea Rattle.',
  anttSetup:
    'Tumia faili tekelezi ya AnTT kutoka ujenzi wa Rattle kwenye x86-64 Linux. Badilisha njia iliyo hapa chini na mzizi wa nakala yako ya Rattle.',
  warning: 'Amri hii husasisha rekodi za ndani za uthibitishaji. Ukurasa huu huonyesha matokeo yaliyohifadhiwa pekee.',
  copyCommand: 'Nakili amri',
  provenance: 'Vyanzo na maelezo ya uthibitishaji',
  notes: 'Maelezo ya kisa',
  definition: 'Ufafanuzi wa kisa',
  revision: 'Toleo la Rattle',
  samples: 'Mifano ya kozi',
  bridge: 'Tembelea daraja',
  noSample: 'Kisa hiki hukagua dai lililotolewa kwenye maandishi. Hakina mfano kutoka kwenye somo.',
  upstreamSource: 'Imejaribiwa katika hazina ya Rattle',
  report: 'Ripoti ya uthibitishaji',
  record: 'Rekodi ya ujenzi',
  results: 'Faili ya matokeo',
  more: 'Maelekezo ya uthibitishaji',
  provenanceFile: 'Vyanzo vya dondoo',
  replacement: (id, before, after) => `Katika ${id}, kiendeshaji hubadilisha ${before} kuwa ${after}.`,
  names: {
    'accept-order': 'Sawasawa kwenye kikomo',
    'accept-order-strict': 'Kikomo kikali zaidi cha agizo',
    'add-bonus-checked': 'Kagua kabla ya kujumlisha',
    'add-bonus-plain': 'Kujumlisha thamani mbili za u8',
    'add-bonus-requires': 'Mwombe mwitaji aweke kikomo cha jumla',
    'add-bonus-wider': 'Jumlisha katika aina kubwa zaidi',
    'add-bonus-wrapping': 'Acha jumla izunguke',
    'add-ten': 'Ahadi ya kuongeza kumi',
    'answer-program': 'Programu inayochapisha 42',
    'antt-functions': 'Vitendakazi viwili katika AnTT',
    'antt-sum': 'Thibitisha lema kuhusu jumla',
    average: 'Wastani salama',
    'average-plain-body': 'Jumlisha kabla ya kugawanya',
    'bridge-big-counter': 'Kihesabio kikubwa zaidi cha daraja',
    'bridge-full-counter': 'Kihesabio kilichojaa cha daraja',
    'bridge-max': 'Chagua nambari kubwa zaidi',
    'bridge-max-swapped': 'Badilishana majibu katika max',
    'bridge-missing-plank': 'Ubao uliokosekana',
    'bridge-plank-in-range': 'Weka ubao ndani ya mipaka',
    'clear-both-clauses': 'Hesabu na usafishe orodha',
    'clear-both-clauses-lazy': 'Acha orodha ikiwa imejaa',
    'clear-count-only': 'Ahidi idadi pekee',
    digits: 'Kugawa kwa mbili bila kikomo',
    'digits-solved': 'Weka kikomo kwenye kitanzi cha kugawa kwa mbili',
    'find-lazy': 'Utafutaji usiotafuta kamwe',
    'find-lazy-both-clauses': 'Ongeza kifungu cha utafutaji kilichokosekana',
    'hello-project': 'Jenga mradi wa hello',
    'is-small': 'Linganisha kwa ltb',
    'is-sorted': 'Kagua mpangilio wa orodha',
    largest: 'Tafuta kipengee kikubwa zaidi',
    'least-by-hand': 'Thibitisha min kwa mkono',
    'least-default-tactic': 'Thibitisha min kwa mbinu chaguo-msingi',
    'least-swapped': 'Badilishana majibu katika min',
    'pattern-any-some': 'Jina ndani ya mfumo',
    'pattern-equation': 'Tumia mlinganyo badala yake',
    'pattern-equation-other': 'Rudisha thamani tofauti',
    'rattle-bank': 'Programu ya benki',
    'rattle-cancel': 'Programu ya kughairi',
    'rattle-cards': 'Sifa za kadi',
    'rattle-cat': 'Programu ya cat',
    'rattle-claims': 'Madai katika istilahi za uthibitisho',
    'rattle-clauses': 'Vifungu kwa mkono',
    'rattle-counter': 'Programu ya kihesabio',
    'rattle-counters': 'Vihesabio katika istilahi za uthibitisho',
    'rattle-elements': 'Vipengele katika istilahi za uthibitisho',
    'rattle-errors-bodies': 'Makosa katika miili ya vitendakazi',
    'rattle-errors-rs-contracts': 'Makosa katika mikataba ya lahaja ya Rust',
    'rattle-hello': 'Programu ya hello ya Rattle',
    'rattle-invariants': 'Visivyobadilika katika istilahi za uthibitisho',
    'rattle-linear': 'Aina za linear',
    'rattle-operations': 'Programu ya operesheni',
    'rattle-separate-a': 'Ukusanyaji tofauti',
    'rattle-slots': 'Nafasi kwa mkono',
    'rattle-stack': 'Mfano wa rundo',
    'rattle-word-frequency': 'Marudio ya maneno',
    'rust-borrowing': 'Azima mfuatano wa herufi',
    'rust-grade': 'Chapisha daraja',
    'rust-moved-value': 'Azima thamani iliyohamishwa',
    'rust-shapes': 'Maumbo na Option',
    'rust-total': 'Jumlisha viwango vitatu',
    'rust-total-checked': 'Kagua kila kujumlisha',
    'share-two-goals': 'Malengo mawili yaliyoachwa wazi',
    'share-with-nobody': 'Gawana na hakuna mtu',
    sift: 'Mradi wa sift',
    'sift-below-append': 'Ongeza lema ya indaksheni',
    'sift-count-small': 'Hesabu vipengee vidogo zaidi',
    'sift-keeps-equal': 'Hifadhi vipengee vilivyo sawa na kikomo',
    'sift-one-goal-left': 'Acha lengo moja wazi',
    'sift-skips-positions': 'Ruka kila nafasi ya pili',
    'sift-without-miss': 'Ondoa kifungu cha miss',
    'take-first': 'Chukua kutoka mbele',
    'three-propositions': 'Kauli tatu za mantiki',
    'withdraw-below-zero': 'Toa zaidi ya salio',
  },
  summaries: {
    'accept-order': 'Kitendakazi cha zoezi "Sawasawa kwenye kikomo", kama somo linavyokionyesha.',
    'accept-order-strict':
      'Kitendakazi hichohicho baada ya mtu kubadilisha <= kuwa <. Somo linasema kuwa bado kinafaulu. Faili imeandikwa kamili hapa, kwa sababu somo linaonyesha umbo la kwanza pekee.',
    'add-bonus-checked': 'Jibu "Kikague" la somo hilohilo.',
    'add-bonus-plain':
      'Kitendakazi cha kwanza cha somo "Njia tatu za kujibu": alama ya + ya kawaida kwenye u8 mbili, bila chochote kinachosema kwamba jumla inatoshea.',
    'add-bonus-requires': 'Jibu "Mwombe mwitaji" la somo hilohilo.',
    'add-bonus-wider':
      'Jibu la nne la somo "Njia tatu za kujibu", ambalo somo hulitoa kwa maneno: jumlisha u8 mbili kama u16. Somo linasema kwamba hili haliwezi kufurika.',
    'add-bonus-wrapping':
      'Jibu "Badilisha maana" la somo hilohilo. Somo linasema kwamba hakuna cha kuthibitisha, kwa hivyo kreti hii haina faili ya uthibitisho kabisa.',
    'add-ten':
      'Kitendakazi cha somo "Kitendakazi kinachoahidi: ensures", peke yake ndani ya kreti, chenye mbinu chaguo-msingi kama faili yake ya uthibitisho.',
    'answer-program':
      'Programu ya somo "Mishtuko (panic) na vitanzi visivyoisha": kitendakazi cha total chenye mkataba, na main inayochapisha jibu lake. Lazima ijengwe pamoja na uthibitisho wake, na ichapishe 42.',
    'antt-functions':
      'Vitendakazi viwili vya somo "AnTT kutoka sifuri", chini ya mstari unaoingiza nambari na viendeshaji viwili vinavyotumia.',
    'antt-sum':
      'Kile ambacho dokezo mwishoni mwa somo "Lema kwa indaksheni" kinaelezea, kwa kutumia AnTT pekee: mistari ya uingizaji, ubainishaji sum wa somo "Ubainishaji kuhusu orodha", na lema ya mwongozo wa AnTT yenyewe. antt hukagua faili bila --allow-holes, kwa hivyo pengo lolote lingeifanya ishindwe.',
    average: 'Jibu la somo "Mazoezi: wastani sahihi".',
    'average-plain-body':
      'Kile somo "Mazoezi: wastani sahihi" linachosema kuhusu mwili wa kawaida: (a + b) / 2 huacha lengo kwamba a + b haifuriki. Faili imeandikwa kamili hapa, kwa sababu somo linaonyesha mwili unaofanya kazi pekee.',
    'bridge-big-counter':
      'Ukurasa wa "Daraja" unasema kuwa Rattle huendelea kuhesabu kwa usahihi kwa kihesabio kikubwa zaidi, baada ya kuthibitisha kuwa jumla inatoshea. Hapa kihesabio ni u64, na kitendakazi kinamwomba mwitaji wake ukweli kwamba moja zaidi inatoshea.',
    'bridge-full-counter':
      'Kosa la pili la ukurasa wa "Daraja", ambalo ukurasa hauonyeshi msimbo wa Rattle: kihesabio katika u8 kinapata moja zaidi, na hakuna kinachosema kuwa kiko chini ya 255. Ukurasa unasema kuwa Rattle inakataa.',
    'bridge-max':
      'Programu ya Rattle ya ukurasa wa "Daraja": mfano wa mwongozo wa Rattle, katika sehemu nne ambazo ukurasa unaonyesha (msimbo, ahadi, maana, uthibitisho), zikiwa zimeunganishwa kama zilivyo kwenye mwongozo. Ukurasa unasema kuwa programu hujengwa msimbo unapotimiza ahadi.',
    'bridge-max-swapped':
      'Kosa la tatu la ukurasa wa "Daraja": majibu mawili ya max yamebadilishwa nafasi, kwa hivyo msimbo huchagua nambari ndogo zaidi na kuvunja ahadi. Ukurasa unasema kuwa Rattle inakataa. Uthibitisho umeachiwa mbinu chaguo-msingi hapa, ili kikusanyaji kitaje lengo linalobaki wazi.',
    'bridge-missing-plank':
      'Kosa la kwanza la ukurasa wa "Daraja", ambalo ukurasa hauonyeshi msimbo wa Rattle: kitendakazi kinasoma ubao kwa nambari inayotoka nje, na hakuna kinachosema kuwa daraja lina mbao nyingi hivyo. Ukurasa unasema kuwa Rattle haitaijenga. Somo "Kila kujumlisha ni swali" linasema kuwa lengo hupewa jina la orodha.',
    'bridge-plank-in-range':
      'Kitendakazi hichohicho pamoja na ukweli ambao ukurasa unaomba: nambari iko ndani ya daraja. Ukurasa unasema kuwa Rattle lazima ithibitishe hili kabla mtembeaji hajaenda kwenye ubao uliopo. Kifungu hiki ndicho cha somo "Kitendakazi kinachohitaji: requires".',
    'clear-both-clauses': 'Zoezi hilohilo likiwa na kifungu cha pili, na mwili unaoisafisha orodha kweli.',
    'clear-both-clauses-lazy':
      'Mkataba wenye vifungu vyote viwili na mwili unaoacha orodha ikiwa imejaa. Sasa ujenzi lazima ushindwe, kwenye kifungu `emptied`. Faili imeandikwa kamili hapa, kwa sababu hakuna somo linaloonyesha kitendakazi hiki.',
    'clear-count-only':
      'Zoezi "Tafuta pengo" la somo "Kabla na baada: now, old na new": mkataba unaohesabu pekee, ukiwa na mwili unaorudisha urefu na kuacha orodha ikiwa imejaa. Somo linasema kuwa kitendakazi kama hicho kingefaulu.',
    digits:
      'Kitendakazi cha zoezi "Kugawa kwa mbili", kama somo linavyokionyesha: hakina mkataba, kipimo wala kisichobadilika bado. Rattle inakikataa kama kilivyo, kwa sababu moja: hakuna kinachosema kuwa count + 1 inatoshea katika u32.',
    'digits-solved':
      'Jibu kamili la zoezi "Kugawa kwa mbili": kitendakazi hichohicho kikiwa na #[total], kipimo kinachotolewa na somo (n yenyewe), na kisichobadilika kinachoeleza kwa nini idadi inatoshea: count + n haizidi start. Faili zimeandikwa kamili hapa, kwa sababu somo linaomba kipimo kwa maneno pekee.',
    'find-lazy':
      'Jaribio la kwanza la mkataba wa find katika somo "Mikataba dhaifu", pamoja na mwili mvivu ambao somo huuweka chini yake. Somo linasema: "Hii inafaulu." Mstari ulio juu ya kitendakazi unaipa item_at maana yake, kama mfano wa Rattle yenyewe unavyofanya.',
    'find-lazy-both-clauses':
      'Mkataba halisi wa find, ukiwa na vifungu vyote viwili, kwenye mwili mvivu wa somo "Mikataba dhaifu". Somo linasema kuwa kifungu cha pili ndicho kinachozuia mwili mvivu, kwa hivyo ujenzi lazima ushindwe kwenye kifungu `miss`. Faili imeandikwa kamili hapa.',
    'hello-project':
      'Mradi wa somo "Tengeneza mradi wako mwenyewe", neno kwa neno: mistari miwili ya MODULE.bazel ikiwa na njia ya mashine hii badala ya /home/you/rattle/rattle, nakala ya .bazelversion ya Rattle, hello/BUILD.bazel na programu ya majaribio ya Rattle yenyewe. Amri ya somo lazima iuunde na kuuendesha, na programu lazima ichapishe hello.',
    'is-small': 'Kitendakazi cha somo hilohilo kinacholinganisha kwa ltb.',
    'is-sorted':
      'Kitendakazi cha somo "Kila kujumlisha ni swali", kinachotoka kwenye hazina ya Rattle. Somo linahesabu maswali matatu ndani yake na linasema kuwa yote matatu yanafuata kutoka kwenye kitanzi. Hapa kinasimama peke yake katika kreti, chenye mbinu chaguo-msingi na bila kisichobadilika.',
    largest:
      'Kitendakazi cha zoezi "Kipengee kikubwa zaidi", kama somo linavyokionyesha: hakina mkataba wala kisichobadilika bado.',
    'least-by-hand':
      'Kreti hiyohiyo `least`, ikiwa na uthibitisho wa mkono wa somo "Mazoezi: thibitisha min" kama faili nzima ya uthibitisho.',
    'least-default-tactic':
      'Kreti `least` ya masomo "Andika faili yako ya kwanza ya ubainishaji" na "Mazoezi: thibitisha min": msimbo, ubainishaji na faili ya Bazel kama masomo yanavyoonyesha, na mstari mmoja unaoomba mbinu chaguo-msingi kama faili nzima ya uthibitisho.',
    'least-swapped':
      'Kile ambacho somo "Mazoezi: thibitisha min" linamwambia msomaji ajaribu: kreti `least` ikiwa na matawi mawili ya min yaliyobadilishwa nafasi, ili irudishe nambari kubwa zaidi. Ujenzi lazima ushindwe, huku lengo `returns` likiwa wazi. Faili zimeandikwa kamili hapa, kwa sababu mwili si ule wa somo.',
    'pattern-any-some':
      'Mtego wa masomo "Kusema mambo ya kweli" na "Mikataba inayopotosha": jina la kawaida ndani ya mfumo (pattern). Vitendakazi vyote viwili vinarudisha Some(3), LIMIT ni 10, na masomo yanasema kuwa Rattle inaukubali bila onyo.',
    'pattern-equation':
      'Kifungu ambacho somo "Kusema mambo ya kweli" linakitoa badala yake, kwenye kitendakazi kinachorudisha thamani ya kudumu kweli.',
    'pattern-equation-other':
      'Kifungu hichohicho kwenye kitendakazi kinachorudisha Some(3). Ujenzi lazima ushindwe, jambo linalotofautisha mlinganyo na mfumo (pattern). Faili imeandikwa kamili hapa.',
    'rattle-bank':
      'Programu tests/first_programs/bank ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo tatu za faili zake. Hatua ya kwanza hujenga programu pamoja na uthibitisho wake. Ya pili ni jaribio la Rattle lenyewe, ambalo huendesha programu na kulinganisha hali yake na matokeo yake na yale ambayo hazina inatarajia.',
    'rattle-cancel':
      'Programu tests/programs/cancel ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo moja ya faili zake. Hatua ya kwanza hujenga programu pamoja na uthibitisho wake. Ya pili ni jaribio la Rattle lenyewe, ambalo huendesha programu na kulinganisha hali yake na matokeo yake na yale ambayo hazina inatarajia.',
    'rattle-cards':
      'Kreti tests/programs/impl_trait/cards ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo moja ya faili zake. Ujenzi hukagua mikataba ya kreti, uthibitisho wake na aina zake.',
    'rattle-cat':
      'Programu tests/programs/cat ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo moja ya faili zake. Hatua ya kwanza hujenga programu pamoja na uthibitisho wake. Ya pili ni jaribio la Rattle lenyewe, ambalo huendesha programu na kulinganisha hali yake na matokeo yake na yale ambayo hazina inatarajia.',
    'rattle-claims':
      'Kreti compiler/proving/proof-terms/tests/examples/claims ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo mbili za faili zake. Ujenzi hukagua mikataba ya kreti, uthibitisho wake na aina zake.',
    'rattle-clauses':
      'Kreti tests/programs/by_hand/clauses ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo nne za faili zake. Ujenzi hukagua mikataba ya kreti, uthibitisho wake na aina zake.',
    'rattle-counter':
      'Programu tests/programs/counter ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo mbili za faili zake. Hatua ya kwanza hujenga programu pamoja na uthibitisho wake. Ya pili ni jaribio la Rattle lenyewe, ambalo huendesha programu na kulinganisha hali yake na matokeo yake na yale ambayo hazina inatarajia.',
    'rattle-counters':
      'Kreti compiler/proving/proof-terms/tests/examples/scalars/counters ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo moja ya faili zake. Ujenzi hukagua mikataba ya kreti, uthibitisho wake na aina zake.',
    'rattle-elements':
      'Kreti compiler/proving/proof-terms/tests/examples/elements ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo mbili za faili zake. Ujenzi hukagua mikataba ya kreti, uthibitisho wake na aina zake.',
    'rattle-errors-bodies':
      'Jaribio la Rattle lenyewe la makosa katika tests/errors/bodies.rt, kama lilivyo kwenye hazina ya Rattle. Jaribio hufaulu tu ikiwa kikusanyaji kinakataa faili hiyo na kuchapisha maandishi halisi ya tests/errors/bodies.stderr. Kozi inaonyesha dondoo tatu za maandishi hayo.',
    'rattle-errors-rs-contracts':
      'Jaribio la Rattle lenyewe la makosa katika tests/errors/dialect/rs_contracts.rs, kama lilivyo kwenye hazina ya Rattle. Jaribio hufaulu tu ikiwa kikusanyaji kinakataa faili hiyo na kuchapisha maandishi halisi ya tests/errors/dialect/rs_contracts.stderr. Kozi inaonyesha dondoo moja ya maandishi hayo.',
    'rattle-hello':
      'Programu tests/programs/hello ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo moja ya faili zake. Hatua ya kwanza hujenga programu pamoja na uthibitisho wake. Ya pili ni jaribio la Rattle lenyewe, ambalo huendesha programu na kulinganisha hali yake na matokeo yake na yale ambayo hazina inatarajia.',
    'rattle-invariants':
      'Kreti compiler/proving/proof-terms/tests/examples/invariants ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo moja ya faili zake. Ujenzi hukagua mikataba ya kreti, uthibitisho wake na aina zake.',
    'rattle-linear':
      'Programu tests/programs/linear ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo tatu za faili zake. Hatua ya kwanza hujenga programu pamoja na uthibitisho wake. Ya pili ni jaribio la Rattle lenyewe, ambalo huendesha programu na kulinganisha hali yake na matokeo yake na yale ambayo hazina inatarajia.',
    'rattle-operations':
      'Programu tests/programs/operations ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo moja ya faili zake. Hatua ya kwanza hujenga programu pamoja na uthibitisho wake. Ya pili ni jaribio la Rattle lenyewe, ambalo huendesha programu na kulinganisha hali yake na matokeo yake na yale ambayo hazina inatarajia.',
    'rattle-separate-a':
      'Kreti tests/programs/separate/a ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo nne za faili zake. Ujenzi hukagua mikataba ya kreti, uthibitisho wake na aina zake.',
    'rattle-slots':
      'Kreti tests/programs/by_hand/slots ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo moja ya faili zake. Ujenzi hukagua mikataba ya kreti, uthibitisho wake na aina zake.',
    'rattle-stack':
      'Kreti tests/runner/stack ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo moja ya faili zake. Ujenzi hukagua mikataba ya kreti, uthibitisho wake na aina zake.',
    'rattle-word-frequency':
      'Programu tests/first_programs/word_frequency ya Rattle yenyewe, kama ilivyo kwenye hazina ya Rattle. Kozi inaonyesha dondoo moja ya faili zake. Hatua ya kwanza hujenga programu pamoja na uthibitisho wake. Ya pili ni jaribio la Rattle lenyewe, ambalo huendesha programu na kulinganisha hali yake na matokeo yake na yale ambayo hazina inatarajia.',
    'rust-borrowing':
      'Programu inayokopesha mfuatano wa herufi kwa & na &mut. Matokeo yake lazima yawe paneli iliyo chini yake.',
    'rust-grade':
      'Programu ya kwanza ya somo kuhusu Rust, kama rustc inavyoikusanya. Matokeo yake lazima yawe paneli iliyo chini yake, herufi kwa herufi.',
    'rust-moved-value':
      'Programu inayotumia mfuatano wa herufi baada ya kuutoa umiliki. rustc lazima iikatae kwa sababu hiyo: kosa E0382, ukopaji wa thamani iliyohamishwa `name`.',
    'rust-shapes':
      'Programu yenye struct, enum na Option kutoka somo kuhusu Rust. Matokeo yake lazima yawe paneli iliyo chini yake.',
    'rust-total':
      'Programu ya kuanzia ya zoezi, inayojumlisha viwango vitatu. Somo halionyeshi matokeo yake, kwa hivyo kisa hiki kinasema tu inachopaswa kuchapisha: 250 + 1,000 + 5.',
    'rust-total-checked':
      'Suluhu ya zoezi kwa kutumia checked_add, iliyokaguliwa kando na zoezi. Matokeo yake lazima yawe paneli iliyo chini yake: jumla inayotoshea, na None kwa ile isiyotoshea.',
    'share-two-goals':
      'Kitendakazi cha zoezi "Hesabu malengo". Somo linasema kuwa malengo mawili yanabaki wazi: kugawanya kunahitaji people isiwe 0, na jumla lazima itoshee katika u32.',
    'share-with-nobody':
      'Mkataba wa zoezi "Tambua tatizo", kwenye mwili unaotoa 0 wakati hakuna mtu wa kugawana naye. Somo linasema kuwa mkataba unaomba hicho hasa.',
    sift: 'Kreti nzima ya skills/rattle/SKILL.md ya Rattle, ambayo mradi wa mwisho wa kozi umejengwa juu yake. Faili ya uthibitisho ndiyo inayoonyeshwa na somo, ikiwa na fungu la uingizaji ambalo SKILL.md inasema ubandike mahali maoni yalipo.',
    'sift-below-append':
      'Kreti hiyohiyo ikiwa na lema ya somo "Lema kwa indaksheni" juu ya mbinu chaguo-msingi, na mstari wa somo unaoiongeza kwenye seti.',
    'sift-count-small':
      'Kreti hiyohiyo ikiwa na kitendakazi cha tatu cha zoezi "Panua kreti", na kisichobadilika kwa kitanzi chake kama somo linavyoelezea: idadi ya kufikia sasa pamoja na urefu wa below kwa vilivyobaki ni jibu la mwisho, na idadi pamoja na idadi ya vipengee vilivyobaki haizidi urefu wa orodha.',
    'sift-keeps-equal':
      'Badiliko la kwanza la "Sasa kivunje" katika somo "Uthibitisho, na kuuvunja": x < limit inakuwa x <= limit. Somo linasema kuwa small kisha inakuwa na lengo lililo wazi.',
    'sift-one-goal-left':
      'Kreti ya mradi wa mwisho bila jibu la kifungu `miss`. Somo "Uthibitisho, na kuuvunja" linasema kuwa mbinu chaguo-msingi hufanya kila kitu isipokuwa lengo hilo moja.',
    'sift-skips-positions':
      'Badiliko la pili la "Sasa kivunje": i += 1 inakuwa i += 2. Somo linasema kuwa find kisha inakuwa na lengo lililo wazi, lile la kisichobadilika.',
    'sift-without-miss':
      'Badiliko la tatu la "Sasa kivunje": find inapoteza kifungu chake `miss` na kurudisha None papo hapo, na uthibitisho unapoteza unachosema kuhusu find. Somo linasema kuwa hili linafaulu.',
    'take-first': 'Mkataba wa zoezi "Chukua kutoka mbele", kwenye mwili unaoondoa kipengee cha kwanza kwa Vec::remove.',
    'three-propositions':
      'Majibu matatu ya zoezi "Tafsiri kwenda AnTT", kila moja likiwa requires ya kitendakazi chenye kile kinachotajwa. Linaonyesha kuwa Rattle inasoma kila moja kama kauli.',
    'withdraw-below-zero':
      'Mkataba wa somo "Thamani za Rattle ndani ya mkataba" unaotoa, ukiwa na mwili unaotoa 0 wakati kiasi ni kikubwa kuliko salio. Somo linasema kuwa mkataba unaahidi 0 wakati huo.',
  },
};
