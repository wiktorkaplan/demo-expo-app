# Autofixer Mobile — brief UX dla MVP

Status: zaakceptowany 12 grudnia 2026.

Dokument jest samodzielnym wejściem dla agenta UI/UX. Nie zastępuje projektu wizualnego. Agent na jego podstawie opracowuje układ ekranów, hierarchię wizualną, komponenty, stany i zachowania interfejsu. Nie zmienia opisanych tu zachowań produktu.

## 1. Produkt i wartość

Autofixer Mobile to krótkie, dopracowane demo sklepu z częściami samochodowymi. Wartością jest kontekst samochodu: po dodaniu pojazdu numerem VIN Home pokazuje produkty, kategorie i artykuły związane z tym autem. Bez wybranego auta widać ogólną ofertę sklepu.

VIN nie jest prawdziwym dekoderem. Poprawny numer zostaje przyjęty, a marka, model i rocznik pochodzą z lokalnych danych przykładowych. Aplikacja ma wyglądać jak spokojny, nowoczesny sklep, nie jak kompletny proces zakupowy.

## 2. Użytkownicy i kontekst MVP

Priorytetem jest właściciel samochodu. Dodaje jedno lub kilka własnych aut i wraca do aplikacji w ich kontekście. Ten powrót jest prawdziwy: lista aut, aktywny wybór i koszyk zostają na urządzeniu po zamknięciu aplikacji. Konta i backendu nie ma.

Mechanik może mieć na liście wiele aut, ale w MVP nie ma dla niego osobnej ścieżki. Ten sam CarSelect obsługuje kilka pojazdów i jednorazowe dodanie kolejnego.

Pierwsze uruchomienie, gdy lista aut jest pusta, startuje w trybie „Wszystkie samochody”. Zachęta do dodania auta dotyczy pustej listy, nie każdego kolejnego startu. Gdy auta już są, aplikacja przywraca ostatni wybór, także tryb ogólny.

## 3. Struktura aplikacji

Pięć zakładek na dole:

- **Home** — jedyny pełny ekran zakupowy. Logo, wybór auta, wyszukiwarka, produkty, kategorie, banner i artykuły.
- **Szukaj** — pole frazy, ewentualny filtr kategorii i informacja, że wyników oraz podpowiedzi w tej wersji nie ma. Bez listy części.
- **Koszyk** — zapisane części, usuwanie, stan pusty. Bez ilości, sumy i zamówienia.
- **Asystent** — pusty ekran z samym nagłówkiem „Asystent”.
- **Profil** — pusty ekran z samym nagłówkiem „Profil”.

CarSelect jest tylko w headerze Home. Z innych zakładek samochodu się nie zmienia. Jest jeden drawer, wysuwany z prawej strony. Nie ma drugiego drawera, wykresu ani próbki z losowym tekstem i obrazem.

## 4. Główny scenariusz

1. Użytkownik otwiera aplikację bez aut. Header zachęca do dodania pierwszego samochodu. Home pokazuje ogólną ofertę, nie pusty ekran.
2. Otwiera CarSelect, wpisuje poprawny VIN i potwierdza. Auto trafia na listę, staje się aktywne, drawer się zamyka, toast potwierdza dodanie i aktywację. Home pokazuje ofertę tego auta.
3. Przegląda „Najczęściej kupowane”, dodaje część ikoną na karcie albo w szczegółach i otwiera kategorię. Szukaj pokazuje filtr tej kategorii i mówi, że listy części nie ma.
4. Czyta artykuł w bottom sheecie, zamyka go, przewija długą listę i wraca na początek.
5. W koszyku widzi tę część i może ją usunąć.
6. Po ponownym uruchomieniu auto i koszyk są na miejscu.

Scenariusz poboczny: ten sam VIN proponuje przełączenie na zapisane auto. Usunięcie aktywnego auta, po potwierdzeniu, wraca do trybu ogólnego.

