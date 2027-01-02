// Mga salita sa unang pahina. Nananatili ang mga pangalan sa bawat wika: Rattle, Stampede!, Anthropic.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Wika',
  christmas: 'Mga dekorasyon sa Pasko',
  projects: {
    mac: 'Gumawa ng mga native na app para sa Mac gamit ang Rattle (beta).',
    heading: 'Mga open-source na proyekto ng Rattle',
    compiler: 'Tuklasin ang compiler ng komunidad at maghanap ng mga prebuilt na bersyon.',
    packages: 'Maghanap ng mga package para sa proyekto mo at pamahalaan ang mga dependency.',
    editor: 'Tingnan kung aling mga patunay pa ang kailangang tapusin nang hindi umaalis sa editor mo.',
    exercises: 'Ayusin ang maliliit na program at patunayang tinutupad nila ang pangako nila.',
    more: 'Higit pa sa <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Nagustuhan mo ba ang Rattlify? Malaking tulong ang star para mahanap ito ng iba pang nag-aaral.',
    star: 'I-star sa GitHub',
    follow: 'I-follow si HiradEmami',
  },

  title: 'Kilalanin ang Rattle',
  description:
    'Ang Rattle ay isang programming language na binubuo lang ang program mo kapag napatunayan na ang mga pangako nito. Panoorin itong tumawid ng tulay kasama ang apat na ibang wika, pigilan ang stampede ng mga numero, o pag-aralan ito sa libreng kurso.',

  first: {
    heading: 'Heto ang Rattle',
    about:
      'Hindi opisyal na gabay sa Rattle, ang wika ng Anthropic para patunayang tinutupad ng code ang mga pangako nito.',
    compiler: 'Mga pagsusuri at download ng compiler',
    bridge: 'Magsimula sa tulay',
    how: 'Paano ito gumagana?',
  },

  tiles: {
    bridge: {
      title: 'Tulay',
      about: 'Limang wika ang nakatagpo ng nawawalang tabla. Tingnan kung ano ang ginagawa ng bawat isa.',
      short: 'Nawawalang tabla',
      go: 'Panoorin',
    },
    game: {
      title: 'Laro',
      about: 'Stampede! I-tap ang mga numerong lumalabag sa tuntunin.',
      short: 'Stampede!',
      go: 'Maglaro',
    },
    course: {
      title: 'Kurso',
      about: (n) =>
        plural('fil', n, {
          one: `${n} maikling aralin para sa sinumang nakapagsulat na ng kaunting code noon.`,
          other: `${n} maikling aralin para sa sinumang nakapagsulat na ng kaunting code noon.`,
        }),
      short: (n) => plural('fil', n, { one: `${n} maikling aralin`, other: `${n} maikling aralin` }),
    },
    cheatsheet: {
      title: 'Cheat sheet',
      about: 'Mabilisang sanggunian, o i-print ito bilang poster o mouse pad.',
      short: 'Mabilisang gabay',
      go: 'Buksan',
    },
  },

  introduction: {
    heading: 'Paano ito gumagana?',
    steps: [
      {
        title: 'May nagsusulat ng pangako',
        text: '“Makukuha mo ang mas malaki sa dalawang numero.” Maikli ito, kaya kayang suriin ng tao kung tama ang hinihingi nito.',
      },
      {
        title: 'May nagsusulat ng code at ng patunay',
        text: 'Puwedeng ikaw iyon o isang AI. Maaaring humaba pareho, pero walang kailangang magbasa ng bawat linya.',
      },
      {
        title: 'Sinusuri ng computer ang patunay',
        text: 'Ipinapakita ng patunay na tinutupad ng code ang pangako para sa bawat numero. <span class="nb">Iilan lang ang sinusubukan ng test.</span>',
      },
    ],
    example: 'Demo lang ito. Nasa ibang file ang patunay.',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Eksperimento pa lang ang Rattle, kaya huwag muna itong gamitin sa mga totoong produkto. <strong>Bago ka rito?</strong> Panoorin muna <a href="${bridge}">ang tulay</a>, pagkatapos ay laruin <a href="${game}">ang laro</a>, o lutasin ang <a href="${puzzles}">walong tahimik na palaisipan</a>. Para sa pagsusulat mo mismo ng Rattle ang kurso at cheat sheet.`,
  },

  footer: 'Hindi opisyal ang site na ito. Hindi ito ginawa o sinuri ng Anthropic.',

  script: {
    learn: 'Mag-aral',
    goOn: 'Magpatuloy',
    proved: '✓ Napatunayan. Nakuha mo na ang program mo.',
    broken: '✗ Nasira ang pangako. Walang program.',
    breakIt: 'Sirain ang code',
    repairIt: 'Ayusin ang code',
  },
};
