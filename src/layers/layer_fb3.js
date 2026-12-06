// ===== v101：訓練家在野外即時對戰（隨機派出、換人需花錢）=====
function o3SwCost(){const b=O3.fb,m=b&&G.mons[b.u];return m?(50+5*m.L)*(b.tr?1:3):0}
{const _s=o3Swap;o3Swap=function(u){const b=O3.fb;if(b){const m=G.mons[u];if(!m||m.hp<=0||b.u==u)return;if(b.swc>0){o3Toast("換人冷卻中…");return}const c=o3SwCost();if(G.money<c){o3Toast("金錢不足！換人需要 $"+c);return}G.money-=c;cnt("swap");owMsg(`💰 花費 $${c} 換人`)}return _s(u)}}
{const _t=trainer;trainer=function(){if(S=="world"&&O3.hv&&!OW.rareE&&!O3.fb&&G.team.some(u=>G.mons[u].hp>0)){STX=null;const top=topL(),n=rnd(1,3),f=[];for(let i=0;i<n;i++){const L=Math.max(2,top+rnd(-3,1));const x=mk(evo(pick(ALL),L),L);bst(x,0);f.push(x)}tbStart(f,TN[rnd(0,5)]);return}return _t.apply(this,arguments)}}
function tbStart(f,meta){const d=OW.px,a=OW.py;let x=OW.px-Math.sin(O3.yaw)*5,y=OW.py-Math.cos(O3.yaw)*5;for(let k=0;k<6&&(OWB(owT(Math.floor(x),Math.floor(y)))||owT(Math.floor(x),Math.floor(y))==3);k++){x=OW.px+(x-OW.px)*.7;y=OW.py+(y-OW.py)*.7}
  const w={f:f[0],x,y,a:0,vx:0,vy:0,t:99999,tr:1,al:1};OW.W.push(w);const al=G.team.filter(u=>G.mons[u].hp>0);O3.cu=al[Math.floor(Math.random()*al.length)];
  const s0=G.sta;G.sta=Math.max(1,G.sta||1);OW.cd=0;fbStart(w);G.sta=s0;const b=O3.fb;if(!b){return}
  b.tr={q:f.slice(1),meta,n:f.length,all:f};O3.tg=w;for(let k=0;k<20;k++)o3Pt(x,o3G(x,y)+.5,y,"#fff",3);
  owMsg(`🎒 <b>${meta}</b> 要對戰！派出了 <b>${N[f[0].id-1]}</b>　你隨機派出了 <b>${nm(G.mons[b.u])}</b>（可花 $${o3SwCost()} 換人）`)}
{const _w=fbWin;fbWin=function(b){if(!b.tr)return _w(b);const w=b.w,f=w.f,m=G.mons[b.u],L=[];addXp(m,Math.round(f.L*9+25),L);G.team.forEach(u=>{if(u!=b.u&&G.mons[u].hp>0)addXp(G.mons[u],Math.round(f.L*3+8),L)});try{SQ.length=0}catch(e){}G.dex[f.id]=G.dex[f.id]||1;for(let k=0;k<26;k++)o3Pt(w.x,o3G(w.x,w.y)+.5,w.y,"#ffe27a",3);
  if(b.tr.q.length){const nf=b.tr.q.shift(),w2={f:nf,x:w.x,y:w.y,a:0,vx:0,vy:0,t:99999,tr:1,al:1};OW.W=[w2];b.w=w2;b.end=0;b.tl=[];b.ep=[];b.dash=null;b.fcd=1.6;b.pr=[];O3.tg=w2;owMsg(`🎒 <b>${b.tr.meta}</b> 派出了下一隻 <b>${N[nf.id-1]}</b> Lv${nf.L}！（剩 ${b.tr.q.length}）`+(L.length?"<br>"+L.join(" "):""));return}
  const sum=b.tr.all.reduce((a,x)=>a+x.L,0),g=Math.round(sum*25*(G.team.some(u=>hld(G.mons[u],"mc"))?1.25:1));G.money+=g;cnt("tr");G.ls=0;owXp(90);const o=G.ow;o.kt=(o.kt||0)+1;let ex="";try{ex=owChk()||""}catch(e){}
  const i=OW.W.indexOf(w);if(i>=0)OW.W.splice(i,1);if(Math.random()<.15*(maxL()>50?.2:1)){const c=addCandy(1);if(c.tot)ex+="　獲得"+c.txt+"！"}if(Math.random()<.1){G.items.gt=(G.items.gt||0)+1;ex+="　獲得抽獎券 x1！"}if(Math.random()<.1){G.items.me++;ex+="　獲得招式能量 x1！"}
  owMsg(`🏆 擊敗了訓練家 <b>${b.tr.meta}</b>！獲得 $${g}　累計 ${o.kt} 人${ex}`+(L.length?"<br>"+L.join(" "):""));fbEnd("win")}}
{const _b=o3BallEnd;o3BallEnd=function(b){if(b.w&&b.w.tr){owMsg("🚫 不能捕捉訓練家的寶可夢！");G.balls[b.k]=(G.balls[b.k]||0)+1;O3.ball=null;return}return _b(b)}}
// 寶可夢靠近訓練家也會驚動他
{const _p=o3Pre;o3Pre=function(dt){_p(dt);if(S!="world"||!O3.hv||O3.fb||!O3.out||OW.lock||OW.cd>0||G.ow.m==2)return;try{for(const e of OW.E){if(e.it||owGone(e)||e.st)continue;if(Math.hypot(O3.cp.x-e.x,O3.cp.y-e.y)<2.4&&Math.hypot(OW.px-e.x,OW.py-e.y)<9){e.st=1;e.tm=0;OW.lock=e;o3Toast("😲 你的寶可夢驚動了訓練家！");break}}}catch(er){console.error(er)}}}
{const _h=o3Hud;o3Hud=function(c,t){_h(c,t);try{const b=O3.fb;if(!b)return;c.font="bold 9px sans-serif";c.textAlign="left";c.lineWidth=2.5;c.strokeStyle="#000";const t1=b.tr?"🎒 "+b.tr.meta+"　剩 "+b.tr.q.length+" 隻":"";if(t1){c.strokeText(t1,12,43);c.fillStyle="#ffd48a";c.fillText(t1,12,43)}
  const t2="換人 $"+o3SwCost();c.strokeText(t2,6,156);c.fillStyle=G.money>=o3SwCost()?"#bff":"#f99";c.fillText(t2,6,156)}catch(e){console.error(e)}}}
