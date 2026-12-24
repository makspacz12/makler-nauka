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

Obligacja jest warta tyle, ile dziś warte są jej przyszłe płatności. $C$ to kupon za okres, $N$ nominał, $y$ stopa rentowności za okres, $n$ liczba okresów.

$$P = \sum_{t=1}^{n}\frac{C}{(1+y)^t}+\frac{N}{(1+y)^n}$$

Kupony tworzą rentę, więc szybciej liczy się tak:

$$P = C\cdot\frac{1-(1+y)^{-n}}{y}+\frac{N}{(1+y)^n}$$

Obligacja zerokuponowa ma tylko jedną płatność:

$$P = \frac{N}{(1+y)^n}$$

Obligacja wieczysta: $P = C/y$.

Gdy kupon wypłaca się $m$ razy w roku, kupon i rentowność dzielimy przez $m$, a liczbę lat mnożymy przez $m$.

## Trzy miary stopy zwrotu

**Stopa nominalna (kuponowa)** to kupon roczny podzielony przez nominał. Nie zależy od ceny rynkowej.

**Bieżąca stopa zwrotu (current yield)** odnosi kupon do ceny. Pomija zysk lub stratę przy wykupie:

$$CY = \frac{\text{kupon roczny}}{P}$$

**Stopa zwrotu do wykupu (YTM)** to stopa, przy której wartość bieżąca wszystkich płatności równa się cenie. Jest to IRR obligacji. Zostanie osiągnięta, jeżeli inwestor utrzyma obligację do wykupu, emitent zapłaci wszystko w terminie, a kupony uda się reinwestować po stopie równej YTM.

Przybliżenie YTM bez kalkulatora finansowego:

$$YTM \approx \frac{C+\frac{N-P}{n}}{\frac{N+P}{2}}$$

**YTC (yield to call)** liczy się tak samo, ale do dnia możliwego wcześniejszego wykupu i do ceny wykupu.

## Zależności, które trzeba znać

| Cena | Relacja stóp |
|---|---|
| poniżej nominału (dyskonto) | kuponowa < bieżąca < YTM |
| równa nominałowi (par) | kuponowa = bieżąca = YTM |
| powyżej nominału (premia) | kuponowa > bieżąca > YTM |

Dalsze reguły:

1. Cena i rentowność poruszają się w przeciwnych kierunkach.
2. Zależność jest wypukła: spadek rentowności podnosi cenę mocniej, niż taki sam wzrost ją obniża.
3. Wraz ze zbliżaniem się wykupu cena dąży do nominału, jeżeli rentowność się nie zmienia (pull to par).
4. Im dłuższy termin i niższy kupon, tym większa procentowa zmiana ceny przy zmianie rentowności.

## Skąd bierze się zysk do wykupu

Zysk z obligacji kuponowej ma trzy źródła: kupony, zmianę ceny do nominału i **odsetki od odsetek** (interest on interest), czyli dochód z reinwestowania kuponów. Przy długich obligacjach to trzecie źródło bywa bardzo duże.

- **Ending wealth** (majątek końcowy): kwota z kuponów, ich reinwestycji i wykupu na koniec inwestycji.
- **Zrealizowana stopa zwrotu**: stopa, która zamienia cenę zakupu na majątek końcowy.

$$r = \sqrt[n]{\frac{\text{majątek końcowy}}{P}}-1$$

- **Yield illusion** (złudzenie rentowności): przekonanie, że YTM zawsze zostanie osiągnięta. Gdy kupony są reinwestowane po niższej stopie, zrealizowana stopa jest niższa od YTM.
- **Crossover** dla obligacji callable: cena lub rentowność, przy której YTM i YTC są równe. Przy cenie wyższej od tego punktu ostrożny inwestor patrzy na **YTC**, przy niższej na **YTM**.

## Odsetki narosłe

Kupujący płaci sprzedającemu odsetki za czas od ostatniego kuponu:

$$AI = N\cdot c\cdot\frac{\text{dni od ostatniego kuponu}}{\text{dni w roku}}$$

$$\text{cena brudna} = \text{cena czysta}+AI$$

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

## Typowe błędy

- Użycie stopy kuponowej do dyskontowania zamiast rentowności.
- Traktowanie notowania 98,40 jako złotych. To procent wartości nominalnej.
- Zapomnienie o odsetkach narosłych przy rozliczeniu.
- Założenie, że YTM jest gwarantowana. Zależy od reinwestycji kuponów i utrzymania do wykupu. Wyjątkiem co do reinwestycji jest zerokuponowa.

## Do zapamiętania

- Cena obligacji to wartość bieżąca kuponów i nominału.
- Cena rośnie, gdy rentowność spada, i odwrotnie.
- Dyskonto: kupon < bieżąca < YTM. Premia: odwrotnie.
- Na giełdzie widać cenę czystą, płaci się brudną.
