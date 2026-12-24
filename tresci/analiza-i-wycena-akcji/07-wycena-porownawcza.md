---
tytul: "Wycena porównawcza, czyli mnożnikowa"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Wycena porównawcza"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Wycena porównawcza, czyli mnożnikowa

Metody porównawcze są w praktyce **najczęściej stosowane** i **najprostsze w rozumowaniu**. Na egzaminie pojawiają się zwykle w pytaniach o klasyfikację metod wyceny, a sama umiejętność liczenia mnożników wraca przy rekomendacjach i raportach analitycznych.

## Idea

Podobne spółki powinny być podobnie wyceniane. Bierzemy mnożnik z grupy porównawczej i przykładamy go do wyników naszej spółki.

$$\text{wartość} = \text{mnożnik grupy}\cdot\text{wielkość finansowa spółki}$$

Tak samo wycenia się mieszkanie: cena metra w okolicy razy powierzchnia, a potem poprawka za piętro i remont.

Kroki: dobór spółek (branża, wielkość, wzrost, ryzyko), policzenie mnożników, wybór mediany lub średniej, zastosowanie, ewentualna premia lub dyskonto. **Mediana** jest odporna na wartości skrajne. Można porównywać z cenami giełdowymi (porównania rynkowe) albo cenami przejęć (porównania transakcyjne, które zawierają premię za kontrolę).

Mnożniki opierają się na danych z **trzech źródeł**: rachunku wyników (zysk, EBITDA, sprzedaż), bilansu (wartość księgowa, dług) i przepływów pieniężnych. Tym różnią się od metod majątkowych, które korzystają z samego bilansu.

## Gdzie jest miejsce tej metody wśród innych

| Metoda | Grupa |
|---|---|
| P/E (cena do zysku), E/BV, EV/EBITDA, P/S, P/CF | porównawcze (mnożnikowe) |
| wartość księgowa, skorygowana księgowa, odtworzeniowa, likwidacyjna | majątkowe |
| model Gordona, FCFF, FCFE/ECF, CCF, APV | dochodowe |
| klasyczna, UEC, pośrednia, bezpośrednia | mieszane |

**Sytuacja 1. Pułapka z wartością księgową.** W pytaniu stoją obok siebie „mnożnik wartość kapitału własnego do wartości księgowej (E/BV)” i „metoda skorygowanej wartości księgowej”. Obie nazwy zawierają wartość księgową. Pierwsza to metoda **porównawcza**, bo potrzebuje cen innych spółek. Druga jest **majątkowa**, bo przelicza pozycje własnego bilansu na wartości rynkowe. Pytaj, czy do obliczenia potrzebna jest inna spółka. Jeżeli tak, metoda jest porównawcza.

## Mnożniki kapitału własnego

$$P/E = \frac{\text{cena akcji}}{EPS}$$

Z modelu Gordona wynika, od czego zależy (wersja na przyszły zysk):

$$\frac{P_0}{EPS_1} = \frac{1-b}{r-g}$$

P/E rośnie z tempem wzrostu, a spada z ryzykiem. Nie ma sensu przy stracie i zależy od zadłużenia.

**Przykład 1. Dlaczego podobne spółki mają różne P/E.** Obie wypłacają 50% zysku i mają $r=11\%$. Spółka A rośnie o 6%, B o 3%. Uzasadnione P/E: $0{,}5/0{,}05=$ **10** i $0{,}5/0{,}08=$ **6,25**. A jest droższa, ale nie przewartościowana. Dlatego grupę dobiera się także pod względem wzrostu.

$$PEG = \frac{P/E}{g\cdot100}$$

PEG uwzględnia wzrost w prosty sposób. P/E 18 przy wzroście zysku o 15% daje 1,2, a P/E 12 przy wzroście 5% daje 2,4. Pierwsza spółka jest tańsza względem swojego wzrostu, choć ma wyższe P/E.

**P/CF (cena do przepływów pieniężnych)**: trudniej nim manipulować niż zyskiem. Najprostszy przepływ to zysk netto plus amortyzacja.

**P/BV (C/WK)**: stosowany głównie do banków i firm o dużym majątku. W pytaniach pojawia się też jako E/BV, gdzie $E$ to rynkowa wartość kapitału własnego.

$$\frac{P}{BV} = \frac{ROE-g}{r-g}$$

