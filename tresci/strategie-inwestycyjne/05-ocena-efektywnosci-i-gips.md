---
tytul: "Ocena efektywności zarządzania i standardy GIPS"
dzial: "Strategie inwestycyjne"
temat: "Ocena wyników zarządzania"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Ocena efektywności zarządzania i standardy GIPS

Z tej lekcji pochodzą co sesję dwa lub trzy pytania. Rachunkowe łączy **miernik Treynora z miernikiem Jensena**. Teoretyczne dotyczą **podziału wyniku według Famy**, **atrybucji** oraz **oceny portfela obligacji**. Definicje powtarzają się niemal dosłownie.

## Jak policzyć stopę zwrotu portfela

Klienci wpłacają i wypłacają pieniądze, co zaburza prosty rachunek.

**Stopa ważona czasem (TWR)** dzieli okres w chwilach wpłat i wypłat, a potem mnoży wyniki podokresów. Nie zależy od decyzji klienta, więc służy do **oceny zarządzającego**.

$$TWR = (1+r_1)(1+r_2)\cdots(1+r_n)-1$$

**Stopa ważona kapitałem (MWR)** to IRR przepływów klienta. Pokazuje, ile zarobił klient.

**Przykład 1. Dobry fundusz, stratny klient.** Fundusz zarabia w pierwszym roku 50%, w drugim traci 20%. $TWR=1{,}5\cdot0{,}8-1=20\%$ łącznie. Klient wpłacił 10 000 zł na początku i 90 000 zł po pierwszym roku. Na koniec ma $(15\,000+90\,000)\cdot0{,}8=84\,000$ zł z wpłaconych 100 000 zł. Zarządzający wypracował dodatni wynik, a klient stracił, bo większość pieniędzy przyniósł tuż przed spadkiem.

## Porównanie z benchmarkiem

Benchmark to portfel odniesienia. Powinien być znany z góry, możliwy do zainwestowania, mierzalny i zgodny ze stylem portfela.

- **Aktywna stopa zwrotu**: $R_p-R_B$.
- **Tracking error**: odchylenie standardowe tej różnicy.
- **Information ratio**:

$$IR = \frac{\bar R_p-\bar R_B}{TE}$$

**Atrybucja** rozdziela różnicę na efekt alokacji (dobór klas lub sektorów) i selekcji (dobór papierów).

**Przykład 2. Zła miara porównania.** Fundusz małych spółek zarobił 12%, a WIG20 8%. Indeks małych spółek zyskał w tym czasie 16%. Wobec WIG20 wynik wygląda świetnie, wobec właściwego benchmarku fundusz przegrał o **4 punkty**.

## Mierniki uwzględniające ryzyko

$$S_p = \frac{\bar R_p-R_f}{\sigma_p}\qquad\text{(Sharpe)}$$

$$T_p = \frac{\bar R_p-R_f}{\beta_p}\qquad\text{(Treynor)}$$

$$\alpha_p = \bar R_p-\bigl[R_f+\beta_p(\bar R_M-R_f)\bigr]\qquad\text{(Jensen)}$$

| Miernik | Ryzyko | Kiedy stosować |
|---|---|---|
| Sharpe | całkowite ($\sigma$) | portfel jest całym majątkiem klienta |
| Treynor | systematyczne ($\beta$) | portfel jest częścią dobrze zdywersyfikowanej całości |
| Jensen | systematyczne ($\beta$) | wynik w punktach procentowych ponad CAPM |

Wszystkie trzy mają ten sam licznik lub punkt wyjścia: nadwyżkę ponad $R_f$. Sharpe i Treynor dzielą ją przez ryzyko, a Jensen odejmuje od niej to, co należało się za ryzyko.

Portfel lepszy od rynku ma Sharpe'a większy od nachylenia CML, Treynora większego od nachylenia SML albo dodatnią alfę Jensena. Dla portfela w pełni zdywersyfikowanego Sharpe i Treynor dają ten sam ranking. Różnica rankingów świadczy o ryzyku specyficznym.

**Miernik Sortino** zamiast $\sigma$ używa odchylenia w dół. **M²** wyraża wynik Sharpe'a w procentach:

$$M^2 = R_f+S_p\cdot\sigma_M$$

**Przykład 3. M².** Portfel: zysk 14%, $\sigma=25\%$. $R_f=4\%$, $\sigma_M=15\%$, rynek 9%. $S=10/25=0{,}40$, $M^2=4+0{,}40\cdot15=$ **10%**. Gdyby portfel miał ryzyko rynku, zarobiłby 10%, o 1 punkt więcej od niego.