## 5. Home — hierarchia

Header zostaje przy treści, którą projektant ma utrzymać łatwo dostępną: logo po lewej, CarSelect po prawej, pod spodem pełna szerokość wyszukiwarki. To, czy header jedzie ze scrollem, czy zostaje przypięty, rozstrzyga agent UI. Kontekst auta i wyszukiwarka nie mogą ginąć w długiej liście artykułów.

Kolejność sekcji jest stała:

1. **Najczęściej kupowane** — poziomy rząd części dobranych do aktywnego auta albo ogólnych. To główne działanie zakupowe.
2. **Kategorie** — siatka dwóch kolumn. Sześć kart widać od razu, reszta po „Pokaż więcej”. Wejście w katalog, nie druga wyszukiwarka.
3. **Asystent zakupów** — wyróżniony banner. Obiecuje pomoc przy doborze części i przenosi do zakładki Asystent. Ta zakładka jest świadomie pusta: sam nagłówek, bez czatu i bez danych kontaktowych.
4. **Artykuły** — powód, żeby wrócić poza samym zakupem. Długa lista buduje wrażenie niekończącego się scrolla.

Banner stoi między kategoriami a artykułami celowo. Artykuły zaczynają się nisko. Tej kolejności nie zmieniamy.

## 6. Elementy do zaprojektowania

Agent UI projektuje wygląd, układ, typografię i stany. Nie zmienia zachowań z tego briefu.

**Ekrany:** Home, Szukaj, Koszyk, Asystent, Profil.

**Panele:** drawer samochodów, widok VIN wewnątrz drawera, krótkie potwierdzenie usunięcia, bottom sheet produktu, bottom sheet artykułu, toast.

**Karty i wiersze:**

- Karta produktu w rzędzie: zdjęcie, nazwa, producent, jedna cena brutto, ikona koszyka, maksymalnie dwa krótkie parametry techniczne z danych przykładowych. Parametry różnią się między częściami. Numeru artykułu i EAN na karcie nie ma.
- Sheet produktu: wszystkie dane z karty, numer artykułu, EAN, pozostałe pola z danych przykładowych i ta sama ikona koszyka. Jedno zdjęcie na produkt. Bez bloku VIN, doradcy i długiej specyfikacji ze strony sklepu.
- Karta kategorii: obrazek i podpis. Cała karta jest klikalna.
- Karta artykułu: zdjęcie, tytuł, krótki opis, „Czytaj więcej”. Cała karta i przycisk otwierają ten sam sheet.
- Wiersz koszyka: zdjęcie, nazwa, producent, cena, usunięcie.
- Wiersz auta: marka, model i rocznik, na przykład „BMW Seria 3 (2020)”. Oznaczenie aktywnego. Jawna akcja usunięcia. Bez indeksu alfabetycznego i bez grupowania.
- Kafelek „Wszystkie samochody” z dopiskiem „Nie personalizuj wyników dla mojego auta”. Bez usuwania.

**CarSelect w headerze** ma trzy etykiety:

- brak aut — zachęta do dodania pierwszego;
- tryb ogólny — „Wszystkie samochody”;
- aktywne auto — marka, model i rocznik.

Logo Autofixera jest dostarczone jako asset. Nie rysujemy go od nowa.

## 7. Przepływy i interakcje

### Samochód

Drawer otwiera przycisk CarSelect. Zamyka go użytkownik: gestem i widocznym sposobem zamknięcia. Wybór auta albo kafelka „Wszystkie samochody” drawera nie zamyka. Aktywny wiersz zmienia się od razu. Etykieta w headerze też zmienia się od razu. Produkty, kategorie i artykuły ładują się pod spodem. Po zamknięciu drawera widać nowy kontekst. Jeśli listy jeszcze nie doszły, widać ładowanie nowego kontekstu, nie poprzednie auto. Przy kilku tapnięciach liczy się ostatni wybór. Toastu przy samym wyborze nie ma. Koszyk się od tego nie czyści.

