---
tytul: "Ocena efektywności inwestycji: NPV, IRR, MIRR, PI i okres zwrotu"
dzial: "Matematyka finansowa"
temat: "Ocena inwestycji"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Ocena efektywności inwestycji: NPV, IRR, MIRR, PI i okres zwrotu

## O co pyta inwestor

Firma chce kupić maszynę za 100 000 zł. Przez trzy lata maszyna przyniesie wpływy. Czy warto? Samo dodanie wpływów nie wystarczy, bo złotówka za trzy lata jest warta mniej niż dzisiejsza, a pieniądze można było ulokować gdzie indziej z podobnym ryzykiem. Każda metoda z tej lekcji odpowiada na to samo pytanie, ale w innej jednostce:

| Metoda | Odpowiada na pytanie | Jednostka | Inne nazwy |
|---|---|---|---|
| NPV | o ile wzrośnie wartość firmy | złote | kryterium **bezwzględne**, **różnicowe** |
| PI | ile wartości daje złotówka nakładu | liczba, np. 1,25 | kryterium **względne**, **ilorazowe**; indeks zyskowności lub rentowności |
| IRR | jaką stopę daje projekt | % | wewnętrzna stopa zwrotu |
| MIRR | jaką stopę daje przy realnej reinwestycji | % | zmodyfikowana wewnętrzna stopa zwrotu |
| Okres zwrotu | kiedy odzyskam nakład | lata | payback |

Maklerowi przydaje się to przy ocenie planów spółki, w prospektach i przy wycenie akcji metodą DCF, która jest rozbudowanym NPV.

**Rodzaje projektów.** Niezależne: przyjęcie jednego nie wpływa na drugi. **Wzajemnie wykluczające się**: można wybrać tylko jeden, np. dwa warianty tej samej hali. **Konwencjonalny** projekt ma najpierw wydatki, potem wpływy, więc znak przepływów zmienia się raz. **Niekonwencjonalny** zmienia znak więcej razy, np. kopalnia, którą na końcu trzeba zrekultywować.

## Wartość bieżąca netto (NPV)

NPV to suma wszystkich przepływów projektu sprowadzonych do dziś. Nakład początkowy $CF_0$ jest zwykle ujemny.

$$NPV = \sum_{t=0}^{n}\frac{CF_t}{(1+k)^t}$$

$k$ to koszt kapitału, czyli stopa wymagana. Interpretacja: NPV pokazuje, o ile złotych projekt zwiększa majątek właścicieli. Przyjmujemy projekt, gdy $NPV>0$. Przy projektach wykluczających się wybieramy ten z najwyższym NPV.

**Skąd wziąć $k$?** To stopa zwrotu, którą można uzyskać na rynku z inwestycji o **podobnym ryzyku** (alternatywna stopa zwrotu). NPV porównuje więc projekt rzeczowy z inwestycją na rynku finansowym o tej samej wartości, horyzoncie i ryzyku.

| Wynik | Co oznacza | Stopa projektu wobec $k$ |
|---|---|---|
| $NPV>0$ | wpływy pokrywają nakład, koszt kapitału i zostaje nadwyżka równa NPV | wyższa |
| $NPV=0$ | projekt zarabia dokładnie koszt kapitału, wartość firmy się nie zmienia | równa |
| $NPV<0$ | lepiej zainwestować na rynku finansowym | niższa |

Dodatnie NPV nie jest „zyskiem ponad nakład”. To zysk ponad nakład **i ponad wymaganą stopę zwrotu**.

**Wpływ stopy.** Gdy koszt kapitału rośnie, NPV projektu konwencjonalnego maleje, a projekt staje się mniej opłacalny. Gdy spada, NPV rośnie. Zależność pokazuje **profil NPV**, opisany w następnej lekcji.

NPV zakłada, że wpływy w trakcie projektu reinwestuje się po koszcie kapitału $k$. Uważa się to za założenie realne i zalicza do zalet metody.

## Wewnętrzna stopa zwrotu (IRR)

