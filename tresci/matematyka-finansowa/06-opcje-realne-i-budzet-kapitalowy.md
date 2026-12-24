---
tytul: "Projekty inwestycyjne w praktyce: konflikt rankingów, budżet kapitałowy i opcje realne"
dzial: "Matematyka finansowa"
temat: "Ocena inwestycji"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Projekty inwestycyjne w praktyce: konflikt rankingów, budżet kapitałowy i opcje realne

Ta lekcja zakłada znajomość NPV, IRR, MIRR i PI z poprzedniej. Zagadnienia z tej strony wracają na egzaminie w pytaniach teoretycznych: zwykle dostajesz cztery zdania i wskazujesz fałszywe. Dlatego przy każdym pojęciu ważny jest **kierunek**: co rośnie, co maleje, co jest prawem, a co obowiązkiem.

## Profil NPV

Profil NPV to wykres pokazujący NPV projektu przy różnych kosztach kapitału. Dla projektu konwencjonalnego linia opada. Oś poziomą przecina w punkcie IRR.

- Służy do sprawdzenia **wrażliwości** NPV na zmianę stopy dyskontowej.
- Im **bardziej stromy** profil, tym mocniej NPV reaguje na zmianę stopy. Strome profile mają projekty, w których wpływy przychodzą późno.
- Punkt przecięcia dwóch profili to stopa, przy której oba projekty mają równe NPV. Znajdziesz ją, licząc IRR z **różnicy przepływów** obu projektów.
- Jest szczególnie przydatny przy projektach o **niekonwencjonalnych** przepływach (widać kilka przecięć z osią, czyli kilka IRR) oraz przy projektach **wzajemnie wykluczających się** (widać, który jest lepszy przy danej stopie).

**Przykład 1. Dwa profile.** Oba projekty wymagają 1 000 zł. S (szybki) daje 700 i 500 zł, L (późny) 100 i 1 170 zł.

| Stopa | NPV projektu S | NPV projektu L | Lepszy |
|---|---|---|---|
| 0% | 200,00 | 270,00 | L |
| 4% | 135,36 | 177,88 | L |
| 8% | 76,82 | 95,68 | L |
| 12% | 23,60 | 22,00 | S |

1. NPV projektu L spada szybciej: jego profil jest bardziej stromy, bo pieniądze przychodzą w drugim roku.
2. Różnica przepływów S − L to 0, +600, −670. Zeruje się przy $670/600-1 =$ **11,67%**. To stopa przecięcia.
3. IRR: S 13,90%, L 13,28%. Przy koszcie kapitału 12% IRR i NPV zgodnie wskazują S. Przy 8%, czyli poniżej stopy przecięcia, IRR nadal wskazuje S, a NPV wskazuje L. To jest konflikt i wygrywa **L**.

Nie myl profilu NPV z innymi wykresami. **Linia SML** pokazuje oczekiwaną stopę zwrotu w zależności od bety, **linia CML** oczekiwaną stopę portfeli efektywnych w zależności od odchylenia standardowego, a **krzywa IOS** projekty ułożone według IRR.

## Kiedy NPV i IRR wskazują inny projekt

Przy projektach niezależnych oba kryteria dają tę samą decyzję. Przy **wykluczających się** może powstać konflikt wyboru (ang. conflicting ranking). Są dwie przyczyny:

1. **Skala** (scale problem): projekty mają różne nakłady. Mały projekt może mieć wysoką IRR, ale zarabia mało złotych.
2. **Rozłożenie w czasie** (timing problem): jeden projekt daje wpływy szybko, drugi późno.

Konflikt pojawia się tylko wtedy, gdy koszt kapitału jest **niższy** od stopy przecięcia profili. Wybieramy projekt o wyższym NPV.

Źródłem konfliktu jest założenie o reinwestycji. IRR zakłada, że wczesne wpływy zarabiają tyle, ile sam projekt, więc faworyzuje projekty szybkie. NPV zakłada reinwestycję po koszcie kapitału, co jest bardziej realne.

