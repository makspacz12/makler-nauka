---
tytul: "Procent prosty i składany, stopa nominalna i efektywna"
dzial: "Matematyka finansowa"
temat: "Procent i kapitalizacja"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Procent prosty i składany, stopa nominalna i efektywna

## Po co to jest

Pieniądz dziś jest wart więcej niż ta sama kwota za rok, bo dzisiejszą kwotę można ulokować i zarobić odsetki. Odsetki to cena za korzystanie z cudzego kapitału. Pożyczający rezygnuje z wydania pieniędzy teraz, ponosi ryzyko, że ich nie odzyska, i godzi się na to, że ceny w sklepach w tym czasie wzrosną. Za te trzy rzeczy dostaje wynagrodzenie.

Maklerowi ta wiedza służy codziennie: porównuje lokatę z obligacją, wyjaśnia klientowi, dlaczego „12% rocznie” w dwóch bankach daje różne kwoty, i wycenia instrumenty. Prawie każde zadanie obliczeniowe na egzaminie sprowadza się do przeliczania kwot między różnymi momentami. Ta lekcja jest więc fundamentem dla rent, kredytów, obligacji, akcji i opcji.

Oznaczenia używane w całym kursie:

- $PV$ (present value): wartość bieżąca, czyli kwota na dziś,
- $FV$ (future value): wartość przyszła,
- $r$: roczna stopa procentowa zapisana ułamkiem, czyli 8% to 0,08,
- $n$: liczba lat,
- $m$: liczba kapitalizacji w roku (roczna 1, półroczna 2, kwartalna 4, miesięczna 12).

**Procent a punkt procentowy.** Gdy stopa rośnie z 4% do 5%, wzrosła o **1 punkt procentowy** (pp.), ale o **25 procent** swojej wartości. Jeden punkt bazowy (pb.) to jedna setna punktu procentowego, czyli 0,01%. Podwyżka o 50 pb. to 0,50 pp.

## Procent prosty

Odsetki liczy się zawsze od kapitału początkowego. Nie dopisuje się ich do kapitału, więc same nie zarabiają. Tak liczy się zwykle instrumenty krótkie, na przykład bony i lokaty do roku.

$$FV = PV\,(1 + r\,n)$$

Gdy okres jest podany w dniach $t$, w miejsce $n$ wstawiamy $t/365$ albo $t/360$. Baza dni wynika z treści zadania.

**Przykład 1. Lokata na 90 dni.** Wpłacasz 20 000 zł na 90 dni, 5% rocznie, rok ma 365 dni.

1. Część roku: $90/365 = 0{,}2466$.
2. Odsetki: $20\,000\cdot0{,}05\cdot90/365 =$ **246,58 zł**.
3. Przy bazie 360 dni byłoby $20\,000\cdot0{,}05\cdot90/360 =$ 250,00 zł. Krótsza baza daje więcej odsetek, bo dzielimy przez mniejszą liczbę.

**Przykład 2. Wzór czytany od tyłu.** Lokata 8 000 zł przyniosła po 180 dniach 160 zł odsetek (baza 360). Jaka to stopa roczna?

1. Stopa za okres: $160/8\,000 = 0{,}02$.
2. W roku są dwa takie okresy, więc $0{,}02\cdot360/180 =$ **4%**.

## Procent składany

Odsetki po każdym okresie dopisuje się do kapitału. Od tego momentu one także zarabiają. Dopisanie odsetek nazywa się kapitalizacją.

Zobacz to na 1 000 zł i 10% rocznie:

| Rok | Kapitał na początku | Odsetki | Kapitał na końcu |
|---|---|---|---|
| 1 | 1 000,00 | 100,00 | 1 100,00 |
| 2 | 1 100,00 | 110,00 | 1 210,00 |
| 3 | 1 210,00 | 121,00 | 1 331,00 |

W drugim roku odsetki są wyższe o 10 zł. To odsetki od odsetek z pierwszego roku. Mnożenie co roku przez 1,10 to dokładnie $1{,}10^3 = 1{,}331$, stąd wzór:

$$FV = PV\left(1 + \frac{r}{m}\right)^{m n}$$

