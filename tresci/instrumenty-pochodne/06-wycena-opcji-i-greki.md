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

Wszystkie modele tej lekcji opierają się na jednym pomyśle: jeżeli dwa portfele dają w przyszłości **to samo w każdym przypadku**, muszą dziś kosztować tyle samo. Inaczej ktoś kupiłby tańszy, sprzedał droższy i zarobił bez ryzyka. To **zasada wyceny arbitrażowej**. Stosują ją i parytet put-call, i model dwumianowy, i model Blacka-Scholesa-Mertona.

## Granice ceny i parytet put-call

Opcja europejska na instrument bez dywidendy spełnia:

$$c \ge \max(S-Ke^{-rT};\,0)\qquad p \ge \max(Ke^{-rT}-S;\,0)$$

Górne granice są intuicyjne: prawo kupna akcji nie może być warte więcej niż sama akcja ($c\le S$), a prawo sprzedaży za $K$ nie więcej niż dzisiejsza wartość $K$ ($p\le Ke^{-rT}$).

Dwa portfele, call z gotówką $Ke^{-rT}$ oraz put z akcją, dają w dniu wygaśnięcia to samo:

| | Gdy $S_T>K$ | Gdy $S_T\le K$ |
|---|---|---|
| call + gotówka | wykonujesz call, masz akcję: $S_T$ | call wygasa, masz $K$ |
| put + akcja | put wygasa, masz akcję: $S_T$ | sprzedajesz przez put, masz $K$ |

Muszą więc kosztować tyle samo:

$$c+K e^{-rT} = p+S$$

To **parytet put-call** dla opcji europejskich o tym samym $K$ i terminie. Przy stopie dywidendy $q$ w miejsce $S$ wstawiamy $S e^{-qT}$. Przy kapitalizacji rocznej $e^{-rT}$ zastępujemy przez $1/(1+r)^T$.

**Przykład 1. Arbitraż na parytecie.** $S=100$ zł, $K=100$ zł, rok, stopa 5% (roczna), call kosztuje 9 zł, put 6 zł.

1. Lewa strona: $9+100/1{,}05=104{,}24$ zł. Prawa: $6+100=106$ zł. Prawa jest **droższa**.
2. Sprzedaj prawą (wystaw put, sprzedaj krótko akcję), kup lewą (kup call, ulokuj 95,24 zł).
3. Dziś zostaje $106-104{,}24=$ **1,76 zł**.
4. Za rok z lokaty masz 100 zł i za tę kwotę kupujesz akcję (przez call albo przez wystawiony put), którą oddajesz. Zysk z dnia dzisiejszego zostaje.

### Wykonanie przed terminem

Amerykańskiej opcji call na akcję **bez dywidendy** nie opłaca się wykonywać przed terminem, więc jest warta tyle co europejska. Wykonując, tracisz wartość czasową i płacisz $K$ wcześniej, niż musisz. Lepiej opcję sprzedać.

Dla opcji put wcześniejsze wykonanie może się opłacać: gdy akcja spadła prawie do zera, nie ma już na co czekać, a otrzymane $K$ można ulokować. Dla call na akcję **z dywidendą** wykonanie bywa opłacalne tuż przed odcięciem dywidendy.

## Model dwumianowy (Coxa-Rossa-Rubinsteina)

W jednym okresie cena rośnie do $Su$ albo spada do $Sd$. Zmiany są więc **skokowe** i mają rozkład **dwumianowy**.

### Skąd bierze się cena: portfel bez ryzyka

**Przykład 2.** Akcja kosztuje 50 zł, wzrośnie do 60 zł albo spadnie do 45 zł, stopa za okres 4%, call z $K=52$ zł.

1. Wypłaty z call: 8 zł albo 0 zł.
2. Ile akcji kupić na jedną wystawioną call, by wynik był pewny? $\Delta=(8-0)/(60-45)=0{,}5333$.
3. Przy wzroście: $0{,}5333\cdot60-8=24{,}00$ zł. Przy spadku: $0{,}5333\cdot45=24{,}00$ zł. **To samo**.
4. Pewne 24 zł za okres są dziś warte $24/1{,}04=23{,}08$ zł.
5. Akcje kosztowały $0{,}5333\cdot50=26{,}67$ zł, więc call musi kosztować $26{,}67-23{,}08=$ **3,59 zł**.

