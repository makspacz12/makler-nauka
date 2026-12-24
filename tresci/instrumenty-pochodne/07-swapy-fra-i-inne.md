---
tytul: "Swapy, FRA, instrumenty kredytowe i opcje na stopę procentową"
dzial: "Analiza instrumentów pochodnych"
temat: "Podstawy instrumentów pochodnych"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
  - "Reforma wskaźników referencyjnych, https://liczfinanse.pl/poradniki/wibor-wiron-co-oznacza-zmiana/"
  - "ESMA, środki interwencji produktowej dla CFD i opcji binarnych, https://www.esma.europa.eu/sites/default/files/library/esma71-98-128_press_release_product_intervention_pl.pdf; decyzja KNF z 2019 r., https://dziennikurzedowy.knf.gov.pl/DU_KNF/2019/27/oryginal/akt.pdf"
---

# Swapy, FRA, instrumenty kredytowe i opcje na stopę procentową

Kontrakty i opcje z poprzednich lekcji są notowane na giełdzie. Instrumenty z tej lekcji zawiera się głównie **poza giełdą (OTC)**, bezpośrednio z bankiem lub domem maklerskim. Można je dowolnie dopasować, ale trudniej z nich wyjść, a ryzyko drugiej strony jest większe.

## FRA, czyli kontrakt na przyszłą stopę

FRA (forward rate agreement) ustala dziś stopę procentową dla przyszłego okresu. Zapis **3x6** oznacza okres zaczynający się za 3 miesiące i kończący się za 6, czyli stopę trzymiesięczną. **Kupujący** FRA płaci stopę stałą i zyskuje na wzroście stóp. Kwoty nominalnej się nie wymienia.

| Zapis | Początek okresu | Koniec okresu | Długość, czyli stopa |
|---|---|---|---|
| 1x4 | za 1 miesiąc | za 4 miesiące | 3-miesięczna |
| 3x6 | za 3 miesiące | za 6 miesięcy | 3-miesięczna |
| 6x9 | za 6 miesięcy | za 9 miesięcy | 3-miesięczna |
| 6x12 | za 6 miesięcy | za 12 miesięcy | 6-miesięczna |

Rozliczenie następuje na początku okresu odsetkowego, więc różnicę się dyskontuje. $L$ to stopa rynkowa, $K$ stopa z umowy, $N$ nominał, $\tau$ długość okresu w latach:

$$\text{wypłata kupującego} = \frac{N\,(L-K)\,\tau}{1+L\,\tau}$$

**Dlaczego dyskonto?** Odsetki od kredytu za okres płaci się na końcu, a FRA rozlicza się już na początku. Kto dostaje pieniądze trzy miesiące wcześniej, może je ulokować, więc wystarczy mu mniejsza kwota.

**Sytuacja 1. Kto kupuje, kto sprzedaje.** Firma za 3 miesiące weźmie kredyt i boi się wzrostu stóp: **kupuje** FRA. Fundusz za 3 miesiące ulokuje pieniądze i boi się spadku stóp: **sprzedaje** FRA.

**Przykład 1. Stopa FRA z krzywej.** Stopa 3-miesięczna wynosi 4,0%, a 6-miesięczna 4,4% (w skali roku, okresy 0,25 i 0,5).

1. Lokata na 6 miesięcy musi dać tyle samo co lokata na 3 miesiące odnowiona po stopie FRA.
2. $(1+0{,}044\cdot0{,}5)=(1+0{,}04\cdot0{,}25)(1+f\cdot0{,}25)$.
3. $f=$ **4,75%**. Stopa FRA jest wyższa od obu, bo musi „podciągnąć” średnią z 4,0% do 4,4%.

## Swap procentowy (IRS)

Strony wymieniają się odsetkami od umownego nominału: jedna płaci stałe, druga zmienne. Nominału się nie wymienia, przepływa tylko różnica.

