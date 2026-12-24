---
tytul: "Modele dywidendowe: Williams i Gordon"
dzial: "Analiza finansowa przedsiębiorstw i wycena akcji"
temat: "Modele dywidendowe"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Modele dywidendowe: Williams i Gordon

## Idea

Akcja jest warta tyle, ile dziś warte są wszystkie przyszłe dywidendy. $D_t$ to dywidenda w roku $t$, $r$ wymagana stopa zwrotu.

$$P_0 = \sum_{t=1}^{\infty}\frac{D_t}{(1+r)^t}$$

To ogólny model Williamsa. Inwestor, który planuje sprzedaż po $n$ latach, dostaje ten sam wynik, bo cena sprzedaży też zależy od dalszych dywidend:

$$P_0 = \sum_{t=1}^{n}\frac{D_t}{(1+r)^t}+\frac{P_n}{(1+r)^n}$$

## Stała dywidenda

$$P_0 = \frac{D}{r}$$

Tak wycenia się też akcje uprzywilejowane co do dywidendy.

## Stały wzrost: model Gordona

$$P_0 = \frac{D_1}{r-g} = \frac{D_0\,(1+g)}{r-g}$$

$D_0$ to dywidenda właśnie wypłacona, $D_1$ przyszła. Warunek: $g<r$. Model pasuje do dojrzałych spółek o stabilnej wypłacie.

Z modelu wynika **wymagana stopa zwrotu**, czyli stopa dywidendy plus wzrost:

$$r = \frac{D_1}{P_0}+g$$

oraz **implikowane tempo wzrostu**, czyli takie, jakie zakłada rynek:

$$g = \frac{P_0\,r-D_0}{P_0+D_0}$$

Wymaganą stopę można oszacować także z CAPM lub jako rentowność obligacji spółki powiększoną o premię za ryzyko.

## Model dwufazowy

Gdy spółka na razie rośnie szybciej:

1. policz dywidendy z okresu szybkiego wzrostu i zdyskontuj każdą,
2. policz cenę na koniec tego okresu wzorem Gordona,
3. zdyskontuj tę cenę i dodaj.

$$P_n = \frac{D_n\,(1+g_2)}{r-g_2}$$

## Wartość szans rozwoju

$$P_0 = \frac{EPS_1}{r}+PVGO$$

Pierwszy składnik to wartość spółki wypłacającej cały zysk i niezwiększającej skali. PVGO to wartość przyszłych inwestycji. Jest dodatnia tylko, gdy $ROE>r$.

## C/Z z modelu Gordona

Oznaczenia: $b$ to **współczynnik zatrzymania** zysku (retention rate), a $1-b$ **stopa wypłaty** dywidendy (payout ratio). Razem dają 1.

$$\text{leading } P/E = \frac{P_0}{E_1}=\frac{1-b}{r-g}$$

$$\text{trailing } P/E = \frac{P_0}{E_0}=\frac{(1-b)(1+g)}{r-g}$$

Leading odnosi cenę do zysku **prognozowanego**, trailing do **ostatniego osiągniętego**. Przy dodatnim $g$ trailing jest wyższy.

## Polityka dywidend a wartość

- **Modigliani i Miller**: na rynku doskonałym polityka dywidend nie wpływa na wartość.
- **Gordon i Lintner („wróbel w garści”)**: inwestorzy cenią pewną dywidendę wyżej niż niepewny wzrost kursu.
- **Teoria podatkowa**: gdy dywidendy są opodatkowane ciężej, inwestorzy wolą zatrzymanie zysku.
- **Efekt klienteli**: spółka przyciąga inwestorów, którym jej polityka odpowiada.
- **Sygnalizacja**: podwyżka dywidendy świadczy o wierze zarządu w wyniki.

Zatrzymanie zysku zwiększa wartość, gdy $ROE>r$, obniża, gdy $ROE<r$, a nie zmienia, gdy są równe.

## Zadania z rozwiązaniem

**Zadanie 1.** Spółka wypłaciła właśnie 2 zł dywidendy, wzrost 5%, wymagana stopa 12%. Wartość akcji?

$2\cdot1{,}05/(0{,}12-0{,}05)=$ **30,00 zł**.

**Zadanie 2.** Akcja kosztuje 40 zł, ostatnia dywidenda 2 zł, wymagana stopa 10%. Jaki wzrost zakłada rynek?

$g=(40\cdot0{,}10-2)/(40+2)=$ **4,76%**.

**Zadanie 3.** $EPS_1=5$ zł, stopa wypłaty 40%, ROE 15%, $r=13\%$. Cena, C/Z i PVGO?

1. $g=0{,}15\cdot0{,}6=9\%$, $D_1=2$ zł.
2. $P_0=2/0{,}04=$ **50 zł**, $C/Z=$ **10**.
3. $PVGO=50-5/0{,}13=$ **11,54 zł**.

**Zadanie 4.** $D_0=1$ zł, przez 3 lata wzrost 20%, potem 4%, $r=11\%$.

1. Dywidendy: 1,20, 1,44 i 1,728 zł. Ich wartość bieżąca: 3,5133 zł.
2. $P_3=1{,}728\cdot1{,}04/0{,}07=25{,}6731$ zł, dziś 18,7720 zł.
3. Razem: **22,29 zł**.

## Typowe błędy

- Podstawienie $D_0$ zamiast $D_1$. Zwrot „wypłaciła” oznacza $D_0$, a „wypłaci” $D_1$.
- Stosowanie wzoru, gdy $g\ge r$.
- Dyskontowanie ceny końcowej o rok za dużo. Wzór z $D_4$ daje cenę na koniec roku 3.

## Do zapamiętania

- $P_0=D_1/(r-g)$ i $r=D_1/P_0+g$.
- Niewielka zmiana $r-g$ mocno zmienia wycenę.
- Zatrzymywanie zysku ma sens, gdy $ROE>r$.
- Akcja uprzywilejowana ze stałą dywidendą to renta wieczysta.
