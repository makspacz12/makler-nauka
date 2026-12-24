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

Strategia opcyjna to kilka pozycji trzymanych razem. Każdą liczy się tak samo:

1. Zapisz, co kupujesz i sprzedajesz oraz ile to kosztuje netto.
2. Policz wynik przy cenie zero, przy każdej cenie wykonania i przy bardzo wysokiej cenie.
3. Między tymi punktami wykres jest linią prostą. Odczytaj maksima, minima i progi rentowności.

**Dlaczego wystarczy kilka punktów?** Opcja „łamie” wykres tylko przy swojej cenie wykonania. Między cenami wykonania nic się nie zmienia, więc największy i najmniejszy wynik musi leżeć w załamaniu albo na skraju.

### Cennik używany we wszystkich przykładach

Akcja i kontrakt forward kosztują **100 zł**, wszystkie opcje mają ten sam termin, a stopa procentowa wynosi 0%, żeby nic nie zasłaniało mechanizmu.

| Cena wykonania | 90 | 95 | 100 | 105 | 110 |
|---|---|---|---|---|---|
| Call | 12 | 8 | 5 | 3 | 2 |
| Put | 2 | 3 | 5 | 8 | 12 |

Warto zauważyć trzy prawidłowości: call tanieje, gdy cena wykonania rośnie; put drożeje; różnica call minus put zawsze równa się $100-K$ (to parytet put-call przy zerowej stopie). W tabelach poniżej wynik jest **po odjęciu lub dodaniu premii**, na jedną akcję.

> Pisownia skrócona: $K_1<K_2<K_3<K_4$ to kolejne ceny wykonania. „2 × short call” to dwie wystawione opcje call.

## Opcja z instrumentem bazowym

| Strategia | Budowa | Kiedy |
|---|---|---|
| **Protective put** | akcja + long put | masz akcję i chcesz ubezpieczyć ją przed spadkiem |
| **Covered call** | akcja + short call | spodziewasz się stabilizacji lub niewielkiego wzrostu |
| **Collar** | akcja + long put (niższe $K$) + short call (wyższe $K$) | tanie zabezpieczenie kosztem ograniczenia zysku |

Protective put ma profil long call. Covered call ma profil short put. Wynika to z parytetu put-call.

Zamiast akcji może być długa pozycja w kontrakcie forward. Gdy put chroni kontrakt lub cały portfel, używa się nazwy **portfolio insurance**. To ta sama konstrukcja co protective put.

| Cena końcowa (zł) | 80 | 90 | 95 | 100 | 105 | 110 | 120 |
|---|---|---|---|---|---|---|---|
| akcja po 100 | −20 | −10 | −5 | 0 | 5 | 10 | 20 |
| protective put (put 95) | −8 | −8 | −8 | −3 | 2 | 7 | 17 |
| covered call (call 105) | −17 | −7 | −2 | 3 | 8 | 8 | 8 |
| collar (put 95, call 105) | −5 | −5 | −5 | 0 | 5 | 5 | 5 |

**Przykład 1. Protective put.** Akcja po 100 zł i put $K=95$ za 3 zł.

- Premia netto: zapłacone 3 zł.
- Maksymalny zysk: nieograniczony.
- Maksymalna strata: **8 zł**, przy cenie 95 zł i niższej.
- Próg rentowności: **103 zł**.

Działa jak polisa: 3 zł to składka, a 5 zł (różnica między 100 a 95) to udział własny. Poniżej 95 zł strata już nie rośnie.

**Przykład 2. Covered call.** Akcja po 100 zł i wystawiony call $K=105$ za 3 zł.

- Premia netto: otrzymane 3 zł.
- Maksymalny zysk: **8 zł**, przy cenie od 105 zł wzwyż.
- Maksymalna strata: **97 zł**, gdy cena spadnie do zera.
- Próg rentowności: **97 zł**.

Nazwa *covered* (pokryta) oznacza, że wystawca **ma** akcje, które może wydać nabywcy. Nie grozi mu więc nieograniczona strata przy wzroście. Grozi mu natomiast prawie pełna strata na akcjach: premia łagodzi spadek tylko o 3 zł.

**Przykład 3. Collar bezkosztowy.** Kupiony put 95 za 3 zł i wystawiony call 105 za 3 zł.

