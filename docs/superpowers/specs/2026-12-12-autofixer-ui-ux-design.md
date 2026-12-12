# Autofixer Mobile — projekt UI/UX

Status: zaakceptowany 12 grudnia 2026.

Dokument jest przekazaniem dla agenta planowania technicznego. Opisuje wygląd, stany i zachowanie interfejsu. Nie wybiera bibliotek, architektury ani planu implementacji.

Gdy ten dokument i `docs/superpowers/specs/2026-12-12-autofixer-ux-brief.md` mówią co innego, obowiązuje ten dokument. Różnice są zebrane w sekcji 14. Brief produktowy nie jest zmieniany.

Makiety z sesji projektowej leżą w `.superpowers/brainstorm/` i nie są częścią repozytorium. Ten plik wystarcza bez nich.

## 1. Kierunek wizualny

Jasny, spokojny sklep mobilny. Dużo oddechu, neutralne tło, białe karty, cienkie linie zamiast ciężkich ramek. Pomarańcz `#F16813` jest kolorem akcji i znaczka logo. Granat `#1B2431` jest kolorem tekstu, paska z logo i toastu. Nie ma ciemnego motywu i nie ma błękitu ze splashu Expo.

Pismo jest systemowe: SF Pro na iOS, Roboto na Androidzie. To świadomy wybór, żeby ekran był natywny i nie wymagał dodatkowego pliku fontu. Skala jest jedna i opisana w sekcji 10.

Logo to `assets/logo-light.svg`: biały napis i pomarańczowy znaczek. Stoi tylko na granacie. Nie rysujemy go od nowa.

## 2. Struktura i nawigacja

Pięć zakładek na dole, w tej kolejności: Home, Szukaj, Koszyk, Asystent, Profil. Aktywna zakładka jest granatowa, nieaktywna w kolorze tekstu drugiego planu. Wysokość paska to 56 px plus bezpieczny obszar na dole.

Home jest jedynym pełnym ekranem zakupowym. Szukaj nie ma listy części. Koszyk nie ma sumy ani kasy. Asystent i Profil to sam nagłówek.

CarSelect jest tylko w headerze Home. Z innych zakładek samochodu się nie zmienia. Jest jeden drawer, z prawej. Nie ma drugiego drawera, wykresu ani próbki rekrutacyjnej.

Kolejność sekcji Home jest stała:

1. Header: logo i wybór auta, pod spodem wyszukiwarka.
2. Najczęściej kupowane.
3. Kategorie.
4. Banner asystenta.
5. Artykuły.

## 3. Ekrany

### Home

Header ma dwa rzędy na granacie `#1B2431` i chowa się jako całość.

Rząd 1: logo po lewej. Po prawej mały przycisk wyboru auta, gdy użytkownik ma już wybór. Przycisk ma lekką ramkę `#A2A5AB`, tło przezroczyste, tekst `#C5CAD1` w wadze 500, około 12 px, wysokość wizualna około 36 px. Trzy napisy:

- po wybraniu trybu ogólnego: „Wszystkie samochody”;
- przy aktywnym aucie: marka i model, pod spodem rocznik mniejszą i jeszcze cichszą czcionką, na przykład „BMW Seria 3” i „2020”.

Gdy lista aut jest pusta, po prawej nie ma przycisku wyboru. Nad wyszukiwarką jest banner. Ma ikonę auta po lewej, strzałkę dosuniętą do prawej krawędzi, lekką ramkę i tło `#243044`. Tekst: „Ustaw swój samochód” oraz pod spodem „Zobacz części dopasowane do niego”. Cały banner otwiera drawer. Banner jest na ekranie za każdym razem, gdy lista aut jest pusta, także po usunięciu ostatniego auta. Znika, gdy na liście jest choć jedno auto.

Rząd 2: pole „Szukaj części” na całą szerokość wewnętrzną, z paddingiem 16 px od krawędzi ekranu. Tło pola `#2A3646`, obrys `#8E949C`, podpowiedź `#A2A5AB`, wpisywany tekst biały. Wysokość 44 px, promień 12 px.

