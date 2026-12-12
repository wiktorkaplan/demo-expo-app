# Etap 1 — Fundament

## Goal

Postawić na istniejącym szablonie Expo działające pięć zakładek, tokeny, copy, czystą domenę z testami i store’y, z których etapy 2–4 tylko czytają i wołają akcje.

## Context

Przeczytaj:

- `docs/superpowers/plans/2026-12-12-autofixer-mvp-implementation-plan.md`, sekcje 1–6, 11 i 12.
- `docs/superpowers/handoffs/00-infrastructure.md`.
- `docs/superpowers/specs/2026-12-12-autofixer-ui-ux-design.md`, sekcje 2, 10 i 12.
- Ten brief jest zakresem. Handoff etapu 1 jeszcze nie istnieje. Handoff etapu 0 ma już być w repozytorium.

Nie czytaj makiet z `.superpowers/`.

## Git

Obowiązuje sekcja 12 planu głównego. Ten etap jej nie omija.

- Branch: `feat/01-foundation`
- Branch bazowy: `feature/autofixer-mvp` po scaleniu PR etapu 0
- PR: do `feature/autofixer-mvp`. Nie scalaj go.
- Zanim powstanie branch, sprawdź w git, że commity etapu 0 są na `feature/autofixer-mvp`. Sam status w handoffie nie wystarcza, gdy nie ma SHA. Gdy ich nie ma, zatrzymaj się. Nie scalaj PR etapu 0.
- Przed edycją uruchom `git status`. Nie implementuj na `master` ani na `chore/00-infrastructure`.
- Worktree etapu: `.worktrees/feat/01-foundation`, według sekcji 12. Katalog główny zostaw na `master`.
- PR otwórz dopiero, gdy kryteria akceptacji są spełnione. Gdy nie ma remote, nie ma `gh` albo `gh` nie jest zalogowane, wpisz bloker i nie wymyślaj URL. Etap 2 nie startuje.

## Scope

- Zależności z listy poniżej. Żadnych innych.
- `babel.config.js`, `userInterfaceStyle: "light"`, skrypt `test`.
- Domena, mocki, testy, sześć store’ów, haptyka, `useReduceMotion`.
- Pełne `src/copy/pl.ts` i `src/theme/tokens.ts` według planu głównego.
- Root layout z providerami. Pięć zakładek. Asystent i Profil od razu finalne: sam tytuł.
- Home, Szukaj i Koszyk na tym etapie pokazują tylko tytuł przez `Screen`.
- Usunięcie `src/app/index.tsx`.
- Handoff `docs/superpowers/handoffs/01-foundation.md`.

## Out of scope

- Karty, listy, sheet, drawer, toast, stepper, katalog na ekranie.
- Zmiana splashu, ikon, `package.json` poza zależnościami i Jestem.
- Usuwanie `@expo/ui`, `expo-glass-effect`, `expo-symbols`.
- Merge, force push i implementacja na `master`.
- Web, eslint jako bramka.
- Własny font i biblioteka i18n.

## Dependencies

Brak poprzedniego etapu. Expo 58 i aliasy są już w repozytorium.

## Files

Utwórz pliki z mapy w planie głównym, które należą do etapu 1. Na tym etapie nie twórz plików etapów 2–4 (`HomeFrame`, karty, sheety, panel garażu, `ArticleSheet`, `ToastHost`, `AppBottomSheet`).

Modyfikuj: `package.json`, `app.json`, `src/app/_layout.tsx`.

Usuń: `src/app/index.tsx`.

## Interfaces

Produkujesz kontrakty z sekcji 6 planu głównego: typy, funkcje domeny, sześć store’ów, `pl`, `colors`, `space`, `radius`, `type`, `triggerHaptic`, `useReduceMotion`, `Screen`, `AutofixerLogo`, trasy `/`, `/search`, `/cart`, `/assistant`, `/profile`.

`Screen` przyjmuje `{ title: string; children?: React.ReactNode }` i renderuje `children` pod tytułem. Logo ma wysokość 28 i szerokość 135.

Store garażu po udanej zmianie kontekstu woła `useSearchStore.getState().clear()`. Store szukania nie importuje garażu.

## Implementation tasks

- [ ] **Krok 1. Zależności**

```bash
npx expo install expo-haptics react-native-svg react-native-webview @react-native-async-storage/async-storage
npm install zustand@5 @gorhom/bottom-sheet@5.2.14 lucide-react-native react-native-drawer-layout@4.2.14
npx expo install jest-expo jest @types/jest --dev
```