## Od Treynora do Jensena i z powrotem

W pytaniach KNF podany jest jeden miernik, a szukany drugi albo zwrot z rynku. Zawsze przechodzi się przez **betę i nadwyżkę portfela**.

$$\bar R_p-R_f = T_p\cdot\beta_p\qquad\qquad \alpha_p = (\bar R_p-R_f)-\beta_p(\bar R_M-R_f)$$

| Dane | Szukane | Kroki |
|---|---|---|
| $T$, $R_p$, $\beta$, $R_M$ | $\alpha$ | $R_f=R_p-T\beta$, potem wzór Jensena |
| $\alpha$, $R_p$, $R_f$, $R_M$ | $T$ | $\beta=\frac{(R_p-R_f)-\alpha}{R_M-R_f}$, potem $T=\frac{R_p-R_f}{\beta}$ |
| $\alpha$, $R_p$, $R_f$, $T$ | $R_M$ | $\beta=\frac{R_p-R_f}{T}$, potem $R_M=R_f+\frac{(R_p-R_f)-\alpha}{\beta}$ |

**Przykład 4. Z Treynora do Jensena.** $T=7\%$, $R_p=12{,}4\%$, $\beta=1{,}2$, $R_M=8\%$.

1. $R_f=12{,}4-1{,}2\cdot7=12{,}4-8{,}4=4{,}0\%$.
2. Należało się: $4+1{,}2\cdot(8-4)=8{,}8\%$.
3. $\alpha=12{,}4-8{,}8=$ **3,6%**.
4. Skrót: $\alpha=\beta\,(T-(R_M-R_f))=1{,}2\cdot(7-4)=3{,}6\%$.

**Przykład 5. Z Jensena do Treynora.** $\alpha=2{,}5\%$, $R_p=10\%$, $R_f=4\%$, $R_M=9\%$.

1. Nadwyżka portfela: 6%. Z tego za ryzyko: $6-2{,}5=3{,}5\%$.
2. $\beta=3{,}5/(9-4)=0{,}70$.
3. $T=6/0{,}7=$ **8,57%**.

Wysoki Treynor, dużo wyższy od stopy zwrotu portfela, jest normalny przy małej becie.

**Przykład 6. Szukany zwrot z rynku.** $\alpha=1{,}8\%$, $R_p=9\%$, $R_f=3\%$, $T=5\%$.

1. $\beta=(9-3)/5=1{,}2$.
2. Zapłata za ryzyko: $6-1{,}8=4{,}2\%$.
3. $R_M=3+4{,}2/1{,}2=$ **6,50%**.
4. Sprawdzenie: $\alpha=1{,}2\cdot(5-3{,}5)=1{,}8$.

## Rozkład wyniku według Famy

Fama rozbija nadwyżkę portfela nad stopę wolną od ryzyka na części.

- **Wskaźnik selektywności** (selectivity): o ile portfel był lepszy od prostej strategii „kup i trzymaj” o tym samym ryzyku systematycznym. To odpowiednik alfy Jensena.
- **Wskaźnik dywersyfikacji** (diversification): dodatkowa stopa zwrotu, która powinna wynagrodzić **niepełną dywersyfikację**. Wynika z całej niesystematycznej zmienności portfela.
- **Selektywność netto**: selektywność minus dywersyfikacja. Dodatnia oznacza, że dobór papierów wynagrodził dodatkowe ryzyko.
- **Wskaźnik ryzyka**: część nadwyżki, która należała się za samo ryzyko systematyczne, czyli $\beta_p(\bar R_M-R_f)$.

$$\bar R_p-R_f = \text{ryzyko}+\text{selektywność}$$

$$\text{selektywność netto} = \bar R_p-\Bigl[R_f+\frac{\sigma_p}{\sigma_M}(\bar R_M-R_f)\Bigr]$$

$$\text{dywersyfikacja} = \Bigl(\frac{\sigma_p}{\sigma_M}-\beta_p\Bigr)(\bar R_M-R_f)$$

W portfelu w pełni zdywersyfikowanym wskaźnik dywersyfikacji wynosi zero, bo wtedy $\sigma_p/\sigma_M=\beta_p$.

