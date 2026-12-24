---
tytul: "Opcje od podstaw: prawa, premia, wartość wewnętrzna i czasowa"
dzial: "Analiza instrumentów pochodnych"
temat: "Opcje"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Standard opcji na WIG20 (WATS, 6.2026), https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_opcje_WIG20_WATS_06.2026.pdf"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Opcje od podstaw: prawa, premia, wartość wewnętrzna i czasowa

## Prawo zamiast obowiązku

Nabywca opcji płaci **premię** i dostaje prawo. Wystawca premię otrzymuje i ma obowiązek.

| | Nabywca (long) | Wystawca (short) |
|---|---|---|
| **Call** (kupna) | prawo kupna po cenie $K$; liczy na wzrost | obowiązek sprzedaży po cenie $K$; liczy na brak wzrostu |
| **Put** (sprzedaży) | prawo sprzedaży po cenie $K$; liczy na spadek | obowiązek kupna po cenie $K$; liczy na brak spadku |

Nabywca ryzykuje tylko premię i nie wnosi depozytu. Wystawca wnosi depozyt zabezpieczający.

## Rodzaje opcji

- **Europejska**: wykonanie tylko w dniu wygaśnięcia.
- **Amerykańska**: wykonanie w dowolnym dniu do wygaśnięcia.
- **Bermudzka**: wykonanie w kilku ustalonych dniach.
- **Egzotyczne**, na przykład azjatyckie (rozliczane według średniej ceny), barierowe (powstają lub gasną po dotknięciu bariery), binarne (stała wypłata) i lookback (według najlepszej ceny z okresu).

**Opcje na WIG20 na GPW**: styl europejski, mnożnik 10 zł za punkt, rozliczenie pieniężne, wygaśnięcie w trzeci piątek miesiąca. Notuje się 3 najbliższe miesiące kalendarzowe i 3 kolejne miesiące z cyklu marzec, czerwiec, wrzesień, grudzień. Ostateczny kurs rozliczeniowy liczy się tak samo jak w kontraktach na WIG20.

## Wynik w dniu wygaśnięcia

$S_T$ to cena instrumentu bazowego, $K$ cena wykonania, a $c$ i $p$ premie.

$$\text{long call} = \max(S_T-K;\,0)-c$$

$$\text{long put} = \max(K-S_T;\,0)-p$$

Wystawca ma ten sam wynik ze znakiem przeciwnym. Próg rentowności: dla call $K+c$, dla put $K-p$.

| Pozycja | Maksymalny zysk | Maksymalna strata |
|---|---|---|
| long call | nieograniczony | premia |
| short call | premia | nieograniczona |
| long put | $K-p$ | premia |
| short put | premia | $K-p$ |

## Wartość wewnętrzna i czasowa

$$\text{premia} = \text{wartość wewnętrzna}+\text{wartość czasowa}$$

Wartość wewnętrzna to wynik natychmiastowego wykonania, nie mniejszy niż zero. Wartość czasowa to zapłata za szansę, że sytuacja się poprawi. Maleje do zera w dniu wygaśnięcia, najszybciej pod koniec.

| Stan | Call | Put |
|---|---|---|
| in the money (ITM, w cenie) | $S>K$ | $S<K$ |
| at the money (ATM, po cenie) | $S=K$ | $S=K$ |
| out of the money (OTM, poza ceną) | $S<K$ | $S>K$ |

Wartość czasowa jest największa przy opcji ATM.

## Co wpływa na premię

| Czynnik rośnie | Call | Put |
|---|---|---|
| cena instrumentu bazowego | rośnie | maleje |
| cena wykonania | maleje | rośnie |
| czas do wygaśnięcia | rośnie | rośnie (amerykańska zawsze, europejska zwykle) |
| zmienność | rośnie | rośnie |
| stopa wolna od ryzyka | rośnie | maleje |
| dywidenda | maleje | rośnie |

Zmienność podnosi cenę obu opcji, bo nabywca korzysta z dużych ruchów, a jego strata jest ograniczona.

**Zmienność historyczną** liczymy z przeszłych cen, a **zmienność implikowana** to ta, która wstawiona do modelu daje obserwowaną premię.

## Współczynniki greckie w skrócie

KNF pyta o nie prawie na każdym egzaminie. Każdy mierzy, jak premia reaguje na zmianę jednego czynnika.

| Współczynnik | Wrażliwość na zmianę |
|---|---|
| **delta** | ceny instrumentu bazowego |
| **gamma** | mierzy, jak szybko zmienia się sama delta |
| **theta** | czasu do wygaśnięcia |
| **vega** | zmienności instrumentu bazowego |
| **rho** | stopy procentowej wolnej od ryzyka |

Delta z dwóch cen to zmiana premii podzielona przez zmianę ceny. Gdy akcja drożeje o 2 zł, a opcja o 1,10 zł, delta wynosi około 0,55. Znaki i zabezpieczanie deltą opisuje lekcja o wycenie opcji.

## Zadania z rozwiązaniem

**Zadanie 1.** Kupujesz call na WIG20 z $K=3\,000$ za 65 pkt. Kurs rozliczeniowy to 3 110. Wynik?

1. Wypłata: $3\,110-3\,000=110$ pkt.
2. Zysk: $(110-65)\cdot10=$ **450 zł**. Próg rentowności: 3 065 pkt.

**Zadanie 2.** Akcja kosztuje 52 zł, call z $K=50$ zł kosztuje 4,30 zł, a put z $K=50$ zł kosztuje 1,60 zł. Podziel premie.

1. Call: wewnętrzna 2,00 zł, czasowa **2,30 zł**. Jest ITM.
2. Put: wewnętrzna 0 zł, czasowa **1,60 zł**. Jest OTM.

**Zadanie 3.** Wystawiasz put z $K=40$ zł za 2,50 zł, a akcja spada do 33 zł. Wynik?

$2{,}50-(40-33)=$ **−4,50 zł** na akcję.

## Typowe błędy

- Zapominanie o premii przy obliczaniu zysku.
- Mylenie mnożnika opcji (10 zł) z mnożnikiem kontraktu (20 zł).
- Ujemna wartość wewnętrzna. Najniższa możliwa to zero.
- Utożsamianie sprzedaży call z kupnem put. Obie pozycje zyskują na spadku, ale mają inny profil ryzyka.

## Do zapamiętania

- Nabywca: ograniczona strata. Wystawca: ograniczony zysk.
- Wzrost zmienności podnosi ceny call i put.
- Opcja OTM i ATM ma tylko wartość czasową.
- Progi rentowności: $K+c$ dla call, $K-p$ dla put.
