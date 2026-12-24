---
tytul: "Kontrakty terminowe na GPW: standardy, depozyty i rozliczenia"
dzial: "Analiza instrumentów pochodnych"
temat: "Kontrakty futures i forward"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Standard kontraktu na WIG20 (WATS, 6.2026), https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_kontrakty_WIG20_WATS_06.2026.pdf"
  - "Standard kontraktów na akcje (WATS, 6.2026), https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_kontrakty_akcje_WATS_06.2026.pdf"
  - "DM BOŚ, zasady obrotu WATS, https://bossa.pl/edukacja/rynek-i-inwestycje/zasady-obrotu-gieldowego-wats/platforma-obrotu-1"
  - "Zasady obrotu w GPW WATS a UTP (GPW, 9.2026), https://gpwwats.pl/pub/WATS/Dokumenty%20i%20pliki/v_1_7_17/GPW_WATS_zmiany_wzgledem_UTP_PL_FINAL.pdf"
  - "Regulamin Giełdy GPW WATS (stan 5.10.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/Regulamin_Gieldy_GPW_WATS.pdf"
  - "Szczegółowe Zasady Obrotu Giełdowego (stan 22.12.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/SZOG_GPW_WATS_PL_22.12.2026.pdf"
---

# Kontrakty terminowe na GPW: standardy, depozyty i rozliczenia

## Jak czytać standard kontraktu

Kontrakt terminowy futures to umowa, w której jedna strona zobowiązuje się kupić, a druga sprzedać instrument bazowy w przyszłości po cenie ustalonej dziś. Na giełdzie takie umowy są **wystandaryzowane**: giełda ustala wszystko oprócz ceny. Dzięki temu każdy kontrakt danej serii jest identyczny, więc można go odsprzedać komukolwiek, bez szukania pierwotnego kontrahenta.

| Cecha | WIG20 | Akcje | Waluty (np. USD/PLN) |
|---|---|---|---|
| Mnożnik lub wielkość | 20 zł za punkt | 1, 10, 100 lub 1 000 akcji | 1 000 jednostek waluty |
| Miesiące wykonania | 4 najbliższe z cyklu marzec, czerwiec, wrzesień, grudzień | 3 najbliższe z tego cyklu | 3 najbliższe miesiące kalendarzowe i 3 kolejne z cyklu kwartalnego |
| Krok notowania | 1 punkt, czyli 20 zł | 0,0001 zł poniżej 5 zł; 0,001 zł od 5 do 50 zł; 0,01 zł od 50 zł | 0,0001 zł, czyli 0,10 zł na kontrakcie |
| Wygaśnięcie | trzeci piątek miesiąca wykonania | trzeci piątek | trzeci piątek; obrót tą serią kończy się o 10.30 |
| Kurs ostateczny | średnia z ostatniej godziny i zamknięcia | ostatnia transakcja akcjami w dniu wygaśnięcia | kurs średni NBP z dnia wygaśnięcia |
| Rozliczenie | pieniężne | pieniężne | pieniężne |

Mnożnik kontraktu na mWIG40 wynosi **10 zł**, a w obrocie są 3 najbliższe serie z cyklu kwartalnego. Jeżeli w dniu wygaśnięcia nie ma sesji, wygaśnięcie przypada na ostatnią sesję przed nim. Nowa seria wchodzi do obrotu w pierwszym dniu sesyjnym po wygaśnięciu poprzedniej. Rozliczenie następuje w następnym dniu roboczym po wygaśnięciu.

$$\text{wartość kontraktu} = \text{kurs}\cdot\text{mnożnik}$$

**Przykład 1. Wartości kontraktów.**

- WIG20 po 3 150 pkt: $3\,150\cdot20=$ **63 000 zł**. Zmiana o 1 punkt to 20 zł.
- mWIG40 po 8 200 pkt: $8\,200\cdot10=$ **82 000 zł**.
- Akcje po 46,250 zł, mnożnik 100: **4 625 zł**. Krok 0,001 zł to $0{,}1$ zł na kontrakcie.
- USD/PLN po 3,6500: **3 650 zł**. Zmiana kursu o 1 grosz to 10 zł.

