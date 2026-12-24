---
tytul: "Opcje od podstaw: prawa, premia, wartość wewnętrzna i czasowa"
dzial: "Analiza instrumentów pochodnych"
temat: "Opcje"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Standard opcji na WIG20 (WATS, 6.2026), https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_opcje_WIG20_WATS_06.2026.pdf"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
  - "Szczegółowe Zasady Obrotu Giełdowego (stan 22.12.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/SZOG_GPW_WATS_PL_22.12.2026.pdf"
---

# Opcje od podstaw: prawa, premia, wartość wewnętrzna i czasowa

## Prawo zamiast obowiązku

Opcja działa jak zaliczka z możliwością rezygnacji albo jak polisa. Nabywca płaci **premię** i dostaje prawo, z którego skorzysta tylko wtedy, gdy mu się to opłaci. Wystawca premię otrzymuje i ma obowiązek: musi wykonać umowę, gdy nabywca tego zażąda.

| | Nabywca (long) | Wystawca (short) |
|---|---|---|
| **Call** (kupna) | prawo kupna po cenie $K$; liczy na wzrost | obowiązek sprzedaży po cenie $K$; liczy na brak wzrostu |
| **Put** (sprzedaży) | prawo sprzedaży po cenie $K$; liczy na spadek | obowiązek kupna po cenie $K$; liczy na brak spadku |

Nabywca ryzykuje tylko premię i nie wnosi depozytu. Wystawca wnosi depozyt zabezpieczający, bo jego strata może być wielokrotnie większa niż premia.

Dlaczego ktoś wystawia opcje? Zarabia premię, gdy nic się nie dzieje, a na rynku często nic się nie dzieje. Robi to, co ubezpieczyciel: przyjmuje wiele małych wpłat w zamian za ryzyko rzadkiej, dużej wypłaty.

**Przykład 1. Cztery strony tej samej ceny.** $K=100$ zł, call i put kosztują po 5 zł. Akcja kończy na 112 zł.

| Pozycja | Obliczenie | Wynik |
|---|---|---|
| long call | $12-5$ | **+7 zł** |
| short call | $5-12$ | **−7 zł** |
| long put | $0-5$ | **−5 zł** |
| short put | $5-0$ | **+5 zł** |

Zauważ: long call i short put zarabiają na wzroście, ale w inny sposób. Pierwsza pozycja ma zysk bez granicy, druga najwyżej premię.

## Rodzaje opcji

- **Europejska**: wykonanie tylko w dniu wygaśnięcia.
- **Amerykańska**: wykonanie w dowolnym dniu do wygaśnięcia.
- **Bermudzka**: wykonanie w kilku ustalonych dniach.
- **Egzotyczne**, na przykład azjatyckie (rozliczane według średniej ceny), barierowe (powstają lub gasną po dotknięciu bariery), binarne (stała wypłata) i lookback (według najlepszej ceny z okresu).

Nazwy europejska i amerykańska nie mają związku z miejscem notowania. Opcja amerykańska daje więcej prawa, więc jest warta **co najmniej tyle** co europejska o tych samych parametrach.

**Opcje na WIG20 na GPW**: styl europejski, mnożnik 10 zł za punkt, rozliczenie pieniężne, wygaśnięcie w trzeci piątek miesiąca. Notuje się 3 najbliższe miesiące kalendarzowe i 3 kolejne miesiące z cyklu marzec, czerwiec, wrzesień, grudzień. Ostateczny kurs rozliczeniowy liczy się tak samo jak w kontraktach na WIG20.

Dodatkowe cechy ze standardu i ze Szczegółowych Zasad Obrotu Giełdowego:

- krok notowania: 0,01 pkt przy kursie opcji do 50 pkt i 0,05 pkt powyżej 50 pkt,
- wykonanie jest **automatyczne**, gdy opcja daje dodatnią kwotę rozliczenia; właściciel może z niego zrezygnować,
- klasa to wszystkie opcje na ten sam instrument o tym samym standardzie, a **seria** to opcje tego samego typu, terminu i kursu wykonania.

## Wynik w dniu wygaśnięcia

$S_T$ to cena instrumentu bazowego, $K$ cena wykonania, a $c$ i $p$ premie.

