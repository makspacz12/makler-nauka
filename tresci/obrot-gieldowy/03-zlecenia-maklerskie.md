---
tytul: "Zlecenia maklerskie w systemie WATS"
dzial: "Obrót giełdowy i pozagiełdowy"
temat: "Zlecenia maklerskie"
stan_prawny: "2026-12-24"
zrodla:
  - "Zakres tematyczny egzaminu KNF, https://www.knf.gov.pl/dla_rynku/egzaminy/Maklerzy_papierow_wartosciowych_egzaminy/Informacje_dotyczace_egzaminow"
  - "Szczegółowe Zasady Obrotu Giełdowego (stan 22.12.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/SZOG_GPW_WATS_PL_22.12.2026.pdf"
  - "Regulamin Giełdy GPW WATS (stan 5.10.2026), https://www.gpw.pl/pub/GPW/files/PDF/regulacje/Regulamin_Gieldy_GPW_WATS.pdf"
  - "Zasady obrotu w GPW WATS a UTP (GPW, 9.2026), https://gpwwats.pl/pub/WATS/Dokumenty%20i%20pliki/v_1_7_17/GPW_WATS_zmiany_wzgledem_UTP_PL_FINAL.pdf"
---

# Zlecenia maklerskie w systemie WATS

## Uwaga o zmianie systemu

Od 5 października 2026 r. działa system WATS. W porównaniu z UTP **zniknęły zlecenia PEG** oraz warunek **minimalnej wielkości wykonania (MWW)**. Nie ma też zapytań „Propozycja nabycia lub zbycia” (IOI) w dawnej postaci. Starsze zadania egzaminacyjne czytaj z tą poprawką.

## Od zlecenia do transakcji

1. Zlecenie staje się podstawą transakcji po **potwierdzeniu przyjęcia** przez giełdę.
2. Transakcja jest zawarta z chwilą **zapisu w systemie informatycznym giełdy**.
3. Giełda niezwłocznie wystawia **karty umów** i przekazuje je członkom giełdy oraz do KDPW_CCP.

W zleceniu kupna limit oznacza cenę **maksymalną**, a sprzedaży **minimalną**.

Zlecenie zawiera m.in.: instrument, rodzaj oferty, limit lub polecenie bez limitu, liczbę, ważność, wskaźnik typu działania, kod wystawcy, datę i oznaczenie klienta.

## Rodzaje zleceń

| Rodzaj | Zasada | Reszta niezrealizowana |
|---|---|---|
| **LIMIT** | po cenie nie gorszej niż limit | czeka w arkuszu |
| **PKC** (po każdej cenie) | po kolejnych najlepszych cenach przeciwnych, aż do wyczerpania | anulowana |
| **PCR** (po cenie rynkowej) | tylko po **jednej, najlepszej** cenie przeciwnej | anulowana |
| **STOP Limit** | czeka na cenę aktywacji, potem staje się zleceniem LIMIT | czeka w arkuszu |
| **STOP Loss** | czeka na cenę aktywacji, potem staje się PKC z ważnością WIA | anulowana |

**Aktywacja STOP**: zlecenie kupna, gdy kurs ostatniej transakcji jest równy limitowi aktywacji lub wyższy; sprzedaży, gdy równy lub niższy. Do tego czasu nie widać go w arkuszu i nie liczy się do teoretycznego kursu otwarcia.

Przy składaniu STOP kupna limit aktywacji musi być **wyższy** od ostatniego kursu, a limit ceny równy limitowi aktywacji lub wyższy. Przy STOP sprzedaży jest odwrotnie: aktywacja **niżej** niż ostatni kurs, a limit ceny równy aktywacji lub niższy.

PKC i PCR składane w notowaniach ciągłych i dogrywce muszą mieć ważność **WIA**, **WLA**, **WNF** lub **WNZ**, a składane w aukcji lub podczas równoważenia tylko **WNF** albo **WNZ**. Gdy w notowaniach ciągłych nie ma zleceń przeciwnych, tracą ważność.

