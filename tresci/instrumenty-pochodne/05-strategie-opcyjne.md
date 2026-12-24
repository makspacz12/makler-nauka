---
tytul: "Strategie opcyjne"
dzial: "Analiza instrumentów pochodnych"
temat: "Strategie opcyjne"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Strategie opcyjne

## Jak analizować każdą strategię

1. Zapisz, co kupujesz i sprzedajesz oraz ile to kosztuje netto.
2. Policz wynik przy cenie zero, przy każdej cenie wykonania i przy bardzo wysokiej cenie.
3. Między tymi punktami wykres jest linią prostą. Odczytaj maksima, minima i progi rentowności.

## Opcja z instrumentem bazowym

| Strategia | Budowa | Kiedy |
|---|---|---|
| **Protective put** | akcja + long put | masz akcję i chcesz ubezpieczyć ją przed spadkiem |
| **Covered call** | akcja + short call | spodziewasz się stabilizacji lub niewielkiego wzrostu |
| **Collar** | akcja + long put (niższe $K$) + short call (wyższe $K$) | tanie zabezpieczenie kosztem ograniczenia zysku |

Protective put ma profil long call. Covered call ma profil short put. Wynika to z parytetu put-call.

## Spready pionowe

Te same terminy, różne ceny wykonania $K_1<K_2$.

| Strategia | Budowa | Oczekiwanie | Maks. zysk | Maks. strata |
|---|---|---|---|---|
| **Bull call spread** | long call $K_1$, short call $K_2$ | umiarkowany wzrost | $K_2-K_1-\text{koszt}$ | koszt |
| **Bull put spread** | long put $K_1$, short put $K_2$ | umiarkowany wzrost | otrzymana premia | $K_2-K_1-\text{premia}$ |
| **Bear put spread** | long put $K_2$, short put $K_1$ | umiarkowany spadek | $K_2-K_1-\text{koszt}$ | koszt |
| **Bear call spread** | long call $K_2$, short call $K_1$ | umiarkowany spadek | otrzymana premia | $K_2-K_1-\text{premia}$ |

Zasada: **bull** zawsze kupuje niższą cenę wykonania i sprzedaje wyższą, a **bear** odwrotnie. Nie ma znaczenia, czy to call, czy put.

## Strategie na zmienność

| Strategia | Budowa | Zysk, gdy |
|---|---|---|
| **Long straddle** | long call i long put, to samo $K$ | duży ruch w dowolną stronę |
| **Short straddle** | short call i short put, to samo $K$ | cena stoi w miejscu |
| **Long strangle** | long put $K_1$, long call $K_2$ | bardzo duży ruch, niższy koszt |
| **Strip** | 1 call i 2 put | duży ruch, częściej w dół |
| **Strap** | 2 call i 1 put | duży ruch, częściej w górę |
| **Long butterfly** | long $K_1$, 2 × short $K_2$, long $K_3$ | cena blisko $K_2$ |
| **Long condor** | long $K_1$, short $K_2$, short $K_3$, long $K_4$ | cena między $K_2$ a $K_3$ |

**Spready proporcjonalne (ratio)**: sprzedajemy więcej opcji, niż kupujemy. **Backspread**: kupujemy więcej, niż sprzedajemy.

**Spread kalendarzowy**: sprzedaż opcji krótszej i kupno dłuższej z tym samym $K$. Zarabia na szybszym ubytku wartości czasowej krótszej opcji.

**Box spread**: bull call spread i bear put spread z tymi samymi cenami. Wypłata jest zawsze równa $K_2-K_1$, więc to syntetyczna lokata.

## Pozycje syntetyczne

$$\text{long call}+\text{short put} = \text{long futures}\ (\text{to samo } K \text{ i termin})$$

$$\text{short call}+\text{long put} = \text{short futures}$$

## Zadania z rozwiązaniem

**Zadanie 1. Bull call spread.** Long call $K=50$ za 5 zł, short call $K=60$ za 2 zł.

1. Koszt netto: 3 zł.
2. Maksymalny zysk: $10-3=$ **7 zł** przy cenie od 60 zł.
3. Maksymalna strata: **3 zł** przy cenie do 50 zł.
4. Próg: $50+3=$ **53 zł**.

**Zadanie 2. Long straddle.** $K=100$, call 6 zł, put 5 zł.

1. Koszt: 11 zł, to maksymalna strata (przy cenie 100 zł).
2. Progi: **89 zł i 111 zł**.
3. Wynik przy 125 zł: $25-11=$ **14 zł**.

**Zadanie 3. Butterfly z opcji call.** Long 90 za 14 zł, 2 × short 100 za 8 zł, long 110 za 4 zł.

1. Koszt: $14-16+4=2$ zł.
2. Maksymalny zysk przy 100 zł: $10-2=$ **8 zł**.
3. Progi: **92 zł i 108 zł**.

**Zadanie 4. Covered call.** Akcja kupiona po 70 zł, sprzedany call $K=75$ za 3 zł.

1. Maksymalny zysk: $75-70+3=$ **8 zł**.
2. Próg: **67 zł**.
3. Maksymalna strata: **67 zł**, gdy akcja spadnie do zera.

## Typowe błędy

- Rozpoznawanie kierunku po typie opcji. Bull spread można zbudować z putów.
- Mylenie straddle (jedna cena wykonania) ze strangle (dwie).
- Mylenie strip (przewaga put) ze strap (przewaga call).
- Pomijanie premii otrzymanej przy wystawieniu.

## Do zapamiętania

- Bull: kup niższe $K$, sprzedaj wyższe. Bear: odwrotnie.
- Long straddle i strangle zyskują na zmienności, short na spokoju.
- Butterfly i condor to ograniczone zakłady na brak ruchu.
- Akcja + long put = profil long call. Akcja + short call = profil short put.
