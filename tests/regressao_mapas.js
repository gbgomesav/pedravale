const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const p=await (await b.newContext({viewport:{width:844,height:390}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push('C '+m.text().slice(0,200))});
const W=ms=>p.waitForTimeout(ms);const ev=(f,a)=>p.evaluate(f,a);
await p.goto(`http://localhost:${process.env.PV_PORT || 8790}/`);await W(4000);
await p.screenshot({path:'v3_title.png'});
await p.click('[data-new="0"]');await p.click('[data-cls="'+(process.argv[2]||'mag')+'"]');await p.click('[data-start]');await W(2500);
await p.screenshot({path:'v3_vila.png'});
const alive=async label=>{const t0=await ev(()=>window.__pv.G.time);await W(800);const t1=await ev(()=>window.__pv.G.time);console.log(label,'G.time advanced:',(t1-t0).toFixed(2),'map',await ev(()=>window.__pv.G.map.id));};
await ev(()=>window.__pv.G.gotoRegion('campina','from:vila'));await W(2000);await alive('1) gotoRegion');
await p.screenshot({path:'v3_campina.png'});
await ev(()=>window.__pv.G.recall());await W(3800);await alive('2) recall channel');
// death respawn
await ev(()=>window.__pv.G.gotoRegion('bosque','way'));await W(2000);await alive('3) bosque');
await p.screenshot({path:'v3_bosque.png'});
await ev(()=>{const P=window.__pv.P;P.hp=1;window.__pv.G.hurtTest=1});await ev(()=>{const P=window.__pv.P; P.hp=0; });
await ev(()=>{ /* kill via poison */ const P=window.__pv.P; P.status.poison={stacks:5,t:3,dps:99}; });
await W(5500);await alive('4) after death respawn');
for (const r of ['mina','pantano','ruinas']) { await ev(r=>window.__pv.G.gotoRegion(r,'way'),r); await W(2200); await alive('5) '+r); await p.screenshot({path:'v3_'+r+'.png'}); }
console.log('errors:',errs.slice(0,20));console.log('errlog',await ev(()=>JSON.stringify(window.__pv.G.errReport()).slice(0,800)));await b.close()})();
