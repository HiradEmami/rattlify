// Alle woorden van de pagina "Vijf talen, één brug" in het Nederlands.
// Namen van de talen, code en programma-uitvoer (undefined, IndexError, panicked, 1234) blijven onvertaald.
import { plural } from '../../shared/plural.mjs';

export default {
  // in het browsertabblad en in zoekresultaten
  title: 'Vijf talen, één brug',
  description: 'Stuur vijf programmeertalen over een brug met een ontbrekende plank en kijk wat elke taal doet.',
  // voorgelezen: de naam van het menu met de andere talen van deze site
  language: 'Taal',
  // voorgelezen: vijf knoppen, één voor elke programmeertaal
  chooseLanguage: 'Kies een taal',

  // De brug met de ontbrekende plank, bovenaan de pagina
  bridge: {
    title: 'Vijf programmeertalen lopen een brug op',
    intro:
      'De brug is een lijst van vijf dingen, één op elke plank. Kies een plank, of schuif eroverheen, en kijk. Plank 6 bestaat niet.',
    // staat op telefoons onder de titel in plaats van de tekst hierboven. Houd kort: hooguit 70 letters
    shortIntro: 'De brug is een lijst van vijf dingen. Plank 6 bestaat niet.',
    rattle:
      'De nieuwe is Rattle. Daar moet je bewijzen dat de code doet wat ze belooft, anders wordt het nooit een programma.',
    // staat vóór de zes planken, dat zijn knoppen met de getallen 1 t/m 6
    sendEveryone: 'Stuur iedereen naar plank',
    hint: 'Schuif langs de planken of veeg over de afbeelding.',
    realLife:
      'Dit gebeurt echt. In 2014 deed een bug genaamd <a href="heartbleed">Heartbleed</a> precies wat C hier doet: hij las voorbij het einde van zijn gegevens. Aanvallers konden zo wachtwoorden en geheime sleutels uit webservers halen zonder een spoor achter te laten.',

    // voorgelezen voor de planken 1 t/m 5, en voor de zesde
    plank: (n) => `Plank ${n}`,
    missingPlank: 'Plank 6, ontbreekt',

    // De wandelaars gaan naar een bestaande plank, 1 t/m 5. Rattle moet het eerst bewijzen
    found: (n) => `Plank ${n} ligt er. Geen enkel probleem.`,
    foundWithProof: (n) => `Bewezen dat plank ${n} bestaat, daarna overgestoken. Zelfde antwoord, latere start.`,

    // De wandelaars gaan naar plank 6. Elke tekst heeft ruimte voor ongeveer 130 letters
    missing: {
      ts: 'Wandelt door de lege lucht. Geen fout. Het zegt gewoon “hier is niets”, en wat het daarna gebruikt gaat stilletjes mis.',
      py: 'Valt, en een vangnet vangt hem op. Je merkt het terwijl het programma draait.',
      rs: 'Trapt op de rem en stopt. Je merkt het terwijl het programma draait.',
      c: 'Slaapwandelt het huis van de buren binnen en pakt wat daar ligt. Geen fout.',
      ra: '“Bestaat plank 6? Bewijs het,” zegt de poort. Niemand kan dat, dus wordt het programma nooit gemaakt.',
    },
    // wat Rattle in grote letters antwoordt, waar de anderen undefined, IndexError, panicked en 1234 tonen
    wontBuild: 'Bouwt niet',

    // op een klein houten bordje boven Rattles poort, dicht en open. Hoe korter hoe beter: tot 9 letters op volle grootte
    prove: 'Bewijs',
    proved: 'Bewezen',

    // voorgelezen: één wandelaar met zijn resultaat en de zin hierboven
    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    // voorgelezen: alle vijf tegelijk
    allFound: (n, value) => `Plank ${n}: alle vijf komen terug met ${value}.`,
    allMissing: 'Plank 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Bouwt niet.',

    soundOn: 'Geluid aanzetten',
    soundOff: 'Geluid uitzetten',
  },

  // Vijf tellers met kleine cijferwieltjes. Ze zijn vol en er komt nog één wandelaar
  counter: {
    title: 'De tolteller heeft geen getallen meer',
    small:
      'Een kleine teller stopt bij 255. C, Rust en Rattle gebruiken er hier één, en hij is vol. Python en TypeScript tellen standaard veel verder. Nu komt er nog één wandelaar.',
    big: 'Nu krijgt iedereen een grote teller op 9.007.199.254.740.992. Vanaf dit getal kunnen gewone getallen in TypeScript niet meer met één omhoog.',

    // knoppen, twee naast elkaar ook op een smalle telefoon: hooguit 20 letters
    add: 'Laat er één bij',
    again: 'Toon opnieuw',
    tryBig: 'Probeer een reuzengetal',
    trySmall: 'Terug naar 255',

    waiting: 'Wacht bij de poort.',
    // een sticker op Rattles teller, hooguit 12 letters
    prove: 'Bewijs het',
    // vóór de twee tellers van Rust: testversie en eindversie. Hooguit 9 letters
    testVersion: 'Test',
    finishedVersion: 'Eind',

    // Wat elke taal doet. Het resultaat staat achter de naam: "Python: telt door"
    withSmall: {
      ts: { result: 'telt door', why: 'De gewone getallen gaan veel verder dan 255.' },
      py: { result: 'telt door', why: 'De gehele getallen raken nooit vol.' },
      rs: { result: 'hangt ervan af', why: 'De testversie stopt met een fout. De eindversie springt terug naar nul.' },
      c: { result: 'terug naar nul', why: 'De teller slaat om en niemand krijgt een seintje.' },
      ra: { result: 'bouwt niet', why: 'Er is geen ruimte voor nog één, dus wordt het programma nooit gemaakt.' },
    },
    withBig: {
      ts: { result: 'bewoog niet', why: 'Dit getal en het volgende lijken identiek voor de taal. Geen fout.' },
      py: { result: 'juist', why: 'De getallen groeien zo groot als nodig is.' },
      rs: { result: 'juist', why: 'Met een grotere teller.' },
      c: { result: 'juist', why: 'Met een grotere teller.' },
      ra: { result: 'juist', why: 'Met een grotere teller, na het bewijs dat de som past.' },
    },
    named: (name, result) => `${name}: ${result}`,
    spoken: (name, result) => `${name}: ${result}.`,
  },

  // Twee cactussen met de getallen 3 en 7. De kroon hoort bij de grootste, maar de code bevat een fout
  judge: {
    title: 'Niets crasht, en het antwoord is fout',
    wrong:
      'De opdracht is de grootste te kronen. Hier is x gelijk aan 3 en y aan 7, maar de code zegt: als x kleiner is dan y, antwoord x. Oeps. Iemand verwisselde de twee antwoorden. Sleep de kroon naar de andere cactus om het te herstellen.',
    right:
      'De opdracht is de grootste te kronen. Hier is x gelijk aan 3 en y aan 7, en nu zegt de code: als x kleiner is dan y, antwoord y. De kroon staat op de 7. Sleep hem terug om de fout weer te zien.',
    withMistake: 'Met de fout',
    corrected: 'Hersteld',
    drawing: 'Twee cactussen, een kleine met het nummer 3 en een hoge met het nummer 7, en een gouden kroon.',

    // De vijf talen zijn de juryleden. Elk houdt een bordje omhoog met 3 of 7, en Rattle met Nee. Heel kort: 2 of 3 letters
    no: 'Nee',
    sign: (name, answer) => `${name} houdt omhoog: ${answer}`,
    wrongVerdict:
      'Vier juryleden kronen de kleine. Het programma draaide, niets crashte en niemand kreeg een waarschuwing. Alleen Rattle weigert. Iemand had een belofte opgeschreven, “het antwoord is het grootste getal”, en de code breekt die.',
    rightVerdict:
      'Wissel de twee antwoorden terug en alle vijf zijn het eens over 7. Rattle controleert de code opnieuw tegen de belofte, en dit keer wordt het programma wel gemaakt.',
  },

  // Een hemel met 65.536 sterren, en één daarvan is de bug.
  stars: {
    title: 'Eén van deze 65.536 sterren is een fout',
    intro:
      'Elke ster is één paar getallen dat je aan dat kleine stukje code kunt geven, van 0 en 0 tot 255 en 255. Dit keer klopt het voor elk paar behalve één. Een test controleert één ster. Wrijf over de hemel om de sterren te testen die je raakt en probeer de fout te vinden.',
    // vier knoppen. Drie staan naast elkaar, ook op telefoons: hooguit 16 letters
    oneTest: 'Draai 1 test',
    hundredTests: 'Draai 100 testen',
    prove: 'Bewijs het',
    again: 'Verstop nieuwe fout',
    drawing: 'Een nachthemel met 65.536 sterren. Elke ster staat voor één mogelijk paar invoerwaarden.',

    noTests: 'Nog geen testen gedraaid.',
    newBug: 'Er verstopt zich een nieuwe fout. Nog geen testen gedraaid.',
    share: (part, digits) =>
      part.toLocaleString('nl', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `De grootste van ${x} en ${y}? Het antwoord was ${answer}. Goed. Je hebt er ${tests.toLocaleString('nl')} van 65.536 gecontroleerd, ofwel ${share}.`,
    hundredTested: (tests, share) =>
      `100 willekeurige testen, allemaal goed. Je hebt er ${tests.toLocaleString('nl')} van 65.536 gecontroleerd, ofwel ${share}. De fout zit er nog steeds.`,
    rubbed: (tests, share) =>
      plural('nl', tests, {
        one: `1 test, goed. Dat is ${share} van de hemel. De fout zit er nog steeds.`,
        other: `${tests.toLocaleString('nl')} testen, allemaal goed. Dat is ${share} van de hemel. De fout zit er nog steeds.`,
      }),
    found: (tests) =>
      plural('nl', tests, {
        one: 'Met geluk gevonden na 1 test!',
        other: `Met geluk gevonden na ${tests.toLocaleString('nl')} testen!`,
      }),
    unlikely: 'De kans was heel klein.',
    bug: (x, y, wrong) => `De grootste van ${x} en ${y}?<br>Het zei ${wrong}. Fout!`,
    proving: 'Bewijzen: elke ster tegelijk.',
    proofFails:
      'Het bewijs faalt, dus wordt het programma nooit gemaakt. Een computer kan alle 65.536 sterren ook in een oogwenk proberen, maar bij grotere getallen zijn het er veel te veel. Een bewijs dekt ze allemaal. Het moeilijke deel: iemand moest de belofte en het bewijs schrijven.',
  },

  // Een tabel: drie fouten, en wanneer elke taal je erover vertelt
  when: {
    title: 'Wanneer merk je het?',
    intro:
      'Dezelfde drie fouten, gerangschikt op het moment waarop iemand je erover vertelt. Het verkeerde getal duikt pas op terwijl het programma draait, net als jouw keuze van plank.',
    mistake: 'De fout',
    before: 'Voordat het draait',
    during: 'Tijdens het draaien',
    never: 'Niemand vertelt het',
    spokenBefore: 'Voordat het draait:',
    spokenDuring: 'Tijdens het draaien:',
    spokenNever: 'Niemand vertelt het:',
    plank: { title: 'De ontbrekende plank', text: 'Vragen om item 6 in een lijst van vijf.' },
    counter: {
      title: 'De volle teller',
      text: '1 optellen bij 255. Python en TypeScript tellen gewoon door naar 256, dus daar is het geen fout.',
    },
    crown: {
      title: 'De verkeerde kroon',
      text: 'Code die vlekkeloos draait en het kleinste getal kiest. Rattle vangt dit alleen omdat iemand de belofte opschreef. Een test had het bij de anderen kunnen vinden, maar hier schreef niemand er één.',
    },
    testVersion: 'testversie',
    finishedVersion: 'eindversie',
    noOne: 'Niemand',
    others:
      'We kozen drie fouten die er meestal tussendoor glippen. TypeScript en Rust vangen wel veel andere fouten voordat het programma draait, zoals tekst en getallen door elkaar halen. En als je het foute getal rechtstreeks in de code typt, weigert Rust het ook te bouwen.',
    honest:
      'We hebben alle vijf de talen zelf uitgevoerd. Voor Rattle bouwden we de compiler uit de broncode van Anthropic en gaven we hem de drie fouten. Hij weigerde ze alle drie. Rattle is gemaakt door Anthropic.',
  },

  // Wat Rattle kost, en hetzelfde kleine programma in vijf talen
  price: {
    title: 'Waarom gebruikt dan niet iedereen Rattle?',
    intro:
      'Omdat bewijzen werk kost, en omdat Rattle een experiment is. De makers zeggen dat het bekende gaten heeft, dat ze het niet onderhouden en dat niemand het voor echte producten mag gebruiken. Hieronder staat de code die het grootste getal kiest. De Rattle-versie is het voorbeeld uit zijn eigen gids, hier opgedeeld in vier stukken.',
    hours: '4–6 u',
    hoursText:
      'om Rattle uit broncode te bouwen. Je kunt die stap overslaan met <a href="compiler">de download van Rattlify voor x86-64 Linux</a>.',
    computersText:
      'soort computer waarop de programma’s draaien: een 64-bits pc met Linux. Geen Windows, geen Mac, geen telefoons. De anderen draaien bijna overal.',
    packagesText:
      'openbare verzamelingen kant-en-klare onderdelen, die programmeurs pakketten noemen. De andere vier hebben er reusachtige.',
    lines: (name, n) => plural('nl', n, { one: `${name}, 1 regel`, other: `${name}, ${n} regels` }),
    parts: {
      code: 'De code',
      promise: 'De belofte die het doet',
      meaning: 'Wat “larger” betekent',
      proof: 'Het bewijs dat het klopt',
    },
  },

  // Vijf kaarten aan het einde: waar elke taal goed voor is
  pick: {
    title: 'Wie stuur jij eroverheen?',
    intro:
      'Rattle is hier de enige die alle drie de fouten stopt voordat het programma bestaat. De prijs: iemand moet de belofte en het bewijs schrijven, en Rattle is nog maar een experiment.',
    cards: {
      ts: 'Websites en webapps. Het wordt JavaScript, dat elke browser draait, en vangt verwisselingen terwijl je typt.',
      py: 'Scripts, data en AI. De snelste weg van een idee naar iets dat werkt.',
      rs: 'Snelle software die veilig moet blijven en die echte mensen vandaag gaan gebruiken.',
      c: 'Kleine apparaten, besturingssystemen en de enorme berg code die er al in is geschreven.',
      ra: 'Leren en uitproberen. Als AI de code schrijft, kan een bewijs die controleren. Gebruik het niet voor echte producten.',
    },
  },

  footer: {
    start: 'Ga naar de startpagina',
    title: 'Hoe dit is gecontroleerd',
    notes: [
      'We hebben de fouten op 18 december 2026 echt uitgevoerd met Python 3.12, Node 24 (voor TypeScript), Rust 1.100 en clang 19 (voor C). Het verkeerde getal kwam van buitenaf terwijl elk programma draaide. De resultaten op deze pagina zijn wat eruit kwam. In C kan voorbij het einde lezen van alles doen: hier gaf het het getal van de buren terug, en op een andere dag crasht het misschien.',
      'We hebben Rattle op 29 december 2026 echt uitgevoerd met een compiler die we uit de broncode van Anthropic bouwden. We schreven elk van de drie fouten als een klein programma in Rattle. De compiler weigerde ze alle drie en bouwde ze allemaal zodra de fout was hersteld. <a href="checked">Het rapport</a> bevat de eigen woorden van de compiler. De rest van wat deze pagina over Rattle zegt, komt uit <a href="guide">zijn gids</a>, <a href="reference">zijn naslagwerk</a> en <a href="trust">zijn lijst van wat je moet vertrouwen</a>.',
      'Alles hier gebruikt de standaardinstellingen van elke taal. Strengere opties bestaan. TypeScript kan ontbrekende lijstitems melden voordat het programma draait, en het instellingenbestand dat het voor nieuwe projecten schrijft zet dat nu aan. De bouwtools van C hebben controlemodi. De testversie (debug) van Rust stopt bij een volle teller, en de eindversie (release) kan dat ook opgedragen worden.',
      'Rattle heeft ook een lossere, Rust-achtige modus. Daar stopt een ontbrekend lijstitem of een volle teller het programma pas terwijl het draait.',
      'Er bestaan aparte bewijsprogramma’s voor Rust (Verus, Kani) en voor C (Frama-C).',
      'Een bewijs dekt alleen wat iemand heeft opgeschreven. Als de belofte verkeerd is, is het bewezen programma ook verkeerd.',
      'Deze pagina is onofficieel. Anthropic, het bedrijf dat Rattle maakt, heeft haar niet gemaakt of gecontroleerd.',
    ],
  },
};