Stopa $r$ jest nominalna, czyli roczna. W jednym okresie dostajemy tylko $r/m$, a okresów jest $m\,n$. Zawsze zmieniamy obie liczby jednocześnie.

| Kapitalizacja | $m$ | Stopa za okres przy 12% rocznie | Liczba okresów w 5 lat |
|---|---|---|---|
| roczna | 1 | 12% | 5 |
| półroczna | 2 | 6% | 10 |
| kwartalna | 4 | 3% | 20 |
| miesięczna | 12 | 1% | 60 |

Gdy kapitalizacja zachodzi bez przerwy, $m$ dąży do nieskończoności i powstaje kapitalizacja ciągła. Stosuje się ją w wycenie opcji i kontraktów.

$$FV = PV\,e^{r n}$$

Liczba $e$ wynosi około 2,71828.

**Przykład 3. Kapitalizacja ciągła.** 10 000 zł na 2 lata, 6% rocznie: $10\,000\cdot e^{0{,}12} =$ **11 274,97 zł**. Przy kapitalizacji rocznej byłoby $10\,000\cdot1{,}06^2=$ 11 236,00 zł.

## Jak liczyć potęgi na prostym kalkulatorze

Trzeba umieć policzyć $1{,}02^{12}$ bez klawisza potęgi, bo na sali możesz mieć tylko prosty kalkulator. Jaki dokładnie, trzeba potwierdzić w UKNF. Są trzy sposoby.

**Sposób 1: powtarzanie klawisza „=”.** Na wielu prostych kalkulatorach wpisanie `1,02 × =` daje kwadrat, a każde następne `=` mnoży wynik jeszcze raz przez 1,02. Na części modeli trzeba nacisnąć `×` dwa razy. Sprawdź swój: `2 × = =` powinno dać 8. Uwaga: pierwsze `=` daje już potęgę drugą, więc do potęgi $n$ naciskasz `=` dokładnie $n-1$ razy.

**Sposób 2: podnoszenie do kwadratu.** Wykładnik rozkładasz na mniejsze. Dla 12:

1. $1{,}02^3 = 1{,}02\cdot1{,}02\cdot1{,}02 = 1{,}061208$.
2. $1{,}02^6$ to kwadrat tej liczby: $1{,}126162$.
3. $1{,}02^{12}$ to kwadrat poprzedniej: $1{,}268242$.

Dla wykładnika 20 liczysz kolejno potęgi 2, 4, 5, 10, 20. Dla 16: 2, 4, 8, 16. Gdy brakuje jedynki, mnożysz jeszcze raz przez podstawę, na przykład $q^{13}=q^{12}\cdot q$.

**Sposób 3: sprawdzanie odpowiedzi.** Gdy szukasz stopy lub liczby lat, nie potrzebujesz logarytmu ani pierwiastka. Podstawiasz warianty A, B, C, D i patrzysz, który pasuje.

Zostawiaj w trakcie co najmniej **sześć cyfr po przecinku**. Klucze KNF są często policzone z czynnikami zaokrąglonymi do czterech miejsc, więc Twój wynik może różnić się od odpowiedzi o kilka groszy albo o ułamek złotego. To normalne: wybierasz odpowiedź najbliższą, a różnica między wariantami jest dużo większa.

## Stopa nominalna i efektywna

Dwie oferty 12% nie są równe, gdy jedna kapitalizuje odsetki raz w roku, a druga co miesiąc. Do porównania służy efektywna stopa roczna. Mówi ona, ile procent naprawdę przybędzie po roku.

$$r_{ef} = \left(1 + \frac{r}{m}\right)^{m} - 1$$

Dla kapitalizacji ciągłej:

$$r_{ef} = e^{r} - 1$$

| Kapitalizacja stopy nominalnej 12% | Stopa efektywna |
|---|---|
| roczna | 12,0000% |
| półroczna | 12,3600% |
| kwartalna | 12,5509% |
| miesięczna | 12,6825% |
| ciągła | 12,7497% |

Im częstsza kapitalizacja, tym wyższa stopa efektywna, ale przyrost jest coraz mniejszy. Granicą jest kapitalizacja ciągła.

W stopie efektywnej **nie ma już liczby lat**. Zawsze dotyczy jednego roku, więc wykładnikiem jest $m$, a nie $mn$.

