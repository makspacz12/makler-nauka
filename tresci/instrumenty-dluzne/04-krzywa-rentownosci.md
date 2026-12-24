---
tytul: "Krzywa rentowności i struktura terminowa stóp"
dzial: "Analiza i wycena instrumentów dłużnych"
temat: "Struktura terminowa stóp procentowych"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
  - "Decyzja RPP z grudnia 2026, https://bank.pl/decyzja-rpp-stopy-procentowe-w-grudniu-26-na-niezmienionym-poziomie/"
---

# Krzywa rentowności i struktura terminowa stóp

## Czym jest krzywa rentowności

Krzywa rentowności (krzywa dochodowości) pokazuje rentowność obligacji o takim samym ryzyku kredytowym, najczęściej skarbowych, w zależności od czasu do wykupu. Na osi poziomej są lata, na pionowej procenty. **Struktura terminowa stóp procentowych** to właśnie ta zależność stopy od terminu.

Po co to maklerowi? Krzywa jest punktem odniesienia do wyceny każdej obligacji, pokazuje, czego rynek oczekuje od banku centralnego, i decyduje, czy klientowi opłaca się pożyczać pieniądze na długo.

| Kształt | Opis | Zwykłe odczytanie |
|---|---|---|
| Normalna (rosnąca, **normal**) | długie stopy wyższe od krótkich | oczekiwany wzrost gospodarczy lub inflacji, premia za termin |
| Płaska (**flat**) | stopy podobne | okres przejściowy, niepewność |
| Odwrócona (malejąca, **inverted**) | krótkie stopy wyższe od długich | oczekiwane obniżki stóp, często zapowiedź spowolnienia |
| Garbata (łukowata, **humped**) | najwyższe stopy średnioterminowe | oczekiwany wzrost, a potem spadek stóp |

**Przykład 1. Rozpoznaj kształt.** Stopy dla 1 roku, 5 i 10 lat:

| Zestaw | 1 rok | 5 lat | 10 lat | Kształt |
|---|---|---|---|---|
| A | 3,5% | 4,4% | 5,2% | normalna |
| B | 6,0% | 5,1% | 4,6% | odwrócona |
| C | 4,8% | 5,6% | 4,9% | łukowata |
| D | 5,0% | 5,0% | 5,1% | płaska |

## Jak krzywa się zmienia

Krzywa może przesunąć się **równolegle** (wszystkie stopy o tyle samo) albo zmienić **nachylenie** lub wygięcie. KNF pyta o nachylenie w sposób, który łatwo pomylić, bo krzywa malejąca zachowuje się odwrotnie niż rosnąca.

Nachylenie rozumiemy tu jako **stromość**, czyli wielkość różnicy między stopą długą a krótką, bez względu na znak. Im większa różnica, tym bardziej stroma krzywa. Wystarczy jedno pytanie: czy różnica się **powiększa**, czy **zmniejsza**?

| Co się dzieje ze stopami | Krzywa rosnąca | Krzywa malejąca |
|---|---|---|
| wszystkie zmieniają się o tyle samo | bez zmian | bez zmian |
| krótkie rosną **mniej** niż długie | nachylenie rośnie | nachylenie spada |
| krótkie rosną **więcej** niż długie | nachylenie spada | nachylenie rośnie |
| krótkie maleją **mniej** niż długie | nachylenie spada | nachylenie rośnie |
| krótkie maleją **więcej** niż długie | nachylenie rośnie | nachylenie spada |

Nie ucz się tabeli na pamięć. Wstaw liczby i policz różnicę.

**Przykład 2. Sprawdzenie na liczbach.** Stopy długie rosną o 2 pp., średnie o 1 pp., krótkie wcale.

| | Krótka | Średnia | Długa | Wielkość różnicy |
|---|---|---|---|---|
| rosnąca przed | 3% | 4% | 5% | 2 pp. |
| rosnąca po | 3% | 5% | 7% | **4 pp.**, bardziej stroma |
| malejąca przed | 8% | 6,5% | 5% | 3 pp. |
| malejąca po | 8% | 7,5% | 7% | **1 pp.**, bardziej płaska |

Ten sam ruch zwiększył nachylenie jednej krzywej, a zmniejszył drugiej. Skrót: stopy długie „odjeżdżają” w górę, więc krzywa rosnąca staje się bardziej stroma, a malejąca się prostuje.

