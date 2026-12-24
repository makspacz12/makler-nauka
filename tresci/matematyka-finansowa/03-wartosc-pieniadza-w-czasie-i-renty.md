---
tytul: "Wartość pieniądza w czasie i renty"
dzial: "Matematyka finansowa"
temat: "Wartość pieniądza w czasie"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Wartość pieniądza w czasie i renty

To najczęściej sprawdzany temat z całej matematyki finansowej. Zadania różnią się liczbami, ale schematów jest zaledwie kilka. Kto pozna wszystkie z tej lekcji, policzy każde z nich w dwie, trzy minuty.

## Przenoszenie kwot w czasie

W przyszłość przenosimy kwotę, mnożąc ją przez czynnik $(1+r)^n$. Do dziś cofamy, dzieląc przez ten sam czynnik. To drugie nazywa się dyskontowaniem.

$$PV = \frac{FV}{(1+r/m)^{mn}}$$

Zasada podstawowa: dodawać i porównywać wolno tylko kwoty z tego samego momentu. 1 000 zł za rok i 1 000 zł za pięć lat to dwie różne rzeczy, tak jak 1 000 zł i 1 000 euro. Dyskontowanie jest „przeliczeniem waluty” na dzisiejsze złote.

**Dlaczego wyższa stopa obniża wartość bieżącą?** Stopa mówi, ile mogłoby zarobić to, co masz dziś. Im więcej, tym mniejsza kwota wystarczy teraz, żeby dojść do tej samej sumy w przyszłości.

**Przykład 1. Jedna kwota.** Za 6 lat dostaniesz 15 000 zł. Stopa 7% rocznie. Ile to jest warte dziś?

1. $1{,}07^6$: $1{,}07^3 = 1{,}225043$, a kwadrat tej liczby to $1{,}500730$.
2. $15\,000/1{,}500730 =$ **9 995,13 zł**.

## Który przepływ jest dziś najwięcej wart

To stałe zadanie KNF. Dostajesz cztery kwoty, każdą z innym terminem i inną stopą, i wskazujesz największą wartość bieżącą. Nie ma skrótu: trzeba policzyć **wszystkie cztery**. Kwoty różnią się o parę złotych, a wyniki są celowo bliskie.

**Przykład 2. Cztery przepływy.** Które z nich jest dziś najwięcej warte?

| Przepływ | Działanie | Wartość bieżąca |
|---|---|---|
| 510 zł za 12 lat przy 4% | $510/1{,}04^{12} = 510/1{,}6010$ | 318,54 |
| 512 zł za 4 lata przy 12% | $512/1{,}12^4 = 512/1{,}5735$ | **325,39** |
| 514 zł za 3 lata przy 17% | $514/1{,}17^3 = 514/1{,}6016$ | 320,93 |
| 516 zł za 24 lata przy 2% | $516/1{,}02^{24} = 516/1{,}6084$ | 320,81 |

Wygrywa drugi: kwota ani największa, ani najbliższa w czasie, ani dyskontowana najniższą stopą. Decyduje cały czynnik $(1+r)^n$. W innych zestawach wygrywa akurat przepływ o najwyższej stopie albo najkrótszy, więc nie ma cechy, na której można polegać.

**Jak to zrobić szybko na prostym kalkulatorze.** Wpisz `510`, podziel przez `1,04`, a potem naciskaj `=` tak, żeby łącznie podzielić 12 razy. Na większości kalkulatorów klawisz `=` powtarza ostatnie dzielenie, więc naciskasz go **12 razy** (pierwsze naciśnięcie to pierwsze dzielenie). Zapisz wynik i przejdź do następnego.

Można też porównywać parami bez dzielenia: przepływ jest lepszy, gdy ma mniejszy czynnik przy prawie tej samej kwocie. Tu czynniki to 1,6010, 1,5735, 1,6016 i 1,6084. Skrót działa tylko wtedy, gdy różnica czynników jest większa niż różnica kwot, więc przy zbliżonych wynikach policz dokładnie.