IRR to stopa, przy której NPV równa się zero:

$$\sum_{t=0}^{n}\frac{CF_t}{(1+IRR)^t}=0$$

Projekt konwencjonalny (najpierw wydatek, potem wpływy) przyjmujemy, gdy $IRR>k$. Bez arkusza szukamy IRR przez interpolację między stopą $k_1$ z dodatnim NPV a $k_2$ z ujemnym:

$$IRR \approx k_1 + \frac{NPV_1}{NPV_1-NPV_2}\,(k_2-k_1)$$

Do **obliczenia** IRR nie trzeba znać kosztu kapitału, bo wynika ona z samych przepływów. Koszt kapitału jest potrzebny dopiero do **decyzji**.

Ograniczenia IRR:

- zakłada reinwestowanie wpływów po stopie IRR, co przy wysokich wartościach jest nierealne,
- gdy przepływy zmieniają znak więcej niż raz, może być kilka IRR (teoretycznie do tylu, ile jest zmian znaku) albo żadnej,
- przy projektach wykluczających się może wskazać inny projekt niż NPV. Wtedy decyduje NPV.

**Przykład 1. Dwie wartości IRR.** Przepływy: −1 000, +2 300, −1 320 zł.

1. Przy 10%: $-1\,000+2\,300/1{,}1-1\,320/1{,}21 = 0$.
2. Przy 20%: $-1\,000+2\,300/1{,}2-1\,320/1{,}44 = 0$.
3. Projekt ma dwie IRR: **10% i 20%**. Znak zmienia się dwa razy. Dla kosztu kapitału 15% NPV wynosi 1,89 zł, a przy 5% jest ujemne: −6,80 zł. Reguła „IRR większa od $k$” zawodzi, a NPV działa nadal.

## Zmodyfikowana IRR (MIRR)

MIRR zakłada reinwestycję po koszcie kapitału $k$. Wpływy przenosimy na koniec projektu, wydatki sprowadzamy do dziś:

$$MIRR = \sqrt[n]{\frac{\sum CIF_t\,(1+k)^{n-t}}{\sum COF_t/(1+k)^{t}}}-1$$

Licznik to **wartość końcowa** wpływów, w skrócie TV (terminal value). Definicja słowna: MIRR to stopa, przy której zdyskontowana wartość końcowa równa się sumie **zdyskontowanych** wydatków. Wydatki dyskontuje się kosztem kapitału, dlatego zdanie o wydatkach „niezdyskontowanych” jest fałszywe.

Dla $IRR>k$ zachodzi $k<MIRR<IRR$. MIRR daje zawsze jeden wynik.

| Cecha | IRR | MIRR | NPV |
|---|---|---|---|
| Stopa reinwestycji | IRR | koszt kapitału | koszt kapitału |
| Potrzebny $k$ do obliczenia | nie | tak | tak |
| Kilka wyników przy zmianach znaku | możliwe | nie | nie |

## Indeks rentowności (PI)

$$PI = \frac{PV(\text{wpływów})}{PV(\text{nakładów})} = 1+\frac{NPV}{PV(\text{nakładów})}$$

Przyjmujemy projekt, gdy $PI>1$. PI przydaje się przy ograniczonym budżecie, bo pokazuje wartość na złotówkę nakładu. Według literatury używanej przez KNF stosuje się go zwłaszcza przy **racjonowaniu kapitału** oraz w organizacjach **non profit**.

PI równy 1,25 czytaj tak: każda złotówka nakładu przynosi 1,25 zł wartości bieżącej wpływów, czyli złotówka wraca, a 25 groszy to NPV.

KNF najczęściej podaje dwie z trzech wielkości ($I$ to suma wartości bieżących ujemnych przepływów):

| Szukane | Wzór | Dane |
|---|---|---|
| PI | $1+\frac{NPV}{I}$ | nakłady i NPV |
| NPV | $I\cdot(PI-1)$ | nakłady i PI |
| nakłady | $\frac{NPV}{PI-1}$ | NPV i PI |

