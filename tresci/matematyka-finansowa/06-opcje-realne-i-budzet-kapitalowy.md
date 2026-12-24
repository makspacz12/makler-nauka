---
tytul: "Projekty inwestycyjne w praktyce: konflikt rankingów, budżet kapitałowy i opcje realne"
dzial: "Matematyka finansowa"
temat: "Ocena inwestycji"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Projekty inwestycyjne w praktyce: konflikt rankingów, budżet kapitałowy i opcje realne

Ta lekcja zakłada znajomość NPV, IRR, MIRR i PI z poprzedniej. Zagadnienia z tej strony wracają na egzaminie w pytaniach teoretycznych.

## Profil NPV

Profil NPV to wykres pokazujący NPV projektu przy różnych kosztach kapitału. Dla projektu konwencjonalnego linia opada. Oś poziomą przecina w punkcie IRR.

- Im **bardziej stromy** profil, tym mocniej NPV reaguje na zmianę stopy. Strome profile mają projekty, w których wpływy przychodzą późno.
- Punkt przecięcia dwóch profili to stopa, przy której oba projekty mają równe NPV. Znajdziesz ją, licząc IRR z **różnicy przepływów** obu projektów.

## Kiedy NPV i IRR wskazują inny projekt

Przy projektach niezależnych oba kryteria dają tę samą decyzję. Przy **wykluczających się** może powstać konflikt. Są dwie przyczyny:

1. **Skala**: projekty mają różne nakłady. Mały projekt może mieć wysoką IRR, ale zarabia mało złotych.
2. **Rozłożenie w czasie**: jeden projekt daje wpływy szybko, drugi późno.

Konflikt pojawia się tylko wtedy, gdy koszt kapitału jest **niższy** od stopy przecięcia profili. Wybieramy projekt o wyższym NPV.

PI też jest miarą względną, tak jak IRR. Przy różnych nakładach może wskazać inny projekt niż NPV. Gdy $PI=1$, to $NPV=0$ i projekt nie zmienia wartości firmy.

## Projekty o różnej długości

Nie wolno wprost porównać NPV projektu trzyletniego z sześcioletnim. Są dwa sposoby:

- **Łańcuch odtworzeń**: powtarzamy projekty aż do wspólnego okresu (krótszy dwa razy) i porównujemy łączne NPV.
- **Równoważna renta roczna (EAA)**: zamieniamy NPV każdego projektu na stałą kwotę roczną.

$$EAA = NPV\cdot\frac{k}{1-(1+k)^{-n}}$$

Obie metody zakładają, że projekt rzeczywiście da się powtórzyć na tych samych warunkach.

## Optymalny budżet kapitałowy

Firma ma zwykle wiele projektów i coraz droższy kapitał.

- **Harmonogram możliwości inwestycyjnych (IOS)**: projekty ułożone od najwyższej IRR do najniższej. Linia **opada**.
- **Krańcowy koszt kapitału (MCC)**: koszt kolejnej pozyskanej złotówki. Linia **rośnie**, bo po wyczerpaniu zysku zatrzymanego trzeba emitować droższe akcje.
- **Przecięcie IOS i MCC** wyznacza optymalny budżet kapitałowy. Realizujemy projekty, których IRR leży nad MCC.

**Racjonowanie kapitału** to sytuacja, w której firma nie może zrealizować wszystkich opłacalnych projektów:

- **miękkie**: ograniczenie wewnętrzne, np. limit ustalony przez zarząd,
- **twarde**: ograniczenie zewnętrzne, np. banki nie chcą pożyczyć więcej.

Wybieramy wtedy zestaw o najwyższym łącznym NPV mieszczący się w limicie. Pomaga ranking według PI.

## Jak uwzględnić ryzyko projektu

| Metoda | Na czym polega |
|---|---|
| Analiza wrażliwości | zmieniamy **jedną** zmienną i patrzymy na NPV |
| Analiza scenariuszy | zmieniamy kilka zmiennych naraz, np. wariant zły, bazowy i dobry |
| Symulacja Monte Carlo | losujemy wiele kombinacji i otrzymujemy rozkład NPV |
| Drzewo decyzyjne | rozpisujemy kolejne decyzje i zdarzenia z prawdopodobieństwami |
| Stopa z premią za ryzyko | ryzyko zwiększa stopę dyskontową |
| Równoważnik pewności | ryzyko **zmniejsza przepływy**, a dyskontujemy stopą wolną od ryzyka |

## Opcje realne (rzeczywiste)

Klasyczne NPV zakłada, że raz podjętej decyzji nikt nie zmieni. W praktyce menedżer może poczekać, rozbudować zakład albo go zamknąć. To prawo, a nie obowiązek, więc działa jak **opcja**.

