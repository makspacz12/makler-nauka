---
tytul: "Instrumenty pochodne od podstaw: hedging, spekulacja, arbitraż i krótka sprzedaż"
dzial: "Analiza instrumentów pochodnych"
temat: "Podstawy instrumentów pochodnych"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Instrumenty pochodne od podstaw: hedging, spekulacja, arbitraż i krótka sprzedaż

## Czym jest instrument pochodny

To umowa, której wartość zależy od ceny czegoś innego. To „coś” nazywa się instrumentem bazowym. Może nim być akcja, indeks, waluta, obligacja, stopa procentowa lub towar.

| Rodzaj | Kto ma prawo | Kto ma obowiązek |
|---|---|---|
| Kontrakt terminowy (futures, forward), swap | nikt nie ma wyboru | obie strony |
| Opcja | nabywca | wystawca |

Podstawowe pojęcia:

- **pozycja długa (long)**: strona kupująca, zyskuje na wzroście ceny instrumentu bazowego,
- **pozycja krótka (short)**: strona sprzedająca, zyskuje na spadku,
- **rozliczenie pieniężne**: strony wypłacają sobie tylko różnicę,
- **dostawa fizyczna**: instrument bazowy naprawdę zmienia właściciela,
- **dźwignia finansowa**: wpłacasz tylko część wartości, więc zysk i strata liczone od wpłaty są zwielokrotnione,
- **liczba otwartych pozycji (LOP)**: liczba istniejących kontraktów. Każdy ma jedną stronę długą i jedną krótką, więc LOP liczy je raz.

Rynek terminowy jest **grą o sumie zerowej** (przed kosztami): zysk jednej strony jest stratą drugiej.

## Hedging, czyli zabezpieczenie

Celem jest ograniczenie ryzyka, które już istnieje. Zajmuje się pozycję odwrotną do posiadanej.

- **Hedging krótki** (sprzedaż kontraktu): dla kogoś, kto ma aktywa i boi się spadku ceny. Przykład: eksporter, który za 3 miesiące dostanie euro.
- **Hedging długi** (kupno kontraktu): dla kogoś, kto będzie kupował i boi się wzrostu ceny. Przykład: importer płacący w dolarach.

Zabezpieczenie rzadko jest doskonałe. Zostaje **ryzyko bazy**:

$$\text{baza} = \text{cena spot}-\text{cena kontraktu}$$

Część autorów definiuje bazę odwrotnie, więc sprawdź definicję w zadaniu.

## Spekulacja

Celem jest zysk z przewidywanej zmiany ceny. Spekulant świadomie przyjmuje ryzyko, którego hedger chce się pozbyć, i zapewnia płynność.

## Arbitraż

To zysk bez ryzyka i bez angażowania własnego kapitału, z różnicy cen tego samego ryzyka w dwóch miejscach. Arbitrażyści swoimi transakcjami tę różnicę likwidują, dlatego wyceny opierają się na **braku możliwości arbitrażu**.

- **Cash-and-carry**: kontrakt jest za drogi. Kup instrument bazowy za pożyczone pieniądze i sprzedaj kontrakt.
- **Reverse cash-and-carry**: kontrakt jest za tani. Sprzedaj krótko instrument bazowy, ulokuj pieniądze i kup kontrakt.

**Odmiany arbitrażu z pytań egzaminacyjnych:**

| Nazwa | Na czym polega |
|---|---|
| **covered interest arbitrage** | różnica między kursem forward a kursem wynikającym ze stóp procentowych dwóch walut; ryzyko kursowe jest zabezpieczone |
| **stock index arbitrage** | kontrakt na indeks jest zbyt drogi lub zbyt tani wobec koszyka akcji |
| **triangular arbitrage** | trzy kursy walutowe nie pasują do siebie, np. EUR/PLN, USD/PLN i EUR/USD |
| **cash-and-carry** | kupno instrumentu bazowego i sprzedaż zbyt drogiego kontraktu |

## Krótka sprzedaż

Inwestor pożycza papiery, sprzedaje je, a później odkupuje i oddaje. Zarabia, gdy cena spadnie.

$$\text{zysk} = (P_{sprzedaży}-P_{odkupu})\cdot n-\text{koszty pożyczki}-\text{dywidendy}$$

Pożyczający papiery musi zwrócić ich właścicielowi równowartość dywidendy. Zysk jest ograniczony (cena nie spadnie poniżej zera), a strata teoretycznie nieograniczona. Przymusowe odkupywanie przy gwałtownym wzroście kursu to **short squeeze**.

## Zadania z rozwiązaniem

**Zadanie 1.** Sprzedajesz krótko 500 akcji po 40 zł i odkupujesz po 34 zł. W tym czasie spółka wypłaciła 1 zł dywidendy na akcję, a pożyczka kosztowała 150 zł. Wynik?

$(40-34)\cdot500-500\cdot1-150 =$ **2 350 zł**.

**Zadanie 2.** Akcja bez dywidendy kosztuje 100 zł, roczna stopa to 5%, a roczny kontrakt kosztuje 107 zł. Pokaż arbitraż.

1. Cena teoretyczna: $100\cdot1{,}05=105$ zł. Kontrakt jest za drogi.
2. Dziś: pożycz 100 zł, kup akcję, sprzedaj kontrakt po 107 zł.
3. Za rok: dostarcz akcję, odbierz 107 zł, oddaj 105 zł.
4. Zysk: **2 zł** na akcję niezależnie od kursu.

**Zadanie 3.** Depozyt wynosi 8% wartości kontraktu. Kurs instrumentu bazowego wzrósł o 3%. Ile zarobiła pozycja długa względem depozytu?

$3\%/8\% =$ **37,5%**. Dźwignia to $1/0{,}08=12{,}5$.

## Typowe błędy

- Odwrócenie kierunku: posiadacz aktywów zabezpiecza się **sprzedażą** kontraktu.
- Nazywanie każdej transakcji z zyskiem arbitrażem. Arbitraż jest bez ryzyka.
- Pominięcie dywidendy przy krótkiej sprzedaży.

## Do zapamiętania

- Kontrakt zobowiązuje obie strony, a opcja tylko wystawcę.
- Hedger usuwa ryzyko, spekulant je przejmuje, arbitrażysta zarabia na błędnej cenie.
- Drogi kontrakt: sprzedaj kontrakt, kup bazę. Tani: odwrotnie.
- Krótka sprzedaż: zysk ograniczony, strata nieograniczona.
