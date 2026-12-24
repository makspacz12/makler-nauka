---
tytul: "Systemy notowań i harmonogram sesji"
dzial: "Obrót giełdowy i pozagiełdowy"
temat: "Fazy sesji i wyznaczanie kursu"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Szczegółowe Zasady Obrotu Giełdowego (stan 22.12.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/SZOG_GPW_WATS_PL_22.12.2026.pdf"
  - "Regulamin Giełdy GPW WATS (stan 5.10.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/Regulamin_Gieldy_GPW_WATS.pdf"
---

# Systemy notowań i harmonogram sesji

## Kiedy odbywa się sesja

Od **poniedziałku do piątku, 8.30–17.05**. Harmonogram określa Zarząd Giełdy. O zmianach informuje co najmniej 2 tygodnie wcześniej. Zarząd może odwołać sesję z ważnych powodów, z własnej inicjatywy lub na wniosek co najmniej 5 członków giełdy.

Nad sesją czuwa **przewodniczący sesji**, upoważniony przez Zarząd spośród pracowników giełdy. Rozstrzyga spory o przebieg sesji, a od jego rozstrzygnięcia **nie ma odwołania**. Unieważnienie sesji lub kursów to decyzja **Zarządu**, podejmowana najpóźniej 30 minut po sesji.

**Kto za co odpowiada.** Pytania KNF najczęściej podmieniają organ. Zestawienie warto znać na pamięć:

| Sprawa | Kto decyduje | Czego nie wolno pomylić |
|---|---|---|
| Harmonogram sesji | **Zarząd Giełdy** w Szczegółowych Zasadach Obrotu Giełdowego | nie Rada Giełdy, nie KNF |
| Odwołanie sesji | **Zarząd**, z własnej inicjatywy lub na wniosek co najmniej **5 członków** giełdy | Zarząd **może**, a nie musi; wniosek jednego członka nie wystarcza |
| Spór w czasie sesji | **przewodniczący sesji**, bez odwołania | nie Sąd Giełdowy, nie Zarząd |
| Unieważnienie sesji albo kursów | **Zarząd**, do 30 minut po zakończeniu sesji | nie przewodniczący |
| Czasowe zawieszenie przyjmowania zleceń | **Zarząd lub przewodniczący sesji** | nie KDPW, nie KNF, nie członek giełdy |

**Zawieszenie przyjmowania zleceń** dotyczy zleceń danego członka giełdy albo klienta z dostępem sponsorowanym (§ 105 Regulaminu). Następuje:

- z inicjatywy Zarządu lub przewodniczącego sesji, gdy wymaga tego bezpieczeństwo obrotu albo interes uczestników,
- na **żądanie** KNF,
- na **wniosek** Krajowego Depozytu, członka giełdy, uczestnika rozliczającego tego członka albo klienta z dostępem sponsorowanym, każdego w zakresie, który go dotyczy.

Zwróć uwagę na różnicę: KNF żąda, Depozyt wnioskuje, ale **decyzję wydaje** Zarząd albo przewodniczący sesji. Prezes NBP, Krajowa Izba Rozliczeniowa czy dyrektor departamentu w Urzędzie KNF nie są na tej liście.

**Sytuacja 1.** O 8.50 awaria łączy odcina trzech członków giełdy. Składają wspólny wniosek o odwołanie sesji. Czy Zarząd musi ją odwołać? Nie. Po pierwsze, wniosek wymaga co najmniej pięciu członków. Po drugie, nawet przy pięciu Zarząd tylko **może** odwołać sesję i tylko z ważnych powodów. Zarząd może to jednak zrobić z własnej inicjatywy, bez żadnego wniosku.

**Sytuacja 2.** Dwaj maklerzy spierają się o 14.20, czy zlecenie zostało przyjęte przed równoważeniem. Rozstrzyga przewodniczący sesji, od razu i ostatecznie. Rozpoznanie sporu przez Sąd Giełdowy trwałoby zbyt długo, a sesja musi biec dalej. Dlatego regulamin nie przewiduje odwołania.

## Dwa systemy notowań

- **Notowania ciągłe**: kurs może się zmieniać z każdą transakcją. To system podstawowy.
- **Kurs jednolity**: wszystkie transakcje po jednej cenie, wyznaczanej raz lub dwa razy. Dla instrumentów mniej płynnych, m.in. ze Strefy Niższej Płynności i Listy Alertów.

Odmianą ciągłych jest **system animatora rynku** dla certyfikatów strukturyzowanych. Instrument może być notowany tylko w jednym systemie. Jednostką transakcyjną jest co do zasady **1 instrument**.

**Dlaczego są dwa systemy.** Notowania ciągłe mają sens, gdy zleceń jest dużo i kurs co chwilę można porównać z następną transakcją. Przy kilku zleceniach dziennie jedno przypadkowe zlecenie przesuwałoby kurs o wiele procent. Dlatego papiery mało płynne zbiera się w jeden punkt: wszystkie zlecenia czekają na wspólny fixing.

| Cecha | Notowania ciągłe | Kurs jednolity |
|---|---|---|
| Liczba kursów w ciągu dnia | wiele | jeden lub dwa |
| Fazy | aukcja otwarcia, ciągłe, aukcja zamknięcia, dogrywka | aukcja otwarcia, dogrywka (przy dwóch kursach: dwa razy) |
| Widełki | statyczne **i** dynamiczne | **wyłącznie statyczne** |
| WIA i WLA | tylko w fazie ciągłej i dogrywce | tylko w dogrywce |
| Dogrywka | tylko gdy określono kurs zamknięcia | dla wszystkich instrumentów |
| Rynek rozbieżny | kursem otwarcia jest pierwsza transakcja sesji | kursu **nie określa się** |

**System animatora rynku** działa inaczej niż oba powyższe. Obsługuje instrumenty strukturyzowane, a animator stale podaje cenę kupna i sprzedaży.

- Nie określa się w nim kursu otwarcia ani zamknięcia, więc nie ma TKO, TWO ani dogrywki. Nie zawiera się też transakcji pakietowych ani zleceń „cross”.
- Faza przed otwarciem trwa 8.30–9.05, a notowania ciągłe 9.05–16.50. W UTP istniała osobna faza otwarcia **o 9.05**, dlatego w starych pytaniach fałszem jest zdanie, że otwarcie przypada o 9.00.
- **Poziom Referencyjny** to średnia z ostatnich limitów kupna i sprzedaży animatora. Służy do kontroli kursu transakcji. Na **pierwszy dzień** notowań wyznacza go **emitent**, bo animator nie złożył jeszcze żadnych zleceń.
- Gdy animator znika z arkusza, obrót zawiesza się automatycznie. Gdy cena instrumentu bazowego dotknie bariery wygaśnięcia (**knock-out**), obrót również się zatrzymuje, a zlecenia tracą ważność.
- Papier z danym kodem ISIN nie może być jednocześnie notowany na zasadach zwykłego rynku i w systemie animatora. **Żadna** zgoda (KNF, emitenta, animatora) tego nie zmienia.

**Sytuacja 3.** Emitent certyfikatów pyta, czy za zgodą Zarządu Giełdy ten sam certyfikat (jeden ISIN) może być notowany w systemie animatora i w kursie jednolitym. Nie może. Przepis nie przewiduje wyjątku. Odpowiedzi „tak, za zgodą KNF” albo „tak, jeżeli emitent złoży wniosek” są zmyślone.

## Notowania ciągłe: harmonogram w WATS

| Instrumenty | Aukcja otwarcia | Notowania ciągłe | Aukcja zamknięcia | Dogrywka |
|---|---|---|---|---|
| Akcje, PDA, dłużne | 8.30–9.00 | 9.00–16.50 | 16.50–17.00 | 17.00–17.05 |
| Pochodne na indeksy, akcje i waluty | 8.30–8.45 | 8.45–16.50 | 16.50–17.00 | 17.00–17.05 |
| Pochodne na WIBOR i obligacje | 8.30–9.00 | 9.00–17.00 | brak | brak |
| ETF, ETC, ETN | 8.30–9.05 | 9.05–16.50 | 16.50–17.02 | 17.02–17.05 |
| Strukturyzowane (animator) | przed otwarciem 8.30–9.05 | 9.05–16.50 | brak | brak |

**Losowy moment**: otwarcie następuje losowo w ciągu 30 sekund po 9.00.00, a zamknięcie losowo między 16.59.30 a 17.00.00, osobno dla każdego instrumentu. Utrudnia to manipulowanie kursem w ostatniej chwili. Nie dotyczy systemu animatora rynku.

**Jak zapamiętać tabelę.** Zacznij od akcji: 9.00, 16.50, 17.00, 17.05. Potem naucz się odstępstw:

- kontrakty na indeksy, akcje i waluty startują **15 minut wcześniej** (8.45), żeby rynek terminowy zdążył zareagować na nocne wiadomości,
- fundusze ETF startują **5 minut później** (9.05), bo animator musi znać ceny akcji z indeksu, zanim wyceni fundusz,
- ETF kończą aukcję zamknięcia o **17.02**, bo najpierw muszą powstać kursy zamknięcia akcji,
- pochodne na WIBOR i obligacje skarbowe nie mają aukcji zamknięcia ani dogrywki.

Zmiana wobec dawnych zasad: **obligacje mają dziś dogrywkę** 17.00–17.05, tak samo jak akcje. W systemie UTP jej nie miały. Stare pytanie z odpowiedzią „dla dłużnych instrumentów nie organizuje się dogrywki” opisuje więc stan nieaktualny.

**Zadanie 1.** Jest 16.55. Co można zrobić z akcjami, kontraktem na WIG20, ETF i kontraktem na WIBOR?

1. Akcje i kontrakt na WIG20: trwa aukcja zamknięcia (16.50–17.00). Zlecenia można składać, ale transakcji jeszcze nie ma.
2. ETF: też aukcja zamknięcia, tylko dłuższa, do 17.02.
3. Kontrakt na WIBOR: nadal **notowania ciągłe** do 17.00. Transakcje zawierają się od razu.

**Zadanie 2.** O 17.01 klient chce kupić ETF w dogrywce. Czy to możliwe? Nie. Dla ETF trwa jeszcze aukcja zamknięcia. Dogrywka zacznie się o **17.02** i skończy o 17.05, czyli potrwa **3 minuty**, a dla akcji **5 minut**. Zlecenie złożone o 17.01 wejdzie do aukcji.

## Kurs jednolity: harmonogram

| Faza | Dwa razy dziennie | Raz |
|---|---|---|
| Aukcja otwarcia | 8.30–11.00 | 8.30–11.00 |
| Dogrywka | 11.00–11.30 | 11.00–17.05 |
| Aukcja otwarcia | 11.30–15.00 | |
| Dogrywka | 15.00–17.05 | |

**Uwaga na wariant „raz”.** Kurs jednolity wyznacza się wtedy tylko **w środy** (gdy środa nie jest dniem sesyjnym, na następnej sesji w tym samym tygodniu). W pozostałe dni trwa faza „przed otwarciem” od 8.30 do 17.05: można składać, zmieniać i anulować zlecenia, ale transakcji nie ma. W systemie animatora rynku też istnieje odmiana z handlem tylko w środy.

Akcje zakwalifikowane do Listy Alertów lub Strefy Niższej Płynności przechodzą do kursu jednolitego od **trzeciego** dnia sesyjnego po ogłoszeniu. Prawa poboru i PDA notuje się w tym samym systemie co akcje spółki.

**Zadanie 3.** Akcje są notowane w kursie jednolitym z dwukrotnym określaniem kursu. Klient składa zlecenie LIMIT zgodne z kursem o: a) 10.40, b) 11.10, c) 12.00, d) 15.20. Kiedy może dojść do transakcji?

