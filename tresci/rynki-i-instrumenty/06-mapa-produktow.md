---
tytul: "Mapa wszystkich produktów: co wybrać i czym się różnią"
dzial: "Rynki i instrumenty finansowe"
temat: "Rynki finansowe"
stan_prawny: "2026-12-24"
zrodla:
  - "Produkty inwestycyjne GPW, https://www.gpw.pl/pub/GPW/statystyki/Broszura_Produkty_Inwestycyjne_GPW.pdf"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Mapa wszystkich produktów: co wybrać i czym się różnią

## Jak korzystać z tej lekcji

To ściąga łącząca cały dział. Przy każdym instrumencie zadaj cztery pytania: kto jest emitentem, co dostaję, ile mogę stracić, gdzie tym handluję.

| Instrument | Co dostajesz | Największa strata nabywcy | Obrót |
|---|---|---|---|
| Akcja | udział w spółce | cały kapitał | GPW, NewConnect |
| PDA | przyszłą akcję | cały kapitał | GPW, NewConnect |
| Prawo poboru | pierwszeństwo objęcia akcji | zapłacona cena | GPW, NewConnect |
| Obligacja skarbowa | odsetki i nominał | ograniczona, głównie ryzyko stopy | Catalyst, BondSpot |
| Obligacja oszczędnościowa | odsetki i nominał | utrata części odsetek przy wcześniejszym wykupie | brak obrotu giełdowego |
| Obligacja korporacyjna | odsetki i nominał | cały kapitał | Catalyst |
| List zastawny | odsetki i nominał z zabezpieczeniem | cały kapitał (mało prawdopodobne) | Catalyst |
| Jednostka uczestnictwa | udział w funduszu | cały kapitał (mało prawdopodobne) | umorzenie w TFI |
| Certyfikat inwestycyjny | udział w FIZ | cały kapitał | GPW lub brak |
| ETF | udział w funduszu indeksowym | cały kapitał | GPW |
| ETC, ETN | dług odwzorowujący surowiec lub indeks | cały kapitał | GPW |
| Certyfikat strukturyzowany | wypłatę według wzoru | cały kapitał | GPW |
| Warrant | prawo | zapłacona cena | GPW |
| Opcja kupiona | prawo | premia | GPW |
| Opcja wystawiona | premię i obowiązek | większa niż depozyt | GPW |
| Kontrakt terminowy | obowiązek obu stron | większa niż depozyt | GPW |
| Forward, swap | obowiązek obu stron | duża | OTC |
| CFD | różnicę ceny | klient detaliczny: do salda rachunku | OTC |

**GlobalConnect** to część alternatywnego systemu obrotu GPW dla akcji spółek zagranicznych, wprowadzanych bez zgody emitenta.

## Trzy rodziny instrumentów

Wszystkie wiersze tabeli da się przypisać do jednej z trzech rodzin. Rodzina mówi, na co zwracać uwagę.

| Rodzina | Kim jest posiadacz | Główne ryzyko | Pytanie kontrolne |
|---|---|---|---|
| **Udziałowe** (akcje, PDA, ETF, certyfikaty inwestycyjne) | współwłaściciel | spadek wartości majątku | ile zarabia to, co mam? |
| **Dłużne** (obligacje, listy zastawne, ETC, ETN) | wierzyciel | niewypłacalność i stopy procentowe | czy dłużnik odda? |
| **Pochodne** (futures, opcje, warranty, CFD, swapy) | strona umowy | dźwignia, wygaśnięcie | ile wynosi ekspozycja, a nie wpłata? |

**Sytuacja 1. Klasyfikacja nieznanego produktu.** Klient przynosi ulotkę: „Certyfikat na złoto, emitent: bank, 100% zwrotu wzrostu ceny złota, notowany na giełdzie”. Emitentem jest bank, wypłata zależy od wzoru, więc to instrument **dłużny** z ryzykiem banku. Klient myślał, że kupuje złoto. Cztery pytania z początku lekcji odkryły różnicę.

## Prawo czy obowiązek

Najważniejsza linia podziału w instrumentach pochodnych:

- **Prawo** ma nabywca opcji, warrantu i prawa poboru. Może nic nie robić. Traci najwyżej to, co zapłacił.
- **Obowiązek** ma wystawca opcji oraz **obie** strony kontraktu terminowego, forwardu i swapu. Strata może przekroczyć wpłatę.

**Zadanie 2. Ta sama wpłata, różna strata.** Inwestor ma 5 000 zł. Indeks spada o 20% z poziomu 2 500 do 2 000 pkt.

