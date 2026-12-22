// Alle woorden van het spiekbriefje in het Nederlands.
// `code` tussen backticks is code en blijft staan, net als bestandsnamen, Rattle, AnTT en tekens zoals ≡.
import { plural } from '../../shared/plural.mjs';

export default {
  // De titel van de pagina en van de PDF
  title: 'Rattle-spiekbriefje',
  // Voor zoekmachines, hooguit ongeveer 160 letters
  description:
    'De taal Rattle op één plek: beloften, markeringen, logica, tactieken, lussen, opdrachten, veelvoorkomende fouten en tekens om te kopiëren. Gemaakt om af te drukken.',
  // Voorgelezen voor de lijst met talen
  languages: 'Talen',

  top: {
    heading: 'Rattle-spiekbriefje',
    intro: 'Wat je steeds opnieuw opzoekt, allemaal op één plek. Houd het open tijdens het werken of neem het mee.',
    startPage: 'Startpagina',
    // Twee labels op kleine velletjes aan een lijn: hooguit ongeveer 12 en 22 letters
    download: 'Download PDF',
    posters: 'Poster of muismat',
  },

  // De balk met het zoekveld en de lijst met onderdelen
  bar: {
    // Staat vóór het veld en op de knop ernaast: elk één kort woord
    find: 'Zoek',
    parts: 'Delen',
    // Grijs in het lege veld, hooguit ongeveer 18 letters
    example: 'bijvoorbeeld: lus',
    showEverything: 'Toon alles',
    closest: 'Niets hier bevat al deze woorden. Dit komt het dichtst in de buurt:',
  },

  // Vier groepen onderdelen. Ze staan ook in de lijst links: hooguit ongeveer 20 letters
  groups: { 'write-it': 'Schrijf het', 'say-it': 'Zeg het', 'prove-it': 'Bewijs het', 'build-it': 'Bouw het' },

  // De link naast elke titel, en wat daarvoor wordt voorgelezen
  lesson: 'Les',
  lessonAbout: (part) => `Les: ${part}`,
  // De knop boven een stuk code
  copy: 'Kopieer',

  // De zestien onderdelen, in de volgorde waarin ze op papier staan.
  parts: {
    'one-function-three-files': {
      title: 'Eén functie, drie bestanden',
      search:
        'voorbeeld voorbeelden hallo wereld hello world eerste simpel eenvoudig beginner basis beginnen samen spec specs bewijs max maximum',
      notes: {
        threeFiles:
          'De code, wat je belooft en het bewijs. Met deze ene regel probeert een tactiek elk doel. Blijft er één open, dan bewijs je dat met de hand. Het officiële voorbeeld doet dat voor `max`, zonder deze regel.',
      },
    },

    promises: {
      title: 'Beloften',
      search:
        'contract contracten belofte beloften clausule clausules spec specs specificatie garantie voorwaarde preconditie postconditie eis controle',
      rows: {
        requires: {
          says: 'Wie de functie aanroept, bewijst P.',
          search: 'preconditie voorwaarde vooraf invoer argument eis',
        },
        ensures: {
          says: 'Q is waar wanneer de functie terugkeert.',
          search: 'postconditie achteraf uitvoer terugkeer resultaat retour',
        },
        ensuresWithName: { says: 'Hetzelfde, met een eigen naam.' },
        panicsOnlyIf: { says: 'Kan alleen in panic raken als P waar is.', search: 'panic crash vastlopen' },
        totalIf: { says: 'Stopt zeker als P waar is.', search: 'eindigen eindigt stoppen terminatie klaar' },
        ghost: {
          says: 'Een waarde die alleen contracten zien. De aanroeper kiest haar.',
          search: 'variabele parameter',
        },
        prove: { says: 'In de functie: bewijs P hier en gebruik het verderop.', search: 'assert bewering feit stap' },
      },
      notes: {
        order:
          'Alles behalve `prove!` staat tussen de signatuur en de body, in willekeurige volgorde. Je mag meerdere `requires` en `ensures` hebben. Beslaat een clausule meer dan één regel, dan begint ze onder haar `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Markeringen boven een functie',
      search: 'markering markeringen kenmerk kenmerken attribuut attributen annotatie tag',
      rows: {
        noMark: {
          // Een commentaar in de code: de woorden na // worden vertaald
          code: '// geen',
          says: 'Mag crashen of oneindig doorlopen, maar het geheugen is veilig. Kan niet printen, tenzij de crate `#![dialect(Rust)]` heeft.',
        },
        neverPanics: { says: 'Raakt niet in panic.', search: 'panic crash veilig' },
        total: { says: 'Raakt niet in panic en eindigt.', search: 'eindigen terminatie oneindig eindeloos' },
        unconfined: {
          says: 'Mag printen met `println!`, bestanden lezen en afsluiten.',
          search: 'printen afdrukken uitvoer invoer io hallo',
        },
        totalFile: { says: 'Bovenaan het hoofdbestand: alle functies zijn total.' },
        partial: { says: 'Deze functie hoeft niet total te zijn, zelfs onder `#![total]`.' },
        deriveDrop: {
          says: 'Op een type: je mag de waarden weggooien. Zonder dit moet elke waarde worden opgebruikt.',
          search: 'weggooien vrijgeven geheugen verwijderen ongebruikt',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Namen in een contract',
      search: 'naam namen variabele variabelen waarde waarden',
      rows: {
        result: {
          says: 'Wat de functie teruggeeft. Delen van een paar zijn `result.0` en `result.1`.',
          search: 'return terugkeer resultaat uitvoer',
        },
        value: { says: 'De waarde zelf, als het geen `&` is.' },
        now: { says: 'Waar een `&` naar wijst.', search: 'referentie verwijzing pointer lenen geleend' },
        old: {
          says: 'Waar een `&mut` bij de aanroep naar wees.',
          search: 'oud voorheen eerder eerste veranderlijk referentie lenen',
        },
        new: { says: 'Wat er staat wanneer de lening eindigt.', search: 'nieuw daarna veranderd referentie lenen' },
        length: {
          says: 'Hoe lang een lijst is, en nooit `xs.len()`. Schrijf bij een `&`: `length xs.now`.',
          search: 'lengte len grootte aantal hoeveel elementen items vec vector array slice',
        },
        specs: { says: 'Je eigen `f` uit `specs/Lib.antt`.' },
        types: { says: 'De constante `LIMIT` in je code.', search: 'const constante' },
        quoted: {
          // data, open en record zijn woorden uit AnTT: laten staan
          says: 'Een parameter met dezelfde naam als een AnTT-woord, zoals data, open of record.',
          search: 'gereserveerd sleutelwoord aanhalingstekens',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Wat een contract ziet',
      search: 'type types getal getallen geheel gehele soort omzetten converteren',
      rows: {
        unsigned: {
          says: 'ℕ, de getallen vanaf 0 omhoog. Let op: `3 - 5` is 0.',
          search: 'geheel getal unsigned natuurlijk min negatief',
        },
        signed: {
          says: 'ℤ, met eigen tekens: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'geheel getal int signed negatief min teken',
        },
        bool: { says: 'Bool, wat een waarde is. Schrijf `result ≡ true`.', search: 'boolean waar onwaar' },
        list: {
          says: 'Een lijst. Voeg bij een `&` `.now` toe.',
          search: 'array arrays vector slice slices lijst lijsten element elementen',
        },
        string: {
          says: 'Een lijst van zijn bytes. Voeg bij een `&` `.now` toe.',
          search: 'string strings tekst tekens',
        },
        pair: { says: 'Een paar, met `.0` en `.1`.', search: 'tuple tupel paar' },
        box: { says: 'Gewoon de T.', search: 'pointer heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'Het in logica zeggen',
      search: 'logica formule formules uitspraak propositie wiskunde',
      rows: {
        equal: { says: 'Ze zijn gelijk.', search: 'gelijk hetzelfde gelijkheid' },
        notEqual: { says: 'Ze zijn niet gelijk.', search: 'verschillend ongelijk ongelijkheid' },
        less: {
          says: 'Kleiner dan. Hoogstens. Draai het voor “minstens” om: `b ≤ a`.',
          search: 'kleiner groter meer minder hoogstens minstens vergelijk vergelijken tussen getal getallen',
        },
        and: { says: 'A en B.', search: 'en beide conjunctie' },
        or: { says: 'A of B.', search: 'of een van beide disjunctie' },
        implies: { says: 'Als A, dan B.', search: 'als impliceert implicatie wanneer' },
        not: { says: 'A is onwaar.', search: 'niet ontkenning negatie' },
        forAll: {
          says: 'P is waar voor elk getal i.',
          search: 'forall voor alle elk elke ieder alles element elementen kwantor',
        },
        exists: {
          says: 'Er is een getal i waarvoor P waar is.',
          search: 'exists bestaat sommige er is element elementen kwantor',
        },
        trueAndFalse: { says: 'Altijd waar. Nooit waar.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, de taal voor specs',
      search: 'spec specs syntaxis taal',
      rows: {
        call: {
          says: 'Roept f aan met x en y, zonder komma’s.',
          search: 'aanroepen toepassen argument argumenten functie',
        },
        brackets: { says: 'Langere invoeren staan tussen haakjes.' },
        spaces: { says: 'Spaties tellen mee. `a+b` is één naam.' },
        lambda: { says: 'Een kleine functie zonder naam.', search: 'lambda anoniem closure' },
        cond: { says: 'a als de test waar is, en anders b.', search: 'als anders if else voorwaarde' },
        compare: {
          says: 'Kleiner dan, hoogstens en gelijk, als Bool.',
          search: 'vergelijk vergelijken kleiner getal getallen',
        },
        cons: { says: 'Een lijst die begint met x.', search: 'cons kop eerste staart' },
        append: {
          says: 'Plakt twee lijsten aan elkaar. Let op de spaties in `[ x ]`.',
          search: 'append samenvoegen toevoegen push koppelen einde',
        },
        elim: { says: 'Bekijkt elk geval, net als `match`.', search: 'gevallen patroon if' },
        abbrev: {
          says: 'Begint een definitie die contracten mogen gebruiken en waarin bewijzen mogen kijken.',
          search: 'definieer definitie functie',
        },
        importInSpecs: {
          says: 'Imports. In een `.antt`-bestand heeft zelfs ℕ er één nodig.',
          search: 'import importeren',
        },
        importInCode: { says: 'Imports in een `.rt`-bestand.', search: 'import importeren' },
        importNumbers: { says: 'Getallen en hun tekens. `◌` geeft aan waar een invoer komt.', search: 'import plus' },
        importLength: {
          says: 'Niet uit `std.List`, want die past niet in een contract.',
          search: 'import len lengte grootte',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Hier vraagt Rattle een bewijs',
      searchFirst: 'bewijs bewijzen bewijsplicht',
      search:
        'overflow overloop panic panics crash geheel getal getallen automatisch verplichting verplichtingen doel doelen',
      rows: {
        arithmetic: {
          says: 'Het resultaat past in het type, dus geen overflow. Hetzelfde geldt voor `-a`.',
          search: 'overflow underflow overloop te groot optellen plus min aftrekken vermenigvuldigen keer rekenen som',
        },
        division: {
          says: 'b is niet nul, en het resultaat van `a / b` past.',
          search: 'delen deling deler rest modulo nul',
        },
        shift: { says: 'n is minstens 0 en kleiner dan het aantal bits in a.', search: 'shift schuiven' },
        index: {
          says: 'i ligt binnen de lijst.',
          search: 'index indexeren buiten bereik array slice vec element toegang',
        },
        range: {
          says: 'Het hele bereik ligt erbinnen. In tekst snijdt het geen teken doormidden.',
          search: 'bereik slice slices deeltekst buiten bereik deel',
        },
        cast: { says: 'n past in het nieuwe type.', search: 'cast omzetten conversie' },
        floats: {
          says: 'Bij `f64` of `f32`: het resultaat is geen NaN (“geen getal”).',
          search: 'float floats zwevend kommagetal decimaal',
        },
      },
      notes: {
        mayNotFit:
          'Past het misschien niet? Vraag het de aanroeper met `requires`, test met `a.checked_add(b)`, begin opnieuw bij 0 met `a.wrapping_add(b)` of neem een groter type. Met `#![dialect(Rust)]` is hier geen bewijs: een te grote som of foute index stopt het programma.',
      },
    },

    tactics: {
      title: 'Tactieken',
      searchFirst: 'bewijs bewijzen',
      search: 'tactiek oplossen oplosser automatisch auto doel doelen lemma',
      rows: {
        refl: { says: 'Beide kanten zijn gelijk zodra ze zijn uitgerekend.', search: 'reflexiviteit' },
        omega: {
          says: 'Plus, min en vergelijkingen. Probeer deze eerst.',
          search: 'bewijs rekenen lineair getal getallen ongelijkheid',
        },
        grind: { says: 'Rekenen gemengd met vergelijkingen en gevallen. Probeer deze daarna.' },
        grindQf: {
          says: 'Code met vertakkingen. Sneller dan `grind`, maar geef een lemma zijn invoer: `grind_qf (lemma x)`.',
        },
        rewrite: {
          says: 'Vervangt één kant van een gelijkheid door de andere.',
          search: 'herschrijf vervang substitueer',
        },
        simp: { says: 'Vervangt telkens met a en b tot niets meer verandert.', search: 'vereenvoudig herschrijf' },
        omegaWithFacts: { says: 'Dezelfde `omega`, met a en b als extra feiten.' },
        hole: { says: 'Een gat. De build toont wat daar nog ontbreekt.', search: 'gat gaten hole ontbreekt vast' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Een lus en zijn invariant',
      search:
        'lus lussen loop loops invariant invarianten for while herhalen iteratie iterator bewijs bewijzen maat eindigt terminatie stoppen teller tellen',
      captions: { specs: 'specs/Lib.antt, na de imports', measure: 'Een while-lus die moet eindigen' },
      notes: {
        // Staat op een scherm vóór de volgende noot, maar niet op papier. Legt de lange coderegel uit
        inWords:
          'In woorden: de telling tot nu toe plus de telling in de rest van de lijst is de totale telling, en `count` wordt nooit groter dan de lengte van de lijst.',
        names:
          'Zet de naam van je crate waar `spikes` staat. Een `for`-lus heet naar haar variabele, dus `x` geeft `loop-x`, en `x-iterator` is wat er nog van de lijst over is.',
        measure:
          'Dit hoort in hetzelfde `record { … }`, na de invariant van de lus. Het is een getal dat kleiner wordt. De lus heet naar de eerste variabele in haar voorwaarde. In deze regel is een `&` gewoon `now.items`, en niet `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Een type met een regel',
      search: 'struct structs klasse object enum data veld velden invariant invarianten model eigen types',
      notes: {
        rule: 'Wie een `Even` maakt of verandert, bewijst de regel. Alle anderen mogen erop vertrouwen. Het model zegt dat contracten gewoon een getal zien.',
      },
    },

    'files-of-a-project': {
      title: 'Bestanden van een project',
      searchFirst: 'waar zetten neerzetten plaatsen',
      search:
        'bestand bestanden map mappen project projecten installeren installatie instellen setup beginnen aanmaken nieuw configureren downloaden versie afhankelijkheid afhankelijkheden bibliotheek crate bazel structuur',
      rows: {
        main: { says: 'Het programma met zijn contracten. Een bibliotheek heeft `src/lib.rt`.' },
        specs: { says: 'De definities die contracten gebruiken.' },
        proofs: { says: 'De bewijzen.' },
        invariants: { says: 'Wat in elke lus waar blijft.' },
        build: { says: 'De naam van de crate en wat ze nodig heeft. Een bibliotheek gebruikt `rattle_library`.' },
        module: { says: 'Waar Rattle te vinden is. Eén voor het hele project, in de hoofdmap.' },
        bazelVersion: { says: 'De juiste versie van Bazel. Kopieer dit uit de map van Rattle.' },
      },
    },

    commands: {
      title: 'Opdrachten',
      search:
        'opdracht opdrachten commando uitvoeren draaien bouwen compileren compiler test testen controleren terminal shell cargo verifiëren bazel',
      // PREFIX en TEST staan in de opdrachten: laten staan
      rows: {
        dev: { says: 'Tijdens het werken. Toont de doelen die nog openstaan.' },
        devOnly: { says: 'Alleen functies waarvan de naam met PREFIX begint.' },
        devTests: { says: 'Een snelle blik op je `#[test]`-functies. Geen echte controle.' },
        build: { says: 'De echte controle. De `.dev`-opdrachten tellen niet.' },
        run: { says: 'De echte controle, en voert daarna het programma uit.' },
        test: { says: 'Draait je `#[test]`-functies. TEST is de naam van een `rattle_test`-regel in BUILD.bazel.' },
        unproved: {
          says: 'Slaat alle bewijzen over, dus helemaal geen garanties. Vereist extra opties die in de README van Rattle staan.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Als het niet werkt',
      search:
        'fout fouten foutmelding meldingen mislukt faalt falen oplossen probleem problemen kapot verkeerd hulp vast debuggen bug waarschuwing build',
      rows: {
        staysOpen: {
          says: 'Het doel lijkt simpel maar blijft open: schrijf `abbrev pub f`, zodat bewijzen erin kunnen kijken.',
        },
        notAField: { says: 'De lus heeft een andere naam. De afgedrukte doelen laten zien welke.' },
        mixedNumbers: { says: 'Getallen met en zonder teken zijn gemengd. Gebruik `<ℤ`, `+ℤ` en `pos 5`.' },
        boolAsType: { says: 'Schrijf `b ≡ true` en niet alleen `b`.' },
        lost: { says: 'Voeg `#[derive(Drop)]` toe aan het type, of `T: Drop`.' },
        unconfined: { says: 'Je print iets. Voeg de markering toe en houd de beloften in een andere functie.' },
        omegaFails: {
          says: 'Er ontbreekt een feit, of het is meer dan rekenen. Lees de afgedrukte waarden of probeer `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'Wordt een naam niet gevonden? Meestal ontbreekt de import. Blijft een doel over een lijst open na een push? Schrijf deze regels in plaats van de regel met `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Voordat je zegt dat het klaar is',
      search: 'checklist controle afronden klaar gereed review zwak goed kwaliteit compleet',
      checklist: [
        'Elk soort resultaat heeft een belofte.',
        'Alles wat verandert is beschreven, en ook wat hetzelfde blijft.',
        'Geen enkele `requires` is onmogelijk.',
        'Het heeft `#[total]`, als het moet eindigen.',
        'Als je de code expres stukmaakt, faalt de build.',
        '`bazel build` eindigt met exitcode 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Tekens om te kopiëren',
      search: 'teken tekens symbool symbolen unicode typen toetsenbord speciaal kopiëren plakken pijl grieks',
      // Kleine namen onder de tekens: één of twee korte woorden, hooguit ongeveer 10 letters
      signs: {
        equals: 'gelijk',
        notEqual: 'ongelijk',
        atMost: 'hoogstens',
        arrow: 'als, naar',
        and: 'en',
        or: 'of',
        not: 'niet',
        lambda: 'lambda',
        cons: 'vooraan',
        mapsTo: 'geeft',
        always: 'altijd',
        never: 'nooit',
        nat: 'nat',
        int: 'int',
        input: 'invoer',
        instance: 'instantie',
        name: 'naam',
        level: 'niveau',
        chain: 'keten',
      },
    },
  },

  // Onderaan de pagina. De links worden van buitenaf ingevuld: houd <a href="${…}"> en </a> rond dezelfde woorden
  end: {
    unofficial:
      'Deze site is onofficieel. Anthropic heeft hem niet gemaakt of gecontroleerd. Rattle is gloednieuw en de contractsyntaxis verandert nog.',
    license: (repository, license) =>
      `De langere stukken code komen uit de <a href="${repository}">officiële repository</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Ga naar de startpagina',
  },

  // Alleen op papier en in de PDF
  paper: {
    intro: 'Wat je steeds opnieuw opzoekt, allemaal op één plek.',
    // Een lange tabel loopt door in de volgende kolom, onder deze titel
    moreFiles: 'Meer bestanden van een project',
    howToCopy: 'Gebruik de kopieerknoppen op de webpagina om code te kopiëren.',
    unofficial: 'Onofficieel: Anthropic heeft dit blad niet gemaakt of gecontroleerd.',
    // date: zoals 19 december 2026
    madeOn: (date) => `Gemaakt op ${date}. Rattle is gloednieuw en de contractsyntaxis verandert nog.`,
  },

  // Wat de pagina zegt terwijl je haar gebruikt. n is een aantal onderdelen
  script: {
    found: (n) => plural('nl', n, { one: '1 onderdeel', other: `${n} onderdelen, beste eerst` }),
    // Voorgelezen
    foundAloud: (n) => plural('nl', n, { one: 'Gevonden in 1 onderdeel.', other: `Gevonden in ${n} onderdelen.` }),
    closestAloud: (n) =>
      plural('nl', n, {
        one: 'Niets hier bevat al deze woorden. Dit komt het dichtst in de buurt: 1 onderdeel.',
        other: `Niets hier bevat al deze woorden. Dit komt het dichtst in de buurt: ${n} onderdelen.`,
      }),
    nothing: (asked) => `Niets hier over “${asked}”. Probeer één woord, zoals lus, of kies een onderdeel uit de lijst.`,
    // Op de knop boven een stuk code, heel even
    copied: 'Gekopieerd',
    selectIt: 'Selecteer om te kopiëren',
    // Voorgelezen
    copiedSign: (sign) => `${sign} gekopieerd`,
    cannotCopy: 'Deze browser laat de pagina niet kopiëren. Selecteer de tekst in plaats daarvan.',
  },

  // Hoe de zoekfunctie een vraag begrijpt zoals "hoe schrijf ik een lusbewijs". Niemand ziet deze woorden.
  search: {
    // Nooit naar gezocht, want ze staan in elke vraag
    small:
      'een de het is zijn ben was waren geweest ik me mij mijn we wij ons onze je jij jouw u uw hoe doe doet deed van op in te bij wat welke wie waarom kan kon kunt zou zal deze dit die dat er alstublieft alsjeblieft',
    // Alleen naar gezocht als de vraag geen ander woord heeft
    soft: '? voor als of en met uit door naar tot gebruik gebruiken wanneer waar dan nodig wil krijgen maken schrijven zeggen vertellen tonen laten zien hebben heeft zetten veel weinig niet kunnen iets ding dingen weten leren betekent werken werkt over voorbeeld rattle manier',
    // Weggelaten als niets het samen met de andere woorden heeft
    optional: 'niet geen',
    // "het werkt niet" is een vraag over een fout.
    failing: {
      lists: [
        [
          'werkt',
          'werken',
          'doet het',
          'compileert',
          'compileren',
          'bouwt',
          'bouwen',
          'slaagt',
          'slagen',
          'lukt',
          'lukken',
          'draait',
          'draaien',
          'gaat',
        ],
        [
          'niet',
          'niet meer',
          'nooit',
          'niet goed',
          'helemaal niet',
          'gewoon niet',
          'nog niet',
          'echt niet',
          'niet lekker',
          'niet door',
          'niet af',
          'niet mee',
          'niet verder',
          'nergens',
        ],
      ],
      means: 'mislukt',
    },
    // Een woord dat niet op de pagina staat wordt opnieuw geprobeerd zonder uitgang
    endings: 'en s es t te ten de den ing er ers heid',
    stem: 4,
  },
};
