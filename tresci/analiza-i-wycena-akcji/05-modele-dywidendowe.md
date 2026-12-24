---
tytul: "Modele dywidendowe: Williams i Gordon"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Modele dywidendowe"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Modele dywidendowe: Williams i Gordon

KNF daje w każdym arkuszu zwykle dwa zadania z tej lekcji: jedno łączy **cenę, dywidendę i ROE**, drugie **wsteczne C/Z ze stopą zatrzymania zysku**. Szukana bywa za każdym razem inna, ale wzory są tylko trzy.

## Idea

Akcja jest warta tyle, ile dziś warte są wszystkie przyszłe dywidendy. $D_t$ to dywidenda w roku $t$, $r$ wymagana stopa zwrotu (w innych źródłach $k$).

$$P_0 = \sum_{t=1}^{\infty}\frac{D_t}{(1+r)^t}$$

To ogólny model Williamsa. Inwestor, który planuje sprzedaż po $n$ latach, dostaje ten sam wynik, bo cena sprzedaży też zależy od dalszych dywidend:

$$P_0 = \sum_{t=1}^{n}\frac{D_t}{(1+r)^t}+\frac{P_n}{(1+r)^n}$$

Dlaczego dywidendy, a nie zyski? Bo zysk zatrzymany w spółce dopiero w przyszłości wróci do akcjonariusza jako wyższa dywidenda. Liczenie i zysku, i dywidendy oznaczałoby policzenie tych samych pieniędzy dwa razy. Model należy do metod **dochodowych**, bo opiera się na przyszłych wpływach, a nie na majątku.

**Przykład 1. Akcja trzymana rok.** Za rok spółka wypłaci 3 zł, a kurs wyniesie wtedy 62 zł. Wymagana stopa 11%.

$$P_0=\frac{3+62}{1{,}11}=58{,}56\ \text{zł}$$

## Stała dywidenda

$$P_0 = \frac{D}{r}$$

To renta wieczysta. Tak wycenia się też akcje uprzywilejowane co do dywidendy. Dywidenda 6 zł i stopa 8% dają $6/0{,}08=75$ zł. Odwracając wzór, przy cenie 60 zł inwestor zarabia $6/60=10\%$.

## Stały wzrost: model Gordona

$$P_0 = \frac{D_1}{r-g} = \frac{D_0\,(1+g)}{r-g}$$

$D_0$ to dywidenda właśnie wypłacona, $D_1$ przyszła. Warunek: $g<r$. Model pasuje do dojrzałych spółek o stabilnej wypłacie.

Dlaczego musi być $g<r$? Gdyby dywidendy rosły szybciej, niż je dyskontujemy, każda kolejna byłaby dziś warta więcej od poprzedniej, a suma nie miałaby końca. W praktyce żadna firma nie może rosnąć zawsze szybciej od gospodarki.

| Zwrot w treści | Znaczenie |
|---|---|
| wypłaciła, ostatnia, bieżąca dywidenda | $D_0$, trzeba pomnożyć przez $(1+g)$ |
| wypłaci, prognozowana na koniec roku, przyszłoroczna | $D_1$, wstaw bez zmian |

Z modelu wynika **wymagana stopa zwrotu**, czyli stopa dywidendy plus wzrost:

$$r = \frac{D_1}{P_0}+g$$

oraz **implikowane tempo wzrostu**, czyli takie, jakie zakłada rynek:

$$g = \frac{P_0\,r-D_0}{P_0+D_0}$$

Gdy znana jest $D_1$, wystarczy prostsze $g=r-D_1/P_0$.

Wymaganą stopę można oszacować także z CAPM lub jako rentowność obligacji spółki powiększoną o premię za ryzyko.

**Przykład 2. Wrażliwość wyceny.** $D_1=4$ zł, $r=10\%$. Przy $g=5\%$ cena wynosi 80 zł, przy $g=6\%$ już 100 zł, a przy $g=7\%$ aż 133,33 zł. Jeden punkt procentowy zmienia wycenę o jedną czwartą i więcej, bo liczy się mała różnica $r-g$. To główna słabość modelu.

