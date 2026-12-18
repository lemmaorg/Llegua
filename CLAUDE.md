# Llegua (chess openings trainer): notes for Claude Code

Single-file browser app for any chess player: an openings library plus a pick-your-own repertoire. Not built around one person's repertoire.

## Layout
- `src/spec/*.txt`: the source of truth. One opening per file: `#name`, `#side` (w|b), `#group`, `#intro` headers, then the tree. Two spaces of indent per ply. Learner moves have no weight; opponent moves have a weight and exactly one learner move under them. Lines end on a learner move. The format is documented in README.md.
- `tools/gen_lib.js` turns all specs into `src/library.js` (`LIBRARY`). The allowed groups and their order are in its `GROUPS` list.
- `src/template.html`: UI, styles and app logic. `build.js` fills `<!--CHESSJS-->` and `<!--LIBRARY-->`.
- The localStorage key stays `chess-openings-v1` (from before the app was named Llegua) so existing progress isn't lost.
- The player's repertoire (`store.mine = {w:[ids], b:[ids]}` in localStorage `chess-openings-v1`) is merged into one tree at runtime (`combine`/`mergeU`). Two openings clash when they give different learner moves in the same position; `addMine` refuses those. `COMMON` lists the first moves a repertoire should answer, for the gap note.
- Progress (`store.rep`) is keyed by the move path, so the same move learned in two openings counts once.
- `vendor/chess.js`: chess.js 1.0.0 CJS build, wrapped as `ChessLib` in the page. Stockfish 10 runs in a Web Worker loaded from jsdelivr.

## Build and check
- `npm run build` writes `src/library.js` and `index.html`. Commit the built `index.html` too, so the app works straight from the repo or GitHub Pages.
- `npm install`, then `npm run verify` (legality), `node tools/smoke.js` (jsdom UI test) and `node tools/engcheck.js src/library.js <ids> 0 1` (Stockfish comparison; run it sharded in parallel for many openings).

## Conventions
- Every move gets a short plain-English reason. Keep explanations accurate; check new openings with verify and engcheck before calling them done.
- Shared sublines should be identical across files, so openings that are meant to combine don't clash. Examples: the 2...d6 and 2...Nf6 answers in the 1.e4 e5 White openings; the anti-Sicilian lines (Bb5+, 2.c3, 2.Nc3) in the Black Sicilians; the non-2.Nf3 lines in Petroff and Berlin; the non-c4 lines shared by Nimzo/QID, Slav/Semi-Slav and KID/Grünfeld.
- Pairs (Nimzo + QID) each carry a one-move stub of the other's line (3.Nf3 b6 / 3.Nc3 Bb4). When combined, `mergeU` takes the fuller file's explanation for a stub.
