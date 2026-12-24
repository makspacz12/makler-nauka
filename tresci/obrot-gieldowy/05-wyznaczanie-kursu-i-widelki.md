---
tytul: "Wyznaczanie kursu w aukcji, ograniczenia wahań i równoważenie"
dzial: "Obrót giełdowy i pozagiełdowy"
temat: "Fazy sesji i wyznaczanie kursu"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Szczegółowe Zasady Obrotu Giełdowego (stan 22.12.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/SZOG_GPW_WATS_PL_22.12.2026.pdf"
  - "Regulamin Giełdy GPW WATS (stan 5.10.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/Regulamin_Gieldy_GPW_WATS.pdf"
  - "Zasady obrotu w GPW WATS a UTP (GPW, 9.2026), https://gpwwats.pl/pub/WATS/Dokumenty%20i%20pliki/v_1_7_17/GPW_WATS_zmiany_wzgledem_UTP_PL_FINAL.pdf"
---

# Wyznaczanie kursu w aukcji, ograniczenia wahań i równoważenie

## Jak powstaje kurs w aukcji

Zbiera się wszystkie zlecenia LIMIT, PKC i PCR i sprawdza każdy możliwy kurs. Kryteria stosuje się **po kolei**, a kolejne tylko przy remisie:

1. **Maksymalizacja wolumenu** obrotu.
2. **Minimalizacja różnicy** między liczbą papierów w zleceniach kupna i sprzedaży możliwych do realizacji po tym kursie.
3. **Pełna realizacja** wszystkich zleceń kupna z limitem wyższym i sprzedaży z limitem niższym od kursu.
4. **Najmniejsza różnica** wobec **kursu odniesienia**.

W UTP kryteria były trzy: bez pełnej realizacji lepszych limitów.

**Zlecenia z limitem równym kursowi** mogą być zrealizowane częściowo, w kolejności czasu.

**Dlaczego taka kolejność.** Aukcja ma pogodzić wielu kupujących i sprzedających jedną ceną. Najważniejsze jest, żeby handlowało jak najwięcej osób, stąd wolumen na pierwszym miejscu. Jeżeli kilka cen daje taki sam obrót, wybiera się tę, przy której najmniej papierów zostaje z niczym. Potem sprawdza się, czy nikt z lepszym limitem nie został pominięty. Dopiero na końcu pilnuje się, żeby kurs nie odskoczył bez potrzeby od poprzedniego.

**Które zlecenia biorą udział.** LIMIT, PKC i PCR, czekające w arkuszu. Dołączają do nich zlecenia z oznaczeniem WNF, a w aukcji zamknięcia także WNZ. Zlecenia **STOP** przed aktywacją nie liczą się wcale, a WIA i WLA nie są w aukcji przyjmowane. Dla kursu PKC i PCR znaczą to samo: „biorę każdą cenę”.

**Które ceny się sprawdza.** Tu zdający gubią najwięcej punktów. Kursem może być **każda** cena zgodna z krokiem notowania, także taka, której nie ma w żadnym zleceniu. Limity są tylko punktami, w których popyt lub podaż się zmienia. Pomiędzy limitami obie wielkości są stałe, więc remisy obejmują całe przedziały cen.

**Skąd wziąć remis.** Gdy w całym przedziale różnica wynosi **zero** albo są tylko zlecenia bez limitu, decyduje kurs odniesienia:

- przedział remisu **zawiera** kurs odniesienia: wygrywa sam kurs odniesienia,
- przedział leży **poniżej** kursu odniesienia: wygrywa jego górny koniec,
- przedział leży **powyżej**: wygrywa jego dolny koniec.

Koniec przedziału jest czasem limitem zlecenia, a czasem ceną **o jeden krok** od limitu.

Gdy różnica jest stała, ale większa od zera, wcześniej rozstrzyga kryterium trzecie. Sprzedaż 100 po 10, kupno 300 po 12, odniesienie 10: kursem jest **12**, bo przy niższym kursie kupno z lepszym limitem byłoby zrealizowane tylko częściowo.

## Algorytm na kartce

1. Wypisz ceny malejąco.
2. **Popyt skumulowany** przy cenie $p$: wszystkie kupna z limitem $\ge p$ oraz bez limitu.
3. **Podaż skumulowana** przy $p$: wszystkie sprzedaże z limitem $\le p$ oraz bez limitu.
4. Wolumen to mniejsza z tych liczb.
5. Wybierz cenę według czterech kryteriów.

**Wersja szybka na egzamin.**

1. Sprawdź, czy najlepsze kupno jest co najmniej tak wysokie jak najlepsza sprzedaż. Jeżeli nie, rynek jest **rozbieżny** i kursu z aukcji nie ma.
2. Dodaj zlecenia bez limitu **w każdym wierszu**: po stronie kupna i sprzedaży osobno.
3. Popyt sumuj **od góry w dół**, a podaż **od dołu w górę**.
4. Zaznacz wiersz z największym obrotem. Policz różnicę.
5. Sprawdź **ceny między wierszami**: tuż pod limitem i tuż nad limitem z największym obrotem. Różnica bywa tam mniejsza, bo odpada zlecenie z samego limitu.
6. Jeżeli kilka cen ma ten sam obrót i różnicę, zostaw te, przy których kupna z wyższym limitem i sprzedaże z niższym realizują się w całości.
7. Jeżeli nadal jest ich kilka, wybierz najbliższą kursowi odniesienia.

**Po co krok 5.** Przy cenie równej limitowi liczy się zlecenie z tym limitem. Jeden krok wyżej kupno z tym limitem już odpada, a jeden krok niżej odpada sprzedaż. Obrót może pozostać taki sam, a różnica zmaleć do zera.

## Przykład krok po kroku

Kurs odniesienia 25,00 zł. Kupno: 100 PKC, 200 po 25,30, 300 po 25,10, 400 po 24,90. Sprzedaż: 50 PKC, 150 po 24,80, 250 po 25,10, 500 po 25,30.

| Cena | Popyt | Podaż | Wolumen | Różnica |
|---|---|---|---|---|
| 25,30 | 300 | 950 | 300 | 650 |
| 25,10 | 600 | 450 | 450 | 150 |
| 24,90 | 1 000 | 200 | 200 | 800 |
| 24,80 | 1 000 | 200 | 200 | 800 |

Największy wolumen jest przy **25,10 zł: 450 akcji**. Kupujący PKC i z limitem 25,30 dostają wszystko (300 akcji), a zlecenie 300 po 25,10 zostaje zrealizowane w połowie (150 akcji).


**Kto dostaje akcje.** Po ustaleniu kursu realizuje się zlecenia w kolejności: najpierw bez limitu, potem z lepszym limitem, potem z limitem równym kursowi według czasu. Zlecenie z limitem **równym** kursowi po stronie, której jest za dużo, realizuje się częściowo albo wcale.

Sprawdźmy bilans przykładu. Sprzedaż 50 + 150 + 250 = 450 akcji realizuje się w całości. Kupno: 100 PKC, 200 po 25,30 i 150 z 300 po 25,10. Razem 450. Wszystkie transakcje po **25,10 zł**, także te ze zleceń z limitem 25,30 i 24,80.

## Kurs otwarcia i zamknięcia: przykłady od łatwych do trudnych

W każdym przykładzie pomijamy widełki, chyba że napisano inaczej. Wytłuszczony wiersz to wynik.

**Przykład 1. Jedna cena z największym obrotem.** Kurs odniesienia 80,00 zł, krok 0,10 zł. Kupno: 300 po 80,60, 200 po 80,30, 500 po 79,90. Sprzedaż: 300 po 79,90, 200 po 80,30, 400 po 80,60.

| Cena | Popyt | Podaż | Obrót | Różnica |
|---|---|---|---|---|
| 80,60 | 300 | 900 | 300 | 600 |
| **80,30** | **500** | **500** | **500** | **0** |
| 80,00 | 500 | 300 | 300 | 200 |
| 79,90 | 1 000 | 300 | 300 | 700 |

1. Największy obrót: 500 przy 80,30.
2. Tylko jedna cena go daje, więc dalej się nie idzie. **Kurs: 80,30 zł.**
3. Kurs odniesienia 80,00 jest bliżej ceny 79,90, ale to bez znaczenia. To kryterium jest ostatnie i działa dopiero przy remisie wcześniejszych.

**Przykład 2. Kurs, którego nie ma w żadnym zleceniu.** Kurs odniesienia 60,00 zł, krok 0,05 zł. Kupno: 400 po 60,50, 600 po 60,30, 1 200 po 60,00. Sprzedaż: 700 po 60,00, 300 po 59,80, 900 po 60,30.

| Cena | Popyt | Podaż | Obrót | Różnica |
|---|---|---|---|---|
| 60,50 | 400 | 1 900 | 400 | 1 500 |
| 60,30 | 1 000 | 1 900 | 1 000 | 900 |
| 60,25 | 1 000 | 1 000 | 1 000 | 0 |
| **60,05** | **1 000** | **1 000** | **1 000** | **0** |
| 60,00 | 2 200 | 1 000 | 1 000 | 1 200 |
| 59,80 | 2 200 | 300 | 300 | 1 900 |

1. Obrót 1 000 dają wszystkie ceny od 60,00 do 60,30.
2. Różnica: przy 60,30 zostaje 900 sprzedaży, przy 60,00 zostaje 1 200 kupna. **Pomiędzy** nimi, czyli od 60,05 do 60,25, różnica wynosi **zero**.
3. Najbliżej kursu odniesienia 60,00 leży 60,05. **Kurs: 60,05 zł.**

Odpowiedź 60,00 wygląda najlepiej, bo jest równa kursowi odniesienia i ma pełny obrót. Odpada jednak już na drugim kryterium.

**Przykład 3. Cena tuż pod limitem.** Kurs odniesienia 9,60 zł, krok 0,01 zł. Kupno: 1 500 po 9,50, 200 po 9,30, 1 000 po 9,00. Sprzedaż: 400 po 9,50, 900 po 9,40, 600 po 9,20.

| Cena | Popyt | Podaż | Obrót | Różnica |
|---|---|---|---|---|
| 9,50 | 1 500 | 1 900 | 1 500 | 400 |
| **9,49** | **1 500** | **1 500** | **1 500** | **0** |
| 9,45 | 1 500 | 1 500 | 1 500 | 0 |
| 9,40 | 1 500 | 1 500 | 1 500 | 0 |
| 9,30 | 1 700 | 600 | 600 | 1 100 |

1. Obrót 1 500 dają ceny od 9,40 do 9,50.
2. Przy 9,50 dochodzi jeszcze sprzedaż 400, więc różnica rośnie do 400. Przy cenach 9,40–9,49 różnica wynosi zero.
3. Kurs odniesienia leży wyżej, więc bierzemy górny koniec przedziału: **9,49 zł**.

**Przykład 4. Cena tuż nad limitem.** Kurs odniesienia 212,00 zł, krok 0,10 zł. Kupno: 300 po 213,00, 250 po 212,80, 90 po 212,50. Sprzedaż: 550 po 212,50, 60 po 212,80, 40 po 213,00.

| Cena | Popyt | Podaż | Obrót | Różnica |
|---|---|---|---|---|
| 213,00 | 300 | 650 | 300 | 350 |
| 212,80 | 550 | 610 | 550 | 60 |
| 212,70 | 550 | 550 | 550 | 0 |
| **212,60** | **550** | **550** | **550** | **0** |
| 212,50 | 640 | 550 | 550 | 90 |

Obrót 550 dają ceny 212,50–212,80. Bez różnicy są ceny 212,60 i 212,70: kupno 90 już odpadło, a sprzedaż 60 jeszcze nie weszła. Kurs odniesienia leży niżej, więc wygrywa dolny koniec: **212,60 zł**.

**Przykład 5. Kurs odniesienia wewnątrz przedziału.** Kurs odniesienia 35,42 zł, krok 0,02 zł. Kupno: 800 po 35,60, 100 po 35,20. Sprzedaż: 800 po 35,30, 150 po 35,60.

| Cena | Popyt | Podaż | Obrót | Różnica |
|---|---|---|---|---|
| 35,60 | 800 | 950 | 800 | 150 |
| 35,58 | 800 | 800 | 800 | 0 |
| **35,42** | **800** | **800** | **800** | **0** |
| 35,30 | 800 | 800 | 800 | 0 |
| 35,20 | 900 | 0 | 0 | 900 |

Ceny od 35,30 do 35,58 dają obrót 800 bez różnicy. Mieści się wśród nich sam kurs odniesienia, więc **kurs = 35,42 zł**. Nie ma go w żadnym zleceniu i to jest w porządku.

**Przykład 6. PKC i PCR po obu stronach.** Aukcja zamknięcia, kurs odniesienia 7,20 zł, krok 0,01 zł. Kupno: 500 PKC, 300 po 7,30, 700 po 7,15. Sprzedaż: 200 PCR, 400 po 7,10, 600 po 7,30.

| Cena | Popyt | Podaż | Obrót | Różnica |
|---|---|---|---|---|
| **7,30** | **800** | **1 200** | **800** | **400** |
| 7,29 | 800 | 600 | 600 | 200 |
| 7,20 | 800 | 600 | 600 | 200 |
| 7,15 | 1 500 | 600 | 600 | 900 |
| 7,10 | 1 500 | 600 | 600 | 900 |

1. Zlecenia bez limitu wpisujemy w **każdym** wierszu: 500 po stronie popytu i 200 po stronie podaży.
2. Największy obrót, 800, daje tylko 7,30. **Kurs: 7,30 zł.**
3. Kto zapomni o PKC, policzy popyt 300 przy 7,30 i wybierze 7,15. To typowa odpowiedź pułapka.
4. Realizacja: kupno 500 PKC i 300 po 7,30 w całości. Sprzedaż: 200 PCR, 400 po 7,10 i **200 z 600** po 7,30.

**Przykład 7. Same zlecenia bez limitu.** W aukcji stoi kupno 90 PCR oraz sprzedaż 40 PKC i 20 PCR. Kurs odniesienia 14,80 zł. Każda cena daje obrót 60 i różnicę 30, a limitów nie ma, więc decyduje ostatnie kryterium: kurs odniesienia. **Kurs: 14,80 zł**, obrót 60. Trzydzieści niezrealizowanych akcji z PCR traci ważność.

**Przykład 8. Bez limitu tylko po jednej stronie, a druga strona pusta.** Kupno 90 PKC, brak sprzedaży. To rynek rozbieżny. **Kursu nie ma**, a PKC po zakończeniu aukcji traci ważność. Kurs odniesienia nie ratuje sytuacji, bo nikt niczego nie sprzedaje.

**Przykład 9. PKC przeciw jednemu limitowi.** Kurs odniesienia 48,00 zł, krok 0,10 zł. Kupno 250 PKC, sprzedaż 250 po 47,60.

Obrót 250 bez różnicy daje każda cena od 47,60 w górę. Najbliżej kursu odniesienia jest sam **48,00 zł**. Sprzedający dostaje więcej, niż żądał. Gdyby limit sprzedaży wynosił 48,70, ceny od 48,70 w górę byłyby dozwolone, a kurs wyniósłby **48,70 zł**.

**Przykład 10. Trójka zleceń w kursie jednolitym.** Dziś pierwszy kurs jednolity: 6,420 zł. Wczoraj drugi: 6,390 zł. Krok 0,005 zł. Do pustego arkusza wpływają: kupno 60 po 6,415, kupno 40 po 6,450, sprzedaż 100 po 6,400.

| Cena | Popyt | Podaż | Obrót | Różnica |
|---|---|---|---|---|
| 6,450 | 40 | 100 | 40 | 60 |
| 6,420 | 40 | 100 | 40 | 60 |
| **6,415** | **100** | **100** | **100** | **0** |
| 6,410 | 100 | 100 | 100 | 0 |
| 6,400 | 100 | 100 | 100 | 0 |

1. Pełny obrót 100 dają ceny 6,400–6,415, wszystkie bez różnicy.
2. Kursem odniesienia jest **ostatni** kurs jednolity, czyli dzisiejszy poranny 6,420.
3. Najbliżej leży górny koniec: **6,415 zł**.

Gdyby ktoś wziął wczorajsze 6,390, dostałby 6,400. Taka odpowiedź czeka na liście. Zauważ też, że sam kurs odniesienia 6,420 nie wygrywa: popyt spada tam do 40.

**Przykład 11. Rozbieżny kurs jednolity.** Kupno 75 po 19,98, sprzedaż 50 po 20,02 i 90 po 20,00. Pierwszy dzisiejszy kurs: 20,00. Najwyższe kupno jest niżej niż najniższa sprzedaż. **Drugiego kursu nie określa się.** Nie zaczyna się też równoważenie, bo nie ma kursu, który wyszedłby poza widełki. Reguła „pierwsza transakcja sesji” dotyczy tylko notowań ciągłych.

**Przykład 12. Duże liczby, które niczego nie zmieniają.** Kurs odniesienia 27,50 zł, krok 0,01 zł. Kupno: 300 po 27,60, 20 000 po 27,50, 900 po 27,10. Sprzedaż: 90 000 po 27,62, 40 000 po 27,60, 450 po 27,50.

| Cena | Popyt | Podaż | Obrót | Różnica |
|---|---|---|---|---|
| 27,62 | 0 | 130 450 | 0 | 130 450 |
| 27,60 | 300 | 40 450 | 300 | 40 150 |
| 27,55 | 300 | 450 | 300 | 150 |
| **27,50** | **20 300** | **450** | **450** | **19 850** |
| 27,10 | 21 200 | 0 | 0 | 21 200 |

Największy obrót to tylko 450 przy **27,50 zł**. Różnica 19 850 jest ogromna, a kurs i tak zostaje wybrany, bo obrót jest ważniejszy. Wielka sprzedaż po 27,60 i 27,62 kusi, ale prawie nikt nie chce tyle zapłacić.

**Przykład 13. Częściowa realizacja według czasu.** Kurs otwarcia wyznaczono na 90,00 zł. Popyt 1 100, podaż 800. Zlecenia kupna: A 200 PKC (8.55), B 300 z limitem 91,00 (8.58), C 400 z limitem 90,00 (8.40), D 200 z limitem 90,00 (8.35).

1. Bez limitu: A dostaje 200. Zostaje 600.
2. Lepsza cena: B dostaje 300. Zostaje 300.
3. Limit równy kursowi, według czasu: D przyszło o 8.35, więc dostaje **200**. Zostaje 100.
4. C przyszło o 8.40 i dostaje **100 z 400**. Reszta czeka w arkuszu notowań ciągłych jako kupno po 90,00.

Przypisanie po 100 akcji wszystkim albo podział proporcjonalny byłby błędem. Giełda nie dzieli proporcjonalnie.

## Kurs odniesienia w notowaniach ciągłych

| Moment | Ograniczenia statyczne | Ograniczenia dynamiczne |
|---|---|---|
| Aukcja otwarcia | ostatni kurs zamknięcia | ostatni kurs zamknięcia |
| Po otwarciu | kurs otwarcia z aukcji, a gdy go brak, ostatni kurs zamknięcia | kurs ostatniej transakcji |

Dla kontraktów to co do zasady ostatni dzienny kurs rozliczeniowy, a dla opcji kurs teoretyczny. Nowość w WATS: kurs pierwszej transakcji w notowaniach ciągłych nie zmienia już odniesienia dla statycznych ograniczeń.

**Kurs jednolity.** Tu kursem odniesienia jest zawsze **ostatni kurs jednolity**, a widełki są wyłącznie statyczne. Dla fixingu o 15.00 to kurs z 11.00, jeśli został określony.

**Zadanie 1. Jaki kurs odniesienia?** Wczoraj zamknięcie 20,24 zł. Dziś kurs otwarcia z aukcji 20,30. Ostatnia transakcja w notowaniach ciągłych 20,34.

| Pytanie | Odpowiedź |
|---|---|
| Widełki statyczne w aukcji otwarcia | 20,24 |
| Widełki dynamiczne w aukcji otwarcia | 20,24 |
| Widełki statyczne w notowaniach ciągłych | 20,30 |
| Widełki statyczne w aukcji zamknięcia | **20,30** |
| Widełki dynamiczne w notowaniach ciągłych i w aukcji zamknięcia | **20,34** |
| Statyczne w aukcji zamknięcia, gdy otwarcie było rozbieżne | 20,24 |

Zapamiętaj regułę: statyczne pamiętają **otwarcie**, a dynamiczne **ostatnią transakcję**. Ostatni wiersz to zmiana w WATS. Dawniej przy rozbieżnym otwarciu kursem odniesienia stawał się kurs pierwszej transakcji.

## Ograniczenia wahań (widełki)

**Statyczne** ograniczają ruch wobec kursu odniesienia z początku sesji, a **dynamiczne** wobec ostatniej transakcji.

| Instrument | Statyczne | Dynamiczne |
|---|---|---|
| WIG20 (kurs od 0,20 zł) | 10% | 3% |
| mWIG40 (od 0,20 zł) | 10% | 4% |
| Pozostałe akcje (od 0,20 zł) | 10% | 6% |
| Akcje 0,10–0,1999 zł | 15% | WIG20 6%, mWIG40 i pozostałe 9% |
| Akcje poniżej 0,10 zł | 30% | WIG20 6%, mWIG40 i pozostałe 9% |
| Dzień debiutu | 30% | 10% |
| ETF, ETC, ETN (od 0,20 zł) | 10% | 3% |
| Obligacje z kursem od 90% nominału | 5 pkt proc. | 2 pkt proc. |
| Kontrakty na indeksy | 10% | 1% |
| Kontrakty na akcje | 15% | 3,5% |
| Kontrakty na waluty | 6% | 0,04 zł |

Wartości ustala Zarząd Giełdy i może je zmieniać, więc przed egzaminem sprawdź aktualną tabelę. Zestawienie sprawdzono z tekstem SZOG według stanu na 22 grudnia 2026 r. W kursie jednolitym obowiązują **wyłącznie** ograniczenia statyczne.

**Po co dwa rodzaje.** Statyczne pilnują, żeby kurs nie uciekł za daleko **w ciągu całej sesji**. Dynamiczne łapią pojedynczy skok, na przykład po omyłkowym zleceniu za dużej wielkości. Dlatego dynamiczne są węższe i przesuwają się z każdą transakcją.

**Dalsze wartości, o które można zapytać:**

| Instrument | Statyczne | Dynamiczne |
|---|---|---|
| Obligacje z kursem 75–89,99% | 10 pkt proc. | 4 pkt proc. |
| Obligacje z kursem do 74,99% | 15 pkt proc. | 6 pkt proc. |
| Certyfikaty inwestycyjne (statyczne od 0,30 zł, dynamiczne od 0,15 zł) | 10% | 6,5% |
| Kontrakty na WIBOR | 0,60% | 0,25% |
| Kontrakty na obligacje | 2,20% | 0,9% |

Zwróć uwagę na kierunek: im **niższy** kurs, tym **szersze** widełki. Jedna dziesiąta grosza to przy akcji za 5 groszy już 2%, więc wąski procent zatrzymywałby obrót bez przerwy. Druga pułapka: dla **małych spółek** wahania dynamiczne są szersze (6%), a dla WIG20 węższe (3%), bo duże spółki są płynniejsze.

**Maksymalny limit zlecenia** to osobne ograniczenie. Zlecenie z limitem zbyt odległym od kursu odniesienia system **odrzuca** od razu, bez równoważenia. Dla akcji z WIG20 próg wynosi 40%, dla pozostałych 50%, a w dniu debiutu 100%. Limit 118,00 zł przy kursie odniesienia 100,00 zł (WIG20) zostanie więc przyjęty, choć leży poza widełkami 10%. Zlecenie z limitem 145,00 zł zostanie odrzucone.

**Zadanie 2. Podwójna granica.** Akcja z mWIG40: kurs otwarcia 50,00 zł, ostatnia transakcja 53,50 zł. Jaki jest najwyższy kurs następnej transakcji?

1. Statyczna górna: $50\cdot1{,}10=55{,}00$ zł.
2. Dynamiczna górna: $53{,}50\cdot1{,}04=55{,}64$ zł.
3. Obowiązuje **niższa** z nich: **55,00 zł**.
4. Dolna granica to **wyższa** z dwóch dolnych: statyczna $45{,}00$, dynamiczna $53{,}50\cdot0{,}96=51{,}36$. Wynik: **51,36 zł**.

**Zadanie 3. Zlecenie, które wywołuje równoważenie.** Akcja z WIG20, kurs otwarcia 200,00 zł, ostatnia transakcja 202,00 zł. W arkuszu sprzedaż: 50 po 204,00, 70 po 207,00, 40 po 208,00, 90 po 209,00. Które kupno doprowadzi do równoważenia: a) 120 akcji z limitem 209,00, b) 130 akcji z limitem 208,00, c) 130 akcji z limitem 208,50, d) 180 akcji z limitem 209,00?

