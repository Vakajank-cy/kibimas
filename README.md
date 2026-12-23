<p align="center"><img src="assets/icon.png" width="120" alt="FishBite icon"></p>

<h1 align="center">FishBite</h1>

<p align="center"><b>A fishing app: bite forecast, fishing spots, catch log and fish guide.</b><br>
In Lithuanian, English and Russian. Free and open source. Your data stays on your device.</p>

<p align="center">
  <a href="https://vakajank-cy.github.io/kibimas/">Open in the browser</a> ·
  <a href="https://github.com/Vakajank-cy/kibimas/releases/latest">Download</a>
</p>

<p align="center">
  <img src="docs/today.png" width="260" alt="Bite forecast">
  <img src="docs/catches.png" width="260" alt="Catch log and statistics">
  <img src="docs/fish.png" width="260" alt="Fish guide">
</p>

## What it does

1. **Bite index (0–100) for 7 days**, worked out from air pressure and how fast it changes, wind, rain, clouds, temperature, the sun and the moon.
2. **Bite through the day**: a bar for every hour, so you can see the best hours at a glance.
3. **Best time**: the best 3-hour stretch of each day.
4. **Why**: the reasons behind the score (for example "stable pressure", "wind too strong").
5. **Moon periods (solunar)**: major periods (moon overhead and underfoot) and minor periods (moonrise and moonset).
6. **Moon phase** with how much of the moon is lit.
7. **Sunrise and sunset**.
8. **Weather**: pressure and its trend, wind speed, gusts and direction (compass), air temperature, rain and clouds.
9. **Any place**: search a town or lake, or use your GPS location.
10. **Map of your spots**: mark spots, add notes, get the forecast or directions for a spot.
11. **Catch log**: fish, weight, length, bait, method, spot, time, released or kept, notes and a photo. The weather and moon at that moment are saved automatically.
12. **Statistics**: number of fish, total kg, biggest fish, fish by species, best baits, best hours, number of trips.
13. **Personal records** for every species.
14. **Fishing session**: a timer and a quick "+ Caught one" button while you fish.
15. **Fish guide**: 24 fish of Lithuania with names in three languages, Latin names, best months, baits, where they live and tips. "In season now" shows what to fish for.
16. **Knots**: step-by-step guides for 5 fishing knots.
17. **Gear checklist** so you do not forget anything.
18. **Export and import**: JSON backup and CSV for Excel or Google Sheets.
19. **Three languages** (LT, EN, RU) and a **dark mode** that follows your phone.

The forecast is a guess from the weather, sun and moon: fish do not always read forecasts.
Fishing rules (closed seasons, minimum sizes, licences) change, so check the rules in force before you go (in Lithuania: [am.lrv.lt](https://am.lrv.lt)).

## Download

| Device | File |
| --- | --- |
| Any browser | [vakajank-cy.github.io/kibimas](https://vakajank-cy.github.io/kibimas/) or `FishBite.html` |
| Android | `FishBite.apk` |
| iPhone | `FishBite.ipa` (install with AltStore or Sideloadly) |
| Windows | `FishBite-Setup-…exe` (installer) or `…portable.exe` |
| Mac | `.dmg` (arm64 = Apple chip, x64 = Intel) |
| Linux | `.AppImage` or `.deb` |

All files are on the [latest release](https://github.com/Vakajank-cy/kibimas/releases/latest), and in [my App Store](https://vakajank-cy.github.io/vakajank-cy-github-io/store/).

## How it works

- One HTML page (`src/index.html`, `src/app.js`, `src/data.js`). `python3 build.py` puts everything, including [Leaflet](https://leafletjs.com) and [SunCalc](https://github.com/mourner/suncalc), into `dist/index.html`.
- Weather and place search: [Open-Meteo](https://open-meteo.com) (free, no key). Map: [OpenStreetMap](https://www.openstreetmap.org).
- Catches with photos are kept in the browser's IndexedDB; spots and settings in localStorage.
- The release workflow turns the page into apps for every device with [Nova Setup's web app builder](https://github.com/Vakajank-cy/nova-setup).

```bash
npm install          # Leaflet and SunCalc
python3 build.py     # dist/index.html
```

## Lietuviškai

**FishBite** – programėlė žvejams: kibimo prognozė 7 dienoms, geriausios valandos, mėnulio fazės, žvejybos vietų žemėlapis, laimikių dienoraštis su nuotraukomis ir statistika, 24 Lietuvos žuvų vadovas, mazgai ir daiktų sąrašas. Veikia telefone, kompiuteryje ir naršyklėje, lietuvių, anglų ir rusų kalbomis.

## License

[MIT](LICENSE) © 2026 Vakaris Jonas Jankauskas
