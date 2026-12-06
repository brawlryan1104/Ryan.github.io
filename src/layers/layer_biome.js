// ===== 生態區（沙漠/雪原/火山/沼澤/紅葉/花海/水晶）＋ 隱藏地點 =====
var O3TC={autumn:[[190,92,34],[222,140,46],[238,176,66]],swamp:[[52,78,48],[68,96,58],[84,112,66]],sakura:[[238,140,176],[250,176,200],[255,208,224]],crystal:[[86,150,206],[120,190,232],[170,226,252]],volc:[[52,44,46],[74,56,52],[96,66,58]]};
var O3BN=["草原","紅葉林","沙漠","雪原","火山","沼澤","櫻花花海","水晶谷"];
function o3BioId(x,y){const N=OWN;x=Math.max(0,Math.min(N-1,x|0));y=Math.max(0,Math.min(N-1,y|0));return O3.bio?O3.bio[y*N+x]:0}
function o3BioKind(tx,ty){const b=o3BioId(tx,ty);return b==1?"autumn":b==2?"cactus":b==3?"snow":b==4?"volc":b==5?"swamp":b==6?"sakura":b==7?"crystal":""}
function o3BioT(b,col){return b==1?[196,118,48]:b==2?[226,198,134]:b==3?[238,244,252]:b==4?[66,56,56]:b==5?[74,92,58]:b==6?[130,196,118]:b==7?[118,170,206]:col}
function o3BioCol(col,gx,gy,hv,tt,t){const b=o3BioId(gx,gy);const S=[[0,0,2],[3,0,1],[-3,0,1],[0,3,1],[0,-3,1]];let r=0,g=0,bl=0,w=0,any=0;for(const q of S){const bb=q[0]||q[1]?o3BioId(gx+q[0],gy+q[1]):b;if(bb)any=1;const T=o3BioT(bb,col);r+=T[0]*q[2];g+=T[1]*q[2];bl+=T[2]*q[2];w+=q[2]}if(!any)return col;
  let m=.85;if(tt==5||tt==17)m=.55;col=o3Mix(col,[r/w,g/w,bl/w],m);if(!b)return col;const sp=owv(gx,gy,71,2.6);
  if(b==2){const r2=Math.sin(gx*.55+gy*.18+owv(gx,gy,72,6)*5)*8;col[0]+=hv*14+r2;col[1]+=hv*12+r2;col[2]+=hv*8}
  else if(b==4){if(sp<.3){const g2=.5+.5*Math.sin(t*2.5+gx);col=o3Mix(col,[255,110,30],.45+.3*g2)}else{col[0]+=hv*10;col[1]+=hv*8;col[2]+=hv*8}}
  else if(b==6){if(sp<.34)col=o3Mix(col,[255,150,190],.55);else if(sp<.42)col=o3Mix(col,[255,236,120],.5);else if(sp>.7)col=o3Mix(col,[200,160,255],.45)}
  else if(b==7){if(sp<.3)col=o3Mix(col,[190,250,255],.4+.3*Math.sin(t*3+gx*2));col[2]+=10}
  else if(b==3){col[0]+=hv*6;col[1]+=hv*8;col[2]+=hv*10;if(sp<.3)col=o3Mix(col,[170,215,245],.4)}
  else if(b==5){col[0]+=hv*10;col[1]+=hv*12;if(sp<.33)col=o3Mix(col,[50,86,70],.45)}
  else if(b==1){col[0]+=hv*18;col[1]+=hv*10;if(sp<.32)col=o3Mix(col,[170,60,30],.4)}
  return col}
{const _i=o3Init;o3Init=function(){if(O3.hv)return;_i();const N=OWN,c=N/2,V=O3.V,bio=new Uint8Array(N*N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const t=OW.T[y*N+x];const d=Math.hypot(x-c,y-c);if(d<62||t==3||t==4){bio[y*N+x]=0;continue}
    const a=owv(x,y,61,95)+(owh(x,y,73)-.5)*.05,b=owv(x,y,62,95)+(owh(x,y,74)-.5)*.05;let i=(a<.34?0:a<.5?1:a<.69?2:3)+(b>.5?4:0);if(d<95&&i>0&&(i==2||i==4))i=0;bio[y*N+x]=i}
  O3.bio=bio;
  // 依生態區改地形起伏
  const hv=O3.hv,wat=O3.wat;
  for(let j=1;j<V-1;j++)for(let i=1;i<V-1;i++){if(wat[j*V+i])continue;const t=OW.T[Math.min(N-1,j)*N+Math.min(N-1,i)];if(t>=10&&t<=16||t==3||t==4||t==18)continue;const b=bio[Math.min(N-1,j)*N+Math.min(N-1,i)];if(!b)continue;let d=0;
    if(b==2){const m=owv(i,j,63,38);d=Math.sin(i*.21+owv(i,j,75,7)*4)*.28+Math.sin(j*.17+i*.06)*.2+(m>.6?Math.min(2.4,(m-.6)*14):0)}
    else if(b==3)d=(owv(i,j,76,12)-.5)*2.4+.5;else if(b==4){const m=owv(i,j,64,26);d=(m>.56?(m-.56)*20:0)-(m>.68?(m-.68)*34:0)+(owv(i,j,77,4)-.5)*.5}
    else if(b==5)d=-.28+(owv(i,j,78,5)-.5)*.3;else if(b==1)d=(owv(i,j,79,16)-.5)*1.8;else if(b==6)d=(owv(i,j,80,20)-.5)*1.3;else d=Math.max(0,owv(i,j,81,10)-.55)*9;
    hv[j*V+i]+=d}
  o3Sites()}}
