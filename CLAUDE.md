# Útmutató AI-nak a Pecér weboldal szerkesztéséhez

Magyar nyelvű statikus oldal (Eleventy 3, Nunjucks + Markdown). A `main` ágra pusholt változást a `.github/workflows/deploy.yml` automatikusan közzéteszi GitHub Pages-re. Minden tartalom magyarul készül, közvetlen, barátságos hangon (tegezve).

## Új esemény / meghívó

1. Fájl: `src/esemenyek/ÉÉÉÉ-HH-NN-rovid-ekezet-nelkuli-nev.md` (a dátum előtag a fájlnévben a rendezés miatt van, az URL-ből kimarad).
2. Front matter mezők: `title`, `date` (ÉÉÉÉ-HH-NN), `ido`, `helyszin`, `leiras` (1 mondat a kártyára), `borito` (kép útvonala), `kepek` (lista: `kep`, `felirat`), és csak kitalált tartalomnál `minta: true`.
3. Képek: `src/img/esemenyek/<esemeny-neve>/` mappába. Nagy fotókat érdemes 1600 px szélesre kicsinyíteni, JPG-ben.
4. Az útvonalak `/img/...` alakúak; az alútvonalat (pl. `/pecer/`) az Eleventy HtmlBasePlugin automatikusan hozzáteszi, ne írd bele kézzel.
5. A közelgő/korábbi besorolás építéskor dől el (a workflow hetente újraépít).

## Sajtómegjelenés

`src/_data/megjelenesek.json` `cikkek` listájába (cim, forras, datum, leiras, url), a követőparamétereket (pl. `fbclid`) hagyd le a linkről. A főoldal „Rólunk írták” része mutatja.

## Szabályok

- Ne találj ki tényeket a Pecér történetéről. Ami nincs forrással alátámasztva, azt `<span class="ellenorizendo">…</span>` jelöléssel írd, a kitalált példatartalmat `minta: true`-val.
- Mások személyes adatait (telefonszám, cím) csak akkor tedd ki, ha a felhasználó kifejezetten kéri.
- A Pages CMS beállítása a `.pages.yml`-ben van; új mezőnél azt is frissítsd.
- Push előtt futtasd: `npm run build`.
