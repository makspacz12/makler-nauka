---
tytul: "Ocena efektywności inwestycji: NPV, IRR, MIRR, PI i okres zwrotu"
dzial: "Matematyka finansowa"
temat: "Ocena inwestycji"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Ocena efektywności inwestycji: NPV, IRR, MIRR, PI i okres zwrotu

## Wartość bieżąca netto (NPV)

NPV to suma wszystkich przepływów projektu sprowadzonych do dziś. Nakład początkowy $CF_0$ jest zwykle ujemny.

$$NPV = \sum_{t=0}^{n}\frac{CF_t}{(1+k)^t}$$

$k$ to koszt kapitału, czyli stopa wymagana. Interpretacja: NPV pokazuje, o ile złotych projekt zwiększa majątek właścicieli. Przyjmujemy projekt, gdy $NPV>0$. Przy projektach wykluczających się wybieramy ten z najwyższym NPV.

## Wewnętrzna stopa zwrotu (IRR)

IRR to stopa, przy której NPV równa się zero:

$$\sum_{t=0}^{n}\frac{CF_t}{(1+IRR)^t}=0$$

Projekt konwencjonalny (najpierw wydatek, potem wpływy) przyjmujemy, gdy $IRR>k$. Bez arkusza szukamy IRR przez interpolację między stopą $k_1$ z dodatnim NPV a $k_2$ z ujemnym:

$$IRR \approx k_1 + \frac{NPV_1}{NPV_1-NPV_2}\,(k_2-k_1)$$

Ograniczenia IRR:

- zakłada reinwestowanie wpływów po stopie IRR, co przy wysokich wartościach jest nierealne,
- gdy przepływy zmieniają znak więcej niż raz, może być kilka IRR albo żadnej,
- przy projektach wykluczających się może wskazać inny projekt niż NPV. Wtedy decyduje NPV.

## Zmodyfikowana IRR (MIRR)

MIRR zakłada reinwestycję po koszcie kapitału $k$. Wpływy przenosimy na koniec projektu, wydatki sprowadzamy do dziś:

$$MIRR = \sqrt[n]{\frac{\sum CIF_t\,(1+k)^{n-t}}{\sum COF_t/(1+k)^{t}}}-1$$

Dla $IRR>k$ zachodzi $k<MIRR<IRR$. MIRR daje zawsze jeden wynik.

## Indeks rentowności (PI)

$$PI = \frac{PV(\text{wpływów})}{PV(\text{nakładów})} = 1+\frac{NPV}{PV(\text{nakładów})}$$

Przyjmujemy projekt, gdy $PI>1$. PI przydaje się przy ograniczonym budżecie, bo pokazuje wartość na złotówkę nakładu.

## Okres zwrotu

Prosty okres zwrotu to czas, po którym suma wpływów pokryje nakład. Nie uwzględnia wartości pieniądza w czasie ani przepływów po tym momencie. Zdyskontowany okres zwrotu usuwa pierwszą wadę, ale nie drugą.

## Zadania z rozwiązaniem

Projekt: nakład 100 000 zł, wpływy 40 000, 50 000 i 45 000 zł w kolejnych latach, koszt kapitału 10%.

**Zadanie 1. NPV i PI.**

1. Zdyskontowane wpływy: 36 363,64, 41 322,31 i 33 809,17 zł.
2. Suma: 111 495,12 zł.
3. **NPV = 11 495,12 zł**, a **PI = 1,1150**. Projekt przyjmujemy.

**Zadanie 2. IRR przez interpolację.**

1. NPV przy 15%: 2 178,02 zł.
2. NPV przy 17%: −1 189,61 zł.
3. Interpolacja: $15\% + \frac{2\,178{,}02}{3\,367{,}64}\cdot2\% =$ **16,29%**. Dokładnie: 16,28%.

**Zadanie 3. MIRR.**

1. Wpływy na koniec 3. roku: $40\,000\cdot1{,}21+50\,000\cdot1{,}1+45\,000 = 148\,400$ zł.
2. $MIRR = \sqrt[3]{1{,}484}-1 =$ **14,06%**. Wynik leży między 10% a IRR.

**Zadanie 4. Okres zwrotu.**

1. Po 2 latach mamy 90 000 zł, brakuje 10 000 zł.
2. $2+10\,000/45\,000 =$ **2,22 roku**.
3. Zdyskontowany: po 2 latach 77 685,95 zł, więc $2+\frac{22\,314{,}05}{33\,809{,}17} =$ **2,66 roku**.

## Typowe błędy

- Dyskontowanie nakładu z chwili zero. On już jest w wartościach dzisiejszych.
- Pominięcie nakładu we wzorze na NPV, czyli podanie samej sumy wpływów.
- Wybór projektu o wyższej IRR zamiast o wyższym NPV przy projektach wykluczających się.
- Odwrócona interpretacja: gdy koszt kapitału rośnie, NPV projektu konwencjonalnego maleje, a IRR się nie zmienia.

## Do zapamiętania

- $NPV>0$, $IRR>k$ i $PI>1$ to ten sam sygnał dla pojedynczego projektu konwencjonalnego.
- IRR zakłada reinwestycję po IRR, a NPV i MIRR po koszcie kapitału.
- Przy konflikcie kryteriów rozstrzyga NPV.
- Prosty okres zwrotu pomija wartość pieniądza w czasie i późniejsze przepływy.
