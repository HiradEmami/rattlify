// Ang pahina para sa mga poster, desk mat, mouse pad at papel, at ang mga salitang nakasulat sa mismong mga print.
export default {
  title: 'Rattle para sa pader at mesa mo',
  description:
    'Ang cheat sheet ng Rattle bilang poster, desk mat, mouse pad, at isang papel. Pumili ng estilo, i-download, at i-print.',
  language: 'Wika',

  top: {
    home: 'Unang pahina',
    intro:
      'Ilabas ang cheat sheet mula sa screen mo. I-download ang PDF para sa printer o copy shop, o ang larawang PNG para sa online shop.',
    how: 'Paano ito i-print',
    prints: 'Mga print',
    labels: { poster: 'Poster', 'desk-mat': 'Desk mat', 'mouse-pad': 'Mouse pad', sheet: 'Isang papel' },
  },

  styles: { bright: 'Maliwanag', dark: 'Madilim', plain: 'Simple' },

  button: (format, print, size) => `${format}, ${print}, ${size}`,

  poster: {
    title: 'Poster',
    about:
      'Sampu sa labinlimang talahanayan, ang mga kailangan mo araw-araw. Isabit sa tabi ng screen mo. A2 ito, kaya 42 × 59.4 cm (16.5 × 23.4 pulgada). Puwede mo rin itong i-print nang mas malaki, bilang A1, at mananatiling malinaw. Sa A3, liliit ang mga titik. Mas kaunting tinta ang kailangan ng simple.',
    names: { bright: 'maliwanag na poster', dark: 'madilim na poster', plain: 'simpleng poster' },
    pictures: {
      bright:
        'Ang poster na may ginintuang langit, at ang mga talahanayan sa mga patong ng kayumangging bato sa ibaba nito.',
      dark: 'Ang poster sa gabi, na may buwan at mga bituin.',
      plain: 'Ang poster na itim sa puti. Tanging ang tauhan at ang code ang may kulay.',
    },
  },
  'desk-mat': {
    title: 'Desk mat',
    about:
      'Ang buong cheat sheet sa ilalim ng keyboard mo, 90 × 40 cm (35.4 × 15.7 pulgada). Nasa itaas ang mga salita. Ilagay ang keyboard mo sa harapang gilid, at mababasa mo ang halos lahat ng mga ito.',
    names: { bright: 'maliwanag na desk mat', dark: 'madilim na desk mat' },
    pictures: {
      bright: 'Ang maliwanag na desk mat, na may keyboard at mouse sa ibabang bahagi nito.',
      dark: 'Ang madilim na desk mat, na may keyboard at mouse sa ibabang bahagi nito.',
    },
  },
  'mouse-pad': {
    title: 'Mouse pad',
    about: 'Mga pangako, marka, pangalan, at lohika, sa 23.5 × 19.7 cm (9.25 × 7.75 pulgada).',
    names: { bright: 'maliwanag na mouse pad', dark: 'madilim na mouse pad' },
    pictures: {
      bright: 'Ang maliwanag na mouse pad: apat na talahanayan, at ang bangin sa ibaba nila.',
      dark: 'Ang madilim na mouse pad: apat na talahanayan, at ang bangin sa ibaba nila.',
    },
  },
  sheet: {
    title: 'Isang papel',
    about:
      'Ang buong cheat sheet sa magkabilang mukha ng isang papel na A4. Mas maganda ang madilim sa screen kaysa sa papel.',
    names: { bright: 'maliwanag na papel', dark: 'madilim na papel', plain: 'simpleng papel' },
    pictures: {
      bright: 'Ang maliwanag na papel, unang pahina.',
      dark: 'Ang madilim na papel, unang pahina.',
      plain: 'Ang simpleng papel, unang pahina.',
    },
    secondPage: 'Pangalawang pahina.',
  },

  how: {
    title: 'Paano ito i-print',
    home: {
      title: 'Sa bahay',
      text: 'Mag-download ng PDF mula sa <a href="#sheet">Isang papel</a> at i-print sa magkabilang mukha. Kung hindi A4 ang papel mo, piliin ang “fit to page”. Masyadong malaki ang poster at desk mat para rito: magiging napakaliit ng mga titik nila.',
    },
    copyShop: {
      title: 'Sa copy shop',
      text: 'Dalhin ang PDF ng poster at humingi ng A2 o A1. Sa US, humingi ng 18 × 24 pulgada. Kung may puting gilid, puwede nilang gupitin iyon, pati hanggang 5&nbsp;mm (0.2&nbsp;pulgada) ng larawan. Walang salitang mawawala.',
    },
    online: {
      title: 'Online',
      text: 'Karaniwang larawan ang hinihingi ng mga website na nagpi-print ng mat at mouse pad, kaya i-upload ang PNG. Pumili ng sukat na malapit sa amin, at tingnan ang preview bago magbayad: dapat naroon lahat ng salita.',
    },
    colours:
      'Medyo mas malabo ang kulay sa papel at tela kaysa sa screen. Kung hindi magamit ng shop ang PDF, ibigay sa kanila ang PNG.',
  },

  end: {
    unofficial:
      'Hindi opisyal ang site na ito. Hindi ito ginawa o sinuri ng Anthropic. Bagong-bago pa ang Rattle, at nagbabago pa rin ang syntax ng kontrata nito, kaya tingnan ang petsa sa print mo.',
    code: (repository, license) =>
      `Galing sa <a href="${repository}">opisyal na repository</a> ang mas mahahabang piraso ng code. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Pumunta sa cheat sheet',
    start: 'Pumunta sa unang pahina',
  },

  onThePrints: {
    poster: {
      title: 'Poster ng Rattle',
      promise: 'Sabihin ang pangako ng code mo.<br>Tapos patunayan ito.',
      finePrint:
        'Hindi opisyal: hindi ginawa o sinuri ng Anthropic ang poster na ito. Galing sa github.com/anthropics/rattle ang mas mahabang code. Copyright 2026 Anthropic PBC, Apache License 2.0. Disyembre 2026. Bagong-bago pa ang Rattle, at nagbabago pa rin ang syntax ng kontrata nito.',
    },
    'mouse-pad': {
      title: 'Mouse pad ng Rattle',
      finePrint: 'Hindi opisyal: hindi ginawa o sinuri ng Anthropic ang mouse pad na ito. Disyembre 2026.',
    },
    'desk-mat': {
      title: 'Desk mat ng Rattle',
      finePrint:
        'Hindi opisyal: hindi ginawa o sinuri ng Anthropic ang mat na ito. Galing sa github.com/anthropics/rattle ang mas mahabang code. Copyright 2026 Anthropic PBC, Apache License 2.0. Disyembre 2026. Bagong-bago pa ang Rattle, at nagbabago pa rin ang syntax ng kontrata nito.',
    },
  },
};
