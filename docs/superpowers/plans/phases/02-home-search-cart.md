# Etap 2 — Home, Szukaj i Koszyk

## Goal

Złożyć ofertę ogólną i pętlę koszyka: chowający się header, 36 produktów dokładanych ósemkami, 14 kategorii, pierwsza dziesiątka artykułów, sheet produktu z trzema zdjęciami, filtr i koszyk. Garaż nadal nie ma panelu. Pusta lista aut pokazuje banner.

## Context

Przeczytaj:

- `docs/superpowers/plans/2026-12-12-autofixer-mvp-implementation-plan.md`, sekcje 3–7 i 12, w tym decyzje 6, 10 i 14.
- `docs/superpowers/handoffs/01-foundation.md`.
- Projekt UI, sekcje 3, 4, 6, 8 i 9.

Gdy handoff etapu 1 mówi, że kontrakt nie powstał, dociągnij tylko ten kontrakt. Nie przebudowuj domeny.

## Git

Obowiązuje sekcja 12 planu głównego. Ten etap jej nie omija.

- Branch: `feat/02-home-search-cart`
- Branch bazowy: `feature/autofixer-mvp` po scaleniu PR etapu 1
- PR: do `feature/autofixer-mvp`. Nie scalaj go.
- Zanim powstanie branch, sprawdź w git, że commity etapu 1 są na `feature/autofixer-mvp`. Gdy ich nie ma, zatrzymaj się. Nie scalaj PR etapu 1.
- Przed edycją uruchom `git status`. Nie implementuj na `master` ani na branchu etapu 1.
- Worktree etapu: `.worktrees/feat/02-home-search-cart`, według sekcji 12. Katalog główny zostaw na `master`.
- PR otwórz dopiero, gdy kryteria akceptacji są spełnione. Gdy nie ma remote, nie ma `gh` albo `gh` nie jest zalogowane, wpisz bloker i nie wymyślaj URL. Etap 3 nie startuje.

## Scope

- `HomeScreen` zastępuje ekran-tytuł z etapu 1.
- Header według decyzji 10 planu: oba rzędy jadą z palcem i dopinają się po puszczeniu.
- Poziomy rząd produktów przez `visibleProductCount`. Siatka 14 kategorii, na start 6. Banner asystenta. Pierwsze 10 kart artykułów. Feed 120 i WebView dochodzą w etapie 4. To stan pośredni, nie końcowy zakres.
- `HomeFrame` jako `View`. Etap 3 wymieni ten plik.
- `useDisplayedCatalog` bez opóźnienia: przed hydracją `loading`, po hydracji od razu `ready`.
- `CatalogSkeleton` z połyskiem 1500 ms. Przy zmniejszonym ruchu połysk stoi.
- Sheet produktu przez `AppBottomSheet`, z trzema zdjęciami i kropkami.
- Szukaj i Koszyk jako `children` komponentu `Screen`.
- `ToastHost` zamontowany. Etap 3 woła `showToast`.
- Hook Backa zamyka sheet przez `closeSheet`.
- Haptyka na karcie, w sheecie i w koszyku.
- W layoucie zakładek status bar `light` tylko dla `usePathname() === "/"`.
- `testID` z sekcji 11 planu na elementach tego etapu. Bez osobnego rejestru.

## Out of scope

- Implementacja `GaragePanel`, formularza VIN i okna usunięcia.
- Opóźnienie 300 ms. To etap 3, wewnątrz `useDisplayedCatalog`.
- WebView, dokładanie kolejnych dziesiątek artykułów i przycisk powrotu na górę. To obowiązkowy etap 4.
- Zmiany Asystenta, Profilu, domeny, mocków i listy zależności.
- Merge, force push i implementacja na `master`.

## Dependencies

Etap 1: store’y, `pl`, tokeny, `getCatalog`, `findProductById`, `findCategoryName`, `formatPrice`, funkcje koszyka, `triggerHaptic`, `useReduceMotion`, trasy zakładek, `BottomSheetModalProvider`.

## Files

Utwórz:

- `src/components/ui/PrimaryButton.tsx`
- `src/components/ui/SecondaryButton.tsx`
- `src/components/ui/IconButton.tsx`
- `src/components/ui/QuantityStepper.tsx`
- `src/components/ui/ToastHost.tsx`
- `src/components/overlay/AppBottomSheet.tsx`
- `src/components/catalog/CatalogSkeleton.tsx`
- `src/features/home/HomeFrame.tsx`
- `src/features/home/HomeHeader.tsx`
- `src/features/home/use-displayed-catalog.ts`
- `src/features/product/ProductCard.tsx`
- `src/features/product/ProductSheet.tsx`
- `src/features/category/CategoryGrid.tsx`
- `src/features/article/ArticleList.tsx`
- `src/features/home/use-collapsing-header.ts`
- `src/navigation/use-android-overlay-back.ts`

Zastąp treść: `src/features/home/HomeScreen.tsx`, `src/features/search/SearchScreen.tsx`, `src/features/cart/CartScreen.tsx`.

Modyfikuj `src/app/_layout.tsx`: wewnątrz `BottomSheetModalProvider`, za `Stack`, dodaj `ToastHost`, `ProductSheet` i komponent, który woła hook Backa. Nie usuwaj `GestureHandlerRootView` ani providera sheeta.

Modyfikuj `src/app/(tabs)/_layout.tsx`: `StatusBar` z `expo-status-bar` ma `style={pathname === "/" ? "light" : "dark"}`. Ekrany nie dokładają własnego paska.

## Interfaces

Konsumujesz store’y i domenę z etapu 1.

Produkujesz:

```ts
export function useDisplayedCatalog(): DisplayedCatalog;

export function HomeFrame(props: {
  children: React.ReactNode;
}): React.JSX.Element;

export function ProductCard(props: {
  product: Product;
  quantity: number | null;
  onOpen: () => void;
  onAdd: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
}): React.JSX.Element;
```

`quantity === null` oznacza „poza koszykiem”. `HomeFrame` na tym etapie to `View` z `flex: 1` i tłem `canvas`. `ArticleList` przyjmuje `articles` i `onOpen(articleId)`. `onOpen` woła `openArticle`. Sheeta artykułu jeszcze nie ma.

`AppBottomSheet` ma propsy z planu głównego. `ProductSheet` nie przyjmuje propsów: czyta `productId` ze `SheetStore` i znajduje produkt przez `findProductById`.

## Implementation tasks

- [ ] **Krok 1. Kontrolki**

Złóż przyciski według wymiarów z sekcji 6 planu. Tekst bierz z `pl`. Hex spoza `colors` nie wchodzi do komponentów.

`QuantityStepper` nie woła haptyki. Robi to karta, sheet produktu i wiersz koszyka, zanim zmienią store. Mapowanie: `add`, `increase`, `decrease` → `light`; `remove` → `medium`; `none` → nic. Przycisk dodania na karcie i w sheecie ma `accessibilityLabel` `pl.cart.add` i nie jest `PrimaryButton`.

- [ ] **Krok 2. Bottom sheet i toast**

`AppBottomSheet` używa `BottomSheetModal`, `snapPoints={["92%"]}`, `enablePanDownToClose`, `enableDynamicSizing={false}`. Backdrop zamyka. Krzyżyka nie ma. Górny promień 20, tło `surface`.

`animationConfigs`: duration 200. Gdy `useReduceMotion()` zwraca true, duration 0. Po instalacji sprawdź w typach `BottomSheetModal`, czy ten prop przyjmuje obiekt `WithTimingConfig`. Jeśli nazywa się tak w zainstalowanej wersji 5.2.14, użyj go. Nie dokładaj drugiej biblioteki sheeta.

Trzymaj ref `presented`. `visible === true` woła `present()` i ustawia ref. `visible === false` woła `dismiss()` tylko, gdy ref jest true, i potem go gasi. `onDismiss` woła przekazane `onClose`. `ProductSheet` podaje `closeProduct`, nie `closeSheet`. Dzięki temu `openArticle` nie kasuje świeżo ustawionego `articleId`.