## Cena, dywidenda i ROE w jednym zadaniu

Łącznikiem jest tempo wzrostu. Z jednej strony wynika z ceny, a z drugiej z zatrzymanego zysku:

$$g = r-\frac{D_1}{P_0}\qquad\text{oraz}\qquad g = ROE\cdot b$$

$b$ to **współczynnik zatrzymania** zysku (retention rate), a $1-b$ to **stopa wypłaty** (dividend payout ratio). Razem dają 1.

Kolejność jest zawsze taka sama:

1. $D_1/P_0$, czyli różnica $r-g$.
2. $g=r-D_1/P_0$.
3. $b=g/ROE$ albo $ROE=g/b$.
4. Sprawdź, czy pytanie dotyczy **zatrzymania**, czy **wypłaty**.

**Przykład 3. Szukana stopa wypłaty.** Cena 500 zł, $r=9{,}5\%$, ROE 14%, prognozowana dywidenda 26 zł.

1. $26/500=5{,}2\%$.
2. $g=9{,}5-5{,}2=4{,}3\%$.
3. $b=4{,}3/14=0{,}3071$.
4. Wypłata: $1-0{,}3071=$ **69,29%**. Zatrzymanie wynosi 30,71%.

**Przykład 4. Szukane ROE.** Cena 720 zł, $r=8{,}4\%$, stopa wypłaty 35%, prognozowana dywidenda 38,16 zł.

1. $38{,}16/720=5{,}30\%$.
2. $g=8{,}40-5{,}30=3{,}10\%$.
3. Zatrzymanie: $1-0{,}35=0{,}65$.
4. $ROE=3{,}10/0{,}65=$ **4,77%**.

## Model dwufazowy

Gdy spółka na razie rośnie szybciej:

1. policz dywidendy z okresu szybkiego wzrostu i zdyskontuj każdą,
2. policz cenę na koniec tego okresu wzorem Gordona,
3. zdyskontuj tę cenę i dodaj.

$$P_n = \frac{D_n\,(1+g_2)}{r-g_2}$$

W fazie szybkiego wzrostu $g_1$ może być wyższe od $r$, bo trwa ona skończoną liczbę lat. Warunek $g<r$ dotyczy tylko fazy końcowej. Istnieje też model trójfazowy z okresem przejściowym. Stosuje się go do spółek, które **dziś rosną szybko**.

**Kiedy który model.** Stała dywidenda pasuje do akcji uprzywilejowanych, Gordon do spółek dojrzałych (energetyka, telekomunikacja, duże banki), dwufazowy do spółek, które za kilka lat zwolnią. Spółki, która dywidendy nie płaci i nie zapowiada, nie wycenisz żadnym z nich bez dodatkowych założeń. Wtedy stosuje się przepływy FCFE, czyli to, co spółka **mogłaby** wypłacić.

## Wartość szans rozwoju

$$P_0 = \frac{EPS_1}{r}+PVGO$$

Pierwszy składnik to wartość spółki wypłacającej cały zysk i niezwiększającej skali. PVGO to wartość przyszłych inwestycji. Jest dodatnia tylko, gdy $ROE>r$.

**Przykład 5. Kiedy zatrzymanie zysku ma sens.** $EPS_1=8$ zł, $r=12\%$. Bez zatrzymywania cena to $8/0{,}12=66{,}67$ zł. Spółka zatrzymuje połowę zysku:

| ROE | $g=0{,}5\cdot ROE$ | $D_1$ | cena |
|---|---|---|---|
| 8% | 4% | 4 zł | 50,00 zł |
| 12% | 6% | 4 zł | 66,67 zł |
| 16% | 8% | 4 zł | 100,00 zł |

Wzrost jest dodatni w każdym wierszu, a cena rośnie tylko w ostatnim. Sam wzrost nie tworzy wartości. Tworzy ją wzrost finansowany z inwestycji zarabiających więcej, niż wymaga inwestor.

## C/Z z modelu Gordona