W każdym wierszu pojawia się **jedynka**. To ona odróżnia dobrą odpowiedź od złej.

**Przykład 2. Trzy kierunki na jednym projekcie.** Nakłady 40 000 zł, NPV 13 600 zł.

1. PI: $1+13\,600/40\,000 =$ **1,34**.
2. NPV z PI: $40\,000\cdot(1{,}34-1) = 40\,000\cdot0{,}34 =$ **13 600 zł**.
3. Nakłady z NPV i PI: $13\,600/0{,}34 =$ **40 000 zł**.
4. Wartość bieżąca wpływów: $40\,000\cdot1{,}34 = 53\,600$ zł. Ta liczba lubi stać w odpowiedziach jako pułapka.

**Co, gdy PI = 1 (NPV = 0)?** Projekt nie zmienia wartości firmy. W podręcznikach decyzja jest wtedy obojętna i przesądzają inne czynniki. Klucze KNF nie są tu jednolite: w jednym pytaniu za poprawne uznano odrzucenie „ze względu na brak przyrostu wartości”, w innym zdanie, że przy $PI=1$ projekt się akceptuje, uznano za prawdziwe, a w jeszcze innym prawdziwe było, że decydują inne czynniki. Praktyczna rada: szukaj odpowiedzi **ewidentnie** błędnej, np. „przyjmujemy, gdy $PI<1$” albo „spadek wartości przy $PI=1$”.

## Okres zwrotu

Prosty okres zwrotu to czas, po którym suma wpływów pokryje nakład. Nie uwzględnia wartości pieniądza w czasie ani przepływów po tym momencie. Zdyskontowany okres zwrotu usuwa pierwszą wadę, ale nie drugą.

Zaletą jest prostota i zwrócenie uwagi na płynność: krótki okres zwrotu oznacza szybkie odzyskanie pieniędzy.

**Przykład 3. Dlaczego okres zwrotu myli.** Nakład 100. Projekt A: wpływy 50, 50, 0. Projekt B: 30, 40, 100.

1. Okres zwrotu: A **2 lata**, B $2+30/100 =$ **2,3 roku**.
2. NPV przy 10%: A −13,22, B 35,46.
3. Szybszy projekt przynosi stratę, wolniejszy zysk. Okres zwrotu nie zobaczył wpływu 100 w trzecim roku.

## Jak liczyć NPV na prostym kalkulatorze

Zamiast liczyć osobno każdą potęgę, idź **od końca**. Dla wpływów 40 000, 50 000 i 45 000 zł przy 10%:

1. $45\,000/1{,}1 = 40\,909{,}09$, dodaj 50 000: 90 909,09.
2. Podziel przez 1,1: 82 644,63, dodaj 40 000: 122 644,63.
3. Podziel przez 1,1: **111 495,12**.
4. Odejmij nakład 100 000: **11 495,12 zł**.

Nie trzeba nic zapisywać ani używać pamięci, a kolejność działań zgadza się ze wzorem. Gdy wpływy są **równe**, prościej użyć czynnika renty PV.

## Zadania z rozwiązaniem

Projekt: nakład 100 000 zł, wpływy 40 000, 50 000 i 45 000 zł w kolejnych latach, koszt kapitału 10%.

**Zadanie 1. NPV i PI.**

1. Zdyskontowane wpływy: 36 363,64, 41 322,31 i 33 809,17 zł.
2. Suma: 111 495,12 zł.
3. **NPV = 11 495,12 zł**, a **PI = 1,1150**. Projekt przyjmujemy.

**Zadanie 2. IRR przez interpolację.**

1. NPV przy 15%: 2 178,02 zł.
2. NPV przy 17%: −1 189,61 zł.
3. Interpolacja: $15\% + \frac{2\,178{,}02}{3\,367{,}64}\cdot2\% =$ **16,29%**. Dokładnie: 16,28%.

**Zadanie 3. MIRR.**

