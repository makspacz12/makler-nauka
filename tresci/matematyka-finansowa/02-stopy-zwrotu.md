---
tytul: "Stopa zwrotu, inflacja, podatek i dyskonto"
dzial: "Matematyka finansowa"
temat: "Stopy zwrotu i dyskonto"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Stopa zwrotu, inflacja, podatek i dyskonto

## Stopa zwrotu z inwestycji

Stopa zwrotu mówi, ile procent zarobiliśmy w stosunku do tego, co włożyliśmy. Liczy się do niej zmiana ceny oraz wszystko, co otrzymaliśmy po drodze, na przykład dywidenda $D$. Dzielimy zawsze przez kwotę **początkową**, bo to ona pracowała.

$$\text{stopa zwrotu za okres} = \frac{P_1 - P_0 + D}{P_0}$$

Klienta interesuje to bardziej niż sam zysk w złotych. Zysk 500 zł z 5 000 zł to 10%, a ten sam zysk z 50 000 zł to tylko 1%.

**Przykład 1. Dwie części zysku.** Akcję kupiono po 40 zł, wypłacono 1,60 zł dywidendy, sprzedano po 43 zł.

1. Z kursu: $3/40 = 7{,}5\%$.
2. Z dywidendy: $1{,}60/40 = 4\%$.
3. Razem **11,5%**.

## HPR i HPY: czynnik i stopa

W literaturze, z której korzysta KNF, są to dwie różne miary i trzeba je umieć rozróżnić:

- **HPR** (holding period return) to **iloraz** wartości końcowej do początkowej:

$$HPR = \frac{\text{wartość końcowa razem z wypłatami}}{\text{wartość początkowa}}$$

- **HPY** (holding period yield) to ta sama informacja w procentach, czyli stopa:

$$HPY = HPR-1$$

| HPR | HPY | Co się stało |
|---|---|---|
| 1,20 | +20% | zysk |
| 1,00 | 0% | wyjście na zero |
| 0,85 | −15% | strata |
| 0 | −100% | utrata całego kapitału |

Z tej definicji wynikają zdania, które KNF uznaje za prawdziwe: HPR **nie może być mniejszy od zera**, bo wartość zwykłej inwestycji (bez dźwigni) nie spada poniżej zera, a HPR **większy od 1,0** oznacza dodatni zysk. HPY może być ujemne, ale nie niższe niż −100%.

Uwaga: w innych podręcznikach słowem HPR nazywa się samą stopę zwrotu. Gdy w pytaniu pada „HPR większe od 1,0”, chodzi o iloraz. Gdy w zadaniu podano wzór albo wynik w procentach, trzymaj się treści zadania.

**Przeliczenie na rok.** Najpierw wyrażasz wynik w procentach (HPY), a potem sprowadzasz do roku. Dla okresu $n$ lat:

$$HPY_{roczne} = HPR^{1/n}-1$$

Stopę za okres $t$ dni przeliczamy na rok:

$$r_{prosta} = HPY\cdot\frac{365}{t} \qquad r_{efektywna} = (1+HPY)^{365/t}-1$$

**Przykład 2. HPR za dwa lata.** Kupno za 2 000 zł, po 2 latach wartość 2 420 zł.

1. $HPR = 2\,420/2\,000 = 1{,}21$, czyli $HPY = 21\%$ za cały okres.
2. Rocznie: $\sqrt{1{,}21}-1 =$ **10%**. Dzielenie 21% przez 2 dałoby 10,5%, czyli za dużo.

## Średnia arytmetyczna i geometryczna

Gdy mamy stopy z kilku lat, średnia arytmetyczna opisuje typowy pojedynczy rok, a geometryczna rzeczywiste średnie tempo wzrostu kapitału.

$$\bar r_A = \frac{r_1+r_2+\dots+r_n}{n}$$

$$\bar r_G = \sqrt[n]{(1+r_1)(1+r_2)\cdots(1+r_n)}-1$$

Średnia geometryczna nigdy nie przekracza arytmetycznej. Są równe tylko wtedy, gdy wszystkie stopy są jednakowe. Klasyczny przykład: +50%, a potem −50%. Średnia arytmetyczna wynosi 0%, ale ze 100 zł zostaje 75 zł, a średnia geometryczna to −13,40%.

Dlaczego tak jest? Strata 50% liczy się od większej kwoty niż zysk 50%. Arytmetyczna tego nie widzi, bo traktuje każdy rok osobno. Im większe wahania stóp, tym większa różnica między średnimi.

