// ======== 移除舊像素角色（不刪陣列以免存檔索引錯位，只是不再顯示／取得）========
{
const mig=()=>{const o=G.ow;if(!o)return;o.cs=(o.cs||[]).filter(i=>OWCS[i]&&OWCS[i].k0);if(!(OWCS[o.o]&&OWCS[o.o].k0)&&o.cs.length)o.o=o.cs[0];if(o.cs.length)o.starter=1};
const _ii=owInit;owInit=function(){if(G.ow)mig();return _ii.apply(this,arguments)};
// 任務服裝改為獎金
var RW=[30000,60000,40000,80000];
owChk=function(){const o=G.ow;let t="";o.mq=o.mq||{};OWMS.forEach((m,i)=>{if((o[m[0]]||0)>=m[1]&&!o.mq[i]){o.mq[i]=1;G.money+=RW[i];t+=`<br>🎽 任務達成「${m[3]}」！獲得 $${RW[i]}`}});if((o.kt||0)>=10&&!o.rs){o.rs=1;t+="<br>🌊 任務達成：解鎖「衝浪」！"}if(PL()>=60&&!o.rf){o.rf=1;t+="<br>🐉 任務達成：解鎖「飛行」！"}return t};
const _c=owCos;
owCos=function(){mig();let h=_c();const o=G.ow;o.mq=o.mq||{};
 const sec=`<div class=card><b>任務獎勵</b><br>`+OWMS.map((m,i)=>`<small>${m[3]}（${Math.min(o[m[0]]||0,m[1])}/${m[1]}）獎金 $${RW[i]} ${o.mq[i]?"✅":""}</small>`).join("<br>")+`</div>`;
 return h.replace(/<div class=card><b>稀有任務服.<\/b>[\s\S]*?<\/div>/,sec)};
}
// ======== 精緻NPC（極稀有）：派傳說寶可夢、強於玩家；擊敗後贈送一隻有紀念的傳說 ========
{
const NQ=["qm1","qm2","qm3","qm4","qm5","qm6","qf1","qf2"],NN=["凜","夜","霜","潮","璃","櫻","緋","海"];
const fixE=()=>{if(OW&&OW.E)OW.E.forEach(e=>{if(e.rareDone)return;e.rareDone=1;if(e.pal&&!e.it&&e.id<1000&&owh(e.id,5,321)<.012){const k=Math.floor(owh(e.id,6,321)*8);e.rare=1;e.rn=NN[k];e.pal=["#ffffff","#8888cc","#444466","#cccccc","#f2c9a0","","q:"+NQ[k]]}})};
const _in=owInit;owInit=function(){const r=_in.apply(this,arguments);fixE();return r};
const respawn=()=>{const o=G.ow;if(!o||!o.rr||!OW.E||!OW.T)return;const now=Date.now();for(const id in o.rr){if(now<o.rr[id])continue;const e=OW.E.find(x=>x.id==id);if(!e){delete o.rr[id];continue}
  for(let k=0;k<400;k++){const x=rnd(2,OWN-3),y=rnd(2,OWN-3),t=owT(x,y);if(!OWK.includes(t)||t==10||owTown(x,y)||OW.E.some(q=>q!==e&&Math.floor(q.x)==x&&Math.floor(q.y)==y))continue;e.x=x+.5;e.y=y+.5;e.st=0;e.tm=0;break}
  o.d=o.d.filter(v=>v!=id);delete o.rr[id]}};
const _in2=owInit;owInit=function(){const r=_in2.apply(this,arguments);respawn();return r};
setInterval(()=>{try{if(S=="world")respawn()}catch(e){}},30000);
const _tr=trainer;
trainer=function(){const e=OW&&OW.rareE;if(!e)return _tr.apply(this,arguments);OW.rareE=null;
 if(!G.team.length)return;
 const top=topL(),n=Math.min(6,Math.max(3,G.team.length)),pool=LG.filter(i=>!LOCK(i)),f=[],used=new Set();
 for(let i=0;i<n;i++){let id=pick(pool,()=>1),g=0;while(used.has(id)&&g++<20)id=pick(pool,()=>1);used.add(id);
  const L=Math.min(LM,top+rnd(12,18)),x=mk(id,L);x.bm=(x.bm||1)*1.3;x.dm=(x.dm||1)*1.2;x.iv=rIV(1);x.hp=mh(x);f.push(x)}
 start("trainer",f,"✨精緻訓練家・"+e.rn+"（傳說隊伍）");if(B){B.rare=e.rn;B.rareId=e.id}};
const _win=win;
win=function(){const r=B&&B.rare,x=_win.apply(this,arguments);if(r&&G.ow){G.sx=G.sx||{};G.sx.rare=(G.sx.rare||0)+1;G.ow.rare=(G.ow.rare||0)+1}
 if(r&&B&&!B.rg){B.rg=1;const pool=LG.filter(i=>!LOCK(i)),own=new Set(Object.values(G.mons).map(m=>m.id)),np=pool.filter(i=>!own.has(i)),id=pick(np.length?np:pool,()=>1),L=Math.max(5,top3?top3():topL()),m=newMon(id,L,0);m.mem="擊敗精緻訓練家「"+r+"」獲贈";m.sg=1;const t=G.team.length<cap();if(t)G.team.push(m.u);
  const dd=rnd(2,4);G.ow.rr=G.ow.rr||{};G.ow.rr[B.rareId]=Date.now()+dd*864e5;B.log.push("🏅 "+r+"：「你……贏了。這隻夥伴，請你帶著。」");B.log.push("🗺️ "+r+"揮揮手離開了。大約 "+dd+" 天後，會在地圖上別的地方再度現身。");B.log.push("🎁 獲得紀念傳說 "+N[id-1]+" Lv"+L+"（"+(t?"加入隊伍":"送到寄放區")+"）🏅")}
 return x};
}