Ani razu nie padło pytanie, jak prawdopodobny jest wzrost. To najważniejsza własność modelu.

### Wzory z prawdopodobieństwem neutralnym względem ryzyka

Ten sam wynik daje szybszy zapis. Prawdopodobieństwo **neutralne względem ryzyka** nie jest prognozą, tylko narzędziem wyceny:

$$p = \frac{e^{r\Delta t}-d}{u-d}$$

$$c = e^{-r\Delta t}\,\bigl[p\,c_u+(1-p)\,c_d\bigr]$$

Przy kapitalizacji okresowej w miejsce $e^{r\Delta t}$ wstawiamy $1+r$. Brak arbitrażu wymaga $d<1+r<u$.

Parametry CRR ze zmienności:

$$u = e^{\sigma\sqrt{\Delta t}}\qquad d = \frac{1}{u}$$

Współczynnik zabezpieczenia, czyli liczba akcji na jedną opcję:

$$\Delta = \frac{c_u-c_d}{Su-Sd}$$

**Kierunek obliczeń.** Drzewo **buduje się** od dziś w przód, ale **opcję wycenia się od końca do początku**: najpierw wypłaty w dniu wygaśnięcia, potem cofanie się węzeł po węźle ze zdyskontowaną średnią. Dla opcji amerykańskiej w każdym węźle bierzemy większą z dwóch wartości: z dyskontowania i z natychmiastowego wykonania.

**Przykład 3. Parametry drzewa.** $\sigma=30\%$, okres 1/4 roku, $r=4\%$ (ciągła).

1. $u=e^{0{,}3\cdot0{,}5}=1{,}1618$, $d=1/u=0{,}8607$.
2. $p=(e^{0{,}01}-0{,}8607)/(1{,}1618-0{,}8607)=$ **0,4959**.

### Co model dwumianowy potrafi, a czego nie

| Zdanie | Prawda? |
|---|---|
| Wykorzystuje zasadę wyceny arbitrażowej | tak |
| Zakłada skokowe zmiany ceny i rozkład dwumianowy | tak |
| **Przybliża** model BSM; przy liczbie okresów dążącej do nieskończoności przechodzi w BSM | tak |
| Nadaje się do **każdej** opcji amerykańskiej: call i put, także na instrument z dochodem | tak |
| Łatwo rozszerza się na akcje z ciągłą stopą dywidendy (w $p$ zamiast $r$ wstawia się $r-q$) | tak |
| Delta, gamma i theta dają się oszacować wprost z wartości w węzłach | tak |
| Główny problem praktyczny to dobór $u$ i $d$ | tak |
| Zawodzi, gdy jedno z prawdopodobieństw jest bardzo małe lub **ujemne** | tak |
| W podstawowej postaci wycenia opcje na **stopę procentową** | **nie** |
| Cenę liczy się od węzła początkowego do końcowych | **nie** |

**Przykład 4. Ujemne prawdopodobieństwo.** $\sigma=2\%$, $r=12\%$, jeden roczny okres. $u=e^{0{,}02}=1{,}0202$, a $e^{0{,}12}=1{,}1275$.

$p=(1{,}1275-0{,}9802)/(1{,}0202-0{,}9802)=3{,}68$, więc $1-p$ jest **ujemne**. Lokata daje więcej niż akcja nawet w najlepszym wypadku. Pomaga skrócenie okresu.

**Dlaczego nie opcje na stopę procentową?** Oba modele zakładają, że stopa jest **stała**. W opcji na stopę instrumentem bazowym jest nie jedna liczba, lecz **cała struktura terminowa stóp**, a na dodatek ta sama stopa służy do dyskontowania. Potrzebne są inne modele.

**Przykład 5. Zbieżność do BSM.** Call: $S=K=100$, $r=5\%$, $\sigma=20\%$, rok.

