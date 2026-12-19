# Útmutató AI-nak a Pecér weboldal szerkesztéséhez

Magyar nyelvű statikus oldal (Eleventy 3, Nunjucks + Markdown). A `main` ágra pusholt változást a `.github/workflows/deploy.yml` automatikusan közzéteszi GitHub Pages-re. Minden tartalom magyarul készül, közvetlen, barátságos hangon (tegezve).

## Új rendezvény / meghívó

1. Fájl: `src/rendezvenyek/ÉÉÉÉ-HH-NN-rovid-ekezet-nelkuli-nev.md` (a dátum előtag a fájlnévben a rendezés miatt van, az URL-ből kimarad).
2. Front matter mezők: `title`, `date` (ÉÉÉÉ-HH-NN), `ido`, `helyszin`, `leiras` (1 mondat a kártyára), `borito` (kép útvonala), `kepek` (lista: `kep`, `felirat`), és csak kitalált tartalomnál `minta: true`.
3. Képek: `src/img/rendezvenyek/<rendezveny-neve>/` mappába. Nagy fotókat érdemes 1600 px szélesre kicsinyíteni, JPG-ben.
4. Az útvonalak `/img/...` alakúak; az alútvonalat (pl. `/pecer/`) az Eleventy HtmlBasePlugin automatikusan hozzáteszi, ne írd bele kézzel.
5. A közelgő/korábbi besorolás építéskor dől el (a workflow hetente újraépít).

## Pince / társaság

`src/pincek/nev.md`, mezők: `title`, `tipus` (Borospince, Baráti társaság, Borosgazda, Telek, Egyéb), `leiras`, `kep`, `kapcsolat`, `minta`.

## Szabályok

- Ne találj ki tényeket a Pecér történetéről. Ami nincs forrással alátámasztva, azt `<span class="ellenorizendo">…</span>` jelöléssel írd, a kitalált példatartalmat `minta: true`-val.
- Mások személyes adatait (telefonszám, cím) csak akkor tedd ki, ha a felhasználó kifejezetten kéri.
- A Pages CMS beállítása a `.pages.yml`-ben van; új mezőnél azt is frissítsd.
- Push előtt futtasd: `npm run build`.
