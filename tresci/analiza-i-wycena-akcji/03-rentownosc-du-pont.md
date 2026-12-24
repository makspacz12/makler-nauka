---
tytul: "Rentowność, model Du Ponta i wskaźniki rynkowe"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Analiza wskaźnikowa"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Rentowność, model Du Ponta i wskaźniki rynkowe

Z tej lekcji pochodzą dwa typy zadań, które KNF powtarza w prawie każdym arkuszu: **kapitał obcy z ROE i ROC** oraz **koszt długu z ROE i ROC**. Oba rozwiązuje jedna myśl: każdy procent to pieniądze zarobione przez jakiś kapitał, a pieniądze można dodawać i odejmować.

## Wskaźniki rentowności

$$ROA = \frac{\text{zysk netto}}{\text{aktywa}}\qquad ROE = \frac{\text{zysk netto}}{\text{kapitał własny}}$$

$$ROC = \frac{EBIT\,(1-T)}{\text{kapitał całkowity (dług + własny)}}$$

- **ROE** odpowiada właścicielowi: ile zarobiła każda złotówka włożona do spółki lub w niej zostawiona.
- **ROA** odpowiada zarządowi: ile zarobił cały majątek, bez względu na to, czyje pieniądze go sfinansowały.
- **ROC** mierzy zwrot z kapitału, który wymaga wynagrodzenia, czyli z kapitału własnego i długu.

Spotyka się różne definicje ROC i ROA, na przykład z odsetkami dodanymi do zysku netto. Sprawdź definicję w pytaniu.

Obie postacie licznika ROC są równoważne, bo zysk operacyjny po opodatkowaniu dzieli się między wierzycieli i właścicieli:

$$EBIT\,(1-T) = \text{zysk netto}+\text{odsetki}\cdot(1-T)$$

**Przykład 1. Ten sam wynik na dwa sposoby.** EBIT 200, odsetki 50, podatek 19%.

1. Z góry: $200\cdot0{,}81=162{,}0$.
2. Z dołu: zysk netto $(200-50)\cdot0{,}81=121{,}5$, odsetki po podatku $50\cdot0{,}81=40{,}5$. Razem $162{,}0$.

Dlaczego odsetki mnoży się przez $(1-T)$? Bo zmniejszają podstawę opodatkowania. Każda złotówka odsetek obniża podatek o 19 groszy, więc naprawdę kosztuje spółkę 81 groszy.

Wskaźniki obrotowości:

$$\text{obrót aktywów} = \frac{\text{przychody}}{\text{aktywa}}$$

Analogicznie: obrót aktywów trwałych netto i obrót kapitału własnego, z odpowiednią pozycją w mianowniku.

## Kapitał obcy z zysku, ROE i ROC

Pytanie podaje zysk netto, ROC i ROE, a prosi o wartość księgową kapitału obcego. Klucz KNF liczy tu ROC jako **zysk netto przez cały kapitał**. Nie ma innego wyjścia, bo brakuje EBIT i podatku.

1. Cały kapitał: $D+E=\text{zysk netto}/ROC$.
2. Kapitał własny: $E=\text{zysk netto}/ROE$.
3. Kapitał obcy to różnica.

$$D = \text{zysk netto}\cdot\left(\frac{1}{ROC}-\frac{1}{ROE}\right)$$

**Przykład 2.** Zysk netto 8 400 zł, ROC 7%, ROE 12%.

1. Cały kapitał: $8\,400/0{,}07=120\,000$ zł.
2. Kapitał własny: $8\,400/0{,}12=70\,000$ zł.
3. Kapitał obcy: $120\,000-70\,000=$ **50 000 zł**.

Kontrola: ten sam zysk dzieli się raz przez cały kapitał, a raz tylko przez własny. Każdy dodatni dług oznacza więc ROE wyższe od ROC. Gdyby były równe, dług wynosiłby zero.

## Koszt długu z ROE i ROC

Drugi typ podaje ROE, ROC, wartości $D$ i $E$ oraz stopę podatku. Zysku netto nie ma, ale da się go policzyć. Tutaj ROC obejmuje już zysk netto **i odsetki po podatku**.