Oba rzędy chowają się przy scrollu w dół i wracają przy scrollu w górę. Szczegóły ruchu są w sekcji 9.

Pod headerem Home nigdy nie jest puste handlowo. Bez auta widać ofertę ogólną.

Najczęściej kupowane to poziomy rząd kart. Krótka pula, rzędu kilkudziesięciu, dokładana przy poziomym scrollu.

Kategorie to siatka dwóch kolumn. Na start widać sześć. Pod siatką jest przycisk „Pokaż więcej” na całą szerokość, wysokość 48 px, białe tło, lekka ramka `#D6D1CB`, odstęp 16 px od siatki. Po rozwinięciu ten sam przycisk mówi „Pokaż mniej” i wraca do sześciu. Kafelek kategorii to zdjęcie i podpis. Cały kafelek jest klikalny i ustawia filtr w Szukaj.

Banner stoi między kategoriami a artykułami, z odstępem 24 px od przycisku „Pokaż więcej”. Układ od góry: zdjęcie na całą szerokość karty, potem tytuł „Dobierz część bez zgadywania”, zdanie „Asystent wskaże produkt pasujący do Twojego auta. Szybciej niż przekopywanie katalogu.” i na dole przycisk „Zapytaj asystenta” na całą szerokość treści banneru. Cały banner, łącznie z przyciskiem, otwiera zakładkę Asystent.

Artykuły to długa lista. Karta jest w jednym rzędzie: zdjęcie po lewej, po prawej tytuł, krótki opis i „Czytaj więcej”. Cała karta i ten napis otwierają ten sam sheet. Na starcie 10 kart. Kolejne dziesiątki dochodzą przy scrollu, aż do puli około 100–150. Po ostatniej partii lista się kończy, bez komunikatu błędu. Powrót na górę jest opisany w sekcji 9.

### Szukaj

Nagłówek „Szukaj”, potem pole frazy. Pod polem, gdy jest filtr, etykieta „Wybrane filtry” i chip z nazwą kategorii oraz krzyżykiem. Pod tym zawsze zdanie: „W tej wersji nie ma wyników ani podpowiedzi.” Nie ma listy części.

### Koszyk

Nagłówek „Koszyk”. Wiersz: zdjęcie, nazwa, producent, cena, a pod spodem ten sam rząd ilości co na kafelku. Pusty stan, wyśrodkowany: „Koszyk jest pusty.” i pod spodem „W tej wersji nie złożysz zamówienia.” Bez sumy i bez zamówienia.

### Asystent i Profil

Sam nagłówek „Asystent” albo „Profil”, ten sam rozmiar co Szukaj i Koszyk. Pod spodem pusto. Bez czatu, kontaktu i ilustracji.

## 4. Komponenty

### Przycisk primary

Wysokość 48 px, promień 12 px, tło `#F16813`, biała ikona albo biały napis. Napis na pomarańczu jest pogrubiony i ma co najmniej 16 px. Ikona koszyka na kafelku i w sheecie jest biała, na pełnej szerokości rzędu. Przycisk „Dodaj samochód” jest opisany osobno, bo ma dwie linie tekstu.

### Przycisk drugiego planu

Wysokość 48 px, białe tło, ramka 1,5 px `#D6D1CB`, tekst granatowy. Takie są „Pokaż więcej”, „Pokaż mniej” i „Anuluj”.

### Przycisk ikony

48×48 px, białe tło, ramka 1,5 px `#D6D1CB`, promień 12 px, ikona 18 px w kolorze `#1B2431`, wyśrodkowana. Ten sam wygląd mają: rozwijanie i zwijanie auta, usuwanie auta w rozwinięciu, powrót z VIN, powrót na górę listy. Zamykanie sheeta nie używa tego przycisku.

### Rząd ilości

Wysokość 48 px, trzy części: minus, liczba, plus. Minus to 48×48, tło `#FFF4EB`, granatowy znak. Liczba jest granatowa, wyśrodkowana. Plus to 48×48, tło `#F16813`, biały znak. Na kafelku rząd zastępuje pełnej szerokości przycisk koszyka i ma tę samą wysokość, więc karty w poziomym rzędzie są równe. W sheecie i w koszyku rząd stoi w tym samym slocie co przycisk koszyka.