$$\text{long call} = \max(S_T-K;\,0)-c$$

$$\text{long put} = \max(K-S_T;\,0)-p$$

Wystawca ma ten sam wynik ze znakiem przeciwnym. Próg rentowności: dla call $K+c$, dla put $K-p$.

| Pozycja | Maksymalny zysk | Maksymalna strata |
|---|---|---|
| long call | nieograniczony | premia |
| short call | premia | nieograniczona |
| long put | $K-p$ | premia |
| short put | premia | $K-p$ |

Tabela wyników dla $K=100$ zł i premii 5 zł:

| Cena końcowa (zł) | 80 | 90 | 95 | 100 | 105 | 110 | 120 |
|---|---|---|---|---|---|---|---|
| long call | −5 | −5 | −5 | −5 | 0 | +5 | +15 |
| short call | +5 | +5 | +5 | +5 | 0 | −5 | −15 |
| long put | +15 | +5 | 0 | −5 | −5 | −5 | −5 |
| short put | −15 | −5 | 0 | +5 | +5 | +5 | +5 |

**Wypłata a zysk.** Wypłata to $\max(S_T-K;0)$, a zysk to wypłata po odjęciu premii. Między ceną wykonania a progiem opcja jest wykonywana, choć przynosi stratę.

**Przykład 2. Wykonać ze stratą?** Call z $K=100$ zł kupiony za 5 zł, cena końcowa 103 zł.

1. Wykonanie daje 3 zł, a po premii **−2 zł**.
2. Rezygnacja daje 0 zł, a po premii **−5 zł**.
3. Opcję warto wykonać. Premia jest już zapłacona i nie wpływa na decyzję.

## Wartość wewnętrzna i czasowa

$$\text{premia} = \text{wartość wewnętrzna}+\text{wartość czasowa}$$

Wartość wewnętrzna to wynik natychmiastowego wykonania, nie mniejszy niż zero. Wartość czasowa to zapłata za szansę, że sytuacja się poprawi. Maleje do zera w dniu wygaśnięcia, najszybciej pod koniec.

| Stan | Call | Put |
|---|---|---|
| in the money (ITM, w cenie) | $S>K$ | $S<K$ |
| at the money (ATM, po cenie) | $S=K$ | $S=K$ |
| out of the money (OTM, poza ceną) | $S<K$ | $S>K$ |

Wartość czasowa jest największa przy opcji ATM. Powód: głęboko ITM opcja zachowuje się prawie jak akcja i możliwość rezygnacji niewiele znaczy, a głęboko OTM szansa na wykonanie jest znikoma. Najwięcej niepewności jest przy cenie wykonania.

**Przykład 3. Trzy opcje call przy cenie akcji 85 zł.**

| $K$ | Premia | Wewnętrzna | Czasowa | Stan |
|---|---|---|---|---|
| 80 | 7,20 | 5,00 | **2,20** | ITM |
| 85 | 4,00 | 0 | **4,00** | ATM |
| 95 | 1,10 | 0 | **1,10** | OTM |

## Co wpływa na premię

| Czynnik rośnie | Call | Put |
|---|---|---|
| cena instrumentu bazowego | rośnie | maleje |
| cena wykonania | maleje | rośnie |
| czas do wygaśnięcia | rośnie | rośnie (amerykańska zawsze, europejska zwykle) |
| zmienność | rośnie | rośnie |
| stopa wolna od ryzyka | rośnie | maleje |
| dywidenda | maleje | rośnie |

Uzasadnienia, które pomagają odtworzyć tabelę:

- **Zmienność** podnosi cenę obu opcji, bo nabywca korzysta z dużych ruchów, a jego strata jest ograniczona.
- **Stopa procentowa**: nabywca call zapłaci cenę wykonania dopiero później, więc im wyższa stopa, tym ta zapłata mniej warta dziś (korzyść). Nabywca put dopiero później dostanie $K$ (strata).
- **Dywidenda** obniża kurs akcji w dniu odcięcia, co szkodzi call i pomaga put.
- **Cena wykonania**: prawo kupna po 90 jest cenniejsze niż po 100. Prawo sprzedaży odwrotnie.

