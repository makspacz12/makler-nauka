---
tytul: "Duration, zmodyfikowany duration i wypukłość"
dzial: "Analiza i wycena instrumentów dłużnych"
temat: "Duration i convexity"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Duration, zmodyfikowany duration i wypukłość

## Duration Macaulaya

Duration to średni czas oczekiwania na pieniądze z obligacji, ważony wartością bieżącą płatności. Wyrażamy go w latach.

$$D = \frac{\sum_{t=1}^{n} t\cdot\frac{CF_t}{(1+y)^t}}{P}$$

Mechanicznie: policz wartość bieżącą każdej płatności, pomnóż ją przez czas, zsumuj i podziel przez cenę.

Dla obligacji zerokuponowej $D=n$, bo jest tylko jedna płatność. Dla kuponowej $D<n$. Dla obligacji wieczystej:

$$D_\infty = \frac{1+y}{y}$$

## Od czego zależy duration

| Gdy rośnie | Duration |
|---|---|
| termin do wykupu | zwykle rośnie |
| kupon | maleje |
| rentowność (YTM) | maleje |
| częstotliwość wypłat kuponu | maleje |

Obligacja zmiennokuponowa ma duration zbliżony do czasu do najbliższej zmiany kuponu.

## Zmodyfikowany duration

Mówi, o ile procent zmieni się cena, gdy rentowność zmieni się o 1 punkt procentowy.

$$MD = \frac{D}{1+y/m}$$

$$\frac{\Delta P}{P} \approx -MD\cdot\Delta y$$

Minus oznacza ruch w przeciwną stronę. $\Delta y$ podstawiamy ułamkiem: 50 punktów bazowych to 0,005.

Zmiana ceny w złotych przy ruchu o 1 punkt bazowy to wartość punktu bazowego (BPV, DV01):

$$BPV = MD\cdot P\cdot0{,}0001$$

## Wypukłość (convexity)

Duration przybliża krzywą prostą. Przy większych zmianach stóp prosta zaniża cenę, bo krzywa leży nad nią. Poprawia to wypukłość:

$$C = \frac{1}{P(1+y)^2}\sum_{t=1}^{n}\frac{t(t+1)\,CF_t}{(1+y)^t}$$

$$\frac{\Delta P}{P} \approx -MD\cdot\Delta y+\frac{1}{2}\,C\,(\Delta y)^2$$

Drugi składnik dla zwykłej obligacji jest zawsze dodatni. Dlatego przy tym samym duration i rentowności lepsza jest obligacja o większej wypukłości: zyska więcej przy spadku stóp i straci mniej przy wzroście. Niektóre źródła wliczają czynnik ½ w definicję wypukłości, więc sprawdź wzór podany w zadaniu.

**Od czego zależy wypukłość.** Rośnie z terminem do wykupu, maleje ze wzrostem kuponu i maleje ze wzrostem rentowności.

**Co robi samo duration.** Przy spadku stóp **zaniża** wzrost ceny, a przy wzroście stóp **zawyża** jej spadek. W obu przypadkach prawdziwa cena jest wyższa od szacunku.

**Upływ czasu.** Między kuponami duration spokojnie maleje. W dniu wypłaty odsetek lekko **rośnie**, bo znika najbliższa płatność, która obniżała średnią.

## Duration portfela i immunizacja

Duration portfela to średnia duration składników, ważona ich wartością rynkową:

$$D_p = \sum w_i D_i$$

Immunizacja polega na dobraniu portfela tak, aby jego duration był równy horyzontowi inwestycji. Wtedy niewielka, równoległa zmiana stóp nie zagraża osiągnięciu celu. Po każdej zmianie stóp i upływie czasu portfel trzeba dopasować ponownie.

## Zadania z rozwiązaniem

**Zadanie 1.** Obligacja 3-letnia, nominał 1 000 zł, kupon 8% roczny, rentowność 10%. Policz duration i MD.

| $t$ | Płatność | Wartość bieżąca | $t\cdot PV$ |
|---|---|---|---|
| 1 | 80 | 72,73 | 72,73 |
| 2 | 80 | 66,12 | 132,23 |
| 3 | 1080 | 811,42 | 2 434,26 |
| Suma | | 950,26 | 2 639,22 |

1. $D = 2\,639{,}22/950{,}26 =$ **2,777 roku**.
2. $MD = 2{,}777/1{,}10 =$ **2,525**.

**Zadanie 2.** O ile zmieni się jej cena, gdy rentowność wzrośnie o 1 pp.?

1. Z duration: $-2{,}525\cdot0{,}01 =$ **−2,52%**.
2. Wypukłość wynosi 8,940, poprawka to $0{,}5\cdot8{,}940\cdot0{,}01^2 = 0{,}0447\%$.
3. Razem: −2,480%. Dokładnie, z ponownej wyceny: −2,481%.

**Zadanie 3.** Zobowiązanie przypada za 5 lat. Masz obligacje zerokuponowe 3- i 8-letnie. Jakie udziały zapewnią immunizację?

1. $3w+8(1-w)=5$.
2. $w = 3/5 = 0{,}6$.
3. **60% w 3-letnich i 40% w 8-letnich**.

**Zadanie 4.** Portfel wart 10 mln zł ma MD 4,5. Ile straci przy wzroście stóp o 20 punktów bazowych?

$10\,000\,000\cdot4{,}5\cdot0{,}002 =$ **90 000 zł**.

## Typowe błędy

- Używanie duration Macaulaya zamiast zmodyfikowanego do zmiany ceny.
- Podstawienie 1 zamiast 0,01 za punkt procentowy.
- Zgubienie minusa.
- Ważenie duration portfela nominałem zamiast wartością rynkową.
- Przekonanie, że wyższy kupon wydłuża duration. Jest odwrotnie.

## Do zapamiętania

- Zerokuponowa: duration równy terminowi do wykupu.
- Duration rośnie z terminem, a maleje z kuponem i rentownością.
- $\Delta P/P\approx-MD\cdot\Delta y$, a wypukłość dodaje dodatnią poprawkę.
- Przewidujesz spadek stóp: wydłużaj duration. Przewidujesz wzrost: skracaj.
- Immunizacja: duration portfela równy horyzontowi.
