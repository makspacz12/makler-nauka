---
tytul: "Statystyka dla inwestora: oczekiwany zysk i miary ryzyka"
dzial: "Strategie inwestycyjne"
temat: "Ryzyko i stopa zwrotu"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Statystyka dla inwestora: oczekiwany zysk i miary ryzyka

KNF sprawdza z tej lekcji głównie dwie rzeczy: **która miara mierzy rozproszenie** oraz **jak klasyfikuje się rodzaje ryzyka**. Rachunki z kowariancją i betą wracają w pytaniach o CAPM, więc warto je tu opanować od podstaw.

## Oczekiwana stopa zwrotu

Przyszłej stopy nie znamy, więc opisujemy ją scenariuszami. Wartość oczekiwana to średnia ważona prawdopodobieństwem:

$$E(R) = \sum p_i R_i$$

Z danych historycznych używamy zwykłej średniej arytmetycznej.

Prawdopodobieństwa muszą sumować się do 1. Wartość oczekiwana nie musi być żadnym z możliwych wyników: akcja, która da +30% albo −10% z równą szansą, ma oczekiwaną stopę 10%, choć 10% nigdy nie wypadnie. To środek ciężkości, a nie prognoza konkretnego roku.

**Przykład 1.** Trzy scenariusze: +25% (prawdopodobieństwo 0,25), +8% (0,60), −12% (0,15). $E(R)=6{,}25+4{,}80-1{,}80=$ **9,25%**.

**Dwie średnie z historii.** Arytmetyczna szacuje wynik następnego roku, geometryczna mówi, jak naprawdę rósł kapitał. Po roku +50% i roku −50% arytmetyczna wynosi 0%, a z 100 zł zostało 75 zł, czyli średnio −13,40% rocznie. Geometryczna nigdy nie przekracza arytmetycznej, a różnica rośnie ze zmiennością.

## Wariancja i odchylenie standardowe

Ryzyko mierzymy rozrzutem wyników wokół średniej. Wariancja to średni kwadrat odchylenia, a odchylenie standardowe to jej pierwiastek, wyrażony w tych samych jednostkach co stopa zwrotu.

$$\sigma^2 = \sum p_i\,\bigl(R_i-E(R)\bigr)^2\qquad \sigma = \sqrt{\sigma^2}$$

Dlaczego kwadraty? Zwykłe odchylenia w górę i w dół znoszą się do zera. Podniesienie do kwadratu usuwa znak i mocniej karze duże odchylenia.

Dla próby z danych historycznych dzielimy przez $n-1$:

$$s^2 = \frac{\sum (R_i-\bar R)^2}{n-1}$$

Dla całej populacji dzielimy przez $n$. Gdy zadanie tego nie precyzuje, sprawdź, który wynik jest wśród odpowiedzi.

**Przykład 2. Odchylenie z próby.** Stopy roczne: 6%, 12%, −3%, 9%.

1. Średnia: $24/4=6\%$.
2. Odchylenia: 0, 6, −9, 3. Kwadraty: 0, 36, 81, 9. Suma: 126.
3. Wariancja z próby: $126/3=42$, odchylenie **6,48%**.
4. Dla populacji: $126/4=31{,}5$, odchylenie 5,61%.

**Semiodchylenie** liczy tylko odchylenia w dół. Lepiej odpowiada intuicji, że ryzykiem jest strata.

## Współczynnik zmienności

Pokazuje ryzyko na jednostkę dochodu. Im niższy, tym lepiej.

$$CV = \frac{\sigma}{E(R)}$$

Jest **miarą dyspersji** możliwych stóp zwrotu względem oczekiwanej stopy. Używa się go, gdy porównywane inwestycje mają różne zyski, bo samo $\sigma$ faworyzuje te o niskim dochodzie.

**Przykład 3.** Fundusz obligacji: zysk 5%, $\sigma=4\%$. Fundusz akcji: zysk 12%, $\sigma=9\%$. Odchylenie wskazuje obligacje jako bezpieczniejsze, ale $CV$ wynosi **0,80** i **0,75**. Na każdy punkt zysku akcje niosą tu nieco mniej ryzyka.

Gdy oczekiwany zysk jest bliski zera lub ujemny, $CV$ traci sens i nie należy go używać.