| Instrument | Co kupiono | Wynik |
|---|---|---|
| ETF na indeks | za 5 000 zł | $-20\%$, czyli **−1 000 zł** |
| Opcja call | premia 5 000 zł | wygasa bez wartości, **−5 000 zł** |
| Kontrakt long, mnożnik 20 zł, depozyt 5 000 zł | 1 kontrakt, ekspozycja 50 000 zł | $-500\cdot20=$ **−10 000 zł** |

W kontrakcie strata jest dwa razy większa od wpłaconego depozytu. O ryzyku decyduje **ekspozycja**.

## Kto na czym zarabia

- **Dochód bieżący**: kupony, dywidendy, odsetki.
- **Wzrost ceny**: akcje, ETF, obligacje przy spadku stóp.
- **Spadek ceny**: krótka sprzedaż, short futures, long put, turbo short.
- **Brak ruchu**: covered call, short straddle, certyfikaty dyskontowe i bonusowe.
- **Duży ruch w dowolną stronę**: long straddle, long strangle.

**Sytuacja 3. Dobór do poglądu.** Klient sądzi, że akcja za 100 zł przez pół roku będzie się wahać między 95 a 105 zł. Samo kupno akcji nic nie da. Zarabiają rozwiązania „na brak ruchu”: covered call albo certyfikat dyskontowy. Jeśli ten sam klient spodziewa się ważnego wyroku sądu i silnego ruchu w nieznaną stronę, właściwy kierunek to long straddle.

**Sytuacja 4. Zabezpieczenie zamiast spekulacji.** Klient ma akcje warte 200 000 zł, nie chce ich sprzedawać, ale boi się spadku. Kupno put ogranicza stratę za cenę premii. Short futures znosi i ryzyko, i zysk. Turbo short da zysk przy spadku, ale może zgasnąć po chwilowym wzroście i zostawić portfel bez ochrony. Dlatego do zabezpieczenia nadaje się najsłabiej.

## Drabina ryzyka (w uproszczeniu)

Od najmniej do najbardziej ryzykownych:

1. bony i krótkie obligacje skarbowe,
2. długie obligacje skarbowe,
3. obligacje korporacyjne i fundusze mieszane,
4. ETF na szeroki indeks akcji,
5. pojedyncze akcje,
6. instrumenty z dźwignią.

Kolejność jest typowa, a nie pewna. Obligacja firmy bliskiej upadku jest bardziej ryzykowna od ETF, a długa obligacja skarbowa może w roku podwyżek stóp stracić więcej niż akcje. Dźwignia może też **zmniejszać** ryzyko, gdy służy do zabezpieczenia.

**Zadanie 5. Obligacja też spada.** Zerokuponowa obligacja skarbowa ma 20 lat do wykupu, a rentowność rośnie z 4% do 5%. Cena przy nominale 1 000 zł zmienia się z 456,39 na 376,89 zł, czyli o **−17,4%**. Brak ryzyka kredytowego nie oznacza braku ryzyka ceny.

## Podatek osoby fizycznej

Zyski kapitałowe podlegają 19% podatkowi. Odsetki i dywidendy opodatkowuje zwykle płatnik, a zysk ze sprzedaży papierów i z instrumentów pochodnych rozlicza się w zeznaniu PIT-38.

Od **1 stycznia 2027 r.** działa także **osobiste konto inwestycyjne (OKI)** według ustawy z 3 lipca 2026 r. (Dz.U. 2026 poz. 1098). Zamiast podatku od zysku płaci się podatek od **wartości aktywów**, a aktywa do **100 000 zł** są zwolnione, w tym część oszczędnościowa do **25 000 zł**. Stawka na 2027 r. wynosi **0,85%**. Szczegóły omawia lekcja o podatkach w dziale prawnym.

**Zadanie 6. Zysk i strata w jednym roku.** Sprzedaż akcji X: zysk 6 000 zł. Sprzedaż kontraktów: strata 2 500 zł. Otrzymana dywidenda 1 000 zł. W PIT-38 zyski i straty ze sprzedaży się sumują: $0{,}19\cdot(6\,000-2\,500)=$ **665 zł**. Od dywidendy płatnik pobrał osobno 190 zł i nie można jej pomniejszyć o stratę.

## Porównanie par, które najczęściej się mylą

| Para | Różnica w jednym zdaniu |
|---|---|
| PDA i prawo poboru | PDA zamieni się w opłaconą akcję, prawo poboru wymaga dopłaty |
| Jednostka i certyfikat inwestycyjny | tylko certyfikat jest papierem wartościowym |
| ETF i ETN | udział w majątku a dług emitenta |
| Warrant opcyjny i subskrypcyjny | bank i istniejące akcje a spółka i nowe akcje |
| Futures i forward | giełda, standard i izba a umowa dwustronna |
| Futures i CFD | izba rozliczeniowa a firma inwestycyjna jako druga strona |
| Obligacja skarbowa hurtowa i oszczędnościowa | obrót na rynku a tylko przedterminowy wykup |
| Turbo i faktor | bariera i zmienna dźwignia a stała dźwignia dzienna |

