const { Chess } = require('chess.js');
const R = require(process.argv[2]);
let bad=0, leaves=0, unodes=0;
function walkU(c, node, path, side, rep){ // user node
  if (c.turn()!==side){console.log(rep,'turn mismatch at',path.join(' '));bad++;}
  try{const m=c.move(node.m); if(m.san!==node.m){console.log(rep,'san',node.m,m.san);bad++;}}catch(e){console.log(rep,'ILLEGAL user',path.join(' '),node.m);bad++;return;}
  unodes++; const p=[...path,node.m];
  if(!node.r.length){leaves++;console.log(rep, p.join(' '));}
  for(const o of node.r) walkO(c,o,p,side,rep);
  c.undo();
}
function walkO(c,o,path,side,rep){
  try{const m=c.move(o.m); if(m.san!==o.m){console.log(rep,'san',o.m,m.san);bad++;}}catch(e){console.log(rep,'ILLEGAL opp',path.join(' '),o.m);bad++;return;}
  if(!o.n){console.log(rep,'opp leaf',path.join(' '),o.m);bad++;}
  else walkU(c,o.n,[...path,o.m],side,rep);
  c.undo();
}
for(const r of R){const c=new Chess(); if(r.side==='w') walkU(c,r.root,[],'w',r.id); else for(const o of r.root.r) walkO(c,o,[],'b',r.id);}
console.log('leaves',leaves,'user nodes',unodes, bad?'ERRORS '+bad:'ALL OK');
