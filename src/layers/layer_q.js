// ======== Q版造型：整張Q版圖當地圖小人（不拼貼）========
{
const QX=[["qm1","白黑禮服·凜","SR"],["qm2","漆黑刺客·夜","R"],["qm3","銀灰軍師·霜","SR"],["qm4","深藍學徒·潮","R"],["qm5","淡藍法師·璃","SR"],["qm6","粉櫻少年·櫻","R"],["qf1","紅薔薇·緋","SR"],["qf2","蔚藍海姬·海","SR"]];
const QL=["f1","f2","f3","f4","f5","m1","m2","m3","m4","m5"];
// 額外8個Q版：改為NPC用，不進抽獎／角色清單
QX.forEach(x=>{OWIMG[x[0]]=OWQ[x[0]]});
// 既有 10 位角色也配上 Q 版
OWCS.forEach(c=>{if(QL.includes(c[4])){c[2][6]="q:"+c[4]}});
const QI={};
const qimg=k=>{if(!QI[k]){const im=new Image();im.onload=()=>{OW.sc={};try{owPrev()}catch(e){}};im.src=OWQ[k];QI[k]=im}return QI[k]};
const _spr=owSpr;
owSpr=function(p,d,f){
  const t=p[6]&&String(p[6]);if(!t||t.slice(0,2)!="q:")return _spr(p,d,f);
  const q=t.slice(2),k="Q"+q+"|"+(f|0),im=qimg(q);
  if(OW.sc[k])return OW.sc[k];
  const cv=document.createElement("canvas");cv.width=72;cv.height=96;
  if(!im.complete||!im.naturalWidth)return cv;
  const c=cv.getContext("2d");c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
  const s=Math.min(70/im.naturalWidth,88/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;
  c.save();c.translate(36,92);if(f==1){c.translate(0,-2);c.rotate(-.05)}else if(f==2){c.translate(0,-2);c.rotate(.05)}
  c.drawImage(im,-w/2,-h,w,h);c.restore();
  return OW.sc[k]=cv};
const _put=owPut;
owPut=(c,s,x,y,fl)=>{if(s.width!=72)return _put(c,s,x,y,fl);c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";const W=44,H=58;if(fl){c.save();c.translate(x+12,y-27);c.scale(-1,1);c.drawImage(s,-W/2,0,W,H);c.restore()}else c.drawImage(s,x+12-W/2,y-27,W,H)};
const _prev=owPrev;
owPrev=function(){_prev();const m=document.getElementById("owmap");if(!m)return;const p=owCs()[2];if(p[6]&&String(p[6]).slice(0,2)=="q:"){m.width=72;m.height=96;const x=m.getContext("2d");x.clearRect(0,0,72,96);x.drawImage(owSpr(p,0,0),0,0)}else if(m.width!=24){m.width=24;m.height=32;m.getContext("2d").drawImage(owSpr(p,0,0),0,0)}};
const _cos=owCos;
owCos=function(){return _cos()+`<div class=card><small>🎀 Q版造型（有「Q」圖的角色）：地圖小人直接使用完整的 Q 版圖，所以不會套用服裝／飾品疊加，避免拼貼感。服裝和飾品仍可在立繪預覽中試穿。</small></div>`};
}
