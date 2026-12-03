# Porządkowanie CSS i naprawa Quality Gate

## Zakres i zachowanie wyglądu

Źródło głównego arkusza podzielono na 12 modułów w `styles/`. Jawna kolejność w `styles/manifest.json` zachowuje dotychczasową kaskadę. `styles.css` pozostaje składanym plikiem wynikowym. Nie zmieniono reguł, selektorów, wartości, media queries ani kolejności nadpisań. Nie dodano zapytań HTTP o osobne moduły.

Porównanie po budowaniu: treść czterech minifikowanych paczek CSS jest zgodna z wersją opublikowaną w commicie `b32061c`. Pliki HTML, skrypty przeglądarkowe, fonty i zdjęcia nie zmieniły się w ramach tego zadania. To sprawdzenie dotyczy wszystkich reguł i breakpointów, nie tylko wybranych zrzutów ekranu. Końce linii LF/CRLF są normalizowane przed obliczaniem hashy.

Dodano `npm run check:styles`: sprawdza aktualność złożonego `styles.css` oraz SHA-256 wszystkich czterech paczek. Próba kontrolna z tymczasową zmianą paczki została prawidłowo odrzucona; plik następnie przywrócono. Wzorzec nie został zaktualizowany do zmienionego wyglądu.

Instrukcja dalszego utrzymania i kolejność modułów: [styles/README.md](../styles/README.md). Starsze nadpisania zostały zachowane celowo: ich automatyczne usuwanie lub przestawianie nie daje gwarancji zgodności wszystkich stanów strony.

## Oczekiwania testów

Tytuł hero, tytuł filmu i ID YouTube pochodzą z `data/home.json`. Oczekiwana liczba aktualności uwzględnia opublikowane wpisy z `content/news/`. Dzięki temu zwykła edycja treści nie wymaga poprawiania stałych w testach. Nadal sprawdzane są otwieranie czytnika, przewijanie, układ mobilny i odtwarzacz uruchamiany po kliknięciu.

Waga 900 dla wyróżnień Press pozostaje jawnym wymaganiem testu i nie jest wyliczana z bieżącego DOM. Nie zmieniono typografii, aby dopasować ją do starego oczekiwania 800.

## CI

Quality Gate używa `ubuntu-24.04`, obsługiwanego przez zablokowaną wersję Playwright 1.58.2. Potwierdzenie: [źródła wersji Playwright](https://github.com/microsoft/playwright/blob/v1.58.2/packages/playwright-core/src/server/registry/nativeDeps.ts). Pozostawiono dotychczasowe progi Lighthouse; nie obniżono wymagań.

Do Quality Gate dodano budowanie zasobów, kontrolę zgodności CSS, SEO i testy generatorów. CMS Build również sprawdza zgodność CSS i zapisuje złożony arkusz; CMS Media zapisuje go razem z pozostałymi zasobami.

Pierwszy przebieg samej poprawki runnera: [GitHub Actions](https://github.com/jahulec/tabularasaband.github.io/actions/runs/47108756051). Instalacja przeglądarek, smoke oraz UI/UX przeszły na Ubuntu 24.04. Wynik pełnego przebiegu zmian jest uzupełniany po jego zakończeniu.
