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

Przykłady liczbowe używają tego samego cennika co poprzednia lekcja: akcja i forward po 100 zł, stopa 0%.

| Cena wykonania | 90 | 95 | 100 | 105 | 110 |
|---|---|---|---|---|---|
| Call | 12 | 8 | 5 | 3 | 2 |
| Put | 2 | 3 | 5 | 8 | 12 |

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

Nachylenie mówi, ile złotych przybywa, gdy cena bazy rośnie o 1 zł. Nachylenie −1 przy niskich cenach oznacza więc **zysk przy spadku**.

Dwie strategie o tych samych nachyleniach we wszystkich przedziałach mają ten sam profil. Nachylenie 0 na skraju oznacza ograniczony wynik, a +1 lub −1 po prawej stronie zysk lub stratę bez granicy.

**Przykład 1. Long strap metodą nachyleń.** 2 long call i 1 long put z $K=100$.

1. Poniżej 100: $0+0-1=-1$. Przy spadku o 1 zł zarabia 1 zł.
2. Powyżej 100: $1+1+0=+2$. Przy wzroście o 1 zł zarabia 2 zł.
3. Nachylenia −1 i +2: strategia na duży ruch, z przewagą w górę i zyskiem bez granicy.

## Rotated spreads

| Strategia | Budowa | Nachylenia | Oczekiwanie |
|---|---|---|---|
| **Rotated bull spread** | short put $K_1$, long call $K_2$ | +1, 0, +1 | wyraźny wzrost |
| **Rotated bear spread** | long put $K_1$, short call $K_2$ | −1, 0, −1 | wyraźny spadek |

Skąd nazwa? Zwykły bull spread jest płaski na skrajach i rosnący w środku (0, +1, 0). Rotated bull ma odwrotnie: rośnie na skrajach, a w środku jest płaski (+1, 0, +1). W literaturze ta sama pozycja bywa nazywana *risk reversal* lub *long combo*.

Zwykły spread ogranicza i zysk, i stratę. Rotated spread tego **nie robi**. Rotated bull daje przy wzroście zysk bez granicy, ale przy spadku duże straty z wystawionej opcji put. Dlatego w pytaniach pojawia się inwestor „o dużym apetycie na ryzyko, chcący zmaksymalizować zysk”.

| Cena końcowa (zł) | 70 | 80 | 90 | 95 | 100 | 105 | 110 | 120 | 130 |
|---|---|---|---|---|---|---|---|---|---|
| rotated bull 95/110 | −24 | −14 | −4 | 1 | 1 | 1 | 1 | 11 | 21 |
| rotated bear 90/105 | 21 | 11 | 1 | 1 | 1 | 1 | −4 | −14 | −24 |
| bull call 95/110 (dla porównania) | −6 | −6 | −6 | −6 | −1 | 4 | 9 | 9 | 9 |

**Przykład 2. Rotated bull spread 95/110.** Short put 95 (+3 zł), long call 110 (−2 zł).

- Premia netto: otrzymane 1 zł.
- Maksymalny zysk: nieograniczony.
- Maksymalna strata: **94 zł**, gdy cena spadnie do zera.
- Próg rentowności: **94 zł**.

Porównaj przy cenie 130 zł: rotated bull +21 zł, bull call 95/110 tylko +9 zł. Przy cenie 70 zł: −24 zł wobec −6 zł. Większy zysk jest zapłatą za większe ryzyko.

**Przykład 3. Rotated bear spread 90/105.** Long put 90 (−2 zł), short call 105 (+3 zł).

- Premia netto: otrzymane 1 zł.
- Maksymalny zysk: **91 zł**, gdy cena spadnie do zera.
- Maksymalna strata: nieograniczona.
- Próg rentowności: **106 zł**.

Zysk na spadku ma naturalną granicę, bo cena nie spadnie poniżej zera, ale **sama strategia** go nie ogranicza. Strata przy wzroście granicy nie ma.

**Gdzie leży próg?** Zależy od znaku premii netto:

| | Premia netto otrzymana | Premia netto zapłacona |
|---|---|---|
| Rotated bull | $K_1-\text{premia}$ | $K_2+\text{koszt}$ |
| Rotated bear | $K_2+\text{premia}$ | $K_1-\text{koszt}$ |

> Wskazówka: bull call spread i bull put spread to wybór kogoś, kto chce ograniczyć ryzyko. Rotated bull spread to wybór kogoś, kto ryzyko akceptuje.

