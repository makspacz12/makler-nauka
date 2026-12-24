---
tytul: "Wycena DCF, wolne przepływy i średni ważony koszt kapitału"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Wycena DCF i koszt kapitału"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Wycena DCF, wolne przepływy i średni ważony koszt kapitału

To najczęściej sprawdzany rachunkowo temat działu. KNF pyta o **WACC**, a jeszcze częściej odwraca wzór: podaje WACC i każe znaleźć betę, zwrot z rynku albo $D/E$. Osobna grupa pytań dotyczy różnic między metodami ECF, FCF, CCF i APV.

## Etapy wyceny DCF

Metoda DCF opiera się na jednym zdaniu: firma jest warta tyle, ile dziś warte są pieniądze, które przyniesie w przyszłości.

1. Analiza przeszłości i otoczenia.
2. Prognoza przepływów na 5–10 lat.
3. Koszt kapitału.
4. Wartość rezydualna po okresie prognozy.
5. Zdyskontowanie i suma, czyli wartość działalności operacyjnej.
6. Dodanie aktywów pozaoperacyjnych i odjęcie długu.
7. Analiza wrażliwości.

Trudności pojawiają się przy firmach zagrożonych upadłością (przepływy ujemne i niepewne), w trakcie przejęć (zmienia się skala i struktura) oraz w firmach prywatnych, bo nie mają kursu akcji, z którego dałoby się policzyć betę i wagi rynkowe.

## Wolne przepływy pieniężne

**FCFF** to gotówka dla wszystkich dawców kapitału, przed odsetkami:

$$FCFF = EBIT\,(1-T)+\text{amortyzacja}-CAPEX-\Delta KON$$

$EBIT(1-T)$ nazywa się NOPAT. Dyskontujemy stopą WACC.

Każdy składnik ma prosty sens. Amortyzacja była kosztem bez wydatku, więc wraca. CAPEX to wydatek, którego nie było w kosztach. Przyrost kapitału obrotowego to pieniądze, które utknęły w zapasach i należnościach.

**FCFE (ECF)** to gotówka tylko dla akcjonariuszy:

$$FCFE = \text{zysk netto}+\text{amortyzacja}-CAPEX-\Delta KON+\text{nowy dług}-\text{spłaty długu}$$

Dyskontujemy kosztem kapitału własnego. To przepływ **rezydualny**: zostaje po opłaceniu wydatków operacyjnych, podatków, inwestycji, odsetek i rat kredytów.

Przejście między nimi:

$$FCFE = FCFF-\text{odsetki}\cdot(1-T)+\text{nowy dług}-\text{spłaty długu}$$

**Przykład 1. Dwie drogi do FCFE.** EBIT 800, odsetki 100, podatek 19%, amortyzacja 150, CAPEX 260, przyrost KON 40, spłata długu 90, nowego długu brak.

1. $FCFF=800\cdot0{,}81+150-260-40=498$.
2. Z FCFF: $498-81-90=327$.
3. Z zysku netto: $567+150-260-40-90=327$. Zgadza się.

## Koszt kapitału

Koszt kapitału to stopa, jakiej wymagają ci, którzy dali firmie pieniądze. Projekt zarabiający mniej niszczy ich majątek, nawet jeżeli jest zyskowny.

**Kapitał własny**: z CAPM, $k_E=R_f+\beta(R_M-R_f)$, albo z modelu Gordona. Przy nowej emisji z kosztami $f$:

$$k_E = \frac{D_1}{P_0(1-f)}+g$$

**Dług**: rentowność długu po uwzględnieniu tarczy podatkowej, bo odsetki zmniejszają podatek:

$$k_D^{netto} = k_D(1-T)$$

**Akcje uprzywilejowane**: $k_P=D_P/P_P$, bez tarczy podatkowej, bo dywidenda nie jest kosztem podatkowym.

$$WACC = \frac{E}{V}\,k_E+\frac{D}{V}\,k_D(1-T)\qquad V=E+D$$

Wagi powinny być oparte na wartościach **rynkowych**, bo inwestor wymaga zwrotu od tego, co dziś mógłby dostać za swoje papiery, a nie od zapisu w księgach.

Gdy podano $x=D/E$, wygodniejszy jest wzór:

$$WACC = \frac{k_E+x\cdot k_D(1-T)}{1+x}$$

WACC zawsze leży **między** kosztem długu po podatku a kosztem kapitału własnego. To najszybsza kontrola wyniku.

**Przykład 2. WACC z betą i $D/E$.** $\beta=1{,}4$, $D/E=0{,}6$, $k_D=6\%$, $R_f=4\%$, $R_M=9\%$, podatek 25%.

1. $k_E=4+1{,}4\cdot(9-4)=11{,}0\%$.
2. Dług po podatku: $6\cdot0{,}75=4{,}5\%$.
3. $WACC=\frac{11+0{,}6\cdot4{,}5}{1{,}6}=$ **8,56%**.

Jeżeli treść mówi, że koszt kapitału obcego „równy jest stopie wolnej od ryzyka”, to po prostu podaje $k_D$ innymi słowami. Podatek nadal trzeba uwzględnić.

## Odwracanie wzoru na WACC

**Szukana beta albo zwrot z rynku.** Najpierw wyjmij z WACC koszt kapitału własnego, potem użyj CAPM.

$$k_E = \frac{WACC-\frac{D}{V}\,k_D(1-T)}{\frac{E}{V}}$$

$$\beta = \frac{k_E-R_f}{R_M-R_f}\qquad\qquad R_M = R_f+\frac{k_E-R_f}{\beta}$$

**Przykład 3. Beta.** Dług 210 zł, kapitał własny 390 zł, $k_D=8\%$, $R_f=3\%$, $R_M=9\%$, WACC 9,49%, podatek 20%.

1. $V=600$ zł, udział długu $210/600=35\%$, kapitału własnego 65%.
2. Wkład długu: $0{,}35\cdot8\cdot0{,}8=2{,}24$ pp.
3. $k_E=(9{,}49-2{,}24)/0{,}65=11{,}15\%$.
4. $\beta=(11{,}15-3)/(9-3)=$ **1,36**.

**Przykład 4. Zwrot z rynku.** Te same proporcje i dług, $R_f=3\%$, $k_E=11{,}15\%$, $\beta=1{,}25$.

$$R_M = 3+\frac{11{,}15-3}{1{,}25}=9{,}52\%$$

**Szukane $D/E$.** Nie trzeba wyznaczać udziałów. Po przekształceniu:

$$\frac{D}{E} = \frac{k_E-WACC}{WACC-k_D(1-T)}$$

Licznik mówi, o ile dług zdołał obniżyć średnią, mianownik, ile jej jeszcze brakuje do samego długu.

**Przykład 5.** WACC 9,8%, $k_E=12{,}4\%$, $k_D=6\%$, podatek 25%.

1. Dług po podatku: 4,5%.
2. $D/E=\frac{12{,}4-9{,}8}{9{,}8-4{,}5}=\frac{2{,}6}{5{,}3}=$ **0,49**.
3. Udział długu byłby równy $0{,}49/1{,}49=32{,}9\%$. To nie jest odpowiedź na to pytanie.

## Wartość rezydualna

$$RV_n = \frac{FCFF_{n+1}}{WACC-g} = \frac{FCFF_n(1+g)}{WACC-g}$$

Często stanowi ponad połowę wyceny, dlatego $g$ nie powinno przekraczać długoterminowego wzrostu gospodarki. Można też użyć mnożnika, np. EV/EBITDA.

**Fazy wzrostu.** Model jednofazowy (sama renta rosnąca) pasuje do spółki dojrzałej o niskim, stabilnym wzroście. Dwufazowy ma okres szybszego wzrostu i fazę stabilną. **Trójfazowy** (wysoki wzrost, przejście, stabilizacja) jest przeznaczony dla firm, które **obecnie rosną szybko**, a nie wolno. Dotyczy to zarówno FCFF, jak i FCFE.

## Od wartości firmy do wartości akcji

$$EV = \sum_{t=1}^{n}\frac{FCFF_t}{(1+WACC)^t}+\frac{RV_n}{(1+WACC)^n}$$

$$\text{wartość kapitału własnego} = EV-\text{dług netto}+\text{aktywa pozaoperacyjne}-\text{udziały mniejszości}$$

