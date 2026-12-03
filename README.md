# Austin TV — World Foundation

Bilingual React + Vite visual prototype for Austin TV (Mexico City).

## Run
```bash
npm ci
npm run dev
npm run build
```

## Browser checks

```bash
npm run build
npx playwright install chromium
npm test
```

The suite serves the production build on loopback and checks both languages, responsive layout, keyboard navigation, the FAQ, Web Audio and accessibility with axe.

## Music sources

The music section shows selected releases and links to the band's Bandcamp pages.

| Release | Original year | Release date source |
| --- | --- | --- |
| La Última Noche Del Mundo | 2003 | [Apple Music](https://music.apple.com/us/album/la-%C3%BAltima-noche-del-mundo/1738102262) |
| Fontana Bella | 2007 | [Apple Music](https://music.apple.com/us/album/fontana-bella/1737566677) |
| Rizoma | 2023 | [Austin TV Bandcamp](https://austin-tv.bandcamp.com/album/rizoma) |

The [band's Bandcamp catalog](https://austin-tv.bandcamp.com/music) links to its [Instagram profile](https://www.instagram.com/austin_tv/).

## Status
**Prototype, not a verified production app.** The hero uses CSS artwork because licensed band photography and custom font files were not available. The sound lab plays original synthesized demo tones, not Austin TV recordings. Merch checkout, uploads, downloads and AI inference are intentionally not active until permissions, backend and payment credentials are verified. No unconfirmed concerts are listed.

## Vercel
Import this repository, framework Vite, build `npm run build`, output `dist`. SPA rewrite is in `vercel.json`.

## Next
Independent review and release approval are pending. Hero photography, archive media and commercial features require separate approval.