| Pytanie | Średnia arytmetyczna | Średnia geometryczna |
|---|---|---|
| Do czego służy | oczekiwana stopa na **jeden** okres | średnie tempo wzrostu przez **wiele** okresów |
| Błąd przy długich lokatach | **zawyża** wynik | nie zawyża |
| Uwzględnia procent składany | nie | tak |
| Zależy od kolejności stóp | nie | nie |
| Zależy od | każdej stopy z osobna | tylko od wartości początkowej i końcowej |

Ostatni wiersz bywa podstawą pytań. Geometryczna to pierwiastek z ilorazu wartości końcowej i początkowej. Nie obchodzi jej, co działo się po drodze. Podwojenie kapitału w 5 lat daje tę samą średnią geometryczną przy spokojnym i przy burzliwym przebiegu.

## Logarytmiczne stopy zwrotu

Zwykła (prosta) stopa to $P_1/P_0-1$. **Stopa logarytmiczna** to logarytm naturalny tego samego ilorazu:

$$r_{log} = \ln\frac{P_1}{P_0}$$

Jej zaleta: stopy logarytmiczne można **dodawać**. Suma stóp z kolejnych okresów to $\ln(P_n/P_0)$, bo wartości pośrednie się skracają. Dlatego **średnia arytmetyczna ze stóp logarytmicznych** też zależy tylko od wartości początkowej i końcowej, podobnie jak średnia geometryczna ze stóp prostych.

**Przykład 3. Dodawanie stóp logarytmicznych.** Kurs: 100, 120, 90 zł.

1. Stopy: $\ln(120/100) = 18{,}23\%$ oraz $\ln(90/120) = -28{,}77\%$.
2. Suma: $-10{,}54\%$, dokładnie tyle, ile $\ln(90/100)$.
3. Stopy proste $+20\%$ i $-25\%$ po dodaniu dają $-5\%$, choć strata wynosi 10%.

## Stopy zwrotu jako zmienna losowa

Przyszłej stopy zwrotu nie znamy, więc opisuje się ją rozkładem prawdopodobieństwa.

- **Rozkład dyskretny**: możliwe wyniki da się wypisać (jest ich skończona albo **przeliczalna** liczba), a każdemu przypisuje się **prawdopodobieństwo**. Przykład: hossa +20% z prawdopodobieństwem 0,3, stagnacja 5% z 0,5, bessa −10% z 0,2.
- **Rozkład ciągły**: możliwych wyników jest **nieprzeliczalnie** wiele, na przykład wszystkie liczby z przedziału. Opisuje go **funkcja gęstości**, a prawdopodobieństwo przypisuje się przedziałom, nie pojedynczym punktom. Przykład: rozkład normalny.

**Przykład 4. Oczekiwana stopa w rozkładzie dyskretnym.** Dla danych powyżej: $0{,}3\cdot20+0{,}5\cdot5-0{,}2\cdot10 =$ **6,5%**.

## Stopa ważona czasem i ważona kapitałem

Gdy klient dopłaca do portfela albo z niego wypłaca, wartość końcowa zależy też od jego decyzji. Stosuje się wtedy dwie miary:

- **TWRR** (time weighted rate of return): dzielisz okres w momentach wpłat i wypłat, liczysz stopę każdego odcinka i mnożysz czynniki. Wielkość wpłat nie wpływa na wynik, więc miara ocenia **zarządzającego**. Stosuje się ją zazwyczaj do oceny rentowności portfela.
- **MWRR** (money weighted rate of return): to IRR przepływów klienta. Pokazuje, ile zarobił **klient** razem ze swoimi decyzjami o wpłatach.

**Przykład 5. TWRR a MWRR.** Klient wpłaca 1 000 zł. Po roku portfel ma 1 200 zł i klient dopłaca 1 800 zł. Po drugim roku portfel z 3 000 zł spada do 2 700 zł.

1. Rok 1: +20%, rok 2: −10%.
2. $TWRR = \sqrt{1{,}20\cdot0{,}90}-1 =$ **3,92%** rocznie.
3. $MWRR$ spełnia $1\,000(1+x)^2+1\,800(1+x) = 2\,700$, więc $x =$ **−2,65%** rocznie.
4. Zarządzający zarobił, a klient stracił, bo dopłacił najwięcej tuż przed spadkiem.

## Dwie inwestycje naraz: stały schemat KNF

Inwestor dzieli pieniądze między inwestycje A i B na 2 lata. Podane są stopy w obu latach. Pytanie: jaka jest kwota i **średnioroczna** stopa z całości. Występują dwie wersje.