1. 10.40: trwa pierwsza aukcja. Transakcja o **11.00**.
2. 11.10: trwa dogrywka. Transakcja **od razu**, jeśli czeka przeciwne zlecenie, po kursie z 11.00.
3. 12.00: trwa druga aukcja. Transakcja o **15.00**, po nowym kursie.
4. 15.20: druga dogrywka. Transakcja od razu, po kursie z 15.00. Dogrywka trwa do 17.05.

**Zadanie 4.** Akcje są notowane z jednokrotnym określaniem kursu. Klient składa zlecenie w poniedziałek o 12.00. Kiedy najwcześniej je zrealizuje? W poniedziałek i wtorek trwa tylko faza „przed otwarciem”: zlecenie można złożyć, zmienić i anulować, ale transakcji nie będzie. Najbliższy fixing wypada w **środę o 11.00**. Zlecenie musi mieć odpowiednią ważność (na przykład do określonego dnia), bo zwykłe zlecenie dzienne wygaśnie w poniedziałek.

**Sytuacja 4.** W tygodniu środa przypada 11 listopada i sesji nie ma. Kurs dla wariantu „raz” wyznacza się na **następnej sesji w tym samym tygodniu**, czyli w czwartek 12 listopada.

## Co dzieje się w poszczególnych fazach

