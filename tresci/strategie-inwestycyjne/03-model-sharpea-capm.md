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

W prawie każdym arkuszu jest jedno zadanie rachunkowe na **CAPM z kowariancją i wariancją rynku**, a co kilka sesji także pytanie o **zachowanie linii SML**. Zadania łączą zawsze te same pięć wielkości, a szukana jest za każdym razem inna.

## Model jednowskaźnikowy

Markowitz wymaga bardzo wielu kowariancji. Sharpe zauważył, że akcje poruszają się razem głównie dlatego, że reagują na ten sam rynek:

$$R_i = \alpha_i+\beta_i R_M+\varepsilon_i$$

Wykres tej zależności to **linia charakterystyczna papieru (SCL)**. Beta to jej nachylenie, alfa punkt przecięcia z osią, a $\varepsilon$ odchylenie losowe spółki.

$$\alpha_i = \bar R_i-\beta_i\bar R_M$$

**Przykład 1. Odczytanie linii.** $\alpha=1\%$, $\beta=1{,}2$. W miesiącu, w którym rynek zyskał 5%, model przewiduje $1+1{,}2\cdot5=7\%$. Akcja wzrosła o 4%, więc składnik losowy wyniósł −3%: zadziałało coś, co dotyczyło tylko tej spółki.

Ryzyko całkowite dzieli się na dwie części:

$$\sigma_i^2 = \beta_i^2\sigma_M^2+\sigma_{\varepsilon i}^2$$

Pierwsza to ryzyko systematyczne, a druga specyficzne. Udział pierwszej w całości to współczynnik determinacji:

$$R^2 = \frac{\beta_i^2\sigma_M^2}{\sigma_i^2} = \rho_{iM}^2$$

Kowariancja dwóch akcji w tym modelu: $cov(i,j)=\beta_i\beta_j\sigma_M^2$. Liczba danych: Markowitz potrzebuje $n(n+3)/2$ parametrów, a Sharpe $3n+2$. Dla 100 spółek to 5 150 wobec 302.

$$\beta_p = \sum w_i\beta_i$$

**Przykład 2. Beta portfela.** 40% akcji o becie 1,5, 35% o becie 0,9, 25% bonów skarbowych. $\beta_p=0{,}6+0{,}315+0=$ **0,915**. W odróżnieniu od odchylenia beta naprawdę jest średnią ważoną, bo dotyczy tylko ryzyka wspólnego, które się nie znosi.

## CAPM

CAPM odpowiada na pytanie, jakiej stopy należy wymagać za dane ryzyko.

$$E(R_i) = R_f+\beta_i\,\bigl(E(R_M)-R_f\bigr)$$

$R_f$ to stopa wolna od ryzyka, $E(R_M)-R_f$ premia za ryzyko rynkowe. Rynek nagradza tylko ryzyko systematyczne, bo specyficznego można się pozbyć za darmo.

Budowa wzoru jest intuicyjna. $R_f$ to zapłata za samo czekanie. Reszta to zapłata za ryzyko: ilość ryzyka (beta) razy jego cena (premia). Akcja o becie 0 zarabia $R_f$, o becie 1 tyle co rynek.

**Założenia:** inwestorzy mają awersję do ryzyka i jednakowe oczekiwania, pożyczają i lokują po stopie $R_f$, nie ma podatków, kosztów transakcyjnych ani inflacji, aktywa są doskonale podzielne, informacja jest darmowa, a nikt sam nie wpływa na ceny.

## Odwracanie CAPM

W pytaniach KNF beta nie jest zwykle podana. Trzeba ją zbudować z kowariancji i wariancji albo ze stóp zwrotu:

$$\beta = \frac{cov(R_i,R_M)}{\sigma_M^2}\qquad\qquad \beta = \frac{E(R_i)-R_f}{E(R_M)-R_f}$$

Oba wyrażenia są tą samą betą. Przyrównanie ich do siebie rozwiązuje każdy wariant.

| Szukane | Wzór |
|---|---|
| stopa z akcji | $R_f+\beta(R_M-R_f)$ |
| zwrot z rynku | $R_f+\frac{E(R_i)-R_f}{\beta}$ |
| stopa wolna od ryzyka | $\frac{\beta R_M-E(R_i)}{\beta-1}$ |
| wariancja rynku | $\frac{cov}{\beta}$ |
| kowariancja | $\beta\cdot\sigma_M^2$ |