## Pozycje syntetyczne

Syntetyczna pozycja to inna droga do tego samego profilu. Wszystkie poniższe równości wynikają z jednej: long call + short put = long forward.

| Pozycja | Z czego ją złożyć | Nachylenia |
|---|---|---|
| synthetic long forward | long call + short put, to samo $K$ | +1, +1 |
| synthetic short forward | short call + long put, to samo $K$ | −1, −1 |
| synthetic long call | long forward (akcja) + long put | 0, +1 |
| synthetic long put | short forward + long call | −1, 0 |
| synthetic short put | long forward (akcja) + short call, czyli **covered call** | +1, 0 |
| synthetic short call | short forward + short put | 0, −1 |

**Protective put** i **portfolio insurance** to ta sama konstrukcja: instrument bazowy lub portfel i long put.

Jak odtworzyć tabelę bez uczenia się na pamięć: w syntetycznym **call** używasz **put**, a w syntetycznym **put** używasz **call**. Słowo long lub short w nazwie mówi, czy opcję **kupiono**, czy **wystawiono**. Forward dobierasz tak, by zgadzały się nachylenia: do call kierunek ten sam, do put przeciwny.

| Cena końcowa (zł) | 80 | 90 | 100 | 110 | 120 |
|---|---|---|---|---|---|
| long forward 100 + long put 100 | −5 | −5 | −5 | 5 | 15 |
| long call 100 | −5 | −5 | −5 | 5 | 15 |
| short forward 100 + long call 100 | 15 | 5 | −5 | −5 | −5 |
| long put 100 | 15 | 5 | −5 | −5 | −5 |
| long forward 100 + short call 100 | −15 | −5 | 5 | 5 | 5 |
| short put 100 | −15 | −5 | 5 | 5 | 5 |
| short forward 100 + short put 100 | 5 | 5 | 5 | −5 | −15 |
| short call 100 | 5 | 5 | 5 | −5 | −15 |

**Przykład 4. Synthetic long put.** Short forward po 100 zł i long call 100 za 5 zł.

- Premia netto: zapłacone 5 zł.
- Maksymalny zysk: **95 zł**, gdy cena spadnie do zera.
- Maksymalna strata: **5 zł**, przy cenie od 100 zł wzwyż.
- Próg rentowności: **95 zł**.

Wzrost do 120 zł: forward traci 20 zł, call wypłaca 20 zł, zostaje strata premii **5 zł**. Kupiona call jest polisą dla krótkiej pozycji.

**Przykład 5. Synthetic short call.** Short forward po 100 zł i short put 100 za 5 zł.

- Premia netto: otrzymane 5 zł.
- Maksymalny zysk: **5 zł**, przy cenie 100 zł i niższej.
- Maksymalna strata: nieograniczona.
- Próg rentowności: **105 zł**.

### Conversion, reversal i box

**Conversion**: long forward (lub akcja) z długą opcją put i krótką opcją call o tym samym $K$. Wszystkie nachylenia się znoszą i wynik jest stały. Strategia zarabia, gdy opcje są źle wycenione. Odwrotność to **reversal**: short forward, short put i long call.

$$\text{wynik conversion} = K-F_0+c-p$$

Wzór jest dokładny przy zerowej stopie. Przy dodatniej premię netto trzeba jeszcze powiększyć o odsetki do dnia wygaśnięcia.

**Przykład 6. Conversion z wyższą ceną wykonania.** Long forward po 100 zł, long put 105 za 8 zł, short call 105 za 3 zł.

| Cena końcowa (zł) | 80 | 100 | 105 | 120 |
|---|---|---|---|---|
| long forward 100 | −20 | 0 | 5 | 20 |
| long put 105 | 17 | −3 | −8 | −8 |
| short call 105 | 3 | 3 | 3 | −12 |
| conversion razem | 0 | 0 | 0 | 0 |

Wynik zawsze **0 zł**: $105-100+3-8=0$. Tak ma być, gdy ceny są prawidłowe. Gdyby call kosztował 4 zł, wynik wyniósłby **+1 zł** przy każdej cenie. Pułapka: cena kontraktu może być **niższa** niż cena wykonania opcji, jak tutaj, i nadal jest to conversion. Ważne, że obie opcje mają **tę samą** cenę wykonania.