- **Płatnik stopy stałej (payer)** zyskuje na wzroście stóp. Zabezpiecza kredyt o zmiennym oprocentowaniu.
- **Odbiorca stopy stałej (receiver)** zyskuje na spadku.

IRS to w istocie **pakiet kontraktów FRA** z jedną wspólną stopą stałą.

**Przykład 2. Jeden okres odsetkowy.** Nominał 10 mln zł, stała 4,5%, zmienna 5,1%, okres 0,5 roku.

1. Płatnik stałej płaci: $10\,000\,000\cdot0{,}045\cdot0{,}5=225\,000$ zł.
2. Otrzymuje: $10\,000\,000\cdot0{,}051\cdot0{,}5=255\,000$ zł.
3. Przepływa tylko różnica: dostaje **30 000 zł**.

W chwili zawarcia wartość swapu wynosi zero. Stopę swapową wyznaczają czynniki dyskontowe $DF_t$:

$$K = \frac{1-DF_n}{\sum_{t=1}^{n} DF_t}$$

Swap jest warty tyle, co różnica między obligacją zmiennokuponową a stałokuponową.

**Przykład 3. Wycena swapu po zmianie stóp.** Płacisz 5% od 10 mln zł, zostały 2 płatności roczne. Stopy spadły do 4% dla obu terminów.

1. Noga stała: $0{,}05\cdot(0{,}9615+0{,}9246)+0{,}9246=1{,}0189$.
2. Noga zmienna (tuż po ustaleniu płatności): 1.
3. Wartość dla płatnika stałej: $1-1{,}0189=-0{,}0189$, czyli **−188 609 zł**. Stopy spadły, więc płatnik stałej traci.

**OIS** to swap, w którym stopa zmienna wynika ze stóp jednodniowych. Rynek przechodzi z WIBOR na stopy jednodniowe takie jak POLSTR.