1. Granica dynamiczna: $202\cdot1{,}03=208{,}06$ zł. Statyczna: 220,00 zł.
2. Zlecenie a): 50 po 204,00 i 70 po 207,00. Razem 120, zlecenie wypełnione, a kurs 207,00 jest w granicach. **Bez równoważenia**, mimo wysokiego limitu.
3. Zlecenie b): 50 + 70, potem 10 po 208,00. To mniej niż 208,06. **Bez równoważenia.**
4. Zlecenie c): tak samo jak b), bo potrzebne jest tylko 10 akcji po 208,00.
5. Zlecenie d): 50 + 70 + 40 daje 160 akcji. Brakuje 20, a następna oferta to **209,00**, powyżej 208,06. Zlecenie realizuje się do 208,00, reszta czeka w arkuszu i **zaczyna się równoważenie**.

Odpowiedź: **d**. Granicę liczymy od ostatniej transakcji **sprzed** wprowadzenia zlecenia (202,00), tak jak w kluczach KNF. Wniosek: liczy się **kurs, do którego zlecenie naprawdę dochodzi**, a nie sam limit. Limit poza widełkami jest dopuszczalny.

## Równoważenie

Gdy zlecenie doprowadziłoby do kursu poza widełkami, realizuje się tylko w dozwolonych granicach, a reszta czeka w arkuszu. Obrót się wstrzymuje i zaczyna się aukcja. Można składać, zmieniać i anulować zlecenia. Cel: przywrócić równowagę kupna i sprzedaży. Jeśli przekroczono naraz widełki statyczne i dynamiczne, stosuje się zasady dla **statycznych**.

