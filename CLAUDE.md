# Chess Openings Trainer: notes for Claude Code

Single-file browser app. Owner: Steven, working on his chess openings.

## Layout
- `src/template.html`: UI, styles and app logic. Has three placeholders that `build.js` fills: `<!--CHESSJS-->`, `<!--REPS-->`, `<!--OPENINGS-->`.
- `src/openings.js` (`OPENINGS`) and `src/reps.js` (`REPS`): data. Both end with `if (typeof module !== "undefined") module.exports = ...;` so Node tools can require them; build.js strips that line.
- `src/spec/*.txt`: the source of truth for the repertoires. Two spaces of indent per ply. User moves have no weight; opponent moves have a weight and exactly one child. `node tools/gen_reps2.js src/reps.js src/spec src/reps.js` re-parses all four specs into `src/reps.js`, keeping names and intros. (`gen_reps.js` is the older first version.)
- `vendor/chess.js`: chess.js 1.0.0 CJS build, wrapped as `ChessLib` in the page.
- Stockfish 10 runs in a Web Worker loaded from jsdelivr.

## Build and check
- `npm run build` writes `index.html`. Commit the built `index.html` too, so the app works straight from the repo or GitHub Pages.
- `npm install` then `npm run verify` checks move legality. `tools/engcheck2.js` compares repertoire moves with Stockfish; `tools/sim*.js` drive the built page in jsdom (pass the path to `index.html`).

## Conventions
- Every move gets a short plain-English reason. Keep the move explanations accurate; check new lines with verify and engcheck before calling them done.