**Przykład 3. Spadek stóp.** Krzywa malejąca 8%, 6,5%, 5%. Krótkie spadają o 0,5 pp., średnie o 1 pp., długie o 2 pp. Po zmianie: 7,5%, 5,5%, 3%. Różnica wzrosła z 3 do **4,5 pp.**, więc nachylenie krzywej malejącej wzrosło.

## Stopa spot i stopa forward

**Stopa spot** $s_n$ to rentowność obligacji zerokuponowej na $n$ lat. **Stopa forward** $f$ to stopa uzgodniona dziś na okres w przyszłości. Bez okazji do arbitrażu inwestycja na 2 lata musi dać tyle samo co inwestycja na rok z zagwarantowanym przedłużeniem:

$$(1+s_2)^2 = (1+s_1)(1+f_{1{,}2})$$

Ogólnie, dla okresu od roku $a$ do $b$:

$$f_{a,b} = \left(\frac{(1+s_b)^b}{(1+s_a)^a}\right)^{\frac{1}{b-a}}-1$$

Gdy krzywa spot rośnie, stopy forward leżą nad nią. Gdy maleje, pod nią. Powód: stopa dwuletnia jest w przybliżeniu średnią z pierwszego i drugiego roku. Skoro średnia jest wyższa niż pierwszy rok, drugi musi być jeszcze wyższy.

**Bootstrapping** to wyznaczanie stóp spot po kolei z cen obligacji kuponowych: znając $s_1$, z obligacji dwuletniej liczymy $s_2$ i tak dalej. Trzeba to robić, bo obligacji zerokuponowych na wszystkie terminy zwykle nie ma.

**Przykład 4. Arbitraż przy złej stopie forward.** $s_1=4\%$, $s_2=5\%$, więc uczciwy forward to 6,01%. Bank proponuje lokatę terminową na drugi rok na 7%.

1. Pożyczasz 1 000 zł na 2 lata na 5%: do oddania $1\,000\cdot1{,}05^2 = 1\,102{,}50$ zł.
2. Lokujesz na rok na 4%, a potem na drugi rok na umówione 7%: $1\,000\cdot1{,}04\cdot1{,}07 =$ 1 112,80 zł.
3. Zysk bez ryzyka: **10,30 zł**. Takie okazje znikają, dlatego forward wynika ze stóp spot.

## Teorie kształtu krzywej

**Teoria (czystych) oczekiwań.** Stopa długa jest średnią oczekiwanych stóp krótkich. Krzywa rosnąca oznacza, że rynek oczekuje wzrostu stóp, a malejąca, że spadku. Stopa forward jest prognozą przyszłej stopy. Premii za termin nie ma.

**Teoria preferencji płynności.** Inwestorzy wolą krótkie terminy, bo cena długiej obligacji mocniej się waha, więc za dłuższe żądają premii. Premia **rośnie wraz z horyzontem** inwestycji. Krzywa zwykle rośnie nawet wtedy, gdy nikt nie oczekuje zmiany stóp. Stopa forward to oczekiwana stopa plus premia.

**Teoria segmentacji rynku.** Uczestnicy działają tylko w swoich segmentach, np. banki w krótkim, a zakłady ubezpieczeń i fundusze emerytalne w długim. Każdy segment ma własny popyt i podaż, dlatego krzywa może mieć **dowolny** kształt: normalny, odwrócony, płaski i łukowaty.

**Teoria preferowanego obszaru (preferowanego habitatu).** Łagodniejsza wersja segmentacji: inwestor opuści swój segment, jeśli dostanie odpowiednią premię. Premia może być dodatnia lub ujemna i nie musi rosnąć z terminem.

| Teoria | Premia | Kształty, które wyjaśnia | Zmiana segmentu |
|---|---|---|---|
| oczekiwań | brak | wszystkie, zależnie od oczekiwań | swobodna, terminy są zamienne |
| preferencji płynności | dodatnia, rośnie z terminem | najlepiej **normalną** | możliwa za premią |
| segmentacji | nie dotyczy | **wszystkie cztery** | brak |
| preferowanego habitatu | dowolnego znaku | wszystkie | za odpowiednią premią |

**Oczekiwania i kształt.** Według teorii oczekiwań:

- oczekiwana przyszła stopa krótka **wyższa** od obecnej: krzywa normalna,
- **niższa** od obecnej: krzywa odwrócona,
- **taka sama**: krzywa płaska.

**Przykład 5. Oczekiwania plus premia.** Stopa roczna dziś 4%, za rok oczekiwana też 4%. Premia za płynność na drugi rok 0,60 pp.

