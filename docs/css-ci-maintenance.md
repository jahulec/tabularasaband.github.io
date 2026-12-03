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

Pierwszy przebieg samej poprawki runnera: [GitHub Actions](https://github.com/jahulec/tabularasaband.github.io/actions/runs/47108756051). Instalacja przeglądarek, smoke oraz UI/UX przeszły na Ubuntu 24.04. Lighthouse dotarł do rzeczywistego problemu strony: na Koncertach biały tekst przycisków biletowych na tle `#f4002f` ma kontrast 4,29:1 przy wymaganych 4,5:1. Dlatego dostępność Koncertów wynosi 96/100 i cały Quality Gate nie jest zielony. Strona główna uzyskała 100/100 w dostępności.

Problem kontrastu jest obecny już przed reorganizacją CSS. Nie zmieniono koloru ani wielkości tekstu, nie wyłączono tego audytu, nie obniżono wymaganego wyniku i nie dodano wyjątku. Wymóg zachowania obecnego wyglądu ma pierwszeństwo przed uzyskaniem zielonego wyniku przez zmianę strony.

Weryfikacja lokalna końcowych zmian: **68/68** (`npm test`: 11 generatorów, 42 smoke, 15 UI/UX), kodowanie, SEO 22 stron oraz zgodność wszystkich czterech paczek CSS — poprawne. Pełne drzewo reguł źródłowych porównano z wersją wyjściową; różnice dotyczą wyłącznie białych znaków. Kolejny przebieg z nową kontrolą zgodności CSS: [GitHub Actions](https://github.com/jahulec/tabularasaband.github.io/actions/runs/47109468901).

Ten kolejny przebieg potwierdził zgodność CSS na Linux, testy generatorów i smoke, a następnie ujawnił niestabilność starego testu przewijania `/shop.html`: początkowy pomiar zakładał nadmiar treści, choć po ustaleniu fontów krótka strona mieściła się w oknie. Test poprawiono, czekając na fonty i mierząc aktualny zakres przy każdej próbie. Strona z nadmiarem treści nadal musi się przewijać; blokady przewijania i przechwytywanie gestu są nadal sprawdzane. Trzy kolejne lokalne powtórzenia tego testu przeszły. Nie zmieniano kodu strony ani CSS w celu usunięcia błędu testu.

## Wynik końcowy

[Przebieg końcowego kodu na main](https://github.com/jahulec/tabularasaband.github.io/actions/runs/47110497526) potwierdził instalację przeglądarek, kodowanie, budowanie, zgodność CSS, SEO, generatory, smoke i UI/UX. Poprawiony test przewijania przeszedł także w Linux. CMS Build i GitHub Pages zakończyły się powodzeniem; sprawdzono również SHA-256 czterech publicznie serwowanych paczek CSS względem wyjściowego wyglądu.

Cały Quality Gate nadal ma wynik negatywny wyłącznie na etapie Lighthouse: kontrast przycisków Koncertów daje dostępność 96/100, a LCP mobilnej strony głównej wyniósł 4651 ms przy progu 4500 ms. W pierwszym pomiarze tego samego wyglądu LCP wynosił 4396 ms. Żadnego z tych progów nie obniżono. Naprawiono uruchamianie CI, ale nie deklaruje się zielonego całego Quality Gate ani rozwiązania wszystkich wcześniejszych problemów jakości strony.
