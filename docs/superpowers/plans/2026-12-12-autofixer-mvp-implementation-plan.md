# Autofixer Mobile MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Przed kodem etapu użyj superpowers:using-git-worktrees według sekcji 12. Nie scalaj PR-a. Kolejny etap startuje dopiero po scaleniu poprzedniego.

**Goal:** Złożyć demo sklepu Autofixer w pełnym zakresie zaakceptowanego projektu: Home w kontekście samochodu, jeden drawer VIN, koszyk z ilością, Szukaj bez wyników, artykuły w WebView oraz puste Asystent i Profil.

**Architecture:** Istniejący szablon Expo Router zostaje. Cienkie trasy w `src/app` renderują ekrany z `src/features`. Reguły VIN, garażu, koszyka, wyszukiwania i katalogu są czystymi funkcjami w `src/domain` i mają testy Jesta. Współdzielony stan jest w Zustand. Drawer i bottom sheet pochodzą z bibliotek, które już pasują do zainstalowanego Reanimated i Gesture Handlera.

**Tech Stack:** Expo SDK 58, React Native 0.88, React 19.3, TypeScript strict, Expo Router, Zustand 5, Reanimated 4.7, Gesture Handler 3.3, expo-image, `@gorhom/bottom-sheet` 5.2.14, `react-native-drawer-layout` 4.2.14, lucide-react-native, react-native-svg, expo-haptics, react-native-webview, AsyncStorage, jest-expo.

## Global Constraints

- Cztery etapy są obowiązkowe. Razem dają pełny zakres zaakceptowanego projektu UI i briefu. Limit dwóch godzin z briefu rekrutacyjnego nie ucina tego zakresu i nie jest powodem, żeby pominąć etap.
- Projekt UI (`docs/superpowers/specs/2026-12-12-autofixer-ui-ux-design.md`) wygrywa z briefem produktowym w wyglądzie, układzie, nawigacji i interakcji. Różnice są w sekcji 14 projektu UI.
- Nie zmieniaj obu dokumentów specyfikacji.
- Git prowadzi sekcja 12. Agent etapu commituje na swoim branchu po zielonej bramce. Nie scala etapu sam. Bez remote nie otwiera PR. Integracja do `feature/autofixer-mvp` następuje dopiero po akceptacji użytkownika. Przed pracą sprawdź gałąź stabilną i remote ponownie. Gałąź stabilna to `master`.
- Teksty interfejsu są po polsku i pochodzą wyłącznie z `src/copy/pl.ts`.
- Motyw jasny na iOS i Androidzie, także gdy telefon jest w trybie ciemnym. Waga 650 ze skali pisma jest w React Native zapisana jako `'600'`. Nie ładuj własnego fontu.
- Jeden drawer, z prawej, `drawerType="front"` na obu platformach. Nie ma drugiego drawera, wykresu ani próbki z losowym tekstem i obrazem.
- Pięć zakładek, w tej kolejności: Home, Szukaj, Koszyk, Asystent, Profil. Etykieta pierwszej zakładki to `Home`.
- Kolejność sekcji Home: header, Najczęściej kupowane, Kategorie, banner asystenta, Artykuły.
- VIN: 17 znaków, litery i cyfry, bez I, O i Q, wielkie litery w trakcie pisania, bez sumy kontrolnej i bez dekodera. Duplikat jest błędem pola „To auto jest już zapisane”. Nie ma akcji „Przełącz” i nie ma toastu przełączenia.
- Ilość istnieje. Plus zwiększa, minus zmniejsza, minus przy 1 usuwa. Znaczek koszyka liczy różne produkty. Trzy sztuki jednego produktu to nadal 1.
- Toast sukcesu tylko po udanym dodaniu auta. Komponent ma warianty błędu i ostrzeżenia, ale ta wersja ich nie wywołuje.
- Na urządzeniu zostają lista aut, aktywny wybór i koszyk. Fraza, filtr i niedokończony VIN nie zostają.
- Nie dodawaj zależności po etapie 1. `src/domain` i `src/mocks` nie importują Reacta, React Native ani store’ów.
- Po każdym ukończonym zadaniu, które zmienia kod, przejdź bramkę jakości z sekcji 11. Czerwony test w trakcie TDD nie jest zakończeniem zadania. Zakończone zadanie ma cztery zielone checki.
- Zadanie, które zmienia interfejs, dodatkowo przechodzi weryfikację na iOS Simulatorze przez lokalne możliwości Expo MCP. Bez tego przebiegu zadanie UI nie jest skończone.

---

## 1. Stan repozytorium

Projekt jest szablonem Expo, nie pustym katalogiem. Nie inicjalizuj go ponownie.

- Expo `~58.1.3`, `expo-router` `~58.1.0`, React `19.3.0`, React Native `0.88.2`, TypeScript `~6.0.3` ze `strict`.
- Już są: `expo-image`, `react-native-gesture-handler` `~3.3.0`, `react-native-reanimated` `4.7.1`, `react-native-worklets`, `react-native-safe-area-context`, `react-native-screens`.
- `react-native-drawer-layout` `4.2.14` jest zależnością przechodnią. Etap 1 dodaje ją jako zależność bezpośrednią w tej samej wersji.
- Brakuje: Zustand, `@gorhom/bottom-sheet`, lucide, `react-native-svg`, `expo-haptics`, `react-native-webview`, AsyncStorage, Jesta.
- Trasy: `src/app/_layout.tsx` (goły `Stack`) i `src/app/index.tsx` (placeholder). Alias `@/*` → `./src/*`, `@/assets/*` → `./assets/*`.
- Logo: `assets/logo-light.svg`. Zdjęć katalogowych nie ma. `assets/images` to ikony szablonu Expo. Nie używaj ich jako logo ani zdjęć produktów.
- `app.json`: `userInterfaceStyle` jest `automatic`. Splash zostaje `#208AEF`. Tego błękitu nie ma w interfejsie.
- Są już: `eslint.config.js` (`eslint-config-expo` i Prettier), `.prettierrc` (`singleQuote`, `trailingComma: all`), skrypty `lint`, `format`, `typecheck`. `expo-mcp` jest w `devDependencies`, a `start:mcp` ustawia `EXPO_UNSTABLE_MCP_SERVER=1`. Tego nie instaluj drugi raz i nie zmieniaj tych skryptów.
- Nie ma skryptu `test` ani `format:check`. Etap 0 dodaje tylko `format:check`. Etap 1 dodaje Jesta i `test`.
- W tej sesji Cursor serwer Expo MCP (`plugin-expo-expo`, `https://mcp.expo.dev/mcp`) jest podłączony. Nie dodawaj drugiego serwera MCP.
- Git nie jest częścią szablonu Expo. Zweryfikowany stan i zasady są w sekcji 12. Nie uzupełniaj ich z pamięci.

## 2. Drawer rekrutacyjny

Pierwotne zadanie wymagało drawera z losowym tekstem, obrazem i wykresem. Oba zaakceptowane dokumenty usuwają tę próbkę i drugi drawer. Obowiązek drawera spełnia CarSelect: panel z prawej, gest zamknięcia, krzyżyk, `react-native-drawer-layout` i własny wygląd. Nie dodawaj wykresu, drugiego panelu ani próbki „lorem + obraz”.

`drawerType` ustaw na `front` na iOS i Androidzie. Domyślne `slide` na iOS odsuwa cały ekran i rozjeżdża się z Androidem. Szerokość panelu to szerokość okna minus 24 px, żeby został wąski pas Home. `swipeEdgeWidth` to 24, żeby gest otwarcia nie zabierał poziomego scrolla produktów. Biblioteka nie ma propa na czas animacji. Zostaw jej dojazd. Nie forkujej jej. Przy zmniejszonym ruchu drawer też zostaje przy animacji biblioteki. To ograniczenie biblioteki, nie ucięcie zakresu.

## 3. Docelowy projekt a ta implementacja

Pełny projekt UI zostaje dokumentem docelowym. Poniższa tabela jest zakresem kodu po akceptacji tego planu. Agent implementacyjny nie wraca do uciętych punktów, nawet gdy zostanie mu czas.