`ProductSheet` pokazuje `imageUrls` w poziomym `ScrollView` stronicowanym. Kropki pod kadrem oznaczają aktywny indeks. Tytuł to `` `${name} ${articleNumber} ${manufacturer}`.toUpperCase() ``. Lista: numer artykułu, EAN, producent, `specs`, numer wewnętrzny, stan. `features` na liście nie ma. Cena i kontrolka koszyka są poza scrollem, przyklejone na dole.

`ToastHost` czyta `ToastStore`. Gdy `message` jest `null`, nie renderuje nic. W przeciwnym razie stoi 16 px nad paskiem: `bottom: insets.bottom + 56 + 16`, margines poziomy 16, tło `navy`, promień 14, biały tekst, pomarańczowa kropka 8 px. Znika po 3000 ms i woła `hideToast`. Sprząta timer. Przy zmniejszonym ruchu wchodzi bez przesunięcia. `accessibilityLiveRegion="polite"` na Androidzie. Wariant `error` i `warning` różni się tylko kolorem kropki (`error` albo `orange`). Na tym etapie nikt nie woła tych tonów. Nie wymyślaj dla nich sytuacji.

- [ ] **Krok 3. Katalog na Home**

`useDisplayedCatalog`: dopóki `hasHydrated` jest false, zwracaj `{ status: "loading" }`. Potem `{ status: "ready", catalog: getCatalog(resolveCatalogId(selection, cars)) }`. Bez `setTimeout`.

`CatalogSkeleton`: jeden rząd w kształcie karty produktu (szerokość 168, wysokość około 220, promień 16), cztery kafle kategorii i trzy wiersze artykułu. Kolor bloków `disabledBg`, tło kart `surface`. Połysk to przesuwany blok w pętli `motion.shimmerMs`. Gdy `useReduceMotion()` jest true, pętla nie startuje.

`HomeScreen`:

```tsx
<HomeFrame>
  <HomeHeader />
  {catalog.status === 'loading' ? (
    <CatalogSkeleton />
  ) : (
    <HomeContent catalog={catalog.catalog} />
  )}
</HomeFrame>
```

`HomeContent` jest w `Animated.ScrollView` z `react-native-reanimated`. `paddingTop` równa się wysokości headera zmierzonej w `onLayout` i nie zmienia się przy chowaniu. Kolejność sekcji jest stała. Poziomy padding treści 16. Odstęp między sekcjami 24.

`useCollapsingHeader` realizuje decyzję 10 planu głównego i zwraca styl oraz worklety `onScroll` i `onEndDrag`. `useAnimatedScrollHandler` jest w `HomeScreen` i tylko on idzie do `Animated.ScrollView`. `HomeHeader` dostaje `translateY` i stoi absolutnie nad listą. Oba rzędy chowają się razem. `CatalogSkeleton` dostaje ten sam `paddingTop` co lista, żeby nie wjeżdżał pod header.

Header, tło `navy`, `paddingTop: insets.top`:

Gdy `hasHydrated` jest false, header ma logo i pole szukania, bez bannera i bez chipa. Po hydracji:

- Gdy `cars.length === 0`, pod górną krawędzią jest banner na całą szerokość wewnętrzną: tło `bannerOnNavy`, ramka 1 px `textOnNavySoft`, ikona `Car` po lewej, `ChevronRight` dosunięty do prawej, tytuł i podtytuł z `pl`. Cały banner to przycisk i woła `openDrawer`. Małego przycisku wyboru nie ma.
- Gdy `cars.length > 0`, po prawej od logo jest przycisk wysokości około 36, promień `headerChip`, ramka 1 px `textOnNavySoft`, tło przezroczyste. Wybór `all`: tekst `pl.home.allCars`, 12 / `'500'` / `textOnNavy`. Wybór auta: marka i model tą samą linią, pod spodem rocznik 11 / `'400'` / `textOnNavySoft`. Przycisk woła `openDrawer`.
- Pod tym polem na pełną szerokość: wysokość 44, promień 12, tło `searchField`, obrys `searchBorder`, placeholder i kolor z tokenów, wpisywany tekst biały. `accessibilityLabel` równy placeholderowi.