**Aukcja.** Można składać, zmieniać i anulować zlecenia, ale transakcji się nie zawiera. Pełny arkusz nie jest publikowany. Giełda podaje **TKO** (teoretyczny kurs otwarcia) i **TWO** (teoretyczny wolumen). Gdy żadne zlecenia się nie spotykają (rynek rozbieżny), pokazuje najlepszy limit kupna i sprzedaży. Na końcu wyznaczany jest kurs i zlecenia się realizują.

**Notowania ciągłe.** Transakcja następuje, gdy nadchodzące zlecenie spotka zgodne zlecenie w arkuszu. Kursem transakcji jest limit zlecenia, które **już czekało** w arkuszu.

**Dogrywka.** Handel **po jednym kursie**: zamknięcia lub jednolitym. W notowaniach ciągłych odbywa się tylko wtedy, gdy wyznaczono kurs zamknięcia. Można składać zlecenia z dowolnym limitem, a transakcje następują po kursie dogrywki, według czasu przyjęcia. Kupno z wyższym limitem i sprzedaż z niższym limitem pokazuje się w arkuszu z limitem równym kursowi dogrywki, więc lepszy limit nie daje tu pierwszeństwa.

Gdy w aukcji otwarcia rynek był rozbieżny, kursem otwarcia zostaje kurs **pierwszej** transakcji. Kursem zamknięcia zostaje w takim przypadku kurs **ostatniej** transakcji. Gdy po obu stronach są wyłącznie zlecenia bez limitu, kurs równa się **kursowi odniesienia**.