$$\text{wartość projektu z elastycznością} = NPV + \text{wartość opcji realnych}-\text{koszt ich utrzymania}$$

| Opcja realna | Odpowiednik finansowy |
|---|---|
| odroczenia (poczekaj z inwestycją) | amerykański **call** |
| rozszerzenia skali | **call** |
| zmniejszenia skali | **put** |
| porzucenia (sprzedaj majątek projektu) | **put** |
| czasowego zamknięcia i ponownego uruchomienia | **put i call** |
| złożona (jedna opcja daje prawo do następnej) | opcja na opcję |

Przy opcji odroczenia:

| Element opcji | W projekcie |
|---|---|
| cena instrumentu bazowego | wartość bieżąca **wpływów** z projektu (nie NPV) |
| cena wykonania | nakład inwestycyjny |
| czas do wygaśnięcia | jak długo można czekać |
| zmienność | niepewność wpływów |
| dywidenda | wpływy utracone przez czekanie |

Co warto wiedzieć:

- Najczęściej są to opcje **amerykańskie**, bo decyzję można podjąć w dowolnej chwili.
- Wykonuje się je tylko wtedy, gdy jest to korzystne dla posiadacza.
- Większa niepewność **podnosi** wartość opcji realnej.
- Trudniej je wycenić niż opcje finansowe: instrument bazowy zwykle nie jest notowany, a na wynik wpływa także ryzyko specyficzne projektu.
- Projekt z ujemnym NPV może być opłacalny, jeśli zawiera wartościową opcję.

## Zadania z rozwiązaniem

**Zadanie 1. PI i NPV.** PI projektu wynosi 1,25, a NPV 50 000 zł. Ile wynosi nakład i wartość bieżąca wpływów?

1. $NPV=(PI-1)\cdot\text{nakład}$, więc nakład to $50\,000/0{,}25=$ **200 000 zł**.
2. Wartość wpływów: **250 000 zł**.

**Zadanie 2. Konflikt rankingów.** Projekt A: nakład 100, wpływ po roku 130. Projekt B: nakład 200, wpływ po roku 250 (tys. zł). Koszt kapitału 10%.

1. IRR: A 30%, B 25%.
2. NPV: A 18,18, B 27,27 tys. zł.
3. Wybieramy **B**, mimo niższej IRR.
4. Stopa przecięcia: różnica przepływów to $-100$ i $+120$, więc **20%**. Koszt kapitału jest niższy, stąd konflikt.

**Zadanie 3. Różna długość.** $k=10\%$. Projekt X: 2 lata, NPV 20 000 zł. Projekt Y: 4 lata, NPV 32 000 zł.

1. Łańcuch: X powtórzony da $20\,000+20\,000/1{,}1^2=$ 36 528,93 zł.
2. To więcej niż 32 000 zł, więc wybieramy **X**.
3. Sprawdzenie rentą: X 11 523,81 zł rocznie, Y 10 095,07 zł rocznie.

**Zadanie 4. Drzewo decyzyjne i opcja porzucenia.** Nakład 100. Po roku z równym prawdopodobieństwem projekt jest wart 160 albo 50. W złym wariancie majątek można sprzedać za 80. Stopa 10%.

1. Bez opcji: $(0{,}5\cdot160+0{,}5\cdot50)/1{,}1-100=$ −4,55.
2. Z opcją: $(0{,}5\cdot160+0{,}5\cdot80)/1{,}1-100=$ 9,09.
3. Wartość opcji (dla uproszczenia przy tej samej stopie): **13,64**. Projekt z odrzuconego staje się opłacalny.

## Typowe błędy

- Uznanie, że instrumentem bazowym opcji realnej jest NPV projektu. Jest nim wartość bieżąca wpływów.
- Traktowanie niepewności jako czegoś, co obniża wartość opcji realnej. Jest odwrotnie.
- Zamiana kierunków: IOS opada, MCC rośnie.
- Mylenie racjonowania miękkiego (wewnętrzne) z twardym (zewnętrzne).
- Mylenie analizy wrażliwości (jedna zmienna) z analizą scenariuszy (kilka naraz).

## Do zapamiętania

- Konflikt NPV i IRR wynika ze skali albo z rozłożenia wpływów w czasie. Decyduje NPV.
- Optymalny budżet: przecięcie IOS i MCC.
- Odroczenie i rozszerzenie to call, zmniejszenie skali i porzucenie to put.
- Opcje realne są zwykle amerykańskie, a niepewność zwiększa ich wartość.
- Równoważnik pewności: mniejsze przepływy, stopa wolna od ryzyka.