- Premia netto: zero.
- Maksymalny zysk: **5 zł**, przy cenie od 105 zł wzwyż.
- Maksymalna strata: **5 zł**, przy cenie 95 zł i niższej.
- Próg rentowności: **100 zł**.

Premia z call sfinansowała put. Ceną jest rezygnacja z zysku powyżej 105 zł.

## Spready pionowe

Te same terminy, różne ceny wykonania $K_1<K_2$. Jedna opcja kupiona, jedna wystawiona, obie **tego samego typu**.

| Strategia | Budowa | Oczekiwanie | Maks. zysk | Maks. strata |
|---|---|---|---|---|
| **Bull call spread** | long call $K_1$, short call $K_2$ | umiarkowany wzrost | $K_2-K_1-\text{koszt}$ | koszt |
| **Bull put spread** | long put $K_1$, short put $K_2$ | umiarkowany wzrost | otrzymana premia | $K_2-K_1-\text{premia}$ |
| **Bear put spread** | long put $K_2$, short put $K_1$ | umiarkowany spadek | $K_2-K_1-\text{koszt}$ | koszt |
| **Bear call spread** | long call $K_2$, short call $K_1$ | umiarkowany spadek | otrzymana premia | $K_2-K_1-\text{premia}$ |

Zasada: **bull** zawsze kupuje niższą cenę wykonania i sprzedaje wyższą, a **bear** odwrotnie. Nie ma znaczenia, czy to call, czy put.

Próg rentowności: dla obu call spreadów $K_1+\text{premia netto}$, dla obu put spreadów $K_2-\text{premia netto}$.

| Cena końcowa (zł) | 80 | 90 | 95 | 100 | 105 | 110 | 120 |
|---|---|---|---|---|---|---|---|
| bull call 95/105 | −5 | −5 | −5 | 0 | 5 | 5 | 5 |
| bull put 95/105 | −5 | −5 | −5 | 0 | 5 | 5 | 5 |
| bear put 95/105 | 5 | 5 | 5 | 0 | −5 | −5 | −5 |
| bear call 95/105 | 5 | 5 | 5 | 0 | −5 | −5 | −5 |

Bull call i bull put dają **identyczny wynik**. Różnią się przepływem na początku: za call spread płacisz 5 zł (**debit spread**), a z put spreadu dostajesz 5 zł (**credit spread**), które możesz potem stracić.

**Przykład 4. Bull call spread 95/105.** Long call 95 za 8 zł, short call 105 za 3 zł.

- Premia netto: zapłacone 5 zł.
- Maksymalny zysk: **5 zł**, przy cenie od 105 zł wzwyż.
- Maksymalna strata: **5 zł**, przy cenie 95 zł i niższej.
- Próg rentowności: **100 zł**.

**Przykład 5. Bull put spread 95/105.** Long put 95 za 3 zł, short put 105 za 8 zł.

- Premia netto: otrzymane 5 zł.
- Maksymalny zysk: **5 zł**, przy cenie od 105 zł wzwyż.
- Maksymalna strata: **5 zł**, przy cenie 95 zł i niższej.
- Próg rentowności: **100 zł**.

Rozpisanie dla ceny 98 zł: long put 95 wygasa (−3 zł), short put 105 kosztuje $105-98=7$ zł przy premii 8 zł (+1 zł). Razem **−2 zł**. Zarabiasz, gdy cena **nie spada**, bo wtedy zatrzymujesz premię.

**Przykład 6. Bear put spread 95/105.** Long put 105 za 8 zł, short put 95 za 3 zł.

- Premia netto: zapłacone 5 zł.
- Maksymalny zysk: **5 zł**, przy cenie 95 zł i niższej.
- Maksymalna strata: **5 zł**, przy cenie od 105 zł wzwyż.
- Próg rentowności: **100 zł**.

Sam kupiony put 105 kosztowałby 8 zł i miał próg 97 zł. Wystawienie put 95 obniża koszt do 5 zł i podnosi próg do 100 zł, ale zatrzymuje zysk poniżej 95 zł.

**Przykład 7. Bear call spread 95/105.** Short call 95 za 8 zł, long call 105 za 3 zł.

