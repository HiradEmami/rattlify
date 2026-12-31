// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Museum van softwarefouten',
  description: 'Onderzoek vier echte incidenten. Verander de invoer, breek een belofte en probeer een oplossing.',
  intro: 'Vier echte incidenten. Kun jij ze met een contract opsporen?',
  open: 'Bezoek het museum',
  home: 'Terug naar Rattlify',
  language: 'Taal',
  theme: 'Wissel lichte en donkere modus',
  share: 'Delen',
  close: 'Sluiten',
  gallery: 'Kies een museumstuk',
  exhibit: (n) => `Museumstuk ${n}`,
  run: 'Probeer het zelf',
  fail: 'Belofte gebroken',
  pass: 'Belofte nagekomen',
  skip: 'Aanroep uitgesloten',
  fix: 'Probeer een oplossing',
  undo: 'Oplossing ongedaan maken',
  reset: 'Voorbeeld herstellen',
  playground: 'Openen in de speeltuin',
  draft: 'Museumvoorbeeld',
  next: 'Volgend museumstuk',
  first: 'Eerste museumstuk',
  decrease: 'Invoer verlagen',
  increase: 'Invoer verhogen',
  tiny: 'Deze vereenvoudigde voorbeelden draaien in de simulator van Rattlify. De oorspronkelijke systemen gebruikten andere software.',
  noScript: 'Schakel JavaScript in om de contracten uit te proberen.',
  badLink: 'Deze link naar een museumstuk is ongeldig. De rondleiding begint hier.',
  shareTitle: 'Deel dit museumstuk',
  shareNote: 'De link opent dit museumstuk met dezelfde invoer en code. Je stempels blijven in deze browser.',
  copy: 'Link kopiëren',
  copied: 'Gekopieerd',
  fallback: 'Selecteer de link en kopieer hem handmatig.',
  ticket: 'Museumkaartje',
  stamps: (n, total) => `${n} van ${total} stempels`,
  earned: 'Stempel verdiend',
  unearned: 'Nog te verdienen',
  hint: 'Breek de belofte en herstel haar met dezelfde invoer om een stempel te verdienen.',
  complete: 'Rondleiding voltooid!',
  finale: 'Je hebt alle vier de fouten gevonden. Elke stempel staat voor een geval dat je hebt getest en hersteld.',
  print: 'Kaartje afdrukken',
  revisit: 'Terug naar de museumstukken',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Overloop van een geheel getal',
      title: 'Eén getal te groot',
      history:
        'Bij de eerste vlucht van Ariane 5 viel een waarde buiten het bereik van een 16-bits geheel getal met teken. Dezelfde conversiefout schakelde beide traagheidsreferentiesystemen uit.',
      source: 'Onderzoek naar vlucht 501 (PDF)',
      label: 'Hoeveelheid boven 32.700',
      fail: (n, result) =>
        `32.700 + ${n} = ${Number(result).toLocaleString('nl')}. Het grootste 16-bits gehele getal met teken is 32.767. Probeer 67.`,
      skip: (n) =>
        `De nieuwe voorwaarde sluit ${(32700 + n).toLocaleString('nl')} vóór de conversie uit. De aanroeper heeft nog een alternatief of een ruimer type nodig.`,
      pass: (n, result) =>
        `Het resultaat is ${Number(result).toLocaleString('nl')}. Dat past. Ga boven 67 om de grens te overschrijden.`,
      note: 'We rekenen met u64 en modelleren alleen de bovengrens van de conversie.',
    },
    mars: {
      name: 'Sonde Mars Climate Orbiter',
      topic: 'Verschillende eenheden',
      title: 'Een ontbrekende omrekening',
      history:
        'De grondsoftware stuurde impulsen van de stuurraketten in pondkrachtseconden. De navigatie verwachtte newtonseconden en onderschatte het effect met een factor van circa 4,45. NASA verloor de ruimtesonde.',
      source: 'NASA-rapport over het incident (PDF)',
      label: 'Impuls in lbf·s',
      fail: (n, result, want) =>
        `Als je ${n} lbf·s leest als ${result} N·s, is de impuls te klein. Het model verwacht ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Nul ziet er in beide eenheden hetzelfde uit. Probeer een positieve impuls om het verschil te zien.'
          : `De functie zet ${n} lbf·s nu om in ongeveer ${want} N·s. De eenheden kloppen.`,
      note: 'We benaderen de factor met 445 / 100 en gebruiken veelvouden van 20 zodat het model niet hoeft af te ronden.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Schrikkeldag',
      title: 'De datum die nooit bestond',
      history:
        'Op 29 februari 2012 telde Azure een jaar op om de vervaldatum van een certificaat te bepalen. 29 februari 2013 bestond niet. De fout verstoorde de dienstverlening.',
      source: 'Incidentrapport van Microsoft',
      label: 'Dag in februari 2012',
      fail: () => `Dag 29 overnemen in 2013 levert een ongeldige datum op. Die februari had maar 28 dagen.`,
      pass: (n, result) =>
        n === 29
          ? 'Het model gebruikt 28 februari 2013, de laatste geldige dag van die maand.'
          : `${result} februari bestaat in beide jaren. Probeer dag 29.`,
      note: 'We kozen voor de laatste geldige dag. Een ander vervalbeleid zou 1 maart kunnen kiezen.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Capaciteitsgrens',
      title: 'Te weinig servers actief',
      history:
        'Tijdens onderhoud in Noord-Virginia haalde een verkeerde invoer meer servers offline dan bedoeld. Twee S3-subsystemen moesten herstarten, waardoor de dienst werd onderbroken.',
      source: 'Incidentrapport van AWS',
      label: 'Servers om offline te halen',
      fail: (n, result) =>
        `Als je ${n} van de 12 servers offline haalt, blijven er ${result} over. Dit voorbeeld heeft minstens 4 actieve servers nodig.`,
      pass: (n, result) => `Van de 12 servers blijven er ${result} actief. Probeer er meer dan 8 offline te halen.`,
      skip: (n) =>
        `De voorwaarde blokkeert het verzoek om ${n} servers offline te halen. De aanroeper moet minstens 4 van de 12 online houden.`,
      note: 'De aantallen zijn een voorbeeld. AWS voegde na het incident controles op de minimale capaciteit toe.',
    },
  },
};
