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

## Wybór metody

| Grupa | Pytanie, na które odpowiada | Kiedy |
|---|---|---|
| Majątkowe | ile wart jest majątek? | holdingi, spółki nieruchomościowe, likwidacja |
| Dochodowe | ile firma zarobi? | stabilne, przewidywalne spółki |
| Porównawcze | ile rynek płaci za podobne? | gdy są porównywalne spółki |
| Mieszane | łączą majątek i dochód | firmy z istotnym majątkiem i reputacją |
| Opcji rzeczywistych | ile warta jest elastyczność? | surowce, nowe technologie, badania |

**Raport analityczny** zawiera zwykle: rekomendację i cenę docelową, opis spółki i branży, prognozy z założeniami, wycenę co najmniej jedną metodą, analizę wrażliwości, czynniki ryzyka oraz ujawnienie konfliktów interesów.

**W zarządzaniu portfelem** wycena pomaga wybrać papiery niedowartościowane, ustalić ich wagi i moment sprzedaży. **Wartość godziwa** to cena między niezależnymi, dobrze poinformowanymi stronami. **Wartość wewnętrzna** wynika z analizy, a cena rynkowa z obrotu.

## Metody majątkowe

- **Wartości księgowej**: aktywa minus zobowiązania, według ksiąg.
- **Skorygowanej wartości księgowej (aktywów netto)**: pozycje przelicza się na wartości rynkowe, dodaje składniki nieujęte w księgach i odejmuje ukryte zobowiązania.
- **Odtworzeniowa**: ile kosztowałoby zbudowanie takiej samej firmy, po uwzględnieniu zużycia.
- **Likwidacyjna**: ile zostałoby po wyprzedaży majątku, spłacie długów i pokryciu kosztów likwidacji. Zwykle to dolna granica wartości.

Wada wszystkich: pomijają przyszłe zyski, markę i zespół.

## Metody mieszane

Wspólne oznaczenia: $A$ skorygowana wartość aktywów netto, $B$ zysk netto, $i$ stopa wolna od ryzyka lub normalna rentowność, $a_n$ czynnik wartości bieżącej renty na $n$ lat. Nadwyżka zysku ponad normalną, $B-iA$, to źródło reputacji firmy (goodwill).

**Klasyczna** (wariant z krotnością zysku):

$$V = A+n\cdot B$$

albo z krotnością sprzedaży: $V=A+z\cdot S$.

**Uproszczona metoda UEC** (skróconego dochodu z goodwill): normalny zysk liczy się od majątku.

$$V = A+a_n\,(B-iA)$$

**Metoda UEC**: normalny zysk liczy się od wartości całej firmy $V$, więc wzór trzeba rozwiązać:

$$V = A+a_n\,(B-iV)\quad\Rightarrow\quad V = \frac{A+a_n B}{1+i\,a_n}$$

**Pośrednia** (praktyków, niemiecka): średnia z majątku i dochodu.

$$V = \frac{1}{2}\left(A+\frac{B}{i}\right)$$

**Bezpośrednia** (anglosaska): nadwyżka zysku kapitalizowana bez końca wyższą stopą $t_m$.

$$V = A+\frac{B-iA}{t_m}$$

**Nabycia rocznych zysków**: nabywca płaci za majątek i za kilka lat nadwyżek.

$$V = A+m\,(B-iA)$$

## Ekonomiczna wartość dodana (EVA)

Zysk księgowy nie uwzględnia kosztu kapitału własnego. EVA tak:

$$EVA = NOPAT-WACC\cdot IC = (ROIC-WACC)\cdot IC$$

$IC$ to kapitał zainwestowany. $EVA>0$ oznacza tworzenie wartości. Suma zdyskontowanych przyszłych EVA to **rynkowa wartość dodana (MVA)**:

$$V = IC+\sum_{t=1}^{\infty}\frac{EVA_t}{(1+WACC)^t}$$

**Nazwy do zapamiętania.** Różnica $ROIC-WACC$ to **economic spread**. MVA po rozwiązaniu dla spółki giełdowej to różnica między rynkową wartością kapitału a kapitałem zainwestowanym przez inwestorów. Dodatnia MVA oznacza, że rynek oczekuje dodatnich EVA w przyszłości.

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

**Wycena nigdy nie jest w pełni obiektywna.** Każda metoda wymaga założeń: prognoz, stopy dyskontowej albo doboru spółek porównywalnych. Dlatego wynik podaje się zwykle jako **przedział**, a kilka metod stosuje się równolegle.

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

## Zadania z rozwiązaniem

Dane: $A=10$ mln zł, $B=1{,}5$ mln zł, $i=8\%$, $n=5$ lat.

**Zadanie 1. Uproszczona UEC.** $a_5=3{,}9927$. $V=10+3{,}9927\cdot(1{,}5-0{,}8)=$ **12,79 mln zł**.

**Zadanie 2. UEC.** $V=\frac{10+3{,}9927\cdot1{,}5}{1+0{,}08\cdot3{,}9927}=$ **12,12 mln zł**.

**Zadanie 3. Pośrednia.** $V=\frac12(10+1{,}5/0{,}08)=$ **14,38 mln zł**.

**Zadanie 4. EVA.** EBIT 50 mln zł, podatek 19%, kapitał zainwestowany 300 mln zł, WACC 11%.

1. $NOPAT=40{,}5$ mln zł, koszt kapitału 33 mln zł.
2. $EVA=$ **7,5 mln zł**. $ROIC=13{,}5\%>11\%$.

## Typowe błędy

- Użycie zysku netto zamiast NOPAT w EVA.
- Mylenie UEC z wersją uproszczoną. Różni je podstawa normalnego zysku: $V$ lub $A$.
- Traktowanie wartości księgowej jako rynkowej.
- Uznanie opcji porzucenia za call.

## Do zapamiętania

- Wartość likwidacyjna to zwykle dolna granica.
- Metoda pośrednia to średnia wartości majątkowej i dochodowej.
- $EVA=(ROIC-WACC)\cdot IC$.
- Elastyczność ma wartość, która rośnie z niepewnością.