| Opis w pytaniu | Nazwa |
|---|---|
| o ile lepsza rentowność od portfela „kupuj i trzymaj” o takim samym ryzyku | wskaźnik **selektywności** |
| dodatkowy zwrot z tytułu niepełnej dywersyfikacji | wskaźnik **dywersyfikacji** |
| przeinwestowanie lub niedoinwestowanie segmentu rynku | efekt **alokacji** (to nie Fama) |
| nazwy „wskaźnik Famy”, „dywersyfikacja brutto” | przynęty |

**Przykład 7. Co znaczy słaba dywersyfikacja.** $R_f=4\%$, premia rynkowa 5%, $\sigma_M=20\%$. Portfel: $\beta=0{,}9$, $\sigma=30\%$, zysk 11%.

1. Ryzyko: $0{,}9\cdot5=4{,}5$ pp.
2. Selektywność: $11-4-4{,}5=$ **2,5 pp.**
3. Dywersyfikacja: $(1{,}5-0{,}9)\cdot5=$ **3,0 pp.**
4. Netto: $2{,}5-3{,}0=$ **−0,5 pp.**

Zarządzający wybrał dobre spółki (alfa dodatnia), ale skupił się na zbyt niewielu. Za tyle ryzyka należało się więcej.

## Atrybucja portfela akcji

Atrybucja szuka **przyczyn** wartości dodanej. Pytanie o cel analizy atrybutowej kategorii papierów (asset class attribution analysis) ma dokładnie taką odpowiedź: określenie przyczyn rentowności o wartości dodanej. Nie chodzi o wyznaczenie wyniku portfela „kup i trzymaj” ani prostej rynku.

Wagi portfela i benchmarku oznaczamy $w_P$ i $w_B$, stopy zwrotu sektorów $r_P$ i $r_B$, a cały wynik benchmarku $R_B$.

$$\text{efekt alokacji} = \sum (w_P-w_B)(r_B-R_B)$$

$$\text{efekt selekcji} = \sum w_P\,(r_P-r_B)$$

- **Allocation effect** (alokacji): przeważenie sektorów, które wypadły lepiej od całego benchmarku.
- **Selection effect** (selekcji, w arkuszach „doboru”): lepsze papiery **wewnątrz** sektorów.

W tej wersji suma obu efektów to cała różnica między portfelem a benchmarkiem. Bywa też wersja z trzecim składnikiem, efektem interakcji.

W arkuszach alokację opisuje się jako mierzenie **przeinwestowania lub niedoinwestowania** segmentu w odniesieniu do całkowitego zwrotu z portfela wzorcowego, a dobór jako osiąganie w segmentach zwrotów **wyższych** niż w portfelu wzorcowym.

**Przykład 8. Pełna atrybucja.**

| Sektor | $w_P$ | $w_B$ | $r_P$ | $r_B$ |
|---|---|---|---|---|
| banki | 60% | 40% | 12% | 10% |
| przemysł | 40% | 60% | 3% | 5% |

1. Benchmark: $0{,}4\cdot10+0{,}6\cdot5=7\%$. Portfel: $0{,}6\cdot12+0{,}4\cdot3=8{,}4\%$. Różnica **1,4 pp.**
2. Alokacja: $0{,}2\cdot(10-7)+(-0{,}2)\cdot(5-7)=0{,}6+0{,}4=$ **1,0 pp.**
3. Selekcja: $0{,}6\cdot2+0{,}4\cdot(-2)=1{,}2-0{,}8=$ **0,4 pp.**
4. Suma: 1,4 pp. Większość przewagi dał wybór sektorów, a nie spółek. W przemyśle dobór był wręcz szkodliwy.

## Ocena portfela obligacji

Dla obligacji beta nie jest wygodną miarą ryzyka. Zastępuje ją **duration**. **Linia rynku obligacji** (bond market line) to prosta łącząca dwa punkty na wykresie duration i zwrotu: weksle skarbowe oraz indeks rynku obligacji. Pokazuje, jaki zwrot należy się za daną duration.

Wynik portfela obligacji rozkłada się na cztery efekty:

| Efekt | Źródło |
|---|---|
| **policy effect** (polityki) | długoterminowa duration ustalona z klientem inna niż duration indeksu |
| **interest rate anticipation effect** (przewidywania stopy oprocentowania) | zmiana duration na podstawie prognoz stóp |
| **analysis effect** (analizy) | wybór obligacji niedowartościowanych |
| **trading effect** (obrotu, handlu) | krótkoterminowe transakcje, okazje rynkowe |