**Co jest miarą rozproszenia, a co miarą zwrotu:**

| Miary rozproszenia (ryzyka) | Miary zwrotu |
|---|---|
| wariancja | stopa zwrotu ważona czasem |
| odchylenie standardowe | średnia historyczna stopa zwrotu |
| współczynnik zmienności | realna stopa wolna od ryzyka |
| semiodchylenie, rozstęp | oczekiwana stopa zwrotu |

Stopa ważona czasem (time-weighted) brzmi technicznie, ale mówi, ile zarobiono, a nie jak bardzo wyniki się wahały.

## Kowariancja i korelacja

Kowariancja mówi, czy dwa aktywa poruszają się razem:

$$cov(A,B) = \sum p_i\,(R_{A,i}-E(R_A))(R_{B,i}-E(R_B))$$

Gdy oba aktywa są jednocześnie powyżej średniej albo jednocześnie poniżej, iloczyn jest dodatni. Gdy się rozmijają, ujemny. Trudno ją interpretować, bo zależy od skali. Dlatego dzielimy ją przez odchylenia i otrzymujemy korelację, zawsze od −1 do 1:

$$\rho_{AB} = \frac{cov(A,B)}{\sigma_A\,\sigma_B}$$

$\rho=1$: ruch idealnie zgodny. $\rho=0$: brak zależności liniowej. $\rho=-1$: ruch idealnie przeciwny.

**Przykład 4.** Kowariancja 0,018, $\sigma_A=25\%$, $\sigma_B=12\%$. $\rho=\frac{0{,}018}{0{,}25\cdot0{,}12}=$ **0,60**. Te same dane w procentach: kowariancja 180 (w %²), $180/(25\cdot12)=0{,}6$. Zamiana ułamków na procenty mnoży kowariancję i wariancję przez 10 000, a nie przez 100.

## Beta

Mierzy wrażliwość aktywa na zmiany całego rynku $M$:

$$\beta_A = \frac{cov(R_A,R_M)}{\sigma_M^2} = \rho_{AM}\,\frac{\sigma_A}{\sigma_M}$$

Beta rynku wynosi 1. Akcja z betą 1,5 średnio zmienia się 1,5 raza mocniej niż rynek (agresywna), a z betą 0,6 słabiej (defensywna). Beta ujemna, rzadka, oznacza ruch przeciwny do rynku.

| | $\sigma$ | $\beta$ |
|---|---|---|
| Jakie ryzyko | całkowite | systematyczne |
| Punkt odniesienia | własna średnia | rynek |
| Jednostka | procent | liczba bez jednostki |
| Aktywo wolne od ryzyka | 0 | 0 |

**Przykład 5. Duża zmienność, mała beta.** Spółka poszukująca złota: $\sigma=50\%$, korelacja z rynkiem 0,2, $\sigma_M=20\%$. $\beta=0{,}2\cdot50/20=$ **0,5**. Kurs skacze, ale prawie niezależnie od rynku. W dobrze zdywersyfikowanym portfelu taka spółka dokłada mało ryzyka.

## Klasyfikacja ryzyka

- **Systematyczne (rynkowe)**: dotyczy wszystkich, np. stopy procentowe, inflacja, polityka. Nie da się go usunąć dywersyfikacją.
- **Niesystematyczne (specyficzne)**: dotyczy jednej spółki lub branży, np. awaria, strajk, błąd zarządu. Można je zredukować.
- Według źródła: rynkowe, kredytowe, płynności, operacyjne, prawne, walutowe, polityczne, finansowe (zadłużenie), biznesowe.

W pytaniach KNF **ryzyko rynkowe** oznacza zwykle ryzyko **stopy procentowej, kursu walutowego i cen**. Ryzyko płynności i ryzyko niewypłacalności (default) wymienia się jako osobne rodzaje.

| Ryzyko | Na czym polega | Co do niego należy |
|---|---|---|
| **rynkowe** (market) | zmiana parametrów rynku | stopa procentowa, kurs walutowy, ceny akcji, **ceny towarów** |
| **kredytowe** (credit) | dłużnik nie zapłaci lub jego wiarygodność spadnie | **niedotrzymanie warunków (default)**, obniżenie ratingu, wzrost spreadu |
| **płynności** (liquidity) | nie da się szybko sprzedać bez straty na cenie albo brakuje gotówki | płynność rynku, płynność finansowania |
| **operacyjne** | ludzie, systemy, procedury | awaria, błąd, oszustwo |
| **polityczne** | decyzje władz | nacjonalizacja, ograniczenia przepływu kapitału |

