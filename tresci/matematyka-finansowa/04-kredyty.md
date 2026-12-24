---
tytul: "Kredyty: raty malejące i równe"
dzial: "Matematyka finansowa"
temat: "Kredyty"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Kredyty: raty malejące i równe

## Z czego składa się rata

Rata to część kapitałowa, która zmniejsza dług, oraz odsetki od długu pozostałego do spłaty. Odsetki w danym okresie zależą tylko od salda na jego początku.

$$\text{odsetki}_j = \text{saldo}_{j-1}\cdot i \qquad i = \frac{r}{m}$$

Ten jeden wzór rozwiązuje połowę zadań KNF o kredytach. Zapamiętaj trzy zasady:

- odsetki płacisz od tego, co **zostało do oddania**, a nie od kwoty pierwotnej,
- część kapitałowa zmniejsza dług, odsetki go nie zmniejszają,
- odsetki w racie numer $j$ liczy się od salda **po** racie $j-1$, czyli przed zapłatą raty $j$.

Maklerowi kredyty są potrzebne z dwóch powodów. Obligacja to także dług, wyceniany tymi samymi wzorami. Poza tym klienci często pytają, czy lepiej nadpłacić kredyt, czy inwestować.

## Dwie metody spłaty i ich nazwy w pytaniach

Nazwy brzmią podobnie, a prowadzą do zupełnie innych obliczeń. Podkreśl w treści jedno słowo:

| Nazwa w pytaniu | Co jest stałe | Jak zmienia się rata | Narzędzie |
|---|---|---|---|
| „metodą równych rat **kapitałowych**” | część kapitałowa $K/n$ | maleje | proporcja: ile rat zostało |
| „metodą równych rat **kapitałowo-odsetkowych**” | cała rata $A$ | stała | wzór na rentę (czynnik PV) |

Zobacz obie na małym kredycie: 1 200 zł, 4 raty miesięczne, 2% miesięcznie.

| Rata | Równe kapitałowe: kapitał | Odsetki | Razem | Równe kapitałowo-odsetkowe: kapitał | Odsetki | Razem |
|---|---|---|---|---|---|---|
| 1 | 300,00 | 24,00 | 324,00 | 291,15 | 24,00 | 315,15 |
| 2 | 300,00 | 18,00 | 318,00 | 296,97 | 18,18 | 315,15 |
| 3 | 300,00 | 12,00 | 312,00 | 302,91 | 12,24 | 315,15 |
| 4 | 300,00 | 6,00 | 306,00 | 308,97 | 6,18 | 315,15 |
| Suma | 1 200,00 | 60,00 | 1 260,00 | 1 200,00 | 60,59 | 1 260,59 |

Odsetki w pierwszej racie są w obu metodach takie same, bo dług na starcie jest ten sam. Różnica pojawia się później: przy ratach kapitałowych dług maleje szybciej, więc odsetek jest łącznie mniej.

## Raty z równymi częściami kapitałowymi (malejące)

W każdym okresie spłacamy tyle samo kapitału: kwotę kredytu $K$ dzielimy przez liczbę rat $n$.

$$\text{część kapitałowa} = \frac{K}{n}$$

Saldo przed ratą numer $j$ to $K\cdot\frac{n-j+1}{n}$, a zatem odsetki w racie $j$:

$$O_j = K\cdot\frac{n-j+1}{n}\cdot i$$

**Skąd „plus jeden”.** Przed ratą numer 5 zapłacono 4 raty, a nie 5. Zostało więc $n-4 = n-5+1$ rat. Najlepiej myśleć w dwóch krokach: „ile rat już zapłacono?” ($j-1$) i „ile zostało razem z bieżącą?” ($n-(j-1)$).

Raty maleją, bo maleją odsetki. Suma odsetek wynosi:

$$O = K\, i\,\frac{n+1}{2}$$

**Odwrócenie wzoru.** KNF częściej podaje odsetki i pyta o kwotę kredytu:

$$K = \frac{O_j}{i}\cdot\frac{n}{n-j+1}$$

Pierwszy ułamek odtwarza saldo, drugi powiększa je do pełnej kwoty.

**Przykład 1. Odsetki w wybranej racie.** Kredyt 540 000 zł, 120 rat miesięcznych, 7,20% rocznie, równe raty kapitałowe. Odsetki w racie 49?

1. $i=7{,}20\%/12=0{,}60\% = 0{,}006$.
2. Zapłacono 48 rat, zostało $120-48=72$.
3. Saldo: $540\,000\cdot72/120 = 324\,000$ zł.
4. Odsetki: $324\,000\cdot0{,}006 =$ **1 944 zł**.
5. Cała rata: $540\,000/120+1\,944 = 4\,500+1\,944 = 6\,444$ zł.