| Liczba okresów | 1 | 5 | 50 | 500 | BSM |
|---|---|---|---|---|---|
| Wartość call (zł) | 12,16 | 10,81 | 10,41 | 10,45 | **10,45** |
| Put amerykański (zł) | 7,29 | 6,37 | 6,07 | 6,09 | brak; put europejski 5,57 |

Ostatni wiersz pokazuje, że prawo wcześniejszego wykonania put jest coś warte (około 0,52 zł) i że wzór BSM by to pominął.

## Model Blacka-Scholesa-Mertona

$$c = S\,N(d_1)-K e^{-rT}N(d_2)$$

$$p = K e^{-rT}N(-d_2)-S\,N(-d_1)$$

$$d_1 = \frac{\ln(S/K)+(r+\sigma^2/2)\,T}{\sigma\sqrt{T}}\qquad d_2 = d_1-\sigma\sqrt{T}$$

$N(d)$ to dystrybuanta rozkładu normalnego. $N(d_2)$ to prawdopodobieństwo (neutralne względem ryzyka) wykonania opcji call, a $N(d_1)$ to jej delta.

Czytaj wzór na call jak bilans: dostajesz akcję (jej dzisiejsza wartość ważona $N(d_1)$) i płacisz cenę wykonania (zdyskontowaną i ważoną szansą, że w ogóle zapłacisz).

Założenia: cena ma rozkład logarytmiczno-normalny, zmienność i stopa są stałe, nie ma dywidend (w podstawowej wersji), kosztów transakcyjnych i podatków, handel jest ciągły, krótka sprzedaż dozwolona, a opcja europejska. Oczekiwana stopa zwrotu akcji we wzorze **nie występuje**.

### Lista założeń i ich fałszywe wersje

| Założenie prawdziwe | Fałszywa wersja z testu |
|---|---|
| nie istnieją możliwości arbitrażu bez ryzyka | „arbitraż jest możliwy” |
| pożyczać i lokować można po **tej samej** stopie wolnej od ryzyka | różne stopy dla lokat i kredytów |
| krótkoterminowa stopa jest **stała** | „stopa jest zmienna” |
| brak kosztów i podatków, papiery **doskonale podzielne** | „…a papiery są niepodzielne” |
| zmienność **stała** do wygaśnięcia | zmienność zależna od czasu lub ceny |
| cena podąża za **geometrycznym ruchem Browna** | zwykły ruch Browna |
| **cena** ma rozkład **logarytmiczno-normalny** | „cena ma rozkład normalny” |
| stopa procentowa z **kapitalizacją ciągłą** | stopa z kapitalizacją roczną |

**Normalny czy logarytmiczno-normalny?** Rozkład normalny mają **logarytmiczne stopy zwrotu** (procentowe zmiany). Cena, która powstaje z ich złożenia, ma rozkład logarytmiczno-normalny. Rozsądne uzasadnienie: rozkład normalny dopuszczałby cenę ujemną, a logarytmiczno-normalny nie.

**Co trzeba oszacować?** Z pięciu danych cztery są znane: $S$, $K$, $T$ i $r$. Praktycznie jedynym parametrem, którego nie widać bezpośrednio na rynku, jest **zmienność** $\sigma$.

**Przeliczenie stopy na ciągłą.** $r_c=\ln(1+r)$. Dla 6% rocznie: $\ln1{,}06=5{,}83\%$. Wstawienie 6% zamiast tej liczby zawyża cenę call.

### Do jakich opcji się nadaje

| Opcja | BSM? |
|---|---|
| europejska call i put bez dywidendy | tak |
| europejska na akcję z dywidendą | **tak**, w wersji Mertona ($Se^{-qT}$ w miejsce $S$) |
| amerykańska call bez dywidendy | tak, bo jest warta tyle co europejska |
| **amerykańska put** | **nie** |
| wszystkie rodzaje amerykańskich | **nie** |
| na stopę procentową (podstawowa postać) | **nie** |