- Premia netto: otrzymane 5 zł.
- Maksymalny zysk: **5 zł**, przy cenie 95 zł i niższej.
- Maksymalna strata: **5 zł**, przy cenie od 105 zł wzwyż.
- Próg rentowności: **100 zł**.

Kupiony call 105 to polisa: bez niego strata przy wzroście byłaby nieograniczona.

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

### Kupujący zmienność: straddle, strangle, strip, strap

| Cena końcowa (zł) | 80 | 85 | 90 | 95 | 100 | 105 | 110 | 115 | 120 |
|---|---|---|---|---|---|---|---|---|---|
| long straddle 100 | 10 | 5 | 0 | −5 | −10 | −5 | 0 | 5 | 10 |
| long strangle 95/105 | 9 | 4 | −1 | −6 | −6 | −6 | −1 | 4 | 9 |
| long strip 100 | 25 | 15 | 5 | −5 | −15 | −10 | −5 | 0 | 5 |
| long strap 100 | 5 | 0 | −5 | −10 | −15 | −5 | 5 | 15 | 25 |

**Przykład 8. Long straddle.** Long call 100 i long put 100, po 5 zł.

- Premia netto: zapłacone 10 zł.
- Maksymalny zysk: nieograniczony.
- Maksymalna strata: **10 zł**, przy cenie 100 zł.
- Próg rentowności: **90 zł** i **110 zł**.

Progi leżą w odległości **sumy premii** od ceny wykonania, po obu stronach.

**Przykład 9. Long strangle 95/105.** Long put 95 i long call 105, po 3 zł.

- Premia netto: zapłacone 6 zł.
- Maksymalny zysk: nieograniczony.
- Maksymalna strata: **6 zł**, przy cenie od 95 do 105 zł.
- Próg rentowności: **89 zł** i **111 zł**.

Tańszy od straddle (6 zł zamiast 10 zł), ale potrzebuje większego ruchu, a największa strata grozi w całym przedziale, a nie w jednym punkcie.

**Przykład 10. Long strip.** 1 long call i 2 long put, $K=100$.

- Premia netto: zapłacone 15 zł.
- Maksymalny zysk: nieograniczony.
- Maksymalna strata: **15 zł**, przy cenie 100 zł.
- Próg rentowności: **92,5 zł** i **115 zł**.

Dolny próg leży bliżej ceny wykonania niż górny, bo przy spadku pracują dwie opcje: premię 15 zł dzieli się przez 2.

**Przykład 11. Long strap.** 2 long call i 1 long put, $K=100$.

- Premia netto: zapłacone 15 zł.
- Maksymalny zysk: nieograniczony.
- Maksymalna strata: **15 zł**, przy cenie 100 zł.
- Próg rentowności: **85 zł** i **107,5 zł**.

Przy cenie 120 zł strap zarabia 25 zł, straddle 10 zł, a pojedynczy call 15 zł. Dlatego w pytaniach o **maksymalizację zysku przy silnym wzroście** strap wygrywa ze strategiami o ograniczonym zysku.

Jak rozróżnić nazwy: str**a**p to przewaga c**a**ll, str**i**p to przewaga put (litera I jak w słowie „piwnica”, czyli w dół).

### Wystawiający zmienność: krótkie odpowiedniki

| Cena końcowa (zł) | 80 | 85 | 90 | 95 | 100 | 105 | 110 | 115 | 120 |
|---|---|---|---|---|---|---|---|---|---|
| short straddle 100 | −10 | −5 | 0 | 5 | 10 | 5 | 0 | −5 | −10 |
| short strangle 95/105 | −9 | −4 | 1 | 6 | 6 | 6 | 1 | −4 | −9 |
| short strip 100 | −25 | −15 | −5 | 5 | 15 | 10 | 5 | 0 | −5 |
| short strap 100 | −5 | 0 | 5 | 10 | 15 | 5 | −5 | −15 | −25 |

**Przykład 12. Short straddle.**

- Premia netto: otrzymane 10 zł.
- Maksymalny zysk: **10 zł**, przy cenie 100 zł.
- Maksymalna strata: nieograniczona.
- Próg rentowności: **90 zł** i **110 zł**.

Każda krótka strategia to lustrzane odbicie długiej: te same progi, a zysk zamienia się w stratę. Krótki strip i strap opisuje dokładniej lekcja o strategiach w pytaniach egzaminacyjnych.

