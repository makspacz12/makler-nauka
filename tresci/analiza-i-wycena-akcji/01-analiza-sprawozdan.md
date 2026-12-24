---
tytul: "Analiza sprawozdań finansowych: trend, struktura i przepływy"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Analiza wskaźnikowa"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Analiza sprawozdań finansowych: trend, struktura i przepływy

Analiza finansowa zaczyna się od sprawozdań. Zanim policzysz jakikolwiek wskaźnik, musisz wiedzieć, skąd wzięła się każda liczba i czego nie mówi. Ta lekcja uczy czytać trzy główne sprawozdania i porównywać je w czasie oraz w strukturze. Dwie następne lekcje pokazują wskaźniki, o które KNF pyta wprost.

## Skąd brać dane

- sprawozdania roczne, półroczne i kwartalne spółki, wraz z opinią biegłego i notami,
- raporty bieżące (ESPI i EBI), prospekt emisyjny, sprawozdanie zarządu z działalności,
- dane branżowe, GUS, NBP, bazy notowań, raporty analityków.

Najpierw sprawdź, czy audytor nie zgłosił zastrzeżeń, czy spółka nie zmieniła zasad rachunkowości i czy wynik nie zawiera zdarzeń jednorazowych. Każda z tych rzeczy może sprawić, że porównanie dwóch lat będzie porównaniem dwóch różnych rzeczy.

**Noty** czyta się po to, żeby zobaczyć to, czego nie widać w głównych tabelach: terminy spłaty kredytów, udzielone poręczenia, odpisy na należności, transakcje z podmiotami powiązanymi.

**Przykład 1. Zysk oczyszczony.** Spółka zarobiła netto 12 mln zł wobec 8 mln zł rok wcześniej. Z not wynika, że w tym roku sprzedała działkę z zyskiem 7 mln zł po podatku.

1. Zysk powtarzalny: $12-7=5$ mln zł.
2. Zmiana zysku powtarzalnego: $5/8-1=-37{,}5\%$.

Nagłówek mówi o wzroście o 50%, a działalność podstawowa pogorszyła się o ponad jedną trzecią. Do prognozy i do mnożnika C/Z bierze się zysk powtarzalny.

## Trzy główne sprawozdania w skrócie

$$\text{aktywa} = \text{kapitał własny}+\text{zobowiązania}$$

- **Bilans** pokazuje stan majątku i źródeł jego finansowania na dany dzień. To fotografia.
- **Rachunek zysków i strat** pokazuje przychody i koszty w okresie, niezależnie od zapłaty. To film z całego roku, ale opowiadany językiem faktur.
- **Rachunek przepływów pieniężnych** pokazuje rzeczywisty ruch gotówki. To ten sam rok widziany z konta bankowego.

Równanie bilansowe zawsze się zgadza, bo każda rzecz w firmie została z czegoś sfinansowana: z pieniędzy właścicieli albo z cudzych. Wynika z niego prosta zasada: znając dwie z trzech wielkości, znasz trzecią. KNF korzysta z tego w zadaniach o ROE i ROC, gdzie dług trzeba wyznaczyć jako różnicę między całym kapitałem a kapitałem własnym.

Schemat wyniku:

| Pozycja | Skrót |
|---|---|
| Przychody − koszt własny sprzedaży | zysk brutto ze sprzedaży |
| − koszty sprzedaży i ogólnego zarządu ± pozostałe | zysk operacyjny (EBIT) |
| EBIT + amortyzacja | EBITDA |
| EBIT ± wynik finansowy (odsetki) | zysk brutto przed opodatkowaniem (EBT) |
| EBT − podatek | zysk netto |

Dwa różne „zyski brutto” to klasyczne źródło pomyłek. **Zysk brutto ze sprzedaży** (gross profit) stoi na górze rachunku, przed kosztami zarządu. **Zysk brutto** w znaczeniu polskiego sprawozdania stoi na dole i jest zyskiem przed podatkiem. Dopisek angielski „gross profit margin” w pytaniu oznacza zawsze ten pierwszy.

**Przykład 2. Od przychodów do zysku netto.** Przychody 5 000, koszt własny sprzedaży 3 000, koszty sprzedaży i zarządu 1 100 (w tym amortyzacja 200), odsetki 150, podatek 19% (tys. zł).

