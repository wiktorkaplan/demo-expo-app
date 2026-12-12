# Handoff — etap 0: Infrastruktura

## Git

- Branch: `chore/00-infrastructure`
- Branch bazowy: `feature/autofixer-mvp`
- Commity: w momencie pisania tego pliku `git log --oneline feature/autofixer-mvp..HEAD` pokazał jeden commit: `c690fcf chore(infra): add prettier check script`. Commit tego pliku ma temat `docs(handoff): record infrastructure verification`. Jego SHA nie da się wpisać przed commitem; po zapisie źródłem jest `git log --oneline feature/autofixer-mvp..HEAD`.
- PR: brak
- Status PR: czeka na akceptację
- SHA merge commita: brak

## Completed

- Krok 1. Zostaw istniejącą konfigurację — done. `expo` zainstalowane jako `58.1.3` (zakres `~58.1.3`). `expo-mcp` zainstalowane jako `0.2.4` (zakres `~0.2.1`). `npm ls expo-mcp` znalazł pakiet, więc nie było drugiej instalacji. `start:mcp` zostaje `EXPO_UNSTABLE_MCP_SERVER=1 expo start`. Skrypty `lint`, `format` i `typecheck` bez zmian. Dodany wyłącznie `format:check`: `prettier --check .`.
- Krok 2. Serwer MCP i konto — done. Cursor używa oficjalnego serwera `https://mcp.expo.dev/mcp` jako `plugin-expo-expo`. Drugiego `mcp.json` nie dodawałem. Wywołania narzędzi nie zwróciły błędu autoryzacji. `npx expo whoami` zakończył się kodem 0 i kontem `wiktorkaplan`. Lokalny tunel MCP podłączył się do tego serwera deweloperskiego.
- Krok 3. Symulator — done. `npm run start:mcp -- --ios` wystartował jeden serwer Metro na `http://localhost:8081` i otworzył Expo Go na lokalnym iPhone 17. Po starcie odświeżenie listy narzędzi pokazało `automation_take_screenshot`, `automation_tap`, `automation_find_view`, `open_devtools` i `collect_app_logs`. Screenshot i tap poszły z `projectRoot` worktree etapu, bez `simulatorSessionId`. `open_devtools` otworzył React Native DevTools.
- Krok 4. Baseline jakości — done. Lint, Prettier i typecheck mają końcowy kod 0. `npm test` nie istnieje.
- Krok 5. Handoff — done. Ten plik.
- Krok 6. Commit i PR — commit skryptu done. Commit handoffu jest zapisem tego pliku. PR nie powstał, bo nie ma remote.

## Files changed

- `package.json` — skrypt `format:check` równy `prettier --check .`.
- `docs/superpowers/plans/2026-12-12-autofixer-mvp-implementation-plan.md` — Prettier wyrównał tabele Markdown. Treść planu bez zmian.
- `docs/superpowers/handoffs/HANDOFF-TEMPLATE.md` — Prettier wyrównał tabelę statusów w szablonie.
- `.github/PULL_REQUEST_TEMPLATE.md` — Prettier wyrównał tabelę statusów w szablonie PR.
- `docs/superpowers/handoffs/00-infrastructure.md` — ten raport.

## Implementation decisions

- `expo-mcp` był już w `devDependencies`. Nie uruchamiałem `npx expo install expo-mcp`.
- Nie dodawałem drugiego serwera MCP.
- Pierwsze `npm run format:check` zwróciło kod 1 na trzech plikach Markdown z initial commita. Naprawą było `prettier --write` tylko na tych plikach. Reguł ESLint i Prettiera nie zmieniałem.
- Katalog główny został na `master`. Praca jest w istniejącym worktree `.worktrees/chore/00-infrastructure`.

## Interfaces and contracts

Nie powstało API aplikacji. Następny etap używa komend z sekcji 11 planu:

- `npm run lint`
- `npm run format:check`
- `npm run typecheck`
- `npm run start:mcp` — bez zmian, `EXPO_UNSTABLE_MCP_SERVER=1 expo start`

`npm test` nadal nie istnieje. Etap 1 ma dodać Jesta i ten skrypt.

## Verification

Uruchomione. Końcowe kody są z powtórzenia całego zestawu po wyrównaniu tabel.

| Check                    | Status |
| ------------------------ | ------ |
| ESLint                   | PASS   |
| Prettier                 | PASS   |
| TypeScript               | PASS   |
| Tests                    | N/A    |
| Expo MCP UI verification | PASS   |

Komendy i kody wyjścia:

- `npm ls expo-mcp --depth=0` — kod 0, `expo-mcp@0.2.4`.
- `npm ls expo --depth=0` — kod 0, `expo@58.1.3`.
- `npx expo whoami` — kod 0, konto `wiktorkaplan`.
- `npm run start:mcp -- --ios` — proces został w tle. Metro: `Waiting on http://localhost:8081`. Bundel iOS: `iOS Bundled 881ms node_modules/expo-router/entry.js`. Aplikacja otwarta na iPhone 17.
- `npm run lint` — kod 0, przed poprawką i po niej.
- `npm run format:check` — pierwszy przebieg kod 1, pliki: `.github/PULL_REQUEST_TEMPLATE.md`, `docs/superpowers/handoffs/HANDOFF-TEMPLATE.md`, `docs/superpowers/plans/2026-12-12-autofixer-mvp-implementation-plan.md`. Po `prettier --write` na tych plikach kod 0, komunikat `All matched files use Prettier code style!`.
- `npm run typecheck` — kod 0, przed poprawką i po niej.
- `npm test` — skryptu nie ma. npm zwrócił kod 1 i `Missing script: "test"`. To nie jest czerwony test. Skrypt dojdzie w etapie 1.

Ekran na lokalnym iOS Simulatorze (iPhone 17, Expo Go): jasne tło, nagłówek `index`, na środku tekst `Edit src/app/index.tsx to edit this screen.`. Godzina na pasku statusu w screenshocie: 14:34. `automation_find_view` dla tego zdania nie znalazł elementu. Znalazł nagłówek o accessibility id `index`, ramka `x: 0`, `y: 62`, `width: 402`, `height: 54`. `automation_tap` z `testID` `index` zwrócił `tapped: true`. Szablon nie ma kontrolki produktu, więc tap nie zmienia ekranu. `open_devtools` zwrócił adres `http://localhost:8081/` i otworzył DevTools dla `host.exp.Exponent`. Proces `react-native-devtools` z tego worktree był uruchomiony i podłączony do `127.0.0.1:8081/debugger-frontend/rn_fusebox.html`.

## Known issues

Wszystko z briefu etapu 0, co da się sprawdzić bez remote, działa. PR nie powstał, bo `git remote -v` jest puste. `gh` jest zalogowane na konto `wiktorkaplan`, ale bez remote nie ma dokąd wypchnąć brancha. Etap 1 nie startuje, dopóki commity tego etapu nie są na `feature/autofixer-mvp`.

`npm test` nie istnieje. Skrypt dojdzie w etapie 1.

Serwer `npm run start:mcp -- --ios` został uruchomiony i w chwili handoffu nadal działa na porcie 8081. To nie jest błąd briefu.

## Deviations

Brief mówił, żeby modyfikować `package.json` wyłącznie o `format:check`. Trzy pliki Markdown z initial commita nie przechodziły `prettier --check`. Krok 4 każe naprawić przyczynę bez zmiany reguł. Wyrównałem w nich tylko tabele. Treść planu, szablonu handoffu i szablonu PR została.

Polecenie użytkownika wskazywało worktree `feature/autofixer-mvp`. Taki worktree nie jest zarejestrowany. Gałąź `feature/autofixer-mvp` istnieje i wskazuje ten sam commit co `master` (`d3ee2a2`). Implementacja jest w worktree z briefu: `.worktrees/chore/00-infrastructure`. Katalog główny został na `master`.

## Notatki dla kolejnego agenta

- Repo: handoff leży na `chore/00-infrastructure` w `.worktrees/chore/00-infrastructure`. Katalog główny został na `master` i nie ma remote. Gałąź stabilna sprawdzona w tej sesji to `master`. `main` nie istnieje. `git remote -v` puste. `gh auth status` pokazuje zalogowane konto `wiktorkaplan`, ale bez remote PR nie powstał.
- Scalenie: status `czeka na akceptację`. Commity tego etapu nie są na `feature/autofixer-mvp`. Ta gałąź nadal jest na `d3ee2a2` (`Initial commit`). SHA merge: brak. Następny etap nie startuje, dopóki tych commitów tam nie ma. Nie scalaj sam.
- `expo` 58.1.3, `expo-mcp` 0.2.4. `start:mcp` nie zmieniaj i nie instaluj `expo-mcp` drugi raz.
- Lokalne narzędzia MCP wracają dopiero po `npm run start:mcp` i odświeżeniu listy narzędzi. Przed startem serwera nie było `open_devtools` ani `collect_app_logs`.
- Konto CLI to `wiktorkaplan`. Osobnego pola z nazwą konta MCP narzędzia nie zwróciły. Tunel lokalny działał bez błędu autoryzacji.
- Zostało: po akceptacji użytkownika lokalny merge albo, gdy pojawi się remote, push `feature/autofixer-mvp` bez commitów etapu, push tego brancha i PR do `feature/autofixer-mvp`. Nie rób force push. PR końcowy do `master` jest dopiero po etapie 4.
- Nie przebudowuj `start:mcp`, konfiguracji ESLint ani Prettiera. Nie ruszaj `.gitignore`: `.worktrees/` jest ignorowane od `Initial commit`.