Są dwa etapy:

1. **Podstawowe** trwa z góry określony czas. Widełki przesuwają się w stronę naruszonej granicy: nowym kursem odniesienia jest ta granica (przy współczynniku przesunięcia 1).
2. **Dodatkowe** następuje, gdy kurs nadal nie mieści się w widełkach. O jego zakończeniu decyduje **przewodniczący sesji**.

Czas równoważenia podstawowego po naruszeniu widełek statycznych:

| Instrument | Czas |
|---|---|
| WIG20, akcje w kursie jednolitym | 60 s |
| mWIG40 | 120 s |
| Pozostałe akcje, dłużne | 300 s |
| ETF, ETC, ETN, kontrakty, opcje | brak etapu podstawowego, od razu decyduje przewodniczący sesji |

W dogrywce skraca się on do 60 s. Równoważenie dynamiczne: 60 s. Gdy limit automatycznych zmian zostanie wyczerpany, od razu zaczyna się równoważenie dodatkowe. Obrót może być wstrzymany najdłużej na miesiąc.

**Co dzieje się z kursem odniesienia.** Po naruszeniu widełek statycznych nowy kurs odniesienia przesuwa się na naruszoną granicę, a wokół niej powstają nowe widełki. Na końcu równoważenia system wyznacza kurs tak samo jak w aukcji.