Aby zamienić stopę z jednej kapitalizacji na równoważną z inną, przyrównaj stopy efektywne:

$$\left(1+\frac{r_1}{m_1}\right)^{m_1} = \left(1+\frac{r_2}{m_2}\right)^{m_2}$$

**Przykład 4. Od efektywnej do nominalnej.** Chcesz mieć efektywnie 8,16% przy kapitalizacji półrocznej. Jaka to stopa nominalna?

1. Czynnik roczny to 1,0816, a półroczny to jego pierwiastek: $\sqrt{1{,}0816} = 1{,}04$.
2. Stopa za półrocze wynosi 4%, więc nominalna to $2\cdot4\% =$ **8%**.

## Stopa realna i równanie Fishera

Stopa nominalna mówi, o ile procent przybyło złotych. Nie mówi, o ile więcej można za nie kupić. **Stopa realna** odpowiada na to drugie pytanie: usuwa wpływ inflacji.

Wyobraź sobie koszyk zakupów za 100 zł. Masz 100 zł, więc stać Cię na 1 koszyk. Lokujesz pieniądze na 21%, a ceny rosną o 10%. Po roku masz 121 zł, koszyk kosztuje 110 zł, więc kupisz $121/110 = 1{,}10$ koszyka. Realnie zyskujesz **10%**, a nie 11%. Dzielimy, bo odsetki też tracą na wartości, a nie tylko wpłacony kapitał.

Niech $r_n$ to stopa nominalna, $r_r$ realna, a $i$ inflacja. Równanie Fishera:

$$1+r_n = (1+r_r)(1+i)$$

Z jednego równania powstają trzy typy zadań. KNF pyta zamiennie o każdą z trzech wielkości:

| Szukane | Dane | Wzór |
|---|---|---|
| stopa realna | nominalna, inflacja | $\frac{1+r_n}{1+i}-1$ |
| stopa nominalna | realna, inflacja | $(1+r_r)(1+i)-1$ |
| inflacja | nominalna, realna | $\frac{1+r_n}{1+r_r}-1$ |

Zapamiętaj regułę: **nominalna jest iloczynem**, więc ma największy czynnik (przy dodatniej stopie realnej i inflacji). Szukasz nominalnej: mnożysz. Szukasz jednej z dwóch pozostałych: dzielisz czynnik nominalny przez ten, który znasz.

Popularne przybliżenie $r_r\approx r_n-i$ pomija iloczyn $r_r\cdot i$. Przy stopach rzędu 2-3% błąd jest niewielki, a przy kilkunastu procentach wynosi już 1-3 punkty. Dlatego w pytaniach egzaminacyjnych stopy bywają nienaturalnie wysokie: wtedy przybliżenie daje inną odpowiedź niż wzór dokładny.

**Przykład 5. Szukana stopa realna.** Nominalna 26%, inflacja 12%.

1. $1{,}26/1{,}12 = 1{,}1250$.
2. Stopa realna to **12,50%**, czyli po zaokrągleniu 13%. Odejmowanie dałoby 14%.

**Przykład 6. Szukana stopa nominalna.** Realna 9%, inflacja 18%.

1. $1{,}09\cdot1{,}18 = 1{,}2862$.
2. Stopa nominalna to **28,62%**, czyli około 29%. Dodawanie dałoby 27%.

**Przykład 7. Szukana inflacja.** Nominalna 24%, realna 9%.

1. $1{,}24/1{,}09 = 1{,}1376$.
2. Inflacja to **13,76%**, czyli około 14%. Odejmowanie dałoby 15%.

**Przykład 8. Ujemna stopa realna.** Lokata 4%, inflacja 7%: $1{,}04/1{,}07-1 =$ **−2,80%**. Złotych przybywa, ale siła nabywcza spada.

## Zadania z rozwiązaniem

**Zadanie 1.** Wpłacasz 10 000 zł na 3 lata, 8% rocznie, kapitalizacja kwartalna. Ile otrzymasz?

1. Stopa za kwartał: $0{,}08/4 = 0{,}02$.
2. Liczba kwartałów: $3 \cdot 4 = 12$.
3. $FV = 10\,000 \cdot 1{,}02^{12} =$ **12 682,42 zł**.

