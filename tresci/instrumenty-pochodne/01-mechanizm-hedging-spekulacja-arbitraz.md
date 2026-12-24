---
tytul: "Instrumenty pochodne od podstaw: hedging, spekulacja, arbitraż i krótka sprzedaż"
dzial: "Analiza instrumentów pochodnych"
temat: "Podstawy instrumentów pochodnych"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Instrumenty pochodne od podstaw: hedging, spekulacja, arbitraż i krótka sprzedaż

## Czym jest instrument pochodny

To umowa, której wartość zależy od ceny czegoś innego. To „coś” nazywa się **instrumentem bazowym**. Może nim być akcja, indeks, waluta, obligacja, stopa procentowa, towar, a nawet zdarzenie kredytowe.

Najprostszy obraz: piekarz i rolnik umawiają się w marcu, że we wrześniu piekarz kupi zboże po 900 zł za tonę. Żaden z nich nie wie, ile zboże będzie wtedy kosztować. Jeżeli we wrześniu cena rynkowa wyniesie 1 000 zł, umowa jest warta 100 zł na tonę dla piekarza, bo kupuje taniej niż na rynku. Rolnik ma wtedy 100 zł na tonę mniej, niż mógłby dostać. Umowa nie ma ceny „sama w sobie”: jej wartość **pochodzi** od ceny zboża. Stąd nazwa.

Trzy cechy odróżniają pochodną od zwykłego zakupu:

1. Dziś ustala się warunki, a **wykonanie następuje w przyszłości**.
2. Na początku płaci się **niewiele albo nic** w porównaniu z wartością, której umowa dotyczy.
3. Wynik zależy od **zmiany ceny instrumentu bazowego**, a nie od jego posiadania. Posiadacz kontraktu na akcje nie dostaje dywidendy i nie głosuje na walnym zgromadzeniu.

| Rodzaj | Kto ma prawo | Kto ma obowiązek |
|---|---|---|
| Kontrakt terminowy (futures, forward), swap | nikt nie ma wyboru | obie strony |
| Opcja | nabywca | wystawca |

Pierwszą grupę nazywa się instrumentami **symetrycznymi** (zysk i ryzyko rozkładają się po równo na obie strony), a opcje instrumentami **niesymetrycznymi** (jedna strona ma prawo, druga obowiązek, dlatego ta druga dostaje zapłatę, czyli premię).

Podstawowe pojęcia:

- **pozycja długa (long)**: strona kupująca, zyskuje na wzroście ceny instrumentu bazowego (dla kontraktu i opcji call),
- **pozycja krótka (short)**: strona sprzedająca; w kontrakcie zyskuje na spadku,
- **rozliczenie pieniężne**: strony wypłacają sobie tylko różnicę,
- **dostawa fizyczna**: instrument bazowy naprawdę zmienia właściciela,
- **dźwignia finansowa**: wpłacasz tylko część wartości, więc zysk i strata liczone od wpłaty są zwielokrotnione,
- **liczba otwartych pozycji (LOP)**: liczba istniejących kontraktów. Każdy ma jedną stronę długą i jedną krótką, więc LOP liczy je raz.

Uwaga na słowo „długa” przy opcji put. **Long put** oznacza, że opcja została kupiona, ale zarabia się na **spadku**. Słowa long i short mówią, czy instrument kupiono, czy sprzedano, a nie zawsze, na jaki ruch ceny się liczy.

Rynek terminowy jest **grą o sumie zerowej** (przed kosztami): zysk jednej strony jest stratą drugiej. Po doliczeniu prowizji suma jest ujemna.

**Przykład 1. Suma zerowa.** Kontrakt na 100 akcji zawarto po 50 zł. Na koniec akcja kosztuje 56 zł.

1. Strona długa: $(56-50)\cdot100=$ **+600 zł**.
2. Strona krótka: $(50-56)\cdot100=$ **−600 zł**.
3. Suma: 0 zł. Nikt z zewnątrz pieniędzy nie dołożył.

### Jak zmienia się liczba otwartych pozycji

LOP nie jest tym samym co wolumen. **Wolumen** liczy zawarte transakcje, a **LOP** liczy umowy, które nadal istnieją.

| Kupujący | Sprzedający | LOP |
|---|---|---|
| otwiera nową długą | otwiera nową krótką | rośnie |
| otwiera nową długą | zamyka swoją długą | bez zmian (nowy właściciel pozycji) |
| zamyka swoją krótką | otwiera nową krótką | bez zmian |
| zamyka swoją krótką | zamyka swoją długą | maleje |