### Karta produktu

Białe tło, promień 16 px, padding 10 px. Kolejność jest zawsze taka sama:

1. zdjęcie na neutralnym tle;
2. nazwa;
3. marka;
4. cechy, najwyżej dwa krótkie parametry;
5. cena brutto;
6. przycisk koszyka albo rząd ilości.

Poza koszykiem przycisk jest pomarańczowy, na całą szerokość, z białą ikoną. W koszyku w tym miejscu jest rząd ilości. Cechy nie znikają. Drugie tapnięcie nie zwiększa ilości przez ikonę: ilość zmieniają plus i minus. Minus przy 1 usuwa produkt i przywraca przycisk koszyka. Tap w resztę karty otwiera sheet. Tap w przycisk albo rząd ilości nie otwiera sheeta.

### Karta kategorii

Białe tło, zdjęcie u góry, podpis pod spodem. Cała karta jest klikalna.

### Karta artykułu

Zdjęcie, tytuł, krótki opis, „Czytaj więcej”. Cała karta i napis otwierają sheet.

### Wiersz koszyka

Zdjęcie, nazwa, producent, cena, rząd ilości.

### Wiersz auta

Białe tło, promień 14 px, padding 14 px od lewej. Nazwa i rocznik w jednej linii, na przykład „BMW Seria 3 (2020)”. Pod spodem jedna linia „VIN: …” tym samym krojem co dopisek przy „Wszystkie samochody”: 12–13 px, `#5B6069`, bez zawijania. Nazwy są dosunięte do lewej. Aktywne auto ma obwódkę 2 px `#F16813` i tło `#FFF4EB`. Nieaktywne mają przezroczystą obwódkę 2 px, żeby treść nie skakała. Nie ma ptaszka.

Po prawej jest przycisk rozwijania. Tap w resztę wiersza zaznacza auto i nie rozwija go. Rozwinięcie nieaktywnego auta pokazuje szczegóły, przycisk „Wybierz” i przycisk usunięcia. Rozwinięcie aktywnego auta pokazuje szczegóły i przycisk usunięcia, bez drugiego „Wybierz”.

Szczegóły w rozwinięciu, lekkim tekstem: rodzaj silnika, paliwo, pojemność, moc. „Wybierz” i kosz są w jednym rzędzie. „Wybierz” jest primary i bierze większość szerokości. Kosz jest przyciskiem ikony.

„Wszystkie samochody” jest pierwsze, ma dopisek „Nie personalizuj wyników dla mojego auta”, nie ma VIN-u, kosza ani rozwijania.

### Toast

Granatowy, promień 14 px, biały tekst, pomarańczowa kropka 8 px. Margines 16 px od boków, 16 px nad paskiem zakładek. Nie blokuje na stałe.

### Okno potwierdzenia

Biała karta na środku, nad przyciemnionym drawerem. Tytuł „Usunąć samochód?”, pod spodem nazwa auta. Dwa przyciski 48 px: „Anuluj” z lekką ramką i „Usuń” na tle `#FDECEA`, tekst `#B42318`.

## 5. Zawartość sekcji

Home, od góry: header, najczęściej kupowane, kategorie, banner, artykuły.

Szukaj: nagłówek, pole, opcjonalny filtr, zdanie o braku wyników.

Koszyk: nagłówek, lista albo pusty stan.

Asystent i Profil: nagłówek.

Drawer: „Twoje samochody”, krzyżyk po prawej, lista, na dole przycisk dodawania.

Widok VIN: przycisk powrotu, pole, podpowiedź albo błąd, przycisk „Dodaj”.

Sheet produktu: uchwyt, zdjęcia, pogrubiony tytuł, lista pól, przyklejona cena i przycisk.

Sheet artykułu: uchwyt i webview.

## 6. Stany

### Samochód