Dla porównania procent prosty dałby $10\,000\,(1+0{,}08\cdot 3) = 12\,400$ zł.

**Zadanie 2.** Bank A oferuje 6,10% z kapitalizacją roczną, a bank B 6,00% z miesięczną. Co wybrać?

1. Bank A: stopa efektywna to 6,10%.
2. Bank B: $(1+0{,}06/12)^{12}-1 =$ 6,168%.
3. Lepszy jest bank B.

**Zadanie 3.** Jaka stopa nominalna z kapitalizacją półroczną odpowiada 9% z kapitalizacją miesięczną?

1. Czynnik roczny: $(1+0{,}09/12)^{12} = 1{,}093807$.
2. Czynnik półroczny to jego pierwiastek: $1{,}045852$.
3. Stopa nominalna: $2\cdot 0{,}045852 =$ **9,170%**.

**Zadanie 4.** Po ilu latach kapitał podwoi się przy 7% i kapitalizacji rocznej?

1. Szukamy $n$, dla którego $1{,}07^n = 2$.
2. $n = \ln 2/\ln 1{,}07 =$ **10,24 roku**.
3. Szybkie sprawdzenie regułą 72: $72/7 \approx 10{,}3$ roku.
4. Bez logarytmu: mnożysz 1,07 kolejno i liczysz kroki. $1{,}07^{10} = 1{,}9672$, a $1{,}07^{11} = 2{,}1049$, więc wynik leży między 10 a 11.

**Zadanie 5.** Ile trzeba wpłacić dziś, żeby za 4 lata mieć 30 000 zł przy 6% rocznie i kapitalizacji półrocznej?

1. Stopa za półrocze 3%, liczba półroczy 8.
2. $1{,}03^8 = 1{,}266770$ (trzy razy podnosisz do kwadratu: 2, 4, 8).
3. $PV = 30\,000/1{,}266770 =$ **23 682,28 zł**.

**Zadanie 6.** Lokata 5 000 zł urosła przez 2 lata do 5 832 zł przy kapitalizacji rocznej. Jaka była stopa?

1. Czynnik za 2 lata: $5\,832/5\,000 = 1{,}1664$.
2. Czynnik roczny: $\sqrt{1{,}1664} = 1{,}08$.
3. Stopa: **8%**. Bez pierwiastka sprawdzasz odpowiedzi: $1{,}08\cdot1{,}08 = 1{,}1664$.

## Jak pyta o to KNF

- **Równanie Fishera** pojawia się bardzo regularnie, zwykle jednym zdaniem: podane dwie z trzech wielkości, odpowiedzi w pełnych procentach. Najpierw ustal, **której** wielkości brakuje.
- W odpowiedziach stoi zwykle wynik zwykłego odejmowania lub dodawania. Jeżeli wychodzi Ci okrągła różnica, na przykład dokładnie 15%, sprawdź, czy ktoś nie zastawił na Ciebie pułapki.
- Druga pułapka to pomylenie działania: przy pytaniu o realną albo inflację w odpowiedziach jest iloczyn, dużo wyższy od nominalnej. Wynik większy od nominalnej odrzucasz od razu.
- Kapitalizacja rzadko jest osobnym pytaniem, ale siedzi w każdym zadaniu o rencie, kredycie i lokacie. Zwrot „8% w skali roku z kwartalną kapitalizacją” oznacza zawsze 2% za kwartał.

## Typowe błędy

### Pomyłka 1: odejmowanie inflacji od stopy nominalnej

Rozumowanie: „zarabiam 32%, ceny rosną o 18%, więc realnie mam 14%”. Poprawnie: $1{,}32/1{,}18-1 = 11{,}86\%$, czyli około **12%**. Błąd bierze się z zapomnienia, że odsetki też tracą na wartości. Sygnał ostrzegawczy: stopy powyżej 10% i odpowiedzi różniące się o 1 punkt.

### Pomyłka 2: dodawanie zamiast mnożenia przy szukaniu stopy nominalnej

Realna 6%, inflacja 20%. Dodawanie daje 26%, a poprawnie jest $1{,}06\cdot1{,}20-1 =$ **27,2%**. Dokładny wynik jest zawsze **wyższy** od sumy, gdy obie stopy są dodatnie, bo dochodzi iloczyn $0{,}06\cdot0{,}20 = 0{,}012$, czyli 1,2 pp.

