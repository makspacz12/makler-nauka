---
tytul: "Dźwignia operacyjna, finansowa i struktura kapitału"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Dźwignie i struktura kapitału"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Dźwignia operacyjna, finansowa i struktura kapitału

KNF pyta o dźwignie na trzy sposoby: **policz DOL** z ilości, ceny i kosztów, **odwróć wzór** i znajdź koszty stałe, **zinterpretuj DFL**. Zadania są schematyczne, a mimo to łatwo o pomyłkę, bo wynik bliski 1 wygląda podejrzanie.

## Skąd dźwignia

Koszty stałe trzeba ponieść niezależnie od sprzedaży. Gdy sprzedaż rośnie, zysk rośnie szybciej, bo koszty stałe się nie zmieniają. Gdy spada, zysk spada szybciej. Podobnie działają stałe odsetki.

Porównaj dwie firmy. Taksówkarz z własnym autem płaci ratę co miesiąc, nawet jeżeli nie jeździ. Kierowca na prowizji płaci tylko od kursu. W dobrym miesiącu pierwszy zarabia więcej, w złym dokłada. Stały koszt jest właśnie tym ramieniem dźwigni.

Oznaczenia: $Q$ ilość, $p$ cena, $v$ jednostkowy koszt zmienny, $FC$ koszty stałe, $I$ odsetki.

$$EBIT = Q(p-v)-FC$$

$p-v$ to **jednostkowa marża na pokrycie**: tyle z każdej sztuki zostaje na koszty stałe, a potem na zysk. $Q(p-v)$ to marża na pokrycie całej sprzedaży (contribution margin).

**Przykład 1. Dźwignia na liczbach.** Dwie firmy sprzedają po 10 000 sztuk po 20 zł i mają EBIT 40 000 zł. Firma S ma koszt zmienny 8 zł i koszty stałe 80 000 zł. Firma Z ma koszt zmienny 15 zł i koszty stałe 10 000 zł. Sprzedaż rośnie o 10%.

| | firma S (dużo kosztów stałych) | firma Z (dużo kosztów zmiennych) |
|---|---|---|
| marża na pokrycie | 120 000 | 50 000 |
| EBIT przed | 40 000 | 40 000 |
| EBIT po wzroście | 52 000 | 45 000 |
| zmiana EBIT | +30% | +12,5% |

Przy spadku sprzedaży o 10% te same procenty miałyby znak minus. Dźwignia wzmacnia oba kierunki.

## Trzy stopnie dźwigni

$$DOL = \frac{\%\Delta EBIT}{\%\Delta S} = \frac{Q(p-v)}{EBIT}$$

$$DFL = \frac{\%\Delta EPS}{\%\Delta EBIT} = \frac{EBIT}{EBIT-I}$$

$$DTL = DOL\cdot DFL = \frac{\%\Delta EPS}{\%\Delta S} = \frac{Q(p-v)}{EBIT-I}$$

DOL mierzy ryzyko operacyjne, a DFL finansowe. Interpretacja: $DOL=3$ oznacza, że wzrost sprzedaży o 1% zwiększy EBIT o 3%.

Skąd się bierze drugi wzór na DOL? Gdy sprzedaż rośnie o 1%, marża na pokrycie też rośnie o 1%, a koszty stałe się nie ruszają. Cały przyrost marży trafia do EBIT. W procentach EBIT rośnie więc tyle razy mocniej, ile razy marża jest od niego większa.

| | DOL | DFL | DTL |
|---|---|---|---|
| Od czego zależy | od kosztów stałych działalności | od odsetek | od obu |
| Łączy zmianę | sprzedaży z EBIT | EBIT z zyskiem netto | sprzedaży z zyskiem netto |
| Wartość bez dźwigni | 1 | 1 | 1 |
| Licznik | marża na pokrycie | EBIT | marża na pokrycie |
| Mianownik | EBIT | EBIT − odsetki | EBIT − odsetki |

**Przykład 2. Typowe zadanie na DOL.** Sprzedaż 80 000 sztuk po 25 zł, koszt zmienny 13 zł, koszty stałe 60 000 zł.

1. Marża na sztuce: $25-13=12$ zł.
2. Marża na pokrycie: $80\,000\cdot12=960\,000$ zł.
3. EBIT: $960\,000-60\,000=900\,000$ zł.
4. $DOL=960\,000/900\,000=$ **1,067**.

Wynik niewiele wyższy od 1 jest normalny. Oznacza, że koszty stałe są małe wobec marży. W pytaniach KNF tak jest najczęściej, a odpowiedzi różnią się na drugim miejscu po przecinku.

**Przykład 3. Koszty stałe z DOL.** Firma sprzedaje 4 000 maszyn po 90 000 zł, jednostkowy koszt zmienny 60 000 zł, $DOL=1{,}25$. Ile wynoszą koszty stałe?