| Obszar              | Zakres tej implementacji                                                                                                                                                                                                           |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header Home         | Oba rzędy jadą z palcem, chowają się w dół i wracają w górę. Ruch poniżej 8 px ich nie rusza. Po puszczeniu dopinają się w około 200 ms. Na górze listy header jest cały. Padding listy się nie zmienia, więc lista nie podskakuje |
| Produkty            | 36 kart na kontekst. Na start 8, kolejne ósemki dochodzą przy poziomym scrollu                                                                                                                                                     |
| Kategorie           | 14. Na start 6, reszta po „Pokaż więcej”                                                                                                                                                                                           |
| Artykuły            | 120 kart na kontekst, z 8 materiałów powtórzonych tak, że ten sam tytuł nie stoi obok siebie. Na start 10, kolejne dziesiątki przy pionowym scrollu. Po 120. karcie koniec, bez komunikatu błędu                                   |
| Zdjęcia produktu    | Jedno na karcie (`imageUrls[0]`). W sheecie trzy, w jednym kadrze, z kropkami                                                                                                                                                      |
| Placeholdery        | Kształt karty produktu, kategorii i artykułu. Połysk 1500 ms. Przy zmianie kontekstu 300 ms, poprzedni katalog znika od razu                                                                                                       |
| Zmniejszony ruch    | Header, sheet, toast i powrót na górę bez długiego zjazdu (czas 0). Połysk stoi. Drawer zostaje przy animacji biblioteki                                                                                                           |
| Powrót na górę      | Przycisk ikony po prawej, dopiero po zjechaniu w artykuły                                                                                                                                                                          |
| WebView             | Każdy artykuł. Sześć materiałów to lokalny HTML, dwa to Wikipedii: hamulec i olej silnikowy. Ładowanie, błąd, „Spróbuj ponownie”                                                                                                   |
| Motyw, font, splash | `userInterfaceStyle: "light"`. Pismo systemowe, waga 650 zapisana jako `'600'`. Splashu nie ruszamy                                                                                                                                |
| Teksty              | Jeden moduł `src/copy/pl.ts`. Biblioteki tłumaczeń nie ma                                                                                                                                                                          |
| Próbka rekrutacyjna | Poza kodem. Jeden drawer to CarSelect                                                                                                                                                                                              |

Liczby 36, 14, 120 i 8 są zamknięte. Mieszczą się w widełkach specyfikacji i nie wolno ich zmieniać między etapami.

### MUST HAVE

Wszystkie cztery etapy.

- Pięć zakładek, tokeny, polskie copy, jasny motyw.
- Home w stałej kolejności, z chowającym się headerem, 36 produktami, 14 kategoriami, bannerem asystenta i 120 artykułami.
- Karta produktu, rząd ilości, sheet z trzema zdjęciami, haptyka koszyka.
- Szukaj: fraza, jeden chip kategorii, zdanie o braku wyników.
- Koszyk: lista, ilość, pusty stan, znaczek równy liczbie produktów.
- Drawer VIN: dodanie, duplikat, wybór, usunięcie z potwierdzeniem, toast dodania, przeładowanie katalogu ze szkieletem, zapis na urządzeniu.
- Sheet artykułu, powrót na górę, testy czystej logiki, README.

### SHOULD HAVE

Brak osobnej puli. Rzeczy ważne dla demonstracji są w MUST HAVE.

### COULD HAVE

Nie rób tego w tym MVP.

- Własny czas animacji drawera. Biblioteka go nie wystawia.
- Osobny reset danych w aplikacji.
- Testy komponentów w React Native Testing Library.

### OUT OF SCOPE

Logowanie, konto, backend, prawdziwy VIN, wyniki wyszukiwania, podpowiedzi, suma, kasa, czat asystenta, wykres, drugi drawer, RSS, ciemny motyw, osobna ścieżka mechanika, zapis frazy i filtra, historia usuniętych aut, podgląd marki przed zatwierdzeniem VIN, web jako cel demo.

## 4. Decyzje techniczne

Te decyzje są zamknięte. Agent ich nie otwiera.

1. **Stan.** Sześć store’ów Zustand. Trwałego Contextu do logiki nie ma. `GarageStore` i `CartStore` używają `persist` oraz AsyncStorage. Reszta żyje w pamięci.
2. **Kierunek importów.** `domain` i `mocks` nie znają UI ani store’ów. `state` może importować `domain`, `mocks` i drugi store tylko tak: `garage-store` wolno mu wołać `useSearchStore.getState().clear()`. `search-store` nie importuje garażu.
3. **Katalog.** Pięć katalogów: `general`, `bmw-3`, `vw-golf`, `toyota-corolla`, `audi-a4`. Każdy ma 36 produktów, 14 wspólnych kategorii i feed 120 artykułów zbudowany z 8 seedów. Id produktu: `{catalogId}-p-{n}`. Id seeda artykułu: `{catalogId}-article-{n}`. Id pozycji na liście: `{catalogId}-feed-{index}`. Kategorie mają wspólne id. Zdjęcia to `https://picsum.photos/seed/autofixer-{seed}/640/480`. Bez sieci widać `imageBackdrop`.
4. **Losowanie auta.** Szablon wybiera `Math.floor(random() * templates.length)`. Ten sam VIN po usunięciu może dostać inne auto, bo `random` nie jest nasionem VIN. Testy podają własny `random` i `createId`.
5. **Opóźnienie katalogu.** `useDisplayedCatalog` zależy od `hasHydrated` i od stringa `resolveCatalogId(...)`. Po hydracji i po zmianie tego stringa przez 300 ms zwraca `{ status: 'loading' }`, potem katalog. Usunięcie nieaktywnego auta nie zmienia stringa, więc nie zdejmuje list. Poprzedni katalog w trakcie czekania nie zostaje na ekranie. Cleanup timeoutu zostawia tylko ostatni wybór.
6. **Sheet.** Jeden wrapper `AppBottomSheet` na `BottomSheetModal`: jeden snap `92%`, `enablePanDownToClose`, `enableDynamicSizing={false}`, zamknięcie gestem i tapnięciem w przyciemnienie, bez krzyżyka, górne rogi 20. `animationConfigs` to 200 ms, a przy `useReduceMotion()` 0 ms. Gdy typ zainstalowanego `@gorhom/bottom-sheet@5.2.14` nie ma `animationConfigs`, zostaw animację biblioteki i zapisz to w handoffie. Nie dodawaj drugiej biblioteki. `dismiss()` wolno wołać tylko wtedy, gdy `present()` już poszło. `onDismiss` sheeta produktu woła `closeProduct`. Sheeta artykułu woła `closeArticle`. Nie wołają `closeSheet`.
7. **Back na Androidzie.** Jeden hook, w tej kolejności: potwierdzenie usunięcia, otwarty sheet (`closeSheet`), widok VIN (wraca do listy i kasuje wpis, drawer zostaje), drawer. `false` oddaje nawigację systemowi. Back z innej zakładki nie przełącza na Home. iOS nie dostaje systemowego Backa.
8. **Haptyka.** `expo-haptics`: `Light` przy dodaniu, plusie, minusie powyżej 1 i udanym dodaniu auta. `Medium` przy zdjęciu z koszyka. Brak haptyki przy scrollu, zmianie zakładki, otwarciu karty, otwarciu drawera i rozwinięciu auta. `triggerHaptic` łapie każde odrzucenie `impactAsync` i na tym kończy. Reszty aplikacji nie owija w `try/catch`.
9. **Logo.** `AutofixerLogo` renderuje `SvgXml` z niezmienioną treścią `assets/logo-light.svg`. Wysokość 28, szerokość 135, `accessibilityLabel` „Autofixer”. Nie czekaj na symulator, żeby sprawdzić `expo-image`. Zdjęcia produktów, kategorii, banneru i okładek idą przez `expo-image`. Ścieżek logo nie rysuj od nowa.
10. **Header.** `useAnimatedScrollHandler` żyje w `HomeScreen.tsx` i jest jedynym handlerem pionowego scrolla. `useCollapsingHeader` zwraca styl `translateY` oraz worklety `onScroll(offsetY)` i `onEndDrag(offsetY)`, które ten handler woła. Etap 4 dopisuje w tym samym handlerze `runOnJS` dla artykułów i przycisku powrotu. Nie dodaje drugiego `onScroll`. Hooka `use-collapsing-header.ts` etap 4 nie edytuje. Header jest `position: 'absolute'`. `paddingTop` listy i szkieletu równa się zmierzonej wysokości headera i nie zmienia się w trakcie gestu. Oba rzędy, razem z bannerem pustej listy, jadą jako jedna bryła. Przyrost mniejszy niż 8 px zostaje w buforze i nie rusza headera. Gdy bufor dojdzie do 8 px, całość idzie w `translateY` i bufor wraca do zera. Na `contentOffset.y <= 0` header jest całkowicie widoczny. Po puszczeniu palca, jeśli schowany jest mniej niż w połowie, wraca do 0, inaczej chowa się na całą wysokość. Czas dopięcia to `motion.snapMs`, a przy zmniejszonym ruchu 0.
11. **Babel.** Utwórz `babel.config.js` wyłącznie z `babel-preset-expo`. Nie dopisuj pluginu Reanimated ręcznie. Preset dokłada go sam, gdy Reanimated jest zainstalowany.
12. **Nieużywane paczki szablonu.** `@expo/ui`, `expo-glass-effect`, `expo-symbols` zostają w `package.json` i nie wchodzą do UI.
13. **Web.** Nie jest celem. Nie poprawiaj wyglądu weba i nie ustawiaj go jako bramki.
14. **Status bar.** Jeden `StatusBar` w `src/app/(tabs)/_layout.tsx`. Etap 1 ustawia `dark`. Etap 2 ustawia `light`, gdy `usePathname()` zwraca `"/"`, i `dark` na pozostałych zakładkach. Osobnych `StatusBar` w ekranach nie ma.

