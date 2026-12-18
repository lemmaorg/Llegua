// Smoke test of the built page in jsdom (no engine): node tools/smoke.js [index.html]
// Loads the app, plays a full line in Learn mode, builds a repertoire, checks clashes and gaps.
const {JSDOM} = require("jsdom");
const fs = require("fs"), path = require("path");
const html = fs.readFileSync(process.argv[2] || path.join(__dirname, "..", "index.html"), "utf8");
const dom = new JSDOM(html, {runScripts: "dangerously", pretendToBeVisual: true, url: "https://example.test/",
  beforeParse(w) { w.matchMedia = () => ({matches: false}); w.scrollTo = () => {}; }});
const w = dom.window, d = w.document, errs = [];
w.addEventListener("error", e => errs.push(e.message));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const $ = id => d.getElementById(id);
const click = el => el.dispatchEvent(new w.MouseEvent("click", {bubbles: true}));
let fails = 0;
const check = (ok, what) => { console.log((ok ? "ok   " : "FAIL ") + what); if (!ok) fails++; };
const choose = v => { $("op").value = v; $("op").dispatchEvent(new w.Event("change")); };
const mineText = () => $("mine").textContent;

async function playLine() { // follows the Learn-mode hints until the line ends
  for (let k = 0; k < 200; k++) {
    await sleep(100);
    if (/Line finished/.test($("step").textContent)) return true;
    const h = [...d.querySelectorAll(".sq.hint")].map(e => e.dataset.sq);
    if (h.length !== 2) continue;
    const from = h.find(sq => { const p = d.querySelector('[data-sq="' + sq + '"] .pc'); return p; });
    const to = h.find(sq => sq !== from);
    click(d.querySelector('[data-sq="' + from + '"]')); click(d.querySelector('[data-sq="' + to + '"]'));
  }
  return false;
}

(async () => {
  await sleep(300);
  const opts = [...$("op").options].map(o => o.value);
  const N = fs.readdirSync(path.join(__dirname, "..", "src", "spec")).filter(f => f.endsWith(".txt")).length;
  check(opts.filter(v => v.startsWith("lib:")).length === N, N + " library openings in the menu (" + opts.length + " options)");
  check(!opts.some(v => v.startsWith("mine:")), "a new visitor has no repertoire yet");
  check(d.querySelectorAll("#lib .op").length === N, "library grid shows " + N + " cards");

  choose("lib:french");
  check($("name").textContent === "French Defense", "French opens");
  check(await playLine(), "a French line can be played to the end with the hints");

  click(d.querySelector("[data-add=french]"));
  check([...$("op").options].some(o => o.value === "mine:b"), "French added: My Black repertoire appears");
  choose("lib:caro");
  click(d.querySelector("[data-add=caro]"));
  check(/clash/.test(mineText()) && /1\.\.\.e6/.test(mineText()), "Caro-Kann refused next to French: " + d.querySelector(".warn").textContent);
  choose("lib:kid");
  click(d.querySelector("[data-add=kid]"));
  choose("mine:b");
  check(/French Defense/.test(mineText()) && /King's Indian/.test(mineText()), "My Black repertoire lists French and King's Indian");
  check(/1\.c4/.test(mineText()) && /1\.Nf3/.test(mineText()) && !/1\.e4,/.test(mineText()), "gaps name 1.c4 and 1.Nf3 only");
  check(await playLine(), "a line of the combined repertoire can be played to the end");

  choose("lib:italian"); click(d.querySelector("[data-add=italian]"));
  choose("lib:scotch"); click(d.querySelector("[data-add=scotch]"));
  check(/3\.Bc4/.test(mineText()) && /3\.d4/.test(mineText()), "Scotch clashes with Italian: " + d.querySelector(".warn").textContent);
  choose("lib:london"); click(d.querySelector("[data-add=london]"));
  check(/move 1/.test(mineText()), "London clashes with Italian: " + d.querySelector(".warn").textContent);
  choose("mine:w");
  check(/1\.\.\.c5 \(Sicilian\)/.test(mineText()), "White gaps list the Sicilian");
  click(d.querySelector("[data-rm=italian]"));
  check($("op").value === "lib:italian" && ![...$("op").options].some(o => o.value === "mine:w"), "removing the last White opening goes back to the library");

  const saved = JSON.parse(w.localStorage.getItem("chess-openings-v1"));
  check(JSON.stringify(saved.mine) === JSON.stringify({w: [], b: ["french", "kid"]}), "repertoire saved in localStorage: " + JSON.stringify(saved.mine));

  // Openings built to pair up combine without a clash; rivals clash.
  choose("lib:italian"); click(d.querySelector("[data-add=italian]"));
  choose("lib:opensicilian"); click(d.querySelector("[data-add=opensicilian]"));
  choose("mine:w");
  check(!d.querySelector("#mine .warn") && /Open Sicilian/.test(mineText()) && !/Sicilian\)/.test(mineText()), "Italian + Open Sicilian combine, and the Sicilian gap goes away");
  check(await playLine(), "a line of the combined White repertoire can be played to the end");
  choose("mine:b"); click(d.querySelector("[data-rm=french]")); choose("mine:b"); click(d.querySelector("[data-rm=kid]"));
  choose("lib:nimzo"); click(d.querySelector("[data-add=nimzo]"));
  choose("lib:qid"); click(d.querySelector("[data-add=qid]"));
  choose("mine:b");
  check(!d.querySelector("#mine .warn") && /Nimzo/.test(mineText()) && /Queen's Indian/.test(mineText()), "Nimzo-Indian + Queen's Indian combine without a clash");
  const lines = d.getElementById("list") ? d.getElementById("list").textContent : d.body.textContent;
  check(["3.Nc3 Bb4", "3.Nf3 b6", "3.g3 d5"].every(t => lines.includes(t)), "the combined line list answers 3.Nc3, 3.Nf3 and 3.g3")
  choose("lib:revsicilian"); click(d.querySelector("[data-add=revsicilian]"));
  choose("lib:petroff"); click(d.querySelector("[data-add=petroff]"));
  choose("mine:b");
  const gapNote = ([...d.querySelectorAll("#mine .note")].find(e => /No answer yet/.test(e.textContent)) || {}).textContent || "";
  check(/1\.Nf3/.test(gapNote) && !/1\.c4/.test(gapNote), "with 1.c4 covered, the gap note names only 1.Nf3: " + gapNote);
  choose("lib:berlin"); click(d.querySelector("[data-add=berlin]"));
  check(/clash/.test(mineText()) && /2\.\.\.Nf6/.test(mineText()), "Berlin refused next to Petroff: " + (d.querySelector(".warn") || {}).textContent);
  choose("lib:dragon"); click(d.querySelector("[data-add=dragon]"));
  check(/clash/.test(mineText()), "Dragon refused next to Petroff (different answers to 1.e4): " + (d.querySelector(".warn") || {}).textContent);
  check(errs.length === 0, "no page errors" + (errs.length ? ": " + errs.join(" | ") : ""));
  console.log(fails ? fails + " FAILED" : "ALL PASSED");
  process.exit(fails ? 1 : 0);
})();
