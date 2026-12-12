# Handoff — etap 1: Fundament

## Git

- Branch: `feat/01-foundation`
- Branch bazowy: `feature/autofixer-mvp`
- Commity: `8207a61 feat(domain): add catalog garage cart and search rules`, `1a5afc4 feat(foundation): add persisted garage and cart stores`, `1d98229 feat(foundation): add tab navigation`, `33f1d1b fix(foundation): keep saved garage and cart when hydration fails`. Ten plik dochodzi kolejnym commitem `docs(handoff): record foundation verification` na tym samym branchu.
- PR: https://github.com/wiktorkaplan/autofixer-app/pull/2
- Status PR: open
- SHA merge commita: brak

Baza tego brancha to `origin/feature/autofixer-mvp` na `f840a7e` (`Merge pull request #1 from wiktorkaplan/chore/00-infrastructure`). To jest SHA scalenia etapu 0.

## Completed

- Krok 1. Zależności — done. `npx expo install` i `npm install` z briefu. React został `19.3.0`, React Native `0.88.2`. Zainstalowane: `expo-haptics@~58.0.8`, `react-native-svg@15.16.0`, `react-native-webview@14.0.1`, `@react-native-async-storage/async-storage@2.2.0`, `zustand@5.1.0`, `@gorhom/bottom-sheet@5.2.14`, `lucide-react-native@^1.91.0`, `react-native-drawer-layout@4.2.14`, `jest-expo@~58.0.16`, `jest@~30.5.2`, `@types/jest@30.0.0`. Drawer i bottom sheet są przypięte bez karetki.
- Krok 2. Babel i motyw — done. `babel.config.js` ma tylko `babel-preset-expo`. `app.json` ma `userInterfaceStyle: "light"`. `package.json` ma `"test": "jest"` i preset `jest-expo` z `testMatch` `**/*.test.ts`.
- Krok 3. Testy domeny — done. Sześć plików w `src/domain`. Test garażu importuje szablony z `src/mocks/vehicles.ts`.
- Krok 4. Czerwony przebieg — done. Pierwsze `npm test` zakończyło się kodem 1: 6 suite, `Cannot find module` dla `./vin`, `./garage`, `./cart`, `./search`, `./price`, `./catalog`. To nie jest wynik bramki.
- Krok 5. Domena, mocki, tokeny, copy — done. Testy po implementacji przeszły.
- Krok 6. Store’y — done. Sześć store’ów. Garaż i koszyk używają `persist` oraz AsyncStorage. Klucze: `autofixer-garage`, `autofixer-cart`.
- Krok 7. UI i nawigacja — done. Pięć zakładek, sam tytuł na każdym ekranie. `src/app/index.tsx` usunięty.
- Krok 8. Bramka i symulator — done. Wynik jest w sekcji Verification.
- Krok 9. Handoff — done. Ten plik.
- Krok 10. Commit i PR — done. PR https://github.com/wiktorkaplan/autofixer-app/pull/2 jest open do `feature/autofixer-mvp`. Merge nie został wykonany.

## Files changed

- `package.json`, `package-lock.json` — zależności etapu 1, skrypt `test` i konfiguracja Jesta.
- `babel.config.js` — sam preset Expo.
- `app.json` — `userInterfaceStyle` równe `light`.
- `src/jest-globals.d.ts` — referencja typów Jesta, żeby `tsc` widział `describe`, `it` i `expect`.
- `src/domain/*` — typy i funkcje VIN, garażu, koszyka, szukania, ceny i katalogu oraz testy.
- `src/mocks/vehicles.ts` — cztery szablony aut, w kolejności z planu.
- `src/mocks/catalogs.ts` — pięć katalogów w pamięci modułu: 36 produktów, 14 kategorii, 8 seedów artykułów.
- `src/theme/tokens.ts` — `colors`, `space`, `radius`, `motion`, `type`.
- `src/copy/pl.ts` — obiekt `pl`.
- `src/state/*` — sześć store’ów i wspólny storage persystencji.
- `src/ui/haptics.ts`, `src/ui/use-reduce-motion.ts` — haptyka i zmniejszony ruch.
- `src/components/ui/Screen.tsx` — tytuł ekranu.
- `src/components/brand/AutofixerLogo.tsx`, `src/components/brand/logo-light-xml.ts` — logo.
- `src/app/_layout.tsx` — providerzy i tło `canvas`.
- `src/app/(tabs)/*` — pięć tras i pasek zakładek.
- `src/features/*/*Screen.tsx` — cienkie ekrany z samym tytułem.
- `src/app/index.tsx` — usunięty.