| Wersja | Dane | Co robisz z czynnikami |
|---|---|---|
| w przód | kwoty początkowe | **mnożysz** kwotę przez oba czynniki |
| wstecz | kwoty końcowe | **dzielisz** kwotę przez oba czynniki |

Średnioroczna stopa jest zawsze taka sama w budowie:

$$r = \sqrt{\frac{\text{suma końcowa}}{\text{suma początkowa}}}-1$$

**Przykład 6. Wersja w przód.** 8 000 zł: w A 5 000 zł, w B 3 000 zł. A dała +6% i −3%, B dała −8% i +25%.

1. A: $5\,000\cdot1{,}06\cdot0{,}97 = 5\,141{,}00$ zł.
2. B: $3\,000\cdot0{,}92\cdot1{,}25 = 3\,450{,}00$ zł.
3. Razem: **8 591,00 zł**.
4. Iloraz: $8\,591{,}00/8\,000 = 1{,}073875$.
5. Pierwiastek: 1,0363, więc średniorocznie **3,63%**.

**Przykład 7. Wersja wstecz.** A dała +10% i −5% i wypłaciła 5 225 zł. B dała −10% i +15% i wypłaciła 2 070 zł. Ile inwestor miał na początku i ile zarobił średniorocznie?

1. A: $5\,225/(1{,}10\cdot0{,}95) = 5\,225/1{,}045 = 5\,000{,}00$ zł.
2. B: $2\,070/(0{,}90\cdot1{,}15) = 2\,070/1{,}035 = 2\,000{,}00$ zł.
3. Początek razem: **7 000 zł**. Koniec razem: 7 295 zł.
4. $\sqrt{7\,295/7\,000}-1 =$ **2,09%**.

Bez klawisza pierwiastka sprawdzasz odpowiedzi: $1{,}0209^2 = 1{,}0422$, a iloraz wynosi 1,0421. Zgadza się.

## Realna stopa zwrotu

Stopa nominalna nie uwzględnia wzrostu cen. Realna mówi, o ile wzrosła siła nabywcza. Niech $i$ oznacza inflację.

$$r_{real} = \frac{1+r_{nom}}{1+i}-1$$

To równanie Fishera, opisane szerzej w lekcji o procencie. Odejmowanie $r_{nom}-i$ jest tylko przybliżeniem i przy wyższej inflacji zawyża wynik, gdy stopa realna jest dodatnia.

## Wpływ podatku

W Polsce zyski kapitałowe osób fizycznych są obciążone podatkiem 19%. Jeżeli podatek $T$ pobiera się od każdej wypłaty odsetek lub przy każdej kapitalizacji, stopa po opodatkowaniu to:

$$r_{netto} = r\,(1-T)$$

Jeżeli podatek pobiera się raz, na końcu inwestycji, płacimy go od całego zysku:

$$FV_{netto} = PV + (FV - PV)(1-T)$$

Odroczenie podatku jest korzystne, bo kwota należna fiskusowi przez cały czas pracuje. Kolejność przy stopie realnej: najpierw podatek od zysku nominalnego, potem inflacja. Dlatego realna stopa po podatku może być ujemna mimo dodatniej stopy nominalnej.

**Przykład 8. Ujemny wynik realny.** Lokata 5%, podatek 19%, inflacja 4,5%. Po podatku $5\%\cdot0{,}81 = 4{,}05\%$. Realnie $1{,}0405/1{,}045-1 =$ **−0,43%**.

## Dyskonto i stopa dyskonta

Dyskonto to różnica między wartością nominalną a ceną zapłaconą dziś. Stopa dyskonta $d$ odnosi zysk do **wartości nominalnej** $N$, a stopa zwrotu do **ceny** $P$. Przy bonach przyjmuje się zwykle bazę 360 dni.

$$P = N\left(1 - d\,\frac{t}{360}\right)$$

$$r = \frac{N-P}{P}\cdot\frac{360}{t}$$

Przy tym samym instrumencie $r > d$, bo ten sam zysk dzielimy przez mniejszą liczbę.

Zależność bezpośrednia, przydatna do przeliczania:

$$r = \frac{d}{1-d\cdot t/360}$$

## Zadania z rozwiązaniem

**Zadanie 1.** Akcję kupiono po 50 zł, po roku otrzymano 2 zł dywidendy i sprzedano ją po 55 zł. Stopa zwrotu?

$(55-50+2)/50 =$ **14,00%**. Sama dywidenda dała 4%, a wzrost kursu 10%.

**Zadanie 2.** Fundusz osiągnął kolejno +20%, −10% i +15%. Podaj obie średnie.

