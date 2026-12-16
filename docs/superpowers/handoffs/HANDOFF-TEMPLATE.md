# Handoff — etap {N}: {nazwa}

Zapisz ten raport jako `docs/superpowers/handoffs/{nn}-{slug}.md`. Zastąp nawiasy treścią. Usuń instrukcje z nawiasów klamrowych. Pisz po polsku. Identyfikatory zostaw po angielsku.

Nie wklejaj sekretów, tokenów ani zawartości AsyncStorage z prawdziwym VIN-em wpisanym poza testem. Z `gh auth status` nie kopiuj linii z tokenem.

Pola Git wypełnij wynikiem poleceń z tego repozytorium. Gdy PR nie powstał, link to `brak`. Nie wpisuj wymyślonego URL ani wymyślonego SHA. Brak remote nie jest błędem: status to `czeka na akceptację`, a integracja czeka na użytkownika.

## Git

- Branch: {wynik `git branch --show-current` w worktree etapu}
- Branch bazowy: {gałąź, z której powstał ten branch; dla etapów MVP: `feature/autofixer-mvp`}
- Commity: {wynik `git log --oneline <branch-bazowy>..HEAD`; gdy nie ma commitów: brak}
- PR: {URL wypisany przez `gh pr create`, albo `brak`}
- Status PR: {`open`, `merged`, `czeka na akceptację` albo `blocked`}
- SHA merge commita: {SHA commita scalającego na gałęzi bazowej, albo `brak`, gdy etap nie jest scalony}

`czeka na akceptację` oznacza, że commity są na branchu etapu, a PR nie powstał, bo nie ma remote. Nie scalaj wtedy sam. `blocked` zostaw na sytuację, w której remote jest, ale nie da się otworzyć PR, bo brakuje `gh` albo logowania. W notatkach napisz, czego zabrakło.

## Completed

{Co zostało zrobione, w punktach odpowiadających zadaniom briefu. Przy każdym: done albo nie.}

## Files changed

{Lista dodanych i zmodyfikowanych plików. Przy każdym jedno zdanie, co w nim jest.}

## Implementation decisions

{Decyzje podjęte w ramach briefu. Nie dopisuj tu zmian produktu. Jeśli brief coś rozstrzygał, powtórz tylko to, co okazało się inne w zainstalowanej wersji biblioteki.}

## Interfaces and contracts

{Komponenty, typy, akcje store’ów i ścieżki, z których następny etap naprawdę może korzystać. Podaj sygnatury, które powstały.}

## Verification

{Komendy, kod wyjścia i wynik. Oddziel „przeszło” od „nie uruchamiałem”. Nie pisz PASS, jeśli komenda nie poszła albo kod wyjścia nie był 0.}

| Check                    | Status            |
| ------------------------ | ----------------- |
| ESLint                   | PASS / FAIL       |
| Prettier                 | PASS / FAIL       |
| TypeScript               | PASS / FAIL       |
| Tests                    | PASS / FAIL       |
| Expo MCP UI verification | PASS / FAIL / N/A |

{Dla UI dopisz, który ekran był na iOS Simulatorze, jakie testID zostały stuknięte i co widać na screenshocie. Jeśli symulator albo lokalne narzędzia MCP nie działały, status to FAIL i jest opis blokady. Nie wpisuj PASS z oględzin kodu.}

## Known issues

{Rzeczy z briefu, które nie działają. Przy każdej: objaw, plik i co następny etap ma z tym zrobić. Gdy wszystko z briefu działa, napisz to wprost.}

## Deviations

{Odstępstwa od briefu. Przy każdym: powód. Brak odstępstw zapisz wprost.}

## Notatki dla kolejnego agenta

{To jest notatka o rzeczywistym stanie, nie skrót briefu.}

- Repo: na jakim branchu leży ten handoff, czy katalog główny został na gałęzi stabilnej, czy remote istnieje, jak nazywa się gałąź stabilna sprawdzona w tej sesji.
- Scalenie: czy etap czeka na akceptację, ma otwarty PR, czy commity są już na `feature/autofixer-mvp`. Podaj SHA, które sam odczytałeś. Następny etap nie startuje, dopóki tych commitów tam nie ma.
- Decyzje techniczne, które wynikły z kodu albo z zainstalowanej biblioteki i których nie widać w samym diffie.
- Problemy i blokery, w tym brak remote, brak `gh`, brak logowania `gh`, niedziałający symulator.
- Zadania, które zostały, w tym PR końcowy do gałęzi stabilnej po etapie 4.
- Pliki, których następny agent nie przebudowuje, i pliki-pułapki.

Etap 4 jest obowiązkowy, dopóki ten handoff nie jest handoffem etapu 4.