1. Zysk brutto ze sprzedaży: $5\,000-3\,000=2\,000$.
2. EBIT: $2\,000-1\,100=900$.
3. EBITDA: $900+200=1\,100$. Amortyzację dodajemy, bo została odjęta w kosztach.
4. EBT: $900-150=750$.
5. Zysk netto: $750\cdot0{,}81=607{,}5$ tys. zł.

Każdy poziom należy do kogoś innego. EBIT wypracowano dla wszystkich dawców kapitału. Z niego odsetki dostaje bank, podatek państwo, a zysk netto zostaje akcjonariuszom. Ta myśl wróci w ROC, w dźwigniach i w wycenie.

## Analiza w czasie i w strukturze

**Analiza trendu (dynamiki).** Porównuje wartości z kolejnych lat:

$$\text{dynamika} = \frac{X_1}{X_0}\cdot100\%\qquad \text{tempo zmian} = \frac{X_1-X_0}{X_0}\cdot100\%$$

Dynamika 115% i tempo zmian 15% to ta sama informacja. Pytanie „o ile wzrosło” dotyczy tempa, a „ile wynosi w stosunku do” dotyczy dynamiki.

**Przykład 3. Wzrost w ciągu kilku lat.** Przychody: 400, 460 i 506 mln zł.

1. Tempa roczne: $460/400-1=15\%$ i $506/460-1=10\%$.
2. Łącznie: $506/400-1=26{,}5\%$, a nie 25%, bo drugi wzrost liczy się od wyższej podstawy.
3. Średniorocznie: $\sqrt{1{,}265}-1=12{,}47\%$.

**Analiza pionowa (struktury).** Każdą pozycję bilansu dzielimy przez sumę bilansową, a pozycję rachunku wyników przez przychody. Pozwala porównać spółki o różnej wielkości.

**Przykład 4. Dwie spółki różnej wielkości.** Spółka A ma przychody 2 000 mln zł i koszty zarządu 120 mln zł, a spółka B odpowiednio 90 i 9 mln zł. Kwotowo A wydaje na zarząd 13 razy więcej. W strukturze jest odwrotnie: A przeznacza na to 6% przychodów, a B 10%.

**Analiza pozioma bilansu.** Bada powiązanie aktywów z ich finansowaniem. Myśl jest prosta: majątek, który będzie służył długo, powinien być finansowany pieniędzmi, których szybko nie trzeba oddać. Hala produkcyjna kupiona za kredyt na trzy miesiące oznacza kłopot, choćby fabryka była zyskowna.

- **Złota reguła bilansowa**: kapitał własny pokrywa aktywa trwałe.

$$\frac{\text{kapitał własny}}{\text{aktywa trwałe}} \ge 1$$

- **Srebrna reguła bilansowa**: kapitał stały (własny i zobowiązania długoterminowe) pokrywa aktywa trwałe.

$$\frac{\text{kapitał własny}+\text{zobowiązania długoterminowe}}{\text{aktywa trwałe}} \ge 1$$

- **Złota reguła finansowania**: kapitał własny co najmniej równy obcemu.

| Reguła | Co z czym porównuje | Kiedy spełniona |
|---|---|---|
| złota bilansowa | kapitał własny z aktywami trwałymi | co najmniej 1 |
| srebrna bilansowa | kapitał stały z aktywami trwałymi | co najmniej 1 |
| złota finansowania | kapitał własny z kapitałem obcym | co najmniej 1 |

Kto spełnia złotą regułę bilansową, spełnia też srebrną, bo do licznika dochodzi tylko dodatnia kwota. Odwrotnie nie musi tak być.

**Kapitał obrotowy netto** to nadwyżka, która zostaje na bieżącą działalność:

$$KON = \text{aktywa obrotowe}-\text{zobowiązania krótkoterminowe}$$

Można go policzyć z drugiej strony bilansu jako kapitał stały minus aktywa trwałe. Dodatni $KON$ i spełniona srebrna reguła to dokładnie ten sam fakt opisany dwoma sposobami.

## Analiza przepływów pieniężnych

Przepływy dzieli się na trzy grupy. **Operacyjne** pochodzą z codziennej działalności, **inwestycyjne** z kupna i sprzedaży majątku trwałego i udziałów, a **finansowe** z relacji z dawcami kapitału: kredytów, emisji i dywidend.

