// Maneno yote ya ukurasa "Lugha tano, daraja moja", kwa Kiswahili.
// Majina ya lugha, msimbo, na matokeo ya programu (undefined, IndexError, panicked, 1234) hubaki kama yalivyo.
import { plural } from '../../shared/plural.mjs';

export default {
  // kwenye kichupo cha kivinjari na matokeo ya utafutaji
  title: 'Lugha tano, daraja moja',
  description: 'Tuma lugha tano za programu kuvuka daraja lenye ubao uliokosekana na utazame kila moja inachofanya.',
  // husomwa kwa sauti: jina la menyu yenye lugha nyingine za tovuti hii
  language: 'Lugha',
  // husomwa kwa sauti: vitufe vitano, kimoja kwa kila lugha ya programu
  chooseLanguage: 'Chagua lugha',

  // Daraja lenye ubao uliokosekana, juu ya ukurasa
  bridge: {
    title: 'Lugha tano za programu zinapita kwenye daraja',
    intro:
      'Daraja ni orodha ya vitu vitano, kimoja kwenye kila ubao. Chagua ubao, au telezesha juu yake, na utazame. Hakuna ubao wa 6.',
    // hukaa chini ya kichwa kwenye simu, badala ya maandishi ya juu. Yawe mafupi: herufi zisizozidi 70
    shortIntro: 'Daraja ni orodha ya vitu vitano. Hakuna ubao wa 6.',
    rattle:
      'Mpya ni Rattle. Humo, lazima uthibitishe kuwa msimbo unafanya kile unachoahidi, la sivyo hauwi programu kamwe.',
    // hukaa mbele ya mbao sita, ambazo ni vitufe vyenye nambari 1 hadi 6
    sendEveryone: 'Tuma wote kwenye ubao',
    hint: 'Telezesha kwenye mbao, au pangusa picha.',
    realLife:
      'Hili hutokea katika maisha halisi. Mwaka 2014 hitilafu iliyoitwa <a href="heartbleed">Heartbleed</a> ilifanya kile C inachofanya hapa: ilisoma zaidi ya mwisho wa data yake. Iliwaruhusu washambuliaji kuchukua manenosiri na funguo za siri kutoka kwa seva za wavuti bila kuacha alama.',

    // husomwa kwa sauti kwa mbao 1 hadi 5, na ya sita
    plank: (n) => `Ubao wa ${n}`,
    missingPlank: 'Ubao wa 6, haupo',

    // Watembeaji huenda kwenye ubao uliopo, 1 hadi 5. Rattle lazima ithibitishe kwanza
    found: (n) => `Ubao wa ${n} upo. Hakuna tatizo lolote.`,
    foundWithProof: (n) => `Ilithibitisha kuwa ubao wa ${n} upo, kisha ikavuka. Jibu lile lile, kuanza baadaye.`,

    // Watembeaji huenda kwenye ubao wa 6. Kila maandishi yana nafasi ya takriban herufi 130
    missing: {
      ts: 'Inatembea tu hewani. Hakuna kosa. Inasema tu “hakuna kitu hapa”, na kinachotumia baadaye kinakosea kimyakimya.',
      py: 'Inaanguka, na wavu unaidaka. Unagundua wakati programu inaendeshwa.',
      rs: 'Inapiga breki ghafla na kusimama. Unagundua wakati programu inaendeshwa.',
      c: 'Inatembea usingizini hadi nyumba ya jirani na kuchukua inachokuta. Hakuna kosa.',
      ra: '“Je, kuna ubao wa 6? Thibitisha,” linasema lango. Hakuna anayeweza, kwa hivyo programu haijengwi kamwe.',
    },
    // kile Rattle hujibu kwa herufi kubwa, ambapo nyingine huonyesha undefined, IndexError, panicked na 1234
    wontBuild: 'Haijengwi',

    // kwenye kibao kidogo cha mbao juu ya lango la Rattle, limefungwa na limefunguliwa. Fupi zaidi ni bora
    prove: 'Thibitisha',
    proved: 'Thabiti',

    // husomwa kwa sauti: mtembeaji mmoja na matokeo yake, na sentensi yake ya juu
    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    // husomwa kwa sauti: zote tano kwa pamoja
    allFound: (n, value) => `Ubao wa ${n}: zote tano zinarudi na ${value}.`,
    allMissing: 'Ubao wa 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Haijengwi.',

    soundOn: 'Washa sauti',
    soundOff: 'Zima sauti',
  },

  // Vihesabio vitano vyenye magurudumu madogo ya nambari. Vimejaa, na mtembeaji mmoja zaidi anakuja
  counter: {
    title: 'Kihesabio cha ushuru kimeishiwa nambari',
    small:
      'Kihesabio kidogo huishia 255. C, Rust na Rattle hutumia kimoja hapa, na kimejaa. Python na TypeScript huhesabu juu zaidi kwa chaguo-msingi. Sasa mtembeaji mmoja zaidi anakuja.',
    big: 'Sasa kila moja inapata kihesabio kikubwa, kimewekwa 9,007,199,254,740,992. Kuanzia nambari hii, nambari za kawaida za TypeScript haziwezi tena kuongeza moja.',

    // vitufe, viwili kando ya vingine hata kwenye simu nyembamba: herufi zisizozidi 20
    add: 'Ingiza mmoja zaidi',
    again: 'Onyesha tena',
    tryBig: 'Jaribu nambari kubwa',
    trySmall: 'Rudi kwenye 255',

    waiting: 'Inasubiri langoni.',
    // kibandiko kwenye kihesabio cha Rattle, herufi zisizozidi 12
    prove: 'Thibitisha',
    // mbele ya vihesabio viwili vya Rust: toleo la majaribio na toleo kamili. Herufi zisizozidi 9
    testVersion: 'Jaribio',
    finishedVersion: 'Kamili',

    // Kile kila lugha hufanya
    withSmall: {
      ts: { result: 'inaendelea kuhesabu', why: 'Nambari zake za kawaida hupita 255 kwa mbali.' },
      py: { result: 'inaendelea kuhesabu', why: 'Nambari zake kamili haziishiwi nafasi kamwe.' },
      rs: { result: 'inategemea', why: 'Toleo lake la majaribio husimama na kosa. Toleo lake kamili hurudi sifuri.' },
      c: { result: 'inarudi sifuri', why: 'Kihesabio huzunguka na hakuna anayeambiwa.' },
      ra: { result: 'haijengwi', why: 'Hakuna nafasi ya mmoja zaidi, kwa hivyo programu haijengwi kamwe.' },
    },
    withBig: {
      ts: { result: 'haikusogea', why: 'Nambari hii na inayofuata zinaonekana sawa kwake. Hakuna kosa.' },
      py: { result: 'sahihi', why: 'Nambari zake hukua kadri zinavyohitaji.' },
      rs: { result: 'sahihi', why: 'Kwa kihesabio kikubwa zaidi.' },
      c: { result: 'sahihi', why: 'Kwa kihesabio kikubwa zaidi.' },
      ra: { result: 'sahihi', why: 'Kwa kihesabio kikubwa zaidi, baada ya kuthibitisha kuwa jumla inatoshea.' },
    },
    named: (name, result) => `${name}: ${result}`,
    // husomwa kwa sauti, tano mfululizo
    spoken: (name, result) => `${name}: ${result}.`,
  },

  // Kakiti mbili zenye nambari 3 na 7. Taji ni la kubwa zaidi, lakini msimbo una kosa
  judge: {
    title: 'Hakuna kinachoanguka, na jibu ni lisilo sahihi',
    wrong:
      'Kazi ni kuivisha taji nambari kubwa zaidi. Hapa x ni 3 na y ni 7, lakini msimbo unasema: ikiwa x ni ndogo kuliko y, jibu x. Lo. Mtu alibadilisha majibu hayo mawili. Buruta taji hadi kakiti nyingine ili kurekebisha.',
    right:
      'Kazi ni kuivisha taji nambari kubwa zaidi. Hapa x ni 3 na y ni 7, na sasa msimbo unasema: ikiwa x ni ndogo kuliko y, jibu y. Taji limekaa juu ya 7. Liburute nyuma ili kuona kosa tena.',
    // vitufe viwili
    withMistake: 'Lenye kosa',
    corrected: 'Limerekebishwa',
    // husomwa kwa sauti: kile mchoro unaonyesha
    drawing: 'Kakiti mbili, ndogo yenye lebo 3 na ndefu yenye lebo 7, na taji la dhahabu.',

    // Lugha tano ni majaji. Kila moja hushikilia kibao chenye 3 au 7, na Rattle yenye La. Fupi sana: herufi 2 au 3
    no: 'La',
    // husomwa kwa sauti: kilicho kwenye kibao cha jaji
    sign: (name, answer) => `${name} anainua: ${answer}`,
    wrongVerdict:
      'Majaji wanne wanavisha taji ile ndogo. Programu iliendeshwa, hakuna kilichoanguka na hakuna aliyeonywa. Rattle pekee ndiyo inakataa. Mtu alikuwa ameandika ahadi, “jibu ni nambari kubwa zaidi”, na msimbo unaivunja.',
    rightVerdict:
      'Badilisha tena majibu hayo mawili na wote watano wanakubaliana na 7. Rattle hukagua msimbo dhidi ya ahadi tena, na wakati huu programu inajengwa.',
  },

  // Anga la nyota 65,536, na mojawapo ni hitilafu.
  stars: {
    title: 'Moja ya nyota hizi 65,536 ni hitilafu',
    intro:
      'Kila nyota ni jozi moja ya nambari unazoweza kukipa kipande kile kidogo cha msimbo, kuanzia 0 na 0 hadi 255 na 255. Wakati huu ni sahihi kwa kila jozi isipokuwa moja. Jaribio hukagua nyota moja. Sugua anga ili kujaribu nyota unazogusa, na ujaribu kuipata.',
    // vitufe vinne. Vitatu hukaa kando ya vingine hata kwenye simu: herufi zisizozidi 16
    oneTest: 'Jaribio 1',
    hundredTests: 'Majaribio 100',
    prove: 'Thibitisha',
    again: 'Ficha hitilafu',
    // husomwa kwa sauti: kile mchoro unaonyesha
    drawing: 'Anga la usiku lenye nyota 65,536. Kila nyota inawakilisha jozi moja inayowezekana ya maingizo.',

    noTests: 'Hakuna majaribio yaliyoendeshwa bado.',
    newBug: 'Hitilafu mpya imejificha. Hakuna majaribio yaliyoendeshwa bado.',
    // kiasi gani cha anga kimekaguliwa: 0.0015%, 0.15% au 12.5%
    share: (part, digits) =>
      part.toLocaleString('sw', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    // nyota moja ilijaribiwa. Inawakilisha nambari x na y, na answer ni kubwa zaidi
    oneTested: (x, y, answer, tests, share) =>
      `Kubwa zaidi kati ya ${x} na ${y}? Ilisema ${answer}. Sahihi. Umekagua ${tests.toLocaleString('sw')} kati ya 65,536, yaani ${share}.`,
    hundredTested: (tests, share) =>
      `Majaribio 100 nasibu, yote sahihi. Umekagua ${tests.toLocaleString('sw')} kati ya 65,536, yaani ${share}. Hitilafu bado ipo huko.`,
    // mtu anaposugua anga
    rubbed: (tests, share) =>
      plural('sw', tests, {
        one: `Jaribio 1, sahihi. Hiyo ni ${share} ya anga. Hitilafu bado ipo huko.`,
        other: `Majaribio ${tests.toLocaleString('sw')}, yote sahihi. Hiyo ni ${share} ya anga. Hitilafu bado ipo huko.`,
      }),
    found: (tests) =>
      plural('sw', tests, {
        one: 'Umeipata kwa bahati baada ya jaribio 1!',
        other: `Umeipata kwa bahati baada ya majaribio ${tests.toLocaleString('sw')}!`,
      }),
    // huja nyuma ya sentensi ya juu ilipopatikana haraka
    unlikely: 'Uwezekano ulikuwa mdogo sana kwako.',
    // kwenye kibao kidogo karibu na hitilafu, katika mistari miwili. wrong ni nambari ndogo zaidi
    bug: (x, y, wrong) => `Kubwa zaidi kati ya ${x} na ${y}?<br>Ilisema ${wrong}. Kosa!`,
    proving: 'Inathibitisha: kila nyota kwa wakati mmoja.',
    proofFails:
      'Uthibitisho unashindwa, kwa hivyo programu haijengwi kamwe. Kompyuta inaweza pia kujaribu nyota zote 65,536 kwa kufumba na kufumbua, lakini nambari kubwa zaidi huunda jozi nyingi mno. Uthibitisho huzifunika zote. Sehemu ngumu: mtu alilazimika kuandika ahadi na uthibitisho.',
  },

  // Jedwali: makosa matatu, na wakati kila lugha inakuambia kuyahusu
  when: {
    title: 'Unagundua lini?',
    intro:
      'Makosa yale yale matatu, yamepangwa kulingana na wakati mtu anakuambia kuyahusu. Nambari mbaya huonekana tu wakati programu inaendeshwa, kama chaguo lako la ubao.',
    // safuwima nne
    mistake: 'Kosa',
    before: 'Kabla haijaendeshwa',
    during: 'Wakati inaendeshwa',
    never: 'Hakuna anayekuambia',
    // zile zile tatu, husomwa kwa sauti mbele ya kila kisanduku
    spokenBefore: 'Kabla haijaendeshwa:',
    spokenDuring: 'Wakati inaendeshwa:',
    spokenNever: 'Hakuna anayekuambia:',
    // safumlalo tatu
    plank: { title: 'Ubao uliokosekana', text: 'Kuomba kipengele cha 6 katika orodha ya vitano.' },
    counter: {
      title: 'Kihesabio kilichojaa',
      text: 'Kuongeza 1 kwenye 255. Python na TypeScript huendelea tu kuhesabu hadi 256, kwa hivyo si kosa humo.',
    },
    crown: {
      title: 'Taji lisilo sahihi',
      text: 'Msimbo unaoendeshwa vyema na kuchagua nambari ndogo zaidi. Rattle inalishika tu kwa sababu mtu aliandika ahadi. Jaribio lingeweza kulishika katika nyingine, lakini hapa hakuna aliyeandika jaribio.',
    },
    // kwa herufi ndogo chini ya jina Rust
    testVersion: 'toleo la majaribio',
    finishedVersion: 'toleo kamili',
    // hukaa pekee katika kisanduku ambapo hakuna lugha inayofaa
    noOne: 'Hakuna',
    others:
      'Tulichagua makosa matatu ambayo mara nyingi hupita bila kuonekana. TypeScript na Rust hushika mengine mengi kabla programu haijaendeshwa, kama kuchanganya maandishi na nambari. Na ukiandika nambari mbaya moja kwa moja kwenye msimbo, Rust pia inakataa kuijenga.',
    honest:
      'Tuliendesha lugha zote tano sisi wenyewe. Kwa Rattle, tulijenga kikusanyaji chake kutoka chanzo cha Anthropic na kukipa makosa hayo matatu. Kilikataa kila moja. Rattle imetengenezwa na Anthropic.',
  },

  // Gharama ya Rattle, na programu ndogo ile ile katika lugha tano
  price: {
    title: 'Kwa nini basi si kila mtu anatumia Rattle?',
    intro:
      'Kwa sababu uthibitisho ni kazi, na kwa sababu Rattle ni jaribio. Watengenezaji wake wanasema ina mianya inayojulikana, kuwa hawaidumishi, na kuwa hakuna anayepaswa kuitumia kwa bidhaa halisi. Hapa chini kuna msimbo unaochagua nambari kubwa zaidi. Toleo la Rattle ni mfano kutoka mwongozo wake wenyewe, umepangwa hapa katika sehemu zake nne.',
    // nambari tatu kubwa zenye maandishi karibu na kila moja. hours ni nambari ya kwanza, nyingine ni 1 na 0
    hours: 'Saa 4–6',
    hoursText:
      'kujenga Rattle kutoka chanzo. Unaweza kuruka hatua hiyo kwa <a href="compiler">upakuaji wa Rattlify kwa x86-64 Linux</a>.',
    computersText:
      'aina ya kompyuta ambayo programu zake huendeshwa: kompyuta ya biti 64 yenye Linux. Hakuna Windows, hakuna Mac, hakuna simu. Nyingine huendeshwa karibu kila mahali.',
    packagesText:
      'makusanyo ya umma ya sehemu zilizotengenezwa tayari, ambazo watayarishaji programu huita vifurushi. Nyingine nne zina makubwa sana.',
    // juu ya kila kipande cha msimbo, n ni idadi ya mistari yake
    lines: (name, n) => plural('sw', n, { one: `${name}, mstari 1`, other: `${name}, mistari ${n}` }),
    // karibu na sehemu nne za msimbo wa Rattle. "larger" ni jina katika msimbo huu, kwa hivyo linabaki kwa Kiingereza
    parts: {
      code: 'Msimbo',
      promise: 'Ahadi inayoitoa',
      meaning: 'Maana ya “larger”',
      proof: 'Uthibitisho kuwa inaitimiza',
    },
  },

  // Kadi tano mwishoni: kila lugha inafaa kwa nini
  pick: {
    title: 'Utume ipi kuvuka?',
    intro:
      'Rattle ndiyo pekee hapa inayozuia makosa yote matatu kabla programu haijakuwepo. Gharama yake: mtu lazima aandike ahadi na uthibitisho, na Rattle bado ni jaribio tu.',
    cards: {
      ts: 'Tovuti na programu za wavuti. Hugeuka kuwa JavaScript, ambayo kila kivinjari huiendesha, na hushika mikanganyiko unapoandika.',
      py: 'Hati za amri, data na AI. Njia ya haraka zaidi kutoka wazo hadi kitu kinachofanya kazi.',
      rs: 'Programu za haraka zinazopaswa kubaki salama, na ambazo watu halisi watazitumia leo.',
      c: 'Vifaa vidogo, mifumo ya uendeshaji na kiasi kikubwa cha msimbo ambao tayari umeandikwa nayo.',
      ra: 'Kujifunza na kujaribu mambo. Ikiwa AI inaandika msimbo, uthibitisho unaweza kuukagua. Usiitumie kwa bidhaa halisi.',
    },
  },

  footer: {
    start: 'Nenda kwenye ukurasa wa mwanzo',
    title: 'Jinsi hili lilivyokaguliwa',
    notes: [
      'Tuliendesha makosa hayo kweli tarehe 18 Desemba 2026, kwa Python 3.12, Node 24 (kwa TypeScript), Rust 1.100 na clang 19 (kwa C). Nambari mbaya iliingia kutoka nje wakati kila programu ikiendelea. Matokeo kwenye ukurasa huu ndiyo yaliyotoka. Katika C, kusoma zaidi ya mwisho kunaweza kufanya chochote: hapa ilirudisha nambari iliyohifadhiwa jirani, na siku nyingine inaweza kuanguka.',
      'Tuliendesha Rattle kweli tarehe 29 Desemba 2026, kwa kikusanyaji tulichokijenga kutoka chanzo cha Anthropic. Tuliandika kila moja ya makosa matatu kama programu ndogo katika Rattle. Kikusanyaji kilikataa yote matatu, na kilijenga kila moja mara tu kosa liliporekebishwa. <a href="checked">Ripoti</a> ina maneno ya kikusanyaji chenyewe. Mengine yaliyobaki ambayo ukurasa huu unasema kuhusu Rattle yanatoka kwenye <a href="guide">mwongozo wake</a>, <a href="reference">rejea yake</a> na <a href="trust">orodha yake ya kile unachopaswa kuamini</a>.',
      'Kila kitu hapa kinatumia mipangilio chaguo-msingi ya kila lugha. Chaguo kali zaidi zipo. TypeScript inaweza kuonyesha vipengele vya orodha vinavyokosekana kabla programu haijaendeshwa, na faili ya mipangilio inayoandika kwa miradi mipya sasa inawasha hilo. Zana zinazojenga C zina hali za ukaguzi. Toleo la majaribio la Rust (debug) husimama kihesabio kikijaa, na toleo lake kamili (release) linaweza kuambiwa lifanye vivyo hivyo.',
      'Rattle pia ina hali nyepesi zaidi inayofanana na Rust. Humo, kipengele cha orodha kilichokosekana au kihesabio kilichojaa husimamisha programu tu wakati inaendeshwa.',
      'Zana za uthibitisho zilizo kando zipo kwa Rust (Verus, Kani) na kwa C (Frama-C).',
      'Uthibitisho hufunika tu kile ambacho mtu aliandika. Ikiwa ahadi ni potofu, programu iliyothibitishwa pia ni potofu.',
      'Ukurasa huu si rasmi. Anthropic, kampuni inayotengeneza Rattle, haikuutengeneza wala kuukagua.',
    ],
  },
};
