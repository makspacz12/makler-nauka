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

Duration (czas trwania) to średni czas oczekiwania na pieniądze z obligacji, ważony wartością bieżącą płatności. Wyrażamy go w latach albo, ogólniej, w jednostkach czasu, którymi są okresy między płatnościami odsetek.

Wyobraź sobie wagę dźwigniową. Na osi czasu kładziesz ciężarki równe wartościom bieżącym płatności. Duration to punkt, w którym trzeba podeprzeć belkę, żeby była w równowadze. Przy obligacji zerokuponowej jest jeden ciężarek na końcu. Kupony dokładają małe ciężarki wcześniej i przesuwają punkt w lewo.

$$D = \frac{\sum_{t=1}^{n} t\cdot\frac{CF_t}{(1+y)^t}}{P}$$

Mechanicznie: policz wartość bieżącą każdej płatności, pomnóż ją przez czas, zsumuj i podziel przez cenę.

Dla obligacji zerokuponowej $D=n$, bo jest tylko jedna płatność. Dlatego duration takiej obligacji wyznacza się najłatwiej. Dla kuponowej $D<n$, bo część pieniędzy wraca wcześniej. Dla obligacji wieczystej:

$$D_\infty = \frac{1+y}{y}$$

**Przykład 1. Wieczysta.** Przy rentowności 5%: $1{,}05/0{,}05 =$ **21 lat**. Płatności nigdy się nie kończą, a mimo to średni czas oczekiwania jest skończony, bo odległe kwoty niewiele dziś ważą.

## Od czego zależy duration

| Gdy rośnie | Duration | Dlaczego |
|---|---|---|
| termin do wykupu | zwykle rośnie | nominał, czyli największa płatność, oddala się |
| kupon | maleje | więcej pieniędzy wraca wcześnie |
| rentowność (YTM) | maleje | odległe płatności tracą wagę najmocniej |
| częstotliwość wypłat kuponu | maleje | część odsetek przychodzi wcześniej |

Obligacja zmiennokuponowa ma duration zbliżony do czasu do najbliższej zmiany kuponu.

**Przykład 2. Cztery zmiany po kolei.** Baza: 10 lat, kupon 6% rocznie, rentowność 6%.

| Obligacja | Duration w latach |
|---|---|
| baza | 7,80 |
| termin 5 lat zamiast 10 | 4,47 |
| kupon 2% zamiast 6% | 8,96 |
| rentowność 9% zamiast 6% | 7,52 |
| kupon płacony co pół roku | 7,66 |
| zerokuponowa, 10 lat | 10,00 |

## Upływ czasu i wypłata kuponu

To jedno z najczęściej powtarzanych zdań w pytaniach KNF, więc warto je zrozumieć.

**Między kuponami.** Gdy w pewnym okresie nie ma płatności, a YTM się nie zmienia, wszystkie przepływy zbliżają się o tyle samo. Duration zmniejsza się **dokładnie o długość tego okresu**.

**W dniu wypłaty odsetek.** Ze średniej znika płatność, która była najbliżej, czyli miała termin zero. Średnia z pozostałych jest wyższa, więc duration **lekko rośnie**.

**Przykład 3. Skok w dniu kuponu.** Obligacja 3-letnia, kupon 8%, rentowność 10%.

1. Dziś duration wynosi 2,777 roku.
2. Po roku, tuż przed wypłatą kuponu: $2{,}777-1 = 1{,}777$.
3. Tuż po wypłacie zostaje obligacja 2-letnia o duration 1,925.
4. Wypłata podniosła duration o **0,147** roku.

Analogia: średni wiek grupy rośnie, gdy wychodzi z niej najmłodsza osoba. W długim okresie duration i tak maleje, bo spadki między kuponami są większe od skoków.

## Zmodyfikowany duration

Mówi, o ile procent zmieni się cena, gdy rentowność zmieni się o 1 punkt procentowy.

$$MD = \frac{D}{1+y/m}$$

$$\frac{\Delta P}{P} \approx -MD\cdot\Delta y$$

Minus oznacza ruch w przeciwną stronę. $\Delta y$ podstawiamy ułamkiem: 50 punktów bazowych to 0,005.

| Miara | Jednostka | Do czego służy |
|---|---|---|
| duration Macaulaya | czas (lata) | immunizacja, porównanie horyzontów |
| zmodyfikowany duration | liczba, „% ceny na 1 pp.” | szacowanie zmiany **ceny** |