Lokalny stan pola Home zaczyna się od `""`. `onChangeText` woła `typeOnHome(value)`, ustawia lokalny stan z powrotem na `""` i robi `router.navigate("/search")`.

Rząd produktów: poziomy `FlatList` o stałej wysokości, `nestedScrollEnabled`, na start `visibleProductCount(1)` kart, `onEndReached` podnosi liczbę stron aż do 36. Karta ma szerokość 168 i odstęp 12. `ProductCard` pokazuje `imageUrls[0]` przez `expo-image` na tle `imageBackdrop`, nazwę, producenta, dokładnie dwie cechy, `formatPrice`, a potem albo pełnej szerokości przycisk z ikoną `ShoppingCart`, albo stepper. Tap przycisku i stepera nie otwiera sheeta. Tap reszty woła `openProduct`. Szerokość przycisku koszyka równa się szerokości treści karty. Wysokość kontrolki 48 w obu stanach.

Ilość bierz z `useCartStore`: brak klucza → `null`.

Kategorie: dwie kolumny, na start 6. Przycisk pod siatką na całą szerokość to `SecondaryButton` „Pokaż więcej” / „Pokaż mniej”. Stan rozwinięcia jest lokalny i wraca do 6, gdy zmieni się `catalog.id`. Cały kafelek jest przyciskiem: `selectCategory(id)` i `router.navigate("/search")`. Nie ustawia frazy.

Banner asystenta: obraz na pełną szerokość, tytuł, zdanie i przycisk „Zapytaj asystenta” z copy. Cały banner, łącznie z przyciskiem, robi `router.navigate("/assistant")`. Odstęp 24 od przycisku kategorii. Zdjęcie: `https://picsum.photos/seed/autofixer-assistant/960/540`.

`ArticleList` dostaje `articles` i `onOpen(articleId: string)`. Nie woła feedu ani hooka. Klucz elementu to `listKey`. Karta ma zdjęcie, tytuł, zajawkę i „Czytaj więcej”. Cała karta i ten napis wołają `onOpen` z `article.id`. W etapie 2 `HomeContent` przekazuje `getArticleFeed(catalog.id).slice(0, 10)`. Etap 4 woła `useArticleWindow` raz, w `HomeContent`, i podaje jego `articles` do tej samej listy.

- [ ] **Krok 4. Szukaj i Koszyk**

Szukaj i Koszyk używają `<Screen title={...}>`. Nie składaj drugiego nagłówka. Pole Szukaj jest kontrolowane przez `query`. `onChangeText` woła `typeOnSearch`. Przy fokusie ekranu, jeśli `shouldFocusQuery`, sfocusuj pole i wołaj `consumeFocus`.

Gdy `findCategoryName(categoryId)` zwraca nazwę, pokaż etykietę „Wybrane filtry” i chip. Krzyżyk ma `accessibilityLabel` `pl.search.removeFilter` i woła `clearCategory`. Gdy nazwa jest null, chipa nie ma. Nie wołaj wtedy `clearCategory` z efektu.

Pod spodem zawsze jest `pl.search.empty`. Listy części nie ma.

Koszyk: w `children` albo pusty stan wyśrodkowany z dwoma zdaniami z `pl`, albo wiersze. Wiersz: `imageUrls[0]`, nazwa, producent, cena, stepper. Produkt bierz z `findProductById`. Brak produktu: nie renderuj wiersza. Kolejność wierszy: kolejność kluczy w `lines`. Haptyka jak na karcie. Sumy i przycisku zamówienia nie ma.

- [ ] **Krok 5. Back**

`use-android-overlay-back.ts` na Androidzie rejestruje jeden listener. Gdy `productId` albo `articleId` jest ustawione, woła `closeSheet` i zwraca `true`. W przeciwnym razie `false`. Odmontowanie zdejmuje listener. Podłącz hook raz, w root layoutcie.

- [ ] **Krok 6. Weryfikacja**