Gdy $ROE=r$, wskaźnik wynosi 1. Wtedy spółka zarabia dokładnie tyle, ile wymaga inwestor, więc nie ma powodu płacić więcej, niż w nią włożono.

**Przykład 2. Uzasadnione P/BV banku.** ROE 14%, $r=11\%$, $g=4\%$. $\frac{14-4}{11-4}=$ **1,43**. Gdyby ROE spadło do 9%, wskaźnik wyniósłby $5/7=0{,}71$, czyli kurs poniżej wartości księgowej. To nie musi być okazja: rynek może trafnie zakładać niską rentowność.

**P/S**: cena do sprzedaży, użyteczny przy stratach. Stopa dywidendy: przy spółkach dywidendowych.

## Mnożniki wartości firmy

$$EV = \text{kapitalizacja}+\text{dług}-\text{gotówka}+\text{udziały mniejszości}$$

- **EV/EBIT**: porównuje spółki o różnym zadłużeniu.
- **EV/EBITDA**: dodatkowo niweluje różnice w amortyzacji. Nie pokazuje różnic w nakładach inwestycyjnych.
- **EV/Sprzedaż**.

Dlaczego dług się dodaje, a gotówkę odejmuje? Kto przejmuje całą firmę, przejmuje jej kredyty, ale dostaje też jej konto bankowe. EV to rzeczywisty koszt przejęcia działalności.

**Przykład 3. Ten sam biznes, inny dług.** Dwie firmy mają EBIT 100 mln zł i wartość firmy 1 000 mln zł. A nie ma długu, B ma 600 mln zł długu na 7%. Podatek 19%.

| | A | B |
|---|---|---|
| wartość kapitału własnego | 1 000 | 400 |
| odsetki | 0 | 42 |
| zysk netto | 81,00 | 46,98 |
| P/E | 12,35 | 8,51 |
| EV/EBIT | 10,00 | 10,00 |

P/E sugeruje, że B jest dużo tańsza. EV/EBIT pokazuje, że działalność jest wyceniona tak samo. Różnicę zrobiło finansowanie.

Zasada spójności: licznik i mianownik muszą dotyczyć tych samych dawców kapitału. Zysk netto należy do akcjonariuszy, więc idzie w parze z ceną. EBIT należy do wszystkich, więc z EV.

| W mianowniku | Kto z tego korzysta | Właściwy licznik |
|---|---|---|
| zysk netto, wartość księgowa, zysk + amortyzacja | akcjonariusze | cena lub kapitalizacja |
| EBIT, EBITDA, przepływ FCFF | wszyscy dawcy kapitału | EV |
| sprzedaż | wszyscy | poprawniej EV, w praktyce także cena |

## Jak pyta o to KNF

- **Klasyfikacja z cyframi rzymskimi**: wskaż metody porównawcze. Prawidłowe są te, które są ilorazem rynkowej ceny lub wartości i wielkości finansowej. Nazwy „bezpośrednia” i „pośrednia” oznaczają metody **mieszane**, a nie porównywanie wprost z rynkiem.
- **Zdania prawda czy fałsz**: prawdziwe jest, że metody porównawcze nazywa się mnożnikowymi, że są najprostsze i najczęściej stosowane oraz że korzystają z rachunku wyników, bilansu i przepływów.
- **Obliczenia**: przy mnożniku EV dane o długu, gotówce i liczbie akcji podano po to, żeby przejść do wartości akcji. Jeżeli mnożnikiem jest P/E, dług w treści jest zbędny.

## Zadania z rozwiązaniem

**Zadanie 1. P/E.** Zysk netto 24 mln zł, 10 mln akcji, wskaźniki grupy: 11, 13, 14, 35.

1. Mediana: $(13+14)/2=13{,}5$. Średnia 18,25 jest zawyżona przez jedną spółkę.
2. $EPS=2{,}40$ zł.
3. Wartość: $13{,}5\cdot2{,}40=$ **32,40 zł**.

**Zadanie 2. EV/EBITDA.** EBITDA 80 mln zł, mnożnik 7, dług 150 mln zł, gotówka 30 mln zł, 20 mln akcji.

1. $EV=560$ mln zł.
2. Kapitał własny: $560-120=440$ mln zł.
3. **22,00 zł na akcję**.

**Zadanie 3.** Uzasadnione P/E przy stopie wypłaty 50%, $r=12\%$, $g=6\%$?

$0{,}5/0{,}06=$ **8,33**.