## Implementation decisions

- Logo idzie przez `SvgXml`, nie przez `expo-image`. Metro nie importuje SVG jako tekstu bez dodatkowej paczki, więc `logo-light-xml.ts` trzyma niezmienioną treść `assets/logo-light.svg`. Porównanie stringów dało równość.
- `animationConfigs` jest w typach zainstalowanego `@gorhom/bottom-sheet@5.2.14`. Sheeta w tym etapie nie ma, więc animacja nie jest podłączona.
- Waga 650 ze skali pisma jest zapisana jako `'600'`. `fontFamily` nie jest ustawione.
- `hasHydrated` jest ustawiane w `merge`, po `sanitizeGarage` albo `sanitizeCart`. `setState` w `onRehydrateStorage` zapisywałby stan do AsyncStorage. Po nieudanym `getItem` taki zapis nadpisałby poprzedni garaż albo koszyk pustym stanem. Przy błędzie odczytu flaga zostaje `false`.
- Webowy render serwera Expo odpala store w Node, a AsyncStorage wtedy czyta `window` i ubija cały proces Metro. `createPersistStorage` na `Platform.OS === 'web'` bez `window` zwraca puste metody jako obietnice. iOS i Android dalej używają AsyncStorage.
- Znaczek koszyka używa `colors.surface` jako białego tekstu. Osobnego tokenu bieli nie ma.
- `type` jest wartością w `tokens.ts`. Import nazwany `import { type }` jest w TypeScriptie modyfikatorem typu, więc ekran bierze styl przez `import * as tokens`.

## Interfaces and contracts

Następny etap może używać tych sygnatur. Nie przepisuje ich.

- Trasy: `/`, `/search`, `/cart`, `/assistant`, `/profile`.
- `Screen({ title, children? })`.
- `AutofixerLogo()` — szerokość 135, wysokość 28.
- `triggerHaptic(kind: 'light' | 'medium'): void`.
- `useReduceMotion(): boolean`.
- `pl`, `colors`, `space`, `radius`, `motion`, `type` z `screenTitle` 20/`'600'`.
- Domena: `normalizeVinInput`, `getVinInputState`, `sameSelection`, `carDisplayName`, `sanitizeGarage`, `addCarToGarage`, `removeCarFromGarage`, funkcje koszyka, `reduceSearch`, `emptySearch`, `formatPrice`, `resolveCatalogId`, `getCatalog`, `getArticleFeed`, `findProductById`, `findArticleById`, `findCategoryName`, `visibleProductCount`, `visibleArticleCount`.
- Store: `useGarageStore`, `useCartStore`, `useSearchStore`, `useToastStore`, `useSheetStore`, `useGarageUiStore`.
- `addCar(vin)` zwraca wynik `addCarToGarage`. Udane `addCar`, `selectCar` i `selectAll` czyszczą szukanie tylko przy rzeczywistej zmianie wyboru. `removeCar` czyści szukanie tylko przy `contextChanged`. Te akcje nie zamykają drawera i nie pokazują toastu.
- `useSearchStore` nie importuje garażu.

## Verification

Uruchomione po ostatniej poprawce hydracji, na worktree `.worktrees/feat/01-foundation`.

| Check                    | Status |
| ------------------------ | ------ |
| ESLint                   | PASS   |
| Prettier                 | PASS   |
| TypeScript               | PASS   |
| Tests                    | PASS   |
| Expo MCP UI verification | PASS   |

Komendy i kody wyjścia:

- `npm run lint` — kod 0.
- `npm run format:check` — kod 0, `All matched files use Prettier code style!`.
- `npm run typecheck` — kod 0.
- `npm test` — kod 0. Jest: `Test Suites: 6 passed, 6 total`, `Tests: 54 passed, 54 total`.

iOS Simulator, iPhone 17, Expo Go, `npm run start:mcp -- --ios` z tego worktree. Metro: `Waiting on http://localhost:8081`. Bundel: `iOS Bundled 4719ms node_modules/expo-router/entry.js (4235 modules)`.