Kroki i terminy pochodzą ze standardów i ze Szczegółowych Zasad Obrotu Giełdowego. [Standard kontraktu na USD/PLN](https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_kontrakty_USD_PLN_WATS_06.2026.pdf) i [na mWIG40](https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_kontrakty_mWIG40_WATS_06.2026.pdf) są na stronie giełdy.

## Oznaczenia kontraktów i opcji

To jedno z najczęściej powtarzanych pytań o pochodne na GPW. Nazwa kontraktu na WIG20 ma postać **FW20krr20**:

| Część | Przykład FW20U2720 | Znaczenie |
|---|---|---|
| F | F | futures |
| W20 | W20 | instrument bazowy: WIG20 |
| k | U | miesiąc wykonania: wrzesień |
| rr | 27 | dwie ostatnie cyfry roku: 2027 |
| 20 | 20 | mnożnik 20 zł |

Końcówka „20” oznacza **mnożnik**, a nie dzień ani rok. W kontraktach na mWIG40 (FW40krr), na akcje i na waluty (FUSDkrr) nie ma końcówki z mnożnikiem.

Nazwa opcji ma postać **OW20krrcccc**: O to opcja, k to **jednocześnie typ i miesiąc**, rr to rok, a cccc to kurs wykonania. OW20F272800 to opcja call wygasająca w czerwcu 2027 r. z kursem wykonania 2 800 pkt.

| Miesiąc | Kontrakt | Opcja call | Opcja put |
|---|---|---|---|
| styczeń | F | A | M |
| luty | G | B | N |
| **marzec** | **H** | **C** | **O** |
| kwiecień | J | D | P |
| maj | K | E | Q |
| **czerwiec** | **M** | **F** | **R** |
| lipiec | N | G | S |
| sierpień | Q | H | T |
| **wrzesień** | **U** | **I** | **U** |
| październik | V | J | V |
| listopad | X | K | W |
| **grudzień** | **Z** | **L** | **X** |

Jak to zapamiętać:

- **Opcje**: call to kolejne litery alfabetu od A do L, a put od M do X. Miesiąc put to miesiąc call przesunięty o 12 liter. Numer litery w alfabecie minus 12 daje miesiąc: R to osiemnasta litera, $18-12=6$, czyli czerwiec.
- **Kontrakty**: ciąg F G H J K M N Q U V X Z. Wystarczy pewność co do kwartalnych: **H, M, U, Z**.

**Przykład 2. Ta sama litera, trzy znaczenia.**

- FW20**M**2720: kontrakt na **czerwiec**.
- OW20**M**273000: opcja **put** na **styczeń**.
- FW20**U**2720 i OW20**U**273000: oba na **wrzesień**, ale to zbieg okoliczności. Podobnie V to październik i w kontraktach, i w opcjach put.
- OW20**F**272500: opcja **call** na **czerwiec**, a w kontrakcie walutowym FUSD**F**27 litera F to **styczeń**.

Najpierw sprawdź więc pierwszą literę nazwy: **F** czy **O**. Dopiero potem odczytuj miesiąc.

Oznaczenia miesięcy nie zmieniły się po przejściu giełdy z systemu UTP na WATS 5 października 2026 r. (dziś § 85 i § 98 SZOG).

## Kto o czym decyduje

Pytania o pochodne na GPW lubią zamieniać organy. Poniższa tabela porządkuje Regulamin Giełdy (R) i Szczegółowe Zasady Obrotu Giełdowego (SZOG).