$$\text{dług netto} = \text{dług oprocentowany}-\text{środki pieniężne}$$

Myśl jak przy kupnie mieszkania z hipoteką: mieszkanie warte 600 tys. zł z długiem 250 tys. zł daje właścicielowi 350 tys. zł.

## Cztery metody dochodowe z zakresu egzaminu

| Metoda | Przepływ | Stopa | Wynik |
|---|---|---|---|
| **ECF** | dla akcjonariuszy | $k_E$ | wartość kapitału własnego |
| **FCF** | dla wszystkich, bez tarczy w przepływie | WACC z $k_D(1-T)$ | wartość firmy |
| **CCF** | $FCFF+$ tarcza podatkowa odsetek | WACC **przed** podatkiem | wartość firmy |
| **APV** | FCFF firmy bez długu, tarcza osobno | $k_U$ dla firmy bez długu | wartość firmy |

$$WACC_{BT} = \frac{E}{V}\,k_E+\frac{D}{V}\,k_D$$

$$APV = \sum\frac{FCFF_t}{(1+k_U)^t}+PV(\text{tarczy podatkowej})$$

Przy spójnych założeniach wszystkie metody dają tę samą wartość. APV jest wygodne, gdy zadłużenie mocno się zmienia.

**Które opierają się na WACC, a które nie.** Na WACC: **FCF** (Firm Cash Flow, po podatku) i **CCF** (przed podatkiem). Bez WACC: **ECF** (koszt kapitału własnego) i **APV** (koszt kapitału firmy niezadłużonej). W marcu 2023 KNF zapytała o metody, które nie używają WACC, a klucz wskazał FCF i CCF. To najpewniej błąd w treści, więc naucz się podziału, a nie tamtej odpowiedzi.

**CCF** sumuje przepływy właścicieli i wierzycieli:

$$CCF = ECF+\text{przepływy dla wierzycieli}$$

Przepływy dla wierzycieli to wypłacone im odsetki oraz zmiana stanu zadłużenia w okresie: spłata zwiększa to, co otrzymują, a nowy kredyt zmniejsza. CCF nie jest sumą ECF i Firm Cash Flow, bo Firm Cash Flow zawiera już pieniądze akcjonariuszy.

**Przykład 6. CCF na dwa sposoby.** Dane z przykładu 1.

1. Właściciele: $ECF=327$. Wierzyciele: $100+90=190$. Razem **517**.
2. $FCFF+$ tarcza: $498+100\cdot0{,}19=517$. Zgadza się.

**APV w pełnej wersji.** Do wartości firmy bez długu dodaje się tarczę podatkową, a **odejmuje** oczekiwane koszty trudności finansowych (bankructwa):

$$APV = V_U+PV(\text{tarczy podatkowej})-PV(\text{kosztów trudności finansowych})$$

Punktem wyjścia jest firma finansowana wyłącznie kapitałem **własnym**. Mówi się, że APV wycenia firmę „z części składowych”: osobno działalność operacyjną, osobno skutki długu.

**Przykład 7. APV.** $V_U=200$ mln zł, trwały dług 60 mln zł, podatek 19%, wartość bieżąca kosztów trudności 4 mln zł. $APV=200+11{,}4-4=$ **207,4 mln zł**.

**ECF** to przepływ dla właścicieli **po wszystkich wydatkach**: operacyjnych, podatkach, inwestycjach, odsetkach i spłacie długu.

## Optymalny budżet kapitałowy

Pytania o budżet kapitałowy korzystają z kosztu kapitału, dlatego trafiają do tego tematu.

- **Krzywa IOS** (możliwości inwestycyjnych): projekty ułożone od **najwyższej do najniższej** IRR. Krzywa opada.
- **Krzywa MCC** (krańcowego kosztu kapitału): koszt każdej kolejnej złotówki. **Rośnie**, bo tanie źródła, najpierw zyski zatrzymane, wyczerpują się.
- **Optymalny budżet** wyznacza punkt przecięcia obu krzywych. Realizuje się projekty o IRR wyższej od kosztu kapitału.

