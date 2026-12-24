---
tytul: "CFD i Forex od strony praktycznej"
dzial: "Materiały dodatkowe (spoza egzaminu)"
temat: "CFD i Forex"
stan_prawny: "2026-12-24"
zrodla:
  - "opracowanie własne na podstawie powszechnej wiedzy z ekonomii i praktyki rynkowej"
  - "ESMA, środki interwencji produktowej dla CFD i opcji binarnych, https://www.esma.europa.eu/sites/default/files/library/esma71-98-128_press_release_product_intervention_pl.pdf; decyzja KNF z 2019 r., https://dziennikurzedowy.knf.gov.pl/DU_KNF/2019/27/oryginal/akt.pdf"
---

# CFD i Forex od strony praktycznej

> **Materiał dodatkowy.** Zakres egzaminu wymienia rynek finansowy ogólnie. Szczegóły handlu CFD wykraczają poza niego.

## Czym jest CFD

**Kontrakt na różnicę** to umowa z firmą inwestycyjną o rozliczenie różnicy między ceną otwarcia i zamknięcia pozycji. Nie masz akcji, prawa głosu ani dywidendy (dostajesz co najwyżej jej finansowy odpowiednik). Handel odbywa się **poza giełdą (OTC)**, więc pojawia się ryzyko kontrahenta.

| | Futures na GPW | CFD |
|---|---|---|
| Rynek | giełda | OTC |
| Rozliczenie | KDPW_CCP | firma inwestycyjna |
| Termin | wygasa | zwykle bez terminu |
| Koszt utrzymania | zawarty w cenie | **punkty swapowe** co noc |
| Standard | jednakowy | ustala firma |

Firma inwestycyjna może działać w dwóch modelach. W modelu **market maker** sama jest drugą stroną, więc strata klienta bywa jej zyskiem. W modelu przekazywania zleceń zabezpiecza pozycję u innego podmiotu i zarabia na prowizji. Oba modele są dozwolone, ale rodzą różne **konflikty interesów**, o których firma musi informować.

**Przykład 1. CFD i akcja obok siebie.** Kurs 200 zł, inwestor ma 2 000 zł. Za gotówkę kupi 10 akcji. Przez CFD z depozytem 20% otworzy pozycję na 50 akcji. Kurs rośnie do 210 zł: akcje dają 100 zł (**5%**), CFD 500 zł (**25%**). Kurs spada do 190 zł: akcje tracą 100 zł, a CFD 500 zł. Właściciel akcji może czekać latami, a posiadacz CFD płaci za każdą noc.

## Forex: słownik

- Para **EUR/PLN 4,2500**: 1 euro kosztuje 4,25 zł. Pierwsza waluta jest bazowa.
- **Pip**: zwykle 0,0001 kursu, a dla par z jenem 0,01.
- **Lot**: 100 000 jednostek waluty bazowej. Minilot 10 000, mikrolot 1 000.
- **Spread**: różnica między ceną sprzedaży a kupna, czyli koszt.

$$\text{depozyt} = \frac{\text{wartość pozycji}}{\text{dźwignia}}$$

$$\text{wartość pipsa} = \text{wielkość pozycji}\cdot0{,}0001$$

Wartość pipsa wychodzi w walucie **kwotowanej**, czyli drugiej w parze. Dla EUR/PLN są to złote, dla EUR/USD dolary, które trzeba jeszcze przeliczyć.

**Zadanie 2. Pips w złotych.** Pozycja 1 lot EUR/USD. Pips: $100\,000\cdot0{,}0001=10$ dolarów. Przy kursie dolara 3,60 zł to **36 zł**. Ruch o 50 pipsów oznacza 1 800 zł zysku lub straty.

**Zadanie 3. Koszt spreadu.** Kwotowanie EUR/PLN 4,2480/4,2500. Spread to 20 pipsów. Przy mikrolocie kosztuje $1\,000\cdot0{,}0020=$ **2 zł**, przy locie **200 zł**. Pozycja zaczyna się od straty tej wielkości.

## Ochrona klienta detalicznego

Maksymalna dźwignia:

| Instrument bazowy | Dźwignia | Depozyt |
|---|---|---|
| Główne pary walutowe | 30:1 | 3,33% |
| Pozostałe pary, złoto, główne indeksy | 20:1 | 5% |
| Pozostałe towary, mniejsze indeksy | 10:1 | 10% |
| Akcje | 5:1 | 20% |
| Kryptowaluty | 2:1 | 50% |

Do tego: zamknięcie pozycji, gdy środki spadną do **50%** wymaganego depozytu, **ochrona przed saldem ujemnym**, zakaz zachęt pieniężnych i obowiązkowe ostrzeżenie z odsetkiem tracących klientów. W Polsce KNF dopuszcza wyższą dźwignię dla klientów spełniających warunki „doświadczonego klienta detalicznego”. Opcji **binarnych** nie wolno oferować klientom detalicznym.

Większość rachunków detalicznych CFD przynosi straty. Dokładny odsetek każda firma podaje na swojej stronie.

Dlaczego limit zależy od instrumentu? Im gwałtowniejsze wahania, tym większa poduszka. Główna para walutowa rzadko zmienia się o 3% w ciągu dnia, a kryptowaluta robi to często.

**Zadanie 4. Kiedy firma zamknie pozycję?** Na rachunku 3 000 zł, pozycja na indeks o wartości 40 000 zł, dźwignia 20:1. Wymagany depozyt: 2 000 zł.

