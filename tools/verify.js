const { Chess } = require('chess.js');
const O = require(process.argv[2]);
let bad = 0;
for (const o of O) {
  const c = new Chess();
  o.moves.forEach(([san], i) => {
    try { const m = c.move(san); if (m.san !== san) { console.log(o.id, i, 'san differs', san, m.san); bad++; } }
    catch (e) { console.log(o.id, i, 'ILLEGAL', san); bad++; }
  });
  console.log(o.id, o.moves.length, 'plies', 'turn after:', c.turn(), c.fen());
}
console.log(bad ? 'ERRORS ' + bad : 'ALL OK');
