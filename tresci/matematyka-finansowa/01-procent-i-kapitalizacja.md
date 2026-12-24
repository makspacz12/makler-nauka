---
tytul: "Procent prosty i składany, stopa nominalna i efektywna"
dzial: "Matematyka finansowa"
temat: "Procent i kapitalizacja"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Procent prosty i składany, stopa nominalna i efektywna

## Po co to jest

Pieniądz dziś jest wart więcej niż ta sama kwota za rok, bo dzisiejszą kwotę można ulokować i zarobić odsetki. Odsetki to cena za korzystanie z cudzego kapitału. Prawie każde zadanie obliczeniowe na egzaminie sprowadza się do przeliczania kwot między różnymi momentami.

Oznaczenia używane w całym kursie:

- $PV$ (present value): wartość bieżąca, czyli kwota na dziś,
- $FV$ (future value): wartość przyszła,
- $r$: roczna stopa procentowa zapisana ułamkiem, czyli 8% to 0,08,
- $n$: liczba lat,
- $m$: liczba kapitalizacji w roku (roczna 1, półroczna 2, kwartalna 4, miesięczna 12).

## Procent prosty

Odsetki liczy się zawsze od kapitału początkowego. Nie dopisuje się ich do kapitału, więc same nie zarabiają. Tak liczy się zwykle instrumenty krótkie, na przykład bony i lokaty do roku.

$$FV = PV\,(1 + r\,n)$$

Gdy okres jest podany w dniach $t$, w miejsce $n$ wstawiamy $t/365$ albo $t/360$. Baza dni wynika z treści zadania.

## Procent składany

Odsetki po każdym okresie dopisuje się do kapitału. Od tego momentu one także zarabiają. Dopisanie odsetek nazywa się kapitalizacją.

$$FV = PV\left(1 + \frac{r}{m}\right)^{m n}$$

Stopa $r$ jest nominalna, czyli roczna. W jednym okresie dostajemy tylko $r/m$, a okresów jest $m\,n$. Zawsze zmieniamy obie liczby jednocześnie.

Gdy kapitalizacja zachodzi bez przerwy, $m$ dąży do nieskończoności i powstaje kapitalizacja ciągła. Stosuje się ją w wycenie opcji i kontraktów.

$$FV = PV\,e^{r n}$$

## Stopa nominalna i efektywna

Dwie oferty 12% nie są równe, gdy jedna kapitalizuje odsetki raz w roku, a druga co miesiąc. Do porównania służy efektywna stopa roczna. Mówi ona, ile procent naprawdę przybędzie po roku.

$$r_{ef} = \left(1 + \frac{r}{m}\right)^{m} - 1$$

Dla kapitalizacji ciągłej:

$$r_{ef} = e^{r} - 1$$

| Kapitalizacja stopy nominalnej 12% | Stopa efektywna |
|---|---|
| roczna | 12,0000% |
| półroczna | 12,3600% |
| kwartalna | 12,5509% |
| miesięczna | 12,6825% |
| ciągła | 12,7497% |

Im częstsza kapitalizacja, tym wyższa stopa efektywna, ale przyrost jest coraz mniejszy. Granicą jest kapitalizacja ciągła.

Aby zamienić stopę z jednej kapitalizacji na równoważną z inną, przyrównaj stopy efektywne:

$$\left(1+\frac{r_1}{m_1}\right)^{m_1} = \left(1+\frac{r_2}{m_2}\right)^{m_2}$$

## Zadania z rozwiązaniem

**Zadanie 1.** Wpłacasz 10 000 zł na 3 lata, 8% rocznie, kapitalizacja kwartalna. Ile otrzymasz?

1. Stopa za kwartał: $0{,}08/4 = 0{,}02$.
2. Liczba kwartałów: $3 \cdot 4 = 12$.
3. $FV = 10\,000 \cdot 1{,}02^{12} =$ **12 682,42 zł**.

Dla porównania procent prosty dałby $10\,000\,(1+0{,}08\cdot 3) = 12\,400$ zł.

**Zadanie 2.** Bank A oferuje 6,10% z kapitalizacją roczną, a bank B 6,00% z miesięczną. Co wybrać?

1. Bank A: stopa efektywna to 6,10%.
2. Bank B: $(1+0{,}06/12)^{12}-1 =$ 6,168%.
3. Lepszy jest bank B.

**Zadanie 3.** Jaka stopa nominalna z kapitalizacją półroczną odpowiada 9% z kapitalizacją miesięczną?

1. Czynnik roczny: $(1+0{,}09/12)^{12} = 1{,}093807$.
2. Czynnik półroczny to jego pierwiastek: $1{,}045852$.
3. Stopa nominalna: $2\cdot 0{,}045852 =$ **9,170%**.

**Zadanie 4.** Po ilu latach kapitał podwoi się przy 7% i kapitalizacji rocznej?

1. Szukamy $n$, dla którego $1{,}07^n = 2$.
2. $n = \ln 2/\ln 1{,}07 =$ **10,24 roku**.
3. Szybkie sprawdzenie regułą 72: $72/7 \approx 10{,}3$ roku.

## Typowe błędy

- Zmiana samej stopy bez zmiany liczby okresów. Przy kapitalizacji kwartalnej dzielimy stopę przez 4 i mnożymy liczbę lat przez 4.
- Porównywanie stóp nominalnych o różnej kapitalizacji bez przejścia na efektywne.
- Podstawianie 8 zamiast 0,08.
- Zaokrąglanie w trakcie. Zaokrąglaj dopiero wynik, bo odpowiedzi na egzaminie bywają bardzo blisko siebie.

## Do zapamiętania

- Procent prosty: odsetki tylko od kapitału początkowego. Procent składany: odsetki także od odsetek.
- Stopa okresowa to $r/m$, liczba okresów to $m\,n$.
- Stopa efektywna jest równa nominalnej tylko przy kapitalizacji rocznej, a przy częstszej jest wyższa.
- Najwyższą stopę efektywną przy danej nominalnej daje kapitalizacja ciągła.