1. Wpływy na koniec 3. roku: $40\,000\cdot1{,}21+50\,000\cdot1{,}1+45\,000 = 148\,400$ zł.
2. $MIRR = \sqrt[3]{1{,}484}-1 =$ **14,06%**. Wynik leży między 10% a IRR.

**Zadanie 4. Okres zwrotu.**

1. Po 2 latach mamy 90 000 zł, brakuje 10 000 zł.
2. $2+10\,000/45\,000 =$ **2,22 roku**.
3. Zdyskontowany: po 2 latach 77 685,95 zł, więc $2+\frac{22\,314{,}05}{33\,809{,}17} =$ **2,66 roku**.

**Zadanie 5. Równe wpływy.** Nakład 250 000 zł, przez 5 lat po 70 000 zł, $k=12\%$.

1. Czynnik renty: $3{,}6048$.
2. Wpływy: $70\,000\cdot3{,}6048 = 252\,334{,}33$ zł.
3. NPV: **2 334,33 zł**. Projekt się opłaca, ale z niewielkim zapasem.

**Zadanie 6. Nakład w dwóch ratach i MIRR.** Wydatki: 60 000 zł dziś i 33 000 zł za rok. Wpływy: 50 000 zł za 2 lata i 70 000 zł za 3 lata. $k=10\%$.

1. Wydatki dziś: $60\,000+33\,000/1{,}1 = 90\,000$ zł.
2. Wartość końcowa wpływów: $50\,000\cdot1{,}1+70\,000 = 125\,000$ zł.
3. $MIRR=\sqrt[3]{125\,000/90\,000}-1 =$ **11,57%**.
4. PI: wpływy dziś $125\,000/1{,}331 = 93\,914{,}35$ zł, więc $PI = 93\,914{,}35/90\,000 =$ **1,04**.

**Zadanie 7. NPV z indeksu.** Suma wartości bieżących ujemnych przepływów 31 200 zł, PI 1,65. NPV?

$31\,200\cdot0{,}65 =$ **20 280 zł**. Mnożenie przez 1,65 dałoby 51 480 zł, czyli wartość wpływów.

**Zadanie 8. Nakład z indeksu.** NPV 5 940 zł, PI 1,27. Suma wartości bieżących nakładów?

$5\,940/0{,}27 =$ **22 000 zł**. Sprawdzenie: $22\,000\cdot1{,}27-22\,000 = 5\,940$ zł.

## Jak pyta o to KNF

- **Obliczenia z PI**: jedno działanie na trzech liczbach. „Suma wartości bieżących wszystkich ujemnych przepływów” to po prostu nakłady, więc nie szukaj ukrytego dyskontowania.
- **Teoria**: zwykle cztery zdania i szukasz **nieprawdziwego**. Fałsz polega przeważnie na odwróceniu kierunku: „stopa spada, więc NPV spada”, „dodatnie NPV to stopa niższa niż koszt kapitału”.
- **Słowa „zawsze” i „wyłącznie”** traktuj podejrzliwie. „Projekt o wyższej IRR ma zawsze wyższe NPV” jest fałszywe.
- **Zdania długie i techniczne** bywają prawdziwe, np. opis porównania projektu z inwestycją finansową o tym samym ryzyku i horyzoncie. Długość zdania nie świadczy o fałszu.
- Zapamiętaj nazwy: NPV różnicowe i bezwzględne, PI ilorazowe i względne. KNF pytała o ich zamianę.

## Typowe błędy

### Pomyłka 1: PI bez jedynki

Nakłady 40 000 zł, NPV 13 600 zł. Ktoś dzieli $13\,600/40\,000$ i zaznacza **0,34**. To tylko nadwyżka na złotówkę. Kontrola: skoro NPV jest dodatnie, PI **musi** być większe od 1. Poprawnie 1,34.

### Pomyłka 2: NPV policzone jako nakłady razy PI

$40\,000\cdot1{,}34 = 53\,600$ zł to wartość bieżąca **wpływów**. NPV to nadwyżka: 13 600 zł. Dla PI poniżej 2 NPV jest zawsze mniejsze od nakładów.

