# Handoff — etap 2: Home, Szukaj i Koszyk

## Git

- Branch: `feat/02-home-search-cart`
- Branch bazowy: `feature/autofixer-mvp`
- Commity: `de45f0e feat(home): add catalog browsing, product sheet and cart`. Ten plik dochodzi kolejnym commitem na tym samym branchu.
- PR: https://github.com/wiktorkaplan/autofixer-app/pull/3
- Status PR: open
- SHA merge commita: brak

Baza brancha to `feature/autofixer-mvp` na `41e6437` (`Merge pull request #2 from wiktorkaplan/feat/01-foundation`).

## Completed

- Krok 1. Kontrolki — done. `PrimaryButton`, `SecondaryButton`, `IconButton`, `QuantityStepper`. Stepper nie woła haptyki.
- Krok 2. Bottom sheet i toast — done. `AppBottomSheet` używa `BottomSheetModal` z `animationConfigs` (`WithTimingConfig`, duration `motion.snapMs` albo 0). `ProductSheet` woła `closeProduct`. `ToastHost` jest zamontowany.
- Krok 3. Katalog na Home — done. Header, 8 produktów z dokładaniem do 36, 6 z 14 kategorii, banner asystenta, artykuły. `HomeFrame` to `View`.
- Krok 4. Szukaj i Koszyk — done. Oba są dziećmi `Screen`.
- Krok 5. Back — done. Jeden listener Androida w root layoucie, zamyka sheet przez `closeSheet`.
- Krok 6. Weryfikacja — częściowo. Bramka jakości jest zielona. iOS Simulator sprawdził wcześniejszy stan UI. Ostatnie poprawki po tym przebiegu nie wróciły na symulator, bo tunel Expo przestał odpowiadać.
- Krok 7. Handoff — done. Ten plik.
- Krok 8. Commit i PR — done. PR https://github.com/wiktorkaplan/autofixer-app/pull/3 jest open do `feature/autofixer-mvp`. Merge nie został wykonany.

## Files changed

- `src/components/ui/PrimaryButton.tsx`, `SecondaryButton.tsx`, `IconButton.tsx`, `QuantityStepper.tsx` — kontrolki z tokenów.
- `src/components/ui/ToastHost.tsx` — toast nad paskiem zakładek.
- `src/components/overlay/AppBottomSheet.tsx` — wrapper `BottomSheetModal`.
- `src/components/catalog/CatalogSkeleton.tsx` — szkielet z połyskiem.
- `src/features/home/HomeFrame.tsx` — `View` z tłem `canvas`.
- `src/features/home/HomeHeader.tsx` — logo, banner pustego garażu albo chip, pole szukania.
- `src/features/home/HomeScreen.tsx` — katalog, chowający się header, paginacja artykułów.
- `src/features/home/use-collapsing-header.ts` — decyzja 10, z ignorowaniem odbicia na końcu listy.
- `src/features/home/use-displayed-catalog.ts` — `loading` przed hydracją garażu, potem katalog bez opóźnienia.
- `src/features/product/ProductCard.tsx`, `ProductSheet.tsx` — karta, sheet, haptyka i krótki zoom kontrolki koszyka.
- `src/features/category/CategoryGrid.tsx` — siatka i „Pokaż więcej”.
- `src/features/article/ArticleList.tsx` — karty artykułów, bez WebView.
- `src/features/search/SearchScreen.tsx` — fraza, chip, puste zdanie, klawiatura, krzyżyk czyszczenia.
- `src/features/cart/CartScreen.tsx` — pusty stan albo wiersze.
- `src/navigation/use-android-overlay-back.ts` — Back Androida.
- `src/app/_layout.tsx` — `KeyboardProvider`, toast, sheet, hook Backa.
- `src/app/(tabs)/_layout.tsx` — status bar `light` na `/`, pasek chowa się przy klawiaturze.
- `src/services/i18n/pl.json` — `search.clearQuery`.
- `package.json`, `package-lock.json` — `react-native-keyboard-controller@1.22.7`.

## Implementation decisions

- Haptyka z etapu 1 to `useHaptic()`, nie `triggerHaptic`. Copy jest w `src/services/i18n/pl.json`.
- `animationConfigs` w `@gorhom/bottom-sheet@5.2.14` przyjmuje `WithTimingConfig`.
- Biały tekst i ikona używają `colors.surface`.
- Odbicie na końcu listy nie odsłania headera. `bounces` zostaje włączone.
- Artykuły dokładają się dziesiątkami aż do 120. Dalej feed się nie zapętla.
- Animacja koszyka to `ZoomIn` / `ZoomOut` bez sprężyny, 160 ms i 120 ms, przycięta do kafelka. Przy zmniejszonym ruchu jej nie ma.

## Interfaces and contracts

