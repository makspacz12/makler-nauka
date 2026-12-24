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

Najlepsza metoda nauki to rozkładanie na klocki. Kto zna wykres opcji i obligacji, sam odtworzy wypłatę każdego certyfikatu. Emitent robi to samo: kupuje klocki na rynku, dodaje marżę i sprzedaje całość jako jeden papier.

**Sytuacja 1. Dwa ryzyka.** Certyfikat na złoto ma emitenta w postaci banku. Złoto drożeje o 20%, bank upada. Posiadacz jest wierzycielem banku i może stracić, mimo że miał rację co do złota. Zawsze sprawdzaj dwie rzeczy: **od czego** zależy wypłata i **kto** ma ją wypłacić.

## Z ochroną kapitału

Budowa: obligacja zerokuponowa, która dorośnie do nominału, i opcja kupiona za resztę pieniędzy.

$$\text{budżet na opcję} = N-\frac{N\cdot\text{poziom ochrony}}{(1+r)^T}-\text{koszty}$$

$$\text{partycypacja} = \frac{\text{budżet na opcję}}{\text{cena opcji na cały nominał}}$$

Im wyższe stopy procentowe, tym tańsza obligacja i wyższa możliwa partycypacja. Ochrona działa **w dniu wykupu**, a nie w każdej chwili.

**Przykład 2. Wpływ stóp.** Nominał 1 000 zł, pełna ochrona, 3 lata, bez kosztów.

| Stopa | Cena obligacji | Budżet na opcję |
|---|---|---|
| 1% | 970,59 | 29,41 |
| 5% | 863,84 | 136,16 |
| 8% | 793,83 | 206,17 |

Przy stopie 1% nie ma za co kupić opcji. Dlatego w czasach niskich stóp produkty miały niską partycypację, długi okres albo tylko 90% ochrony.

**Zadanie 3. Ochrona częściowa.** Dane jak wyżej, stopa 5%, ochrona **90%**. Obligacja: $900/1{,}05^3=777{,}45$ zł. Budżet: **222,55 zł** zamiast 136,16 zł. Rezygnacja z 10% ochrony znacznie zwiększa udział w zyskach.

**Przykład 4. „Gwarancja kapitału” a inflacja.** Po 3 latach dostajesz 1 000 zł, a ceny wzrosły łącznie o 12%. Realnie masz $1\,000/1{,}12=892{,}86$ zł w dzisiejszych pieniądzach. Ochrona dotyczy kwoty **nominalnej**.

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

**Sytuacja 5. Bonusowy.** Akcja kosztuje 100 zł, bariera 75 zł, poziom bonusu 115 zł. Możliwe zakończenia:

- Akcja kończy na 95 zł i nigdy nie dotknęła 75 zł: wypłata **115 zł**.
- Akcja w trakcie spadła do 74 zł, a kończy na 95 zł: bonus przepadł, wypłata **95 zł**.
- Akcja kończy na 130 zł (bez górnego limitu): wypłata **130 zł**.

Jedno dotknięcie bariery wystarczy, nawet na chwilę i nawet jeśli kurs potem wróci.

**Przykład 6. Faktor przy wahaniach.** Certyfikat x5 long kosztuje 100 zł. Indeks rośnie o 4%, a następnego dnia spada o 4%. Certyfikat: $100\cdot1{,}20\cdot0{,}80=$ **96 zł**, choć indeks stracił tylko 0,16%. Im dłużej trzyma się faktor na wahającym się rynku, tym więcej ginie.

## Certyfikat turbo

Emitent finansuje część ceny instrumentu. Ta część to **poziom finansowania** $F$, a $k$ to mnożnik (liczba jednostek na certyfikat).

$$\text{turbo long} = (S-F)\cdot k\qquad \text{turbo short} = (F-S)\cdot k$$

$$\text{dźwignia} = \frac{S\cdot k}{\text{cena certyfikatu}}$$

Dla instrumentu w obcej walucie dochodzi przeliczenie kursem. Po dotknięciu bariery certyfikat wygasa. Zostaje niewielka wartość rezydualna albo nic. Poziom finansowania codziennie się zmienia o koszt odsetek.