- Kurs **mieści się** w nowych widełkach: zawiera się transakcje i wznawia notowania.
- Kurs **nie mieści się**: zaczyna się równoważenie dodatkowe. Przewodniczący sesji może ogłosić kurs, zmienić ograniczenia albo zakończyć równoważenie.
- Przy naruszeniu widełek **dynamicznych** granice na czas równoważenia podstawowego się poszerzają: dla akcji trzykrotnie w aukcji otwarcia i dwukrotnie w innych fazach. Dla WIG20 w trakcie sesji jest to więc 6% zamiast 3%. Kurs z równoważenia staje się nowym odniesieniem dynamicznym.
- Zlecenia **rozeszły się** (rynek rozbieżny): notowania wznawia się bez nowego kursu, z dotychczasowym kursem odniesienia.

**Zadanie 4. Równoważenie krok po kroku.** Akcja z sWIG80, kurs otwarcia 40,00 zł. Zlecenie kupna doszłoby do kursu 44,60 zł.

1. Widełki statyczne: $40\cdot0{,}9=36{,}00$ i $40\cdot1{,}1=44{,}00$ zł. Kurs 44,60 jest za wysoki.
2. Zlecenie realizuje się najwyżej do 44,00 zł, reszta czeka. Zaczyna się równoważenie podstawowe na **300 sekund**.
3. Nowy kurs odniesienia: 44,00 zł. Nowe widełki: 39,60–48,40 zł.
4. Po 5 minutach zlecenia wyznaczają kurs 45,20 zł. Mieści się, więc transakcje są zawierane po 45,20 i notowania ruszają.
5. Gdyby kurs wyszedł 49,00 zł, zaczęłoby się równoważenie **dodatkowe**, bez z góry określonego czasu.

