---
tytul: "Dźwignia operacyjna, finansowa i struktura kapitału"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Dźwignie i struktura kapitału"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Dźwignia operacyjna, finansowa i struktura kapitału

## Skąd dźwignia

Koszty stałe trzeba ponieść niezależnie od sprzedaży. Gdy sprzedaż rośnie, zysk rośnie szybciej, bo koszty stałe się nie zmieniają. Gdy spada, zysk spada szybciej. Podobnie działają stałe odsetki.

Oznaczenia: $Q$ ilość, $p$ cena, $v$ jednostkowy koszt zmienny, $FC$ koszty stałe, $I$ odsetki.

$$EBIT = Q(p-v)-FC$$

## Trzy stopnie dźwigni

$$DOL = \frac{\%\Delta EBIT}{\%\Delta S} = \frac{Q(p-v)}{EBIT}$$

$$DFL = \frac{\%\Delta EPS}{\%\Delta EBIT} = \frac{EBIT}{EBIT-I}$$

$$DTL = DOL\cdot DFL = \frac{\%\Delta EPS}{\%\Delta S} = \frac{Q(p-v)}{EBIT-I}$$

DOL mierzy ryzyko operacyjne, a DFL finansowe. Interpretacja: $DOL=3$ oznacza, że wzrost sprzedaży o 1% zwiększy EBIT o 3%.

## Próg rentowności

$$Q_{BEP} = \frac{FC}{p-v}$$

Blisko progu DOL jest bardzo wysoki, a im dalej od progu, tym niższy.

## Dodatnia i ujemna dźwignia finansowa

Dług podnosi ROE tylko wtedy, gdy aktywa zarabiają więcej, niż kosztuje dług. Niech $r_A=EBIT/A$, a $r_D$ to stopa odsetek:

$$ROE = \Bigl[r_A+(r_A-r_D)\,\frac{D}{E}\Bigr](1-T)$$

- $r_A>r_D$: efekt dodatni, dług zwiększa ROE.
- $r_A<r_D$: efekt ujemny.
- $r_A=r_D$: struktura finansowania nie zmienia ROE. To punkt obojętności.

## Teorie struktury kapitału

- **Modigliani i Miller bez podatków (1958)**: wartość firmy nie zależy od struktury kapitału. Koszt kapitału własnego rośnie wraz z długiem:

$$k_E = k_0+(k_0-k_D)\frac{D}{E}$$

- **MM z podatkiem (1963)**: odsetki zmniejszają podatek, więc dług zwiększa wartość:

$$V_L = V_U+T\cdot D$$

- **Teoria substytucji (trade-off)**: optimum tam, gdzie korzyść podatkowa równoważy koszty możliwej upadłości.
- **Teoria hierarchii (pecking order)**: firma finansuje się najpierw zyskami zatrzymanymi, potem długiem, a na końcu emisją akcji.
- **Teoria sygnalizacji**: emisja akcji bywa odczytana jako znak, że są one zbyt drogie.

## Beta a dług

Wzór Hamady pozwala oddzielić ryzyko działalności od ryzyka długu:

$$\beta_L = \beta_U\Bigl[1+(1-T)\frac{D}{E}\Bigr]$$

## Zadania z rozwiązaniem

Firma sprzedaje 10 000 sztuk po 50 zł, koszt zmienny 30 zł, koszty stałe 120 000 zł, odsetki 30 000 zł.

**Zadanie 1.** Policz dźwignie.

1. Marża na pokrycie: $10\,000\cdot20=200\,000$ zł. $EBIT=80\,000$ zł.
2. $DOL=200/80=$ **2,5**.
3. $DFL=80/50=$ **1,6**.
4. $DTL=2{,}5\cdot1{,}6=$ **4,0**.

**Zadanie 2.** Sprzedaż rośnie o 5%. O ile wzrośnie EPS?

$4{,}0\cdot5\%=$ **20%**.

**Zadanie 3.** Próg rentowności?

$120\,000/20=$ **6 000 sztuk**.

**Zadanie 4.** Beta spółki z długiem wynosi 1,4, $D/E=0{,}5$, podatek 19%. Spółka zwiększa $D/E$ do 1. Nowa beta?

1. Bez długu: $1{,}4/(1+0{,}81\cdot0{,}5)=0{,}9964$.
2. Nowa: $0{,}9964\cdot1{,}81=$ **1,80**.

## Typowe błędy

- Zamiana licznika i mianownika w DOL.
- Dodawanie zamiast mnożenia DOL i DFL.
- Przekonanie, że dług zawsze zwiększa ROE.
- Pominięcie podatku we wzorze Hamady.

## Do zapamiętania

- DOL wynika z kosztów stałych, DFL z odsetek.
- Bez kosztów stałych DOL = 1, bez długu DFL = 1.
- Dług pomaga, gdy rentowność aktywów przewyższa jego koszt.
- MM bez podatków: struktura bez znaczenia. Z podatkiem: $V_L=V_U+TD$.