**Trzy pytania o każdą fazę.** Prawie każde pytanie o fazy sprowadza się do trzech cech: czy przyjmuje się zlecenia, czy można je zmieniać i czy zawiera się transakcje.

| Faza | Nowe zlecenia | Zmiana i anulowanie | Transakcje | TKO i TWO |
|---|---|---|---|---|
| Aukcja otwarcia i zamknięcia (WATS) | tak | tak | dopiero na końcu, z chwilą określenia kursu | **tak** |
| Notowania ciągłe | tak | tak | tak, na bieżąco | nie |
| Dogrywka | tak | tak | tak, po jednym kursie | nie |
| Równoważenie | tak | tak | dopiero po zakończeniu | **tak** |
| Przed otwarciem (kurs jednolity „raz”, poza dniem fixingu) | tak | tak | nie | tak |

**Jak to było w UTP.** Aukcja dzieliła się na dwie fazy: „przed otwarciem” (zbieranie zleceń) i „otwarcie” (chwila określania kursu). W fazie **otwarcia** nie można było składać, zmieniać ani anulować zleceń, za to właśnie wtedy zawierano transakcje. Tak samo dzieliło się zamknięcie. W WATS jest jedna **faza aukcji**, a określenie kursu to jej zakończenie. W pytaniu ze sformułowaniem „faza otwarcia w systemie UTP” zastosuj dawny podział.

**TKO i TWO dokładniej.** Teoretyczny kurs otwarcia to odpowiedź na pytanie „jaki byłby kurs, gdyby aukcja skończyła się teraz”. Teoretyczny wolumen to liczba papierów, które zmieniłyby właściciela. Obie wartości zmieniają się po każdym zleceniu. Liczy się je tak samo jak prawdziwy kurs.