**Przykład 8.** Projekty: A (IRR 16%, 30 mln zł), B (13%, 20 mln zł), C (10%, 25 mln zł). Koszt kapitału to 9% do 40 mln zł, a powyżej 11%. A i B kosztują razem 50 mln zł i przekraczają nawet wyższy koszt. C daje 10% przy krańcowym koszcie 11%, więc odpada. Budżet: **50 mln zł**.

Do wyznaczenia tego budżetu nie wystarczy analiza ryzyka jednego projektu ani jego wpływu na akcjonariuszy. Potrzebne są **obie krzywe jednocześnie**. Szerzej temat omawia lekcja o opcjach realnych i budżecie kapitałowym w dziale Matematyka finansowa.

## Analiza wrażliwości

Sprawdza, jak wynik zależy od WACC, $g$, marży i tempa sprzedaży. Wynik podaje się jako tabelę lub przedział, a nie jedną liczbę.

## Jak pyta o to KNF

| Dane | Szukane | Pierwszy krok |
|---|---|---|
| $D/E$, $k_D$, $k_E$, $T$ | WACC | dług po podatku |
| beta, $D/E$, $k_D$, $R_f$, $R_M$, $T$ | WACC | $k_E$ z CAPM |
| wartości $D$ i $E$, WACC, $k_D$, $R_f$, $R_M$, $T$ | beta | udziały, potem $k_E$ |
| wartości $D$ i $E$, WACC, beta, $R_f$, $T$ | zwrot z rynku | udziały, potem $k_E$ |
| WACC, $k_E$, $k_D$, $T$ | $D/E$ | dług po podatku, gotowy wzór |

Sprawdź, czy podano **zwrot z portfela rynkowego** (trzeba odjąć $R_f$), czy **premię** za ryzyko. Wśród odpowiedzi prawie zawsze stoi wynik pośredni, zwłaszcza $k_E$. W pytaniach opisowych szukaj zamienionych słów: właściciele i wierzyciele, przed i po opłaceniu, rosnąco i malejąco, kapitał własny i obcy.

## Zadania z rozwiązaniem

**Zadanie 1. WACC.** Kapitał własny 60 mln zł, dług 40 mln zł, $k_E=13\%$, dług 7%, podatek 19%.

$0{,}6\cdot13+0{,}4\cdot7\cdot0{,}81=$ **10,068%**.

**Zadanie 2. WACC z D/E.** $D/E=0{,}25$, $k_E=12\%$, $k_D=8\%$, $T=19\%$.

1. Udział długu: $0{,}25/1{,}25=20\%$.
2. $0{,}8\cdot12+0{,}2\cdot8\cdot0{,}81=$ **10,896%**.

**Zadanie 3. FCFF i FCFE.** EBIT 500, podatek 19%, amortyzacja 120, CAPEX 200, wzrost KON 30, odsetki 50, nowy dług netto 40.

1. $FCFF=405+120-200-30=$ **295**.
2. Zysk netto: $450\cdot0{,}81=364{,}5$.
3. $FCFE=364{,}5+120-200-30+40=$ **294,5**.

**Zadanie 4. DCF.** FCFF w latach 1–3: 100, 110 i 120 mln zł, potem +3% rocznie, WACC 10%, dług netto 300 mln zł, 50 mln akcji.

1. Wartość bieżąca prognozy: 271,98 mln zł.
2. $RV=120\cdot1{,}03/0{,}07=1\,765{,}71$, dziś 1 326,61 mln zł.
3. $EV=1\,598{,}58$ mln zł. Wartość rezydualna to 83% całości.
4. Kapitał własny: 1 298,58 mln zł, czyli **25,97 zł na akcję**.

## Typowe błędy

### Pomyłka 1: koszt kapitału własnego podany jako odpowiedź

W pytaniu o WACC z przykładu 2 zdający zaznacza 11%, w pytaniu o zwrot z rynku z przykładu 4 podaje 11,15%. To wynik pośredni. Zwrot z rynku otrzymasz dopiero po podzieleniu premii przez betę i dodaniu $R_f$.

### Pomyłka 2: brak tarczy podatkowej

W przykładzie 2 bez podatku: $\frac{11+0{,}6\cdot6}{1{,}6}=9{,}13\%$ zamiast 8,56%. Każda podana stawka podatku ma w tym zadaniu zostać użyta, i to tylko przy długu.

