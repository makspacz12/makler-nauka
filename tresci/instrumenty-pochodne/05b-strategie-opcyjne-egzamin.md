---
tytul: "Strategie opcyjne w pytaniach egzaminacyjnych: rotated spreads, ratio spreads i składanie pozycji"
dzial: "Analiza instrumentów pochodnych"
temat: "Strategie opcyjne"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Strategie opcyjne w pytaniach egzaminacyjnych: rotated spreads, ratio spreads i składanie pozycji

Na egzaminie strategie mają angielskie nazwy, a pytania często każą złożyć kilka pozycji w jedną. Ta lekcja uczy obu rzeczy. $K_1<K_2$ to ceny wykonania, a wszystkie opcje mają ten sam termin, chyba że napisano inaczej.

## Metoda nachyleń

Każdy składnik zmienia nachylenie wykresu wyniku. Wystarczy zsumować je w przedziałach między cenami wykonania.

| Pozycja | Poniżej $K$ | Powyżej $K$ |
|---|---|---|
| long call | 0 | +1 |
| short call | 0 | −1 |
| long put | −1 | 0 |
| short put | +1 | 0 |
| long forward lub akcja | +1 | +1 |
| short forward | −1 | −1 |

Dwie strategie o tych samych nachyleniach we wszystkich przedziałach mają ten sam profil. Nachylenie 0 na skraju oznacza ograniczony wynik, a +1 lub −1 po prawej stronie zysk lub stratę bez granicy.

## Rotated spreads

| Strategia | Budowa | Nachylenia | Oczekiwanie |
|---|---|---|---|
| **Rotated bull spread** | short put $K_1$, long call $K_2$ | +1, 0, +1 | wyraźny wzrost |
| **Rotated bear spread** | long put $K_1$, short call $K_2$ | −1, 0, −1 | wyraźny spadek |

Zwykły spread ogranicza i zysk, i stratę. Rotated spread tego **nie robi**. Rotated bull daje przy wzroście zysk bez granicy, ale przy spadku duże straty z wystawionej opcji put. Dlatego w pytaniach pojawia się inwestor „o dużym apetycie na ryzyko, chcący zmaksymalizować zysk”.

> Wskazówka: bull call spread i bull put spread to wybór kogoś, kto chce ograniczyć ryzyko. Rotated bull spread to wybór kogoś, kto ryzyko akceptuje.

## Pozycje syntetyczne

| Pozycja | Z czego ją złożyć |
|---|---|
| synthetic long forward | long call + short put, to samo $K$ |
| synthetic short forward | short call + long put, to samo $K$ |
| synthetic long call | long forward (akcja) + long put |
| synthetic long put | short forward + long call |
| synthetic short put | long forward (akcja) + short call, czyli **covered call** |
| synthetic short call | short forward + short put |

**Protective put** i **portfolio insurance** to ta sama konstrukcja: instrument bazowy lub portfel i long put.

**Conversion**: long forward (lub akcja) z długą opcją put i krótką opcją call o tym samym $K$. Wszystkie nachylenia się znoszą i wynik jest stały. Strategia zarabia, gdy opcje są źle wycenione. Odwrotność to **reversal**.

**Long box**: long call $K_1$, short call $K_2$, long put $K_2$, short put $K_1$. Wypłata zawsze wynosi $K_2-K_1$.

## Spready proporcjonalne

| Strategia | Budowa | Kiedy zarabia |
|---|---|---|
| **Call ratio spread** | long call $K_1$, 2 × short call $K_2$ | cena blisko $K_2$; duża strata przy silnym wzroście |
| **Put ratio spread** | long put $K_2$, 2 × short put $K_1$ | cena blisko $K_1$; duża strata przy silnym spadku |
| **Call ratio backspread** | short call $K_1$, 2 × long call $K_2$ | silny wzrost, zysk bez granicy |
| **Put ratio backspread** | short put $K_2$, 2 × long put $K_1$ | silny spadek |

**Spread** oznacza przewagę opcji sprzedanych, a **backspread** przewagę kupionych. Kto ma więcej kupionych opcji, ten liczy na duży ruch.

**Call calendar spread**: short call z krótszym terminem i long call z dłuższym, to samo $K$. Zarabia, gdy cena stoi blisko $K$.

## Krótkie wersje strategii na zmienność

