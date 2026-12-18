const fs=require('fs');
const [tpl,lib,ops,out]=process.argv.slice(2);
let h=fs.readFileSync(tpl,'utf8');
const libsrc=fs.readFileSync(lib,'utf8').replace(/\/\/# sourceMappingURL=.*$/m,'');
h=h.replace('<!--CHESSJS-->',()=>'<script>/* chess.js 1.0.0, BSD-2-Clause, (c) Jeff Hlywa */\nvar ChessLib=(function(){var exports={};var module={exports:exports};\n'+libsrc+'\nreturn module.exports;})();</script>');
h=h.replace('<!--REPS-->',()=>'<script>\n'+fs.readFileSync(process.argv[6],'utf8').replace(/^if \(typeof module.*$/m,'')+'</script>');
h=h.replace('<!--OPENINGS-->',()=>'<script>\n'+fs.readFileSync(ops,'utf8').replace(/^if \(typeof module.*$/m,'')+'</script>');
fs.writeFileSync(out,h);console.log(h.length);
