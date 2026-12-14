# Handoff — etap 3: Garaż

## Git

- Branch: `feat/03-garage`
- Branch bazowy: `feature/autofixer-mvp`
- Commity: `0ce00b8 feat(garage): add car drawer, VIN form and catalog swap`, `70b798b docs(handoff): record garage verification`
- PR: https://github.com/wiktorkaplan/autofixer-app/pull/4
- Status PR: open
- SHA merge commita: brak

Baza brancha to `feature/autofixer-mvp` na `91f1a3a` (`Merge pull request #3 from wiktorkaplan/feat/02-home-search-cart`).

## Completed

- Krok 1. Drawer — done. `GarageDrawer` z `react-native-drawer-layout` (`front`, prawo, swipe). Zamontowany w `(tabs)/_layout.tsx`, nie w `HomeFrame`, żeby panel zasłaniał też pasek zakładek.
- Krok 2. Lista — done. „Wszystkie samochody”, wiersze aut, rozwinięcie, wybór, kosz, kafelek „Dodaj samochód”.
- Krok 3. VIN — done. Formularz z nagłówkiem „Numer VIN auta”, placeholderem, walidacją, haptyką i toastem po dodaniu.
- Krok 4. Usunięcie — done jako inline confirm w wierszu (bez osobnego `DeleteCarDialog` / `Modal`).
- Krok 5. Katalog i Back — done. `useDisplayedCatalog` ma 300 ms opóźnienie i unieważnia starszy wybór. Android Back: delete → sheet → VIN → drawer.
- Krok 6. Weryfikacja — częściowo. Bramka jakości zielona. Świeżej pełnej weryfikacji scenariusza briefu na iOS Simulator w tej sesji zamykającej nie powtórzono.
- Krok 7. Commit i PR — done. Commity na `feat/03-garage`. PR https://github.com/wiktorkaplan/autofixer-app/pull/4 jest open do `feature/autofixer-mvp`. Merge nie został wykonany.

## Files changed

- `src/features/garage/GarageDrawer.tsx` — wrapper drawera.
- `src/features/garage/GaragePanel.tsx` — lista aut, rozwinięcie, inline delete, przejście do VIN.
- `src/features/garage/VinForm.tsx` — formularz VIN z labelką i placeholderem.
- `src/app/(tabs)/_layout.tsx` — montaż drawera nad tabs, ciemny status bar przy otwartym drawerze.
- `src/features/home/HomeHeader.tsx` — chip auta dopasowany do treści, otwieranie drawera.
- `src/features/home/use-displayed-catalog.ts` — loading + `catalogDelayMs`.
- `src/navigation/use-android-overlay-back.ts` — pełna kolejność warstw.
- `src/services/api/catalogs.ts` — różne pierwsze produkty i zdjęcia per katalog auta.
- `src/domain/catalog.test.ts` — asercje pod różne katalogi aut.
- `src/services/i18n/pl.json`, `src/services/i18n/index.ts` — copy garażu / VIN.
- `src/state/garage-ui-store.ts` — drobne uzupełnienia UI store.
- `src/components/ui/IconButton.tsx`, `PrimaryButton.tsx`, `SecondaryButton.tsx` — opcjonalne `testID` / ikona na secondary.

## Implementation decisions

- Drawer w layoutcie tabs, żeby wysokość i overlay szły ponad bottom tabs.
- Potwierdzenie usunięcia inline w rozwiniętym wierszu zamiast centralnego `Modal`.
- Wybór auta zamyka drawer i pokazuje toast (feedback UX po briefie; brief zakładał brak toastu i otwarty drawer).
- Tap w wiersz rozwija szczegóły; wybór idzie przez przycisk / ikonę „Wybierz”.
- Katalogi aut różnią się shiftem produktów i picsum, żeby zmiana auta była widoczna na Home.

## Interfaces and contracts

