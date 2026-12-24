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

## Oczekiwana stopa zwrotu

Przyszłej stopy nie znamy, więc opisujemy ją scenariuszami. Wartość oczekiwana to średnia ważona prawdopodobieństwem:

$$E(R) = \sum p_i R_i$$

Z danych historycznych używamy zwykłej średniej arytmetycznej.

## Wariancja i odchylenie standardowe

Ryzyko mierzymy rozrzutem wyników wokół średniej. Wariancja to średni kwadrat odchylenia, a odchylenie standardowe to jej pierwiastek, wyrażony w tych samych jednostkach co stopa zwrotu.

$$\sigma^2 = \sum p_i\,\bigl(R_i-E(R)\bigr)^2\qquad \sigma = \sqrt{\sigma^2}$$

Dla próby z danych historycznych dzielimy przez $n-1$:

$$s^2 = \frac{\sum (R_i-\bar R)^2}{n-1}$$

Dla całej populacji dzielimy przez $n$. Gdy zadanie tego nie precyzuje, sprawdź, który wynik jest wśród odpowiedzi.

**Semiodchylenie** liczy tylko odchylenia w dół. Lepiej odpowiada intuicji, że ryzykiem jest strata.

## Współczynnik zmienności

Pokazuje ryzyko na jednostkę dochodu. Im niższy, tym lepiej.

$$CV = \frac{\sigma}{E(R)}$$

## Kowariancja i korelacja

Kowariancja mówi, czy dwa aktywa poruszają się razem:

$$cov(A,B) = \sum p_i\,(R_{A,i}-E(R_A))(R_{B,i}-E(R_B))$$

Trudno ją interpretować, bo zależy od skali. Dlatego dzielimy ją przez odchylenia i otrzymujemy korelację, zawsze od −1 do 1:

$$\rho_{AB} = \frac{cov(A,B)}{\sigma_A\,\sigma_B}$$

$\rho=1$: ruch idealnie zgodny. $\rho=0$: brak zależności liniowej. $\rho=-1$: ruch idealnie przeciwny.

## Beta

Mierzy wrażliwość aktywa na zmiany całego rynku $M$:

$$\beta_A = \frac{cov(R_A,R_M)}{\sigma_M^2} = \rho_{AM}\,\frac{\sigma_A}{\sigma_M}$$

Beta rynku wynosi 1. Akcja z betą 1,5 średnio zmienia się 1,5 raza mocniej niż rynek (agresywna), a z betą 0,6 słabiej (defensywna).

## Klasyfikacja ryzyka

- **Systematyczne (rynkowe)**: dotyczy wszystkich, np. stopy procentowe, inflacja, polityka. Nie da się go usunąć dywersyfikacją.
- **Niesystematyczne (specyficzne)**: dotyczy jednej spółki lub branży, np. awaria, strajk, błąd zarządu. Można je zredukować.
- Według źródła: rynkowe, kredytowe, płynności, operacyjne, prawne, walutowe, polityczne, finansowe (zadłużenie), biznesowe.

W pytaniach KNF **ryzyko rynkowe** oznacza zwykle ryzyko **stopy procentowej, kursu walutowego i cen**. Ryzyko płynności i ryzyko niewypłacalności (default) wymienia się jako osobne rodzaje.

## Rozkład normalny i VaR

W rozkładzie normalnym około 68% wyników mieści się w odległości 1 odchylenia od średniej, 95% w odległości około 2, a 99,7% około 3.

**Wartość zagrożona (VaR)** to strata, której z danym prawdopodobieństwem nie przekroczymy w danym czasie:

$$VaR = V\,(z\,\sigma-\mu)$$

Dla ufności 95% $z=1{,}645$, dla 99% $z=2{,}326$. Ryzyko skaluje się z pierwiastkiem czasu:

$$\sigma_T = \sigma_1\sqrt{T}$$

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

## Typowe błędy

- Mylenie wariancji z odchyleniem i brak pierwiastka.
- Ważenie odchyleń zamiast ich kwadratów.
- Skalowanie zmienności mnożeniem przez $T$ zamiast przez $\sqrt T$.
- Twierdzenie, że korelacja zero oznacza niezależność. Wyklucza tylko zależność liniową.

## Do zapamiętania

- Odchylenie mierzy ryzyko całkowite, a beta tylko systematyczne.
- $\rho$ leży między −1 a 1.
- $\beta=cov/\sigma_M^2$, beta rynku to 1, a aktywa wolnego od ryzyka 0.
- Współczynnik zmienności pozwala porównać inwestycje o różnych zyskach.