### Pomyłka 3: mnożenie, gdy trzeba dzielić

Nominalna 24%, inflacja 14%, pytanie o realną. Ktoś liczy $1{,}24\cdot1{,}14-1 = 41{,}36\%$. Realna stopa wyższa od nominalnej przy dodatniej inflacji jest niemożliwa. Poprawnie: $1{,}24/1{,}14-1 =$ **8,77%**.

### Pomyłka 4: podzielenie stopy bez zmiany liczby okresów

10 000 zł, 3 lata, 8%, kapitalizacja kwartalna. Zapis $1{,}02^3$ daje 10 612,08 zł, czyli tyle, ile po trzech **kwartałach**. Dzieląc stopę przez 4, mnożysz liczbę lat przez 4. Poprawnie **12 682,42 zł**.

### Pomyłka 5: zmiana liczby okresów bez podzielenia stopy

Te same dane i zapis $1{,}08^{12}$ dają 25 181,70 zł, czyli wynik po dwunastu latach. Kapitał ponad dwa razy większy po trzech latach przy 8% powinien od razu wzbudzić podejrzenie.

### Pomyłka 6: porównywanie stóp nominalnych wprost

„6,10% jest większe niż 6,00%, więc biorę pierwszą ofertę”. Jeżeli pierwsza kapitalizuje raz w roku, a druga co miesiąc, druga daje efektywnie 6,17%. Porównywać wolno tylko stopy efektywne.

### Pomyłka 7: podstawienie 8 zamiast 0,08

Wzór wymaga ułamka. Częsty wariant tego błędu to źle postawiony przecinek przy stopach ułamkowych: 0,75% za miesiąc to **0,0075**, a nie 0,075. Kontrola: 100 zł przy 0,75% ma dać 100,75 zł.

### Pomyłka 8: o jedno „=” za dużo

Przy liczeniu potęgi klawiszem `=` pierwsze naciśnięcie daje kwadrat. Naciśnięcie 12 razy przy 1,02 daje $1{,}02^{13} = 1{,}2936$ zamiast $1{,}2682$. Przy 10 000 zł to różnica 253,65 zł. Licz naciśnięcia od liczby 2: „dwa, trzy, cztery…”.

### Pomyłka 9: zaokrąglanie w trakcie

Czynnik $1{,}0075^{120}$ wynosi 2,4514. Po zaokrągleniu podstawy do 1,01 wychodzi 3,3004. Zaokrąglaj dopiero wynik, bo odpowiedzi na egzaminie bywają bardzo blisko siebie.

### Pomyłka 10: wykładnik z liczbą lat w stopie efektywnej

Stopa 12%, kapitalizacja kwartalna, lokata na 2 lata. Stopa efektywna to $1{,}03^4-1 = 12{,}55\%$. Kto wpisze $1{,}03^8-1 = 26{,}68\%$, poda zysk za całe dwa lata, a nie roczną stopę.

## Do zapamiętania

- Procent prosty: odsetki tylko od kapitału początkowego. Procent składany: odsetki także od odsetek.
- Stopa okresowa to $r/m$, liczba okresów to $m\,n$. Zmieniasz obie naraz.
- Stopa efektywna jest równa nominalnej tylko przy kapitalizacji rocznej, a przy częstszej jest wyższa.
- Najwyższą stopę efektywną przy danej nominalnej daje kapitalizacja ciągła: $e^r-1$.
- Oferty porównujesz stopą efektywną, nie nominalną.
- Fisher: $1+r_n=(1+r_r)(1+i)$. Szukasz nominalnej: mnóż. Szukasz realnej lub inflacji: dziel.
- Odejmowanie zawyża stopę realną i wyliczoną inflację, a dodawanie zaniża stopę nominalną (przy dodatnich stopach).
- Punkt bazowy to 0,01 punktu procentowego.
- Lata do podwojenia to w przybliżeniu 72 podzielone przez stopę w procentach.
- Potęga klawiszem `=`: do potęgi $n$ potrzeba $n-1$ naciśnięć.
- Zaokrąglaj dopiero wynik końcowy. Różnica kilku groszy wobec klucza jest normalna.
