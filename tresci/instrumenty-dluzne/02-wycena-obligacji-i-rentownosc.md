---
tytul: "Wycena obligacji i miary rentowności"
dzial: "Analiza i wycena instrumentów dłużnych"
temat: "Wycena i stopy zwrotu z obligacji"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Wycena obligacji i miary rentowności

## Skąd bierze się cena

Obligacja jest warta tyle, ile dziś warte są jej przyszłe płatności. Nie ma tu nic nowego w porównaniu z rentami: kupony to renta z dołu, a nominał to jedna kwota na końcu. $C$ to kupon za okres, $N$ nominał, $y$ stopa rentowności za okres, $n$ liczba okresów.

$$P = \sum_{t=1}^{n}\frac{C}{(1+y)^t}+\frac{N}{(1+y)^n}$$

Kupony tworzą rentę, więc szybciej liczy się tak:

$$P = C\cdot\frac{1-(1+y)^{-n}}{y}+\frac{N}{(1+y)^n}$$

Obligacja zerokuponowa ma tylko jedną płatność:

$$P = \frac{N}{(1+y)^n}$$

Obligacja wieczysta: $P = C/y$.

Gdy kupon wypłaca się $m$ razy w roku, kupon i rentowność dzielimy przez $m$, a liczbę lat mnożymy przez $m$.

**Dlaczego cena spada, gdy stopy rosną?** Masz obligację z kuponem 5%, a nowe płacą 7%. Nikt nie zapłaci za Twoją pełnego nominału, skoro obok dostanie więcej. Musisz obniżyć cenę tak, żeby kupujący zarobił łącznie 7%. Kuponu zmienić się nie da, więc dopasowuje się cena.

Trzy stany:

| Relacja | Cena | Nazwa |
|---|---|---|
| kupon wyższy od wymaganej rentowności | powyżej nominału | premia |
| kupon równy wymaganej rentowności | równa nominałowi | par |
| kupon niższy od wymaganej rentowności | poniżej nominału | dyskonto |

Dlatego obligacja jest atrakcyjna dla kupującego, gdy jej oprocentowanie przekracza stopę, której on wymaga. Chętni podbijają cenę ponad nominał.

## Obligacja zerokuponowa: trzy zadania KNF

To najczęstszy typ obliczeniowy w tym temacie. Trzy liczby są dane, czwarta szukana:

| Szukane | Wzór | Działanie na kalkulatorze |
|---|---|---|
| cena | $P=\frac{N}{(1+y)^n}$ | dzielisz nominał $n$ razy przez $1+y$ |
| nominał | $N=P(1+y)^n$ | mnożysz cenę $n$ razy przez $1+y$ |
| YTM | $y=\left(\frac{N}{P}\right)^{1/n}-1$ | sprawdzasz odpowiedzi potęgą |

Kontrola: cena jest **zawsze niższa od nominału**, gdy stopa jest dodatnia. Jeżeli szukasz ceny, odrzuć wszystko powyżej nominału. Jeżeli szukasz nominału, odrzuć wszystko poniżej ceny.

**Przykład 1. Cena.** Nominał 6 400 zł, 9 lat, YTM 7%.

1. $1{,}07^9$: $1{,}07^2 = 1{,}1449$; $1{,}07^4 = 1{,}310796$; $1{,}07^8 = 1{,}718186$; razy 1,07 daje $1{,}838459$.
2. $6\,400/1{,}838459 =$ **3 481,18 zł**.

**Przykład 2. Nominał.** Cena 48 000 zł, 11 lat, YTM 6%.

1. $1{,}06^{11}$: potęga 5 to $1{,}338226$, 10 to $1{,}790848$, 11 to $1{,}898299$.
2. $48\,000\cdot1{,}898299 =$ **91 118,33 zł**.

**Przykład 3. YTM bez pierwiastka.** Cena 1 408,74 zł, nominał 4 000 zł, 10 lat. Odpowiedzi: 9%, 11%, 13%, 15%.

1. Iloraz: $4\,000/1\,408{,}74 = 2{,}8394$. Szukasz stopy, której czynnik po 10 latach tyle wynosi.
2. Zacznij od wartości środkowej: $1{,}11^{10}$. $1{,}11^5 = 1{,}685058$, a kwadrat to $2{,}8394$. Pasuje, więc **11%**.
3. Gdyby wyszło za mało, sprawdzasz wyższą stopę. Wystarczą zwykle jedna lub dwie próby.

