---
layout: layouts/oldal.njk
title: Elérhetőség
alcim: Merre van a Pecér, és hogyan érhetsz el minket
leiras: "Hogyan juthatsz el a Pecér-völgybe Miskolc-Diósgyőrben: térkép a völgy keresztjéhez, útvonaltervezés és kapcsolat."
---

## Kapcsolat

Ha kérdésed van, vagy szívesen megosztanál egy régi fotót, történetet a völgyről, írj e-mailt.


{%- if site.email %}
- E-mail: [{{ site.email }}](mailto:{{ site.email }})
{%- endif %}
{%- if site.telefon %}
- Telefon: {{ site.telefon }}
{%- endif %}

A telek- és pincetulajdonosoknak van egy zárt Facebook-csoportjuk is, ahol a völgy közös ügyeit intézik.

## Megközelítés

<figure class="kep-jobb">
  <img src="/img/galeria/kereszt-telen.jpg" alt="Fakereszt a havas völgyben, rajta az „Isten óvd a Pecért” felirat" width="1200" height="1604" loading="lazy" sizes="(max-width: 700px) 100vw, 360px">
  <figcaption>A kereszt télen</figcaption>
</figure>

A Pecér Miskolc-Diósgyőrben, a Pecérvölgyben található. Találkozási pontnak a völgyben álló **keresztet** ajánljuk, ezt mindenki ismeri (Pecérvölgy 2 környéke, a Pecér dűlő és a Pecérvölgy utca találkozásánál).

A keresztet 2023. április 22-én, az első Pecér napon szentelték fel, azóta a völgy közös programjai is innen szoktak indulni.

<div class="terkep">
  <iframe title="Térkép: a kereszt a Pecérvölgyben" src="https://www.openstreetmap.org/export/embed.html?bbox={{ site.kereszt_lon - 0.006 }}%2C{{ site.kereszt_lat - 0.003 }}%2C{{ site.kereszt_lon + 0.006 }}%2C{{ site.kereszt_lat + 0.003 }}&amp;layer=mapnik&amp;marker={{ site.kereszt_lat }}%2C{{ site.kereszt_lon }}" loading="lazy"></iframe>
  <p class="kicsi">A jelölő a keresztet mutatja. <a href="https://www.google.com/maps/dir/?api=1&amp;destination={{ site.kereszt_lat }},{{ site.kereszt_lon }}">Útvonaltervezés (Google Térkép)</a> · <a href="https://www.openstreetmap.org/?mlat={{ site.kereszt_lat }}&amp;mlon={{ site.kereszt_lon }}#map=17/{{ site.kereszt_lat }}/{{ site.kereszt_lon }}">OpenStreetMap</a></p>
</div>
