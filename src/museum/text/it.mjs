// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Museo dei bug del software',
  description: 'Esplora quattro guasti reali. Cambia un input, infrangi una promessa e prova una correzione.',
  intro: 'Quattro guasti reali. Riesci a scoprirli con un contratto?',
  open: 'Visita il museo',
  home: 'Torna a Rattlify',
  language: 'Lingua',
  theme: 'Cambia tra modalità chiara e scura',
  share: 'Condividi',
  close: 'Chiudi',
  gallery: 'Scegli un reperto',
  exhibit: (n) => `Reperto ${n}`,
  run: 'Prova tu',
  fail: 'Promessa infranta',
  pass: 'Promessa mantenuta',
  skip: 'Chiamata esclusa',
  fix: 'Prova una correzione',
  undo: 'Annulla correzione',
  reset: 'Ripristina esempio',
  playground: 'Apri nel laboratorio',
  draft: 'Esempio del museo',
  next: 'Reperto successivo',
  first: 'Primo reperto',
  decrease: 'Riduci l’input',
  increase: 'Aumenta l’input',
  tiny: 'Questi esempi semplificati girano nel simulatore di Rattlify. I sistemi originali usavano software diversi.',
  noScript: 'Attiva JavaScript per provare i contratti.',
  badLink: 'Il link del reperto non è valido. La visita inizia qui.',
  shareTitle: 'Condividi questo reperto',
  shareNote: 'Il link apre il reperto con lo stesso input e lo stesso codice. I timbri restano in questo browser.',
  copy: 'Copia link',
  copied: 'Copiato',
  fallback: 'Seleziona il link e copialo a mano.',
  ticket: 'Biglietto del museo',
  stamps: (n, total) => `Timbri — ${n} su ${total}`,
  earned: 'Timbro ottenuto',
  unearned: 'Da ottenere',
  hint: 'Infrangi la promessa, poi correggi l’errore con lo stesso input per ottenere un timbro.',
  complete: 'Visita completata!',
  finale: 'Hai trovato tutti e quattro i bug. Ogni timbro indica un caso che hai verificato e corretto.',
  print: 'Stampa biglietto',
  revisit: 'Torna ai reperti',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Overflow di un intero',
      title: 'Un numero troppo grande',
      history:
        'Al primo volo di Ariane 5 un valore superò l’intervallo di un intero con segno a 16 bit. Lo stesso errore di conversione spense entrambi i sistemi di riferimento inerziale.',
      source: 'Inchiesta sul volo 501 (PDF)',
      label: 'Quantità oltre 32.700',
      fail: (n, result) =>
        `32.700 + ${n} = ${Number(result).toLocaleString('it')}. Il massimo intero con segno a 16 bit è 32.767. Prova 67.`,
      skip: (n) =>
        `La nuova precondizione esclude ${(32700 + n).toLocaleString('it')} prima della conversione. Chi chiama la funzione ha ancora bisogno di un’alternativa o di un tipo più ampio.`,
      pass: (n, result) =>
        `Il risultato è ${Number(result).toLocaleString('it')}. Rientra nell’intervallo. Vai oltre 67 per superare il limite.`,
      note: 'Calcoliamo il valore con u64 e modelliamo solo il limite superiore della conversione.',
    },
    mars: {
      name: 'Sonda Mars Climate Orbiter',
      topic: 'Unità incompatibili',
      title: 'Una conversione dimenticata',
      history:
        'Il software a terra inviava gli impulsi dei propulsori in libbre forza secondo. La navigazione si aspettava newton secondo e sottostimò l’effetto di un fattore di circa 4,45. La NASA perse la sonda orbitale.',
      source: 'Rapporto NASA sull’incidente (PDF)',
      label: 'Impulso in lbf·s',
      fail: (n, result, want) =>
        `Leggere ${n} lbf·s come ${result} N·s dà un impulso troppo piccolo. Il modello si aspetta ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Zero è uguale nelle due unità. Prova un impulso positivo per vedere la differenza.'
          : `Ora la funzione converte ${n} lbf·s in circa ${want} N·s. Le unità concordano.`,
      note: 'Approssimiamo il fattore con 445 / 100 e usiamo multipli di 20 per evitare arrotondamenti nel modello.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Giorno bisestile',
      title: 'La data mai esistita',
      history:
        'Il 29 febbraio 2012 Azure aggiunse un anno per fissare la scadenza di un certificato. Il 29 febbraio 2013 non esisteva. L’errore causò un disservizio.',
      source: 'Rapporto Microsoft sull’incidente',
      label: 'Giorno di febbraio 2012',
      fail: () => `Copiare il giorno 29 nel 2013 dà una data non valida. Quel febbraio aveva solo 28 giorni.`,
      pass: (n, result) =>
        n === 29
          ? 'Il modello usa il 28 febbraio 2013, ultimo giorno valido del mese.'
          : `Il ${result} febbraio esiste in entrambi gli anni. Prova il giorno 29.`,
      note: 'Abbiamo scelto l’ultimo giorno valido. Un’altra regola di scadenza potrebbe scegliere il 1º marzo.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Limite di capacità',
      title: 'Troppo pochi server attivi',
      history:
        'Durante la manutenzione nella Virginia settentrionale, un input errato mise fuori linea più server del previsto. Due sottosistemi S3 dovettero riavviarsi, interrompendo il servizio.',
      source: 'Rapporto AWS sull’incidente',
      label: 'Server da scollegare',
      fail: (n, result) =>
        `Scollegando ${n} server su 12, ne restano ${result}. Questo esempio richiede almeno 4 server attivi.`,
      pass: (n, result) => `Il gruppo mantiene attivi ${result} server su 12. Prova a scollegarne più di 8.`,
      skip: (n) =>
        `La precondizione blocca la richiesta di scollegare ${n} server. Chi chiama la funzione deve lasciarne in linea almeno 4 su 12.`,
      note: 'I numeri dei server sono esemplificativi. Dopo l’incidente AWS ha aggiunto controlli sulla capacità minima.',
    },
  },
};
