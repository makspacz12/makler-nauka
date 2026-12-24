---
tytul: "Fundusze inwestycyjne, ETF, ETC i ETN"
dzial: "Rynki i instrumenty finansowe"
temat: "Fundusze i ETF"
stan_prawny: "2026-12-24"
zrodla:
  - "Produkty inwestycyjne GPW, https://www.gpw.pl/pub/GPW/statystyki/Broszura_Produkty_Inwestycyjne_GPW.pdf"
  - "Opracowanie własne na podstawie standardowej teorii finansów"
---

# Fundusze inwestycyjne, ETF, ETC i ETN

## Jak działa fundusz

Wielu inwestorów wpłaca pieniądze do wspólnego portfela. Zarządza nim **towarzystwo funduszy inwestycyjnych (TFI)**, a aktywa przechowuje i kontroluje **depozytariusz**. Fundusz jest osobną osobą prawną, więc upadłość TFI nie oznacza utraty aktywów.

Trzy role łatwo zapamiętać tak: TFI to **kierowca**, depozytariusz to **strażnik skarbca**, a fundusz to **skarbiec** należący do uczestników. Kierowca decyduje, dokąd jechać, ale nie ma klucza. Uczestnicy nie odpowiadają za zobowiązania funduszu.

| Rodzaj | Tytuł uczestnictwa | Cechy |
|---|---|---|
| FIO (otwarty) | jednostka uczestnictwa | zapisy i umorzenia stale, najsurowsze limity, odpowiada UCITS |
| SFIO (specjalistyczny otwarty) | jednostka uczestnictwa | może ograniczać krąg uczestników i warunki umorzeń |
| FIZ (zamknięty) | certyfikat inwestycyjny | stała liczba certyfikatów w emisji, szersze możliwości inwestycyjne |

SFIO i FIZ ustawa zalicza do **alternatywnych funduszy inwestycyjnych**, FIO nie.

**Jednostki nie wolno sprzedać osobie trzeciej**, tylko umarza ją fundusz. **Certyfikat inwestycyjny jest papierem wartościowym** i może być notowany na giełdzie.

| Pytanie | Jednostka uczestnictwa | Certyfikat inwestycyjny |
|---|---|---|
| Czy jest papierem wartościowym? | nie | **tak** |
| Jak wyjść z inwestycji? | umorzenie przez fundusz | sprzedaż innemu inwestorowi lub wykup w terminach statutu |
| Czy podlega dziedziczeniu? | tak | tak |
| Czy można ustanowić zastaw? | tak | tak |
| Cena | wartość aktywów netto z wyceny, minus opłaty | na giełdzie: popyt i podaż |

$$WAN/JU = \frac{\text{aktywa}-\text{zobowiązania}}{\text{liczba jednostek}}$$

Certyfikat może być notowany z **dyskontem** lub **premią** wobec wartości aktywów netto.

**Dlaczego fundusz otwarty ma ostrzejsze limity?** Musi w każdej chwili wypłacać pieniądze odchodzącym, więc nie może trzymać czegoś, czego nie da się sprzedać. FIO odkupuje jednostki co najmniej raz na **7 dni**, a w papiery jednego podmiotu lokuje najwyżej **5%** aktywów. Statut może podnieść ten limit do **10%**, jeśli wszystkie takie większe lokaty razem nie przekraczają **40%**. Fundusz zamknięty nie wypłaca na żądanie, więc może kupić np. udziały spółki z o.o. lub nieruchomości.

**Przykład 1. Limit 5/10/40.** FIO ma w portfelu cztery spółki po 9% i dziesięć po 4%. Lokaty powyżej 5% sumują się do **36%**, więc limit 40% jest zachowany. Piąta spółka z udziałem 9% dałaby 45% i naruszyłaby przepis.

**Zadanie 2. Dyskonto certyfikatu.** Wartość aktywów netto na certyfikat 120 zł, kurs giełdowy 102 zł. Dyskonto: $102/120-1=$ **−15%**. Nie musi to być okazja. Dyskonto może odzwierciedlać słabą płynność, wysokie opłaty albo wątpliwości co do wyceny aktywów.

## Podział według polityki

Pieniężne i krótkoterminowe dłużne, dłużne, mieszane (stabilnego wzrostu, zrównoważone), akcyjne, absolutnej stopy zwrotu, surowcowe, nieruchomości. Fundusz **parasolowy** ma subfundusze o różnej polityce. Subfundusz **nie ma osobowości prawnej**, a zobowiązania jednego obciążają tylko jego aktywa.

**Absolutna stopa zwrotu** oznacza cel, a nie gwarancję zysku: fundusz stara się zarabiać bez względu na koniunkturę, więc nie porównuje się z indeksem.

## Opłaty

Za nabycie, za umorzenie, za zarządzanie (stała) i za wynik (success fee). Wskaźnik **TER** lub koszty bieżące pokazują łączne koszty roczne.