**Przykład 2. LOP krok po kroku.** Nowa seria, LOP wynosi 0.

1. Anna kupuje 10 kontraktów od Bartosza. Oboje otwierają pozycje: LOP **10**, wolumen 10.
2. Anna sprzedaje 4 kontrakty Celinie, która otwiera długą pozycję. LOP dalej **10**, wolumen łącznie 14.
3. Celina sprzedaje 4 kontrakty Bartoszowi. Ona zamyka długą, on zmniejsza krótką. LOP spada do **6**, a wolumen rośnie do 18.

Wniosek: duży wolumen przy stałej LOP oznacza, że pozycje przechodzą z rąk do rąk.

### Dźwignia w liczbach

$$\text{dźwignia} = \frac{\text{wartość pozycji}}{\text{wpłacony depozyt}}\qquad \text{stopa zwrotu z depozytu} = \text{dźwignia}\cdot\text{zmiana ceny}$$

**Przykład 3.** Kontrakt o wartości 60 000 zł wymaga 9 000 zł depozytu.

1. Dźwignia: $60\,000/9\,000=6{,}67$.
2. Cena rośnie o 3%: zysk 1 800 zł, czyli **20%** depozytu.
3. Cena spada o 15%: strata 9 000 zł, czyli **100%** depozytu.
4. Cena spada o 20%: strata 12 000 zł. To **więcej** niż depozyt, więc trzeba dopłacić 3 000 zł.

Dźwignia nie zmienia ryzyka samego instrumentu bazowego. Zmienia to, jak duża jest zmiana w stosunku do wpłaconych pieniędzy.

## Cztery motywy zawierania transakcji

Egzamin podaje cztery opisy i każe dopasować nazwę. Trzeba patrzeć na to, **co dzieje się z ryzykiem**.

| Motyw | Co się dzieje z ryzykiem | Słowa, które go zdradzają |
|---|---|---|
| **Hedging** (zabezpieczenie) | ryzyko już istnieje i zostaje zmniejszone lub usunięte | „pozycja narażona na ryzyko zostaje przekształcona w wolną od ryzyka” |
| **Spekulacja** | ryzyko jest świadomie przyjmowane | „oczekiwania co do kierunku zmian cen”, „ponadprzeciętny dochód i ponadprzeciętne ryzyko” |
| **Arbitraż** | ryzyka nie ma, dochód jest znany z góry | „różnice cen tych samych instrumentów na różnych rynkach” |
| **Kształtowanie struktury przepływów** (inżynieria finansowa) | ryzyko i terminy płatności dopasowuje się do potrzeb | „projektuje strukturę czasową przepływów”, „akceptowany poziom ryzyka” |

Czwarty motyw to na przykład zamiana kredytu o zmiennej stopie na stałą za pomocą swapu albo zbudowanie z obligacji i opcji produktu z gwarancją kapitału.

**Sytuacja 1.** Fundusz ma akcje i sprzedaje kontrakty na indeks, bo boi się spadków. To **hedging**: ryzyko istniało wcześniej.

**Sytuacja 2.** Inwestor bez akcji sprzedaje te same kontrakty, bo spodziewa się spadków. To **spekulacja**. Transakcja jest identyczna, różni się tylko to, co inwestor miał przed nią.

## Hedging, czyli zabezpieczenie

Celem jest ograniczenie ryzyka, które już istnieje. Zajmuje się pozycję **odwrotną** do posiadanej, żeby strata na jednej pozycji była pokryta zyskiem na drugiej.

- **Hedging krótki (short hedge)**: sprzedaż kontraktu. Dla kogoś, kto **ma** aktywa albo wie, że je dostanie, i boi się spadku ceny. Przykład: eksporter, który za 3 miesiące dostanie euro.
- **Hedging długi (long hedge)**: kupno kontraktu. Dla kogoś, kto **będzie kupował** i boi się wzrostu ceny. Przykład: importer płacący w dolarach.
- **Cross hedge**: kontrakt opiewa na **inny, ale podobny** instrument niż zabezpieczany, na przykład akcje spółki bez własnego kontraktu zabezpieczone kontraktem na WIG20. Działa tym lepiej, im wyższa korelacja.

**Nazwa pochodzi od pozycji w kontrakcie, a nie od pozycji w aktywie.** Długa pozycja w aktywie i krótka w kontrakcie to **short hedge**. Określenie „soft hedge” nie jest nazwą żadnej z tych strategii.

