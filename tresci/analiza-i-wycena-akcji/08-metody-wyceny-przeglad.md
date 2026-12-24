---
tytul: "Metody majątkowe, mieszane, EVA i opcje rzeczywiste"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Metody wyceny przedsiębiorstw"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Metody majątkowe, mieszane, EVA i opcje rzeczywiste

KNF pyta tu prawie wyłącznie o teorię: **do której grupy należy metoda** i **które zdanie jest nieprawdziwe**. Zdania są długie i różnią się jednym słowem, dlatego w tej lekcji ważniejsze od wzorów jest rozumienie, co każda metoda mierzy.

## Wybór metody

| Grupa | Pytanie, na które odpowiada | Kiedy |
|---|---|---|
| Majątkowe | ile wart jest majątek? | holdingi, spółki nieruchomościowe, likwidacja |
| Dochodowe | ile firma zarobi? | stabilne, przewidywalne spółki |
| Porównawcze | ile rynek płaci za podobne? | gdy są porównywalne spółki |
| Mieszane | łączą majątek i dochód | firmy z istotnym majątkiem i reputacją |
| Opcji rzeczywistych | ile warta jest elastyczność? | surowce, nowe technologie, badania |

**Pełna lista do klasyfikacji.** Ta tabela wystarcza do pytań klasyfikacyjnych KNF z cyframi rzymskimi:

| Majątkowe | Dochodowe | Porównawcze | Mieszane (z goodwill) |
|---|---|---|---|
| wartości księgowej | model Gordona (DDM) | cena/zysk | klasyczna |
| skorygowanej wartości księgowej | Equity Cash Flow, FCFE | E/BV | UEC i uproszczona UEC |
| odtworzeniowa | Firm Cash Flow, FCFF | EV/EBITDA | pośrednia |
| likwidacyjna | Capital Cash Flow | cena/sprzedaż | bezpośrednia (anglosaska) |
| | APV | cena/przepływy | nabycia rocznych zysków |

**Wartość fundamentalna** nie jest metodą majątkową. To wartość wynikająca z przyszłych dochodów, a w metodzie ECF oznacza wartość kapitału własnego.

W rozwoju teorii wyceny najważniejsze były dwa nurty: **majątkowy** (firma warta tyle, co jej składniki) i **dochodowy** (firma warta tyle, ile zarobi). Mieszane powstały jako kompromis między nimi. Zdanie, że najistotniejszymi nurtami są dochodowy i **mnożnikowy**, klucz KNF z 2022 r. uznał za nieprawdziwe.

**Raport analityczny** zawiera zwykle: rekomendację i cenę docelową, opis spółki i branży, prognozy z założeniami, wycenę co najmniej jedną metodą, analizę wrażliwości, czynniki ryzyka oraz ujawnienie konfliktów interesów.

**W zarządzaniu portfelem** wycena pomaga wybrać papiery niedowartościowane, ustalić ich wagi i moment sprzedaży. **Wartość godziwa** to cena między niezależnymi, dobrze poinformowanymi stronami. **Wartość wewnętrzna** wynika z analizy, a cena rynkowa z obrotu.

## Metody majątkowe

- **Wartości księgowej**: aktywa minus zobowiązania, według ksiąg.
- **Skorygowanej wartości księgowej (aktywów netto)**: pozycje przelicza się na wartości rynkowe, dodaje składniki nieujęte w księgach i odejmuje ukryte zobowiązania.
- **Odtworzeniowa**: ile kosztowałoby zbudowanie takiej samej firmy, po uwzględnieniu zużycia.
- **Likwidacyjna**: ile zostałoby po wyprzedaży majątku, spłacie długów i pokryciu kosztów likwidacji. Zwykle to dolna granica wartości.

Wada wszystkich: pomijają przyszłe zyski, markę i zespół. Opierają się wyłącznie na bilansie, więc nie widzą kondycji gospodarki ani problemów wewnętrznych firmy.

**Przykład 1. Cztery wartości jednej spółki.** Bilans (mln zł): grunt 5, maszyny 8, zapasy 4, należności 3, zobowiązania 9. Grunt jest wart rynkowo 11, a 1 mln zł należności jest nieściągalny. Odtworzenie wszystkich aktywów w obecnym stanie zużycia kosztowałoby 25. Przy szybkiej wyprzedaży uzyska się 13, a likwidacja kosztuje 1,5.

