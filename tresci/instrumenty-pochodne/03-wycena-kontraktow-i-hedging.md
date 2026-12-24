---
tytul: "Wycena kontraktów terminowych i liczba kontraktów w zabezpieczeniu"
dzial: "Analiza instrumentów pochodnych"
temat: "Kontrakty futures i forward"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Wycena kontraktów terminowych i liczba kontraktów w zabezpieczeniu

## Zasada kosztu utrzymania

Kto chce mieć instrument za rok, może kupić go dziś za pożyczone pieniądze albo zawrzeć kontrakt. Oba sposoby muszą kosztować tyle samo.

Instrument bez wypłat:

$$F = S\,(1+r)^{T}\qquad F = S\,e^{rT}$$

Instrument wypłacający dochód o wartości bieżącej $I$ (np. znana dywidenda):

$$F = (S-I)\,e^{rT}$$

Indeks lub akcja ze stopą dywidendy $q$:

$$F = S\,e^{(r-q)T}$$

W ujęciu z kapitalizacją prostą, częstym w polskich materiałach, $T=t/365$:

$$F = S\,\bigl(1+(r-q)\,T\bigr)$$

Waluta, gdzie $r_d$ to stopa krajowa, a $r_f$ zagraniczna:

$$F = S\cdot\frac{1+r_d T}{1+r_f T}$$

Towar z kosztami składowania o wartości bieżącej $U$ i korzyścią z posiadania $c$ (convenience yield):

$$F = (S+U)\,e^{(r-c)T}$$

## Co podnosi cenę kontraktu

| Czynnik rośnie | Cena kontraktu |
|---|---|
| cena spot | rośnie |
| stopa wolna od ryzyka | rośnie |
| dywidenda | maleje |
| koszt składowania | rośnie |
| stopa zagraniczna (waluty) | maleje |
| czas do wygaśnięcia | rośnie, gdy $r>q$; maleje, gdy $r<q$ |

**Contango**: kontrakt droższy od spot. **Backwardation**: kontrakt tańszy od spot. W dniu wygaśnięcia cena kontraktu zbiega się do ceny spot (konwergencja), bo inaczej możliwy byłby arbitraż.

## Wartość otwartego kontraktu forward

W chwili zawarcia wartość wynosi zero. Później, dla pozycji długiej z ceną $K$:

$$V = (F_t-K)\,e^{-r(T-t)}$$

## Ile kontraktów do zabezpieczenia

Współczynnik zabezpieczenia minimalizujący wariancję:

$$h^* = \rho\cdot\frac{\sigma_S}{\sigma_F}$$

$$N = h^*\cdot\frac{\text{wielkość pozycji}}{\text{wielkość kontraktu}}$$

Zmiana bety portfela akcji o wartości $V_P$ kontraktami na indeks:

$$N = (\beta^*-\beta)\cdot\frac{V_P}{F\cdot\text{mnożnik}}$$

Wynik ujemny oznacza sprzedaż kontraktów. Pełne zabezpieczenie to $\beta^*=0$.

Dla portfela obligacji:

$$N = -\frac{MD_P\,V_P}{MD_F\,V_F}$$

**Hedge ratio** (współczynnik zabezpieczenia) to stosunek wielkości pozycji w kontraktach do wielkości zabezpieczanej pozycji. Wartość 1 oznacza pełne zabezpieczenie wielkością, ale najmniejszą zmienność daje $h^*$.

## Zadania z rozwiązaniem

**Zadanie 1.** WIG20 wynosi 3 000 pkt, stopa 4%, stopa dywidendy 2%, do wygaśnięcia 91 dni (rok 365, kapitalizacja prosta). Cena teoretyczna?

$3\,000\,(1+0{,}02\cdot91/365) =$ **3 014,96 pkt**.

**Zadanie 2.** Akcja kosztuje 80 zł, za 3 miesiące wypłaci 2 zł, stopa z kapitalizacją ciągłą 6%. Cena forward na 6 miesięcy?

1. $I = 2e^{-0{,}06\cdot0{,}25} = 1{,}9702$ zł.
2. $F = (80-1{,}9702)\,e^{0{,}03} =$ **80,41 zł**.

**Zadanie 3.** EUR/PLN 4,30, stopy: 4% w złotych i 2% w euro. Forward na 180 dni (rok 360)?

$4{,}30\cdot\frac{1+0{,}04\cdot0{,}5}{1+0{,}02\cdot0{,}5} =$ **4,3426 zł**. Waluta o wyższej stopie, czyli złoty, jest w kontrakcie terminowym słabsza.

**Zadanie 4.** Portfel 4 mln zł ma betę 1,2. Kontrakt na WIG20 kosztuje 3 100 pkt. Ile kontraktów sprzedać, by obniżyć betę do 0,4?

1. Wartość kontraktu: $3\,100\cdot20=62\,000$ zł.
2. $N = (0{,}4-1{,}2)\cdot4\,000\,000/62\,000 = -51{,}61$.
3. **Sprzedaj 52 kontrakty**.

**Zadanie 5.** Odchylenie zmian ceny spot 3%, kontraktu 4%, korelacja 0,9. Jaki współczynnik zabezpieczenia?

$0{,}9\cdot3/4 =$ **0,675**. Efektywność zabezpieczenia mierzy $\rho^2 = 0{,}81$.

## Typowe błędy

- Dodanie dywidendy zamiast jej odjęcia. Posiadacz kontraktu dywidendy nie dostaje.
- Zamiana stopy krajowej z zagraniczną.
- Pominięcie mnożnika 20 zł w wartości kontraktu na WIG20.
- Uznanie ceny futures za prognozę kursu. Wynika ona z kosztu utrzymania.

## Do zapamiętania

- Kontrakt = spot powiększony o koszt finansowania, pomniejszony o dochód z instrumentu.
- W dniu wygaśnięcia baza wynosi zero.
- Zabezpieczenie portfela akcji: beta razy wartość portfela, podzielone przez wartość kontraktu.
- $h^*=\rho\,\sigma_S/\sigma_F$.