Dzieląc wzór Gordona przez zysk na akcję, otrzymuje się uzasadnione C/Z:

$$\text{leading } P/E = \frac{P_0}{E_1}=\frac{1-b}{r-g}$$

$$\text{trailing } P/E = \frac{P_0}{E_0}=\frac{(1-b)(1+g)}{r-g}$$

Leading odnosi cenę do zysku **prognozowanego**, trailing do **ostatniego osiągniętego**. Przy dodatnim $g$ trailing jest wyższy. KNF opisuje trailing jako „bieżąca cena do bieżącego zysku” i nazywa go wstecznym.

Trailing ma dodatkowe $(1+g)$, bo dywidenda w liczniku jest przyszłoroczna, a zysk w mianowniku tegoroczny. Ten czynnik wyrównuje daty.

Ze wzoru na trailing można wyznaczyć każdą wielkość:

$$1-b = \frac{P/E\cdot(r-g)}{1+g}\qquad\qquad r = \frac{(1-b)(1+g)}{P/E}+g$$

**Przykład 6. Szukane wsteczne C/Z.** Zatrzymanie 55%, $g=5\%$, $r=8\%$.

1. Wypłata: $1-0{,}55=0{,}45$.
2. $\frac{0{,}45\cdot1{,}05}{0{,}08-0{,}05}=\frac{0{,}4725}{0{,}03}=$ **15,75**.

**Przykład 7. Szukana wymagana stopa.** Zatrzymanie 70%, wsteczne C/Z 4, $g=3\%$.

1. $r-g=0{,}30\cdot1{,}03/4=7{,}725\%$.
2. $r=7{,}725+3=$ **10,725%**.

**Przykład 8. Szukana stopa zatrzymania.** Wsteczne C/Z 7,5, $g=4\%$, $r=9{,}2\%$.

1. $1-b=\frac{7{,}5\cdot0{,}052}{1{,}04}=37{,}50\%$. To **wypłata**.
2. $b=$ **62,50%**.

**Co wpływa na uzasadnione C/Z.** Wyższa wymagana stopa zawsze je obniża. Wyższe tempo wzrostu przy tej samej wypłacie zawsze je podnosi. Wyższa wypłata działa dwojako: zwiększa licznik, ale zmniejsza $g$, więc wynik zależy od porównania ROE z $r$.

**Przykład 9. Kontrola przez EPS.** Wątpliwy wynik sprawdzisz, przyjmując bieżący zysk 1 zł na akcję. Dla danych z przykładu 6:

1. Zysk za rok: $1\cdot1{,}05=1{,}05$ zł.
2. Dywidenda za rok: $0{,}45\cdot1{,}05=0{,}4725$ zł.
3. Cena: $0{,}4725/(0{,}08-0{,}05)=15{,}75$ zł, czyli 15,75 razy bieżący zysk.

Ta metoda pozwala odtworzyć wzór, gdy go zapomnisz, i od razu widać, skąd w liczniku czynnik $(1+g)$.

## Polityka dywidend a wartość

- **Modigliani i Miller**: na rynku doskonałym polityka dywidend nie wpływa na wartość.
- **Gordon i Lintner („wróbel w garści”)**: inwestorzy cenią pewną dywidendę wyżej niż niepewny wzrost kursu.
- **Teoria podatkowa**: gdy dywidendy są opodatkowane ciężej, inwestorzy wolą zatrzymanie zysku.
- **Efekt klienteli**: spółka przyciąga inwestorów, którym jej polityka odpowiada.
- **Sygnalizacja**: podwyżka dywidendy świadczy o wierze zarządu w wyniki.

Zatrzymanie zysku zwiększa wartość, gdy $ROE>r$, obniża, gdy $ROE<r$, a nie zmienia, gdy są równe.

Kto potrzebuje gotówki od spółki bez dywidendy, może sprzedać kilka akcji. Ta „domowa dywidenda” to główny argument Modiglianiego i Millera.

## Jak pyta o to KNF

