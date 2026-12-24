---
tytul: "Certyfikaty strukturyzowane i warranty"
dzial: "Rynki i instrumenty finansowe"
temat: "Produkty strukturyzowane i warranty"
stan_prawny: "2026-12-24"
zrodla:
  - "Produkty inwestycyjne GPW, https://www.gpw.pl/pub/GPW/statystyki/Broszura_Produkty_Inwestycyjne_GPW.pdf"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
  - "DM BOŚ, zasady obrotu WATS, https://bossa.pl/edukacja/rynek-i-inwestycje/zasady-obrotu-gieldowego-wats/platforma-obrotu-1"
---

# Certyfikaty strukturyzowane i warranty

## Czym jest produkt strukturyzowany

To papier emitowany przez instytucję finansową, którego wypłata zależy według ustalonego wzoru od instrumentu bazowego. W środku jest zwykle obligacja i opcje. Zawsze istnieje **ryzyko kredytowe emitenta**: jego upadłość oznacza stratę nawet przy „100% ochrony kapitału”.

Na GPW notuje się je w **systemie animatora rynku** (HYBRID): od 9.05 do 16.50, bez aukcji otwarcia i zamknięcia. Dostępne są tylko zlecenia z limitem i STOP z limitem.

## Z ochroną kapitału

Budowa: obligacja zerokuponowa, która dorośnie do nominału, i opcja kupiona za resztę pieniędzy.

$$\text{budżet na opcję} = N-\frac{N\cdot\text{poziom ochrony}}{(1+r)^T}-\text{koszty}$$

$$\text{partycypacja} = \frac{\text{budżet na opcję}}{\text{cena opcji na cały nominał}}$$

Im wyższe stopy procentowe, tym tańsza obligacja i wyższa możliwa partycypacja. Ochrona działa **w dniu wykupu**, a nie w każdej chwili.

## Certyfikaty bez ochrony

| Rodzaj | Jak działa | Dla kogo |
|---|---|---|
| **Tracker (indeksowy)** | odwzorowuje instrument 1:1 | prosty dostęp do rynku |
| **Dyskontowy (discount)** | tańszy od instrumentu, ale zysk ograniczony (cap) | stabilizacja, lekki wzrost |
| **Bonusowy** | bonus, jeśli kurs nie dotknie bariery | stabilizacja |
| **Ekspresowy (express, autocall)** | kończy się wcześniej z kuponem, gdy w dniu obserwacji kurs jest powyżej poziomu | stabilizacja, lekki wzrost |
| **Odwrotnie zamienny (reverse convertible)** | wysoki kupon; przy spadku poniżej poziomu dostajesz akcje lub ich wartość | brak spadku |
| **Faktor** | stała dzienna dźwignia, np. x5, long lub short | krótki termin |
| **Turbo (knock-out)** | dźwignia, gaśnie po dotknięciu bariery | krótki termin |

Budowa z klocków: **dyskontowy** to instrument + short call (jak covered call). **Reverse convertible** to obligacja + short put.

## Certyfikat turbo

Emitent finansuje część ceny instrumentu. Ta część to **poziom finansowania** $F$, a $k$ to mnożnik (liczba jednostek na certyfikat).

$$\text{turbo long} = (S-F)\cdot k\qquad \text{turbo short} = (F-S)\cdot k$$

$$\text{dźwignia} = \frac{S\cdot k}{\text{cena certyfikatu}}$$

Dla instrumentu w obcej walucie dochodzi przeliczenie kursem. Po dotknięciu bariery certyfikat wygasa. Zostaje niewielka wartość rezydualna albo nic. Poziom finansowania codziennie się zmienia o koszt odsetek.

## Warranty

- **Warrant opcyjny**: papier emitowany przez instytucję finansową, działa jak long call lub long put. Inwestor może go tylko kupić, a później odsprzedać. Nie może być wystawcą.
- **Warrant subskrypcyjny**: emituje go sama spółka. Daje prawo objęcia **nowych** akcji, więc jego wykonanie rozwadnia akcjonariuszy.

## Zadania z rozwiązaniem

**Zadanie 1. Ochrona kapitału.** Nominał 1 000 zł, 100% ochrony, 3 lata, stopa 5%, koszty 20 zł. Roczna opcja na cały nominał kosztuje 160 zł za cały okres. Partycypacja?

1. Obligacja: $1\,000/1{,}05^3=863{,}84$ zł.
2. Na opcję zostaje 116,16 zł.
3. Partycypacja: **73%**.

**Zadanie 2. Turbo long.** Indeks 3 000 pkt, finansowanie 2 700 pkt, mnożnik 0,01.

1. Cena: $300\cdot0{,}01=$ **3,00 zł**.
2. Dźwignia: $30/3=$ **10**.
3. Indeks rośnie o 3% do 3 090: cena 3,90 zł, czyli **+30%**.

**Zadanie 3. Dyskontowy.** Akcja 100 zł, certyfikat 92 zł, cap 105 zł.

1. Maksymalny zysk: $105/92-1=$ **14,13%**.
2. Próg rentowności: 92 zł, czyli akcja może spaść o 8%.

**Zadanie 4. Reverse convertible.** Nominał 1 000 zł, kupon 12%, poziom wykonania 100% ceny początkowej. Akcja spada o 30%. Wynik?

$700+120-1\,000=$ **−180 zł**.

## Typowe błędy

- Uznanie ochrony kapitału za gwarancję przy upadłości emitenta.
- Oczekiwanie ochrony przed terminem wykupu.
- Mylenie warrantu opcyjnego (istniejące instrumenty, emitent finansowy) z subskrypcyjnym (nowe akcje, emituje spółka).
- Trzymanie faktorów i turbo jak zwykłych akcji.

## Do zapamiętania

- Strukturyzowany = obligacja + opcje + ryzyko emitenta.
- Dyskontowy: covered call. Reverse convertible: short put.
- Turbo gaśnie po dotknięciu bariery.
- Wyższe stopy ułatwiają budowę ochrony kapitału.