Ważne rozróżnienie: „rynkowe” ma dwa znaczenia. W teorii portfela to synonim systematycznego. W zarządzaniu ryzykiem to ryzyko zmiany cen i stóp. Pytania z listą „stopa procentowa, płynność, kurs, default” używają drugiego znaczenia.

**Sytuacja 1. Jedna obligacja, trzy ryzyka.** Kupujesz obligacje spółki w euro. Stopy rosną i cena spada: ryzyko **rynkowe**. Euro tanieje: też **rynkowe**. Spółka nie płaci odsetek: **kredytowe**. Chcesz sprzedać, a w arkuszu nie ma kupujących: **płynności**.

## Rozkład normalny i VaR

W rozkładzie normalnym około 68% wyników mieści się w odległości 1 odchylenia od średniej, 95% w odległości około 2, a 99,7% około 3.

**Przykład 6.** Średnia 8%, $\sigma=15\%$. W około 68% lat stopa mieści się między −7% a 23%, a w około 95% między −22% a 38%. Wynik niższy niż −7% zdarza się średnio w 16% lat, bo pozostałe 32% dzieli się po równo na oba końce.

**Wartość zagrożona (VaR)** to strata, której z danym prawdopodobieństwem nie przekroczymy w danym czasie:

$$VaR = V\,(z\,\sigma-\mu)$$

Dla ufności 95% $z=1{,}645$, dla 99% $z=2{,}326$. Ryzyko skaluje się z pierwiastkiem czasu:

$$\sigma_T = \sigma_1\sqrt{T}$$

Skąd pierwiastek? Przy niezależnych dniach dodają się **wariancje**, a nie odchylenia. Wariancja z $T$ dni jest $T$ razy większa, więc odchylenie $\sqrt T$ razy.

VaR nie jest maksymalną stratą. 95% VaR równy 20 000 zł oznacza, że przeciętnie w 5 dniach na 100 strata będzie **większa**, i nie mówi o ile.

## Jak pyta o to KNF

- **„Która miara jest miarą dyspersji”**: szukaj odchylenia, wariancji albo współczynnika zmienności. Wszystko z „rate of return” w nazwie to miara zwrotu.
- **„Które ryzyko nie należy do rynkowego”**: płynność albo niedotrzymanie warunków. Ceny towarów należą do rynkowego.
- **„Częścią którego ryzyka jest default”**: kredytowego.
- Kowariancja i wariancja rynku podane jako ułamki dziesiętne, np. 0,042, prowadzą zawsze do bety: dziel wprost, niczego nie pierwiastkując.

## Zadania z rozwiązaniem

**Zadanie 1.** Scenariusze akcji: hossa 30% (prawdopodobieństwo 0,3), stabilizacja 10% (0,5), bessa −20% (0,2). Policz $E(R)$, $\sigma$ i $CV$.

1. $E(R)=0{,}3\cdot30+0{,}5\cdot10+0{,}2\cdot(-20)=$ **10%**.
2. $\sigma^2 = 0{,}3\cdot20^2+0{,}5\cdot0^2+0{,}2\cdot(-30)^2 = 300$ (w %²).
3. $\sigma=\sqrt{300}=$ **17,32%**.
4. $CV=$ **1,73**.

**Zadanie 2.** Stopy akcji A: 4%, 8%, 12%, a rynku: 2%, 6%, 13%. Policz kowariancję z próby i betę.

1. Średnie: 8% i 7%.
2. Kowariancja: $\frac{(-4)(-5)+0\cdot(-1)+4\cdot6}{2}=22$.
3. Wariancja rynku: $\frac{25+1+36}{2}=31$.
4. $\beta = 22/31 =$ **0,71**.

**Zadanie 3.** Dzienna zmienność portfela 1 mln zł to 1,2%, średnia zero. Jaki jest 10-dniowy VaR 99%?

$1\,000\,000\cdot2{,}326\cdot0{,}012\cdot\sqrt{10} =$ **88 265 zł**.

