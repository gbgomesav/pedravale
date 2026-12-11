// Salvar em arquivo (Menu) e Carregar jogo (tela inicial) — também casos de erro e de substituição
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const res={};const errs=[];
const ctx=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:1,acceptDownloads:true});
const p=await ctx.newPage();p.on('pageerror',e=>errs.push('PE '+e.message));
const ev=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
await p.goto(`http://localhost:${process.env.PV_PORT || 8790}/`);await W(3500);
res.botoes=await ev(()=>[...document.querySelectorAll('#title .tmain button')].map(x=>x.textContent));
await p.screenshot({path:'sa_titulo.png'});
await p.click('[data-new="0"]');await p.click('[data-cls="arq"]');await p.fill('#nmIn','Joaçã');await p.click('[data-start]');await W(2000);
await ev(()=>{const v=window.__pv;v.gainXP(5000);v.P.gold=777;});
await ev(()=>window.__pv.G.openPanel('menu'));await W(300);
const [dl]=await Promise.all([p.waitForEvent('download'),p.click('[data-m="file"]')]);
const f=path.join(__dirname,dl.suggestedFilename());await dl.saveAs(f);
res.arquivo=dl.suggestedFilename();const sv=JSON.parse(fs.readFileSync(f,'utf8'));res.conteudo={lvl:sv.lvl,gold:sv.gold,cid:!!sv.cid};
await W(300);res.msg=await ev(()=>document.getElementById('fileMsg').textContent);
// navegador zerado: carregar o arquivo
const p2=await (await b.newContext({viewport:{width:844,height:390}})).newPage();p2.on('pageerror',e=>errs.push('PE2 '+e.message));
await p2.goto(`http://localhost:${process.env.PV_PORT || 8790}/`);await p2.waitForTimeout(3500);
const [fc]=await Promise.all([p2.waitForEvent('filechooser'),p2.click('[data-load]')]);
res.multiplo=fc.isMultiple();await fc.setFiles(f);await p2.waitForTimeout(2500);
res.carregado=await p2.evaluate(()=>({mode:window.__pv.G.mode,lvl:window.__pv.P.lvl,gold:window.__pv.P.gold,name:window.__pv.P.name,slot:window.__pv.P.slot}));
// arquivo inválido
await p2.evaluate(()=>window.__pv.G.openPanel('menu'));await p2.waitForTimeout(200);await p2.click('[data-m="title"]');await p2.waitForTimeout(800);
const bad=path.join(__dirname,'ruim.json');fs.writeFileSync(bad,'{"x":1}');
let [fc2]=await Promise.all([p2.waitForEvent('filechooser'),p2.click('[data-load]')]);await fc2.setFiles(bad);await p2.waitForTimeout(500);
res.invalido=await p2.evaluate(()=>document.getElementById('loadMsg').textContent);
// mesmo herói, aparelho mais recente: pede confirmação e não duplica
await p2.evaluate(()=>{const k='pedravale2_slot_0',o=JSON.parse(localStorage.getItem(k));o.savedAt=Date.now()+1e6;o.gold=1;localStorage.setItem(k,JSON.stringify(o));renderTitle();});
[fc2]=await Promise.all([p2.waitForEvent('filechooser'),p2.click('[data-load]')]);await fc2.setFiles(f);await p2.waitForTimeout(500);
res.pergunta=await p2.evaluate(()=>!!document.querySelector('[data-loadok]'));
await p2.screenshot({path:'sa_confirma.png'});
await p2.click('[data-loadok]');await p2.waitForTimeout(2000);
res.aposConfirmar=await p2.evaluate(()=>({gold:window.__pv.P.gold,slot:window.__pv.P.slot,ocupados:[0,1,2].filter(i=>loadSlot(i)).length}));
// código antigo em .txt
const txt=path.join(__dirname,'codigo.txt');fs.writeFileSync(txt,await ev(()=>encodeSave(serialize())));
res.codigoTxt=!!(await ev(t=>parseSaveText(t),fs.readFileSync(txt,'utf8')));
res.erros=errs.concat(await p2.evaluate(()=>window.__pv.G.errReport().map(e=>e.m)));
for (const x of [f,bad,txt]) fs.unlinkSync(x);
console.log(JSON.stringify(res,null,1));await b.close();})();