**Przykład 4. Short hedge eksportera.** Firma dostanie za 3 miesiące 500 000 euro. Kurs terminowy wynosi 4,32 zł. Firma sprzedaje euro na termin.

| Kurs za 3 miesiące | Wpływ ze sprzedaży euro na rynku | Wynik na kontrakcie | Razem |
|---|---|---|---|
| 4,10 | 2 050 000 zł | +110 000 zł | 2 160 000 zł |
| 4,32 | 2 160 000 zł | 0 zł | 2 160 000 zł |
| 4,60 | 2 300 000 zł | −140 000 zł | 2 160 000 zł |

Firma zawsze ma 2,16 mln zł. W ostatnim wierszu zabezpieczenie „kosztuje” 140 000 zł, ale to nie jest błąd: hedger rezygnuje z niespodziewanego zysku, żeby pozbyć się niespodziewanej straty.

**Przykład 5. Long hedge importera.** Importer za 2 miesiące zapłaci 200 000 dolarów. Kupuje kontrakty po 3,70 zł. Za 2 miesiące kurs wynosi 3,95 zł.

1. Zakup dolarów na rynku: $200\,000\cdot3{,}95=790\,000$ zł.
2. Zysk na kontraktach: $(3{,}95-3{,}70)\cdot200\,000=50\,000$ zł.
3. Koszt końcowy: **740 000 zł**, czyli dokładnie 3,70 zł za dolara.

### Ryzyko bazy

Zabezpieczenie rzadko jest doskonałe. Zostaje **ryzyko bazy**:

$$\text{baza} = \text{cena spot}-\text{cena kontraktu}$$

Część autorów definiuje bazę odwrotnie, więc sprawdź definicję w zadaniu.

Baza zmienia się w czasie, bo kontrakt i instrument bazowy nie poruszają się idealnie razem. Powody są trzy: kontrakt dotyczy innego instrumentu (cross hedge), kończy się w innym terminie niż zabezpieczana transakcja albo zmieniły się stopy procentowe lub oczekiwane dywidendy.

$$\text{cena uzyskana przez krótkiego hedgera} = F_0 + (S_1-F_1) = F_0+\text{baza}_1$$

**Przykład 6. Ryzyko bazy.** Hodowca sprzedaje kontrakt po 120 zł. Zamyka go przed terminem, gdy spot kosztuje 105 zł, a kontrakt 108 zł.

1. Sprzedaż towaru: 105 zł.
2. Zysk na kontrakcie: $120-108=12$ zł.
3. Razem: **117 zł**, a nie 120 zł. Różnica to baza końcowa: $105-108=-3$ zł.
4. Sprawdzenie wzorem: $120+(-3)=117$ zł.

Zabezpieczenie zamieniło więc duże ryzyko zmiany ceny na małe ryzyko zmiany bazy.

## Spekulacja

Celem jest zysk z przewidywanej zmiany ceny. Spekulant **nie ma** wcześniejszej pozycji, którą musiałby chronić. Świadomie przyjmuje ryzyko, którego hedger chce się pozbyć, i zapewnia płynność. Bez spekulantów eksporter z przykładu 4 mógłby nie znaleźć drugiej strony.

Spekulant wybiera pochodne z trzech powodów: potrzebuje mniej kapitału (dźwignia), równie łatwo zarabia na spadku jak na wzroście i płaci niższe koszty niż przy obrocie koszykiem akcji.

**Przykład 7. Akcja a kontrakt.** Inwestor ma 10 000 zł i spodziewa się wzrostu akcji ze 100 na 110 zł. Kontrakt na akcję wymaga 20% depozytu (dla uproszczenia kurs kontraktu równa się kursowi akcji).

| | Kupno akcji | Kontrakty |
|---|---|---|
| Wielkość pozycji | 100 akcji | 500 akcji |
| Wynik przy 110 zł | +1 000 zł (10%) | +5 000 zł (50%) |
| Wynik przy 90 zł | −1 000 zł (−10%) | −5 000 zł (−50%) |
| Wynik przy 75 zł | −2 500 zł (−25%) | −12 500 zł (−125%), trzeba dopłacić |

## Arbitraż

To zysk bez ryzyka i bez angażowania własnego kapitału, z różnicy cen tego samego ryzyka w dwóch miejscach. Arbitrażyści swoimi transakcjami tę różnicę likwidują: kupują tam, gdzie tanio (cena rośnie), i sprzedają tam, gdzie drogo (cena spada). Dlatego wyceny kontraktów i opcji opierają się na **braku możliwości arbitrażu**.

