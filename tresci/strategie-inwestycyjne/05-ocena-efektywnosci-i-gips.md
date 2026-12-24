---
tytul: "Ocena efektywności zarządzania i standardy GIPS"
dzial: "Strategie inwestycyjne"
temat: "Ocena wyników zarządzania"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Ocena efektywności zarządzania i standardy GIPS

## Jak policzyć stopę zwrotu portfela

Klienci wpłacają i wypłacają pieniądze, co zaburza prosty rachunek.

**Stopa ważona czasem (TWR)** dzieli okres w chwilach wpłat i wypłat, a potem mnoży wyniki podokresów. Nie zależy od decyzji klienta, więc służy do **oceny zarządzającego**.

$$TWR = (1+r_1)(1+r_2)\cdots(1+r_n)-1$$

**Stopa ważona kapitałem (MWR)** to IRR przepływów klienta. Pokazuje, ile zarobił klient.

## Porównanie z benchmarkiem

Benchmark to portfel odniesienia. Powinien być znany z góry, możliwy do zainwestowania, mierzalny i zgodny ze stylem portfela.

- **Aktywna stopa zwrotu**: $R_p-R_B$.
- **Tracking error**: odchylenie standardowe tej różnicy.
- **Information ratio**:

$$IR = \frac{\bar R_p-\bar R_B}{TE}$$

**Atrybucja** rozdziela różnicę na efekt alokacji (dobór klas lub sektorów) i selekcji (dobór papierów).

## Mierniki uwzględniające ryzyko

$$S_p = \frac{\bar R_p-R_f}{\sigma_p}\qquad\text{(Sharpe)}$$

$$T_p = \frac{\bar R_p-R_f}{\beta_p}\qquad\text{(Treynor)}$$

$$\alpha_p = \bar R_p-\bigl[R_f+\beta_p(\bar R_M-R_f)\bigr]\qquad\text{(Jensen)}$$

| Miernik | Ryzyko | Kiedy stosować |
|---|---|---|
| Sharpe | całkowite ($\sigma$) | portfel jest całym majątkiem klienta |
| Treynor | systematyczne ($\beta$) | portfel jest częścią dobrze zdywersyfikowanej całości |
| Jensen | systematyczne ($\beta$) | wynik w punktach procentowych ponad CAPM |

Portfel lepszy od rynku ma Sharpe'a większy od nachylenia CML, Treynora większego od nachylenia SML albo dodatnią alfę Jensena. Dla portfela w pełni zdywersyfikowanego Sharpe i Treynor dają ten sam ranking. Różnica rankingów świadczy o ryzyku specyficznym.

**Miernik Sortino** zamiast $\sigma$ używa odchylenia w dół. **M²** wyraża wynik Sharpe'a w procentach:

$$M^2 = R_f+S_p\cdot\sigma_M$$

## Rozkład wyniku według Famy

Fama rozbija nadwyżkę portfela nad stopę wolną od ryzyka na części.

- **Wskaźnik selektywności** (selectivity): o ile portfel był lepszy od prostej strategii „kup i trzymaj” o tym samym ryzyku systematycznym. To odpowiednik alfy Jensena.
- **Wskaźnik dywersyfikacji** (diversification): dodatkowa stopa zwrotu, która powinna wynagrodzić **niepełną dywersyfikację**.
- **Selektywność netto**: selektywność minus dywersyfikacja. Dodatnia oznacza, że dobór papierów wynagrodził dodatkowe ryzyko.

$$\text{selektywność netto} = \bar R_p-\Bigl[R_f+\frac{\sigma_p}{\sigma_M}(\bar R_M-R_f)\Bigr]$$

W portfelu w pełni zdywersyfikowanym wskaźnik dywersyfikacji wynosi zero.

## Atrybucja portfela akcji

Atrybucja szuka **przyczyn** wartości dodanej. Wagi portfela i benchmarku oznaczamy $w_P$ i $w_B$, a stopy zwrotu sektorów $r_P$ i $r_B$.

$$\text{efekt alokacji} = \sum (w_P-w_B)(r_B-R_B)$$

$$\text{efekt selekcji} = \sum w_P\,(r_P-r_B)$$

- **Allocation effect** (alokacji): przeważenie sektorów, które wypadły lepiej od całego benchmarku.
- **Selection effect** (selekcji): lepsze papiery **wewnątrz** sektorów.

W tej wersji suma obu efektów to cała różnica między portfelem a benchmarkiem. Bywa też wersja z trzecim składnikiem, efektem interakcji.

## Ocena portfela obligacji

Wynik portfela obligacji rozkłada się na cztery efekty:

| Efekt | Źródło |
|---|---|
| **policy effect** (polityki) | długoterminowa duration ustalona z klientem inna niż duration indeksu |
| **interest rate anticipation effect** | zmiana duration na podstawie prognoz stóp |
| **analysis effect** (analizy) | wybór obligacji niedowartościowanych |
| **trading effect** (handlu) | krótkoterminowe transakcje, okazje rynkowe |