1. Zysk netto, czyli część właścicieli: $ROE\cdot E$.
2. Zarobek całego kapitału: $ROC\cdot(D+E)$.
3. Różnica to odsetki po podatku, czyli część wierzycieli.
4. Podziel przez $(1-T)$, aby odzyskać odsetki przed podatkiem, i przez $D$, aby otrzymać stopę.

$$k_D = \frac{ROC\,(D+E)-ROE\cdot E}{D\,(1-T)}$$

**Przykład 3.** ROE 16%, ROC 12%, $D=80\,000$ zł, $E=120\,000$ zł, podatek 20%.

1. Zysk netto: $0{,}16\cdot120\,000=19\,200$ zł.
2. Zarobek całego kapitału: $0{,}12\cdot200\,000=24\,000$ zł.
3. Odsetki po podatku: $4\,800$ zł.
4. Odsetki przed podatkiem: $4\,800/0{,}8=6\,000$ zł.
5. Koszt długu: $6\,000/80\,000=$ **7,5%**.

| Typ | Dane | Jak rozumieć ROC | Szukane |
|---|---|---|---|
| pierwszy | zysk netto, ROE, ROC | zysk netto / $(D+E)$ | $D$ |
| drugi | ROE, ROC, $D$, $E$, $T$ | (zysk netto + odsetki po podatku) / $(D+E)$ | koszt długu |

Tak, ROC znaczy w tych dwóch typach co innego. To niekonsekwencja pytań, a nie teorii. Rozpoznasz typ po tym, czy podano stopę podatku.

W jednym arkuszu (październik 2023) klucz wskazał koszt **po podatku**, choć w pozostałych zadaniach tego typu jest to koszt przed podatkiem. Licz domyślnie **przed podatkiem**. Jeżeli takiego wyniku nie ma wśród odpowiedzi, sprawdź wariant po podatku.

## Model Du Ponta

Pokazuje, skąd bierze się ROE. Wersja trzyczynnikowa:

$$ROE = \frac{\text{zysk netto}}{\text{przychody}}\cdot\frac{\text{przychody}}{\text{aktywa}}\cdot\frac{\text{aktywa}}{\text{kapitał własny}}$$

Czyli marża netto × obrót aktywów × mnożnik kapitałowy. Przychody i aktywa skracają się, więc wzór jest prawdziwy zawsze. Jego wartość polega na tym, że każdy czynnik mówi o czymś innym: cenie i kosztach, sprawności, zadłużeniu. Dwa pierwsze czynniki dają ROA:

$$ROE = ROA\cdot\frac{A}{E} = \frac{ROA}{1-D/A}$$

**Przykład 4. To samo ROE, trzy różne firmy.**

| Firma | Marża netto | Obrót | Mnożnik | ROE |
|---|---|---|---|---|
| jubiler | 12% | 0,8 | 1,5 | 14,4% |
| dyskont | 2% | 3,6 | 2 | 14,4% |
| deweloper z długiem | 6% | 0,4 | 6 | 14,4% |

Jubiler zarabia na marży, dyskont na obrocie, a deweloper na zadłużeniu. Trzeci jest najbardziej ryzykowny, choć samo ROE tego nie pokazuje.

Wersja pięcioczynnikowa rozkłada marżę netto na podatki, odsetki i marżę operacyjną:

$$ROE = \frac{ZN}{EBT}\cdot\frac{EBT}{EBIT}\cdot\frac{EBIT}{P}\cdot\frac{P}{A}\cdot\frac{A}{E}$$

Pierwszy czynnik to **obciążenie podatkowe** (im bliższy 1, tym niższy podatek), drugi **obciążenie odsetkami**. Dług działa tu podwójnie: podnosi mnożnik kapitałowy, ale obniża drugi czynnik.

Wysokie ROE dzięki marży lub obrotowi to dobra wiadomość. Wysokie ROE tylko dzięki długowi oznacza wysokie ryzyko.

## Tempo wzrostu