Trzy ostatnie razem to **management effect** (efekt zarządzania), czyli wkład zarządzającego. Policy effect do niego **nie należy**, bo wynika z ustaleń z klientem.

Dwa pierwsze efekty to ruch **wzdłuż** linii rynku obligacji (inna duration). Analiza i obrót to razem różnica między rzeczywistym zwrotem a zwrotem oczekiwanym dla posiadanej duration, czyli odległość **od** linii. Efekt obrotu liczy się jako **resztę**, po odjęciu efektu analizy od tej całkowitej nadwyżki.

**Przykład 9. Cztery efekty na liczbach.** Weksle skarbowe 4% (duration 0), indeks 6,5% (duration 5). Każdy rok duration daje więc 0,5 pp. Polityka klienta: duration 6. Zarządzający spodziewał się spadku stóp i utrzymywał duration 7. Portfel zarobił 8,1%, a nieruszany w ciągu roku zarobiłby 7,9%.

1. Policy: $(6-5)\cdot0{,}5=$ **0,5 pp.**
2. Anticipation: $(7-6)\cdot0{,}5=$ **0,5 pp.**
3. Oczekiwany zwrot dla duration 7: $4+7\cdot0{,}5=7{,}5\%$.
4. Analysis: $7{,}9-7{,}5=$ **0,4 pp.** Trading: $8{,}1-7{,}9=$ **0,2 pp.**
5. Management effect: $0{,}5+0{,}4+0{,}2=$ **1,1 pp.** Razem z polityką 1,6 pp., czyli dokładnie $8{,}1-6{,}5$.

**Model Fonga, Pearsona i Vasicka** dzieli wynik na dwie części:

- **efekt zewnętrznych stóp procentowych**, na który zarządzający nie ma wpływu: część oczekiwana i nieoczekiwana (może być ujemna),
- **wkład zarządzania**: zarządzanie terminami (maturity), rozpiętością i jakością (spread, quality) oraz dobór konkretnych papierów.

Część **oczekiwana** to zwrot z papierów bez ryzyka niewypłacalności przy założeniu, że terminowe stopy procentowe się nie zmienią. Część **nieoczekiwana** wynika z rzeczywistych zmian tych stóp i dotyczy całego rynku skarbowego, dlatego **nie należy** do wkładu zarządzania.

Zarządzanie rozpiętością i jakością pokazuje, co dał wybór obligacji z różnych sektorów i o różnej wiarygodności.

W arkuszu z października 2023 r. jako składowe całkowitego zwrotu z portfela obligacji klucz wskazał: efekt stopy przychodu w terminie płatności (**dochodu**), efekt **stopy oprocentowania** i efekt **sektora i jakości**. „Efektu reszty” nie zaliczył. Zapamiętaj tę trójkę w takim brzmieniu.

**Efekt stopy oprocentowania może być ujemny.** Gdy stopy rosną, ceny spadają. Zdanie, że przyjmuje wyłącznie wartości nieujemne, jest fałszywe.

**Przykład 10. Wynik ujemny mimo dobrej pracy.** Część oczekiwana 5,0%, nieoczekiwana −6,2% (stopy wzrosły), terminy +0,4, jakość +0,3, dobór +0,2. Efekt zewnętrzny: −1,2%. Wkład zarządzania: **+0,9 pp.** Portfel stracił 0,3%, ale nie z winy zarządzającego.

## GIPS

Global Investment Performance Standards to dobrowolne standardy etyczne CFA Institute dotyczące rzetelnej prezentacji wyników. Najważniejsze zasady:

- zgodność deklaruje **cała firma**, a nie pojedynczy produkt lub zarządzający,
- wszystkie rzeczywiste, dyskrecjonalne portfele, za które pobierana jest opłata, muszą trafić do co najmniej jednego **kompozytu** (grupy portfeli o podobnej strategii),
- kompozyt zawiera też portfele zakończone, do ostatniego pełnego okresu zarządzania. Zapobiega to pokazywaniu samych zwycięzców (survivorship bias),
- co do zasady używa się stóp ważonych czasem,
- wymagana jest historia co najmniej 5 lat (lub od powstania firmy), a potem wydłużanie jej do 10 lat,
- trzeba pokazać benchmark i ujawnić zasady,
- wyników symulowanych nie wolno łączyć z rzeczywistymi,
- weryfikacja przez niezależny podmiot jest zalecana, ale nieobowiązkowa.

