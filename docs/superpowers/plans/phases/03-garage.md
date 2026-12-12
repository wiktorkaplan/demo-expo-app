# Etap 3 — Garaż

## Goal

Dodać jedyny drawer aplikacji: lista aut, VIN, usunięcie, toast dodania, zapis na urządzeniu i podmiana katalogu na Home.

## Context

Przeczytaj:

- Plan główny, sekcje 2, 6, 7 i 12.
- `docs/superpowers/handoffs/02-home-search-cart.md` i, jeśli coś w nim jest niejasne, `01-foundation.md`.
- Projekt UI, sekcje 4 (wiersz auta, toast, okno potwierdzenia), 7 (dodanie, wybór, usunięcie, Back) i 8.
- Sekcja 14 projektu UI: duplikat jest błędem pola. Brief produktowy opisuje tu nieaktualną akcję „Przełącz”.

## Git

Obowiązuje sekcja 12 planu głównego. Ten etap jej nie omija.

- Branch: `feat/03-garage`
- Branch bazowy: `feature/autofixer-mvp` po scaleniu PR etapu 2
- PR: do `feature/autofixer-mvp`. Nie scalaj go.
- Zanim powstanie branch, sprawdź w git, że commity etapu 2 są na `feature/autofixer-mvp`. Gdy ich nie ma, zatrzymaj się. Nie scalaj PR etapu 2.
- Przed edycją uruchom `git status`. Nie implementuj na `master` ani na branchu etapu 2.
- Worktree etapu: `.worktrees/feat/03-garage`, według sekcji 12. Katalog główny zostaw na `master`.
- PR otwórz dopiero, gdy kryteria akceptacji są spełnione. Gdy nie ma remote, nie ma `gh` albo `gh` nie jest zalogowane, wpisz bloker i nie wymyślaj URL. Etap 4 nie startuje.

## Scope

- `HomeFrame` staje się `Drawer` z `react-native-drawer-layout`.
- Panel listy, formularz VIN, okno „Usunąć samochód?”.
- Toast po udanym dodaniu i haptyka `light`.
- `useDisplayedCatalog` dostaje 300 ms ładowania i unieważnianie starszego wyboru.
- Hook Backa dostaje pełną kolejność warstw.
- Zapis jest już w store z etapu 1. Ten etap ma go użyć, nie pisać drugiego mechanizmu.
- `testID` drawera, VIN-u i potwierdzenia usunięcia z sekcji 11 planu.

## Out of scope

- Drugi drawer, wykres, losowy tekst i obraz.
- Zmiana czasu animacji drawera. Biblioteka nie ma takiego propa.
- Sheet artykułu, powrót na górę, chowanie headera.
- Zmiana kart produktu, generowania katalogu i copy, poza użyciem istniejących kluczy.
- Toast przy wyborze, usunięciu i duplikacie.
- Nowe zależności.
- Merge, force push i implementacja na `master`.

## Dependencies

Etap 2 zostawia `HomeFrame`, `useDisplayedCatalog`, `CatalogSkeleton`, `ToastHost`, `showToast`, `GarageUiStore`, `GarageStore` i hook Backa, który na razie zamyka tylko sheet.

Banner i chip już wołają `openDrawer`. Nie zmieniaj `HomeHeader`, jeśli tak jest. Jeśli handoff mówi, że nie wołają, podepnij `openDrawer` i nic więcej w tym pliku.

## Files

Zastąp:

- `src/features/home/HomeFrame.tsx`
- `src/features/home/use-displayed-catalog.ts`
- `src/navigation/use-android-overlay-back.ts`

Utwórz:

- `src/features/garage/GaragePanel.tsx`
- `src/features/garage/VinForm.tsx`
- `src/features/garage/DeleteCarDialog.tsx`

`HomeScreen.tsx` zostaw w spokoju, o ile nadal renderuje `<HomeFrame>`. Jeśli nie renderuje, owiń istniejącą treść w `HomeFrame` i nie ruszaj sekcji.

## Interfaces

`HomeFrame` nadal przyjmuje `{ children: React.ReactNode }` i zwraca element, który rysuje dzieci oraz panel.

`useDisplayedCatalog(): DisplayedCatalog` zostaje tą samą sygnaturą. Przy `status: "loading"` dzieci z etapu 2 już pokazują `CatalogSkeleton`.

`GaragePanel` nie przyjmuje propsów. Czyta oba store garażu.

## Implementation tasks

- [ ] **Krok 1. Drawer**

`HomeFrame` czyta `drawerOpen`. Renderuje:

```tsx
<Drawer
  open={drawerOpen}
  onOpen={openDrawer}
  onClose={closeDrawer}
  drawerPosition="right"
  drawerType="front"
  swipeEnabled
  swipeEdgeWidth={24}
  drawerStyle={{ width: windowWidth - 24, backgroundColor: colors.canvas }}
  overlayStyle={{ backgroundColor: colors.scrim }}
  overlayAccessibilityLabel={pl.garage.close}
  renderDrawerContent={() => <GaragePanel />}
>
  {children}
</Drawer>
```

