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

## Oczekiwana strata kredytowa

$$EL = PD\cdot LGD\cdot EAD$$

$PD$ to prawdopodobieństwo niewypłacalności, $LGD$ część ekspozycji, której nie da się odzyskać (1 minus stopa odzysku), a $EAD$ wielkość ekspozycji.

## Zadania z rozwiązaniem

**Zadanie 1.** Obligacja w euro dała 4%, a euro w tym czasie potaniało z 4,40 zł do 4,18 zł. Wynik w złotych?

1. Zmiana kursu: $4{,}18/4{,}40-1 = -5{,}00\%$.
2. $1{,}04\cdot0{,}95-1 =$ **−1,20%**. Strata kursowa przekroczyła zysk z obligacji.

**Zadanie 2.** Portfel obligacji korporacyjnych 5 mln zł, PD 2%, stopa odzysku 40%. Oczekiwana strata?

$0{,}02\cdot0{,}60\cdot5\,000\,000 =$ **60 000 zł**.

**Zadanie 3.** Roczna obligacja skarbowa ma rentowność 4%, a korporacyjna o takim samym terminie 7%. Zakładamy zerowy odzysk i neutralność wobec ryzyka. Jakie prawdopodobieństwo niewypłacalności wycenia rynek?

1. Warunek: $(1-PD)\cdot1{,}07 = 1{,}04$.
2. $PD = 1-1{,}04/1{,}07 =$ **2,80%**.

## Typowe błędy

- Przypisywanie obligacji zerokuponowej ryzyka reinwestycji. Ma go zero, ale za to najwyższe ryzyko ceny przy danym terminie.
- Twierdzenie, że obligacje skarbowe są wolne od każdego ryzyka. Uznaje się je za wolne od kredytowego, a nie od ryzyka stopy procentowej i inflacji.
- Pomylenie LGD ze stopą odzysku.

## Do zapamiętania

- Wzrost stóp: cena w dół, dochód z reinwestycji w górę.
- Emitent korzysta z opcji call, gdy stopy spadają.
- Najwyższe ryzyko ceny: długi termin, niski kupon, niska rentowność.
- Horyzont równy duration równoważy ryzyko ceny i reinwestycji.
