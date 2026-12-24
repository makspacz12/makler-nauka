---
tytul: "Kontrakty terminowe na GPW: standardy, depozyty i rozliczenia"
dzial: "Analiza instrumentów pochodnych"
temat: "Kontrakty futures i forward"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Standard kontraktu na WIG20 (WATS, 6.2026), https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_kontrakty_WIG20_WATS_06.2026.pdf"
  - "Standard kontraktów na akcje (WATS, 6.2026), https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_kontrakty_akcje_WATS_06.2026.pdf"
  - "DM BOŚ, zasady obrotu WATS, https://bossa.pl/edukacja/rynek-i-inwestycje/zasady-obrotu-gieldowego-wats/platforma-obrotu-1"
  - "Zasady obrotu w GPW WATS a UTP (GPW, 9.2026), https://gpwwats.pl/pub/WATS/Dokumenty%20i%20pliki/v_1_7_17/GPW_WATS_zmiany_wzgledem_UTP_PL_FINAL.pdf"
---

# Kontrakty terminowe na GPW: standardy, depozyty i rozliczenia

## Jak czytać standard kontraktu

Kontrakty futures są wystandaryzowane. Giełda ustala wszystko oprócz ceny.

| Cecha | WIG20 | Akcje | Waluty |
|---|---|---|---|
| Mnożnik | 20 zł za punkt | 1, 10, 100 lub 1 000 akcji | według standardu (np. dla EUR, USD, CHF i GBP) |
| Miesiące wykonania | 4 najbliższe z cyklu marzec, czerwiec, wrzesień, grudzień | 3 najbliższe z tego cyklu | według standardu |
| Krok notowania | 1 punkt, czyli 20 zł | 0,0001 zł poniżej 5 zł; 0,001 zł od 5 do 50 zł; 0,01 zł od 50 zł | 0,0001 zł |
| Wygaśnięcie | trzeci piątek miesiąca wykonania | trzeci piątek | według standardu |
| Rozliczenie | pieniężne | pieniężne | pieniężne |

Mnożnik kontraktu na mWIG40 wynosi 10 zł. Jeżeli w dniu wygaśnięcia nie ma sesji, wygaśnięcie przypada na ostatnią sesję przed nim.

$$\text{wartość kontraktu} = \text{kurs}\cdot\text{mnożnik}$$

**Kod kontraktu**, na przykład FW20H27: F oznacza futures, W20 instrument bazowy, H miesiąc, a 27 rok. Dla kontraktów i opcji kupna miesiące kwartalne to H (marzec), M (czerwiec), U (wrzesień), Z (grudzień) w kontraktach.

## Kurs rozliczeniowy

**Dzienny** to co do zasady kurs ostatniej transakcji na sesji. Gdy w arkuszu na zakończenie aukcji zamknięcia były lepsze zlecenia, giełda koryguje go według ich limitów.

**Ostateczny** dla WIG20 to średnia arytmetyczna wartości indeksu z ostatniej godziny notowań ciągłych oraz wartości na zamknięciu, po odrzuceniu 5 najwyższych i 5 najniższych. Dla kontraktów na akcje to kurs ostatniej transakcji akcjami w dniu wygaśnięcia.

## Depozyt i równanie do rynku

Obie strony wpłacają depozyt zabezpieczający. Nie jest to cena kontraktu, tylko gwarancja wykonania zobowiązań.

- **Depozyt wstępny**: wymagany przy otwarciu pozycji. Dom maklerski zwykle ustala go wyżej niż izba.
- **Depozyt właściwy (minimalny)**: poziom, poniżej którego saldo nie może spaść.
- **Wezwanie do uzupełnienia (margin call)**: gdy saldo spadnie poniżej minimum, klient uzupełnia depozyt **do poziomu wstępnego**. Brak wpłaty oznacza zamknięcie pozycji.

**Równanie do rynku (marking to market)** to codzienne przelewanie zysków i strat między stronami. Dzięki temu straty się nie kumulują.

$$\text{wynik pozycji długiej} = (F_1-F_0)\cdot\text{mnożnik}\cdot\text{liczba kontraktów}$$

Pozycja krótka ma wynik o przeciwnym znaku. Rozliczenia prowadzi izba **KDPW_CCP**, która staje się stroną każdej transakcji (nowacja), więc nie ponosisz ryzyka konkretnego kontrahenta.

## Futures a forward

| | Futures | Forward |
|---|---|---|
| Miejsce obrotu | giełda | poza giełdą, umowa dwustronna |
| Warunki | standardowe | dowolnie uzgodnione |
| Rozliczenie | codzienne | zwykle jednorazowo na końcu |
| Depozyt | obowiązkowy | zależy od umowy |
| Ryzyko kontrahenta | przejmuje izba | ponoszą strony |
| Zamknięcie | transakcja odwrotna | trudne, wymaga zgody |

Przy stałych stopach procentowych ceny futures i forward są równe. Gdy cena bazy jest dodatnio skorelowana ze stopami, futures bywa nieco droższy, bo dzienne zyski reinwestuje się po wyższych stopach.

## Zamykanie i rolowanie

Pozycję zamyka się transakcją przeciwną w tej samej serii. **Rolowanie** to zamknięcie wygasającej serii i otwarcie takiej samej pozycji w kolejnej.

## Zadania z rozwiązaniem

**Zadanie 1.** Kupujesz 3 kontrakty na WIG20 po 3 200 pkt i sprzedajesz po 3 255 pkt. Prowizja 9 zł za kontrakt w jedną stronę. Wynik?

1. $(3\,255-3\,200)\cdot20\cdot3 = 3\,300$ zł.
2. Prowizje: $9\cdot3\cdot2=54$ zł.
3. **3 246 zł**.

**Zadanie 2.** Otwierasz krótką pozycję w 1 kontrakcie na WIG20 po 3 000 pkt. Depozyt wstępny 6 000 zł, minimalny 4 800 zł. Kolejne kursy rozliczeniowe: 3 020, 3 070, 3 040.

| Dzień | Kurs | Wynik dnia | Saldo |
|---|---|---|---|
| 1 | 3 020 | −400 zł | 5 600 zł |
| 2 | 3 070 | −1 000 zł | 4 600 zł, poniżej 4 800 zł |
| wpłata | | +1 400 zł | 6 000 zł |
| 3 | 3 040 | +600 zł | 6 600 zł |

Wezwanie dotyczy **1 400 zł**, bo uzupełniamy do depozytu wstępnego, a nie do minimalnego. Łączna strata: $(3\,000-3\,040)\cdot20=$ **−800 zł**. Zgadza się: $6\,600-6\,000-1\,400=-800$.

**Zadanie 3.** Kontrakt na akcje ma mnożnik 100, kurs to 62,40 zł, a depozyt 15%. Ile trzeba wpłacić na 5 kontraktów?

$62{,}40\cdot100\cdot5\cdot0{,}15 =$ **4 680 zł**.

## Typowe błędy

- Pominięcie mnożnika lub liczby kontraktów.
- Uzupełnianie depozytu tylko do poziomu minimalnego.
- Traktowanie depozytu jako maksymalnej straty. Strata może go przekroczyć.
- Zły znak wyniku przy pozycji krótkiej.

## Do zapamiętania

- WIG20: 20 zł za punkt w kontrakcie, 10 zł za punkt w opcji.
- Trzeci piątek miesiąca wykonania to dzień wygaśnięcia.
- Równanie do rynku odbywa się codziennie.
- Futures: giełda, standard, izba. Forward: umowa dwustronna.
