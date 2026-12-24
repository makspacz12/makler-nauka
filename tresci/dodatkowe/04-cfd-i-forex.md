---
tytul: "CFD i Forex od strony praktycznej"
dzial: "Materiały dodatkowe (spoza egzaminu)"
temat: "CFD i Forex"
stan_prawny: "2026-12-24"
zrodla:
  - "opracowanie własne na podstawie powszechnej wiedzy z ekonomii i praktyki rynkowej"
  - "ESMA, środki interwencji produktowej dla CFD i opcji binarnych, https://www.esma.europa.eu/sites/default/files/library/esma71-98-128_press_release_product_intervention_pl.pdf; decyzja KNF z 2019 r., https://dziennikurzedowy.knf.gov.pl/DU_KNF/2019/27/oryginal/akt.pdf"
---

# CFD i Forex od strony praktycznej

> **Materiał dodatkowy.** Zakres egzaminu wymienia rynek finansowy ogólnie. Szczegóły handlu CFD wykraczają poza niego.

## Czym jest CFD

**Kontrakt na różnicę** to umowa z firmą inwestycyjną o rozliczenie różnicy między ceną otwarcia i zamknięcia pozycji. Nie masz akcji, prawa głosu ani dywidendy (dostajesz co najwyżej jej finansowy odpowiednik). Handel odbywa się **poza giełdą (OTC)**, więc pojawia się ryzyko kontrahenta.

| | Futures na GPW | CFD |
|---|---|---|
| Rynek | giełda | OTC |
| Rozliczenie | KDPW_CCP | firma inwestycyjna |
| Termin | wygasa | zwykle bez terminu |
| Koszt utrzymania | zawarty w cenie | **punkty swapowe** co noc |
| Standard | jednakowy | ustala firma |

## Forex: słownik

- Para **EUR/PLN 4,2500**: 1 euro kosztuje 4,25 zł. Pierwsza waluta jest bazowa.
- **Pip**: zwykle 0,0001 kursu, a dla par z jenem 0,01.
- **Lot**: 100 000 jednostek waluty bazowej. Minilot 10 000, mikrolot 1 000.
- **Spread**: różnica między ceną sprzedaży a kupna, czyli koszt.

$$\text{depozyt} = \frac{\text{wartość pozycji}}{\text{dźwignia}}$$

$$\text{wartość pipsa} = \text{wielkość pozycji}\cdot0{,}0001$$

## Ochrona klienta detalicznego

Maksymalna dźwignia:

| Instrument bazowy | Dźwignia | Depozyt |
|---|---|---|
| Główne pary walutowe | 30:1 | 3,33% |
| Pozostałe pary, złoto, główne indeksy | 20:1 | 5% |
| Pozostałe towary, mniejsze indeksy | 10:1 | 10% |
| Akcje | 5:1 | 20% |
| Kryptowaluty | 2:1 | 50% |

Do tego: zamknięcie pozycji, gdy środki spadną do **50%** wymaganego depozytu, **ochrona przed saldem ujemnym**, zakaz zachęt pieniężnych i obowiązkowe ostrzeżenie z odsetkiem tracących klientów. W Polsce KNF dopuszcza wyższą dźwignię dla klientów spełniających warunki „doświadczonego klienta detalicznego”. Opcji **binarnych** nie wolno oferować klientom detalicznym.

Większość rachunków detalicznych CFD przynosi straty. Dokładny odsetek każda firma podaje na swojej stronie.

## Jak rozpoznać oszustwo

Sprawdź firmę w wyszukiwarce podmiotów KNF i na **liście ostrzeżeń publicznych KNF**. Sygnały alarmowe: gwarantowany zysk, presja czasu, prośba o zdalny dostęp do komputera, „podatek” do zapłaty przed wypłatą środków.

## Zadania z rozwiązaniem

**Zadanie 1.** Kupno 0,5 lota EUR/PLN po 4,2500, dźwignia 20:1. Kurs wzrósł do 4,2650. Spread pomijamy.

1. Pozycja: 50 000 euro, czyli 212 500 zł. Depozyt: **10 625 zł**.
2. Zysk: $50\,000\cdot0{,}0150=$ **750 zł**.
3. Na depozycie: $750/10\,625=$ **7,06%**, choć kurs zmienił się o 0,35%.

**Zadanie 2.** Punkty swapowe wynoszą −12 zł za lota na dobę. Pozycja 2 loty przez 10 dni kosztuje **240 zł**.

## Typowe błędy

- Liczenie zysku od depozytu bez zauważenia, że strata liczy się tak samo.
- Pomijanie punktów swapowych przy dłuższych pozycjach.
- Traktowanie CFD na akcje jak akcji.

## Do zapamiętania

- CFD: umowa z firmą, a nie własność instrumentu.
- Dźwignia 30:1, 20:1, 10:1, 5:1, 2:1.
- Zawsze sprawdź firmę w KNF.
