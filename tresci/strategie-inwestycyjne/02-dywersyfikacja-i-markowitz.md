---
tytul: "Dywersyfikacja i teoria portfela Markowitza"
dzial: "Strategie inwestycyjne"
temat: "Dywersyfikacja i teoria portfela"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Dywersyfikacja i teoria portfela Markowitza

## Dlaczego portfel jest mniej ryzykowny niż jego składniki

Gdy jedna akcja traci, inna może zyskiwać. Straty częściowo się znoszą. Oczekiwany zysk portfela jest średnią ważoną, ale jego ryzyko zwykle jest niższe niż średnia ważona ryzyk.

$$E(R_p) = w_A E(R_A)+w_B E(R_B)$$

$$\sigma_p^2 = w_A^2\sigma_A^2+w_B^2\sigma_B^2+2 w_A w_B\,\sigma_A\sigma_B\,\rho_{AB}$$

Dla wielu składników:

$$\sigma_p^2 = \sum_i\sum_j w_i w_j\,cov(i,j)$$

| Korelacja | Ryzyko portfela |
|---|---|
| $\rho=1$ | średnia ważona odchyleń, brak korzyści |
| $-1<\rho<1$ | mniej niż średnia ważona |
| $\rho=-1$ | można zbudować portfel o zerowym ryzyku |

## Portfel o minimalnej wariancji

$$w_A = \frac{\sigma_B^2-\sigma_A\sigma_B\rho}{\sigma_A^2+\sigma_B^2-2\sigma_A\sigma_B\rho}$$

Dla $\rho=-1$ wzór upraszcza się do $w_A=\sigma_B/(\sigma_A+\sigma_B)$ i ryzyko znika.

## Teoria Markowitza

Założenia: inwestor ocenia portfele tylko przez oczekiwany zysk i odchylenie standardowe, ma awersję do ryzyka i decyduje na jeden okres.

- **Portfel dominujący**: przy tym samym ryzyku daje wyższy zysk albo przy tym samym zysku niższe ryzyko.
- **Granica efektywna**: zbiór portfeli, których nic nie dominuje. Zaczyna się w portfelu minimalnej wariancji i biegnie w górę.
- **Portfel optymalny**: punkt styczności granicy efektywnej z najwyższą dostępną krzywą obojętności inwestora. Bardziej zachowawczy inwestor wybierze punkt bliżej minimalnej wariancji.

## Granice dywersyfikacji

Dla portfela $n$ akcji o równych udziałach, średniej wariancji $\overline{var}$ i średniej kowariancji $\overline{cov}$:

$$\sigma_p^2 = \frac{1}{n}\,\overline{var}+\left(1-\frac{1}{n}\right)\overline{cov}$$

Gdy $n$ rośnie, pierwszy składnik znika. Zostaje średnia kowariancja, czyli ryzyko systematyczne. Największa poprawa następuje przy pierwszych kilkunastu, kilkudziesięciu spółkach.

## Rodzaje dywersyfikacji

- **Sektorowa**: spółki z branż o różnej wrażliwości na koniunkturę.
- **W ramach kategorii ratingowych**: wielu emitentów o podobnym ratingu, aby upadek jednego nie zniszczył wyniku.
- **Ponadnarodowa**: rynki o niższej wzajemnej korelacji. Dochodzi ryzyko walutowe i polityczne, a w kryzysach korelacje rosną.
- **Naiwna**: równe udziały bez analizy korelacji.
- **Markowitza**: wagi dobrane na podstawie zysków, wariancji i kowariancji.

**Nadmierna dywersyfikacja** to dokładanie kolejnych składników, które prawie nie obniżają już ryzyka, a zwiększają koszty transakcyjne i analityczne, i upodabniają wynik do indeksu.

## Zadania z rozwiązaniem

Akcja A: zysk 12%, ryzyko 20%. Akcja B: zysk 8%, ryzyko 10%.

**Zadanie 1.** Udziały 40% i 60%, korelacja 0,3. Zysk i ryzyko?

1. $E(R_p)=0{,}4\cdot12+0{,}6\cdot8=$ **9,6%**.
2. $\sigma_p^2 = 0{,}4^2\cdot400+0{,}6^2\cdot100+2\cdot0{,}4\cdot0{,}6\cdot20\cdot10\cdot0{,}3 = 128{,}8$.
3. $\sigma_p=$ **11,35%**. Średnia ważona ryzyk to 14%.

**Zadanie 2.** Portfel minimalnej wariancji przy $\rho=0{,}3$?

1. $w_A = \frac{100-60}{400+100-120} =$ **10,53%**, $w_B=89{,}47\%$.
2. Ryzyko: 9,79%, mniej niż ryzyko samej akcji B.

**Zadanie 3.** Przy $\rho=-1$, jakie udziały zerują ryzyko i jaki jest wtedy zysk?

1. $w_A = 10/(20+10) = 1/3$.
2. $E(R_p) = 12/3+8\cdot2/3 =$ **9,33%** bez ryzyka.

**Zadanie 4.** Portfel 25 akcji o równych udziałach, średnia wariancja 0,09, średnia kowariancja 0,02.

$\sigma_p = \sqrt{0{,}09/25+0{,}96\cdot0{,}02} =$ **15,10%**. Granica dla nieskończonej liczby akcji: $\sqrt{0{,}02}=14{,}14\%$.

## Typowe błędy

- Uśrednianie odchyleń jak zysków.
- Brak podniesienia udziałów do kwadratu.
- Brak dwójki w składniku z kowariancją.
- Przekonanie, że dywersyfikacja działa tylko przy ujemnej korelacji. Wystarczy mniejsza od 1.

## Do zapamiętania

- Zysk portfela jest średnią ważoną, ryzyko zwykle nie.
- Dywersyfikacja usuwa ryzyko specyficzne, nie systematyczne.
- $\rho=-1$ pozwala usunąć całe ryzyko, $\rho=1$ nie daje nic.
- Granica efektywna zaczyna się od portfela minimalnej wariancji.
