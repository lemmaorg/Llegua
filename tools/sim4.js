const {JSDOM}=require('jsdom');
const fs=require('fs'),vm=require('vm');
const SF=fs.readFileSync(require.resolve('stockfish.js/stockfish.js'),'utf8');
const html=fs.readFileSync(process.argv[2],'utf8');
class FakeWorker{constructor(){const self=this;const ctx={console,setTimeout,clearTimeout,Date,Math,performance:{now:()=>Date.now()},postMessage:l=>setTimeout(()=>self.onmessage&&self.onmessage({data:l}),0),importScripts(){},close(){},location:{href:'x'},navigator:{userAgent:'x',hardwareConcurrency:1}};ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(SF,ctx);this.ctx=ctx;}postMessage(m){setTimeout(()=>this.ctx.onmessage({data:m}),0);}terminate(){}}
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.test/',beforeParse(w){w.matchMedia=()=>({matches:false});w.scrollTo=()=>{};w.Worker=FakeWorker;w.URL.createObjectURL=()=>'blob:x';}});
const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const click=sq=>d.querySelector(`[data-sq="${sq}"]`).dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const {Chess}=w.ChessLib;
const pos=()=>{const c=new Chess();const t=d.getElementById('moves').textContent;if(!/No moves/.test(t))t.split(/\s+/).map(x=>x.replace(/^\d+\./,'')).filter(Boolean).forEach(s=>c.move(s));return c;};
const card=()=>{const c=d.getElementById('donecard');return c.hidden?'(card hidden)':'CARD: '+d.getElementById('dch').textContent+' | '+d.getElementById('dcp').textContent+' | btn='+d.getElementById('dcplay').textContent+(d.getElementById('dcplay').hidden?'(hidden)':'');};
(async()=>{
  const seen=new Set(); setInterval(()=>{d.querySelectorAll('.msg').forEach(m=>seen.add(m.textContent));},150);
  await sleep(300);
  const sel=d.getElementById('op'); sel.value='r:0'; sel.dispatchEvent(new w.Event('change')); // 1.b3 learn mode
  for(let g=0;g<30;g++){ await sleep(100); if(!d.getElementById('donecard').hidden)break; const hs=[...d.querySelectorAll('.sq.hint')].map(e=>e.dataset.sq); if(hs.length<2)continue; const c=pos(); if(c.turn()!=='w')continue; const mv=c.moves({verbose:true}).find(m=>hs.includes(m.from)&&hs.includes(m.to)); click(mv.from);click(mv.to);} 
  console.log('after line:',card()); console.log('buttons:',['show','restart','next'].map(i=>d.getElementById(i).textContent+(d.getElementById(i).disabled?'(off)':'')).join(' / '));
  d.getElementById('dcplay').click(); await sleep(50);
  console.log('play start:',card(),'| step:',d.getElementById('step').textContent);
  let moves=0;
  for(let t=0;t<120 && moves<6;t++){ await sleep(500); const c=pos(); const st=d.getElementById('step').textContent; if(c.turn()==='w' && /Your move/.test(st)){ const ms=c.moves({verbose:true}); const mv= moves===2? ms.find(m=>m.san.startsWith('Q'))||ms[ms.length-1] : ms[0]; click(mv.from);click(mv.to); moves++; } }
  await sleep(6000);
  console.log('moves:',d.getElementById('moves').textContent);
  console.log('ALL MSGS:',[...seen].filter(x=>/Mistake|Blunder/.test(x)).join(' || '));
  console.log('fb:',[...d.querySelectorAll('.msg')].map(m=>m.textContent).join(' || '));
  d.getElementById('show').click(); await sleep(4000); console.log('hint:', [...d.querySelectorAll('.msg')].slice(-1)[0].textContent, 'hint squares', [...d.querySelectorAll('.sq.hint')].length);
  d.getElementById('restart').click(); await sleep(100); // resign
  console.log('after resign:',card(),'| step:',d.getElementById('step').textContent,'| lvl stored', JSON.parse(w.localStorage.getItem('chess-openings-v1')).lvl);
  d.getElementById('dcplay').click(); await sleep(8000); console.log('play again:',d.getElementById('step').textContent,'|',d.getElementById('moves').textContent.slice(-40));
  d.getElementById('next').click(); await sleep(200); console.log('next line:',card(),'| step:',d.getElementById('step').textContent);
  console.log(errs.length?errs:'NO ERRORS'); process.exit(0);
})();