| | Turbo long | Opcja call kupiona |
|---|---|---|
| Wpływ zmienności na cenę | znikomy | duży |
| Upływ czasu | koszt finansowania | utrata wartości czasowej |
| Chwilowy duży spadek | **wygasa po dotknięciu bariery** | żyje do terminu, może odzyskać wartość |

## Warranty

- **Warrant opcyjny**: papier emitowany przez instytucję finansową, działa jak long call lub long put. Inwestor może go tylko kupić, a później odsprzedać. Nie może być wystawcą.
- **Warrant subskrypcyjny**: emituje go sama spółka. Daje prawo objęcia **nowych** akcji, więc jego wykonanie rozwadnia akcjonariuszy.

| | Warrant opcyjny | Warrant subskrypcyjny | Opcja giełdowa |
|---|---|---|---|
| Kto wystawia | instytucja finansowa | spółka | każdy inwestor z depozytem |
| Czego dotyczy | akcje już istniejące, indeksy, waluty | akcje **nowej emisji** | indeks lub akcje |
| Liczba akcji spółki po wykonaniu | bez zmian | **rośnie** | bez zmian |
| Ryzyko emitenta | tak | dotyczy spółki | izba rozliczeniowa |

**Zadanie 7. Rozwodnienie.** Spółka ma 10 mln akcji po 50 zł i wydała warranty subskrypcyjne na 1 mln akcji po 30 zł. Po wykonaniu wszystkich: wartość spółki $500+30=530$ mln zł, akcji 11 mln, cena teoretyczna **48,18 zł**. Wykonanie warrantów opcyjnych na te same akcje nie zmieniłoby liczby akcji ani ich wartości.

## Zadania z rozwiązaniem

**Zadanie 8. Ochrona kapitału.** Nominał 1 000 zł, 100% ochrony, 3 lata, stopa 5%, koszty 20 zł. Trzyletnia opcja na cały nominał kosztuje 160 zł. Partycypacja?

1. Obligacja: $1\,000/1{,}05^3=863{,}84$ zł.
2. Na opcję zostaje 116,16 zł.
3. Partycypacja: **73%**.
4. Jeśli indeks wzrośnie o 40%, wypłata wyniesie około $1\,000+0{,}726\cdot400=1\,290$ zł.

**Zadanie 9. Turbo long.** Indeks 3 000 pkt, finansowanie 2 700 pkt, mnożnik 0,01.

1. Cena: $300\cdot0{,}01=$ **3,00 zł**.
2. Dźwignia: $30/3=$ **10**.
3. Indeks rośnie o 3% do 3 090: cena 3,90 zł, czyli **+30%**.
4. Indeks spada o 3% do 2 910: cena 2,10 zł, czyli **−30%**.

**Zadanie 10. Dyskontowy.** Akcja 100 zł, certyfikat 92 zł, cap 105 zł.

1. Maksymalny zysk: $105/92-1=$ **14,13%**.
2. Próg rentowności: 92 zł, czyli akcja może spaść o 8%.
3. Akcja kończy na 130 zł: certyfikat nadal daje **105 zł**, a akcjonariusz zarabia 30%.

**Zadanie 11. Reverse convertible.** Nominał 1 000 zł, kupon 12%, poziom wykonania 100% ceny początkowej. Akcja spada o 30%. Wynik?

$700+120-1\,000=$ **−180 zł**. Gdyby akcja wzrosła o 50%, zysk to nadal tylko kupon: **120 zł**.

## Jak pyta o to KNF

W latach 2022–2026 osobnych pytań w tym temacie nie było. Pokrewne wątki pojawiają się tak:

- **Prawo**: warrant subskrypcyjny jako papier wartościowy, większość potrzebna do jego emisji, instrumenty dopuszczone na OTF.
- **Strategie opcyjne**: covered call i short put, czyli klocki certyfikatu dyskontowego i reverse convertible.
- **Obligacje**: wycena zerokuponowa potrzebna do obliczenia budżetu na opcję.

Jeśli w treści pojawi się nieznany certyfikat, narysuj wypłatę na koniec: poniżej bariery, w środku i powyżej. Potem dobierz klocki.