Firma, która nie emituje akcji i utrzymuje strukturę kapitału, może rosnąć w tempie:

$$g = ROE\cdot b = ROE\cdot(1-\text{stopa wypłaty dywidendy})$$

$b$ to stopa zatrzymania zysku. Rozumowanie: ze 100 zł kapitału przy ROE 15% powstaje 15 zł zysku. Jeżeli w spółce zostanie 9 zł, kapitał wyniesie 109 zł i w następnym roku zysk też będzie o 9% wyższy. Ten wzór jest potrzebny w modelu Gordona.

## Wskaźniki rynkowe

| Wskaźnik | Wzór |
|---|---|
| EPS (zysk na akcję) | zysk netto / liczba akcji |
| C/Z (P/E) | cena / EPS |
| C/WK (P/BV) | cena / wartość księgowa na akcję |
| Stopa dywidendy | dywidenda na akcję / cena |
| Stopa wypłaty | dywidenda / zysk netto |
| Kapitalizacja | cena × liczba akcji |
| EV | kapitalizacja + dług netto + udziały mniejszości |

$$\frac{C}{WK} = \frac{C}{Z}\cdot ROE$$

C/Z równe 12 można czytać tak: przy stałym zysku cena zwróci się po 12 latach. Odwrotność, 1/12, to rentowność zysku 8,3%.

**Przykład 5. Komplet wskaźników.** Zysk netto 30 mln zł, 15 mln akcji, kurs 24 zł, kapitał własny 200 mln zł, dywidenda 0,80 zł na akcję.

1. $EPS=30/15=2$ zł, $C/Z=24/2=$ **12**.
2. Wartość księgowa na akcję: $200/15=13{,}33$ zł, $C/WK=1{,}80$.
3. Stopa dywidendy: $0{,}80/24=3{,}33\%$. Stopa wypłaty: $0{,}80/2=40\%$.
4. Kontrola: $ROE=30/200=15\%$, a $12\cdot0{,}15=1{,}8$.

## Banki i zakłady ubezpieczeń

Klasyczne wskaźniki płynności i zadłużenia nie pasują do banków, bo dług (depozyty) jest ich surowcem.

**Bank:**

$$\text{marża odsetkowa netto (NIM)} = \frac{\text{wynik odsetkowy}}{\text{średnie aktywa odsetkowe}}$$

$$C/I = \frac{\text{koszty działania}}{\text{dochody z działalności}}$$

- **NPL**: udział kredytów niepracujących w portfelu.
- **Koszt ryzyka**: odpisy do średniego portfela kredytów.
- **Kredyty do depozytów (LDR)**.
- **Łączny współczynnik kapitałowy (wypłacalności)**:

$$TCR = \frac{\text{fundusze własne}}{\text{łączna ekspozycja na ryzyko}}$$

Minimum z rozporządzenia CRR to 8%, w tym kapitał Tier I 6% i kapitał podstawowy CET1 4,5%. Dochodzą do tego bufory. Dla C/I niższa wartość jest lepsza, bo mówi, ile kosztuje zarobienie złotówki.

**Zakład ubezpieczeń:**

$$\text{wskaźnik szkodowości} = \frac{\text{odszkodowania i świadczenia}}{\text{składka zarobiona}}$$

$$\text{wskaźnik mieszany (combined ratio)} = \text{szkodowość}+\text{wskaźnik kosztów}$$

Poniżej 100% oznacza zysk z samej działalności ubezpieczeniowej. Powyżej 100% ubezpieczyciel może nadal mieć zysk netto, jeżeli dobrze zainwestował zebrane składki.

**Przykład 6.** Składka zarobiona 500 mln zł, odszkodowania 340 mln zł, koszty 130 mln zł. Szkodowość 68%, koszty 26%, wskaźnik mieszany **94%**. Na samych ubezpieczeniach zostaje 6% składki, czyli 30 mln zł.

