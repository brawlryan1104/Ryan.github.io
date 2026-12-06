// ======== 角色初始＝底圖外觀；原本穿衣版＝專屬服裝（抽獎）========
{
const KS=["m1","m2","m3","m4","m5","f1","f2","f3","f4","f5"];
KS.forEach(k=>{OWIMG["bf_"+k]=OWB0["bf_"+k];OWQ["bq_"+k]=OWB0["bq_"+k];OWQ["bw_"+k]=OWB0["bw_"+k];OWQ[k]=OWB0["dq_"+k];OWQ["dw_"+k]=OWB0["dw_"+k]});
const EXC=[];
OWCS.forEach(c=>{if(KS.includes(c[4])){const k=c[4];c.k0=k;EXC.push({k:"ex_"+k,ch:k,n:c[0].split("·")[0]+"·專屬禮裝",r:c[1],cn:c[0]});c[4]="bf_"+k;c[2][6]="q:bq_"+k}});
const EXB={};EXC.forEach(x=>EXB[x.k]=x);
const curCh=()=>OWCS[(G.ow||{}).o||0];
const exOn=()=>{const o=G.ow||{},x=o.ex&&EXB[o.ex],c=curCh();return x&&c&&c.k0==x.ch?x:null};
const _cs=owCs;
owCs=function(){const r=_cs(),x=exOn();if(x)r[2][6]="q:"+x.ch;return r};
owExWear=function(k){const o=G.ow,x=EXB[k],i=OWCS.findIndex(c=>c.k0==x.ch);if(!(o.xs||[]).includes(k))return;if(!o.cs.includes(i)){M="需要先擁有角色【"+x.cn+"】才能穿上";return draw()}if(o.o!=i){o.o=i;o.ex=k}else o.ex=o.ex==k?null:k;OW.sc={};draw()};
owRoll=function(n){const o=G.ow,c=OWGP2*n;if(G.money<c){M="金錢不足";return draw()}G.money-=c;o.os=o.os||[];o.xs=o.xs||[];let t="",im="";
 for(let i=0;i<n;i++){const z=Math.random();if(z<.05&&!o.rs){o.rs=1;t+="<br>🌊 <b>解鎖技能：衝浪</b>"}else if(z<.08&&!o.rf){o.rf=1;t+="<br>🐉 <b>解鎖技能：飛行</b>"}
  const AKI=OWCS.findIndex(c=>c.k0=="f3");o.pp=(o.pp||0)+1;const forced=AKI>=0&&!o.cs.includes(AKI)&&(Math.random()<.001||o.pp>=600);
  const r=Math.random()*100,q=forced?"SSR":r<2?"SSR":r<10?"SR":r<35?"R":"N",pool=[];
  OWCS.forEach((c0,j)=>{if(c0[4]&&c0[1]==q&&c0.k0!="f3")for(let w=0;w<3;w++)pool.push({t:1,j,n:c0[0],img:c0[4]})});
  EXC.forEach(x=>{if(x.r==q&&x.ch!="f3")for(let w=0;w<2;w++)pool.push({t:2,k:x.k,n:x.n,img:x.ch})});
  OWOR.forEach(x=>{if(x.r==q)pool.push({t:0,k:x.k,n:x.n,img:x.img})});
  if(forced){pool.length=0;pool.push({t:1,j:AKI,n:OWCS[AKI][0],img:OWCS[AKI][4],ak:1});o.pp=0}
  if(!pool.length){i--;continue}
  const it=pool[rnd(0,pool.length-1)],isNew=it.t==1?owGive(it.j):it.t==2?(!o.xs.includes(it.k)&&(o.xs.push(it.k),1)):(!o.os.includes(it.k)&&(o.os.push(it.k),1)),tag=it.t==1?"角色":it.t==2?"專屬服裝":"服飾";
  im+=`<img src="${OWIMG[it.img]}" style="height:${n>1?70:150}px;margin:2px;border-radius:8px">`;
  if(it.ak)t+=`<br>💎 <b style="color:#ff4a6a">超稀有！</b> 獲得最難抽的角色【${it.n}】！（含四方向像素圖與表情）`;else if(isNew)t+=`<br><b style="color:${OWRC[q]}">${q}</b> ${tag}・${it.n}（新！）`;else{const b=Math.floor(OWGP2*.3);G.money+=b;t+=`<br>${q} ${tag}・${it.n}（重複，退還$${b}）`}}
 M="🎰 抽獎結果：<br><div style=\"background:linear-gradient(#ece8f8,#c9c1e6);border-radius:10px;padding:6px\">"+im+"</div>"+t;draw()};
const _cos=owCos;
owCos=function(){let h=_cos();const o=G.ow,x=exOn();
 h=h.replace(/<div class=card><small>🎀 Q版造型[\s\S]*?<\/small><\/div>/,"");
 if(x){const b=OWIMG["bf_"+x.ch];h=h.replace('src="'+b+'"','src="'+OWIMG[x.ch]+'"')}
 const have=(o.xs||[]).length;
 let st="";if(!o.starter){st=`<div class=card style="border-color:#ffd34a"><b>🎁 免費選擇初始角色（限一次）</b><br><small>選一位當你的角色，地圖上就會是這位的 Q 版小人（含走路動作）。其他角色可抽獎取得。</small><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:6px">${OWCS.filter(c=>c.k0).map(c=>`<div style="text-align:center;background:#1c2233;border-radius:8px;padding:3px"><img src="${OWIMG["bf_"+c.k0]}" style="height:90px"><div style="font-size:11px">${c[0].split("·")[0]}</div>${bt("選擇",`owStarter('${c.k0}')`,0)}</div>`).join("")}</div></div>`}
 const cards=EXC.map(e=>{const own=(o.xs||[]).includes(e.k),on=o.ex==e.k&&exOn()==e,rc=OWRC[e.r]||"#9aa7b8";
  return`<div style="background:linear-gradient(#f4f1fb,#d6d0ec);border:2px solid ${rc};${e.r=="SSR"?"box-shadow:0 0 8px #ffd34a;":""}border-radius:10px;padding:3px;text-align:center"><div style="height:130px;display:flex;align-items:center;justify-content:center;${own?"":"filter:brightness(0);opacity:.25"}"><img src="${OWIMG[e.ch]}" style="max-height:100%;max-width:100%;object-fit:contain"></div><div style="font-size:11px;color:#1a1a2e;font-weight:bold">${own?e.n:"？？？"}</div><div style="font-size:10px;color:${rc};font-weight:bold">${e.r}・專屬</div>${own?bt(on?"脫下":"穿上",`owExWear('${e.k}')`,0):"<small style=color:#556>未獲得</small>"}</div>`}).join("");
 const sec=`<div class=card><small>🎽 <b>專屬服裝</b>：每位角色的原本造型。穿上後立繪與地圖小人都換成這套，只有該角色能穿。角色初始外觀是底圖（內衣／泳裝），一般服裝與飾品之後再接 Q 版疊加。已收集 ${have}/${EXC.length}。</small></div><h3>🎽 專屬服裝圖鑑</h3><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">${cards}</div>`;
 const t0=h.indexOf('<div class=card>');h=t0>=0?h.slice(0,t0)+st+h.slice(t0):st+h;const j2=h.indexOf('<h3>🧑 角色圖鑑</h3>');return j2>0?h.slice(0,j2)+sec+h.slice(j2):h+sec};
owStarter=function(k){const o=G.ow,i=OWCS.findIndex(c=>c.k0==k);if(o.starter||i<0)return;o.starter=1;owGive(i);o.o=i;o.ex=null;OW.sc={};M="已選擇初始角色【"+OWCS[i][0]+"】";draw()};
// 走路：底圖Q版用專屬走路圖（站立／邁步，右步為左右翻轉）
const WI={};const wimg=k=>{if(!WI[k]){const im=new Image();im.onload=()=>{OW.sc={};try{owPrev()}catch(e){}};im.src=OWQ[k];WI[k]=im}return WI[k]};
const CX={};const cxOf=(k,im)=>{if(CX[k]!=null)return CX[k];const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext("2d");x.drawImage(im,0,0);const h=Math.floor(c.height*.5),d=x.getImageData(0,0,c.width,h).data;let sx=0,n=0;for(let y=0;y<h;y++)for(let X=0;X<c.width;X++)if(d[(y*c.width+X)*4+3]>128){sx+=X;n++}return CX[k]=n?sx/n/c.width:.5};
const _sp2=owSpr;
owSpr=function(p,d,f){
  const t=p[6]&&String(p[6]);
  if(!t||t.slice(0,2)!="q:"||!(f>0))return _sp2(p,d,f);
  const sid=t.slice(2),wid=sid.slice(0,3)=="bq_"?"bw_"+sid.slice(3):"dw_"+sid;
  if(!OWQ[wid])return _sp2(p,d,f);
  const id=sid,ph=Math.floor((OW.an||0)/130)%4;
  if(ph%2==0)return _sp2(p,d,0);
  const key="W"+id+"|"+ph;if(OW.sc[key])return OW.sc[key];
  const st=wimg(sid),wk=wimg(wid);
  const cv=document.createElement("canvas");cv.width=72;cv.height=96;
  if(!st.complete||!wk.complete||!st.naturalWidth||!wk.naturalWidth)return _sp2(p,d,0);
  const c=cv.getContext("2d");c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
  const s=Math.min(70/st.naturalWidth,88/st.naturalHeight),w=wk.naturalWidth*s,h=wk.naturalHeight*s;
  // 以上半身（頭／軀幹）重心對齊站立圖，避免換幀時身體左右跳
  const dx=(cxOf("s"+sid,st)-.5)*st.naturalWidth*s-(cxOf("w"+sid,wk)-.5)*wk.naturalWidth*s;
  c.save();c.translate(36+dx,92);if(ph==3){c.translate(-dx*2,0);c.scale(-1,1)}c.drawImage(wk,-w/2,-h,w,h);c.restore();
  return OW.sc[key]=cv};
OW.sc={};
}