> **Może się zmienić przed egzaminem: WIBOR i POLSTR.** Według [aktualizacji Mapy Drogowej z 30 czerwca 2026 r.](https://bank.pl/aktualizacja-mapy-drogowej-reformy-wskaznikow-referencyjnych-stopy-procentowej-w-polsce/) od początku 2027 r. WIBOR nie ma być stosowany w nowych umowach i instrumentach, z wyjątkiem pochodnych służących zarządzaniu ryzykiem starych portfeli. WIBOR 1M, 3M i 6M ma być publikowany do 31 grudnia 2036 r. W zadaniach WIBOR może nadal występować jako „stopa zmienna”.

### Przewaga komparatywna

Firma A może pożyczyć na stałe 5% lub zmienne W+0,3%, a B na stałe 6,5% lub W+0,8%. Różnice: 1,5 pp. i 0,5 pp. Do podziału przez swap jest $1{,}5-0{,}5=1$ pp.

A jest lepsza na obu rynkach, ale **bardziej** na stałym. B traci mniej na zmiennym. Każda firma pożycza więc tam, gdzie ma przewagę względną, a potem zamieniają się płatnościami.

**Przykład 4. Podział po połowie.** A chce płacić zmienną, B stałą.

1. A pożycza na 5%, B na W+0,8%.
2. W swapie A płaci B stopę W, a B płaci A stopę 5,2%.
3. Koszt A: $5\%+W-5{,}2\%=W-0{,}2\%$, zamiast $W+0{,}3\%$. Zysk 0,5 pp.
4. Koszt B: $W+0{,}8\%+5{,}2\%-W=6{,}0\%$, zamiast 6,5%. Zysk 0,5 pp.
5. Suma zysków: **1 pp.**, zgodnie z różnicą różnic.

## Swap walutowy

- **FX swap**: wymiana walut dziś i odwrotna wymiana w przyszłości po kursie ustalonym z góry. Bez płatności odsetkowych w trakcie.
- **CIRS** (walutowo-procentowy): wymienia się odsetki w dwóch walutach oraz nominały.

| | IRS | FX swap | CIRS |
|---|---|---|---|
| Liczba walut | 1 | 2 | 2 |
| Wymiana nominału | **nie** | tak, na początku i na końcu | zwykle tak, na początku i na końcu |
| Płatności odsetkowe w trakcie | tak | **nie** (różnica stóp ukryta w kursie końcowym) | tak |
| Typowy termin | lata | dni do roku | lata |

**Przykład 5. FX swap.** Bank ma nadmiar euro i potrzebuje złotych na 90 dni. Kurs spot 4,30, stopy 4% w złotych i 2% w euro (rok 360).

1. Dziś sprzedaje 1 mln euro za 4 300 000 zł.
2. Kurs odkupu: $4{,}30\cdot1{,}01/1{,}005=4{,}3214$.
3. Za 90 dni oddaje 4 321 393 zł i odbiera 1 mln euro. Różnica 21 393 zł to koszt odsetkowy ukryty w kursie, a nie wynik spekulacji.

## Pozostałe

| Instrument | Na czym polega |
|---|---|
| **Cap** | seria opcji chroniących przed wzrostem stopy; kupuje go kredytobiorca |
| **Floor** | seria opcji chroniących przed spadkiem stopy |
| **Collar** | kupno cap i sprzedaż floor |
| **Swaption** | opcja na zawarcie swapu |
| **CDS** | nabywca płaci składkę i dostaje odszkodowanie, gdy wystąpi zdarzenie kredytowe |
| **Swap towarowy, akcyjny (TRS)** | wymiana wyniku towaru lub akcji na odsetki |
| **CFD** | kontrakt na różnicę ceny; w obrocie pozagiełdowym, z dźwignią |

### Cap, floor i swap: czym się różnią

Swap **ustala** stopę: nie zapłacisz więcej, ale też nie skorzystasz ze spadku. Cap ustala tylko **górną granicę**, za co płacisz premię. To różnica między kontraktem a opcją.

**Przykład 6. Kredyt 10 mln zł, płatność kwartalna.** Do wyboru swap ze stałą 4,8% albo cap na 5% za premię 0,3% rocznie.

| Stopa rynkowa | Bez zabezpieczenia | Swap | Cap |
|---|---|---|---|
| 3% | 3% | 4,8% | 3,3% |
| 5% | 5% | 4,8% | 5,3% |
| 7% | 7% | 4,8% | 5,3% |

Gdy stopa wynosi 7%, cap wypłaca za kwartał $10\,000\,000\cdot(7\%-5\%)\cdot0{,}25=$ **50 000 zł**.

### CDS w liczbach

**Przykład 7.** Fundusz ma obligacje spółki za 5 mln zł i kupuje CDS za 120 punktów bazowych rocznie. Odzysk po upadłości wynosi 40%.

1. Składka: $5\,000\,000\cdot1{,}2\%=60\,000$ zł rocznie.
2. Odszkodowanie przy zdarzeniu kredytowym: $5\,000\,000\cdot(1-0{,}4)=$ **3 000 000 zł**.
3. Zostaje ryzyko **wystawcy CDS**: ochrona działa tylko wtedy, gdy on sam jest wypłacalny.

CDS przenosi ryzyko kredytowe **bez sprzedaży obligacji**. Kupić go może także ktoś, kto obligacji nie ma, i wtedy to spekulacja na pogorszenie sytuacji emitenta. W przypadku długu państw Unii taki „goły” CDS jest co do zasady zakazany przez rozporządzenie (UE) nr 236/2012.

### CFD

CFD odwzorowuje zmianę ceny instrumentu bez jego kupowania. Nie ma terminu wygaśnięcia jak futures, a za utrzymanie pozycji przez noc nalicza się opłatę. Drugą stroną jest dostawca, a nie giełda.

Klienta detalicznego chroni interwencja produktowa: najpierw ESMA, a od 2019 r. bezterminowa [decyzja KNF](https://dziennikurzedowy.knf.gov.pl/DU_KNF/2019/27/oryginal/akt.pdf). Minimalny depozyt według progów ESMA:

| Instrument bazowy CFD | Depozyt początkowy | Dźwignia |
|---|---|---|
| główne pary walutowe | 3,33% | 30:1 |
| pozostałe pary walutowe, złoto, główne indeksy | 5% | 20:1 |
| inne towary i indeksy | 10% | 10:1 |
| akcje i pozostałe | 20% | 5:1 |
| kryptowaluty | 50% | 2:1 |

Do tego dochodzi zamykanie pozycji, gdy środki spadną poniżej **połowy** wymaganego depozytu, i **ochrona przed ujemnym saldem**: klient detaliczny nie może stracić więcej, niż ma na rachunku CFD. KNF dopuściła wyższą dźwignię (depozyt od 1%) dla spełniającego warunki **doświadczonego klienta detalicznego**. Szczegóły sprawdź w decyzji przed egzaminem.

**Przykład 8. CFD na akcje.** Pozycja 50 000 zł wymaga 10 000 zł depozytu. Akcje spadają o 12%.

1. Strata: 6 000 zł, środki na rachunku: 4 000 zł.
2. Próg zamknięcia: połowa depozytu, czyli 5 000 zł.
3. Środki są poniżej progu, więc dostawca **zamyka pozycję**. Spadek o 10% wystarczyłby, by dojść do progu.

## Zadania z rozwiązaniem

**Zadanie 1.** Firma kupiła FRA 3x6 na 10 mln zł po 4,00%. Stopa rynkowa wyniosła 4,60%, a okres 91/365. Wypłata?

1. Różnica: $10\,000\,000\cdot0{,}006\cdot91/365 = 14\,958{,}90$ zł.
2. Dyskonto: $1+0{,}046\cdot91/365 = 1{,}011468$.
3. Firma otrzyma **14 789,29 zł**.

**Zadanie 2.** Stopy spot: 4%, 4,5% i 5% na 1, 2 i 3 lata. Stopa trzyletniego swapu?

1. Czynniki: 0,96154, 0,91573, 0,86384. Suma 2,74111.
2. $K = (1-0{,}86384)/2{,}74111 =$ **4,967%**.

**Zadanie 3.** Kredyt 20 mln zł kosztuje WIBOR + 2%. Firma zawiera swap, w którym płaci 4,5% i otrzymuje WIBOR. Jaki jest jej koszt?

$WIBOR+2\%+4{,}5\%-WIBOR=$ **6,5%** stałe, czyli 1,3 mln zł rocznie.

**Zadanie 4.** Sprzedano FRA 6x9 na 5 mln zł po 5,2%. Stopa rynkowa wyniosła 4,7%, okres 0,25 roku. Wynik sprzedającego?

1. Sprzedający zyskuje na spadku: $5\,000\,000\cdot(0{,}052-0{,}047)\cdot0{,}25=6\,250$ zł.
2. Dyskonto: $/(1+0{,}047\cdot0{,}25)$.
3. Otrzyma **6 177,42 zł**.

## Jak pyta o to KNF

W dostępnych arkuszach z lat 2022-2026 nie ma osobnego pytania o FRA, IRS czy CDS w dziale instrumentów pochodnych. Te pojęcia są jednak standardową częścią tematu, dlatego naucz się pewnych podstaw:

- kto zyskuje na wzroście stóp (kupujący FRA, płatnik stopy stałej, posiadacz cap),
- co oznacza zapis FRA i gdzie jest dyskonto,
- w którym swapie wymienia się nominał,
- który instrument daje prawo (cap, floor, swaption), a który obowiązek (FRA, swap).

## Typowe błędy

### Pomyłka 1: pomijanie dyskontowania w FRA

W zadaniu 1 błędny wynik to 14 958,90 zł. Poprawny jest o ponad 160 zł niższy: **14 789,29 zł**. FRA rozlicza się na **początku** okresu. Dyskontujesz stopą **rynkową** $L$, a nie stopą z umowy.

### Pomyłka 2: czytanie zapisu 3x6 jako okresu sześciomiesięcznego

Druga liczba to **koniec** okresu, liczony od dziś. Długość to różnica: $6-3=3$ miesiące. Kto weźmie pół roku, otrzyma wypłatę mniej więcej dwa razy za dużą.

### Pomyłka 3: zysk przy wzroście stóp po złej stronie swapu

„Odbiorca stopy stałej dostaje odsetki, więc cieszy się ze wzrostu stóp”. Dostaje on kwotę **stałą**, a płaci **zmienną**, więc wzrost stóp podnosi jego płatności. Zyskuje **płatnik stałej**.

### Pomyłka 4: kredytobiorca wybierający nogę otrzymującą stałą

Firma z kredytem zmiennym obawia się wzrostu stóp. Jeżeli w swapie będzie otrzymywać stałą i płacić zmienną, zapłaci WIBOR **dwa razy**. Powinna **płacić stałą i otrzymywać zmienną**, bo zmienne się skrócą, jak w zadaniu 3.

### Pomyłka 5: mylenie FX swapu z CIRS

FX swap to dwie wymiany walut i nic pomiędzy. CIRS ma w trakcie życia płatności odsetkowe w obu walutach. Jeżeli w opisie są okresowe odsetki, to nie FX swap.

### Pomyłka 6: odsetki liczone od nominału IRS jak od kredytu

Zdający zakłada, że strony wymieniają 10 mln zł. W IRS nominał jest **umowny** i służy tylko do policzenia odsetek. W przykładzie 2 przepływa 30 000 zł, a nie 10 mln zł.

### Pomyłka 7: cap traktowany jak swap

Cap nie ustala stopy, tylko ją **ogranicza z góry**. Przy stopie rynkowej 3% firma z cap płaci 3% i premię, a nie poziom cap. Podobnie floor: chroni **wierzyciela** przed spadkiem stopy, a nie dłużnika.

### Pomyłka 8: odszkodowanie z CDS równe całemu nominałowi

Odzysk 40% oznacza, że CDS wyrównuje tylko **stratę**: 60% nominału, czyli 3 mln zł, a nie 5 mln zł.

### Pomyłka 9: zła suma w przewadze komparatywnej

Zdający dodaje różnice: $1{,}5+0{,}5=2$ pp. Gdy ta sama firma jest lepsza na obu rynkach, korzyść to **różnica różnic**: 1 pp. Po odjęciu marży banku pośredniczącego zostaje jeszcze mniej.

## Do zapamiętania

- Kupujący FRA i płatnik stopy stałej w IRS zyskują na wzroście stóp.
- FRA 3x6: stopa trzymiesięczna, okres zaczyna się za 3 miesiące.
- FRA rozlicza się na początku okresu, dlatego wypłatę się dyskontuje stopą rynkową.
- IRS to pakiet FRA; w chwili zawarcia jego wartość wynosi zero.
- W IRS nie wymienia się nominału, a w CIRS zwykle tak.
- FX swap: dwie wymiany walut, bez odsetek w trakcie.
- Stopa swapowa: jeden minus ostatni czynnik dyskontowy, podzielone przez sumę czynników.
- OIS opiera się na stopie jednodniowej, np. POLSTR.
- Cap chroni dłużnika, floor wierzyciela, a swaption daje prawo do zawarcia swapu.
- CDS to ubezpieczenie od zdarzenia kredytowego i wypłaca stratę po uwzględnieniu odzysku.
- CFD: obrót pozagiełdowy, dźwignia, limity depozytów i ochrona przed ujemnym saldem dla klienta detalicznego.