1. Marża na pokrycie: $4\,000\cdot30\,000=120$ mln zł.
2. EBIT: $120/1{,}25=96$ mln zł.
3. Koszty stałe: $120-96=$ **24 mln zł**.

Skrót: $FC=\text{marża}\cdot(1-1/DOL)$.

**Przykład 4. Zdanie o DFL.** $DFL=1{,}45$. Które zdania są prawdziwe?

- EBIT wzrośnie o 10%, zysk netto wzrośnie o 14,5%: **prawda**.
- EBIT spadnie o 10%, zysk netto wzrośnie o 14,5%: **fałsz**. Spadnie o 14,5%.
- EBIT wzrośnie o 14,5%, zysk netto też o 14,5%: **fałsz**. Wzrośnie o $14{,}5\cdot1{,}45=21{,}03\%$.
- EBIT wzrośnie o 10%, zysk netto się nie zmieni: **fałsz**.

Zysk netto i EPS zmieniają się o ten sam procent, jeżeli liczba akcji i stopa podatku są stałe. Dlatego raz spotkasz definicję z EPS, a raz z zyskiem netto. Podatek skraca się w DFL, bo obniża zysk przed i po zmianie w tej samej proporcji.

Akcje uprzywilejowane ze stałą dywidendą $D_P$ też tworzą dźwignię. Dywidendę wypłaca się z zysku po podatku, więc w mianowniku trzeba ją przeliczyć na kwotę przed podatkiem:

$$DFL = \frac{EBIT}{EBIT-I-\frac{D_P}{1-T}}$$

**Co podnosi, a co obniża stopień dźwigni.** Skoro znasz wzory, kierunek zmiany da się ustalić bez liczenia:

| Zdarzenie (reszta bez zmian) | DOL | DFL |
|---|---|---|
| wzrost kosztów stałych | rośnie | rośnie, bo EBIT maleje |
| wzrost ceny | maleje | maleje |
| wzrost kosztu zmiennego | rośnie | rośnie |
| wzrost sprzedaży ponad próg | maleje | maleje |
| nowy kredyt | bez zmian | rośnie |
| zamiana pensji stałych na prowizje | maleje | zależy od EBIT |

**Przykład 5. Rachunek wyników przed i po.** Marża na pokrycie 500, koszty stałe 300, odsetki 80, podatek 19% (tys. zł). Sprzedaż spada o 8%.

| | przed | po | zmiana |
|---|---|---|---|
| marża na pokrycie | 500 | 460 | −8% |
| EBIT | 200 | 160 | −20% |
| zysk brutto po odsetkach | 120 | 80 | −33,33% |
| zysk netto | 97,2 | 64,8 | −33,33% |

Kontrola: $DOL=500/200=2{,}5$, $DFL=200/120=1{,}67$, $DTL=500/120=4{,}17$. Iloczyn $8\%\cdot500/120=33{,}33\%$. Rozpisanie rachunku wyników jest dłuższe, ale pokazuje, że wzory niczego nie ukrywają. Gdy nie pamiętasz wzoru, policz EBIT dla sprzedaży wyższej o 1% i porównaj.

## Próg rentowności

$$Q_{BEP} = \frac{FC}{p-v}$$

To taka ilość, przy której marża na pokrycie dokładnie pokrywa koszty stałe, a EBIT wynosi zero. Wartościowo próg to $p\cdot Q_{BEP}$.

Blisko progu DOL jest bardzo wysoki, a im dalej od progu, tym niższy. DOL nie jest więc cechą firmy na stałe, tylko zależy od poziomu sprzedaży.

**Przykład 6. DOL przy różnej sprzedaży.** $p-v=5$ zł, $FC=100\,000$ zł, próg 20 000 sztuk.

| Sprzedaż (szt.) | marża | EBIT | DOL |
|---|---|---|---|
| 22 000 | 110 000 | 10 000 | 11,00 |
| 30 000 | 150 000 | 50 000 | 3,00 |
| 60 000 | 300 000 | 200 000 | 1,50 |
| 200 000 | 1 000 000 | 900 000 | 1,11 |

DOL można też policzyć z samego progu: $DOL=\frac{Q}{Q-Q_{BEP}}$. Dla 30 000 sztuk: $30/(30-20)=3$. Poniżej progu EBIT jest ujemny i DOL traci zwykłą interpretację.

## Dodatnia i ujemna dźwignia finansowa

Dług podnosi ROE tylko wtedy, gdy aktywa zarabiają więcej, niż kosztuje dług. Niech $r_A=EBIT/A$, a $r_D$ to stopa odsetek:

$$ROE = \Bigl[r_A+(r_A-r_D)\,\frac{D}{E}\Bigr](1-T)$$