1. Księgowa: $20-9=11$ mln zł.
2. Skorygowana: $20+6-1-9=16$ mln zł.
3. Odtworzeniowa (netto): $25-9=16$ mln zł.
4. Likwidacyjna: $13-1{,}5-9=2{,}5$ mln zł.

Wartość likwidacyjna jest najniższa, bo zakłada koniec działalności i pośpiech. Skorygowana i odtworzeniowa wyszły tu równe przypadkiem: pierwsza pyta, za ile da się **sprzedać**, druga, za ile da się **odtworzyć**.

## Metody mieszane

Wspólne oznaczenia: $A$ skorygowana wartość aktywów netto, $B$ zysk netto, $i$ stopa wolna od ryzyka lub normalna rentowność, $a_n$ czynnik wartości bieżącej renty na $n$ lat. Nadwyżka zysku ponad normalną, $B-iA$, to źródło reputacji firmy (goodwill).

Są kompromisem: jedna część wzoru to **statyczna** wycena majątku, druga próbuje uchwycić wartość, która dopiero powstanie. Ogólny schemat:

$$V = \text{wartość majątku}+\text{goodwill}$$

**Goodwill** to nadwyżka wartości firmy ponad jej aktywa netto: marka, klienci, zespół, organizacja. W księgach pojawia się dopiero **po transakcji** kupna firmy, jako różnica między zapłaconą ceną a wartością godziwą nabytych aktywów netto. Własnej, wypracowanej reputacji spółka w bilansie nie pokaże.

**Klasyczna** (wariant z krotnością zysku):

$$V = A+n\cdot B$$

albo z krotnością sprzedaży: $V=A+z\cdot S$.

**Uproszczona metoda UEC** (skróconego dochodu z goodwill): normalny zysk liczy się od majątku.

$$V = A+a_n\,(B-iA)$$

**Metoda UEC**: normalny zysk liczy się od wartości całej firmy $V$, więc wzór trzeba rozwiązać:

$$V = A+a_n\,(B-iV)\quad\text{czyli}\quad V = \frac{A+a_n B}{1+i\,a_n}$$

W metodzie UEC za $A$ przyjmuje się wartość odtworzeniową lub wartość aktywów netto, a drugi składnik to goodwill.

**Pośrednia** (praktyków, niemiecka): średnia z majątku i dochodu.

$$V = \frac{1}{2}\left(A+\frac{B}{i}\right)$$

**Bezpośrednia** (anglosaska): nadwyżka zysku kapitalizowana bez końca wyższą stopą $t_m$.

$$V = A+\frac{B-iA}{t_m}$$

**Nabycia rocznych zysków**: nabywca płaci za majątek i za kilka lat nadwyżek.

$$V = A+m\,(B-iA)$$

**Przykład 2. Skąd goodwill.** Dwie firmy mają majątek po 10 mln zł, a normalna rentowność to 8%. Zwykła firma zarabia 0,8 mln zł, znana marka 1,5 mln zł. Nadwyżka marki wynosi 0,7 mln zł rocznie. Metody mieszane różnią się tylko tym, **przez ile lat** i **jaką stopą** liczą tę nadwyżkę. Pierwsza firma jest warta dokładnie swój majątek, bo nie ma nadwyżki.

## Ekonomiczna wartość dodana (EVA)

Zysk księgowy nie uwzględnia kosztu kapitału własnego. EVA tak:

$$EVA = NOPAT-WACC\cdot IC = (ROIC-WACC)\cdot IC$$

$IC$ to kapitał zainwestowany. $EVA>0$ oznacza tworzenie wartości. Suma zdyskontowanych przyszłych EVA to **rynkowa wartość dodana (MVA)**:

$$V = IC+\sum_{t=1}^{\infty}\frac{EVA_t}{(1+WACC)^t}$$

Sens jest prosty. Lokata na 5% daje zysk, ale kto pożyczył na nią pieniądze na 8%, stracił. Firma z dodatnim zyskiem netto i ujemną EVA jest w tej samej sytuacji: zarabia mniej, niż wymagają dawcy kapitału. EVA jest więc różnicą między zyskiem **faktycznym** a **wymaganym**.