1. Zamknięcie następuje, gdy środki spadną do $0{,}5\cdot2\,000=1\,000$ zł.
2. Dopuszczalna strata: $3\,000-1\,000=2\,000$ zł.
3. To spadek indeksu o $2\,000/40\,000=$ **5%**. Taki ruch może się zdarzyć w kilka dni.

**Sytuacja 5. Saldo ujemne.** W weekend dochodzi do gwałtownego wydarzenia i kurs otwiera się 15% niżej. Strata z zadania 4 to 6 000 zł, a na rachunku było 3 000 zł. Dzięki ochronie przed saldem ujemnym klient **detaliczny** traci 3 000 zł i nie dopłaca. Klient **profesjonalny** co do zasady tej ochrony nie ma, więc zmiana statusu dla wyższej dźwigni ma swoją cenę.

## Jak rozpoznać oszustwo

Sprawdź firmę w wyszukiwarce podmiotów KNF i na **liście ostrzeżeń publicznych KNF**. Sygnały alarmowe: gwarantowany zysk, presja czasu, prośba o zdalny dostęp do komputera, „podatek” do zapłaty przed wypłatą środków.

**Sytuacja 6. Typowy scenariusz.** Reklama ze znaną twarzą obiecuje 500 zł dziennie. „Opiekun” prosi o wpłatę 1 000 zł, platforma pokazuje zysk 4 000 zł, a pierwsza wypłata 200 zł dochodzi. Potem klient wpłaca 40 000 zł. Przy wypłacie słyszy, że musi najpierw zapłacić 19% podatku. Prawdziwy broker **nigdy** nie żąda wpłaty podatku jako warunku wypłaty, a wykres na podstawionej platformie to tylko obrazek. Brak na liście ostrzeżeń nie dowodzi uczciwości, bo lista powstaje z opóźnieniem.

## Zadania z rozwiązaniem

**Zadanie 7.** Kupno 0,5 lota EUR/PLN po 4,2500, dźwignia 20:1. Kurs wzrósł do 4,2650. Spread pomijamy.

1. Pozycja: 50 000 euro, czyli 212 500 zł. Depozyt: **10 625 zł**.
2. Zysk: $50\,000\cdot0{,}0150=$ **750 zł**.
3. Na depozycie: $750/10\,625=$ **7,06%**, choć kurs zmienił się o 0,35%.

**Zadanie 8.** Punkty swapowe wynoszą −12 zł za lota na dobę. Pozycja 2 loty przez 10 dni kosztuje **240 zł**.

**Zadanie 9. Próg opłacalności.** Pozycja 1 lot EUR/PLN przez 30 dni, spread 20 pipsów, punkty swapowe −12 zł na dobę. Koszt: $200+360=560$ zł. Pips to 10 zł, więc kurs musi wzrosnąć o **56 pipsów**, żeby wyjść na zero.

## Typowe błędy

### Pomyłka 1: zysk liczony od depozytu bez spojrzenia na stratę

„Zarabiam 7% przy ruchu o 0,35%”. Ten sam ruch w dół odbiera 7%. Dźwignia nie zmienia szansy trafienia, tylko wielkość **obu** wyników.

### Pomyłka 2: pominięte punkty swapowe

Pozycja miała być na dzień, a trwa trzy miesiące. W zadaniu 9 koszt utrzymania po miesiącu jest już wyższy od spreadu. CFD to zwykle narzędzie na **krótki** termin.

### Pomyłka 3: CFD na akcje traktowany jak akcje

Posiadacz CFD nie zagłosuje na walnym zgromadzeniu i nie ma papieru na rachunku. Przy upadłości firmy jest jej wierzycielem z umowy, a nie właścicielem akcji.

### Pomyłka 4: waluty w parze zamienione

Kto kupuje EUR/PLN, zarabia, gdy **euro drożeje**, czyli złoty słabnie. Kurs mówi, ile drugiej waluty kosztuje jednostka pierwszej.

### Pomyłka 5: maksymalna dźwignia jako zalecana

Limit 30:1 to górna granica, a nie wskazówka. Przy pełnym jej użyciu ruch o niespełna 2% zamyka pozycję. Rozsądniej ustalić ryzyko w złotych i dopiero z niego wyliczyć wielkość pozycji.

### Pomyłka 6: stop loss w weekend

Rynek zamyka się w piątek na 4,25, otwiera w poniedziałek na 4,18. Stop na 4,24 zrealizuje się w okolicach **4,18**. Ochronę ceny daje tylko stop gwarantowany, jeśli firma go oferuje, zwykle za opłatą.

### Pomyłka 7: rachunek demo jako dowód umiejętności

Zlecenia próbne realizują się zwykle gładko, a pieniądze nie bolą. Prawdziwy rachunek dodaje poślizg i emocje. Demo uczy **obsługi** platformy, a nie zarabiania.

## Do zapamiętania

- CFD: umowa z firmą, a nie własność instrumentu.
- Rynek OTC: ryzyko kontrahenta i możliwy konflikt interesów.
- Pip to 0,0001, dla jena 0,01. Lot to 100 000 jednostek waluty bazowej.
- Wartość pipsa wychodzi w walucie kwotowanej.
- Dźwignia 30:1, 20:1, 10:1, 5:1, 2:1.
- Zamknięcie przy 50% wymaganego depozytu.
- Saldo ujemne: ochrona dla klienta detalicznego.
- Koszty: spread i punkty swapowe.
- Kupno EUR/PLN to gra na słabszego złotego.
- Gwarantowany zysk i „podatek przed wypłatą” to sygnały oszustwa.
- Zawsze sprawdź firmę w KNF.
