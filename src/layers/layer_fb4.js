// ===== v107：招式分類演出（光束／天降／雨／連射／爆炸／旋風／近戰斬擊）＋ PP／冷卻 ＋ 更靈敏的接觸對戰 =====
function fbStyle(mv,dm){const n=mv[0]||"",ty=mv[1],pw=mv[2];if(dm)return"bomb";
  if(/(光線|波|炮|砲|射線|吐息|閃光|激光|噴射|極光|破壞)/.test(n))return"beam";if(/(旋|龍捲|颶|沙暴|風暴|漩渦|旋風)/.test(n))return"spin";
  if(/(雷|落|審判|隕|天|霹靂)/.test(n)||(ty==4&&pw>=80))return"strike";if(/(雨|浪|暴|流星|冰雹|岩崩|雪崩|亂)/.test(n))return"rain";
  if(/(炸|爆|火焰|大字|轟)/.test(n))return"bomb";if(/(針|彈|箭|籽|種子|刺|連|機關)/.test(n))return"volley";
  if(/(斬|爪|刃|切|劍|裂|鐮)/.test(n))return"slash";if(/(拳|踢|撞|突|衝|咬|拍|尾|鑽|頭|摔|投|擊|壓|踩)/.test(n))return"melee";return"orb"}
function fbDeal(b,q,big){const w=b.w,f=w.f,m=G.mons[b.u],yy=o3G(w.x,w.y)+.8;const dmg=Math.max(1,Math.round(owDmg({m,dm:o3Dm(m)},{m:f},q.mv)*q.kk)),e=eff(q.mv[1],ty(f.id));f.hp=Math.max(0,f.hp-dmg);
  b.fl.push({x:w.x+(Math.random()-.5)*.8,y:yy+.6+Math.random()*.5,z:w.y,t:0,txt:"-"+dmg+(e>=2?" ▲絕佳":e<1&&e>0?" ▼不佳":e==0?" ✕無效":""),c:e>=2?"#ff8a4a":e<1?"#8ac4ff":"#fff"});
  b.fx.push({x:w.x,y:yy,z:w.y,ty:q.mv[1],t:0,d:big?.95:.65,k:"hit",big});for(let k=0;k<(big?22:10);k++)o3Pt(w.x,yy,w.y,k%3?TC[q.mv[1]]:"#fff",big?4:3);b.sh=Math.max(b.sh,big?.2:.08);w.vx=w.vy=0;
  if(f.hp<=0){b.end=1;fbWin(b);return 1}return 0}
function fbQ(b,q,dt){const w=b.w,p=O3.cp;q.t=(q.t||0)+dt;
  if(q.k=="drop"){if(q.dl>0){q.dl-=dt;return 0}q.h.push([q.x,q.y,q.z]);if(q.h.length>10)q.h.shift();q.y-=24*dt;const gy=o3G(q.x,q.z)+.8;o3Pt(q.x,q.y,q.z,TC[q.ty],2);if(q.y<=gy){q.dead=1;const near=Math.hypot(w.x-q.x,w.y-q.z)<2.2;b.fx.push({x:q.x,y:gy,z:q.z,ty:q.ty,t:0,d:.8,k:"hit",big:q.big});b.sh=Math.max(b.sh,q.big?.2:.06);if(near)return fbDeal(b,q,q.big)}return 0}
  if(q.k=="beam"){if(!q.done&&q.t>=.18){q.done=1;if(fbDeal(b,q,1))return 1}if(q.t>.7)q.dead=1;return 0}
  if(q.k=="ticks"){const n=Math.floor(q.t/.28);if(n>(q.n||0)&&n<=3){q.n=n;if(fbDeal(b,q,0))return 1}if(q.t>1.1)q.dead=1;return 0}
  if(q.k=="melee"){if(!q.done&&q.t>=q.at){q.done=1;b.fx.push({x:w.x,y:o3G(w.x,w.y)+.9,z:w.y,ty:q.mv[1],t:0,d:.4,k:"slash",a:q.ang});if(fbDeal(b,q,q.big))return 1}if(q.t>q.at+.2)q.dead=1;return 0}return 0}