`windowWidth` bierz z `useWindowDimensions`. `onClose` musi iść w `closeDrawer`, bo gest i krzyżyk mają zostać zgodne ze store. `closeDrawer` już czyści widok VIN, rozwinięcie i kandydata do usunięcia.

Nie ustawiaj `drawerType` zależnie od platformy.

- [ ] **Krok 2. Lista**

`GaragePanel` przy `view === "list"`:

- Nagłówek „Twoje samochody” i `IconButton` z ikoną `X`, etykieta „Zamknij”, `closeDrawer`.
- Pierwszy kafelek „Wszystkie samochody” z dopiskiem „Nie personalizuj wyników dla mojego auta”. Bez VIN, kosza i strzałki. Tap woła `selectAll`. Nie zamyka drawera.
- Potem `cars` od indeksu 0. Wiersz: `carDisplayName`, pod spodem `VIN: …` jedną linią, 13 px, `textSecondary`, `numberOfLines={1}`.
- Aktywny wiersz: obrys 2 px `orange`, tło `tint`. Nieaktywny: obrys 2 px przezroczysty. Bez ptaszka.
- Tap w treść wiersza woła `selectCar`. Osobny `IconButton` z `ChevronDown` / `ChevronUp` woła `toggleExpanded`. Etykiety „Pokaż szczegóły” i „Ukryj szczegóły”.
- Rozwinięcie: rodzaj silnika, paliwo, pojemność, moc, etykiety z `pl`. Przy nieaktywnym aucie rząd: `PrimaryButton` „Wybierz” oraz `IconButton` kosza. Przy aktywnym tylko kosz. „Wybierz” woła `selectCar`. Kosz woła `askDelete`.
- Na dole przycisk „Dodaj samochód”: tło `orange`, promień 16, padding 14, ikona `Car` 36 px, biały tytuł 16/700 i druga linia „Pokażemy pasujące części” w `onOrangeMuted`. Cały przycisk woła `showVinForm`.

Wybór nie zamyka drawera. Store już czyści szukanie, gdy kontekst się zmienia. Nie czyść go drugi raz w UI.

- [ ] **Krok 3. VIN**

`view === "vin"` wymienia treść panelu, nie otwiera nowego ekranu routera.

`IconButton` ze strzałką w lewo (`ChevronLeft`), etykieta „Wróć”, woła `showList`. Drawer zostaje. Pole VIN odmontowuje się razem z formularzem, więc wpis znika. Trzymaj wartość w `useState` formularza, nie w store.

Pole: `autoCapitalize="characters"`, `autoCorrect={false}`, `maxLength={17}`. Każdy `onChangeText` przepuszcza wartość przez `normalizeVinInput`. Stan wizualny pochodzi z `getVinInputState(value, cars.map(car => car.vin))`.

- `empty` i `incomplete`: podpowiedź w `textSecondary`, bez czerwonego tła. Przycisk „Dodaj” wyłączony.
- `invalid`: tło `errorBg`, tekst „Tylko litery i cyfry, bez I, O i Q.”. Przycisk wyłączony.
- `duplicate`: to samo pole w stanie błędu, tekst „To auto jest już zapisane”. Przycisk wyłączony. Nie wołaj `selectCar`, nie zamykaj drawera, nie pokazuj toastu.
- `valid`: przycisk włączony.

Udane `addCar` zwraca `{ ok: true, car }`. Wtedy `triggerHaptic("light")`, `showToast(pl.garage.addedToast(carDisplayName(car)))`, `closeDrawer()`. Przy `{ ok: false }` zostaw formularz. Store sam wstawia auto na początek i ustawia je jako aktywne.

`KeyboardAvoidingView` z `behavior="padding"` na iOS trzyma przycisk nad klawiaturą. `keyboardShouldPersistTaps="handled"`.

- [ ] **Krok 4. Usunięcie**

`DeleteCarDialog` to `Modal` z `transparent` i `animationType="fade"`, renderowany w `HomeFrame` jako rodzeństwo `Drawer`, nie wewnątrz `renderDrawerContent`. `visible` jest true, gdy `deleteCandidateId` wskazuje istniejące auto. `onRequestClose` woła `cancelDelete`.

Karta na środku, tło `surface`. Korzeń `Modal` to pełny ekran z `backgroundColor: colors.scrim`, żeby przyciemnienie leżało też na panelu drawera. Tytuł „Usunąć samochód?”, pod spodem `carDisplayName`. „Anuluj” to `SecondaryButton` i woła `cancelDelete`. „Usuń” ma tło `errorBg`, tekst `error`, wysokość 48, promień 12. Potwierdzenie woła `removeCar`, potem `clearExpanded(carId)`, potem `cancelDelete`. Drawer zostaje otwarty, bo `removeCar` go nie zamyka. Toastu nie ma.

Gdy kandydat zniknął z listy, nie pokazuj okna.

- [ ] **Krok 5. Katalog i Back**

