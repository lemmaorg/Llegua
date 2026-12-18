# Chess Openings Trainer

A chess openings trainer that runs in the browser, in one HTML file. Learn named openings move by move with the reason for each move, then drill your own repertoire (Nimzo-Larsen 1.b3 as White; Modern, Pirc and King's Indian setups as Black). Wrong moves get shown why they fail, with Stockfish replying.

**To use it:** open `index.html` in a browser. It loads Stockfish 10 and fonts from public CDNs, so it needs an internet connection.

## What's in this folder

| Path | What it is |
|---|---|
| `index.html` | The built app. This is the file you open or host (GitHub Pages works) |
| `src/template.html` | The app's HTML, CSS and JS, before the data is put in |
| `src/openings.js` | The named openings library |
| `src/reps.js` | Your repertoire trees (generated from `src/spec/`) |
| `src/spec/*.txt` | Repertoire written as indented move lists: `move | reason`, opponent moves carry a weight |
| `vendor/chess.js` | chess.js 1.0.0 (BSD-2-Clause, Jeff Hlywa), inlined into the build |
| `build.js` | Puts template + chess.js + data together into `index.html` |
| `tools/` | Checks used while building: legality checks, engine checks, simulated play |

## Build

Needs Node.js 18 or newer. The build itself has no dependencies:

```bash
npm run build     # rebuilds index.html from src/
```

After editing a repertoire in `src/spec/`, regenerate `src/reps.js` first:

```bash
node tools/gen_reps2.js src/reps.js src/spec src/reps.js
npm install       # only needed for the checks in tools/
npm run verify    # every move in the repertoire is legal
```

## Licence

No licence chosen yet. chess.js keeps its BSD-2-Clause licence (header in `vendor/chess.js`). Stockfish is GPL and is loaded from a CDN, not included here.