// ===== 隱藏地點 =====
var O3ST=[["古代遺跡","ruin"],["神隱鳥居","torii"],["水晶洞窟","crys"],["巨石陣","ring"],["隱蔽洞穴","cave"],["千年靈樹","tree"]];
function o3Sites(){const N=OWN,c=N/2;OW.hs=[];for(let i=0;i<9000&&OW.hs.length<64;i++){const x=24+Math.floor(owh(i,91,5)*(N-48)),y=24+Math.floor(owh(i,92,5)*(N-48)),t=OW.T[y*N+x];if(!(t==0||t==1||t==2||t==5||t==6||t==8||t==17))continue;if(Math.hypot(x-c,y-c)<40)continue;let ok=1;for(const h of OW.hs)if(Math.hypot(h.x-x,h.y-y)<22){ok=0;break}if(!ok)continue;
    let tmp=1;for(let a=-2;a<=2&&tmp;a++)for(let b=-2;b<=2;b++){const q=OW.T[(y+b)*N+x+a];if(q==3||q==4||q==7||(q>=10&&q<=16)){tmp=0;break}}if(!tmp)continue;
    const ty=Math.floor(owh(i,93,5)*6);OW.hs.push({i:OW.hs.length,x:x+.5,y:y+.5,ty,b:o3BioId(x,y),n:O3ST[ty][0]})}}
