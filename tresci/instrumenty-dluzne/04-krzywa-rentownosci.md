---
tytul: "Krzywa rentowności i struktura terminowa stóp"
dzial: "Analiza i wycena instrumentów dłużnych"
temat: "Struktura terminowa stóp procentowych"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
  - "Decyzja RPP z grudnia 2026, https://bank.pl/decyzja-rpp-stopy-procentowe-w-grudniu-26-na-niezmienionym-poziomie/"
---

# Krzywa rentowności i struktura terminowa stóp

## Czym jest krzywa rentowności

Krzywa rentowności pokazuje rentowność obligacji o takim samym ryzyku kredytowym, najczęściej skarbowych, w zależności od czasu do wykupu.

| Kształt | Opis | Zwykłe odczytanie |
|---|---|---|
| Normalna (rosnąca, **normal**) | długie stopy wyższe od krótkich | oczekiwany wzrost gospodarczy lub inflacji, premia za termin |
| Płaska (**flat**) | stopy podobne | okres przejściowy, niepewność |
| Odwrócona (malejąca, **inverted**) | krótkie stopy wyższe od długich | oczekiwane obniżki stóp, często zapowiedź spowolnienia |
| Garbata (**humped**) | najwyższe stopy średnioterminowe | oczekiwany wzrost, a potem spadek stóp |

## Stopa spot i stopa forward

**Stopa spot** $s_n$ to rentowność obligacji zerokuponowej na $n$ lat. **Stopa forward** $f$ to stopa uzgodniona dziś na okres w przyszłości. Bez okazji do arbitrażu inwestycja na 2 lata musi dać tyle samo co inwestycja na rok z zagwarantowanym przedłużeniem:

$$(1+s_2)^2 = (1+s_1)(1+f_{1{,}2})$$

Ogólnie, dla okresu od roku $a$ do $b$:

$$f_{a,b} = \left(\frac{(1+s_b)^b}{(1+s_a)^a}\right)^{\frac{1}{b-a}}-1$$

Gdy krzywa spot rośnie, stopy forward leżą nad nią. Gdy maleje, pod nią.

**Bootstrapping** to wyznaczanie stóp spot po kolei z cen obligacji kuponowych: znając $s_1$, z obligacji dwuletniej liczymy $s_2$ i tak dalej.

## Teorie kształtu krzywej

**Teoria czystych oczekiwań.** Stopa długa jest średnią oczekiwanych stóp krótkich. Krzywa rosnąca oznacza, że rynek oczekuje wzrostu stóp, a malejąca, że spadku. Stopa forward jest prognozą przyszłej stopy.

**Teoria preferencji płynności.** Inwestorzy wolą krótkie terminy, więc za dłuższe żądają premii. Krzywa zwykle rośnie nawet wtedy, gdy nikt nie oczekuje zmiany stóp. Stopa forward to oczekiwana stopa plus premia.

**Teoria segmentacji rynku.** Uczestnicy działają tylko w swoich segmentach, np. banki w krótkim, a zakłady ubezpieczeń i fundusze emerytalne w długim. Każdy segment ma własny popyt i podaż, dlatego krzywa może mieć dowolny kształt.

**Teoria preferowanego obszaru (habitat).** Łagodniejsza wersja segmentacji: inwestor opuści swój segment, jeśli dostanie odpowiednią premię.

## Co wpływa na kształt

- polityka banku centralnego, najsilniej na krótki koniec (stopa referencyjna NBP w grudniu 2026 wynosi 3,75%),
- oczekiwana inflacja i wzrost gospodarczy, silniej na długi koniec,
- podaż obligacji skarbowych, czyli potrzeby pożyczkowe państwa,
- popyt inwestorów, w tym zagranicznych i banku centralnego (skup aktywów obniża długi koniec),
- premia za ryzyko i płynność.

## Zadania z rozwiązaniem

**Zadanie 1.** $s_1=4\%$, $s_2=5\%$. Jaka jest stopa forward na drugi rok?

$1{,}05^2/1{,}04-1 =$ **6,01%**.

**Zadanie 2.** $s_1=4\%$, $s_3=5{,}5\%$. Średnioroczna stopa forward na lata 2 i 3?

$\sqrt{1{,}055^3/1{,}04}-1 =$ **6,26%**.

**Zadanie 3.** Obligacja dwuletnia o nominale 100 zł i kuponie 6% kosztuje 101 zł. Roczna stopa spot to 5%. Wyznacz $s_2$.

1. Kupon po roku: $6/1{,}05 = 5{,}71$ zł.
2. Na drugi rok zostaje $101-5{,}71 = 95{,}29$ zł.
3. $s_2 = \sqrt{106/95{,}29}-1 =$ **5,47%**.

**Zadanie 4.** Roczna stopa wynosi dziś 5%, a rynek oczekuje, że za rok będzie wynosić 3%. Jaka jest stopa dwuletnia według teorii czystych oczekiwań i jaki kształt ma krzywa?

$\sqrt{1{,}05\cdot1{,}03}-1 =$ **4,00%**. Jest niższa od rocznej, więc krzywa jest odwrócona.

## Typowe błędy

- Wyliczanie stopy forward przez zwykłe odejmowanie, bez potęg.
- Uznanie, że krzywa rosnąca zawsze oznacza oczekiwany wzrost stóp. Tak jest tylko w teorii czystych oczekiwań. W teorii preferencji płynności wystarczy premia.
- Rysowanie jednej krzywej z obligacji o różnym ryzyku kredytowym.

## Do zapamiętania

- Krzywa odwrócona: krótkie stopy wyższe od długich, oczekiwane obniżki.
- Forward wynika ze stóp spot przez brak arbitrażu.
- Czyste oczekiwania: bez premii. Płynność: premia rośnie z terminem. Segmentacja: osobne rynki.
