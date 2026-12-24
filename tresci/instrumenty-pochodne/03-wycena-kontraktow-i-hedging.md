---
tytul: "Wycena kontraktów terminowych i liczba kontraktów w zabezpieczeniu"
dzial: "Analiza instrumentów pochodnych"
temat: "Kontrakty futures i forward"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Wycena kontraktów terminowych i liczba kontraktów w zabezpieczeniu

## Zasada kosztu utrzymania

Kto chce mieć instrument za rok, może kupić go dziś za pożyczone pieniądze albo zawrzeć kontrakt. Oba sposoby muszą kosztować tyle samo. Gdyby kontrakt był droższy, arbitrażysta kupowałby instrument i sprzedawał kontrakt, a gdyby był tańszy, robiłby odwrotnie, aż ceny by się wyrównały.

Cenę kontraktu tworzą więc trzy składniki:

$$\text{kontrakt} = \text{spot}+\text{koszt finansowania i przechowania}-\text{dochód z instrumentu}$$

Dochód się odejmuje, bo dostaje go posiadacz instrumentu, a nie posiadacz kontraktu. Kupujący kontrakt „oszczędza” odsetki od ceny zakupu, ale traci dywidendę.

**Kontrakt nie jest prognozą.** Cena 3 050 przy indeksie 3 000 nie oznacza, że rynek spodziewa się wzrostu o 50 punktów. Oznacza tylko, że pieniądz kosztuje więcej, niż indeks wypłaca dywidend.

### Wzory

Instrument bez wypłat (kapitalizacja roczna i ciągła):

$$F = S\,(1+r)^{T}\qquad F = S\,e^{rT}$$

Instrument wypłacający dochód o wartości bieżącej $I$ (np. znana dywidenda):

$$F = (S-I)\,e^{rT}$$

Indeks lub akcja ze stopą dywidendy $q$:

$$F = S\,e^{(r-q)T}$$

W ujęciu z kapitalizacją prostą, częstym w polskich materiałach, $T=t/365$:

$$F = S\,\bigl(1+(r-q)\,T\bigr)$$

Waluta, gdzie $r_d$ to stopa krajowa, a $r_f$ zagraniczna:

$$F = S\cdot\frac{1+r_d T}{1+r_f T}$$

Towar z kosztami składowania o wartości bieżącej $U$ i korzyścią z posiadania $c$ (convenience yield):

$$F = (S+U)\,e^{(r-c)T}$$

Wszystkie te wzory to jedna zasada. Dla waluty „dochodem” są odsetki zagraniczne, dla indeksu dywidendy, a dla towaru wygoda posiadania zapasu.

| Instrument | Co podnosi $F$ | Co obniża $F$ |
|---|---|---|
| Akcja bez dywidendy | stopa $r$ | nic |
| Akcja z dywidendą, indeks | stopa $r$ | dywidenda $I$ lub $q$ |
| Waluta | stopa krajowa | stopa zagraniczna |
| Towar | stopa $r$, składowanie $U$ | korzyść z posiadania $c$ |

**Przykład 1. Jak wybrać wzór.** Indeks 2 800 pkt, $r=5\%$, $q=3\%$, $T=0{,}5$.

1. Kapitalizacja ciągła: $2\,800\,e^{0{,}02\cdot0{,}5}=$ **2 828,14 pkt**.
2. Kapitalizacja prosta: $2\,800\,(1+0{,}02\cdot0{,}5)=$ **2 828,00 pkt**.
3. Różnica jest mała, ale odpowiedzi w teście mogą się różnić o ułamek punktu. Szukaj w treści słów „kapitalizacja ciągła” lub „prosta”.

**Przykład 2. Złoto ze składowaniem.** Uncja kosztuje 10 000 zł, składowanie ma wartość bieżącą 60 zł, stopa ciągła 5%, termin rok, bez korzyści z posiadania.

$F=(10\,000+60)\,e^{0{,}05}=$ **10 575,79 zł**.

## Co podnosi cenę kontraktu

| Czynnik rośnie | Cena kontraktu |
|---|---|
| cena spot | rośnie |
| stopa wolna od ryzyka | rośnie |
| dywidenda | maleje |
| koszt składowania | rośnie |
| stopa zagraniczna (waluty) | maleje |
| czas do wygaśnięcia | rośnie, gdy $r>q$; maleje, gdy $r<q$ |