**Przykład 7. Kiedy reversal.** Ceny z tabeli, ale call 100 kosztuje tylko 4 zł. Reversal: short forward po 100, short put 100 (+5), long call 100 (−4). Wynik: $100-100+5-4=$ **+1 zł** zawsze.

| | Forward | Put | Call | Zarabia, gdy |
|---|---|---|---|---|
| conversion | long | long | short | call za drogi wobec put |
| reversal | short | short | long | put za drogi wobec call |

**Long box**: long call $K_1$, short call $K_2$, long put $K_2$, short put $K_1$. Wypłata zawsze wynosi $K_2-K_1$. To syntetyczny long forward przy $K_1$ i syntetyczny short forward przy $K_2$. Od conversion różni się tym, że składa się z **samych opcji**.

## Spready proporcjonalne

| Strategia | Budowa | Kiedy zarabia |
|---|---|---|
| **Call ratio spread** | long call $K_1$, 2 × short call $K_2$ | cena blisko $K_2$; duża strata przy silnym wzroście |
| **Put ratio spread** | long put $K_2$, 2 × short put $K_1$ | cena blisko $K_1$; duża strata przy silnym spadku |
| **Call ratio backspread** | short call $K_1$, 2 × long call $K_2$ | silny wzrost, zysk bez granicy |
| **Put ratio backspread** | short put $K_2$, 2 × long put $K_1$ | silny spadek |

**Spread** oznacza przewagę opcji sprzedanych, a **backspread** przewagę kupionych. Kto ma więcej kupionych opcji, ten liczy na duży ruch.

We wszystkich czterech **podwójna opcja jest ta bardziej OTM**: dla call z **wyższą** ceną wykonania, dla put z **niższą**. To porządkuje całą rodzinę: podwójna wystawiona to spread, podwójna kupiona to backspread.

| Cena końcowa (zł) | 70 | 80 | 81 | 90 | 99 | 100 | 101 | 110 | 119 | 120 | 130 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| call ratio spread 100/110 | −1 | −1 | −1 | −1 | −1 | −1 | 0 | 9 | 0 | −1 | −11 |
| call ratio backspread 100/110 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | −9 | 0 | 1 | 11 |
| put ratio spread 90/100 | −11 | −1 | 0 | 9 | 0 | −1 | −1 | −1 | −1 | −1 | −1 |
| put ratio backspread 90/100 | 11 | 1 | 0 | −9 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |

**Przykład 8. Call ratio spread 100/110.** Long call 100 za 5 zł, 2 × short call 110 po 2 zł.

- Premia netto: zapłacone 1 zł.
- Maksymalny zysk: **9 zł**, przy cenie 110 zł.
- Maksymalna strata: nieograniczona.
- Próg rentowności: **101 zł** i **119 zł**.

Do 110 zł działa jak bull call spread. Powyżej zostaje druga, niepokryta wystawiona call i wynik spada o 1 zł za każdy 1 zł wzrostu. To **nie** jest strategia na silny wzrost.

**Przykład 9. Call ratio backspread 100/110.** Short call 100 za 5 zł, 2 × long call 110 po 2 zł.

- Premia netto: otrzymane 1 zł.
- Maksymalny zysk: nieograniczony.
- Maksymalna strata: **9 zł**, przy cenie 110 zł.
- Próg rentowności: **101 zł** i **119 zł**.

Najgorzej, gdy cena wzrośnie, ale za mało: dokładnie do 110 zł. Nachylenia: 0, −1, +1.

**Przykład 10. Put ratio spread 90/100.** Long put 100 za 5 zł, 2 × short put 90 po 2 zł.

- Premia netto: zapłacone 1 zł.
- Maksymalny zysk: **9 zł**, przy cenie 90 zł.
- Maksymalna strata: **81 zł**, gdy cena spadnie do zera.
- Próg rentowności: **81 zł** i **99 zł**.

**Przykład 11. Put ratio backspread 90/100.** Short put 100 za 5 zł, 2 × long put 90 po 2 zł.

- Premia netto: otrzymane 1 zł.
- Maksymalny zysk: **81 zł**, gdy cena spadnie do zera.
- Maksymalna strata: **9 zł**, przy cenie 90 zł.
- Próg rentowności: **81 zł** i **99 zł**.

Przy spadku do 70 zł: short put traci $30-5=25$ zł, dwa kupione put dają $2\cdot(20-2)=36$ zł. Razem **+11 zł**.