- **Cash-and-carry**: kontrakt jest **za drogi**. Kup instrument bazowy za pożyczone pieniądze i sprzedaj kontrakt.
- **Reverse cash-and-carry**: kontrakt jest **za tani**. Sprzedaj krótko instrument bazowy, ulokuj pieniądze i kup kontrakt.

| | Rynek spot | Kontrakt | Pieniądze | Kiedy |
|---|---|---|---|---|
| **cash-and-carry** | kupno (long) | sprzedaż (short) | pożyczasz | $F$ wyższe od teoretycznego |
| **reverse cash-and-carry** | krótka sprzedaż (short) | kupno (long) | lokujesz | $F$ niższe od teoretycznego |

Nazwa pomaga: *cash* to zakup za gotówkę na rynku spot, *carry* to przetrzymanie go do dnia dostawy. Jeżeli w treści jest **zakup na spot**, to zwykły cash-and-carry. Jeżeli na spot jest pozycja krótka, dochodzi słowo *reverse*.

**Odmiany arbitrażu z pytań egzaminacyjnych:**

| Nazwa | Na czym polega |
|---|---|
| **covered interest arbitrage** | różnica między kursem forward a kursem wynikającym ze stóp procentowych dwóch walut; ryzyko kursowe jest zabezpieczone |
| **stock index arbitrage** | kontrakt na indeks jest zbyt drogi lub zbyt tani wobec koszyka akcji |
| **triangular arbitrage** | trzy kursy walutowe nie pasują do siebie, np. EUR/PLN, USD/PLN i EUR/USD |
| **cash-and-carry** | kupno instrumentu bazowego i sprzedaż zbyt drogiego kontraktu |

**Przykład 8. Reverse cash-and-carry.** Akcja bez dywidendy kosztuje 200 zł, stopa roczna 6%, roczny kontrakt 205 zł.

1. Cena teoretyczna: $200\cdot1{,}06=212$ zł. Kontrakt jest za tani.
2. Dziś: pożycz akcję i sprzedaj ją za 200 zł, ulokuj 200 zł na 6%, kup kontrakt po 205 zł.
3. Za rok: z lokaty odbierz 212 zł, zapłać 205 zł za akcję z kontraktu i oddaj ją właścicielowi.
4. Zysk: **7 zł** na akcję, bez względu na kurs.

**Przykład 9. Arbitraż trójkątny.** Bank kwotuje EUR/USD 1,1000 i USD/PLN 3,9000, a EUR/PLN 4,3200.

1. Kurs wynikający z dwóch pierwszych: $1{,}10\cdot3{,}90=4{,}2900$ zł. Euro kwotowane bezpośrednio jest za drogie.
2. Kup euro tańszą drogą: za 4 290 000 zł kup 1,1 mln dolarów, a za nie 1 mln euro.
3. Sprzedaj 1 mln euro bezpośrednio za 4 320 000 zł.
4. Zysk: **30 000 zł** (przed kosztami i spreadami).

**Przykład 10. Covered interest arbitrage.** Kurs EUR/PLN 4,30, stopy roczne: 5% w złotych i 2% w euro. Kwotowany forward na rok: 4,55.

1. Kurs teoretyczny: $4{,}30\cdot1{,}05/1{,}02=4{,}4265$. Forward na euro jest za drogi, więc euro sprzedajemy na termin.
2. Pożycz 4 300 000 zł na 5%, zamień na 1 mln euro i ulokuj na 2%.
3. Za rok masz 1 020 000 euro, sprzedane z góry po 4,55: $1\,020\,000\cdot4{,}55=4\,641\,000$ zł.
4. Oddaj $4\,300\,000\cdot1{,}05=4\,515\,000$ zł.
5. Zysk: **126 000 zł** bez ryzyka kursowego.

W covered interest arbitrage porównuje się więc dwa dochody w tej samej walucie: z lokaty krajowej oraz z lokaty zagranicznej **zabezpieczonej** kontraktem forward. Kapitał trafia tam, gdzie zabezpieczony dochód jest wyższy. Gdyby kursu na przyszłość nie zabezpieczono, byłaby to spekulacja (carry trade), a nie arbitraż.

## Krótka sprzedaż

Inwestor pożycza papiery, sprzedaje je, a później odkupuje i oddaje. Zarabia, gdy cena spadnie.