**Contango**: kontrakt droższy od spot. **Backwardation**: kontrakt tańszy od spot. W dniu wygaśnięcia cena kontraktu zbiega się do ceny spot (konwergencja), bo inaczej możliwy byłby arbitraż.

**Przykład 3. Backwardation z dywidend.** Indeks 3 000 pkt, $r=4\%$, ale spółki wypłacą w kwartale dywidendy warte 60 pkt. Do wygaśnięcia zostało 91 dni.

1. Wartość bieżąca dywidend to w przybliżeniu 60 pkt.
2. $F\approx(3\,000-60)(1+0{,}04\cdot91/365)=$ **2 969,32 pkt**.
3. Kontrakt jest tańszy od indeksu, a mimo to wyceniony **prawidłowo**. Nie ma okazji do arbitrażu ani zapowiedzi spadków.

**Przykład 4. Czy kontrakt jest za drogi?** Indeks 3 000 pkt, $r-q=2\%$, 73 dni do wygaśnięcia, kurs kontraktu 3 035 pkt.

1. Teoretycznie: $3\,000\,(1+0{,}02\cdot73/365)=3\,012$ pkt.
2. Kontrakt jest droższy o 23 pkt, czyli o 460 zł na sztuce.
3. Arbitrażysta **sprzedaje kontrakt i kupuje koszyk akcji** (stock index arbitrage), o ile koszty zakupu akcji nie przekroczą tych 23 pkt.

## Wartość otwartego kontraktu forward

W chwili zawarcia wartość wynosi zero, bo cenę ustalono na poziomie sprawiedliwym dla obu stron. Później, dla pozycji długiej z ceną $K$:

$$V = (F_t-K)\,e^{-r(T-t)}$$

Dla pozycji krótkiej znak jest odwrotny. Dyskontujemy, bo różnica zostanie wypłacona dopiero w dniu $T$.

**Przykład 5.** Kupiono forward na akcję (bez dywidendy) z ceną 105 zł. Zostało pół roku, akcja kosztuje 112 zł, stopa ciągła 4%.

1. Obecna cena forward: $112\,e^{0{,}02}=114{,}26$ zł.
2. $V=(114{,}26-105)\,e^{-0{,}02}=$ **9,08 zł** dla pozycji długiej.
3. Druga droga: $V=S-Ke^{-r(T-t)}=112-105e^{-0{,}02}=9{,}08$ zł, to samo.

## Jakie ryzyko zmniejszają kontrakty na indeks

Ryzyko portfela akcji ma dwie części:

- **systematyczne (rynkowe)**: porusza całym rynkiem, mierzy je beta,
- **niesystematyczne (specyficzne)**: dotyczy jednej spółki, zmniejsza je **dywersyfikacja**.

Kontrakt na indeks zarabia i traci wtedy, gdy rusza się cały rynek. Jego sprzedaż usuwa więc przede wszystkim ryzyko **systematyczne**. Gdy jedna spółka z portfela ogłosi stratę, a indeks nie drgnie, kontrakt nic nie wyrówna.

Kontrakty na indeksy **rozlicza się pieniężnie**. Nikt nie dostarcza koszyka akcji. Zdanie, że taki kontrakt zapewnia otrzymanie w przyszłości nabywanych aktywów, jest fałszywe.

> Uwaga: w pytaniu z 12.10.2025 r. jako nieprawdziwe klucz wskazał właśnie zdanie o dostawie aktywów. Obok stało zdanie, że kontrakty na indeks ograniczają ryzyko specyficzne, sprzeczne ze standardową teorią. Gdy dwa zdania budzą wątpliwości, wybierz to, które jest fałszywe bez żadnych zastrzeżeń.

**Przykład 6. Granice zabezpieczenia.** Portfel 1 mln zł, beta 1, zabezpieczony kontraktami. Rynek spada o 8%, a portfel o 11%, bo jedna spółka miała złe wyniki.

1. Strata portfela: 110 000 zł.
2. Zysk z kontraktów: około 80 000 zł.
3. Zostaje strata **30 000 zł**: to ryzyko specyficzne, którego kontrakt nie obejmuje.

## Ile kontraktów do zabezpieczenia