W `useDisplayedCatalog` trzymaj `displayedId: string | null`, na starcie `null`. W renderze, gdy `hasHydrated` jest false albo `catalogId !== displayedId`, zwracaj `{ status: "loading" }`. Efekt zależy tylko od `hasHydrated` i `catalogId`. Gdy hydracja jest true, po `motion.catalogDelayMs` ustaw `displayedId` na ten `catalogId` i dopiero wtedy `{ status: "ready", catalog: getCatalog(catalogId) }`. Cleanup czyści timeout, więc starszy wybór nie wchodzi na ekran. Usunięcie nieaktywnego auta nie zmienia `catalogId`, więc listy zostają. Szkielet z etapu 2 już ma połysk. Nie buduj drugiego.

Hook Backa, kolejność:

1. `deleteCandidateId` → `cancelDelete`, `true`.
2. `productId` albo `articleId` → `closeSheet`, `true`.
3. `drawerOpen && view === "vin"` → `showList`, `true`. Drawer zostaje.
4. `drawerOpen` → `closeDrawer`, `true`.
5. `false`.

Tylko Android. Jeden listener.

- [ ] **Krok 6. Weryfikacja i handoff**

Bramka z sekcji 11 planu głównego. Testów nie zmieniaj, chyba że łapią stary, błędny kontrakt sprzeczny z tym briefem. Wtedy popraw test i opisz to w `Deviations`. Na iOS Simulatorze przejdź scenariusz z briefu: banner, VIN, toast, duplikat, drugi VIN, wybór bez zamykania drawera, usunięcie. Drawer zamknij gestem i przyciskiem `garage-close`. Po ubiciu aplikacji sprawdź, że auto wraca.

Handoff: `docs/superpowers/handoffs/03-garage.md`. Wypełnij pola Git z szablonu wynikiem poleceń.

Scenariusz, który opisujesz w handoffie jako sprawdzony albo nie:

1. Banner otwiera drawer.
2. VIN `WBA8E9G50GNU12345` dodaje auto, zamyka drawer, pokazuje toast z wylosowaną nazwą, nie z BMW na sztywno.
3. Ten sam VIN drugi raz pokazuje błąd i zostawia drawer.
4. Drugi VIN `WVWZZZ3CZWE123456` dokłada auto pod kafelkiem „Wszystkie samochody”, nad poprzednim.
5. Wybór innego auta nie zamyka drawera, a listy wchodzą w skeleton i wracają jako inny katalog.
6. Usunięcie aktywnego wraca do „Wszystkie samochody” bez toastu.
7. Po ubiciu procesu auta i koszyk wracają. Fraza szukania nie wraca.

Jeśli nie masz symulatora, napisz to wprost. Nie zaznaczaj scenariusza jako zrobionego.

- [ ] **Krok 7. Commit i PR**

Przejrzyj `git diff --staged`. Commity są małe i w formacie z sekcji 12. Handoff commituj po checkach: `docs(handoff): record garage verification`. Potem PR do `feature/autofixer-mvp`. Nie scalaj.

## Acceptance criteria

- Jest jeden drawer, z prawej, typu `front`.
- Pusta lista ma banner. Po pierwszym aucie banner znika i wraca dopiero, gdy listy znowu nie ma.
- Duplikat używa zdania „To auto jest już zapisane” i nie przełącza auta.
- Dodanie zamyka drawer i pokazuje jeden toast sukcesu. Wybór i usunięcie toastu nie mają.
- Usunięcie pyta oknem na środku. Anuluj nic nie zmienia. Potwierdzenie zostawia drawer otwarty.
- Aktywne auto ma obwódkę, nie ptaszek. Rozwinięcie nie zmienia wyboru.
- Zmiana kontekstu czyści szukanie przez store z etapu 1.
- W trakcie ładowania nie widać produktów poprzedniego auta.
- Androidowy Back zachowuje kolejność z kroku 5.
- Praca jest na `feat/03-garage`. Przy remote PR do `feature/autofixer-mvp` jest otwarty. Bez remote handoff ma status `czeka na akceptację`. Link nie jest wymyślony.
- Handoff ma branch, branch bazowy, commity, link do PR, status PR i SHA merge albo `brak`.

## Verification

Cztery checki z sekcji 11 mają kod 0. Weryfikacja drawera na iOS Simulatorze jest PASS albo etap nie jest skończony. Handoff ma tabelę statusów. Jeśli symulator nie wstał, status Expo MCP to FAIL i nie opisuj scenariusza jako zrobionego.

## Expected outcome

Da się przejść główny scenariusz auta i koszyka bez sheeta artykułu. Artykuły nadal tylko ustawiają `articleId`.

## Handoff

Etap 4 jest obowiązkowy i czyta ten handoff oraz sekcję 12 planu. Startuje dopiero, gdy commity tego etapu są na `feature/autofixer-mvp`. W `Notatki dla kolejnego agenta` napisz, które pliki drawera są skończone i że `HomeScreen` oraz `ProductCard` nie powinny być przebudowane poza oknem artykułów i powrotem na górę.