| Strategia | Budowa | Zysk, gdy |
|---|---|---|
| short strangle | short put $K_1$, short call $K_2$ | cena między $K_1$ a $K_2$ |
| short strip | short call i 2 × short put, to samo $K$ | spokój; najgroźniejszy jest spadek |
| short strap | 2 × short call i short put, to samo $K$ | spokój; najgroźniejszy jest wzrost |
| short butterfly | odwrotność long butterfly | cena wychodzi poza skrajne $K$ |
| short condor | odwrotność long condor | cena wychodzi poza skrajne $K$ |

Short straddle, strangle, strip i strap mają zysk ograniczony do premii, a stratę bardzo dużą. Short butterfly i condor mają ograniczone obie strony.

## Jak składać pozycje na egzaminie

1. Skreśl pary, które się znoszą, np. long put i short put o tym samym $K$ i terminie.
2. Zamień long call + short put (to samo $K$) na long forward, gdy to skraca zapis.
3. Zsumuj nachylenia w pozostałych przedziałach.
4. Porównaj wynik z tabelą strategii.

## Która strategia do oczekiwań

| Oczekiwanie | Mniejsze ryzyko | Większe ryzyko, większy zysk |
|---|---|---|
| silny wzrost | long call, bull spread | rotated bull spread, long forward |
| silny spadek | long put, bear spread | rotated bear spread, short forward |
| duży ruch, kierunek nieznany | long strangle | long straddle |
| duży ruch, raczej w górę | call ratio backspread | long strap |
| duży ruch, raczej w dół | put ratio backspread | long strip |
| spokój | long butterfly, long condor | short straddle, short strangle |

To uporządkowanie ułatwia wybór. W pytaniu zawsze porównaj cztery podane strategie ze sobą.

## Zadania z rozwiązaniem

**Zadanie 1.** Inwestor ma long straddle z ceną $K_1$. Sprzedaje call $K_1$ i sprzedaje call $K_2$. Co mu zostało?

1. Long straddle to long call $K_1$ i long put $K_1$.
2. Sprzedany call $K_1$ znosi kupiony call $K_1$.
3. Zostaje long put $K_1$ i short call $K_2$, czyli **rotated bear spread**.

**Zadanie 2.** Portfolio insurance z ceną $K_1$ (long forward i long put $K_1$). Inwestor dodaje short forward i short put $K_2$.

1. Long i short forward się znoszą.
2. Zostaje long put $K_1$ i short put $K_2$: niższa cena kupiona, wyższa sprzedana.
3. To **bull put spread**.

**Zadanie 3.** Synthetic long forward z ceną $K_1$, do tego long put $K_1$ i short call $K_2$.

1. Synthetic long forward to long call $K_1$ i short put $K_1$.
2. Short put i long put się znoszą.
3. Zostaje long call $K_1$ i short call $K_2$, czyli **bull call spread**.

**Zadanie 4. Rotated bull spread w liczbach.** Short put $K_1=90$ za 4 zł, long call $K_2=110$ za 5 zł.

1. Koszt netto: 1 zł.
2. Cena 130 zł: $20-1=$ **+19 zł**.
3. Cena 100 zł: **−1 zł**.
4. Cena 70 zł: $-20-1=$ **−21 zł**.
5. Progi: zysk powyżej **111 zł**, a poniżej 90 zł strata rośnie o 1 zł za każdy 1 zł spadku.

**Zadanie 5. Call ratio spread.** Long call 100 za 8 zł, 2 × short call 110 za 4 zł.

1. Koszt netto: $8-8=0$ zł.
2. Maksymalny zysk przy 110 zł: **10 zł**.
3. Górny próg: $110+10=$ **120 zł**. Powyżej strata rośnie bez granicy.

## Typowe błędy

- Uznanie rotated bull spread za strategię o ograniczonym ryzyku. Zawiera wystawioną opcję put bez zabezpieczenia.
- Mylenie ratio spread (więcej sprzedanych) z backspread (więcej kupionych).
- Mylenie covered call z protective put. Covered call to sprzedany call, protective put to kupiony put.
- Liczenie złożonej pozycji bez wcześniejszego skreślenia par, które się znoszą.

## Do zapamiętania

- Rotated bull: short put niżej, long call wyżej. Rotated bear: long put niżej, short call wyżej.
- Synthetic long forward: long call + short put.
- Portfolio insurance i protective put mają profil long call.
- Conversion daje stały wynik niezależnie od ceny.
- Składanie: najpierw skreśl pary, potem dodaj nachylenia.
