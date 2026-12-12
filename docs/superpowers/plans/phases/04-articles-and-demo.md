# Etap 4 — Artykuły i demo

## Goal

Dowieźć pełną listę 120 artykułów, otworzyć każdy w WebView i dodać powrót na górę. README opisuje scenariusz demo i rzeczy, których produkt świadomie nie ma.

## Context

Przeczytaj:

- Plan główny, sekcje 3, 6 i 12.
- `docs/superpowers/handoffs/03-garage.md`.
- Projekt UI, sekcje 3 (artykuły), 8 (sheet artykułu) i 9 (powrót na górę, zmniejszony ruch).

Ten etap jest obowiązkowy. Nie zatrzymuj go z powodu czasu.

## Git

Obowiązuje sekcja 12 planu głównego. Ten etap jej nie omija.

- Branch: `feat/04-articles-and-demo`
- Branch bazowy: `feature/autofixer-mvp` po scaleniu PR etapu 3
- PR etapu: do `feature/autofixer-mvp`. Nie scalaj go.
- Zanim powstanie branch, sprawdź w git, że commity etapu 3 są na `feature/autofixer-mvp`. Gdy ich nie ma, zatrzymaj się. Nie scalaj PR etapu 3.
- Przed edycją uruchom `git status`. Nie implementuj na `master` ani na branchu etapu 3.
- Worktree etapu: `.worktrees/feat/04-articles-and-demo`, według sekcji 12. Katalog główny zostaw na `master`.
- PR otwórz dopiero, gdy kryteria akceptacji są spełnione. Gdy nie ma remote, nie ma `gh` albo `gh` nie jest zalogowane, wpisz bloker i nie wymyślaj URL.
- PR końcowy z `feature/autofixer-mvp` do gałęzi stabilnej przygotuj dopiero wtedy, gdy użytkownik scali PR tego etapu i commity widać w `git log` na `feature/autofixer-mvp`. Tego PR też nie scalaj. Jeśli ta sesja kończy się wcześniej, napisz w notatkach, że PR końcowy nie powstał.

## Scope

- `useArticleWindow`: na start 10 kart, kolejne dziesiątki przy zbliżeniu do końca, stop na 120, bez komunikatu błędu i bez podrzucania scrolla.
- `ArticleSheet` na `AppBottomSheet` i `react-native-webview`. Artykuł wyłącznie z `findArticleById`.
- Stany: treść, „Wczytywanie”, „Nie udało się wczytać artykułu.”, „Spróbuj ponownie”.
- Przycisk powrotu na górę po zjechaniu w sekcję artykułów.
- `README.md` po polsku.
- `testID` artykułu, retry i powrotu na górę z sekcji 11 planu.
- Handoff `docs/superpowers/handoffs/04-articles-and-demo.md`.

## Out of scope

- Składanie artykułu z własnych bloków Reacta. Treść jest w WebView, także dla HTML.
- Krzyżyk sheeta.
- Zmiana headera, połysku, galerii produktu i drawera.
- Nowe zależności i zmiana reguł koszyka.
- Merge, force push i implementacja na `master`.

## Dependencies

Etap 1: `getArticleFeed`, `findArticleById`, `visibleArticleCount`.

Etap 2: `AppBottomSheet`, `ArticleList` woła `openArticle`, `closeArticle` istnieje w store.

Etap 3: drawer i katalog. Ten etap ich nie rusza.

## Files

Utwórz: `src/features/article/ArticleSheet.tsx`, `src/features/article/use-article-window.ts`, `README.md`.

Modyfikuj: `src/app/_layout.tsx` (dopisz `ArticleSheet` obok `ProductSheet`), `src/features/home/HomeScreen.tsx` i `ArticleList` (okno 120 i przycisk powrotu).

Nie edytuj `GaragePanel`, `VinForm`, `ProductCard`, `HomeFrame`, `src/domain`. `findArticleById` powstaje w etapie 1.

## Interfaces

```ts
export function useArticleWindow(catalogId: string): {
  articles: ArticleListItem[];
  appendIfNearEnd: (distanceFromEnd: number) => void;
};
export function ArticleSheet(): React.JSX.Element | null;
```