| Sprawa | Kto decyduje | Podstawa |
|---|---|---|
| Określenie **standardu** instrumentu pochodnego | Zarząd Giełdy, przy dopuszczaniu | § 46 R |
| **Wprowadzenie** do obrotu | Zarząd Giełdy, **bez niczyjego wniosku** | § 48 R |
| Wstrzymanie kolejnych serii lub zawieszenie serii | Zarząd Giełdy, na czas nieokreślony | § 49 R |
| Forma i wysokość **depozytów** uczestników | **KDPW_CCP** (Regulamin mówi o Krajowym Depozycie, ale § 194 każe stosować to do KDPW_CCP) | § 54 i § 194 R |
| Depozyt od **inwestora** | jego firma inwestycyjna lub bank powierniczy | standard kontraktu |
| **Limity dzienne i limity zaangażowania** członka giełdy | Zarząd Giełdy z własnej inicjatywy, gdy wymaga tego interes lub bezpieczeństwo uczestników | § 55 R |
| Zawieszenie obrotu, gdy trzeba uzupełnić depozyty | Zarząd Giełdy (lub upoważniony pracownik) **na żądanie KDPW_CCP** | § 84 SZOG |
| Zawieszenie pochodnej, gdy zawieszono instrument bazowy | Zarząd Giełdy, **o ile jest to konieczne** do celów zawieszenia | § 30 ust. 4 R |

Pochodna giełdowa nie ma emitenta, który składałby wniosek lub negocjował standard. Dlatego odpowiedzi „emitent”, „dom maklerski obsługujący emisję” i „Autoryzowany Doradca” są w tych pytaniach fałszywe.

**Wykonanie kontraktu.** Zgodnie z § 58 Regulaminu wykonanie następuje przez świadczenie pieniężne, **chyba że standard stanowi inaczej**. Dlatego zdanie „zawsze pieniężnie” jest fałszywe, tak samo jak „zawsze przez dostawę” i „według wyboru kupującego”. Obecne kontrakty na WIG20, akcje i waluty rozlicza się pieniężnie, ale wynika to z ich standardów.

**Sytuacja 1.** Uczestnicy nie uzupełnili depozytów, bo kursy gwałtownie spadły. KDPW_CCP żąda wstrzymania obrotu. Sama izba **nie zawiesza** notowań, bo nie prowadzi rynku: robi to Zarząd Giełdy. Wznowienie jest możliwe, gdy KDPW_CCP poinformuje, że przyczyny ustały.

## Sesja i limity w kontraktach

Kontrakty i opcje na indeksy oraz kontrakty na akcje i waluty są notowane w systemie notowań ciągłych, wcześniej niż akcje:

| Faza | Pochodne | Akcje |
|---|---|---|
| Aukcja otwarcia | 8.30-8.45 | 8.30-9.00 |
| Notowania ciągłe | **8.45**-16.50 | 9.00-16.50 |
| Aukcja zamknięcia | 16.50-17.00 | 16.50-17.00 |
| Dogrywka | 17.00-17.05 | 17.00-17.05 |

| Ograniczenia wahań | Indeksy | Akcje | Waluty |
|---|---|---|---|
| Statyczne | 10% | 15% | 6% |
| Dynamiczne | 1% | 3,5% | 0,04 zł |

Zmiana ograniczeń statycznych w trakcie sesji wymaga potwierdzenia KDPW_CCP, że uczestnicy uzupełnili depozyty, albo innej decyzji izby umożliwiającej obrót. Powód: szersze widełki to większa możliwa strata jednego dnia, a depozyt musi ją pokryć.

## Kurs rozliczeniowy

**Dzienny** to co do zasady kurs ostatniej transakcji na sesji. Gdy na sesji nie było transakcji, przyjmuje się ostatni kurs rozliczeniowy. Gdy w arkuszu na zakończenie aukcji zamknięcia było lepsze zlecenie (kupna z wyższym limitem albo sprzedaży z niższym), kursem staje się limit najlepszego z tych zleceń, nie dalej jednak niż do granicy widełek.

**Przykład 3. Korekta dziennego kursu.** Ostatnia transakcja: 3 120 pkt. W arkuszu na koniec aukcji zamknięcia wisi zlecenie kupna z limitem 3 126 pkt, a najlepsza sprzedaż to 3 131 pkt.

1. Limit kupna 3 126 jest **wyższy** od 3 120, więc jest „lepszy”.
2. Limit sprzedaży 3 131 nie jest niższy od 3 120, więc nic nie zmienia.
3. Dzienny kurs rozliczeniowy: **3 126 pkt**.

Sens tej zasady: ktoś był gotów zapłacić więcej niż cena ostatniej transakcji, więc ostatnia transakcja nie oddaje sytuacji na zamknięciu.

