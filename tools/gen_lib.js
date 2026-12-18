// Builds src/library.js from every src/spec/*.txt file.
// Usage: node tools/gen_lib.js [specDir] [outFile]
//
// Spec format:
//   #name: Italian Game          header lines first (name, side w|b, group, intro)
//   e4 | why                      a move the learner plays: no weight
//     e5 100 | why                an opponent reply: weight, then exactly one learner move under it
// Two spaces of indent per ply. A file's id is its file name without .txt.
const fs = require("fs"), path = require("path");
const dir = process.argv[2] || path.join(__dirname, "..", "src", "spec");
const out = process.argv[3] || path.join(__dirname, "..", "src", "library.js");
const GROUPS = ["White, 1.e4", "White, 1.d4", "White, other first moves", "Black vs 1.e4", "Black vs 1.d4", "Black vs 1.c4", "Black vs everything"];

function parse(file) {
  const meta = {}, items = [];
  fs.readFileSync(path.join(dir, file), "utf8").split(/\r?\n/).forEach((l, n) => {
    if (!l.trim()) return;
    const h = l.match(/^#(\w+):\s*(.*)$/);
    if (h) { meta[h[1]] = h[2].trim(); return; }
    const sp = l.match(/^ */)[0].length;
    if (sp % 2) throw new Error(file + ":" + (n + 1) + " odd indent");
    const bar = l.indexOf(" | ");
    if (bar < 0) throw new Error(file + ":" + (n + 1) + " missing ' | why'");
    const [m, w, extra] = l.slice(0, bar).trim().split(/\s+/);
    if (extra !== undefined || (w !== undefined && !/^\d+$/.test(w))) throw new Error(file + ":" + (n + 1) + " expected 'move [weight] | why'");
    items.push({ind: sp / 2, m, w: w === undefined ? null : +w, why: l.slice(bar + 3).trim(), line: n + 1});
  });
  for (const k of ["name", "side", "group", "intro"]) if (!meta[k]) throw new Error(file + ": missing #" + k);
  if (!/^[wb]$/.test(meta.side)) throw new Error(file + ": #side must be w or b");
  if (!GROUPS.includes(meta.group)) throw new Error(file + ": unknown #group '" + meta.group + "'. Use one of: " + GROUPS.join(" / "));
  let i = 0;
  function level(ind) {
    const res = [];
    while (i < items.length && items[i].ind === ind) {
      const it = items[i++];
      const kids = i < items.length && items[i].ind === ind + 1 ? level(ind + 1) : [];
      if (i < items.length && items[i].ind > ind + 1) throw new Error(file + ":" + items[i].line + " indent jumps");
      if (it.w !== null) {
        if (kids.length !== 1 || kids[0].w !== undefined) throw new Error(file + ":" + it.line + " opponent move " + it.m + " needs exactly one learner move under it");
        res.push({m: it.m, w: it.w, why: it.why, n: kids[0]});
      } else {
        kids.forEach(k => { if (k.w === undefined) throw new Error(file + ":" + it.line + " learner move " + it.m + " has a learner move under it"); });
        res.push({m: it.m, why: it.why, r: kids});
      }
    }
    return res;
  }
  const top = level(0);
  if (i !== items.length) throw new Error(file + ":" + items[i].line + " bad indent");
  const learnerFirst = top[0].w === undefined;
  if (meta.side === "w" ? !(learnerFirst && top.length === 1) : learnerFirst) throw new Error(file + ": the tree's first move doesn't match #side " + meta.side);
  return {id: file.replace(/\.txt$/, ""), name: meta.name, side: meta.side, group: meta.group, intro: meta.intro,
    root: meta.side === "w" ? top[0] : {r: top}};
}

const LIB = fs.readdirSync(dir).filter(f => f.endsWith(".txt")).sort().map(parse)
  .sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || a.name.localeCompare(b.name));
fs.writeFileSync(out, "const LIBRARY = " + JSON.stringify(LIB, null, 1) + ";\nif (typeof module !== \"undefined\") module.exports = LIBRARY;\n");
console.log("wrote " + LIB.length + " openings: " + LIB.map(o => o.id).join(", "));