### Butterfly i condor

Obie strategie da się zbudować z samych call, z samych put albo mieszanie. **Kupuje się skrajne** ceny wykonania, a **wystawia środkowe**. Butterfly ma **trzy** ceny wykonania (środkowa podwójnie), condor **cztery różne**.

| Cena końcowa (zł) | 80 | 90 | 94 | 95 | 100 | 105 | 106 | 110 | 120 |
|---|---|---|---|---|---|---|---|---|---|
| long butterfly 90/100/110 | −4 | −4 | 0 | 1 | 6 | 1 | 0 | −4 | −4 |
| long condor 90/95/105/110 | −3 | −3 | 1 | 2 | 2 | 2 | 1 | −3 | −3 |
| short butterfly 90/100/110 | 4 | 4 | 0 | −1 | −6 | −1 | 0 | 4 | 4 |
| short condor 90/95/105/110 | 3 | 3 | −1 | −2 | −2 | −2 | −1 | 3 | 3 |

**Przykład 13. Long butterfly 90/100/110 z call.** Koszt: $12-2\cdot5+2=4$ zł.

- Premia netto: zapłacone 4 zł.
- Maksymalny zysk: **6 zł**, przy cenie 100 zł.
- Maksymalna strata: **4 zł**, na obu skrajach.
- Próg rentowności: **94 zł** i **106 zł**.

Ogólnie: maksymalny zysk to $(K_2-K_1)-\text{koszt}$, a progi to $K_1+\text{koszt}$ i $K_3-\text{koszt}$. Ta sama strategia z put kosztuje $2-2\cdot5+12=4$ zł, czyli tyle samo.

**Przykład 14. Long condor 90/95/105/110 z call.** Koszt: $12-8-3+2=3$ zł.

- Premia netto: zapłacone 3 zł.
- Maksymalny zysk: **2 zł**, przy cenie od 95 do 105 zł.
- Maksymalna strata: **3 zł**, na obu skrajach.
- Próg rentowności: **93 zł** i **107 zł**.

Condor to butterfly z rozciągniętym środkiem: zysk jest niższy (2 zł zamiast 6 zł), ale osiągany w całym przedziale. **Short condor** i **short butterfly** zarabiają mało i tylko wtedy, gdy cena **wyjdzie** poza skrajne ceny wykonania.

**Przykład 15. Short condor.**

- Premia netto: otrzymane 3 zł.
- Maksymalny zysk: **3 zł**, na obu skrajach.
- Maksymalna strata: **2 zł**, przy cenie od 95 do 105 zł.
- Próg rentowności: **93 zł** i **107 zł**.

Odróżnij butterfly od krótkiego straddle: oba zarabiają na spokoju, ale butterfly ma **ograniczoną** stratę. Inaczej: long butterfly to short straddle z dokupioną ochroną po obu stronach.

## Spready proporcjonalne i kalendarzowe

**Spready proporcjonalne (ratio)**: sprzedajemy więcej opcji, niż kupujemy. **Backspread**: kupujemy więcej, niż sprzedajemy. Liczbowo pokazuje je kolejna lekcja.

**Spread kalendarzowy**: sprzedaż opcji krótszej i kupno dłuższej z tym samym $K$. Zarabia na szybszym ubytku wartości czasowej krótszej opcji.

| Nazwa | Typ opcji | Cena wykonania | Termin |
|---|---|---|---|
| **call calendar spread** | dwie call | ta sama | short krótsza, long dłuższa |
| **put calendar spread** | dwie put | ta sama | short krótsza, long dłuższa |
| **diagonal spread** | ten sam typ | **różne** | różne |
| spread pionowy (bull, bear) | ten sam typ | **różne** | ten sam |

**Przykład 16. Call calendar spread w liczbach.** Akcja 100 zł, $K=100$, zmienność 25%, stopa 0%. Wystawiony call 3-miesięczny jest wart 4,98 zł, a kupiony 6-miesięczny 7,04 zł (wycena Blacka-Scholesa).

1. Koszt netto: **2,06 zł**.
2. Po 3 miesiącach krótsza opcja wygasa, a dłuższej zostają 3 miesiące. Wynik po odsprzedaniu dłuższej:

