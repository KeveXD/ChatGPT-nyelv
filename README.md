# Nyelv · angol és német nyelvtanuló PWA

Személyre szabott, mobilra telepíthető statikus webalkalmazás magyar nyelvű tanulóknak.

- Angol: három természetes és három haladó fordítás, stílusárnyalatok, magyar magyarázat.
- Német: egyszerű A1–A2 megfogalmazások, névelők és nyelvtan.
- Szókincs és szinonimák, példamondatok magyar fordítással, böngészős felolvasás, szótár és kártyás gyakorlás.
- A demómód előre elkészített mintákat használ; tetszőleges szöveg **valódi** fordításához a ChatGPT gomb személyre szabott JSON-promptot készít. A ChatGPT válasza visszailleszthető, és az app kártyákká alakítja.
- Nincs API-kulcs, felhőbeli fordítási adattárolás vagy fizetős API-hívás. A szótár az eszköz localStorage-jában marad. A ChatGPT-be küldött szöveg a felhasználó ChatGPT-fiókjában kerül feldolgozásra.

## Futás

Helyben: `python -m http.server 8080`, majd http://localhost:8080. GitHub Pages: Settings → Pages → Deploy from a branch → main / (root). A service worker HTTPS-en vagy localhoston működik.

## Telepítés

Chrome Android / asztali Chrome: Alkalmazás telepítése. iOS Safari: Megosztás → Hozzáadás a főképernyőhöz.

## További integráció

A fizetős OpenAI-inferencia külön backenddel kapcsolható be. API-kulcsot **soha** ne helyezz a statikus oldalon, a repóban vagy a böngésző tárolójában. A jelenlegi kiadás ingyenes demót és ChatGPT-átadást kínál.