- `useDisplayedCatalog(): DisplayedCatalog`
- `HomeFrame({ children })`
- `ProductCard({ product, quantity, onOpen, onAdd, onIncrement, onDecrement })`
- `CartControlSwitch({ quantity, add, stepper })`
- `ArticleList({ articles, onOpen })` — `onOpen` dostaje `article.id`
- `AppBottomSheet({ visible, onClose, children })`
- Trasy bez zmian: `/`, `/search`, `/cart`, `/assistant`, `/profile`

## Verification

Uruchomione w worktree `.worktrees/feat/02-home-search-cart` po ostatnich poprawkach kodu.

| Check                    | Status |
| ------------------------ | ------ |
| ESLint                   | PASS   |
| Prettier                 | PASS   |
| TypeScript               | PASS   |
| Tests                    | PASS   |
| Expo MCP UI verification | FAIL   |

Komendy i kody wyjścia:

- `npm run lint` — kod 0.
- `npm run format:check` — kod 0, `All matched files use Prettier code style!`.
- `npm run typecheck` — kod 0.
- `npm test` — kod 0. `Test Suites: 6 passed, 6 total`, `Tests: 54 passed, 54 total`.

iOS Simulator, iPhone 17, Expo Go, wcześniejszy przebieg z tego worktree, zanim doszły klawiatura, paginacja artykułów i ostateczna animacja koszyka. Godziny na screenshocie około 07:48–07:59.

- Home: granatowy header, banner „Ustaw swój samochód”, pole „Szukaj części”, rząd kart, znaczek koszyka `1` po `product-add-general-p-1`, stepper zamiast przycisku. Minus przy 1 (`product-decrement-general-p-1`) przywrócił przycisk i zdjął znaczek.
- Sheet `product-sheet`: trzy kropki, tytuł `KLOCKI HAMULCOWE AF-0-1 BOSCH`, EAN, cena i stepper przyklejone na dole, bez krzyżyka. `automation_scroll` nie przyjął lokalnego celu, więc zamknięcie gestem w dół nie jest sprawdzone.
- `category-card-brakes`: Szukaj z chipem „Hamulce”, puste pole frazy i zdanie o braku wyników. `search-filter-remove` zdjął chip.
- Koszyk: wiersz z nazwą, producentem, ceną i stepperem. Po zdjęciu produktu oba zdania pustego stanu.
- Asystent i Profil: sam tytuł.
- Status bar na Home był jasny na granacie.

Po restarcie Metro tunel `automation_take_screenshot` zwracał `Execution timeout`. Ostatniego drzewa nie ma na screenshocie.

## Known issues

Gest zamknięcia sheeta w dół i chowanie headera przy palcu nie mają świeżego PASS. `automation_scroll` odpowiadał, że nie dostał celu urządzenia. Po restarcie serwera lokalne narzędzia Expo MCP wisiały na timeout.

Artykuły kończą się na 120. Użytkownik prosił o dokładanie prawie bez końca. Feed katalogu ma 120 pozycji i tu się zatrzymuje.

## Deviations

- Użytkownik kazał dodać `react-native-keyboard-controller`, paginację artykułów, czyszczenie frazy, pełną szerokość rzędu produktów, większy odstęp nad „Najczęściej kupowane” i animację koszyka. To jest w tym commicie, poza pierwotnym „pierwsze 10 artykułów i bez nowych zależności”.
- `HomeFrame` nie importuje drawera.
- Asystent i Profil nie były ruszane poza istniejącym tytułem.

## Notatki dla kolejnego agenta

- Repo: handoff leży na `feat/02-home-search-cart` w `.worktrees/feat/02-home-search-cart`. Katalog główny został na `master`. Gałąź stabilna to `master`. Remote `origin` to `https://github.com/wiktorkaplan/autofixer-app.git`.
- Scalenie: PR https://github.com/wiktorkaplan/autofixer-app/pull/3 ma status `open` do `feature/autofixer-mvp`. Commity etapu 2 nie są jeszcze na tej gałęzi. SHA bazy odczytane w tej sesji to `41e6437`. SHA merge etapu 2: brak. Etap 3 nie startuje, dopóki ten PR nie jest scalony. Nie scalaj sam.
- `KeyboardProvider` jest w root layoucie. Szukaj używa `KeyboardAwareScrollView`. Tap w puste tło woła `KeyboardController.dismiss()`.
- `useCollapsingHeader` ignoruje odbicie za końcem listy. Nie wyłączaj `bounces`, chyba że gest znowu odsłania header.
- Nie przebudowuj domeny, store’ów ani `HomeFrame` na drawer. Etap 3 wymienia `HomeFrame` i dokłada 300 ms w `useDisplayedCatalog`.
- Zostało: akceptacja i merge PR etapu 2 do `feature/autofixer-mvp`. PR końcowy do `master` jest dopiero po etapie 4.