- Pierwsze uruchomienie, pusta lista: banner nad wyszukiwarką, oferta ogólna na Home.
- Po „Wszystkie samochody”: banner znika, w headerze mały przycisk „Wszystkie samochody”.
- Aktywne auto: mały przycisk z marką, modelem i rocznikiem. Banneru nie ma.
- Drawer z listą, wiersz aktywny z obwódką, wiersz zwinięty i rozwinięty.
- Widok VIN: pusty, w trakcie poprawnego wpisywania bez błędu, błąd znaku, błąd „To auto jest już zapisane”.
- Potwierdzenie usunięcia: otwarte, anulowane, potwierdzone.

### Szukaj

Pusto. Sama fraza. Sam filtr. Fraza i filtr. Filtr usunięty, rząd znika.

### Koszyk

Pusty. Z produktami. Przycisk koszyka i rząd ilości na karcie oraz w sheecie. Znaczek przy zakładce pokazuje liczbę różnych produktów i znika przy zerze. Trzy sztuki jednego produktu to nadal 1.

### Artykuły

Pierwsza dziesiątka. Dokładanie kolejnej bez podrzucania scrolla. Koniec puli bez komunikatu. Powrót na górę. Webview: treść, ładowanie, błąd.

### Home po zmianie auta

Header pokazuje nowy wybór od razu. Listy, które jeszcze nie doszły, są placeholderami w kształcie kafelków produktu, kategorii i artykułu. Poprzednie auto nie zostaje na ekranie. Przy kilku szybkich wyborach liczy się ostatni.

### Toast

Sukces po dodaniu auta. Warianty błędu i ostrzeżenia istnieją jako ten sam komponent, ale ta wersja ich nie używa. Nie ma toastu przy samym wyborze auta, przy usunięciu i przy duplikacie VIN.

## 7. Przepływy

### Dodanie auta

Banner albo „Dodaj samochód” otwiera drawer. „Dodaj samochód” przełącza wnętrze drawera na VIN. Przycisk powrotu wraca do listy i kasuje wpisany numer. Drawer zostaje otwarty.

VIN rośnie do wielkich liter w trakcie pisania. Krótszy, jeszcze legalny wpis nie pokazuje błędu. „Dodaj” jest wyłączone, dopóki nie ma 17 znaków z liter i cyfr, bez I, O i Q. Niedozwolony znak albo 17 znaków niespełniających reguł daje czerwone pole i komunikat pod polem: „Tylko litery i cyfry, bez I, O i Q.” Ten sam VIN daje czerwone pole i komunikat „To auto jest już zapisane”. Nie tworzy kopii, nie przełącza auta i nie pokazuje toastu.

Poprawne dodanie losuje auto z lokalnych danych, stawia je na liście zaraz pod „Wszystkie samochody”, robi je aktywnym, zamyka drawer i pokazuje toast: „Dodano [marka model (rok)] i ustawiono jako aktywne.” Przed zatwierdzeniem marka się nie pokazuje.

### Wybór auta

Tap w wiersz albo w „Wszystkie samochody” zmienia aktywny wybór od razu i nie zamyka drawera. Header zmienia się od razu. Listy pod spodem ładują się od nowa. Koszyk się nie czyści. Zmiana kontekstu czyści frazę i filtr w Szukaj, jeszcze zanim drawer się zamknie.

Rozwinięcie jest tylko przyciskiem ze strzałką. Nie zmienia wyboru. W rozwiniętym nieaktywnym aucie „Wybierz” ustawia je jako aktywne. Otwarte jest jedno auto naraz.

### Usunięcie auta

W rozwinięciu kosz otwiera okno. „Anuluj” nic nie zmienia. „Usuń” kasuje auto i zostawia drawer otwarty. Aktywne auto po usunięciu włącza „Wszystkie samochody”. Inne auto zostawia aktywny wybór. Nie ma historii usuniętych aut. Ponowne dodanie tego samego VIN może wylosować inny pojazd.

### Wyszukiwanie

Pisanie w headerze Home przenosi do Szukaj. Pole dostaje tekst, który właśnie powstaje, i nie dopisuje go do starej frazy. Zakładka się zmienia. Po powrocie na Home pole w headerze jest puste. Szukaj trzyma frazę i filtr do skasowania, zmiany auta albo zamknięcia aplikacji.