**Sytuacja 1.** Firma prowadzi 40 portfeli o strategii dywidendowej. W folderze pokazuje średni wynik ośmiu najlepszych i pisze „zgodnie z GIPS”. To niedozwolone: do kompozytu wchodzą **wszystkie** portfele o tej strategii, także zamknięte po słabych wynikach. Nie wolno też napisać, że zgodny jest jeden fundusz albo jeden zarządzający.

## Jak pyta o to KNF

- **Zadanie z Treynorem i Jensenem**: wypisz cztery dane i ustal, czego brakuje. Najpierw nadwyżka portfela albo $R_f$, potem beta.
- **Definicje Famy**: „o takim samym ryzyku” to selektywność, „niepełna dywersyfikacja” to dywersyfikacja. Odpowiedzi o alokacji i doborze należą do atrybucji.
- **Efekt zarządzania**: zaznacz trzy z czterech efektów, bez polityki.
- **Fong, Pearson, Vasicek**: skreśl to, co „nieoczekiwane” lub „zewnętrzne”, gdy pytanie dotyczy wkładu zarządzania.
- Mierniki podawane są w procentach, choć Treynor jest ilorazem. Beta nie ma jednostki, więc $T$ zachowuje procenty.

## Zadania z rozwiązaniem

**Zadanie 1.** $R_f=4\%$, rynek: zysk 10%, $\sigma=15\%$. Portfel A: 13%, $\sigma=20\%$, $\beta=1{,}2$. Portfel B: 11%, $\sigma=25\%$, $\beta=0{,}8$.

| Miernik | A | B | Rynek |
|---|---|---|---|
| Sharpe | 0,450 | 0,280 | 0,400 |
| Treynor | 7,50 | 8,75 | 6,00 |
| Jensen | 1,80 pp. | 2,20 pp. | 0 |

Według Sharpe'a lepszy jest **A**, a B jest gorszy od rynku. Według Treynora i Jensena lepszy jest **B**. Powód: B ma dużo ryzyka specyficznego, którego dwa ostatnie mierniki nie widzą.

**Zadanie 2.** Portfel zaczyna od 100 000 zł i po pół roku rośnie do 110 000 zł. Klient wpłaca 50 000 zł. Na koniec roku portfel jest wart 152 000 zł. Podaj TWR.

1. $r_1=10\%$, $r_2=152/160-1=-5\%$.
2. $TWR=1{,}10\cdot0{,}95-1=$ **4,50%**.
3. MWR (roczna) jest niższa, około 1,60%, bo klient wpłacił tuż przed spadkiem.

**Zadanie 3.** Portfel zarobił średnio 9,5%, benchmark 8%, tracking error 3%. IR?

$1{,}5/3=$ **0,50**.

**Zadanie 4. Od Treynora do Jensena.** Portfel ma $\beta=1{,}2$ i Treynora 7%. Premia rynkowa $R_M-R_f$ wynosi 6%. Ile wynosi alfa?

1. $\alpha=\beta\,(T-(\bar R_M-R_f))$.
2. $1{,}2\cdot(7-6)=$ **1,2 pp.**

**Zadanie 5. Fama.** $R_f=4\%$, rynek 10%, $\sigma_M=15\%$. Portfel: 13%, $\beta=1{,}2$, $\sigma=20\%$.

1. Selektywność: $13-(4+1{,}2\cdot6)=$ 1,80 pp.
2. Selektywność netto: $13-(4+\frac{20}{15}\cdot6)=$ **1,00 pp.**
3. Dywersyfikacja: $1{,}80-1{,}00=$ **0,80 pp.**

## Typowe błędy

### Pomyłka 1: stopa wolna od ryzyka podana jako alfa

W przykładzie 4 pierwszym wynikiem jest $R_f=4\%$, a w odpowiedziach stoi blisko poprawnych 3,6%. To dopiero krok pierwszy. Zapisuj symbol przy każdej liczbie, a nie same liczby.

### Pomyłka 2: nadwyżka portfela podana jako Treynor

W przykładzie 5 zdający zaznacza 6%, czyli $R_p-R_f$. Treynor to nadwyżka **podzielona przez betę**. Tylko przy becie równej 1 obie liczby są jednakowe.

### Pomyłka 3: pominięte $R_f$ w alfie Jensena

W przykładzie 4: $12{,}4-1{,}2\cdot8=2{,}80\%$ zamiast 3,6%. Beta mnoży **premię** rynku, a stopę wolną od ryzyka dodaje się osobno.