**Zadanie 5. Ile sekund?** Statyczne naruszenie w notowaniach ciągłych: spółka z mWIG40 – **120 s**, spółka z WIG20 – **60 s**, obligacja – **300 s**. Dynamiczne naruszenie na tych samych papierach – zawsze **60 s**. Naruszenie obu naraz na spółce z mWIG40 – stosuje się zasady statyczne, czyli **120 s**. ETF i kontrakt na WIG20 przy naruszeniu statycznym – od razu decyduje przewodniczący sesji.

## Zadania z rozwiązaniem

**Zadanie 6.** Kurs odniesienia akcji z WIG20 to 120,00 zł. Widełki statyczne?

$120\cdot0{,}9=$ **108,00 zł** oraz $120\cdot1{,}1=$ **132,00 zł**.

**Zadanie 7.** Ostatnia transakcja na tej akcji: 126,00 zł. Czy możliwa jest następna po 130,00 zł?

1. Statycznie tak: 130 < 132.
2. Dynamicznie: górna granica to $126\cdot1{,}03=129{,}78$ zł. **Nie**. Rozpocznie się równoważenie.

**Zadanie 8.** Aukcja zamknięcia. Wczoraj zamknięcie 31,00 zł, dzisiejsze otwarcie z aukcji 30,00 zł, ostatnia transakcja 30,60 zł. Spółka z WIG20. Zlecenia wyznaczają teoretyczny kurs 31,70 zł. Czy będzie kursem zamknięcia?

