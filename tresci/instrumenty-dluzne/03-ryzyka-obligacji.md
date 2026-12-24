---
tytul: "Rodzaje ryzyka instrumentów dłużnych"
dzial: "Analiza i wycena instrumentów dłużnych"
temat: "Ryzyka instrumentów dłużnych"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Rodzaje ryzyka instrumentów dłużnych

## Dlaczego obligacja może przynieść stratę

Obligacja kojarzy się z bezpieczeństwem, bo płatności są zapisane z góry. Ryzyko polega na tym, że płatność może nie nadejść, nadejść za wcześnie, być mniej warta albo że trzeba będzie sprzedać papier w złym momencie. Makler powinien umieć powiedzieć klientowi, **które** z tych zagrożeń dotyczy konkretnej obligacji, bo obligacja skarbowa na 10 lat i korporacyjna na rok są ryzykowne z zupełnie innych powodów.

Pytania KNF z tego obszaru wiążą się najczęściej z ryzykiem stopy procentowej, czyli z duration i wypukłością. Ta lekcja daje przegląd całości i porządkuje pojęcia.

## Przegląd ośmiu ryzyk

**1. Ryzyko stopy procentowej.** Gdy stopy rosną, ceny obligacji spadają. Dotyka tych, którzy sprzedają przed wykupem. Najsilniej działa na obligacje długie, o niskim kuponie i niskiej rentowności.

**2. Ryzyko reinwestycji.** Gdy stopy spadają, otrzymane kupony ulokujemy na gorszych warunkach. Najsilniej działa przy wysokim kuponie i długim terminie. Obligacja zerokuponowa go nie ma, bo nic nie wypłaca przed wykupem.

Ryzyka 1 i 2 działają przeciwnie. Wzrost stóp obniża cenę, ale poprawia reinwestycję. Równoważą się, gdy horyzont inwestora jest równy duration obligacji. Na tym polega immunizacja.

**3. Ryzyko przedterminowego wykupu.** Emitent z opcją call wykupi dług wtedy, gdy stopy spadną, bo pożyczy taniej. Inwestor traci dobry kupon w najgorszym momencie. Cena obligacji callable nie rośnie wiele powyżej ceny wykupu. Nazywa się to ujemną wypukłością.

**4. Ryzyko kredytowe.** Składa się z ryzyka niewypłacalności (emitent nie zapłaci), ryzyka spreadu (rynek zażąda wyższej premii) i ryzyka obniżki ratingu.

**5. Ryzyko zmian struktury terminowej.** Krzywa rentowności może nie tylko przesunąć się równolegle, ale też zmienić nachylenie lub wygięcie. Portfele o tym samym duration, lecz innym rozłożeniu terminów, zareagują wtedy inaczej.

**6. Ryzyko inflacji.** Stałe płatności tracą siłę nabywczą. Ograniczają je obligacje indeksowane inflacją i częściowo zmiennokuponowe.

**7. Ryzyko płynności.** Sprzedaż może wymagać dużego ustępstwa cenowego. Miarą jest spread między ofertą kupna i sprzedaży.

**8. Ryzyko kursowe.** Dotyczy obligacji w obcej walucie. Stopa zwrotu w złotych:

$$1+r_{PLN} = (1+r_{waluta})(1+r_{kurs})$$

## Która obligacja ma jakie ryzyko

| Obligacja | Stopy procentowej | Reinwestycji | Kredytowe | Wykupu przez emitenta | Inflacji |
|---|---|---|---|---|---|
| skarbowa zerokuponowa, 10 lat | **bardzo duże** | brak | znikome | brak | duże |
| skarbowa stałokuponowa, 10 lat | duże | średnie | znikome | brak | duże |
| skarbowa zmiennokuponowa | małe | duże | znikome | brak | mniejsze |
| korporacyjna, 2 lata, wysoki kupon | małe | małe | **duże** | brak | średnie |
| korporacyjna callable, 10 lat | duże przy wzroście stóp | duże | duże | **tak** | duże |
| skarbowa indeksowana inflacją | zależy od stóp realnych | średnie | znikome | brak | małe |

Oceny są opisowe i pokazują kierunek, a nie wynik obliczeń.

## Skąd bierze się wrażliwość na stopy

Zapamiętaj trzy zdania, bo KNF zapisuje je zamiennie:

- **dłuższy termin** wykupu to większa wrażliwość, bo odległe płatności mocniej reagują na zmianę dyskonta,
- **niższy kupon** to większa wrażliwość, bo większa część pieniędzy wraca dopiero na końcu,
- **niższa rentowność** wyjściowa to większa wrażliwość, bo odległe płatności mają większy udział w cenie.

**Przykład 1. Termin i kupon.** Rentowność rośnie z 6% do 7%.

| Obligacja | Cena przy 6% | Cena przy 7% | Zmiana |
|---|---|---|---|
| kupon 6%, 2 lata | 100,00 | 98,19 | −1,81% |
| kupon 6%, 10 lat | 100,00 | 92,98 | −7,02% |
| kupon 2%, 10 lat | 70,56 | 64,88 | −8,05% |
| zerokuponowa, 10 lat | 55,84 | 50,83 | −8,96% |

Wydłużenie terminu działa najmocniej, a obniżenie kuponu dodatkowo zwiększa spadek.

**Przykład 2. Cena kontra reinwestycja.** Obligacja 3-letnia, kupon 8%, kupiona po nominale 1 000 zł. Zaraz po zakupie stopy spadają z 8% do 4%.

1. Kto trzyma do wykupu, reinwestuje kupony na 4%: $80\cdot3{,}1216+1\,000 = 1\,249{,}73$ zł. Przy 8% byłoby 1 259,71 zł. Traci na reinwestycji.
2. Kto sprzeda od razu, dostanie 1 111,00 zł. Zyskuje na cenie.
3. Ten sam ruch stóp jest dla jednego stratą, a dla drugiego zyskiem. Rozstrzyga **horyzont**.

## Oczekiwana strata kredytowa

$$EL = PD\cdot LGD\cdot EAD$$

$PD$ to prawdopodobieństwo niewypłacalności, $LGD$ część ekspozycji, której nie da się odzyskać (1 minus stopa odzysku), a $EAD$ wielkość ekspozycji.

Oczekiwana strata to średnia, a nie prognoza dla jednej obligacji. Pojedynczy emitent zapłaci całość albo nie, dlatego liczy się ją sensownie dla portfela wielu dłużników. Spread kredytowy powinien pokryć oczekiwaną stratę i dać jeszcze premię za niepewność.

## Zadania z rozwiązaniem

**Zadanie 1.** Obligacja w euro dała 4%, a euro w tym czasie potaniało z 4,40 zł do 4,18 zł. Wynik w złotych?

1. Zmiana kursu: $4{,}18/4{,}40-1 = -5{,}00\%$.
2. $1{,}04\cdot0{,}95-1 =$ **−1,20%**. Strata kursowa przekroczyła zysk z obligacji.

**Zadanie 2.** Portfel obligacji korporacyjnych 5 mln zł, PD 2%, stopa odzysku 40%. Oczekiwana strata?

$0{,}02\cdot0{,}60\cdot5\,000\,000 =$ **60 000 zł**.

**Zadanie 3.** Roczna obligacja skarbowa ma rentowność 4%, a korporacyjna o takim samym terminie 7%. Zakładamy zerowy odzysk i neutralność wobec ryzyka. Jakie prawdopodobieństwo niewypłacalności wycenia rynek?

1. Warunek: $(1-PD)\cdot1{,}07 = 1{,}04$.
2. $PD = 1-1{,}04/1{,}07 =$ **2,80%**.

**Zadanie 4.** Kurs EUR/PLN wzrósł z 4,20 do 4,41, a obligacja w euro przyniosła stratę 3%. Wynik w złotych?

1. Kurs: $4{,}41/4{,}20-1 = 5\%$.
2. $0{,}97\cdot1{,}05-1 =$ **1,85%**. Osłabienie złotego uratowało wynik.

**Zadanie 5. Spread w cenie.** Obligacja 5-letnia, nominał 1 000 zł, kupon 7%, wyceniana przy rentowności skarbowej 5% i spreadzie 2 pp. Agencja obniża rating i spread rośnie do 3,5 pp.

1. Przed: rentowność 7%, cena 1 000 zł.
2. Po: rentowność 8,5%, cena 940,89 zł.
3. Strata: **5,91%**, choć emitent nadal płaci w terminie, a stopy skarbowe się nie zmieniły.