Bramka z sekcji 11 planu głównego. Testów domeny nie osłabiaj. Nie dodawaj zależności. Na iOS Simulatorze zrób screenshot Home, Szukaj i Koszyka. Stuknij `product-add-{id}`, otwórz `product-sheet`, zamknij go przewinięciem w dół i sprawdź chip kategorii. Header przewiń w dół i w górę, ze screenshotem obu stanów.

Przejdź kod ścieżki: pusta lista aut → banner; dodanie do koszyka przez akcję store (możesz na chwilę wywołać ją z poziomu istniejącego przycisku karty); znaczek; minus przy 1. Nie musisz mieć drawera, żeby dodać produkt do koszyka z karty oferty ogólnej.

- [ ] **Krok 7. Handoff**

`docs/superpowers/handoffs/02-home-search-cart.md`. Wypełnij pola Git z szablonu wynikiem poleceń.

- [ ] **Krok 8. Commit i PR**

Przejrzyj `git diff --staged`. Commity są małe i w formacie z sekcji 12. Handoff commituj po checkach: `docs(handoff): record home search and cart verification`. Potem PR do `feature/autofixer-mvp`. Nie scalaj.

## Acceptance criteria

- Home ma pięć stref w ustalonej kolejności. Header chowa oba rzędy w dół i oddaje je w górę. Padding listy przy tym geście stoi w miejscu.
- Przy `cars.length === 0` widać banner, nie ma chipa wyboru. Rocznik na chipie ma 11 px.
- Na starcie widać 8 produktów. Dojście do końca rzędu dokłada następną ósemkę, aż do 36.
- Karta poza koszykiem ma przycisk na pełną szerokość z etykietą `pl.cart.add`. W koszyku ma stepper 48 px. Drugie dodanie nie zwiększa ilości. Ta sama haptyka jest na karcie, w sheecie i w koszyku.
- Sheet produktu nie ma krzyżyka, ma trzy zdjęcia z kropkami, EAN na liście i przyklejoną cenę. `onDismiss` woła `closeProduct`.
- Połysk szkieletu trwa około 1,5 s i nie startuje przy zmniejszonym ruchu.
- Kategorie: 6 z 14, potem „Pokaż mniej”. Tap ustawia jeden filtr i nie wypełnia frazy.
- Szukaj i Koszyk są dziećmi `Screen`. Szukaj zawsze pokazuje zdanie o braku wyników.
- Pusty koszyk ma oba zdania. Znaczek to liczba produktów i znika przy 0.
- `ToastHost`, `ProductSheet` i jeden hook Backa są w root layoutcie.
- Tap artykułu nie otwiera WebView. Ustawia tylko `articleId`. Lista ma 10 kart. Etap 4 jest obowiązkowy i doprowadza ją do 120.
- `HomeFrame` nie importuje `react-native-drawer-layout`.
- Asystent i Profil zostały ekranami z samym tytułem.
- Status bar Home jest jasny, pozostałych zakładek ciemny, z jednego komponentu w layoucie zakładek.
- Praca jest na `feat/02-home-search-cart`. Przy remote PR do `feature/autofixer-mvp` jest otwarty. Bez remote handoff ma status `czeka na akceptację`. Link nie jest wymyślony.
- Handoff ma branch, branch bazowy, commity, link do PR, status PR i SHA merge albo `brak`.

## Verification

Cztery checki z sekcji 11 mają kod 0. Expo MCP na iOS Simulatorze jest PASS albo zadanie nie jest skończone. W handoffie jest tabela statusów i opis screenshotów.

## Expected outcome

Da się dodać część z oferty ogólnej, zobaczyć ją w sheecie i w koszyku, wejść w kategorię i zobaczyć chip. Banner woła `openDrawer`, ale panelu jeszcze nie widać. Artykuł nie otwiera treści.

## Handoff

Etap 3 czyta ten handoff i sekcję 12 planu. Startuje dopiero, gdy commity tego etapu są na `feature/autofixer-mvp`. Wymienia `HomeFrame` i dokłada opóźnienie w `useDisplayedCatalog`. Nie zmienia `ProductCard` ani kolejności sekcji. Etap 4 jest obowiązkowy: montuje `ArticleSheet`, podmienia okno artykułów na 120 i dokłada powrót na górę.
