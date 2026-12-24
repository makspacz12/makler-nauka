---
tytul: "Swapy, FRA, instrumenty kredytowe i opcje na stopę procentową"
dzial: "Analiza instrumentów pochodnych"
temat: "Podstawy instrumentów pochodnych"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
  - "Reforma wskaźników referencyjnych, https://liczfinanse.pl/poradniki/wibor-wiron-co-oznacza-zmiana/"
---

# Swapy, FRA, instrumenty kredytowe i opcje na stopę procentową

## FRA, czyli kontrakt na przyszłą stopę

FRA ustala dziś stopę procentową dla przyszłego okresu. Zapis 3x6 oznacza okres zaczynający się za 3 miesiące i kończący się za 6, czyli stopę trzymiesięczną. **Kupujący** FRA płaci stopę stałą i zyskuje na wzroście stóp. Kwoty nominalnej się nie wymienia.

Rozliczenie następuje na początku okresu odsetkowego, więc różnicę się dyskontuje. $L$ to stopa rynkowa, $K$ stopa z umowy, $N$ nominał, $\tau$ długość okresu w latach:

$$\text{wypłata kupującego} = \frac{N\,(L-K)\,\tau}{1+L\,\tau}$$

## Swap procentowy (IRS)

Strony wymieniają się odsetkami od umownego nominału: jedna płaci stałe, druga zmienne. Nominału się nie wymienia, przepływa tylko różnica.

- **Płatnik stopy stałej (payer)** zyskuje na wzroście stóp. Zabezpiecza kredyt o zmiennym oprocentowaniu.
- **Odbiorca stopy stałej (receiver)** zyskuje na spadku.

W chwili zawarcia wartość swapu wynosi zero. Stopę swapową wyznaczają czynniki dyskontowe $DF_t$:

$$K = \frac{1-DF_n}{\sum_{t=1}^{n} DF_t}$$

Swap jest warty tyle, co różnica między obligacją zmiennokuponową a stałokuponową. **OIS** to swap, w którym stopa zmienna wynika ze stóp jednodniowych. Rynek przechodzi z WIBOR na stopy jednodniowe takie jak POLSTR.

**Przewaga komparatywna.** Firma A może pożyczyć na stałe 5% lub zmienne W+0,3%, a B na stałe 6,5% lub W+0,8%. Różnice: 1,5 pp. i 0,5 pp. Do podziału przez swap jest $1{,}5-0{,}5=1$ pp.

## Swap walutowy

- **FX swap**: wymiana walut dziś i odwrotna wymiana w przyszłości po kursie ustalonym z góry. Bez płatności odsetkowych w trakcie.
- **CIRS** (walutowo-procentowy): wymienia się odsetki w dwóch walutach oraz nominały.

## Pozostałe

| Instrument | Na czym polega |
|---|---|
| **Cap** | seria opcji chroniących przed wzrostem stopy; kupuje go kredytobiorca |
| **Floor** | seria opcji chroniących przed spadkiem stopy |
| **Collar** | kupno cap i sprzedaż floor |
| **Swaption** | opcja na zawarcie swapu |
| **CDS** | nabywca płaci składkę i dostaje odszkodowanie, gdy wystąpi zdarzenie kredytowe |
| **Swap towarowy, akcyjny (TRS)** | wymiana wyniku towaru lub akcji na odsetki |
| **CFD** | kontrakt na różnicę ceny; w obrocie pozagiełdowym, z dźwignią |

## Zadania z rozwiązaniem

**Zadanie 1.** Firma kupiła FRA 3x6 na 10 mln zł po 4,00%. Stopa rynkowa wyniosła 4,60%, a okres 91/365. Wypłata?

1. Różnica: $10\,000\,000\cdot0{,}006\cdot91/365 = 14\,958{,}90$ zł.
2. Dyskonto: $1+0{,}046\cdot91/365 = 1{,}011468$.
3. Firma otrzyma **14 789,29 zł**.

**Zadanie 2.** Stopy spot: 4%, 4,5% i 5% na 1, 2 i 3 lata. Stopa trzyletniego swapu?

1. Czynniki: 0,96154, 0,91573, 0,86384. Suma 2,74111.
2. $K = (1-0{,}86384)/2{,}74111 =$ **4,967%**.

**Zadanie 3.** Kredyt 20 mln zł kosztuje WIBOR + 2%. Firma zawiera swap, w którym płaci 4,5% i otrzymuje WIBOR. Jaki jest jej koszt?

$WIBOR+2\%+4{,}5\%-WIBOR=$ **6,5%** stałe, czyli 1,3 mln zł rocznie.

## Typowe błędy

- Pomijanie dyskontowania w FRA.
- Czytanie zapisu 3x6 jako okresu sześciomiesięcznego.
- Przypisanie zysku przy wzroście stóp stronie otrzymującej stopę stałą.
- Mylenie FX swapu z CIRS.

## Do zapamiętania

- Kupujący FRA i płatnik stopy stałej w IRS zyskują na wzroście stóp.
- W IRS nie wymienia się nominału, a w CIRS zwykle tak.
- Cap chroni dłużnika, floor wierzyciela.
- CDS to ubezpieczenie od zdarzenia kredytowego.