$$\text{liczba jednostek} = \frac{\text{wpłata}\cdot(1-\text{opłata za nabycie})}{WAN/JU}$$

**Zadanie 3. Ile kosztuje opłata za zarządzanie?** 100 000 zł na 20 lat, aktywa rosną o 6% rocznie przed kosztami.

1. Koszt 2,0% rocznie: $100\,000\cdot1{,}04^{20}\approx219\,112$ zł.
2. Koszt 0,3% rocznie: $100\,000\cdot1{,}057^{20}\approx303\,040$ zł.
3. Różnica: **83 928 zł**. Niewielki procent kumuluje się tak samo jak zysk.

Opłata za wynik zwykle działa z zasadą **high water mark**: fundusz pobiera ją dopiero, gdy wartość jednostki przekroczy poprzedni szczyt. Bez niej uczestnik płaciłby dwa razy za odrobienie tej samej straty.

## ETF

ETF to fundusz notowany na giełdzie, zwykle odwzorowujący indeks. Handluje się nim jak akcją.

- **Replikacja fizyczna** (pełna lub próbkowanie) albo **syntetyczna** (swap, dochodzi ryzyko kontrahenta).
- **Tworzenie i umarzanie** jednostek przez uprawnionych uczestników trzyma cenę blisko wartości aktywów. Gdy ETF jest za drogi, tworzą nowe jednostki i je sprzedają. Gdy za tani, kupują i umarzają.
- **Akumulujący** reinwestuje dywidendy, a **dystrybuujący** je wypłaca.
- **Lewarowany** daje wielokrotność **dziennej** zmiany indeksu, a **odwrotny (short)** zarabia na spadku. Z powodu codziennego wyrównywania wynik z dłuższego okresu różni się od prostej wielokrotności.

Na GPW warunkiem notowania ETF jest zobowiązanie **animatora** do podtrzymywania płynności.

**Tracking difference** to różnica stopy zwrotu ETF i indeksu, a **tracking error** jej zmienność.

**Sytuacja 4. Arbitraż w działaniu.** Koszyk akcji wart jest 100 zł na jednostkę, a ETF kosztuje 101 zł. Uprawniony uczestnik kupuje koszyk za 100 zł, wymienia go w funduszu na nową jednostkę i sprzedaje ją za 101 zł. Podaż ETF rośnie, a cena spada w stronę 100 zł. Przy cenie 99 zł robi odwrotnie. FIZ nie ma tego mechanizmu, dlatego jego dyskonto może trwać latami.

**Zadanie 5. Difference i error.** Indeks w trzech latach: 10%, −5%, 8%. ETF A: 9,5%, −5,5%, 7,5%. ETF B: 11%, −6%, 8%.

- A jest zawsze o 0,5 pkt proc. gorszy: tracking difference wynosi −0,5, a tracking error **zero**.
- B różni się o +1, −1 i 0: średnia różnica zero, ale tracking error jest dodatni.

A jest przewidywalny i kosztowny, B średnio trafia w indeks, ale z odchyleniami.

## ETC i ETN

Oba mają charakter **instrumentów dłużnych**, a nie jednostek funduszu.

- **ETC**: odwzorowuje surowiec, np. złoto, zwykle z zabezpieczeniem fizycznym.
- **ETN**: niezabezpieczony lub zabezpieczony dług emitenta odwzorowujący indeks. Występuje ryzyko kredytowe emitenta.

| | ETF | ETC | ETN |
|---|---|---|---|
| Czym jest prawnie | tytuł uczestnictwa w funduszu | dług | dług |
| Baza | indeks akcji, obligacji | surowiec | indeks, strategia |
| Upadłość emitenta | aktywa są odrębne | zależy od zabezpieczenia | ryzyko utraty całości |

**Sytuacja 6.** Indeks wzrósł o 12%, ale bank, który wyemitował ETN na ten indeks, upadł. Posiadacz ETN jest **wierzycielem** banku i może odzyskać tylko część. Posiadacz ETF na ten sam indeks ma udział w wydzielonym majątku i zarobił około 12%.

## Zadania z rozwiązaniem

**Zadanie 7.** Wpłacasz 10 000 zł, opłata 2%, wartość jednostki 125 zł. Ile jednostek?

$9\,800/125=$ **78,4 jednostki**.

**Zadanie 8.** Aktywa funduszu 52 mln zł, zobowiązania 2 mln zł, 400 tys. jednostek. WAN na jednostkę?

$50\,000\,000/400\,000=$ **125 zł**.

**Zadanie 9.** Indeks rośnie o 10%, a potem spada o 10%. Jaki jest wynik ETF 2x?

1. Indeks: $1{,}1\cdot0{,}9-1=-1\%$.
2. ETF: $1{,}2\cdot0{,}8-1=$ **−4%**, a nie −2%.