function fbQDraw(c,q,t){const o={},o2={},w=O3.fb&&O3.fb.w;if(!w)return;const col=TC[q.ty]||"#fff";
  if(q.k=="beam"){const p=O3.cp;o3P(p.x,o3G(p.x,p.y)+.9,p.y,o);o3P(w.x,o3G(w.x,w.y)+.8,w.y,o2);if(o.z<0||o2.z<0)return;const a=q.t<.12?q.t/.12:Math.max(0,1-(q.t-.18)/.5),th=(.5+.2*Math.sin(t*40))*o.k;c.lineCap="round";
    c.strokeStyle=col;c.globalAlpha=.35*a;c.lineWidth=th*1.8;c.beginPath();c.moveTo(o.x,o.y);c.lineTo(o2.x,o2.y);c.stroke();c.globalAlpha=.85*a;c.lineWidth=th*.8;c.beginPath();
    if(q.ty==4){c.moveTo(o.x,o.y);for(let i=1;i<9;i++){const u=i/9;c.lineTo(o.x+(o2.x-o.x)*u+(Math.random()-.5)*th,o.y+(o2.y-o.y)*u+(Math.random()-.5)*th)}c.lineTo(o2.x,o2.y)}else{c.moveTo(o.x,o.y);c.lineTo(o2.x,o2.y)}c.stroke();c.strokeStyle="#fff";c.globalAlpha=a;c.lineWidth=th*.3;c.beginPath();c.moveTo(o.x,o.y);c.lineTo(o2.x,o2.y);c.stroke();c.globalAlpha=1;
    fbArt(c,o.x,o.y,.4*o.k*a+1,q.ty,t,0,1);return}
  if(q.k=="drop"){if(q.dl>0){const gy=o3G(q.x,q.z)+.05;o3P(q.x,gy,q.z,o);if(o.z>0){c.strokeStyle=col;c.globalAlpha=.6;c.lineWidth=2;c.beginPath();c.ellipse(o.x,o.y,1.0*o.k,.38*o.k,0,0,6.283);c.stroke();c.globalAlpha=1}return}
    for(let i=0;i<q.h.length;i++){o3P(q.h[i][0],q.h[i][1],q.h[i][2],o);if(o.z<0)continue;c.globalAlpha=i/q.h.length*.6;c.fillStyle=col;c.fillRect(o.x-.12*o.k,o.y-.1*o.k,.24*o.k,.5*o.k)}c.globalAlpha=1;o3P(q.x,q.y,q.z,o);if(o.z>0)fbArt(c,o.x,o.y,(q.big?.5:.28)*o.k,q.ty,t,0,q.big)}}
{const _fx=fbFxDraw;fbFxDraw=function(c,f,t){const o={},p=f.t/f.d,col=TC[f.ty]||"#fff";
  if(f.k=="tornado"){o3P(f.x,o3G(f.x,f.z),f.z,o);if(o.z<0)return;const k=o.k;c.globalAlpha=Math.min(1,(1-p)*2);for(let i=0;i<14;i++){const u=i/14,y=o.y-u*3.2*k,r=(.35+u*.9)*k,a=t*9+i*.9;c.fillStyle=i%2?col:"#fff";c.globalAlpha=.55*(1-p);c.beginPath();c.ellipse(o.x+Math.cos(a)*r,y,.2*k,.07*k,0,0,6.283);c.fill()}c.globalAlpha=1;return}
  if(f.k=="slash"){o3P(f.x,f.y,f.z,o);if(o.z<0)return;const k=o.k,a=1-p;c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=5*a+1;c.lineCap="round";const ang=(f.a||0);for(let i=0;i<2;i++){c.beginPath();c.arc(o.x,o.y,(1.0+i*.35)*k,-2.2+ang+i*.35,-.2+ang+i*.35-(1-p)*.6);c.stroke()}c.strokeStyle="#fff";c.lineWidth=1.5;c.beginPath();c.arc(o.x,o.y,1.0*k,-2.0+ang,-.4+ang);c.stroke();c.globalAlpha=1;return}
  return _fx(c,f,t)}}