Od której odpowiedzi zacząć? Pomaga reguła 72. Czynnik $2^{1{,}5}$ to około 2,83, więc nasz iloraz oznacza mniej więcej półtora podwojenia w 10 lat. Jedno podwojenie trwa zatem około 6,7 roku, a $72/6{,}7\approx10{,}7\%$. Najbliżej jest 11%.

## Trzy miary stopy zwrotu

**Stopa nominalna (kuponowa)** to kupon roczny podzielony przez nominał. Nie zależy od ceny rynkowej.

**Bieżąca stopa zwrotu (current yield)** odnosi kupon do ceny. Pomija zysk lub stratę przy wykupie:

$$CY = \frac{\text{kupon roczny}}{P}$$

**Stopa zwrotu do wykupu (YTM)**, nazywana też stopą dochodu w okresie do wykupu, to stopa, przy której wartość bieżąca wszystkich płatności równa się cenie. Jest to **IRR obligacji**. Zostanie osiągnięta przy spełnieniu trzech warunków:

1. inwestor kupi obligację po cenie rynkowej i utrzyma ją **do wykupu**,
2. emitent zapłaci wszystko w terminie,
3. kupony uda się **reinwestować po stopie równej YTM**.

Przybliżenie YTM bez kalkulatora finansowego:

$$YTM \approx \frac{C+\frac{N-P}{n}}{\frac{N+P}{2}}$$

Licznik to roczny dochód: kupon i przypadająca na rok część różnicy do nominału. Mianownik to średnia zainwestowana kwota.

**YTC (yield to call)** liczy się tak samo, ale do dnia możliwego wcześniejszego wykupu i do ceny wykupu.

**Rzeczywista (horyzontalna) stopa zwrotu** dotyczy inwestora, który sprzeda obligację **przed** terminem wykupu. Trzeba założyć przyszłą cenę sprzedaży i stopę reinwestycji kuponów. Nazwa pochodzi od horyzontu inwestora.

| Miara | Co uwzględnia | Horyzont |
|---|---|---|
| nominalna | sam kupon i nominał | brak |
| bieżąca | kupon i cenę | jeden rok |
| YTM | kupony, reinwestycję po YTM i nominał | do wykupu |
| YTC | jak YTM, ale cenę wcześniejszego wykupu | do daty call |
| horyzontalna | kupony, przyjętą reinwestycję i cenę **sprzedaży** | do dnia sprzedaży |

## Zależności, które trzeba znać

| Cena | Relacja stóp |
|---|---|
| poniżej nominału (dyskonto) | kuponowa < bieżąca < YTM |
| równa nominałowi (par) | kuponowa = bieżąca = YTM |
| powyżej nominału (premia) | kuponowa > bieżąca > YTM |

Dalsze reguły:

1. Cena i rentowność poruszają się w przeciwnych kierunkach.
2. Zależność jest wypukła: spadek rentowności podnosi cenę mocniej, niż taki sam wzrost ją obniża.
3. Wraz ze zbliżaniem się wykupu cena dąży do nominału, jeżeli rentowność się nie zmienia (pull to par). Dyskonto lub premia **maleje**, i to coraz szybciej, im bliżej wykupu.
4. Im dłuższy termin i niższy kupon, tym większa procentowa zmiana ceny przy zmianie rentowności.
5. Obligacja zmiennokuponowa zaraz po wypłacie odsetek jest warta tyle, ile jej nominał (przy niezmienionym ryzyku emitenta), bo kolejny kupon znów odpowiada rynkowi.

**Przykład 4. Dążenie do nominału.** Nominał 1 000 zł, kupon 6% rocznie, rentowność stale 8%.

| Lata do wykupu | Cena | Dyskonto | Zmniejszenie dyskonta w ostatnim roku |
|---|---|---|---|
| 5 | 920,15 | 79,85 | |
| 4 | 933,76 | 66,24 | 13,61 |
| 3 | 948,46 | 51,54 | 14,70 |
| 2 | 964,33 | 35,67 | 15,88 |
| 1 | 981,48 | 18,52 | 17,15 |
| 0 | 1 000,00 | 0,00 | 18,52 |