Zlecenie, którego pełna realizacja wykroczyłaby poza ograniczenia wahań, realizuje się w granicach tych ograniczeń, a jego reszta czeka w arkuszu podczas **równoważenia**. Zlecenie WIA lub WLA traci ważność, gdy w dozwolonym przedziale nie ma dla niego odpowiednich zleceń przeciwnych.

## Ważność

| Skrót | Znaczenie |
|---|---|
| **D** | na dzień bieżący; tak samo, gdy nie podano żadnego oznaczenia |
| **WDD** | do oznaczonego dnia, najdłużej **365 dni** |
| **WDA** | na czas nieoznaczony, najdłużej **365 dni** |
| **WDC** | do podanej godziny, najdłużej do końca sesji |
| **WNF** | na najbliższy fixing: aukcję otwarcia, zamknięcia lub równoważenie |
| **WNZ** | na zamknięcie, a w kursie jednolitym do końca drugiej aukcji |
| **WIA** | wykonaj i anuluj: natychmiast, ile się da, reszta przepada |
| **WLA** | wykonaj lub anuluj: natychmiast w całości albo wcale |

WIA i WLA można składać tylko w notowaniach ciągłych i w dogrywce.

Zlecenia mogą utracić ważność także wskutek zdarzeń korporacyjnych, np. po ostatniej sesji z prawem do dywidendy.

## Wielkość ujawniana (WUJ, iceberg)

W arkuszu widać tylko część zlecenia. Po jej realizacji pojawia się następna, z **nowym czasem**, czyli na końcu kolejki przy danym limicie. Do obliczania teoretycznego kursu otwarcia bierze się pełną wielkość zlecenia. Wartość zlecenia WUJ w chwili złożenia musi wynosić co najmniej **50 000 zł** (10 000 EUR dla papierów notowanych w euro).

## Zlecenia „cross”

Jeden członek giełdy składa **jednocześnie** dwa przeciwstawne zlecenia LIMIT: ta sama liczba i ta sama cena. Działa dla dwóch klientów albo dla siebie i klienta. Zlecenia te nie trafiają do arkusza.

- Dozwolone tylko w **notowaniach ciągłych** i **dogrywce**.
- Cena musi leżeć między najlepszym kupnem a najlepszą sprzedażą z arkusza (razem z tymi cenami). W dogrywce musi być równa kursowi dogrywki.
- Minimalna wartość: dla akcji i ETF-ów płynnych taka jak dla pakietu, dla niepłynnych **30 000 zł**.

## Priorytety

1. **Cena**: lepszy limit ma pierwszeństwo. Zlecenia bez limitu (PKC i PCR, na równi) wyprzedzają te z limitem.
2. **Czas** przyjęcia do arkusza (dla WUJ: czas ujawnienia).

## Modyfikacja i anulowanie

Priorytet czasu **przepada** przy: zmianie limitu, zmianie limitu aktywacji, zwiększeniu liczby papierów, zmianie wielkości ujawnianej. Zmniejszenie liczby papierów **nie** odbiera priorytetu. Nie można zmienić rodzaju zlecenia (np. LIMIT na PKC) ani oznaczenia D na WDD. Z ważności da się zmienić tylko **datę** w zleceniu WDD. W czasie samego wyznaczania kursu (uncrossing) nie przyjmuje się nowych zleceń ani zmian.

## Kontrola przed przyjęciem

System odrzuca zlecenia zbyt duże lub z limitem zbyt odległym od kursu odniesienia:

| Parametr | WIG20 | mWIG40 | Pozostałe akcje |
|---|---|---|---|
| Maksymalna wartość zlecenia | 50 mln zł | 30 mln zł | 10 mln zł |
| Maksymalne odchylenie limitu | 40% | 50% | 50% |

Maksymalna liczba kontraktów w zleceniu: 500 na indeksy, 1 000 na akcje, 10 000 na waluty; opcje 500. W aukcjach i podczas równoważenia dozwolone odchylenie limitu dla akcji jest dwa razy większe.

## Anulowanie transakcji

