---
tytul: "Zlecenia maklerskie w systemie WATS"
dzial: "Obrót giełdowy i pozagiełdowy"
temat: "Zlecenia maklerskie"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Szczegółowe Zasady Obrotu Giełdowego (stan 22.12.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/SZOG_GPW_WATS_PL_22.12.2026.pdf"
  - "Regulamin Giełdy GPW WATS (stan 5.10.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/Regulamin_Gieldy_GPW_WATS.pdf"
  - "Zasady obrotu w GPW WATS a UTP (GPW, 9.2026), https://gpwwats.pl/pub/WATS/Dokumenty%20i%20pliki/v_1_7_17/GPW_WATS_zmiany_wzgledem_UTP_PL_FINAL.pdf"
---

# Zlecenia maklerskie w systemie WATS

## Uwaga o zmianie systemu

Od 5 października 2026 r. działa system WATS. W porównaniu z UTP **zniknęły zlecenia PEG** oraz warunek **minimalnej wielkości wykonania (MWW)**. Nie ma też zapytań „Propozycja nabycia lub zbycia” (IOI) w dawnej postaci. Starsze zadania egzaminacyjne czytaj z tą poprawką.

Najważniejsze różnice wobec zadań z lat 2022–2026:

| Zagadnienie | Dawniej (UTP) | Teraz (WATS) |
|---|---|---|
| PCR, którego nie da się w całości zrealizować | reszta stawała się zleceniem LIMIT | reszta **traci ważność** |
| PKC oczekujące w arkuszu w notowaniach ciągłych | było możliwe | niemożliwe: PKC realizuje się od razu albo traci ważność (chyba że czeka na aukcję jako WNF lub WNZ) |
| Dogrywka | tylko LIMIT równy kursowi zamknięcia | LIMIT z dowolnym limitem oraz PKC, PCR i STOP; transakcje i tak po kursie dogrywki |
| Zmienny limit (PEG), minimalna wielkość wykonania (MWW) | były | **nie ma** |
| Faza „przed otwarciem” i osobne „otwarcie” | dwie fazy | jedna **faza aukcji otwarcia** |

**PEG** był zleceniem z limitem podążającym za najlepszą ceną po **tej samej** stronie arkusza, a każda aktualizacja odbierała mu priorytet czasu. **MWW** kazało zrealizować natychmiast co najmniej podaną liczbę papierów, inaczej zlecenie odpadało. Poznaj te definicje, żeby rozumieć stare arkusze, ale nie traktuj ich jako odpowiedzi o dzisiejszym stanie.

## Od zlecenia do transakcji

1. Zlecenie staje się podstawą transakcji po **potwierdzeniu przyjęcia** przez giełdę.
2. Transakcja jest zawarta z chwilą **zapisu w systemie informatycznym giełdy**.
3. Giełda niezwłocznie wystawia **karty umów** i przekazuje je członkom giełdy oraz do KDPW_CCP.

W zleceniu kupna limit oznacza cenę **maksymalną**, a sprzedaży **minimalną**.

Zlecenie zawiera m.in.: instrument, rodzaj oferty, limit lub polecenie bez limitu, liczbę, ważność, wskaźnik typu działania, kod wystawcy, datę i oznaczenie klienta.

**Co musi zawierać zlecenie klienta.** Rozporządzenie o trybie i warunkach postępowania firm inwestycyjnych wymaga co do zasady: daty i czasu wystawienia, rodzaju i liczby instrumentów, określenia **ceny** oraz **terminu ważności**. Każdy z tych elementów jest potrzebny. Bez liczby nie wiadomo, ile kupić, bez ceny nie da się ocenić wykonania, a bez czasu nie można ustalić kolejności.

**Kody skrócone i pełne.** W zleceniu na giełdę nie wpisuje się danych klienta, lecz **kod skrócony** (short code). Nadaje go członek giełdy, a odpowiada mu **kod pełny** (long code), który trafia do Giełdy osobno. Kod skrócony musi być **unikalny u danego członka**. Jeden podmiot lub algorytm może jednak mieć **kilka** kodów skróconych, byle prowadziły do jednego kodu pełnego. Zlecenie zbiorcze oznacza się „1”, a zlecenie oczekujące na alokację „2”.

**Wskaźnik typu działania** występuje także w postaci skrótów z przepisów unijnych: **DEAL** (rachunek własny), **MTCH** (zestawianie zleceń, matched principal) i **AOTC** (każda inna rola, w praktyce rachunek klienta). „DELTA” ani „sponsor emisji” takimi wskaźnikami nie są.

## Jak czytać arkusz zleceń

Arkusz to dwie kolejki. Po lewej stoją kupujący, po prawej sprzedający. Środkowa kolumna to limit ceny.

| Kupno | Limit | Sprzedaż |
|---|---|---|
| | 41,20 | 300 |
| | 41,10 | 150 |
| 200 | 41,00 | |
| 120 | 40,90 | |
| 400 | 40,80 | |

- **Najlepsze kupno** to najwyższy limit: 41,00 zł. **Najlepsza sprzedaż** to najniższy: 41,10 zł. Różnica, czyli **spread**, wynosi 0,10 zł.
- W spokojnym arkuszu kupno jest zawsze niżej niż sprzedaż. Gdyby się spotkały, doszłoby już do transakcji.
- Kurs transakcji wyznacza **zlecenie, które czekało**. Nadchodzące zlecenie dostaje cenę nie gorszą od swojego limitu.

**Przykład 1. Sprzedaż, która schodzi w dół arkusza.** Do arkusza powyżej wpływa sprzedaż 350 akcji z limitem 40,80 zł.

1. Najlepszy kupujący: 200 akcji po **41,00**. Zostaje 150.
2. Następny: 120 akcji po **40,90**. Zostaje 30.
3. Następny: 30 akcji po **40,80**. Limit to dopuszcza, więc zlecenie jest zrealizowane w całości.
4. Średnia cena: $(200\cdot41{,}00+120\cdot40{,}90+30\cdot40{,}80)/350=$ **40,9486 zł**.

Błędna odpowiedź „350 akcji po 40,80 zł” zakłada, że liczy się limit sprzedającego. Druga błędna odpowiedź to cena średnia z limitów. Giełda nie uśrednia: zawiera osobne transakcje po cenach z arkusza.

**Przykład 2. Kupno z limitem wyższym niż rynek.** Wpływa kupno 100 akcji z limitem 41,50 zł. Transakcja następuje po **41,10 zł**, bo taki limit miało zlecenie oczekujące. Kupujący oszczędza 0,40 zł na akcji.

**Przykład 3. Cena pośrednia.** Wpływa kupno 100 akcji z limitem 41,05 zł. Nikt nie sprzedaje tak tanio, więc transakcji nie ma. Zlecenie ustawia się w arkuszu jako **nowe najlepsze kupno** przed limitem 41,00, choć przyszło później. Cena jest ważniejsza niż czas.

## Rodzaje zleceń

| Rodzaj | Zasada | Reszta niezrealizowana |
|---|---|---|
| **LIMIT** | po cenie nie gorszej niż limit | czeka w arkuszu |
| **PKC** (po każdej cenie) | po kolejnych najlepszych cenach przeciwnych, aż do wyczerpania | anulowana |
| **PCR** (po cenie rynkowej) | tylko po **jednej, najlepszej** cenie przeciwnej | anulowana |
| **STOP Limit** | czeka na cenę aktywacji, potem staje się zleceniem LIMIT | czeka w arkuszu |
| **STOP Loss** | czeka na cenę aktywacji, potem staje się PKC z ważnością WIA | anulowana |

**Aktywacja STOP**: zlecenie kupna, gdy kurs ostatniej transakcji jest równy limitowi aktywacji lub wyższy; sprzedaży, gdy równy lub niższy. Do tego czasu nie widać go w arkuszu i nie liczy się do teoretycznego kursu otwarcia.

Przy składaniu STOP kupna limit aktywacji musi być **wyższy** od ostatniego kursu, a limit ceny równy limitowi aktywacji lub wyższy. Przy STOP sprzedaży jest odwrotnie: aktywacja **niżej** niż ostatni kurs, a limit ceny równy aktywacji lub niższy.

PKC i PCR składane w notowaniach ciągłych i dogrywce muszą mieć ważność **WIA**, **WLA**, **WNF** lub **WNZ**, a składane w aukcji lub podczas równoważenia tylko **WNF** albo **WNZ**. Gdy w notowaniach ciągłych nie ma zleceń przeciwnych, tracą ważność.

Zlecenie, którego pełna realizacja wykroczyłaby poza ograniczenia wahań, realizuje się w granicach tych ograniczeń, a jego reszta czeka w arkuszu podczas **równoważenia**. Zlecenie WIA lub WLA traci ważność, gdy w dozwolonym przedziale nie ma dla niego odpowiednich zleceń przeciwnych.

**Limit działa w jedną stronę.** LIMIT kupna 50 zł znaczy „50 zł lub **taniej**”, a LIMIT sprzedaży 50 zł „50 zł lub **drożej**”. PKC i PCR **nie zawierają limitu ceny** z definicji. Zdanie „zlecenie PKC może zawierać limit” jest fałszywe, tak samo jak „PCR zawiera zmienny limit” (to opis dawnego PEG).

**Zlecenia STOP krok po kroku.** STOP ma dwa progi:

- **limit aktywacji**: kiedy zlecenie się obudzi,
- **limit realizacji** (STOP Limit) albo jego brak (STOP Loss): po jakiej cenie wtedy handluje.

STOP kupna ma sens, gdy inwestor chce kupić **po wybiciu w górę** albo zamknąć krótką pozycję, zanim strata urośnie. STOP sprzedaży chroni posiadacza przed spadkiem. Dlatego aktywacja kupna leży **nad** rynkiem, a aktywacja sprzedaży **pod** rynkiem. Gdyby warunek był spełniony już w chwili składania, zlecenie STOP nie miałoby na co czekać.

| Warunek przy składaniu | Kupno STOP | Sprzedaż STOP |
|---|---|---|
| limit aktywacji wobec ostatniego kursu | **ściśle wyższy** | **ściśle niższy** |
| limit realizacji wobec limitu aktywacji | równy lub wyższy | równy lub niższy |
| zgodność z krokiem notowania | oba limity | oba limity |
| moment aktywacji | kurs równy lub wyższy | kurs równy lub niższy |

Gdy na sesji nie było jeszcze transakcji, limit aktywacji porównuje się z kursem odniesienia dla otwarcia. Zlecenie odnosi się do **kursu ostatniej transakcji**, a nie do kursu otwarcia i nie do najlepszych ofert w arkuszu.

**Przykład 4. Cztery zlecenia STOP.** Ostatnia transakcja: 64,20 zł, otwarcie: 63,00 zł, krok 0,05 zł. Które zlecenia giełda przyjmie?

| Zlecenie | Aktywacja | Realizacja | Ocena |
|---|---|---|---|
| I. kupno | 64,20 | 64,50 | **odrzucone**: aktywacja równa ostatniemu kursowi, a musi być wyższa |
| II. kupno | 64,50 | 64,40 | **odrzucone**: po aktywacji limit byłby niższy od progu |
| III. sprzedaż | 63,50 | bez limitu | **przyjęte**: STOP Loss, 63,50 jest niżej niż 64,20 |
| IV. sprzedaż | 63,50 | 63,42 | **odrzucone**: limit niezgodny z krokiem 0,05 |

Pułapka: zlecenie z aktywacją 63,50 leży **powyżej** kursu otwarcia. To bez znaczenia, bo punktem odniesienia jest ostatnia transakcja.

**Przykład 5. Łańcuch zdarzeń ze zleceniem STOP.** Kontrakt na indeks, otwarcie 2 400 pkt, arkusz pusty. Wpływają kolejno:

1. Kupno STOP 20 sztuk, aktywacja 2 403, realizacja 2 405. Przyjęte (2 403 > 2 400), ale **niewidoczne**.
2. Sprzedaż 15 sztuk po 2 404. Czeka w arkuszu.
3. Sprzedaż 25 sztuk po 2 409. Czeka w arkuszu.
4. Kupno 20 sztuk PCR z WIA. Najlepsza cena to 2 404: kupuje **15 sztuk po 2 404**. Pozostałe 5 traci ważność, bo PCR korzysta tylko z jednego poziomu ceny.
5. Kurs 2 404 osiągnął próg 2 403. Zlecenie z kroku 1 **się aktywuje** i staje się LIMIT 2 405. Najtańsza sprzedaż to 2 409, więc czeka jako kupno 20 po 2 405.
6. Sprzedaż 12 sztuk z limitem 2 398. Trafia na kupno po **2 405** i realizuje się po tej cenie.

Dwie ostatnie transakcje: **2 404** i **2 405**. Kto zapomni o aktywacji, uzna, że zlecenie z kroku 6 pozostało bez pary. Po każdej transakcji sprawdzaj więc wszystkie uśpione STOP-y.

**Przykład 6. STOP Loss nie gwarantuje ceny.** Inwestor ma 500 akcji. Aktywacja STOP Loss sprzedaży: 30,00 zł. Po złej wiadomości ostatnia transakcja jest po 29,80 zł, a w arkuszu czeka kupno 200 po 29,50 i 300 po 28,90.

1. Warunek 29,80 ≤ 30,00 jest spełniony, więc zlecenie zmienia się w PKC z WIA.
2. Sprzedaje 200 po 29,50 i 300 po 28,90 zł.
3. Średnio: **29,14 zł**, czyli wyraźnie mniej niż 30 zł.

STOP Limit z realizacją 29,40 sprzedałby 200 akcji po 29,50, a 300 zostałoby w arkuszu po 29,40. Lepsza cena, ale ryzyko, że reszta się nie sprzeda.

## Ważność

| Skrót | Znaczenie |
|---|---|
| **D** | na dzień bieżący; tak samo, gdy nie podano żadnego oznaczenia |
| **WDD** | do oznaczonego dnia, najdłużej **365 dni** |
| **WDA** | na czas nieoznaczony, najdłużej **365 dni** |
| **WDC** | do podanej godziny, najdłużej do końca sesji |
| **WNF** | na najbliższy fixing: aukcję otwarcia, zamknięcia lub równoważenie |
| **WNZ** | na zamknięcie, a w kursie jednolitym do końca drugiej aukcji |
| **WIA** | wykonaj i anuluj: natychmiast, ile się da, reszta przepada |
| **WLA** | wykonaj lub anuluj: natychmiast w całości albo wcale |

WIA i WLA można składać tylko w notowaniach ciągłych i w dogrywce.

Zlecenia mogą utracić ważność także wskutek zdarzeń korporacyjnych, np. po ostatniej sesji z prawem do dywidendy.

**Które oznaczenie z którym zleceniem (załącznik nr 1 do SZOG):**

| Zlecenie | D, WDD, WDA, WDC | WNF, WNZ | WIA, WLA |
|---|---|---|---|
| LIMIT | tak | tak | tylko notowania ciągłe i dogrywka |
| PKC, PCR | **nie** | tak | tylko notowania ciągłe i dogrywka |
| STOP Limit, STOP Loss | tak | nie | nie |
| zlecenie z WUJ | tak | nie | nie |

Zauważ dwa zakazy, na których można zbudować pytanie: PKC nie może być „na dzień bieżący”, a warunku WUJ nie łączy się z WIA, WLA, WNF ani WNZ.

**WNF i WNZ czekają poza arkuszem.** Zlecenie WNZ złożone w notowaniach ciągłych leży w systemie i pojawia się dopiero w aukcji zamknięcia. Nie zrealizuje się więc natychmiast, nawet gdy po drugiej stronie stoi idealna oferta. Zachowuje jednak czas przyjęcia na giełdę.

**Przykład 7. WNZ omija transakcję.** W notowaniach ciągłych do pustego arkusza wpływają kolejno: A sprzedaż 2 000 po 18,00 z WNZ, B sprzedaż 5 000 po 18,00 z WUJ 500, C sprzedaż 1 000 po 18,00, D kupno 9 000 po 18,00 z WIA. Co się zrealizuje?

1. A czeka na aukcję zamknięcia, więc **nie bierze udziału**.
2. Dostępne: B 5 000 i C 1 000, razem 6 000.
3. D najpierw kupuje część ujawnioną B (500), potem C (1 000), a następnie ukrytą resztę B (4 500).
4. B i C są zrealizowane **w całości**. D kupuje 6 000, a 3 000 przepada z powodu WIA.

**Przykład 8. WIA czy WLA.** Arkusz sprzedaży: 180 po 72,00 i 90 po 72,10. Wpływa kupno 250 z limitem 72,00.

- Z **WIA**: 180 sztuk po 72,00, reszta 70 przepada.
- Z **WLA**: w limicie jest tylko 180, a potrzeba 250. **Nic** się nie realizuje. Zlecenie po 72,10 jest poza limitem i nie pomaga.
- Z limitem 72,10 i WLA: dostępne 270 sztuk, więc realizuje się **całe** 250: 180 po 72,00 i 70 po 72,10.
- Z oznaczeniem **D**: 180 sztuk od razu, a 70 czeka jako kupno po 72,00.

**Zdarzenia, które kasują zlecenia.** Zlecenia na akcje tracą ważność po ostatniej sesji z prawem do dywidendy (**dzień D**), po ostatniej sesji z prawem poboru (**dzień P**) i po ostatniej sesji przed splitem (przed dniem W). Dotyczy to **wszystkich**: także WDA i WDD z odległą datą, kupna i sprzedaży. Powód: następnego dnia ta sama akcja jest warta mniej, a stary limit przestałby mieć sens.

## Wielkość ujawniana (WUJ, iceberg)

W arkuszu widać tylko część zlecenia. Po jej realizacji pojawia się następna, z **nowym czasem**, czyli na końcu kolejki przy danym limicie. Do obliczania teoretycznego kursu otwarcia bierze się pełną wielkość zlecenia. Wartość zlecenia WUJ w chwili złożenia musi wynosić co najmniej **50 000 zł** (10 000 EUR dla papierów notowanych w euro).

**Dlaczego istnieje próg wartości.** Ukrywanie pogarsza przejrzystość rynku, więc przepisy pozwalają na nie tylko większym zleceniom. Wartość to iloczyn **całej** liczby papierów i limitu.

**Przykład 9. Kto może użyć WUJ.** Akcje notowane w złotych:

| Zlecenie | Wartość | WUJ |
|---|---|---|
| 14 000 akcji po 3,60 zł | 50 400 zł | **tak** |
| 14 000 akcji po 3,50 zł | 49 000 zł | nie, brakuje 1 000 zł |
| 90 000 akcji po 0,52 zł | 46 800 zł | nie |

Liczy się wartość **w chwili złożenia**. Po częściowej realizacji pozostała część może być mniejsza. Wielkość ujawniana musi wynosić co najmniej jedną jednostkę transakcyjną.

**Przykład 10. Dwa zlecenia WUJ i jedno zwykłe.** Sprzedaż z limitem 50,00 zł, w kolejności: A 3 000 z WUJ 500, B 800 zwykłe, C 2 000 z WUJ 400. Wpływa jedno kupno 2 500 po 50,00.

1. Najpierw części **ujawnione** według czasu: A 500, B 800, C 400. Razem 1 700.
2. Zostaje $2\,500-1\,700=800$. Realizuje się je z części ukrytych według **czasu przyjęcia** zleceń: A ma jeszcze 2 500, więc bierze całe 800.
3. Wynik: A sprzedało **1 300**, B **800**, C **400**.
4. Po transakcji A ma 1 700 (widać 500), a C 1 600 (widać 400).

Kto zrealizuje najpierw całe zlecenie A, bo było pierwsze, dostanie A 2 500 i zero dla B. To błąd: ukryta część przegrywa z widocznymi zleceniami o tym samym limicie.

## Zlecenia „cross”

Jeden członek giełdy składa **jednocześnie** dwa przeciwstawne zlecenia LIMIT: ta sama liczba i ta sama cena. Działa dla dwóch klientów albo dla siebie i klienta. Zlecenia te nie trafiają do arkusza.

- Dozwolone tylko w **notowaniach ciągłych** i **dogrywce**.
- Cena musi leżeć między najlepszym kupnem a najlepszą sprzedażą z arkusza (razem z tymi cenami). W dogrywce musi być równa kursowi dogrywki.
- Minimalna wartość: dla akcji i ETF-ów płynnych taka jak dla pakietu, dla niepłynnych **30 000 zł**.

**Po co istnieje cross.** Makler ma dwóch klientów, którzy zgadzają się co do ceny. Gdyby złożył dwa zwykłe zlecenia, pierwsze mogłoby przejąć obce zlecenie z arkusza. Cross gwarantuje, że trafią na siebie. Warunek ceny między najlepszym kupnem a najlepszą sprzedażą chroni innych: nikt w arkuszu nie oferował lepiej.

**Przykład 11. Czy cross jest możliwy?** Najlepsze kupno 30,00 zł, najlepsza sprzedaż 30,20 zł, akcja niepłynna, notowania ciągłe.

- 1 000 akcji po 30,10 zł: cena w przedziale, wartość 30 100 zł ≥ 30 000 zł. **Tak.**
- 900 akcji po 30,10 zł: wartość 27 090 zł. **Nie**, za mało.
- 5 000 akcji po 30,25 zł: cena wyższa niż najlepsza sprzedaż. **Nie**.
- 1 000 akcji po 30,10 zł w aukcji zamknięcia: **nie**, zła faza.

Zdanie „zlecenia cross trafiają do arkusza, ale nie biorą udziału w ustalaniu kursu” jest fałszywe już w pierwszej części. Zlecenia te **w ogóle nie wchodzą do arkusza**.

## Priorytety

1. **Cena**: lepszy limit ma pierwszeństwo. Zlecenia bez limitu (PKC i PCR, na równi) wyprzedzają te z limitem.
2. **Czas** przyjęcia do arkusza (dla WUJ: czas ujawnienia).

## Modyfikacja i anulowanie

Priorytet czasu **przepada** przy: zmianie limitu, zmianie limitu aktywacji, zwiększeniu liczby papierów, zmianie wielkości ujawnianej. Zmniejszenie liczby papierów **nie** odbiera priorytetu. Nie można zmienić rodzaju zlecenia (np. LIMIT na PKC) ani oznaczenia D na WDD. Z ważności da się zmienić tylko **datę** w zleceniu WDD. W czasie samego wyznaczania kursu (uncrossing) nie przyjmuje się nowych zleceń ani zmian.

**Zasada słuszności.** Priorytet tracisz, gdy zmiana poprawia twoją pozycję kosztem stojących za tobą albo zmienia warunki zlecenia. Zmniejszenie wolumenu nikomu nie szkodzi, więc miejsce w kolejce zostaje.

| Modyfikacja | Priorytet czasu |
|---|---|
| zmiana limitu ceny, w górę lub w dół | traci |
| zmiana limitu aktywacji | traci |
| zwiększenie **lub zmniejszenie** wielkości ujawnianej | traci |
| usunięcie warunku WUJ | traci (tak przyjmuje klucz KNF; wielkość ujawniana rośnie wtedy do całości) |
| zwiększenie wolumenu zlecenia bez WUJ, choćby o 1 sztukę | traci |
| **zmniejszenie wolumenu** | **zachowuje** |
| zmiana daty ważności w zleceniu WDD | zachowuje |
| zmiana instrumentu, kupna na sprzedaż, LIMIT na PKC | **niedozwolona**: trzeba anulować i złożyć nowe |

**Przykład 12. Ile kosztuje utrata kolejki.** Kupno po 20,00 zł w kolejności: A 300, B 500, C 200. Potem wpływa sprzedaż 600 po 20,00.

- Bez zmian: A 300 i B 300. C nie dostaje nic.
- Gdy B wcześniej **zwiększy** zlecenie do 600, spada na koniec: A 300, C 200, B tylko **100**.
- Gdy B **zmniejszy** do 250, zostaje drugie: A 300, B **250**, C 50.

Jedna decyzja zmienia wynik B z 300 na 100 akcji.

**Krok notowania przy zmianach.** Nowy limit musi pasować do kroku. Przy kroku 0,10 zł limit 90,75 albo 92,01 zostanie **odrzucony**, choć zmniejszenie o grosz wydaje się drobnostką.

## Kontrola przed przyjęciem

System odrzuca zlecenia zbyt duże lub z limitem zbyt odległym od kursu odniesienia:

| Parametr | WIG20 | mWIG40 | Pozostałe akcje |
|---|---|---|---|
| Maksymalna wartość zlecenia | 50 mln zł | 30 mln zł | 10 mln zł |
| Maksymalne odchylenie limitu | 40% | 50% | 50% |

Maksymalna liczba kontraktów w zleceniu: 500 na indeksy, 1 000 na akcje, 10 000 na waluty; opcje 500. W aukcjach i podczas równoważenia dozwolone odchylenie limitu dla akcji jest dwa razy większe.

**Od czego liczy się odchylenie.** Od kursu odniesienia dla **statycznych** ograniczeń wahań. Widełki mówią, po jakim kursie można zawrzeć transakcję, a maksymalny limit, jakie zlecenie w ogóle wejdzie do arkusza. Można więc złożyć zlecenie z limitem poza widełkami, byle nie przesadnie odległym.

**Przykład 13. Zlecenie na akcję z WIG20.** Kurs odniesienia 100 zł, notowania ciągłe.

1. Dopuszczalne limity: od $100\cdot0{,}6=60$ do $100\cdot1{,}4=140$ zł.
2. Kupno z limitem 70 zł: **przyjęte**, choć dolna granica statyczna to 90 zł. Będzie czekać.
3. Sprzedaż z limitem 150 zł: **odrzucona**.
4. W aukcji zamknięcia odchylenie rośnie dwukrotnie, do 80%. Limit 150 zł jest wtedy **przyjęty** (maksimum 180 zł).

**Przykład 14. Zlecenie bez limitu a wartość.** Kupno 400 000 akcji PKC, ta sama akcja. System nie zna ceny, więc przyjmuje górne widełki statyczne: 110 zł. Wartość to 44 mln zł, mniej niż 50 mln zł, i zlecenie przechodzi. Przy 460 000 akcji byłoby to 50,6 mln zł i zlecenie zostałoby **odrzucone**.

## Anulowanie transakcji

Dotyczy transakcji zawartej na **błędnym zleceniu** (zły limit, wolumen, strona lub instrument).

| Krok | Czas |
|---|---|
| Wniosek przez maklera nadzorującego | **15 minut** od pierwszej transakcji |
| Informacja publiczna | 20 minut od wniosku |
| Zgoda lub odmowa stron | 30 minut od publikacji |
| Decyzja przewodniczącego sesji | 10 minut od uzyskania zgody |

Potrzebna jest zgoda ponad połowy członków będących stronami, których transakcje obejmują co najmniej **90% wolumenu**, a kurs musiał przekroczyć ustalony przedział. Transakcję uznaje się za niezawartą, a zlecenia, które ją wywołały, za **unieważnione**.

**Zgoda, której nie da się zastąpić.** Gdy błędne zlecenie wpłynęło na kurs **otwarcia, zamknięcia, jednolity lub z równoważenia**, zgodzić się muszą **wszyscy** członkowie, których zlecenia uwzględniono. Przy pakiecie wystarczy druga strona. Zarząd Giełdy może w szczególnie uzasadnionych przypadkach anulować transakcję bez zgód, w ciągu 60 minut.

**Przedział zmian kursu.** W notowaniach ciągłych to **1,5-krotność** widełek dynamicznych (SZOG, § 103), czyli dla akcji z WIG20 $1{,}5\cdot3\%=4{,}5\%$, a dla akcji spoza WIG20 i mWIG40 $1{,}5\cdot6\%=9\%$. W kursie jednolitym to **8%**. Mniejsze pomyłki obciążają tego, kto je popełnił.

**Przykład 15. Oś czasu i próg zgody.** O 13.05 makler z firmy X kupuje akcje pięciu sprzedających po rażąco zawyżonym kursie: razem 10 000 sztuk.

1. Wniosek: najpóźniej **13.20**. Składa go makler **nadzorujący** firmy X.
2. Wolumen do głosowania to podwojona liczba: 20 000 (kupno i sprzedaż).
3. Firma X się zgadza, więc ma już 10 000 z 20 000, czyli 50%.
4. Potrzeba co najmniej $0{,}9\cdot20\,000=18\,000$. Sprzedający muszą dołożyć 8 000.
5. Zgodę dają trzy firmy mające razem 8 500 sztuk. Wolumen: 18 500, czyli **92,5%**. Liczba firm: 4 z 6, więcej niż połowa. **Warunek zgody spełniony.**
6. Gdyby zgodziły się dwie firmy z 7 000 sztuk, byłoby 85% i transakcja **pozostałaby ważna**.

Wniosek kosztuje: opłata wynosi 10 000 zł, a przy anulowaniu dochodzi 1% wartości transakcji, co najmniej 10 000 zł i najwyżej 100 000 zł od transakcji.

## Karty umów

Karta umowy jest **dowodem zawarcia transakcji**. Dostają ją członkowie giełdy i KDPW_CCP. Gdy karta nie zgadza się ze zleceniem, strona może zgłosić przewodniczącemu sesji **sprzeciw w ciągu 30 minut** od zawarcia transakcji. Brak sprzeciwu oznacza potwierdzenie.

## Zapytania w systemie giełdy

Zakres KNF wymienia „zapytania o cenę”. Po przejściu na WATS wygląda to tak:

| Zapytanie | Stan od 5.10.2026 |
|---|---|
| Propozycja nabycia lub zbycia (IOI) | uchylona; pytania o nią z 2024 r. i marca 2026 r. są nieaktualne |
| Zapytanie o kwotowanie (ZOK) | uchylone |
| **Zapytanie o realizację (ZOR)** | **działa, tylko dla instrumentów strukturyzowanych** |

**ZOR krok po kroku.** W notowaniach ciągłych zlecenie inwestora mogłoby się zrealizować ze zleceniem animatora. System nie zawiera transakcji od razu, lecz wysyła do animatora komunikat ZOR. Animator ma **2 sekundy**, by zlecenie potwierdzić, zmienić, anulować albo nic nie robić. Gdy milczy, po 2 sekundach zlecenia i tak się kojarzy. Gdy **anuluje** zlecenie, obrót zostaje **zawieszony z powodu braku animatora**.

## Zlecenia w systemie animatora rynku

Instrumenty strukturyzowane mają własny, krótszy zestaw zasad:

| | System animatora rynku | Notowania ciągłe |
|---|---|---|
| Rodzaje zleceń | LIMIT i STOP Limit | także PKC, PCR, STOP Loss |
| Ważność | D, WDD, WDA, WDC | także WNF, WNZ, WIA, WLA |
| Cross | nie | tak |
| Zlecenie animatora | tylko LIMIT z ważnością D | według umowy |
| Kiedy dochodzi do transakcji | musi być obecne zlecenie animatora | wystarczą dwa zgodne zlecenia |

> **Co się zmieniło.** W kluczach z 2023 r. system animatora dopuszczał LIMIT, PKC i STOP, a **nie** dopuszczał WDC. Po wdrożeniu WATS zniknęły tam PKC i STOP bez limitu, a WDC jest dozwolone.

W stanie „**Tylko Zlecenie Kupna**” animator odkupuje instrumenty, ale ich nie sprzedaje. Pozostali mogą wtedy składać wyłącznie zlecenia **sprzedaży**, a oczekujące cudze zlecenia kupna tracą ważność.

## Zadania z rozwiązaniem

Arkusz sprzedaży: 200 akcji po 50,00 zł, 300 po 50,10 zł, 500 po 50,40 zł.

**Zadanie 1.** Zlecenie PKC z WIA, kupno 600 akcji.

1. 200 po 50,00, 300 po 50,10, 100 po 50,40 zł.
2. Średnia cena: $(10\,000+15\,030+5\,040)/600=$ **50,1167 zł**.

**Zadanie 2.** Zlecenie PCR z WIA na 600 akcji. Zrealizuje się tylko **200 akcji po 50,00 zł**, reszta przepada.

**Zadanie 3.** LIMIT 50,10 zł, 600 akcji, ważność D. Kupi 500 akcji, a **100 zostanie w arkuszu** po stronie kupna z limitem 50,10 zł.

**Zadanie 4.** LIMIT 50,10 zł z WLA, 600 akcji. Dostępnych jest 500, więc **nic się nie zrealizuje**.

**Zadanie 5.** Kupno: 350 po 28,40 i 120 po 28,30. Sprzedaż: 900 po 28,55. Wpływa sprzedaż 400 z limitem 28,30 i WIA. Co się stanie?

1. 350 sztuk po **28,40**.
2. Pozostałe 50 po **28,30**.
3. Zlecenie zrealizowane w całości. Błędem byłoby zacząć od kupującego po 28,30, bo to jego limit pokrywa się z limitem sprzedaży.

**Zadanie 6.** Krok notowania 0,50 zł. Arkusz sprzedaży: 700 po 252,00, 2 500 po 255,00. Kupno: 4 000 po 250,00, 3 000 po 240,00. Które zlecenie zostanie przyjęte i od razu w całości zrealizowane?

- Kupno 600 z limitem 252,10: **odrzucone**, 252,10 nie pasuje do kroku.
- Sprzedaż 6 500 z limitem 240,00 i WUJ 1 000: przyjęte (wartość znacznie ponad 50 000 zł). Realizacja: 4 000 po 250,00 i 2 500 po 240,00. **Całość.** WUJ nie przeszkadza w natychmiastowej realizacji.
- Sprzedaż 100 z limitem 250,00 i WNF: przyjęte, ale **czeka na aukcję**.
- Kupno 1 000 z limitem 252,00: tylko 700, reszta zostaje w arkuszu.

**Zadanie 7.** Notowania ciągłe, arkusz kupna: 200 po 30,20 i 300 po 30,10. Kurs ostatni i otwarcia: 30,00. Wpływa sprzedaż 100 z limitem 30,00. Po jakim kursie?

**30,20 zł**, czyli limit najlepszego oczekującego kupna. Ostatni kurs nie ma tu znaczenia. W dawnych zadaniach w arkuszu stało jeszcze PKC, a kurs był korzystniejszą z dwóch cen: ostatniej transakcji i najlepszego limitu. W WATS taki układ w notowaniach ciągłych nie powstanie.

**Zadanie 8.** W dniu P, po drugim kursie jednolitym, w arkuszu zostały: sprzedaż 200 po 10,20 (D), sprzedaż 300 po 10,30 (WDA) i kupno 400 po 9,00 (WDD za miesiąc). Które będą ważne na następnej sesji?

**Żadne.** Pierwsze wygasa jako dzienne, a dwa pozostałe dlatego, że były to zlecenia na akcje **z prawem poboru**.

## Jak pyta o to KNF

To najliczniejszy temat działu. Zadania mają kilka stałych postaci.

1. **„Które zlecenie może zostać wprowadzone”** z limitem aktywacji i realizacji. Postępuj zawsze tak samo: sprawdź krok notowania, porównaj aktywację z **ostatnim** kursem, porównaj realizację z aktywacją. Kurs otwarcia w treści jest zwykle przynętą.
2. **„Po jakim kursie i ile”** z arkuszem. Idź od najlepszej ceny po przeciwnej stronie i zatrzymaj się na limicie.
3. **„Będzie podlegało całkowitej natychmiastowej realizacji”**. Odrzuć zlecenia: niezgodne z krokiem, z WNF lub WNZ, STOP, zbyt duże wobec arkusza. Dopiero reszta wymaga liczenia.
4. **„Która modyfikacja nie spowoduje utraty priorytetu”**. Prawie zawsze poprawne jest zmniejszenie wolumenu.
5. **„Wskaż zdanie niezgodne”** z definicjami zleceń. Szukaj limitu przypisanego do PKC lub PCR oraz zamienionych słów „wyższej” i „niższej” przy LIMIT.
6. **Dogrywka.** W starych zadaniach odrzucano PKC, PCR i limity inne niż kurs zamknięcia. Obecnie takie zlecenia są przyjmowane, więc klucz z tamtych lat nie pasuje do WATS.
7. **Brak oznaczenia ważności**: dzień bieżący. **Najdłuższa ważność**: 365 dni.

## Typowe błędy

### Pomyłka 1: PKC pomylone z PCR

Arkusz sprzedaży: 100 po 20,00 i 400 po 20,10. Kupno 300. Zdający liczy dla PCR 100 po 20,00 i 200 po 20,10. To wynik dla **PKC**. PCR kupuje tylko **100 po 20,00**, a 200 przepada. Pomaga skojarzenie: PKC to „**k**ażda cena”, PCR to jedna cena rynkowa.

### Pomyłka 2: PCR zamieniające się w LIMIT

Tak działał UTP i tak uczą starsze materiały. W WATS niezrealizowana część PCR **traci ważność**. Jeżeli w odpowiedziach widzisz „reszta pozostanie w arkuszu po cenie ostatniej transakcji”, to opis dawnego systemu.

### Pomyłka 3: aktywacja równa ostatniemu kursowi

Ostatnia transakcja 24,24 zł, zlecenie kupna STOP z aktywacją 24,24 zł. Wydaje się poprawne, bo „kurs jest równy lub wyższy”. Ta reguła dotyczy jednak momentu **aktywacji**. Przy **składaniu** limit aktywacji kupna musi być ściśle wyższy, a sprzedaży ściśle niższy.

### Pomyłka 4: porównanie z kursem otwarcia

Zadanie podaje otwarcie 80,05 i ostatni kurs 78,95. Zlecenie kupna z aktywacją 79,50 ktoś odrzuca, bo 79,50 jest niżej niż otwarcie. Tymczasem $79{,}50>78{,}95$, więc zlecenie jest **poprawne**. Otwarcia używa się tylko pomocniczo, na przykład gdy była to jedyna transakcja.

### Pomyłka 5: realizacja po limicie składającego

Sprzedający daje limit 39,75, a w arkuszu czeka kupno po 39,85. Kurs transakcji to **39,85**. Limit chroni przed gorszą ceną, ale nie obniża dobrej. Błąd rozpoznasz, gdy wynik jest gorszy dla składającego niż cena widoczna w arkuszu.

### Pomyłka 6: WLA zrealizowane częściowo

W arkuszu jest 299 obligacji po 83,25, a zlecenie WLA opiewa na 300 z limitem 83,25. Brakuje jednej sztuki, więc zdający sprzedaje 299 i jedną po gorszej cenie. WLA wymaga **całości w granicach limitu**. Skoro się nie da, nie realizuje się nic.

### Pomyłka 7: WNF jako zlecenie do natychmiastowej realizacji

Sprzedaż 20 akcji z limitem równym najlepszemu kupnu i oznaczeniem WNF wygląda na pewną transakcję. Oznaczenie znaczy jednak „na fixing”. Zlecenie poczeka na najbliższą aukcję.

### Pomyłka 8: przeoczony krok notowania

Limit 252,55 przy kroku 0,50 albo 87,875 przy kroku 0,01 wygląda niewinnie, a całe zlecenie zostaje odrzucone. Sprawdzaj krok **zanim** zaczniesz liczyć transakcje. To najszybszy sposób na skreślenie jednej lub dwóch odpowiedzi.

### Pomyłka 9: każda modyfikacja odbiera miejsce w kolejce

Zmniejszenie z 800 do 500 zachowuje priorytet, a zwiększenie z 10 000 do 10 001 go odbiera. Skala nie ma znaczenia, liczy się kierunek zmiany.

### Pomyłka 10: ukryta część WUJ przed widocznymi zleceniami

Zlecenie 40 000 z WUJ 500 złożone jako pierwsze nie blokuje kolejki całym wolumenem. Ma pierwszeństwo tylko ujawnioną częścią. Kolejne zlecenia widoczne po tym samym limicie wyprzedzają resztę.

### Pomyłka 11: STOP widoczny w TKO

Zdający dolicza zlecenia STOP do popytu lub podaży w aukcji. Do chwili aktywacji **nie są ujawniane** i nie wpływają ani na TKO, ani na TWO. Kurs otwarcia tworzą LIMIT, PKC i PCR.

### Pomyłka 12: ważność WDA chroni przed dniem dywidendy

„Na czas nieoznaczony” nie oznacza „mimo wszystko”. Po dniu D, P albo ostatniej sesji przed splitem zlecenia na te akcje przepadają. Klient, który chce handlować dalej, musi złożyć nowe.

## Do zapamiętania

- LIMIT kupna: po limicie lub taniej. LIMIT sprzedaży: po limicie lub drożej.
- PKC: kolejne poziomy cen. PCR: tylko najlepszy poziom, reszta przepada.
- STOP kupna: aktywacja ściśle powyżej ostatniego kursu. STOP sprzedaży: ściśle poniżej.
- STOP Loss po aktywacji to PKC z WIA, a STOP Limit to zwykły LIMIT.
- STOP nie jest widoczny i nie wpływa na TKO ani TWO.
- Kurs w notowaniach ciągłych to limit zlecenia oczekującego.
- WIA dopuszcza część, WLA wymaga całości. Oba tylko w notowaniach ciągłych i dogrywce.
- WNF i WNZ czekają na aukcję poza arkuszem.
- Brak oznaczenia: dzień bieżący. WDD i WDA: najdłużej 365 dni.
- Priorytet: brak limitu, potem cena, potem czas.
- Zmniejszenie wolumenu zachowuje priorytet; zmiana limitu, aktywacji, WUJ i zwiększenie wolumenu go odbierają.
- WUJ: co najmniej 50 000 zł lub 10 000 EUR; najpierw realizują się części ujawnione.
- Cross: ten sam członek, ta sama cena i liczba, poza arkuszem, w notowaniach ciągłych i dogrywce.
- Limit niezgodny z krokiem notowania oznacza odrzucenie zlecenia.
- Transakcja powstaje z chwilą zapisu w systemie giełdy, a dowodem jest karta umowy.
- Anulowanie: wniosek w 15 minut, zgoda ponad połowy członków z co najmniej 90% wolumenu.
- PEG, MWW, IOI i ZOK już nie istnieją.