// ===== v102：開放地圖不再觸發舊版 2D 對戰；拖曳放置的寶可夢留在原地 =====
{const _o=o3Out;o3Out=function(){_o();if(!O3.out)O3.cp.stay=0;else O3.cp.stay=0}}
{const _e=fbEnd;fbEnd=function(w){_e(w);if(!O3.out)O3.cp.stay=0}}
{const _t=trainer;trainer=function(){O3.rE=OW&&OW.rareE;return _t.apply(this,arguments)}}
{const _s=start;start=function(k,f,meta){if(S=="world"&&O3.hv&&O3.fb&&(k=="wild"||k=="trainer")){STX=null;OW.cd=3;return}if(S=="world"&&O3.hv&&!O3.fb&&(k=="wild"||k=="trainer")&&G.team.some(u=>G.mons[u].hp>0)){STX=null;
    if(k=="wild"){let x=OW.px-Math.sin(O3.yaw)*4,y=OW.py-Math.cos(O3.yaw)*4;for(let i=0;i<6&&(OWB(owT(Math.floor(x),Math.floor(y)))||owT(Math.floor(x),Math.floor(y))==3);i++){x=OW.px+(x-OW.px)*.7;y=OW.py+(y-OW.py)*.7}const w={f:f[0],x,y,a:0,vx:0,vy:0,t:99999,al:1};OW.W.push(w);OW.cd=0;fbStart(w);return}
    const rare=meta&&String(meta).indexOf("精緻訓練家")>=0?O3.rE:null;O3.rE=null;tbStart(f,meta,rare);return}
  return _s.apply(this,arguments)}}
{const _ts=tbStart;tbStart=function(f,meta,rare){_ts(f,meta);if(O3.fb&&O3.fb.tr&&rare){O3.fb.tr.rare=rare}}}
{const _w=fbWin;fbWin=function(b){const last=b.tr&&!b.tr.q.length,r=b.tr&&b.tr.rare;_w(b);if(last&&r){try{G.sx=G.sx||{};G.sx.rare=(G.sx.rare||0)+1;G.ow.rare=(G.ow.rare||0)+1;const pool=LG.filter(i=>!LOCK(i)),own=new Set(Object.values(G.mons).map(m=>m.id)),np=pool.filter(i=>!own.has(i)),id=pick(np.length?np:pool,()=>1),L=Math.max(5,typeof top3=="function"?top3():topL()),m=newMon(id,L,0);m.mem="擊敗精緻訓練家「"+r.rn+"」獲贈";m.sg=1;const t=G.team.length<cap();if(t)G.team.push(m.u);const dd=rnd(2,4);G.ow.rr=G.ow.rr||{};G.ow.rr[r.id]=Date.now()+dd*864e5;
      owMsg(`🏅 ${r.rn}：「你……贏了。這隻夥伴，請你帶著。」獲得紀念傳說 <b>${N[id-1]}</b> Lv${L}（${t?"加入隊伍":"送到寄放區"}）　約 ${dd} 天後會在別處再度現身`)}catch(e){console.error(e)}}}}
// 野生寶可夢密度大幅降低：少量、分散、遠處才生成
function owSpawn(){const W=OW.W;if(O3.fb)return;for(let i=W.length-1;i>=0;i--)if(Math.hypot(W[i].x-OW.px,W[i].y-OW.py)>30)W.splice(i,1);
  if(W.length>=6||OW.cd>0||G.ow.m==2||Math.random()<.6)return;const a=Math.random()*6.28,d=11+Math.random()*13,x=OW.px+Math.cos(a)*d,y=OW.py+Math.sin(a)*d,t=owT(Math.floor(x),Math.floor(y));if(!(t in OWA)||owTown(x,y))return;
  for(const w of W)if(Math.hypot(w.x-x,w.y-y)<8)return;const ar=OWA[t];if(ar>=AR.length)return;W.push({f:mgOn()?mgFoe():wildFoe(ar),x,y,a:ar,vx:0,vy:0,t:0})}
// 野生追逐最多 5 秒就放棄，之後 14 秒不會再被驚動
{const _p=o3Pre;o3Pre=function(dt){_p(dt);if(S!="world"||O3.fb)return;const s=dt/1000;for(const w of OW.W){if(w.tr)continue;if(w.cool>0)w.cool-=s;if(w.al){w.ct=(w.ct||0)+s;if(w.ct>5){w.al=0;w.f.al=0;w.ct=0;w.cool=14;w.vx=w.vy=0;w.t=1500}}else w.ct=0}}}