## Renta, czyli ciąg równych płatności

Renta (annuitet) to seria jednakowych wpłat lub wypłat $A$ w równych odstępach. Może to być oszczędzanie na cel, wypłacanie z konta, raty kredytu albo kupony obligacji. Rozróżniamy:

- **rentę z dołu** (zwykłą): płatność na koniec okresu,
- **rentę z góry**: płatność na początku okresu.

W poniższych wzorach $i$ to stopa **za jeden okres** (np. $r/4$ przy kwartałach), a $k$ to **liczba płatności**. Zapis „na koniec każdego kolejnego kwartału” oznacza zawsze rentę z dołu.

Wartość przyszła renty z dołu mówi, ile uzbieramy:

$$FV_A = A\cdot\frac{(1+i)^k-1}{i}$$

Wartość bieżąca renty z dołu mówi, ile taki ciąg jest wart dziś:

$$PV_A = A\cdot\frac{1-(1+i)^{-k}}{i}$$

W rencie z góry każda płatność następuje o okres wcześniej, więc każda jest warta $(1+i)$ razy więcej:

$$PV_{\text{z góry}} = PV_A\,(1+i)\qquad FV_{\text{z góry}} = FV_A\,(1+i)$$

**Skąd się bierze wzór.** Wpłacasz 1 000 zł na koniec każdego z 3 lat, stopa 10%. Pierwsza wpłata pracuje 2 lata, druga rok, trzecia wcale:

$$1\,000\cdot1{,}21+1\,000\cdot1{,}10+1\,000 = 3\,310$$

Ze wzoru: $1\,000\cdot(1{,}331-1)/0{,}10 = 3\,310$ zł. To samo, tylko szybciej. Ostatnia wpłata nie zarabia, bo następuje dokładnie w chwili, w której liczymy sumę.

Wartość bieżąca tego samego ciągu to $3\,310/1{,}331 = 2\,486{,}85$ zł. Oba wzory opisują ten sam strumień, tylko w innym momencie: $PV_A = FV_A/(1+i)^k$.

## FV czy PV: jak rozpoznać typ zadania

| W treści pytania | Co się dzieje | Wzór |
|---|---|---|
| „odkłada… jaką kwotę zgromadzi” | wpłaty teraz i później, suma na końcu | $FV_A$ |
| „ile odkładać, żeby zgromadzić” | znana suma na końcu | $A = FV/\text{czynnik } FV$ |
| „wpłacił w chwili obecnej… ile może wybierać” | jedna kwota dziś, potem wypłaty | $A = PV/\text{czynnik } PV$ |
| „ile wpłacić dziś, aby móc wybierać” | jedna kwota dziś, potem wypłaty | $PV_A$ |
| „zaciągnął kredyt, spłaca w równych ratach” | bank daje dziś, Ty oddajesz później | $PV_A$ |
| „wieczny przepływ” | wypłaty bez końca | $PV = A/i$ |

Prosta reguła: pytaj, gdzie na osi czasu leży **duża** kwota. Jeżeli na końcu, jest to FV. Jeżeli na początku, jest to PV.

Drugi krok jest wspólny dla wszystkich typów. Zanim sięgniesz po wzór, zapisz na kartce dwie liczby:

$$i = \frac{\text{stopa roczna}}{m}\qquad k = \text{liczba lat}\cdot m$$

Na przykład „12% w skali roku, kapitalizacja kwartalna, 3 lata” to $i=3\%$ i $k=12$.

## Jak policzyć rentę na prostym kalkulatorze

**Czynnik wartości przyszłej**, przykład: $i=3\%$, $k=12$.