**Przykład 3. Szukany zwrot z rynku.** $E(R_i)=9{,}8\%$, $R_f=5\%$, kowariancja 0,048, wariancja rynku 0,06.

1. $\beta=0{,}048/0{,}06=0{,}8$.
2. Premia rynkowa: $(9{,}8-5)/0{,}8=6{,}00$ pp.
3. $R_M=5+6=$ **11%**.

**Przykład 4. Szukana stopa wolna od ryzyka.** $E(R_i)=10{,}4\%$, $R_M=9\%$, kowariancja 0,070, wariancja 0,056.

1. $\beta=0{,}070/0{,}056=1{,}25$.
2. $10{,}4=R_f+1{,}25\cdot(9-R_f)=11{,}25-0{,}25R_f$.
3. $R_f=\frac{11{,}25-10{,}4}{0{,}25}=$ **3,40%**.
4. Sprawdzenie: $3{,}4+1{,}25\cdot5{,}6=10{,}4\%$.

**Przykład 5. Szukana wariancja rynku.** $E(R_i)=11{,}5\%$, $R_f=4\%$, $R_M=9\%$, kowariancja 0,135.

1. $\beta=(11{,}5-4)/(9-4)=1{,}5$.
2. $\sigma_M^2=0{,}135/1{,}5=$ **0,090**. Odchylenie rynku to $\sqrt{0{,}09}=30\%$, ale o nie nikt nie pyta.

Wariancja nigdy nie jest ujemna. Odpowiedź z minusem można skreślić bez liczenia.

## CML a SML

| | CML (linia rynku kapitałowego) | SML (linia rynku papierów wartościowych) |
|---|---|---|
| Oś pozioma | odchylenie standardowe $\sigma$ | beta |
| Dotyczy | tylko portfeli efektywnych | każdego aktywa i portfela |
| Nachylenie | $\frac{E(R_M)-R_f}{\sigma_M}$ | $E(R_M)-R_f$ |

$$E(R_p) = R_f+\frac{E(R_M)-R_f}{\sigma_M}\,\sigma_p$$

Na CML leżą kombinacje aktywa wolnego od ryzyka i portfela rynkowego. Na lewo od portfela rynkowego część pieniędzy jest ulokowana bez ryzyka, a na prawo inwestor dodatkowo pożycza.

Dlaczego pojedyncza akcja nie leży na CML? Bo ma ryzyko specyficzne, za które rynek nie płaci. Jej $\sigma$ jest wysokie, a zysk zależy tylko od bety. Leży więc **poniżej** CML, ale przy prawidłowej cenie dokładnie **na** SML.

**Przesunięcia SML.** Nachylenie SML to premia rynkowa $R_M-R_f$. Mówi, jakiego zwrotu na jednostkę ryzyka wymagają wszyscy inwestorzy. Gdy inwestorzy stają się mniej skłonni do ryzyka, premia rośnie i linia jest **bardziej stroma**. Zmiana inflacji lub stopy realnej **przesuwa** całą linię równolegle. Zmiana bety jednej spółki to ruch **wzdłuż** linii.

| Co się zmieniło | Co dzieje się na wykresie |
|---|---|
| ryzyko jednej spółki (np. nowy dług, inna branża) | punkt spółki przesuwa się **wzdłuż** SML |
| nastawienie inwestorów do ryzyka | zmienia się **nachylenie** SML |
| oczekiwany realny wzrost gospodarki, warunki na rynku kapitałowym (łatwy lub trudny pieniądz), oczekiwana inflacja | cała SML **przesuwa się** równolegle |

SML pokazuje relację ryzyka i zwrotu **w danym czasie**. Premia za ryzyko **nie jest stała**: w kryzysie rośnie, w hossie maleje. Zdanie, że nachylenie SML nie zmienia się w czasie, pojawiło się w arkuszach już kilka razy i za każdym razem było tym nieprawdziwym.

**Przykład 6. Dwa różne ruchy.** Na początku $R_f=4\%$, $R_M=9\%$, akcja ma $\beta=1{,}5$ i wymaganą stopę 11,5%.

- Inflacja podnosi $R_f$ i $R_M$ o 2 pp.: $6+1{,}5\cdot5=$ **13,5%**. Każde aktywo ma stopę o 2 pp. wyższą. To przesunięcie równoległe.
- Rośnie awersja do ryzyka, $R_M$ wynosi 11%, a $R_f$ się nie zmienia: $4+1{,}5\cdot7=$ **14,5%**. Akcja o becie 0,5 zyskuje tylko 1 pp. (z 6,5% do 7,5%). Linia jest stromsza.

