// wrong move -> refutation replay
const {JSDOM}=require('jsdom');
const fs=require('fs'),vm=require('vm');
const SF=fs.readFileSync(require.resolve('stockfish.js/stockfish.js'),'utf8');
const html=fs.readFileSync(process.argv[2],'utf8'); const BADPICK=process.argv[3]||'blunder';
class FakeWorker{constructor(){const self=this;const ctx={console,setTimeout,clearTimeout,Date,Math,performance:{now:()=>Date.now()},postMessage:l=>setTimeout(()=>self.onmessage&&self.onmessage({data:l}),0),importScripts(){},close(){},location:{href:'x'},navigator:{userAgent:'x',hardwareConcurrency:1}};ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(SF,ctx);this.ctx=ctx;}postMessage(m){setTimeout(()=>this.ctx.onmessage({data:m}),0);}terminate(){}}
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.test/',beforeParse(w){w.matchMedia=()=>({matches:false});w.scrollTo=()=>{};w.Worker=FakeWorker;w.URL.createObjectURL=()=>'blob:x';}});
const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const click=sq=>d.querySelector(`[data-sq="${sq}"]`).dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const {Chess}=w.ChessLib;
const step=()=>d.getElementById('step').textContent, mvs=()=>d.getElementById('moves').textContent;
const pos=()=>{const c=new Chess();const t=mvs();if(!/No moves/.test(t))t.split(/\s+/).map(x=>x.replace(/^\d+\./,'')).filter(Boolean).forEach(s=>c.move(s));return c;};
const fb=()=>[...d.querySelectorAll('.msg')].map(m=>m.textContent).join(' || ');
(async()=>{
  await sleep(400);
  const sel=d.getElementById('op'); sel.value='r:1'; sel.dispatchEvent(new w.Event('change')); // Modern, black
  // play correct moves until move 3ish, then blunder
  let done=false;
  for(let g=0;g<60 && !done;g++){ await sleep(300); const hs=[...d.querySelectorAll('.sq.hint')].map(e=>e.dataset.sq); if(hs.length<2)continue; const c=pos(); if(c.turn()!=='b')continue;
    const ms=c.moves({verbose:true}); const good=ms.find(m=>hs.includes(m.from)&&hs.includes(m.to));
    if(c.history().length>=3){ // blunder: hang the queen or a piece if possible
      let bad = BADPICK==='blunder' ? (ms.find(m=>m.piece==='q'&&m!==good) || ms.find(m=>m.piece==='n'&&m!==good)) : ms.find(m=>m.san==='a6'&&m!==good) || ms.find(m=>m.piece==='p'&&m!==good);
      console.log('position:',mvs(),'| book',good.san,'| playing wrong',bad.san);
      click(bad.from);click(bad.to); done=true; }
    else { click(good.from);click(good.to); } }
  let last=''; const t0=Date.now();
  for(let t=0;t<60;t++){ await sleep(250); const s=step(); if(s!==last){console.log(((Date.now()-t0)/1000).toFixed(1)+'s STEP:',s,'| MOVES:',mvs().slice(-60)); last=s;} if(t>8 && /Your move/.test(s) && !/is wrong/.test(s)) break; }
  console.log('FB:',fb());
  const link=d.querySelector('[data-rp]'); console.log('link:',link&&link.textContent);
  if(link){ link.click(); await sleep(1700); console.log('rewatch step:',step()); d.querySelector('[data-sq="e4"]').dispatchEvent(new w.MouseEvent('click',{bubbles:true})); await sleep(50); console.log('after tap-skip:',step(),'| moves',mvs().slice(-40)); }
  // now play the correct move
  const hs=[...d.querySelectorAll('.sq.hint')].map(e=>e.dataset.sq); const c=pos(); const good=c.moves({verbose:true}).find(m=>hs.includes(m.from)&&hs.includes(m.to));
  if(good){click(good.from);click(good.to);} await sleep(1500); console.log('after correct:',step(),'|',fb().slice(-150));
  console.log(errs.length?errs:'NO ERRORS'); process.exit(0);
})();