Dodanie auta i przełączenie na duplikat zamykają drawer i pokazują toast. Toast dodania mówi o dodaniu i aktywacji. Toast przełączenia mówi o przełączeniu na zapisane auto.

Dodawanie jest osobnym widokiem wewnątrz drawera: pole VIN i potwierdzenie. VIN normalizuje się do wielkich liter w trakcie wpisywania. Potwierdzenie jest dostępne dopiero przy 17 poprawnych znakach: litery i cyfry, bez I, O i Q. Krótszy, jeszcze legalny wpis nie pokazuje błędu. Niedozwolony znak albo 17 znaków niespełniających reguł daje komunikat pod polem. Sumy kontrolnej nie liczymy. Przed zatwierdzeniem nowego VIN nie pokazujemy marki. Po zatwierdzeniu auto jest losowane z lokalnych danych, staje się aktywne i ląduje na liście.

Ten sam VIN, co już zapisany, nie tworzy kopii. Formularz pokazuje zapisane auto i akcję przełączenia. Przełączenie zamyka drawer i pokazuje toast. Ponowne dodanie VIN po usunięciu auta może wylosować inny pojazd. Historii usuniętych aut nie ma.

Usuwanie jest jawną akcją przy aucie i wymaga krótkiego potwierdzenia. Anulowanie nic nie zmienia. Potwierdzenie usuwa auto i zostawia drawer otwarty. Usunięcie aktywnego auta włącza tryb ogólny. Usunięcie innego auta zostawia aktywny wybór. Kafelek „Wszystkie samochody” nie ma usuwania.

Zmiana kontekstu auta — inne auto, tryb ogólny albo usunięcie aktywnego — od razu czyści filtr kategorii i frazę w Szukaj, jeszcze zanim drawer się zamknie.

Na urządzeniu zostają: lista aut, aktywny wybór i zawartość koszyka. Fraza, filtr i niedokończony VIN nie zostają.

### Wyszukiwarka

Pisanie w headerze Home przenosi do zakładki Szukaj. Pole na Szukaj dostaje tekst, który właśnie powstaje. Nie dopisuje się do poprzedniej frazy. Zmiana zakładki jest widoczna. Po powrocie na Home pole w headerze jest puste. Szukaj trzyma frazę i filtr do czasu skasowania, zmiany auta albo zamknięcia aplikacji.

Wejście z kategorii ustawia jeden filtr: „Wybrane filtry” i nazwa kategorii. Pole frazy się od tego nie wypełnia. Kolejna kategoria podmienia filtr. Filtr można usunąć na Szukaj; rząd wtedy znika. Fraza i filtr mogą być widoczne razem. Pod nimi nie ma listy części. Jest informacja, że wyników i podpowiedzi w tej wersji nie ma. Otwarcie zakładki bez frazy i bez filtra pokazuje puste pole i tę samą informację.

### Home — kategorie, produkty, artykuły

„Pokaż więcej” dokłada pozostałe kategorie do tej samej siatki. „Pokaż mniej” wraca do sześciu. Tap działa tak samo przed i po rozwinięciu.

Rząd produktów dokłada kolejne karty przy poziomym przewijaniu. Ikona koszyka dodaje albo usuwa produkt i nie otwiera szczegółów. Tap w resztę karty otwiera sheet. Ta sama ikona w sheecie przełącza ten sam produkt. Wygląd ikony, animacja i haptyka są wspólne. Drugie dodanie tego samego produktu nie zwiększa licznika.

Artykuły: na starcie widać 10 kart. Kolejne dziesiątki dochodzą przy scrollu, aż do puli około 100–150. Pula jest zrobiona z kilku lokalnych artykułów i kilku linków zewnętrznych, pomieszanych tak, żeby ten sam tytuł nie stał kilka razy z rzędu. Ten sam materiał może wrócić dalej na liście i otwiera tę samą treść. Po ostatniej partii lista się kończy, bez komunikatu błędu. Jest łatwy powrót na początek listy. Lista artykułów, jak produkty i kategorie, zależy od aktywnego auta. W trybie ogólnym treści są uniwersalne.

