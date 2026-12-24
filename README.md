# Makler: nauka do egzaminu

Strona do nauki do egzaminu KNF na maklera papierów wartościowych: kurs, kompendium, wzory, pytania, zadania, próbny egzamin, powtórki i plan nauki.

## Jak otworzyć

Kliknij dwa razy `Otwórz platformę.bat`. Strona działa bez internetu. Postęp zapisuje się tylko w przeglądarce, w której się uczysz. Kopię zrobisz w zakładce Statystyki.

## Jak dodać treść

Nie trzeba zmieniać kodu. Dodaj pliki, a potem kliknij dwa razy `Odśwież treść.bat`.

- Lekcja: `tresci/<dzial>/NN-temat.md` z nagłówkiem YAML (`tytul`, `dzial`, `temat`, `stan_prawny`, `zrodla`). Nowy folder to nowy dział. Wzory w LaTeX: `$...$` albo `$$...$$`.
- Sekcje `## Do zapamiętania` i `## Typowe błędy` trafiają do kompendium, a wzory `$$...$$` na stronę wzorów (oprócz sekcji z przykładami i zadaniami).
- Pytania: `pytania/<nazwa>.json`, tablica obiektów z polami `id`, `dzial`, `temat`, `typ`, `tresc`, `odpowiedzi`, `poprawna`, `wyjasnienie`, `podstawa`, `zrodlo`, `trudnosc`, `nieaktualne` i nieobowiązkowym `uwaga`. Źródło zaczynające się od „KNF” oznacza pytanie oficjalne. Nie zmieniaj `id`, bo po nim zapisuje się postęp.
- Fiszki: `fiszki/<nazwa>.json`, tablica obiektów z polami `id`, `dzial`, `temat`, `przod`, `tyl`, `zrodlo`. Fiszki ze wzorami powstają same z lekcji.
- Paczki zip z treścią: `node narzedzia/importuj.mjs paczka.zip`. Lekcje działu z paczki zastępują poprzednie.
- Typy pytań, które wracają w egzaminach: `analiza/czestotliwosc.json`, pole `typy_powracajace`.
- Nazwy i kolejność działów: `analiza/dzialy.json`.
- Data i zasady egzaminu: `konfiguracja.json`. Tam też są testy odłożone na próbny egzamin (`tylkoNaProbny`) i działy, których nie ma na egzaminie (`dzialyPozaEgzaminem`).

Budowanie wypisuje pytania i wzory do poprawy. Pytanie z błędem jest pomijane, nie psuje strony.

## Dla programisty

Strona to zwykły HTML, CSS i JavaScript. `npm run buduj` składa ją w folderze `gotowe/`, `npm test` uruchamia testy, a `npm run publikuj` sprawdza ją i wysyła na GitHub Pages (gałąź `gh-pages`).