- Zlecenia z ujawnioną tylko częścią wolumenu (**WUJ**) wchodzą do TWO w **pełnej** wielkości.
- Zlecenia **STOP** przed aktywacją nie wchodzą wcale.
- Gdy rynek jest rozbieżny, TKO i TWO nie ma. Giełda podaje wtedy najwyższy limit kupna, najniższy limit sprzedaży i łączny wolumen na tych poziomach.

**Zadanie 5. TWO z ukrytym wolumenem.** Arkusz w aukcji otwarcia, kurs odniesienia 18,00 zł, krok 0,01 zł:

| Kupno | Limit | Sprzedaż |
|---|---|---|
| | 18,40 | 12 000 |
| 30 000 (WUJ 1 000) | 18,20 | 9 000 |
| 25 000 (WUJ 5 000) | 18,00 | 28 000 |
| 7 000 | 17,80 | |

1. Popyt przy 18,20: 30 000. Podaż przy 18,20: 28 000 + 9 000 = 37 000. Obrót 30 000.
2. Popyt przy 18,00: 30 000 + 25 000 = 55 000. Podaż przy 18,00: 28 000. Obrót 28 000.
3. Największy obrót daje kurs 18,20 (a także kursy 18,01–18,19: popyt 30 000, ale podaż 28 000, więc obrót mniejszy).
4. TKO = **18,20 zł**, TWO = **30 000**.

Kto policzy tylko części ujawnione, dostanie 1 000 zamiast 30 000. Wolumen ukryty jest niewidoczny dla rynku, ale system go zna i liczy w całości.

**Zadanie 6. Rynek rozbieżny, a potem pierwsza transakcja.** Wczorajsze zamknięcie: 52,00 zł. Pod koniec aukcji otwarcia w arkuszu są: sprzedaż 80 po 52,60 i 40 po 52,30; kupno 60 po 51,70 i 90 po 51,50.

1. Najlepsze kupno 51,70 jest niżej niż najlepsza sprzedaż 52,30. Zlecenia się nie spotykają, więc aukcja nie daje kursu.
2. O 9.01 wpływa kupno 20 akcji z limitem 52,00. Nadal za tanio dla sprzedających. Zlecenie staje na czele kolejki kupna. Transakcji nie ma.
3. O 9.04 wpływa sprzedaż 50 akcji z limitem 51,60. Spotyka kupno po 52,00 (20 akcji), a potem po 51,70 (30 akcji).
4. Pierwsza transakcja sesji była po 52,00 zł. **Kurs otwarcia: 52,00 zł.**

Zbieżność z wczorajszym zamknięciem jest przypadkowa. Gdyby o 9.01 wpłynęło kupno po 51,90, kursem otwarcia byłoby 51,90. Odpowiedź „51,60”, czyli limit nadchodzącej sprzedaży, jest błędna, bo kurs bierze się ze zlecenia oczekującego.

**Zadanie 7. Dzień bez transakcji.** Wczoraj zamknięcie 15,00 zł. Dziś w arkuszu przez całą sesję czeka sprzedaż po 16,00 i kupno po 14,00. Jaki jest kurs otwarcia? **Nie ma go.** Kurs otwarcia to zawsze cena, po której coś się wydarzyło. Bez transakcji nie ma ani kursu otwarcia, ani zamknięcia, a wczorajsze 15,00 nie „przechodzi” na dziś jako kurs. Nie będzie też dogrywki, bo brakuje kursu zamknięcia z aukcji.

**Zadanie 8. Dogrywka i lepszy limit.** Kurs zamknięcia 33,00 zł. W dogrywce wpływają: o 17.01 kupno 100 akcji z limitem 33,00, o 17.02 kupno 200 akcji z limitem 34,00, o 17.03 sprzedaż 150 akcji z limitem 32,50.

1. Wszystkie limity dopuszczają kurs 33,00.
2. W dogrywce liczy się **czas**. Zlecenie z 17.01 jest pierwsze: 100 akcji.
3. Zlecenie z 17.02 dostaje pozostałe 50 akcji. W arkuszu widać je z limitem 33,00.
4. Wszystkie transakcje po **33,00 zł**. Zlecenie kupna na 200 akcji zostaje niezrealizowane w części 150.