function fbUse(i){const b=O3.fb;if(!b||b.cd[i]>0||!b.mv[i]||b.end)return;const m=G.mons[b.u],mv=b.mv[i],dm=o3Dm(m),p=O3.cp,w=b.w,gy=o3G(p.x,p.y)+.8,wy=o3G(w.x,w.y)+.8;
  if(!dm){let l=1;try{l=pl(m,mv)}catch(e){}if(l<=0){o3Toast("PP 用完了！");return}m.pp=m.pp||{};m.pp[mv[0]]=(m.pp[mv[0]]||0)+1}
  b.cd[i]=b.mx[i];const st=fbStyle(mv,dm),ty2=mv[1],pw=mv[2],big=pw>=80;p.fl=w.x<p.x;b.fx.push({x:p.x,y:gy,z:p.y,ty:ty2,t:0,d:.45,k:"cast"});const P=o=>b.pr.push(Object.assign({x:p.x,y:gy,z:p.y,mv,ty:ty2,h:[],t:0},o));
  if(st=="beam")P({k:"beam",kk:1.15,big:1});
  else if(st=="strike"){b.fx.push({x:w.x,y:wy,z:w.y,ty:ty2,t:0,d:.4,k:"cast"});P({k:"drop",x:w.x,z:w.y,y:wy+10,dl:.35,kk:pw>=100?.7:1.15,big:1});if(pw>=100)P({k:"drop",x:w.x+(Math.random()-.5)*1.2,z:w.y+(Math.random()-.5)*1.2,y:wy+10,dl:.6,kk:.7,big:1})}
  else if(st=="rain"){for(let k=0;k<7;k++)P({k:"drop",x:w.x+(Math.random()-.5)*2.4,z:w.y+(Math.random()-.5)*2.4,y:wy+9,dl:.1+k*.09+Math.random()*.1,kk:1.2/7,big:0})}
  else if(st=="spin"){b.fx.push({x:w.x,y:wy-.5,z:w.y,ty:ty2,t:0,d:1.15,k:"tornado"});P({k:"ticks",kk:.42,big:0})}
  else if(st=="slash"||st=="melee"){const dx=w.x-p.x,dy=w.y-p.y,L=Math.hypot(dx,dy)||1;if(L>1.8){const sp=15;b.dv={x:dx/L*sp,y:dy/L*sp,t:Math.max(.05,(L-1.5)/sp)}}const n=st=="slash"?2:1;for(let k=0;k<n;k++)P({k:"melee",at:.2+k*.14,ang:k?.5:0,kk:n==2?.65:1.1,big:st=="melee"&&big})}
  else if(st=="bomb")P({sp:8,big:1,kk:1.15,ang:Math.random()*6});
  else if(st=="volley"){for(let k=0;k<5;k++)P({sp:21,big:0,kk:1.15/5,dl:k*.07,off:(k-2)*.9,ang:k})}
  else{const n=pw>=100?3:pw>=65?2:1;for(let k=0;k<n;k++)P({sp:pw>=90?12:16,big,dl:k*.13,off:(k-(n-1)/2)*1.1,kk:1/n*1.2,ang:Math.random()*6})}}
// ---- 招式按鈕：威力＋PP＋冷卻秒數 ----
{const _h=o3Hud;o3Hud=function(c,t){_h(c,t);try{const b=O3.fb;if(!b)return;const m=G.mons[b.u],dm=o3Dm(m);for(let i=0;i<b.mv.length;i++){const mv=b.mv[i],bx=266,by=134+i*26;let pp=99,mx=99;if(!dm){try{pp=pl(m,mv);mx=ppM(mv)+Math.floor((mlv(m,mv[0])-1)/3)}catch(e){}}const cd=b.cd[i],rdy=cd<=0&&pp>0;
    c.fillStyle="#0c1426";c.fillRect(bx,by,80,24);c.fillStyle=TC[mv[1]]||"#888";c.globalAlpha=rdy?.95:.35;c.fillRect(bx,by,6,24);c.globalAlpha=1;
    if(cd>0){c.fillStyle="rgba(255,255,255,.14)";c.fillRect(bx+6,by,74*(1-cd/b.mx[i]),24)}
    c.strokeStyle=rdy?"rgba(255,255,255,.85)":"rgba(255,255,255,.25)";c.lineWidth=1.5;c.strokeRect(bx,by,80,24);c.textAlign="left";c.fillStyle=rdy?"#fff":"#889";c.font="bold 10px sans-serif";c.fillText(mv[0].slice(0,6),bx+10,by+11);
    c.font="8px sans-serif";c.fillStyle=pp<=0?"#f77":rdy?"#fc8":"#778";c.fillText("威力"+mv[2]+(dm?"":"  PP"+pp+"/"+mx),bx+10,by+21);c.textAlign="right";c.font="bold 9px sans-serif";c.fillStyle=cd>0?"#9cf":"#6e6";c.fillText(cd>0?"CD "+cd.toFixed(1):"["+(i+1)+"]",bx+77,by+11)}}catch(e){console.error("hud4",e)}}}
// 驚動後的野生靠近（玩家或我方寶可夢）就直接開打
{const _p=o3Pre;o3Pre=function(dt){_p(dt);if(S!="world"||!O3.hv||O3.fb||O3.ball||OW.cd>0||OW.lock||G.ow.m==2||G.ow.m==1)return;try{for(const w of OW.W){if(w.tr)continue;const dp=Math.hypot(w.x-OW.px,w.y-OW.py),dc=O3.out?Math.hypot(w.x-O3.cp.x,w.y-O3.cp.y):99;if((w.al&&(dp<2.8||dc<2.8))||dp<1.2||dc<1.2){fbStart(w);break}}}catch(e){console.error(e)}}}