## 5. Mapa plików

```
babel.config.js
app.json                                          userInterfaceStyle: light
package.json                                      zależności etapu 1 i skrypt test
README.md                                         etap 4
src/app/_layout.tsx                               providerzy, toast, sheety, back
src/app/(tabs)/_layout.tsx
src/app/(tabs)/index.tsx
src/app/(tabs)/search.tsx
src/app/(tabs)/cart.tsx
src/app/(tabs)/assistant.tsx
src/app/(tabs)/profile.tsx
src/theme/tokens.ts
src/copy/pl.ts
src/domain/types.ts
src/domain/vin.ts
src/domain/garage.ts
src/domain/cart.ts
src/domain/search.ts
src/domain/price.ts
src/domain/catalog.ts
src/domain/*.test.ts
src/mocks/vehicles.ts
src/mocks/catalogs.ts
src/state/garage-store.ts
src/state/cart-store.ts
src/state/search-store.ts
src/state/toast-store.ts
src/state/sheet-store.ts
src/state/garage-ui-store.ts
src/ui/haptics.ts
src/ui/use-reduce-motion.ts
src/navigation/use-android-overlay-back.ts
src/components/brand/AutofixerLogo.tsx
src/components/ui/Screen.tsx
src/components/ui/PrimaryButton.tsx
src/components/ui/SecondaryButton.tsx
src/components/ui/IconButton.tsx
src/components/ui/QuantityStepper.tsx
src/components/ui/ToastHost.tsx
src/components/overlay/AppBottomSheet.tsx
src/components/catalog/CatalogSkeleton.tsx
src/features/home/HomeScreen.tsx
src/features/home/HomeFrame.tsx
src/features/home/HomeHeader.tsx
src/features/home/use-displayed-catalog.ts
src/features/home/use-collapsing-header.ts
src/features/search/SearchScreen.tsx
src/features/cart/CartScreen.tsx
src/features/assistant/AssistantScreen.tsx
src/features/profile/ProfileScreen.tsx
src/features/product/ProductCard.tsx
src/features/product/ProductSheet.tsx
src/features/category/CategoryGrid.tsx
src/features/article/ArticleList.tsx
src/features/article/ArticleSheet.tsx
src/features/article/use-article-window.ts
src/features/garage/GaragePanel.tsx
src/features/garage/VinForm.tsx
src/features/garage/DeleteCarDialog.tsx
```

`src/app/index.tsx` znika w etapie 1. Zostawienie go obok `(tabs)/index.tsx` zasłoni zakładki.

### Własność plików

| Plik                                                                                                    | Kto tworzy                              | Kto wolno mu później zmienić                                               |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------- |
| `HomeScreen`, `SearchScreen`, `CartScreen`, `AssistantScreen`, `ProfileScreen` i cienkie trasy `(tabs)` | etap 1                                  | etap 2 zastępuje Home, Szukaj i Koszyk; Asystenta i Profilu nikt           |
| `(tabs)/_layout.tsx`                                                                                    | etap 1, status bar `dark`               | etap 2 przełącza `light` na ścieżce `"/"`                                  |
| `HomeFrame.tsx`                                                                                         | etap 2, zwykły `View`                   | etap 3 zamienia go na `Drawer` i montuje `DeleteCarDialog` jako rodzeństwo |
| `use-displayed-catalog.ts`                                                                              | etap 2, bez opóźnienia                  | etap 3 dokłada 300 ms                                                      |
| `use-collapsing-header.ts`                                                                              | etap 2                                  | nikt                                                                       |
| `use-android-overlay-back.ts`                                                                           | etap 2, zamyka sheet przez `closeSheet` | etap 3 wstawia pełną kolejność                                             |
| `src/app/_layout.tsx`                                                                                   | etap 1                                  | etap 2 dokłada toast, sheet produktu i hook; etap 4 dokłada sheet artykułu |
| `HomeScreen.tsx`                                                                                        | etap 1 jako tytuł, etap 2 zastępuje     | etap 4 dokłada przycisk powrotu i podpina `useArticleWindow`               |
| `use-article-window.ts`, `ArticleSheet.tsx`                                                             | etap 4                                  | nikt                                                                       |
| `GaragePanel.tsx`, `VinForm.tsx`, `DeleteCarDialog.tsx`                                                 | etap 3                                  | nikt                                                                       |

## 6. Kontrakty

Sygnatury poniżej są wiążące dla wszystkich etapów. Brief fazy powtarza te, które ta faza tworzy albo woła.

### Typy (`src/domain/types.ts`)

```ts
export type Selection = { type: 'all' } | { type: 'car'; carId: string };

export type VehicleTemplate = {
  brand: string;
  model: string;
  year: number;
  catalogId: string;
  engineType: string;
  fuel: string;
  displacement: string;
  power: string;
};

export type Car = VehicleTemplate & { id: string; vin: string };

export type Product = {
  id: string;
  name: string;
  manufacturer: string;
  price: number;
  articleNumber: string;
  ean: string;
  imageUrls: [string, string, string];
  features: [string, string];
  specs: { label: string; value: string }[];
  condition: string;
  internalNumber: string;
};

export type Category = { id: string; name: string; imageUrl: string };

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  source: { type: 'html'; html: string } | { type: 'url'; url: string };
};

export type ArticleListItem = Article & { listKey: string };

export type Catalog = {
  id: string;
  products: Product[];
  categories: Category[];
  articles: Article[];
};

export type CartLines = Record<string, number>;

export type VinInputState =
  | { status: 'empty' }
  | { status: 'incomplete' }
  | { status: 'invalid' }
  | { status: 'duplicate' }
  | { status: 'valid' };

export type SearchState = {
  query: string;
  categoryId: string | null;
  shouldFocusQuery: boolean;
};

export type DisplayedCatalog =
  { status: 'loading' } | { status: 'ready'; catalog: Catalog };
```

`features` ma dokładnie dwa elementy. `price` jest kwotą brutto w PLN. `CartLines` trzyma tylko ilości `>= 1`.

### VIN (`src/domain/vin.ts`)

```ts
export function normalizeVinInput(value: string): string;
export function getVinInputState(
  value: string,
  existingVins: readonly string[],
): VinInputState;
```

`normalizeVinInput` robi `toUpperCase()` i ucina do 17 znaków. Nie usuwa niedozwolonych znaków. `getVinInputState`: pusty → `empty`; znak spoza `A–H`, `J–N`, `P`, `R–Z`, `0–9` → `invalid` także przy długości poniżej 17; poprawny skrót → `incomplete`; 17 poprawnych znaków obecnych na liście → `duplicate`; 17 poprawnych nowych → `valid`. Przycisk „Dodaj” jest włączony wyłącznie przy `valid`.

### Garaż (`src/domain/garage.ts`)

```ts
export function sameSelection(a: Selection, b: Selection): boolean;
export function carDisplayName(
  car: Pick<Car, 'brand' | 'model' | 'year'>,
): string;
export function sanitizeGarage(cars: Car[], selection: Selection): Selection;
export function addCarToGarage(
  cars: readonly Car[],
  vin: string,
  templates: readonly VehicleTemplate[],
  random: () => number,
  createId: () => string,
):
  | { ok: true; cars: Car[]; car: Car }
  | { ok: false; reason: 'invalid' | 'duplicate' };
export function removeCarFromGarage(
  cars: readonly Car[],
  selection: Selection,
  carId: string,
): { cars: Car[]; selection: Selection; contextChanged: boolean };
```

- `carDisplayName` zwraca `BMW Seria 3 (2020)`.
- Nowe auto wchodzi na indeks 0. Wybór staje się tym autem.
- `invalid` i `duplicate` nie zmieniają listy.
- Usunięcie aktywnego auta ustawia `{ type: "all" }` i `contextChanged: true`.
- Usunięcie innego auta zostawia wybór i `contextChanged: false`.
- Brak identyfikatora nic nie zmienia.
- `sanitizeGarage`: `{ type: "all" }` zostaje `{ type: "all" }`. `{ type: "car", carId }` zostaje, gdy to auto jest na liście. Gdy `carId` nie istnieje, wraca `{ type: "all" }`.

Szablony, w tej kolejności:

| brand      | model   | year | catalogId      | engineType | fuel    | displacement | power  |
| ---------- | ------- | ---- | -------------- | ---------- | ------- | ------------ | ------ |
| BMW        | Seria 3 | 2020 | bmw-3          | R4         | Benzyna | 2.0          | 135 kW |
| Volkswagen | Golf    | 2018 | vw-golf        | R4         | Benzyna | 1.5          | 110 kW |
| Toyota     | Corolla | 2019 | toyota-corolla | R4         | Hybryda | 1.8          | 90 kW  |
| Audi       | A4      | 2021 | audi-a4        | R4         | Diesel  | 2.0          | 140 kW |