1. Czyste oczekiwania: $s_2=\sqrt{1{,}04\cdot1{,}04}-1 = 4\%$. Krzywa **płaska**.
2. Preferencja płynności: $s_2=\sqrt{1{,}04\cdot1{,}046}-1 =$ **4,30%**. Krzywa **rosnąca**, mimo braku oczekiwań na podwyżki.
3. Wniosek: z samej rosnącej krzywej nie da się jednoznacznie odczytać, czego oczekuje rynek.

## Co wpływa na kształt

- polityka banku centralnego, najsilniej na krótki koniec (stopa referencyjna NBP w grudniu 2026 wynosi 3,75%),
- oczekiwana inflacja i wzrost gospodarczy, silniej na długi koniec,
- podaż obligacji skarbowych, czyli potrzeby pożyczkowe państwa,
- popyt inwestorów, w tym zagranicznych i banku centralnego (skup aktywów obniża długi koniec),
- premia za ryzyko i płynność.

**Sytuacja 1. Cykl obniżek.** Rynek spodziewa się serii obniżek stóp. Krótkie stopy jeszcze stoją wysoko, bo zależą od obecnej decyzji banku centralnego, a długie już spadają, bo uwzględniają przyszłość. Krzywa się odwraca. Zarządzający, który wierzy w obniżki, kupuje długie obligacje mimo ich niższej rentowności, bo zarobi na wzroście ceny.

## Zarabianie na kształcie krzywej

Gdy krzywa rośnie i się nie zmienia, obligacja z upływem czasu „zjeżdża” po niej w stronę niższych stóp. Dzięki temu jej cena rośnie szybciej, niż wynika z samej rentowności zakupu. Nazywa się to jazdą po krzywej (riding the yield curve).

**Przykład 6. Jazda po krzywej.** Stopy spot: 4% na rok, 5% na 2 lata. Masz horyzont jednego roku.

1. Możliwość pierwsza: papier roczny. Wynik to 4%.
2. Możliwość druga: kupujesz zerokuponową 2-letnią za $100/1{,}05^2 = 90{,}70$ zł.
3. Po roku jest to papier roczny. Przy niezmienionej krzywej kosztuje $100/1{,}04 = 96{,}15$ zł.
4. Zysk: $96{,}15/90{,}70-1 =$ **6,01%**, dokładnie tyle, ile stopa forward.
5. Ryzyko: jeżeli stopa roczna wzrośnie do 6,01%, sprzedasz za $100/1{,}0601 = 94{,}33$ zł i zarobisz tylko 4%. Przy większym wzroście wynik będzie gorszy niż z papieru rocznego.

Stopa forward jest więc **progiem opłacalności**: dłuższy papier wygrywa, gdy przyszła stopa okaże się niższa od forwardu.

## Zadania z rozwiązaniem

**Zadanie 1.** $s_1=4\%$, $s_2=5\%$. Jaka jest stopa forward na drugi rok?

$1{,}05^2/1{,}04-1 =$ **6,01%**.

**Zadanie 2.** $s_1=4\%$, $s_3=5{,}5\%$. Średnioroczna stopa forward na lata 2 i 3?

$\sqrt{1{,}055^3/1{,}04}-1 =$ **6,26%**.

**Zadanie 3.** Obligacja dwuletnia o nominale 100 zł i kuponie 6% kosztuje 101 zł. Roczna stopa spot to 5%. Wyznacz $s_2$.

1. Kupon po roku: $6/1{,}05 = 5{,}71$ zł.
2. Na drugi rok zostaje $101-5{,}71 = 95{,}29$ zł.
3. $s_2 = \sqrt{106/95{,}29}-1 =$ **5,47%**.

**Zadanie 4.** Roczna stopa wynosi dziś 5%, a rynek oczekuje, że za rok będzie wynosić 3%. Jaka jest stopa dwuletnia według teorii czystych oczekiwań i jaki kształt ma krzywa?

$\sqrt{1{,}05\cdot1{,}03}-1 =$ **4,00%**. Jest niższa od rocznej, więc krzywa jest odwrócona.

**Zadanie 5. Wycena stopami spot.** Obligacja 3-letnia, nominał 1 000 zł, kupon 5%. Stopy spot: 3%, 4% i 5%. Cena?

1. $50/1{,}03 = 48{,}54$; $50/1{,}04^2 = 46{,}23$; $1\,050/1{,}05^3 = 907{,}03$.
2. Cena: **1 001,80 zł**. Każda płatność ma **własną** stopę.
3. Dyskontowanie wszystkiego przez 5% dałoby 1 000 zł, czyli za mało.

