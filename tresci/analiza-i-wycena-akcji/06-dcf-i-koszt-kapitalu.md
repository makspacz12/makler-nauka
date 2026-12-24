---
tytul: "Wycena DCF, wolne przepływy i średni ważony koszt kapitału"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Wycena DCF i koszt kapitału"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Wycena DCF, wolne przepływy i średni ważony koszt kapitału

## Etapy wyceny DCF

1. Analiza przeszłości i otoczenia.
2. Prognoza przepływów na 5–10 lat.
3. Koszt kapitału.
4. Wartość rezydualna po okresie prognozy.
5. Zdyskontowanie i suma, czyli wartość działalności operacyjnej.
6. Dodanie aktywów pozaoperacyjnych i odjęcie długu.
7. Analiza wrażliwości.

## Wolne przepływy pieniężne

**FCFF** to gotówka dla wszystkich dawców kapitału, przed odsetkami:

$$FCFF = EBIT\,(1-T)+\text{amortyzacja}-CAPEX-\Delta KON$$

$EBIT(1-T)$ nazywa się NOPAT. Dyskontujemy stopą WACC.

**FCFE (ECF)** to gotówka tylko dla akcjonariuszy:

$$FCFE = \text{zysk netto}+\text{amortyzacja}-CAPEX-\Delta KON+\text{nowy dług}-\text{spłaty długu}$$

Dyskontujemy kosztem kapitału własnego.

## Koszt kapitału

**Kapitał własny**: z CAPM, $k_E=R_f+\beta(R_M-R_f)$, albo z modelu Gordona. Przy nowej emisji z kosztami $f$:

$$k_E = \frac{D_1}{P_0(1-f)}+g$$

**Dług**: rentowność długu po uwzględnieniu tarczy podatkowej, bo odsetki zmniejszają podatek:

$$k_D^{netto} = k_D(1-T)$$

**Akcje uprzywilejowane**: $k_P=D_P/P_P$, bez tarczy podatkowej.

$$WACC = \frac{E}{V}\,k_E+\frac{D}{V}\,k_D(1-T)\qquad V=E+D$$

Wagi powinny być oparte na wartościach **rynkowych**.

## Wartość rezydualna

$$RV_n = \frac{FCFF_{n+1}}{WACC-g} = \frac{FCFF_n(1+g)}{WACC-g}$$

Często stanowi ponad połowę wyceny, dlatego $g$ nie powinno przekraczać długoterminowego wzrostu gospodarki. Można też użyć mnożnika, np. EV/EBITDA.

## Od wartości firmy do wartości akcji

$$EV = \sum_{t=1}^{n}\frac{FCFF_t}{(1+WACC)^t}+\frac{RV_n}{(1+WACC)^n}$$

$$\text{wartość kapitału własnego} = EV-\text{dług netto}+\text{aktywa pozaoperacyjne}-\text{udziały mniejszości}$$

$$\text{dług netto} = \text{dług oprocentowany}-\text{środki pieniężne}$$

## Cztery metody dochodowe z zakresu egzaminu

| Metoda | Przepływ | Stopa | Wynik |
|---|---|---|---|
| **ECF** | dla akcjonariuszy | $k_E$ | wartość kapitału własnego |
| **FCF** | dla wszystkich, bez tarczy w przepływie | WACC z $k_D(1-T)$ | wartość firmy |
| **CCF** | $FCFF+$ tarcza podatkowa odsetek | WACC **przed** podatkiem | wartość firmy |
| **APV** | FCFF firmy bez długu, tarcza osobno | $k_U$ dla firmy bez długu | wartość firmy |

$$WACC_{BT} = \frac{E}{V}\,k_E+\frac{D}{V}\,k_D$$

$$APV = \sum\frac{FCFF_t}{(1+k_U)^t}+PV(\text{tarczy podatkowej})$$

Przy spójnych założeniach wszystkie metody dają tę samą wartość. APV jest wygodne, gdy zadłużenie mocno się zmienia.

**APV w pełnej wersji.** Do wartości firmy bez długu dodaje się tarczę podatkową, a **odejmuje** oczekiwane koszty trudności finansowych (bankructwa):

$$APV = V_U+PV(\text{tarczy podatkowej})-PV(\text{kosztów trudności finansowych})$$

**ECF** to przepływ dla właścicieli **po wszystkich wydatkach**: operacyjnych, podatkach, inwestycjach, odsetkach i spłacie długu.

## Analiza wrażliwości

Sprawdza, jak wynik zależy od WACC, $g$, marży i tempa sprzedaży. Wynik podaje się jako tabelę lub przedział, a nie jedną liczbę.

## Zadania z rozwiązaniem

**Zadanie 1. WACC.** Kapitał własny 60 mln zł, dług 40 mln zł, $k_E=13\%$, dług 7%, podatek 19%.

$0{,}6\cdot13+0{,}4\cdot7\cdot0{,}81=$ **10,068%**.

**Zadanie 2. WACC z D/E.** $D/E=0{,}25$, $k_E=12\%$, $k_D=8\%$, $T=19\%$.

1. Udział długu: $0{,}25/1{,}25=20\%$.
2. $0{,}8\cdot12+0{,}2\cdot8\cdot0{,}81=$ **10,896%**.

**Zadanie 3. FCFF i FCFE.** EBIT 500, podatek 19%, amortyzacja 120, CAPEX 200, wzrost KON 30, odsetki 50, nowy dług netto 40.

1. $FCFF=405+120-200-30=$ **295**.
2. Zysk netto: $450\cdot0{,}81=364{,}5$.
3. $FCFE=364{,}5+120-200-30+40=$ **294,5**.

**Zadanie 4. DCF.** FCFF w latach 1–3: 100, 110 i 120 mln zł, potem +3% rocznie, WACC 10%, dług netto 300 mln zł, 50 mln akcji.

1. Wartość bieżąca prognozy: 271,98 mln zł.
2. $RV=120\cdot1{,}03/0{,}07=1\,765{,}71$, dziś 1 326,61 mln zł.
3. $EV=1\,598{,}58$ mln zł. Wartość rezydualna to 83% całości.
4. Kapitał własny: 1 298,58 mln zł, czyli **25,97 zł na akcję**.

## Typowe błędy

- Dyskontowanie FCFF kosztem kapitału własnego lub FCFE stopą WACC.
- Odjęcie odsetek w FCFF.
- Brak tarczy podatkowej w koszcie długu.
- Traktowanie wzrostu kapitału obrotowego jako wpływu. To wydatek.
- Zapomnienie o odjęciu długu netto.

## Do zapamiętania

- FCFF i WACC dają wartość firmy, FCFE i $k_E$ wartość kapitału własnego.
- Tarcza podatkowa siedzi w WACC (metoda FCF) albo w przepływie (CCF), nigdy w obu.
- Wagi rynkowe, nie księgowe.
- Wartość rezydualna leży na koniec ostatniego roku prognozy.
