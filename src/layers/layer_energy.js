// ======== 能量系統：飛行/游泳耗能，走路/對戰回復 ========
const ENR={fly:1.6,surf:.8,walk:.5};
function enGet(){const o=G.ow;if(o.en==null||isNaN(o.en))o.en=100;return o.en}
function enFee(){return 1000+30*(G.team&&G.team.length?topL():1)}
function enEmpty(){
  const o=G.ow,fee=enFee();
  if(G.money>=fee){G.money-=fee;o.en=60;G.sx=G.sx||{};G.sx.enpay=(G.sx.enpay||0)+1;owMsg("⚡ 能量耗盡！自動支付補給費 <b>$"+fee+"</b>，能量恢復到 60%。<br><small>（走路或對戰可回復能量）</small>");return}
  o.en=30;G.team.forEach(u=>{if(G.mons[u])G.mons[u].hp=0});
  o.m=0;try{owReloc()}catch(e){}
  owMsg("💀 能量耗盡，又付不出補給費 $"+fee+"…隊伍全員力竭倒下！<br>已被送回地面，請到健康中心治療。");
}
const _owUpd_en=owUpd;
owUpd=function(dt){
  const r=_owUpd_en.apply(this,arguments);
  try{if(S=="world"&&G.ow){const o=G.ow,s=dt/1000;let e=enGet();
    if(OW.moving){const m=o.m|0;{const k=m==2?'fly':m==1?'surf':'walk',ok=m==2?'fs':m==1?'ss':'ws';OW.ta=OW.ta||{};OW.ta[k]=(OW.ta[k]||0)+s;if(OW.ta[k]>=1){const n=Math.floor(OW.ta[k]);OW.ta[k]-=n;G.sx=G.sx||{};G.sx[k]=(G.sx[k]||0)+n;o[ok]=(o[ok]||0)+n}}
      if(m==2)e-=ENR.fly*s;else if(m==1)e-=ENR.surf*s;else e=Math.min(100,e+ENR.walk*s)}
    o.en=Math.max(0,Math.min(100,e));
    if(o.en<=0&&(o.m==1||o.m==2))enEmpty();
    else if(o.en<=15&&(o.m==1||o.m==2)&&!OW.enw){OW.enw=1;owMsg("⚠️ 能量不足 15%！快落地走路或對戰回復，否則將被強制收費。")}
    if(o.en>20)OW.enw=0}}catch(e){}
  return r};
function enBattle(){try{if(G.ow)G.ow.en=Math.min(100,enGet()+8)}catch(e){}}
const _win_en=win;win=function(){enBattle();return _win_en.apply(this,arguments)};
const _lose_en=lose;lose=function(){enBattle();return _lose_en.apply(this,arguments)};
const _owDraw_en=owDraw;
owDraw=function(tm){
  _owDraw_en.apply(this,arguments);
  try{if(!G.ow)return;const c=OW.cx,e=enGet(),w=84,x=6,y=312;
    c.fillStyle="rgba(10,16,30,.7)";c.fillRect(x-2,y-12,w+4,24);
    c.font="10px sans-serif";c.textAlign="left";c.fillStyle=e<=15?"#ff6b6b":"#e8ecf8";c.fillText("⚡ 能量 "+Math.round(e)+"%",x,y-2);
    c.fillStyle="#333a50";c.fillRect(x,y+2,w,6);
    c.fillStyle=e>50?"#5fd36b":e>20?"#f2c14e":"#ff5a5a";c.fillRect(x,y+2,Math.round(w*e/100),6)}catch(e){}};
// ======== 精緻訓練家氣息提示（距離15格內）========
function rareNear(){if(!OW||!OW.E)return null;let b=null,bd=15;for(const e of OW.E){if(!e.rare||(typeof owGone=="function"&&owGone(e)))continue;const d=Math.hypot(e.x-OW.px,e.y-OW.py);if(d<bd){bd=d;b=e}}return b?{e:b,d:bd}:null}
const _owUpd_rn=owUpd;
owUpd=function(dt){const r=_owUpd_rn.apply(this,arguments);
  try{if(S=="world"){const n=rareNear();OW.rn=n;if(n&&!OW.rnf){OW.rnf=1;owMsg("✨ 強大的訓練家的氣息…")}if(!n)OW.rnf=0}}catch(e){}
  return r};
const _owDraw_rn=owDraw;
owDraw=function(tm){_owDraw_rn.apply(this,arguments);
  try{const n=OW.rn;if(!n)return;const c=OW.cx,a=.65+.35*Math.sin(Date.now()/250),t="✨ 強大的訓練家的氣息…";
    c.save();c.globalAlpha=a;c.font="bold 13px sans-serif";c.textAlign="center";const w=c.measureText(t).width+16;
    c.fillStyle="rgba(40,10,60,.85)";c.fillRect(176-w/2,28,w,22);c.fillStyle="#ffd86b";c.fillText(t,176,44);
    c.font="10px sans-serif";c.fillStyle="#e8d8ff";c.fillText("距離約 "+Math.round(n.d)+" 格",176,62);c.restore()}catch(e){}};
// ======== 傳說寶可夢氣息提示（距離15格內）========
function lgNear(){let b=null,bd=15;const chk=e=>{if(!e||!e.f||!LG.includes(e.f.id))return;if(typeof owGone=="function"&&e.id!=null&&owGone(e))return;const d=Math.hypot(e.x-OW.px,e.y-OW.py);if(d<bd){bd=d;b=e}};(OW.E||[]).forEach(chk);(OW.W||[]).forEach(chk);return b?{e:b,d:bd}:null}
const _owUpd_lg=owUpd;
owUpd=function(dt){const r=_owUpd_lg.apply(this,arguments);
  try{if(S=="world"){const n=lgNear();OW.ln=n;if(n&&!OW.lnf){OW.lnf=1;owMsg("🌟 傳說寶可夢的氣息…")}if(!n)OW.lnf=0}}catch(e){}
  return r};
const _owDraw_lg=owDraw;
owDraw=function(tm){_owDraw_lg.apply(this,arguments);
  try{const n=OW.ln;if(!n)return;const c=OW.cx,a=.65+.35*Math.sin(Date.now()/230),t="🌟 傳說寶可夢的氣息…",y0=OW.rn?70:28;
    c.save();c.globalAlpha=a;c.font="bold 13px sans-serif";c.textAlign="center";const w=c.measureText(t).width+16;
    c.fillStyle="rgba(10,30,60,.85)";c.fillRect(176-w/2,y0,w,22);c.fillStyle="#7fe3ff";c.fillText(t,176,y0+16);
    c.font="10px sans-serif";c.fillStyle="#d8f0ff";c.fillText("距離約 "+Math.round(n.d)+" 格",176,y0+34);c.restore()}catch(e){}};
// ======== 對話頭像：玩家用精緻圖（非Q版）========
const _vnPort_p=vnPort;
vnPort=function(n,ex){
  if(n=="你"){try{const c=OWCS[(G.ow||{}).o||0];if(c&&c.k0){const k=c.k0,u=(G.ow.ex=="ex_"+k)?OWIMG[k]:(OWIMG["bf_"+k]||OWIMG[k]);if(u&&typeof u=="string")return`<div class=vnp style="--c:${VNC["你"]}"><img src="${u}" style="object-fit:cover;object-position:50% 0%;transform:scale(1.2);transform-origin:50% 0%"></div>`}}catch(e){}}
  return _vnPort_p.apply(this,arguments)};