**Hedge ratio** (współczynnik zabezpieczenia) to stosunek wielkości pozycji w kontraktach do wielkości zabezpieczanej pozycji. Wartość 1 oznacza pełne zabezpieczenie wielkością, ale najmniejszą zmienność daje $h^*$.

Współczynnik zabezpieczenia minimalizujący wariancję:

$$h^* = \rho\cdot\frac{\sigma_S}{\sigma_F}$$

$$N = h^*\cdot\frac{\text{wielkość pozycji}}{\text{wielkość kontraktu}}$$

Słownie: **iloraz odchylenia standardowego zmian ceny na rynku kasowym do odchylenia na rynku terminowym, pomnożony przez współczynnik korelacji między nimi**. Tak opisuje to egzamin.

Skąd ten wzór? Jeżeli cena spot waha się o 3 zł, a kontraktu o 4 zł, to jeden kontrakt „robi” więcej ruchu, więc potrzeba ich mniej: 3/4. Jeżeli do tego poruszają się razem tylko częściowo (korelacja 0,9), pełne pokrycie dokładałoby własne wahania kontraktu, dlatego mnożymy jeszcze przez 0,9. **Efektywność zabezpieczenia**, czyli część wariancji, którą usunięto, to $\rho^2$.

**Przykład 7. Paliwo lotnicze (cross hedge).** Linia kupi 2 mln litrów paliwa. Odchylenie zmian ceny paliwa 0,060, kontraktu na olej 0,048, korelacja 0,85. Kontrakt obejmuje 50 000 litrów.

1. $h^*=0{,}85\cdot0{,}060/0{,}048=1{,}0625$.
2. $N=1{,}0625\cdot2\,000\,000/50\,000=42{,}50$, po zaokrągleniu **43 kontrakty, kupno** (long hedge, bo paliwo dopiero będzie kupowane).
3. Efektywność: $0{,}85^2=72{,}25\%$ wariancji.

Tu $h^*$ jest większe od 1. To normalne, gdy cena zabezpieczana waha się mocniej niż kontrakt.

### Portfel akcji i beta

Zmiana bety portfela akcji o wartości $V_P$ kontraktami na indeks:

$$N = (\beta^*-\beta)\cdot\frac{V_P}{F\cdot\text{mnożnik}}$$

Wynik ujemny oznacza sprzedaż kontraktów. Pełne zabezpieczenie to $\beta^*=0$. Gdy $\beta^*>\beta$, kupujesz kontrakty i zwiększasz udział rynku w wyniku portfela.

**Przykład 8. Zwiększenie bety.** Portfel 3 mln zł, beta 0,8, cel 1,1, kontrakt na WIG20 po 3 000 pkt.

$N=(1{,}1-0{,}8)\cdot3\,000\,000/60\,000=$ **+15 kontraktów**, czyli kupno.

**Przykład 9. Sprawdzenie zabezpieczenia.** Portfel 6 mln zł, beta 0,9, kontrakt po 3 000 pkt. Sprzedano 90 kontraktów. Rynek spada o 5%.

1. Portfel: $6\,000\,000\cdot0{,}9\cdot(-5\%)=-270\,000$ zł.
2. Kontrakt spada o 150 pkt: $150\cdot20\cdot90=270\,000$ zł zysku.
3. Suma: **0 zł** (w przybliżeniu, bez kosztu utrzymania i ryzyka specyficznego).

### Portfel obligacji

$$N = -\frac{MD_P\,V_P}{MD_F\,V_F}$$

**Przykład 10.** Portfel 20 mln zł ma zmodyfikowaną duration 4,5. Obligacja z kontraktu ma duration 7,5, a kontrakt wartość 100 000 zł.

$N=-(4{,}5\cdot20\,000\,000)/(7{,}5\cdot100\,000)=$ **−120**, czyli sprzedaż 120 kontraktów. Duration zastępuje tu betę: mówi, jak mocno wartość reaguje na stopy.

## Arbitraż pokrycia odsetek krok po kroku

Covered interest arbitrage łączy rynek walutowy z rynkiem pieniężnym. Trzeba porównać kwotowany kurs terminowy z kursem wynikającym ze stóp.

