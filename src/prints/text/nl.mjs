// De pagina met de posters, bureaumatten, muismatten en vellen, en de paar woorden die op de afdrukken zelf staan.
// De tabellen op de afdrukken komen van het spiekbriefje: die vertaal je in src/cheatsheet/text/.
// Een maat zoals 42 × 59,4 cm blijft op één regel staan. Schrijf die met spaties rond de ×.
export default {
  title: 'Rattle voor aan je muur en op je bureau', // bovenaan de pagina en in het browsertabblad
  // voor zoekmachines: één of twee zinnen, tot ongeveer 155 letters
  description:
    'Het Rattle-spiekbriefje als poster, bureaumat, muismat en vel papier. Kies een stijl, download en druk af.',
  language: 'Taal', // voorgelezen vóór de lijst met talen

  top: {
    home: 'Startpagina', // de ronde knop met het huisje, voorgelezen
    intro:
      'Haal het spiekbriefje van je scherm af. Download de PDF voor een printer of kopieerwinkel, of de PNG-afbeelding voor een webwinkel.',
    how: 'Zo druk je het af', // een link naar het onderdeel "how" hieronder
    prints: 'De afdrukken', // voorgelezen vóór de vier kleine afdrukken aan de lijn
    // De labels eronder. Op een telefoon is erg weinig ruimte: korte woorden, geen langer dan ongeveer negen letters.
    // In andere talen krijgt elk woord een eigen regel. \u00a0 is een spatie waar de regel niet breekt.
    labels: { poster: 'Poster', 'desk-mat': 'Bureau mat', 'mouse-pad': 'Muismat', sheet: 'Vel papier' },
  },

  // De naam van elke stijl, boven de knoppen
  styles: { bright: 'Licht', dark: 'Donker', plain: 'Eenvoudig' },

  // Voorgelezen voor een knop: "PDF, lichte poster, 0,4 MB". format is PDF of PNG en blijft vooraan,
  // want dat staat op de knop. print is één van de namen hieronder.
  button: (format, print, size) => `${format}, ${print}, ${size}`,

  // title: boven het onderdeel. names: voor de knoppen, voorgelezen. pictures: wat erop staat, voor wie niet kan zien.
  poster: {
    title: 'Poster',
    about:
      'Tien van de vijftien tabellen, degene die je elke dag nodig hebt. Hang hem naast je scherm. Het is A2, dus 42 × 59,4 cm (16,5 × 23,4 inch). Je kunt hem ook groter afdrukken, als A1, en hij blijft scherp. Op A3 worden de letters klein. De eenvoudige versie gebruikt veel minder inkt.',
    names: { bright: 'lichte poster', dark: 'donkere poster', plain: 'eenvoudige poster' },
    pictures: {
      bright: 'De poster met een gouden lucht en daaronder de tabellen in lagen bruine rots.',
      dark: 'De poster bij nacht, met een maan en sterren.',
      plain: 'De poster in zwart op wit. Alleen de figuur en de code hebben kleur.',
    },
  },
  'desk-mat': {
    title: 'Bureaumat',
    about:
      'Het hele spiekbriefje onder je toetsenbord, 90 × 40 cm (35,4 × 15,7 inch). De tekst staat bovenaan. Zet je toetsenbord bij de voorrand, dan kun je bijna alles lezen.',
    names: { bright: 'lichte bureaumat', dark: 'donkere bureaumat' },
    pictures: {
      bright: 'De lichte bureaumat, met een toetsenbord en een muis op de onderste helft.',
      dark: 'De donkere bureaumat, met een toetsenbord en een muis op de onderste helft.',
    },
  },
  'mouse-pad': {
    title: 'Muismat',
    about: 'Beloften, markeringen, namen en logica, op 23,5 × 19,7 cm (9,25 × 7,75 inch).',
    names: { bright: 'lichte muismat', dark: 'donkere muismat' },
    pictures: {
      bright: 'De lichte muismat: vier tabellen met de kloof eronder.',
      dark: 'De donkere muismat: vier tabellen met de kloof eronder.',
    },
  },
  sheet: {
    title: 'Vel papier',
    about:
      'Het hele spiekbriefje op beide zijden van één A4-vel. De donkere versie is mooier op een scherm dan op papier.',
    names: { bright: 'licht vel', dark: 'donker vel', plain: 'eenvoudig vel' },
    pictures: {
      bright: 'Het lichte vel, bladzijde één.',
      dark: 'Het donkere vel, bladzijde één.',
      plain: 'Het eenvoudige vel, bladzijde één.',
    },
    secondPage: 'Bladzijde twee.', // van hetzelfde vel, voorgelezen direct na de afbeelding van bladzijde één
  },

  how: {
    title: 'Zo druk je het af',
    home: {
      title: 'Thuis',
      // de link gaat naar het onderdeel "sheet" hierboven, dus krijgt het dezelfde naam
      text: 'Download een PDF bij <a href="#sheet">Vel papier</a> en druk dubbelzijdig af. Als je geen A4-papier hebt, kies dan “aanpassen aan pagina”. De poster en de bureaumat zijn hiervoor te groot: de letters worden dan piepklein.',
    },
    copyShop: {
      title: 'Bij een kopieerwinkel',
      text: 'Neem de PDF van de poster mee en vraag om A2 of A1. Vraag in de VS om 18 × 24 inch. Als er een witte rand is, mag die worden afgesneden, samen met tot 5&nbsp;mm (0,2&nbsp;inch) van de afbeelding. Er gaat geen tekst verloren.',
    },
    online: {
      title: 'Online',
      text: 'Websites die bureaumatten en muismatten bedrukken willen meestal een afbeelding, dus upload de PNG. Kies een formaat dicht bij het onze en bekijk het voorbeeld voordat je betaalt: alle woorden moeten erop staan.',
    },
    colours:
      'Kleuren zijn op papier en stof iets minder fel dan op een scherm. Als een winkel niets met de PDF kan, geef dan de PNG.',
  },

  end: {
    unofficial:
      'Deze site is onofficieel. Anthropic heeft hem niet gemaakt of gecontroleerd. Rattle is gloednieuw en de contractsyntaxis verandert nog, dus kijk naar de datum op je afdruk.',
    // repository en license zijn adressen. "Copyright 2026 Anthropic PBC" en de licentienaam blijven in het Engels.
    code: (repository, license) =>
      `De langere stukken code komen uit de <a href="${repository}">officiële repository</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Ga naar het spiekbriefje',
    start: 'Ga naar de startpagina',
  },

  // Wat op de afdrukken zelf staat, naast de tabellen.
  onThePrints: {
    poster: {
      title: 'Rattle-poster',
      // Grote letters onder de naam. Twee regels van elk hooguit ongeveer 40 letters: de figuur staat ernaast
      promise: 'Zeg wat je code belooft.<br>Bewijs het daarna.',
      finePrint:
        'Onofficieel: Anthropic heeft deze poster niet gemaakt of gecontroleerd. De langere code komt van github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. December 2026. Rattle is gloednieuw en de contractsyntaxis verandert nog.',
    },
    'mouse-pad': {
      title: 'Rattle-muismat',
      finePrint: 'Onofficieel: Anthropic heeft deze muismat niet gemaakt of gecontroleerd. December 2026.',
    },
    'desk-mat': {
      title: 'Rattle-bureaumat',
      finePrint:
        'Onofficieel: Anthropic heeft deze mat niet gemaakt of gecontroleerd. De langere code komt van github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. December 2026. Rattle is gloednieuw en de contractsyntaxis verandert nog.',
    },
  },
};