**Ostateczny** dla WIG20 to średnia arytmetyczna wartości indeksu z ostatniej godziny notowań ciągłych oraz wartości na zamknięciu, po odrzuceniu **5 najwyższych i 5 najniższych**. Chodzi o to, by jedno duże zlecenie w ostatniej minucie nie przesądziło o rozliczeniu wszystkich kontraktów. Dla kontraktów na akcje to kurs ostatniej transakcji akcjami w dniu wygaśnięcia, a dla USD/PLN kurs średni NBP.

W dniu wygaśnięcia dziennego kursu się nie wyznacza: rozlicza się kurs ostateczny.

## Depozyt i równanie do rynku

Obie strony wpłacają depozyt zabezpieczający. Nie jest to cena kontraktu, tylko gwarancja wykonania zobowiązań.

- **Depozyt wstępny**: wymagany przy otwarciu pozycji. Dom maklerski zwykle ustala go wyżej niż izba.
- **Depozyt właściwy (minimalny)**: poziom, poniżej którego saldo nie może spaść.
- **Wezwanie do uzupełnienia (margin call)**: gdy saldo spadnie poniżej minimum, klient uzupełnia depozyt **do poziomu wstępnego**. Brak wpłaty oznacza zamknięcie pozycji.

**Równanie do rynku (marking to market)** to codzienne przelewanie zysków i strat między stronami. Dzięki temu straty się nie kumulują: gdy ktoś nie dopłaci, dziura ma wielkość jednego dnia, a nie całego życia kontraktu.

$$\text{wynik pozycji długiej} = (F_1-F_0)\cdot\text{mnożnik}\cdot\text{liczba kontraktów}$$

Pozycja krótka ma wynik o przeciwnym znaku. Rozliczenia prowadzi izba **KDPW_CCP**, która staje się stroną każdej transakcji (**nowacja**): dla kupującego jest sprzedającym, a dla sprzedającego kupującym. Nie ponosisz więc ryzyka konkretnego kontrahenta.

Pierwszego dnia wynik liczy się od **ceny transakcji** do kursu rozliczeniowego, a w kolejnych dniach od poprzedniego kursu rozliczeniowego do nowego. Suma wyników dziennych równa się różnicy między ceną zamknięcia a ceną otwarcia pozycji.

### Kiedy nastąpi wezwanie

$$\text{spadek w punktach} = \frac{\text{depozyt wstępny}-\text{depozyt minimalny}}{\text{mnożnik}}$$

**Przykład 4.** Długa pozycja w 1 kontrakcie na WIG20 po 3 000 pkt, depozyt wstępny 6 000 zł, minimalny 4 800 zł.

1. Zapas: $6\,000-4\,800=1\,200$ zł.
2. W punktach: $1\,200/20=60$ pkt.
3. Wezwanie pojawi się przy kursie rozliczeniowym **poniżej 2 940 pkt**. Dla pozycji krótkiej: powyżej 3 060 pkt.

## Futures a forward

| | Futures | Forward |
|---|---|---|
| Miejsce obrotu | giełda | poza giełdą, umowa dwustronna |
| Warunki | standardowe | dowolnie uzgodnione |
| Rozliczenie | codzienne | zwykle jednorazowo na końcu |
| Depozyt | obowiązkowy | zależy od umowy |
| Ryzyko kontrahenta | przejmuje izba | ponoszą strony |
| Zamknięcie | transakcja odwrotna | trudne, wymaga zgody |

Przy stałych stopach procentowych ceny futures i forward są równe. Gdy cena bazy jest dodatnio skorelowana ze stopami, futures bywa nieco droższy, bo dzienne zyski reinwestuje się po wyższych stopach.

**Sytuacja 2.** Firma potrzebuje dokładnie 137 500 euro na 11 marca. Kontrakt giełdowy ma wielkość 1 000 euro i wygasa w trzeci piątek miesiąca, więc nie dopasuje ani kwoty, ani daty. Lepszy będzie **forward** z bankiem: dowolna kwota i data, ale za to ryzyko banku i trudniejsze wyjście z umowy.