W UTP w dogrywce można było składać tylko zlecenia z limitem **równym** kursowi zamknięcia. W starym pytaniu zlecenie z limitem 34,00 zostałoby odrzucone, a w WATS jest przyjmowane.

**Kiedy powstaje transakcja.** Transakcja giełdowa jest zawarta z chwilą odpowiedniego zapisu w **systemie informatycznym Giełdy**. Nie z chwilą zapisu na rachunku klienta, w KDPW, w KDPW_CCP ani w systemie domu maklerskiego. Te zapisy przychodzą później i dotyczą rozliczenia lub rozrachunku.

## Dokładność kursu

- Akcje: z dokładnością do 0,0001 zł, nie mniej niż 0,01 zł. **Krok notowania** zależy od ceny i płynności akcji (tabela z rozporządzenia 2017/588) i obowiązuje rok od pierwszego poniedziałku kwietnia.
- Obligacje: w procentach wartości nominalnej, krok 0,01 pkt proc.
- Kontrakty na indeksy: 1 punkt.
- Kurs akcji podaje się w złotych lub w walucie wymienialnej wskazanej przez Zarząd.

| Instrument | Dokładność i krok | Jednostka |
|---|---|---|
| Akcje | dokładność do 0,0001, nie mniej niż 0,01 zł; krok zależy od papieru | złoty lub inna waluta |
| Certyfikaty inwestycyjne | dokładność **0,01** i krok **0,01** | złoty |
| Obligacje | krok 0,01 | **procent nominału** |
| Obligacje strukturyzowane w systemie animatora | krok 0,01 | procent nominału |
| Kontrakty na indeksy | 1 | punkt |

**Kto ustala krok dla konkretnej spółki.** Zarząd Giełdy albo upoważniony przez niego **pracownik Giełdy**, na podstawie tabeli z rozporządzenia unijnego. Tabela łączy dwie rzeczy: przedział ceny i średnią liczbę transakcji dziennie. Im płynniejsza akcja, tym mniejszy krok. Gdy krok się zmienia, zlecenia złożone z dotychczasowym krokiem tracą ważność.

**Waluta.** Kurs akcji podaje się w złotych albo w walucie wymienialnej, a decyduje **Zarząd Giełdy**. Zdania „wyłącznie w złotych” i „w walucie wybranej przez emitenta” są fałszywe.

**Zadanie 9. Sprawdzenie kroku.** Krok notowania akcji wynosi 0,05 zł. Które limity przejdą: 41,15; 41,18; 41,20? Dzielimy limit przez krok: $41{,}15/0{,}05=823$, $41{,}20/0{,}05=824$, ale $41{,}18/0{,}05=823{,}6$. Zlecenie z limitem 41,18 zostanie **odrzucone**. Tak samo kurs z aukcji nie może wypaść na 41,18.

## Prawa poboru i terminy raportów

**Prawo poboru** pozwala dotychczasowym akcjonariuszom kupić akcje nowej emisji. Przedmiotem obrotu na giełdzie jest prawo poboru z **jednej akcji** dotychczasowej, a nie prawo do nabycia jednej nowej akcji. Różnica jest istotna, gdy na jedną nową akcję potrzeba na przykład czterech praw.

- Pierwsze notowanie: najwcześniej **drugiego dnia sesyjnego** po ogłoszeniu ceny emisyjnej.
- Ostatnie notowanie: na sesji odbywającej się **trzeciego dnia sesyjnego przed dniem zakończenia przyjmowania zapisów** na akcje.

Dlaczego trzy dni? Kupione prawa muszą zdążyć trafić na rachunek nabywcy, żeby mógł złożyć zapis. Rozrachunek akcji i praw odbywa się w T+2.

**Zadanie 10.** Zapisy na akcje kończą się w piątek 19 lutego, a wszystkie dni robocze są sesyjne. Kiedy ostatni raz notuje się prawo poboru? Liczymy wstecz: czwartek 18 (pierwszy), środa 17 (drugi), **wtorek 16 lutego** (trzeci). Kto kupi prawo we wtorek, ma je na rachunku w czwartek i zdąży z zapisem w piątek.