Dyskonto maleje, a ostatnia kolumna rośnie. Zdanie „dyskonto zwiększa się w miarę zbliżania się wykupu” jest fałszywe.

**Przykład 5. Niesymetryczna reakcja ceny.** Nominał 1 000 zł, 10 lat, kupon 6%, rentowność 6%, cena 1 000 zł.

1. Spadek do 5%: cena 1 077,22 zł, czyli wzrost o **77,22 zł**.
2. Wzrost do 7%: cena 929,76 zł, czyli spadek o **70,24 zł**.
3. Zysk przewyższa stratę. To właśnie wypukłość.

## Skąd bierze się zysk do wykupu

Zysk z obligacji kuponowej ma trzy źródła: kupony, zmianę ceny do nominału i **odsetki od odsetek** (interest on interest), czyli dochód z reinwestowania kuponów. Przy długich obligacjach to trzecie źródło bywa bardzo duże.

- **Ending wealth** (końcowa wartość bogactwa inwestora): kwota z kuponów, ich reinwestycji i wykupu na koniec inwestycji.
- **Zrealizowana stopa zwrotu**: stopa, która zamienia cenę zakupu na majątek końcowy.

$$r = \sqrt[n]{\frac{\text{majątek końcowy}}{P}}-1$$

- **Yield illusion** (iluzja stóp zwrotu): przy obligacji z **wysoką stopą kuponową** bardzo trudno znaleźć taką reinwestycję kuponów, która dałaby stopę wyższą od oprocentowania kuponowego. Złudzeniem jest więc wiara, że wysoka zapowiadana stopa (YTM) na pewno zostanie osiągnięta. Gdy kupony są reinwestowane po niższej stopie, zrealizowana stopa jest niższa od YTM.
- **Crossover** (stopa krzyżowa) dla obligacji callable: cena lub rentowność, przy której YTM i YTC są równe. Przy cenie wyższej od tego punktu ostrożny inwestor patrzy na **YTC**, przy niższej na **YTM**.

**Przykład 6. Iluzja w liczbach.** Obligacja kosztuje 1 000 zł, kupon 12% rocznie, 5 lat, więc YTM to 12%. Kupony reinwestujesz na 5%.

1. Kupony z odsetkami: $120\cdot5{,}5256 = 663{,}08$ zł.
2. Majątek końcowy: $663{,}08+1\,000 = 1\,663{,}08$ zł.
3. Zrealizowana stopa: $\left(1\,663{,}08/1\,000\right)^{1/5}-1 =$ **10,71%**, a nie 12%.
4. Przy reinwestycji na 12% byłoby 1 762,34 zł. Różnica 99,27 zł to brakujące odsetki od odsetek.

Nie myl iluzji z innymi zjawiskami, które bywają w odpowiedziach: kupnem między terminami odsetek (to temat odsetek narosłych), sprzedażą przed wykupem (stopa horyzontalna) i zwolnieniem niektórych obligacji z podatku (wtedy porównuje się stopy po opodatkowaniu).

Obligacja zerokuponowa nie ma tego problemu: nic nie wypłaca po drodze, więc jej YTM przy utrzymaniu do wykupu jest znana z góry.

## Odsetki narosłe

Kupujący płaci sprzedającemu odsetki za czas od ostatniego kuponu:

$$AI = N\cdot c\cdot\frac{\text{dni od ostatniego kuponu}}{\text{dni w roku}}$$

$$\text{cena brudna} = \text{cena czysta}+AI$$

Sens: następny kupon dostanie w całości nowy właściciel, choć przez część okresu obligację trzymał poprzedni. Odsetki narosłe wyrównują to rozliczenie. Liczy się je od **nominału**, a nie od ceny.

## Zadania z rozwiązaniem

**Zadanie 1.** Nominał 1 000 zł, kupon 6% płacony raz w roku, 5 lat, rentowność 8%. Cena?

1. Kupony: $60\cdot3{,}9927 = 239{,}56$ zł.
2. Nominał: $1\,000/1{,}08^5 = 680{,}58$ zł.
3. Cena: **920,15 zł**. Jest niższa od nominału, bo kupon jest niższy od rentowności.