**Przykład 2. Kwota kredytu z odsetek.** Odsetki w racie 40 wynoszą 2 916 zł, stopa 9,60% rocznie, 90 rat miesięcznych, równe raty kapitałowe. Jaki to był kredyt?

1. $i=9{,}60\%/12 = 0{,}80\% = 0{,}008$.
2. Saldo przed ratą 40: $2\,916/0{,}008 = 364\,500$ zł.
3. Zapłacono 39 rat, zostało $90-39=51$.
4. Kredyt: $364\,500\cdot90/51 =$ **643 235,29 zł**.
5. Sprawdzenie: jedna rata kapitałowa to $7\,147{,}06$ zł, a 90 takich rat daje kwotę kredytu.

Na prostym kalkulatorze wpisujesz po kolei `2916 ÷ 0,008 × 90 ÷ 51 =`, bez zapisywania wyników pośrednich.

## Raty o równych kwotach (annuitetowe)

Rata $A$ jest stała. Na początku udział odsetek jest w niej największy (przy długich kredytach to większość raty), a z czasem rośnie część kapitałowa. Kwota kredytu to wartość bieżąca renty z dołu, więc:

$$A = K\cdot\frac{i}{1-(1+i)^{-n}}$$

Dlaczego wartość **bieżąca**? Bank wypłaca całą kwotę dziś, a raty dostaje później. Uczciwa wymiana wymaga, żeby dzisiejsza wartość rat równała się pożyczonej kwocie.

KNF zadaje trzy pytania o ten sam wzór. Czynnik $a = \frac{1-(1+i)^{-n}}{i}$:

| Szukane | Działanie |
|---|---|
| kwota kredytu | $K = A\cdot a$ |
| rata | $A = K/a$ |
| okres kredytu | $a = K/A$, potem szukasz $n$ i zamieniasz na lata |

Saldo po spłacie $j$ rat to wartość bieżąca rat, które zostały:

$$S_j = A\cdot\frac{1-(1+i)^{-(n-j)}}{i}$$

Część kapitałowa rośnie w postępie geometrycznym. W racie $j$ wynosi:

$$C_j = A\,(1+i)^{-(n-j+1)}$$

**Przykład 3. Rata.** Kredyt 150 000 zł na 5 lat, raty kwartalne, 12% rocznie, równe raty kapitałowo-odsetkowe.

1. $i=3\%$, $n=20$.
2. $1{,}03^{20}$: potęga 5 to $1{,}159274$, 10 to $1{,}343916$, 20 to $1{,}806111$.
3. $1/1{,}806111 = 0{,}553676$, więc $a = (1-0{,}553676)/0{,}03 = 14{,}8775$.
4. $150\,000/14{,}8775 =$ **10 082,36 zł**.

**Przykład 4. Okres kredytu.** Kredyt 75 793,22 zł, półroczna rata 7 000 zł, 12% rocznie. Na ile lat?

1. $i=6\%$, $a=75\,793{,}22/7\,000 = 10{,}8276$.
2. $1-a\cdot i = 1-0{,}6497 = 0{,}3503$.
3. $1{,}06^n = 1/0{,}3503 = 2{,}8543$.
4. Mnożysz 1,06 kolejno i liczysz kroki: $1{,}06^{18} = 2{,}8543$, czyli 18 półroczy.
5. $18/2 =$ **9 lat**.

Szybciej z odpowiedziami: jeżeli do wyboru są 6, 9, 12 i 18 lat, to liczba rat wynosi 12, 18, 24 albo 36. Policz czynnik dla środkowej i sprawdź, czy trzeba iść w górę, czy w dół. Dłuższy kredyt daje **wyższy** czynnik.

## Oprocentowanie nominalne i efektywne

Nominalne to stopa z umowy. Efektywne uwzględnia częstotliwość spłat i kapitalizacji, a w szerszym ujęciu także prowizje i inne koszty. Jeżeli bank pobiera prowizję, kredytobiorca dostaje do ręki mniej, a spłaca tyle samo, dlatego koszt efektywny jest wyższy. Szuka się go jako stopy, przy której wartość bieżąca rat równa się kwocie faktycznie otrzymanej. RRSO (rzeczywista roczna stopa oprocentowania) opiera się na tej samej zasadzie.

| Pojęcie | Co obejmuje | Przykład dla 12% rocznie, raty miesięczne |
|---|---|---|
| stopa nominalna | samo oprocentowanie roczne | 12% |
| stopa okresowa | nominalna podzielona przez liczbę rat w roku | 1% |
| stopa efektywna bez kosztów | efekt częstej kapitalizacji | 12,68% |
| koszt efektywny z prowizją | także prowizje i opłaty | więcej niż 12,68% |

## Zadania z rozwiązaniem