## Zamykanie i rolowanie

Pozycję zamyka się transakcją przeciwną **w tej samej serii**. **Rolowanie** to zamknięcie wygasającej serii i otwarcie takiej samej pozycji w kolejnej.

**Przykład 5. Rolowanie.** Masz długą pozycję w 2 kontraktach czerwcowych, kupionych po 3 050 pkt. Przed wygaśnięciem sprzedajesz je po 3 110 pkt i kupujesz 2 wrześniowe po 3 128 pkt.

1. Zysk na serii czerwcowej: $60\cdot20\cdot2=2\,400$ zł.
2. Nowa pozycja zaczyna od 3 128 pkt. Różnica 18 pkt między seriami **nie jest stratą**: wynika z kosztu utrzymania na kolejne trzy miesiące.
3. Kupno serii wrześniowej bez sprzedaży czerwcowej to nie rolowanie, tylko podwojenie pozycji.

## Zdarzenia na akcjach a kontrakt

Kontrakt na akcje ma mnożnik, na przykład 100 akcji. Gdy spółka dzieli akcje, kurs spada technicznie, choć nikt nic nie stracił. Dlatego giełda koryguje **liczbę akcji na kontrakt i kurs odniesienia**, tak by wartość pozycji się nie zmieniła (§ 91-95 SZOG).

| Zdarzenie | Korekta liczby akcji na kontrakt? |
|---|---|
| Prawo poboru (gdy kurs jest wyższy od ceny emisyjnej) | **tak** |
| Zmiana wartości nominalnej (split, scalenie) | **tak** |
| Dywidenda nadzwyczajna: zaliczka na poczet dywidendy lub dywidenda uzależniona od zdarzenia przyszłego i niepewnego | **tak** |
| Zwykła dywidenda | co do zasady nie, rynek uwzględnia ją w kursie kontraktu |
| **Umorzenie akcji** | **nie** (§ 95) |

Przy umorzeniu nie pomagają żadne zastrzeżenia: ani treść uchwały walnego zgromadzenia, ani podstawa umorzenia nic tu nie zmieniają.

**Przykład 6. Split 1:5.** Kontrakt na 100 akcji, kurs odniesienia 250 zł, wartość 25 000 zł.

1. Liczba akcji na kontrakt: $100\cdot5=500$.
2. Kurs odniesienia: $250/5=50$ zł.
3. Wartość: $500\cdot50=25\,000$ zł, bez zmian.

**Przykład 7. Prawo poboru.** Kurs z prawem poboru $a=80$ zł, cena emisyjna $b=50$ zł, na 3 stare akcje przypada 1 nowa ($n=3$, $m=1$), kontrakt na 100 akcji.

1. Kurs teoretyczny po odcięciu: $(80\cdot3+50\cdot1)/4=72{,}50$ zł.
2. Współczynnik: $80/72{,}50=1{,}1034$ (cztery miejsca, bez zaokrąglania).
3. Nowa liczba akcji: **110,34** na kontrakt.

> Wykluczenie akcji z obrotu powoduje wykluczenie klasy kontraktów na nie, a zawieszenie akcji zawieszenie kontraktów, na zasadach z Regulaminu, czyli o ile to konieczne.

## Zadania z rozwiązaniem

**Zadanie 1.** Kupujesz 3 kontrakty na WIG20 po 3 200 pkt i sprzedajesz po 3 255 pkt. Prowizja 9 zł za kontrakt w jedną stronę. Wynik?

1. $(3\,255-3\,200)\cdot20\cdot3 = 3\,300$ zł.
2. Prowizje: $9\cdot3\cdot2=54$ zł.
3. **3 246 zł**.

**Zadanie 2.** Otwierasz krótką pozycję w 1 kontrakcie na WIG20 po 3 000 pkt. Depozyt wstępny 6 000 zł, minimalny 4 800 zł. Kolejne kursy rozliczeniowe: 3 020, 3 070, 3 040.

| Dzień | Kurs | Wynik dnia | Saldo |
|---|---|---|---|
| 1 | 3 020 | −400 zł | 5 600 zł |
| 2 | 3 070 | −1 000 zł | 4 600 zł, poniżej 4 800 zł |
| wpłata | | +1 400 zł | 6 000 zł |
| 3 | 3 040 | +600 zł | 6 600 zł |