PI też jest miarą względną, tak jak IRR. Przy różnych nakładach może wskazać inny projekt niż NPV. Gdy $PI=1$, to $NPV=0$ i projekt nie zmienia wartości firmy.

## Projekty o różnej długości

Nie wolno wprost porównać NPV projektu trzyletniego z sześcioletnim. Po trzech latach pieniądze z krótszego można zainwestować ponownie. Są dwa sposoby:

- **Łańcuch odtworzeń** (łańcuch wymiany, replacement chain): powtarzamy projekty aż do wspólnego okresu (krótszy dwa razy) i porównujemy łączne NPV.
- **Równoważna renta roczna (EAA)**: zamieniamy NPV każdego projektu na stałą kwotę roczną.

$$EAA = NPV\cdot\frac{k}{1-(1+k)^{-n}}$$

Obie metody zakładają, że projekt rzeczywiście da się powtórzyć na tych samych warunkach.

## Optymalny budżet kapitałowy

Firma ma zwykle wiele projektów i coraz droższy kapitał. **Optymalny budżet kapitałowy** to ilość kapitału potrzebna do sfinansowania wszystkich efektywnych projektów. Zapewnia najwyższy możliwy w danych warunkach przyrost wartości firmy.

- **Krzywa (harmonogram) możliwości inwestycyjnych IOS** (Investment Opportunity Schedule): projekty ułożone od **najwyższej** IRR do najniższej. Linia **opada**.
- **Krańcowy koszt kapitału MCC** (Marginal Cost of Capital): koszt kolejnej pozyskanej złotówki. Linia **rośnie**, bo po wyczerpaniu zysku zatrzymanego trzeba emitować droższe akcje.
- **Przecięcie IOS z wykresem kosztu kapitału** wyznacza optymalny budżet. Realizujemy projekty, których IRR leży nad kosztem kapitału.

W pytaniach KNF to samo przecięcie opisuje się też tak: punkt przecięcia IOS i wykresu kosztu kapitału (WACC) **określa krańcowy koszt kapitału MCC** spółki, czyli koszt kapitału, którym finansuje się ostatni opłacalny projekt. Obie wersje opisują ten sam punkt: jego współrzędna pozioma to budżet, a pionowa to koszt.

**Przykład 2. Wyznaczenie budżetu.** Projekty: P (IRR 18%, nakład 200), Q (14%, 300), R (11%, 250), T (9%, 150), w tys. zł. Koszt kapitału: 8% dla pierwszych 400 tys. zł, 10% powyżej 400 i 12% powyżej 800.

1. Kolejność IOS: P, Q, R, T.
2. P i Q wymagają razem 500 tys. zł. Ostatnie 100 tys. kosztuje 10%, a Q daje 14%, więc Q przyjmujemy.
3. R podnosi sumę do 750 tys. zł. Koszt nadal 10%, a IRR 11%, więc R przyjmujemy.
4. T (9%) jest poniżej kosztu, więc go odrzucamy.
5. Budżet wynosi **750 tys. zł**, a krańcowy koszt kapitału **10%**.

## Racjonowanie kapitału

**Racjonowanie kapitału** to sytuacja, w której firma nie może zrealizować wszystkich opłacalnych projektów:

- **miękkie** (soft rationing): ograniczenie **wewnętrzne**, np. limit ustalony przez zarząd, który nie chce się dalej zadłużać,
- **twarde** (hard rationing): ograniczenie **zewnętrzne**, np. banki nie chcą pożyczyć więcej, a na rynku nie ma chętnych na akcje.

Wybieramy wtedy zestaw o najwyższym łącznym NPV mieszczący się w limicie. Pomaga ranking według PI.

**Przykład 3. Limit 500 tys. zł.** Projekty: A (nakład 500, NPV 100), B (300, NPV 75), C (200, NPV 44).

1. PI: A $1+100/500 = 1{,}20$, B $1+75/300 = 1{,}25$, C $1+44/200 = 1{,}22$.
2. Ranking PI: B, C, A. B i C mieszczą się w limicie i dają razem **119 tys. zł**.
3. A ma najwyższe pojedyncze NPV, ale zajmuje cały budżet i daje tylko 100.