**Zadanie 1. Odsetki w środku spłaty.** Kredyt 84 000 zł, 84 raty miesięczne, równe części kapitałowe, 6% rocznie. Podaj odsetki i całą ratę numer 43.

1. Część kapitałowa: $84\,000/84 = 1\,000$ zł.
2. Przed ratą 43 spłacono 42 raty, saldo to $84\,000-42\,000 = 42\,000$ zł.
3. Odsetki: $42\,000\cdot0{,}06/12 =$ **210,00 zł**.
4. Rata: **1 210,00 zł**.

**Zadanie 2. Kredyt na 20 lat.** Kredyt 200 000 zł na 20 lat, 7,2% rocznie, równe raty miesięczne.

1. $i=0{,}006$, $n=240$.
2. $A = 200\,000\cdot\frac{0{,}006}{1-1{,}006^{-240}} =$ **1 574,70 zł**.
3. Pierwsza rata: odsetki $200\,000\cdot0{,}006=1\,200$ zł, kapitał 374,70 zł.
4. Suma odsetek: $240A-200\,000 =$ **177 927,66 zł**.
5. Dla porównania przy ratach malejących: $200\,000\cdot0{,}006\cdot241/2 =$ 144 600,00 zł.

**Zadanie 3. Na jaki kredyt Cię stać.** Możesz płacić 10 000 zł co pół roku, z dołu, przez 12 lat przy 8% rocznie. Jaki to kredyt?

$i=0{,}04$, $n=24$, $K = 10\,000\cdot15{,}2470 =$ **152 469,63 zł**.

**Zadanie 4. Prowizja.** Kredyt 10 000 zł na rok, spłata jednorazowa z odsetkami 10%, prowizja 3% potrącona z góry. Koszt efektywny?

1. Do ręki: 9 700 zł. Do oddania: 11 000 zł.
2. $11\,000/9\,700-1 =$ **13,40%**.

**Zadanie 5. Saldo przy ratach równych.** W przykładzie 3 zapłacono już 8 z 20 rat. Ile zostało do spłaty?

1. Zostało 12 rat po 10 082,36 zł.
2. Czynnik dla 12 okresów przy 3%: $9{,}9540$.
3. Saldo: **100 359,81 zł**, czyli ponad 60%, choć minęło 40% okresu. W początkowych ratach udział odsetek jest największy.

**Zadanie 6. Podział raty.** W tym samym kredycie podaj odsetki i kapitał w racie 9.

1. Odsetki: $100\,359{,}81\cdot0{,}03 =$ **3 010,79 zł**.
2. Kapitał: $10\,082{,}36-3\,010{,}79 =$ **7 071,56 zł**.

**Zadanie 7. Która to rata.** Kredyt 360 000 zł w 90 równych ratach kapitałowych, 6% rocznie, raty miesięczne. W której racie odsetki wyniosą 1 000 zł?

1. Saldo: $1\,000/0{,}005 = 200\,000$ zł.
2. Rata kapitałowa: $360\,000/90 = 4\,000$ zł, więc zostało $200\,000/4\,000 = 50$ rat.
3. Zapłacono 40, czyli chodzi o ratę numer **41**.

## Jak pyta o to KNF

- **Równe raty kapitałowe**: długie zdanie z kwotą odsetek „wraz z $j$-tą ratą”, liczbą rat i stopą roczną z dwoma miejscami po przecinku. Pytanie dotyczy kwoty kredytu albo samych odsetek. Raty są miesięczne, więc dzielisz przez **12**.
- **Równe raty kapitałowo-odsetkowe**: dane są dwie z trzech wielkości (kredyt, rata, okres). Raty są zwykle kwartalne lub półroczne. Zwrot „raty będą płacone z dołu” wskazuje zwykłą rentę.
- O metodzie decyduje zwrot „metodą równych rat…”. Zdarza się, że wcześniej w zdaniu stoi „w 96 równych ratach”, a na końcu „metodą równych rat kapitałowych”. Obowiązuje nazwa metody.
- Wśród odpowiedzi jest wynik z saldem przesuniętym o jedną ratę. Różni się od poprawnego nieznacznie, więc nie da się go odrzucić „na oko”.
- Przy pytaniu o okres wśród odpowiedzi stoi także liczba **półroczy lub kwartałów** podpisana jako lata.
- Przy pytaniu o odsetki jedna z odpowiedzi bywa **całą ratą**, razem z kapitałem.

## Typowe błędy

### Pomyłka 1: saldo po racie zamiast przed ratą

Odsetki w racie 40 z przykładu 2, 90 rat. Kto przyjmie, że zostało $90-40=50$ rat, dostanie $364\,500\cdot90/50 = 656\,100{,}00$ zł zamiast 643 235,29 zł. Na egzaminie obie takie liczby bywają w odpowiedziach. Zapisz na kartce: „zapłacono 39, zostało 51”.

