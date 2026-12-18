const fs=require('fs'),path=require('path');
const old=require(path.resolve(process.argv[2])), dir=process.argv[3];
function parse(file,side){
  const lines=fs.readFileSync(path.join(dir,file),'utf8').split('\n').filter(l=>l.trim());
  const items=lines.map(l=>{const ind=l.match(/^ */)[0].length/2; const [head,...why]=l.trim().split(' | '); const [m,w]=head.split(' '); return {ind,m,w:w?+w:null,why:why.join(' | ')};});
  let i=0;
  function node(ind){const out=[];while(i<items.length&&items[i].ind===ind){const it=items[i++];const kids=(i<items.length&&items[i].ind===ind+1)?node(ind+1):[];
    if(it.w!==null){if(kids.length!==1)throw new Error('opp node needs 1 child: '+it.m+' '+it.why);out.push({m:it.m,w:it.w,why:it.why,n:kids[0]});}
    else{kids.forEach(k=>{if(k.w===null)throw new Error('user->user '+it.m);});out.push({m:it.m,why:it.why,r:kids});}}return out;}
  const top=node(0); if(i!==items.length) throw new Error('bad indent near '+items[i].m);
  return side==='w'?top[0]:{r:top};
}
const by=id=>old.find(r=>r.id===id);
const REPS=old.map(r=>{
  const f={larsen:['larsen.txt','w'],modern:['modern.txt','b'],pirc:['pirc.txt','b'],kid:['kid.txt','b']}[r.id];
  return f?Object.assign({},r,{root:parse(f[0],f[1])}):r;});
fs.writeFileSync(process.argv[4],"const REPS = "+JSON.stringify(REPS,null,1)+";\nif (typeof module !== \"undefined\") module.exports = REPS;\n");
console.log('wrote',REPS.map(r=>r.id).join(','));
