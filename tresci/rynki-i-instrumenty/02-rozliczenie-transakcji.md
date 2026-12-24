---
tytul: "Od zlecenia do rozrachunku: jak rozliczana jest transakcja"
dzial: "Rynki i instrumenty finansowe"
temat: "Rynki finansowe"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "KDPW, plan adaptacji do T+1, https://www.kdpw.pl/uploads/attachments/2026-08-kdpw-plan-adaptacji-do-t1.pdf"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Od zlecenia do rozrachunku: jak rozliczana jest transakcja

## Droga transakcji

1. **Zlecenie** trafia do domu maklerskiego, a ten przekazuje je na giełdę.
2. **Zawarcie transakcji** następuje w systemie giełdy, gdy zlecenia się spotkają. Ten dzień oznaczamy T.
3. **Rozliczenie (clearing)**: izba KDPW_CCP ustala, kto komu ile jest winien. Wchodzi między strony jako kontrahent centralny (nowacja), więc upadłość jednej strony nie obciąża bezpośrednio drugiej.
4. **Rozrachunek (settlement)**: KDPW przenosi papiery między kontami, a pieniądze przepływają między bankami.

**DvP (delivery versus payment)** oznacza, że papiery i pieniądze przechodzą jednocześnie. Nie ma ryzyka, że ktoś odda papiery i nie dostanie zapłaty. **FoP (free of payment)** to przeniesienie bez zapłaty.

Dla klienta na ekranie wszystko dzieje się w sekundę, ale to dopiero **umowa**. Podobnie jest przy mieszkaniu: w dniu podpisania umowy wiadomo, kto kupił i za ile, a klucze i pieniądze wymienia się później.

| Pytanie | Zawarcie | Rozliczenie | Rozrachunek |
|---|---|---|---|
| Co się dzieje | powstaje umowa | wylicza się zobowiązania | papiery i pieniądze zmieniają miejsce |
| Kto | GPW | KDPW_CCP | KDPW |
| Kiedy | dzień T | T i później | T+2 |

**Sytuacja 1. Dlaczego potrzebna jest izba.** Dom maklerski X kupił dla klienta akcje od domu Y. Y upada dzień później. Bez izby X zostałby bez akcji. Dzięki **nowacji** X ma umowę z KDPW_CCP, a nie z Y, i dostaje akcje. Stratę po Y izba pokrywa z jego depozytu, a potem z kolejnych zabezpieczeń.

**Zadanie 2. Kompensowanie.** W ciągu dnia dom X kupił 10 000 akcji spółki za 400 000 zł i sprzedał 7 000 akcji za 282 000 zł. Zamiast dwóch przepływów izba wylicza saldo: X ma dostać **3 000 akcji** i zapłacić **118 000 zł**. Netting zmniejsza kwoty, które trzeba przenieść, a więc i ryzyko.

## Cykl T+2 i zmiana na T+1

Obecnie rozrachunek akcji i obligacji w Unii następuje standardowo w **T+2**, czyli dwa dni robocze po transakcji. Od **11 października 2027 r.** cykl zostanie skrócony do **T+1**. Podstawą jest rozporządzenie (UE) 2025/2075. Na egzaminie 20 marca 2027 r. obowiązuje jeszcze T+2.

Instrumenty pochodne na GPW rozlicza się codziennie (równanie do rynku).

Po co skracać cykl? Im krócej umowa czeka na wykonanie, tym mniejsze ryzyko, że w tym czasie ktoś upadnie, i tym niższe zabezpieczenia. Ceną jest mniej czasu na naprawienie pomyłek i na wymianę walut przez inwestorów zagranicznych.

**Zadanie 3. Liczenie dni.** Transakcja w piątek 5 marca 2027 r. Sobota i niedziela się nie liczą, więc T+1 to poniedziałek 8 marca, a T+2 to **wtorek 9 marca**.

## Co to znaczy dla inwestora

Prawa z akcji ma ten, kto ma je na rachunku na koniec dnia ustalenia praw. Trzeba więc kupić akcje **co najmniej dwa dni robocze wcześniej**.

**Przykład 4.** Dzień dywidendy wypada w czwartek. Ostatnia sesja z prawem do dywidendy to wtorek. W środę akcje notuje się już bez tego prawa.

**Sytuacja 5. Sprzedaż przed dniem dywidendy.** Klient sprzedał akcje w środę, a dniem dywidendy jest czwartek. W czwartek akcje są jeszcze na jego rachunku, bo rozrachunek nastąpi w piątek. Dywidendę dostanie **on**, a nie kupujący. Kupujący nie jest pokrzywdzony: w środę płacił już cenę bez dywidendy.

**Sytuacja 6. Głos na walnym zgromadzeniu.** Ta sama zasada działa przy każdym prawie ustalanym na dany dzień. Kto kupił akcje dzień przed dniem rejestracji uczestnictwa, na ten dzień nie ma ich jeszcze na rachunku i nie zagłosuje.

| Dzień ustalenia praw | Ostatnia sesja z prawem przy T+2 |
|---|---|
| poniedziałek | czwartek |
| wtorek | piątek |
| środa | poniedziałek |
| czwartek | wtorek |
| piątek | środa |

Tabela działa w tygodniu bez świąt. Dzień wolny przesuwa wynik o kolejny dzień wstecz.

## Zabezpieczenia systemu

- depozyty zabezpieczające i fundusz rozliczeniowy w KDPW_CCP,
- fundusz gwarantujący rozliczenia,
- kary pieniężne za brak dostawy papierów w terminie,
- **system rekompensat** w KDPW dla klientów domów maklerskich, które upadły. Chroni przed utratą aktywów z powodu niewypłacalności firmy, a nie przed spadkiem kursu.