1. Statycznie: odniesienie 30,00, granica 33,00 zł. Mieści się.
2. Dynamicznie: odniesienie 30,60, granica $30{,}60\cdot1{,}03=31{,}518$ zł. Kurs 31,70 **przekracza** granicę.
3. Zaczyna się równoważenie dynamiczne. Dopiero jego wynik da kurs zamknięcia.

Kto weźmie wczorajsze 31,00 jako odniesienie dynamiczne, dostanie granicę 31,93 zł i błędnie uzna, że wszystko jest w porządku.

**Zadanie 9.** Obligacja: kurs odniesienia 92,00%. W jakim przedziale może się poruszać? Obowiązuje 5 **punktów procentowych**, więc od **87,00%** do **97,00%**. Przedział $92\cdot0{,}95=87{,}40$ do $92\cdot1{,}05=96{,}60$ byłby błędny, bo miesza procenty z punktami procentowymi.

**Zadanie 10.** Debiut akcji na GPW, cena odniesienia 24,00 zł. Widełki statyczne: 30%, czyli od 16,80 do 31,20 zł. Dynamiczne: 10%. Następnego dnia wracają zwykłe wartości.

## Jak pyta o to KNF

1. **Arkusz z pięcioma wierszami.** Trzy odpowiedzi to: cena z najlepszym obrotem, ale większą różnicą; sam kurs odniesienia; cena w środku przedziału. Poprawna często leży **o krok** od limitu. Zrób pełną tabelkę i sprawdź cenę tuż obok.
2. **„Żadne z powyższych”.** Gdy twój wynik nie pasuje do A–C, nie poprawiaj go na siłę. Ta odpowiedź bywa poprawna, zwłaszcza przy samych zleceniach PCR po obu stronach.
3. **Trzy zlecenia i drugi kurs jednolity.** W treści są dwa kursy: dzisiejszy poranny i wczorajszy. Liczy się poranny.
4. **Kolejność kryteriów.** Cztery odpowiedzi różnią się tylko przestawieniem. Pierwszy zawsze jest **wolumen**, a kurs odniesienia ostatni.
5. **Które zlecenia tworzą kurs.** LIMIT, PKC, PCR. Odpowiedź z dopisanym STOP jest fałszywa.
6. **Widełki w systemach.** Ciągłe: statyczne i dynamiczne. Jednolity: tylko statyczne.
7. **Wysokość widełek WIG20.** Dynamiczne 3%, a poniżej 0,20 zł 6%. Wśród odpowiedzi są zwykle 4%, 6% i 10%, czyli liczby od innych papierów.
8. **Które zlecenie wywoła równoważenie.** Odpowiedzi z WNF i STOP odpadają, bo te zlecenia czekają. Dla pozostałych policz, **do jakiego kursu** dojdą.