| Cena po 3 miesiącach (zł) | 80 | 90 | 95 | 100 | 105 | 110 | 120 |
|---|---|---|---|---|---|---|---|
| Wynik | −1,89 | −0,74 | 0,70 | 2,92 | 0,93 | −0,38 | −1,62 |

3. Maksymalny zysk około 2,92 zł, gdy cena **stoi przy $K$**. Maksymalna strata to koszt netto, gdy cena odejdzie daleko w dowolną stronę.
4. Progi leżą w przybliżeniu przy 92,9 zł i 108,3 zł. Nie da się ich odczytać z samych cen wykonania, bo zależą od wartości czasowej opcji, która nadal żyje.

## Box spread

**Box spread**: bull call spread i bear put spread z tymi samymi cenami. Wypłata jest zawsze równa $K_2-K_1$, więc to syntetyczna lokata.

**Przykład 17. Long box 95/105.** Long call 95 (8 zł), short call 105 (3 zł), long put 105 (8 zł), short put 95 (3 zł). Koszt 10 zł.

| Cena końcowa (zł) | 85 | 95 | 100 | 105 | 120 |
|---|---|---|---|---|---|
| wypłata bull call | 0 | 0 | 5 | 10 | 10 |
| wypłata bear put | 10 | 10 | 5 | 0 | 0 |
| **razem** | **10** | **10** | **10** | **10** | **10** |

Przy zerowej stopie wynik to 0 zł: nie ma ani ryzyka, ani darmowego zysku. Przy stopie 6% i terminie rocznym box powinien kosztować $10/1{,}06=9{,}43$ zł. Gdyby kosztował 9 zł, dałby **1 zł** bez ryzyka, a odsetki od 9 zł to tylko 0,54 zł, więc byłby arbitraż.

## Pozycje syntetyczne

$$\text{long call}+\text{short put} = \text{long futures}\ (\text{to samo } K \text{ i termin})$$

$$\text{short call}+\text{long put} = \text{short futures}$$

| Cena końcowa (zł) | 80 | 90 | 100 | 110 | 120 |
|---|---|---|---|---|---|
| long call 100 | −5 | −5 | −5 | 5 | 15 |
| short put 100 | −15 | −5 | 5 | 5 | 5 |
| razem | −20 | −10 | 0 | 10 | 20 |
| long forward po 100 | −20 | −10 | 0 | 10 | 20 |

Ostatnie dwa wiersze są identyczne. To dlatego można zastępować jedną pozycję drugą przy składaniu strategii.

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

**Zadanie 5. Bear call spread.** Short call $K=40$ za 6 zł, long call $K=50$ za 2 zł.

1. Otrzymana premia netto: 4 zł, to maksymalny zysk przy cenie do 40 zł.
2. Maksymalna strata: $10-4=$ **6 zł** przy cenie od 50 zł.
3. Próg: $40+4=$ **44 zł**.

## Jak pyta o to KNF

- **„Strategia X polega na…”** Cztery opisy różnią się jednym słowem: zakup lub wystawienie, niższa lub wyższa cena, call lub put, ta sama lub różna cena. Przed przeczytaniem odpowiedzi zapisz budowę samodzielnie, np. „bear put: +P wyżej, −P niżej”.
- **„Takie pozycje to strategia…”** Policz ceny wykonania i terminy. Dwa terminy i jedna cena: calendar. Jedna cena, call i put: straddle, strip lub strap. Dwie ceny, ten sam typ: spread pionowy. Trzy ceny: butterfly. Cztery: condor.
- **Oczekiwania inwestora z opisu spółki.** Skreśl strategie zarabiające w złą stronę, potem ograniczone, jeśli inwestor chce maksymalizować zysk. Szczegóły są w następnej lekcji.

## Typowe błędy

### Pomyłka 1: rozpoznawanie kierunku po typie opcji

Zdający uważa, że spread z put musi zarabiać na spadku. Long put 95 i short put 105 zarabia jednak **na wzroście** (+5 zł od 105 zł), bo liczy się głównie droższa, wystawiona opcja. Kierunek wyznacza zasada: niższa cena kupiona to bull, wyższa kupiona to bear.

### Pomyłka 2: zamiana bull put spread z bear put spread

