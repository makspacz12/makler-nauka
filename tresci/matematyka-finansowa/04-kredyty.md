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

## Raty z równymi częściami kapitałowymi (malejące)

W każdym okresie spłacamy tyle samo kapitału: kwotę kredytu $K$ dzielimy przez liczbę rat $n$.

$$\text{część kapitałowa} = \frac{K}{n}$$

Saldo przed ratą numer $j$ to $K\cdot\frac{n-j+1}{n}$, a zatem odsetki w racie $j$:

$$O_j = K\cdot\frac{n-j+1}{n}\cdot i$$

Raty maleją, bo maleją odsetki. Suma odsetek wynosi:

$$O = K\, i\,\frac{n+1}{2}$$

## Raty o równych kwotach (annuitetowe)

Rata $A$ jest stała. Na początku składa się głównie z odsetek, a z czasem rośnie część kapitałowa. Kwota kredytu to wartość bieżąca renty z dołu, więc:

$$A = K\cdot\frac{i}{1-(1+i)^{-n}}$$

Saldo po spłacie $j$ rat to wartość bieżąca rat, które zostały:

$$S_j = A\cdot\frac{1-(1+i)^{-(n-j)}}{i}$$

Część kapitałowa rośnie w postępie geometrycznym. W racie $j$ wynosi:

$$C_j = A\,(1+i)^{-(n-j+1)}$$

## Oprocentowanie nominalne i efektywne

Nominalne to stopa z umowy. Efektywne uwzględnia częstotliwość spłat i kapitalizacji, a w szerszym ujęciu także prowizje i inne koszty. Jeżeli bank pobiera prowizję, kredytobiorca dostaje do ręki mniej, a spłaca tyle samo, dlatego koszt efektywny jest wyższy. Szuka się go jako stopy, przy której wartość bieżąca rat równa się kwocie faktycznie otrzymanej. RRSO opiera się na tej samej zasadzie.

## Zadania z rozwiązaniem

**Zadanie 1.** Kredyt 84 000 zł, 84 raty miesięczne, równe części kapitałowe, 6% rocznie. Podaj odsetki i całą ratę numer 43.

1. Część kapitałowa: $84\,000/84 = 1\,000$ zł.
2. Przed ratą 43 spłacono 42 raty, saldo to $84\,000-42\,000 = 42\,000$ zł.
3. Odsetki: $42\,000\cdot0{,}06/12 =$ **210,00 zł**.
4. Rata: **1 210,00 zł**.

**Zadanie 2.** Kredyt 200 000 zł na 20 lat, 7,2% rocznie, równe raty miesięczne.

1. $i=0{,}006$, $n=240$.
2. $A = 200\,000\cdot\frac{0{,}006}{1-1{,}006^{-240}} =$ **1 574,70 zł**.
3. Pierwsza rata: odsetki $200\,000\cdot0{,}006=1\,200$ zł, kapitał 374,70 zł.
4. Suma odsetek: $240A-200\,000 =$ **177 927,66 zł**.
5. Dla porównania przy ratach malejących: $200\,000\cdot0{,}006\cdot241/2 =$ 144 600,00 zł.

**Zadanie 3.** Stać cię na 10 000 zł co pół roku, z dołu, przez 12 lat przy 8% rocznie. Jaki to kredyt?

$i=0{,}04$, $n=24$, $K = 10\,000\cdot15{,}2470 =$ **152 469,63 zł**.

**Zadanie 4.** Kredyt 10 000 zł na rok, spłata jednorazowa z odsetkami 10%, prowizja 3% potrącona z góry. Koszt efektywny?

1. Do ręki: 9 700 zł. Do oddania: 11 000 zł.
2. $11\,000/9\,700-1 =$ **13,40%**.

## Typowe błędy

- Liczenie salda po racie zamiast przed ratą. Odsetki w racie $j$ zależą od salda po racie $j-1$.
- Przekonanie, że raty równe są tańsze. Przy tej samej stopie i okresie suma odsetek jest w nich większa, bo kapitał spłaca się wolniej.
- Pominięcie prowizji w koszcie efektywnym.

## Do zapamiętania

- Raty malejące: stała część kapitałowa, malejące odsetki.
- Raty równe: stała suma, rosnąca część kapitałowa.
- Kredyt w ratach równych jest wartością bieżącą renty.
- Odsetki łącznie są niższe przy ratach malejących.
