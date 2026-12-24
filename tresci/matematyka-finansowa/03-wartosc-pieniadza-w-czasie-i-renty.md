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

## Przenoszenie kwot w czasie

W przyszłość przenosimy kwotę, mnożąc ją przez czynnik $(1+r)^n$. Do dziś cofamy, dzieląc przez ten sam czynnik. To drugie nazywa się dyskontowaniem.

$$PV = \frac{FV}{(1+r/m)^{mn}}$$

Zasada podstawowa: dodawać i porównywać wolno tylko kwoty z tego samego momentu.

## Renta, czyli ciąg równych płatności

Renta (annuitet) to seria jednakowych wpłat lub wypłat $A$ w równych odstępach. Rozróżniamy:

- **rentę z dołu** (zwykłą): płatność na koniec okresu,
- **rentę z góry**: płatność na początku okresu.

W poniższych wzorach $i$ to stopa **za jeden okres** (np. $r/4$ przy kwartałach), a $k$ to **liczba płatności**.

Wartość przyszła renty z dołu mówi, ile uzbieramy:

$$FV_A = A\cdot\frac{(1+i)^k-1}{i}$$

Wartość bieżąca renty z dołu mówi, ile taki ciąg jest wart dziś:

$$PV_A = A\cdot\frac{1-(1+i)^{-k}}{i}$$

W rencie z góry każda płatność następuje o okres wcześniej, więc każda jest warta $(1+i)$ razy więcej:

$$PV_{\text{z góry}} = PV_A\,(1+i)\qquad FV_{\text{z góry}} = FV_A\,(1+i)$$

## Renta wieczysta

To ciąg płatności bez końca. Mimo to ma skończoną wartość, bo bardzo odległe kwoty są dziś warte prawie nic.

$$PV_\infty = \frac{A}{i}$$

Jeżeli płatność rośnie w każdym okresie o stałą stopę $g<i$, a pierwsza wyniesie $A_1$ za jeden okres:

$$PV_\infty = \frac{A_1}{i-g}$$

Ten sam wzór wróci przy wycenie akcji jako model Gordona.

## Gdy stopa nie pasuje do okresu płatności

Bywa, że płatności są miesięczne, a odsetki kapitalizuje się kwartalnie. Najpierw trzeba policzyć stopę równoważną dla okresu płatności:

$$i = \left(1+\frac{r}{m}\right)^{m/p}-1$$

gdzie $p$ to liczba płatności w roku.

## Zadania z rozwiązaniem

**Zadanie 1.** Na koniec każdego kwartału wpłacasz 500 zł przez 3 lata, 12% rocznie, kapitalizacja kwartalna. Ile uzbierasz?

1. $i=0{,}12/4=0{,}03$, $k=12$.
2. $FV = 500\cdot\frac{1{,}03^{12}-1}{0{,}03} = 500\cdot14{,}1920 =$ **7 096,01 zł**.

Gdyby wpłaty były na początku kwartału: $\cdot1{,}03$, czyli 7 308,90 zł.

**Zadanie 2.** Ile wpłacać na koniec każdego półrocza, aby po 6 latach mieć 50 000 zł przy 8% i kapitalizacji półrocznej?

1. $i=0{,}04$, $k=12$, czynnik $=15{,}0258$.
2. $A = 50\,000/15{,}0258 =$ **3 327,61 zł**.

**Zadanie 3.** Co roku chcesz wypłacać 24 000 zł przez 20 lat, na koniec roku, stopa 5%. Jaki kapitał jest potrzebny?

$24\,000\cdot12{,}4622 =$ **299 093,05 zł**.

**Zadanie 4.** Renta wieczysta wypłaca 300 zł co pół roku, a stopa nominalna wynosi 8% z kapitalizacją półroczną. Ile jest warta?

$300/0{,}04 =$ **7 500 zł**. Stopa musi być półroczna, bo płatność jest półroczna.

**Zadanie 5.** Pierwsza wypłata renty wieczystej (1 000 zł) nastąpi dopiero za 4 lata, dalej co roku, stopa 5%.

1. Wzór $A/i$ daje wartość na okres przed pierwszą płatnością, czyli na koniec 3. roku: 20 000 zł.
2. Cofamy o 3 lata: $20\,000/1{,}05^3 =$ **17 276,75 zł**.

## Typowe błędy

- Wstawienie stopy rocznej do renty kwartalnej.
- Pomylenie wzoru na wartość przyszłą i bieżącą. Oszczędzanie na cel to FV, a wypłaty lub kredyt to PV.
- Niezauważenie zwrotu „na początku okresu” lub „z góry”.
- Przy rencie odroczonej cofanie o jeden okres za dużo.

## Do zapamiętania

- Kwoty sprowadzamy do jednego momentu, zanim je dodamy.
- Do wzoru na rentę wchodzi stopa okresowa i liczba płatności.
- Renta z góry jest warta $(1+i)$ razy więcej niż z dołu.
- Renta wieczysta: płatność podzielona przez stopę za okres płatności.
