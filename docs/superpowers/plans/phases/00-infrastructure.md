# Etap 0 — Infrastruktura weryfikacji

## Goal

Potwierdzić, że istniejąca bramka jakości i lokalne możliwości Expo MCP działają na tym repozytorium, zanim powstanie pierwszy ekran.

## Context

Przeczytaj sekcje 1, 11 i 12 planu `docs/superpowers/plans/2026-12-12-autofixer-mvp-implementation-plan.md` oraz [dokumentację Expo MCP](https://docs.expo.dev/mcp/).

Ten brief jest zakresem. W repozytorium nie ma jeszcze handoffu.

## Git

Obowiązuje sekcja 12 planu głównego. Ten etap jej nie omija.

- Branch: `chore/00-infrastructure`
- Branch bazowy: `feature/autofixer-mvp`
- Integracja: do `feature/autofixer-mvp`, dopiero po akceptacji użytkownika. Nie scalaj sam.
- Przed edycją uruchom `git status`. Katalogu głównego na `master` nie używaj do implementacji.
- Gałąź `feature/autofixer-mvp` już istnieje i powstała z `master`. Nie twórz jej drugi raz. Nie zmieniaj `master` na `main`.
- Worktree etapu już istnieje: `.worktrees/chore/00-infrastructure`, z aktywnym branchem `chore/00-infrastructure`. Pracuj w nim. Nie twórz drugiego.
- Wpis `.worktrees/` jest już w `.gitignore` od `Initial commit`. Nie dodawaj go ponownie.
- Gdy nie ma remote, nie otwieraj PR i nie wymyślaj URL. W handoffie status to `czeka na akceptację`. Etap 1 nie startuje, dopóki commity tego etapu nie są na `feature/autofixer-mvp`.

## Scope

- Sprawdzenie SDK, `expo-mcp` i skryptu `start:mcp`.
- Jeden nowy skrypt `format:check`.
- Potwierdzenie oficjalnego serwera Expo MCP w Cursorze i tego samego konta Expo CLI.
- Start aplikacji na lokalnym iOS Simulatorze oraz jeden screenshot, jeden tap i otwarcie React Native DevTools.
- Bazowe cztery checki jakości i zapis ich kodów wyjścia.
- Handoff `docs/superpowers/handoffs/00-infrastructure.md`.

## Out of scope

- Ekrany, domena, testy Jesta, `babel.config.js`, zmiana splashu.
- Druga instalacja `expo-mcp`, zmiana skryptu `start:mcp`, drugi serwer MCP.
- Zmiana reguł ESLint albo Prettiera.
- Chmurowy symulator (`simulatorSessionId`).
- Merge, force push i implementacja na `master`.

## Dependencies

Brak. Expo SDK 58, ESLint, Prettier, `expo-mcp` i `start:mcp` są już w repozytorium.

## Files

Modyfikuj `package.json` wyłącznie o skrypt `format:check`. `.gitignore` nie ruszaj: wpis `.worktrees/` jest już w `Initial commit`.

Skrypt:

```json
"format:check": "prettier --check ."
```

Gdy `npm ls expo-mcp` nie znajduje pakietu, doinstaluj go raz: `npx expo install expo-mcp --dev`. Nie rób tego, gdy pakiet już jest.

## Interfaces

Nie powstaje API aplikacji. Następne etapy używają komend i narzędzi z sekcji 11 planu.

## Implementation tasks

- [ ] **Krok 1. Zostaw istniejącą konfigurację**

SDK w `package.json` to 58, czyli powyżej progu 54. Zapisz wersję `expo` i `expo-mcp` w handoffie. Skrypt `start:mcp` ma zostać `EXPO_UNSTABLE_MCP_SERVER=1 expo start`. Skrypty `lint`, `format` i `typecheck` zostają. Dodaj wyłącznie `format:check`.

- [ ] **Krok 2. Serwer MCP i konto**

Serwer Expo w Cursorze to oficjalny `https://mcp.expo.dev/mcp`. W tej sesji jest widoczny jako `plugin-expo-expo`. Nie twórz `mcp.json` z drugim wpisem. Gdy wywołanie narzędzia zwróci błąd autoryzacji, dokończ OAuth w przeglądarce i dopiero wtedy idź dalej.

`npx expo whoami` ma się udać. Konto CLI i konto MCP mają być tym samym. Gdy CLI nie jest zalogowane, zatrzymaj się i poproś użytkownika o `npx expo login`. Nie wpisuj hasła ani tokenu do plików.

- [ ] **Krok 3. Symulator**

Uruchom `npm run start:mcp -- --ios`. To jedna komenda i jeden serwer deweloperski. Po starcie odśwież połączenie MCP. Lokalne narzędzia mają być na liście: `automation_take_screenshot`, `automation_tap`, `automation_find_view`, `open_devtools`, `collect_app_logs`.

Screenshot i tap wołaj z `projectRoot` ustawionym na katalog repozytorium, bez `simulatorSessionId`. Otwórz DevTools przez `open_devtools`. Gdy narzędzia lokalne nie wracają albo symulator nie wstaje, zapisz blokadę w handoffie ze statusem FAIL. Nie opisuj wyglądu aplikacji z samego kodu.

- [ ] **Krok 4. Baseline jakości**

Uruchom po kolei i zapisz kod wyjścia:

```bash
npm run lint
npm run format:check
npm run typecheck
```

`npm test` jeszcze nie istnieje. W tabeli Tests wpisz N/A i zdanie: skrypt dojdzie w etapie 1. To jedyne dozwolone N/A dla testów.

Gdy lint, Prettier albo typecheck spadną, napraw przyczynę zanim zaczniesz etap 1. Nie zmieniaj reguł, żeby wynik był zielony. Błąd spoza zakresu, którego nie da się naprawić bez ruszania produktu, opisz jako baseline i nie zaczynaj etapu 1, dopóki nie wiadomo, jak przestanie blokować bramkę.

- [ ] **Krok 5. Handoff**

`docs/superpowers/handoffs/00-infrastructure.md` z tabelą statusów, wersjami pakietów i informacją, czy screenshot oraz DevTools się udały. Wypełnij pola Git z szablonu wynikiem poleceń.

- [ ] **Krok 6. Commit i PR**

Przejrzyj `git diff --staged`. Commit skryptu: `chore(infra): add prettier check script`. Handoff idzie commitem `docs(handoff): record infrastructure verification` po rzeczywistych checkach. Integracja według sekcji 12. Nie scalaj.

## Acceptance criteria

- `expo-mcp` i `start:mcp` zostały potwierdzone, a nie założone drugi raz.
- `npm run format:check` istnieje i jest sprawdzeniem, nie zapisem.
- Jest jeden serwer Expo MCP. Lokalny iOS Simulator wykonał screenshot, a `open_devtools` się otworzyło.
- Lint, Prettier i typecheck mają kod 0 albo etap 1 się nie zaczyna.
- Handoff nie oznacza PASS dla komendy, która nie została uruchomiona.
- Praca jest na `chore/00-infrastructure`. Przy remote PR do `feature/autofixer-mvp` jest otwarty. Bez remote handoff ma status `czeka na akceptację`. Link nie jest wymyślony.
- Handoff ma branch, branch bazowy, commity, link do PR, status PR i SHA merge albo `brak`.

## Verification

Komendy z kroku 3 i 4. Ich kody wyjścia są treścią handoffu.

## Expected outcome

Da się uruchomić szablon na iOS Simulatorze z lokalnym MCP i przejść trzy istniejące checki jakości. Testów jeszcze nie ma.

## Handoff

Etap 1 czyta ten handoff i sekcję 12 planu. Startuje dopiero, gdy commity tego etapu są na `feature/autofixer-mvp`. Nie instaluje ponownie `expo-mcp` i nie zmienia `start:mcp`. Dodaje Jesta, a potem każdy ukończony krok zamyka pełną bramką, łącznie z `npm test`.
