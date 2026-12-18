// node gen_reps.js old_reps.js specdir out.js
const fs=require('fs'),path=require('path');
const old=require(path.resolve(process.argv[2])), dir=process.argv[3];
function parse(file,side){
  const lines=fs.readFileSync(path.join(dir,file),'utf8').split('\n').filter(l=>l.trim());
  const items=lines.map(l=>{const ind=l.match(/^ */)[0].length/2; const [head,...why]=l.trim().split(' | '); const [m,w]=head.split(' '); return {ind,m,w:w?+w:null,why:why.join(' | ')};});
  let i=0;
  function node(ind){ // parse items at depth ind; returns list
    const out=[];
    while(i<items.length && items[i].ind===ind){
      const it=items[i++]; const kids=(i<items.length&&items[i].ind===ind+1)?node(ind+1):[];
      if(it.w!==null){ if(kids.length!==1) throw new Error('opp node needs 1 child: '+it.m+' '+it.why); out.push({m:it.m,w:it.w,why:it.why,n:kids[0]}); }
      else { kids.forEach(k=>{ if(k.w===null) throw new Error('user->user '+it.m); }); out.push({m:it.m,why:it.why,r:kids}); }
    }
    return out;
  }
  const top=node(0); if(i!==items.length) throw new Error('bad indent near '+items[i].m);
  return side==='w'?top[0]:{r:top};
}
const modern=old.find(r=>r.id==='modern');
modern.intro="Your main Black repertoire. You answer nearly everything with ...g6 and ...Bg7, let White build a center, then hit it with ...a6 and ...b5, ...c5 or ...e5. The Pirc and King's Indian below are your backups with the same ...g6, ...Bg7, ...d6 setup.";
const REPS=[
 {id:"larsen",name:"Nimzo-Larsen (1.b3)",side:"w",intro:"Your White repertoire. You open 1.b3 and put the bishop on b2, where it pressures e5 and the long diagonal. Against ...e5 you pin the c6 knight with Bb5 and hit e5 with f4. Against ...d5 you develop calmly (Nf3, e3, Be2) and hit the center from the side with c4.",root:parse('larsen.txt','w')},
 modern,
 {id:"pirc",name:"Pirc Defense",side:"b",intro:"Backup against 1.e4. Instead of 1...g6 you start with ...d6 and ...Nf6, so the knight hits e4 early. It's a good choice against players who like the Be3, Qd2 attack, because your ...c6 and ...b5 plan is ready for their long castling.",root:parse('pirc.txt','b')},
 {id:"kid",name:"King's Indian Defense",side:"b",intro:"Backup against 1.d4 with c4. You start with 1...Nf6 so White can't take e4 for free, then set up ...g6, ...Bg7, ...d6 and strike with ...e5 (or ...c5 against the Averbakh and Four Pawns).",root:parse('kid.txt','b')},
];
fs.writeFileSync(process.argv[4],"const REPS = "+JSON.stringify(REPS,null,1)+";\nif (typeof module !== \"undefined\") module.exports = REPS;\n");
console.log('wrote',REPS.map(r=>r.id).join(','));
