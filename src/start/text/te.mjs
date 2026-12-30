// The words of the start page in Telugu. Names stay as they are: Rattle, Stampede!, Anthropic.
import { plural } from '../../shared/plural.mjs';

export default {
  // What a screen reader calls the menu with the other languages
  language: 'భాష',
  // The button with the little tree, from 1 December to 6 January. Only a screen reader says it.
  christmas: 'క్రిస్మస్ అలంకరణలు',
  projects: {
    heading: 'ఓపెన్-సోర్స్ Rattle ప్రాజెక్టులు',
    compiler: 'కమ్యూనిటీ కంపైలర్‌ను అన్వేషించు మరియు ముందుగా బిల్డ్ చేసిన వెర్షన్‌లను కనుగొను.',
    packages: 'నీ ప్రాజెక్ట్ కోసం ప్యాకేజీలను కనుగొను మరియు డిపెండెన్సీలను నిర్వహించు.',
    editor: 'నీ ఎడిటర్‌ను వదలకుండానే ఏ నిరూపణలకు ఇంకా పని అవసరమో చూడు.',
    exercises: 'చిన్న ప్రోగ్రామ్‌లను సరిచేసి, అవి తమ వాగ్దానాలను నిలబెట్టుకుంటాయని నిరూపించు.',
    more: '<bdi>Awesome Rattle</bdi> లో మరిన్ని',
  },
  community: {
    invite: 'Rattlify నచ్చిందా? ఒక స్టార్ ఇతర అభ్యాసకులు దీన్ని కనుగొనడానికి సహాయపడుతుంది.',
    star: 'GitHub లో స్టార్ ఇవ్వు',
    follow: 'HiradEmami ని అనుసరించు',
  },

  // For the browser's tab and for search engines
  title: 'Rattle పరిచయం',
  description:
    'Rattle అనేది నీ ప్రోగ్రామ్ చేసిన వాగ్దానాలు నిరూపించబడిన తర్వాతే దాన్ని బిల్డ్ చేసే ప్రోగ్రామింగ్ భాష. మరో నాలుగు భాషలతో కలిసి ఇది ఒక వంతెన దాటడం చూడు, సంఖ్యల తొక్కిసలాటను ఆపు, లేదా ఉచిత కోర్సులో నేర్చుకో.',

  // The first screen. All of it has to fit without scrolling, so keep it about as short as in English.
  first: {
    // The very big letters, best not more than 15. On a phone they break into two lines.
    heading: 'Rattle పరిచయం',
    about: 'కోడ్ తన వాగ్దానాలను నిలబెట్టుకుంటుందని నిరూపించే Anthropic భాష Rattle కోసం అనధికారిక గైడ్.',
    compiler: 'కంపైలర్ తనిఖీలు మరియు డౌన్‌లోడ్',
    bridge: 'వంతెనతో మొదలుపెట్టు',
    how: 'ఇది ఎలా పనిచేస్తుంది?',
  },

  // The four pictures that lead to the pages.
  tiles: {
    bridge: {
      title: 'వంతెన',
      about: 'ఐదు భాషలు ఒక బల్ల లేని వంతెనను ఎదుర్కొంటాయి. ఒక్కొక్కటి ఏం చేస్తుందో చూడు.',
      short: 'లేని బల్ల',
      go: 'చూడు',
    },
    game: { title: 'ఆట', about: 'Stampede! నియమాన్ని ఉల్లంఘించే సంఖ్యలపై నొక్కు.', short: 'Stampede!', go: 'ఆడు' },
    // Its button is in "script", below. n: how many lessons the course has
    course: {
      title: 'కోర్సు',
      about: (n) =>
        plural('te', n, {
          one: `ఇంతకుముందు కొద్దిగా కోడ్ రాసిన ఎవరికైనా ${n} చిన్న పాఠం.`,
          other: `ఇంతకుముందు కొద్దిగా కోడ్ రాసిన ఎవరికైనా ${n} చిన్న పాఠాలు.`,
        }),
      short: (n) => plural('te', n, { one: `${n} చిన్న పాఠం`, other: `${n} చిన్న పాఠాలు` }),
    },
    cheatsheet: {
      title: 'చీట్ షీట్',
      about: 'వివరాలను వెంటనే చూడు, లేదా పోస్టర్‌గా, మౌస్ ప్యాడ్‌గా ప్రింట్ చేయి.',
      short: 'వెంటనే చూడు',
      go: 'తెరువు',
    },
  },

  // Below the first screen
  introduction: {
    heading: 'ఇది ఎలా పనిచేస్తుంది?',
    // What stands in <span class="nb">…</span> moves to the next line together, if there is room for it
    steps: [
      {
        title: 'ఎవరో ఒకరు వాగ్దానం రాస్తారు',
        text: '“నీకు రెండు సంఖ్యలలో పెద్దది వస్తుంది.” ఇది చిన్నదిగా ఉంటుంది, కాబట్టి అది సరైనదే అడుగుతోందో లేదో మనిషి తనిఖీ చేయగలడు.',
      },
      {
        title: 'ఎవరో ఒకరు కోడ్ మరియు నిరూపణ రాస్తారు',
        text: 'అది నువ్వు కావచ్చు లేదా AI కావచ్చు. రెండూ పొడవుగా ఉండవచ్చు, కానీ ప్రతి లైను ఎవరూ చదవాల్సిన అవసరం లేదు.',
      },
      {
        title: 'కంప్యూటర్ నిరూపణను తనిఖీ చేస్తుంది',
        text: 'ప్రతి సంఖ్యకూ కోడ్ ఆ వాగ్దానాన్ని నిలబెట్టుకుంటుందని నిరూపణ చూపిస్తుంది. <span class="nb">ఒక పరీక్ష కొన్నింటిని మాత్రమే ప్రయత్నిస్తుంది.</span>',
      },
    ],
    // Stands next to the name of the file, src/lib.rt
    example: 'కేవలం డెమో మాత్రమే. నిరూపణ మరో ఫైల్‌లో ఉంది.',
    // The three addresses are filled in by the builder
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle ఒక ప్రయోగం, కాబట్టి దీనితో ఇంకా అసలు ఉత్పత్తులను తయారు చేయకు. <strong>ఇక్కడ కొత్తవా?</strong> ముందు <a href="${bridge}">వంతెనను</a> చూడు, ఆపై <a href="${game}">ఆట</a> ఆడు, లేదా <a href="${puzzles}">ఎనిమిది ప్రశాంత పజిల్స్</a> పరిష్కరించు. స్వయంగా Rattle రాయడానికి కోర్సు మరియు చీట్ షీట్ ఉన్నాయి.`,
  },

  footer: 'ఈ సైట్ అనధికారికమైనది. Anthropic దీన్ని తయారు చేయలేదు లేదా తనిఖీ చేయలేదు.',

  // What changes while you use the page
  script: {
    // The button of the course: before the first lesson, and for somebody who has already finished some
    learn: 'నేర్చుకో',
    goOn: 'కొనసాగించు',
    // Below the code in the introduction. The button breaks the code and repairs it again.
    proved: '✓ నిరూపితమైంది. నీ ప్రోగ్రామ్ సిద్ధం.',
    broken: '✗ వాగ్దానం తప్పింది. ప్రోగ్రామ్ లేదు.',
    breakIt: 'కోడ్‌ను చెడగొట్టు',
    repairIt: 'కోడ్‌ను సరిచేయి',
  },
};