Zmiana ceny w złotych przy ruchu o 1 punkt bazowy to wartość punktu bazowego (BPV, DV01):

$$BPV = MD\cdot P\cdot0{,}0001$$

**Przykład 4. Trzy kroki do zmiany ceny.** $D=6{,}5$ roku, YTM 4% (kapitalizacja roczna), rentowność spada o 30 pb., cena 1 020 zł.

1. $MD = 6{,}5/1{,}04 = 6{,}25$.
2. Zmiana: $+6{,}25\cdot0{,}003 = $ **+1,88%**.
3. W złotych: $1\,020\cdot0{,}01875 =$ 19,13 zł. $BPV = 0{,}638$ zł, a 30 punktów daje ten sam wynik.

## Wypukłość (convexity)

Duration przybliża krzywą prostą. Przy większych zmianach stóp prosta zaniża cenę, bo krzywa leży nad nią. Poprawia to wypukłość:

$$C = \frac{1}{P(1+y)^2}\sum_{t=1}^{n}\frac{t(t+1)\,CF_t}{(1+y)^t}$$

$$\frac{\Delta P}{P} \approx -MD\cdot\Delta y+\frac{1}{2}\,C\,(\Delta y)^2$$

Drugi składnik dla zwykłej obligacji jest zawsze dodatni. Dlatego przy tym samym duration i rentowności lepsza jest obligacja o większej wypukłości: zyska więcej przy spadku stóp i straci mniej przy wzroście. Niektóre źródła wliczają czynnik ½ w definicję wypukłości, więc sprawdź wzór podany w zadaniu.

**Co robi samo duration.** Przy spadku stóp **zaniża** (nie doszacowuje) wzrost ceny, a przy wzroście stóp **zawyża** (przeszacowuje) jej spadek. W obu przypadkach prawdziwa cena jest wyższa od szacunku.

**Przykład 5. Trzy ceny przy dużej zmianie.** Obligacja 10-letnia, kupon i rentowność 6%, cena 100 zł.

| Zmiana stopy | Samo duration | Z wypukłością | Dokładna cena |
|---|---|---|---|
| −2 pp. | 114,72 | 116,11 | 116,22 |
| +2 pp. | 85,28 | 86,67 | 86,58 |

Samo duration daje w obu wierszach cenę za niską. Poprawka z wypukłości przybliża ją do prawdziwej.

## Od czego zależy wypukłość

Tu KNF zastawia najlepszą pułapkę: dwa zdania o kuponie, które brzmią sprzecznie, a oba są prawdziwe. Wszystko zależy od tego, **co pozostaje stałe**.

| Zmiana | Co jest stałe | Wypukłość |
|---|---|---|
| dłuższy termin | kupon i stopa dochodu | **wyższa** |
| wyższa stopa dochodu | kupon i termin | **niższa** |
| wyższy kupon | **termin** i stopa dochodu | **niższa** |
| wyższy kupon | **duration** i stopa dochodu | **wyższa** |

**Dlaczego kupon działa w obie strony?** Wypukłość mierzy rozrzut płatności w czasie i ich odległość.

- Przy tym samym **terminie** wyższy kupon przyspiesza zwrot pieniędzy. Duration spada, a wraz z nim wypukłość.
- Przy tym samym **duration** obligacja z wyższym kuponem musi mieć **dłuższy** termin. Płatności są bardziej rozrzucone wokół średniej, a rozrzut zwiększa wypukłość.

**Przykład 6. Oba przypadki w liczbach.** Rentowność 8%.

| Porównanie | Obligacja | Duration | Wypukłość |
|---|---|---|---|
| ten sam termin | kupon 4%, 6 lat | 5,38 | 31,13 |
| ten sam termin | kupon 12%, 6 lat | 4,72 | 25,93 |
| to samo duration | zerokuponowa, 5 lat | 5,00 | 25,72 |
| to samo duration (ok.) | kupon 8%, 6 lat | 4,99 | 28,05 |

Przy wspólnym terminie wyższy kupon obniżył wypukłość. Przy wspólnym duration podniósł ją.

**Tempo zmian.** Wypukłość rośnie wraz z duration, i to **coraz szybciej**. Gdy duration maleje, wypukłość spada, ale **coraz wolniej**. Dla obligacji zerokuponowych przy rentowności 5%:

| Duration | 5 | 10 | 15 | 20 |
|---|---|---|---|---|
| Wypukłość | 27,2 | 99,8 | 217,7 | 381,0 |