### Pomyłka 2: stopa roczna zamiast miesięcznej

$2\,916/0{,}096 = 30\,375$ zł, a po przeliczeniu $30\,375\cdot90/51 = 53\,602{,}94$ zł. Wynik jest dwanaście razy za mały. Kontrola: sama rata kapitałowa nie może być absurdalnie mała wobec odsetek. Odsetki 2 916 zł miesięcznie od kredytu 53 tysięcy oznaczałyby ponad 5% miesięcznie.

### Pomyłka 3: odsetki od pierwotnej kwoty

$540\,000\cdot0{,}006 = 3\,240$ zł w przykładzie 1. Tyle wynoszą odsetki tylko w **pierwszej** racie. W racie 49 dług jest mniejszy, więc odsetki to 1 944 zł.

### Pomyłka 4: saldo policzone ze spłaconych rat

W przykładzie 1 ktoś bierze $48/120$ zamiast $72/120$ i dostaje $216\,000\cdot0{,}006 = 1\,296$ zł. Odsetki liczy się od tego, co **zostało**, a nie od tego, co oddano.

### Pomyłka 5: podanie całej raty zamiast odsetek

Przykład 1: 6 444 zł to rata z kapitałem. Pytanie „jakiej wysokości **odsetki** zapłaci wraz z ratą” dotyczy tylko 1 944 zł.

### Pomyłka 6: pomylenie dwóch metod spłaty

Przy „równych ratach kapitałowych” ktoś używa wzoru na rentę, bo zapamiętał „równe raty”. Kredyt 540 000 zł, 120 rat, 0,6%: annuita wynosi 6 325,66 zł, a pierwsza rata przy metodzie kapitałowej to 7 740 zł. To inne harmonogramy. Rozstrzyga końcówka: **kapitałowych** czy **kapitałowo-odsetkowych**.

### Pomyłka 7: półrocza podane jako lata

Z przykładu 4 wychodzi $n=18$ i w odpowiedziach jest „18 lat”. To liczba **rat**. Dzielisz przez liczbę rat w roku: 9 lat.

### Pomyłka 8: czynnik FV zamiast PV

Rata kredytu 150 000 zł, 20 kwartałów, 3%. Dzielenie przez $26{,}8704$ daje 5 582,36 zł. Dwadzieścia takich rat to 111 647 zł, czyli **mniej**, niż bank pożyczył. Poprawna rata musi być większa od $K/n = 7\,500$ zł.

### Pomyłka 9: stopa roczna albo liczba lat w czynniku

Te same dane. Stopa 12% i 5 okresów: rata 41 611,46 zł. Stopa 3% i 5 okresów: 32 753,19 zł. Stopa 12% i 20 okresów: 20 081,82 zł. Poprawnie 10 082,36 zł. Tak samo jak przy oszczędzaniu, w odpowiedziach pojawiają się właśnie te kombinacje.

### Pomyłka 10: „równe raty są tańsze”

Pierwsza rata równa jest niższa niż pierwsza malejąca, stąd wrażenie taniości. Przy tej samej stopie i okresie suma odsetek jest w ratach równych **większa**, bo kapitał spłaca się wolniej. W zadaniu 2 różnica wynosi 33 328 zł.

### Pomyłka 11: pominięcie prowizji w koszcie efektywnym

W zadaniu 4 ktoś dodaje $10\%+3\% = 13\%$. Prawidłowo dzielisz przez kwotę **otrzymaną**: 13,40%. Koszt jest wyższy, bo odsetki płacisz także od pieniędzy, których nie ma w wypłaconej kwocie.

## Do zapamiętania

- Odsetki w racie: saldo przed ratą razy stopa za okres.
- Przed ratą $j$ zapłacono $j-1$ rat, zostało $n-j+1$.
- „Kapitałowych”: stała część kapitałowa, malejące odsetki, liczysz proporcją.
- „Kapitałowo-odsetkowych”: stała suma, rosnąca część kapitałowa, liczysz rentą.
- Kwota kredytu z odsetek: $\frac{O_j}{i}\cdot\frac{n}{n-j+1}$.
- Kredyt w ratach równych jest wartością bieżącą renty: $K=A\cdot a$.
- Rata równa jest zawsze większa od $K/n$, a suma rat większa od $K$.
- Pytanie o okres: wynik w ratach zamieniasz na lata.
- Raty miesięczne: stopa przez 12. Kwartalne: przez 4. Półroczne: przez 2.
- Odsetki łącznie są niższe przy ratach malejących: $K\,i\,\frac{n+1}{2}$.
- Odsetki w pierwszej racie są w obu metodach takie same.
- Prowizja podnosi koszt efektywny ponad stopę nominalną.