Zostaw `react-native-drawer-layout` na 4.2.14. Nie podnoś Reacta ani React Native.

- [ ] **Krok 2. Babel i motyw**

`babel.config.js`:

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
  };
};
```

W `app.json` ustaw `expo.userInterfaceStyle` na `light`. Reszty `app.json` nie zmieniaj.

W `package.json` dopisz `"test": "jest"` oraz:

```json
"jest": {
  "preset": "jest-expo",
  "testMatch": ["**/*.test.ts"]
}
```

- [ ] **Krok 3. Najpierw testy domeny**

Utwórz `src/domain/vin.test.ts`, `garage.test.ts`, `cart.test.ts`, `search.test.ts`, `price.test.ts`, `catalog.test.ts`. Importuj tylko z `src/domain` i, w teście garażu, szablony z `src/mocks/vehicles.ts` dopiero po kroku 5. Do kroku 4 testy garażu mogą deklarować lokalną tablicę `VehicleTemplate` o kształcie z planu, żeby nie czekać na mock.

Przypadki, które muszą być asercjami, nie opisem:

VIN:

- `normalizeVinInput("wba8e9g50gnu12345")` → `WBA8E9G50GNU12345`.
- `normalizeVinInput("WBA8E9G50GNU12345EXTRA")` ma 17 znaków.
- `normalizeVinInput("WBA I")` zostawia spację i `I`. Wynik zawiera te znaki.
- `getVinInputState("", [])` → `empty`.
- `getVinInputState("WBA8E9G5", [])` → `incomplete`.
- `getVinInputState("I", [])` → `invalid`.
- `getVinInputState("WBA8E9G50GNU1234I", [])` → `invalid`.
- `getVinInputState("WBA8E9G50GNU12345", [])` → `valid`.
- `getVinInputState("WBA8E9G50GNU12345", ["WBA8E9G50GNU12345"])` → `duplicate`.
- Szesnaście znaków istniejącego VIN to `incomplete`, nie `duplicate`.

Garaż:

- Dodanie przy `random: () => 0` i `createId: () => "car-1"` wstawia auto na indeks 0, wybiera je i bierze szablon BMW.
- Drugie dodanie z `createId: () => "car-2"` i `random: () => 0.99` ląduje na indeksie 0, a `car-1` schodzi na indeks 1. Szablon to Audi.
- Ten sam VIN drugi raz zwraca `{ ok: false, reason: "duplicate" }` i nie zmienia długości listy.
- VIN `I` powtórzony do 17 znaków zwraca `invalid`.
- Po usunięciu i ponownym dodaniu tego samego VIN inny `random` daje inny `catalogId`.
- Usunięcie aktywnego auta daje `{ type: "all" }` i `contextChanged: true`.
- Usunięcie nieaktywnego zostawia wybór i `contextChanged: false`.
- Usunięcie nieznanego id zwraca te same tablice logicznie: ta sama długość, ten sam wybór, `contextChanged: false`.
- `sanitizeGarage` przy `{ type: "all" }` zostaje przy `all`, także gdy lista aut nie jest pusta.
- `sanitizeGarage` zostawia `{ type: "car", carId: "car-1" }`, gdy to auto jest na liście.
- `sanitizeGarage` przy `carId`, którego nie ma, zwraca `{ type: "all" }`.
- `carDisplayName` dla BMW zwraca `BMW Seria 3 (2020)`.
- `sameSelection` rozróżnia `all` i `car`.

Koszyk:

- Dwa razy `addProduct` zostawia ilość 1.
- `increment` z 1 daje 2. `decrement` z 2 daje 1. `decrement` z 1 kasuje klucz.
- `badgeCount({ a: 3, b: 1 })` → 2.
- `hapticForIncrement` bez klucza → `add`, z kluczem → `increase`.
- `hapticForDecrement` przy 1 → `remove`, przy 2 → `decrease`, bez klucza → `none`.
- `sanitizeCart({ a: 2, b: 0, c: -1, d: 1.5, e: "1" })` → `{ a: 2 }`.
- `sanitizeCart(null)` → `{}`.

Szukaj:

- `type-on-home` z `k` daje `query: "k"`, `shouldFocusQuery: true` i zostawia `categoryId`.
- `select-category` z `filters` zostawia `query` i `shouldFocusQuery`.
- `clear-category` zostawia frazę i focus.
- `consume-focus` gasi tylko `shouldFocusQuery`.
- `type-on-search` zostawia kategorię i ustawia `shouldFocusQuery: false`.
- `clear-all` równa się `emptySearch`.

Cena: `265.47` → `265,47 zł`, `1234.5` → `1 234,50 zł`.

Katalog, po podłączeniu mocków:

- `getCatalog("general").products` ma 36 elementów, kategorie 14, seedy artykułów 8.
- `getCatalog("general").products[0].id` jest inne niż `getCatalog("bmw-3").products[0].id`.
- Cena pierwszego produktu BMW jest o 3 większa od ogólnego.
- Każdy produkt ma `imageUrls` długości 3. Karta używa indeksu 0.
- `specs` klocków to cztery pola: Wysokość, Długość, Strona zabudowy, Grubość. Filtr oleju ma inne etykiety.
- `resolveCatalogId({ type: "all" }, [])` → `general`.
- Dla auta z `catalogId: "vw-golf"` zwraca `vw-golf`.
- Dla `carId`, którego nie ma, zwraca `general`.
- `getCatalog("missing")` zwraca katalog `general`.
- `findProductById` znajduje `bmw-3-p-1`. Nieznane id zwraca `null`.
- `findCategoryName("brakes")` → `Hamulce`. `findCategoryName("transmission")` → `Skrzynia biegów`.
- `getArticleFeed("general")` ma 120 pozycji. Sąsiednie `title` są różne. Któraś późniejsza pozycja powtarza `id` pierwszej.
- `getArticleFeed("bmw-3")[0].title` zawiera `BMW Seria 3`.
- Seedy 1–6 mają `source.type === "html"`. Seedy 7 i 8 mają URL-e Wikipedii hamulca i oleju.
- `findArticleById("general-article-1")` zwraca seed. Nieznane id zwraca `null`.
- `visibleProductCount(1)` to 8, a `visibleProductCount(5)` to 36.
- `visibleArticleCount(1)` to 10, a `visibleArticleCount(12)` to 120.

- [ ] **Krok 4. Odpal testy i zobacz, że spadają**

`npm test`. Oczekiwane: FAIL, bo modułów jeszcze nie ma.

- [ ] **Krok 5. Domena, mocki, tokeny, copy**

Zaimplementuj funkcje tak, żeby testy przeszły. Szablony aut są tabelą z planu głównego. Generowanie katalogu jest opisane w sekcji 6 planu. `formatPrice` składa string ręcznie (`toFixed(2)`, przecinek, spacja co trzy cyfry, sufiks ` zł`), żeby nie zależeć od twardej spacji z `Intl`.

`src/domain` i `src/mocks` nie importują Reacta ani React Native.

Tokeny i copy weź z sekcji 6 planu. Hexy tylko w `src/theme/tokens.ts`. Waga 650 jest zapisana jako `'600'`. Nie ustawiaj `fontFamily`.

- [ ] **Krok 6. Store’y**

`GarageStore` i `CartStore` używają `persist` z `zustand/middleware` oraz AsyncStorage. Klucze: `autofixer-garage`, `autofixer-cart`. `partialize` garażu zostawia `cars` i `selection`. Po hydracji najpierw `sanitizeGarage` / `sanitizeCart`, potem flaga hydracji.

`addCar` w store używa `Math.random` i `createId` w postaci `` `car-${Math.random().toString(36).slice(2, 10)}` `` oraz szablonów z mocka. Zwraca wynik `addCarToGarage`. Przy zmianie wyboru czyści search. Nie zamyka drawera i nie pokazuje toastu.

Pozostałe store’y mają kształt z planu. Domyślny wybór to `{ type: "all" }`, `cars: []`, `hasHydrated: false` do czasu hydracji.

- [ ] **Krok 7. UI bazowe i nawigacja**

`triggerHaptic` woła `Haptics.impactAsync` z `Light` albo `Medium`. W `catch` połyka każde odrzucenie tej obietnicy. Nie owijaj w `catch` reszty aplikacji.

`useReduceMotion` startuje od `false`, w efekcie czyta `AccessibilityInfo.isReduceMotionEnabled` i subskrybuje `reduceMotionChanged`. Sprząta subskrypcję.

`AutofixerLogo` renderuje `SvgXml` z niezmienioną treścią `assets/logo-light.svg`. Wysokość 28, szerokość 135. Nie używaj `expo-image` do tego pliku.

`Screen` używa `useSafeAreaInsets`, tła `canvas` i stylu `screenTitle`.

Root layout, pierwszy import to `react-native-gesture-handler`:

```tsx
import 'react-native-gesture-handler';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
```

`(tabs)/_layout.tsx` używa `Tabs` z `expo-router`. Kolejność ekranów: index, search, cart, assistant, profile. `headerShown: false`. Kolor aktywny `colors.navy`, nieaktywny `colors.textSecondary`. Wysokość paska `56 + insets.bottom`, `paddingBottom: insets.bottom`, tło `surface`, górna linia `line`. Ikony lucide: `House`, `Search`, `ShoppingCart`, `Sparkles`, `User`. Etykiety z `pl`. Każda zakładka dostaje `tabBarButtonTestID` z tabeli w sekcji 11: `tab-home`, `tab-search`, `tab-cart`, `tab-assistant`, `tab-profile`. Znaczek koszyka: `undefined`, gdy `badgeCount` zwraca 0, inaczej liczba. Tło znaczka `orange`, tekst biały. Jeden `StatusBar` w tym layoucie, na tym etapie `style="dark"`. Etap 2 doda wyjątek Home. Ekrany nie renderują własnego `StatusBar`.

Ekrany Asystenta i Profilu renderują `<Screen title={...} />` i nic więcej. Home, Szukaj i Koszyk też, do czasu etapu 2.

Usuń `src/app/index.tsx`.

W root layoutzie ustaw tło natywne na `canvas` przez `expo-system-ui` (`setBackgroundColorAsync`) w efekcie. Nie zmieniaj splashu.

- [ ] **Krok 8. Testy i typy**

Po zielonych testach uruchom bramkę z sekcji 11 planu głównego: `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`. Kod wyjścia każdego checku ma być 0. Potem uruchom aplikację przez `npm run start:mcp -- --ios` i zrób screenshot pięciu zakładek oraz tap `tab-search` po `testID`. Wynik wpisz do handoffu. Commit i PR są w kroku 10, po tej weryfikacji.

- [ ] **Krok 9. Handoff**

Wypełnij `docs/superpowers/handoffs/HANDOFF-TEMPLATE.md` do `docs/superpowers/handoffs/01-foundation.md`. Napisz, czy logo poszło przez `expo-image`, czy przez `SvgXml`. Wypełnij pola Git wynikiem poleceń.

- [ ] **Krok 10. Commit i PR**

Przejrzyj `git diff --staged`. Commity są małe i w formacie z sekcji 12, na przykład `feat(foundation): add tab navigation` albo `test(domain): cover vin and cart rules`, gdy diff naprawdę to zawiera. Handoff commituj po checkach: `docs(handoff): record foundation verification`. Potem PR do `feature/autofixer-mvp`. Nie scalaj.

## Acceptance criteria

- Bramka jakości i screenshot zakładek na iOS Simulatorze są zrobione. Samo `tsc` nie zamyka etapu.
- Pięć tras istnieje, `src/app/index.tsx` nie istnieje.
- Asystent i Profil nie mają innej treści niż tytuł.
- `pl` i `colors` mają kształt z sekcji 6 planu, łącznie z `addedToast`, `bannerOnNavy` i `scrim`.
- Testy pokrywają przypadki z kroku 3, w tym trzy gałęzie `sanitizeGarage` i feed 120.
- `src/domain` nie importuje store’ów ani React Native.
- Zależności spoza listy kroku 1 nie doszły.
- Logo jest `SvgXml`. W tym etapie nie uruchamiaj aplikacji tylko po to, żeby je zobaczyć.
- Praca jest na `feat/01-foundation`. Przy remote PR do `feature/autofixer-mvp` jest otwarty. Bez remote handoff ma status `czeka na akceptację`. Link nie jest wymyślony.
- Handoff ma branch, branch bazowy, commity, link do PR, status PR i SHA merge albo `brak`.

## Verification

Bramka z sekcji 11 planu głównego, wszystkie cztery komendy z kodem 0, oraz screenshot i tap zakładki na iOS Simulatorze. W handoffu wklej liczbę testów z podsumowania Jesta i tabelę statusów. `npm test` w trakcie pisania testów ma najpierw spaść. To nie jest wynik bramki.

## Expected outcome

Aplikacja ma nawigację zakładek i gotowe kontrakty. Ekrany zakupowe są jeszcze samymi tytułami. Drawer i sheet nie mają UI. Dane katalogu są w pamięci modułu, nie na ekranie.

## Handoff

Następny agent czyta `docs/superpowers/handoffs/01-foundation.md`, brief etapu 2 i sekcję 12 planu. Startuje dopiero, gdy commity tego etapu są na `feature/autofixer-mvp`. Może polegać na store’ach, `pl`, tokenach i funkcjach domeny. Nie przepisuje ich, chyba że handoff zgłosi, że kontrakt z briefu nie powstał.
