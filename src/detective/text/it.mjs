export default {
  title: 'Detective Rattle',
  description:
    'Tre ipotesi spiegano la scena del crimine. Esegui test per dimostrare quale errore ha causato il guasto.',
  play: 'Indaga',
  cases: 'Fascicoli',
  input: 'Ingresso',
  expected: 'Atteso',
  observed: 'Osservato',
  choose: 'Scegli un test',
  run: 'Esegui test',
  theories: 'Le tue ipotesi',
  forecast: 'Previsioni per',
  submit: 'Chiudi il caso',
  next: 'Caso successivo',
  script: {
    tests: 'Test',
    misses: 'False piste',
    logged: 'Già testato',
    open: 'Più di un’ipotesi combacia ancora. Testa un ingresso su cui le loro previsioni differiscono.',
    conflict: 'Questo test esclude la tua ipotesi.',
    predicted: 'Previsto',
    solvedTitle: 'Caso chiuso!',
    finished: 'Tutti e sei i casi risolti!',
    unknown: 'Caso sconosciuto. Ecco il primo.',
    files: {
      bell: {
        name: 'La campana muta',
        story:
          'La campana del treno deve suonare con 4 o più passeggeri. È rimasta muta. Un suono vale 1 e il silenzio vale 0.',
        theories: [
          'Aspetta almeno 6 passeggeri.',
          'Richiede più di 4 passeggeri.',
          'Suona solo con esattamente 5 passeggeri.',
        ],
        hint: 'Prova con 5 passeggeri, poi con un gruppo più numeroso.',
        fix: 'La campana ha saltato il valore limite. Includi il 4 nel controllo.',
      },
      gold: {
        name: 'La pepita scomparsa',
        story: 'La bilancia dovrebbe indicare la più pesante tra tre pepite d’oro. Ne ha indicata una più leggera.',
        theories: ['Confronta solo le prime due.', 'Sceglie sempre la prima.', 'Sceglie sempre la seconda.'],
        hint: 'Rendi più pesante prima la prima pepita, poi la seconda.',
        fix: 'La terza pepita non è mai entrata nel confronto. Confrontala con la più pesante delle prime due.',
      },
      fare: {
        name: 'Manca una moneta',
        story:
          'Due tariffe dovrebbero dare come media un numero intero di monete, arrotondato per difetto. Manca una moneta.',
        theories: [
          'Arrotonda la media per difetto a un numero pari.',
          'Toglie una moneta dalla media arrotondata se almeno una tariffa è dispari.',
          'Dimezza ciascuna tariffa separatamente e scarta entrambe le frazioni.',
        ],
        hint: 'Confronta due tariffe dispari con una coppia che ha solo una tariffa dispari.',
        fix: 'Due metà scartate formano una moneta intera. Conserva i resti fino alla fine.',
      },
      flood: {
        name: 'L’allarme alluvione',
        story: 'L’allarme conta le letture strettamente superiori a 5. Il conteggio era troppo alto.',
        theories: ['Conta ogni lettura.', 'Inizia a contare da 1.', 'Conta anche le letture uguali a 5.'],
        hint: 'Prova due letture pari a 5. Poi includi una lettura inferiore a 5.',
        fix: 'Una lettura di 5 è finita nel conteggio. Contano solo i valori più alti.',
      },
      seat: {
        name: 'Biglietto 7',
        story:
          'La controllora cerca la prima posizione con il biglietto 7. Le posizioni partono da 0. Lo scanner l’ha mandata troppo avanti.',
        theories: [
          'Segnala l’ultima corrispondenza.',
          'Conta le posizioni da 1.',
          'Segnala sempre l’ultima posizione.',
        ],
        hint: 'Cerca due biglietti 7 seguiti da un biglietto diverso.',
        fix: 'Una corrispondenza successiva ha sovrascritto la prima. Fermati appena trovi il primo 7.',
      },
      swap: {
        name: 'Le bisacce gemelle',
        story: 'Due bisacce dovevano scambiarsi i carichi. Entrambe hanno finito con lo stesso peso.',
        theories: [
          'Entrambe ricevono il carico più pesante.',
          'Entrambe ricevono il carico originale della seconda.',
          'Entrambe ricevono sempre 7.',
        ],
        hint: 'Prova con la prima bisaccia più pesante. Poi prova una seconda bisaccia che pesi meno di 7.',
        fix: 'Il primo carico è stato sovrascritto. Salva entrambi i valori originali prima di scambiarli.',
      },
    },
  },
};