- `GarageDrawer` — montowany w `(tabs)/_layout.tsx`
- `GaragePanel()` — bez propsów, czyta `GarageStore` i `GarageUiStore`
- `VinForm()` — lokalny `useState` VIN, `addCar` ze store
- `useDisplayedCatalog(): DisplayedCatalog` — `loading` gdy hydracja albo `catalogId !== displayedId`
- `useAndroidOverlayBack()` — kolejność: delete → sheet → VIN → drawer
- testID: `garage-drawer`, `garage-close`, `garage-all-cars`, `garage-add`, `vin-input`, `vin-submit`, `vin-back`, `delete-car-cancel`, `delete-car-confirm`, `car-row-*`, `car-choose-*`, `car-delete-*`

## Verification

Uruchomione w worktree `.worktrees/feat/03-garage` po commicie `0ce00b8`.

| Check                    | Status |
| ------------------------ | ------ |
| ESLint                   | PASS   |
| Prettier                 | PASS   |
| TypeScript               | PASS   |
| Tests                    | PASS   |
| Expo MCP UI verification | FAIL   |

Komendy i kody wyjścia:

- `npm run lint` — kod 0
- `npm run format:check` — kod 0
- `npm run typecheck` — kod 0
- `npm test` — kod 0; 6 suites / 54 tests passed

Testy domenowe: `garage.test.ts`, `vin.test.ts`, `catalog.test.ts` (plus cart/price/search bez zmian zachowania). Brak osobnych testów UI/komponentów drawera — zgodnie z `testMatch: **/*.test.ts`.

Expo MCP / pełny scenariusz briefu na iOS Simulator w tej sesji zamykającej: FAIL (nie oznaczono scenariusza 1–7 jako zrobionego).

## Known issues

- Brak świeżego PASS weryfikacji UI na symulatorze dla scenariusza briefu (banner → VIN → toast → duplikat → drugi VIN → wybór/katalog → usunięcie → persistence). Etap 4 nie powinien zakładać, że ten przebieg jest potwierdzony.

## Deviations

- Drawer w `(tabs)/_layout.tsx` zamiast w `HomeFrame` — pełna wysokość nad tabs.
- Brak `DeleteCarDialog.tsx` — inline confirm w `GaragePanel`.
- Wybór auta zamyka drawer i pokazuje toast — decyzja UX po feedbacku, sprzeczna z briefem („wybór nie zamyka”, „toast tylko po dodaniu”).
- Rozwinięcie przez tap w wiersz; „Wybierz” osobnym przyciskiem/ikoną — brief łączył tap treści z `selectCar`.
- `catalogs.ts` zmienia kolejność/zdjęcia produktów per auto — brief wyłączał zmianę generowania katalogu; zrobione, żeby mocki były rozróżnialne; test katalogu zaktualizowany.
- Animacja list↔VIN (Reanimated) poza briefem.

## Notatki dla kolejnego agenta

- Repo: worktree `.worktrees/feat/03-garage` na `feat/03-garage`. Katalog główny ma zostać na stabilnej gałęzi. Remote istnieje.
- Scalenie: PR https://github.com/wiktorkaplan/autofixer-app/pull/4 jest open. Commity nie są jeszcze na `feature/autofixer-mvp`. Etap 4 nie startuje, dopóki tych commitów tam nie ma.
- Skończone pliki drawera: `GarageDrawer.tsx`, `GaragePanel.tsx`, `VinForm.tsx`. Nie przebudowuj `HomeScreen` ani `ProductCard` poza oknem artykułów i powrotem na górę (etap 4).
- `HomeFrame` zostaje prostym `View`; drawer nie wraca do niego bez świadomej decyzji.
- Zadania: otworzyć PR do `feature/autofixer-mvp`, powtórzyć scenariusz UI na iOS Simulator, potem merge przez użytkownika. Po etapie 4 dopiero PR końcowy do gałęzi stabilnej.
