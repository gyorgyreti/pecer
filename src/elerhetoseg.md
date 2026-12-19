---
layout: layouts/oldal.njk
title: Elérhetőség
alcim: Merre van a Pecér, és hogyan érhetsz el minket
---

<div class="figyelem">

**MINTA:** az e-mail-cím és a kapcsolattartási adatok helyőrzők, a valódiakra cserélendők.

</div>

## Írj nekünk

- E-mail: [{{ site.email }}](mailto:{{ site.email }})
{%- if site.telefon %}
- Telefon: {{ site.telefon }}
{%- endif %}
{%- if site.facebook %}
- Facebook: [{{ site.facebook }}]({{ site.facebook }})
{%- endif %}

## Megközelítés

A Pecér Miskolcon, egy völgyben található. <span class="ellenorizendo">A pontos megközelítési leírás (autóval, busszal, gyalog) és a parkolási lehetőségek még kiegészítendők.</span>

<div class="terkep">
  <iframe title="Térkép: {{ site.terkep_kereses }}" src="https://www.openstreetmap.org/export/embed.html?bbox=20.70%2C48.06%2C20.84%2C48.13&amp;layer=mapnik" loading="lazy"></iframe>
  <p class="kicsi"><a href="https://www.openstreetmap.org/search?query={{ site.terkep_kereses | urlencode }}">Keresés az OpenStreetMap-en</a> · <a href="https://www.google.com/maps/search/{{ site.terkep_kereses | urlencode }}">Google Térkép</a></p>
</div>
