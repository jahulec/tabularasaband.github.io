# Style strony

Źródłem głównego arkusza są moduły wymienione w `manifest.json`. Ich kolejność jest jawna i odpowiada dotychczasowej kolejności w `styles.css`. Nie wolno ich sortować automatycznie ani przenosić reguł pomiędzy modułami bez sprawdzenia kaskady.

| Moduł | Zawartość |
| --- | --- |
| `00-foundation.css` | Oryginalne style bazowe i komponenty, fonty, starsze reguły mobilne |
| `10-shared-shell.css` | Wspólny nagłówek, menu, stopka i powłoka podstron |
| `20-content-pages.css` | O nas, Kontakt, Koncerty i Muzyka |
| `30-home-desktop.css` | Główna kompozycja strony głównej i jej kolejne warstwy |
| `40-home-mobile.css` | Mobilna kompozycja i animacje strony głównej |
| `50-navigation-content.css` | Końcowe ustawienia nawigacji, powłoki i treści |
| `60-cookie-consent.css` | Interfejs zgód cookies |
| `70-component-refinements.css` | Dopracowanie komponentów, odstępów, Press i muzyki |
| `80-news-reader.css` | Lista aktualności i czytnik artykułów |
| `90-media-motion.css` | Ruch zdjęć i zachowanie sekcji |
| `100-typography-shows.css` | Typografia, kalendarz i ustawienia tła |
| `110-final-stability.css` | Obowiązujące końcowe poprawki stabilności, typografii i stopki |

## Budowanie

Edytuj właściwy moduł. `npm run build:assets` składa moduły do `styles.css`, a następnie tworzy dotychczasowe paczki minifikowane. `styles.css` jest plikiem wynikowym i pozostaje pod dotychczasowym adresem. Przeglądarka nie pobiera modułów osobno; ścieżki fontów i obrazów nadal są względem katalogu głównego.

Nie dodawaj kolejnych poprawek na końcu `styles.css` — generator je wykryje. Nie wprowadzono `@import`, `@layer` ani zmiany specyficzności selektorów.

## Zachowanie wyglądu

W ramach porządkowania każda istniejąca reguła, wartość, `!important`, media query i ich kolejność zostały zachowane. Usunięcie starszego nadpisania może zmienić inny breakpoint lub stan interakcji, dlatego nie traktujemy go automatycznie jako martwego kodu.

`rendered-css-lock.json` zawiera SHA-256 czterech paczek CSS z opublikowanego wyglądu `b32061c`. `npm run check:styles` sprawdza zgodność modułów z `styles.css` i wszystkich paczek z tym wzorcem. Normalizowane są wyłącznie końce linii LF/CRLF, aby test działał tak samo w Windows i Linux.

Zwykła zmiana treści nie wymaga aktualizacji wzorca. Przy świadomie zamówionej zmianie wyglądu należy najpierw sprawdzić wynik i regresje, a dopiero potem użyć `npm run styles:baseline` i przejrzeć zmianę pliku wzorca. Podczas porządkowania bez zmiany wyglądu nie aktualizujemy tego pliku, aby ukryć różnicę.

## Testy treści i typografii

Testy pobierają tytuł hero i promowany film z `data/home.json`, a liczbę opublikowanych aktualności z `content/news/`. Dodanie wpisu lub zmiana promowanego singla nie wymaga ręcznej zmiany tych oczekiwań.

Grubość wyróżnień Press pozostaje osobnym wymaganiem projektowym: 900, zgodnie z używaną odmianą Black. Test nadal pilnuje jej wartości; nie pobiera oczekiwania z aktualnego stylu w przeglądarce.