Lokalny artykuł w sheecie to treść z obrazkami i formatowaniem, oglądana wewnątrz aplikacji. Zewnętrzny otwiera podany adres. Sheet ma ładowanie i stan błędu oraz daje się zamknąć gestem i przyciskiem. Użytkownik nie wychodzi z aplikacji.

### Koszyk

Zakładka pokazuje zapisane części. Usunięcie zdejmuje produkt z tego samego stanu, więc ikona na Home i w sheecie wraca do stanu sprzed dodania. Pusty koszyk ma własny stan i zdanie, że złożenia zamówienia w tej wersji nie ma. Badge przy zakładce pokazuje liczbę różnych produktów i znika przy zerze.

### Back

Systemowy Back zamyka po kolei: potwierdzenie usunięcia, otwarty sheet, widok VIN, drawer. Zejście z widoku VIN wraca do listy aut i porzuca wpisany numer, drawera nie zamyka. Back z innej zakładki nie przenosi na Home.

## 8. Stany, które trzeba narysować

**Samochód:** pusta lista i zachęta; tryb ogólny przy zapisanych autach; aktywne auto; wiersz zaznaczony; ładowanie list po zmianie kontekstu; widok VIN pusty, w trakcie, błędny i z propozycją przełączenia; potwierdzenie usunięcia.

**Szukaj:** pusto; sama fraza; sam filtr; fraza i filtr razem; filtr usunięty.

**Koszyk:** pusty; z produktami; ikona „w koszyku” i „poza koszykiem” na karcie oraz w sheecie.

**Artykuły:** pierwsza dziesiątka; dokładanie kolejnej; koniec puli; powrót na górę; sheet lokalny; sheet zewnętrzny; ładowanie i błąd WebView.

**Toast:** wariant sukcesu użyty po dodaniu i po przełączeniu. Warianty błędu i ostrzeżenia są częścią tego samego komponentu. Nie wymyślamy dodatkowych sytuacji tylko po to, żeby je pokazać. Przy wyborze auta i przy usunięciu toastu nie ma.

**Asystent i Profil:** sam nagłówek, pusta reszta ekranu.

## 9. Animacja, gesty, haptyka

Drawer z prawej strony ma płynne otwarcie i zamknięcie, zbliżone na iOS i Androidzie, z gestem zamknięcia. Bottom sheety zamykają się gestem i przyciskiem. Przejście z pisania na Home do Szukaj nie miga pustym ekranem: fraza jest na miejscu w momencie zmiany zakładki. Dokładanie artykułów nie podrzuca scrolla. Powrót na początek długiej listy jest łatwy i spokojny.

Haptyka przy dodaniu i usunięciu z koszyka jest wymagana, razem ze zmianą ikony. Inne drgnięcia tylko przy wyraźnym wyniku, oszczędnie. Samo przewijanie, sam wybór zakładki i samo otwarcie karty nie potrzebują haptyki. Projekt ma uszanować zmniejszony ruch, jeśli platforma to zgłasza.

## 10. Kierunek wizualny

