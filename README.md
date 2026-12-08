# Beaufort Castle and the Lower Litani Valley

Maps, stories and satellite pictures of Beaufort Castle and the Lower Litani Valley in the 2026 war, from the
investigations of [Green Southerners](https://greensoutherners.org), published to be embedded in articles.

Site: https://greensoutherners.github.io/website-components/

Plain HTML and JavaScript with no build step, served by GitHub Pages. The figures are statistics (records
counted by week and by town; in the Lower Litani Valley, by week and by the municipality that holds each
record's published location), never records, and each investigation holds only the municipalities it is about.
The records themselves are available from Green Southerners on request:
https://greensoutherners.org/contact-us

## Layout

- `common/`: what every investigation uses: the styles and scripts (`common/assets/`), the map, chart and 3D
  libraries (`common/assets/vendor/`), the wildlife pictures (`common/assets/eco/`) and the embeds
  (`common/embed/`): a picture pair, a time-lapse, a story on the map, and `host.js`, which sizes a frame to
  what it shows.
- `castle/`: Beaufort Castle: the investigation (`index.html`), its database (`platform.html`), the castle in
  3D (`castle3d.html`), its pictures (`assets/`) and its data (`data/`).
- `litani/`: The Lower Litani Valley from Khardali to Qaaqaiyet al-Jisr: the investigation, its database, its pictures and its data.

An embed is told which investigation it shows by its address: `common/embed/pair.html?site=castle&src=assets/castle-pair.json`
reads `castle/assets/castle-pair.json`. A page of an investigation names its folder on its `<html>` element
(`data-site`, and `data-places` for the municipalities its database keeps). Another investigation is another
folder beside these, with nothing in `common/` changed.

A database shows only the categories its investigation's data hold (the statistics files its `data/meta.json`
lists), and draws the layers that file declares under `layers` (an outline, an area or a picture on the map,
each with its credit); `on` lists the layers it opens with. The Lower Litani Valley holds fires, white
phosphorus attacks and detonations, and no displacement orders; it declares its study area, and where they are
documented its road construction and earthworks and its vegetation index decline, and opens with the river.

## Components

**Beaufort Castle and the ground around it** ([the whole investigation](https://greensoutherners.github.io/website-components/castle/index.html))

- [The investigation, step by step on the map](https://greensoutherners.github.io/website-components/common/embed/story.html?site=castle&story=beaufort), height 880 px, at most 85% of the screen
- [The castle and its villages on high-resolution pictures, before the war and in 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=castle&src=assets/sharp/set.json), height 1080 px, at most 85% of the screen
- [The castle and its villages, November 2025 and November 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=castle&src=assets/area.json), height 1040 px, at most 85% of the screen
- [The castle and its villages, every clear Sentinel-2 pass, February to November 2026](https://greensoutherners.github.io/website-components/common/embed/lapse.html?site=castle&src=assets/timeline/frames.json), height 1000 px, at most 85% of the screen
- [The castle, 28 July and 2 August 2026: the night of 31 July](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=castle&src=assets/night-0731.json), height 1000 px, at most 85% of the screen
- [The castle from above, July 2023 and September 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=castle&src=assets/castle-pair.json), height 1040 px, at most 85% of the screen
- [Beaufort Castle in 3D](https://greensoutherners.github.io/website-components/castle/castle3d.html), height 620 px, at most 85% of the screen
- [The database, on the places of this investigation](https://greensoutherners.github.io/website-components/castle/platform.html?embed=1&focus=beaufort), height 940 px, at most 85% of the screen
- [View from Beaufort Castle, 2006 (Wikimedia Commons, CC BY-SA 2.0)](https://greensoutherners.github.io/website-components/castle/assets/photos/beaufort-castle-view.jpg)

**The Lower Litani Valley from Khardali to Qaaqaiyet al-Jisr** ([the whole investigation](https://greensoutherners.github.io/website-components/litani/index.html))

- [The Lower Litani Valley from Khardali to Qaaqaiyet al-Jisr, 27 September 2023 and 23 October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/study-area.json), height 1000 px, at most 85% of the screen
- [Vegetation index decline, Khardali to Qaaqaiyet al-Jisr, 21 October 2024 to 16 October 2025 and 16 October 2025 to 23 October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/vegetation-index.json), height 900 px, at most 85% of the screen
- [Sentinel-2 Scene Classification, 21 October 2025 and 23 October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/scl.json), height 900 px, at most 85% of the screen
- [Monthly Sentinel-2 observations of the Lower Litani Valley, October 2025 to October 2026](https://greensoutherners.github.io/website-components/common/embed/lapse.html?site=litani&src=assets/timeline-study/frames.json), height 1080 px, at most 85% of the screen
- [The Khardali to Beaufort Castle Sector, 27 September 2023 and 23 October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/sector-khardali.json), height 1080 px, at most 85% of the screen
- [The Valley beneath Beaufort Castle, 21 October 2025 and 23 October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/sector-beaufort.json), height 1080 px, at most 85% of the screen
- [The Southern Riverbank and Adjacent Slopes, 27 September 2023 and 23 October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/sector-south.json), height 670 px, at most 85% of the screen
- [The River from Deir Siryan to Zawtar El Sharqiyeh, 21 October 2025 and 23 October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/sector-zawtar.json), height 1080 px, at most 85% of the screen
- [Environmental and Landscape Changes at Aalmane, 21 October 2025 and 23 October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/sector-aalmane.json), height 1080 px, at most 85% of the screen
- [Downstream of Zawtar, 27 September 2023 and 23 October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/sector-downstream.json), height 750 px, at most 85% of the screen
- [Zawtar El Sharqiyeh above the Litani on a high-resolution picture, before the war and on 25 October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/zawtar-sharp.json), height 1000 px, at most 85% of the screen
- [From Et Taibeh down to the Litani, September 2023 and October 2026](https://greensoutherners.github.io/website-components/common/embed/pair.html?site=litani&src=assets/taibeh-road.json), height 1040 px, at most 85% of the screen
- [From Et Taibeh down to the Litani, September 2023 to October 2026](https://greensoutherners.github.io/website-components/common/embed/lapse.html?site=litani&src=assets/taibeh-road/frames.json), height 1080 px, at most 85% of the screen
- [The database, on the places of this investigation](https://greensoutherners.github.io/website-components/litani/platform.html?embed=1&focus=litani), height 940 px, at most 85% of the screen
- [Reference map of the study area, in English](https://greensoutherners.github.io/website-components/litani/assets/reference-map-en.jpg)
- [Reference map of the study area, in Arabic](https://greensoutherners.github.io/website-components/litani/assets/reference-map-ar.jpg)
- [Canal 800 and the Yellow Line, the project's map of the works, May 2026, with an English legend](https://greensoutherners.github.io/website-components/litani/assets/canal800-en.jpg)
- [Canal 800 and the Yellow Line, the project's map of the works, May 2026, as supplied, with its Arabic legend](https://greensoutherners.github.io/website-components/litani/assets/canal800-ar.jpg)
- [The study area on the Canal 800 sheet of May 2026, with an English legend](https://greensoutherners.github.io/website-components/litani/assets/canal800-study-area-en.jpg)
- [The valley down to the Litani, 6 August 2022 (photo: Green Southerners)](https://greensoutherners.github.io/website-components/litani/assets/photos/litani-2022-valley.jpg)
- [The Litani River against the sun, 6 August 2022 (photo: Green Southerners)](https://greensoutherners.github.io/website-components/litani/assets/photos/litani-2022-sun.jpg)
- [A willow trunk standing in the Litani, 6 August 2022 (photo: Green Southerners)](https://greensoutherners.github.io/website-components/litani/assets/photos/litani-2022-willow.jpg)
- [A damselfly over the Litani, 6 August 2022 (photo: Green Southerners)](https://greensoutherners.github.io/website-components/litani/assets/photos/litani-2022-damselfly.jpg)
- [Reeds in the Litani's current, 6 August 2022 (photo: Green Southerners)](https://greensoutherners.github.io/website-components/litani/assets/photos/litani-2022-reeds.jpg)
- [A frog in the Litani's shallows, 6 August 2022 (photo: Green Southerners)](https://greensoutherners.github.io/website-components/litani/assets/photos/litani-2022-frog.jpg)

Embed codes for each are on the [catalogue page](https://greensoutherners.github.io/website-components/). Add
`common/embed/host.js` once to a page that holds the frames so that each takes the height of what it shows.

## Sources and licences

Municipal boundaries: OCHA Lebanon, Common Operational Dataset. Imagery and burn scars: Copernicus Sentinel-2.
Sharp imagery: OnGeo Intelligence. The Litani, water, places and Beaufort Castle: OpenStreetMap contributors
(ODbL). The study area of the Lower Litani Valley: Green Southerners, from the Litani in OpenStreetMap (HDX).
Vegetation index decline: Copernicus Sentinel-2 Level-2A, on the index and threshold of Esri's Sentinel-2
Explorer (ArcGIS Living Atlas). The reference map of the study area names its own sources on the picture. Base
maps: OpenFreeMap, Esri World Imagery, AWS terrain tiles. Photos: Wikimedia Commons and Green Southerners,
credited in `castle/assets/photos/credits.json` and `litani/assets/photos/credits.json`. Vendored libraries
and their licences: `common/assets/vendor/README.md`. Code: MIT (`LICENSE`).