1. Arytmetyczna: $(20-10+15)/3 =$ **8,33%**.
2. Iloczyn czynników: $1{,}20\cdot0{,}90\cdot1{,}15 = 1{,}2420$.
3. Geometryczna: pierwiastek trzeciego stopnia minus 1 = **7,49%**.
4. Na prostym kalkulatorze sprawdzasz odpowiedź: $1{,}0748^3 = 1{,}2416$, więc pasuje.

**Zadanie 3.** Lokata roczna 6%, podatek 19%, inflacja 4%. Jaka jest realna stopa po podatku?

1. Po podatku: $6\%\cdot0{,}81 = 4{,}86\%$.
2. Realnie: $1{,}0486/1{,}04-1 =$ **0,83%**.

**Zadanie 4.** Bon o nominale 10 000 zł, 91 dni do wykupu, stopa dyskonta 5% (baza 360). Podaj cenę i stopę rentowności.

1. Dyskonto: $10\,000\cdot0{,}05\cdot91/360 = 126{,}39$ zł.
2. Cena: **9 873,61 zł**.
3. Rentowność: $\frac{126{,}39}{9\,873{,}61}\cdot\frac{360}{91} =$ **5,06%**.

**Zadanie 5.** Wpłacasz 10 000 zł na 5 lat na 8% rocznie. Porównaj podatek pobierany co roku z podatkiem na końcu.

1. Co roku: $10\,000\,(1+0{,}08\cdot0{,}81)^5 =$ **13 688,01 zł**.
2. Na końcu: $10\,000 + (10\,000\cdot1{,}08^5-10\,000)\cdot0{,}81 =$ **13 801,56 zł**.

**Zadanie 6.** Fundusz stracił w pierwszym roku 20%. Ile musi zarobić w drugim, żeby wrócić do punktu wyjścia?

1. Po stracie zostaje 80 zł ze 100 zł.
2. $100/80-1 =$ **25%**. Zysk 20% dałby tylko 96 zł.

## Jak pyta o to KNF

- **Zadanie z inwestycjami A i B** wraca niemal na każdym egzaminie. Pierwsza rzecz do ustalenia: podano kwoty początkowe czy wypłacone na końcu. Zwrot „wypłaciła po zakończeniu okresu inwestycji” oznacza kwotę końcową, więc trzeba dzielić.
- Odpowiedzi łączą dwie kwoty z dwiema stopami. Często wystarczy policzyć samą kwotę, a potem **znak** stopy: jeżeli koniec jest większy od początku, stopa musi być dodatnia.
- **Teoria o średnich i HPR.** Szukaj słów „zawyżone” i „zaniżone”: arytmetyczna przy lokatach wieloletnich **zawyża**. Szukaj też twierdzenia, że przy równych stopach średnie się różnią. To fałsz.
- W jednym z pytań pułapką było przypisanie rozkładowi dyskretnemu cech ciągłego (nieprzeliczalność, funkcja gęstości).

## Typowe błędy

### Pomyłka 1: mnożenie, gdy trzeba dzielić

Inwestycja po +10% i −5% **wypłaciła** 5 225 zł. Ktoś liczy $5\,225\cdot1{,}045 = 5\,460{,}13$ zł i podaje to jako kapitał początkowy. Kontrola jest prosta: łączny zysk był dodatni ($1{,}045>1$), więc początek musi być **mniejszy** od końca. Poprawnie 5 000 zł.

### Pomyłka 2: dzielenie, gdy trzeba mnożyć

Dane są kwoty **włożone** 5 000 zł i 3 000 zł, jak w przykładzie 6. Podzielenie przez czynniki daje $4\,862{,}87+2\,608{,}70 = 7\,471{,}56$ zł zamiast 8 591,00 zł, a stopa wychodzi ujemna mimo zysku. W odpowiedziach KNF taka para (za mała kwota i ujemna stopa) pojawia się regularnie.

### Pomyłka 3: podanie stopy za cały okres zamiast średniorocznej

Iloraz końca do początku wynosi 1,0739. Kto odczyta 7,39% i na tym skończy, poda wynik za dwa lata. Słowo „średnioroczna” oznacza pierwiastek. Poprawnie 3,63%.

### Pomyłka 4: podzielenie wyniku przez liczbę lat

$7{,}39\%/2 = 3{,}69\%$. Wynik jest blisko poprawnego 3,63%, dlatego łatwo go przeoczyć w odpowiedziach. Dzielenie pomija procent składany. Gdy dwie odpowiedzi różnią się o kilka setnych, prawidłowa jest zwykle ta **niższa**, z pierwiastka (przy dodatniej stopie).

