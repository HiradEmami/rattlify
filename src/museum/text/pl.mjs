// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Muzeum błędów oprogramowania',
  description: 'Poznaj cztery prawdziwe awarie. Zmień dane wejściowe, złam obietnicę i wypróbuj poprawkę.',
  intro: 'Cztery prawdziwe awarie. Wykryjesz je za pomocą kontraktu?',
  open: 'Odwiedź muzeum',
  home: 'Wróć do Rattlify',
  language: 'Język',
  theme: 'Przełącz tryb jasny i ciemny',
  share: 'Udostępnij',
  close: 'Zamknij',
  gallery: 'Wybierz eksponat',
  exhibit: (n) => `Eksponat ${n}`,
  run: 'Spróbuj samodzielnie',
  fail: 'Obietnica złamana',
  pass: 'Obietnica dotrzymana',
  skip: 'Wywołanie wykluczone',
  fix: 'Wypróbuj poprawkę',
  undo: 'Cofnij poprawkę',
  reset: 'Przywróć przykład',
  playground: 'Otwórz w piaskownicy',
  draft: 'Przykład z muzeum',
  next: 'Następny eksponat',
  first: 'Pierwszy eksponat',
  decrease: 'Zmniejsz wartość',
  increase: 'Zwiększ wartość',
  tiny: 'Te uproszczone przykłady działają w symulatorze Rattlify. Oryginalne systemy korzystały z innego oprogramowania.',
  noScript: 'Włącz JavaScript, aby wypróbować kontrakty.',
  badLink: 'Link do eksponatu jest nieprawidłowy. Zwiedzanie zaczyna się tutaj.',
  shareTitle: 'Udostępnij ten eksponat',
  shareNote: 'Link otwiera eksponat z tym samym wejściem i kodem. Pieczątki zostają w tej przeglądarce.',
  copy: 'Kopiuj link',
  copied: 'Skopiowano',
  fallback: 'Zaznacz link i skopiuj go ręcznie.',
  ticket: 'Bilet do muzeum',
  stamps: (n, total) => `Pieczątki — ${n} z ${total}`,
  earned: 'Pieczątka zdobyta',
  unearned: 'Do zdobycia',
  hint: 'Złam obietnicę, a potem napraw błąd przy tych samych danych, aby zdobyć pieczątkę.',
  complete: 'Koniec zwiedzania!',
  finale: 'Wszystkie cztery błędy wykryte. Każda pieczątka oznacza sprawdzony i naprawiony przez ciebie przypadek.',
  print: 'Wydrukuj bilet',
  revisit: 'Wróć do eksponatów',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Przepełnienie liczby całkowitej',
      title: 'Za duża liczba',
      history:
        'Podczas pierwszego lotu Ariane 5 pewna wartość przekroczyła zakres 16-bitowej liczby całkowitej ze znakiem. Ten sam błąd konwersji wyłączył oba inercyjne układy odniesienia.',
      source: 'Dochodzenie w sprawie lotu 501 (PDF)',
      label: 'Nadwyżka ponad 32 700',
      fail: (n, result) =>
        `32 700 + ${n} = ${Number(result).toLocaleString('pl')}. Największa 16-bitowa liczba całkowita ze znakiem to 32 767. Spróbuj 67.`,
      skip: (n) =>
        `Nowy warunek wstępny wyklucza ${(32700 + n).toLocaleString('pl')} przed konwersją. Kod wywołujący nadal potrzebuje rozwiązania zastępczego lub szerszego typu.`,
      pass: (n, result) =>
        `Wynik to ${Number(result).toLocaleString('pl')}. Mieści się. Wybierz więcej niż 67, aby przekroczyć granicę.`,
      note: 'Obliczamy wartość w u64 i modelujemy tylko górną granicę konwersji.',
    },
    mars: {
      name: 'Sonda Mars Climate Orbiter',
      topic: 'Niezgodne jednostki',
      title: 'Zabrakło przeliczenia',
      history:
        'Oprogramowanie naziemne wysyłało impulsy silników w funtach siły razy sekunda. Układ nawigacji oczekiwał niutonosekund i zaniżył efekt około 4,45 razy. NASA utraciła orbiter.',
      source: 'Raport NASA o wypadku (PDF)',
      label: 'Impuls w lbf·s',
      fail: (n, result, want) =>
        `Odczytanie ${n} lbf·s jako ${result} N·s daje zbyt mały impuls. Model oczekuje ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Zero wygląda tak samo w obu jednostkach. Spróbuj dodatniego impulsu, by zobaczyć różnicę.'
          : `Funkcja przelicza teraz ${n} lbf·s na około ${want} N·s. Jednostki się zgadzają.`,
      note: 'Przybliżamy współczynnik ułamkiem 445 / 100 i używamy wielokrotności 20, by model nie musiał zaokrąglać.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Dzień przestępny',
      title: 'Data, której nie było',
      history:
        '29 lutego 2012 roku Azure dodał rok, aby ustalić datę wygaśnięcia certyfikatu. Dzień 29 lutego 2013 roku nie istniał. Błąd zakłócił działanie usługi.',
      source: 'Raport firmy Microsoft o incydencie',
      label: 'Dzień lutego 2012 roku',
      fail: () => `Przeniesienie dnia 29 do roku 2013 daje nieprawidłową datę. Tamten luty miał tylko 28 dni.`,
      pass: (n, result) =>
        n === 29
          ? 'Model używa daty 28 lutego 2013 roku, ostatniego dnia tego miesiąca.'
          : `Dzień ${result} lutego istnieje w obu latach. Spróbuj dnia 29.`,
      note: 'Wybraliśmy ostatni prawidłowy dzień. Inna zasada ustalania terminu mogłaby wskazać 1 marca.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Limit mocy obliczeniowej',
      title: 'Za mało czynnych serwerów',
      history:
        'Podczas prac konserwacyjnych w północnej Wirginii błędna wartość wejściowa wyłączyła więcej serwerów niż planowano. Trzeba było ponownie uruchomić dwa podsystemy S3, co przerwało działanie usługi.',
      source: 'Raport AWS o incydencie',
      label: 'Liczba serwerów do wyłączenia',
      fail: (n, result) =>
        `Po wyłączeniu ${n} z 12 zostaje ${result}. W tym przykładzie muszą działać co najmniej 4 serwery.`,
      pass: (n, result) => `W puli działa ${result} z 12 serwerów. Spróbuj wyłączyć więcej niż 8.`,
      skip: (n) =>
        `Warunek wstępny blokuje żądanie wyłączenia ${n} serwerów. Kod wywołujący musi pozostawić w sieci co najmniej 4 z 12.`,
      note: 'Liczby serwerów są przykładowe. Po incydencie AWS dodał kontrole minimalnej dostępnej mocy.',
    },
  },
};
