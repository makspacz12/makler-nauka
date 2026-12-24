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

## Wskaźniki rentowności

$$ROA = \frac{\text{zysk netto}}{\text{aktywa}}\qquad ROE = \frac{\text{zysk netto}}{\text{kapitał własny}}$$

$$ROC = \frac{EBIT\,(1-T)}{\text{kapitał całkowity (dług + własny)}}$$

Spotyka się różne definicje ROC i ROA, na przykład z odsetkami dodanymi do zysku netto. Sprawdź definicję w pytaniu.

Wskaźniki obrotowości:

$$\text{obrót aktywów} = \frac{\text{przychody}}{\text{aktywa}}$$

Analogicznie: obrót aktywów trwałych netto i obrót kapitału własnego, z odpowiednią pozycją w mianowniku.

## Model Du Ponta

Pokazuje, skąd bierze się ROE. Wersja trzyczynnikowa:

$$ROE = \frac{\text{zysk netto}}{\text{przychody}}\cdot\frac{\text{przychody}}{\text{aktywa}}\cdot\frac{\text{aktywa}}{\text{kapitał własny}}$$

Czyli marża netto × obrót aktywów × mnożnik kapitałowy. Dwa pierwsze czynniki dają ROA:

$$ROE = ROA\cdot\frac{A}{E} = \frac{ROA}{1-D/A}$$

Wersja pięcioczynnikowa rozkłada marżę netto na podatki, odsetki i marżę operacyjną:

$$ROE = \frac{ZN}{EBT}\cdot\frac{EBT}{EBIT}\cdot\frac{EBIT}{P}\cdot\frac{P}{A}\cdot\frac{A}{E}$$

Wysokie ROE dzięki marży lub obrotowi to dobra wiadomość. Wysokie ROE tylko dzięki długowi oznacza wysokie ryzyko.

## Tempo wzrostu

Firma, która nie emituje akcji i utrzymuje strukturę kapitału, może rosnąć w tempie:

$$g = ROE\cdot b = ROE\cdot(1-\text{stopa wypłaty dywidendy})$$

$b$ to stopa zatrzymania zysku.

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

Minimum z rozporządzenia CRR to 8%, w tym kapitał Tier I 6% i kapitał podstawowy CET1 4,5%. Dochodzą do tego bufory.

**Zakład ubezpieczeń:**

$$\text{wskaźnik szkodowości} = \frac{\text{odszkodowania i świadczenia}}{\text{składka zarobiona}}$$

$$\text{wskaźnik mieszany (combined ratio)} = \text{szkodowość}+\text{wskaźnik kosztów}$$

Poniżej 100% oznacza zysk z samej działalności ubezpieczeniowej. **Margines wypłacalności** i **kapitał gwarancyjny** to pojęcia z dawnego systemu, nadal obecne w zakresie egzaminu. Margines wypłacalności oznaczał minimalną wielkość środków własnych, a kapitał gwarancyjny jego część (jedną trzecią), nie niższą niż ustalone minimum. W systemie Wypłacalność II ich rolę pełnią kapitałowy wymóg wypłacalności (**SCR**) i minimalny wymóg kapitałowy (**MCR**).

## Ograniczenia analizy wskaźnikowej

- dane historyczne i na jeden dzień,
- różne zasady rachunkowości i definicje,
- zniekształcenia przez sezonowość, inflację i zdarzenia jednorazowe,
- brak norm uniwersalnych: porównuj w branży i w czasie,
- pojedynczy wskaźnik nic nie mówi bez pozostałych.

> **Uwaga na ROC w pytaniach KNF.** Rentowność kapitału zainwestowanego liczy się poprawnie jako NOPAT przez sumę kapitału własnego i długu oprocentowanego. W części testów klucz przyjmuje jednak **zysk netto** podzielony przez tę sumę. Przeczytaj, jakie dane podano. Jeżeli nie ma zysku operacyjnego ani stopy podatku, użyj zysku netto.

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

## Typowe błędy

- Mnożnik kapitałowy to aktywa do kapitału własnego, a nie dług do kapitału.
- Użycie stopy wypłaty zamiast zatrzymania we wzorze na $g$.
- Ocenianie banku wskaźnikiem płynności bieżącej.

## Do zapamiętania

- ROE = marża × obrót × mnożnik kapitałowy.
- $g=ROE\cdot b$.
- C/WK = C/Z × ROE.
- Bank: co najmniej 8% łącznego współczynnika. Ubezpieczyciel: SCR i MCR.
