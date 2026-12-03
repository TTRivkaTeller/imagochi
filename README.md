# Imagochi

A pocket-sized pixel house game, built as a single web page. Look after a busy home: cook dinner, wash up, tidy the couch, help five kids, then slip out to the garden for a cup of tea. Earn XP, keep the mood up, and earn a vacation at each new level.

**Play:** https://ttrivkateller.github.io/imagochi/ (or open `index.html` in any browser).

## Run it locally

No build step. Open `index.html`, or serve the folder:

    python3 -m http.server 8000

then visit http://localhost:8000

## Notes

- Everything is in `index.html`: the game, the art (drawn in code), the music and sound effects (synthesised in the browser). The only outside files are Google Fonts.
- Sound is off until you press the Sound button.
- Your level and XP are saved in your browser (localStorage).
- It can be installed like an app. On Android and desktop Chrome or Edge, press **Install app** (it appears when the browser allows it). On iPhone or iPad, use Safari's Share button, then **Add to Home Screen**. Once opened, it also works offline.
