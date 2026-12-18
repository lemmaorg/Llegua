// Checks every move in the library is legal and written in standard SAN.
// Usage: node tools/verify_reps.js [src/library.js] [--lines]
const path = require("path");
const {Chess} = require("chess.js");
const file = process.argv.slice(2).find(a => !a.startsWith("--")) || path.join(__dirname, "..", "src", "library.js");
const showLines = process.argv.includes("--lines");
const LIB = require(path.resolve(file));
let bad = 0;
const err = (id, msg) => { console.log("ERROR " + id + ": " + msg); bad++; };
for (const o of LIB) {
  let leaves = 0, moves = 0;
  const play = (c, san, p) => {
    try { const m = c.move(san); if (m.san !== san) err(o.id, "write " + m.san + " not " + san + " after " + p.join(" ")); moves++; return true; }
    catch (e) { err(o.id, "illegal " + san + " after " + (p.join(" ") || "start")); return false; }
  };
  const user = (c, u, p) => {
    if (c.turn() !== o.side) err(o.id, "learner move on the wrong turn after " + p.join(" "));
    if (!play(c, u.m, p)) return;
    const q = [...p, u.m];
    if (!u.r.length) { leaves++; if (showLines) console.log(o.id + " " + q.join(" ")); }
    const seen = new Set();
    for (const r of u.r) { if (seen.has(r.m)) err(o.id, "duplicate reply " + r.m + " after " + q.join(" ")); seen.add(r.m); opp(c, r, q); }
    c.undo();
  };
  const opp = (c, r, p) => { if (!play(c, r.m, p)) return; user(c, r.n, [...p, r.m]); c.undo(); };
  const c = new Chess();
  if (o.side === "w") user(c, o.root, []); else for (const r of o.root.r) opp(c, r, []);
  console.log(o.id.padEnd(8) + " " + String(leaves).padStart(3) + " lines, " + moves + " moves");
}
console.log(bad ? bad + " ERRORS" : "ALL OK");
process.exit(bad ? 1 : 0);
