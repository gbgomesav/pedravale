const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const out={};
for (const cls of ['esp','mag','arq']) {
const p=await (await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:1})).newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message+' '+(e.stack||'').split('\n')[1]));
const ev=(f,a)=>p.evaluate(f,a),W=ms=>p.waitForTimeout(ms);
await p.goto(`http://localhost:${process.env.PV_PORT || 8790}/`);await W(3500);
await p.click('[data-new="0"]');await p.click(`[data-cls="${cls}"]`);await p.click('[data-start]');await W(2000);
await ev(()=>window.__pv.G.gotoRegion('campina','way'));await W(1800);
// visual: equip tiers
const fam={esp:'placas',mag:'tecido',arq:'couro'}[cls];
const looks=[];
for (const combo of [[1,2,3],[4,4,4],[5,5,5]]) {
  const k=await ev(([fam,combo])=>{const v=window.__pv,P=v.P;P.lvl=30;calcStats();['cabeca','corpo','pes'].forEach((s,i)=>{const it=v.giveGear(`${fam}_${s}_${combo[i]}`,1);equip(it.uid);});return P.sprite.akey},[fam,combo]);
  looks.push(k);
}
await W(300);
// hero closeup shots for each look
const shots=[];
for (const combo of [[0,0,0],[1,2,3],[4,4,4],[5,5,5]]) {
  await ev(([fam,combo])=>{const v=window.__pv,P=v.P;['cabeca','corpo','pes'].forEach((s,i)=>{ if(!combo[i]){delete P.eq[s];} else {const it=P.gear.find(g=>g.key===`${fam}_${s}_${combo[i]}`);equip(it.uid);} });calcStats();refreshHero();},[fam,combo]);
  await W(250); const r=await ev(()=>{const c=window.__pv.G.scene.cameras.main,P=window.__pv.P;return [(P.x-c.worldView.x)*c.zoom,(P.y-c.worldView.y)*c.zoom,c.zoom]});
  const f=`pf_${cls}_${combo.join('')}.png`; await p.screenshot({path:f,clip:{x:Math.max(0,r[0]-40),y:Math.max(0,r[1]-80),width:80,height:90}}); shots.push(f);
}
// casting
let cast=null;
if (cls==='mag') { cast=await ev(async()=>{const v=window.__pv,P=v.P;P.ranks.fogo=2;P.ranks.meteoro=1;P.mp=999;const m=v.makeMob('gosma',1,P.x+60,P.y);m.state='idle';const ok=v.tryCast('fogo');const c=P.casting&&P.casting.T;await new Promise(r=>setTimeout(r,1000));return {ok,T:c,after:!!P.casting,mp:Math.round(P.mp),cd:+(P.cds.fogo||0).toFixed(2)}}); await W(100);}
// jewel + upgrade
const jw=await ev(()=>{const v=window.__pv,P=v.P;v.addItem('gema_rubi_0',3,1);combineGems('rubi',0);const w=itemByUid(P.eq.arma);socketGem(w.uid,'gema_rubi_1');P.gold=99999;v.addItem(GEAR[w.key].mat||'lingote_cobre',200,1);for(let i=0;i<3;i++)upgrade(w.uid);const pend=w.perkPending;const ch=perkChoices(w,3);choosePerk(w.uid,ch[0]);calcStats();return {gems:w.gems,plus:w.plus,pend,perks:w.perks,atk:Math.round(P.st.atk),atkm:Math.round(P.st.atkm),sets:JSON.stringify(P.sets)}});
// contracts stars
const ct=await ev(()=>{P.rep=800;refreshContracts(true);return P.contracts.offers.map(c=>[c.stars,c.t,c.label,c.gold,Object.keys(c.items||{}).join('+'),c.setPiece||''])});
// open panels
for (const pn of [['station','joalheria'],['station','forja'],['contracts'],['bag'],['char']]) { await ev(pn=>window.__pv.G.openPanel(...pn),pn); await W(200); }
await ev(()=>{pTab.forge='up';window.__pv.G.openPanel('station','forja')});await W(200);await p.screenshot({path:`pf_${cls}_forge.png`});
await ev(()=>window.__pv.G.openPanel('station','joalheria'));await W(200);await p.screenshot({path:`pf_${cls}_jewel.png`});
await ev(()=>window.__pv.G.openPanel('contracts'));await W(200);await p.screenshot({path:`pf_${cls}_contracts.png`});
await ev(()=>window.__pv.G.closeAll());
// boss loot & mini
const loot=await ev(()=>{const v=window.__pv,P=v.P,G=v.G;const r={u:0,frag:0,n:40};for(let i=0;i<40;i++){const before=P.gear.length,fb=P.bag.fragmento_reliquia||0;bus.emit('kill',Object.assign(v.makeMob('rei_gosma',6,P.x+300,P.y),{}));const m=G.mobs[G.mobs.length-1];m.dead=true;m.sprite.destroy();m.shadow.destroy();if(m.crown)m.crown.destroy();if(P.gear.length>before)r.u++;r.frag+=(P.bag.fragmento_reliquia||0)-fb;}G.mobs=G.mobs.filter(m=>!m.dead);return r});
const mini=await ev(()=>{const v=window.__pv,P=v.P;const m=v.makeMob(MINIS.campina.base,MINIS.campina.lvl,P.x+60,P.y,{mini:MINIS.campina});return {name:m.def.name,hp:m.maxhp,sscale:m.sscale}});
const drops=await ev(()=>{const v=window.__pv,P=v.P;const b0=Object.values(P.bag).reduce((a,b)=>a+b,0),g0=P.gold;for(let i=0;i<100;i++){bus.emit('kill',{type:'gosma',def:MOBS.gosma,lvl:3,xp:10,gold:5,diff:'normal'});}return {items:Object.values(P.bag).reduce((a,b)=>a+b,0)-b0,gold:P.gold-g0}});
out[cls]={looks,cast,jw,ct,loot,mini,drops,errs:errs.slice(0,5),errlog:await ev(()=>JSON.stringify(window.__pv.G.errReport()).slice(0,300))};
await p.close();
}
console.log(JSON.stringify(out,null,1));await b.close()})();