| Dane | Szukane | Droga |
|---|---|---|
| $P_0$, $r$, ROE, $D_1$ | wypłata lub zatrzymanie | $g$ z ceny, $b=g/ROE$, ewentualnie $1-b$ |
| $P_0$, $r$, wypłata, $D_1$ | ROE | $g$ z ceny, podziel przez $1-$ wypłata |
| zatrzymanie, wsteczne C/Z, $g$ | $r$ | $(1-b)(1+g)$ przez C/Z, dodaj $g$ |
| zatrzymanie, $g$, $r$ | wsteczne C/Z | wzór na trailing |
| wsteczne C/Z, $g$, $r$ | zatrzymanie | policz wypłatę, odejmij od 1 |

W odpowiedziach prawie zawsze są **obie** liczby: zatrzymanie i wypłata. Suma dwóch podanych odpowiedzi równa 1 lub 100% oznacza, że rozstrzyga tylko poprawne przeczytanie pytania. Podkreśl angielski termin w nawiasie: **retention** to zatrzymanie, **payout** to wypłata.

Duże ceny akcji i C/Z rzędu 3 albo 90 są w tych zadaniach normalne. Nie traktuj ich jako znaku pomyłki.

## Zadania z rozwiązaniem

**Zadanie 1.** Spółka wypłaciła właśnie 2 zł dywidendy, wzrost 5%, wymagana stopa 12%. Wartość akcji?

$2\cdot1{,}05/(0{,}12-0{,}05)=$ **30,00 zł**.

**Zadanie 2.** Akcja kosztuje 40 zł, ostatnia dywidenda 2 zł, wymagana stopa 10%. Jaki wzrost zakłada rynek?

$g=(40\cdot0{,}10-2)/(40+2)=$ **4,76%**.

**Zadanie 3.** $EPS_1=5$ zł, stopa wypłaty 40%, ROE 15%, $r=13\%$. Cena, C/Z i PVGO?

1. $g=0{,}15\cdot0{,}6=9\%$, $D_1=2$ zł.
2. $P_0=2/0{,}04=$ **50 zł**, $C/Z=$ **10**.
3. $PVGO=50-5/0{,}13=$ **11,54 zł**.

**Zadanie 4.** $D_0=1$ zł, przez 3 lata wzrost 20%, potem 4%, $r=11\%$.

1. Dywidendy: 1,20, 1,44 i 1,728 zł. Ich wartość bieżąca: 3,5133 zł.
2. $P_3=1{,}728\cdot1{,}04/0{,}07=25{,}6731$ zł, dziś 18,7720 zł.
3. Razem: **22,29 zł**.

**Zadanie 5. Zatrzymanie z ceny.** Cena 1 500 zł, $r=11\%$, ROE 18%, prognozowana dywidenda 57 zł.

1. $r-g=57/1\,500=3{,}8\%$, więc $g=7{,}2\%$.
2. $b=7{,}2/18=$ **40%**. Wypłata wynosi 60%.

**Zadanie 6. Gordon razem z CAPM.** $R_f=4\%$, premia rynkowa 5%, $\beta=1{,}2$, bieżący zysk na akcję 6 zł, zatrzymanie 40%, ROE 12,5%. Cena i wsteczne C/Z?

1. $r=4+1{,}2\cdot5=10\%$.
2. $g=0{,}4\cdot12{,}5=5\%$.
3. $D_0=0{,}6\cdot6=3{,}60$ zł, $D_1=3{,}60\cdot1{,}05=3{,}78$ zł.
4. $P_0=3{,}78/0{,}05=$ **75,60 zł**, C/Z: $75{,}60/6=12{,}60$.
5. Kontrola wzorem: $0{,}6\cdot1{,}05/0{,}05=12{,}60$.

## Typowe błędy

### Pomyłka 1: zatrzymanie zamiast wypłaty

W przykładzie 3 zdający kończy na $b=0{,}31$ i zaznacza tę liczbę, choć pytanie dotyczyło wypłaty. To najczęściej podsuwana błędna odpowiedź. Ostatni krok wykonuj z treścią pytania przed oczami. Wzór $g=ROE\cdot b$ daje **zawsze zatrzymanie**, a wzór na C/Z **zawsze wypłatę**.