**Nazwy do zapamiętania.** Różnica $ROIC-WACC$ to **economic spread** (różnica ekonomiczna). Dla spółki giełdowej MVA to różnica między rynkową wartością kapitału a kapitałem zainwestowanym przez inwestorów. Dodatnia MVA oznacza, że rynek oczekuje dodatnich EVA w przyszłości.

**Zasady, o które pyta KNF:**

- **Zysk i kapitał muszą dotyczyć wszystkich.** Bierze się zysk operacyjny po opodatkowaniu i koszt całego kapitału, własnego i obcego. Ujęcie „zysk netto minus koszt kapitału własnego” istnieje, ale stosuje się je **rzadko**.
- **Zobowiązania bez odsetek nie wchodzą do IC.** Kredyt kupiecki, zaliczki i zobowiązania wobec pracowników nie mają jawnego kosztu, więc odejmuje się je od aktywów.
- **Finansowanie wchodzi tylko przez WACC.** NOPAT liczy się przed odsetkami, więc nie zależy od długu. Jedynym parametrem, który reaguje na strukturę i koszt finansowania, jest WACC.
- **Kiedy zmiana struktury pomaga.** Większe zadłużenie obniża WACC i podnosi EVA tylko wtedy, gdy korzyść podatkowa **przewyższa** koszt dodatkowego ryzyka.
- **Miara roczna.** NPV i MVA dotyczą całego życia projektu lub firmy i trudno z nich rozliczać zarząd. EVA daje wynik za każdy rok.
- **Księgowy poziom IC nie zmienia wartości firmy.** Niższy kapitał początkowy zwiększa przyszłe EVA dokładnie o tyle, ile sam ubył.
- **Krytyka.** Dane księgowe są zniekształcone, a najwięcej zarzutów dotyczy **liniowej** amortyzacji: majątek w księgach szybko maleje, więc stara firma pokazuje wyższą EVA niż nowa, choć pracuje tak samo.

**Przykład 3. Kapitał bez zobowiązań kupieckich.** Aktywa 500 mln zł, w tym finansowane: kapitałem własnym 260, kredytami 150, zobowiązaniami wobec dostawców 90. $IC=500-90=$ **410 mln zł**.

**Przykład 4. Struktura kapitału a EVA.** IC 200 mln zł, NOPAT 26 mln zł, podatek 19%.

| Dług w kapitale | $k_E$ | $k_D$ | WACC | EVA |
|---|---|---|---|---|
| 0% | 12% | brak | 12,00% | 2,00 |
| 30% | 13% | 7% | 10,80% | 4,40 |
| 70% | 20% | 12% | 12,80% | 0,39 |

Umiarkowany dług podniósł EVA. Nadmierny ją obniżył, bo ryzyko kosztowało więcej, niż dała tarcza podatkowa.

**Przykład 5. Wartość nie zależy od księgowego IC.** Firma ma stały NOPAT 12 mln zł i WACC 10%.

| Księgowe IC | EVA roczna | EVA zdyskontowane | Wartość firmy |
|---|---|---|---|
| 100 | $12-10=2$ | 20 | **120** |
| 80 (po odpisie) | $12-8=4$ | 40 | **120** |

**Przykład 6. Amortyzacja liniowa zniekształca EVA.** Maszyna za 300 tys. zł, 3 lata, NOPAT 30 tys. zł co roku, WACC 10%. Koszt kapitału od wartości początkowej wynosi kolejno 30, 20 i 10 tys. zł, więc EVA to **0, 10 i 20**. Wynik „poprawia się” co roku, choć maszyna robi to samo.

## Opcje rzeczywiste

Projekt często daje prawo do późniejszej decyzji: rozbudowy, odroczenia, porzucenia, zmiany technologii. Klasyczne NPV tej elastyczności nie wycenia.

$$\text{NPV strategiczne} = NPV+\text{wartość opcji}$$

| Opcja finansowa | Opcja rzeczywista |
|---|---|
| cena akcji | wartość bieżąca przepływów projektu |
| cena wykonania | nakład inwestycyjny |
| czas do wygaśnięcia | czas, przez jaki można czekać |
| zmienność | niepewność wartości projektu |

Opcja rozbudowy i odroczenia to call, a opcja porzucenia to put. Większa niepewność zwiększa wartość elastyczności.

