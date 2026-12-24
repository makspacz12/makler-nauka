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

## Świece

Świeca pokazuje **otwarcie, najwyższy, najniższy i zamknięcie**. Korpus wzrostowy: zamknięcie wyżej od otwarcia. Cienie to skrajne ceny. **Doji** ma prawie zerowy korpus i oznacza niezdecydowanie. **Młot** ma długi dolny cień po spadkach.

## Trend, wsparcie i opór

- **Trend wzrostowy**: coraz wyższe szczyty i dołki. Spadkowy: coraz niższe.
- **Wsparcie**: poziom, przy którym spadek się zatrzymywał. **Opór**: to samo dla wzrostu. Po przebiciu role często się zamieniają.
- Wybicie jest wiarygodniejsze przy **dużym obrocie**.

## Formacje

| Odwrócenia trendu | Kontynuacji |
|---|---|
| głowa z ramionami, podwójny szczyt i dno | flaga, chorągiewka, prostokąt, trójkąt |

**Zasięg** formacji głowy z ramionami to odległość głowy od linii szyi, odłożona od miejsca wybicia.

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

## Zadania z rozwiązaniem

**Zadanie 1.** Średni wzrost z 14 sesji 0,90 zł, średni spadek 0,30 zł. RSI?

$100-100/(1+3)=$ **75**. Wykupienie.

**Zadanie 2.** Głowa na 60 zł, linia szyi na 52 zł. Zasięg spadku po wybiciu: $52-8=$ **44 zł**.

## Typowe błędy

- Kupowanie tylko dlatego, że RSI spadł poniżej 30. W silnym trendzie może długo tam zostać.
- Szukanie wskaźników, aż któryś potwierdzi opinię.
- Testowanie strategii bez kosztów i poślizgu.

## Do zapamiętania

- Trend to ciąg szczytów i dołków.
- Obrót potwierdza wybicie.
- Wskaźnik to przekształcona cena, a nie nowa informacja.
