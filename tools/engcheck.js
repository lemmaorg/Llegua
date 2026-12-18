// Compares every learner move with Stockfish. Usage: node tools/engcheck.js src/library.js id1,id2 shard nshards
const vm=require('vm'),fs=require('fs'),path=require('path');
const {Chess}=require('chess.js');
const R=require(path.resolve(process.argv[2])); const only=process.argv[3].split(','); const shard=+process.argv[4], ns=+process.argv[5];
const src=fs.readFileSync(require.resolve('stockfish.js/stockfish.js'),'utf8');
let onLine=()=>{};
const ctx={console,setTimeout,clearTimeout,Date,Math,performance:{now:()=>Date.now()},postMessage:l=>onLine(String(l)),importScripts(){},close(){},location:{href:'x'},navigator:{userAgent:'x',hardwareConcurrency:1}};
ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(src,ctx);
const send=m=>ctx.onmessage({data:m});
function search(fen,go){return new Promise(res=>{const pv={};onLine=l=>{const m=l.match(/^info .*?depth (\d+) .*?multipv (\d+) score (cp|mate) (-?\d+)(?: (upper|lower)bound)? .*? pv (\S+)/);if(m&&!m[5]){pv[m[6]]={s:m[3]==='cp'?+m[4]:(+m[4]>0?10000:-10000),d:+m[1]};}if(l.startsWith('bestmove'))res({pv,best:l.split(' ')[1]});};send('position fen '+fen);send('go '+go);});}
const jobs=[];
function uci(c,san){const m=c.move(san);c.undo();return m.from+m.to+(m.promotion||'');}
function walkU(c,node,p,rep){jobs.push({rep,line:[...p,node.m].join(' '),fen:c.fen(),u:uci(c,node.m),san:node.m});c.move(node.m);for(const o of node.r){c.move(o.m);walkU(c,o.n,[...p,node.m,o.m],rep);c.undo();}c.undo();}
for(const r of R){ if(!only.includes(r.id))continue; const c=new Chess(); if(r.side==='w')walkU(c,r.root,[],r.id); else for(const o of r.root.r){c.move(o.m);walkU(c,o.n,[o.m],r.id);c.undo();}}
(async()=>{send('uci');send('setoption name Hash value 32');await new Promise(r=>setTimeout(r,300));
 const seen={}; let k=0;
 for(const j of jobs){ const key=j.fen+j.u; if(seen[key])continue; seen[key]=1; if((k++)%ns!==shard)continue;
   send('setoption name MultiPV value 1'); const a=await search(j.fen,'depth 9');
   let cand=a.best; let out;
   if(cand===j.u){ out='top  '; console.log('ok   '+j.rep.padEnd(7)+' engine top choice | '+j.line); continue; }
   send('setoption name MultiPV value 2'); const b=await search(j.fen,'depth 13 movetime 8000 searchmoves '+j.u+' '+cand);
   const vals=Object.values(b.pv); // multipv 1 = better
   // find which pv is user's move: rerun parse by pv first move
   const pu=b.pv[j.u], pc=b.pv[cand]; const loss=(pu&&pc)?pc.s-pu.s:'?'; const c2=new Chess(j.fen); let cs='?'; try{cs=c2.move({from:cand.slice(0,2),to:cand.slice(2,4),promotion:cand[4]}).san}catch(e){}
   console.log(((loss==='?'||loss>=60)?'FLAG ':'ok   ')+j.rep.padEnd(7)+' loss '+String(loss).padStart(4)+' eval '+String(pu?pu.s:'?').padStart(5)+' alt '+cs.padEnd(6)+' d'+(pu?pu.d:'?')+' | '+j.line);
 }
 process.exit(0);})();
