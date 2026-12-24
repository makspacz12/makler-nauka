---
tytul: "Analiza techniczna w praktyce"
dzial: "Materiały dodatkowe (spoza egzaminu)"
temat: "Analiza techniczna"
stan_prawny: "2026-12-24"
zrodla:
  - "opracowanie własne na podstawie powszechnej wiedzy z ekonomii i praktyki rynkowej"
---

# Analiza techniczna w praktyce

> **Materiał dodatkowy.** Zakres egzaminu nie wymienia analizy technicznej. Przydaje się w pracy tradera i na egzaminach takich jak CFA czy CMT.

## Na czym polega

Analiza techniczna bada wykres ceny i obrotu, a nie firmę. Trzy założenia: rynek dyskontuje wszystko, ceny poruszają się w trendach, historia się powtarza. Jej skuteczność jest sporna. Według słabej efektywności rynku przeszłe ceny nie pozwalają systematycznie zarabiać ponad przeciętnie.

| | Analiza techniczna | Analiza fundamentalna |
|---|---|---|
| Pytanie | kiedy i w którą stronę | co kupić i ile to jest warte |
| Dane | cena, obrót | sprawozdania, branża, gospodarka |
| Horyzont | zwykle od minut do miesięcy | zwykle lata |
| Słabość | uznaniowość, koszty częstych transakcji | długie czekanie, aż rynek przyzna rację |

Nawet kto w nią nie wierzy, powinien znać słownik. Klienci i komentatorzy używają go codziennie, a przy popularnych poziomach gromadzą się prawdziwe zlecenia.

## Świece

Świeca pokazuje **otwarcie, najwyższy, najniższy i zamknięcie**. Korpus wzrostowy: zamknięcie wyżej od otwarcia. Cienie to skrajne ceny. **Doji** ma prawie zerowy korpus i oznacza niezdecydowanie. **Młot** ma długi dolny cień po spadkach.

**Przykład 1. Odczytanie świecy.** Otwarcie 50 zł, minimum 46 zł, maksimum 51 zł, zamknięcie 50,80 zł. Korpus wzrostowy ma 0,80 zł, dolny cień 4 zł, górny 0,20 zł. Sprzedający zbili cenę o 4 zł, ale kupujący całość odrobili. Po serii spadków to **młot**. Ta sama świeca po długich wzrostach ma nazwę wisielec i bywa czytana jako ostrzeżenie. Kontekst zmienia znaczenie.

## Trend, wsparcie i opór

- **Trend wzrostowy**: coraz wyższe szczyty i dołki. Spadkowy: coraz niższe.
- **Wsparcie**: poziom, przy którym spadek się zatrzymywał. **Opór**: to samo dla wzrostu. Po przebiciu role często się zamieniają.
- Wybicie jest wiarygodniejsze przy **dużym obrocie**.

Skąd biorą się te poziomy? Z pamięci uczestników. Kto kupił po 40 zł i patrzył, jak kurs spada do 30 zł, chętnie sprzeda po 40 zł, żeby „wyjść na zero”. Wielu takich sprzedających tworzy opór.

**Sytuacja 2. Trend czy nie?** Kolejne dołki: 20, 22, 24 zł. Kolejne szczyty: 26, 29, 31 zł. Oba ciągi rosną, więc trend jest wzrostowy. Potem powstaje szczyt 30 zł i dołek 23 zł. Oba są niższe od poprzednich, więc definicja trendu wzrostowego przestała być spełniona, choć kurs wciąż jest wyżej niż na początku.

**Sytuacja 3. Zamiana ról.** Kurs trzy razy zatrzymał się na 60 zł, a potem wybił się na 64 zł przy obrocie dwa razy wyższym od średniej. Tydzień później wraca do 60 zł i odbija. Dawny opór stał się wsparciem: ci, którzy przegapili wybicie, kupują przy pierwszej okazji. Gdyby kurs zamknął się wyraźnie poniżej 60 zł, byłoby to **fałszywe wybicie** i ostrzeżenie dla kupujących.

## Formacje

| Odwrócenia trendu | Kontynuacji |
|---|---|
| głowa z ramionami, podwójny szczyt i dno | flaga, chorągiewka, prostokąt, trójkąt |

**Zasięg** formacji głowy z ramionami to odległość głowy od linii szyi, odłożona od miejsca wybicia.

Formacja jest gotowa dopiero po **wybiciu**. Trzy górki na wykresie bez przełamania linii szyi to tylko trzy górki.

## Wskaźniki

$$SMA_n = \frac{P_1+\dots+P_n}{n}$$

$$EMA_t = \alpha P_t+(1-\alpha)EMA_{t-1},\quad \alpha=\frac{2}{n+1}$$

$$RSI = 100-\frac{100}{1+\frac{\text{śr. wzrost}}{\text{śr. spadek}}}$$