## Niedowartościowanie i przewartościowanie

$$\alpha = \text{prognozowana stopa zwrotu}-\text{stopa wymagana z CAPM}$$

- $\alpha>0$: aktywo leży **nad** SML, jest **niedowartościowane**, kupuj.
- $\alpha<0$: leży **pod** SML, jest **przewartościowane**, sprzedaj.

Wyższa prognozowana stopa oznacza zbyt niską dzisiejszą cenę, stąd „nad linią” to „za tanio”.

**Przykład 7. Od ceny do alfy.** Kurs 50 zł, za rok prognoza 55 zł i dywidenda 1,50 zł. $R_f=4\%$, premia rynkowa 5%, $\beta=1{,}1$.

1. Stopa prognozowana: $(55+1{,}5)/50-1=13\%$.
2. Stopa wymagana: $4+1{,}1\cdot5=9{,}5\%$.
3. $\alpha=$ **+3,5 pp.**, akcja jest niedowartościowana.
4. Cena, przy której alfa zniknie: $56{,}5/1{,}095=51{,}60$ zł. Kupujący podnoszą kurs, aż prognozowana stopa spadnie do wymaganej.

**Przykład 8. Alfa bez zgadywania rynku.** Dwie akcje o becie 1,2 mają prognozowane stopy 12% i 9%, a wymagana wynosi 10%. Kupno pierwszej i krótka sprzedaż drugiej za tę samą kwotę daje portfel o becie zero i oczekiwanym zysku $12-9=3$ pp. Spadek rynku uderza w obie nogi tak samo, więc się znosi. Na tym polega podejście long-short z lekcji o strategiach.

**Trzy linie, trzy pytania.** Skróty łatwo pomylić, a każda linia opisuje co innego:

| Linia | Pytanie, na które odpowiada | Oś pozioma | Nachylenie |
|---|---|---|---|
| **SCL** (charakterystyczna) | jak ta akcja reaguje na rynek | stopa zwrotu z rynku | beta akcji |
| **SML** (rynku papierów) | jakiej stopy wymagać za betę | beta | premia rynkowa |
| **CML** (rynku kapitałowego) | co można uzyskać, łącząc portfel rynkowy z lokatą | odchylenie standardowe | premia rynkowa na jednostkę $\sigma_M$ |

SCL rysuje się z danych historycznych jednej spółki, więc każda spółka ma własną. SML i CML są wspólne dla całego rynku.

## Rozszerzenia

**Model APT** dopuszcza wiele czynników ryzyka: $E(R_i)=R_f+\sum b_{ik}\lambda_k$. **Model Famy i Frencha** dodaje do rynku czynnik wielkości spółki i relacji wartości księgowej do rynkowej.

APT opiera się na braku arbitrażu, a nie na tym, że wszyscy trzymają portfel rynkowy. Nie mówi, jakie czynniki należy wybrać. CAPM jest szczególnym przypadkiem z jednym czynnikiem.

## Jak pyta o to KNF

- Podane są cztery z pięciu wielkości: stopa akcji, $R_f$, $R_M$, kowariancja, wariancja. Najpierw **beta**, potem szukana.
- Kowariancja jest zapisana ułamkiem (0,054), a stopy procentem (9,61%). To nie przeszkadza, bo beta z obu dróg wychodzi bez jednostki. Nie przeliczaj jednej skali na drugą.
- Nazwy spółek bywają różne w dwóch częściach zdania. To pomyłka w treści, a nie podchwytliwość.
- W pytaniach o SML szukaj słów „stała” i „nie zmienia się”. Prawdziwe są zdania o zmianie nachylenia, przesunięciu linii i ruchu po linii.
- Po obliczeniu wykonaj podstawienie. Trwa kilka sekund i wyłapuje odwróconą betę.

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

**Zadanie 5. Portfel z kredytem.** Te same dane, klient chce zysku 13%. Udział portfela rynkowego: $(13-4)/(10-4)=1{,}5$. Pożycza więc 50% własnego kapitału po $R_f$, a ryzyko rośnie do $1{,}5\cdot20=$ **30%**.

## Typowe błędy

### Pomyłka 1: odwrócona beta

W przykładzie 3 zdający liczy $0{,}06/0{,}048=1{,}25$ i otrzymuje $R_M=5+4{,}8/1{,}25=8{,}84\%$ zamiast 11%. Kowariancja jest zawsze **w liczniku**. Kontrola: skoro akcja ma betę poniżej 1, a zarabia 9,8%, rynek musi zarabiać więcej.

