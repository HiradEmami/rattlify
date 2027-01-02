// Maneno ya ukurasa wa mwanzo. Majina yanabaki kama yalivyo katika kila lugha: Rattle, Stampede!, Anthropic.
import { plural } from '../../shared/plural.mjs';

export default {
  // Kile kisoma-skrini kinaita menyu yenye lugha nyingine
  language: 'Lugha',
  // Kitufe chenye mti mdogo, kuanzia 1 Desemba hadi 6 Januari. Kisoma-skrini pekee ndicho hukisoma.
  christmas: 'Mapambo ya Krismasi',
  projects: {
    mac: 'Tengeneza programu mahususi za Mac kwa Rattle (beta).',
    heading: 'Miradi ya chanzo huria ya Rattle',
    compiler: 'Chunguza kikusanyaji cha jamii na upate matoleo yaliyojengwa tayari.',
    packages: 'Tafuta vifurushi kwa mradi wako na udhibiti vitegemezi.',
    editor: 'Ona ni uthibitisho upi bado unahitaji kazi bila kuondoka kwenye kihariri chako.',
    exercises: 'Rekebisha programu ndogo na uthibitishe kuwa zinatimiza ahadi zake.',
    more: 'Zaidi kwenye <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Umefurahia Rattlify? Nyota husaidia wanafunzi wengine kuipata.',
    star: 'Weka nyota kwenye GitHub',
    follow: 'Fuata HiradEmami',
  },

  // Kwa kichupo cha kivinjari na injini za utafutaji
  title: 'Ijue Rattle',
  description:
    'Rattle ni lugha ya programu inayojenga programu yako tu baada ya ahadi zake kuthibitishwa. Itazame ikivuka daraja na lugha nyingine nne, zuia mkanyagano wa nambari, au jifunze katika kozi ya bure.',

  // Skrini ya kwanza. Yote yanapaswa kutoshea bila kusogeza, kwa hivyo yawe mafupi.
  first: {
    // Herufi kubwa sana, bora zisizidi 15. Kwenye simu zinagawanyika mistari miwili.
    heading: 'Ijue Rattle',
    about: 'Mwongozo usio rasmi wa Rattle, lugha ya Anthropic ya kuthibitisha kuwa msimbo unatimiza ahadi zake.',
    compiler: 'Ukaguzi wa kikusanyaji na upakuaji',
    bridge: 'Anza na daraja',
    how: 'Inafanyaje kazi?',
  },

  // Picha nne zinazoelekeza kwenye kurasa.
  // title: neno moja au mawili mafupi, bora yasiwe na herufi zaidi ya 12.
  // about: sentensi moja au mbili fupi, mistari mitatu kwenye picha.
  // short: maneno mawili au matatu, mstari mmoja. Skrini ndogo huonyesha hili badala ya "about".
  // go: kitufe, neno moja. Kisoma-skrini hukisoma pamoja na kichwa.
  tiles: {
    bridge: {
      title: 'Daraja',
      about: 'Lugha tano zinakutana na ubao uliokosekana. Ona kila moja inachofanya.',
      short: 'Ubao uliokosekana',
      go: 'Tazama',
    },
    game: { title: 'Mchezo', about: 'Stampede! Gusa nambari zinazovunja kanuni.', short: 'Stampede!', go: 'Cheza' },
    // Kitufe chake kiko kwenye "script", hapa chini. n: idadi ya masomo katika kozi
    course: {
      title: 'Kozi',
      about: (n) =>
        plural('sw', n, {
          one: `Somo ${n} fupi kwa yeyote aliyewahi kuandika msimbo kidogo.`,
          other: `Masomo ${n} mafupi kwa yeyote aliyewahi kuandika msimbo kidogo.`,
        }),
      short: (n) => plural('sw', n, { one: `Somo ${n} fupi`, other: `Masomo ${n} mafupi` }),
    },
    cheatsheet: {
      title: 'Rejea fupi',
      about: 'Tafuta mambo haraka, au ichapishe kama bango au pedi ya kipanya.',
      short: 'Tafuta haraka',
      go: 'Fungua',
    },
  },

  // Chini ya skrini ya kwanza
  introduction: {
    heading: 'Inafanyaje kazi?',
    // Kilicho ndani ya <span class="nb">…</span> huhamia mstari unaofuata pamoja, ikiwa kuna nafasi
    steps: [
      {
        title: 'Mtu huandika ahadi',
        text: '“Unapata nambari kubwa zaidi kati ya mbili.” Ni fupi, kwa hivyo mtu anaweza kukagua kuwa inaomba kitu sahihi.',
      },
      {
        title: 'Mtu huandika msimbo na uthibitisho',
        text: 'Huyo anaweza kuwa wewe au AI. Vyote viwili vinaweza kuwa virefu, lakini hakuna anayelazimika kusoma kila mstari.',
      },
      {
        title: 'Kompyuta hukagua uthibitisho',
        text: 'Uthibitisho unaonyesha kuwa msimbo unatimiza ahadi kwa kila nambari. <span class="nb">Jaribio hujaribu chache tu.</span>',
      },
    ],
    // Hukaa karibu na jina la faili, src/lib.rt
    example: 'Onyesho tu. Uthibitisho uko kwenye faili nyingine.',
    // Anwani tatu hujazwa na mjenzi wa tovuti
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle ni jaribio, kwa hivyo usijenge bidhaa halisi nayo bado. <strong>Mgeni hapa?</strong> Tazama <a href="${bridge}">daraja</a> kwanza, kisha cheza <a href="${game}">mchezo</a>, au tatua <a href="${puzzles}">mafumbo manane ya utulivu</a>. Kozi na rejea fupi ni za kuandika Rattle mwenyewe.`,
  },

  footer: 'Tovuti hii si rasmi. Anthropic haikuitengeneza wala kuikagua.',

  // Yanayobadilika unapotumia ukurasa
  script: {
    // Kitufe cha kozi: kabla ya somo la kwanza, na kwa mtu ambaye tayari amemaliza baadhi
    learn: 'Jifunze',
    goOn: 'Endelea',
    // Chini ya msimbo katika utangulizi. Kitufe huvunja msimbo na kuurekebisha tena.
    proved: '✓ Imethibitishwa. Unapata programu yako.',
    broken: '✗ Ahadi imevunjwa. Hakuna programu.',
    breakIt: 'Vunja msimbo',
    repairIt: 'Rekebisha msimbo',
  },
};