**Zadanie 4.** Zmienność miesięczna 5%. Jaka jest roczna? $5\%\cdot\sqrt{12}=$ **17,32%**.

## Typowe błędy

### Pomyłka 1: wariancja podana jako odchylenie

W zadaniu 1 zdający kończy na 300 albo na 3%, bo 300 w %² to 0,03 w ułamku. Odchylenie to dopiero pierwiastek: 17,32%. Kontrola: $\sigma$ powinna być podobnej wielkości co typowe odchylenie od średniej, tu 20 i 30 punktów.

### Pomyłka 2: ważenie odchyleń zamiast kwadratów

$0{,}3\cdot20+0{,}5\cdot0+0{,}2\cdot(-30)=0$. Średnie odchylenie ze znakiem jest **zawsze** równe zero, więc niczego nie mierzy. Najpierw podnieś do kwadratu, potem zważ.

### Pomyłka 3: skalowanie przez $T$ zamiast przez $\sqrt T$

W zadaniu 3 dałoby to 279 120 zł zamiast 88 265 zł, trzykrotnie za dużo. W zadaniu 4 roczna zmienność wyniosłaby 60%.

### Pomyłka 4: korelacja zero jako niezależność

Niech $B=A^2$, a $A$ przyjmuje −1, 0 i 1 z równą szansą. $B$ zależy całkowicie od $A$, a korelacja wynosi 0, bo zależność nie jest prostą. Zero wyklucza tylko związek **liniowy**.

### Pomyłka 5: beta liczona z odchyleniem rynku zamiast wariancji

Kowariancja 0,03, $\sigma_M=20\%$. Poprawnie: $0{,}03/0{,}04=0{,}75$. Z odchyleniem: $0{,}03/0{,}20=0{,}15$. Podaną **wariancję** wstawiasz wprost, podane **odchylenie** podnosisz do kwadratu.

### Pomyłka 6: ryzyko płynności w ryzyku rynkowym

„Płynność to cecha rynku, więc ryzyko rynkowe”. Rynkowe dotyczy zmiany **poziomu** cen, stóp i kursów. Płynność dotyczy tego, czy w ogóle da się zawrzeć transakcję. W odpowiedziach z cyframi rzymskimi usuń płynność i default, a zostaw stopy, kursy, akcje i towary.

### Pomyłka 7: default jako ryzyko płynności

Spółka nie zapłaciła, bo zabrakło jej pieniędzy, więc zdający wybiera płynność. Dla **wierzyciela** jest to jednak ryzyko kredytowe: nie dostał swoich pieniędzy. Klasyfikuje się z punktu widzenia inwestora.

### Pomyłka 8: wysoka zmienność oznacza wysoką betę

Spółka z przykładu 5 ma $\sigma=50\%$ i betę 0,5. Beta zależy także od korelacji. Bez niej, z samego ilorazu odchyleń, wyszłoby błędne $50/20=2{,}5$.

### Pomyłka 9: VaR jako najgorszy możliwy wynik

„VaR 99% to 88 tys. zł, więc więcej nie stracę”. Przeciętnie raz na sto okresów strata będzie wyższa, i to czasem znacznie. VaR wyznacza **próg**, a nie dno.

## Do zapamiętania

- $E(R)$ to średnia ważona prawdopodobieństwem.
- Wariancja to średni kwadrat odchylenia, $\sigma$ to jej pierwiastek.
- Próba: dziel przez $n-1$. Populacja: przez $n$.
- $CV=\sigma/E(R)$ jest miarą dyspersji i pozwala porównać inwestycje o różnych zyskach.
- TWR i średnia stopa to miary zwrotu, a nie ryzyka.
- Odchylenie mierzy ryzyko całkowite, a beta tylko systematyczne.
- $\rho$ leży między −1 a 1.
- $\beta=cov/\sigma_M^2$, beta rynku to 1, a aktywa wolnego od ryzyka 0.
- Ryzyko rynkowe: stopy procentowe, kursy walut, ceny akcji i towarów.
- Default to część ryzyka kredytowego.
- Ryzyko płynności to osobna kategoria.
- Zmienność skaluje się przez $\sqrt T$.
- 68%, 95% i 99,7%: jedno, dwa i trzy odchylenia.
