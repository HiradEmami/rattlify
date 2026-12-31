// Gevals-ID’s, opdrachten, fragmenten en geciteerde uitkomsten komen uit verification/ en blijven ongewijzigd.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Bewijsverkenner',
  description:
    'Doorzoek de vastgelegde controles van Rattlify en bekijk de broncode, compilerdiagnoses en opdrachten achter elk geval.',
  open: 'Verken de bewijzen',
  intro: (n) =>
    `Bekijk de code en resultaten van ${n} vastgelegde controles. Sommige programma’s zijn bedoeld om te falen.`,
  home: 'Terug naar Rattlify',
  theme: 'Wissel lichte en donkere modus',
  language: 'Taal',
  share: 'Deel geval',
  shareNote: 'Deze link opent het gekozen geval zonder je zoekopdracht of filters.',
  fallback: 'Selecteer en kopieer de tekst hieronder.',
  copy: 'Kopieer',
  copied: 'Gekopieerd',
  close: 'Sluit',
  noScript: 'Schakel JavaScript in om te zoeken, of lees het verificatierapport.',
  badLink: 'Deze link naar een geval is onbekend. We hebben het startvoorbeeld geopend.',
  search: 'Zoek gevallen, code en meldingen',
  placeholder: 'Zoek gevallen of code',
  tool: 'Filter op hulpmiddel',
  tools: { all: 'Alle hulpmiddelen', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Filter op type geval',
  kinds: {
    all: 'Alle gevallen',
    proof: 'Bewijzen',
    refusal: 'Weigeringen',
    run: 'Uitvoeringen',
    check: 'AnTT-controles',
    upstream: 'Upstream',
  },
  kind: { proof: 'Bewijs', refusal: 'Verwachte weigering', run: 'Uitvoering', check: 'Controle', upstream: 'Upstream' },
  list: 'Kies een geval',
  browse: 'Bladeren',
  count: (n) => plural('nl', n, { one: '1 geval', other: `${n} gevallen` }),
  reset: 'Herstel',
  none: 'Geen overeenkomende gevallen',
  tryAgain: 'Probeer een functienaam, een les-ID of een woord uit een compilermelding.',
  previous: 'Vorig geval',
  next: 'Volgend geval',
  pass: 'Geval geslaagd',
  fail: 'Geval gefaald',
  unverified: 'Deze uitvoering heeft het voorbeeld niet geverifieerd.',
  refused: 'De compiler weigerde deze code met de verwachte diagnosemeldingen. Daarom is het geval geslaagd.',
  refusedTest: 'Deze test is geslaagd omdat de compiler de broncode weigerde en precies de verwachte fouttekst gaf.',
  upstream: 'Rattle heeft het volledige project gecontroleerd. Dit zijn de fragmenten die in de cursus staan.',
  source: 'Broncode',
  chooseFile: 'Kies een bestand of fragment',
  copyFile: 'Kopieer broncode',
  file: {
    sample: 'Cursusvoorbeeld',
    mixed: 'Voorbeeld in context',
    context: 'Geschreven voor dit geval',
    copy: 'Gekopieerd uit Rattle',
    excerpt: 'Cursusfragment',
  },
  full: 'Volledig bestand',
  copyNote: 'De runner kopieert dit bestand uit de vastgepinde revisie van Rattle. De inhoud staat bij de bronlink.',
  pathNote: 'De runner vervangt het pad tussen accolades door de bijbehorende map in jouw Rattle-kloon.',
  steps: 'Vastgelegde resultaten',
  checks: {
    AnTT: 'AnTT-controle',
    compile: 'Compileren',
    proof: 'Bouwen met bewijzen',
    run: 'Programma uitvoeren',
    refusal: 'Compilerweigering',
    test: 'Upstream-test',
  },
  expected: 'Verwacht',
  actual: 'Werkelijk',
  outcome: { pass: 'Geslaagd', fail: 'Gefaald' },
  diagnostics: 'Overeenkomende diagnoseregels',
  output: 'Exacte uitvoer kwam overeen',
  expectedOutput: 'Verwachte uitvoer',
  constraints: 'Diagnosecontroles',
  says: 'Vereiste patronen',
  never: 'Uitgesloten patronen',
  repeat: 'Herhaal dit geval',
  guide: 'Compilergids',
  prepare: 'Gebruik in een schone Rattlify-checkout Node.js 22 of nieuwer en draai eenmalig <code>npm ci</code>.',
  setup:
    'Volg de compilergids om Rattle en Bazel op x86-64 Linux in te stellen. Vervang het pad hieronder door de hoofdmap van je schone Rattle-kloon op de vastgelegde revisie.',
  rustSetup: 'Installeer de Rust-compiler. Deze gevallen draaien los van Rattle.',
  anttSetup:
    'Gebruik de AnTT-binary uit de Rattle-build op x86-64 Linux. Vervang het pad hieronder door de hoofdmap van je Rattle-kloon.',
  warning: 'De opdracht werkt de lokale verificatiebestanden bij. Deze pagina toont alleen opgeslagen resultaten.',
  copyCommand: 'Kopieer opdracht',
  provenance: 'Bronnen en verificatiedetails',
  notes: 'Opmerkingen bij dit geval',
  definition: 'Gevalsdefinitie',
  revision: 'Rattle-revisie',
  samples: 'Cursusvoorbeelden',
  bridge: 'Bezoek de brug',
  noSample: 'Dit geval controleert een bewering uit de tekst. Er hoort geen voorbeeld uit een les bij.',
  upstreamSource: 'Getest in de Rattle-repository',
  report: 'Verificatierapport',
  record: 'Bouwverslag',
  results: 'Resultatenbestand',
  more: 'Verificatie-instructies',
  provenanceFile: 'Bronnen van fragmenten',
  replacement: (id, before, after) => `In ${id} vervangt de runner ${before} door ${after}.`,
  names: {
    'accept-order': 'Precies op de limiet',
    'accept-order-strict': 'Een strengere bestellimiet',
    'add-bonus-checked': 'Controleren voor het optellen',
    'add-bonus-plain': 'Twee u8-waarden optellen',
    'add-bonus-requires': 'De aanroeper vragen de som te begrenzen',
    'add-bonus-wider': 'Optellen in een groter type',
    'add-bonus-wrapping': 'De som laten omslaan',
    'add-ten': 'Beloven tien op te tellen',
    'answer-program': 'Een programma dat 42 print',
    'antt-functions': 'Twee functies in AnTT',
    'antt-sum': 'Een lemma over sommen bewijzen',
    average: 'Een veilig gemiddelde',
    'average-plain-body': 'Optellen voor het delen',
    'bridge-big-counter': 'Een grotere brugteller',
    'bridge-full-counter': 'Een volle brugteller',
    'bridge-max': 'Het grootste getal kiezen',
    'bridge-max-swapped': 'De antwoorden in max omdraaien',
    'bridge-missing-plank': 'Een ontbrekende plank',
    'bridge-plank-in-range': 'De plank binnen bereik houden',
    'clear-both-clauses': 'De lijst tellen en leegmaken',
    'clear-both-clauses-lazy': 'De lijst vol laten',
    'clear-count-only': 'Alleen het aantal beloven',
    digits: 'Halveren zonder bovengrens',
    'digits-solved': 'De halveerlus begrenzen',
    'find-lazy': 'Een zoekfunctie die nooit zoekt',
    'find-lazy-both-clauses': 'De ontbrekende zoekclausule toevoegen',
    'hello-project': 'Een hello-project bouwen',
    'is-small': 'Vergelijken met ltb',
    'is-sorted': 'De sorteervolgorde controleren',
    largest: 'Het grootste element vinden',
    'least-by-hand': 'min met de hand bewijzen',
    'least-default-tactic': 'min bewijzen met de standaardtactiek',
    'least-swapped': 'De antwoorden in min omdraaien',
    'pattern-any-some': 'Een naam in een patroon',
    'pattern-equation': 'In plaats daarvan een vergelijking gebruiken',
    'pattern-equation-other': 'Een andere waarde teruggeven',
    'rattle-bank': 'Bankprogramma',
    'rattle-cancel': 'Annuleringsprogramma',
    'rattle-cards': 'Kaart-traits',
    'rattle-cat': 'Het cat-programma',
    'rattle-claims': 'Beweringen in bewijstermen',
    'rattle-clauses': 'Clausules met de hand',
    'rattle-counter': 'Tellerprogramma',
    'rattle-counters': 'Tellers in bewijstermen',
    'rattle-elements': 'Elementen in bewijstermen',
    'rattle-errors-bodies': 'Fouten in functielichamen',
    'rattle-errors-rs-contracts': 'Fouten in contracten van het Rust-dialect',
    'rattle-hello': 'Rattles hello-programma',
    'rattle-invariants': 'Invarianten in bewijstermen',
    'rattle-linear': 'Lineaire types',
    'rattle-operations': 'Operatieprogramma',
    'rattle-separate-a': 'Gescheiden compilatie',
    'rattle-slots': 'Slots met de hand',
    'rattle-stack': 'Stack-voorbeeld',
    'rattle-word-frequency': 'Woordfrequentie',
    'rust-borrowing': 'Een string lenen',
    'rust-grade': 'Een cijfer printen',
    'rust-moved-value': 'Een verplaatste waarde lenen',
    'rust-shapes': 'Vormen en options',
    'rust-total': 'Drie bedragen optellen',
    'rust-total-checked': 'Elke optelling controleren',
    'share-two-goals': 'Twee doelen nog open',
    'share-with-nobody': 'Delen met niemand',
    sift: 'Het sift-project',
    'sift-below-append': 'Een inductielemma toevoegen',
    'sift-count-small': 'De kleinere elementen tellen',
    'sift-keeps-equal': 'Elementen gelijk aan de limiet bewaren',
    'sift-one-goal-left': 'Eén doel openlaten',
    'sift-skips-positions': 'Om de andere positie overslaan',
    'sift-without-miss': 'De miss-clausule verwijderen',
    'take-first': 'Van voren pakken',
    'three-propositions': 'Drie proposities',
    'withdraw-below-zero': 'Meer opnemen dan het saldo',
  },
  summaries: {
    'accept-order': 'De functie uit de oefening “Precies op de limiet”, zoals de les haar toont.',
    'accept-order-strict':
      'Dezelfde functie nadat iemand <= verandert in <. De les zegt dat dit nog steeds slaagt. Het bestand is hier uitgeschreven, omdat de les alleen de eerste vorm laat zien.',
    'add-bonus-checked': 'Het antwoord “Test het” uit dezelfde les.',
    'add-bonus-plain':
      'De eerste functie uit de les “Drie manieren om te antwoorden”: een gewone + op twee u8-waarden, zonder iets dat zegt dat de som past.',
    'add-bonus-requires': 'Het antwoord “Vraag het aan de aanroeper” uit dezelfde les.',
    'add-bonus-wider':
      'Het vierde antwoord uit de les “Drie manieren om te antwoorden”, dat de les in woorden geeft: tel de twee u8-waarden op als u16. De les zegt dat dit geen overflow kan geven.',
    'add-bonus-wrapping':
      'Het antwoord “Verander de betekenis” uit dezelfde les. De les zegt dat er niets te bewijzen valt, dus heeft deze crate helemaal geen bewijsbestand.',
    'add-ten':
      'De functie uit de les “Wat een functie belooft: ensures”, op zichzelf in een crate, met de standaardtactiek als bewijsbestand.',
    'answer-program':
      'Het programma uit de les “Panics en eindeloze lussen”: een totale functie met een contract, en een main die het antwoord print. Het moet bouwen met zijn bewijs en 42 printen.',
    'antt-functions':
      'De twee functies uit de les “AnTT vanaf nul”, onder een regel die de getallen en de twee operatoren importeert die ze gebruiken.',
    'antt-sum':
      'Wat de opmerking aan het einde van de les “Lemma’s met inductie” beschrijft, met alleen AnTT: de importregels, de spec sum uit de les “Specs over lijsten”, en het lemma uit de eigen gids van AnTT. antt controleert het bestand zonder --allow-holes, zodat een gat het laat falen.',
    average: 'Het antwoord uit de les “Oefening: een juist gemiddelde”.',
    'average-plain-body':
      'Wat de les “Oefening: een juist gemiddelde” zegt over het voor de hand liggende functielichaam: (a + b) / 2 laat het doel open dat a + b geen overflow krijgt. Het bestand is hier uitgeschreven, omdat de les alleen de werkende variant toont.',
    'bridge-big-counter':
      'De pagina “Vijf talen, één brug” zegt dat Rattle met een grotere teller juist doortelt, na het bewijs dat de som past. Hier is de teller een u64, en de functie vraagt haar aanroeper om het feit dat er nog één bij past.',
    'bridge-full-counter':
      'De tweede fout van de pagina “Vijf talen, één brug”, waarvoor de pagina geen Rattle-code toont: een teller in een u8 krijgt er één bij, en niets zegt dat hij onder de 255 zit. De pagina zegt dat Rattle weigert.',
    'bridge-max':
      'Het Rattle-programma van de pagina “Vijf talen, één brug”: het voorbeeld uit de gids van Rattle, in de vier delen die de pagina toont (code, belofte, betekenis, bewijs), samengevoegd zoals in de gids. De pagina zegt dat het programma wordt gemaakt wanneer de code de belofte houdt.',
    'bridge-max-swapped':
      'De derde fout van de pagina “Vijf talen, één brug”: de twee antwoorden van max zijn omgedraaid, zodat de code het kleinste getal kiest en de belofte breekt. De pagina zegt dat Rattle weigert. Het bewijs wordt hier overgelaten aan de standaardtactiek, zodat de compiler het doel noemt dat open blijft.',
    'bridge-missing-plank':
      'De eerste fout van de pagina “Vijf talen, één brug”, waarvoor de pagina geen Rattle-code toont: een functie leest de plank met een getal dat van buitenaf komt, en niets zegt dat de brug zoveel planken heeft. De pagina zegt dat Rattle het niet bouwt. De les “Elke plus is een vraag” zegt dat het doel naar de lijst is vernoemd.',
    'bridge-plank-in-range':
      'Dezelfde functie met het feit waar de pagina om vraagt: het getal ligt binnen de brug. De pagina zegt dat Rattle dit moet bewijzen voordat een wandelaar naar een bestaande plank gaat. De clausule is die uit de les “Wat een functie nodig heeft: requires”.',
    'clear-both-clauses':
      'Dezelfde oefening met de tweede clausule, en een functielichaam dat de lijst echt leegmaakt.',
    'clear-both-clauses-lazy':
      'Het contract met beide clausules en het functielichaam dat de lijst vol laat. Nu moet de build falen op de clausule `emptied`. Het bestand is hier uitgeschreven, omdat geen enkele les deze functie toont.',
    'clear-count-only':
      'De oefening “Vind het gat” uit de les “Voor en na: now, old en new”: het contract dat alleen telt, met een functielichaam dat de lengte teruggeeft en de lijst vol laat. De les zegt dat zo’n functie zou slagen.',
    digits:
      'De functie uit de oefening “Halveren”, zoals de les haar toont: nog geen contract, maat of invariant. Zoals ze er staat weigert Rattle haar om één reden: niets zegt dat count + 1 in een u32 past.',
    'digits-solved':
      'Een volledig antwoord op de oefening “Halveren”: dezelfde functie met #[total], de maat die de les geeft (n zelf), en een invariant die uitlegt waarom de teller past: count + n is hooguit start. De bestanden zijn hier uitgeschreven, omdat de les alleen in woorden naar de maat vraagt.',
    'find-lazy':
      'De eerste poging tot een contract voor find in de les “Zwakke contracten”, met het luie functielichaam dat de les eronder zet. De les zegt: “Dit slaagt.” De regel boven de functie geeft item_at zijn betekenis, net als in Rattles eigen voorbeeld.',
    'find-lazy-both-clauses':
      'Het echte contract van find, met beide clausules, op het luie functielichaam uit de les “Zwakke contracten”. De les zegt dat de tweede clausule het luie functielichaam tegenhoudt, dus moet de build falen op de clausule `miss`. Het bestand is hier uitgeschreven.',
    'hello-project':
      'Het project uit de les “Maak je eigen project”, tot op de letter: de twee regels van MODULE.bazel met het pad van deze machine in plaats van /home/you/rattle/rattle, een kopie van Rattles .bazelversion, hello/BUILD.bazel en het programma uit Rattles eigen testen. De opdracht uit de les moet het bouwen en uitvoeren, en het programma moet hello printen.',
    'is-small': 'De functie uit dezelfde les die vergelijkt met ltb.',
    'is-sorted':
      'De functie uit de les “Elke plus is een vraag”, afkomstig uit de repository van Rattle. De les telt er drie vragen in en zegt dat alle drie volgen uit de lus. Hier staat ze op zichzelf in een crate, met de standaardtactiek en zonder invariant.',
    largest:
      'De functie uit de oefening “Het grootste element”, zoals de les haar toont: nog zonder contract en invariant.',
    'least-by-hand':
      'Dezelfde crate `least`, met het handmatige bewijs uit de les “Oefening: verifieer min” als het hele bewijsbestand.',
    'least-default-tactic':
      'De crate `least` uit de lessen “Schrijf je eerste spec-bestand” en “Oefening: verifieer min”: de code, de spec en het Bazel-bestand zoals de lessen ze tonen, en de ene regel die om de standaardtactiek vraagt als het hele bewijsbestand.',
    'least-swapped':
      'Wat de les “Oefening: verifieer min” de lezer laat proberen: de crate `least` met de twee takken van min omgedraaid, zodat ze het grootste getal geeft. De build moet falen, met het doel `returns` open. De bestanden zijn hier uitgeschreven, omdat het functielichaam niet uit de les komt.',
    'pattern-any-some':
      'De valkuil uit de lessen “Ware dingen zeggen” en “Contracten die misleiden”: een gewone naam in een patroon. Beide functies geven Some(3) terug, LIMIT is 10, en de lessen zeggen dat Rattle het zonder waarschuwing accepteert.',
    'pattern-equation':
      'De clausule die de les “Ware dingen zeggen” ervoor in de plaats geeft, op een functie die inderdaad de constante teruggeeft.',
    'pattern-equation-other':
      'Dezelfde clausule op een functie die Some(3) teruggeeft. De build moet falen, en precies dat onderscheidt de vergelijking van het patroon. Het bestand is hier uitgeschreven.',
    'rattle-bank':
      'Het eigen programma tests/first_programs/bank van Rattle, zoals het in de repository van Rattle staat. De cursus toont drie fragmenten uit de bestanden ervan. De eerste stap bouwt het programma met zijn bewijzen. De tweede is Rattles eigen test ervoor, die het programma uitvoert en de status en uitvoer vergelijkt met wat de repository verwacht.',
    'rattle-cancel':
      'Het eigen programma tests/programs/cancel van Rattle, zoals het in de repository van Rattle staat. De cursus toont één fragment uit de bestanden ervan. De eerste stap bouwt het programma met zijn bewijzen. De tweede is Rattles eigen test ervoor, die het programma uitvoert en de status en uitvoer vergelijkt met wat de repository verwacht.',
    'rattle-cards':
      'De eigen crate tests/programs/impl_trait/cards van Rattle, zoals ze in de repository van Rattle staat. De cursus toont één fragment uit de bestanden ervan. De build controleert de contracten, bewijzen en typering van de crate.',
    'rattle-cat':
      'Het eigen programma tests/programs/cat van Rattle, zoals het in de repository van Rattle staat. De cursus toont één fragment uit de bestanden ervan. De eerste stap bouwt het programma met zijn bewijzen. De tweede is Rattles eigen test ervoor, die het programma uitvoert en de status en uitvoer vergelijkt met wat de repository verwacht.',
    'rattle-claims':
      'De eigen crate compiler/proving/proof-terms/tests/examples/claims van Rattle, zoals ze in de repository van Rattle staat. De cursus toont twee fragmenten uit de bestanden ervan. De build controleert de contracten, bewijzen en typering van de crate.',
    'rattle-clauses':
      'De eigen crate tests/programs/by_hand/clauses van Rattle, zoals ze in de repository van Rattle staat. De cursus toont vier fragmenten uit de bestanden ervan. De build controleert de contracten, bewijzen en typering van de crate.',
    'rattle-counter':
      'Het eigen programma tests/programs/counter van Rattle, zoals het in de repository van Rattle staat. De cursus toont twee fragmenten uit de bestanden ervan. De eerste stap bouwt het programma met zijn bewijzen. De tweede is Rattles eigen test ervoor, die het programma uitvoert en de status en uitvoer vergelijkt met wat de repository verwacht.',
    'rattle-counters':
      'De eigen crate compiler/proving/proof-terms/tests/examples/scalars/counters van Rattle, zoals ze in de repository van Rattle staat. De cursus toont één fragment uit de bestanden ervan. De build controleert de contracten, bewijzen en typering van de crate.',
    'rattle-elements':
      'De eigen crate compiler/proving/proof-terms/tests/examples/elements van Rattle, zoals ze in de repository van Rattle staat. De cursus toont twee fragmenten uit de bestanden ervan. De build controleert de contracten, bewijzen en typering van de crate.',
    'rattle-errors-bodies':
      'Rattles eigen test voor de fouten in tests/errors/bodies.rt, zoals die in de repository van Rattle staat. De test slaagt alleen als de compiler dat bestand weigert en exact de tekst van tests/errors/bodies.stderr print. De cursus toont drie fragmenten uit die tekst.',
    'rattle-errors-rs-contracts':
      'Rattles eigen test voor de fouten in tests/errors/dialect/rs_contracts.rs, zoals die in de repository van Rattle staat. De test slaagt alleen als de compiler dat bestand weigert en exact de tekst van tests/errors/dialect/rs_contracts.stderr print. De cursus toont één fragment uit die tekst.',
    'rattle-hello':
      'Het eigen programma tests/programs/hello van Rattle, zoals het in de repository van Rattle staat. De cursus toont één fragment uit de bestanden ervan. De eerste stap bouwt het programma met zijn bewijzen. De tweede is Rattles eigen test ervoor, die het programma uitvoert en de status en uitvoer vergelijkt met wat de repository verwacht.',
    'rattle-invariants':
      'De eigen crate compiler/proving/proof-terms/tests/examples/invariants van Rattle, zoals ze in de repository van Rattle staat. De cursus toont één fragment uit de bestanden ervan. De build controleert de contracten, bewijzen en typering van de crate.',
    'rattle-linear':
      'Het eigen programma tests/programs/linear van Rattle, zoals het in de repository van Rattle staat. De cursus toont drie fragmenten uit de bestanden ervan. De eerste stap bouwt het programma met zijn bewijzen. De tweede is Rattles eigen test ervoor, die het programma uitvoert en de status en uitvoer vergelijkt met wat de repository verwacht.',
    'rattle-operations':
      'Het eigen programma tests/programs/operations van Rattle, zoals het in de repository van Rattle staat. De cursus toont één fragment uit de bestanden ervan. De eerste stap bouwt het programma met zijn bewijzen. De tweede is Rattles eigen test ervoor, die het programma uitvoert en de status en uitvoer vergelijkt met wat de repository verwacht.',
    'rattle-separate-a':
      'De eigen crate tests/programs/separate/a van Rattle, zoals ze in de repository van Rattle staat. De cursus toont vier fragmenten uit de bestanden ervan. De build controleert de contracten, bewijzen en typering van de crate.',
    'rattle-slots':
      'De eigen crate tests/programs/by_hand/slots van Rattle, zoals ze in de repository van Rattle staat. De cursus toont één fragment uit de bestanden ervan. De build controleert de contracten, bewijzen en typering van de crate.',
    'rattle-stack':
      'De eigen crate tests/runner/stack van Rattle, zoals ze in de repository van Rattle staat. De cursus toont één fragment uit de bestanden ervan. De build controleert de contracten, bewijzen en typering van de crate.',
    'rattle-word-frequency':
      'Het eigen programma tests/first_programs/word_frequency van Rattle, zoals het in de repository van Rattle staat. De cursus toont één fragment uit de bestanden ervan. De eerste stap bouwt het programma met zijn bewijzen. De tweede is Rattles eigen test ervoor, die het programma uitvoert en de status en uitvoer vergelijkt met wat de repository verwacht.',
    'rust-borrowing': 'Het programma dat de string uitleent met & en &mut. De uitvoer moet het paneel eronder zijn.',
    'rust-grade':
      'Het eerste programma uit de les over Rust, zoals rustc het compileert. De uitvoer moet tot op de letter het paneel eronder zijn.',
    'rust-moved-value':
      'Het programma dat een string gebruikt na hem te hebben weggegeven. rustc moet het om die reden weigeren: fout E0382, het lenen van de verplaatste waarde `name`.',
    'rust-shapes':
      'Het programma met een struct, een enum en Option uit de les over Rust. De uitvoer moet het paneel eronder zijn.',
    'rust-total':
      'Het startprogramma van de oefening, dat drie bedragen optelt. De les toont er geen uitvoer voor, dus zegt dit geval alleen wat het moet printen: 250 + 1.000 + 5.',
    'rust-total-checked':
      'De oplossing van de oefening met checked_add, los van de oefening gecontroleerd. De uitvoer moet het paneel eronder zijn: een totaal dat past, en None voor een totaal dat niet past.',
    'share-two-goals':
      'De functie uit de oefening “Tel de doelen”. De les zegt dat twee doelen open blijven: de deling vereist dat people ongelijk is aan 0, en de som moet in een u32 passen.',
    'share-with-nobody':
      'Het contract uit de oefening “Vind het probleem”, op een functielichaam dat 0 geeft wanneer er niemand is om mee te delen. De les zegt dat het contract precies dat vraagt.',
    sift: 'De volledige crate uit Rattles skills/rattle/SKILL.md, waarop het eindproject van de cursus is gebouwd. Het bewijsbestand is dat uit de les, met het blok imports dat SKILL.md laat plakken op de plek van het commentaar.',
    'sift-below-append':
      'Dezelfde crate met het lemma uit de les “Lemma’s met inductie” boven de standaardtactiek, en de regel uit de les die het aan de verzameling toevoegt.',
    'sift-count-small':
      'Dezelfde crate met de derde functie uit de oefening “Breid de crate uit”, en een invariant voor haar lus zoals de les die beschrijft: de teller tot nu toe plus de lengte van below voor wat overblijft is het eindantwoord, en de teller plus het aantal overgebleven elementen is hooguit de lengte van de lijst.',
    'sift-keeps-equal':
      'De eerste wijziging uit “Maak het nu stuk” in de les “De bewijzen, en ze kapotmaken”: x < limit wordt x <= limit. De les zegt dat small dan een open doel heeft.',
    'sift-one-goal-left':
      'De crate van het eindproject zonder het antwoord voor de clausule `miss`. De les “De bewijzen, en ze kapotmaken” zegt dat de standaardtactiek alles doet behalve dat ene doel.',
    'sift-skips-positions':
      'De tweede wijziging uit “Maak het nu stuk”: i += 1 wordt i += 2. De les zegt dat find dan een open doel heeft, namelijk dat over de invariant.',
    'sift-without-miss':
      'De derde wijziging uit “Maak het nu stuk”: find verliest zijn clausule `miss` en geeft meteen None terug, en de bewijzen verliezen wat ze over find zeggen. De les zegt dat dit slaagt.',
    'take-first':
      'Het contract uit de oefening “Pak van voren”, op een functielichaam dat het eerste element verwijdert met Vec::remove.',
    'three-propositions':
      'De drie antwoorden uit de oefening “Vertaal naar AnTT”, elk als de requires van een functie die heeft wat zij noemt. Het laat zien dat Rattle ze elk als een uitspraak leest.',
    'withdraw-below-zero':
      'Het contract uit de les “Hoe Rattle-waarden er in een contract uitzien” dat aftrekt, met een functielichaam dat 0 geeft wanneer het bedrag groter is dan het saldo. De les zegt dat het contract dan 0 belooft.',
  },
};