## Jak uwzględnić ryzyko projektu

| Metoda | Na czym polega |
|---|---|
| Analiza wrażliwości | zmieniamy **jedną** zmienną i patrzymy na NPV |
| Analiza scenariuszy | zmieniamy kilka zmiennych naraz, np. wariant zły, bazowy i dobry |
| Symulacja Monte Carlo | losujemy wiele kombinacji i otrzymujemy rozkład NPV |
| Drzewo decyzyjne | rozpisujemy kolejne decyzje i zdarzenia z prawdopodobieństwami; dla projektów **sekwencyjnych**, gdzie następna decyzja zależy od wcześniejszych wyników |
| Stopa z premią za ryzyko | ryzyko zwiększa stopę dyskontową |
| Równoważnik pewności | ryzyko **zmniejsza przepływy**, a dyskontujemy stopą wolną od ryzyka |
| Metoda czystej gry (pure play) | betę projektu bierze się od spółek działających **tylko** w branży projektu |
| Metoda bety księgowej | betę szacuje się z **danych księgowych** firmy, np. rentowności aktywów wobec średniej rynkowej |

Dwie ostatnie metody służą do ustalenia stopy dyskontowej, gdy projektu nie da się wycenić na giełdzie. W pytaniach pojawiają się głównie jako błędne odpowiedzi obok równoważnika pewności i drzewa.

**Przykład 4. Równoważnik pewności.** Oczekiwany wpływ za rok 120 000 zł jest niepewny. Firma uznaje go za równie dobry jak pewne 108 000 zł. Stopa wolna od ryzyka 5%.

1. Współczynnik pewności: $108\,000/120\,000 = 0{,}90$.
2. Wartość dziś: $108\,000/1{,}05 =$ **102 857,14 zł**.
3. Ten sam wynik dałoby dyskontowanie 120 000 zł stopą z premią: $120\,000/102\,857{,}14-1 = 16{,}67\%$. Metody uwzględniają ryzyko w innym miejscu ułamka: w liczniku albo w mianowniku. Zrobienie obu naraz policzyłoby ryzyko podwójnie.

## Opcje realne (rzeczywiste)

Klasyczne NPV zakłada, że raz podjętej decyzji nikt nie zmieni. W praktyce menedżer może poczekać, rozbudować zakład albo go zamknąć. **Opcja realna to prawo, a nie obowiązek, do zmiany decyzji** w projekcie, gdy pojawią się nowe informacje. Działa więc jak opcja finansowa.

$$\text{wartość projektu z elastycznością} = NPV + \text{wartość opcji realnych}-\text{koszt ich utrzymania}$$

**Klasyczne metody a opcje realne.** Klasyczne metody (NPV, IRR, PI) przyjmują jedną ustaloną prognozę przepływów na określony czas i traktują nakłady jako nieodwracalne. Pomijają wartość elastyczności, czyli korzyść z „aktywnego zarządzania projektem”. Nie uwzględniają reagowania na nowe informacje.

| Opcja realna | Odpowiednik finansowy |
|---|---|
| odroczenia (opóźnienia, option to delay) | amerykański **call** |
| rozszerzenia skali (expand) | **call** |
| zmniejszenia skali (contract) | **put** |
| porzucenia (sprzedaj majątek projektu) | **put** |
| czasowego zamknięcia i ponownego uruchomienia (shut down and restart) | portfel: **put i call**, w pytaniach KNF nazywany też straddle |
| sekwencyjna, etapowa (time to build) | opcja na opcję, czyli **złożona** (compound) |

Zasada zapamiętywania: gdy **wydajesz** pieniądze, żeby coś dostać, to call (kupujesz). Gdy **oddajesz** coś i odzyskujesz pieniądze lub unikasz strat, to put (sprzedajesz). Zatrzymanie produkcji to put, ponowne uruchomienie to call.

Przy opcji odroczenia:

