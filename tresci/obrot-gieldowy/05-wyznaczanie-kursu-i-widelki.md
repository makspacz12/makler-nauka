---
tytul: "Wyznaczanie kursu w aukcji, ograniczenia wahań i równoważenie"
dzial: "Obrót giełdowy i pozagiełdowy"
temat: "Fazy sesji i wyznaczanie kursu"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Szczegółowe Zasady Obrotu Giełdowego (stan 22.12.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/SZOG_GPW_WATS_PL_22.12.2026.pdf"
  - "Regulamin Giełdy GPW WATS (stan 5.10.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/Regulamin_Gieldy_GPW_WATS.pdf"
  - "Zasady obrotu w GPW WATS a UTP (GPW, 9.2026), https://gpwwats.pl/pub/WATS/Dokumenty%20i%20pliki/v_1_7_17/GPW_WATS_zmiany_wzgledem_UTP_PL_FINAL.pdf"
---

# Wyznaczanie kursu w aukcji, ograniczenia wahań i równoważenie

## Jak powstaje kurs w aukcji

Zbiera się wszystkie zlecenia LIMIT, PKC i PCR i sprawdza każdy możliwy kurs. Kryteria stosuje się **po kolei**, a kolejne tylko przy remisie:

1. **Maksymalizacja wolumenu** obrotu.
2. **Minimalizacja różnicy** między liczbą papierów w zleceniach kupna i sprzedaży możliwych do realizacji po tym kursie.
3. **Najmniejsza różnica** wobec **kursu odniesienia**.

Dodatkowo wszystkie zlecenia kupna z limitem wyższym i sprzedaży z limitem niższym od kursu muszą zostać zrealizowane w całości.

**Zlecenia z limitem równym kursowi** mogą być zrealizowane częściowo, w kolejności czasu.

## Algorytm na kartce

1. Wypisz ceny malejąco.
2. **Popyt skumulowany** przy cenie $p$: wszystkie kupna z limitem $\ge p$ oraz bez limitu.
3. **Podaż skumulowana** przy $p$: wszystkie sprzedaże z limitem $\le p$ oraz bez limitu.
4. Wolumen to mniejsza z tych liczb.
5. Wybierz cenę według trzech kryteriów.

## Przykład krok po kroku

Kurs odniesienia 25,00 zł. Kupno: 100 PKC, 200 po 25,30, 300 po 25,10, 400 po 24,90. Sprzedaż: 50 PKC, 150 po 24,80, 250 po 25,10, 500 po 25,30.

| Cena | Popyt | Podaż | Wolumen | Różnica |
|---|---|---|---|---|
| 25,30 | 300 | 950 | 300 | 650 |
| 25,10 | 600 | 450 | 450 | 150 |
| 24,90 | 1 000 | 200 | 200 | 800 |
| 24,80 | 1 000 | 200 | 200 | 800 |

Największy wolumen jest przy **25,10 zł: 450 akcji**. Kupujący PKC i z limitem 25,30 dostają wszystko (300 akcji), a zlecenie 300 po 25,10 zostaje zrealizowane w połowie (150 akcji).

## Kurs odniesienia w notowaniach ciągłych

| Moment | Ograniczenia statyczne | Ograniczenia dynamiczne |
|---|---|---|
| Aukcja otwarcia | ostatni kurs zamknięcia | ostatni kurs zamknięcia |
| Po otwarciu | kurs otwarcia z aukcji, a gdy go brak, ostatni kurs zamknięcia | kurs ostatniej transakcji |

Dla kontraktów to co do zasady ostatni dzienny kurs rozliczeniowy, a dla opcji kurs teoretyczny. Nowość w WATS: kurs pierwszej transakcji w notowaniach ciągłych nie zmienia już odniesienia dla statycznych ograniczeń.

## Ograniczenia wahań (widełki)

**Statyczne** ograniczają ruch wobec kursu odniesienia z początku sesji, a **dynamiczne** wobec ostatniej transakcji.

| Instrument | Statyczne | Dynamiczne |
|---|---|---|
| WIG20 (kurs od 0,20 zł) | 10% | 3% |
| mWIG40 (od 0,20 zł) | 10% | 4% |
| Pozostałe akcje (od 0,20 zł) | 10% | 6% |
| Akcje 0,10–0,1999 zł | 15% | WIG20 6%, mWIG40 i pozostałe 9% |
| Akcje poniżej 0,10 zł | 30% | WIG20 6%, mWIG40 i pozostałe 9% |
| Dzień debiutu | 30% | 10% |
| ETF, ETC, ETN (od 0,20 zł) | 10% | 3% |
| Obligacje z kursem od 90% nominału | 5 pkt proc. | 2 pkt proc. |
| Kontrakty na indeksy | 10% | 1% |
| Kontrakty na akcje | 15% | 3,5% |
| Kontrakty na waluty | 6% | 0,04 zł |

Wartości ustala Zarząd Giełdy i może je zmieniać, więc przed egzaminem sprawdź aktualną tabelę. Zestawienie sprawdzono z tekstem SZOG według stanu na 22 grudnia 2026 r. W kursie jednolitym obowiązują **wyłącznie** ograniczenia statyczne.

## Równoważenie

Gdy zlecenie doprowadziłoby do kursu poza widełkami, realizuje się tylko w dozwolonych granicach, a reszta czeka w arkuszu. Obrót się wstrzymuje i zaczyna się aukcja. Można składać, zmieniać i anulować zlecenia. Cel: przywrócić równowagę kupna i sprzedaży. Jeśli przekroczono naraz widełki statyczne i dynamiczne, stosuje się zasady dla **statycznych**.

Są dwa etapy:

1. **Podstawowe** trwa z góry określony czas. Widełki przesuwają się w stronę naruszonej granicy: nowym kursem odniesienia jest ta granica (przy współczynniku przesunięcia 1).
2. **Dodatkowe** następuje, gdy kurs nadal nie mieści się w widełkach. O jego zakończeniu decyduje **przewodniczący sesji**.

Czas równoważenia podstawowego po naruszeniu widełek statycznych:

| Instrument | Czas |
|---|---|
| WIG20, akcje w kursie jednolitym | 60 s |
| mWIG40 | 120 s |
| Pozostałe akcje, dłużne | 300 s |
| ETF, ETC, ETN, kontrakty, opcje | brak etapu podstawowego, od razu decyduje przewodniczący sesji |

W dogrywce skraca się on do 60 s. Równoważenie dynamiczne: 60 s. Gdy limit automatycznych zmian zostanie wyczerpany, od razu zaczyna się równoważenie dodatkowe. Obrót może być wstrzymany najdłużej na miesiąc.

## Zadania z rozwiązaniem

**Zadanie 1.** Kurs odniesienia akcji z WIG20 to 120,00 zł. Widełki statyczne?

$120\cdot0{,}9=$ **108,00 zł** oraz $120\cdot1{,}1=$ **132,00 zł**.

**Zadanie 2.** Ostatnia transakcja na tej akcji: 126,00 zł. Czy możliwa jest następna po 130,00 zł?

1. Statycznie tak: 130 < 132.
2. Dynamicznie: górna granica to $126\cdot1{,}03=129{,}78$ zł. **Nie**. Rozpocznie się równoważenie.

## Typowe błędy

- Zaczynanie od kursu odniesienia zamiast od wolumenu.
- Pomijanie zleceń bez limitu w popycie i podaży.
- Kumulowanie podaży w złą stronę.
- Mylenie widełek statycznych z dynamicznymi.

## Do zapamiętania

- Kolejność: wolumen, różnica, kurs odniesienia.
- Statyczne: wobec kursu odniesienia. Dynamiczne: wobec ostatniej transakcji.
- Akcje WIG20: 10% i 3%.
- Równoważenie: 60, 120 lub 300 sekund.