Wezwanie dotyczy **1 400 zł**, bo uzupełniamy do depozytu wstępnego, a nie do minimalnego. Łączna strata: $(3\,000-3\,040)\cdot20=$ **−800 zł**. Zgadza się: $6\,600-6\,000-1\,400=-800$.

**Zadanie 3.** Kontrakt na akcje ma mnożnik 100, kurs to 62,40 zł, a depozyt 15%. Ile trzeba wpłacić na 5 kontraktów?

$62{,}40\cdot100\cdot5\cdot0{,}15 =$ **4 680 zł**.

**Zadanie 4.** Co oznaczają nazwy FW20Z2720, OW20R273100 i OW20L273300?

1. FW20Z2720: kontrakt na WIG20, **grudzień 2027**, mnożnik 20 zł.
2. OW20R273100: litera R jest w grupie M-X, więc **put**, szósta w tej grupie, czyli **czerwiec 2027**, kurs wykonania 3 100 pkt.
3. OW20L273300: litera L jest w grupie A-L, więc **call**, dwunasta, czyli **grudzień 2027**, kurs wykonania 3 300 pkt.

## Jak pyta o to KNF

- **Odczytaj nazwę instrumentu.** Zwykle opcja na WIG20 i cztery kombinacje: call lub put oraz dwa miesiące. Miesiąc w błędnych odpowiedziach bierze się z kodów kontraktów albo z pomylenia grup liter.
- **Który instrument wygasa we wrześniu.** Kontrakty H, M, U, Z. Ostatnie „20” to mnożnik.
- **Kto określa, wprowadza, zawiesza.** Trzy różne czynności, ale prawie zawsze Zarząd Giełdy. Wyjątek to wysokość depozytów (KDPW_CCP). Przy zawieszeniu z powodu depozytów odpowiedź ma dwa elementy: Zarząd Giełdy **na żądanie KDPW_CCP**, a nie „na wniosek KDPW”.
- **„Żadne z powyższych”.** Bywa poprawne, gdy trzy pozostałe odpowiedzi zawierają „zawsze” albo wniosek, którego przepis nie przewiduje.
- **Umorzenie akcji.** Bez wpływu na liczbę akcji na kontrakt.
- W starych pytaniach występuje system UTP. Dziś działa WATS, ale opisane tu zasady (kody, krok 1 punkt dla kontraktów na indeksy, umorzenie, zawieszenie na żądanie izby) obowiązują także w obecnych SZOG.

## Typowe błędy

### Pomyłka 1: odczytanie litery opcji według kodów kontraktów

W nazwie OW20F272800 zdający widzi F i przypomina sobie, że F w kontraktach to styczeń. Poprawnie: to opcja (pierwsza litera O), więc F to szósta litera grupy call, czyli **czerwiec**. Zawsze zacznij od pierwszej litery nazwy.

### Pomyłka 2: uznanie mnożnika za rok lub kurs

FW20U2420 bywa czytane jako „kontrakt na 2020 rok”. Po literze miesiąca stoi rok (24), a dopiero potem mnożnik (20). Takie samo „20” w środku nazwy (W20) oznacza z kolei indeks WIG20.

### Pomyłka 3: pominięcie mnożnika lub liczby kontraktów

Krótka pozycja w 4 kontraktach z 3 150 na 3 098 pkt daje 52 pkt. Błędne wyniki to 52 zł (same punkty), 1 040 zł (bez liczby kontraktów) albo 2 080 zł (mnożnik 10 zł jak w opcji). Poprawnie: $52\cdot20\cdot4=$ **4 160 zł**. Zapisuj zawsze trzy czynniki: punkty, mnożnik, liczba kontraktów.

### Pomyłka 4: uzupełnianie depozytu tylko do poziomu minimalnego