**Kiedy emitent publikuje raporty.** Raport okresowy w środku sesji mógłby wywołać gwałtowny ruch. Dlatego emitenci akcji notowanych wyłącznie na GPW mają okna:

| System notowań | Raporty okresowe w dniu sesyjnym |
|---|---|
| Notowania ciągłe | do **8.30** i po zakończeniu notowań, od 17.05 |
| Kurs jednolity dwa razy dziennie | do 10.30, od 11.30 do 14.30 i od 17.05 |
| Kurs jednolity raz (w dniu określania kursu) | do 10.30 i od 17.05 |

Raport **bieżący** można przekazać przez cały dzień, bo informacja poufna nie może czekać. Podobnie jest z raportem okresowym, jeżeli jest ryzyko utraty poufności.

## Jak pyta o to KNF

1. **Podmiana organu.** Prawidłowe zdanie o Zarządzie albo przewodniczącym sesji z wpisanym KDPW, Radą lub KNF. Zanim przeczytasz odpowiedzi, powiedz sobie, kto decyduje.
2. **„Może” zamiast „musi”.** Sesja **może** zostać odwołana z ważnych powodów. Odpowiedzi „jest odwoływana” i „nie może zostać odwołana” odpadają. Sprawdź też liczbę wnioskujących: 5, nie 1.
3. **Trzy cechy fazy.** Pytanie „w której fazie nie można składać, zmieniać i anulować zleceń” ma sens tylko w dawnym podziale: to **faza otwarcia i zamknięcia** z UTP. W WATS takiej fazy nie ma.
4. **Godziny.** Zwykle dogrywka: akcje i obligacje 17.00–17.05, ETF **17.02–17.05**. Drugi cel to początek notowań ciągłych.
5. **Chwila zawarcia transakcji.** Trzy instytucje rozliczeniowe i system informatyczny Giełdy. Wygrywa Giełda.
6. **Rynek rozbieżny w czasie.** Arkusz przed 9.00 i trzy zlecenia z godzinami. Ustal najpierw, czy zlecenia z aukcji się spotykają. Jeśli nie, szukaj **pierwszej transakcji**.
7. **TWO i WUJ.** Liczby w nawiasach po WUJ to zmyłka. Do TWO wchodzi pełny wolumen.
8. **System animatora.** Fałszywe zdanie dotyczy zwykle godziny otwarcia (9.00 zamiast 9.05), transakcji „cross” albo TKO.

## Zadanie z rozwiązaniem

W arkuszu czeka sprzedaż 100 akcji z limitem 30,20 zł. Wpływa kupno 100 akcji z limitem 30,50 zł. Po jakim kursie?

**30,20 zł**, bo liczy się limit zlecenia oczekującego. Kupujący zapłaci mniej, niż był gotów.

## Typowe błędy

### Pomyłka 1: godziny z dawnego systemu

Zdający pamięta, że dogrywka po drugim fixingu trwała do 15.30, a po jedynym do 13.00. W WATS obie trwają do **17.05**. Notatki sprzed 5 października 2026 r. wymagają sprawdzenia przy każdej godzinie.

### Pomyłka 2: otwarcie dokładnie o 9.00.00

Rozumowanie „notowania ciągłe zaczynają się o 9.00, więc kurs otwarcia też” pomija losowanie. Aukcja kończy się w losowym momencie w ciągu 30 sekund po 9.00.00, osobno dla każdego papieru. Zamknięcie działa odwrotnie: losuje się moment w ostatnich 30 sekundach **przed** 17.00.00.

### Pomyłka 3: wszystko startuje jak akcje

Kontrakty na WIG20 zaczynają o **8.45**, a ETF o **9.05**. Jeżeli wśród odpowiedzi są trzy godziny odległe o kilka minut, chodzi właśnie o to rozróżnienie. Najpierw przeczytaj, o jaki instrument pytają.

### Pomyłka 4: kurs otwarcia równy wczorajszemu zamknięciu

Gdy rynek jest rozbieżny, kusi odpowiedź „kurs odniesienia”. Kurs odniesienia zostaje kursem aukcji tylko wtedy, gdy spotkały się zlecenia **bez limitu** z obu stron. Przy rozbieżnym rynku czeka się na pierwszą transakcję, a gdy jej nie ma, kursu nie ma.

