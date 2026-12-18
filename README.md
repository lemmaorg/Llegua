# Llegua

Chess openings trainer for the browser.

A chess openings trainer that runs in the browser, in one HTML file. Pick an opening from the library and learn it move by move, with the reason for each move. Every opening branches on the opponent's common replies, so you drill your answer to each of them. Lines you miss come back sooner, like flashcards. Wrong moves get shown why they fail, with Stockfish replying.

Build your own repertoire from the library: one for White, one for Black. The app merges the openings you choose into one tree to drill, tells you when two of them clash (say, the Italian and the Scotch both answer 2...Nc6), and lists the common replies you have no answer to yet.

**To use it:** play it online at **https://lemmaorg.github.io/Llegua/**, or open `index.html` in a browser. It loads Stockfish 10 and fonts from public CDNs, so it needs an internet connection. Progress and your repertoire are saved in your browser.

![Learning the Italian Game: each move comes with its reason, and a wrong move is explained](media/learn.gif)

![Building a repertoire: openings merge, the gaps are listed, and a clashing opening is refused](media/repertoire.gif)

## The library

| Group | Openings |
|---|---|
| White, 1.e4 | Italian Game, Ruy Lopez, Scotch Game, Vienna Game, King's Gambit, Open Sicilian, Alapin Sicilian (2.c3) |
| White, 1.d4 | London System, Queen's Gambit, Catalan Opening |
| White, other | English Opening, Réti Opening, King's Indian Attack, Nimzo-Larsen Attack (1.b3) |
| Black vs 1.e4 | Caro-Kann, French, Pirc, Scandinavian, Alekhine, Petroff, Ruy Lopez Berlin, Sicilian Najdorf, Dragon, Sveshnikov and Taimanov |
| Black vs 1.d4 | King's Indian, Grünfeld, Nimzo-Indian, Queen's Indian, Slav, Semi-Slav, Modern Benoni, Dutch (Leningrad) |
| Black vs 1.c4 | Reversed Sicilian (1.c4 e5) |
| Black vs everything | Modern Defense |

Some openings cover only part of the board and are meant to be paired: the Open Sicilian or the Alapin answer 1...c5 only and sit next to a 1...e5 opening, and the Nimzo-Indian (3.Nc3) and Queen's Indian (3.Nf3) together make one complete answer to 1.d4 Nf6 2.c4 e6.

## What's in this folder

| Path | What it is |
|---|---|
| `index.html` | The built app. This is the file you open or host (GitHub Pages works) |
| `src/spec/*.txt` | One file per opening: a header, then the move tree with a reason for every move |
| `src/library.js` | All the openings, generated from `src/spec/` |
| `src/template.html` | The app's HTML, CSS and JS, before the data is put in |
| `vendor/chess.js` | chess.js 1.0.0 (BSD-2-Clause, Jeff Hlywa), inlined into the build |
| `build.js` | Puts template + chess.js + library together into `index.html` |
| `tools/` | Library generator, legality check, Stockfish check, smoke test |

## Adding an opening

Write `src/spec/<id>.txt`:

```
#name: Scotch Game
#side: w
#group: White, 1.e4
#intro: One or two sentences on the opening's idea.
e4 | Your move, then a short reason.
  e5 100 | An opponent reply: the move, a weight for how often it's played, then a reason.
    Nf3 | Your answer to it.
```

Two spaces of indent per move. Your moves have no weight; every opponent reply has a weight and exactly one answer of yours under it. Lines end on one of your moves. The groups are listed in `tools/gen_lib.js`.

## Build and check

Needs Node.js 18 or newer:

```bash
npm install          # only needed for the checks
npm run build        # regenerates src/library.js and index.html
npm run verify       # every move is legal and written correctly
node tools/smoke.js  # loads the built page and drills lines, builds a repertoire, checks clashes
node tools/engcheck.js src/library.js italian,scotch 0 1   # flags moves Stockfish dislikes
```

## Licence

MIT. See [LICENSE](LICENSE). chess.js keeps its BSD-2-Clause licence (header in `vendor/chess.js`). Stockfish is GPL and is loaded from a CDN, not included here.