**Zmienność historyczną** liczymy z przeszłych cen, a **zmienność implikowana** to ta, która wstawiona do modelu daje obserwowaną premię.

## Współczynniki greckie w skrócie

KNF pyta o nie prawie na każdym egzaminie. Każdy mierzy, jak premia reaguje na zmianę jednego czynnika.

| Współczynnik | Wrażliwość na zmianę | Skojarzenie |
|---|---|---|
| **delta** | ceny instrumentu bazowego | „o ile złotych zmieni się opcja, gdy akcja zmieni się o 1 zł” |
| **gamma** | mierzy, jak szybko zmienia się sama delta | „delta delty” |
| **theta** | czasu do wygaśnięcia | T jak time |
| **vega** (inaczej **kappa**) | zmienności instrumentu bazowego | V jak volatility |
| **rho** | stopy procentowej wolnej od ryzyka | R jak rate |
| **lambda** (inaczej omega) | elastyczność: **procentowa** zmiana premii przy zmianie ceny bazy o 1% | dźwignia opcji |

W odpowiedziach pojawia się też **sigma**. To symbol samej zmienności, a nie współczynnik wrażliwości. Nazwa **kappa** to druga nazwa vegi: jeżeli pytanie dotyczy stopy procentowej lub czasu, kappa jest odpowiedzią błędną.

$$\lambda = \Delta\cdot\frac{S}{\text{premia}}$$

**Przykład 4. Lambda.** Delta 0,55, akcja 100 zł, premia 5 zł. $\lambda=0{,}55\cdot100/5=$ **11**. Wzrost akcji o 1% podnosi premię o około 11%.

### Gamma dokładniej

- Dla kupionych opcji, zarówno call, jak i put, gamma jest **nieujemna**.
- Największa jest dla opcji **ATM blisko wygaśnięcia**. Wtedy mały ruch ceny decyduje, czy opcja wygaśnie bezwartościowo, więc delta skacze od prawie 0 do prawie 1.
- Dla opcji głęboko ITM i głęboko OTM jest bliska zera. Dla opcji ATM z odległym terminem jest niska.
- Gamma **samego instrumentu bazowego wynosi 0**. Jego delta zawsze równa się 1, więc się nie zmienia.

## Zadania z deltą krok po kroku

Każde zadanie z deltą sprowadza się do jednego równania, z którego brakuje jednego elementu:

$$\Delta = \frac{\text{zmiana premii}}{\text{zmiana ceny bazy}} = \frac{V_1-V_0}{S_1-S_0}$$

| Szukasz | Przekształcenie |
|---|---|
| delty | $\Delta=(V_1-V_0)/(S_1-S_0)$ |
| nowej ceny opcji | $V_1=V_0+\Delta\,(S_1-S_0)$ |
| nowej ceny bazy | $S_1=S_0+(V_1-V_0)/\Delta$ |

**Znaki.** Long call ma deltę od 0 do 1, a long put od −1 do 0. Jeżeli premia i cena bazy poszły w tę samą stronę, to call. Jeżeli w przeciwne, to put. Zawsze odejmuj **nową minus starą**, w liczniku i w mianowniku tak samo.

**Przykład 5. Nowa cena opcji, spadek bazy.** Premia 6,20 zł, delta 0,45, baza spada z 40 do 34 zł.

1. Zmiana bazy: $34-40=-6$.
2. Zmiana premii: $0{,}45\cdot(-6)=-2{,}70$.
3. Nowa premia: $6{,}20-2{,}70=$ **3,50 zł**.

**Przykład 6. Ujemna delta i spadek bazy.** Premia 4,10 zł, delta −0,40, baza spada z 62 do 57 zł.

1. Zmiana bazy: −5.
2. Zmiana premii: $-0{,}40\cdot(-5)=+2{,}00$. Dwa minusy dają plus.
3. Nowa premia: **6,10 zł**. To put, więc spadek bazy podnosi jego wartość.

**Przykład 7. Nowa cena bazy.** Premia put spadła z 5,30 do 4,10 zł, delta wynosi −0,48, a baza kosztowała 72 zł.

1. Zmiana premii: −1,20.
2. Zmiana bazy: $-1{,}20/(-0{,}48)=2{,}50$.
3. Nowa cena: **74,50 zł**.