### Koszyk (`src/domain/cart.ts`)

```ts
export type CartHaptic = 'add' | 'increase' | 'decrease' | 'remove' | 'none';

export function addProduct(lines: CartLines, productId: string): CartLines;
export function increment(lines: CartLines, productId: string): CartLines;
export function decrement(lines: CartLines, productId: string): CartLines;
export function badgeCount(lines: CartLines): number;
export function hapticForIncrement(
  lines: CartLines,
  productId: string,
): CartHaptic;
export function hapticForDecrement(
  lines: CartLines,
  productId: string,
): CartHaptic;
export function sanitizeCart(value: unknown): CartLines;
```

`addProduct` ustawia 1 tylko gdy klucza nie ma. Drugie wywołanie zwraca ten sam stan. `increment` na braku klucza zachowuje się jak `addProduct`. `decrement` przy 1 kasuje klucz. `badgeCount` to `Object.keys(lines).length`. `hapticForIncrement`: brak klucza zwraca `add`, istniejący klucz zwraca `increase`. `hapticForDecrement`: ilość powyżej 1 zwraca `decrease`, ilość 1 zwraca `remove`, brak klucza zwraca `none`. `sanitizeCart` zostawia wyłącznie własności, których wartość jest całkowitą liczbą `>= 1`.

### Szukaj (`src/domain/search.ts`)

```ts
export type SearchAction =
  | { type: 'type-on-home'; value: string }
  | { type: 'type-on-search'; value: string }
  | { type: 'select-category'; categoryId: string }
  | { type: 'clear-category' }
  | { type: 'consume-focus' }
  | { type: 'clear-all' };

export const emptySearch: SearchState = {
  query: '',
  categoryId: null,
  shouldFocusQuery: false,
};

export function reduceSearch(
  state: SearchState,
  action: SearchAction,
): SearchState;
```

`type-on-home` zastępuje `query` wartością pola, ustawia `shouldFocusQuery` na `true` i nie rusza `categoryId`. Nie dokleja frazy do starej. `type-on-search` zastępuje `query`, ustawia `shouldFocusQuery` na `false` i nie rusza `categoryId`. `select-category` wymienia `categoryId` i nie rusza frazy ani `shouldFocusQuery`. `clear-category` kasuje tylko filtr. `consume-focus` ustawia tylko `shouldFocusQuery` na `false`. `clear-all` wraca do `emptySearch`.

### Cena i katalog

```ts
export function formatPrice(amount: number): string;
export function resolveCatalogId(
  selection: Selection,
  cars: readonly Car[],
): string;
export function getCatalog(catalogId: string): Catalog;
export function getArticleFeed(catalogId: string): ArticleListItem[];
export function findProductById(productId: string): Product | null;
export function findArticleById(articleId: string): Article | null;
export function findCategoryName(categoryId: string): string | null;
export function visibleProductCount(loadedPages: number): number;
export function visibleArticleCount(loadedPages: number): number;
```

`formatPrice(265.47)` → `265,47 zł`. `formatPrice(1234.5)` → `1 234,50 zł`. Spacja jest zwykła, nie twarda. `resolveCatalogId` dla `all`, nieznanego auta albo braku `catalogId` zwraca `general`. `getCatalog` dla nieznanego identyfikatora też zwraca katalog `general`. `visibleProductCount(1)` to 8, `visibleProductCount(5)` to 36. `visibleArticleCount(1)` to 10, `visibleArticleCount(12)` to 120. Strona produktów ma 8, strona artykułów 10.

`getArticleFeed` zwraca 120 pozycji. Indeks `i` bierze seed `(i * 3) % seeds.length`. Przy 8 seedach o różnych tytułach sąsiednie tytuły są różne. `listKey` to `{catalogId}-feed-{i}`. `id` zostaje id seeda, więc powtórzenie otwiera ten sam artykuł. `findArticleById` szuka seeda, nie pozycji feedu.

Generowanie katalogu:

- Dwanaście baz, po trzy warianty, razem 36. Wariant 0 zostawia nazwę. Wariant 1 dokleja ` (przód)`. Wariant 2 dokleja ` (tył)` i w wartościach speców zamienia `przednia` na `tylna` oraz `przód` na `tył`.
- Bazy, ceny i specy, w tej kolejności: Klocki hamulcowe 189.9 (Wysokość 72 mm, Długość 155 mm, Strona zabudowy oś przednia, Grubość 20 mm); Tarcze hamulcowe 246.5 (Średnica 288 mm, Grubość 25 mm, Otwory 5); Filtr oleju 42.99 (Wysokość 86 mm, Średnica 76 mm, Gwint M20); Filtr kabinowy 67 (Długość 240 mm, Szerokość 210 mm, Wysokość 20 mm); Olej silnikowy 5W-30 159 (Lepkość 5W-30, Pojemność 5 l, Specyfikacja ACEA C3); Amortyzator 312.5 (Oś przednia, Rodzaj gazowy, Długość 520 mm); Świeca zapłonowa 28.9 (Gwint M14, Odstęp 0,9 mm, Moment 25 Nm); Akumulator 429 (Pojemność 70 Ah, Prąd rozruchowy 680 A, Napięcie 12 V); Pasek wielorowkowy 86.4 (Długość 1195 mm, Żebra 6); Pompa wody 274 (Średnica 70 mm, Łopatki 8); Wycieraczki przód 54.99 (Długość 600 mm, Mocowanie hak); Żarówka H7 39.5 (Typ H7, Moc 55 W, Napięcie 12 V).
- Cena: `base + catalogIndex * 3 + variantIndex * 15`. Producent: `manufacturers[(productIndex + catalogIndex) % 6]` z listy Bosch, TRW, Mann, Febi, NGK, Valeo.
- Id: `{catalogId}-p-{n}` od 1 do 36. Numer artykułu: `AF-{catalogIndex}-{n}`. EAN: 13 cyfr z deterministycznym uzupełnieniem. `features`: dokładnie dwa krótkie polskie parametry, inne niż etykiety speców. `condition`: `Nowy`. `internalNumber`: `INT-{id}`. `imageUrls`: trzy adresy picsum o seedach `{id}-1`, `{id}-2`, `{id}-3`.
- Kategorie, wspólne id: `brakes` Hamulce, `filters` Filtry, `fluids` Oleje i płyny, `suspension` Zawieszenie, `engine` Silnik, `electric` Elektryka, `climate` Klimatyzacja, `exhaust` Wydech, `body` Nadwozie, `lighting` Oświetlenie, `wipers` Wycieraczki, `accessories` Akcesoria, `transmission` Skrzynia biegów, `steering` Układ kierowniczy. Obrazek używa seeda `{catalogId}-{categoryId}`.
- Seedy artykułów, id `{catalogId}-article-1` … `8`. Tytuły bazowe: Jak rozpoznać zużyte klocki; Kiedy wymieniać olej; Co psuje się w zawieszeniu; Akumulator zimą; Filtr kabinowy a zaparowane szyby; Tarcze po kilku sezonach; Hamulec na Wikipedii; Olej silnikowy na Wikipedii. W katalogu auta pierwsze cztery tytuły dostają sufiks ` — {brand} {model}`. Zajawka to jedno polskie zdanie z tytułem. Seedy 1–6 mają `html` z pełnym dokumentem (`meta charset`, nagłówek równy tytułowi, zajawka, zdanie „W tej wersji demonstracyjnej treść jest lokalna.”, jeden `img`). Seedy 7 i 8 mają URL `https://pl.wikipedia.org/wiki/Hamulec` i `https://pl.wikipedia.org/wiki/Olej_silnikowy`. Te zdania żyją w `src/mocks/catalogs.ts`, nie w `pl.ts`.

`Catalog.articles` trzyma 8 seedów. Feed 120 powstaje w `getArticleFeed`, nie jako pole katalogu.

### Store’y

`GarageStore`, klucz AsyncStorage `autofixer-garage`, `partialize` zostawia `cars` i `selection`. Po hydracji woła `sanitizeGarage`, potem `hasHydrated: true`. Gdy zapisu nie ma, hydracja też kończy się `hasHydrated: true`.

```ts
type GarageStore = {
  cars: Car[];
  selection: Selection;
  hasHydrated: boolean;
  addCar: (vin: string) => ReturnType<typeof addCarToGarage>;
  selectCar: (carId: string) => void;
  selectAll: () => void;
  removeCar: (carId: string) => void;
};
```

Udane `addCar`, `selectCar` i `selectAll` czyszczą szukanie, gdy wybór naprawdę się zmienia. `selectCar` tego samego identyfikatora nic nie czyści. `removeCar` czyści szukanie tylko przy `contextChanged`. Żadna z tych akcji nie zamyka drawera i nie pokazuje toastu.