1. Policz potęgę: `1,03 × =` i dalej `=`, łącznie 11 razy. Albo: $1{,}03^3 = 1{,}092727$, kwadrat to $1{,}194052$, kolejny kwadrat to $1{,}425761$.
2. Odejmij 1: $0{,}425761$.
3. Podziel przez 0,03: **14,1920**.
4. Pomnóż przez kwotę wpłaty.

**Czynnik wartości bieżącej** dla tych samych danych:

1. Potęga jak wyżej: $1{,}425761$.
2. Odwrotność: $1/1{,}425761 = 0{,}701380$.
3. Odejmij od jedynki: $1-0{,}701380 = 0{,}298620$.
4. Podziel przez 0,03: **9,9540**.

Krótsza droga, gdy masz już czynnik FV: podziel go przez potęgę. $14{,}1920/1{,}425761 = 9{,}9540$.

**Kontrola rozsądku.** Czynnik FV jest zawsze **większy** od liczby płatności, bo dochodzą odsetki (tu ponad 14 wobec 12). Czynnik PV jest zawsze **mniejszy** od liczby płatności (tu niecałe 10 wobec 12). Gdy wychodzi odwrotnie, wzory zostały pomylone.

## Tablice czynników do ćwiczeń

Czynnik wartości przyszłej renty z dołu, $\frac{(1+i)^k-1}{i}$:

| Liczba płatności $k$ | 1% | 2% | 3% | 4% | 5% | 6% |
|---|---|---|---|---|---|---|
| 4 | 4,0604 | 4,1216 | 4,1836 | 4,2465 | 4,3101 | 4,3746 |
| 6 | 6,1520 | 6,3081 | 6,4684 | 6,6330 | 6,8019 | 6,9753 |
| 8 | 8,2857 | 8,5830 | 8,8923 | 9,2142 | 9,5491 | 9,8975 |
| 10 | 10,4622 | 10,9497 | 11,4639 | 12,0061 | 12,5779 | 13,1808 |
| 12 | 12,6825 | 13,4121 | 14,1920 | 15,0258 | 15,9171 | 16,8699 |
| 16 | 17,2579 | 18,6393 | 20,1569 | 21,8245 | 23,6575 | 25,6725 |
| 20 | 22,0190 | 24,2974 | 26,8704 | 29,7781 | 33,0660 | 36,7856 |
| 24 | 26,9735 | 30,4219 | 34,4265 | 39,0826 | 44,5020 | 50,8156 |

Czynnik wartości bieżącej renty z dołu, $\frac{1-(1+i)^{-k}}{i}$:

| Liczba płatności $k$ | 1% | 2% | 3% | 4% | 5% | 6% |
|---|---|---|---|---|---|---|
| 4 | 3,9020 | 3,8077 | 3,7171 | 3,6299 | 3,5460 | 3,4651 |
| 6 | 5,7955 | 5,6014 | 5,4172 | 5,2421 | 5,0757 | 4,9173 |
| 8 | 7,6517 | 7,3255 | 7,0197 | 6,7327 | 6,4632 | 6,2098 |
| 10 | 9,4713 | 8,9826 | 8,5302 | 8,1109 | 7,7217 | 7,3601 |
| 12 | 11,2551 | 10,5753 | 9,9540 | 9,3851 | 8,8633 | 8,3838 |
| 16 | 14,7179 | 13,5777 | 12,5611 | 11,6523 | 10,8378 | 10,1059 |
| 20 | 18,0456 | 16,3514 | 14,8775 | 13,5903 | 12,4622 | 11,4699 |
| 24 | 21,2434 | 18,9139 | 16,9355 | 15,2470 | 13,7986 | 12,5504 |

Licz czynniki samodzielnie i sprawdzaj z tablicą. Nie zakładaj, że dostaniesz ją na egzaminie. Klucze KNF zwykle zgadzają się co do grosza właśnie z czynnikami zaokrąglonymi do **czterech miejsc**, więc przy dokładnym liczeniu Twój wynik może różnić się o kilkadziesiąt groszy.

## Renta wieczysta