## Typowe błędy

### Pomyłka 1: zaczynanie od kursu odniesienia

Zdający widzi kurs odniesienia równy jednemu z limitów i uznaje sprawę za zamkniętą. W Przykładzie 2 dałoby to 60,00 zamiast 60,05. Kurs odniesienia rozstrzyga dopiero jako **ostatni w kolejności**. Najpierw wolumen, potem różnica i pełna realizacja lepszych limitów.

### Pomyłka 2: sprawdzanie tylko cen z arkusza

Tabela ma pięć wierszy, więc zdający porównuje pięć cen. Najlepsza cena może leżeć między nimi, bo jeden krok obok znika zlecenie, które tworzyło różnicę. Gdy dwa sąsiednie wiersze mają **ten sam obrót i niezerowe różnice**, prawie na pewno trzeba zajrzeć pomiędzy.

### Pomyłka 3: pominięte zlecenia bez limitu

PKC stoi w osobnym wierszu na dole i łatwo go nie dodać. W Przykładzie 6 kurs przesunąłby się z 7,30 na 7,15. Zlecenia PKC i PCR dopisz do **każdego** wiersza po swojej stronie, zanim zaczniesz porównywać.

### Pomyłka 4: kumulowanie podaży w złą stronę

Kto chce sprzedać po 24,80, chętnie sprzeda też po 25,30. Podaż rośnie więc **z ceną**, a popyt rośnie, gdy cena spada. Kontrola: w najwyższym wierszu popyt powinien być najmniejszy, a podaż największa.

