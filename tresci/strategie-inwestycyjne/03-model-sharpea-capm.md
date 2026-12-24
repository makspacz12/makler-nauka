---
tytul: "Model jednowskaźnikowy Sharpe'a, CAPM, CML i SML"
dzial: "Strategie inwestycyjne"
temat: "Model Sharpe'a i CAPM"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Model jednowskaźnikowy Sharpe'a, CAPM, CML i SML

## Model jednowskaźnikowy

Markowitz wymaga bardzo wielu kowariancji. Sharpe zauważył, że akcje poruszają się razem głównie dlatego, że reagują na ten sam rynek:

$$R_i = \alpha_i+\beta_i R_M+\varepsilon_i$$

Wykres tej zależności to **linia charakterystyczna papieru (SCL)**. Beta to jej nachylenie, alfa punkt przecięcia z osią, a $\varepsilon$ odchylenie losowe spółki.

$$\alpha_i = \bar R_i-\beta_i\bar R_M$$

Ryzyko całkowite dzieli się na dwie części:

$$\sigma_i^2 = \beta_i^2\sigma_M^2+\sigma_{\varepsilon i}^2$$

Pierwsza to ryzyko systematyczne, a druga specyficzne. Udział pierwszej w całości to współczynnik determinacji:

$$R^2 = \frac{\beta_i^2\sigma_M^2}{\sigma_i^2} = \rho_{iM}^2$$

Kowariancja dwóch akcji w tym modelu: $cov(i,j)=\beta_i\beta_j\sigma_M^2$. Liczba danych: Markowitz potrzebuje $n(n+3)/2$ parametrów, a Sharpe $3n+2$.

$$\beta_p = \sum w_i\beta_i$$

## CAPM

CAPM odpowiada na pytanie, jakiej stopy należy wymagać za dane ryzyko.

$$E(R_i) = R_f+\beta_i\,\bigl(E(R_M)-R_f\bigr)$$

$R_f$ to stopa wolna od ryzyka, $E(R_M)-R_f$ premia za ryzyko rynkowe. Rynek nagradza tylko ryzyko systematyczne, bo specyficznego można się pozbyć za darmo.

**Założenia:** inwestorzy mają awersję do ryzyka i jednakowe oczekiwania, pożyczają i lokują po stopie $R_f$, nie ma podatków, kosztów transakcyjnych ani inflacji, aktywa są doskonale podzielne, informacja jest darmowa, a nikt sam nie wpływa na ceny.

## CML a SML

| | CML (linia rynku kapitałowego) | SML (linia rynku papierów wartościowych) |
|---|---|---|
| Oś pozioma | odchylenie standardowe $\sigma$ | beta |
| Dotyczy | tylko portfeli efektywnych | każdego aktywa i portfela |
| Nachylenie | $\frac{E(R_M)-R_f}{\sigma_M}$ | $E(R_M)-R_f$ |

$$E(R_p) = R_f+\frac{E(R_M)-R_f}{\sigma_M}\,\sigma_p$$

Na CML leżą kombinacje aktywa wolnego od ryzyka i portfela rynkowego. Na lewo od portfela rynkowego część pieniędzy jest ulokowana bez ryzyka, a na prawo inwestor dodatkowo pożycza.

**Przesunięcia SML.** Nachylenie SML to premia rynkowa $R_M-R_f$. Gdy inwestorzy stają się mniej skłonni do ryzyka, premia rośnie i linia jest **bardziej stroma**. Zmiana inflacji lub stopy realnej **przesuwa** całą linię równolegle. Zmiana bety jednej spółki to ruch **wzdłuż** linii.

## Niedowartościowanie i przewartościowanie

$$\alpha = \text{prognozowana stopa zwrotu}-\text{stopa wymagana z CAPM}$$

- $\alpha>0$: aktywo leży **nad** SML, jest **niedowartościowane**, kupuj.
- $\alpha<0$: leży **pod** SML, jest **przewartościowane**, sprzedaj.

Wyższa prognozowana stopa oznacza zbyt niską dzisiejszą cenę, stąd „nad linią” to „za tanio”.

## Rozszerzenia

**Model APT** dopuszcza wiele czynników ryzyka: $E(R_i)=R_f+\sum b_{ik}\lambda_k$. **Model Famy i Frencha** dodaje do rynku czynnik wielkości spółki i relacji wartości księgowej do rynkowej.

## Zadania z rozwiązaniem

**Zadanie 1.** $R_f=4\%$, $E(R_M)=10\%$, beta 1,3. Stopa wymagana? Analityk prognozuje 11%.

1. $4+1{,}3\cdot6=$ **11,8%**.
2. $\alpha=11-11{,}8=-0{,}8$ pp. Akcja jest **przewartościowana**.

**Zadanie 2.** Kowariancja akcji z rynkiem 0,024, odchylenie rynku 20%, $R_f=3\%$, $E(R_M)=9\%$. Stopa wymagana?

1. $\beta=0{,}024/0{,}04=0{,}6$.
2. $3+0{,}6\cdot6=$ **6,6%**.

**Zadanie 3.** Akcja: $\sigma=30\%$, $\beta=1{,}2$, rynek $\sigma=20\%$. Podziel ryzyko.

1. Systematyczne: $1{,}44\cdot400=576$.
2. Całkowite: 900. Specyficzne: 324, czyli odchylenie **18%**.
3. $R^2 = 576/900=$ **64%**.

**Zadanie 4.** Jak uzyskać portfel efektywny o ryzyku 12%, gdy $\sigma_M=20\%$, $R_f=4\%$, $E(R_M)=10\%$?

1. Udział portfela rynkowego: $12/20=60\%$, reszta bez ryzyka.
2. Zysk: $4+0{,}3\cdot12=$ **7,6%**.

## Typowe błędy

- Podstawienie $E(R_M)$ w miejsce premii $E(R_M)-R_f$. Sprawdź, czy zadanie podaje stopę rynku, czy premię.
- Mylenie CML ($\sigma$) z SML (beta).
- Uznanie aktywa nad SML za przewartościowane.
- Kwadrat odchylenia: $\sigma_M=20\%$ daje wariancję 0,04, a nie 0,4.

## Do zapamiętania

- Ryzyko całkowite = systematyczne + specyficzne (w wariancjach).
- CAPM: $R_f+\beta\cdot$ premia rynkowa.
- Na CML tylko portfele efektywne, na SML wszystko.
- Nad SML: niedowartościowane. Pod SML: przewartościowane.
