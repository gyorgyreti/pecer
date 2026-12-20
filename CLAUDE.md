# Útmutató AI-nak a Pecér weboldal szerkesztéséhez

Magyar nyelvű statikus oldal (Eleventy 3, Nunjucks + Markdown). A `main` ágra pusholt változást a `.github/workflows/deploy.yml` automatikusan közzéteszi GitHub Pages-re. Minden tartalom magyarul készül, közvetlen, barátságos hangon (tegezve).

## Események

Két fajta van:

- **Évről évre visszatérő események** (határjárás, majális, Pincesor parádé, adventi gyertyagyújtás): `src/esemenyek/nev.md`, mezők: `title`, `idoszak` (mikor szokott lenni), `sorrend`, `leiras` (1 mondat a kártyára), `borito`, `kepek` (lista: `kep`, `felirat`).
- **Konkrét meghívó** egy adott alkalomra: `src/esemenyek/meghivok/ÉÉÉÉ-HH-NN-nev.md`, mezők: `title`, `date`, `ido`, `helyszin`, `leiras`, `borito`, `kepek`. A jövőbeli meghívók a főoldalon és az Események oldal tetején „Közelgő” címmel jelennek meg (építéskor dől el, a workflow hetente újraépít).

Képek: `src/img/esemenyek/<nev>/` vagy `src/img/galeria/`, 1200-1600 px széles JPG (építéskor az eleventy-img automatikusan készít belőlük kisebb WebP/JPG változatokat; a betűtípusok a `src/fonts`-ból töltődnek, ne tegyél vissza Google Fonts linket). Az útvonalak `/img/...` alakúak; esetleges alútvonalat az Eleventy HtmlBasePlugin teszi hozzá (az oldal a https://pecer.hu címen fut, alútvonal nélkül). Ne vegyél át képet a Facebook-csoportból, csak amit a felhasználó maga küld. Fotókon a neveket és rendszámokat mosd el.

## Sajtómegjelenés

`src/_data/megjelenesek.json` `cikkek` listájába (cim, forras, datum, leiras, url), a követőparamétereket (pl. `fbclid`) hagyd le a linkről. A főoldal „Rólunk írták” része mutatja.

## Szabályok

- Forráshivatkozás a szövegben: `[3]` vagy `[9] [11]` alakban, a „## Források” számozott listájára; építéskor felső indexes link lesz belőle.
- Ne találj ki tényeket a Pecér történetéről. Ami nincs forrással alátámasztva, azt `<span class="ellenorizendo">…</span>` jelöléssel írd, a kitalált példatartalmat `minta: true`-val.
- A Facebook-csoport zárt, ne linkeld és ne emeld ki, legfeljebb említsd meg. Kapcsolat: a `site.email` cím.
- Mások személyes adatait (telefonszám, cím) csak akkor tedd ki, ha a felhasználó kifejezetten kéri.
- A Pages CMS beállítása a `.pages.yml`-ben van; új mezőnél azt is frissítsd.
- Push előtt futtasd: `npm run build`.