### Pomyłka 3: nakłady jako NPV podzielone przez PI

$13\,600/1{,}34 = 10\,149{,}25$ zł. Skoro NPV to 34% nakładów, nakłady muszą być około trzy razy większe od NPV, a nie mniejsze. Poprawnie $13\,600/0{,}34 = 40\,000$ zł.

### Pomyłka 4: dzielenie nakładów przez PI

$40\,000/1{,}34 = 29\,850{,}75$ zł nie ma żadnej interpretacji, a w odpowiedziach KNF się pojawia. Gdy nie pamiętasz wzoru, zapisz $PI = (I+NPV)/I$ i przekształć.

### Pomyłka 5: dyskontowanie nakładu z chwili zero

Nakład 100 000 zł ponosisz dziś, więc już jest w dzisiejszych złotych. Podzielenie go przez 1,1 zmniejsza koszt do 90 909,09 zł i zawyża NPV z zadania 1 z 11 495,12 do 20 586,03 zł.

### Pomyłka 6: podanie sumy wpływów zamiast NPV

W zadaniu 1 kwota 111 495,12 zł to jeszcze nie NPV. Słowo „netto” oznacza odjęcie nakładu.

### Pomyłka 7: wybór projektu o wyższej IRR

Projekt mały: nakład 100, wpływ 130 po roku. Duży: nakład 1 000, wpływ 1 200. IRR to 30% i 20%, a NPV przy 10% to 18,18 i 90,91. Jeżeli można wybrać tylko jeden, lepszy jest **duży**. Firma wydaje złotówki, a nie procenty.

### Pomyłka 8: odwrócony wpływ stopy dyskontowej

„Stopa spadła, więc NPV spadło”. Niższa stopa słabiej dyskontuje wpływy, więc NPV **rośnie**. Przy 10% NPV projektu z zadania 1 wynosi 11 495,12 zł, a przy 5% 22 319,40 zł. IRR się przy tym nie zmienia.

### Pomyłka 9: „do IRR trzeba znać koszt kapitału”

Koszt kapitału nie występuje we wzorze. Jest potrzebny do porównania na końcu. Przy MIRR jest inaczej: tam $k$ wchodzi do obliczeń.

### Pomyłka 10: reinwestycja przypisana do złej metody

IRR zakłada reinwestycję po **IRR**, NPV i MIRR po **koszcie kapitału**. Zdanie „zaletą NPV jest realne założenie o stopie reinwestycji” jest w kluczu prawdziwe.

### Pomyłka 11: zdyskontowany okres zwrotu jako pełna metoda

Dyskontowanie naprawia tylko pierwszą wadę. Wpływy po odzyskaniu nakładu nadal są pomijane, więc projekt z ogromnym wpływem na końcu wygląda źle.

## Do zapamiętania

- $NPV>0$, $IRR>k$ i $PI>1$ to ten sam sygnał dla pojedynczego projektu konwencjonalnego.
- NPV: złote, kryterium bezwzględne i różnicowe. PI: kryterium względne i ilorazowe.
- $PI = 1+NPV/I$, $NPV=I(PI-1)$, $I=NPV/(PI-1)$.
- Wartość wpływów to $I\cdot PI$. To nie jest NPV.
- Koszt kapitału w górę: NPV w dół, IRR bez zmian.
- Dodatnie NPV: projekt zarabia więcej niż koszt kapitału.
- IRR zakłada reinwestycję po IRR, a NPV i MIRR po koszcie kapitału.
- Do obliczenia IRR nie jest potrzebny koszt kapitału.
- Kilka zmian znaku: kilka IRR albo żadna.
- MIRR: zdyskontowana wartość końcowa równa się **zdyskontowanym** wydatkom.
- Przy konflikcie kryteriów rozstrzyga NPV.
- PI: racjonowanie kapitału i organizacje non profit.
- Prosty okres zwrotu pomija wartość pieniądza w czasie i późniejsze przepływy, a zdyskontowany tylko te drugie.