Wejście z kategorii ustawia jeden filtr i nie wypełnia frazy. Kolejna kategoria podmienia filtr.

### Zakup

Tap w przycisk koszyka dodaje jedną sztukę i zamienia przycisk w rząd ilości. Plus zwiększa, minus zmniejsza. Minus przy 1 usuwa. To samo dzieje się na karcie, w sheecie i w koszyku. Drugie dodanie nie dokłada sztuki inaczej niż plusem. Ilości nie mają górnego limitu w tej wersji.

### Artykuł

Karta albo „Czytaj więcej” otwiera sheet z webview. Lokalny i zewnętrzny artykuł używają tego samego sheeta. Zewnętrzny ładuje podany adres. Użytkownik nie wychodzi z aplikacji.

### Back

Systemowy Back na Androidzie zamyka po kolei: potwierdzenie usunięcia, otwarty sheet, widok VIN, drawer. Zejście z VIN wraca do listy i porzuca numer. Back z innej zakładki nie przenosi na Home. Na iOS te same warstwy zamyka gest sheeta, gest drawera i przycisk powrotu z VIN.

## 8. Drawer i sheety

Drawer wjeżdża z prawej i zostawia wąski pas Home z przyciemnieniem. W nagłówku, po prawej od „Twoje samochody”, jest przycisk ikony z krzyżykiem. Ten sam przycisk, gest w prawo i przewidywalne puszczenie palca zamykają drawer albo zostawiają go otwartego, bez postoju w połowie. Zamknięcie nie czyści listy aut.

Widok VIN jest wymianą treści drawera, nie nowym ekranem aplikacji.

Sheet produktu i sheet artykułu wjeżdżają z dołu, zostawiają pasek Home u góry i mają uchwyt. Nie mają krzyżyka. Zamyka je przeciągnięcie w dół. Po puszczeniu palca sheet albo spada, albo wraca. Nie staje w połowie.

Sheet produktu: zdjęcia przesuwają się w jednym kadrze, kropki pokazują pozycję. Nad listą jest pogrubiony wiersz „NAZWA NUMER PRODUCENT”, na przykład „KLOCKI HAMULCOWE 1907.00 REMSA”. Pod nim lista lekkim tekstem, w kolejności danych. Dla przykładu: numer artykułu, producent, wysokość, długość, strona zabudowy, grubość, numer wewnętrzny, stan. Numer artykułu i producent są więc w tytule i jeszcze raz w liście. Cena i przycisk koszyka albo rząd ilości są przyklejone na dole. Jedno zdjęcie na karcie w rzędzie. W sheecie zdjęć może być więcej.

Sheet artykułu: pod uchwytem jest tylko webview. Ładowanie pokazuje „Wczytywanie”. Błąd pokazuje „Nie udało się wczytać artykułu.” i „Spróbuj ponownie”.

## 9. Animacja i haptyka

Header jedzie z palcem. W dół chowa oba rzędy, w górę je oddaje, także w środku listy. Na samej górze listy jest zawsze cały. Po puszczeniu palca dopina się: schowany albo widoczny. Mały ruch, poniżej około 8 px, go nie rusza. Lista nie podskakuje.

Drawer i sheety jadą z palcem i dopinają się tak samo. Czas domknięcia po puszczeniu to około 200 ms, bez odbicia.

Toast wjeżdża krótko znad paska i znika po około 3 sekundach.

Połysk placeholderów trwa około 1,5 s i powtarza się. Kształty są z kafelka produktu, kafelka kategorii i karty artykułu.

Powrót na górę pojawia się po zjechaniu w artykuły, po prawej, 16 px nad paskiem. Przewija spokojnie na początek. Na górze listy znika.

Dokładanie artykułów nie podrzuca scrolla.

Przy zmniejszonym ruchu: header, drawer, sheet i powrót na górę zmieniają stan bez długiego zjazdu. Połysk placeholderów stoi.

Haptyka jest przy dodaniu do koszyka, przy plusie, przy minusie i przy zdjęciu z koszyka, razem ze zmianą kontrolki. Lekka haptyka jest przy udanym dodaniu auta, razem z toastem. Nie ma jej przy scrollu, zmianie zakładki, otwarciu karty, otwarciu drawera ani rozwinięciu auta.