**Przykład 6. BSM z dywidendą.** $S=100$, $K=100$, $r=5\%$, $q=3\%$, $\sigma=20\%$, rok.

1. $d_1=(0+(0{,}05-0{,}03+0{,}02)\cdot1)/0{,}2=0{,}20$, $d_2=0$.
2. $c=100e^{-0{,}03}\cdot0{,}5793-100e^{-0{,}05}\cdot0{,}5=$ **8,65 zł**.
3. Bez dywidendy call kosztowałby 10,45 zł. Dywidenda obniżyła wartość call.

### Kapitał własny spółki jako opcja

Model służy też do wyceny składników kapitału spółki. Spółka ma aktywa o wartości $V$ i dług $D$ do spłaty w dniu $T$. Akcjonariusze mają ograniczoną odpowiedzialność:

- gdy $V>D$, spłacają dług i zostaje im $V-D$,
- gdy $V<D$, oddają spółkę wierzycielom i mają 0.

Wypłata $\max(V-D;0)$ to **long call na aktywa spółki z ceną wykonania równą długowi**. Wierzyciele mają pozostałą część: bezpieczny dług pomniejszony o wystawioną opcję put na aktywa.

**Przykład 7.** Aktywa 100 mln zł, dług 80 mln zł za rok, zmienność aktywów 30%, stopa 5%. Kapitał własny: **26,46 mln zł**, a dług $100-26{,}46=$ **73,54 mln zł**. Bez ryzyka dług byłby wart $80e^{-0{,}05}=76{,}10$ mln zł. Różnica to cena ryzyka niewypłacalności.

### Uśmiech zmienności

**Uśmiech zmienności (volatility smile).** Model zakłada jedną stałą zmienność. W praktyce zmienność implikowana wyliczona z cen opcji ITM i OTM bywa wyższa niż dla ATM, więc wykres względem ceny wykonania przypomina uśmiech. To dowód, że założenia modelu nie są w pełni spełnione.

Inaczej: **wyższe oszacowania przy niskich i wysokich cenach wykonania, niższe przy średnich**. Zapamiętaj, co jest czym:

| Pojęcie | Co oznacza |
|---|---|
| zmienność historyczna | odchylenie standardowe policzone z przeszłych stóp zwrotu |
| zmienność implikowana | zmienność, która wstawiona do modelu daje cenę rynkową opcji |
| uśmiech zmienności | **zależność** zmienności implikowanej od ceny wykonania |
| parytet put-call | związek cen call i put, bez udziału zmienności |

**Przykład 8. Zmienność implikowana.** Call z $S=K=100$, $r=5\%$, $T=1$ kosztuje na rynku 12 zł. Przy $\sigma=20\%$ model daje 10,45 zł, przy 25% 12,34 zł. Szukana zmienność leży między nimi: **24,1%**. Wzoru na nią nie ma, szuka się jej próbami.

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

Gamma rośnie w miarę zbliżania się wygaśnięcia (dla ATM), a vega **maleje**, bo zmienność ma coraz mniej czasu, by zadziałać.

**Przykład 9. Greki w liczbach.** $S=K=100$, $r=5\%$, $\sigma=20\%$.

| Termin | Delta call | Delta put | Gamma | Vega (na 1 pp. zmienności) |
|---|---|---|---|---|
| 1 rok | 0,64 | −0,36 | 0,0188 | 0,375 |
| 3 miesiące | 0,57 | −0,43 | 0,0393 | 0,196 |
| 1 tydzień | 0,52 | −0,48 | 0,1437 | 0,055 |

Theta europejskiego put głęboko ITM może być **dodatnia**: posiadacz czeka na pewne pieniądze, więc upływ czasu przybliża wypłatę. Dlatego w tabeli stoi „zwykle”.

**Delta hedging**: na $n$ wystawionych opcji call z deltą $\Delta$ trzeba kupić $n\cdot\Delta$ akcji. Zabezpieczenie trzeba odnawiać, bo delta się zmienia (mierzy to gamma).

**Przykład 10. Odnawianie zabezpieczenia.** Wystawiono call na 10 000 akcji, delta 0,55.