To ciąg płatności bez końca. Mimo to ma skończoną wartość, bo bardzo odległe kwoty są dziś warte prawie nic.

$$PV_\infty = \frac{A}{i}$$

Sens jest prosty: jeżeli z konta wypłacasz co okres **tylko odsetki**, kapitał nigdy nie maleje. Kapitał 100 000 zł przy 2% za kwartał daje 2 000 zł co kwartał, bez końca.

Z jednego wzoru KNF robi trzy zadania:

| Szukane | Wzór | Uwaga |
|---|---|---|
| kapitał | $PV = A/i$ | $i$ to stopa okresowa |
| wypłata | $A = PV\cdot i$ | najpierw podziel stopę roczną przez $m$ |
| stopa roczna | $r = \frac{A}{PV}\cdot m$ | na końcu pomnóż przez $m$ |

Jeżeli płatność rośnie w każdym okresie o stałą stopę $g<i$, a pierwsza wyniesie $A_1$ za jeden okres:

$$PV_\infty = \frac{A_1}{i-g}$$

Ten sam wzór wróci przy wycenie akcji jako model Gordona.

**Przykład 3. Trzy pytania o jeden wzór.** Stopa 5,20% rocznie, kapitalizacja kwartalna, więc za kwartał $5{,}20\%/4 = 1{,}30\%$.

1. Ile wpłacić, aby co kwartał wiecznie mieć 3 900 zł? $3\,900/0{,}013 =$ **300 000 zł**.
2. Ile co kwartał da 420 000 zł? $420\,000\cdot0{,}013 =$ **5 460 zł**.
3. Jaka stopa roczna zamieni 250 000 zł w 4 000 zł co kwartał? $4\,000/250\,000 = 1{,}6\%$ za kwartał, czyli rocznie $4\cdot1{,}6\% =$ **6,4%**.

## Co się dzieje z rentą, gdy zmieniasz dane

W zestawach pojawia się zwykle pytanie z czterema zdaniami o rencie. Wystarczy ta tabela:

| Gdy rośnie… | Wartość bieżąca | Wartość przyszła | Wieczysta |
|---|---|---|---|
| wielkość renty $A$ | rośnie | rośnie | rośnie |
| liczba rent $k$ | rośnie | rośnie | nie dotyczy |
| stopa procentowa $i$ | **maleje** | **rośnie** | **maleje** |

Tylko **stopa** działa w dwie różne strony. Wartość bieżąca maleje, bo mocniej dyskontujemy, a wartość przyszła rośnie, bo wpłaty więcej zarabiają.

Czwarte zdanie dotyczy zwykle relacji „z góry” i „z dołu”. Zawsze **z góry jest większa**, i dla PV, i dla FV. Prawdziwe są oba zapisy:

- z góry = z dołu **pomnożona** przez $(1+i)$,
- z dołu = z góry **podzielona** przez $(1+i)$.

Zdania bywają odwracane na dwa sposoby naraz („im **niższa** stopa, tym **wyższa** wartość bieżąca”). Przepisz takie zdanie strzałkami na kartce: stopa w dół, wartość w górę. Kierunki przeciwne, więc dla PV jest prawdziwe.

**Przykład 4. Sprawdzenie na liczbach.** 1 000 zł na koniec każdego z 10 okresów.

| Stopa za okres | PV z dołu | PV z góry | FV z dołu | FV z góry |
|---|---|---|---|---|
| 3% | 8 530,20 | 8 786,11 | 11 463,88 | 11 807,80 |
| 6% | 7 360,09 | 7 801,69 | 13 180,79 | 13 971,64 |

Gdy zapomnisz reguły, podstaw takie proste liczby.

## Gdy stopa nie pasuje do okresu płatności

Bywa, że płatności są miesięczne, a odsetki kapitalizuje się kwartalnie. Najpierw trzeba policzyć stopę równoważną dla okresu płatności:

$$i = \left(1+\frac{r}{m}\right)^{m/p}-1$$

gdzie $p$ to liczba płatności w roku.

**Przykład 5. Wpłaty półroczne, kapitalizacja kwartalna.** Stopa 8% rocznie, wpłaty po 2 000 zł na koniec półrocza przez 3 lata.

1. Kwartalnie 2%, więc za półrocze $1{,}02^2-1 = 4{,}04\%$, a nie 4%.
2. $k=6$, czynnik $6{,}6396$.
3. Suma: **13 279,30 zł**.

W pytaniach KNF okresy zwykle się zgadzają. Zdarzyło się jednak pytanie o rentę wieczystą, w którym wypłata była „kwartalna”, a kapitalizacja „półroczna”, i klucz traktował wypłatę jak półroczną. Gdy dokładne liczenie nie daje żadnej z odpowiedzi, sprawdź, czy pasuje mnożnik z kapitalizacji podanej w treści.

## Zadania z rozwiązaniem

**Zadanie 1. Ile uzbierasz.** Na koniec każdego kwartału wpłacasz 500 zł przez 3 lata, 12% rocznie, kapitalizacja kwartalna. Ile uzbierasz?

1. $i=0{,}12/4=0{,}03$, $k=12$.
2. $FV = 500\cdot\frac{1{,}03^{12}-1}{0{,}03} = 500\cdot14{,}1920 =$ **7 096,01 zł**.

Gdyby wpłaty były na początku kwartału: $\cdot1{,}03$, czyli 7 308,90 zł.

**Zadanie 2. Ile wpłacać.** Ile wpłacać na koniec każdego półrocza, aby po 6 latach mieć 50 000 zł przy 8% i kapitalizacji półrocznej?

1. $i=0{,}04$, $k=12$, czynnik $=15{,}0258$.
2. $A = 50\,000/15{,}0258 =$ **3 327,61 zł**.
3. Kontrola: $12\cdot3\,327{,}61 = 39\,931{,}30$ zł wpłat, reszta to odsetki.

**Zadanie 3. Kapitał na wypłaty.** Co roku chcesz wypłacać 24 000 zł przez 20 lat, na koniec roku, stopa 5%. Jaki kapitał jest potrzebny?

$24\,000\cdot12{,}4622 =$ **299 093,05 zł**.

**Zadanie 4. Ile można wybierać.** Wpłacasz dziś 80 000 zł, 8% rocznie, kapitalizacja kwartalna. Ile możesz wybierać na koniec każdego kwartału przez 5 lat, aż do wyczerpania środków?

1. $i=0{,}02$, $k=20$, czynnik wartości bieżącej $16{,}3514$.
2. $80\,000/16{,}3514 =$ **4 892,54 zł**.
3. Kontrola: 20 wypłat to 97 850,75 zł, czyli więcej niż wpłacone 80 000 zł. Różnicę daje oprocentowanie.

**Zadanie 5. Po jakim czasie (z sumy oszczędności).** Wpłacasz 1 800 zł na koniec każdego kwartału, 8% rocznie, kapitalizacja kwartalna. Po ilu latach będzie 66 692,18 zł?

1. Czynnik: $66\,692{,}18/1\,800 = 37{,}0512$.
2. Ze wzoru: $1{,}02^k = 1+37{,}0512\cdot0{,}02 = 1{,}7410$.
3. Mnożysz 1,02 kolejno, licząc kroki, aż dojdziesz do 1,7410. Wychodzi $k=28$.
4. To **28 kwartałów, czyli 7 lat**. Przeczytaj, czy pytanie jest o lata, czy o kwartały.

Logarytm nie jest potrzebny. Możesz też wstawić odpowiedzi: 7 lat to 28 okresów, więc sprawdzasz $1{,}02^{28}$.