- $r_A>r_D$: efekt dodatni, dług zwiększa ROE.
- $r_A<r_D$: efekt ujemny.
- $r_A=r_D$: struktura finansowania nie zmienia ROE. To punkt obojętności.

**Przykład 7. Ten sam dług pomaga i szkodzi.** Aktywa 1 000, $D=E=500$, odsetki 8%, podatek 19%.

| | dobry rok | słaby rok |
|---|---|---|
| EBIT | 140 (14% aktywów) | 50 (5% aktywów) |
| odsetki | 40 | 40 |
| zysk netto | 81,0 | 8,1 |
| ROE z długiem | 16,20% | 1,62% |
| ROE bez długu | 11,34% | 4,05% |

W dobrym roku dług dodał prawie 5 punktów procentowych, w słabym zabrał ponad 2.

## Teorie struktury kapitału

- **Modigliani i Miller bez podatków (1958)**: wartość firmy nie zależy od struktury kapitału. Koszt kapitału własnego rośnie wraz z długiem:

$$k_E = k_0+(k_0-k_D)\frac{D}{E}$$

- **MM z podatkiem (1963)**: odsetki zmniejszają podatek, więc dług zwiększa wartość:

$$V_L = V_U+T\cdot D$$

- **Teoria substytucji (trade-off)**: optimum tam, gdzie korzyść podatkowa równoważy koszty możliwej upadłości.
- **Teoria hierarchii (pecking order)**: firma finansuje się najpierw zyskami zatrzymanymi, potem długiem, a na końcu emisją akcji.
- **Teoria sygnalizacji**: emisja akcji bywa odczytana jako znak, że są one zbyt drogie.

Intuicja pierwszego twierdzenia MM: wartość pizzy nie zależy od liczby kawałków. Struktura kapitału tylko dzieli te same przepływy między właścicieli i wierzycieli. Podatek zmienia obraz, bo część pizzy zabiera państwo, a odsetki tę część zmniejszają.

**Przykład 8. MM.** Firma bez długu jest warta 80 mln zł, podatek 19%. Po zaciągnięciu trwałego długu 30 mln zł:

- bez podatków wartość pozostaje **80 mln zł**,
- z podatkiem rośnie do $80+0{,}19\cdot30=$ **85,70 mln zł**, z czego kapitał własny to $85{,}7-30=55{,}70$ mln zł.

**Przykład 9. Koszt kapitału własnego według MM bez podatków.** $k_0=11\%$, $k_D=7\%$, $D/E=0{,}5$. $k_E=11+4\cdot0{,}5=$ **13%**. Średni koszt się nie zmienia: $\frac{2}{3}\cdot13+\frac{1}{3}\cdot7=11\%$. Tani dług drożeje w ukryty sposób, bo podnosi wymagania akcjonariuszy.

## Beta a dług

Wzór Hamady pozwala oddzielić ryzyko działalności od ryzyka długu:

$$\beta_L = \beta_U\Bigl[1+(1-T)\frac{D}{E}\Bigr]$$

$\beta_U$ to beta firmy bez długu, czyli samo ryzyko branży. Wzór jest potrzebny, gdy betę spółki niegiełdowej szacuje się na podstawie podobnych spółek z innym zadłużeniem: najpierw oczyszcza się ich betę z długu, a potem dodaje własny.

## Jak pyta o to KNF

- **DOL z danych**: historia o spadku lub wzroście popytu to dekoracja. Liczą się cztery liczby: ilość, cena, koszt zmienny, koszty stałe. „Spadła **do** poziomu” oznacza, że podana ilość jest aktualna i niczego nie trzeba odejmować.
- **Koszty stałe z DOL**: ten sam wzór czytany od tyłu. Odpowiedzi bywają zaokrąglone, wybierz najbliższą.
- **Znaczenie DFL**: cztery zdania, prawdziwe jest to z tym samym kierunkiem i z większą zmianą **zysku netto**. Odpowiedź „żadna z powyższych” zwykle jest przynętą.

## Zadania z rozwiązaniem

Firma sprzedaje 10 000 sztuk po 50 zł, koszt zmienny 30 zł, koszty stałe 120 000 zł, odsetki 30 000 zł.

**Zadanie 1.** Policz dźwignie.

1. Marża na pokrycie: $10\,000\cdot20=200\,000$ zł. $EBIT=80\,000$ zł.
2. $DOL=200/80=$ **2,5**.
3. $DFL=80/50=$ **1,6**.
4. $DTL=2{,}5\cdot1{,}6=$ **4,0**.

**Zadanie 2.** Sprzedaż rośnie o 5%. O ile wzrośnie EPS?

$4{,}0\cdot5\%=$ **20%**.

**Zadanie 3.** Próg rentowności?

$120\,000/20=$ **6 000 sztuk**.