## Zadania z rozwiązaniem

**Zadanie 7. Dobierz instrument.**

- Lokata nadwyżki na 2 miesiące: bony skarbowe lub fundusz krótkoterminowy.
- Szeroki rynek akcji niskim kosztem: ETF.
- Zysk na spadku ze stratą ograniczoną do wpłaty: long put.
- Firma z przychodem w euro za pół roku: sprzedaż euro na termin (forward lub futures).

**Zadanie 8. Dźwignia ukryta w liczbach.** CFD na akcje z depozytem 20%. Wpłata 2 000 zł daje pozycję $2\,000/0{,}2=$ **10 000 zł**. Spadek akcji o 6% to strata 600 zł, czyli **30%** wpłaty.

## Jak pyta o to KNF

Arkusze nie zawierają pytania „który produkt wybrać”. Sprawdzają za to cechy, z których zbudowana jest mapa:

- katalog papierów wartościowych i instrumentów finansowych w dziale prawnym,
- kto ma prawo, a kto obowiązek, w instrumentach pochodnych,
- pytania o cele klienta i dopasowanie strategii.

Tabela z początku lekcji jest dobra na ostatnią powtórkę: zasłaniaj kolumny i odtwarzaj je z pamięci.

## Typowe błędy

### Pomyłka 1: ETF, ETC i ETN w jednym worku

Wszystkie notuje giełda i wszystkie mają podobny skrót. **ETF** to fundusz z wydzielonym majątkiem. **ETC i ETN** to dług. Różnica wychodzi na jaw dopiero przy upadłości emitenta, a wtedy jest za późno.

### Pomyłka 2: kontrakt przeczekany jak akcja

Akcję można trzymać latami w nadziei na odbicie. Kontrakt **wygasa**, a strata jest pobierana codziennie z depozytu. Brak dopłaty oznacza zamknięcie pozycji w najgorszym momencie.

### Pomyłka 3: obligacje oszczędnościowe na giełdzie

Emituje je Skarb Państwa, więc ktoś szuka ich na Catalyst. Tam notuje się obligacje **hurtowe**. Oszczędnościowych nie sprzedaje się innym inwestorom, można je tylko oddać do przedterminowego wykupu i stracić część odsetek.

### Pomyłka 4: ryzyko liczone od wpłaconego depozytu

„Wpłacam 5 000 zł, więc ryzykuję 5 000 zł”. W zadaniu 2 strata wyniosła 10 000 zł. Przy kontraktach i wystawionych opcjach licz wartość **całej pozycji**, a dopiero potem procent spadku.

### Pomyłka 5: nabywca i wystawca opcji mają to samo ryzyko

Nabywca traci najwyżej premię. Wystawca call bez pokrycia może stracić dowolnie dużo. Zanim odpowiesz na pytanie o maksymalną stratę, ustal, **po której stronie** stoi inwestor.

### Pomyłka 6: skarbowa znaczy bez ryzyka

Obligacja skarbowa ma znikome ryzyko kredytowe w walucie krajowej, ale jej cena reaguje na stopy, jak w zadaniu 5. Ma też ryzyko inflacji i płynności.

### Pomyłka 7: strata odliczona od dywidendy

Inwestor łączy w głowie wszystkie wyniki roku. Podatek od dywidendy jest pobierany **osobno i od całej kwoty**. Stratę ze sprzedaży odlicza się tylko od zysków ze sprzedaży papierów i instrumentów pochodnych.

### Pomyłka 8: wysoki kupon bez wysokiego ryzyka

12% przy stopach około 4% zawsze coś znaczy: słabego emitenta, wystawioną opcję albo prawo wcześniejszego wykupu. Pytaj, **za co** rynek płaci tę nadwyżkę.

## Do zapamiętania

- Cztery pytania: kto emituje, co dostaję, ile mogę stracić, gdzie handluję.
- Rodziny: udziałowe, dłużne, pochodne.
- Strata nabywcy opcji i warrantu: tylko zapłacona cena. Strata w kontrakcie może przekroczyć depozyt.
- Obowiązek obu stron: futures, forward, swap.
- Ryzyko mierzy się ekspozycją, a nie wpłatą.
- ETF to udział, a ETC i ETN to dług.
- Obligacje oszczędnościowe nie mają obrotu giełdowego.
- Dźwignia zwiększa ryzyko w spekulacji, a zmniejsza w zabezpieczeniu.
- 19% podatku; straty ze sprzedaży nie obniżają podatku od dywidendy.
- OKI od 1 stycznia 2027 r.: podatek od wartości aktywów ponad kwotę wolną.