### Pomyłka 5: uśrednianie stóp A i B bez wag i bez składania

A: średnio $(6-3)/2 = 1{,}5\%$, B: $(-8+25)/2 = 8{,}5\%$, razem „5%”. To podwójny błąd: pominięto wielkość kwot i procent składany. Poprawnie 3,63%. Zawsze najpierw zsumuj **złotówki**, a dopiero potem licz stopę.

### Pomyłka 6: przekonanie, że arytmetyczna zaniża

Stopy +50% i −50%: arytmetyczna 0%, rzeczywiście strata 25% w dwa lata. Arytmetyczna pokazała **za dużo**. W pytaniu teoretycznym słowo „zaniżone” przy średniej arytmetycznej czyni zdanie fałszywym.

### Pomyłka 7: „geometryczna jest zawsze niższa”

Przy stopach 7%, 7% i 7% obie średnie wynoszą 7%. Prawidłowe sformułowanie: geometryczna jest niższa **lub równa**. Dlatego zdanie „arytmetyczna jest prawie zawsze wyższa” KNF uznaje za prawdziwe, a zdanie o niższej geometrycznej przy jednakowych stopach za fałszywe.

### Pomyłka 8: odczytanie HPR jako procentu

Ktoś widzi zdanie „HPR nie może być mniejszy od zera” i uważa je za fałszywe, bo przecież bywają straty. Przy stracie 15% HPR wynosi 0,85, a więc nadal jest dodatni. Ujemne jest wtedy HPY.

### Pomyłka 9: dzielenie zysku przez cenę sprzedaży

Kupno 50 zł, sprzedaż 55 zł, dywidenda 2 zł. $7/55 = 12{,}73\%$ jest błędne. Mianownikiem jest cena **zakupu**: $7/50 = 14\%$.

### Pomyłka 10: pomylenie stopy dyskonta z rentownością

Bon 10 000 zł na 180 dni ze stopą dyskonta 8% (baza 360) kosztuje $10\,000\cdot(1-0{,}04) = 9\,600$ zł. Kto cofnie nominał stopą zwrotu, dostanie $10\,000/1{,}04 = 9\,615{,}38$ zł. Rentowność tego bonu wynosi $\frac{400}{9\,600}\cdot2 =$ **8,33%**, a nie 8%.

### Pomyłka 11: podatek od całej kwoty zamiast od zysku

Lokata urosła z 10 000 do 14 000 zł. Podatek to $4\,000\cdot0{,}19 = 760$ zł, a nie $14\,000\cdot0{,}19 = 2\,660$ zł. Kapitał wraca bez podatku.

### Pomyłka 12: odejmowanie inflacji przed podatkiem

Lokata 6%, inflacja 4%, podatek 19%. Ktoś liczy $(6-4)\cdot0{,}81 = 1{,}62\%$. Podatek płaci się od **nominalnych** odsetek: $4{,}86\%$, a dopiero potem dzieli się czynnik przez 1,04. Poprawnie 0,83%, czyli dwa razy mniej.

## Do zapamiętania

- Stopa zwrotu obejmuje zmianę ceny i otrzymane świadczenia, a dzieli się przez cenę zakupu.
- HPR w pytaniach KNF to iloraz: nigdy ujemny, powyżej 1 oznacza zysk. HPY = HPR − 1.
- Średnia geometryczna jest mniejsza lub równa arytmetycznej. Równość tylko przy jednakowych stopach.
- Arytmetyczna: dobra na jeden rok, przy wielu latach zawyża.
- Geometryczna i średnia ze stóp logarytmicznych zależą tylko od wartości początkowej i końcowej.
- Rozkład dyskretny: przeliczalna liczba wyników i prawdopodobieństwa. Ciągły: nieprzeliczalna i gęstość.
- TWRR ocenia zarządzającego, MWRR (czyli IRR) wynik klienta.
- Zadanie A i B: kwoty początkowe mnożysz, kwoty końcowe dzielisz, potem pierwiastek z ilorazu sum.
- Stopa realna: dzielenie czynników, nie odejmowanie stóp.
- Najpierw podatek od zysku nominalnego, potem inflacja.
- Podatek odroczony na koniec daje wyższy wynik niż pobierany co okres.
- Stopa dyskonta odnosi się do nominału, rentowność do ceny, więc rentowność jest wyższa.
- Po stracie 20% trzeba zarobić 25%, żeby odrobić.