**Sytuacja 1.** Kopalnia ma NPV −4 mln zł przy obecnej cenie metalu, ale koncesja pozwala czekać 5 lat z rozpoczęciem budowy. Wartość prawa do czekania oszacowano na 9 mln zł. NPV strategiczne to **+5 mln zł**. Koncesję warto mieć, choć dziś nie warto kopać.

**Wycena nigdy nie jest w pełni obiektywna.** Każda metoda wymaga założeń: prognoz, stopy dyskontowej albo doboru spółek porównywalnych. Dlatego wynik podaje się zwykle jako **przedział**, a kilka metod stosuje się równolegle. Użycie modelu matematycznego tego nie zmienia: wzór jest ścisły, ale liczby do niego wybiera człowiek.

Opcje rzeczywiste omawia szerzej lekcja o opcjach realnych i budżecie kapitałowym w dziale Matematyka finansowa.

## Wady i zalety

| Metoda | Zalety | Wady |
|---|---|---|
| Majątkowe | proste, oparte na danych | pomijają zdolność do zarabiania |
| DCF | teoretycznie najpełniejsza | wrażliwa na założenia |
| Dywidendowe | proste | tylko dla spółek o stabilnej dywidendzie |
| Porównawcze | szybkie, rynkowe | trudny dobór grupy |
| EVA | pokazuje tworzenie wartości | wymaga wielu korekt księgowych |
| Opcje rzeczywiste | wycenia elastyczność | trudne parametry |

## Jak pyta o to KNF

**Schemat 1: cyfry rzymskie.** Zaznacz przy każdej nazwie literę M, D, P lub X (mieszana) z tabeli na początku. Uważaj na pytania „które **nie** są”. Skorygowana wartość księgowa jest stałą przynętą na liście metod mieszanych.

**Schemat 2: zdanie nieprawdziwe.** Szukaj zamienionego słowa. Oto zdania prawdziwe i ich fałszywe wersje:

| Prawda | Fałszywa wersja |
|---|---|
| ECF to przepływy właścicieli | ECF to przepływy wierzycieli |
| likwidacyjna jest wartością minimalną | odtworzeniowa jest minimalna |
| EVA rośnie, gdy korzyść podatkowa przewyższa koszt ryzyka | wtedy EVA maleje |
| „zysk netto minus koszt kapitału własnego” to rzadkie ujęcie EVA | to częste ujęcie |
| krytyka EVA dotyczy liniowej amortyzacji | dotyczy nieliniowej |
| model trójfazowy: spółki dziś szybko rosnące | dziś wolno rosnące |
| wycena z modelu zależy od założeń | wycena z modelu jest obiektywna |
| metoda anglosaska opiera się na goodwill | metoda anglosaska to metoda majątkowa |

APV opisuje się w tych pytaniach jako **oddzielną wycenę każdego z roszczeń** wobec firmy. To zdanie prawdziwe.

## Zadania z rozwiązaniem

Dane: $A=10$ mln zł, $B=1{,}5$ mln zł, $i=8\%$, $n=5$ lat.

**Zadanie 1. Uproszczona UEC.** $a_5=3{,}9927$. $V=10+3{,}9927\cdot(1{,}5-0{,}8)=$ **12,79 mln zł**.

**Zadanie 2. UEC.** $V=\frac{10+3{,}9927\cdot1{,}5}{1+0{,}08\cdot3{,}9927}=$ **12,12 mln zł**.

**Zadanie 3. Pośrednia.** $V=\frac12(10+1{,}5/0{,}08)=$ **14,38 mln zł**.

**Zadanie 4. EVA.** EBIT 50 mln zł, podatek 19%, kapitał zainwestowany 300 mln zł, WACC 11%.

1. $NOPAT=40{,}5$ mln zł, koszt kapitału 33 mln zł.
2. $EVA=$ **7,5 mln zł**. $ROIC=13{,}5\%>11\%$.

**Zadanie 5. Bezpośrednia i roczne zyski.** Te same dane, $t_m=14\%$, $m=3$.

1. Bezpośrednia: $10+0{,}7/0{,}14=$ **15 mln zł**.
2. Nabycia rocznych zysków: $10+3\cdot0{,}7=$ **12,10 mln zł**.

## Typowe błędy

### Pomyłka 1: skorygowana wartość księgowa jako metoda mieszana

Rozumowanie: „łączy księgi z rynkiem, więc miesza”. Mieszana znaczy jednak: majątek **i dochód**. Korekta do cen rynkowych nadal wycenia tylko majątek. W przykładzie 1 nie użyto żadnego zysku, więc metoda jest majątkowa.