**Sytuacja 1. Dwóch klientów.** Pani A kupuje mieszkanie za 2 lata, pan B odkłada na emeryturę za 20 lat. Dla A obligacja 20-letnia oznacza ryzyko **ceny**, bo sprzeda ją przed wykupem. Dla B obligacje 2-letnie oznaczają ryzyko **reinwestycji**, bo będzie je odnawiać wiele razy na nieznanych warunkach. To samo narzędzie jest bezpieczne dla jednego i ryzykowne dla drugiego.

## Jak pyta o to KNF

- Najczęściej prosi o wskazanie zdania **nieprawdziwego** o ryzyku stopy procentowej. Prawdziwe są zdania o większej wrażliwości obligacji dłuższych i niżej oprocentowanych.
- Zdania łączą ryzyko ceny z duration: duration obligacji kuponowej jest **mniejsze** od czasu do wykupu, a zerokuponowej równe. Szczegóły są w lekcji o duration.
- Pytania z kursem walutowym i oczekiwaną stratą wymagają jednego mnożenia. Pułapką jest dodawanie stóp i użycie stopy odzysku zamiast LGD.

## Typowe błędy

### Pomyłka 1: zerokuponowa „bez ryzyka”

Brak kuponów usuwa ryzyko **reinwestycji**, ale daje najwyższe ryzyko **ceny** przy danym terminie. W przykładzie 1 spadła o 8,96%, a obligacja z kuponem 6% o 7,02%.

### Pomyłka 2: skarbowa wolna od każdego ryzyka

Uznaje się ją za wolną od ryzyka **kredytowego**. Dziesięcioletnia obligacja skarbowa z przykładu 1 traci ponad 7% przy wzroście stóp o 1 pp.

### Pomyłka 3: LGD pomylone ze stopą odzysku

Zadanie 2, odzysk 40%. Kto wstawi 0,40, dostanie 40 000 zł zamiast 60 000 zł. LGD to strata, czyli **jeden minus** odzysk.

### Pomyłka 4: dodawanie stopy z obligacji i zmiany kursu

$4\%-5\% = -1\%$ zamiast −1,20%. Kurs działa także na odsetki, więc czynniki się **mnoży**. Różnica rośnie przy większych zmianach.

### Pomyłka 5: zmiana kursu liczona w złą stronę

$4{,}40/4{,}18-1 = 5{,}26\%$. Ktoś dzieli kurs początkowy przez końcowy i do tego gubi minus. Zawsze **koniec przez początek**.

### Pomyłka 6: „wzrost stóp jest zawsze zły dla posiadacza”

Jeżeli horyzont jest dłuższy od duration, zysk z reinwestycji kuponów przeważa nad spadkiem ceny. Długoterminowy inwestor może na wzroście stóp zyskać.

### Pomyłka 7: call uznany za ryzyko przy wzroście stóp

Emitent nie wykupi taniego długu, gdy rynek stał się droższy. Ryzyko wcześniejszego wykupu rośnie, gdy stopy **spadają**.

### Pomyłka 8: wysoki kupon jako większa wrażliwość ceny

„Więcej odsetek, więc bardziej zależy od stóp”. Wysoki kupon szybciej zwraca pieniądze, więc cena reaguje **słabiej**. Zwiększa za to ryzyko reinwestycji, bo jest więcej do ulokowania.

### Pomyłka 9: rating jako miara całego ryzyka

Obligacja AAA na 30 lat może stracić dużo więcej niż BB na pół roku, jeżeli stopy wzrosną. Rating opisuje tylko zdolność do spłaty.

## Do zapamiętania

- Wzrost stóp: cena w dół, dochód z reinwestycji w górę.
- Emitent korzysta z opcji call, gdy stopy spadają.
- Najwyższe ryzyko ceny: długi termin, niski kupon, niska rentowność.
- Najwyższe ryzyko reinwestycji: długi termin i wysoki kupon.
- Zerokuponowa: zero ryzyka reinwestycji, największe ryzyko ceny.
- Horyzont równy duration równoważy ryzyko ceny i reinwestycji.
- Ryzyko kredytowe to także wzrost spreadu i obniżka ratingu, nie tylko bankructwo.
- $EL = PD\cdot LGD\cdot EAD$, a LGD to 1 minus stopa odzysku.
- Stopa w złotych: iloczyn czynnika z obligacji i czynnika kursowego.
- Zmiennokuponowa: małe ryzyko ceny, indeksowana: małe ryzyko inflacji.