Jasny motyw, bez ciemnego. Kolory marki są bazą, w tym błękit już użyty w splashu; projektant sprawdza go ze stroną [pl.autofixer.com](https://pl.autofixer.com/). Strona jest inspiracją nastroju, nie układem do skopiowania. Aplikacja ma być świeższa: neutralne tła, dużo oddechu, czytelna typografia, subtelne separatory, mało ramek, spójne karty i przyciski.

Font nie jest z góry wzięty ze strony. Rodzina, rozmiary, grubości i interlinia powstają jako jeden system. Projektant ustala skalę: nagłówek, tytuł, tekst, podpis, etykieta.

Zdjęcia produktów są katalogowe, na neutralnym tle. Kategorie, artykuły i banner mogą mieć zdjęcia lifestyle, gdy pasują do treści. Bez przypadkowych ilustracji. Ikona koszyka nie ma tekstu. Ikony są z jednej, prostej rodziny liniowej.

Teksty interfejsu są po polsku.

## 11. Zakres MVP

W tej wersji jest: Home z pełnym układem powyżej, CarSelect, VIN, koszyk bez kasy, Szukaj bez wyników, puste Asystent i Profil, krótka pula prawdziwych treści artykułów rozciągnięta powtórzeniami do długiej listy.

Poza zakresem: logowanie, konto, backend, prawdziwe dekodowanie VIN, wyniki wyszukiwania i podpowiedzi, ilości sztuk, suma, zamówienie, czat asystenta, wykres, drugi drawer, RSS, ciemny motyw, osobna ścieżka mechanika, zapis frazy i filtra, historia usuniętych aut, podgląd marki przed zatwierdzeniem VIN.

Najcięższe w późniejszej realizacji, a mimo to zostawione: drawer z formularzem VIN, lista około 100–150 kart artykułów, WebView oraz zapis aut i koszyka na urządzeniu. Agent UI nie dokłada ekranów, żeby to „domknąć”.

## 12. Decyzje, założenia, otwarte kwestie projektowe

**Zaakceptowane.** Jeden drawer CarSelect. Brak wykresu i próbki rekrutacyjnej. Asystent i Profil to same nagłówki. Szukaj bez listy części, z jednym wymiennym filtrem kategorii. Karta produktu i sheet jak w sekcji 6, ze wspólną ikoną koszyka. VIN walidowany przy polu. Koszyk to lista bez sumy i bez kasy, badge znika przy zerze. Kategorie rozwijają się w miejscu. Wybór auta nie zamyka drawera, treść Home przeładowuje się w tle. Dodanie i przełączenie z duplikatu zamykają drawer i dają toast. Usunięcie wymaga potwierdzenia. Zmiana kontekstu auta czyści filtr i frazę. Auta, aktywny wybór i koszyk zostają na urządzeniu. Artykuły: pula około 100–150, po 10, pomieszane powtórzenia krótkiej puli, koniec po ostatniej partii.

**Założenia przyjęte wraz z briefem:**

- Kafelek „Wszystkie samochody” jest pierwszy. Nowo dodane auto wchodzi zaraz pod nim. Dalej kolejność jest stabilna, bez alfabetu.
- Niedokończony VIN znika po powrocie do listy, po zamknięciu drawera i po Back z widoku VIN.
- Pisanie na Home zastępuje frazę w Szukaj.
- Fraza i filtr nie przeżywają zamknięcia aplikacji.
- Cena na karcie, w sheecie i w koszyku to jedna kwota brutto.
- Rząd produktów ma krótką pulę, rzędu kilkudziesięciu, dokładaną przy poziomym scrollu. To nie jest druga lista na 100–150 pozycji.
- Każdy kontekst auta i tryb ogólny mają własne produkty, kategorie i artykuły. Home nie ma pustego stanu handlowego: nawet bez auta widać ofertę ogólną.
- Kategorie są krótkim zestawem rzędu kilkunastu, zbliżonym do grup ze strony sklepu.
- Back działa w kolejności opisanej w sekcji 7.
- Sheet produktu zamyka się tak samo jak sheet artykułu: gestem i przyciskiem.

**Zostaje agentowi UI/UX.** Wygląd, siatka, skala pisma, font, przypięcie headera, kształt toastu, wygląd potwierdzenia usunięcia, sposób powrotu na początek listy, wygląd ładowania, dokładne polskie sformułowania w granicach znaczeń z tego briefu oraz ewentualna haptyka poza koszykiem. Te wybory nie zmieniają produktu opisanego powyżej.