`CartStore`, klucz `autofixer-cart`, trzyma `lines`. Po odczycie przechodzi przez `sanitizeCart`. Akcje: `add(productId)`, `increment(productId)`, `decrement(productId)`. Wołają funkcje z `src/domain/cart.ts`. Haptykę odpala UI, nie store.

`SearchStore`, hook `useSearchStore`. Metody: `typeOnHome(value)`, `typeOnSearch(value)`, `selectCategory(categoryId)`, `clearCategory()`, `consumeFocus()`, `clear()`. Każda woła `reduceSearch` z akcją o odpowiadającym `type`. `clear` wykonuje `clear-all`. Nazwy metod są camelCase. Typy akcji reducera zostają kebab-case.

Hooki pozostałych store’ów: `useGarageStore`, `useCartStore`, `useToastStore`, `useSheetStore`, `useGarageUiStore`.

`ToastStore`: `{ message: string | null; tone: "success" | "error" | "warning"; showToast: (message: string, tone?: "success") => void; hideToast: () => void }`. `showToast` bez tonu ustawia `success`. Ta wersja nie woła `error` ani `warning`.

`SheetStore`: `{ productId: string | null; articleId: string | null; openProduct: (id: string) => void; openArticle: (id: string) => void; closeProduct: () => void; closeArticle: () => void; closeSheet: () => void }`. `openProduct` ustawia `productId` i czyści `articleId`. `openArticle` robi odwrotnie. `closeProduct` czyści tylko `productId`. `closeArticle` czyści tylko `articleId`. `closeSheet` czyści oba i jest używane przez Back.

`GarageUiStore`, bez persist:

```ts
type GarageUiStore = {
  drawerOpen: boolean;
  view: 'list' | 'vin';
  expandedCarId: string | null;
  deleteCandidateId: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  showVinForm: () => void;
  showList: () => void;
  toggleExpanded: (carId: string) => void;
  askDelete: (carId: string) => void;
  cancelDelete: () => void;
  clearExpanded: (carId: string) => void;
};
```

`closeDrawer` ustawia `drawerOpen: false`, `view: "list"`, `expandedCarId: null`, `deleteCandidateId: null`. `showList` zostawia drawer otwarty i czyści tylko `view`. `toggleExpanded` trzyma rozwinięte jedno auto. Drugie tapnięcie tego samego identyfikatora zwija. `openDrawer` nie zmienia `view`. `clearExpanded(carId)` ustawia `expandedCarId` na `null` tylko wtedy, gdy jest równe `carId`.

### Copy i tokeny

`src/copy/pl.ts` eksportuje dokładnie ten obiekt. Etapy czytają pola. Polskich literałów w komponentach nie dopisują.

```ts
export const pl = {
  tabs: {
    home: 'Home',
    search: 'Szukaj',
    cart: 'Koszyk',
    assistant: 'Asystent',
    profile: 'Profil',
  },
  home: {
    searchPlaceholder: 'Szukaj części',
    popular: 'Najczęściej kupowane',
    categories: 'Kategorie',
    showMore: 'Pokaż więcej',
    showLess: 'Pokaż mniej',
    readMore: 'Czytaj więcej',
    emptyGarageTitle: 'Ustaw swój samochód',
    emptyGarageSubtitle: 'Zobacz części dopasowane do niego',
    allCars: 'Wszystkie samochody',
    assistantBannerTitle: 'Dobierz część bez zgadywania',
    assistantBannerBody:
      'Asystent wskaże produkt pasujący do Twojego auta. Szybciej niż przekopywanie katalogu.',
    assistantBannerAction: 'Zapytaj asystenta',
    backToTop: 'Wróć na górę',
  },
  search: {
    title: 'Szukaj',
    placeholder: 'Szukaj części',
    filters: 'Wybrane filtry',
    removeFilter: 'Usuń filtr',
    empty: 'W tej wersji nie ma wyników ani podpowiedzi.',
  },
  cart: {
    title: 'Koszyk',
    emptyTitle: 'Koszyk jest pusty.',
    emptyBody: 'W tej wersji nie złożysz zamówienia.',
    add: 'Dodaj do koszyka',
    increase: 'Zwiększ liczbę',
    decrease: 'Zmniejsz liczbę',
  },
  garage: {
    title: 'Twoje samochody',
    close: 'Zamknij',
    allCars: 'Wszystkie samochody',
    allCarsHint: 'Nie personalizuj wyników dla mojego auta',
    addCar: 'Dodaj samochód',
    addCarHint: 'Pokażemy pasujące części',
    vinHint: '17 znaków, litery i cyfry, bez I, O i Q.',
    vinInvalid: 'Tylko litery i cyfry, bez I, O i Q.',
    vinDuplicate: 'To auto jest już zapisane.',
    add: 'Dodaj',
    back: 'Wróć',
    choose: 'Wybierz',
    delete: 'Usuń samochód',
    expand: 'Pokaż szczegóły',
    collapse: 'Ukryj szczegóły',
    deleteTitle: 'Usunąć samochód?',
    cancel: 'Anuluj',
    confirmDelete: 'Usuń',
    addedToast: (displayName: string) =>
      `Dodano ${displayName} i ustawiono jako aktywne.`,
    vinLine: (vin: string) => `VIN: ${vin}`,
    engineType: 'Rodzaj silnika',
    fuel: 'Paliwo',
    displacement: 'Pojemność',
    power: 'Moc',
  },
  article: {
    loading: 'Wczytywanie',
    error: 'Nie udało się wczytać artykułu.',
    retry: 'Spróbuj ponownie',
  },
  product: {
    articleNumber: 'Numer artykułu',
    ean: 'EAN',
    manufacturer: 'Producent',
    internalNumber: 'Numer wewnętrzny',
    condition: 'Stan',
  },
} as const;
```

`carDisplayName` zostaje w domenie. Toast woła `pl.garage.addedToast(carDisplayName(car))`.

`src/theme/tokens.ts`:

```ts
export const colors = {
  navy: '#1B2431',
  textSecondary: '#5B6069',
  textOnNavy: '#C5CAD1',
  textOnNavySoft: '#A2A5AB',
  canvas: '#F6F4F1',
  surface: '#FFFFFF',
  tint: '#FFF4EB',
  orange: '#F16813',
  orangePress: '#D45C11',
  searchField: '#2A3646',
  searchBorder: '#8E949C',
  border: '#8F8B87',
  borderLight: '#D6D1CB',
  line: '#E4DFD8',
  error: '#B42318',
  errorBg: '#FDECEA',
  disabledBg: '#E7E2DC',
  disabledText: '#8F8B87',
  bannerOnNavy: '#243044',
  scrim: 'rgba(27, 36, 49, 0.45)',
  onOrangeMuted: 'rgba(255, 255, 255, 0.82)',
  imageBackdrop: '#F3F1EE',
} as const;

export const space = {
  x4: 4,
  x8: 8,
  x12: 12,
  x16: 16,
  x24: 24,
  x32: 32,
} as const;
export const radius = {
  headerChip: 10,
  control: 12,
  card: 16,
  sheet: 20,
  carRow: 14,
  toast: 14,
} as const;
export const motion = {
  snapMs: 200,
  headerDeadZonePx: 8,
  catalogDelayMs: 300,
  shimmerMs: 1500,
  toastMs: 3000,
} as const;
```

`scrim` nie ma hexu w specyfikacji. Ta jedna wartość jest wiążąca. `type` ma role z sekcji 10 projektu UI. Waga 650 jest `'600'`, 700 jest `'700'`. Nie ustawiaj `fontFamily`.

Mały przycisk auta w headerze: wysokość około 36, promień `headerChip`, ramka 1 px `textOnNavySoft`, tło przezroczyste. Linia marki 12 / `'500'` / `textOnNavy`. Rocznik 11 / `'400'` / `textOnNavySoft`. Banner pustej listy: tło `bannerOnNavy`, ramka 1 px `textOnNavySoft`.

### UI współdzielone

```ts
type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};
type SecondaryButtonProps = { label: string; onPress: () => void };
type IconButtonProps = {
  icon: React.ReactNode;
  accessibilityLabel: string;
  onPress: () => void;
};
type QuantityStepperProps = {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
};
type AppBottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
};
```

`PrimaryButton`: wysokość 48, promień 12, tło `orange`, tekst biały 16/700. Wyłączony: tło `disabledBg`, tekst `disabledText`, `onPress` nie idzie. Wciśnięcie sprawnego przycisku używa `orangePress`.

`SecondaryButton`: wysokość 48, białe tło, ramka 1,5 `borderLight`, tekst `navy`.

`IconButton`: 48×48, promień 12, ramka 1,5 `borderLight`, ikona 18 w kolorze `navy`.