| Forward na walutę obcą jest | Pożyczasz | Lokujesz | Na termin |
|---|---|---|---|
| **za drogi** wobec wzoru | walutę krajową | w walucie obcej | sprzedajesz walutę obcą |
| **za tani** wobec wzoru | walutę obcą | w walucie krajowej | kupujesz walutę obcą |

**Przykład 11. Forward za tani.** USD/PLN 3,60, stopy roczne 5% w złotych i 3% w dolarach, kwotowany forward 3,62.

1. Teoretycznie: $3{,}60\cdot1{,}05/1{,}03=3{,}6699$. Forward 3,62 jest za tani.
2. Pożycz 1 mln dolarów na 3%, zamień na 3 600 000 zł i ulokuj na 5%: po roku 3 780 000 zł.
3. Do oddania 1 030 000 dolarów, kupionych na termin po 3,62: 3 728 600 zł.
4. Zysk: **51 400 zł**.

Zasada ogólna: kapitał trafia do tej waluty, której dochód **po zabezpieczeniu kursu** jest wyższy.

## Zadania z rozwiązaniem

**Zadanie 1.** WIG20 wynosi 3 000 pkt, stopa 4%, stopa dywidendy 2%, do wygaśnięcia 91 dni (rok 365, kapitalizacja prosta). Cena teoretyczna?

$3\,000\,(1+0{,}02\cdot91/365) =$ **3 014,96 pkt**.

**Zadanie 2.** Akcja kosztuje 80 zł, za 3 miesiące wypłaci 2 zł, stopa z kapitalizacją ciągłą 6%. Cena forward na 6 miesięcy?

1. $I = 2e^{-0{,}06\cdot0{,}25} = 1{,}9702$ zł.
2. $F = (80-1{,}9702)\,e^{0{,}03} =$ **80,41 zł**.

**Zadanie 3.** EUR/PLN 4,30, stopy: 4% w złotych i 2% w euro. Forward na 180 dni (rok 360)?

$4{,}30\cdot\frac{1+0{,}04\cdot0{,}5}{1+0{,}02\cdot0{,}5} =$ **4,3426 zł**. Waluta o wyższej stopie, czyli złoty, jest w kontrakcie terminowym słabsza.

**Zadanie 4.** Portfel 4 mln zł ma betę 1,2. Kontrakt na WIG20 kosztuje 3 100 pkt. Ile kontraktów sprzedać, by obniżyć betę do 0,4?

1. Wartość kontraktu: $3\,100\cdot20=62\,000$ zł.
2. $N = (0{,}4-1{,}2)\cdot4\,000\,000/62\,000 = -51{,}61$.
3. **Sprzedaj 52 kontrakty**.

**Zadanie 5.** Odchylenie zmian ceny spot 3%, kontraktu 4%, korelacja 0,9. Jaki współczynnik zabezpieczenia?

$0{,}9\cdot3/4 =$ **0,675**. Efektywność zabezpieczenia mierzy $\rho^2 = 0{,}81$.

## Jak pyta o to KNF

- **Interpretacja optymalnej stopy zabezpieczenia.** Poprawna odpowiedź zawiera **odchylenia standardowe i korelację**. Pozostałe opisują same pozycje („długa w aktywie, krótka w kontrakcie”, czyli short hedge, albo odwrotnie, czyli long hedge) lub różnicę bazy początkowej i końcowej, czyli ryzyko bazy.
- **Nazwa arbitrażu** z podanych pozycji: spot długi to cash-and-carry, spot krótki to reverse.
- **„Które stwierdzenie jest nieprawdziwe”.** Sprawdź sposób rozliczenia: kontrakt na indeks nie dostarcza akcji.
- **Obliczenia ceny teoretycznej.** Sprawdź po kolei: rodzaj kapitalizacji, bazę dni (360 czy 365), dochód z instrumentu, stopę krajową i zagraniczną.

## Typowe błędy

### Pomyłka 1: dodanie dywidendy zamiast jej odjęcia

Indeks 2 500 pkt, $r=6\%$, $q=3\%$, 73 dni. Dodanie daje $2\,500(1+0{,}09\cdot0{,}2)=2\,545$ pkt. Poprawnie: $2\,500(1+0{,}03\cdot0{,}2)=$ **2 515 pkt**. Posiadacz kontraktu dywidendy nie dostaje, więc kontrakt musi być o nią **tańszy**.

### Pomyłka 2: zamiana stopy krajowej z zagraniczną