**Przykład 8. Delta z obu spadków.** Baza spadła z 18,40 do 16,90 zł, premia z 2,95 do 2,20 zł.

$\Delta=(2{,}20-2{,}95)/(16{,}90-18{,}40)=(-0{,}75)/(-1{,}50)=$ **+0,50**. Obie zmiany są ujemne, więc delta jest dodatnia: to call.

**Dokładność.** Delta daje przybliżenie dobre dla małych zmian. Przy dużych ruchach sama delta się zmienia i mierzy to gamma. Zadania egzaminacyjne zakładają stałą deltę.

$$\text{zmiana premii}\approx\Delta\cdot dS+\tfrac12\,\Gamma\cdot dS^2$$

**Przykład 9. Poprawka na gammę.** Delta 0,50, gamma 0,04, baza rośnie o 3 zł. Sama delta: +1,50 zł. Z gammą: $1{,}50+0{,}5\cdot0{,}04\cdot9=$ **+1,68 zł**.

Znaki pozostałych współczynników i zabezpieczanie deltą opisuje lekcja o wycenie opcji.

## Zadania z rozwiązaniem

**Zadanie 1.** Kupujesz call na WIG20 z $K=3\,000$ za 65 pkt. Kurs rozliczeniowy to 3 110. Wynik?

1. Wypłata: $3\,110-3\,000=110$ pkt.
2. Zysk: $(110-65)\cdot10=$ **450 zł**. Próg rentowności: 3 065 pkt.

**Zadanie 2.** Akcja kosztuje 52 zł, call z $K=50$ zł kosztuje 4,30 zł, a put z $K=50$ zł kosztuje 1,60 zł. Podziel premie.

1. Call: wewnętrzna 2,00 zł, czasowa **2,30 zł**. Jest ITM.
2. Put: wewnętrzna 0 zł, czasowa **1,60 zł**. Jest OTM.

**Zadanie 3.** Wystawiasz put z $K=40$ zł za 2,50 zł, a akcja spada do 33 zł. Wynik?

$2{,}50-(40-33)=$ **−4,50 zł** na akcję.

**Zadanie 4.** Kupujesz 2 opcje put na WIG20 z $K=3\,000$ po 48 pkt. Kurs rozliczeniowy 2 910 pkt. Wynik?

1. Wypłata: 90 pkt.
2. Zysk na opcji: $90-48=42$ pkt.
3. $42\cdot10\cdot2=$ **+840 zł**.

**Zadanie 5.** Wystawiasz 3 opcje call na WIG20 z $K=3\,100$ po 40 pkt. Kurs rozliczeniowy 3 190 pkt. Wynik?

$(40-90)\cdot10\cdot3=$ **−1 500 zł**. Premia (1 200 zł) pokryła tylko część wypłaty (2 700 zł).

## Jak pyta o to KNF

- **Obliczenia z deltą** pojawiają się w trzech wariantach z tabeli powyżej. Najpierw ustal, czego brakuje, potem policz zmiany ze znakami.
- **Nazwa współczynnika.** Znajdź w treści słowo: „stopa procentowa” (rho), „zmienność” (vega), „czas” lub „długość okresu” (theta), „współczynnika delta” (gamma). Uwaga na zdania o wrażliwości **delty**: to gamma, choć pada w nich słowo delta.
- **Zdanie nieprawdziwe o gammie.** Fałsz zwykle odwraca oba warunki maksimum: „OTM” zamiast ATM i „daleko od wygaśnięcia” zamiast blisko.
- **Odpowiedzi z samą zmianą.** Wśród wariantów bywa kwota zmiany premii zamiast nowej premii. Sprawdź, o co pytano.

## Typowe błędy

### Pomyłka 1: pominięcie znaku zmiany ceny bazy

Premia 4,80 zł, delta 0,56, baza spada z 25 do 18 zł. Zdający dodaje $0{,}56\cdot7=3{,}92$ i podaje 8,72 zł. Baza **spadła**, więc zmiana to −7, a nowa premia $4{,}80-3{,}92=$ **0,88 zł**. Test: call po spadku bazy nie może drożeć.

### Pomyłka 2: podanie zmiany zamiast nowej ceny