Dotyczy transakcji zawartej na **błędnym zleceniu** (zły limit, wolumen, strona lub instrument).

| Krok | Czas |
|---|---|
| Wniosek przez maklera nadzorującego | **15 minut** od pierwszej transakcji |
| Informacja publiczna | 20 minut od wniosku |
| Zgoda lub odmowa stron | 30 minut od publikacji |
| Decyzja przewodniczącego sesji | 10 minut od uzyskania zgody |

Potrzebna jest zgoda ponad połowy członków będących stronami, których transakcje obejmują co najmniej **90% wolumenu**, a kurs musiał przekroczyć ustalony przedział. Transakcję uznaje się za niezawartą, a zlecenia, które ją wywołały, za **unieważnione**.

## Karty umów

Karta umowy jest **dowodem zawarcia transakcji**. Dostają ją członkowie giełdy i KDPW_CCP. Gdy karta nie zgadza się ze zleceniem, strona może zgłosić przewodniczącemu sesji **sprzeciw w ciągu 30 minut** od zawarcia transakcji. Brak sprzeciwu oznacza potwierdzenie.

## Zapytania w systemie giełdy

Zakres KNF wymienia „zapytania o cenę”. Po przejściu na WATS wygląda to tak:

| Zapytanie | Stan od 5.10.2026 |
|---|---|
| Propozycja nabycia lub zbycia (IOI) | uchylona; pytania o nią z 2024 r. i marca 2026 r. są nieaktualne |
| Zapytanie o kwotowanie (ZOK) | uchylone |
| **Zapytanie o realizację (ZOR)** | **działa, tylko dla instrumentów strukturyzowanych** |

**ZOR krok po kroku.** W notowaniach ciągłych zlecenie inwestora mogłoby się zrealizować ze zleceniem animatora. System nie zawiera transakcji od razu, lecz wysyła do animatora komunikat ZOR. Animator ma **2 sekundy**, by zlecenie potwierdzić, zmienić, anulować albo nic nie robić. Gdy milczy, po 2 sekundach zlecenia i tak się kojarzy. Gdy **anuluje** zlecenie, obrót zostaje **zawieszony z powodu braku animatora**.

## Zadania z rozwiązaniem

Arkusz sprzedaży: 200 akcji po 50,00 zł, 300 po 50,10 zł, 500 po 50,40 zł.

**Zadanie 1.** Zlecenie PKC z WIA, kupno 600 akcji.

1. 200 po 50,00, 300 po 50,10, 100 po 50,40 zł.
2. Średnia cena: $(10\,000+15\,030+5\,040)/600=$ **50,1167 zł**.

**Zadanie 2.** Zlecenie PCR z WIA na 600 akcji. Zrealizuje się tylko **200 akcji po 50,00 zł**, reszta przepada.

**Zadanie 3.** LIMIT 50,10 zł, 600 akcji, ważność D. Kupi 500 akcji, a **100 zostanie w arkuszu** po stronie kupna z limitem 50,10 zł.

**Zadanie 4.** LIMIT 50,10 zł z WLA, 600 akcji. Dostępnych jest 500, więc **nic się nie zrealizuje**.

## Typowe błędy

- Mylenie PKC (wiele poziomów cen) z PCR (jeden poziom).
- Mylenie WIA (dopuszcza część) z WLA (całość lub nic).
- Powtarzanie dawnej zasady, że niezrealizowane PCR zamienia się w LIMIT. W WATS tak nie jest.
- Przekonanie, że STOP Loss gwarantuje cenę. Gwarantuje tylko aktywację.
- Uznanie, że każda modyfikacja odbiera priorytet.

## Do zapamiętania

- PEG i MWW już nie istnieją.
- PKC i PCR: WIA i WLA tylko poza aukcją; w aukcji WNF lub WNZ.
- Transakcja powstaje z chwilą zapisu w systemie giełdy.
- WDD i WDA: najdłużej 365 dni.
- Wniosek o anulowanie: 15 minut.
- Priorytet: cena, potem czas.
