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

W zebranych arkuszach KNF temat pojawia się rzadko jako osobne pytanie, ale znajduje się w zakresie egzaminu i jest podstawą CAPM, oceny wyników i strategii pasywnych. Pytania o zarządzanie portfelem akcji zakładają, że wiesz, czym jest granica efektywna i ryzyko, którego dywersyfikacja nie usuwa.

## Dlaczego portfel jest mniej ryzykowny niż jego składniki

Gdy jedna akcja traci, inna może zyskiwać. Straty częściowo się znoszą. Oczekiwany zysk portfela jest średnią ważoną, ale jego ryzyko zwykle jest niższe niż średnia ważona ryzyk.

Wyobraź sobie sprzedawcę lodów i parasoli. Każdy z tych interesów osobno zależy od pogody. Razem dają stały dochód, mimo że średni zysk się nie zmienił. To jedyny „darmowy obiad” w finansach: mniej ryzyka bez rezygnacji z zysku.

$$E(R_p) = w_A E(R_A)+w_B E(R_B)$$

$$\sigma_p^2 = w_A^2\sigma_A^2+w_B^2\sigma_B^2+2 w_A w_B\,\sigma_A\sigma_B\,\rho_{AB}$$

Dla wielu składników:

$$\sigma_p^2 = \sum_i\sum_j w_i w_j\,cov(i,j)$$

Wzór dla dwóch składników to zwykłe $(a+b)^2$, w którym ostatni człon osłabia korelacja. Gdy $\rho=1$, dostaje się dokładnie kwadrat sumy, a więc średnią ważoną ryzyk. Gdy $\rho=-1$, kwadrat **różnicy**.

| Korelacja | Ryzyko portfela |
|---|---|
| $\rho=1$ | średnia ważona odchyleń, brak korzyści |
| $-1<\rho<1$ | mniej niż średnia ważona |
| $\rho=-1$ | można zbudować portfel o zerowym ryzyku |

**Przykład 1. Jak korelacja zmienia ryzyko.** Po połowie w akcjach o $\sigma=24\%$ i $\sigma=16\%$.

| Korelacja | Ryzyko portfela | Ile mniej niż średnia 20% |
|---|---|---|
| 1 | 20,00% | 0 |
| 0,5 | 17,44% | 2,56 pp. |
| 0 | 14,42% | 5,58 pp. |
| −0,5 | 10,58% | 9,42 pp. |
| −1 | 4,00% | 16,00 pp. |

Oczekiwany zysk w każdym wierszu jest taki sam. Przy $\rho=-1$ i udziałach po połowie ryzyko nie znika, bo udziały nie są dobrane do odchyleń.

## Portfel o minimalnej wariancji

$$w_A = \frac{\sigma_B^2-\sigma_A\sigma_B\rho}{\sigma_A^2+\sigma_B^2-2\sigma_A\sigma_B\rho}$$

W liczniku stoi wariancja **drugiego** składnika. Im bardziej ryzykowna jest B, tym więcej należy mieć A. Dla $\rho=-1$ wzór upraszcza się do $w_A=\sigma_B/(\sigma_A+\sigma_B)$ i ryzyko znika.

**Przykład 2.** Dane z przykładu 1. Przy $\rho=-1$: $w_A=16/(24+16)=$ **40%**, $w_B=60\%$. Kontrola: $0{,}4\cdot24-0{,}6\cdot16=9{,}6-9{,}6=0$. Przy $\rho=0$: $w_A=256/(576+256)=$ **30,77%**.

Gdy z wzoru wyjdzie udział ujemny, minimum wymaga krótkiej sprzedaży. Bez niej portfelem o najniższym ryzyku jest po prostu sama akcja o niższym odchyleniu. Dzieje się tak, gdy $\rho>\sigma_B/\sigma_A$, przy czym B jest mniej ryzykowna.

## Teoria Markowitza

Założenia: inwestor ocenia portfele tylko przez oczekiwany zysk i odchylenie standardowe, ma awersję do ryzyka i decyduje na jeden okres.

- **Portfel dominujący**: przy tym samym ryzyku daje wyższy zysk albo przy tym samym zysku niższe ryzyko.
- **Granica efektywna**: zbiór portfeli, których nic nie dominuje. Zaczyna się w portfelu minimalnej wariancji i biegnie w górę.
- **Portfel optymalny**: punkt styczności granicy efektywnej z najwyższą dostępną krzywą obojętności inwestora. Bardziej zachowawczy inwestor wybierze punkt bliżej minimalnej wariancji.

**Awersja do ryzyka** nie oznacza unikania ryzyka za wszelką cenę. Oznacza, że za większe ryzyko żąda się wyższego oczekiwanego zysku.

