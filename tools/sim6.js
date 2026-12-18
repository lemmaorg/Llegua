// MODE=silent: first worker stops answering once play starts. MODE=crash: worker throws onerror. MODE=dead: every worker silent after play.
const {JSDOM}=require('jsdom');
const fs=require('fs'),vm=require('vm');
const SF=fs.readFileSync(require.resolve('stockfish.js/stockfish.js'),'utf8');
const html=fs.readFileSync(process.argv[2],'utf8'); const MODE=process.argv[3];
let playing=false, nWorkers=0;
class FakeWorker{constructor(){const self=this;this.id=++nWorkers;const ctx={console,setTimeout,clearTimeout,Date,Math,performance:{now:()=>Date.now()},postMessage:l=>setTimeout(()=>self.onmessage&&self.onmessage({data:l}),0),importScripts(){},close(){},location:{href:'x'},navigator:{userAgent:'x',hardwareConcurrency:1}};ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(SF,ctx);this.ctx=ctx;}
 postMessage(m){ const broken = playing && (MODE==='dead' || (this.id===1));
   if(broken && MODE==='crash'){ setTimeout(()=>this.onerror&&this.onerror({message:'boom'}),10); return; }
   if(broken) return; setTimeout(()=>this.ctx.onmessage({data:m}),0);} terminate(){this.dead=true;}}
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.test/',beforeParse(w){w.matchMedia=()=>({matches:false});w.scrollTo=()=>{};w.Worker=FakeWorker;w.URL.createObjectURL=()=>'blob:x';}});
const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const click=sq=>d.querySelector(`[data-sq="${sq}"]`).dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const {Chess}=w.ChessLib;
const pos=()=>{const c=new Chess();const t=d.getElementById('moves').textContent;if(!/No moves/.test(t))t.split(/\s+/).map(x=>x.replace(/^\d+\./,'')).filter(Boolean).forEach(s=>c.move(s));return c;};
(async()=>{
  await sleep(300);
  const sel=d.getElementById('op'); sel.value='r:0'; sel.dispatchEvent(new w.Event('change'));
  for(let g=0;g<30;g++){ await sleep(100); if(!d.getElementById('donecard').hidden)break; const hs=[...d.querySelectorAll('.sq.hint')].map(e=>e.dataset.sq); if(hs.length<2)continue; const c=pos(); if(c.turn()!=='w')continue; const mv=c.moves({verbose:true}).find(m=>hs.includes(m.from)&&hs.includes(m.to)); click(mv.from);click(mv.to);}
  playing=true; d.getElementById('dcplay').click();
  const t0=Date.now(); let last='';
  let moves=0;
  for(let t=0;t<90 && moves<3;t++){ await sleep(1000); const st=d.getElementById('step').textContent; if(st!==last){console.log(((Date.now()-t0)/1000).toFixed(0)+'s',st.slice(0,60)); last=st;}
    const c=pos(); if(c.turn()==='w' && /Your move/.test(st)){ const mv=c.moves({verbose:true})[0]; click(mv.from);click(mv.to); moves++; } }
  console.log('workers made:',nWorkers,'| moves:',d.getElementById('moves').textContent.slice(-50));
  console.log('msgs:',[...d.querySelectorAll('.msg')].map(m=>m.textContent).join(' || ').slice(0,400));
  console.log(errs.length?errs:'NO ERRORS'); process.exit(0);
})();