`QuantityStepper`: wysokość 48. Minus 48×48, tło `tint`. Liczba na środku, `navy`. Plus 48×48, tło `orange`, znak biały. `accessibilityLabel` z copy.

`AppBottomSheet`: props wyżej. Backdrop `pressBehavior="close"`. Uchwyt w kolorze `borderLight`.

`Screen`: `{ title: string; children?: React.ReactNode }`. Tło `canvas`, `paddingTop: insets.top + 16`, poziomy padding 16, tytuł `screenTitle` w `navy`. Asystent i Profil nie podają dzieci. Szukaj i Koszyk renderują resztę jako `children`. Drugiego nagłówka nie składaj.

`triggerHaptic(kind: "light" | "medium"): void`.

`useReduceMotion(): boolean`. Startuje od `false`, potem czyta `AccessibilityInfo` i nasłuchuje zmiany.

`useDisplayedCatalog(): DisplayedCatalog`.

## 7. Zachowanie, które łatwo zaimplementować odwrotnie

- Pusta lista aut: w headerze jest banner, nie ma małego przycisku. Banner wraca po usunięciu ostatniego auta.
- Gdy lista nie jest pusta, małego przycisku używa i konkretne auto, i „Wszystkie samochody”. Linia marki ma 12 px i wagę 500. Rocznik ma 11 px w `textOnNavySoft`. Na wierszu drawera nazwa i rocznik są w jednej linii.
- Tap w wiersz auta albo w „Wszystkie samochody” zmienia wybór i nie zamyka drawera. Rozwinięcie jest osobnym przyciskiem i nie zmienia wyboru. Otwarte jest jedno auto. Aktywne rozwinięcie nie ma przycisku „Wybierz”.
- „Wszystkie samochody” nie ma VIN-u, kosza ani rozwinięcia.
- Udane dodanie zamyka drawer i pokazuje toast. Duplikat zostawia drawer. Usunięcie po potwierdzeniu zostawia drawer i nie pokazuje toastu. Po usunięciu UI woła `clearExpanded(carId)`, potem `cancelDelete`.
- Zmiana kontekstu czyści frazę i filtr od razu.
- Pisanie w headerze Home woła `typeOnHome` i `router.navigate("/search")`, a lokalne pole Home wraca do pustego stringa w tym samym handlerze. Po powrocie na Home pole jest puste. Ręczne wejście w zakładkę Szukaj nie ustawia `shouldFocusQuery`.
- Tap kategorii woła `selectCategory` i przechodzi na Szukaj. Nie wpisuje nazwy kategorii do frazy.
- Tap ikony koszyka albo stepera nie otwiera sheeta. Tap reszty karty otwiera sheet produktu. Przycisk koszyka na karcie nie jest `PrimaryButton`. Ma `accessibilityLabel` `pl.cart.add`, białą ikonę i brak tekstu.
- Na karcie poza koszykiem jest pełnej szerokości przycisk z białą ikoną. W koszyku w tym slocie stoi stepper. To samo w sheecie i na wierszu koszyka. Haptyka jest na karcie, w sheecie i w koszyku, z tej samej mapy.
- Sheet produktu: tytuł `` `${name} ${articleNumber} ${manufacturer}`.toUpperCase() ``. Pod spodem lista: numer artykułu, EAN, producent, `specs` po kolei, numer wewnętrzny, stan. `features` zostają tylko na karcie. Cena i kontrolka koszyka są przyklejone na dole. Zdjęcia przewija się w jednym kadrze, kropki pokazują indeks.
- Zdanie `pl.search.empty` jest na Szukaj zawsze. Chip widać tylko, gdy `findCategoryName` zwraca nazwę. Nie kasuj filtra efektem, gdy nazwy nie ma.
- Aktywna zakładka `navy`, nieaktywna `textSecondary`. Wysokość paska 56 plus bezpieczny dół. Znaczek koszyka znika przy zerze. Tło znaczka `orange`.
- Status bar jest jeden, w layoucie zakładek. Na Home jest `light`, na pozostałych `dark`.

## 8. Etapy

| Etap                    | Brief                                                   | Wynik, który da się zobaczyć                                                           |
| ----------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 0. Infrastruktura       | `docs/superpowers/plans/phases/00-infrastructure.md`    | Bramka jakości działa. iOS Simulator i lokalne Expo MCP robią screenshot oraz DevTools |
| 1. Fundament            | `docs/superpowers/plans/phases/01-foundation.md`        | Aplikacja wstaje na pięciu zakładkach. Testy domeny przechodzą. Store’y istnieją       |
| 2. Home, Szukaj, Koszyk | `docs/superpowers/plans/phases/02-home-search-cart.md`  | Oferta ogólna, karty, sheet produktu, filtr, koszyk, toast host                        |
| 3. Garaż                | `docs/superpowers/plans/phases/03-garage.md`            | Drawer VIN, zapis, zmiana katalogu, placeholdery                                       |
| 4. Artykuły i demo      | `docs/superpowers/plans/phases/04-articles-and-demo.md` | WebView, powrót na górę, README                                                        |

### Branch etapu

| Etap | Branch                      | Od czego startuje                                                              | Dokąd idzie PR                                                                      |
| ---- | --------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| 0    | `chore/00-infrastructure`   | `feature/autofixer-mvp`, utworzony z gałęzi stabilnej, jeśli go jeszcze nie ma | `feature/autofixer-mvp`                                                             |
| 1    | `feat/01-foundation`        | `feature/autofixer-mvp` po scaleniu PR etapu 0                                 | `feature/autofixer-mvp`                                                             |
| 2    | `feat/02-home-search-cart`  | `feature/autofixer-mvp` po scaleniu PR etapu 1                                 | `feature/autofixer-mvp`                                                             |
| 3    | `feat/03-garage`            | `feature/autofixer-mvp` po scaleniu PR etapu 2                                 | `feature/autofixer-mvp`                                                             |
| 4    | `feat/04-articles-and-demo` | `feature/autofixer-mvp` po scaleniu PR etapu 3                                 | `feature/autofixer-mvp`. PR końcowy do gałęzi stabilnej dopiero po scaleniu tego PR |

Nazwy są po angielsku, w kebab-case, z numerem etapu. Szczegóły, blokery i worktree: sekcja 12. Kolejny etap nie startuje, dopóki commity poprzedniego nie są na `feature/autofixer-mvp`.

Handoff poprzedniej fazy leży w `docs/superpowers/handoffs/`. Szablon: `docs/superpowers/handoffs/HANDOFF-TEMPLATE.md`. Brief fazy jest zakresem. Handoff mówi, co naprawdę powstało, łącznie ze stanem Gita. Gdy poprzednik zostawił odchylenie, napraw je tylko wtedy, gdy blokuje kontrakt twojej fazy. Nie porządkuj reszty.

Kolejny agent czyta: ten plan, w tym sekcję 12, brief swojej fazy, handoff poprzednika, obie specyfikacje w punktach wskazanych w briefie. Nie czyta makiet z `.superpowers/`.

## 9. Pokrycie specyfikacji

| Wymaganie                                   | Gdzie jest w kodzie | Poza tą implementacją        |
| ------------------------------------------- | ------------------- | ---------------------------- |
| Pięć zakładek, puste Asystent i Profil      | Etap 1              | —                            |
| Kolejność Home i tokeny                     | Etap 2              | —                            |
| Chowanie headera                            | Etap 2              | —                            |
| Koszyk, ilość, znaczek                      | Etap 2              | Suma i kasa, celowo          |
| Sheet produktu, gest, trzy zdjęcia          | Etap 2              | —                            |
| Szukaj bez listy części                     | Etap 2              | Wyniki i podpowiedzi, celowo |
| Drawer, VIN, duplikat, usunięcie            | Etap 3              | Próbka z wykresem, celowo    |
| Zapis aut i koszyka, szkielety z połyskiem  | Etap 3              | Zapis frazy, celowo          |
| Artykuł w WebView, pula 120, powrót na górę | Etap 4              | —                            |
| Haptyka koszyka i dodania auta              | Etapy 2 i 3         | —                            |
| Back Androida                               | Etapy 2 i 3         | —                            |
| Testy logiki, README                        | Etapy 1 i 4         | Testy komponentów            |

## 10. Weryfikacja całości

Po etapie 4 bramka jakości jest zielona, a scenariusz z README został przejrzany na iOS Simulatorze przez Expo MCP: pusta lista, VIN, toast, drugi inny VIN, duplikat tego samego VIN, koszyk, kategoria, artykuł w WebView, powrót na górę, ponowne uruchomienie z zachowanym autem i koszykiem. Web nie jest bramką. Header chowa oba rzędy. Lista artykułów kończy się na 120. karcie bez komunikatu błędu. W handoffie etapu 4 jest informacja, czy `animationConfigs` było w typach biblioteki i czy drawer został przy swojej animacji.