**Zadanie 10. Lewar przy trendzie.** Indeks rośnie dwa dni z rzędu po 5%. Indeks: $1{,}05^2-1=10{,}25\%$. ETF 2x: $1{,}1^2-1=$ **21,00%**, czyli więcej niż podwojenie. Przy trendzie codzienna dźwignia pomaga, przy wahaniach szkodzi.

**Zadanie 11. Wynik uczestnika po opłatach.** Wpłata 20 000 zł, opłata za nabycie 3%, wartość jednostki przy zakupie 100 zł, po roku 108 zł, brak opłaty za umorzenie. Jednostki: $19\,400/100=194$. Wartość: $194\cdot108=20\,952$ zł. Stopa zwrotu: **4,76%**, choć fundusz zarobił 8%.

## Jak pyta o to KNF

Osobnych pytań w tym temacie w arkuszach 2022–2026 nie było. Fundusze pojawiają się w **prawie** (ustawa o funduszach inwestycyjnych) i w **ocenie wyników zarządzania**. Najczęściej sprawdzane rozróżnienia:

- jednostka a certyfikat: który z nich jest papierem wartościowym,
- rola TFI a rola depozytariusza,
- limity lokat funduszu otwartego,
- które fundusze są alternatywne.

Szczegółowe terminy i progi ustawowe omawia lekcja o funduszach w dziale prawnym.

## Typowe błędy

### Pomyłka 1: jednostka uczestnictwa jako papier wartościowy

Obie formy dają udział w funduszu, więc wydają się równorzędne. Papierem wartościowym jest tylko **certyfikat**. Jednostki nie można sprzedać koledze ani notować na giełdzie: wychodzi się przez umorzenie. ETF działa inaczej: jego tytuły uczestnictwa są notowane na giełdzie.

### Pomyłka 2: TFI przechowuje pieniądze klientów

„Wpłacam do TFI, więc TFI je ma”. Wpłata trafia do **funduszu**, a aktywa trzyma **depozytariusz**. Dlatego upadłość towarzystwa nie oznacza utraty portfela.

### Pomyłka 3: ETF 2x da po roku dwa razy więcej niż indeks

W zadaniu 9 indeks stracił 1%, a ETF 4%. Mnożnik dotyczy **jednego dnia**. Im większe wahania, tym większa strata wobec prostego podwojenia. Zawsze licz dzień po dniu, mnożąc czynniki.

### Pomyłka 4: ETN potraktowany jak fundusz

Skróty różnią się jedną literą. W ETF masz udział w majątku, w ETN **wierzytelność** wobec emitenta. Pytanie pomocnicze: co mi zostanie, gdy emitent upadnie?

### Pomyłka 5: opłata odjęta od liczby jednostek, a nie od wpłaty

Wpłata 10 000 zł, cena 125 zł. Ktoś dzieli 10 000 przez 125, dostaje 80 i zapomina o opłacie. Najpierw opłata, potem dzielenie: **78,4**. Zwróć też uwagę, czy opłatę liczy się od wpłaty, czy dolicza do niej.

### Pomyłka 6: zapomniane zobowiązania w wartości aktywów netto

W zadaniu 8 dzielenie 52 mln przez 400 tys. daje 130 zł. Słowo **netto** każe odjąć zobowiązania, więc wychodzi 125 zł.

### Pomyłka 7: niska cena jednostki oznacza tani fundusz

Jednostka za 10 zł nie jest tańsza od jednostki za 500 zł. Liczy się skład portfela i opłaty. 1 000 zł zainwestowane w oba fundusze o tym samym portfelu da ten sam wynik.

### Pomyłka 8: dyskonto certyfikatu jako pewny zysk

Certyfikat za 102 zł przy wartości 120 zł kusi, ale sprzedaż po 120 zł wymaga kupca albo wykupu przez fundusz. Sprawdź terminy wykupu w statucie, jakość wycen i płynność.

### Pomyłka 9: tracking error i tracking difference zamienione

**Difference** mówi, o ile średnio ETF odstaje. **Error** mówi, jak bardzo to odstawanie się **waha**. ETF, który co roku traci dokładnie 0,5 pkt proc., ma zerowy tracking error.

## Do zapamiętania

- FIO i SFIO: jednostki. FIZ: certyfikaty, które są papierami wartościowymi.
- SFIO i FIZ to fundusze alternatywne.
- Aktywa przechowuje depozytariusz, nie TFI.
- Fundusz ma osobowość prawną, subfundusz nie.
- Jednostkę można odziedziczyć i zastawić, ale nie sprzedać osobie trzeciej.
- FIO: odkup co najmniej raz na 7 dni, limit 5%, wyjątkowo 10% przy łącznym limicie 40%.
- WAN na jednostkę: aktywa minus zobowiązania, przez liczbę jednostek.
- Mechanizm tworzenia i umarzania trzyma cenę ETF przy wartości aktywów.
- Lewarowany ETF powiela zmianę dzienną.
- ETC i ETN to instrumenty dłużne.
- Tracking difference: średnia różnica. Tracking error: jej zmienność.