1. Na start: kup 5 500 akcji.
2. Akcja drożeje, delta rośnie do 0,68: dokup 1 300 akcji.
3. Akcja tanieje, delta spada do 0,50: sprzedaj 1 800 akcji.
4. Kupujesz drożej, a sprzedajesz taniej. To koszt zabezpieczania **ujemnej gammy**, za który wystawca dostał premię.

Dla wystawionych opcji **put** delta pozycji jest dodatnia, więc zabezpieczenie polega na krótkiej sprzedaży akcji.

## Zadania z rozwiązaniem

**Zadanie 1. Parytet.** $S=100$, $K=95$, $T=0{,}5$, $r=4\%$ (ciągła), call kosztuje 9 zł. Ile kosztuje put?

$p = 9+95e^{-0{,}02}-100 =$ **2,12 zł**.

**Zadanie 2. Jeden okres.** Akcja kosztuje 50 zł, wzrośnie do 60 zł lub spadnie do 45 zł, stopa za okres 4%. Call z $K=52$?

1. $u=1{,}2$, $d=0{,}9$, $p = (1{,}04-0{,}9)/0{,}3 = 0{,}4667$.
2. Wypłaty: 8 zł i 0 zł.
3. $c = 0{,}4667\cdot8/1{,}04 =$ **3,59 zł**, jak w przykładzie 2.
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

**Zadanie 6. Call w dwóch okresach.** Dane z zadania 3, call z $K=100$.

1. Wypłaty: 21, 0, 0 zł.
2. Węzeł górny: $0{,}6\cdot21/1{,}02=12{,}3529$. Dolny: 0.
3. Dziś: $0{,}6\cdot12{,}3529/1{,}02=$ **7,27 zł**.
4. Kontrola parytetem: $c-p=7{,}27-3{,}38=3{,}88$ i $S-K/1{,}02^2=3{,}88$. Zgadza się.

## Jak pyta o to KNF

- **„Które stwierdzenie jest nieprawdziwe”.** Trzy zdania są prawdziwe i brzmią uczenie, a jedno ma podmienione słowo. Najczęściej podmienia się: rodzaj opcji (amerykańska zamiast europejskiej), rozkład (normalny zamiast logarytmiczno-normalnego), kierunek liczenia w drzewie, możliwość użycia do stopy procentowej lub do akcji z dywidendą.
- **Słowa kategoryczne**: „wyłącznie”, „wszystkich rodzajów”, „nie może” warto sprawdzić w pierwszej kolejności.
- **Zestawy I-IV z założeniami.** Oceń każde zdanie osobno do samego końca: zdanie o kosztach transakcyjnych bywa prawdziwe w pierwszej połowie i fałszywe w drugiej.
- **Definicja uśmiechu zmienności** podana opisowo, a obok zmienność implikowana i historyczna.

## Typowe błędy

### Pomyłka 1: prognozowane prawdopodobieństwa w modelu dwumianowym

W zadaniu 2 analityk uważa wzrost za pewny w 80%. Liczy $0{,}8\cdot8/1{,}04=6{,}15$ zł. Poprawnie **3,59 zł**. Przy cenie 6,15 zł wystawca opcji kupiłby portfel z przykładu 2 i zarobił różnicę bez ryzyka. Prognoza nie wchodzi do wyceny.

### Pomyłka 2: brak dyskontowania ceny wykonania w parytecie

$K=100$, put 6 zł, akcja 98 zł, stopa 5% rocznie. Bez dyskonta: $6+98-100=4$ zł. Poprawnie: $6+98-100/1{,}05=$ **8,76 zł**. Cenę wykonania płaci się dopiero w przyszłości.

### Pomyłka 3: parytet jako równość dla opcji amerykańskich

Parytet w postaci równości dotyczy opcji **europejskich**. Dla amerykańskich zachodzą tylko nierówności, bo put może być wykonany wcześniej. W zadaniu 3 put amerykański kosztuje 4,15 zł, a europejski 3,38 zł.

### Pomyłka 4: BSM dla „opcji amerykańskich w ogóle”

