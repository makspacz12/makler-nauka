---
tytul: "Wycena porównawcza, czyli mnożnikowa"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Wycena porównawcza"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Wycena porównawcza, czyli mnożnikowa

## Idea

Podobne spółki powinny być podobnie wyceniane. Bierzemy mnożnik z grupy porównawczej i przykładamy go do wyników naszej spółki.

$$\text{wartość} = \text{mnożnik grupy}\cdot\text{wielkość finansowa spółki}$$

Kroki: dobór spółek (branża, wielkość, wzrost, ryzyko), policzenie mnożników, wybór mediany lub średniej, zastosowanie, ewentualna premia lub dyskonto. **Mediana** jest odporna na wartości skrajne. Można porównywać z cenami giełdowymi (porównania rynkowe) albo cenami przejęć (porównania transakcyjne, które zawierają premię za kontrolę).

## Mnożniki kapitału własnego

$$P/E = \frac{\text{cena akcji}}{EPS}$$

Z modelu Gordona wynika, od czego zależy (wersja na przyszły zysk):

$$\frac{P_0}{EPS_1} = \frac{1-b}{r-g}$$

P/E rośnie z tempem wzrostu, a spada z ryzykiem. Nie ma sensu przy stracie i zależy od zadłużenia.

$$PEG = \frac{P/E}{g\cdot100}$$

**P/CF (cena do przepływów pieniężnych)**: trudniej nim manipulować niż zyskiem. Najprostszy przepływ to zysk netto plus amortyzacja.

**P/BV (C/WK)**: stosowany głównie do banków i firm o dużym majątku.

$$\frac{P}{BV} = \frac{ROE-g}{r-g}$$

Gdy $ROE=r$, wskaźnik wynosi 1.

**P/S**: cena do sprzedaży, użyteczny przy stratach. Stopa dywidendy: przy spółkach dywidendowych.

## Mnożniki wartości firmy

$$EV = \text{kapitalizacja}+\text{dług}-\text{gotówka}+\text{udziały mniejszości}$$

- **EV/EBIT**: porównuje spółki o różnym zadłużeniu.
- **EV/EBITDA**: dodatkowo niweluje różnice w amortyzacji. Nie pokazuje różnic w nakładach inwestycyjnych.
- **EV/Sprzedaż**.

Zasada spójności: licznik i mianownik muszą dotyczyć tych samych dawców kapitału. Zysk netto należy do akcjonariuszy, więc idzie w parze z ceną. EBIT należy do wszystkich, więc z EV.

## Zadania z rozwiązaniem

**Zadanie 1. P/E.** Zysk netto 24 mln zł, 10 mln akcji, wskaźniki grupy: 11, 13, 14, 35.

1. Mediana: $(13+14)/2=13{,}5$. Średnia 18,25 jest zawyżona przez jedną spółkę.
2. $EPS=2{,}40$ zł.
3. Wartość: $13{,}5\cdot2{,}40=$ **32,40 zł**.

**Zadanie 2. EV/EBITDA.** EBITDA 80 mln zł, mnożnik 7, dług 150 mln zł, gotówka 30 mln zł, 20 mln akcji.

1. $EV=560$ mln zł.
2. Kapitał własny: $560-120=440$ mln zł.
3. **22,00 zł na akcję**.

**Zadanie 3.** Uzasadnione P/E przy stopie wypłaty 50%, $r=12\%$, $g=6\%$?

$0{,}5/0{,}06=$ **8,33**.

## Typowe błędy

- Podanie EV na akcję bez odjęcia długu netto.
- Łączenie EV z zyskiem netto.
- Użycie średniej przy wartościach skrajnych.
- Uznanie niskiego P/E za dowód okazji. Może oznaczać wysokie ryzyko lub spadek zysków.

## Do zapamiętania

- P/E, P/BV, P/CF dają od razu wartość akcji. EV/EBIT i EV/EBITDA najpierw wartość firmy.
- EV = kapitalizacja + dług netto + mniejszości.
- Mnożniki są szybkie i rynkowe, ale przejmują błędy wyceny całej grupy.