Rekompensata obejmuje **100% do równowartości 3 000 euro i 90% nadwyżki**, liczonej do 22 000 euro łącznej wartości. Najwyższa wypłata wynosi więc $3\,000+0{,}9\cdot19\,000=$ **20 100 euro**.

**Zadanie 7. Rekompensata.** Dom maklerski upadł i brakuje aktywów klienta wartych 12 000 euro. Klient dostaje $3\,000+0{,}9\cdot9\,000=$ **11 100 euro**. Gdyby brakowało 50 000 euro, dostanie najwyżej 20 100 euro z systemu, a o resztę ubiega się w postępowaniu upadłościowym.

**Sytuacja 8. Co jest klienta, a co domu maklerskiego.** Papiery klienta zapisane są na jego rachunku i nie wchodzą do masy upadłości domu maklerskiego. System rekompensat jest potrzebny dopiero wtedy, gdy czegoś **brakuje**, np. z powodu nadużycia.

## Zadanie z rozwiązaniem

**Zadanie 9.** Dzień dywidendy to poniedziałek 18 maja. W poprzednim tygodniu nie ma świąt. Do kiedy trzeba kupić akcje?

Rozrachunek musi nastąpić najpóźniej w poniedziałek. Dwa dni robocze wcześniej to **czwartek 14 maja**.

**Zadanie 10. Ze świętem.** Dzień dywidendy to wtorek 4 maja 2027 r. Poniedziałek 3 maja jest świętem. Liczymy dni robocze wstecz: piątek 30 kwietnia to jeden, czwartek 29 kwietnia to dwa. Ostatnia sesja z prawem: **czwartek 29 kwietnia**.

## Jak pyta o to KNF

W arkuszach z lat 2022–2026 ten temat nie miał osobnych pytań, ale pojawiał się w sąsiednich:

- **Prawo**: zadania KDPW i KDPW_CCP, system rekompensat, kto prowadzi depozyt.
- **Obrót giełdowy**: ostatnia sesja z prawem do dywidendy i z prawem poboru, wygasanie zleceń.
- **Instrumenty pochodne**: równanie do rynku i depozyty.

W zadaniach z datą zapisz kolejne dni tygodnia i skreśl wolne. Dopiero potem odliczaj wstecz.

## Typowe błędy

### Pomyłka 1: dni kalendarzowe zamiast roboczych

Transakcja w piątek, więc rozrachunek w niedzielę? System wtedy nie pracuje. T+2 to **wtorek**. W pytaniu data w pobliżu weekendu albo święta to niemal zawsze celowa pułapka.

### Pomyłka 2: rozliczenie i rozrachunek jako synonimy

W mowie potocznej to jedno. W przepisach **rozliczenie** to rachunek: kto komu ile. **Rozrachunek** to wykonanie: papiery i pieniądze zmieniają miejsce. Skojarzenie: najpierw rachunek w restauracji, potem zapłata.

### Pomyłka 3: KDPW i KDPW_CCP zamienione

KDPW prowadzi **depozyt** papierów i rozrachunek. KDPW_CCP to osobna spółka, **izba rozliczeniowa** i kontrahent centralny. Człon CCP oznacza „central counterparty”, czyli stronę każdej transakcji.

### Pomyłka 4: kupno w dniu dywidendy

„Dzień dywidendy jest w czwartek, kupię w czwartek rano”. Akcje trafią na rachunek w poniedziałek, a dywidenda należy się temu, kto miał je w czwartek na koniec dnia. Trzeba było kupić najpóźniej we **wtorek**.

### Pomyłka 5: T+1 już na egzaminie w marcu 2027 r.

Media dużo piszą o T+1, a w USA cykl już skrócono. W Unii zmiana wchodzi **11 października 2027 r.** Na egzaminie w marcu odpowiadaj według T+2, chyba że treść pyta o przyszłość.

### Pomyłka 6: system rekompensat zwraca straty inwestycyjne

Akcje spadły z 40 000 zł do 15 000 zł i klient chce rekompensaty. Nie dostanie jej, bo papiery wciąż ma, tylko są mniej warte. System działa, gdy dom maklerski jest niewypłacalny i **nie może oddać** aktywów.

### Pomyłka 7: 90% od całej kwoty

W zadaniu 7 ktoś liczy $0{,}9\cdot12\,000=10\,800$. Pierwsze 3 000 euro zwraca się w **całości**, a 90% dotyczy tylko nadwyżki, więc wychodzi 11 100 euro.

### Pomyłka 8: gwarancja izby obejmuje zysk z inwestycji

KDPW_CCP gwarantuje **wykonanie** transakcji: dostawę i zapłatę. Nie gwarantuje, że kurs nie spadnie ani że emitent obligacji ją wykupi.

## Do zapamiętania

- Kolejność: zlecenie, zawarcie, rozliczenie, rozrachunek.
- T+2 do 10 października 2027, T+1 od 11 października 2027.
- Liczą się dni robocze.
- KDPW_CCP rozlicza i gwarantuje, KDPW przechowuje i rozrachowuje.
- Nowacja: izba staje się stroną każdej transakcji.
- DvP: papiery za pieniądze, jednocześnie. FoP: bez zapłaty.
- Prawo ma ten, kto ma akcje na rachunku na koniec dnia ustalenia praw.
- Ostatnia sesja z prawem: dwa dni robocze przed dniem ustalenia praw.
- Rekompensaty: 100% do 3 000 euro, 90% nadwyżki, najwyżej 20 100 euro.
- Rekompensata nie dotyczy spadku kursu.