## 10. Design system

### Kolory

| Token             | Hex                   | Użycie                                              |
| ----------------- | --------------------- | --------------------------------------------------- |
| navy              | `#1B2431`             | Tekst, header, toast. 15,6:1 na bieli               |
| text-secondary    | `#5B6069`             | Podpisy, producent, podpowiedzi. 6,3:1 na bieli     |
| text-on-navy      | `#C5CAD1`             | Cichy napis wyboru auta                             |
| text-on-navy-soft | `#A2A5AB`             | Rocznik, podpowiedź wyszukiwania. 6,3:1 na granacie |
| canvas            | `#F6F4F1`             | Tło ekranów                                         |
| surface           | `#FFFFFF`             | Karty, pola, sheety                                 |
| tint              | `#FFF4EB`             | Banner pierwszego planu, aktywne auto, minus ilości |
| orange            | `#F16813`             | Logo, przyciski, obwódka aktywnego auta             |
| orange-press      | `#D45C11`             | Chwilowe wciśnięcie pomarańczu                      |
| search-field      | `#2A3646`             | Pole szukania w headerze                            |
| search-border     | `#8E949C`             | Obrys tego pola                                     |
| border            | `#8F8B87`             | Obrys pól formularza. 3,4:1 na bieli                |
| border-light      | `#D6D1CB`             | Ramki przycisków ikon i „Pokaż więcej”              |
| line              | `#E4DFD8`             | Linie między cechami                                |
| error             | `#B42318`             | Tekst błędu. 6,6:1 na bieli                         |
| error-bg          | `#FDECEA`             | Tło błędnego pola i przycisku „Usuń”                |
| disabled          | `#E7E2DC` / `#8F8B87` | Wyłączone tło i wyłączony tekst                     |

Biały tekst na `#F16813` ma kontrast 3,1:1. Wystarcza to dla ikony i dla pogrubionego napisu od 16 px na dużym przycisku. Drobny tekst nie stoi na pomarańczu. Jedyny wyjątek to mniejsza, jaśniejsza linia „Pokażemy pasujące części” wewnątrz przycisku „Dodaj samochód”: kolor `rgba(255,255,255,0.82)`.

### Pismo

Rodzina systemowa. Skala:

| Rola                  | Rozmiar | Waga |
| --------------------- | ------- | ---- |
| Nagłówek ekranu       | 20      | 650  |
| Tytuł sekcji          | 18      | 650  |
| Tytuł karty           | 15      | 650  |
| Tytuł sheeta produktu | 16      | 700  |
| Tekst                 | 15–16   | 400  |
| Podpis                | 13      | 400  |
| Etykieta pola         | 12      | 400  |
| Przycisk              | 16      | 700  |
| Cena                  | 15–18   | 500  |

Interlinia tekstu do czytania w aplikacji, tam gdzie nie jest w webview, to 1,4–1,5.

### Odstępy i promienie

Odstępy: 4, 8, 12, 16, 24, 32. Padding ekranu to 16 px.

Promienie: 10 px mały przycisk w headerze, 12 px kontrolki, 14–16 px karty, 16 px duży przycisk dodawania, 20 px górne rogi sheeta.

### Zdjęcia

Produkty na karcie: jedno zdjęcie katalogowe, tło zbliżone do `#F3F1EE`. W sheecie kilka takich zdjęć w jednym kadrze. Kategorie, banner i okładki artykułów mogą być lifestyle, gdy pasują do treści. Bez przypadkowych ilustracji. Ikony są liniowe, z jednej rodziny. Ikona koszyka nie ma tekstu.

## 11. Assety

- Logo: `assets/logo-light.svg`. Tylko na granacie.
- Ikona auta, strzałki, kosz, koszyk: jedna rodzina liniowa, 18 px w przycisku ikony, 36 px w przycisku „Dodaj samochód”.
- Zdjęcia produktów, kategorii, banneru i okładek artykułów są danymi przykładowymi. Sheet artykułu nie składa własnych obrazków: dostaje je strona w webview.
- Nie używać ikon Expo z `assets/images` jako logo Autofixera.

