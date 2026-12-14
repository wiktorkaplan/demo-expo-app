# Handoff — etap 4: Artykuły i demo

## Git

- Branch: `feat/04-articles-and-demo`
- Branch bazowy: `feature/autofixer-mvp`
- Commity: `4541239 feat(articles): add WebView sheet, article window and back to top`, `860d03c feat(articles): polish sheet chrome, FAB and article titles`, `737368b docs(handoff): record articles and demo verification`
- PR: https://github.com/wiktorkaplan/autofixer-app/pull/5
- Status PR: open
- SHA merge commita: brak

Baza brancha to `origin/feature/autofixer-mvp` na `1e7f55b` (`Merge pull request #4 from wiktorkaplan/feat/03-garage`).

## Completed

- Krok 1. Okno listy — done. `useArticleWindow` w `HomeContent`, start 10, dopisywanie przy `distanceFromEnd < 400` z latch na `contentSize.height`, stop na 120.
- Krok 2. Sheet — done. `ArticleSheet` na `AppBottomSheet` + WebView, stany ładowania/błąd/retry, `closeArticle`. Dodatkowo (po briefie): X zamykający sheet oraz chip źródła tylko dla URL z Alertem i otwarciem w przeglądarce.
- Krok 3. Powrót na górę — done. FAB 56 px, półprzezroczysty, `bottom/right: 16` względem HomeFrame (nad tab barem). Dodatkowo ponowne tapnięcie zakładki Home scrolluje na górę.
- Krok 4. README — done. Prosty README: wymagania urządzenia i uruchomienie.
- Krok 5. Weryfikacja i handoff — done. Ten plik.
- Krok 6. Commit i PR — done po otwarciu PR.

## Files changed

- `src/features/article/use-article-window.ts` — okno 10→120 artykułów.
- `src/features/article/ArticleSheet.tsx` — WebView, retry, X, źródło zewnętrzne.
- `src/features/article/ArticleList.tsx` — chevron zamiast „Czytaj więcej”.
- `src/features/home/HomeScreen.tsx` — podpięcie okna, FAB, scroll na górę.
- `src/features/home/home-tab-press.ts` — sygnał ponownego tapu Home.
- `src/app/_layout.tsx` — montaż `ArticleSheet`.
- `src/app/(tabs)/_layout.tsx` — listener `tabPress` na Home.
- `src/services/api/catalogs.ts` — tytuły artykułów bez sufiksu auta.
- `src/domain/catalog.test.ts` — asercja tytułów bez nazwy auta.
- `src/services/i18n/pl.json` — copy artykułu (close, źródło, przeglądarka).
- `README.md` — proste uruchomienie.
- `docs/superpowers/handoffs/04-articles-and-demo.md` — ten raport.

## Implementation decisions

- `appendIfNearEnd` przyjmuje też `contentHeight`, żeby latch działał zgodnie z briefem.
- FAB jest własnym `Pressable`, nie `IconButton` (większy, półprzezroczysty).
- Pozycja FAB: `bottom: 16` względem HomeFrame — tab bar jest już poza tym obszarem; doliczanie 56 + safe area pchało przycisk za wysoko.
- Scroll na górę: `useAnimatedRef` + `runOnUI(scrollTo)` z Reanimated.
- Chip „Źródło” tylko dla `source.type === 'url'`. Lokalne HTML bez etykiety źródła.
- Tytuły artykułów bez `— {brand} {model}` (prośba użytkownika po briefie).

## Interfaces and contracts

- `useArticleWindow(catalogId): { articles; appendIfNearEnd(distanceFromEnd, contentHeight) }`
- `ArticleSheet()` — bez propsów; `articleId` / `closeArticle` ze store
- `subscribeHomeTabPress` / `emitHomeTabPress`
- testID: `article-card-{listKey}`, `article-sheet`, `article-retry`, `article-close`, `article-source`, `back-to-top`

## Verification

Uruchomione w worktree `.worktrees/feat/04-articles-and-demo` przed commitem handoffu.

| Check                    | Status |
| ------------------------ | ------ |
| ESLint                   | PASS   |
| Prettier                 | PASS   |
| TypeScript               | PASS   |
| Tests                    | PASS   |
| Expo MCP UI verification | PASS   |

Komendy i kody wyjścia:

- `npm run lint` — kod 0
- `npm run format:check` — kod 0
- `npm run typecheck` — kod 0
- `npm test` — kod 0; 6 suites / 54 tests

iOS Simulator, iPhone 17, Expo Go, Metro z worktree etapu 4:

- Lokalny artykuł (`Jak rozpoznać zużyte klocki`): sheet WebView z lokalnym HTML, bez chipa źródła, `article-close` zamyka sheet.
- `back-to-top`: po zjechaniu w artykuły widoczny w prawym dolnym rogu nad tab barem; tap wraca na górę Home (header + produkty).
- Ponowny tap `tab-home` też wraca na górę (w tej sesji użyty pośrednio przy nawigacji).
- `automation_scroll` lokalnie nie przyjmuje `projectRoot` — gesty scrolla robione HID / koordynatami.
- Sheet zewnętrzny Wikipedii i Alert „Otwórz w przeglądarce” nie były ponownie w pełni odklikane w przebiegu zamykającym (wcześniej w sesji WebView Wikipedii było widoczne). Nie oznaczono tego jako FAIL bramki sheetu lokalnego.

## Known issues

- Lokalne `automation_scroll` przez Expo MCP bez `simulatorSessionId` nie działa z `projectRoot` (to samo ograniczenie co w etapach 2–3).
- Pełny przebieg Alert → przeglądarka dla URL nie ma świeżego PASS w tym zamknięciu.

## Deviations

- Brief: sheet bez krzyżyka. Jest `article-close` (X) — prośba użytkownika.
- Brief: lokalne źródło w copy. Chip źródła tylko dla URL; lokalne bez etykiety.
- Brief: pierwsze tytuły z sufiksem auta. Usunięte — prośba użytkownika.
- Brief FAB: `IconButton` i `bottom: insets.bottom + 56 + 16`. Większy półprzezroczysty FAB i `bottom: 16` względem HomeFrame.
- README uproszczony do uruchomienia i wymagań urządzenia (prośba użytkownika), bez długiego scenariusza demo z briefu.
- Jedyny świadomy odstępstwem od animacji drawera (z etapu 3): brak propa czasu w `react-native-drawer-layout` — bez zmian w tym etapie.

## Notatki dla kolejnego agenta

- Repo: handoff na `feat/04-articles-and-demo` w `.worktrees/feat/04-articles-and-demo`. Katalog główny ma zostać na `master`. Gałąź stabilna: `master`. Remote: `origin`.
- Scalenie: PR etapu do `feature/autofixer-mvp` jest open. SHA merge: brak. Po scaleniu dopiero PR końcowy `feature/autofixer-mvp` → `master`. **PR końcowy do gałęzi stabilnej jeszcze nie powstał.**
- Implementacja według planu etapów 0–4 jest zamknięta na tym branchu.
- Nie przebudowuj domeny ani drawera bez potrzeby. `HomeFrame` zostaje prostym `View`.
- Zostało: akceptacja i merge PR etapu 4, potem PR końcowy do `master` (nie scalać samemu).