**Margines wypłacalności** i **kapitał gwarancyjny** to pojęcia z dawnego systemu, nadal obecne w zakresie egzaminu. Margines wypłacalności oznaczał minimalną wielkość środków własnych, a kapitał gwarancyjny jego część (jedną trzecią), nie niższą niż ustalone minimum. W systemie Wypłacalność II ich rolę pełnią kapitałowy wymóg wypłacalności (**SCR**) i minimalny wymóg kapitałowy (**MCR**). SCR odpowiada wartości zagrożonej na poziomie ufności **99,5% w okresie roku** (art. 249 ust. 5 ustawy o działalności ubezpieczeniowej i reasekuracyjnej, [t.j. Dz.U. 2025 poz. 1526](https://api.sejm.gov.pl/eli/acts/DU/2025/1526/text/U/D20251526Lj.pdf)). MCR mieści się między **25% a 45% SCR** (art. 273 ust. 1 tej ustawy).

## Ograniczenia analizy wskaźnikowej

- dane historyczne i na jeden dzień,
- różne zasady rachunkowości i definicje,
- zniekształcenia przez sezonowość, inflację i zdarzenia jednorazowe,
- brak norm uniwersalnych: porównuj w branży i w czasie,
- pojedynczy wskaźnik nic nie mówi bez pozostałych.

> **Uwaga na ROC w pytaniach KNF.** Rentowność kapitału zainwestowanego liczy się poprawnie jako NOPAT przez sumę kapitału własnego i długu oprocentowanego. W części testów klucz przyjmuje jednak **zysk netto** podzielony przez tę sumę. Przeczytaj, jakie dane podano. Jeżeli nie ma zysku operacyjnego ani stopy podatku, użyj zysku netto.

## Jak pyta o to KNF

- **Zysk netto, ROC i ROE** w treści, pytanie o kapitał obcy: dwa dzielenia i odejmowanie. Zmieniają się tylko liczby.
- **ROE, ROC, D, E i podatek** w treści, pytanie o koszt kapitału obcego: część właścicieli, całość, różnica, podatek, dług.
- Dopisek „w zaokrągleniu” oznacza, że wybierasz odpowiedź **najbliższą**. Klucz bywa zaokrąglony niestarannie, na przykład 4,84% jako 4,9%.
- „Wartość księgowa” to sygnał, że nie przelicza się niczego na wartości rynkowe.

## Zadania z rozwiązaniem

**Zadanie 1.** Przychody 2 000, zysk netto 120, aktywa 1 600, kapitał własny 800. Rozłóż ROE.

1. Marża: 6%. Obrót: 1,25. Mnożnik: 2.
2. $ROA=6\%\cdot1{,}25=7{,}5\%$.
3. $ROE=7{,}5\%\cdot2=$ **15%**.

**Zadanie 2.** ROA wynosi 8%, a dług stanowi 60% aktywów. ROE?

$8\%/(1-0{,}6)=$ **20%**.

**Zadanie 3.** ROE 15%, spółka wypłaca 40% zysku. Tempo wzrostu?

$15\%\cdot0{,}6=$ **9%**.

**Zadanie 4.** C/Z wynosi 12, ROE 15%. C/WK?

$12\cdot0{,}15=$ **1,8**.

**Zadanie 5.** Bank: fundusze własne 9 mld zł, łączna ekspozycja na ryzyko 60 mld zł. Współczynnik?

**15%**, powyżej minimum 8%.

**Zadanie 6. Koszt długu, inne liczby.** ROE 22%, ROC 13%, $D=90\,000$ zł, $E=60\,000$ zł, podatek 19%.

1. Zysk netto: $0{,}22\cdot60\,000=13\,200$ zł.
2. Całość: $0{,}13\cdot150\,000=19\,500$ zł.
3. Koszt długu: $\frac{19\,500-13\,200}{0{,}81\cdot90\,000}=$ **8,64%**.

## Typowe błędy

### Pomyłka 1: podany kapitał własny zamiast obcego

W przykładzie 2 zdający liczy $8\,400/0{,}12=70\,000$ zł i zaznacza taką odpowiedź. To dopiero krok drugi. Podobnie 120 000 zł to cały kapitał. W treści podkreśl słowo **obcego** i sprawdź, czy wykonano odejmowanie.

### Pomyłka 2: odejmowanie stóp zamiast kapitałów

$ROE-ROC=5\%$, a $8\,400/0{,}05=168\,000$ zł. Wynik jest bez sensu, bo oba procenty mają inne podstawy. Różnicy odwrotności nie zastąpi odwrotność różnicy. Najpierw zamień każdy procent na złote.

### Pomyłka 3: brak podzielenia przez $(1-T)$

W przykładzie 3 wychodzi $4\,800/80\,000=6{,}0\%$ zamiast 7,5%. Różnica między zarobkiem całości a zyskiem netto to odsetki **po podatku**. Koszt długu podaje się przed podatkiem. Podana w treści stopa podatku jest znakiem, że trzeba jej użyć.

### Pomyłka 4: mnożenie przez $(1-T)$ zamiast dzielenia

$4\,800\cdot0{,}8/80\,000=4{,}8\%$. Kierunek sprawdzisz sensem: odsetki przed podatkiem są **wyższe** niż po podatku, więc wynik ma wzrosnąć.

### Pomyłka 5: dzielenie przez cały kapitał

$6\,000/200\,000=3{,}0\%$. Odsetki płaci się tylko od długu, więc w mianowniku stoi samo $D$.

### Pomyłka 6: ROC pomnożone tylko przez kapitał własny

Zdający liczy $(0{,}16-0{,}12)\cdot120\,000=4\,800$ i przypadkiem trafia w dobrą kwotę z przykładu 3. Dla danych z zadania 6 ten skrót daje $0{,}09\cdot60\,000=5\,400$ zł zamiast 6 300 zł. ROC dotyczy całego kapitału, więc zawsze mnoży się je przez $D+E$.

### Pomyłka 7: mnożnik kapitałowy jako $D/E$

Aktywa 1 600, kapitał własny 800. Mnożnik to $1\,600/800=2$, a $D/E$ wynosi 1. Z $D/E$ w zadaniu 1 wyszłoby ROE 7,5% zamiast 15%. Prawdziwy mnożnik nigdy nie jest mniejszy od 1.

### Pomyłka 8: stopa wypłaty zamiast zatrzymania w tempie wzrostu

W zadaniu 3 błędny wynik to $15\%\cdot0{,}4=6\%$. Rośnie się z tego, co **zostaje** w spółce. Wypłacona dywidenda niczego już w niej nie sfinansuje.

### Pomyłka 9: wysokie ROE to zawsze dobra spółka

Deweloper z przykładu 4 ma ROE 14,4% tylko dzięki mnożnikowi 6. Gdy aktywa stracą jedną szóstą wartości, kapitał własny zniknie. Zawsze pytaj, który czynnik Du Ponta podniósł wynik.

### Pomyłka 10: bank oceniany wskaźnikiem płynności bieżącej

Depozyty na żądanie to zobowiązania krótkoterminowe, więc każdy bank wypadłby fatalnie. Do banku służą współczynnik kapitałowy, NPL, C/I i marża odsetkowa.

## Do zapamiętania

- ROE = zysk netto / kapitał własny. ROC dotyczy całego kapitału.
- Zysk operacyjny po podatku = zysk netto + odsetki po podatku.
- Kapitał obcy = zysk/ROC − zysk/ROE.
- Koszt długu = $[ROC(D+E)-ROE\cdot E]/[D(1-T)]$.
- Podana stopa podatku oznacza typ z kosztem długu.
- ROE = marża × obrót × mnożnik kapitałowy.
- $ROE=ROA/(1-D/A)$.
- $g=ROE\cdot b$, gdzie $b$ to część zysku zatrzymana.
- C/WK = C/Z × ROE.
- C/Z = cena / EPS, stopa dywidendy odnosi się do ceny, a stopa wypłaty do zysku.
- Bank: co najmniej 8% łącznego współczynnika.
- Ubezpieczyciel: SCR (99,5%, rok) i MCR (25–45% SCR).
- Wskaźnik mieszany poniżej 100%: zysk z działalności ubezpieczeniowej.
