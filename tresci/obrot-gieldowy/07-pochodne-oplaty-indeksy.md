---
tytul: "Obrót pochodnymi na GPW, opłaty, indeksy i informacje"
dzial: "Obrót giełdowy i pozagiełdowy"
temat: "Obrót instrumentami pochodnymi na GPW"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Regulamin Giełdy GPW WATS (stan 5.10.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/Regulamin_Gieldy_GPW_WATS.pdf"
  - "Standard kontraktu na WIG20 (WATS, 6.2026), https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_kontrakty_WIG20_WATS_06.2026.pdf"
  - "Standard opcji na WIG20 (WATS, 6.2026), https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_opcje_WIG20_WATS_06.2026.pdf"
  - "Standard kontraktów na akcje (WATS, 6.2026), https://www.gpw.pl/pub/GPW/files/PDF/standardy_pl/WATS/Standard_kontrakty_akcje_WATS_06.2026.pdf"
  - "Załącznik nr 1 do Regulaminu Giełdy (opłaty), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/Regulamin_Gieldy_GPW_WATS_zal_1.pdf"
  - "Regulamin Giełdy w serwisie ArsLege (rozdziały IX–XVIII; część przepisów w brzmieniu sprzed WATS), https://arslege.pl/regulamin-gieldy-papierow-wartosciowych-w-warszawie-s-a/k1817/"
---

# Obrót pochodnymi na GPW, opłaty, indeksy i informacje

## Kto ustala zasady

**Zarząd Giełdy** określa standard instrumentu pochodnego i wprowadza go do obrotu. Może wstrzymać wprowadzanie kolejnych serii lub zawiesić obrót. Formę i wysokość **depozytów zabezpieczających** określa **KDPW_CCP**. Zasady rozliczania wynikają z regulacji KDPW_CCP.

**Kilka zasad z Regulaminu (§ 46–56):**

- Nikt nie składa wniosku o wprowadzenie instrumentu pochodnego. Robi to **Zarząd Giełdy**, który wcześniej ustalił standard.
- Członek giełdy może zacząć handlować pochodnymi, gdy udokumentuje możliwość **prawidłowego rozliczania** transakcji.
- Zarząd może określić **limity dzienne i limity zaangażowania** członka, gdy wymaga tego bezpieczeństwo obrotu. Nie potrzebuje do tego niczyjego wniosku.
- Zarząd może zawiesić obrót serią na czas **nieokreślony**. Bierze pod uwagę płynność i liczbę otwartych pozycji.

## Co jest notowane

- kontrakty na indeksy: WIG20, mWIG40 i wybrane indeksy sektorowe,
- kontrakty na akcje wybranych spółek, mnożnik 1, 10, 100 lub 1 000,
- kontrakty na USD/PLN, EUR/PLN, CHF/PLN i GBP/PLN,
- opcje na WIG20.

Regulacje przewidują też kontrakty na WIBOR i obligacje skarbowe.

| | Kontrakt WIG20 | Opcja WIG20 |
|---|---|---|
| Mnożnik | 20 zł | 10 zł |
| Serie | 4 najbliższe z cyklu marzec, czerwiec, wrzesień, grudzień | 3 najbliższe miesiące i 3 kolejne z cyklu |
| Wygaśnięcie | trzeci piątek | trzeci piątek |
| Kurs ostateczny | średnia z ostatniej godziny i zamknięcia, bez 5 skrajnych z każdej strony | tak samo |
| Rozliczenie | pieniężne | pieniężne, styl europejski |

Notowania zaczynają się o **8.45**.

## Korekty przy zdarzeniach korporacyjnych

Kontrakty na akcje koryguje się, gdy zmienia się wartość instrumentu z przyczyn technicznych: split, prawo poboru, dywidenda **nadzwyczajna**. Zmienia się wtedy liczba akcji na kontrakt i kurs odniesienia. Zwykła dywidenda korekty nie powoduje, bo jest już uwzględniona w cenie kontraktu. Umorzenie akcji nie zmienia liczby akcji na kontrakt.

## Opłaty giełdowe

Płacą je **członkowie giełdy**, a nie bezpośrednio inwestorzy. Stan na 5 października 2026 r.:

| Rynek | Stawka |
|---|---|
| Akcje, PDA, ETF | 0,15 zł od zlecenia oraz 0,029% do 100 tys. zł, 0,024% od nadwyżki do 2 mln zł, 0,010% powyżej 2 mln zł; razem najwyżej 880 zł |
| Dłużne | 0,010% wartości |
| Strukturyzowane | 0,30 zł od zlecenia i 0,025%, najwyżej 880 zł |
| Kontrakt na WIG20 lub mWIG40 | 1,60 zł od kontraktu |
| Kontrakt na akcje | 0,34 zł |
| Kontrakt na waluty | 0,08 zł |
| Opcja na indeks | 0,60% premii, od 0,20 do 1,20 zł za opcję |

Gdy w transakcji pakietowej ten sam członek jest po obu stronach, opłata jest niższa o połowę.

## Indeksy

$$\text{indeks} = \frac{\sum p_i\,q_i\,(\text{pakiety})}{\text{wartość bazowa}\cdot K}\cdot\text{wartość początkowa}$$

$K$ to współczynnik korygujący, dzięki któremu zmiana składu indeksu nie zmienia jego wartości.

- **Dochodowe (total return)**: uwzględniają dywidendy i prawa poboru, np. **WIG**.
- **Cenowe**: tylko ceny akcji, np. **WIG20**, **mWIG40**, **sWIG80**. Mają też wersje dochodowe (np. WIG20TR).

WIG20 obejmuje 20 dużych i płynnych spółek, mWIG40 kolejnych 40, a sWIG80 następnych 80. Udział jednej spółki jest ograniczany podczas rewizji.

## Informacje giełdowe

- Dane przed zawarciem transakcji (arkusz) publikuje się w czasie rzeczywistym, a po zawarciu w terminach z przepisów Unii.
- Oficjalną publikacją jest **Ceduła Giełdy Warszawskiej**.
- **Segmenty klasyfikacyjne** wyodrębnia Zarząd, np. **Lista Alertów** i **Strefa Niższej Płynności**. Podstawą są m.in. zmienność kursu, płynność, wartość spółki lub upadłość emitenta. Skutkiem może być oznaczenie spółki, usunięcie z indeksów, przeniesienie do kursu jednolitego lub wymóg umowy z animatorem.

## Zadania z rozwiązaniem

**Zadanie 1.** Jaką opłatę giełdową zapłaci członek giełdy za zlecenie na akcje warte 300 000 zł, zrealizowane w całości na jednej sesji?

$0{,}15+0{,}00029\cdot100\,000+0{,}00024\cdot200\,000=0{,}15+29+48=$ **77,15 zł**.

**Zadanie 2.** Inwestor kupił 10 opcji na WIG20 po 40 pkt. Wartość premii i opłata?

1. Premia: $40\cdot10\cdot10=4\,000$ zł.
2. Opłata: 0,60% to 24 zł, czyli 2,40 zł na opcję. Powyżej maksimum, więc $10\cdot1{,}20=$ **12 zł**.

## Typowe błędy

- Przypisanie ustalania depozytów giełdzie zamiast KDPW_CCP.
- Uznanie WIG20 za indeks dochodowy.
- Korygowanie kontraktu przy zwykłej dywidendzie.
- Stosowanie jednej stawki opłaty do całej wartości zlecenia.

## Do zapamiętania

- Standard: Zarząd Giełdy. Depozyty: KDPW_CCP.
- WIG dochodowy, WIG20 cenowy.
- Kontrakty od 8.45.
- Opłata za akcje najwyżej 880 zł od zlecenia.