### Pomyłka 5: różnica ważniejsza niż obrót

W Przykładzie 12 różnica 19 850 wygląda źle, więc zdający szuka ceny z mniejszą. Tymczasem mniejsza różnica przy mniejszym obrocie nic nie daje. Różnice porównuje się **tylko** między cenami o takim samym, największym obrocie.

### Pomyłka 6: wczorajszy kurs jako odniesienie drugiego fixingu

W treści podano wczorajszy drugi kurs i dzisiejszy pierwszy. Nazwa „drugi” sugeruje porównywanie z drugim. Odniesieniem jest jednak **ostatni określony** kurs jednolity, czyli dzisiejszy z 11.00.

### Pomyłka 7: rynek rozbieżny traktowany jednakowo

W notowaniach ciągłych rozbieżna aukcja otwarcia oznacza czekanie na pierwszą transakcję. W kursie jednolitym oznacza po prostu **brak kursu**. Najpierw sprawdź w treści nazwę systemu.

### Pomyłka 8: brak kursu przy samych PKC i PCR

Skoro nikt nie podał ceny, wydaje się, że kursu nie da się ustalić. Gdy zlecenia bez limitu są **po obu** stronach, kursem zostaje kurs odniesienia. Kursu nie ma dopiero wtedy, gdy druga strona jest pusta.

### Pomyłka 9: widełki dynamiczne liczone od otwarcia

Spółka z WIG20: otwarcie 60,00, ostatnia transakcja 64,00. Granica dynamiczna to 3% od 64,00, czyli 65,92 zł, a nie od 60,00. Jednocześnie działa granica statyczna 66,00 zł. Najwyższy kurs bez równoważenia to **mniejsza** z tych liczb, 65,92 zł.

### Pomyłka 10: wysoki limit oznacza równoważenie

Kupno 10 akcji z limitem 15% powyżej rynku zwykle realizuje się po najlepszej ofercie i niczego nie zatrzymuje. Równoważenie wywołuje dopiero zlecenie na tyle **duże**, że musiałoby sięgnąć po ofertę spoza widełek.

### Pomyłka 11: jeden czas równoważenia dla wszystkich

60 sekund pasuje do WIG20 i do naruszeń dynamicznych, ale mWIG40 ma 120, a pozostałe akcje i obligacje 300 sekund. Przy pytaniu o czas ustal dwie rzeczy: indeks i rodzaj naruszonych widełek.

### Pomyłka 12: procenty i punkty procentowe przy obligacjach

Kurs 92% i widełki 5 pkt proc. dają 87–97%, a nie 87,4–96,6%. Słowo „punkty” w tabeli jest istotne. Dodajesz i odejmujesz, a nie mnożysz.

## Do zapamiętania

- Kolejność: **wolumen, różnica, pełna realizacja lepszych limitów, kurs odniesienia**.
- Biorą udział LIMIT, PKC i PCR. STOP przed aktywacją nie.
- Popyt sumuj od góry, podaż od dołu. PKC i PCR dodaj w każdym wierszu.
- Kursem może być każda cena zgodna z krokiem, także spoza limitów.
- Przedział remisu z różnicą zero poniżej odniesienia: górny koniec. Powyżej: dolny. Zawiera odniesienie: samo odniesienie.
- Same zlecenia bez limitu po obu stronach: kurs równy kursowi odniesienia.
- Jedna strona pusta albo limity się mijają: rynek rozbieżny.
- Realizacja: bez limitu, lepszy limit, a przy limicie równym kursowi według czasu.
- Statyczne: aukcja otwarcia od ostatniego zamknięcia, potem od kursu otwarcia. Dynamiczne: od ostatniej transakcji.
- Kurs jednolity: tylko statyczne, odniesienie to ostatni kurs jednolity.
- Akcje od 0,20 zł: statyczne 10%; dynamiczne WIG20 **3%**, mWIG40 **4%**, pozostałe **6%**.
- Debiut: 30% i 10%. Obligacje od 90%: 5 i 2 punkty procentowe.
- Obowiązuje ciaśniejsza z dwóch granic.
- Równoważenie statyczne: 60 s WIG20 i kurs jednolity, 120 s mWIG40, 300 s pozostałe akcje i dłużne. Dynamiczne: 60 s.
- Naruszone oba rodzaje naraz: zasady statyczne.
- Równoważenie dodatkowe kończy przewodniczący sesji.