function o3SitePush(push,o,px,py){const hs=OW.hs;if(!hs)return;const D=G.ow.hs||[];for(const h of hs){const d=Math.hypot(h.x-px,h.y-py);if(d>34)continue;o3P(h.x,o3G(h.x,h.y),h.y,o);if(o.z>0)push(o.z,14,h)}}
function o3Site(c,h,t,night,fog){const D=(G.ow.hs||[]).includes(h.i),px=OW.px,py=OW.py,d=Math.hypot(h.x-px,h.y-py),o={},o2={},gy=o3G(h.x,h.y);o3P(h.x,gy,h.y,o);if(o.z<0)return;
  const dd=o3Fd(o.z),L=a=>o3Rgb(o3Mix(a,fog,dd*dd),1-night*.45),k=o.k,pulse=.6+.4*Math.sin(t*2.2+h.i);
  const beam=(col,hh)=>{const g=c.createLinearGradient(0,o.y-hh*k,0,o.y);g.addColorStop(0,"rgba("+col+",0)");g.addColorStop(1,"rgba("+col+","+(.38*pulse*(D?.5:1))+")");c.fillStyle=g;c.fillRect(o.x-.22*k,o.y-hh*k,.44*k,hh*k)};
  const pil=(x,z,hh,w,col,tilt)=>{const p={},q={};o3P(x,o3G(x,z),z,p);o3P(x+(tilt||0),o3G(x,z)+hh,z,q);if(p.z<0)return;c.fillStyle=L(col);c.beginPath();c.moveTo(p.x-w*p.k,p.y);c.lineTo(p.x+w*p.k,p.y);c.lineTo(q.x+w*.8*p.k,q.y);c.lineTo(q.x-w*.8*p.k,q.y);c.closePath();c.fill();c.fillStyle="rgba(255,255,255,.12)";c.fillRect(p.x-w*p.k,q.y,w*.6*p.k,p.y-q.y)};
  const glow=(x,y,z,r,col)=>{const p={};o3P(x,y,z,p);if(p.z<0)return;const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,r*p.k);g.addColorStop(0,"rgba("+col+",.9)");g.addColorStop(1,"rgba("+col+",0)");c.fillStyle=g;c.beginPath();c.arc(p.x,p.y,r*p.k,0,6.283);c.fill()};
  o3Shadow(c,h.x,h.y,1.8,.25);
  if(h.ty==0){for(let i=0;i<7;i++){const a=i/7*6.283;pil(h.x+Math.cos(a)*2.4,h.y+Math.sin(a)*2.4,i%3==0?1.2:2.4+owh(h.i,i,5)*.8,.26,[176,172,160],(i%3==0)?.3:0)}pil(h.x,h.y,.5,.9,[150,146,136]);glow(h.x,gy+.9,h.y,1.1,"140,220,255")}
  else if(h.ty==1){pil(h.x-1.2,h.y,2.8,.18,[200,50,44]);pil(h.x+1.2,h.y,2.8,.18,[200,50,44]);const a={},b={};o3P(h.x-1.9,gy+2.7,h.y,a);o3P(h.x+1.9,gy+2.7,h.y,b);if(a.z>0){c.fillStyle=L([210,56,48]);c.fillRect(a.x,a.y-.2*k,b.x-a.x,.28*k);o3P(h.x-1.4,gy+2.3,h.y,a);o3P(h.x+1.4,gy+2.3,h.y,b);c.fillRect(a.x,a.y,b.x-a.x,.14*k)}glow(h.x,gy+1.2,h.y,.9,"255,180,120")}
  else if(h.ty==2){for(let i=0;i<6;i++){const a=i*1.05+h.i,x=h.x+Math.cos(a)*(.6+i%3*.55),z=h.y+Math.sin(a)*(.6+i%3*.55),hh=1.2+owh(h.i,i,6)*1.8,p={},q={};o3P(x,o3G(x,z),z,p);o3P(x,o3G(x,z)+hh,z,q);if(p.z<0)continue;const w=.26*p.k;c.fillStyle="rgba("+(i%2?"120,210,255":"170,150,255")+","+(.62+.25*pulse)+")";c.beginPath();c.moveTo(p.x-w,p.y);c.lineTo(p.x+w,p.y);c.lineTo(q.x,q.y);c.closePath();c.fill();c.fillStyle="rgba(255,255,255,.4)";c.beginPath();c.moveTo(p.x-w*.2,p.y);c.lineTo(p.x+w*.3,p.y);c.lineTo(q.x,q.y);c.closePath();c.fill()}glow(h.x,gy+1,h.y,2,"140,200,255")}
  else if(h.ty==3){for(let i=0;i<6;i++){const a=i/6*6.283;pil(h.x+Math.cos(a)*2,h.y+Math.sin(a)*2,2.2,.34,[132,130,128])}glow(h.x,gy+.3,h.y,1.4,"255,240,160");beam("255,240,160",14)}
  else if(h.ty==4){const w=1.7*k;c.fillStyle=L([116,108,100]);c.beginPath();c.moveTo(o.x-w*1.5,o.y);c.quadraticCurveTo(o.x-w*1.1,o.y-w*1.7,o.x,o.y-w*1.8);c.quadraticCurveTo(o.x+w*1.1,o.y-w*1.7,o.x+w*1.5,o.y);c.closePath();c.fill();c.fillStyle="#0a0710";c.beginPath();c.moveTo(o.x-w*.6,o.y);c.quadraticCurveTo(o.x-w*.55,o.y-w*.95,o.x,o.y-w*1);c.quadraticCurveTo(o.x+w*.55,o.y-w*.95,o.x+w*.6,o.y);c.closePath();c.fill();glow(h.x,gy+.5,h.y,1.2,"255,150,60")}
  else{pil(h.x,h.y,4.2,.55,[84,60,40]);for(let i=0;i<4;i++){const a=i*1.57+.4,x=h.x+Math.cos(a)*1.3,z=h.y+Math.sin(a)*1.3,p={};o3P(x,gy+3.3+Math.sin(t+i)*.3,z,p);if(p.z<0)continue;c.fillStyle=L(h.b==1?[220,120,40]:h.b==6?[240,150,180]:[50,140,70]);c.beginPath();c.arc(p.x,p.y,1.5*k,0,6.283);c.fill()}
    for(let i=0;i<5;i++)glow(h.x+Math.cos(t*.6+i*1.3)*1.8,gy+1.5+Math.sin(t*1.1+i*2)*.8,h.y+Math.sin(t*.6+i*1.3)*1.8,.4,"255,240,140")}
  if(!D&&d>4)beam("255,230,140",9);
  if(d<14){c.font="bold "+Math.max(9,.34*k)+"px sans-serif";c.textAlign="center";c.lineWidth=3;c.strokeStyle="#000";const tx=D?"✦ "+h.n:"？？？";o3P(h.x,gy+4.6,h.y,o2);if(o2.z>0){c.strokeText(tx,o2.x,o2.y);c.fillStyle=D?"#ffe27a":"#bbc";c.fillText(tx,o2.x,o2.y)}}}