**Zadanie 4. EV od kursu.** Kurs 45 zł, 12 mln akcji, dług 210 mln zł, gotówka 60 mln zł, udziały mniejszości 20 mln zł, EBITDA 118,5 mln zł. EV/EBITDA?

1. Kapitalizacja: $45\cdot12=540$ mln zł.
2. $EV=540+210-60+20=710$ mln zł.
3. $710/118{,}5=$ **5,99**.

**Zadanie 5. Dyskonto za płynność.** Mediana P/E spółek giełdowych to 12. Wyceniasz spółkę niegiełdową o zysku 5 mln zł i uznajesz 20% dyskonta za brak płynności. Wartość: $12\cdot5\cdot0{,}8=$ **48 mln zł**.

## Typowe błędy

### Pomyłka 1: EV podzielone od razu przez liczbę akcji

W zadaniu 2 zdający liczy $560/20=28$ zł zamiast 22 zł. EV obejmuje pieniądze banków. Zanim podzielisz, odejmij dług netto. Znak rozpoznawczy: w treści podano dług i gotówkę.

### Pomyłka 2: gotówka dodana zamiast odjętej

$560-150-30=380$ mln zł, czyli 19 zł na akcję. Przy przejściu z EV do kapitału własnego dług odejmuje się, a gotówkę **dodaje**. Przy przejściu z kapitalizacji do EV znaki są odwrotne.

### Pomyłka 3: łączenie EV z zyskiem netto

$EV$ 560 mln zł i zysk netto 40 mln zł dają „mnożnik 14”, który niczego nie mierzy: w liczniku są wszyscy, w mianowniku tylko akcjonariusze. Dwie identyczne firmy o różnym długu miałyby różne wartości.

### Pomyłka 4: średnia przy wartościach skrajnych

W zadaniu 1 średnia 18,25 daje $18{,}25\cdot2{,}40=43{,}80$ zł, o ponad 11 zł za dużo. Jedna spółka z chwilowo niskim zyskiem ma P/E 35 i psuje wynik całej grupy. Mediany nie zmieniłaby nawet wartość 350.

### Pomyłka 5: niskie P/E to okazja

P/E 5 może oznaczać, że rynek spodziewa się spadku zysków albo że zysk zawierał jednorazową sprzedaż majątku. Zysk powtarzalny niższy o połowę zmienia P/E z 5 na 10. Najpierw sprawdź jakość zysku.

### Pomyłka 6: ujemne P/E uznane za bardzo niskie

Spółka ze stratą 2 zł na akcję i kursem 20 zł ma „P/E −10”. Nie jest tańsza od spółki z P/E 8. Przy stracie mnożnik nie ma sensu ekonomicznego i nie wchodzi do mediany. Użyj P/S albo EV/Sprzedaż.

### Pomyłka 7: skorygowana wartość księgowa zaliczona do porównawczych

Korekta do wartości rynkowych brzmi jak porównanie z rynkiem. Dotyczy jednak poszczególnych składników majątku tej samej spółki, więc metoda pozostaje majątkowa (sytuacja 1).

### Pomyłka 8: zły sens mediany przy parzystej liczbie spółek

Dla 11, 13, 14 i 35 zdający bierze 13 albo 14. Przy parzystej liczbie danych mediana to średnia dwóch środkowych: 13,5. Dane trzeba wcześniej **uporządkować** rosnąco.

## Do zapamiętania

- Metody porównawcze to inaczej mnożnikowe. Są najprostsze i najczęściej stosowane.
- P/E i E/BV to metody porównawcze, skorygowana wartość księgowa to majątkowa.
- P/E, P/BV, P/CF dają od razu wartość akcji. EV/EBIT i EV/EBITDA najpierw wartość firmy.
- EV = kapitalizacja + dług netto + mniejszości.
- Od EV do akcji: odejmij dług, dodaj gotówkę, podziel przez liczbę akcji.
- Licznik i mianownik muszą dotyczyć tych samych dawców kapitału.
- EV/EBITDA jest najmniej wrażliwy na zadłużenie i amortyzację.
- Uzasadnione P/E = $(1-b)/(r-g)$.
- P/BV = $(ROE-g)/(r-g)$, równe 1 przy $ROE=r$.
- Mediana chroni przed wartościami skrajnymi.
- Ceny przejęć zawierają premię za kontrolę.
- Mnożniki są szybkie i rynkowe, ale przejmują błędy wyceny całej grupy.