Wzory ogólne dla układu 1 do 2, gdzie $d=K_2-K_1$, a $n$ to premia netto **zapłacona** (ujemna, gdy otrzymana):

- call ratio spread: maksymalny zysk $d-n$ przy $K_2$, górny próg $K_2+(d-n)$,
- put ratio spread: maksymalny zysk $d-n$ przy $K_1$, dolny próg $K_1-(d-n)$,
- backspready: te same miejsca i progi, ale zysk zamienia się w stratę.

**Call calendar spread**: short call z krótszym terminem i long call z dłuższym, to samo $K$. Zarabia, gdy cena stoi blisko $K$. **Put calendar spread** ma tę samą budowę z opcji put.

## Krótkie wersje strategii na zmienność

| Strategia | Budowa | Zysk, gdy |
|---|---|---|
| short strangle | short put $K_1$, short call $K_2$ | cena między $K_1$ a $K_2$ |
| short strip | short call i 2 × short put, to samo $K$ | spokój; najgroźniejszy jest spadek |
| short strap | 2 × short call i short put, to samo $K$ | spokój; najgroźniejszy jest wzrost |
| short butterfly | odwrotność long butterfly | cena wychodzi poza skrajne $K$ |
| short condor | odwrotność long condor | cena wychodzi poza skrajne $K$ |

Short straddle, strangle, strip i strap mają zysk ograniczony do premii, a stratę bardzo dużą. Short butterfly i condor mają ograniczone obie strony.

| Cena końcowa (zł) | 80 | 90 | 95 | 100 | 105 | 110 | 120 |
|---|---|---|---|---|---|---|---|
| short strangle 95/105 | −9 | 1 | 6 | 6 | 6 | 1 | −9 |
| short strip 100 | −25 | −5 | 5 | 15 | 10 | 5 | −5 |
| short strap 100 | −5 | 5 | 10 | 15 | 5 | −5 | −25 |
| short butterfly 90/100/110 | 4 | 4 | −1 | −6 | −1 | 4 | 4 |

**Przykład 12. Short strip 100.** Short call i 2 × short put, po 5 zł.

- Premia netto: otrzymane 15 zł.
- Maksymalny zysk: **15 zł**, przy cenie 100 zł.
- Maksymalna strata: nieograniczona.
- Próg rentowności: **92,5 zł** i **115 zł**.

**Przykład 13. Short strap 100.** 2 × short call i short put, po 5 zł.

- Premia netto: otrzymane 15 zł.
- Maksymalny zysk: **15 zł**, przy cenie 100 zł.
- Maksymalna strata: nieograniczona.
- Próg rentowności: **85 zł** i **107,5 zł**.

Różnica między nimi: przy cenie 120 zł short strip traci 5 zł, a short strap 25 zł. Dlatego short strap jest najgorszym wyborem dla kogoś, kto oczekuje silnego wzrostu.

**Przykład 14. Short strangle 95/105.**

- Premia netto: otrzymane 6 zł.
- Maksymalny zysk: **6 zł**, przy cenie od 95 do 105 zł.
- Maksymalna strata: nieograniczona.
- Próg rentowności: **89 zł** i **111 zł**.

**Przykład 15. Short butterfly 90/100/110.**

- Premia netto: otrzymane 4 zł.
- Maksymalny zysk: **4 zł**, na obu skrajach.
- Maksymalna strata: **6 zł**, przy cenie 100 zł.
- Próg rentowności: **94 zł** i **106 zł**.

## Wszystkie strategie w jednej tabeli

Znak + oznacza opcję kupioną, − wystawioną, C to call, P to put, F to forward lub akcja.