| Element opcji | W projekcie |
|---|---|
| cena instrumentu bazowego | wartość bieżąca **wpływów** z projektu (nie NPV) |
| cena wykonania | nakład inwestycyjny |
| czas do wygaśnięcia | jak długo można czekać, np. okres wyłącznych praw lub patentu |
| zmienność | niepewność wpływów |
| dywidenda | wpływy utracone przez czekanie |

Co warto wiedzieć:

- Najczęściej są to opcje **amerykańskie**, bo decyzję można podjąć w dowolnej chwili.
- Wykonuje się je tylko wtedy, gdy jest to korzystne dla **posiadacza**, nie dla wystawcy.
- Większa niepewność **podnosi** wartość opcji realnej, a mniejsza ją obniża.
- Funkcja wypłaty jest **asymetryczna**: strata jest ograniczona, zysk może być bardzo wysoki.
- Koszt utrzymania opcji (licencja, umowa przedwstępna kupna działki) **odejmuje się** od jej wartości.
- Trudniej je wycenić niż opcje finansowe.
- Projekt z ujemnym lub bliskim zera NPV może być opłacalny, jeśli zawiera wartościową opcję. Właśnie dla takich projektów analiza opcji realnych jest najważniejsza.

**Dwie grupy opcji.** Opcje **wbudowane** wynikają z samej specyfiki branży, firmy lub projektu, np. kopalnię można czasowo zamknąć. Opcje **kreowane** przez projekt nie istniałyby bez niego, np. pierwszy sklep w nowym kraju daje możliwość otwarcia sieci.

**Etapy wyceny.** Najpierw liczy się NPV bez elastyczności. Potem buduje się **drzewo zdarzeń**, czyli model „pasywnego” projektu: co może się stać z jego wartością, gdy nikt nic nie robi. Następnie dokłada się decyzje menedżera i powstaje **drzewo decyzyjne**. Na końcu wycenia się opcję. Nie myl pierwszego drzewa (zdarzenia, pasywnie) z drugim (decyzje, aktywnie).

## Opcje realne a finansowe

| Cecha | Opcja finansowa | Opcja realna |
|---|---|---|
| Instrument bazowy | notowany (akcja, indeks) | projekt, zwykle nienotowany |
| Cena rynkowa i zmienność | dostępne z rynku | trzeba oszacować |
| Ryzyko | rynkowe | rynkowe **i specyficzne** projektu |
| Horyzont | zwykle krótki | zwykle długi |
| Typ | europejskie i amerykańskie | przeważnie amerykańskie |
| Termin i cena wykonania | ustalone | mogą się zmieniać |
| Opcje złożone | rzadsze | częste |
| Obrót | giełdowy lub OTC | brak obrotu |
| Trudność wyceny | mniejsza | większa |

## Zadania z rozwiązaniem

**Zadanie 1. PI i NPV.** PI projektu wynosi 1,25, a NPV 50 000 zł. Ile wynosi nakład i wartość bieżąca wpływów?

1. $NPV=(PI-1)\cdot\text{nakład}$, więc nakład to $50\,000/0{,}25=$ **200 000 zł**.
2. Wartość wpływów: **250 000 zł**.

**Zadanie 2. Konflikt rankingów.** Projekt A: nakład 100, wpływ po roku 130. Projekt B: nakład 200, wpływ po roku 250 (tys. zł). Koszt kapitału 10%.

1. IRR: A 30%, B 25%.
2. NPV: A 18,18, B 27,27 tys. zł.
3. Wybieramy **B**, mimo niższej IRR.
4. Stopa przecięcia: różnica przepływów to $-100$ i $+120$, więc **20%**. Koszt kapitału jest niższy, stąd konflikt.

**Zadanie 3. Różna długość.** $k=10\%$. Projekt X: 2 lata, NPV 20 000 zł. Projekt Y: 4 lata, NPV 32 000 zł.

1. Łańcuch: X powtórzony da $20\,000+20\,000/1{,}1^2=$ 36 528,93 zł.
2. To więcej niż 32 000 zł, więc wybieramy **X**.
3. Sprawdzenie rentą: X 11 523,81 zł rocznie, Y 10 095,07 zł rocznie.