function o3SiteChk(){const hs=OW.hs;if(!hs)return;G.ow.hs=G.ow.hs||[];for(const h of hs){if(G.ow.hs.includes(h.i))continue;if(Math.hypot(h.x-OW.px,h.y-OW.py)<2.8){G.ow.hs.push(h.i);const n=G.ow.hs.length;let r="";const b=h.ty;G.money+=300+b*120;r="$"+(300+b*120);
      G.balls.g=(G.balls.g||0)+2+(b%3);r+=`、高級球 x${2+b%3}`;if(Math.random()<.5){G.items.me=(G.items.me||0)+1;r+="、招式能量 x1"}if(Math.random()<.35){G.items.gt=(G.items.gt||0)+1;r+="、抽獎券 x1"}
      try{if(Math.random()<.5){const c=addCandy(1);if(c.tot)r+="、"+c.txt}}catch(e){}owXp(40);
      for(let k=0;k<34;k++)o3Pt(h.x+(Math.random()-.5)*2,o3G(h.x,h.y)+1+Math.random()*2,h.y+(Math.random()-.5)*2,"#ffe27a",3);
      owMsg(`✦ 發現隱藏地點：<b>${h.n}</b>（${O3BN[h.b]}）！獲得 ${r}　（${n}/${hs.length}）`);
      if(Math.random()<.6&&!O3.fb){try{const f=wildFoe(0);if(Math.random()<.2)f.s=1;OW.W.push({f,x:h.x+2.5,y:h.y+1,a:0,vx:0,vy:0,t:2000,al:1});owMsg("⚠️ 守護的野生寶可夢出現了！")}catch(e){}}}}}
{const _p=o3Pre;o3Pre=function(dt){_p(dt);if(S=="world"&&O3.hv)try{o3SiteChk();O3.sck=0}catch(e){console.error(e)}}}
{const _h=owHud;owHud=function(c,tm){_h.apply(this,arguments);if(S!="world"||!O3.hv)return;try{const D=G.ow.hs||[],hs=OW.hs||[];c.save();c.font="bold 9px sans-serif";c.textAlign="right";c.lineWidth=2.5;c.strokeStyle="#000";const tx="🧭 "+O3BN[o3BioId(OW.px,OW.py)]+"　✦ "+D.length+"/"+hs.length;c.strokeText(tx,347,117);c.fillStyle="#ffe9a0";c.fillText(tx,347,117);
  for(const i of D){const h=hs[i];if(!h)continue;c.fillStyle="#ffd23c";c.strokeStyle="#000";c.lineWidth=.8;c.beginPath();c.arc(248+h.x*96/OWN,8+h.y*96/OWN,2.2,0,6.283);c.fill();c.stroke()}c.restore()}catch(e){console.error("hud",e)}}}
// 初始人物固定：黑髮男性（零）
{const _i=owInit;owInit=function(){try{G.ow=G.ow||{};G.ow.cs=G.ow.cs||[0];const im=OWCS.map((c,i)=>c[4]?i:-1).filter(i=>i>=0);if(!im.some(i=>G.ow.cs.includes(i))){owGive(17);G.ow.o=17}}catch(e){console.error(e)}return _i.apply(this,arguments)}}