$$\text{zysk} = (P_{sprzedaży}-P_{odkupu})\cdot n-\text{koszty pożyczki}-\text{dywidendy}$$

Krótki sprzedawca musi zwrócić właścicielowi papierów równowartość dywidendy. Powód: właściciel oddał akcje tylko na chwilę i nie może stracić pożytków, a dywidendę od spółki dostał nowy nabywca akcji. Zysk jest ograniczony (cena nie spadnie poniżej zera), a strata teoretycznie nieograniczona. Przymusowe odkupywanie przy gwałtownym wzroście kursu to **short squeeze**.

| | Kupno akcji | Krótka sprzedaż |
|---|---|---|
| Kolejność | najpierw kupno, potem sprzedaż | najpierw sprzedaż, potem odkup |
| Maksymalny zysk | nieograniczony | cena sprzedaży |
| Maksymalna strata | cena zakupu | nieograniczona |
| Dywidenda | otrzymujesz | płacisz właścicielowi |

## Zadania z rozwiązaniem

**Zadanie 1.** Sprzedajesz krótko 500 akcji po 40 zł i odkupujesz po 34 zł. W tym czasie spółka wypłaciła 1 zł dywidendy na akcję, a pożyczka kosztowała 150 zł. Wynik?

$(40-34)\cdot500-500\cdot1-150 =$ **2 350 zł**.

**Zadanie 2.** Akcja bez dywidendy kosztuje 100 zł, roczna stopa to 5%, a roczny kontrakt kosztuje 107 zł. Pokaż arbitraż.

1. Cena teoretyczna: $100\cdot1{,}05=105$ zł. Kontrakt jest za drogi.
2. Dziś: pożycz 100 zł, kup akcję, sprzedaj kontrakt po 107 zł.
3. Za rok: dostarcz akcję, odbierz 107 zł, oddaj 105 zł.
4. Zysk: **2 zł** na akcję niezależnie od kursu.

**Zadanie 3.** Depozyt wynosi 8% wartości kontraktu. Kurs instrumentu bazowego wzrósł o 3%. Ile zarobiła pozycja długa względem depozytu?

$3\%/8\% =$ **37,5%**. Dźwignia to $1/0{,}08=12{,}5$.

**Zadanie 4.** Sprzedajesz krótko 300 akcji po 60 zł, a kurs rośnie do 72 zł. Dywidenda wyniosła 1,50 zł. Jaki jest wynik?

$(60-72)\cdot300-1{,}5\cdot300 =$ **−4 050 zł**. Kurs i dywidenda działają tu w tę samą, niekorzystną stronę.

## Jak pyta o to KNF

- **„Spekulacja polega na tym, że…”** z czterema opisami motywów. Szukaj słów o oczekiwaniach co do kierunku cen i akceptacji ryzyka. Opis przekształcenia pozycji w wolną od ryzyka to hedging, a opis różnicy cen między rynkami to arbitraż.
- **Dwie pozycje i pytanie o nazwę arbitrażu.** Najpierw znajdź pozycję na rynku spot. Długa na spot oznacza cash-and-carry, krótka na spot oznacza reverse cash-and-carry. Kolejność, w jakiej treść wymienia pozycje, bywa odwracana.
- **Zabezpieczenie: soft, cross, long czy short hedge.** Patrz na pozycję w kontrakcie. Cross hedge wymaga informacji o innym instrumencie bazowym.
- **Oczekiwania „umocni się złoty”.** Umocnienie złotego to spadek kursu EUR/PLN. Szkodzi eksporterowi, pomaga importerowi.

## Typowe błędy

### Pomyłka 1: nazwanie hedgingu od pozycji w aktywie

Zdający czyta „inwestor ma długą pozycję w aktywie” i zaznacza long hedge. Nazwa pochodzi jednak od kontraktu. Długie aktywo i krótki kontrakt to **short hedge**. Sprawdzenie: posiadacz boi się spadku, więc musi mieć coś, co na spadku zarabia, czyli krótki kontrakt.

### Pomyłka 2: kupno kontraktu przez posiadacza aktywów

Rozumowanie: „mam euro, więc kupię kontrakt na euro, żeby się zabezpieczyć”. Dla 100 000 euro i spadku kursu z 4,30 do 4,10 strata na walucie wynosi 20 000 zł, a kupiony kontrakt przynosi drugie 20 000 zł straty, razem **−40 000 zł** zamiast 0. Zabezpieczenie zawsze zajmuje stronę **przeciwną**: posiadacz sprzedaje, przyszły nabywca kupuje.