Skład granicy efektywnej wyznacza się **programowaniem kwadratowym**, bo minimalizowana wariancja jest funkcją kwadratową udziałów. Z tej techniki korzystają zarówno inwestorzy aktywni (szukają efektywnych portfeli), jak i pasywni (minimalizują odchylenie od indeksu).

**Sytuacja 1. Które portfele są nieefektywne?**

| Portfel | Zysk | Ryzyko |
|---|---|---|
| P | 8% | 12% |
| Q | 10% | 12% |
| R | 10% | 15% |
| S | 13% | 19% |

Q dominuje P (ten sam poziom ryzyka, wyższy zysk) oraz R (ten sam zysk, niższe ryzyko). S ma najwyższy zysk i najwyższe ryzyko, więc nikt go nie dominuje. Efektywne w tym zestawie są **Q i S**, a wybór między nimi zależy od inwestora.

**Gdy istnieje aktywo wolne od ryzyka**, najlepsze portfele leżą na prostej stycznej do granicy efektywnej. Wszyscy inwestorzy trzymają wtedy ten sam portfel ryzykowny i różnią się tylko tym, ile ulokowali bez ryzyka. Z tej myśli wyrasta CAPM i linia CML z następnej lekcji.

## Granice dywersyfikacji

Dla portfela $n$ akcji o równych udziałach, średniej wariancji $\overline{var}$ i średniej kowariancji $\overline{cov}$:

$$\sigma_p^2 = \frac{1}{n}\,\overline{var}+\left(1-\frac{1}{n}\right)\overline{cov}$$

Gdy $n$ rośnie, pierwszy składnik znika. Zostaje średnia kowariancja, czyli ryzyko systematyczne. Największa poprawa następuje przy pierwszych kilkunastu, kilkudziesięciu spółkach.

**Przykład 3. Ile daje kolejna spółka.** Średnia wariancja 0,16 (odchylenie 40%), średnia kowariancja 0,04.

| Liczba spółek | Ryzyko portfela |
|---|---|
| 1 | 40,00% |
| 5 | 25,30% |
| 20 | 21,45% |
| 100 | 20,30% |
| nieskończenie wiele | 20,00% |

Od 1 do 20 spółek ryzyko spada o ponad 18 punktów procentowych, a od 20 do 100 o niewiele ponad 1. Poniżej 20% nie zejdzie się nigdy.

| Ryzyko | Przykład | Czy usuwa je dywersyfikacja | Jak je ograniczyć |
|---|---|---|---|
| specyficzne | pożar fabryki, rezygnacja prezesa | tak | więcej różnych spółek |
| systematyczne | wzrost stóp, recesja | nie | instrumenty na indeks, mniejszy udział akcji |

## Rodzaje dywersyfikacji

- **Sektorowa**: spółki z branż o różnej wrażliwości na koniunkturę.
- **W ramach kategorii ratingowych**: wielu emitentów o podobnym ratingu, aby upadek jednego nie zniszczył wyniku.
- **Ponadnarodowa**: rynki o niższej wzajemnej korelacji. Dochodzi ryzyko walutowe i polityczne, a w kryzysach korelacje rosną.
- **Naiwna**: równe udziały bez analizy korelacji.
- **Markowitza**: wagi dobrane na podstawie zysków, wariancji i kowariancji.

**Sytuacja 2. Liczba spółek to nie dywersyfikacja.** Klient ma akcje dwunastu deweloperów. Inny ma pięć spółek: bank, producenta leków, firmę energetyczną, sieć sklepów i eksportera maszyn. Pierwszy portfel ma więcej pozycji, ale wszystkie reagują na te same stopy kredytów i ceny mieszkań. O skuteczności decyduje **korelacja**, a nie liczba wierszy na rachunku.

**Nadmierna dywersyfikacja** to dokładanie kolejnych składników, które prawie nie obniżają już ryzyka, a zwiększają koszty transakcyjne i analityczne, i upodabniają wynik do indeksu. Nie zmniejsza ryzyka systematycznego.

## Jak pyta o to KNF

Temat wchodzi najczęściej jako część pytań o strategie i ryzyko:

- co ogranicza dywersyfikacja: ryzyko **niesystematyczne**,
- czym jest granica efektywna: najwyższy zysk przy danym ryzyku,
- przy jakiej korelacji dywersyfikacja działa: każdej **mniejszej od 1**,
- do czego służy programowanie kwadratowe: do wyznaczania portfeli efektywnych i do odwzorowania indeksu.

W zadaniach rachunkowych sprawdź, czy podano korelację, czy kowariancję. Do członu z dwójką wstawia się albo kowariancję, albo iloczyn obu odchyleń i korelacji, nigdy oba naraz.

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