**Zadanie 2.** To samo, ale kupon płacony co pół roku.

1. Kupon 30 zł, stopa 4%, 10 okresów.
2. Cena: $30\cdot8{,}1109+1\,000/1{,}04^{10} =$ **918,89 zł**.

**Zadanie 3.** Obligacja zerokuponowa, 18 lat do wykupu, YTM 3%, cena 587,39 zł. Jaki nominał?

$N = 587{,}39\cdot1{,}03^{18} =$ **999,99 zł**, czyli 1 000 zł.

**Zadanie 4.** Nominał 1 000 zł, kupon 7% rocznie, cena 950 zł, 4 lata. Podaj bieżącą stopę zwrotu i YTM.

1. Bieżąca: $70/950 =$ **7,37%**.
2. YTM w przybliżeniu: $\frac{70+50/4}{975} = 8{,}46\%$. Dokładnie: **8,53%**.
3. Kolejność się zgadza: 7% < 7,37% < 8,53%.

**Zadanie 5.** Obligacja o nominale 1 000 zł i kuponie 5% jest notowana po 98,40. Od ostatniego kuponu minęło 146 dni (rok = 365). Ile płaci kupujący?

1. Cena czysta: $98{,}40\%\cdot1\,000 = 984$ zł.
2. Odsetki narosłe: $1\,000\cdot0{,}05\cdot146/365 = 20{,}00$ zł.
3. Do zapłaty: **1 004,00 zł** plus prowizja.

**Zadanie 6. Stopa horyzontalna.** Kupujesz za 1 000 zł obligację z kuponem 6%. Po 2 latach sprzedajesz ją za 1 030 zł, zaraz po wypłacie drugiego kuponu. Pierwszy kupon reinwestowano na 4%.

1. Majątek końcowy: $60\cdot1{,}04+60+1\,030 = 1\,152{,}40$ zł.
2. $\sqrt{1{,}1524}-1 =$ **7,35%** rocznie.
3. Wynik różni się od YTM z dnia zakupu (6%), bo cena sprzedaży wzrosła ponad nominał.

**Zadanie 7. YTC a YTM.** Obligacja kosztuje 1 060 zł, kupon 8%, 6 lat do wykupu. Emitent może ją wykupić za 2 lata po 1 020 zł.

1. YTM: **6,75%**. YTC: **5,71%**.
2. YTC jest niższa, więc ostrożny inwestor przyjmuje **5,71%**. Z zapłaconych 1 060 zł przy wcześniejszym wykupie wraca tylko 1 020 zł, a strata 40 zł obciąża zaledwie dwa lata. Przy wykupie w terminie strata 60 zł rozkłada się na sześć lat.

## Jak pyta o to KNF

- **Zerokuponowa** z nominałem, ceną, terminem i YTM. Rok i stopa są podane słownie („na siedem lat przed jej wykupem”), więc wypisz je liczbami.
- Zwykle jedna lub kilka odpowiedzi łamie zasadę „cena niższa od nominału”. Zacznij od ich skreślenia.
- **Nazwa zjawiska**: opis z reinwestycją przy wysokim kuponie to iluzja stóp zwrotu, sprzedaż przed wykupem to stopa horyzontalna, równość YTM i YTC to stopa krzyżowa, dochód z reinwestycji kuponów to odsetki od odsetek.
- **Cztery zdania o YTM i cenie**: fałsz polega zwykle na odwróceniu kierunku. Długie zdanie o założeniach YTM (cena rynkowa, trzymanie do wykupu, reinwestycja po YTM) jest prawdziwe.

## Typowe błędy

### Pomyłka 1: mnożenie zamiast dzielenia przy cenie

Nominał 6 400 zł, 9 lat, 7%. Kto pomnoży, dostanie 11 766,14 zł. Nikt nie zapłaci dziś więcej, niż dostanie za 9 lat. Poprawnie 3 481,18 zł.

### Pomyłka 2: czynnik renty zamiast jednej płatności

$6\,400\cdot6{,}5152 = 41\,697{,}49$ zł to wartość **dziewięciu** płatności po 6 400 zł. Obligacja zerokuponowa ma jedną płatność, więc używasz tylko potęgi.

### Pomyłka 3: dyskonto prostym procentem