| Wskaźnik | Odczyt |
|---|---|
| Średnie | cena nad średnią: trend wzrostowy. Szybka przecina wolną od dołu: sygnał kupna |
| **RSI** | powyżej 70 wykupienie, poniżej 30 wyprzedanie |
| **MACD** | różnica EMA 12 i EMA 26, porównywana z EMA 9 tej różnicy |
| **Wstęgi Bollingera** | SMA 20 ± 2 odchylenia standardowe |
| **ATR** | średni zakres wahań, przydatny przy ustawianiu zlecenia stop |

**Dywergencja**: cena robi nowy szczyt, a wskaźnik nie. Ostrzega przed osłabieniem trendu.

Wskaźniki dzielą się na **trendowe** (średnie, MACD), które działają, gdy rynek idzie w jedną stronę, i **oscylatory** (RSI), użyteczne w ruchu bocznym. Użycie oscylatora w silnym trendzie to najczęstsza przyczyna przedwczesnych decyzji.

**Zadanie 4. Prosta i wykładnicza średnia.** Zamknięcia: 10, 11, 12, 13, 19 zł. SMA z pięciu sesji: $65/5=$ **13 zł**. EMA(5): $\alpha=2/6=1/3$, wczorajsza EMA 12 zł, więc $\frac{1}{3}\cdot19+\frac{2}{3}\cdot12=$ **14,33 zł**. EMA szybciej reaguje na skok, ale daje też więcej fałszywych sygnałów.

**Zadanie 5. Stop według ATR.** Wejście 80 zł, ATR 1,50 zł. Stop w odległości dwóch ATR: $80-3=$ **77 zł**. Stop o 0,50 zł zostałby uruchomiony zwykłym wahaniem jednej sesji.

**Zadanie 6. Wstęgi.** SMA(20) 100 zł, odchylenie standardowe 3 zł. Wstęgi: **94 zł i 106 zł**. Zwężanie się wstęg oznacza spadek zmienności. Nie mówi, w którą stronę nastąpi następny ruch.

## Zadania z rozwiązaniem

**Zadanie 7.** Średni wzrost z 14 sesji 0,90 zł, średni spadek 0,30 zł. RSI?

$100-100/(1+3)=$ **75**. Wykupienie.

**Zadanie 8.** Głowa na 60 zł, linia szyi na 52 zł. Zasięg spadku po wybiciu: $52-8=$ **44 zł**.

**Zadanie 9. Koszty strategii.** System daje 40 transakcji rocznie, średnio +0,5% przed kosztami. Prowizja w obie strony 0,6% i poślizg 0,2%. Wynik na transakcję: $0{,}5-0{,}8=$ **−0,3%**. Dobry sygnał, a strategia traci około 12% rocznie.

## Typowe błędy

### Pomyłka 1: kupno tylko dlatego, że RSI spadł poniżej 30

„Wyprzedany, więc musi odbić”. W silnym trendzie spadkowym RSI może być niski tygodniami. Odczyt mówi o **tempie** niedawnych zmian, a nie o tym, że cena jest niska.

### Pomyłka 2: szukanie wskaźnika, który potwierdzi opinię

Po dodaniu dziesięciu wskaźników któryś zawsze powie „kupuj”. Większość z nich przetwarza **tę samą cenę**, więc trzy zgodne wskaźniki to nie trzy dowody.

### Pomyłka 3: test strategii bez kosztów

W zadaniu 9 koszty zamieniły zysk w stratę. Test musi zawierać prowizje, spread i poślizg, a także spółki, które zniknęły z giełdy.

### Pomyłka 4: formacja rozpoznana przed wybiciem

Ktoś widzi dwa ramiona i głowę, więc sprzedaje. Kurs odbija się od linii szyi i rośnie dalej. Bez **wybicia** nie ma sygnału.

### Pomyłka 5: linia wsparcia jako betonowa podłoga

Wsparcie to **strefa**, a nie konkretny grosz. Zlecenia stop ustawione tuż pod okrągłą liczbą często uruchamia krótkie zejście poniżej niej.

### Pomyłka 6: dopasowanie parametrów do przeszłości

Średnia 37-sesyjna wypadła najlepiej w ostatnich pięciu latach. To zwykle przypadek wybrany z setek prób. Sprawdź strategię na danych, których **nie użyto** do jej wyboru.

### Pomyłka 7: sygnał bez planu wyjścia

Wykres mówi, kiedy wejść, ale nie ile kupić. Bez stopu i wielkości pozycji nawet trafne sygnały mogą skończyć się stratą. O tym jest następna lekcja.

## Do zapamiętania

- Trend to ciąg szczytów i dołków.
- Wsparcie po przebiciu często staje się oporem.
- Obrót potwierdza wybicie.
- Formacja liczy się dopiero po wybiciu.
- RSI: 70 i 30, ale w trendzie może długo tam zostać.
- MACD: EMA 12 minus EMA 26, linia sygnału EMA 9.
- Bollinger: SMA 20 ± 2 odchylenia.
- ATR pomaga ustawić stop.
- Wskaźnik to przekształcona cena, a nie nowa informacja.
- Strategię ocenia się po kosztach i na nowych danych.
