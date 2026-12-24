---
tytul: "Stopa zwrotu, inflacja, podatek i dyskonto"
dzial: "Matematyka finansowa"
temat: "Stopy zwrotu i dyskonto"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Stopa zwrotu, inflacja, podatek i dyskonto

## Stopa zwrotu z inwestycji

Stopa zwrotu mówi, ile procent zarobiliśmy w stosunku do tego, co włożyliśmy. Liczy się do niej zmiana ceny oraz wszystko, co otrzymaliśmy po drodze, na przykład dywidenda $D$.

$$HPR = \frac{P_1 - P_0 + D}{P_0}$$

HPR (holding period return) to stopa za cały okres posiadania. W części podręczników HPR oznacza cały czynnik $1+$ stopa, a sama stopa nosi nazwę HPY (holding period yield). Przeczytaj w pytaniu definicję, zanim zaznaczysz odpowiedź.

Stopę za okres $t$ dni przeliczamy na rok:

$$r_{prosta} = HPR\cdot\frac{365}{t} \qquad r_{efektywna} = (1+HPR)^{365/t}-1$$

## Średnia arytmetyczna i geometryczna

Gdy mamy stopy z kilku lat, średnia arytmetyczna opisuje typowy pojedynczy rok, a geometryczna rzeczywiste średnie tempo wzrostu kapitału.

$$\bar r_A = \frac{r_1+r_2+\dots+r_n}{n}$$

$$\bar r_G = \sqrt[n]{(1+r_1)(1+r_2)\cdots(1+r_n)}-1$$

Średnia geometryczna nigdy nie przekracza arytmetycznej. Są równe tylko wtedy, gdy wszystkie stopy są jednakowe. Klasyczny przykład: +50%, a potem −50%. Średnia arytmetyczna wynosi 0%, ale ze 100 zł zostaje 75 zł, a średnia geometryczna to −13,40%.

## Realna stopa zwrotu

Stopa nominalna nie uwzględnia wzrostu cen. Realna mówi, o ile wzrosła siła nabywcza. Niech $i$ oznacza inflację.

$$r_{real} = \frac{1+r_{nom}}{1+i}-1$$

To równanie Fishera. Odejmowanie $r_{nom}-i$ jest tylko przybliżeniem i przy wyższej inflacji zawyża wynik.

## Wpływ podatku

W Polsce zyski kapitałowe osób fizycznych są obciążone podatkiem 19%. Jeżeli podatek $T$ pobiera się od każdej wypłaty odsetek lub przy każdej kapitalizacji, stopa po opodatkowaniu to:

$$r_{netto} = r\,(1-T)$$

Jeżeli podatek pobiera się raz, na końcu inwestycji, płacimy go od całego zysku:

$$FV_{netto} = PV + (FV - PV)(1-T)$$

Odroczenie podatku jest korzystne, bo kwota należna fiskusowi przez cały czas pracuje. Kolejność przy stopie realnej: najpierw podatek od zysku nominalnego, potem inflacja. Dlatego realna stopa po podatku może być ujemna mimo dodatniej stopy nominalnej.

## Dyskonto i stopa dyskonta

Dyskonto to różnica między wartością nominalną a ceną zapłaconą dziś. Stopa dyskonta $d$ odnosi zysk do **wartości nominalnej** $N$, a stopa zwrotu do **ceny** $P$. Przy bonach przyjmuje się zwykle bazę 360 dni.

$$P = N\left(1 - d\,\frac{t}{360}\right)$$

$$r = \frac{N-P}{P}\cdot\frac{360}{t}$$

Przy tym samym instrumencie $r > d$, bo ten sam zysk dzielimy przez mniejszą liczbę.

## Zadania z rozwiązaniem

**Zadanie 1.** Akcję kupiono po 50 zł, po roku otrzymano 2 zł dywidendy i sprzedano ją po 55 zł. Stopa zwrotu?

$(55-50+2)/50 =$ **14,00%**. Sama dywidenda dała 4%, a wzrost kursu 10%.

**Zadanie 2.** Fundusz osiągnął kolejno +20%, −10% i +15%. Podaj obie średnie.

1. Arytmetyczna: $(20-10+15)/3 =$ **8,33%**.
2. Iloczyn czynników: $1{,}20\cdot0{,}90\cdot1{,}15 = 1{,}2420$.
3. Geometryczna: pierwiastek trzeciego stopnia minus 1 = **7,49%**.

**Zadanie 3.** Lokata roczna 6%, podatek 19%, inflacja 4%. Jaka jest realna stopa po podatku?

1. Po podatku: $6\%\cdot0{,}81 = 4{,}86\%$.
2. Realnie: $1{,}0486/1{,}04-1 =$ **0,83%**.

**Zadanie 4.** Bon o nominale 10 000 zł, 91 dni do wykupu, stopa dyskonta 5% (baza 360). Podaj cenę i stopę rentowności.

1. Dyskonto: $10\,000\cdot0{,}05\cdot91/360 = 126{,}39$ zł.
2. Cena: **9 873,61 zł**.
3. Rentowność: $\frac{126{,}39}{9\,873{,}61}\cdot\frac{360}{91} =$ **5,06%**.

**Zadanie 5.** Wpłacasz 10 000 zł na 5 lat na 8% rocznie. Porównaj podatek pobierany co roku z podatkiem na końcu.

1. Co roku: $10\,000\,(1+0{,}08\cdot0{,}81)^5 =$ **13 688,01 zł**.
2. Na końcu: $10\,000 + (10\,000\cdot1{,}08^5-10\,000)\cdot0{,}81 =$ **13 801,56 zł**.

## Typowe błędy

- Użycie średniej arytmetycznej do policzenia wartości końcowej. Do tego służy tylko geometryczna.
- Dzielenie zysku przez cenę sprzedaży zamiast przez cenę zakupu.
- Mylenie stopy dyskonta ze stopą rentowności bonu.
- Odejmowanie inflacji, gdy zadanie wymaga dokładnego wyniku.

## Do zapamiętania

- Stopa zwrotu obejmuje zmianę ceny i otrzymane świadczenia.
- Średnia geometryczna jest mniejsza lub równa arytmetycznej.
- Stopa realna: dzielenie czynników, nie odejmowanie stóp.
- Podatek odroczony na koniec daje wyższy wynik niż pobierany co okres.
- Stopa dyskonta odnosi się do nominału, rentowność do ceny.