USD/PLN 3,60, stopy 5% (zł) i 3% (dolar). Zamiana daje $3{,}60\cdot1{,}03/1{,}05=3{,}5314$. Poprawnie: **3,6699**. Test: waluta o wyższej stopie ma być na termin słabsza. Złoty ma wyższą stopę, więc dolar na termin musi kosztować **więcej** niż 3,60.

### Pomyłka 3: pominięcie mnożnika 20 zł

Portfel 6 mln zł, beta 0,9, kontrakt 3 000 pkt. Bez mnożnika: $5\,400\,000/3\,000=1\,800$ kontraktów. Poprawnie: $5\,400\,000/60\,000=$ **90**. Wynik 20 razy za duży to znak, że zabrakło mnożnika.

### Pomyłka 4: pominięcie bety

W tym samym zadaniu $6\,000\,000/60\,000=100$ kontraktów. To zabezpieczenie za duże o 10 sztuk. Portfel o becie 0,9 spada wolniej niż rynek, więc wystarczy **90**.

### Pomyłka 5: odwrócenie ilorazu odchyleń

$\sigma_S=5\%$, $\sigma_F=4\%$, $\rho=0{,}8$. Odwrócenie daje $0{,}8\cdot4/5=0{,}64$. Poprawnie: $0{,}8\cdot5/4=$ **1,00**. W liczniku stoi to, **co zabezpieczasz**: im bardziej waha się spot, tym więcej kontraktów potrzeba.

### Pomyłka 6: uznanie ceny futures za prognozę

„Kontrakt jest droższy od indeksu, więc rynek oczekuje wzrostu”. Contango wynika z kosztu finansowania. W przykładzie 3 kontrakt jest tańszy od indeksu wyłącznie z powodu dywidend.

### Pomyłka 7: nieprzeliczenie stopy na okres

Stopa 4% rocznie na 91 dni daje $4\%\cdot91/365\approx1{,}00\%$. Kto pomnoży 3 000 przez 1,04, otrzyma 3 120 pkt zamiast około 3 030 pkt. Sprawdź, czy koszt utrzymania jest rozsądny dla długości okresu.

### Pomyłka 8: ryzyko specyficzne zamiast systematycznego

Rozumowanie: „kontrakt zabezpiecza akcje, więc chroni przed problemami spółek”. Kontrakt na indeks chroni przed ruchem **całego rynku**. Ryzyko pojedynczej spółki zmniejsza dywersyfikacja albo kontrakt na akcje tej spółki.

### Pomyłka 9: zły kierunek przy zmianie bety

Zmniejszenie bety z 1,2 do 0,4 wymaga **sprzedaży**, zwiększenie **kupna**. Zapisuj zawsze „cel minus stan obecny”: ujemny wynik to sprzedaż.

### Pomyłka 10: wartość kontraktu forward bez dyskontowania

W przykładzie 5 różnica $114{,}26-105=9{,}26$ zł zostanie wypłacona za pół roku. Dziś jest warta **9,08 zł**. W kontrakcie **futures** dyskontowania nie ma, bo różnica jest rozliczana codziennie.

## Do zapamiętania

- Kontrakt = spot powiększony o koszt finansowania, pomniejszony o dochód z instrumentu.
- Waluty: stopa krajowa w liczniku, zagraniczna w mianowniku. Waluta o wyższej stopie jest na termin słabsza.
- Contango: kontrakt droższy od spot. Backwardation: tańszy.
- W dniu wygaśnięcia baza wynosi zero.
- Cena kontraktu nie jest prognozą.
- Forward w chwili zawarcia ma wartość zero, później $(F_t-K)e^{-r(T-t)}$.
- $h^*=\rho\,\sigma_S/\sigma_F$: iloraz odchyleń (spot do futures) razy korelacja.
- Efektywność zabezpieczenia: $\rho^2$.
- Zabezpieczenie portfela akcji: beta razy wartość portfela, podzielone przez wartość kontraktu.
- Kontrakt na indeks zmniejsza ryzyko systematyczne i jest rozliczany pieniężnie.
- Drogi kontrakt na indeks: sprzedaj go i kup koszyk akcji.
- Covered interest arbitrage: kapitał płynie tam, gdzie zabezpieczony dochód jest wyższy.
