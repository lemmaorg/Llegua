const {JSDOM}=require('jsdom');
const fs=require('fs'),vm=require('vm');
const SF=fs.readFileSync(require.resolve('stockfish.js/stockfish.js'),'utf8');
const html=fs.readFileSync(process.argv[2],'utf8');
const log=[];
class FakeWorker{
  constructor(url){ log.push('worker '+url.slice(0,5)); const self=this;
    const ctx={console,setTimeout,clearTimeout,Date,Math,performance:{now:()=>Date.now()},
      postMessage:l=>setTimeout(()=>self.onmessage&&self.onmessage({data:l}),0),
      importScripts:u=>{log.push('import '+u);}, close(){}, location:{href:'https://cdn.jsdelivr.net/npm/stockfish.js@10.0.2/stockfish.js'}, navigator:{userAgent:'x',hardwareConcurrency:1}};
    ctx.self=ctx; ctx.globalThis=ctx; vm.createContext(ctx); vm.runInContext(SF,ctx); this.ctx=ctx; }
  postMessage(m){ setTimeout(()=>this.ctx.onmessage({data:m}),0); }
  terminate(){}
}
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.test/',beforeParse(w){w.matchMedia=()=>({matches:false});w.scrollTo=()=>{};w.Worker=FakeWorker;w.URL.createObjectURL=()=>'blob:x';}});
const w=dom.window,d=w.document,errs=[];w.addEventListener('error',e=>errs.push(e.message));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const click=sq=>d.querySelector(`[data-sq="${sq}"]`).dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const bar=()=>{const b=d.getElementById('evalbar');return `cls=${b.className} fill=${d.getElementById('evalfill').style.height} lab=${d.getElementById('evaln').textContent}/${d.getElementById('evaln').className} aria=${b.getAttribute('aria-label')} noeval=${d.getElementById('boardbox').className}`;};
(async()=>{
  await sleep(500); console.log('t0',bar());
  // London repertoire, Learn mode: White to move at start
  await sleep(14000); console.log('start pos',bar());
  // play a wrong move: e2e4 instead of d4
  click('e2'); click('e4'); console.log('fb now', d.getElementById('fb').textContent.slice(-160));
  await sleep(12000); console.log('fb later', d.getElementById('fb').textContent.slice(-260));
  console.log('after',bar());
  // play the right move d4
  click('d2'); click('d4'); await sleep(9000); console.log('after d4 + reply', d.getElementById('moves').textContent, bar());
  // switch to Modern (black) to check flip
  const sel=d.getElementById('op'); sel.value='r:1'; sel.dispatchEvent(new w.Event('change'));
  await sleep(9000); console.log('modern', d.getElementById('moves').textContent, bar());
  console.log(log.join(' | ')); console.log(errs.length?errs:'NO ERRORS'); process.exit(0);
})();