### Pomyłka 2: mnożenie przez betę zamiast dzielenia

Ten sam przykład: $5+4{,}8\cdot0{,}8=8{,}84\%$. Mnoży się premię **rynku**, żeby otrzymać premię akcji. W drugą stronę trzeba dzielić.

### Pomyłka 3: zwrot z rynku zamiast premii

W zadaniu 1: $4+1{,}3\cdot10=17\%$ zamiast 11,8%. „Zwrot z portfela rynkowego” to $R_M$, od którego odejmij $R_f$. „Premia za ryzyko rynkowe” jest już różnicą i niczego się nie odejmuje.

### Pomyłka 4: zapomniane dodanie stopy wolnej od ryzyka

W przykładzie 3 zdający podaje 6%, czyli samą premię. Zwrot z rynku to premia **plus** $R_f$. Odpowiedź niższa o dokładnie $R_f$ od innej z listy jest typową przynętą.

### Pomyłka 5: wariancja przez pomnożenie

W przykładzie 5 $0{,}135\cdot1{,}5=0{,}2025$ zamiast 0,09. Skoro $\beta=cov/\sigma_M^2$, to $\sigma_M^2=cov/\beta$. Przy becie większej od 1 wariancja musi wyjść **mniejsza** od kowariancji.

### Pomyłka 6: zły znak przy wyznaczaniu stopy wolnej od ryzyka

W przykładzie 4 zdający dzieli przez $1+\beta$ albo gubi minus: $(11{,}25-10{,}4)/2{,}25=0{,}38\%$. Rozpisz równanie: po wymnożeniu nawiasu przy $R_f$ stoi $1-\beta$. Gdy beta jest większa od 1, a akcja zarabia więcej od rynku, $R_f$ musi być **niższa** od $R_M$.

### Pomyłka 7: odchylenie rynku użyte jak wariancja

W zadaniu 2: $0{,}024/0{,}20=0{,}12$ i stopa $3+0{,}12\cdot6=3{,}72\%$ zamiast 6,6%. Odchylenie 20% daje wariancję 0,04, a nie 0,4 ani 0,2. Przeczytaj, które z dwóch słów stoi w treści.

### Pomyłka 8: mylenie CML z SML

„SML dotyczy tylko portfeli efektywnych” albo „na osi SML jest odchylenie standardowe”. To opisy CML. Skojarz: **S** jak security, czyli każdy papier, a papier opisuje beta.

### Pomyłka 9: aktywo nad SML jako przewartościowane

„Jest wysoko, więc drogie”. Na osi pionowej stoi **stopa zwrotu**, a nie cena. Wysoka prognozowana stopa to niska cena dziś. W przykładzie 7 akcja nad linią jest warta 51,60 zł, a kosztuje 50 zł.

### Pomyłka 10: zmiana bety przesuwa SML

Spółka zaciągnęła dług i jej beta wzrosła. Linia pozostaje na miejscu, bo opisuje cały rynek. Przesuwa się **punkt** tej spółki. Linię zmieniają tylko czynniki wspólne dla wszystkich.

### Pomyłka 11: wysokie ryzyko specyficzne daje wyższą stopę

Akcja o $\sigma=50\%$ i becie 0,5 ma według CAPM niższą stopę wymaganą niż akcja o $\sigma=25\%$ i becie 1,1. Rynek nie płaci za ryzyko, którego można się pozbyć przez dywersyfikację.

## Do zapamiętania

- Ryzyko całkowite = systematyczne + specyficzne (w wariancjach).
- CAPM: $R_f+\beta\cdot$ premia rynkowa.
- $\beta=cov/\sigma_M^2$ = premia akcji / premia rynku.
- $R_M=R_f+(R_i-R_f)/\beta$.
- $R_f=(\beta R_M-R_i)/(\beta-1)$.
- $\sigma_M^2=cov/\beta$.
- Beta portfela to średnia ważona, bony skarbowe mają betę 0.
- SCL: nachylenie to beta. SML: nachylenie to premia rynkowa.
- Na CML tylko portfele efektywne, na SML wszystko.
- Nachylenie SML zmienia się wraz z awersją do ryzyka.
- Inflacja, realny wzrost i warunki rynku przesuwają całą SML.
- Zmiana ryzyka spółki to ruch wzdłuż SML.
- Nad SML: niedowartościowane. Pod SML: przewartościowane.
- CAPM nagradza tylko ryzyko systematyczne.