**Zadanie 6. Jaka stopa (z sumy oszczędności).** 3 000 zł na koniec każdego półrocza przez 8 lat daje 60 470,64 zł. Jakie jest oprocentowanie roczne przy kapitalizacji półrocznej?

1. $k=16$, czynnik $60\,470{,}64/3\,000 = 20{,}1569$.
2. Próbujesz stóp za półrocze. Przy 2%: 18,6393, za mało. Przy 3%: 20,1569, pasuje.
3. Rocznie $2\cdot3\% =$ **6%**. W odpowiedziach będzie też 3%.

Od czego zacząć próby? Podziel czynnik przez liczbę płatności: $20{,}1569/16 = 1{,}260$. Nadwyżka nad 1 podzielona przez połowę liczby odstępów, czyli $0{,}260/7{,}5 = 3{,}5\%$, daje górny szacunek stopy okresowej. Prawdziwa jest trochę niższa, tutaj 3%.

**Zadanie 7. Jaka stopa (z wypłat).** Wpłacasz dziś 52 815,61 zł i możesz wybierać 5 000 zł na koniec każdego półrocza przez 7 lat. Jakie jest oprocentowanie roczne?

1. $k=14$, czynnik wartości bieżącej: 10,5631.
2. Próby: 3% daje 11,2961, 4% daje 10,5631, 5% daje 9,8986. Uwaga: przy PV wyższa stopa **obniża** czynnik.
3. Półrocznie 4%, rocznie **8%**.

**Zadanie 8. Na jak długo wystarczy.** 60 000 zł na koncie, 6% rocznie, kapitalizacja kwartalna, wypłaty 2 995,45 zł na koniec kwartału. Na ile lat wystarczy?

1. $i=0{,}015$, czynnik $60\,000/2\,995{,}45 = 20{,}0304$.
2. $1{,}015^{-k} = 1-20{,}0304\cdot0{,}015 = 0{,}6995$, więc $1{,}015^k = 1/0{,}6995 = 1{,}4295$.
3. Mnożąc kolejno, dochodzisz do $k=24$ kwartałów, czyli **6 lat**.

**Zadanie 9. Renta wieczysta półroczna.** Renta wieczysta wypłaca 300 zł co pół roku, a stopa nominalna wynosi 8% z kapitalizacją półroczną. Ile jest warta?

$300/0{,}04 =$ **7 500 zł**. Stopa musi być półroczna, bo płatność jest półroczna.

**Zadanie 10. Renta odroczona.** Pierwsza wypłata renty wieczystej (1 000 zł) nastąpi dopiero za 4 lata, dalej co roku, stopa 5%.

1. Wzór $A/i$ daje wartość na okres przed pierwszą płatnością, czyli na koniec 3. roku: 20 000 zł.
2. Cofamy o 3 lata: $20\,000/1{,}05^3 =$ **17 276,75 zł**.

Tak samo postępujesz ze zwykłą rentą. Sześć rocznych płatności po 4 000 zł, pierwsza za 3 lata, stopa 6%: $4\,000\cdot4{,}9173 = 19\,669{,}30$ zł na koniec 2. roku, a dziś $19\,669{,}30/1{,}06^2 =$ **17 505,60 zł**.

**Zadanie 11. Dwa etapy.** Przez 5 lat wpłacasz 2 000 zł na koniec każdego kwartału, potem przez 3 lata wybierasz równe kwoty na koniec kwartału. Stopa 8%, kapitalizacja kwartalna. Ile wybierasz?

1. Oszczędzanie: $2\,000\cdot24{,}2974 = 48\,594{,}74$ zł.
2. Wypłaty: $48\,594{,}74/10{,}5753 =$ **4 595,10 zł**.

## Jak pyta o to KNF

