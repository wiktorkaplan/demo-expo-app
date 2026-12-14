# Autofixer

Demo sklepu Autofixer bez konta i backendu.

## Uruchomienie

```bash
npm install
npx expo start
```

Uruchom na iOS albo Android. Web nie jest obsługiwany jako demo.

## VIN przykładowe

- `WBA8E9G50GNU12345`
- `WVWZZZ3CZWE123456`

Aplikacja nie dekoduje VIN do marki. Marka jest losowana z czterech szablonów.

## Scenariusz demo

1. Banner „Ustaw swój samochód”.
2. Dodanie pierwszego VIN i toast z wylosowaną nazwą.
3. Drugi, inny VIN dokłada kolejne auto nad poprzednim.
4. Wpisanie ponownie pierwszego VIN daje „To auto jest już zapisane” i zostawia drawer.
5. Dodanie części z karty i ze sheeta.
6. Kategoria na Szukaj.
7. Koszyk i minus przy 1.
8. Dojście do artykułów, powrót na górę, otwarcie artykułu.
9. Ubicie aplikacji i powrót aut oraz koszyka.

## Poza tą wersją

Logowanie, backend, wyniki wyszukiwania, kasa, czat, wykres i drugi drawer.

W tej wersji są: header, 36 produktów, 120 artykułów i trzy zdjęcia w sheecie produktu.

## Zdjęcia i sieć

Zdjęcia lecą z `picsum.photos`. Bez sieci zostaje szare tło, a reszta UI działa.

## Czysty start

Usuń aplikację z symulatora. Osobnego przycisku resetu nie ma.

## Testy

```bash
npm test
```