## 11. Bramka jakości i Expo MCP

Komendy są już w `package.json`, poza `format:check` i `test`. Używaj ich. Nie dodawaj drugiego lintera, drugiego formattera ani konfiguracji MCP obok oficjalnego serwera Expo.

| Check      | Komenda                |
| ---------- | ---------------------- |
| ESLint     | `npm run lint`         |
| Prettier   | `npm run format:check` |
| TypeScript | `npm run typecheck`    |
| Tests      | `npm test`             |

Kolejność po każdym ukończonym zadaniu: lint, Prettier, typecheck, testy, a dla UI jeszcze Expo MCP. Gdy którykolwiek check zwróci kod inny niż 0, zatrzymaj się. Nie zaczynaj następnego zadania. Napraw przyczynę i powtórz cały zestaw. Nie oznaczaj PASS bez uruchomionej komendy i jej kodu wyjścia. Nie wyłączaj reguł ESLint, nie dodawaj `@ts-ignore` i nie usuwaj testu po to, żeby check przeszedł.

Commit jest dozwolony dopiero wtedy, gdy ta bramka jest zielona dla plików w tym commicie. Czerwony przebieg TDD zostaje w drzewie roboczym i nie wchodzi do historii. PR etapu powstaje dopiero, gdy kryteria akceptacji etapu są spełnione. Zasady commita, pusha i PR: sekcja 12.

`npm run format` zapisuje pliki. Bramka używa `format:check` i sama nic nie przepisuje. Konfiguracja Prettiera zostaje: pojedyncze cudzysłowy, przecinek końcowy, `endOfLine: auto`.

### Expo MCP

SDK 58 spełnia próg lokalnych możliwości (SDK 54+). Nie podnoś SDK.

Lokalne narzędzia (`automation_take_screenshot`, `automation_tap`, `automation_find_view`, `automation_type`, `automation_scroll`, `open_devtools`, `collect_app_logs`) pojawiają się na już podłączonym serwerze Expo, gdy działa `npm run start:mcp`. Cel lokalny to `projectRoot` równy katalogowi repozytorium. Nie podawaj `simulatorSessionId`: to jest sesja chmurowa, a ta aplikacja ma być sprawdzana na lokalnym iOS Simulatorze.

Po starcie albo zatrzymaniu serwera odśwież połączenie MCP. Gdy narzędzia lokalne nie wracają, zgłoś blokadę. Nie opisuj screenshotu, którego nie ma.

Dla interakcji dawaj stabilne `testID`. Jeden identyfikator na jedną rolę, bez losowych sufiksów:

| testID                                                                                      | Element        |
| ------------------------------------------------------------------------------------------- | -------------- |
| `tab-home`, `tab-search`, `tab-cart`, `tab-assistant`, `tab-profile`                        | zakładki       |
| `home-empty-garage-banner`, `home-car-select`, `home-search-input`                          | header Home    |
| `product-card-{id}`, `product-add-{id}`, `product-increment-{id}`, `product-decrement-{id}` | karta          |
| `product-sheet`, `product-sheet-gallery`                                                    | sheet produktu |
| `category-card-{id}`, `categories-toggle`                                                   | kategorie      |
| `assistant-banner`                                                                          | banner         |
| `article-card-{listKey}`, `article-sheet`, `article-retry`, `back-to-top`                   | artykuły       |
| `search-input`, `search-filter-remove`                                                      | Szukaj         |
| `cart-row-{productId}`                                                                      | Koszyk         |
| `garage-drawer`, `garage-close`, `garage-add`, `garage-all-cars`                            | drawer         |
| `car-row-{id}`, `car-expand-{id}`, `car-choose-{id}`, `car-delete-{id}`                     | wiersz auta    |
| `vin-input`, `vin-back`, `vin-submit`                                                       | VIN            |
| `delete-car-cancel`, `delete-car-confirm`                                                   | potwierdzenie  |
| `toast`                                                                                     | toast          |

Drawer zamykaj gestem przez `automation_scroll` w prawo i przyciskiem `garage-close`. Sheet zamykaj przewinięciem w dół. Header: scroll w dół i w górę, po każdym screenshot. Screenshot pokazuje wygląd. Osobno sprawdź, że tapnięcie `testID` zmieniło stan. Gdy narzędzie nie umie wykonać gestu, napisz to w raporcie i nie oznaczaj gestu jako sprawdzonego.

Gdy UI jest złe, użyj `open_devtools` i `collect_app_logs`, popraw kod i powtórz screenshot oraz interakcję.

### Raport zadania

W opisie zakończonego zadania i w handoffie etapu:

| Check                    | Status            |
| ------------------------ | ----------------- |
| ESLint                   | PASS / FAIL       |
| Prettier                 | PASS / FAIL       |
| TypeScript               | PASS / FAIL       |
| Tests                    | PASS / FAIL       |
| Expo MCP UI verification | PASS / FAIL / N/A |

`N/A` jest tylko dla zadania bez zmiany interfejsu. Zadanie UI nie dostaje `N/A`.

## 12. Git Workflow & Contribution Rules

Ta sekcja obowiązuje każdy etap. Brief etapu podaje tylko nazwę brancha, bazę i cel PR. Resztę agent bierze stąd. Nie dodawaj `CHANGELOG.md`. Historii etapu nie zapisuj w osobnym changelogu. Zapisem są commity, PR i handoff.

### Odczyt na starcie etapu

Każdy agent zaczyna od odczytu. Do handoffu wpisuje stan, który sam zobaczył, nie skrót z tego planu.

- Katalog główny jest zwykłym checkoutem na `master`. Nie prowadź na nim implementacji.
- `main` nie istnieje. Nie zmieniaj nazwy `master` na `main`. Gałąź stabilna to `master`, dopóki ponowny odczyt nie pokaże innej.
- `master` ma jeden root commit o wiadomości `Initial commit`. Nie dokładaj do niego commitów etapu.
- `feature/autofixer-mvp` jest gałęzią integracyjną i startuje z tego commita. Katalog `.worktrees/` jest w `.gitignore`.
- Remote na starcie MVP nie jest skonfigurowany. Workflow działa lokalnie. Po pojawieniu się remote na GitHubie etap może iść PR-em do `feature/autofixer-mvp`. Brak remote nie jest powodem, żeby wymyślać URL.

```bash
git status
git branch --show-current
git branch -vv
git remote -v
git worktree list
git check-ignore -q .worktrees && echo "worktrees ignored"
```

Gdy remote jest, odczytaj też gałąź domyślną: `git symbolic-ref refs/remotes/origin/HEAD`. Gdy jej nie ma, gałęzią stabilną zostaje lokalne `master`. Nie wpisuj `main` tylko dlatego, że tak nazywa się gałąź w innych repozytoriach.

`gh auth status` wolno uruchomić. Do handoffu, PR i commitów nie kopiuj linii z tokenem.

### Model gałęzi

- `master` — gałąź stabilna. Zawiera początkowy commit `Initial commit`. Na niej nie powstaje kod etapu.
- `feature/autofixer-mvp` — gałąź integracyjna całego MVP, utworzona z `master`. Kolejne etapy trafiają tutaj dopiero po akceptacji użytkownika. To jedyny długotrwały branch o prefixie `feature/`.
- Jeden krótkotrwały branch na etap, utworzony z aktualnego `feature/autofixer-mvp`. Nazwy są w tabeli w sekcji 8.
- Następny etap startuje z czubka `feature/autofixer-mvp` dopiero wtedy, gdy commity poprzedniego etapu już tam są.
- Po akceptacji etapu 4 gałąź integracyjna może iść do `master`. Nie rób tego, zanim `git log master..feature/autofixer-mvp` pokaże commity etapu 4. Nie scalaj tego kroku sam.

Prefixy branchy etapów: `feat/` funkcjonalność, `fix/` poprawka, `chore/` konfiguracja i narzędzia, `refactor/` refaktoryzacja, `test/` testy, `docs/` dokumentacja. Po prefixie jest angielski kebab-case i numer etapu. Gałąź integracyjna zostaje przy nazwie `feature/autofixer-mvp`.

### Worktree

Skill `using-git-worktrees` i ten plan opisują to samo miejsce pracy.

1. Najpierw wykryj izolację. Porównaj `git rev-parse --git-dir` z `git rev-parse --git-common-dir`. Gdy katalog jest linked worktree i nie jest submodule (`git rev-parse --show-superproject-working-tree` nic nie zwraca), nie twórz w nim drugiego worktree.
2. Katalog główny na `master` nie jest miejscem implementacji. Zostaw go na `master`.
3. Jeden worktree na etap. Nie zagnieżdżaj worktree.
4. Najpierw natywne narzędzie worktree hosta, jeśli w tej sesji jest. `git worktree add` tylko wtedy, gdy takiego narzędzia nie ma.
5. `.worktrees/` jest w `.gitignore` od commita `Initial commit`. Przed utworzeniem worktree potwierdź to przez `git check-ignore -q .worktrees`. Nie dodawaj tej linijki drugi raz.
6. Ścieżka to `.worktrees/<branch>`, na przykład `.worktrees/chore/00-infrastructure`.
7. Usuń worktree dopiero wtedy, gdy `git status` w nim jest czysty i nie ma w nim unikalnej pracy. Nie używaj `git worktree remove --force`. Nie usuwaj worktree z niezacommitowanymi zmianami. Po usunięciu katalogu branch zostaje, dopóki jego commity nie są scalone albo użytkownik nie każe go skasować.