**Zadanie 4.** Beta spółki z długiem wynosi 1,4, $D/E=0{,}5$, podatek 19%. Spółka zwiększa $D/E$ do 1. Nowa beta?

1. Bez długu: $1{,}4/(1+0{,}81\cdot0{,}5)=0{,}9964$.
2. Nowa: $0{,}9964\cdot1{,}81=$ **1,80**.

**Zadanie 5.** O ile może spaść sprzedaż firmy z zadania 1, zanim EBIT spadnie do zera?

1. EBIT musi spaść o 100%, więc sprzedaż o $100/2{,}5=$ **40%**.
2. Kontrola progiem: z 10 000 do 6 000 sztuk to właśnie −40%.

## Typowe błędy

### Pomyłka 1: przychody zamiast marży w liczniku DOL

W przykładzie 2 przychody to 2 000 000 zł, więc zdający otrzymuje $2\,000/900=2{,}22$ zamiast 1,067. Takie liczby bywają wśród odpowiedzi jako wariant wyraźnie wyższy. Koszty zmienne trzeba odjąć, zanim cokolwiek podzielisz.

### Pomyłka 2: odwrócony ułamek

$900/960=0{,}938$. Dla firmy z zyskiem operacyjnym i kosztami stałymi DOL jest **zawsze większy od 1**, tak samo DFL przy dodatnim zysku i odsetkach. Wynik poniżej 1 oznacza zamianę miejsc.

### Pomyłka 3: koszty stałe podzielone przez marżę

$60/960=0{,}0625$, czyli udział kosztów stałych. Żeby dojść do DOL, trzeba policzyć $1/(1-0{,}0625)$. To dobra metoda kontroli, ale nie ostateczny wynik.

### Pomyłka 4: nieprawidłowe koszty stałe z odwróconego wzoru

W przykładzie 3 zdający liczy $120\cdot0{,}25=30$ mln zł, traktując 0,25 jako udział kosztów stałych w marży. W rzeczywistości 0,25 to relacja kosztów stałych do **EBIT**: $24/96$. Przejdź przez EBIT, a pomyłka nie wystąpi.

### Pomyłka 5: spadek zysku operacyjnego podnosi zysk netto

Zdanie „EBIT spadnie o 10%, zysk netto wzrośnie” pojawia się prawie w każdym takim pytaniu. Dźwignia **nie zmienia kierunku**, tylko siłę. Oba znaki muszą być takie same.

### Pomyłka 6: zamiana, co zmienia się mocniej

$DFL=1{,}45$ i zdanie „zysk netto wzrośnie o 10%, gdy EBIT wzrośnie o 14,5%”. To odwrócona zależność. Mocniej zmienia się wielkość położona **niżej** w rachunku wyników: zysk netto wobec EBIT, EBIT wobec sprzedaży.

### Pomyłka 7: dodawanie stopni dźwigni

$2{,}5+1{,}6=4{,}1$ przypadkiem jest blisko poprawnych 4,0. Przy $DOL=3$ i $DFL=2$ suma to 5, a prawidłowy iloczyn 6. Efekty nakładają się na siebie kolejno, więc się mnożą.

### Pomyłka 8: dług zawsze zwiększa ROE

W słabym roku z przykładu 7 dług obniżył ROE z 4,05% do 1,62%. Warunkiem jest rentowność operacyjna aktywów wyższa od oprocentowania długu. Porównuj wielkości przed podatkiem: $EBIT/A$ z oprocentowaniem, a nie ROE z oprocentowaniem.

### Pomyłka 9: pominięty podatek we wzorze Hamady

W zadaniu 4 bez $(1-T)$ wychodzi $\frac{1{,}4}{1{,}5}\cdot2=1{,}87$ zamiast 1,80. Różnica wydaje się mała, ale odpowiedzi w teście potrafią leżeć równie blisko.

## Do zapamiętania

- Marża na pokrycie = $Q(p-v)$, EBIT = marża − koszty stałe.
- DOL = marża na pokrycie / EBIT.
- DFL = EBIT / (EBIT − odsetki).
- DTL = DOL × DFL, nie suma.
- DOL wynika z kosztów stałych, DFL z odsetek.
- Bez kosztów stałych DOL = 1, bez długu DFL = 1.
- Dźwignia wzmacnia zmianę w tę samą stronę: wzrost i spadek.
- $FC=\text{marża}\cdot(1-1/DOL)$.
- Próg rentowności = $FC/(p-v)$. Blisko progu DOL jest bardzo wysoki.
- Dług pomaga, gdy rentowność aktywów przewyższa jego koszt.
- MM bez podatków: struktura bez znaczenia. Z podatkiem: $V_L=V_U+TD$.
- Pecking order: zyski zatrzymane, dług, dopiero potem akcje.
- $\beta_L=\beta_U[1+(1-T)D/E]$.