### Pomyłka 4: alfa dodana zamiast odjętej przy szukaniu bety

W przykładzie 5: $(6+2{,}5)/5=1{,}7$, a stąd $T=6/1{,}7=3{,}53\%$ zamiast 8,57%. Dodatnia alfa oznacza, że część wyniku **nie** jest zapłatą za ryzyko. Trzeba ją odjąć, zanim wyliczysz betę.

### Pomyłka 5: zwrot z rynku bez stopy wolnej od ryzyka

W przykładzie 6 zdający podaje $4{,}2/1{,}2=3{,}5\%$. To premia rynkowa. Zwrot z rynku jest o $R_f$ wyższy i wynosi 6,5%. Podstawienie do wzoru na alfę wykryje pomyłkę.

### Pomyłka 6: Sharpe z betą, Treynor z odchyleniem

Dla portfela A z zadania 1 zamiana daje $9/1{,}2=7{,}5$ jako „Sharpe” i $9/20=0{,}45$ jako „Treynor”. Skojarz: **S**harpe i **s**igma zaczynają się tą samą literą.

### Pomyłka 7: selektywność pomylona z dywersyfikacją

Oba opisy zaczynają się od „o ile” lub „dodatkowy zwrot”. Selektywność to **przewaga**, którą portfel osiągnął. Dywersyfikacja to **wymóg**, ile powinien był dodatkowo zarobić za ryzyko specyficzne. W przykładzie 7 było to 2,5 i 3,0 pp.

### Pomyłka 8: efekt polityki w efekcie zarządzania

W przykładzie 9 doliczenie polityki daje 1,6 zamiast 1,1 pp. Duration 6 wybrał klient, zanim zarządzający cokolwiek zrobił. Efekt zarządzania to **przewidywanie, analiza i obrót**.

### Pomyłka 9: nieoczekiwany zwrot jako zasługa zarządzającego

„Nieoczekiwany” brzmi jak sukces ponad plan. W modelu Fonga, Pearsona i Vasicka to jednak skutek zmian stóp na całym rynku. W przykładzie 10 wyniósł −6,2% i zarządzający nie miał na niego wpływu.

### Pomyłka 10: alokacja pomylona z doborem

„Kupił dużo banków, a banki wzrosły” to **alokacja**. „Kupił lepsze banki niż inni” to **dobór**. W przykładzie 8 pomnożenie wag benchmarku przez różnice stóp daje $0{,}4\cdot2+0{,}6\cdot(-2)=-0{,}4$. To selekcja bez efektu interakcji, dlatego trzeba sprawdzić, jakiej wersji używa zadanie.

### Pomyłka 11: ocena zarządzającego według MWR

W przykładzie 1 klient stracił 16 000 zł, ale to on zdecydował o wpłacie 90 000 zł. Zarządzający kontroluje skład portfela, a nie terminy wpłat. Do jego oceny służy TWR.

### Pomyłka 12: GIPS jako przepis prawa

Standardy są **dobrowolne**, weryfikacja także. Nie nadaje ich ani nie egzekwuje KNF. Kto jednak deklaruje zgodność, musi spełnić wszystkie wymagania w całej firmie.

## Do zapamiętania

- Sharpe: ryzyko całkowite. Treynor i Jensen: beta.
- $R_f=R_p-T\beta$.
- $\beta=[(R_p-R_f)-\alpha]/(R_M-R_f)=(R_p-R_f)/T$.
- $\alpha=\beta(T-(R_M-R_f))$.
- Dodatnia alfa Jensena: portfel nad SML.
- TWR ocenia zarządzającego, MWR wynik klienta.
- Selektywność: przewaga nad „kup i trzymaj” o tym samym ryzyku.
- Dywersyfikacja: dodatkowy zwrot za niepełną dywersyfikację.
- Alokacja: waga segmentów. Dobór: papiery w segmentach.
- Celem atrybucji jest znalezienie przyczyn wartości dodanej.
- Linia rynku obligacji: weksle skarbowe i indeks, na osi duration.
- Management effect to anticipation, analysis i trading, bez policy.
- Efekt obrotu to reszta po odjęciu efektu analizy.
- Fong, Pearson, Vasicek: wkład zarządzania to terminy, jakość i dobór.
- Efekt stopy oprocentowania może być ujemny.
- GIPS: cała firma, kompozyty, dobrowolność, bez wybierania najlepszych portfeli.