### Pomyłka 5: kurs z limitu nadchodzącego zlecenia

W zadaniu z rozbieżnym otwarciem zdający poprawnie znajduje moment pierwszej transakcji i wpisuje limit zlecenia, które właśnie przyszło. W Zadaniu 6 dałoby to 51,60 zamiast 52,00. Kurs wyznacza zlecenie, które **już czekało**.

### Pomyłka 6: transakcje w trakcie aukcji

Kupno po 32,00 i sprzedaż po 31,00 mogą obok siebie czekać w aukcji i nie zawierają transakcji. Realizują się dopiero po określeniu kursu, i to po kursie aukcji. Po słowach „o 8.50” lub „w fazie aukcji” nie stosuj zasad notowań ciągłych.

### Pomyłka 7: wyższy limit wyprzedza w dogrywce

W notowaniach ciągłych wyższy limit kupna daje pierwszeństwo. W dogrywce kurs jest jeden, więc przebijanie ceny nic nie daje. Kolejność wyznacza **czas przyjęcia**.

### Pomyłka 8: dogrywka zawsze się odbywa

W notowaniach ciągłych dogrywka jest tylko wtedy, gdy w **aukcji zamknięcia** powstał kurs. W kursie jednolitym organizuje się ją dla wszystkich instrumentów. Zwróć uwagę, którego systemu dotyczy zdanie.

### Pomyłka 9: spór na sesji trafia do sądu giełdowego

Sąd Giełdowy brzmi jak właściwe miejsce na spory. Zajmuje się jednak innymi sprawami. Spór o przebieg sesji, wymagający natychmiastowej decyzji, rozstrzyga przewodniczący sesji i nie ma od tego odwołania.

### Pomyłka 10: transakcja powstaje w KDPW

Zdający utożsamia zawarcie z rozrachunkiem. Zawarcie następuje w dniu T, w systemie Giełdy. KDPW_CCP rozlicza, a KDPW dopiero w T+2 przenosi papiery. Umowa obowiązuje już od pierwszego zapisu.

### Pomyłka 11: jeden fixing codziennie

„Jednokrotne określanie kursu” brzmi jak „raz dziennie”. Oznacza jednak raz w **tygodniu**, w środę o 11.00. W pozostałe dni można tylko zarządzać zleceniami.

## Do zapamiętania

- Sesja: poniedziałek–piątek, **8.30–17.05**.
- Notowania ciągłe: akcje i obligacje od **9.00**, pochodne na indeksy, akcje i waluty od **8.45**, ETF od **9.05**.
- Aukcja zamknięcia akcji: 16.50–17.00, dogrywka do 17.05. ETF: do 17.02, dogrywka 17.02–17.05.
- Kurs jednolity dwa razy: **11.00 i 15.00**. Raz: **środa, 11.00**.
- Otwarcie losowo do 30 sekund po pełnej godzinie, zamknięcie losowo w 30 sekundach przed nią.
- Aukcja: zlecenia tak, transakcje dopiero na końcu. Podaje się TKO i TWO.
- TWO obejmuje pełny wolumen zleceń WUJ, a zleceń STOP nie obejmuje.
- Rynek rozbieżny w ciągłych: kurs otwarcia to pierwsza transakcja sesji, zamknięcia ostatnia. Brak transakcji to brak kursu.
- Rynek rozbieżny w kursie jednolitym: kursu nie określa się.
- Dogrywka: jeden kurs, pierwszeństwo według czasu, dowolny limit.
- Harmonogram, odwołanie i unieważnienie sesji: Zarząd. Spory: przewodniczący sesji, bez odwołania.
- Odwołanie sesji: Zarząd **może**, także na wniosek co najmniej 5 członków.
- Zawieszenie przyjmowania zleceń: Zarząd lub przewodniczący sesji.
- Transakcja powstaje z zapisem w systemie informatycznym **Giełdy**.
- Prawo poboru: z jednej akcji; ostatnie notowanie trzeciego dnia sesyjnego przed końcem zapisów.
- Lista Alertów i Strefa Niższej Płynności: kurs jednolity od trzeciego dnia sesyjnego po ogłoszeniu.