## 12. iOS i Android

Motyw jasny na obu systemach, także gdy telefon jest w trybie ciemnym.

Header uwzględnia bezpieczny obszar u góry. Pasek zakładek uwzględnia bezpieczny obszar na dole. Toast stoi nad paskiem, nie pod nim.

Androidowy Back zamyka warstwy w kolejności z sekcji 7. iOS nie ma systemowego Back: sheet zamyka gest, drawer zamyka gest albo krzyżyk, VIN zamyka przycisk powrotu.

Haptyka używa krótkiego, natywnego uderzenia danej platformy. Siła jest jedna, lekka, poza zdjęciem z koszyka, które może być odrobinę wyraźniejsze.

Drawer, sheet i chowanie headera mają być zbliżone na obu systemach: jadą z palcem i dopinają się tak samo.

## 13. Kryteria akceptacji

- Pięć zakładek. Asystent i Profil są puste pod nagłówkiem.
- Home ma stałą kolejność sekcji. Header chowa oba rzędy w dół i oddaje je w górę.
- Pusta lista aut ma banner nad wyszukiwarką. Gdy jest choć jedno auto, banneru nie ma, a wybór auta jest małym przyciskiem z lekką ramką.
- Karta produktu ma te same informacje w obu stanach. Poza koszykiem przycisk jest pełnej szerokości. W koszyku rząd ilości ma 48 px. Minus przy 1 usuwa.
- Kategorie: sześć, „Pokaż więcej” na całą szerokość, potem „Pokaż mniej”.
- Banner asystenta ma podane copy i otwiera Asystenta.
- Szukaj nie ma listy części. Filtr jest chipem. Zdanie o braku wyników jest zawsze.
- Koszyk nie ma sumy ani kasy. Pusty stan ma dwa podane zdania. Znaczek liczy różne produkty.
- Drawer: „Twoje samochody”, krzyżyk zamknięcia, VIN w jednej linii, obwódka zamiast ptaszka, rozwijanie osobnym przyciskiem, wybór tapem w kafelek.
- Duplikat VIN jest błędem „To auto jest już zapisane”, bez przełączania.
- Usunięcie pyta oknem na środku i nie daje toastu.
- Sheet produktu nie ma krzyżyka, ma listę lekkich pól, kilka zdjęć i przyklejoną cenę z przyciskiem.
- Artykuł jest webview z ładowaniem, błędem i „Spróbuj ponownie”.
- Toast sukcesu stoi nad paskiem zakładek tylko po dodaniu auta.
- Placeholdery mają kształt kafelków. Połysk staje przy zmniejszonym ruchu.
- Powrót na górę jest przyciskiem ikony po prawej, tylko po zjechaniu w artykuły.

## 14. Różnice wobec briefu produktowego

Te punkty zostały zmienione w trakcie projektu UI i obowiązują:

- Koszyk i karta mają ilość. Plus zwiększa, minus zmniejsza, minus przy 1 usuwa. Brief nie miał ilości.
- Znaczek koszyka liczy różne produkty, nie sumę sztuk.
- Ten sam VIN jest błędem pola. Nie ma akcji „Przełącz” i nie ma toastu przełączenia.
- Sheet produktu może mieć więcej niż jedno zdjęcie.
- Sheet produktu i sheet artykułu zamykają się tylko gestem, bez krzyżyka.
- Każdy artykuł jest webview. Aplikacja nie składa lokalnego artykułu z własnych bloków tekstu i obrazków.
- Zachęta do auta jest bannerem nad wyszukiwarką, gdy lista aut jest pusta, a nie etykietą w miejscu wyboru auta.
- Drawer zamyka gest i widoczny krzyżyk. Na iOS nie ma systemowego Back, więc krzyżyk jest tym widocznym zamknięciem.

Reszta briefu zostaje: jeden drawer, brak konta i backendu, brak wyników wyszukiwania, brak kasy, Asystent i Profil puste, kolejność sekcji Home, zapis aut, wyboru i koszyka na urządzeniu.