## Typowe błędy

### Pomyłka 1: 100% ochrony kapitału jak lokata z gwarancją

Lokaty w banku obejmuje system gwarantowania depozytów. Produktu strukturyzowanego w formie papieru wartościowego **nie obejmuje**. Ochronę obiecuje emitent, więc jest tyle warta, co jego wypłacalność.

### Pomyłka 2: ochrona w każdym momencie

Po roku kurs certyfikatu może wynosić 930 zł, choć ochrona to 1 000 zł. Dzieje się tak, gdy stopy wzrosną i obligacja w środku stanieje. Pełną kwotę daje dopiero **dzień wykupu**. Kto musi sprzedać wcześniej, sprzedaje po cenie rynkowej.

### Pomyłka 3: warrant opcyjny i subskrypcyjny jako to samo

Oba dają prawo do akcji po ustalonej cenie. Zapytaj, kto wystawił i skąd wezmą się akcje. **Spółka i nowe akcje**: subskrypcyjny, jest rozwodnienie. **Bank i akcje z rynku** (lub gotówka): opcyjny, rozwodnienia nie ma.

### Pomyłka 4: certyfikat dyskontowy jako okazja

„92 zł zamiast 100 zł, czysty zysk 8 zł”. Zniżka jest **zapłatą za rezygnację** z zysku powyżej 105 zł. To ta sama premia, którą dostaje wystawca opcji call. Przy silnym wzroście akcja jest lepsza.

### Pomyłka 5: dźwignia turbo stała w czasie

W zadaniu 9 dźwignia to 10. Po wzroście indeksu do 3 090 spada do $30{,}9/3{,}9\approx7{,}9$, a po spadku do 2 910 rośnie do $29{,}1/2{,}1\approx13{,}9$. Stałą dzienną dźwignię ma **faktor**, a nie turbo. Im bliżej bariery, tym większa dźwignia turbo.

### Pomyłka 6: przeczekanie spadku na turbo

Inwestor uważa, że indeks wróci, i spokojnie czeka. Certyfikat po dotknięciu bariery **przestaje istnieć**, więc powrót indeksu nic już nie da. Akcje można przeczekać, turbo nie.

### Pomyłka 7: wysoki kupon reverse convertible jako wysoka obligacja

Kupon 12% przy stopach 5% nie bierze się z hojności. Siedem punktów to **premia za wystawioną opcję put**. W zadaniu 11 spadek o 30% dał stratę 18%. Maksymalny zysk jest znany z góry, a strata może objąć prawie cały kapitał.

### Pomyłka 8: niższe stopy ułatwiają ochronę kapitału

Skoro niskie stopy „pomagają giełdzie”, to pewnie i produktom. Odwrotnie: przy niskich stopach obligacja jest droga i na opcję prawie nic nie zostaje. W przykładzie 2 budżet spada z 136 zł do 29 zł.

### Pomyłka 9: pominięte dywidendy i waluta

Tracker na indeks cenowy nie daje dywidend, które dostaje właściciel akcji. Certyfikat na instrument w dolarach zmienia się także z kursem dolara, chyba że ma zabezpieczenie walutowe. Sprawdź oba punkty w warunkach emisji.

## Do zapamiętania

- Strukturyzowany = obligacja + opcje + ryzyko emitenta.
- Ochrona kapitału działa w dniu wykupu i tylko nominalnie.
- Budżet na opcję: nominał minus wartość obecna chronionej kwoty minus koszty.
- Wyższe stopy ułatwiają budowę ochrony kapitału.
- Dyskontowy: covered call. Reverse convertible: obligacja i short put.
- Bonusowy: jedno dotknięcie bariery kasuje bonus.
- Faktor ma stałą dźwignię dzienną, turbo zmienną.
- Turbo gaśnie po dotknięciu bariery.
- Warrant opcyjny: instytucja finansowa, bez rozwodnienia.
- Warrant subskrypcyjny: spółka, nowe akcje, rozwodnienie.
- Na GPW: system animatora rynku, 9.05–16.50, zlecenia z limitem.