### Pomyłka 3: $D/E$ użyte jako udział długu

W przykładzie 2: $0{,}4\cdot11+0{,}6\cdot4{,}5=7{,}10\%$. Przy $D/E=0{,}6$ udział długu to $0{,}6/1{,}6=37{,}5\%$. Dla $D/E$ większego od 1 ten błąd dałby wręcz udział ponad 100%.

### Pomyłka 4: suma bez podzielenia przez $1+D/E$

$11+0{,}6\cdot4{,}5=13{,}70\%$. Wynik jest wyższy od obu składników, a średnia nie może być wyższa od największego z nich. Kontrola przedziału od razu to wykrywa.

### Pomyłka 5: odwrócone $D/E$

W przykładzie 5 zamiana miejsc daje $5{,}3/2{,}6=2{,}04$. To $E/D$. Sprawdź: WACC bliższe kosztowi kapitału własnego oznacza, że własnego jest więcej, więc $D/E$ musi być mniejsze od 1.

### Pomyłka 6: udział długu zamiast $D/E$

W tym samym przykładzie zdający podaje 0,33. Taka liczba też bywa w odpowiedziach. $D/E$ porównuje dług z kapitałem własnym, a nie z całością.

### Pomyłka 7: stopa rynku zamiast premii

W przykładzie 2: $4+1{,}4\cdot9=16{,}6\%$ zamiast 11%. Beta mnoży nadwyżkę rynku ponad stopę wolną od ryzyka. W pytaniu o betę ten błąd wygląda tak: $(11{,}15-3)/9=0{,}91$ zamiast 1,36.

### Pomyłka 8: zła para przepływu i stopy

FCFF dyskontowane kosztem kapitału własnego zaniża wartość, a FCFE dyskontowane WACC ją zawyża. Dopasuj odbiorców: przepływ właścicieli do stopy właścicieli, przepływ wszystkich do średniej wszystkich.

### Pomyłka 9: tarcza podatkowa policzona dwa razy

W CCF przepływ zawiera już oszczędność podatkową. Kto użyje do niego WACC po podatku, doliczy ją drugi raz. W CCF koszt długu wstawia się **bez** $(1-T)$.

### Pomyłka 10: wzrost kapitału obrotowego jako wpływ

W zadaniu 3 wychodzi $FCFF=405+120-200+30=355$ zamiast 295. Większe zapasy i należności trzeba sfinansować, więc to wydatek.

### Pomyłka 11: zapomniany dług netto

W zadaniu 4 podzielenie EV przez liczbę akcji daje 31,97 zł zamiast 25,97 zł. EV należy także do banków. Najpierw odejmij dług netto, potem dziel.

### Pomyłka 12: ECF jako pieniądze wierzycieli

Zdanie „ECF to przepływy należne wierzycielom” albo „przed opłaceniem odsetek” jest fałszywe. Equity to kapitał własny. ECF zostaje **po** zapłaceniu wszystkim innym.

## Do zapamiętania

- WACC = udział $E$ × $k_E$ + udział $D$ × $k_D(1-T)$, wagi rynkowe.
- Przy $x=D/E$: WACC = $[k_E+xk_D(1-T)]/(1+x)$.
- WACC leży między kosztem długu po podatku a $k_E$.
- $D/E=(k_E-WACC)/(WACC-k_D(1-T))$.
- Beta i zwrot z rynku: najpierw wyjmij $k_E$ z WACC.
- Akcje uprzywilejowane nie dają tarczy podatkowej.
- FCFF i WACC dają wartość firmy, FCFE i $k_E$ wartość kapitału własnego.
- Tarcza podatkowa siedzi w WACC (metoda FCF) albo w przepływie (CCF), nigdy w obu.
- WACC stosują FCF i CCF. ECF używa $k_E$, APV używa $k_U$.
- CCF = ECF + przepływy wierzycieli.
- APV = firma bez długu + tarcza − koszty trudności finansowych.
- Dobrze policzone cztery metody dają tę samą wartość.
- Wartość rezydualna leży na koniec ostatniego roku prognozy.
- IOS opada, MCC rośnie, budżet wyznacza ich przecięcie.
- Model trójfazowy służy firmom, które dziś rosną szybko.