- **Schemat obliczeniowy.** Zdanie zaczyna się od „Jeżeli inwestor odkłada…” albo „Jaką kwotę powinien…”. Podkreśl cztery rzeczy: kwotę, stopę roczną, częstotliwość kapitalizacji i liczbę **lat**. Dopiero z nich powstają $i$ oraz $k$.
- **Odpowiedzi to cztery kombinacje.** Zwykle poprawna używa stopy okresowej i liczby okresów, a pozostałe łączą stopę roczną z okresami, roczną z latami albo okresową z latami. Dlatego błędny wynik prawie zawsze **znajdziesz** wśród odpowiedzi. To, że Twoja liczba jest na liście, niczego nie potwierdza.
- **Pytania o stopę i czas.** W odpowiedziach jest wartość okresowa (np. 2%) i roczna (8%) oraz liczba kwartałów (16) i lat (4). Na końcu wróć do ostatniego zdania pytania.
- **Teoria.** Najpierw podkreśl, czy szukasz zdania prawdziwego, czy **nieprawdziwego**, i czy chodzi o wartość bieżącą (obecną), czy przyszłą.
- **Cztery przepływy.** Pracochłonne, ale pewne. Zostaw je na koniec, jeżeli brakuje czasu.

## Typowe błędy

Pomyłki 1-3 pokazano na jednym zadaniu: 1 000 zł na koniec każdego kwartału, 3 lata, 8% rocznie, kapitalizacja kwartalna. Poprawnie $i=2\%$, $k=12$, wynik **13 412,09 zł**.

### Pomyłka 1: stopa roczna i liczba lat

$1\,000\cdot\frac{1{,}08^3-1}{0{,}08} = 3\,246{,}40$ zł. To wynik dla **trzech** wpłat rocznych. Sygnał: wpłat jest 12 po 1 000 zł, więc suma nie może być mniejsza niż 12 000 zł.

### Pomyłka 2: stopa kwartalna, ale liczba lat

$1\,000\cdot\frac{1{,}02^3-1}{0{,}02} = 3\,060{,}40$ zł. Stopa została podzielona, a liczba okresów została. Znowu mniej niż suma samych wpłat.

### Pomyłka 3: stopa roczna przy liczbie kwartałów

$1\,000\cdot\frac{1{,}08^{12}-1}{0{,}08} = 18\,977{,}13$ zł. Ten błąd jest groźniejszy, bo wynik przekracza sumę wpłat i wygląda wiarygodnie. Kontrola: odsetki 6 977 zł od 12 000 zł wpłat w 3 lata przy 8% to zdecydowanie za dużo. Orientacyjnie środki leżą średnio półtora roku, więc odsetki powinny być bliskie $12\,000\cdot0{,}08\cdot1{,}5 = 1\,440$ zł.

### Pomyłka 4: zwykła kapitalizacja zamiast renty

$1\,000\cdot1{,}02^{12} = 1\,268{,}24$ zł. To wartość **jednej** wpłaty po trzech latach. Słowa „odkłada na koniec każdego” oznaczają ciąg wpłat, więc potrzebny jest cały czynnik z odejmowaniem jedynki i dzieleniem przez stopę.

### Pomyłka 5: wzór na FV zamiast PV

Dziś masz 80 000 zł i chcesz wybierać przez 20 kwartałów przy 2%. Kto podzieli przez czynnik przyszły, dostanie $80\,000/24{,}2974 = 3\,292{,}54$ zł. To mniej niż $80\,000/20 = 4\,000$ zł, czyli mniej, niż gdyby pieniądze leżały bez odsetek. Poprawnie 4 892,54 zł. Duża kwota leży **dziś**, więc PV.

### Pomyłka 6: podanie stopy okresowej jako rocznej

Z zadania 6 wychodzi 3% za półrocze i na tym łatwo skończyć, bo 3% jest wśród odpowiedzi. Pytanie brzmi „w skali roku”, więc mnożysz przez 2 i zaznaczasz **6%**.

### Pomyłka 7: kwartały wzięte za lata