| Strategia | Skład | Nachylenia od lewej | Zysk | Strata |
|---|---|---|---|---|
| bull call spread | +C $K_1$, −C $K_2$ | 0, +1, 0 | ograniczony | ograniczona |
| bull put spread | +P $K_1$, −P $K_2$ | 0, +1, 0 | ograniczony | ograniczona |
| bear call spread | −C $K_1$, +C $K_2$ | 0, −1, 0 | ograniczony | ograniczona |
| bear put spread | −P $K_1$, +P $K_2$ | 0, −1, 0 | ograniczony | ograniczona |
| rotated bull spread | −P $K_1$, +C $K_2$ | +1, 0, +1 | bez granicy | duża (spadek) |
| rotated bear spread | +P $K_1$, −C $K_2$ | −1, 0, −1 | duży (spadek) | bez granicy |
| long straddle | +C, +P | −1, +1 | bez granicy | premia |
| long strangle | +P $K_1$, +C $K_2$ | −1, 0, +1 | bez granicy | premia |
| long strip | +C, +2P | −2, +1 | bez granicy | premia |
| long strap | +2C, +P | −1, +2 | bez granicy | premia |
| call ratio spread | +C $K_1$, −2C $K_2$ | 0, +1, −1 | ograniczony | bez granicy |
| put ratio spread | −2P $K_1$, +P $K_2$ | +1, −1, 0 | ograniczony | duża (spadek) |
| call ratio backspread | −C $K_1$, +2C $K_2$ | 0, −1, +1 | bez granicy | ograniczona |
| put ratio backspread | +2P $K_1$, −P $K_2$ | −1, +1, 0 | duży (spadek) | ograniczona |
| long butterfly | +1, −2, +1 | 0, +1, −1, 0 | ograniczony | koszt |
| long condor | +1, −1, −1, +1 | 0, +1, 0, −1, 0 | ograniczony | koszt |
| portfolio insurance | +F, +P | 0, +1 | bez granicy | ograniczona |
| covered call | +F, −C | +1, 0 | ograniczony | duża (spadek) |
| conversion | +F, +P, −C | 0, 0 | stały wynik | stały wynik |

Wersje short mają wszystkie znaki odwrócone.

## Jak składać pozycje na egzaminie

1. Skreśl pary, które się znoszą, np. long put i short put o tym samym $K$ i terminie.
2. Zamień long call + short put (to samo $K$) na long forward, gdy to skraca zapis.
3. Zsumuj nachylenia w pozostałych przedziałach.
4. Porównaj wynik z tabelą strategii.

Gdy po skreśleniu zostaje forward (akcja) z opcją, zamień parę na opcję syntetyczną: **+F +P na +C**, **+F −C na −P**, **−F +C na +P**, **−F −P na −C**.

Najczęstsze pozycje wyjściowe i ich rozpisanie:

| Nazwa w treści | Rozpisz jako | Można zastąpić |
|---|---|---|
| portfolio insurance, protective put | +F, +P | +C |
| covered call | +F, −C | −P |
| synthetic long forward | +C, −P | +F |
| synthetic short call | −F, −P | −C |
| long straddle | +C, +P | |
| short strip | −C, −2P | |
| short strap | −2C, −P | |

Przydatne wyniki składania (wszystkie dodatki o tym samym terminie):

| Masz | Dodajesz | Zostaje |
|---|---|---|
| portfolio insurance $K$ | kolejny +P $K$ | long straddle |
| portfolio insurance $K_1$ | −2C $K_2$, +C $K_3$ | long butterfly |
| portfolio insurance $K_1$ | −F, −P $K_2$ | bull put spread |
| protective put $K_1$ | −P $K_1$, +P $K_2$, −C $K_2$ | conversion |
| covered call $K$ | kolejny −C $K$ | short straddle |
| long straddle $K$ | −C $K$, +F | portfolio insurance |
| long straddle $K_1$ | −C $K_1$, −C $K_2$ | rotated bear spread |
| short strip $K_1$ | +C $K_1$, +P $K_2$ | put ratio spread |
| synthetic short call $K_2$ | +F, +2P $K_1$ | put ratio backspread |
| synthetic long forward $K_1$ | +P $K_1$, −C $K_2$ | bull call spread |

Tej tabeli nie ucz się na pamięć. Zasłoń ostatnią kolumnę i wyprowadź każdy wiersz.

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

**Kolejność skreślania w pytaniach z opisem spółki:**

1. Ustal kierunek z treści (nowy duży kontrakt to wzrost, zakaz produktu lub wzrost kosztów to spadek). Branża nie ma znaczenia.
2. Skreśl strategie, które zarabiają na przeciwnym ruchu.
3. Skreśl te, które zarabiają na spokoju: long butterfly, long condor, short straddle, strangle, strip, strap, ratio spready.
4. Jeżeli inwestor ma „duży apetyt na ryzyko” i chce „zmaksymalizować zysk”, skreśl strategie o ograniczonym zysku: bull i bear spready.
5. Zostaje rotated spread albo strap (wzrost) lub strip (spadek).