- Home: jasne tło canvas, tytuł `Home`, pięć zakładek. Godzina na screenshocie 15:08. Aktywna zakładka Home.
- `automation_tap` z `testID` `tab-search` zwrócił `tapped: true`. Screenshot: tytuł `Szukaj`, aktywna zakładka Szukaj.
- `tab-cart`: `tapped: true`. Screenshot: tytuł `Koszyk`, bez znaczka.
- `tab-assistant`: pierwszy screenshot po tapie nadal pokazywał Home. Drugi tap znowu zwrócił `tapped: true`, a screenshot miał sam tytuł `Asystent` i aktywną zakładkę Asystent. Pod tytułem nie ma innej treści.
- `tab-profile`: `tapped: true`. Screenshot: sam tytuł `Profil`. Godzina 15:10.

Logo nie było na tych ekranach. Brief każe nie uruchamiać aplikacji tylko po to, żeby je zobaczyć.

## Known issues

Brief etapu 1 jest spełniony. PR jest otwarty i niescalony. Etap 2 nie startuje, dopóki commity tego etapu nie są na `feature/autofixer-mvp`.

Gdy odczyt AsyncStorage się nie uda, `hasHydrated` zostaje `false` i zapis nie jest nadpisywany. To jest świadome. Etap 2, który czeka na hydrację, zostanie na ładowaniu do czasu udanego odczytu albo pustego stanu.

Serwer `npm run start:mcp -- --ios` z tego worktree w chwili handoffu nadal działa na porcie 8081. Poprzedni serwer z worktree etapu 0 został zatrzymany, bo trzymał ten port.

## Deviations

- `src/jest-globals.d.ts` nie jest w mapie plików. Bez tej referencji `tsc` nie widzi globali Jesta, a bramka typecheck ma kod 0.
- `src/state/persist-storage.ts` nie jest w mapie. Chroni proces Metro przed crashem `window is not defined` w webowym renderze serwera. Natywny zapis zostaje przy AsyncStorage.
- Flaga hydracji jest w `merge`, nie w `onRehydrateStorage`. Powód jest w decyzjach wyżej.
- `getVinInputState` zwraca `incomplete` także dla poprawnego ciągu dłuższego niż 17 znaków. `normalizeVinInput` i tak ucina wejście przed zapisem.
- Każdy produkt dostaje własną kopię krotki `features`, nie wspólną tablicę.
- `useReduceMotion` łapie odrzucenie `isReduceMotionEnabled` i nie nadpisuje późniejszego zdarzenia `reduceMotionChanged` spóźnioną obietnicą.
- Lokalny branch `feature/autofixer-mvp` był w chwili startu wycheckoutowany w `.worktrees/chore/00-infrastructure` na `d3ee2a2`. Nie przesuwałem tamtego worktree. Ten branch powstał z `origin/feature/autofixer-mvp` na `f840a7e`.

## Notatki dla kolejnego agenta

- Repo: handoff leży na `feat/01-foundation` w `.worktrees/feat/01-foundation`. Katalog główny został na `master`. Gałąź stabilna sprawdzona w tej sesji to `master` (`origin/HEAD` to `refs/remotes/origin/master`). `main` nie istnieje. Remote `origin` to `https://github.com/wiktorkaplan/autofixer-app.git`. `gh` jest zalogowane na konto `wiktorkaplan`.
- Scalenie: PR https://github.com/wiktorkaplan/autofixer-app/pull/2 ma status `open` do `feature/autofixer-mvp`. SHA merge etapu 1: brak. Czoło bazy, z którego powstał ten branch, to `f840a7e`. Następny etap nie startuje, dopóki commitów etapu 1 nie ma na `feature/autofixer-mvp`. Nie scalaj sam.
- `animationConfigs` jest w typach `@gorhom/bottom-sheet@5.2.14`. Można go użyć w sheecie. Drawer w tym etapie nie ma UI.
- Logo jest `SvgXml`. Nie przełączaj go na `expo-image`.
- Nie przebudowuj `start:mcp`, ESLint, Prettiera ani `.gitignore`. Nie ruszaj domeny, `pl`, tokenów i store’ów, chyba że kontrakt z briefu okaże się inny niż ten plik. Pliki etapów 2–4 z mapy jeszcze nie istnieją.
- Zostało: akceptacja i merge PR etapu 1 do `feature/autofixer-mvp`. Nie rób force push. PR końcowy do `master` jest dopiero po etapie 4.
