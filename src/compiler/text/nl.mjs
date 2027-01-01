export default {
  title: 'De Rattle-compiler',
  open: 'Bouw hem zelf',
  language: 'Taal',
  home: 'Terug naar Rattlify',
  theme: 'Wissel lichte of donkere modus',
  description:
    'Bekijk hoe Rattlify de Rattle-compiler van Anthropic uit broncode bouwde, herhaal de build op Linux en maak zelf een minicompiler.',
  intro: 'De compiler is geschreven in Rattle. Wie heeft hem dan als eerste gecompileerd?',
  subtitle:
    'We bouwden de compiler van Anthropic uit broncode om de cursus te controleren. Volg de build van de eerste hulpmiddelen tot twee identieke uitvoerbare bestanden.',
  download: 'Download onze Linux-build',
  build: 'Bouw uit broncode',
  try: 'Maak een minicompiler',
  trail: 'Hoe hij zichzelf bouwt',
  stage: 'Fase',
  stages: [
    [
      'Begin met Rust',
      'Cargo bouwt AnTT, een bewijsassistent die ook programma’s kan uitvoeren. Zo kunnen we beginnen zonder uitvoerbaar Rattle-bestand.',
    ],
    [
      'De eerste compiler',
      'AnTT draait een kleine compiler geschreven in AnTT. Die vertaalt de eigen broncode van de Rattle-compiler naar een traag uitvoerbaar bestand zonder bewijscontroleur.',
    ],
    [
      'De volledige compiler',
      'Dat eerste uitvoerbare bestand compileert diezelfde broncode opnieuw. Dit keer bevat het resultaat wel de bewijscontroleur. Rattle bouwt nu zichzelf.',
    ],
    [
      'Snelheid maken',
      'De volledige compiler maakt een snellere ontwikkelbuild. Die kan de zware optimalisaties in de volgende stap aan.',
    ],
    [
      'Optimalisatie aanzetten',
      'De ontwikkelcompiler bouwt dezelfde broncode met O3-optimalisaties. Bewaar deze bytes voor de eindvergelijking.',
    ],
    [
      'Elke byte vergelijken',
      'De geoptimaliseerde compiler herhaalt die build. In onze run leverden fases 4 en 5 exact dezelfde bytes op.',
    ],
  ],
  record: 'Ons bouwverslag',
  jobs: 'Onze GitHub-runner met vier threads redde het niet in één taak. We beperkten parallel werk en bewaarden voltooide stappen over drie taken. De build duurde ongeveer 6 uur en 25 minuten.',
  caution:
    'Beide kopieën kwamen uit één run. Een andere machine kan andere bytes opleveren. Deze controle alleen kan niet aantonen dat de compiler juist is.',
  sources: ['Bouwlog', 'Workflow-notities', 'Bootstrap-fases', 'Vertrouwensaannames'],
  system: 'Wat je nodig hebt',
  needs:
    'Gebruik x86-64 Linux met AVX2. Reken voor de broncodebuild op 32 GiB RAM en 4–6 uur op 12 cores. Zorg voor netwerktoegang en ruimte voor de toolchain en bouwbestanden.',
  tools:
    'Installeer Git, GCC, rustup, Bash 4.4 of nieuwer en GNU coreutils 8.31 of nieuwer. Installeer voor het voorbeeld Bazelisk als bazel. De repository legt de Bazel-versie vast.',
  warning:
    'Rattle is een onderzoeksprototype. Werk in een sandbox met vertrouwde voorbeelden. Houd het weg van productie en onvertrouwde code.',
  upstream: 'Oorspronkelijke bouwinstructies',
  install: 'Download Bazelisk',
  commands: [
    [
      'Haal de exacte broncode op',
      'Begin in een nieuwe map. Kloon de hele repository zodat de naastgelegen mappen antt en x86-model op hun plek blijven. Draai alle drie de blokken in dezelfde Bash-sessie.',
    ],
    [
      'Draai de bootstrap',
      'De subshell installeert de target voor de Rust-toolchain van AnTT. De build kan een uur stil blijven. Wacht tot hij succesvol klaar is. Je compiler staat daarna in build/rattle.',
    ],
    [
      'Bewijs een programma en voer het uit',
      'Blijf in de submap rattle. Bazel controleert bij de eerste run de logica en de standaardbibliotheek. Het cat-programma moet hello naar je terugprinten.',
    ],
  ],
  copy: 'Kopieer opdrachten',
  copied: 'Gekopieerd',
  manual: 'Opdrachten geselecteerd. Gebruik de kopieerfunctie van je apparaat.',
  tiny: 'Maak een minicompiler',
  demo: 'Probeer een taal met alleen enkele cijfers, optellen en vermenigvuldigen. Dit lesmodel draait hier in je browser. De echte Rattle-compiler draait op Linux.',
  expression: 'Expressie',
  run: 'Compileer',
  compare: 'Probeer een andere',
  invalid: 'Wissel een cijfer en een operator af. Gebruik + of *, met hooguit 12 cijfers in totaal.',
  explain: [
    ['Lees de broncode', 'Splits die op in cijfers en operatoren. Negeer spaties.'],
    ['Groepeer de termen', 'Vermenigvuldig vóór het optellen. Haakjes laten zien welke bewerkingen bij elkaar horen.'],
    ['Geef instructies uit', 'Schrijf elk paar invoerwaarden vóór de operator. PUSH zet een getal op de stack.'],
    [
      'Voer de instructies uit',
      'ADD of MUL pakt de laatste twee getallen en zet hun som of product terug. Het laatste getal is het antwoord.',
    ],
  ],
  result: 'Resultaat',
  extend:
    'Probeer eens de volgorde van de operatoren te wisselen. Welke instructie verschuift? Om je eigen versie te bouwen, schrijf je eerst de getallen en operatoren op losse kaartjes en leg je ze daarna in uitvoeringsvolgorde.',
  next: 'Bekijk een echte expressiecompiler in Rattle',
  evidence: 'Bekijk het bewijsmateriaal',
  browse: (n) =>
    `Verken ${n} vastgelegde gevallen uit de cursus, waaronder voorbeelden die de hulpmiddelen moeten weigeren. Open een geval om de invoer, het verwachte resultaat en de werkelijke uitkomst te zien.`,
  explore: 'Open Bewijsverkenner',
  report: 'Lees het rapport',
};