### Pomyłka 2: odtworzeniowa jako wartość minimalna

W przykładzie 1 odtworzeniowa wynosi 16 mln zł, a likwidacyjna 2,5. Dolną granicę wyznacza **likwidacyjna**, bo tylko ona nie zakłada kontynuacji działalności.

### Pomyłka 3: Capital Cash Flow w metodach mieszanych

Nazwa sugeruje „kapitał”, czyli majątek. CCF to jednak zdyskontowane przepływy, a więc metoda czysto dochodowa. Każda nazwa z „Cash Flow” należy do dochodowych.

### Pomyłka 4: zysk netto w EVA

Firma z zadania 4 ma dług 100 mln zł na 6%. Zysk netto: $(50-6)\cdot0{,}81=35{,}64$ mln zł. Kto odejmie od niego 33 mln zł, otrzyma 2,64 zamiast 7,5. Odsetki policzono dwa razy: raz w zysku netto, raz w WACC.

### Pomyłka 5: wszystkie zobowiązania w kapitale zainwestowanym

W przykładzie 3 przy $WACC=10\%$ koszt kapitału od 500 mln zł to 50, a od 410 tylko 41 mln zł. EVA zostałaby zaniżona o 9 mln zł. Dostawcy nie żądają odsetek, więc ich pieniędzy się nie obciąża.

### Pomyłka 6: dodatni zysk oznacza tworzenie wartości

NOPAT 20 mln zł przy IC 300 mln zł i WACC 9% daje $EVA=20-27=-7$ mln zł. Spółka jest zyskowna i jednocześnie niszczy wartość. Zysk ekonomiczny pojawia się dopiero, gdy kapitał zarabia więcej, niż kosztuje.

### Pomyłka 7: UEC pomylona z wersją uproszczoną

Dla tych samych danych pierwsza daje 12,12, a druga 12,79 mln zł. Różni je podstawa normalnego zysku: $V$ lub $A$. Pełna UEC daje niższy wynik, bo gdy $V>A$, normalny zysk jest wyższy, a nadwyżka mniejsza.

### Pomyłka 8: pośrednia uznana za porównawczą

Słowa „pośrednia” i „bezpośrednia” nic nie mówią o rynku. Obie są metodami **mieszanymi**. Pośrednia to średnia wartości majątkowej i dochodowej, bezpośrednia dolicza goodwill kapitalizowany bez końca.

### Pomyłka 9: opcja porzucenia jako call

„Porzucam, więc nic nie kupuję, a call to wybór”. Sprawdź, co daje prawo: porzucenie to prawo **sprzedaży** projektu za wartość odzysku, czyli put. Rozbudowa i odroczenie to prawo wydania nakładu i **kupienia** przepływów, czyli call.

### Pomyłka 10: wartość księgowa wzięta za rynkową

W przykładzie 1 księgi pokazują 11 mln zł, a po samych korektach gruntu i należności jest 16. Grunt kupiony dawno stoi w księgach po starej cenie.

## Do zapamiętania

- Majątkowe: księgowa, skorygowana księgowa, odtworzeniowa, likwidacyjna.
- Mieszane: klasyczna, UEC, pośrednia, bezpośrednia (anglosaska), nabycia rocznych zysków.
- Dochodowe: Gordon, ECF, FCF, CCF, APV.
- Wartość fundamentalna nie jest metodą majątkową.
- Wartość likwidacyjna to zwykle dolna granica.
- Metoda pośrednia to średnia wartości majątkowej i dochodowej.
- UEC i klasyczna: majątek + goodwill.
- Goodwill trafia do ksiąg dopiero po transakcji nabycia.
- $EVA=NOPAT-WACC\cdot IC=(ROIC-WACC)\cdot IC$.
- IC nie obejmuje zobowiązań nieoprocentowanych.
- Na finansowanie reaguje w EVA tylko WACC.
- EVA rośnie z długiem, gdy korzyść podatkowa przewyższa koszt ryzyka.
- MVA to suma zdyskontowanych przyszłych EVA.
- Zarzuty wobec EVA dotyczą amortyzacji liniowej.
- Elastyczność ma wartość, która rośnie z niepewnością.
- Żadna wycena nie jest w pełni obiektywna.