Każde kolejne 5 lat dodaje więcej: 72,6, 117,9, 163,3. Idąc w drugą stronę, spadki są coraz mniejsze.

## Założenia i ograniczenia duration

- Zakłada **równoległe** przesunięcie krzywej dochodowości. W rzeczywistości krzywa może zmienić nachylenie lub wygięcie, a wtedy dwie obligacje o równym duration zachowają się różnie.
- Działa dobrze dla **małych** zmian stóp.
- Nie pasuje do obligacji z opcją call, bo ich przepływy same zależą od stóp. Mają one w pewnym zakresie ujemną wypukłość.

## Duration portfela i immunizacja

Duration portfela to średnia duration składników, ważona ich wartością rynkową:

$$D_p = \sum w_i D_i$$

Immunizacja polega na dobraniu portfela tak, aby jego duration był równy horyzontowi inwestycji. Wtedy niewielka, równoległa zmiana stóp nie zagraża osiągnięciu celu. Po każdej zmianie stóp i upływie czasu portfel trzeba dopasować ponownie.

**Przykład 7. Dlaczego to działa.** Obligacja 6-letnia, kupon 8%, rentowność 8%, cena 1 000 zł, duration 4,99, czyli prawie 5 lat. Horyzont 5 lat. Zaraz po zakupie stopa zmienia się i już taka zostaje.

| Stopa | Kupony z reinwestycją | Cena sprzedaży po 5 latach | Razem |
|---|---|---|---|
| 6% | 450,97 | 1 018,87 | 1 469,84 |
| 8% | 469,33 | 1 000,00 | 1 469,33 |
| 10% | 488,41 | 981,82 | 1 470,23 |

Suma prawie się nie zmienia, bo utrata na jednym składniku jest równoważona zyskiem na drugim.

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

**Zadanie 5. Duration portfela.** Obligacja A: wartość rynkowa 4 mln zł, duration 3. Obligacja B: 6 mln zł, duration 8. Duration portfela?

$0{,}4\cdot3+0{,}6\cdot8 =$ **6,0**. Wagi wynikają z wartości rynkowej, a nie z liczby sztuk ani nominału.

**Zadanie 6. Zmiana duration portfela.** Zarządzający spodziewa się podwyżek stóp i chce obniżyć duration tego portfela z 6 do 4. Jaki udział powinna mieć A?

1. $3w+8(1-w)=4$, więc $5w=4$.
2. $w=$ **80%**. Musi sprzedać część B za 4 mln zł i kupić A.

**Sytuacja 1. Wybór przy prognozie obniżek.** Spodziewasz się spadku stóp. Wybierasz obligacje o najdłuższym duration: **długie, z niskim kuponem**, w skrajnym przypadku zerokuponowe. Przy prognozie wzrostu stóp robisz odwrotnie: krótkie, z wysokim lub zmiennym kuponem.

## Jak pyta o to KNF

- **Zdanie o wypłacie odsetek** („oznacza spadek duration”) pojawia się wielokrotnie i jest **fałszywe**. Zdanie „duration zmniejsza się dokładnie o długość okresu bez płatności” jest **prawdziwe**.
- **Dwie obligacje A i B**: jedna cecha się różni, reszta taka sama. Sprawdź, o którą obligację pyta ostatnie zdanie. Często o tę o **krótszym** terminie lub **wyższej** stopie, czyli o niższej wypukłości.
- **Wypukłość a kupon**: przeczytaj nawias do końca. „Przy tym samym terminie” i „przy tym samym duration” dają przeciwne wyniki.
- **Duration i szacowanie ceny**: „nie doszacowuje spadku” jest fałszywe, „nie doszacowuje wzrostu” prawdziwe.
- Zdanie o „coraz szybszym tempie” sprawdź na liczbach z tabeli dla obligacji zerokuponowych.

## Typowe błędy

### Pomyłka 1: „wypłata odsetek skraca duration”

Rozumowanie: „odebrałem część pieniędzy, więc krócej czekam na resztę”. Znika jednak płatność **najbliższa**, a zostają dalsze. W przykładzie 3 duration skoczyło z 1,777 do 1,925. Skraca je **upływ czasu**, a nie sama wypłata.

### Pomyłka 2: duration kuponowej większe od terminu

Średnia ważona nie może przekroczyć największej ze składowych. Skoro ostatnia płatność jest po $n$ latach, duration wynosi najwyżej $n$. Równość zachodzi tylko dla zerokuponowej.