**Sytuacja 1.** Oczekiwany silny wzrost. Do wyboru: long condor, bull put spread, bull call spread, rotated bull spread. Condor zarabia na spokoju, oba bull spready mają sufit zysku. Zostaje **rotated bull spread**.

**Sytuacja 2.** Oczekiwany silny wzrost. Do wyboru: call ratio spread, long strap, long butterfly, bull put spread. Call ratio spread przy silnym wzroście **traci**, butterfly traci, bull put ma sufit. Zostaje **long strap**.

**Sytuacja 3.** Oczekiwany silny spadek. Do wyboru: protective put, long butterfly, long strip, rotated bull spread. Protective put tylko chroni posiadane akcje i na spadku nie zarabia, rotated bull traci. Zostaje **long strip**, choć jest to strategia na zmienność: przy spadku pracują dwie put.

**Sytuacja 4.** Oczekiwany silny spadek. Do wyboru: short strip, rotated bear spread, call ratio backspread, long butterfly. Short strip traci podwójnie, call ratio backspread liczy na wzrost, a przy spadku zostaje najwyżej z niewielką premią. Zostaje **rotated bear spread**.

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

**Zadanie 6. Składanie do butterfly.** Masz akcję i long put 90. Wystawiasz 2 call 100 i kupujesz call 110.

1. +F i +P 90 to syntetyczny +C 90.
2. Zostaje +C 90, −2C 100, +C 110, czyli **long butterfly**.
3. Kontrola nachyleniami: poniżej 90: $1-1=0$; 90-100: $+1$; 100-110: $1-2=-1$; powyżej 110: $1-2+1=0$. Zgadza się z tabelą.

**Zadanie 7. Składanie do short straddle.** Covered call z $K=100$ i kolejny short call 100.

1. +F −C to syntetyczny −P.
2. −P i −C z tym samym $K$ to **short straddle**.
3. Dlaczego nie short strap? Obie wystawione call widać w treści, ale jedna z nich zużyła się na zamianę akcji w put. Nachylenia: $+1$ poniżej i $1-2=-1$ powyżej, jak w straddle. Short strap miałby $+1$ i $-2$.

**Zadanie 8. Składanie do put ratio spread.** Short strip $K=90$, dokupiony call 90 i put 100.

1. Short strip: −C 90, −2P 90.
2. +C 90 znosi −C 90. Zostaje −2P 90 i +P 100.
3. Podwójna opcja jest **wystawiona**, więc **put ratio spread**. Wyniki liczbowe są w przykładzie 10.

**Zadanie 9. Składanie do conversion.** Protective put z put 95, do tego short put 95, long put 105 i short call 105.

1. Put 95 się znoszą. Zostaje +F, +P 105, −C 105.
2. To **conversion**. Wynik przy forwardzie po 100: $105-100-8+3=$ **0 zł** przy każdej cenie.

## Jak pyta o to KNF

- **Nazwa z definicji i definicja z nazwy.** Zwróć uwagę na liczebniki: „dwóch opcji” kieruje do ratio, backspread, strip, strap lub butterfly.
- **Dobór do oczekiwań.** Sformułowanie „duży apetyt na ryzyko” i „zmaksymalizować zysk” eliminuje strategie z sufitem. Premie nie są podawane, bo do wyboru wystarcza kształt wyniku.
- **Składanie.** Treść jest długa, ale zawiera tylko trzy informacje: strategię wyjściową, dokładane pozycje i relację cen wykonania („taką samą”, „wyższą”, „niższą”). Wypisz je w jednej linii znakami plus i minus.
- „Minimalna liczba naturalna instrumentów” znaczy, że strategię wyjściową bierzesz w najprostszej postaci, np. straddle to jedna call i jedna put.

## Typowe błędy

### Pomyłka 1: rotated bull spread jako strategia o ograniczonym ryzyku

Zdający widzi słowo „bull spread” i przypisuje strategii sufit i podłogę. Tymczasem przy spadku do 70 zł nasz rotated bull traci **24 zł**, a bull call spread 6 zł. Rotated spread zawiera wystawioną opcję put bez zabezpieczenia.

### Pomyłka 2: mylenie ratio spread z backspread

„Zakup dwóch put niżej, wystawienie jednej wyżej” to **backspread**, bo przeważają kupione. Zły wybór odwraca wynik: przy cenie 90 zł put ratio spread zarabia 9 zł, a backspread **traci** 9 zł.