**Zadanie 4. Drzewo decyzyjne i opcja porzucenia.** Nakład 100. Po roku z równym prawdopodobieństwem projekt jest wart 160 albo 50. W złym wariancie majątek można sprzedać za 80. Stopa 10%.

1. Bez opcji: $(0{,}5\cdot160+0{,}5\cdot50)/1{,}1-100=$ −4,55.
2. Z opcją: $(0{,}5\cdot160+0{,}5\cdot80)/1{,}1-100=$ 9,09.
3. Wartość opcji (dla uproszczenia przy tej samej stopie): **13,64**. Projekt z odrzuconego staje się opłacalny.

**Zadanie 5. Opcja odroczenia.** Nakład 100. Projekt po roku okaże się wart 150 albo 70, po połowie. Można zainwestować dziś albo poczekać rok i wtedy zdecydować (nakład nadal 100). Stopa 10%.

1. Dziś: $(0{,}5\cdot150+0{,}5\cdot70)/1{,}1-100 = $ **0**. Według NPV projekt jest obojętny.
2. Za rok: w dobrym wariancie zysk 50, w złym nie inwestujesz, czyli 0. Dziś warte $0{,}5\cdot50/1{,}1 =$ **22,73**.
3. Gdy niepewność rośnie do 180 albo 40 (ta sama średnia), czekanie jest warte $0{,}5\cdot80/1{,}1 =$ 36,36. Większa niepewność podniosła wartość opcji.
4. Jeżeli prawo do czekania kosztuje 5 (opłata za rezerwację działki), od wartości opcji **odejmujesz** 5.

**Sytuacja 1. Nazwij opcję.** Firma farmaceutyczna ma patent na 10 lat i może rozpocząć produkcję w dowolnym momencie. To opcja **odroczenia**, amerykański call: cena wykonania to koszt uruchomienia produkcji, a bazą jest wartość bieżąca wpływów ze sprzedaży leku.

**Sytuacja 2. Etapy budowy.** Budowa elektrowni jest podzielona na projekt, fundamenty i montaż, a po każdym etapie można przerwać. Każdy etap daje prawo do następnego, więc jest to opcja **złożona** (sekwencyjna).

## Jak pyta o to KNF

- **Opcje realne**: niemal każde pytanie sprawdza jedną z par: call czy put, amerykańska czy europejska, niepewność podnosi czy obniża, posiadacz czy wystawca, koszt odjąć czy dodać. Przejrzyj zdania pod tym kątem.
- **IOS i MCC**: fałszywe zdanie odwraca kierunek linii. Uważaj na zdania wewnętrznie sprzeczne, np. „krzywa maleje, bo kapitał jest coraz droższy”.
- **Nazwy metod ryzyka**: w treści jest opis, w odpowiedziach nazwy. „Niższe, ale wolne od ryzyka przepływy” to równoważnik pewności, „kolejne decyzje zależne od wyników” to drzewo decyzyjne.
- **Zdanie z dwoma szczegółami** może mieć błąd tylko w jednym. Opis opcji odroczenia może podawać poprawną cenę wykonania i termin, a błędnie nazwać ją opcją put albo wskazać NPV jako instrument bazowy.

## Typowe błędy

### Pomyłka 1: odroczenie jako opcja sprzedaży

„Odkładam inwestycję, czyli z czegoś rezygnuję, więc put”. Odroczenie to prawo do **wydania** nakładu później i otrzymania projektu, a więc prawo zakupu: **call**. Rezygnacja jest tylko niewykonaniem tej opcji.

### Pomyłka 2: zamiana rozszerzenia i zmniejszenia skali

Rozbudowa fabryki wymaga pieniędzy i daje większy projekt: **call**. Sprzedaż połowy maszyn daje pieniądze: **put**. Zdanie zamieniające te dwie nazwy pojawiło się na egzaminie.

### Pomyłka 3: NPV jako instrument bazowy