### Pomyłka 3: kupon i wypukłość bez czytania warunku

Kto zapamięta samo „wyższy kupon, niższa wypukłość”, odrzuci prawdziwe zdanie z warunkiem **tego samego duration**. Liczby z przykładu 6: przy duration około 5 zerokuponowa ma wypukłość 25,72, a kuponowa 28,05.

### Pomyłka 4: Macaulay zamiast zmodyfikowanego

$D=6{,}5$, YTM 4%, zmiana 0,3 pp. Bez dzielenia przez 1,04 wychodzi 1,95% zamiast 1,88%. Do **ceny** zawsze MD. Wskazówka: w zadaniu podano YTM, więc po coś jest potrzebna.

### Pomyłka 5: punkt procentowy wpisany jako 1

$MD=5$, wzrost stóp o 1 pp. Zapis $5\cdot1 = 5$, czyli „500%”, pokazuje, że trzeba wstawić 0,01. Przy punktach bazowych: 25 pb. to 0,0025, a nie 0,025.

### Pomyłka 6: zgubiony minus

Rentowność wzrosła, a w odpowiedziach stoi +4,8% i −4,8%. Wzrost stóp **obniża** cenę. Zanim policzysz, zapisz sam kierunek.

### Pomyłka 7: poprawka z wypukłości z niewłaściwym znakiem

Przy wzroście stóp ktoś odejmuje poprawkę, bo „cena spada”. $(\Delta y)^2$ jest zawsze dodatnie, więc dla zwykłej obligacji poprawkę się **dodaje**. W przykładzie 5 samo duration dało 85,28 zł, a z poprawką jest 86,67 zł, czyli bliżej prawdziwej ceny.

### Pomyłka 8: „duration nie doszacowuje spadku ceny”

Dla wzrostu o 2 pp. samo duration daje cenę 85,28, a prawdziwa to 86,58. Szacowany spadek jest **za duży**, czyli przeszacowany. Prosta leży pod krzywą po obu stronach.

### Pomyłka 9: czynnik ½ pominięty lub policzony dwa razy

$C=60$, zmiana 2 pp. Poprawka to $0{,}5\cdot60\cdot0{,}0004 = 1{,}2\%$. Bez połówki wychodzi 2,4%. Jeżeli zadanie podaje wypukłość już z połówką, nie dziel drugi raz.

### Pomyłka 10: wagi portfela z nominału

A: nominał 5 mln, wartość 4 mln. B: nominał 5 mln, wartość 6 mln. Wagi z nominału dają $0{,}5\cdot3+0{,}5\cdot8 = 5{,}5$ zamiast **6,0**.

### Pomyłka 11: „wyższy kupon wydłuża duration”

Więcej odsetek nie znaczy dłuższego czekania. Pieniądze wracają szybciej, więc duration **maleje**. W przykładzie 2 obniżenie kuponu z 6% do 2% wydłużyło je z 7,80 do 8,96 roku.

### Pomyłka 12: porównanie A i B od niewłaściwej strony

„A ma dłuższy termin, więc wypukłość jest wyższa” i zaznaczasz „wyższa”, a pytanie dotyczyło obligacji **B**. Ostatnie słowa pytania podkreśl jako pierwsze.

## Do zapamiętania

- Zerokuponowa: duration równy terminowi do wykupu. Kuponowa: zawsze mniejszy.
- Duration rośnie z terminem, a maleje z kuponem, rentownością i częstotliwością wypłat.
- Bez płatności i zmiany YTM duration maleje dokładnie o upływ czasu.
- Wypłata odsetek **lekko podnosi** duration.
- $\Delta P/P\approx-MD\cdot\Delta y$, a wypukłość dodaje dodatnią poprawkę $\frac12C(\Delta y)^2$.
- $MD=D/(1+y/m)$. Do ceny używasz MD, do horyzontu Macaulaya.
- Samo duration zaniża wzrost ceny i zawyża jej spadek.
- Wypukłość: rośnie z terminem, maleje ze stopą dochodu.
- Wyższy kupon: przy tym samym **terminie** wypukłość niższa, przy tym samym **duration** wyższa.
- Wypukłość rośnie z duration coraz szybciej, a spada coraz wolniej.
- Duration zakłada równoległe przesunięcie krzywej.
- Przewidujesz spadek stóp: wydłużaj duration. Przewidujesz wzrost: skracaj.
- Portfel: średnia ważona **wartością rynkową**.
- Immunizacja: duration portfela równy horyzontowi.