**Zadanie 5. Trzy składniki.** Udziały 50%, 30% i 20%, odchylenia 20%, 30% i 10%, wszystkie korelacje równe 0. $\sigma_p=\sqrt{10^2+9^2+2^2}=$ **13,60%**. Przy zerowych korelacjach człony mieszane znikają, więc dodaje się tylko kwadraty iloczynów udziału i odchylenia.

## Typowe błędy

### Pomyłka 1: uśrednianie odchyleń jak zysków

W zadaniu 1 daje to $0{,}4\cdot20+0{,}6\cdot10=14\%$ zamiast 11,35%. Wynik 14% byłby prawidłowy tylko przy $\rho=1$. Zawsze sprawdź, czy ryzyko portfela jest niższe od średniej ważonej.

### Pomyłka 2: udziały niepodniesione do kwadratu

$0{,}4\cdot400+0{,}6\cdot100+28{,}8=248{,}8$, a pierwiastek to 15,77%. Wynik wyższy od średniej ważonej 14% jest niemożliwy przy dodatnich udziałach. To od razu zdradza pomyłkę.

### Pomyłka 3: brak dwójki przy kowariancji

$64+36+14{,}4=114{,}4$, $\sigma=10{,}70\%$ zamiast 11,35%. Kowariancja występuje w sumie dwa razy: jako para (A, B) i (B, A).

### Pomyłka 4: dywersyfikacja tylko przy ujemnej korelacji

Przy $\rho=0{,}5$ w przykładzie 1 ryzyko spada z 20% do 17,44%. Większość akcji jest skorelowana dodatnio, a mimo to dywersyfikacja działa. Warunkiem jest korelacja **mniejsza od 1**.

### Pomyłka 5: odwrócone udziały minimalnej wariancji

W przykładzie 2 zdający podaje 60% dla A, bo wpisał $\sigma_A$ do licznika. Kontrola: $0{,}6\cdot24-0{,}4\cdot16=8$, a powinno być 0. Bardziej ryzykowny składnik musi mieć **mniejszy** udział.

### Pomyłka 6: portfel minimalnej wariancji jako najlepszy

„Najniższe ryzyko, więc wybór każdego rozsądnego inwestora”. To tylko początek granicy efektywnej. Kto ma długi horyzont, wybierze punkt wyżej. Portfel optymalny zależy od krzywych obojętności, a nie od samej wariancji.

### Pomyłka 7: portfel o najwyższym zysku jako nieefektywny

W sytuacji 1 zdający odrzuca S, bo jest najbardziej ryzykowny. Żaden inny portfel nie daje jednak 13%, więc nic go nie dominuje. Nieefektywność wymaga wskazania **lepszego** portfela, a nie tylko wysokiego ryzyka.

### Pomyłka 8: kowariancja podstawiona razem z korelacją

Podano $cov=60$ i odchylenia 20 i 10. Zdający liczy $2\cdot0{,}4\cdot0{,}6\cdot20\cdot10\cdot60$, co daje 5 760. Kowariancja zawiera już odchylenia: $60=0{,}3\cdot20\cdot10$. Wystarczy $2\cdot0{,}4\cdot0{,}6\cdot60=28{,}8$.

### Pomyłka 9: wystarczająco duży portfel nie ma ryzyka

W przykładzie 3 sto spółek ma nadal ryzyko 20,30%. Zostaje to, co wspólne dla wszystkich. Tego ryzyka nie usuwa dywersyfikacja, a jedynie zabezpieczenie instrumentami pochodnymi lub mniejszy udział akcji.

## Do zapamiętania

- Zysk portfela jest średnią ważoną, ryzyko zwykle nie.
- Dywersyfikacja działa przy każdej korelacji mniejszej od 1.
- $\rho=-1$ pozwala usunąć całe ryzyko, $\rho=1$ nie daje nic.
- $\sigma_p^2$: udziały i odchylenia w kwadracie, człon mieszany z dwójką.
- Przy $\rho=-1$: $w_A=\sigma_B/(\sigma_A+\sigma_B)$.
- Dywersyfikacja usuwa ryzyko specyficzne, nie systematyczne.
- Granicą dla dużego portfela jest średnia kowariancja.
- Granica efektywna zaczyna się od portfela minimalnej wariancji.
- Portfel dominujący: ten sam zysk i mniejsze ryzyko albo to samo ryzyko i większy zysk.
- Portfel optymalny to styczność granicy z krzywą obojętności.
- Programowanie kwadratowe służy do wyznaczania portfeli.
- Nadmierna dywersyfikacja zwiększa koszty i upodabnia wynik do indeksu.
