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
  check(opts.filter(v => v.startsWith("lib:")).length === 13, "13 library openings in the menu (" + opts.length + " options)");
  check(!opts.some(v => v.startsWith("mine:")), "a new visitor has no repertoire yet");
  check(d.querySelectorAll("#lib .op").length === 13, "library grid shows 13 cards");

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
  check(errs.length === 0, "no page errors" + (errs.length ? ": " + errs.join(" | ") : ""));
  console.log(fails ? fails + " FAILED" : "ALL PASSED");
  process.exit(fails ? 1 : 0);
})();
