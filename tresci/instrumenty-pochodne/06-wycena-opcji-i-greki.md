---
tytul: "Wycena opcji: parytet put-call, model dwumianowy, Black-Scholes-Merton i greki"
dzial: "Analiza instrumentów pochodnych"
temat: "Modele wyceny opcji"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Wycena opcji: parytet put-call, model dwumianowy, Black-Scholes-Merton i greki

## Granice ceny i parytet put-call

Opcja europejska na instrument bez dywidendy spełnia:

$$c \ge \max(S-Ke^{-rT};\,0)\qquad p \ge \max(Ke^{-rT}-S;\,0)$$

Dwa portfele, call z gotówką $Ke^{-rT}$ oraz put z akcją, dają w dniu wygaśnięcia to samo. Muszą więc kosztować tyle samo:

$$c+K e^{-rT} = p+S$$

To **parytet put-call** dla opcji europejskich o tym samym $K$ i terminie. Przy stopie dywidendy $q$ w miejsce $S$ wstawiamy $S e^{-qT}$. Przy kapitalizacji rocznej $e^{-rT}$ zastępujemy przez $1/(1+r)^T$.

Amerykańskiej opcji call na akcję bez dywidendy nie opłaca się wykonywać przed terminem, więc jest warta tyle co europejska. Dla opcji put wcześniejsze wykonanie może się opłacać.

## Model dwumianowy (Coxa-Rossa-Rubinsteina)

W jednym okresie cena rośnie do $Su$ albo spada do $Sd$. Prawdopodobieństwo **neutralne względem ryzyka** nie jest prognozą, tylko narzędziem wyceny:

$$p = \frac{e^{r\Delta t}-d}{u-d}$$

$$c = e^{-r\Delta t}\,\bigl[p\,c_u+(1-p)\,c_d\bigr]$$

Przy kapitalizacji okresowej w miejsce $e^{r\Delta t}$ wstawiamy $1+r$. Brak arbitrażu wymaga $d<1+r<u$.

Parametry CRR ze zmienności:

$$u = e^{\sigma\sqrt{\Delta t}}\qquad d = \frac{1}{u}$$

Współczynnik zabezpieczenia, czyli liczba akcji na jedną opcję:

$$\Delta = \frac{c_u-c_d}{Su-Sd}$$

Przy wielu okresach liczymy od końca drzewa do początku. Dla opcji amerykańskiej w każdym węźle bierzemy większą z dwóch wartości: z dyskontowania i z natychmiastowego wykonania.

## Model Blacka-Scholesa-Mertona

$$c = S\,N(d_1)-K e^{-rT}N(d_2)$$

$$p = K e^{-rT}N(-d_2)-S\,N(-d_1)$$

$$d_1 = \frac{\ln(S/K)+(r+\sigma^2/2)\,T}{\sigma\sqrt{T}}\qquad d_2 = d_1-\sigma\sqrt{T}$$

$N(d)$ to dystrybuanta rozkładu normalnego. $N(d_2)$ to prawdopodobieństwo (neutralne względem ryzyka) wykonania opcji call, a $N(d_1)$ to jej delta.

Założenia: cena ma rozkład logarytmiczno-normalny, zmienność i stopa są stałe, nie ma dywidend (w podstawowej wersji), kosztów transakcyjnych i podatków, handel jest ciągły, krótka sprzedaż dozwolona, a opcja europejska. Oczekiwana stopa zwrotu akcji we wzorze **nie występuje**.

**Uśmiech zmienności (volatility smile).** Model zakłada jedną stałą zmienność. W praktyce zmienność implikowana wyliczona z cen opcji ITM i OTM bywa wyższa niż dla ATM, więc wykres względem ceny wykonania przypomina uśmiech. To dowód, że założenia modelu nie są w pełni spełnione.

## Greki