Instrumentem bazowym jest wartość bieżąca **wpływów**, a nakład jest ceną wykonania. NPV to już różnica obu. Przy wpływach 150 i nakładzie 100 cena bazy to 150, a 50 jest odpowiednikiem wartości wewnętrznej.

### Pomyłka 4: „niepewność szkodzi, więc obniża wartość opcji”

Tak jest przy zwykłej stopie dyskontowej, ale nie przy opcji. W zadaniu 5 większy rozrzut podniósł wartość z 22,73 do 36,36, bo złe scenariusze można pominąć, a dobre stają się lepsze.

### Pomyłka 5: dodanie kosztu utrzymania opcji

Opłata za licencję 5 przy opcji wartej 22,73 daje 17,73, a nie 27,73. Za prawo do czekania się **płaci**, więc koszt zmniejsza korzyść.

### Pomyłka 6: „opcje realne są przeważnie europejskie”

Europejską można wykonać tylko w jednym dniu. Zarząd może rozbudować zakład w dowolnym momencie, więc opcja jest **amerykańska**.

### Pomyłka 7: „opcje finansowe trudniej wycenić”

Akcja ma kurs i historyczną zmienność. Projekt nie ma ani jednego, ani drugiego, a do tego dochodzi ryzyko specyficzne. Trudniejsze są opcje **realne**.

### Pomyłka 8: odwrócone kierunki IOS i MCC

IOS zaczyna od najlepszego projektu, więc **opada**. MCC opisuje coraz droższy kapitał, więc **rośnie**. Gdy zapomnisz, przypomnij sobie, że linie muszą się przeciąć: jedna z góry, druga z dołu.

### Pomyłka 9: racjonowanie miękkie i twarde

Pomocna wskazówka: **twardej** ściany nie przesuniesz, bo postawił ją ktoś z zewnątrz (bank, rynek). **Miękki** limit ustaliła sama firma i sama może go zmienić.

### Pomyłka 10: wrażliwość pomylona ze scenariuszami

Zmiana samej ceny sprzedaży o 10% to analiza **wrażliwości**. Równoczesny spadek ceny i wolumenu oraz wzrost kosztów to **scenariusz**.

### Pomyłka 11: stromy profil jako mała wrażliwość

W przykładzie 1 przejście z 4% na 8% zmieniło NPV projektu L o 82,21 zł, a projektu S tylko o 58,54 zł. L ma profil bardziej stromy, więc jest **bardziej** wrażliwy.

### Pomyłka 12: porównanie NPV projektów o różnej długości

W zadaniu 3 „32 000 zł to więcej niż 20 000 zł” prowadzi do wyboru Y. Projekt X można powtórzyć i wtedy daje 36 528,93 zł. Najpierw wyrównaj okresy.

## Do zapamiętania

- Profil NPV: wrażliwość na stopę. Stromy oznacza większą wrażliwość.
- Konflikt NPV i IRR wynika ze skali albo z rozłożenia wpływów w czasie. Decyduje NPV.
- Różne długości: łańcuch odtworzeń albo EAA.
- IOS: od najwyższej IRR, linia opada. MCC rośnie.
- Optymalny budżet: przecięcie IOS i MCC. Koszt w tym punkcie to krańcowy koszt kapitału.
- Racjonowanie miękkie: przyczyny wewnętrzne. Twarde: zewnętrzne.
- Drzewo decyzyjne: projekty sekwencyjne. Równoważnik pewności: mniejsze przepływy, stopa wolna od ryzyka.
- Klasyczne metody pomijają elastyczność.
- Odroczenie i rozszerzenie to call, zmniejszenie skali i porzucenie to put.
- Zatrzymanie i wznowienie produkcji: put i call razem.
- Bazą opcji odroczenia jest wartość bieżąca wpływów, a ceną wykonania nakład.
- Opcje realne są zwykle amerykańskie, długoterminowe i nienotowane, a niepewność zwiększa ich wartość.
- Koszt utrzymania opcji odejmujesz.
- Opcje wbudowane wynikają ze specyfiki projektu, kreowane powstają dzięki niemu.