Pytania zestawiają oba opisy obok siebie. „Zakup put niżej, wystawienie put wyżej” to **bull**. Sprawdzenie liczbą: przy cenie 120 zł obie opcje wygasają. Kto dostał premię netto, ten zarobił na wzroście. Wyższy put jest droższy, więc jego **wystawca** dostał premię netto.

### Pomyłka 3: mylenie straddle ze strangle

Straddle ma **jedną** cenę wykonania, strangle **dwie**. W przykładach straddle kosztuje 10 zł i ma progi 90 i 110, a strangle 6 zł i progi 89 i 111. Podanie progów $95-3=92$ i $105+3=108$ to osobny błąd: trzeba odjąć i dodać **całą** premię 6 zł.

### Pomyłka 4: mylenie strip ze strap

„1 call i 2 put” to strip, „2 call i 1 put” to strap. Zły wybór odwraca oczekiwanie: przy spadku do 80 zł strip zarabia 25 zł, a strap tylko 5 zł.

### Pomyłka 5: jeden próg dla strip i strap

Dla strip o koszcie 15 zł zdający podaje progi 85 i 115. Górny jest dobry (jedna call), ale dolny to $100-15/2=$ **92,50 zł**, bo przy spadku pracują **dwie** opcje put. Premię dziel przez liczbę opcji pracujących po danej stronie.

### Pomyłka 6: pomijanie premii otrzymanej przy wystawieniu

W bull call spread z zadania 1 zdający liczy koszt 5 zł, a więc zysk 5 zł i próg 55 zł. Poprawnie koszt netto to $5-2=3$ zł, zysk **7 zł**, próg **53 zł**.

### Pomyłka 7: maksymalny zysk spreadu bez odjęcia kosztu

Szerokość spreadu 95/105 to 10 zł, więc bywa podawany zysk 10 zł. To wypłata. Zysk to $10-5=$ **5 zł**. Kontrola: maksymalny zysk i maksymalna strata muszą sumować się do szerokości spreadu.

### Pomyłka 8: mylenie condora z butterfly i wersji long z short

Cztery **różne** ceny to condor, trzy (środkowa podwójna) to butterfly. O słowie long decydują **skrajne** opcje: kupione to long. Opis „wystawienie najniższej, zakup dwóch środkowych, wystawienie najwyższej” to **short** condor.

### Pomyłka 9: long butterfly jako zakład na duży ruch

Słowo „long” kojarzy się z kupowaniem zmienności. Long straddle rzeczywiście ją kupuje, ale long butterfly i long condor zarabiają na **spokoju**. Przy cenie 120 zł nasz butterfly traci 4 zł.

### Pomyłka 10: calendar spread z różnymi cenami wykonania

Calendar wymaga **tej samej** ceny wykonania i **tego samego typu** opcji. Różna cena i różny termin to diagonal spread. Pułapka druga: kupuje się opcję **dłuższą**, a wystawia krótszą. Przy odwrotnym układzie upływ czasu działa przeciw Tobie.

### Pomyłka 11: covered call uważany za bezpieczną strategię

„Pokryty” brzmi jak „zabezpieczony”. Pokrycie chroni tylko przed skutkami **wzrostu**. Przy spadku akcji ze 100 do 60 zł covered call traci $40-3=$ **37 zł**, a protective put z naszych przykładów tylko 8 zł.

## Do zapamiętania

- Bull: kup niższe $K$, sprzedaj wyższe. Bear: odwrotnie. Niezależnie od call czy put.
- Bull call i bear put kosztują premię, bull put i bear call ją przynoszą.
- Spread pionowy: maksymalny zysk plus maksymalna strata równa się $K_2-K_1$.
- Long straddle i strangle zyskują na zmienności, short na spokoju.
- Straddle: jedno $K$. Strangle: dwa $K$.
- Strip: 1 call i 2 put (w dół). Strap: 2 call i 1 put (w górę).
- Butterfly i condor (long) to ograniczone zakłady na brak ruchu; skrajne ceny są kupione.
- Calendar: ta sama cena, wystawiona krótsza, kupiona dłuższa.
- Akcja + long put = profil long call. Akcja + short call = profil short put.
- Collar: akcja, long put niżej, short call wyżej.
- Box: wypłata zawsze $K_2-K_1$.
- Long call + short put (to samo $K$) = long forward.
