// De woorden van de startpagina. Namen blijven in elke taal hetzelfde: Rattle, Stampede!, Anthropic.
// Verander 'nl' in plural('nl', …) naar je taal. Voor andere cijfers schrijf je n.toLocaleString('…') in plaats van n.
import { plural } from '../../shared/plural.mjs';

export default {
  // Hoe een schermlezer het menu met de andere talen noemt
  language: 'Taal',
  christmas: 'Kerstversiering',
  projects: {
    mac: 'Bouw native Mac-apps met Rattle (bèta).',
    heading: 'Opensourceprojecten voor Rattle',
    compiler: 'Bekijk de compiler van de gemeenschap en de kant-en-klare versies.',
    packages: 'Zoek pakketten voor je project en beheer afhankelijkheden.',
    editor: 'Bekijk in je editor welke bewijzen nog niet af zijn.',
    exercises: 'Verbeter kleine programma’s en bewijs dat ze doen wat ze beloven.',
    more: 'Meer op <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Vind je Rattlify leuk? Met een ster help je anderen het te ontdekken.',
    star: 'Geef een ster op GitHub',
    follow: 'Volg HiradEmami',
  },

  // Voor het browsertabblad en zoekmachines
  title: 'Maak kennis met Rattle',
  description:
    'Rattle is een programmeertaal die je programma pas bouwt zodra de beloften bewezen zijn. Kijk hoe het met vier andere talen een brug oversteekt, stop een stormloop van getallen of leer het in een gratis cursus.',

  // Het eerste scherm. Alles moet passen zonder te scrollen, dus houd het ongeveer even kort als in het Engels.
  first: {
    // De hele grote letters, liefst niet meer dan 15. Op een telefoon breken ze over twee regels.
    heading: 'Hallo Rattle',
    about: 'Een onofficiële gids voor Rattle, de taal van Anthropic waarmee je bewijst dat code zijn beloften houdt.',
    compiler: 'Compilercontroles en download',
    bridge: 'Begin bij de brug',
    how: 'Hoe werkt het?',
  },

  // De vier platen die naar de pagina's leiden.
  // title: één of twee korte woorden, liefst niet meer dan 12 letters.
  // about: één of twee korte zinnen, drie regels in de afbeelding.
  // short: twee of drie woorden, één regel. Een klein scherm toont dit in plaats van "about".
  // go: de knop, één woord. Een schermlezer leest het samen met de titel: "Bekijk Brug".
  tiles: {
    bridge: {
      title: 'Brug',
      about: 'Vijf talen missen een plank. Kijk wat elke taal doet.',
      short: 'Missende plank',
      go: 'Bekijk',
    },
    game: {
      title: 'Spel',
      about: 'Stampede! Tik op de getallen die de regel breken.',
      short: 'Stampede!',
      go: 'Speel',
    },
    // De knop staat hieronder in "script". n: hoeveel lessen de cursus heeft
    course: {
      title: 'Cursus',
      about: (n) =>
        plural('nl', n, {
          one: `${n} korte les voor wie ooit een beetje code schreef.`,
          other: `${n} korte lessen voor wie ooit een beetje code schreef.`,
        }),
      short: (n) => plural('nl', n, { one: `${n} korte les`, other: `${n} korte lessen` }),
    },
    cheatsheet: {
      title: 'Spiekbrief',
      about: 'Zoek dingen op, of druk af als poster of muismat.',
      short: 'Snel opzoeken',
      go: 'Open',
    },
  },

  // Onder het eerste scherm
  introduction: {
    heading: 'Hoe werkt het?',
    // Wat in <span class="nb">…</span> staat gaat samen naar de volgende regel, als er ruimte voor is
    steps: [
      {
        title: 'Iemand schrijft een belofte',
        text: '“Je krijgt het grootste van de twee getallen.” Dat is kort, dus een mens kan controleren of het juiste wordt gevraagd.',
      },
      {
        title: 'Iemand schrijft de code en het bewijs',
        text: 'Dat kun jij zijn of een AI. Beide kunnen lang worden, maar niemand hoeft elke regel te lezen.',
      },
      {
        title: 'De computer controleert het bewijs',
        text: 'Het bewijs toont aan dat de code de belofte houdt voor elk getal. <span class="nb">Een test probeert er maar een paar.</span>',
      },
    ],
    // Staat naast de bestandsnaam, src/lib.rt
    example: 'Alleen een demo. Het bewijs staat in een ander bestand.',
    // De drie adressen worden ingevuld door de builder
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle is een experiment, dus bouw er nog geen echte producten mee. <strong>Nieuw hier?</strong> Bekijk eerst <a href="${bridge}">de brug</a>, speel daarna <a href="${game}">het spel</a> of los <a href="${puzzles}">acht rustige puzzels</a> op. De cursus en het spiekbriefje zijn om zelf Rattle te schrijven.`,
  },

  footer: 'Deze site is onofficieel. Anthropic heeft hem niet gemaakt of gecontroleerd.',

  // Wat verandert terwijl je de pagina gebruikt
  script: {
    // De knop van de cursus: vóór de eerste les, en voor iemand die er al een paar heeft afgerond
    learn: 'Leer',
    goOn: 'Verder',
    // Onder de code in de inleiding. De knop maakt de code kapot en repareert hem weer.
    proved: '✓ Bewezen. Je krijgt je programma.',
    broken: '✗ De belofte is verbroken. Geen programma.',
    breakIt: 'Breek de code',
    repairIt: 'Herstel de code',
  },
};