| Operacyjne | Inwestycyjne | Finansowe | Typowa interpretacja |
|---|---|---|---|
| + | − | − | dojrzała, zdrowa firma: sama finansuje inwestycje i spłaca dług |
| + | − | + | firma rozwijająca się, inwestuje także z zewnętrznych pieniędzy |
| − | − | + | firma młoda, zależna od finansowania |
| − | + | − | kłopoty: wyprzedaż majątku na spłatę długów |
| − | + | + | poważne kłopoty: majątek i dług pokrywają straty operacyjne |

Minus w kolumnie inwestycyjnej nie jest zły. Oznacza, że firma kupuje maszyny. Niepokoi dopiero minus w kolumnie operacyjnej, gdy utrzymuje się latami.

**Metoda pośrednia** wyprowadza gotówkę operacyjną z zysku netto. Dodaje się koszty bez wypływu pieniędzy (amortyzację), a odejmuje przyrost zapasów i należności, bo pieniądze w nich ugrzęzły. Przyrost zobowiązań wobec dostawców się dodaje, bo za coś jeszcze nie zapłacono.

**Przykład 5. Zysk jest, pieniędzy nie ma.** Zysk netto 300, amortyzacja 80, należności wzrosły o 350, zapasy o 100, zobowiązania handlowe o 40 (tys. zł).

$$300+80-350-100+40=-30\ \text{tys. zł}$$

Spółka jest zyskowna, a z działalności wypływa gotówka. Winowajcą są należności: sprzedaż zapisano w przychodach, ale klienci nie zapłacili.

Zysk bez gotówki z działalności operacyjnej przez kilka lat to sygnał ostrzegawczy. Często oznacza niespływające należności lub agresywne księgowanie przychodów.

## Jak pyta o to KNF

W arkuszach nie ma zwykle osobnych pytań o czytanie przepływów, ale ta wiedza jest potrzebna w innych.

- **Marża brutto**: podana sprzedaż i koszt własny. Trzeba wiedzieć, że chodzi o górę rachunku wyników.
- **ROE i ROC**: dług wychodzi z równania bilansowego.
- **Dźwignie**: trzeba odróżnić zysk operacyjny od netto.
- **Wyceny dochodowe**: przepływ dla akcjonariuszy liczy się po odsetkach i podatkach, a przepływ dla całej firmy przed odsetkami.
- **Metody majątkowe**: wartość księgowa to aktywa minus zobowiązania, czyli kapitał własny z bilansu.

W treści szukaj trzech rzeczy: na jakim poziomie jest podany zysk, czy wielkość jest stanem na dzień, czy sumą za rok, i czy kapitał oznacza tylko własny, czy cały.

## Zadania z rozwiązaniem

Bilans (tys. zł): aktywa trwałe 600, obrotowe 400, kapitał własny 450, zobowiązania długoterminowe 300, krótkoterminowe 250.

**Zadanie 1.** Złota i srebrna reguła bilansowa?

1. $450/600=0{,}75$: złota **niespełniona**.
2. $750/600=1{,}25$: srebrna **spełniona**.

**Zadanie 2.** Kapitał obrotowy netto?

$400-250=$ **150 tys. zł**. Tyle samo daje kapitał stały minus aktywa trwałe: $750-600$.

**Zadanie 3.** Przychody wzrosły z 800 do 920, a należności ze 100 do 160. Co widać?

Przychody +15%, należności +60%. Spółka sprzedaje coraz więcej na kredyt albo klienci płacą coraz później.

**Zadanie 4.** Ta sama spółka spłaca z gotówki kredyt długoterminowy 100 tys. zł. Co z regułami i z $KON$?

1. Srebrna: $(450+200)/600=1{,}08$, nadal spełniona, ale z mniejszym zapasem.
2. $KON$: $300-250=$ **50 tys. zł**. Spadł o 100, bo ubyło aktywów obrotowych.
3. Złota się nie zmienia, bo nie zmienił się ani kapitał własny, ani aktywa trwałe.

**Zadanie 5.** Przepływy w spółkach (operacyjne, inwestycyjne, finansowe): X: +90, −60, −20; Y: −40, +70, −25. Która jest w lepszej kondycji?

X sama zarabia na inwestycje i jeszcze oddaje pieniądze dawcom kapitału. Y traci na działalności i sprzedaje majątek, żeby spłacać długi. Obie kończą rok z dodatnią zmianą gotówki (**+10** i **+5**), więc sama zmiana stanu konta nie wystarcza do oceny.