### Pomyłka 2: dzielenie wzrostu przez stopę wypłaty

W przykładzie 4 wychodzi $3{,}10/0{,}35=8{,}86\%$ zamiast 4,77%. ROE to wzrost podzielony przez część zysku, która **została** w spółce.

### Pomyłka 3: brak dodania tempa wzrostu na końcu

W przykładzie 7 zdający zaznacza 7,73%, czyli $r-g$. Stopa wymagana składa się ze stopy dywidendy **i** wzrostu. Odpowiedź różniąca się od poprawnej dokładnie o $g$ to sygnał ostrzegawczy.

### Pomyłka 4: wzór na leading zamiast trailing

W przykładzie 6 bez $(1+g)$ wychodzi $0{,}45/0{,}03=15{,}00$ zamiast 15,75. Słowo „wsteczny” lub „bieżącego zysku” oznacza czynnik $(1+g)$ w liczniku.

### Pomyłka 5: stopa zatrzymania wstawiona do wzoru na C/Z

W przykładzie 6: $0{,}55\cdot1{,}05/0{,}03=19{,}25$. Cena zależy od tego, co akcjonariusz **dostaje**, więc w liczniku stoi stopa wypłaty. KNF podaje zwykle zatrzymanie, właśnie po to, żeby trzeba było je odjąć od 1.

### Pomyłka 6: $D_0$ zamiast $D_1$

W zadaniu 1 daje to $2/0{,}07=28{,}57$ zł zamiast 30 zł. Odwrotna pomyłka to pomnożenie przez $(1+g)$ dywidendy, która już jest prognozą. „Prognozowana na koniec roku” oznacza $D_1$ i niczego się nie mnoży.

### Pomyłka 7: stosowanie wzoru, gdy $g\ge r$

$D_1=2$, $r=8\%$, $g=10\%$: wychodzi −100 zł. Ujemna cena nie oznacza bezwartościowej akcji, tylko niespełnione założenie. Trzeba użyć modelu dwufazowego.

### Pomyłka 8: cena końcowa zdyskontowana o rok za dużo

W zadaniu 4 wzór z $D_4$ daje cenę na koniec roku **3**. Dyskontowanie przez 4 lata zaniża jej wartość do 16,91 zł zamiast 18,77 zł. Zasada: wzór Gordona podaje wartość na rok przed pierwszą dywidendą, którą zawiera.

### Pomyłka 9: wzrost dywidendy zawsze podnosi cenę

W przykładzie 5 przy ROE 8% spółka rośnie co roku o 4%, a jej akcje są warte 50 zł zamiast 66,67 zł. Porównuj ROE z $r$, a nie patrz na samo tempo.

### Pomyłka 10: pomieszane procenty i ułamki

$1-b$ jako 0,45, ale $r-g$ jako 3 daje C/Z równe 0,16. Trzymaj się jednego zapisu: albo wszędzie ułamki, albo pamiętaj, że różnica 3 punktów procentowych to 0,03.

## Do zapamiętania

- $P_0=D_1/(r-g)$ i $r=D_1/P_0+g$.
- $D_1=D_0(1+g)$. „Prognozowana” to $D_1$.
- Warunek modelu: $g<r$ w fazie końcowej.
- $g=ROE\cdot b$, więc $b=g/ROE$.
- Zatrzymanie (retention) + wypłata (payout) = 1.
- Leading C/Z = $(1-b)/(r-g)$.
- Trailing C/Z = $(1-b)(1+g)/(r-g)$.
- Wypłata z trailing: C/Z $\cdot(r-g)/(1+g)$.
- Po wyliczeniu $r-g$ zawsze dodaj $g$.
- Niewielka zmiana $r-g$ mocno zmienia wycenę.
- Zatrzymywanie zysku ma sens, gdy $ROE>r$.
- PVGO = cena − $EPS_1/r$.
- Akcja uprzywilejowana ze stałą dywidendą to renta wieczysta.
- Model Gordona to metoda dochodowa.