Gdy natywnego narzędzia nie ma, a `.worktrees` jest ignorowane:

```bash
git worktree add .worktrees/chore/00-infrastructure -b chore/00-infrastructure feature/autofixer-mvp
```

W kolejnych etapach podmień tylko ścieżkę i nazwę brancha. Baza każdego z nich to aktualny `feature/autofixer-mvp`, nie `master` i nie branch poprzedniego, jeszcze niescalonego etapu.

Gdy `git worktree add` padnie na uprawnieniach piaskownicy, zatrzymaj się i zapytaj. Skill `using-git-worktrees` każe wtedy pracować w bieżącym katalogu. Ten plan tego nie robi, gdy bieżący katalog jest na `master` albo ma niezacommitowane zmiany spoza etapu. Nie obchodź blokady przez `reset`, `clean` ani przez implementację na gałęzi stabilnej.

### Commit

Akceptacja tego planu jest zgodą na commity przypisanego etapu po zielonej weryfikacji. To nie jest zgoda na commit na `master`, na cudzy branch ani na scalenie PR.

- Jeden commit to jedna logiczna zmiana. Cały etap w jednym commicie jest za duży. Sam czerwony test też nie jest commitem.
- Temat commita:

```text
<type>(<scope>): <short description>
```

Typ to `feat`, `fix`, `chore`, `refactor`, `test` albo `docs`. Scope jest krótki i po angielsku, na przykład `infra`, `foundation`, `home`, `search`, `cart`, `garage`, `articles`, `domain`, `handoff`. Opis jest po angielsku, w trybie rozkazującym, bez kropki na końcu. Ma mówić, co zmiana robi.

- Przed `git commit` uruchom `git status` i `git diff --staged`. W commicie są tylko pliki tej zmiany. Nie dodawaj `.env`, credentiali, tokenów, zrzutów z sekretami ani plików, których etap nie ruszał. Nie używaj `git add -f` na ignorowanych ścieżkach. Nie używaj `git add .`, jeśli w statusie widać pliki spoza etapu.
- Bramka z sekcji 11 ma kod 0 dla plików tego commita. Etap 0 nie ma jeszcze `npm test`. W tym jednym etapie Tests zostaje N/A, a lint, Prettier i typecheck mają być zielone. Od etapu 1 zielony jest także `npm test`.
- Zadanie, które zmienia UI, nie kończy się commitem „etap gotowy”, dopóki Expo MCP dla tego zadania nie jest PASS. Handoff z tabelą statusów commituj po rzeczywistym przebiegu checków, nie przed nim.
- Nie używaj `--no-verify`, `--no-gpg-sign` ani `git commit --amend`, chyba że użytkownik wyraźnie o to poprosi w tej rozmowie. Nie poprawiaj cudzego commita amenden.

Przykłady, które pasują do zmian etapu 0, gdy te pliki naprawdę są w diffie:

```text
chore(infra): add prettier check script
docs(handoff): record infrastructure verification
```

Wpis `.worktrees/` jest już w `Initial commit`. Nie rób dla niego osobnego commita.

### Integracja

Nie scalaj etapu automatycznie. Ani lokalny merge, ani merge PR nie dzieje się bez wyraźnej akceptacji użytkownika w tej rozmowie.

Bez remote: commity zostają na branchu etapu. Nie twórz PR i nie wpisuj URL. W handoffie link to `brak`, status to `czeka na akceptację`. Po akceptacji integracja jest lokalnym mergem tego brancha do `feature/autofixer-mvp`, bez `--force`. Następny etap startuje dopiero z tej zaktualizowanej gałęzi.

Gdy remote na GitHubie jest skonfigurowany, etap idzie PR-em do `feature/autofixer-mvp`. Agent może wypchnąć swój branch i utworzyć PR. Nie scala go. Przed pushem i przed `gh pr create` sprawdź trzy warunki:

- jest remote, na który wolno wypchnąć branch;
- `gh` jest dostępne w `PATH`;
- `gh auth status` pokazuje zalogowane konto.

Gdy któregoś brakuje, a remote jednak miał być użyty: nie twórz PR i nie wpisuj URL. W handoffie link to `brak`, a w notatkach jest konkretny brak. Następny etap i tak nie startuje, dopóki commity nie są na `feature/autofixer-mvp`.

Gdy remote jest, a `feature/autofixer-mvp` nie istnieje jeszcze na remote, wypchnij ją zwykłym pushem, bez `--force`, zanim otworzysz PR. Ta gałąź nie może zawierać commitów, które są tylko na branchu etapu. Commity etapu idą wyłącznie pushem brancha etapu.

Body PR ma nagłówki z `.github/PULL_REQUEST_TEMPLATE.md`. Pod każdym nagłówkiem są fakt z tego etapu. Komentarze HTML z szablonu nie wchodzą do opisu. Pliku body nie commituj. Tytuł PR jest w tym samym formacie co commit. Baza jest podana wprost, bo domyślna gałąź remote może być `master`.

Polecenia uruchamiaj w worktree etapu, nie w katalogu głównym:

```bash
git push -u origin HEAD
gh pr create --base feature/autofixer-mvp --title "chore(infra): add prettier check script" --body-file /tmp/autofixer-pr-body.md
```

Tytuł w przykładzie pasuje do etapu 0, gdy ten etap naprawdę dodaje skrypt Prettiera. Inny etap dostaje własny tytuł. `/tmp/autofixer-pr-body.md` leży poza repozytorium. Po utworzeniu PR usuń ten plik. Do opisu nie wklejaj tokenu z `gh auth status`.

Szablon `.github/PULL_REQUEST_TEMPLATE.md` jest w repozytorium, bo dostawą etapu jest Pull Request na GitHubie. Sam plik nie oznacza, że remote już jest.

PR etapu 4 nie jest PR końcowym. Po tym, jak użytkownik scali PR etapu 4, przygotuj PR z `feature/autofixer-mvp` do `master` i też go nie scalaj. Jeśli sesja etapu 4 kończy się na otwartym PR etapu, napisz w notatkach, że PR końcowy nie powstał i czeka na merge.

Gdy branch bazowy przesunie się w sposób, którego etap się nie spodziewał, nie rebase'uj i nie force-pushuj. Zapisz SHAs w notatkach i pytaj, zanim zsynchronizujesz historię.

### Operacje zabronione bez osobnej zgody

- `git reset --hard`
- `git clean`
- force push, także `--force-with-lease`
- usuwanie branchy, które mają commity spoza `feature/autofixer-mvp`
- `git worktree remove --force` oraz usuwanie worktree z niezacommitowanymi zmianami
- nadpisywanie cudzych zmian, w tym `git restore` i `git checkout --` na plikach, których ten etap nie jest właścicielem
- operacje, które mogą zgubić niezacommitowaną pracę, w tym w katalogu głównym
- merge PR albo lokalny merge etapu do gałęzi integracyjnej albo stabilnej bez akceptacji użytkownika
- push na `master`
- push commitów etapu wprost na `feature/autofixer-mvp`

`git status` jest pierwsze przy każdym wejściu w repozytorium, zanim powstanie branch, worktree albo commit. Niezacommitowane zmiany zostaw w spokoju. Nie commituj plików spoza etapu, sekretów, `.env`, tokenów ani katalogów zależności i buildów. Gdy status pokazuje pracę, której się nie spodziewałeś, zatrzymaj się i opisz ją. Nie kasuj jej.

### Handoff

Szablon: `docs/superpowers/handoffs/HANDOFF-TEMPLATE.md`. Handoff etapu jest commitem na branchu etapu, po checkach. Nie ląduje osobno na `master`. Następna sesja agenta czyta ten plik, zanim napisze kod.

Pola Git mają pochodzić z poleceń. Notatka dla następnego agenta opisuje rzeczywisty stan: gałąź, remote, co jest scalone, decyzje techniczne, problemy i to, co zostało. Nie przepisuje briefu.

Następny agent, zanim napisze kod, sprawdza na `feature/autofixer-mvp`, że commity poprzedniego etapu tam są. SHA merge wpisuje do swojego handoffu. Gdy poprzedni handoff ma status inny niż `merged`, a gałąź integracyjna tych commitów nie zawiera, zatrzymuje się. Nie scala poprzedniego PR sam.