## Typowe błędy

### Pomyłka 1: zysk to gotówka

Rozumowanie: „spółka zarobiła 300 tys. zł, więc ma 300 tys. zł na dywidendę”. W przykładzie 5 ta sama spółka straciła z konta 30 tys. zł. Przychód powstaje w chwili sprzedaży, a wpływ w chwili zapłaty. Pytając o zdolność do wypłaty lub spłaty długu, patrz na przepływy, a nie na wynik.

### Pomyłka 2: amortyzacja jako wydatek

Zdający odejmuje amortyzację także przy liczeniu gotówki. W przykładzie 5 dałoby to $300-80-350-100+40=-190$ zamiast −30. Wydatek na maszynę poniesiono w dniu zakupu i pokazano w przepływach inwestycyjnych. Amortyzacja tylko rozkłada koszt na lata, więc do zysku trzeba ją **dodać**.

### Pomyłka 3: przyrost należności dodany do przepływu

„Należności to nasze pieniądze, więc zwiększają gotówkę”. Jest odwrotnie: im więcej klienci są winni, tym mniej już zapłacili. Zasada: wzrost aktywa niepieniężnego zmniejsza gotówkę, a wzrost zobowiązania ją zwiększa.

### Pomyłka 4: dwa zyski brutto

Przy danych z przykładu 2 marża brutto to $2\,000/5\,000=40\%$. Kto weźmie zysk przed opodatkowaniem, otrzyma $750/5\,000=15\%$. Obie liczby mają w nazwie „brutto”. Rozstrzyga kontekst: podany koszt własny sprzedaży oznacza zysk brutto ze sprzedaży.

### Pomyłka 5: analiza pionowa pomylona z poziomą

Nazwy brzmią podobnie. **Pionowa** bada udział pozycji w sumie, czyli jedną kolumnę liczb od góry do dołu. **Pozioma** łączy lewą stronę bilansu z prawą, czyli aktywa z ich finansowaniem. Udział zapasów w aktywach jest pionowy, a kapitał własny do aktywów trwałych poziomy.

### Pomyłka 6: srebrna reguła z całym zadłużeniem

Zdający dodaje do kapitału własnego wszystkie zobowiązania. W zadaniu 1 dałoby to $(450+300+250)/600=1{,}67$. Taki wskaźnik jest zawsze co najmniej równy 1, bo licznik to cała suma bilansowa, więc niczego nie bada. Do kapitału stałego wchodzą tylko zobowiązania **długoterminowe**.

### Pomyłka 7: sumowanie rocznych temp wzrostu

15% i 10% to łącznie nie 25%, tylko 26,5% (przykład 3). Wzrosty z kolejnych lat się mnoży. Podobnie spadek o 20% i wzrost o 20% nie wracają do punktu wyjścia: $0{,}8\cdot1{,}2=0{,}96$.

### Pomyłka 8: ujemne przepływy inwestycyjne to kłopoty

Rozumowanie: „minus jest zły”. Dojrzała firma ma prawie zawsze minus, bo odnawia majątek. Alarmem bywa raczej duży **plus** przy ujemnych przepływach operacyjnych, bo oznacza wyprzedaż maszyn i budynków.

## Do zapamiętania

- Aktywa = kapitał własny + zobowiązania.
- Bilans to stan na dzień, rachunek wyników i przepływy obejmują okres.
- Zysk brutto ze sprzedaży = przychody − koszt własny sprzedaży.
- EBITDA = EBIT + amortyzacja.
- EBIT należy do wszystkich dawców kapitału, zysk netto tylko do akcjonariuszy.
- Dynamika 115% to tempo zmian 15%.
- Analiza pionowa: udziały. Pozioma: majątek a jego finansowanie.
- Złota reguła bilansowa: kapitał własny do aktywów trwałych co najmniej 1.
- Srebrna reguła jest łagodniejsza od złotej, bo dodaje dług długoterminowy.
- $KON$ = aktywa obrotowe − zobowiązania krótkoterminowe = kapitał stały − aktywa trwałe.
- Zdrowa dojrzała firma: + − −.
- W metodzie pośredniej amortyzację dodaje się, a przyrost zapasów i należności odejmuje.
- Do prognoz bierz zysk bez zdarzeń jednorazowych.
