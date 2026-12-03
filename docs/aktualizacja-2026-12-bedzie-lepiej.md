# Aktualizacja „Będzie Lepiej” — grudzień 2026

Zrealizowany zakres: hero promujący „Będzie Lepiej”, nowy teledysk, bezpośredni odsłuch Spotify, wpis w dyskografii, trzy artykuły, aktualizacja Press, odpowiedniki EN, uzupełnienie nadchodzących koncertów oraz metadane i grafiki Open Graph PL/EN.

Nowe adresy artykułów:

- `news.html#bedzie-lepiej` i `news-en.html#bedzie-lepiej`
- `news.html#final-antyfestu-2026` i `news-en.html#final-antyfestu-2026`
- `news.html#mocne-wabrzmienie-2026` i `news-en.html#mocne-wabrzmienie-2026`

Nowy singiel ma datę 30 listopada 2026, ID YouTube `DOXqNH3XaXg` i ID Spotify `62KCOh7htfCxlykSQXk2ay`. Starszych teledysków i aktualności nie usunięto. Istniejący skrócony wpis o Antyfeście zastąpiono pełniejszym osiągnięciem, aby nie powielać finału.

`data/metadata.json` przechowuje metadane ośmiu zmienionych stron PL/EN. Generator CMS i polecenie konserwacji SEO korzystają ze wspólnej funkcji `scripts/page-metadata.mjs`, dzięki czemu kolejne przebudowanie nie cofa aktualizacji. Dyskografia oraz angielskie tytuły koncertów są dostępne w konfiguracji Pages CMS.

Presspacki PDF pozostały w dotychczasowej wersji. Ich odświeżenie jest zaleceniem osobnego [audytu](audyt-2026-12-03.md), a nie wykonaną zmianą.

Potwierdzono poprawne budowanie, kodowanie, metadane 22 indeksowalnych stron i spójność linków trzech nowych artykułów z kartami na stronie głównej. Oficjalna miniatura YouTube oraz Spotify oEmbed odpowiadają HTTP 200; obie nowe grafiki OG mają 1200 × 630 pikseli.

Końcowe `npm test`: **68/68** — 11 testów generatorów, 42 testy smoke oraz 15 regresji UI/UX. Oczekiwania istniejących testów zaktualizowano dla nowego nagłówka i filmu, 12 aktualności i obecnej grubości fontu 900; nie zmieniano stylów strony.

Publikacja odbywa się przez istniejącą gałąź `main` repozytorium i GitHub Pages dla `tabularasaband.pl`. Nie zmieniano domeny, konfiguracji hostingu ani odbiorców strony.

Wdrożenie `0ae3a6d` zakończyło się statusem `built`. Zweryfikowano HTTP 200 oraz obecność nowego singla na publicznej stronie głównej PL/EN, w aktualnościach i muzyce. CMS Build przeszedł. Quality Gate zatrzymał się przed testami z powodu niewspieranego przez Playwright 1.58.2 systemu Ubuntu 26.04; szczegóły i zalecenie opisano w audycie. Nie deklaruje się udanego CI ani wykonanego Lighthouse.

## Korekta po uwagach użytkownika

- Nagłówek hero ponownie brzmi „Tabula Rasa”; promocja „Będzie Lepiej” pozostaje w opisie i sekcji singla.
- Strona główna pokazuje daty i nazwy koncertów bez linków biletowych. Linki pozostają na podstronie Koncerty, także po kolejnej synchronizacji kalendarza.
- Z Muzyki usunięto dodany blok dyskografii nad profilem Spotify. Profil Spotify i wszystkie teledyski, w tym „Będzie Lepiej”, pozostały.
- Podmieniono obrazy Antyfestu i Mocnego WąBRZMIENIA na pliki dostarczone przez użytkownika. Przygotowano WebP i AVIF oraz responsywne `picture/srcset`: szerokości 240/318 px dla Antyfestu i 420/760/1131 px dla Mocnego WąBRZMIENIA. Zachowano proporcje i nie powiększano oryginałów. Plik Antyfestu ma 318 × 159 px.
- Z nowego akapitu opisu Press usunięto wzmiankę o wygranej w Wąbrzeźnie. Z obu wskazanych osiągnięć usunięto daty w nawiasach.
- Wszystkie korekty dotyczą PL i EN. Zalecenia audytu pozostają niewdrożone.

Weryfikacja korekty: budowanie CMS, kodowanie, SEO dla 22 stron, 11 testów generatorów i 7 testów przeglądarkowych — wszystko zakończone powodzeniem. Dodatkowo sprawdzono brak biletów w sekcji landing page, obecność biletów na podstronie, brak usuniętego bloku Muzyki, poprawność treści Press i istnienie wszystkich wariantów grafik.