Zdający pamięta, że amerykańska call bez dywidendy równa się europejskiej, i uogólnia. Wystarczy **jeden** wyjątek, amerykański put, żeby zdanie o wszystkich opcjach było fałszywe.

### Pomyłka 5: CRR „nie nadaje się” do opcji amerykańskich

To dokładna odwrotność prawdy. Drzewo jest do nich **najlepsze**, bo w każdym węźle można sprawdzić, czy wykonanie się opłaca. Nie ogranicza się też do call na instrument bez dochodu.

### Pomyłka 6: rozkład normalny ceny

„Geometryczny ruch Browna, więc rozkład normalny”. Normalny jest rozkład **logarytmicznych stóp zwrotu**, a cena ma rozkład **logarytmiczno-normalny**. Test: czy cena może być ujemna? Nie, więc nie może być normalna.

### Pomyłka 7: liczenie drzewa od lewej

Kto zaczyna wycenę od węzła początkowego, nie ma czego dyskontować, bo zna tylko cenę akcji. Znane są **wypłaty na końcu**, więc stamtąd zaczynasz.

### Pomyłka 8: jedno dyskonto zamiast dwóch

W zadaniu 6 zdający liczy $0{,}36\cdot21/1{,}02=7{,}41$ zł. Dwa okresy wymagają dzielenia przez $1{,}02^2$: **7,27 zł**.

### Pomyłka 9: dodatnia delta dla long put

$\Delta_{put}=N(d_1)-1$, a nie $1-N(d_1)$. Przy $N(d_1)=0{,}62$ delta put to **−0,38**. Wartość +0,38 oznaczałaby, że prawo sprzedaży drożeje razem z akcją.

### Pomyłka 10: zamiana $N(d_1)$ z $N(d_2)$

$N(d_1)$ to **delta** (ile akcji kupić), $N(d_2)$ to **prawdopodobieństwo wykonania**. W zadaniu 4 to 0,64 i 0,56. Do zabezpieczenia 1 000 opcji potrzeba 637 akcji, a nie 560.

### Pomyłka 11: „BSM nie działa przy dywidendzie”

Podstawowa wersja jej nie uwzględnia, ale wystarczy odjąć wartość dywidendy od ceny akcji. Zdanie, że model **nie może** być wykorzystany, jest fałszywe.

### Pomyłka 12: wcześniejsze wykonanie call bez dywidendy

Call $K=95$ kosztuje 9 zł przy akcji po 100 zł. Wykonanie daje 5 zł, a sprzedaż opcji 9 zł. Wykonanie wyrzuca **4 zł** wartości czasowej. Wyjątkiem jest zbliżająca się dywidenda.

## Do zapamiętania

- $c+Ke^{-rT}=p+S$, tylko dla opcji europejskich.
- Wycena neutralna względem ryzyka: oczekiwana wypłata zdyskontowana stopą wolną od ryzyka.
- CRR: $p=(1+r-d)/(u-d)$, liczysz od końca drzewa.
- CRR nadaje się do wszystkich opcji amerykańskich, a w granicy przechodzi w BSM.
- BSM: opcje europejskie, stała zmienność i stopa, brak arbitrażu, papiery doskonale podzielne, stopa ciągła.
- Cena ma rozkład logarytmiczno-normalny, logarytmiczne stopy zwrotu normalny.
- Jedyny parametr do oszacowania to zmienność. Oczekiwana stopa zwrotu nie występuje.
- Żaden z tych modeli w podstawowej postaci nie wycenia opcji na stopę procentową.
- Dywidenda: wersja Mertona. Amerykański put: drzewo, nie BSM.
- Kapitał własny spółki to long call na jej aktywa z ceną wykonania równą długowi.
- Uśmiech zmienności: wyższa zmienność implikowana przy skrajnych cenach wykonania.
- $N(d_1)$ to delta call, $N(d_2)$ prawdopodobieństwo wykonania, delta put to $N(d_1)-1$.
- Long opcji: dodatnie gamma i vega, zwykle ujemna theta.