W tym samym zadaniu odpowiedź 3,92 zł to sama zmiana premii. Zawsze sprawdź ostatni krok: stara premia **plus** zmiana.

### Pomyłka 3: zgubienie minusa delty

Delta −0,42, premia put rośnie o 1,26 zł, baza kosztowała 53,36 zł. Bez minusa baza wzrosłaby o 3 zł do 56,36 zł. Poprawnie: $1{,}26/(-0{,}42)=-3$, czyli **50,36 zł**. Droższy put oznacza tańszą akcję.

### Pomyłka 4: odwrócenie ułamka

Premia spada o 0,91 zł, gdy baza rośnie o 1,40 zł. Odwrócenie daje $-1{,}40/0{,}91\approx-1{,}54$, a to niemożliwe, bo delta pojedynczej opcji mieści się między −1 a 1. Poprawnie: $-0{,}91/1{,}40=$ **−0,65**. Premia jest zawsze **w liczniku**.

### Pomyłka 5: mylenie vegi z rho, thety z vegą i kappy z lambdą

Zapamiętaj pierwsze litery: vega i volatility, theta i time, rho i rate. **Kappa to vega**. **Lambda** to elastyczność, a **sigma** to sama zmienność.

### Pomyłka 6: zapominanie o premii przy obliczaniu zysku

Call z $K=3\,000$, kurs 3 110. Odpowiedź 1 100 zł to wypłata. Zysk po odjęciu premii 65 pkt to **450 zł**. Słowo „wynik” lub „zysk” oznacza, że premię trzeba odjąć.

### Pomyłka 7: mnożnik kontraktu zamiast opcji

Zadanie 1 z mnożnikiem 20 zł dałoby 900 zł. Opcja na WIG20 ma **10 zł** za punkt, a kontrakt 20 zł.

### Pomyłka 8: ujemna wartość wewnętrzna

Put z $K=50$ zł przy akcji po 52 zł bywa opisywany wartością wewnętrzną −2 zł i czasową 3,60 zł. Wartość wewnętrzna nie spada poniżej **zera**, bo nikt nie musi wykonać opcji. Cała premia 1,60 zł to wartość czasowa.

### Pomyłka 9: utożsamianie sprzedaży call z kupnem put

Obie pozycje zyskują na spadku. Przy spadku z 100 do 60 zł long put zarabia $40-5=35$ zł, a short call tylko **5 zł**. Przy wzroście do 140 zł long put traci 5 zł, a short call **35 zł**.

### Pomyłka 10: odwrócenie ITM i OTM dla put

Zdający zapamiętuje „ITM, gdy cena jest wyższa od $K$” i stosuje to do obu typów. Dla put jest odwrotnie: prawo sprzedaży po 50 jest coś warte, gdy na rynku płacą **mniej** niż 50. Pytaj, czy wykonanie teraz się opłaca, a nie, która liczba jest większa.

### Pomyłka 11: próg rentowności put po złej stronie

Put z $K=90$ za 3 zł. Próg to $90-3=$ **87 zł**, a nie 93 zł. Nabywca put musi mieć spadek na tyle duży, by odzyskać premię.

## Do zapamiętania

- Nabywca: prawo, ograniczona strata, brak depozytu. Wystawca: obowiązek, ograniczony zysk, depozyt.
- Progi rentowności: $K+c$ dla call, $K-p$ dla put.
- Premia to wartość wewnętrzna (co najmniej zero) i czasowa (największa dla ATM).
- Opcja OTM i ATM ma tylko wartość czasową.
- Wzrost zmienności podnosi ceny call i put. Wzrost stopy podnosi call, a obniża put.
- Delta: zmiana premii przez zmianę ceny bazy. Call od 0 do 1, put od −1 do 0.
- Gamma: wrażliwość delty; nieujemna, największa dla ATM blisko wygaśnięcia; dla samej bazy równa 0.
- Vega (kappa): zmienność. Theta: czas. Rho: stopa procentowa. Lambda: elastyczność.
- Opcja na WIG20: styl europejski, 10 zł za punkt, trzeci piątek, rozliczenie pieniężne.
- Opcja amerykańska jest warta co najmniej tyle co europejska.
- Ujemna delta i spadek bazy dają wzrost premii.