| Współczynnik | Mierzy zmianę premii przy zmianie | Long call | Long put |
|---|---|---|---|
| **Delta** | ceny instrumentu bazowego | od 0 do 1 | od −1 do 0 |
| **Gamma** | tempo zmiany delty | dodatnia | dodatnia |
| **Theta** | upływu czasu | zwykle ujemna | zwykle ujemna |
| **Vega** | zmienności | dodatnia | dodatnia |
| **Rho** | stopy wolnej od ryzyka | dodatnie | ujemne |

$$\Delta_{call} = N(d_1)\qquad \Delta_{put} = N(d_1)-1$$

Gamma i vega są największe dla opcji ATM. Wystawca ma wszystkie znaki odwrotne.

**Delta hedging**: na $n$ wystawionych opcji call z deltą $\Delta$ trzeba kupić $n\cdot\Delta$ akcji. Zabezpieczenie trzeba odnawiać, bo delta się zmienia (mierzy to gamma).

## Zadania z rozwiązaniem

**Zadanie 1. Parytet.** $S=100$, $K=95$, $T=0{,}5$, $r=4\%$ (ciągła), call kosztuje 9 zł. Ile kosztuje put?

$p = 9+95e^{-0{,}02}-100 =$ **2,12 zł**.

**Zadanie 2. Jeden okres.** Akcja kosztuje 50 zł, wzrośnie do 60 zł lub spadnie do 45 zł, stopa za okres 4%. Call z $K=52$?

1. $u=1{,}2$, $d=0{,}9$, $p = (1{,}04-0{,}9)/0{,}3 = 0{,}4667$.
2. Wypłaty: 8 zł i 0 zł.
3. $c = 0{,}4667\cdot8/1{,}04 =$ **3,59 zł**.
4. Delta: $8/15 = 0{,}5333$.

**Zadanie 3. Dwa okresy.** $S=100$, $u=1{,}1$, $d=0{,}9$, stopa za okres 2%, put z $K=100$.

1. $p=(1{,}02-0{,}9)/0{,}2=0{,}6$.
2. Ceny końcowe: 121, 99, 81. Wypłaty put: 0, 1, 19 zł.
3. Węzeł górny: $0{,}4\cdot1/1{,}02 = 0{,}3922$. Węzeł dolny: $(0{,}6\cdot1+0{,}4\cdot19)/1{,}02 = 8{,}0392$.
4. Put europejski: **3,38 zł**.
5. Put amerykański: w dolnym węźle natychmiastowe wykonanie daje $100-90=10$ zł, więcej niż 8,04 zł. Wartość: **4,15 zł**.

**Zadanie 4. BSM.** $S=100$, $K=100$, $r=5\%$, $\sigma=20\%$, $T=1$.

1. $d_1 = (0+0{,}07)/0{,}2 = 0{,}35$, $d_2=0{,}15$.
2. $N(0{,}35)=0{,}6368$, $N(0{,}15)=0{,}5596$.
3. $c = 100\cdot0{,}6368-100e^{-0{,}05}\cdot0{,}5596 =$ **10,45 zł**.
4. Z parytetu $p =$ **5,57 zł**.

**Zadanie 5. Delta.** Akcja wzrosła z 60 do 62 zł, a opcja call z 3,40 do 4,50 zł. Oszacuj deltę.

$1{,}10/2 =$ **0,55**.

## Typowe błędy

- Wstawianie do modelu dwumianowego prognozowanych prawdopodobieństw.
- Zapominanie o dyskontowaniu ceny wykonania w parytecie.
- Stosowanie parytetu do opcji amerykańskich jako równości.
- Podawanie dodatniej delty dla long put.
- Mylenie wykonania przed terminem: ma sens dla amerykańskiego put, a dla call bez dywidendy nie.

## Do zapamiętania

- $c+Ke^{-rT}=p+S$.
- Wycena neutralna względem ryzyka: oczekiwana wypłata zdyskontowana stopą wolną od ryzyka.
- $N(d_1)$ to delta call, $N(d_2)$ prawdopodobieństwo wykonania.
- Long opcji: dodatnie gamma i vega, zwykle ujemna theta.