Kupno po 2 900, depozyt 5 800 zł, minimum 4 600 zł, kurs 2 830. Strata 1 400 zł, saldo 4 400 zł. Błędna odpowiedź: dopłata 200 zł (do minimum). Poprawnie: **1 400 zł**, do depozytu **wstępnego**. Minimum tylko uruchamia wezwanie, a nie wyznacza jego kwoty.

### Pomyłka 5: wezwanie, którego jeszcze nie ma

Odwrotna sytuacja: saldo spadło z 6 000 do 5 000 zł przy minimum 4 800 zł, a zdający podaje dopłatę 1 000 zł. Dopóki saldo jest **nie niższe** niż minimum, dopłata wynosi 0 zł.

### Pomyłka 6: traktowanie depozytu jako maksymalnej straty

Kontrakt o wartości 63 000 zł z depozytem 6 000 zł przy spadku indeksu o 10% traci 6 300 zł. Strata przekracza depozyt i trzeba ją pokryć. Ograniczoną stratę ma nabywca opcji.

### Pomyłka 7: zły znak wyniku przy pozycji krótkiej

Sprzedaż po 3 000 i zamknięcie po 3 040 to **strata** 40 pkt. Kto liczy „końcowa minus początkowa”, otrzyma +800 zł zamiast −800 zł. Dla pozycji krótkiej odejmuj odwrotnie: cena sprzedaży minus cena odkupu.

### Pomyłka 8: przypisanie izbie decyzji o zawieszeniu obrotu

KDPW_CCP żąda, a **Zarząd Giełdy** zawiesza. Druga pułapka to zamiana KDPW_CCP (izba rozliczeniowa, depozyty pochodnych) na KDPW (depozyt papierów wartościowych). Przy pochodnych i depozytach zabezpieczających szukaj **KDPW_CCP**.

### Pomyłka 9: szukanie emitenta kontraktu

Zdający przenosi zasady dla akcji: emitent składa wniosek, giełda wprowadza. Kontraktu nikt nie emituje. Standard i wprowadzenie to Zarząd Giełdy, a wniosku **nie ma**.

### Pomyłka 10: przekonanie, że rozliczenie pieniężne jest „zawsze”

Regulamin czyni z niego zasadę z wyjątkiem („chyba że standard stanowi inaczej”). Odpowiedź ze słowem „zawsze” odrzuć, choć wszystkie popularne kontrakty na GPW są dziś rozliczane pieniężnie.

### Pomyłka 11: korekta kontraktu po umorzeniu akcji

Rozumowanie: „akcji jest mniej, więc na kontrakt też przypada mniej”. Umorzenie zmienia liczbę akcji spółki, ale nie dzieli ani nie łączy akcji będących instrumentem bazowym. Liczba akcji na kontrakt zostaje **bez zmian**. Zmienia ją split, prawo poboru i dywidenda nadzwyczajna.

## Do zapamiętania

- WIG20: 20 zł za punkt w kontrakcie, 10 zł za punkt w opcji. mWIG40: 10 zł za punkt w kontrakcie.
- Krok notowania kontraktów na indeksy to 1 punkt.
- Trzeci piątek miesiąca wykonania to dzień wygaśnięcia.
- Kontrakty kwartalne: H marzec, M czerwiec, U wrzesień, Z grudzień.
- Opcje: call A-L, put M-X, kolejno od stycznia do grudnia.
- FW20krr20: miesiąc, rok, mnożnik 20.
- Standard i wprowadzenie: Zarząd Giełdy bez wniosku. Depozyty: KDPW_CCP. Limity członka giełdy: Zarząd Giełdy.
- Zawieszenie z powodu depozytów: Zarząd Giełdy na żądanie KDPW_CCP.
- Wykonanie kontraktu: pieniężne, chyba że standard stanowi inaczej.
- Umorzenie akcji nie zmienia liczby akcji na kontrakt; split i prawo poboru zmieniają.
- Równanie do rynku odbywa się codziennie, a margin call uzupełnia się do depozytu wstępnego.
- Ostateczny kurs WIG20: średnia z ostatniej godziny i zamknięcia bez 5 najwyższych i 5 najniższych wartości.
- Futures: giełda, standard, izba. Forward: umowa dwustronna.
- Notowania ciągłe pochodnych zaczynają się o 8.45.