Trzy ostatnie razem to **management effect**, czyli wkład zarządzającego. Policy effect do niego **nie należy**, bo wynika z ustaleń z klientem.

**Model Fonga, Pearsona i Vasicka** dzieli wynik na dwie części:

- **efekt zewnętrznych stóp procentowych**, na który zarządzający nie ma wpływu: część oczekiwana i nieoczekiwana (może być ujemna),
- **wkład zarządzania**: zarządzanie terminami (maturity), rozpiętością i jakością (spread, quality) oraz dobór konkretnych papierów.

## GIPS

Global Investment Performance Standards to dobrowolne standardy etyczne CFA Institute dotyczące rzetelnej prezentacji wyników. Najważniejsze zasady:

- zgodność deklaruje **cała firma**, a nie pojedynczy produkt lub zarządzający,
- wszystkie rzeczywiste, dyskrecjonalne portfele, za które pobierana jest opłata, muszą trafić do co najmniej jednego **kompozytu** (grupy portfeli o podobnej strategii),
- kompozyt zawiera też portfele zakończone, do ostatniego pełnego okresu zarządzania. Zapobiega to pokazywaniu samych zwycięzców (survivorship bias),
- co do zasady używa się stóp ważonych czasem,
- wymagana jest historia co najmniej 5 lat (lub od powstania firmy), a potem wydłużanie jej do 10 lat,
- trzeba pokazać benchmark i ujawnić zasady,
- wyników symulowanych nie wolno łączyć z rzeczywistymi,
- weryfikacja przez niezależny podmiot jest zalecana, ale nieobowiązkowa.

## Zadania z rozwiązaniem

**Zadanie 1.** $R_f=4\%$, rynek: zysk 10%, $\sigma=15\%$. Portfel A: 13%, $\sigma=20\%$, $\beta=1{,}2$. Portfel B: 11%, $\sigma=25\%$, $\beta=0{,}8$.

| Miernik | A | B | Rynek |
|---|---|---|---|
| Sharpe | 0,450 | 0,280 | 0,400 |
| Treynor | 7,50 | 8,75 | 6,00 |
| Jensen | 1,80 pp. | 2,20 pp. | 0 |

Według Sharpe'a lepszy jest **A**, a B jest gorszy od rynku. Według Treynora i Jensena lepszy jest **B**. Powód: B ma dużo ryzyka specyficznego, którego dwa ostatnie mierniki nie widzą.

**Zadanie 2.** Portfel zaczyna od 100 000 zł i po pół roku rośnie do 110 000 zł. Klient wpłaca 50 000 zł. Na koniec roku portfel jest wart 152 000 zł. Podaj TWR.

1. $r_1=10\%$, $r_2=152/160-1=-5\%$.
2. $TWR=1{,}10\cdot0{,}95-1=$ **4,50%**.
3. MWR (roczna) jest niższa, około 1,60%, bo klient wpłacił tuż przed spadkiem.

**Zadanie 3.** Portfel zarobił średnio 9,5%, benchmark 8%, tracking error 3%. IR?

$1{,}5/3=$ **0,50**.

**Zadanie 4. Od Treynora do Jensena.** Portfel ma $\beta=1{,}2$ i Treynora 7%. Premia rynkowa $R_M-R_f$ wynosi 6%. Ile wynosi alfa?

1. $\alpha=\beta\,(T-(\bar R_M-R_f))$.
2. $1{,}2\cdot(7-6)=$ **1,2 pp.**

**Zadanie 5. Fama.** $R_f=4\%$, rynek 10%, $\sigma_M=15\%$. Portfel: 13%, $\beta=1{,}2$, $\sigma=20\%$.

1. Selektywność: $13-(4+1{,}2\cdot6)=$ 1,80 pp.
2. Selektywność netto: $13-(4+\frac{20}{15}\cdot6)=$ **1,00 pp.**
3. Dywersyfikacja: $1{,}80-1{,}00=$ **0,80 pp.**

## Typowe błędy

- Ocena zarządzającego według MWR.
- Zamiana $\sigma$ z betą w Sharpe'u i Treynorze.
- Pominięcie odjęcia $R_f$.
- Twierdzenie, że GIPS są obowiązkowe z mocy prawa lub że weryfikacja jest wymagana.

## Do zapamiętania

- Sharpe: ryzyko całkowite. Treynor i Jensen: beta.
- TWR ocenia zarządzającego, MWR wynik klienta.
- Dodatnia alfa Jensena: portfel nad SML.
- Fama: selektywność to wynik ponad „kup i trzymaj” o tej samej becie, dywersyfikacja to wynagrodzenie za niepełną dywersyfikację.
- Obligacje: management effect to anticipation, analysis i trading, bez policy.
- GIPS: cała firma, kompozyty, bez wybierania najlepszych portfeli.