`ArticleSheet` nie przyjmuje propsów. Czyta `articleId`, znajduje artykuł przez `findArticleById` i przy zamknięciu woła `closeArticle`.

## Implementation tasks

- [ ] **Krok 1. Okno listy**

`useArticleWindow(catalogId)` wołaj raz, w `HomeContent`. Gdy `catalogId` się zmienia, ustaw `pages` z powrotem na 1 jeszcze w renderze, zanim policzysz slice. `articles` to `getArticleFeed(catalogId).slice(0, visibleArticleCount(pages))`. `appendIfNearEnd(distanceFromEnd)` dokłada co najwyżej jedną stronę, gdy `distanceFromEnd < 400` i widać mniej niż 120 kart. Po tym dopisaniu ignoruje kolejne wywołania, aż `contentSize.height` będzie większe niż wysokość z momentu dopisania. Dzięki temu jeden gest nie wleje całej reszty puli. `HomeContent` woła tę funkcję przez `runOnJS` z handlera scrolla utworzonego w etapie 2. Nie dodawaj drugiego `onScroll` i nie wołaj `scrollTo`. `ArticleList` tylko dostaje `articles`. Po 120. karcie nic nie dokładaj i nie pokazuj komunikatu końca.

- [ ] **Krok 2. Sheet**

Gdy `articleId` jest null albo `findArticleById` zwraca null, nie prezentuj sheeta. Gdy jest, `AppBottomSheet` `visible`. W środku, pod uchwytem, jest tylko `WebView`. `onClose` sheeta to `closeArticle`.

- `source.type === "html"` → `source={{ html: article.source.html }}`.
- `source.type === "url"` → `source={{ uri: article.source.url }}`.

Dla obu rodzajów: `setSupportMultipleWindows={false}` i `originWhitelist={["*"]}`.

`onLoadStart` pokazuje „Wczytywanie” i czyści poprzedni błąd. `onError` zostawia błąd. `onLoadEnd` chowa „Wczytywanie” i nie czyści błędu, bo na części platform leci także po błędzie. Retry podbija lokalny `attempt`, a `key` WebView to `${article.id}-${attempt}`. Zamknięcie sheeta zeruje błąd i attempt.

Użytkownik zostaje w aplikacji: nie otwieraj `Linking` ani przeglądarki. Linki wewnątrz WebView mogą zostać w WebView.

Ładowanie i błąd leżą nad WebView, na tle `surface`, z tekstem `navy`. Przycisk retry to `SecondaryButton` z `pl.article.retry`.

Sheeta nie zamyka krzyżyk. Zamyka go gest i backdrop. Back Androida już woła `closeSheet`. Nie dodawaj drugiego listenera.

- [ ] **Krok 3. Powrót na górę**

W `HomeScreen` sekcja artykułów w `onLayout` zapisuje `y` w shared value albo w stanie przez `runOnJS` z tego samego handlera. Przycisk widać, gdy `contentOffset.y > articlesY` i `articlesY > 0`. Na górze (`y` blisko 0) go chowaj. Ref scrolla służy tylko do `scrollTo`.

Przycisk to `IconButton` z `ArrowUp`, etykieta „Wróć na górę”, po prawej, 16 px od krawędzi, `bottom: insets.bottom + 56 + 16`. Gdy toast ma `message`, przycisku nie pokazuj.

`scrollTo({ y: 0, animated: !reduceMotion })`. Przy zmniejszonym ruchu skok jest natychmiastowy. Dokładanie kart jest w kroku 1 i nie woła `scrollTo`.

- [ ] **Krok 4. README**

`README.md` po polsku, krótko:

- Co to jest: demo sklepu Autofixer bez konta i backendu.
- Uruchomienie: `npm install`, `npx expo start`, iOS albo Android. Web nie jest obsługiwany jako demo.
- VIN przykładowe: `WBA8E9G50GNU12345` i `WVWZZZ3CZWE123456`. Aplikacja nie dekoduje ich do marki. Marka jest losowana z czterech szablonów.
- Scenariusz: banner; dodanie pierwszego VIN i toast z wylosowaną nazwą; drugi, inny VIN dokłada kolejne auto nad poprzednim; wpisanie ponownie pierwszego VIN daje „To auto jest już zapisane” i zostawia drawer; dodanie części z karty i ze sheeta; kategoria na Szukaj; koszyk i minus przy 1; dojście do artykułów, powrót na górę, otwarcie artykułu; ubicie aplikacji i powrót aut oraz koszyka.
- Poza tą wersją: logowanie, backend, wyniki wyszukiwania, kasa, czat, wykres i drugi drawer. Header, 36 produktów, 120 artykułów i trzy zdjęcia w sheecie są w tej wersji.
- Zdjęcia lecą z `picsum.photos`. Bez sieci zostaje szare tło, a reszta UI działa.
- Czysty start: usuń aplikację z symulatora. Osobnego przycisku resetu nie ma.
- Testy: `npm test`.

- [ ] **Krok 5. Weryfikacja i handoff**

Bramka z sekcji 11 planu głównego. Na iOS Simulatorze otwórz artykuł lokalny, zamknij sheet przewinięciem w dół, otwórz zewnętrzny i zrób screenshot ładowania albo błędu z `article-retry`. Przewiń do artykułów, stuknij `back-to-top` i sprawdź, że lista jest na górze.

Na symulatorze, jeśli jest: otwórz artykuł lokalny, zamknij gestem, otwórz zewnętrzny. Jeśli zewnętrzny nie wczyta się bez sieci, sprawdź, że widać błąd i retry, a nie biały sheet. Zapisz w handoffie, którego urządzenia nie było.

`docs/superpowers/handoffs/04-articles-and-demo.md`. Wypełnij pola Git z szablonu wynikiem poleceń.

- [ ] **Krok 6. Commit i PR**

Przejrzyj `git diff --staged`. Commity są małe i w formacie z sekcji 12. Handoff commituj po checkach: `docs(handoff): record articles and demo verification`. Potem PR etapu do `feature/autofixer-mvp`. Nie scalaj. PR końcowy do gałęzi stabilnej zostaw na moment po tym scaleniu. Nie otwieraj go na branchu, który jeszcze nie jest zmergowany.

## Acceptance criteria

- Tap karty artykułu i „Czytaj więcej” otwierają ten sam sheet. Powtórzony materiał otwiera ten sam `id`.
- Lista startuje od 10 kart, dochodzi do 120 i po ostatniej nie pokazuje błędu. Dokładanie nie woła `scrollTo`.
- W sheecie widać WebView, nie ręcznie złożony artykuł. `onLoadEnd` nie kasuje błędu ustawionego przez `onError`.
- Ładowanie i błąd używają zdań z `pl`. Sheeta nie zamyka krzyżyk. `onClose` to `closeArticle`.
- Powrót na górę jest przyciskiem ikony, widać go dopiero po zjechaniu w artykuły i nie ma go na górze listy.
- README nie obiecuje dekodera VIN, wyników wyszukiwania ani kasy. Nie opisuje headera ani długiej listy jako uciętych.
- Drawer i koszyk działają tak jak po etapie 3.
- Praca jest na `feat/04-articles-and-demo`. Przy remote PR do `feature/autofixer-mvp` jest otwarty. Bez remote handoff ma status `czeka na akceptację`. Link nie jest wymyślony.
- Handoff ma branch, branch bazowy, commity, link do PR, status PR i SHA merge albo `brak`.
- PR końcowy do gałęzi stabilnej albo jest otwarty po scaleniu tego etapu, albo notatka mówi wprost, że jeszcze nie powstał. Nie jest scalony przez agenta.

## Verification

Cztery checki z sekcji 11 mają kod 0. Sheet artykułu na iOS Simulatorze jest PASS albo etap nie jest skończony. Handoff ma tabelę statusów.

## Expected outcome

Demo z README da się opowiedzieć od pustej listy aut do artykułu i ponownego uruchomienia. Poza produktem zostają logowanie, backend, wyniki wyszukiwania, kasa, czat, wykres i drugi drawer.

## Handoff

To ostatni etap. W `Notatki dla kolejnego agenta` napisz, że implementacja według planu jest zamknięta, oraz czy PR końcowy do gałęzi stabilnej już istnieje. Jedynym świadomym odstępstwem od animacji drawera jest brak propa czasu w `react-native-drawer-layout`.