„7% razy 9 lat to 63%, więc cena to $6\,400\cdot0{,}37 = 2\,368$ zł”. Inna wersja: $6\,400/1{,}63 = 3\,926{,}38$ zł. Obie pomijają składanie. YTM zakłada kapitalizację roczną.

### Pomyłka 4: o jeden okres za dużo lub za mało

$6\,400/1{,}07^{10} = 3\,253{,}44$ zł, a $6\,400/1{,}07^8 = 3\,724{,}86$ zł. Takie różnice powstają przez dodatkowe naciśnięcie `=`. Przy dzieleniu powtarzanym klawiszem liczba naciśnięć równa się liczbie lat, a przy budowaniu samej potęgi jest o jeden mniejsza.

### Pomyłka 5: YTM jako łączny zysk podzielony przez lata

Cena 1 408,74 zł, nominał 4 000 zł, 10 lat. $\left(2{,}8394-1\right)/10 = 18{,}39\%$. Prawdziwa YTM to 11%. Im dłuższy termin, tym większy błąd.

### Pomyłka 6: dyskontowanie stopą kuponową

W zadaniu 1 ktoś dyskontuje przez 6% i dostaje równo 1 000 zł. Dyskontowanie kuponem **zawsze** da nominał, więc nic nie mówi o cenie. Stopą dyskontową jest rentowność rynkowa.

### Pomyłka 7: kupon półroczny bez podziału stopy

W zadaniu 2 kto użyje kuponu 30 zł, 10 okresów i stopy 8%, dostanie 664,50 zł zamiast 918,89 zł. Dzielisz kupon **i** stopę, mnożysz liczbę okresów.

### Pomyłka 8: 98,40 odczytane jako złote

Kurs obligacji podaje się w **procentach nominału**. Przy nominale 1 000 zł to 984 zł, a przy nominale 100 zł to 98,40 zł.

### Pomyłka 9: zapomniane odsetki narosłe

Kto w zadaniu 5 zapłaci 984 zł, zapomina o 20 zł należnych sprzedającemu. Zdanie „tyle płaci kupujący” dotyczy ceny **brudnej**.

### Pomyłka 10: YTM traktowana jako gwarantowana

YTM zależy od reinwestycji kuponów, wypłacalności emitenta i utrzymania do wykupu. W przykładzie 6 zapowiadane 12% zamieniło się w 10,71%, mimo że emitent zapłacił wszystko.

### Pomyłka 11: odwrócona kolejność stóp

„Cena jest niska, więc rentowność też jest niska”. Przy cenie 950 zł kupon 70 zł daje więcej niż 7%, a do tego dochodzi zysk 50 zł przy wykupie. Niska cena oznacza **wysoką** rentowność.

### Pomyłka 12: horyzontalna pomylona z YTM

Jeżeli w opisie jest „sprzedana **przed** terminem wykupu”, odpowiedzią nie może być stopa w okresie do wykupu. Słowo „oczekiwana” niczego nie rozstrzyga, bo pojawia się przy obu miarach.

## Do zapamiętania

- Cena obligacji to wartość bieżąca kuponów i nominału.
- Zerokuponowa: cena to $N/(1+y)^n$, nominał to $P(1+y)^n$. Cena jest zawsze niższa od nominału.
- YTM zerokuponowej znajdziesz, sprawdzając, która stopa daje czynnik $N/P$.
- Cena rośnie, gdy rentowność spada, i odwrotnie. Wzrost jest większy niż spadek przy takiej samej zmianie.
- Dyskonto: kupon < bieżąca < YTM. Premia: odwrotnie.
- Dyskonto i premia maleją do zera przed wykupem, coraz szybciej.
- YTM to IRR obligacji: cena rynkowa, do wykupu, reinwestycja po YTM.
- Sprzedaż przed wykupem: rzeczywista (horyzontalna) stopa zwrotu.
- Iluzja stóp zwrotu: wysokiego kuponu nie da się zwykle reinwestować równie dobrze.
- Zerokuponowa nie zależy od reinwestycji.
- Crossover: YTM równa YTC. Powyżej tej ceny patrz na YTC.
- Zmiennokuponowa po wypłacie odsetek kosztuje w pobliżu nominału.
- Na giełdzie widać cenę czystą, płaci się brudną.