### Pomyłka 3: call ratio spread przy oczekiwanym silnym wzroście

W nazwie jest „call” i kupiona opcja, więc strategia wygląda na byczą. Przy cenie 130 zł traci jednak **11 zł**: long call daje +25 zł, a dwie wystawione po −18 zł. Zarabia tylko przy **umiarkowanym** wzroście do okolic $K_2$.

### Pomyłka 4: mylenie covered call z protective put

Covered call to **sprzedana call**, protective put to **kupiony put**. Zysk pierwszej jest ograniczony, a drugiej nie. Opis „zakup akcji oraz zakup opcji put” to portfolio insurance.

### Pomyłka 5: liczenie bez skreślenia par

Przy long straddle z dodanymi short call $K_1$ i short call $K_2$ zdający widzi trzy call i jeden put, więc szuka strapu. Po skreśleniu pary o tym samym $K_1$ zostają **dwie** opcje. Skreślaj najpierw, nazywaj potem.

### Pomyłka 6: skreślanie opcji o różnych cenach wykonania

Long put 95 i short put 105 to **nie** zero, tylko bull put spread (od −5 do +5 zł). Znoszą się wyłącznie pozycje o tym samym typie, terminie **i** cenie wykonania.

### Pomyłka 7: zapomniana zamiana akcji i opcji na opcję syntetyczną

Portfolio insurance z dokupionym put wygląda jak „akcja i dwa put”, czego nie ma na żadnej liście. Zamiana +F +P na +C daje +C +P, czyli **long straddle**. Gdy w odpowiedziach są same strategie opcyjne, a Tobie została akcja, zamień ją.

### Pomyłka 8: short strap zamiast short straddle

Covered call i dodatkowy short call to w zapisie +F −2C. Kto policzy tylko opcje call, wskaże short strap. Nachylenia pokazują +1 i −1, czyli **short straddle**. Przy 120 zł strata wynosi 10 zł, a w short strap byłoby 25 zł.

### Pomyłka 9: zamiana conversion z reversal

Conversion ma **long** forward. Reversal ma **short** forward. Zapamiętaj: conversion „zamienia” posiadany instrument w gotówkę o znanej kwocie. Jeżeli w treści jest zakup kontraktu, reversal odpada.

### Pomyłka 10: synthetic long put złożony z put

Nazwa sugeruje użycie put. Syntetyk zawsze używa opcji **drugiego** typu: short forward i **long call**. Sprawdzenie: przy spadku krótki forward zarabia, przy wzroście call pokrywa stratę, czyli profil kupionej put.

### Pomyłka 11: odwrócenie strony rotated bear

Budowa „long put niżej, short call wyżej” bywa mylona z „short put niżej, long call wyżej”. Pytaj, co zarabia: w wersji bear musi być **kupiony put**. W wersji bull **kupiona call**.

### Pomyłka 12: odrzucanie strip i strap, bo to strategie na zmienność

Zdający uważa, że przy jasnym oczekiwaniu spadku strip nie pasuje. Jeżeli pozostałe odpowiedzi zarabiają na wzroście lub spokoju, long strip jest **najlepszy z podanych**: przy 80 zł daje 25 zł. Wybierasz spośród czterech, a nie spośród wszystkich istniejących strategii.

## Do zapamiętania

- Rotated bull: short put niżej, long call wyżej. Rotated bear: long put niżej, short call wyżej.
- Rotated spread nie ma sufitu zysku ani podłogi straty.
- Ratio spread: więcej wystawionych. Backspread: więcej kupionych.
- W ratio podwójna jest opcja bardziej OTM: call wyżej, put niżej.
- Synthetic long forward: long call + short put.
- Portfolio insurance i protective put mają profil long call.
- Covered call ma profil short put.
- Synthetic long put: short forward + long call. Synthetic short call: short forward + short put.
- Conversion: long forward, long put, short call. Daje stały wynik niezależnie od ceny. Reversal odwrotnie.
- Short strap najgorzej znosi wzrost, short strip najgorzej znosi spadek.
- Silny wzrost i apetyt na ryzyko: rotated bull lub long strap. Silny spadek: rotated bear lub long strip.
- Call ratio spread, butterfly i condor nie są strategiami na silny ruch.
- Składanie: najpierw skreśl pary, potem zamień forward z opcją na syntetyk, na końcu dodaj nachylenia.