## Jak pyta o to KNF

- **Nachylenie**: dwie krzywe i zmiana stóp opisana słownie („rosną mniej niż… a te z kolei mniej niż…”). Narysuj trzy punkty przed i po.
- **Teoria i kształty** w zestawach I-IV. Segmentacja: zaznaczasz wszystkie cztery. Preferencja płynności „najczęściej wyjaśnia”: tylko normalną.
- **Rozpoznanie teorii po opisie**: „premia rosnąca wraz z horyzontem” to preferencja płynności. „Odrębne segmenty popytu i podaży” to segmentacja.
- **Oczekiwania**: oczekiwana stopa krótka niższa od obecnej daje krzywą odwróconą.

## Typowe błędy

### Pomyłka 1: nachylenie obu krzywych zmienia się tak samo

„Długie stopy rosną szybciej, więc każda krzywa jest bardziej stroma”. W przykładzie 2 krzywa malejąca spłaszczyła się z 3 pp. do 1 pp. Zawsze ustal najpierw, która krzywa jest w pytaniu.

### Pomyłka 2: przesunięcie równoległe jako zmiana nachylenia

Stopy 3%, 4%, 5% rosną wszystkie o 1 pp. do 4%, 5%, 6%. Różnica nadal wynosi 2 pp. Zmienił się **poziom**, a nie nachylenie.

### Pomyłka 3: segmentacja tylko dla krzywej normalnej

Osobny popyt i podaż w każdym segmencie nie narzucają kierunku, więc możliwe są **wszystkie cztery** kształty. Do krzywej normalnej przywiązana jest teoria preferencji płynności.

### Pomyłka 4: „krzywa rosnąca zawsze oznacza oczekiwany wzrost stóp”

Tak jest tylko w teorii czystych oczekiwań. W przykładzie 5 krzywa rośnie z 4% do 4,30%, a oczekiwana stopa się nie zmienia. Wystarczy premia.

### Pomyłka 5: forward przez odejmowanie

$s_1=4\%$, $s_3=5{,}5\%$. Ktoś liczy $3\cdot5{,}5-4 = 12{,}5\%$ i podaje to jako stopę roczną. To suma za **dwa** lata. Po podzieleniu wychodzi 6,25% i jest to już tylko przybliżenie. Dokładnie 6,26%.

### Pomyłka 6: forward niższy od stopy spot przy krzywej rosnącej

„Forward leży pomiędzy 4% a 5%”. Pomiędzy leży **średnia**. Skoro dwa lata dają średnio 5%, a pierwszy tylko 4%, drugi musi dać około 6%.

### Pomyłka 7: jedna stopa do wszystkich płatności

W zadaniu 5 dyskontowanie całości stopą trzyletnią zaniża cenę o 1,80 zł. Jedną stopą można dyskontować, gdy jest to YTM **tej** obligacji albo krzywa jest płaska.

### Pomyłka 8: jedna krzywa z obligacji o różnym ryzyku

Punkt dla 3 lat z obligacji skarbowej, a dla 5 lat z korporacyjnej. Różnica wynika wtedy z ryzyka kredytowego, a nie z terminu. Krzywą buduje się z papierów o **takim samym** ryzyku.

### Pomyłka 9: habitat pomylony z preferencją płynności

Obie teorie mówią o premii. W preferencji płynności premia **zawsze rośnie** z terminem. W teorii habitatu jest zapłatą za wyjście z ulubionego segmentu, więc może działać także w stronę krótkich terminów.

## Do zapamiętania

- Krzywa normalna: długie stopy wyższe. Odwrócona: krótkie wyższe. Łukowata: najwyższe średnie.
- Krzywa odwrócona sygnalizuje oczekiwane obniżki.
- Przesunięcie równoległe nie zmienia nachylenia.
- Długie rosną mocniej: rosnąca bardziej stroma, malejąca bardziej płaska.
- Długie spadają mocniej: rosnąca bardziej płaska, malejąca bardziej stroma.
- Forward wynika ze stóp spot przez brak arbitrażu: $(1+s_2)^2=(1+s_1)(1+f)$.
- Przy rosnącej krzywej spot forward leży nad nią.
- Czyste oczekiwania: bez premii, stopa długa to średnia oczekiwanych krótkich.
- Preferencja płynności: premia rośnie z terminem, wyjaśnia krzywą normalną.
- Segmentacja: osobne rynki, wszystkie kształty.
- Habitat: wyjście z segmentu za premią dowolnego znaku.