Z zadania 5 wychodzi $k=28$. W odpowiedziach jest i 28, i 7. Jeżeli pytanie brzmi „po ilu **latach**”, dzielisz przez 4. Jeżeli „po ilu **kwartałach**”, zostawiasz 28. KNF zadaje obie wersje.

### Pomyłka 8: renta wieczysta ze stopą roczną

6 000 zł co kwartał, stopa 6% rocznie. Kto podzieli przez 0,06, dostanie 100 000 zł. Tymczasem 100 000 zł daje 1 500 zł kwartalnie, a nie 6 000 zł. Poprawnie $6\,000/0{,}015 =$ **400 000 zł**.

### Pomyłka 9: przecinek w stopie ułamkowej

Stopa 6,40% z kapitalizacją kwartalną to 1,60% za kwartał, czyli **0,016**. Przy rencie wieczystej, gdzie dzielisz przez stopę, wpisanie 0,16 zmniejsza wynik dziesięć razy, a 0,0016 zwiększa. Zapisuj pełny ułamek, zanim zaczniesz dzielić.

### Pomyłka 10: wybór przepływu „na oko”

Rozumowanie: „najniższa stopa, więc najmniej straci na dyskontowaniu” albo „najbliższy termin, więc najwięcej wart”. W przykładzie 2 najniższą stopę miał przepływ za 24 lata (320,81 zł), najbliższy był przepływ za 3 lata (320,93 zł), a oba przegrały z kwotą 512 zł za 4 lata (325,39 zł). Żadna pojedyncza cecha nie rozstrzyga.

### Pomyłka 11: odwrócony wpływ stopy na PV

„Wyższa stopa to więcej odsetek, więc renta jest więcej warta”. To prawda dla wartości **przyszłej**. Dla bieżącej jest odwrotnie: 1 000 zł przez 10 okresów jest dziś warte 8 530 zł przy 3%, ale tylko 7 360 zł przy 6%.

### Pomyłka 12: dzielenie zamiast mnożenia przy rencie z góry

Zdanie „renta z góry to renta z dołu podzielona przez $1+i$” jest fałszywe. Ustal najpierw, która jest większa: z góry, bo pieniądze przychodzą wcześniej. Od mniejszej do większej idzie się mnożeniem.

### Pomyłka 13: cofnięcie renty odroczonej o jeden okres za dużo

Pierwsza płatność za 4 lata, więc ktoś dzieli przez $1{,}05^4$ i dostaje 16 454,05 zł. Wzór na rentę z dołu ustawia wartość **okres przed** pierwszą płatnością, więc cofasz o 3 lata: 17 276,75 zł.

## Do zapamiętania

- Kwoty sprowadzamy do jednego momentu, zanim je dodamy lub porównamy.
- Najpierw $i=r/m$ oraz $k=n\cdot m$, dopiero potem wzór.
- Duża kwota na końcu: czynnik FV. Duża kwota dziś: czynnik PV.
- Czynnik FV jest większy od liczby płatności, a czynnik PV mniejszy.
- Kwotę płatności dostajesz, **dzieląc** dużą kwotę przez czynnik.
- Szukając czasu: $(1+i)^k = 1+\frac{FV\cdot i}{A}$ i liczysz kroki na kalkulatorze.
- Szukając stopy: wylicz czynnik i sprawdzaj odpowiedzi, a na końcu pomnóż przez $m$.
- Renta z góry jest warta $(1+i)$ razy więcej niż z dołu.
- Wyższa stopa: PV renty maleje, FV renty rośnie.
- Większa wpłata i więcej wpłat: rosną obie wartości.
- Renta wieczysta: płatność podzielona przez stopę za okres płatności. Rosnąca: $A_1/(i-g)$.
- Wzór na rentę z dołu daje wartość na okres przed pierwszą płatnością.
- Przy czterech przepływach licz wszystkie cztery.
- Trafienie w jedną z odpowiedzi nie dowodzi, że wynik jest dobry: błędne kombinacje też tam są.
