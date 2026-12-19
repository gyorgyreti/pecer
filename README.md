# Pecér weboldal

A miskolci Pecér-völgy weboldala: események, galéria és a völgy története.

Az oldal [Eleventy](https://www.11ty.dev/) segítségével készül egyszerű Markdown és JSON fájlokból, és GitHub Pages-en jelenik meg. Minden `main` ágra érkező változás után a GitHub Actions automatikusan újraépíti és közzéteszi.

## Hol mi található?

| Mit szeretnél módosítani? | Fájl / mappa |
| --- | --- |
| Évről évre visszatérő események | `src/esemenyek/nev.md` |
| Konkrét meghívók (dátummal) | `src/esemenyek/meghivok/ÉÉÉÉ-HH-NN-nev.md` |
| A völgy története | `src/tortenet.md` |
| Galéria képei | `src/_data/galeria.json` |
| Név, e-mail, telefon, Facebook | `src/_data/site.json` |
| Elérhetőség oldal | `src/elerhetoseg.md` |
| Főoldal | `src/index.njk` |
| Képek | `src/img/` (eseményképek: `src/img/esemenyek/`) |
| Kinézet | `src/css/style.css` |

A `minta: true` jelölésű bejegyzések kitalált, példa tartalmak, ezek mellett sárga **MINTA** címke látszik. Valódi tartalomra cserélés után töröld a jelölést (vagy a fájlt).

## Szerkesztés böngészőből (Pages CMS)

1. Nyisd meg a <https://app.pagescms.org> oldalt, és jelentkezz be a GitHub fiókoddal.
2. Engedélyezd a hozzáférést a `pecer` tárolóhoz.
3. A bal oldali menüben megjelennek a Események, Galéria stb. Új eseményhez kattints az „Add an entry” gombra, töltsd ki, tölts fel képet, majd mentsd.
4. Mentés után 1-2 perc múlva frissül az oldal.

## Szerkesztés AI-val

Elég megírni Claude-nak (vagy más AI-nak), hogy mit szeretnél, például: „Tegyél fel egy karácsonyi meghívót december 23-ra, 17 órától, itt a szöveg és két kép.” A `CLAUDE.md` fájl leírja az AI-nak, hogyan kell ezt megcsinálni.

## Helyi futtatás (fejlesztőknek)

```bash
npm install
npm start        # http://localhost:8080
npm run build    # a kész oldal a _site mappába kerül
```
