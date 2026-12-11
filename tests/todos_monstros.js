const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const p=await (await b.newContext({viewport:{width:844,height:390}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message+' @ '+(e.stack||'').split('\n').slice(1,3).join(' | ')));
const W=ms=>p.waitForTimeout(ms);const ev=(f,a)=>p.evaluate(f,a);
await p.goto(`http://localhost:${process.env.PV_PORT || 8790}/`);await W(3500);
await p.click('[data-new="0"]');await p.click('[data-cls="esp"]');await p.click('[data-start]');await W(2000);
await ev(()=>window.__pv.G.gotoRegion('campina','way'));await W(2000);
await ev(()=>{const v=window.__pv;v.gainXP(200000);});
const types=await ev(()=>Object.keys(window.MOBS||{}).length?Object.keys(window.MOBS):null);
const list=types||['gosma','gosma_grande','rato','javali','vespa','ninho','lobo','lobo_alfa','cogumelo','aranha','toco','duende','morcego','golem','lodo','toupeira','sapo','bruxa','croc','wisp','esq_escudo','esq_arco','espectro','necro','ciclope','demonio','rei_gosma','mae_aranha','golem_antigo','bruxa_mae','lich'];
for(const t of list){
  await ev(t=>{const v=window.__pv,G=v.G,P=v.P;for(const m of G.mobs){if(!m.dead){m.dead=true;m.sprite.destroy();m.shadow.destroy();if(m.crown)m.crown.destroy();}}G.mobs=[];G.boss=null;P.hp=P.st.hp;P.inv=0;
    const m=v.makeMob(t,10,P.x+50,P.y);m.state='chase';if(m.def.boss)G.boss=m;window.__m=m;},t);
  for(let k=0;k<6;k++){await ev(()=>{const v=window.__pv,P=v.P;P.hp=P.st.hp;P.dead=false;v.tryCast('basic');});await W(400);}
  await p.screenshot({path:`m_${t}.png`});
  const st=await ev(()=>{const m=window.__m;return {hp:Math.round(m.hp),max:m.maxhp,state:m.state,vis:m.sprite&&m.sprite.visible,anim:m.sprite&&m.sprite.anims&&m.sprite.anims.currentAnim?m.sprite.anims.currentAnim.key:null,w:Math.round(m.sprite.displayWidth),h:Math.round(m.sprite.displayHeight)}});
  console.log(t,JSON.stringify(st));
}
console.log('errors:',errs.slice(0,15));console.log('errlog',await ev(()=>JSON.stringify(window.__pv.G.errReport()).slice(0,600)));await b.close()})();