### Pomyłka 3: zamiana cash-and-carry z reverse cash-and-carry

Pytanie potrafi zacząć od kontraktu: „długa pozycja w kontrakcie forward i krótka na rynku spot”. Zdający widzi słowo „długa” i wybiera zwykły cash-and-carry. Tymczasem o nazwie decyduje strona na **spot**. Krótki spot oznacza **reverse**. Test logiczny: czy ktoś tu kupił towar i go przechowuje? Jeżeli nie, to nie jest carry.

### Pomyłka 4: nazywanie każdej transakcji z zyskiem arbitrażem

Kupno niedowartościowanej akcji w nadziei na wzrost to spekulacja. Arbitraż wymaga **jednoczesnych** transakcji i wyniku znanego z góry. W zadaniu 2 zysk 2 zł nie zależy od kursu; jeżeli w Twoim obliczeniu wynik zależy od ceny końcowej, któraś z nóg jest pominięta.

### Pomyłka 5: pominięcie dywidendy przy krótkiej sprzedaży

Sprzedaż 200 akcji po 75 zł i odkup po 81 zł daje $-1\,200$ zł. Przy dywidendzie 2 zł poprawny wynik to $-1\,200-400=$ **−1 600 zł**. Błędny wynik to −1 200 zł (pominięcie) albo −800 zł (dodanie dywidendy, jakby ją otrzymano). Krótki sprzedawca dywidendę **płaci**.

### Pomyłka 6: przekonanie, że depozyt to największa możliwa strata

W przykładzie 3 depozyt wynosi 9 000 zł, a strata przy spadku o 20% to 12 000 zł. Depozyt jest zabezpieczeniem, a nie ceną. Stratę ograniczoną do wpłaconej kwoty ma nabywca **opcji**, nie strona kontraktu.

### Pomyłka 7: mylenie LOP z wolumenem

Po transakcji, w której obie strony zamykają pozycje, wolumen rośnie, a LOP **maleje**. LOP wzrośnie tylko wtedy, gdy obie strony **otwierają** nowe pozycje. Kto liczy obie strony osobno, otrzyma wynik dwa razy za duży: 10 kontraktów to LOP 10, a nie 20.

### Pomyłka 8: zły kierunek kursu walutowego

„Eksporter obawia się wzrostu EUR/PLN” to zdanie fałszywe. Eksporter dostanie euro, więc szkodzi mu **spadek** kursu, czyli umocnienie złotego. Dlatego **sprzedaje** euro na termin. Importer ma odwrotnie. Pomaga pytanie: czy ta firma będzie euro sprzedawać, czy kupować?

### Pomyłka 9: ocenianie hedgingu po wyniku samego kontraktu

Gdy kurs w przykładzie 4 rośnie do 4,60, kontrakt ma stratę 140 000 zł. Zdający uznaje zabezpieczenie za nieudane. Trzeba patrzeć na **sumę** obu pozycji: firma ma 2,16 mln zł, czyli tyle, ile zaplanowała.

## Do zapamiętania

- Kontrakt zobowiązuje obie strony, a opcja tylko wystawcę.
- Rynek terminowy to gra o sumie zerowej, a po kosztach o sumie ujemnej.
- Hedger usuwa ryzyko, spekulant je przejmuje, arbitrażysta zarabia na błędnej cenie.
- Czwarty motyw to kształtowanie struktury przepływów pieniężnych.
- Short hedge: długa pozycja w aktywie, krótka w kontrakcie. Chroni przed spadkiem.
- Long hedge: przyszły zakup, długa pozycja w kontrakcie. Chroni przed wzrostem.
- Cross hedge: kontrakt na inny, podobny instrument.
- Drogi kontrakt: sprzedaj kontrakt, kup bazę (cash-and-carry). Tani: odwrotnie (reverse).
- Covered interest arbitrage porównuje kurs forward ze stopami procentowymi, stock index arbitrage kontrakt z koszykiem akcji, a triangular arbitrage trzy kursy walut.
- Baza to spot minus kontrakt; hedging zamienia ryzyko ceny na mniejsze ryzyko bazy.
- LOP rośnie, gdy obie strony otwierają pozycje, i maleje, gdy obie zamykają.
- Dźwignia to wartość pozycji podzielona przez depozyt; strata może przekroczyć depozyt.
- Krótka sprzedaż: zysk ograniczony, strata nieograniczona, równowartość dywidendy oddaje krótki sprzedawca.
